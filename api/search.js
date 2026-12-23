// Milr web search — Vercel serverless function (GET /api/search?q=...).
//
// Gives Milr fresh facts without any required API key:
//   1. If TAVILY_API_KEY is set in the Vercel project env, Tavily is tried
//      first (the key is read only from the environment, never logged and
//      never returned to the client).
//   2. Wikipedia is a first-class source in EVERY path (also merged with
//      Tavily): full-text search + intro extract + last-updated date from
//      the Wikipedia API, in Bangla, English and the detected language of
//      the question (Hindi/Arabic/Japanese/... by script). Results carry
//      source:"Wikipedia (<lang>)" so the UI/chat can cite it honestly.
//      Official .gov.bd/.edu.bd still outrank Wikipedia for government /
//      fresh facts (fees, dates, prices, results); Wikipedia is boosted
//      for encyclopaedic questions and when the user asks for it by name.
//   3. Otherwise (or if Tavily fails/returns nothing): Bing HTML and
//      DuckDuckGo's HTML results page run in parallel with Wikipedia and
//      their results are merged/deduped/ranked. Bengali/service queries get Bangladesh
//      context expansion for Bing/DDG (NID -> nidw.gov.bd, SSC/HSC ->
//      education board, dollar -> USD/BDT Bangladesh Bank, weather ->
//      forecast), because bare Bengali queries returned irrelevant
//      Wikipedia pages (2026-12-17 live matrix).
//
// Full questions ("What is the capital of Bangladesh?") used to return
// nothing: Wikipedia opensearch matches page *titles*, so a whole question
// matches no title. Two fixes: (a) extract keywords by stripping question
// words/stopwords while keeping entities ("capital Bangladesh"), and
// (b) use Wikipedia's full-text search API (action=query, list=search),
// which searches page content and returns a snippet per hit. Wikipedia is
// tried with BOTH the keywords and the original query; DuckDuckGo gets the
// keywords. Bengali-script queries keep their Bengali words untouched and
// also query bn.wikipedia.org.
//
// Response is always JSON: { "results": [{ "title", "url", "snippet" }] }
// with at most 5 results, or { "results": [], "error": "<code>" }.
// Upstream failures still return 200 with an empty list so the client can
// simply continue the chat without search context. A missing q returns
// 400 {"results":[],"error":"missing_q"}; q is truncated to 200 chars.
// The whole lookup is capped at ~7 seconds and this handler never throws.
//
// The client passes the results to /api/chat as `searchContext`; chat.js
// treats that text as untrusted data (prompt-injection warning), so
// snippets from the open web cannot steer Milr's instructions.

// Same allowlist as chat.js: only Rifat's own Rifav origins, cross-origin.
const ALLOWED_ORIGINS = new Set([
  'https://rifav-app.vercel.app',
  'https://rifav5-omega.vercel.app',
]);

function applyCors(req, res) {
  const origin = req.headers && req.headers.origin;
  if (origin && ALLOWED_ORIGINS.has(origin)) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Vary', 'Origin');
    res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    res.setHeader('Access-Control-Max-Age', '86400');
  }
}

const MAX_QUERY_CHARS = 200;
const MAX_RESULTS = 5;
const MAX_TITLE_CHARS = 200;
const MAX_SNIPPET_CHARS = 500;
const TOTAL_TIMEOUT_MS = 8500;
const DDG_TIMEOUT_MS = 4000;   // DDG HTML is often slow/bot-walled
const BING_TIMEOUT_MS = 4500;  // Bing HTML, parseable li.b_algo blocks
const WIKI_TIMEOUT_MS = 5000;  // one full-text search request
const TAVILY_TIMEOUT_MS = 3500;
// Once one source returns results, wait this long for the parallel sources
// so their results can be merged in, instead of hanging on a slow loser.
const MERGE_GRACE_MS = 1500; // merge window; 2.8s pushed total past the client's old 7s abort
const BROWSER_UA =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 ' +
  '(KHTML, like Gecko) Chrome/126.0 Safari/537.36';
const WIKI_UA = 'MilrSearch/1.0 (https://milr-gamma.vercel.app)';

function sendJson(res, status, obj) {
  res.statusCode = status;
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('Content-Type', 'application/json');
  res.end(JSON.stringify(obj));
}

// Rate guard (best effort, per serverless instance — same honest limit
// as chat.js): search burns Tavily/upstream quota, so cap per IP.
// Cache hits are checked BEFORE this and stay free.
const SEARCH_RATE_PER_MINUTE = 20;
const SEARCH_RATE_LIMIT = 90; // per 10 min per IP
const SEARCH_RATE_WINDOW_MS = 10 * 60 * 1000;
const searchRateBuckets = new Map();
function searchClientIp(req) {
  const forwarded = req.headers && req.headers['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.trim()) return forwarded.split(',')[0].trim();
  if (req.socket && req.socket.remoteAddress) return req.socket.remoteAddress;
  return 'unknown';
}
function searchRateLimited(req) {
  const now = Date.now();
  const ip = searchClientIp(req);
  let stamps = (searchRateBuckets.get(ip) || []).filter((t) => now - t < SEARCH_RATE_WINDOW_MS);
  stamps.push(now);
  searchRateBuckets.set(ip, stamps);
  if (searchRateBuckets.size > 5000) {
    for (const [key, value] of searchRateBuckets) {
      if (!value.length || now - value[value.length - 1] >= SEARCH_RATE_WINDOW_MS) searchRateBuckets.delete(key);
    }
  }
  const lastMinute = stamps.filter((t) => now - t < 60000).length;
  return lastMinute > SEARCH_RATE_PER_MINUTE || stamps.length > SEARCH_RATE_LIMIT;
}

async function fetchWithTimeout(url, options, timeoutMs) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), Math.max(1, timeoutMs));
  try {
    return await fetch(url, { ...(options || {}), signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

function cleanText(value, maxChars) {
  const s = String(value || '')
    .replace(/\s+/g, ' ')
    // Tag-stripping leaves "Bangladesh ." — pull punctuation back in.
    .replace(/\s+([.,;:!?%\)\]])/g, '$1')
    .replace(/([\(\[])\s+/g, '$1')
    .trim();
  if (s.length <= maxChars) return s;
  // Never truncate mid-word/mid-sentence (live detailed excerpt bug):
  // cut at the last sentence end, else the last whole word.
  const cut = s.slice(0, maxChars);
  const end = Math.max(cut.lastIndexOf('।'), cut.lastIndexOf('. '));
  return (end > maxChars * 0.55 ? cut.slice(0, end + 1) : cut.replace(/\s+\S*$/, '')).trim();
}

function validResult(title, url, snippet, source, maxSnippetChars) {
  const cleanTitle = cleanText(title, MAX_TITLE_CHARS);
  const cleanUrl = typeof url === 'string' ? url.trim() : '';
  if (!cleanTitle || !/^https?:\/\//i.test(cleanUrl)) return null;
  // Adult/spam domains have leaked into DDG results for Bengali queries.
  if (/(xvideos|xnxx|pornhub|xhamster|redtube|youporn)/i.test(cleanUrl)) return null;
  const out = { title: cleanTitle, url: cleanUrl,
    snippet: cleanText(snippet, maxSnippetChars || MAX_SNIPPET_CHARS) };
  if (source) out.source = cleanText(source, 60);
  return out;
}

// --- Keyword extraction ----------------------------------------------------
// Question words and English stopwords are stripped so search engines get
// the content words/entities ("What is the capital of Bangladesh?" ->
// "capital Bangladesh"). Capitalised words after the first token are kept
// even if they look like stopwords (they are probably part of a name, e.g.
// "The Great Gatsby"), numbers are kept, and Bengali words are never
// stripped (the stopword list is English-only and Bengali tokens bypass it).
const STOPWORDS = new Set((
  'what who whom whose when where why how which ' +
  'is are was were be been being am do does did done ' +
  'can could would should will shall may might must ' +
  'the a an of in on at to for from by with about into over under ' +
  'after before between through during against within without per via ' +
  'and or but if then than as so such ' +
  'it its this that these those there here ' +
  'i you he she we they me him her us them ' +
  'my your his our their mine yours ours theirs ' +
  'please tell explain give list find show search everything detail detailed describe know known ' +
  'much many more most other another same own ' +
  'established founded admission admissions course courses address contact located website ' +
  'have has had having get got make made'
).split(' '));

const BENGALI_RE = /[\u0980-\u09FF]/;

// Bengali question/instruction words stripped like English stopwords, so
// "টাঙ্গাইল সরকারি টেকনিক্যাল স্কুল ও কলেজ কোথায়?" searches the institution
// name, not the question words (2026-12-17 relevance fix).
const BENGALI_STOPWORDS = new Set((
  'কোথায় কোথায় কবে কখন কী কি কেমন কেন কত কোন কে সম্পর্কে বলো বলুন বল জানতে চাই কীভাবে কিভাবে কেমনে জানো জানেন সব কিছু সবকিছু বিস্তারিত বিস্তারিতভাবে ব্যাখ্যা করো করুন নিয়ে নিয়ে বিষয়ে বিষয়ে কাকে বলে বোঝায় মানে অর্থ আমাকে আমায় ' +
  'তথ্য দাও দিন খোঁজ কর খুঁজে খুঁজুন সার্চ গুগল ও এবং এর এতে আছে হয় হয় থেকে উইকিপিডিয়া উইকিপিডিয়া ' +
  'প্রতিষ্ঠা প্রতিষ্ঠিত ভর্তি কোর্স ঠিকানা যোগাযোগ অবস্থিত ওয়েবসাইট ' +
  'আমি তুমি আপনি আমার তোমার আপনার একটা একটি এই সেই'
).split(' '));
// Common Bengali institution/place words -> English, so an English
// Wikipedia/DDG query can be built from a Bengali institution question.
const BN_TO_EN = {
  'টাঙ্গাইল':'Tangail','ঢাকা':'Dhaka','চট্টগ্রাম':'Chattogram','খুলনা':'Khulna',
  'রাজশাহী':'Rajshahi','বরিশাল':'Barishal','সিলেট':'Sylhet','রংপুর':'Rangpur',
  'ময়মনসিংহ':'Mymensingh','কুমিল্লা':'Cumilla','নারায়ণগঞ্জ':'Narayanganj',
  'গাজীপুর':'Gazipur','সরকারি':'Government','টেকনিক্যাল':'Technical',
  'স্কুল':'School','কলেজ':'College','বিশ্ববিদ্যালয়':'University',
  'পলিটেকনিক':'Polytechnic','ইনস্টিটিউট':'Institute','মাদ্রাসা':'Madrasa',
  'হাসপাতাল':'Hospital','বাংলাদেশ':'Bangladesh','টাঙ্গাইলের':'Tangail',
  'ঢাকার':'Dhaka','আবহাওয়া':'weather','ডলারের':'dollar','ডলার':'dollar',
  'দাম':'price','আজ':'today','সংশোধন':'correction','পরীক্ষা':'exam',
  'সোনার':'gold','সোনা':'gold','খবর':'news','জন্ম':'birth','নিবন্ধন':'registration',
  'পাসপোর্ট':'passport','জমি':'land','নামজারি':'mutation','ট্রেন':'train',
  'টিকিট':'ticket','রুটিন':'routine','রেজাল্ট':'result','ফলাফল':'result',
  'ক্রিকেট':'cricket','স্কোর':'score','ভর্তি':'admission',
  'পৃথিবী':'Earth','সূর্য':'Sun','চাঁদ':'Moon','মহাবিশ্ব':'Universe',
  'সৌরজগত':'Solar System','মঙ্গল':'Mars','বৃহস্পতি':'Jupiter','শনি':'Saturn',
  'নক্ষত্র':'Star','কৃষ্ণগহ্বর':'Black hole','পানি':'Water','বায়ুমণ্ডল':'Atmosphere',
  'মানবদেহ':'Human body','মস্তিষ্ক':'Brain','বিদ্যুৎ':'Electricity',
  'ইন্টারনেট':'Internet','কম্পিউটার':'Computer','নদী':'River','পাহাড়':'Mountain',
  'সমুদ্র':'Ocean','মহাসাগর':'Ocean','ইতিহাস':'History','বিজ্ঞান':'Science',
  'ভূগোল':'Geography','অর্থনীতি':'Economy','শিক্ষা':'Education','স্বাস্থ্য':'Health',
  'কৃষি':'Agriculture','ফুটবল':'Football','ভারত':'India','জাপান':'Japan',
  'আমেরিকা':'United States','লন্ডন':'London','কলকাতা':'Kolkata','দিল্লি':'Delhi',
  'রবীন্দ্রনাথ':'Rabindranath Tagore','নজরুল':'Kazi Nazrul Islam',
  'বঙ্গবন্ধু':'Sheikh Mujibur Rahman','মুক্তিযুদ্ধ':'Bangladesh Liberation War',
  'সুন্দরবন':'Sundarbans','হিমালয়':'Himalayas','ডাইনোসর':'Dinosaur',
  'পরমাণু':'Atom','আলো':'Light','শব্দ':'Sound','মাধ্যাকর্ষণ':'Gravity',
  'সালোকসংশ্লেষণ':'Photosynthesis','ভূমিকম্প':'Earthquake','জলবায়ু':'Climate',
  'বৃষ্টি':'Rain','বিবর্তন':'Evolution','সভ্যতা':'Civilization','গণিত':'Mathematics',
  'পদার্থবিজ্ঞান':'Physics','রসায়ন':'Chemistry','জীববিজ্ঞান':'Biology','গাছ':'Tree',
  'প্রাণী':'Animal','পাখি':'Bird','মাছ':'Fish','ইলিশ':'Hilsa','আম':'Mango'
};
function bengaliToEnglishQuery(keywords) {
  const out = [];
  for (const token of String(keywords || '').split(/\s+/)) {
    if (BN_TO_EN[token]) out.push(BN_TO_EN[token]);
    else if (!BENGALI_RE.test(token) && token) out.push(token);
  }
  return out.join(' ').trim();
}

// Bangladesh-context expansion for Bing/DDG. Bare Bengali service
// questions ("NID সংশোধন কীভাবে", "ডলারের দাম আজ") matched irrelevant
// Wikipedia pages; adding the official context steers real web results.
function expandWebQuery(query, keywords) {
  const q = String(query || '').toLowerCase();
  const en = bengaliToEnglishQuery(keywords);
  const base = (en && en.length >= 3) ? en : keywords;
  if (/\bnid\b|জাতীয় পরিচয়|জাতীয় পরিচয়|ভোটার/.test(q))
    return keywords + ' Bangladesh NID correction nidw.gov.bd';
  if (/\b(ssc|hsc|jsc|psc)\b|এসএসসি|এইচএসসি/.test(q)) {
    // Keep SSC and HSC apart (the old expansion answered every exam
    // question as SSC) and carry the year/routine intent into the query
    // so board routine notices can surface.
    const isHsc = /\bhsc\b|এইচএসসি/.test(q);
    const yearMatch = q.match(/20\d\d/) || q.match(/[০-৯]{4}/);
    const bnDigits = {'০':'0','১':'1','২':'2','৩':'3','৪':'4','৫':'5','৬':'6','৭':'7','৮':'8','৯':'9'};
    const year = yearMatch ? yearMatch[0].replace(/[০-৯]/g, d => bnDigits[d]) : '';
    const exam = isHsc ? 'HSC Higher Secondary Certificate' : 'SSC Secondary School Certificate';
    return exam + ' exam routine' + (year ? ' ' + year : '') +
      ' Bangladesh education board dhakaeducationboard.gov.bd';
  }
  if (/জন্ম নিবন্ধন|birth registration|birth certificate|bdris/.test(q))
    return 'Bangladesh birth registration correction bdris.gov.bd';
  if (/পাসপোর্ট|passport/.test(q))
    return 'Bangladesh e-passport application epassport.gov.bd';
  if (/নামজারি|জমি|mutation|khatian|খতিয়ান/.test(q))
    return 'Bangladesh land mutation namjari mutation.land.gov.bd';
  if (/সোনা|gold/.test(q))
    return 'Bangladesh gold price today BAJUS bhori 22 carat';
  if (/খবর|\bnews\b/.test(q)) {
    // Keep the place/topic ("টাঙ্গাইলের খবর" must search Tangail, not
    // generic national news — live fail 2026-12-23).
    const place = bengaliToEnglishQuery(keywords).replace(/\b(news|today|latest)\b/gi, '').trim();
    return (place ? place + ' ' : 'Bangladesh ') + 'latest news today';
  }
  if (/ক্রিকেট|cricket/.test(q))
    return 'Bangladesh cricket score latest match result';
  if (/ট্রেন|train|railway/.test(q))
    return 'Bangladesh Railway train ticket eticket.railway.gov.bd';
  if (/বিশ্ববিদ্যালয় ভর্তি|university admission|gst|গুচ্ছ/.test(q))
    return 'Bangladesh public university admission GST gstadmission.ac.bd';
  if (/ডলার|\bdollar\b|\busd\b|exchange rate/.test(q))
    return 'USD to BDT exchange rate today Bangladesh Bank dollar price';
  if (/আবহাওয়া|আবহাওয়া|\bweather\b/.test(q))
    return base.replace(/\b(weather|today|price)\b/gi,'').trim() + ' weather forecast Bangladesh';
  if (/eiin|ইআইআইএন|banbeis|ব্যানবেইস/.test(q))
    return base + ' EIIN BANBEIS Bangladesh institution';
  if (/টেকনিক্যাল স্কুল|technical school/.test(q))
    return base + ' EIIN institute code address Bangladesh techedu.gov.bd bteb.gov.bd';
  if (/স্কুল|কলেজ|বিশ্ববিদ্যালয়|পলিটেকনিক|ইনস্টিটিউট|মাদ্রাসা|school|college|university|polytechnic|institute|madrasa/.test(q) &&
      /(তথ্য|সম্পর্কে|ঠিকানা|eiin|কোড|address|information|details|about)/.test(q))
    return base + ' EIIN institute code address official Bangladesh';
  if (/ভর্তি|\badmission/.test(q))
    return base + (/polytechnic/i.test(base) && !/institute/i.test(base) ? ' Institute' : '') + ' admission Bangladesh bteb.gov.bd';
  if (/সরকারি|\bgovernment\b|স্কুল|কলেজ|বিশ্ববিদ্যালয়|পলিটেকনিক|school|college|university|polytechnic/.test(q))
    return base + ' Bangladesh';
  if (BENGALI_RE.test(q)) {
    // Global/science topics must not be steered to Bangladesh results
    // ("পৃথিবী বিস্তারিত" searching "পৃথিবী Bangladesh" missed the article).
    const bdContext = /(বাংলাদেশ|ঢাকা|টাঙ্গাইল|চট্টগ্রাম|খুলনা|রাজশাহী|সিলেট|বরিশাল|রংপুর|ময়মনসিংহ|কুমিল্লা|গাজীপুর|নারায়ণগঞ্জ|কক্সবাজার|জেলা|উপজেলা|সরকারি|ভর্তি|পরীক্ষা|নদী|পদ্মা|মেঘনা|যমুনা|সুন্দরবন|ইলিশ|টাকা|ব্যাংক)/.test(q);
    return bdContext ? keywords + ' Bangladesh' : keywords;
  }
  return keywords;
}

function extractKeywords(query) {
  const tokens = String(query || '').match(/[\p{L}\p{M}\p{N}]+(?:['’][\p{L}]+)?/gu) || [];
  const kept = [];
  tokens.forEach((token, index) => {
    if (BENGALI_RE.test(token)) {
      if (!BENGALI_STOPWORDS.has(token)) kept.push(token);
      return;
    }
    const lower = token.toLowerCase().replace(/['’].*$/, '');
    if (!STOPWORDS.has(lower)) {
      kept.push(token);
      return;
    }
    // Keep a capitalised stopword mid-query: likely part of a proper name.
    if (index > 0 && /^\p{Lu}/u.test(token)) kept.push(token);
  });
  const keywords = kept.slice(0, 15).join(' ').trim();
  // If stripping removed everything ("What is it?"), fall back to the
  // original words so the search still has something to work with.
  return keywords || tokens.join(' ').trim() || String(query || '').trim();
}

// --- Merging ---------------------------------------------------------------
function dedupeKey(url) {
  try {
    const parsed = new URL(url);
    let path = parsed.pathname;
    try { path = decodeURIComponent(path); } catch (e) { /* keep raw path */ }
    return (
      parsed.hostname.toLowerCase().replace(/^www\./, '') +
      path.replace(/\/+$/, '').toLowerCase() +
      parsed.search
    );
  } catch (e) {
    return String(url || '').toLowerCase();
  }
}

// Merge result groups (in source-priority order) into at most MAX_RESULTS:
// duplicates collapse to one entry keeping the longest snippet, and
// results that have a snippet rank ahead of bare title-only results.
function mergeResults(groups, cap) {
  const byKey = new Map();
  let order = 0;
  for (const group of groups) {
    for (const result of group || []) {
      if (!result) continue;
      const key = dedupeKey(result.url);
      const existing = byKey.get(key);
      if (!existing) {
        byKey.set(key, { result, order: order++ });
      } else if ((result.snippet || '').length > (existing.result.snippet || '').length) {
        existing.result = { ...existing.result, snippet: result.snippet, source: result.source || existing.result.source };
      }
    }
  }
  return [...byKey.values()]
    .sort((a, b) => {
      const snippetDiff = (b.result.snippet ? 1 : 0) - (a.result.snippet ? 1 : 0);
      return snippetDiff !== 0 ? snippetDiff : a.order - b.order;
    })
    .slice(0, cap || MAX_RESULTS)
    .map((entry) => entry.result);
}

function dedupeAndCap(results) {
  return mergeResults([results]);
}

// Rank merged results by query-token overlap (title weighted), preferring
// official .gov.bd pages; drop results with zero overlap when better
// ones exist, so generic Tangail/Wikipedia pages stop crowding out the
// institution actually asked about.
const OFFICIAL_DOMAINS = [
  'nidw.gov.bd','bb.org.bd','bangladeshbank.org.bd','bteb.gov.bd','btebadmission.gov.bd',
  'techedu.gov.bd','educationboardresults.gov.bd','dhakaeducationboard.gov.bd',
  'dshe.gov.bd','moedu.gov.bd','banbeis.gov.bd','emis.gov.bd','police.gov.bd','fireservice.gov.bd','dot.gov.bd','bmet.gov.bd','bdris.gov.bd','epassport.gov.bd','mutation.land.gov.bd',
  'land.gov.bd','railway.gov.bd','gstadmission.ac.bd','du.ac.bd','bmd.gov.bd','gov.bd'
];
// Curated official sources for known Bangladesh services/topics. Free web
// search from a datacentre IP intermittently returns junk or nothing for
// these (SSC routine -> India/Indonesia, birth registration -> dictionary
// pages, land mutation -> empty; live matrix 2026-12-17), so the correct
// official page is always in the result set with an honest snippet. These
// never state changing dates/fees — they point to the official notice.
function officialSources(query) {
  const q = String(query || '').toLowerCase();
  const out = [];
  const add = (title, url, snippet) => { const r = validResult(title, url, snippet); if (r) out.push(r); };
  const isSsc = /\bssc\b|এসএসসি/.test(q), isHsc = /\bhsc\b|এইচএসসি/.test(q);
  if (isSsc || isHsc) {
    const exam = isHsc ? 'HSC' : 'SSC';
    if (/রেজাল্ট|ফলাফল|result/.test(q)) {
      add(exam + ' result — official education board results',
        'https://educationboardresults.gov.bd/',
        'Official Bangladesh education board results portal: choose exam (' + exam + '), year, board, enter roll and registration number. Result publication date is announced by the boards — check this site / your board notice, never guess a date.');
    } else {
      add(exam + ' routine — Dhaka Education Board (official)',
        'https://dhakaeducationboard.gov.bd/',
        exam + ' routine is published by the Inter-Education Board Coordination Committee and posted on each education board website (Dhaka board linked; same routine for all 9 general boards, Dakhil/Vocational separate). Check the board Notice/SSC-HSC Corner for the current routine PDF — dates can be revised, so confirm there before relying on any date.');
      add('Directorate of Secondary and Higher Education (DSHE)',
        'https://dshe.gov.bd/',
        'DSHE publishes secondary/higher-secondary notices including exam-related announcements. Check notices here and on your own board website for the current ' + exam + ' routine.');
    }
  }
  if (/(টাঙ্গাইল.*টেকনিক্যাল স্কুল|tangail.*technical school|tsc\.tangail)/.test(q))
    add('টাঙ্গাইল সরকারি টেকনিক্যাল স্কুল ও কলেজ (official)', 'https://tsc.tangail.gov.bd/',
      'Official website of Tangail Government Technical School and College (government, co-education, DTE/BTEB): Bajitpur Road, Adi Tangail, Tangail Sadar, Tangail 1900; EIIN 133685; BTEB institute code 54029; JSC/SSC/HSC (Vocational). Separate institution from Tangail Polytechnic Institute — never use Polytechnic facts for this school. Admission dates/seats/trades: check this official site/notice.');
  if (/polytechnic|পলিটেকনিক/.test(q) && /admission|ভর্তি|vorti/.test(q)) {
    if (/tangail|টাঙ্গাইল/.test(q)) add('Tangail Polytechnic Institute (official)',
      'https://tangail.polytech.gov.bd/',
      'Official website of Tangail Polytechnic Institute, Deula, Tangail. Admission is central online through BTEB after SSC — check the current admission notice for dates, GPA rules and fees.');
    add('BTEB admission portal (official)', 'https://btebadmission.gov.bd/',
      'Bangladesh Technical Education Board central online admission for diploma/polytechnic programmes. Apply here with SSC board, roll, registration and passing year; dates/fees/GPA rules are in the current BTEB admission policy — check the notice, never guess dates.');
    add('Bangladesh Technical Education Board (BTEB)', 'https://bteb.gov.bd/',
      'BTEB official site: diploma admission policy, notices and results.');
  }
  if (/(টেক্সটাইল|textile institute|titangail)/.test(q) && /(tangail|টাঙ্গাইল)/.test(q))
    add('Textile Institute, Tangail (official)', 'https://www.titangail.gov.bd/',
      'Government textile diploma institute under Department of Textiles (dot.gov.bd), Bajitpur Road, Tangail Sadar; EIIN 136245. Diploma courses/seats/dates: check the current dot.gov.bd/BTEB admission circular. Separate from Tangail Polytechnic and Tangail TSC.');
  if (/(টিটিসি|technical training cent|টেকনিক্যাল ট্রেনিং)/.test(q) && /(tangail|টাঙ্গাইল)/.test(q))
    add('Tangail Technical Training Centre — BMET skills courses', 'https://bmet.gov.bd/',
      'Tangail TTC is a government skills training centre under BMET at Nagor Jalfai, Tangail Sadar; EIIN 133683, BTEB code 54096. Short job/overseas-oriented courses — check BMET/TTC notice for current courses and admission. Separate from Tangail Polytechnic and Tangail TSC.');
  if (/eiin|ইআইআইএন|banbeis|ব্যানবেইস/.test(q))
    add('BANBEIS (official) — EIIN / education statistics', 'https://banbeis.gov.bd/',
      'BANBEIS (Ministry of Education) assigns the six-digit EIIN to recognised schools, colleges, madrasahs and technical institutions. Verify an institution by EIIN/name + district + upazila on BANBEIS/EMIS (apps.emis.gov.bd) or board lists; EIIN is an identifier, not a quality mark.');
  if (/(জিডি|online gd|general diary|থানায় জিডি)/.test(q))
    add('Online GD — Bangladesh Police (official)', 'https://gd.police.gov.bd/',
      'File a General Diary online: register with NID + live photo + mobile OTP, choose type and police station, submit, download digital GD copy with number. No government fee. Help 01320-001428. Emergency/crime: police station or 999.');
  if (/\bnid\b|জাতীয় পরিচয়|জাতীয় পরিচয়/.test(q))
    add('Bangladesh NID Application System (official)', 'https://services.nidw.gov.bd/',
      'Official NID services: new application, correction and address change. Helpline 105. Never pay a broker or share OTP/password.');
  if (/জন্ম নিবন্ধন|birth registration|birth certificate|bdris/.test(q))
    add('Birth registration — BDRIS (official)', 'https://bdris.gov.bd/',
      'Official online birth/death registration portal (BDRIS): apply or correct online, then submit printout with original documents at the registrar office (Union Parishad/Pourashava/City Corporation). Verify a certificate at everify.bdris.gov.bd with the 17-digit number and date of birth. Fees/payment: check the portal.');
  if (/পাসপোর্ট|passport/.test(q))
    add('Bangladesh e-Passport (official)', 'https://epassport.gov.bd/',
      'Official e-passport portal: apply online, pay fee, book biometric appointment, attend passport office in person. Fees and delivery times vary by pages/validity/speed — check the portal fee page.');
  if (/নামজারি|জমি|mutation|খতিয়ান|khatian/.test(q))
    add('Land mutation / e-namjari (official)', 'https://mutation.land.gov.bd/',
      'Official online mutation (namjari/kharij) portal: register with NID and mobile, apply with mouza/khatian/dag from deed and latest khatian, upload documents, pay online, AC (Land) hearing, download QR khatian and DCR. Mutation is not deed registration.');
  if (/ট্রেন|train|railway/.test(q))
    add('Bangladesh Railway e-ticket (official)', 'https://eticket.railway.gov.bd/',
      'Official Bangladesh Railway online ticket booking: routes, schedules, fares and seat availability. Buy only here or at station counters — avoid agents charging extra.');
  if (/বিশ্ববিদ্যালয় ভর্তি|university admission|gst|গুচ্ছ/.test(q))
    add('GST integrated university admission (official)', 'https://gstadmission.ac.bd/',
      'Official GST cluster admission portal for public universities: one test, many universities. Dates, fees and GPA rules change yearly — check the current circular on this site.');
  if (/সোনা|gold/.test(q))
    add('BAJUS — Bangladesh Jewellers Association', 'https://www.bajus.org/',
      'Gold shop prices in Bangladesh (per bhori = 11.664g, 22K/21K/18K/traditional) are announced by BAJUS and change with the market; making charge and VAT are added at purchase. Check the latest BAJUS announcement / reputable news for today\u2019s rate — do not rely on an old price.');
  if (/বিকাশ|bkash/.test(q))
    add('bKash (official) — charges', 'https://www.bkash.com/',
      'Official bKash site: send money to 5 Priyo Numbers free up to Tk 25,000/month, then Tk 5-10 per transfer; other numbers Tk 5 (monthly total up to Tk 25,000) then Tk 10; Tk 50 or less free. Cash out per Tk 1,000: agent Tk 18.50, Priyo Agent Tk 13.95 (first Tk 50,000/month), ATM Tk 14.90. Charges can change — check bkash.com / the app before transacting; helpline 16247.');
  if (/ডলার|\bdollar\b|\busd\b/.test(q))
    add('Bangladesh Bank (official)', 'https://www.bb.org.bd/',
      'Bangladesh Bank publishes official exchange-rate information. Bank and money-changer buying/selling rates differ slightly from any reference rate.');
  return out;
}
function rankResults(results, keywords, query) {
  const tokens = [...new Set(String(keywords || '').toLowerCase()
    .split(/[^\p{L}\p{M}\p{N}]+/u).filter(t => t.length >= 3))];
  if (!tokens.length || results.length < 2) return results.slice(0, MAX_RESULTS);
  const q = String(query || keywords || '').toLowerCase();
  const bdContext = BENGALI_RE.test(q) ||
    /(bangladesh|ssc|hsc|nid|bdt|taka|dhaka|tangail|polytechnic|bteb|gst)/.test(q);
  const wantWeather = /আবহাওয়া|আবহাওয়া|weather/.test(q);
  const wantDollar = /ডলার|dollar|usd/.test(q);
  const scored = results.map((r, i) => {
    const title = (r.title || '').toLowerCase();
    const snippet = (r.snippet || '').toLowerCase();
    const url = (r.url || '').toLowerCase();
    let host = '';
    try { host = new URL(r.url).hostname.toLowerCase(); } catch (e) {}
    let score = 0, titleHits = 0;
    for (const t of tokens) {
      if (title.includes(t)) { score += 3; titleHits++; }
      if (snippet.includes(t)) score += 1;
      if (url.includes(t)) score += 1;
    }
    if (host.endsWith('.gov.bd')) score += 6;
    else if (host.endsWith('.edu.bd') || host.endsWith('.ac.bd')) score += 5;
    if (OFFICIAL_DOMAINS.some(d => host === d || host.endsWith('.' + d))) score += 4;
    if (host.includes('wikipedia.org')) {
      // Wikipedia: first choice for encyclopaedic facts / explicit ask,
      // behind official sources for government + fresh facts.
      const explicitWiki = /wikipedia|উইকিপিডিয়া|উইকিপিডিয়া/.test(q);
      const freshOrOfficial = /(আজকের|সর্বশেষ|latest|today|price|দাম|weather|আবহাওয়া|আবহাওয়া|score|স্কোর|news|খবর|routine|রুটিন|result|ফলাফল|admission|ভর্তি|\bnid\b|passport|পাসপোর্ট|correction|সংশোধন|apply|আবেদন|\bfee\b|ফি)/.test(q);
      const encyclopaedic = /(who is|what is|where is|history|biography|capital|population|ইতিহাস|রাজধানী|জনসংখ্যা|সম্পর্কে|জীবনী|\bke\b|\bki\b)/.test(q);
      score += explicitWiki ? 15 : freshOrOfficial ? -4 : encyclopaedic ? 4 : -1;
      const detectedLang = wikiLangForQuery(q);
      if (detectedLang && host === detectedLang + '.wikipedia.org') score += 4; // own-language edition first
    }
    if (bdContext) {
      // Foreign look-alikes must not crowd BD answers: India NID design
      // school (admissions.nid.edu), US universities (usd.edu, sscok.edu),
      // Indonesia SSCASN, Nevada NID, India SSC commission.
      if (/\.edu$/.test(host) && !host.endsWith('.edu.bd')) score -= 7;
      if (/\.gov\.(in|id|au|uk)$/.test(host) || host.endsWith('.nic.in') ||
          host.endsWith('.go.id') || host.endsWith('.ac.id')) score -= 8;
      if (/(nidwater|sscok|sscasn|amtrak|train\.org)/.test(host)) score -= 8;
    }
    // Exact-data results first for weather/dollar: snippet carries a
    // number and a date, unlike generic forecast/index link pages.
    if (wantWeather && host.includes('wttr.in')) score += 10;
    if (wantDollar && host.includes('exchangerate-api')) score += 10;
    if (/খবর|\bnews\b/.test(q) && /(prothomalo\.com|bbc\.com|thedailystar\.net)/.test(host)) score += 12;
    if (/খবর|\bnews\b/.test(q) && /(news\.google\.com|feeds\.bbci\.co\.uk)/.test(host)) score += 16; // live RSS headline
    if (/খবর|\bnews\b/.test(q) && host.includes('wikipedia.org')) score -= 20; // never encyclopaedia for news
    if (/খবর|\bnews\b|ক্রিকেট|cricket/.test(q) && /^(mon|tue|wed|thu|fri|sat|sun),/i.test(snippet)) score += 8; // dated RSS headline beats generic news homepage
    if (/খবর|\bnews\b/.test(q) && /(বাংলাদেশের খবর|আজকের খবর|news update|breaking news|english newspaper)/.test(title) && !/^(mon|tue|wed|thu|fri|sat|sun),/i.test(snippet)) score -= 20;
    if (/ক্রিকেট|cricket/.test(q) && /(espncricinfo|cricinfo)\.com/.test(host)) score += 12;
    if (bdContext && /(britannica\.com|bangladesh\.com)$/.test(host.replace(/^www\./,''))) score -= 6;
    if (bdContext && /\.on\.ca$/.test(host)) score -= 8;
    if ((wantWeather || wantDollar) && /\d/.test(snippet) &&
        /(°c|bdt|updated|20\d\d)/i.test(snippet)) score += 3;
    return { r, i, score, titleHits, host };
  });
  const best = Math.max(...scored.map(x => x.score));
  // Stricter tail: weak-overlap results (old ranks 4-5 junk) are dropped
  // when clearly better results exist.
  const floor = Math.max(3, Math.ceil(best * 0.22));
  const kept = scored.filter(x => x.score >= floor)
    .sort((a, b) => b.score - a.score || a.i - b.i);
  // One result per host (NID duplicate services.nidw.gov.bd twice).
  const seenHosts = new Set(); const out = []; let wikiCount = 0;
  for (const x of kept) {
    const h = x.host.replace(/^www\./, '');
    if (h.endsWith('wikipedia.org')) {
      if (wikiCount >= 2) continue; // Bangla + English article may both help
      wikiCount++;
    }
    if (seenHosts.has(h)) continue;
    seenHosts.add(h); out.push(x.r);
    if (out.length >= MAX_RESULTS) break;
  }
  return out.length ? out : kept.slice(0, MAX_RESULTS).map(x => x.r);
}

// --- Tavily (only when TAVILY_API_KEY is configured) ----------------------
async function searchTavily(query, apiKey, timeoutMs) {
  const res = await fetchWithTimeout('https://api.tavily.com/search', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: 'Bearer ' + apiKey,
    },
    body: JSON.stringify({
      query,
      max_results: MAX_RESULTS,
      search_depth: 'basic',
      include_answer: false,
    }),
  }, timeoutMs);
  if (!res.ok) throw new Error('tavily-' + res.status);
  const data = await res.json();
  const results = Array.isArray(data && data.results) ? data.results : [];
  return dedupeAndCap(results.map((r) => validResult(r && r.title, r && r.url, r && r.content)));
}

// --- DuckDuckGo HTML -------------------------------------------------------
function decodeEntities(text) {
  return String(text || '')
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) => String.fromCodePoint(parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, dec) => String.fromCodePoint(parseInt(dec, 10)))
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&nbsp;/g, ' ')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&');
}

function stripTags(html) {
  return decodeEntities(String(html || '').replace(/<[^>]*>/g, ' '));
}

function unwrapDdgUrl(href) {
  if (!href) return '';
  const decoded = decodeEntities(href).trim();
  try {
    const url = new URL(decoded, 'https://duckduckgo.com');
    const target = url.searchParams.get('uddg');
    if (target) return target;
    if (/duckduckgo\.com$/i.test(url.hostname)) return ''; // internal/ad link
    return url.toString();
  } catch (e) {
    return '';
  }
}

function parseDdgHtml(html) {
  const results = [];
  const anchorRe = /<a\b([^>]*)>([\s\S]*?)<\/a>/gi;
  let match;
  while ((match = anchorRe.exec(html)) !== null) {
    const attrs = match[1];
    const classMatch = attrs.match(/class\s*=\s*"([^"]*)"/i) || attrs.match(/class\s*=\s*'([^']*)'/i);
    const classes = classMatch ? classMatch[1] : '';
    if (/\bresult__a\b/.test(classes)) {
      const hrefMatch = attrs.match(/href\s*=\s*"([^"]*)"/i) || attrs.match(/href\s*=\s*'([^']*)'/i);
      const result = validResult(stripTags(match[2]), unwrapDdgUrl(hrefMatch && hrefMatch[1]), '');
      if (result) results.push(result);
    } else if (/\bresult__snippet\b/.test(classes)) {
      // Snippets follow their result link in document order; attach each
      // one to the most recent result that does not have a snippet yet.
      for (let i = results.length - 1; i >= 0; i--) {
        if (!results[i].snippet) {
          results[i].snippet = cleanText(stripTags(match[2]), MAX_SNIPPET_CHARS);
          break;
        }
      }
    }
    if (results.length >= MAX_RESULTS && results.every((r) => r.snippet)) break;
  }
  return dedupeAndCap(results);
}

async function searchDuckDuckGo(query, timeoutMs) {
  const res = await fetchWithTimeout(
    'https://html.duckduckgo.com/html/?q=' + encodeURIComponent(query),
    {
      headers: {
        'User-Agent': BROWSER_UA,
        Accept: 'text/html,application/xhtml+xml',
        'Accept-Language': 'en-US,en;q=0.9',
      },
    },
    timeoutMs
  );
  if (!res.ok) throw new Error('ddg-' + res.status);
  return parseDdgHtml(await res.text());
}

// --- Bing HTML -------------------------------------------------------------
// Bing result links are /ck/a redirects whose u= param is the target,
// base64url-encoded, usually with an "a1" prefix. Decode it; never
// return the bing.com redirect itself as a source.
function unwrapBingUrl(href) {
  if (!href) return '';
  const decoded = decodeEntities(href).trim();
  try {
    const url = new URL(decoded, 'https://www.bing.com');
    if (/bing\.com$/i.test(url.hostname) && url.pathname.includes('/ck/a')) {
      let u = url.searchParams.get('u') || '';
      if (!u) return '';
      if (/^https?:\/\//i.test(u)) return u;
      if (u.startsWith('a1')) u = u.slice(2);
      u = u.replace(/-/g, '+').replace(/_/g, '/');
      while (u.length % 4) u += '=';
      const target = Buffer.from(u, 'base64').toString('utf8').trim();
      return /^https?:\/\//i.test(target) ? target : '';
    }
    if (/bing\.com$/i.test(url.hostname)) return ''; // internal link
    return url.toString();
  } catch (e) {
    return '';
  }
}

function parseBingHtml(html) {
  const results = [];
  const blocks = String(html || '').split(/<li[^>]*class="[^"]*\bb_algo\b[^"]*"[^>]*>/i).slice(1);
  for (const block of blocks) {
    const link = block.match(/<h2[^>]*>\s*<a[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/i) ||
                 block.match(/<h2[^>]*>[\s\S]*?<a[^>]*href='([^']+)'[^>]*>([\s\S]*?)<\/a>/i);
    if (!link) continue;
    const snip = block.match(/<p[^>]*>([\s\S]*?)<\/p>/i);
    const result = validResult(stripTags(link[2]), unwrapBingUrl(link[1]),
      snip ? stripTags(snip[1]) : '');
    if (result) results.push(result);
    if (results.length >= MAX_RESULTS + 3) break;
  }
  return dedupeAndCap(results);
}

async function searchBing(query, timeoutMs) {
  const res = await fetchWithTimeout(
    'https://www.bing.com/search?q=' + encodeURIComponent(query), // cc=BD returns no b_algo markup (tested 2026-12-17)
    {
      headers: {
        'User-Agent': BROWSER_UA,
        Accept: 'text/html',
        'Accept-Language': 'en-US,en;q=0.9', // bn locale also strips result markup
      },
    },
    timeoutMs
  );
  if (!res.ok) throw new Error('bing-' + res.status);
  return parseBingHtml(await res.text());
}

// --- Deterministic free data sources (weather / exchange rate) -----------
// Bing from a US datacentre IP returns junk for "Tangail weather" and
// USD/BDT (tested 2026-12-17). wttr.in weather and
// ExchangeRate-API open endpoint (reference rates) are free, keyless, and exact.
async function searchWeatherData(query, keywords, timeoutMs) {
  const place = bengaliToEnglishQuery(keywords)
    .replace(/\b(weather|today|forecast|bangladesh|price)\b/gi, '').trim();
  if (!place || place.length < 3) return [];
  // wttr.in JSON (keyless). Open-Meteo was tried first but its free
  // daily limit was already exhausted on shared IPs (2026-12-17).
  const res = await fetchWithTimeout(
    'https://wttr.in/' + encodeURIComponent(place) + '?format=j1',
    { headers: { Accept: 'application/json', 'User-Agent': 'MilrSearch/1.0' } },
    timeoutMs);
  if (!res.ok) throw new Error('wttr-' + res.status);
  const data = await res.json();
  const cur = data && Array.isArray(data.current_condition) && data.current_condition[0];
  if (!cur) return [];
  const area = data.nearest_area && data.nearest_area[0];
  const areaName = area && area.areaName && area.areaName[0] && area.areaName[0].value;
  const country = area && area.country && area.country[0] && area.country[0].value;
  const desc = cur.weatherDesc && cur.weatherDesc[0] && cur.weatherDesc[0].value;
  let snippet = (areaName || place) + (country ? ', ' + country : '') + ' now: ' +
    cur.temp_C + '°C (feels ' + cur.FeelsLikeC + '°C), ' + (desc || '') +
    ', humidity ' + cur.humidity + '%, wind ' + cur.windspeedKmph + ' km/h.';
  const today = data.weather && data.weather[0];
  if (today) {
    snippet += ' Today max ' + today.maxtempC + '°C, min ' + today.mintempC + '°C.';
  }
  const r = validResult((areaName || place) + ' weather forecast',
    'https://wttr.in/' + encodeURIComponent(place), snippet);
  return r ? [r] : [];
}

async function searchExchangeData(timeoutMs) {
  const res = await fetchWithTimeout(
    'https://open.er-api.com/v6/latest/USD', // frankfurter.app moved/broke 2026-12
    { headers: { Accept: 'application/json' } }, timeoutMs);
  if (!res.ok) throw new Error('fx-' + res.status);
  const data = await res.json();
  const rate = data && data.rates && data.rates.BDT;
  if (!rate) return [];
  const r = validResult('USD to BDT exchange rate',
    'https://www.exchangerate-api.com/',
    'Reference rate: 1 USD = ' + rate + ' BDT' +
      (data.time_last_update_utc ? ' (updated ' + data.time_last_update_utc + ')' : '') +
      '. Bank/money-changer rates in Bangladesh may differ slightly.');
  return r ? [r] : [];
}

// --- News / cricket RSS (keyless, live headlines) -------------------------
// Bing/Wikipedia return stale encyclopaedia pages for "আজকের খবর" and
// cricket score. Public RSS feeds give today's actual headlines.
function parseRssItems(xml, max) {
  const items = [];
  const blocks = String(xml || '').split(/<item[\s>]/i).slice(1);
  for (const block of blocks) {
    const pick = (tag) => {
      const m = block.match(new RegExp('<' + tag + '[^>]*>([\\s\\S]*?)</' + tag + '>', 'i'));
      return m ? stripTags(m[1].replace(/<!\[CDATA\[|\]\]>/g, '')) : '';
    };
    const title = pick('title'), link = pick('link').replace(/\s+/g, '');
    const desc = pick('description'), date = pick('pubDate');
    const r = validResult(title, link,
      (date ? date + ' — ' : '') + desc);
    if (r) items.push(r);
    if (items.length >= (max || 4)) break;
  }
  return items;
}
async function searchRss(url, timeoutMs, max) {
  const res = await fetchWithTimeout(url,
    { headers: { Accept: 'application/rss+xml, application/xml, text/xml', 'User-Agent': BROWSER_UA } },
    timeoutMs);
  if (!res.ok) throw new Error('rss-' + res.status);
  return parseRssItems(await res.text(), max);
}
async function searchNewsData(timeoutMs, query) {
  // Prothom Alo /feed returns empty and Daily Star RSS is stale
  // (checked 2026-12-23); Google News BD RSS (top + place/topic
  // search) and BBC Bangla give today's actual headlines, keyless.
  const q = String(query || '');
  const placeMatch = q.match(/^(.{2,30}?)(?:ের|র)\s+(?:খবর|সংবাদ)/);
  const place = placeMatch && !/^(আজকে|আজ|এখন|সকাল|দেশ|বাংলাদেশ)$/.test(placeMatch[1].trim())
    ? placeMatch[1].trim() : '';
  const g = (term, lang) => 'https://news.google.com/rss' +
    (term ? '/search?q=' + encodeURIComponent(term) : '') +
    '?hl=' + lang + '&gl=BD&ceid=BD:' + lang;
  const feeds = place
    ? [g(place, 'bn'), g(place, 'en')]
    : [g('', 'bn'), 'https://feeds.bbci.co.uk/bengali/rss.xml'];
  const groups = await Promise.all(feeds.map(u =>
    searchRss(u, timeoutMs, 6).then(items => items.sort((a,b)=>
      (Date.parse((b.snippet||'').split(' — ')[0])||0)-(Date.parse((a.snippet||'').split(' — ')[0])||0)).slice(0,3)).catch(() => [])));
  // Interleave so one outlet does not fill every slot.
  const out = [];
  for (let i = 0; i < 3; i++) for (const g of groups) if (g[i]) out.push(g[i]);
  return dedupeAndCap(out).slice(0, 5);
}
async function searchCricketData(timeoutMs) {
  // ESPNcricinfo Bangladesh feed: latest Bangladesh cricket headlines.
  // It is NOT a ball-by-ball live score; snippet dates make that clear,
  // and chat instruction forbids inventing a score not in the results.
  return searchRss('https://www.espncricinfo.com/rss/content/story/feeds/25.xml',
    timeoutMs, 4);
}

// --- Wikipedia (first-class source) ----------------------------------------
// Language of the question -> Wikipedia edition. Script detection covers
// Bangla/Hindi/Arabic/Urdu/Japanese/Chinese/Korean/Russian/Greek/Hebrew/
// Thai/Tamil/Telugu/...; a few distinctive Latin-script words cover
// Spanish/French/German/Portuguese/Italian/Dutch/Turkish/Indonesian.
// Returns null for English/unknown (English Wikipedia is always queried).
function wikiLangForQuery(query) {
  const q = String(query || '');
  if (/[\u3040-\u30FF]/.test(q)) return 'ja';            // kana
  if (/[\uAC00-\uD7AF]/.test(q)) return 'ko';            // Hangul
  if (/[\u4E00-\u9FFF]/.test(q)) return 'zh';            // Han
  if (/[\u0980-\u09FF]/.test(q)) return 'bn';            // Bengali
  if (/[\u0900-\u097F]/.test(q)) return 'hi';            // Devanagari
  if (/[\u0B80-\u0BFF]/.test(q)) return 'ta';
  if (/[\u0C00-\u0C7F]/.test(q)) return 'te';
  if (/[\u0C80-\u0CFF]/.test(q)) return 'kn';
  if (/[\u0D00-\u0D7F]/.test(q)) return 'ml';
  if (/[\u0A80-\u0AFF]/.test(q)) return 'gu';
  if (/[\u0A00-\u0A7F]/.test(q)) return 'pa';
  if (/[\u0B00-\u0B7F]/.test(q)) return 'or';
  if (/[\u0D80-\u0DFF]/.test(q)) return 'si';
  if (/[\u0600-\u06FF]/.test(q))                         // Arabic script
    return /[\u0679\u0688\u0691\u06BE\u06D2]/.test(q) ? 'ur' : 'ar';
  if (/[\u0590-\u05FF]/.test(q)) return 'he';
  if (/[\u0370-\u03FF]/.test(q)) return 'el';
  if (/[\u0400-\u04FF]/.test(q)) return /[їєґ]/i.test(q) ? 'uk' : 'ru';
  if (/[\u0E00-\u0E7F]/.test(q)) return 'th';
  if (/[\u1000-\u109F]/.test(q)) return 'my';
  if (/[\u1780-\u17FF]/.test(q)) return 'km';
  const words = ' ' + q.toLowerCase().replace(/[^\p{L}]+/gu, ' ') + ' ';
  const has = (...ws) => ws.some(w => words.includes(' ' + w + ' '));
  if (has('qué','cómo','cuál','cuándo','dónde')) return 'es';
  if (has('quoi','quand','pourquoi','comment','où')) return 'fr';
  if (has('was','wer','wo','wann','warum','wie','der','die','das','und')) return 'de';
  if (has('qual','quando','onde','porque','como')) return 'pt';
  if (has('cosa','quando','dove','perché','come','chi')) return 'it';
  if (has('wat','waar','wanneer','waarom','hoe','het','een')) return 'nl';
  if (has('ne','nerede','zaman','neden','nasıl','kim')) return 'tr';
  if (has('apa','siapa','kapan','mengapa','bagaimana','yang','dan')) return 'id';
  return null;
}

// Banglish -> English keywords for the English Wikipedia query, so
// "tangail er bikhyato khabar ki" searches "tangail famous food".
const BANGLISH_TO_EN = {
  bikhyato:'famous', bikkhato:'famous', khabar:'food', rajdhani:'capital',
  jonosongkha:'population', jonoshonkha:'population', itihas:'history',
  itihash:'history', biggan:'science', desh:'country', sohor:'city',
  shohor:'city', jela:'district', nodi:'river', pahar:'mountain',
  sagor:'sea', dweep:'island', bhasha:'language', dhormo:'religion',
  orthoniti:'economy', shikkha:'education', kobi:'poet', lekhok:'writer',
  gayok:'singer', juddho:'war', andolon:'movement', shadhinota:'independence',
  jatiyo:'national', sorkari:'government', bishwabidyaloy:'university',
  gram:'village', manush:'people', jonmo:'born', mrityu:'death'
};
const BANGLISH_STOP = new Set(('er r ki keno kothay kobe kivabe kemne somporke bolo ' +
  'bolun jante chai theke wikipedia theke bolo amake dao din').split(' '));
function wikiQueryText(keywords) {
  const out = [];
  for (const token of String(keywords || '').split(/\s+/)) {
    const lower = token.toLowerCase();
    if (!token || BANGLISH_STOP.has(lower)) continue;
    if (lower === 'wikipedia' || token === 'উইকিপিডিয়া' || token === 'উইকিপিডিয়া') continue;
    out.push(BANGLISH_TO_EN[lower] || token);
  }
  return out.join(' ').trim() || String(keywords || '').trim();
}

// One Wikipedia API call: full-text search (generator=search searches page
// *content*, unlike opensearch which only matches titles) + intro extract
// + canonical URL + last-updated date. Disambiguation pages are dropped.
// Falls back to the plain list=search snippet API if extracts come back
// empty. Snippet is capped ~750 chars and ends with the update date so
// Milr can cite "Wikipedia, updated <date>" honestly.
async function searchWikipedia(query, lang, timeoutMs, detailed) {
  const deadline = Date.now() + Math.max(1, timeoutMs || WIKI_TIMEOUT_MS);
  const left = () => Math.max(1, deadline - Date.now());
  const source = 'Wikipedia (' + lang + ')';
  try {
    const params = new URLSearchParams({
      action: 'query', generator: 'search', gsrsearch: query,
      gsrnamespace: '0', gsrlimit: '3',
      prop: 'extracts|info|pageprops', exintro: '1', explaintext: '1',
      exchars: detailed ? '3500' : '900', inprop: 'url', ppprop: 'disambiguation',
      format: 'json', formatversion: '2',
    });
    const res = await fetchWithTimeout(
      'https://' + lang + '.wikipedia.org/w/api.php?' + params.toString(),
      { headers: { 'User-Agent': WIKI_UA, Accept: 'application/json' } },
      Math.min(left(), Math.max(800, Math.floor((timeoutMs || WIKI_TIMEOUT_MS) * 0.65)))
    );
    if (!res.ok) throw new Error('wiki-' + res.status);
    const data = await res.json();
    const pages = data && data.query && Array.isArray(data.query.pages) ? data.query.pages : [];
    const results = pages
      .filter(pg => pg && pg.title && !(pg.pageprops && 'disambiguation' in pg.pageprops) &&
        !/\(disambiguation\)$/i.test(pg.title))
      .sort((a, b) => (a.index || 99) - (b.index || 99))
      .map(pg => {
        const url = pg.fullurl || ('https://' + lang + '.wikipedia.org/wiki/' +
          encodeURIComponent(String(pg.title).replace(/ /g, '_')));
        let snippet = cleanText(pg.extract || '', detailed ? 2400 : 650);
        const updated = pg.touched ? String(pg.touched).slice(0, 10) : '';
        if (snippet && updated) snippet += ' [Wikipedia, updated ' + updated + ']';
        return validResult(pg.title, url, snippet, source, detailed ? 2600 : 760);
      })
      .filter(Boolean);
    if (results.length) return dedupeAndCap(results);
  } catch (e) { /* fall through to snippet search */ }
  const res = await fetchWithTimeout(
    'https://' + lang + '.wikipedia.org/w/api.php?action=query&list=search' +
      '&srnamespace=0&srlimit=' + MAX_RESULTS + '&srprop=snippet' +
      '&format=json&formatversion=2&srsearch=' + encodeURIComponent(query),
    { headers: { 'User-Agent': WIKI_UA, Accept: 'application/json' } },
    left()
  );
  if (!res.ok) throw new Error('wiki-' + res.status);
  const data = await res.json();
  const hits = data && data.query && Array.isArray(data.query.search) ? data.query.search : [];
  return dedupeAndCap(hits.map((hit) => {
    const title = hit && typeof hit.title === 'string' ? hit.title : '';
    if (!title || /\(disambiguation\)$/i.test(title)) return null;
    const url = 'https://' + lang + '.wikipedia.org/wiki/' +
      encodeURIComponent(title.replace(/ /g, '_'));
    return validResult(title, url, stripTags(hit.snippet || ''), source);
  }));
}

// Wikipedia source promises for a query: English always, plus the
// question's own language edition when it is not English (Bangla script
// -> bn.wikipedia, Hindi -> hi, Japanese -> ja, ...).
function wikiSources(query, keywords, timeoutMs, detailedFlag) {
  // The client searches the clean topic only, so the বিস্তারিত flag is
  // lost from the query text — it rides as &detailed=1 instead. Without
  // it a detailed ask got a 650-char truncated excerpt.
  const detailed = !!detailedFlag || /(বিস্তারিত|সব কিছু|সবকিছু|in detail|detailed|everything about)/i.test(String(query || ''));
  const sources = [searchWikipedia(wikiQueryText(keywords), 'en', timeoutMs, detailed)];
  const detected = wikiLangForQuery(query);
  if (detected && detected !== 'en')
    sources.push(searchWikipedia(wikiQueryText(keywords), detected, timeoutMs, detailed));
  if (BENGALI_RE.test(query)) {
    const enQuery = bengaliToEnglishQuery(keywords);
    if (enQuery && enQuery.toLowerCase() !== wikiQueryText(keywords).toLowerCase())
      sources.push(searchWikipedia(enQuery, 'en', timeoutMs, detailed));
  }
  return sources;
}

// Run all source promises in parallel and merge whatever they return.
// Resolves when every source has settled, or MERGE_GRACE_MS after the
// first non-empty source (so a slow/bot-walled loser cannot stall a good
// answer), or at the deadline — whichever comes first. Never rejects.
function collectMerged(promises, deadline) {
  return new Promise((resolve) => {
    const groups = promises.map(() => []);
    let settled = 0;
    let firstSuccessAt = 0;
    let timer = null;
    let finished = false;

    const finish = () => {
      if (finished) return;
      finished = true;
      if (timer) clearTimeout(timer);
      resolve(mergeResults(groups, 15)); // rankResults caps to MAX after scoring
    };
    const schedule = () => {
      if (finished) return;
      if (timer) clearTimeout(timer);
      const now = Date.now();
      let wakeAt = deadline;
      if (firstSuccessAt) wakeAt = Math.min(wakeAt, firstSuccessAt + MERGE_GRACE_MS);
      timer = setTimeout(finish, Math.max(0, wakeAt - now));
    };

    if (!promises.length) return finish();
    schedule();
    promises.forEach((promise, index) => {
      promise.then(
        (results) => {
          if (Array.isArray(results) && results.length) {
            groups[index] = results;
            if (!firstSuccessAt) firstSuccessAt = Date.now();
          }
        },
        () => { /* a failed source just contributes nothing */ }
      ).then(() => {
        settled += 1;
        if (settled >= promises.length) finish();
        else schedule();
      });
    });
  });
}

function readDetailed(req) {
  if (req.query && (req.query.detailed === '1' || req.query.detailed === 'true')) return true;
  try {
    const url = new URL(req.url || '', 'http://localhost');
    const d = url.searchParams.get('detailed');
    return d === '1' || d === 'true';
  } catch (e) { return false; }
}
function readQuery(req) {
  if (req.query && typeof req.query.q === 'string') return req.query.q;
  try {
    const url = new URL(req.url || '', 'http://localhost');
    return url.searchParams.get('q') || '';
  } catch (e) {
    return '';
  }
}

// Brief in-memory cache (per warm serverless instance): a good result
// set survives upstream flakiness for repeat/common queries.
const RESULT_CACHE = new Map();
const CACHE_TTL_MS = 5 * 60 * 1000;
function cacheGet(key) {
  const hit = RESULT_CACHE.get(key);
  if (!hit) return null;
  if (Date.now() - hit.at > CACHE_TTL_MS) { RESULT_CACHE.delete(key); return null; }
  return hit.results;
}
function cacheSet(key, results) {
  if (!results || results.length < 2) return;
  if (RESULT_CACHE.size > 60) RESULT_CACHE.delete(RESULT_CACHE.keys().next().value);
  RESULT_CACHE.set(key, { at: Date.now(), results });
}

module.exports = async function handler(req, res) {
  try {
    applyCors(req, res);
    if (req.method === 'OPTIONS') {
      res.statusCode = 204;
      return res.end();
    }
    if (req.method !== 'GET') {
      return sendJson(res, 405, { results: [], error: 'method_not_allowed' });
    }

    const query = readQuery(req).trim().slice(0, MAX_QUERY_CHARS);
    if (!query) return sendJson(res, 400, { results: [], error: 'missing_q' });
    const detailedFlag = readDetailed(req);
    const cacheKey = query.toLowerCase().replace(/\s+/g, ' ') + (detailedFlag ? '|detailed' : '');
    const cached = cacheGet(cacheKey);
    if (cached) {
      res.setHeader('Cache-Control', 'public, max-age=300');
      return sendJson(res, 200, { results: cached });
    }
    if (searchRateLimited(req)) {
      res.setHeader('Retry-After', '60');
      res.setHeader('Cache-Control', 'no-store');
      return sendJson(res, 429, { results: [], error: 'rate_limited' });
    }

    const deadline = Date.now() + TOTAL_TIMEOUT_MS;
    const remaining = () => Math.max(0, deadline - Date.now());
    let results = [];

    const keywords = extractKeywords(query);
    // Explicit Wikipedia ask: Wikipedia only, return as soon as it
    // answers. Waiting on Bing/DDG merge grace made the client abort
    // the whole search and chat fell back despite Wikipedia working.
    if (/wikipedia|উইকিপিডিয়া|উইকিপিডিয়া/i.test(query)) {
      const wikiOnly = await collectMerged(
        wikiSources(query, keywords, Math.min(WIKI_TIMEOUT_MS, remaining()), detailedFlag),
        Date.now() + Math.min(5500, remaining()));
      const ranked = rankResults(wikiOnly, keywords, query);
      if (ranked.length) {
        cacheSet(cacheKey, ranked);
        res.setHeader('Cache-Control', 'public, max-age=300');
        return sendJson(res, 200, { results: ranked });
      }
      // Wikipedia returned nothing: fall through to full search below.
    }
    const webQuery = expandWebQuery(query, keywords);
    const rankTokens = keywords + ' ' + bengaliToEnglishQuery(keywords) + ' ' + webQuery;
    const official = officialSources(query);
    const tavilyKey = process.env.TAVILY_API_KEY;
    if (tavilyKey && remaining() > 0) {
      // Wikipedia is merged even when Tavily is configured — Tavily alone
      // must not crowd out the encyclopaedia source.
      const tavilyUntil = Date.now() + Math.min(5500, remaining());
      const mergedTavily = await collectMerged([
        searchTavily(query, tavilyKey, Math.min(TAVILY_TIMEOUT_MS, remaining())),
        ...wikiSources(query, keywords, Math.min(WIKI_TIMEOUT_MS, remaining()), detailedFlag),
      ], tavilyUntil);
      results = rankResults(mergeResults([official, mergedTavily], 15), rankTokens, query);
      if (results.length < 2) results = []; // fall through to full sources
    }
    if (!results.length && remaining() > 0) {
      const buildSources = (until) => {
        const left = () => Math.max(0, until - Date.now());
        const wikiTimeout = Math.min(WIKI_TIMEOUT_MS, left());
        const sources = [
          searchBing(webQuery, Math.min(BING_TIMEOUT_MS, left())),
          searchDuckDuckGo(webQuery, Math.min(DDG_TIMEOUT_MS, left())),
          ...wikiSources(query, keywords, wikiTimeout, detailedFlag),
        ];
        if (/আবহাওয়া|আবহাওয়া|\bweather\b/i.test(query))
          sources.unshift(searchWeatherData(query, keywords, Math.min(BING_TIMEOUT_MS, left())));
        if (/ডলার|\bdollar\b|\busd\b/i.test(query))
          sources.unshift(searchExchangeData(Math.min(BING_TIMEOUT_MS, left())));
        if (/খবর|\bnews\b/i.test(query))
          sources.unshift(searchNewsData(Math.min(BING_TIMEOUT_MS, left()), query));
        if (/ক্রিকেট|cricket/i.test(query))
          sources.unshift(searchCricketData(Math.min(BING_TIMEOUT_MS, left())));
        if (/nid|ssc|hsc|admission|ভর্তি|সরকারি|government|polytechnic|পলিটেকনিক|জন্ম|পাসপোর্ট|নামজারি|ট্রেন/i.test(query + ' ' + webQuery))
          sources.push(searchBing(webQuery + ' site:gov.bd', Math.min(BING_TIMEOUT_MS, left())));
        if (BENGALI_RE.test(query)) {
          const enQuery = bengaliToEnglishQuery(keywords);
          if (enQuery && enQuery.toLowerCase() !== keywords.toLowerCase())
            sources.push(searchBing(expandWebQuery(query, enQuery), Math.min(BING_TIMEOUT_MS, left())));
        }
        return sources;
      };
      // First pass gets most of the budget; if it comes back empty/thin
      // (upstream flake — a live school search once returned []), retry
      // once with simplified/alternate queries in the remaining budget.
      const firstUntil = Date.now() + Math.min(5500, remaining());
      let merged = await collectMerged(buildSources(firstUntil), firstUntil);
      if (merged.length < 2 && remaining() > 1200) {
        const enQuery = bengaliToEnglishQuery(keywords);
        const retryQueries = [...new Set([
          webQuery, enQuery ? enQuery + ' Bangladesh' : '', keywords,
        ].filter(Boolean))];
        const retrySources = [];
        for (const rq of retryQueries.slice(0, 2)) {
          retrySources.push(searchBing(rq, Math.min(BING_TIMEOUT_MS, remaining())));
          retrySources.push(searchDuckDuckGo(rq, Math.min(DDG_TIMEOUT_MS, remaining())));
        }
        retrySources.push(...wikiSources(query, keywords,
          Math.min(WIKI_TIMEOUT_MS, remaining())));
        const retryMerged = await collectMerged(retrySources, deadline);
        merged = mergeResults([merged, retryMerged], 15);
      }
      results = rankResults(mergeResults([official, merged], 15), rankTokens, query);
      // Official sources guarantee a relevant answer path even if every
      // upstream failed; never return empty for known BD services.
      if (!results.length && official.length) results = official.slice(0, MAX_RESULTS);
    }

    if (!results.length) {
      res.setHeader('Cache-Control', 'no-store');
      return sendJson(res, 200, { results: [], error: 'no_results' });
    }
    cacheSet(cacheKey, results);
    res.setHeader('Cache-Control', 'public, max-age=300');
    return sendJson(res, 200, { results });
  } catch (e) {
    // Never throw unhandled: the client just chats without search context.
    try {
      return sendJson(res, 200, { results: [], error: 'search_failed' });
    } catch (ignored) {
      return undefined;
    }
  }
};
