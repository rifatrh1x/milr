// Milr web search — Vercel serverless function (GET /api/search?q=...).
//
// Gives Milr fresh facts without any required API key:
//   1. If TAVILY_API_KEY is set in the Vercel project env, Tavily is tried
//      first (the key is read only from the environment, never logged and
//      never returned to the client).
//   2. Otherwise (or if Tavily fails/returns nothing): Bing HTML,
//      DuckDuckGo's HTML results page AND Wikipedia full-text search run
//      in parallel and their results are merged/deduped/ranked (official
//      .gov.bd/.edu.bd boosted). Bengali/service queries get Bangladesh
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
const MERGE_GRACE_MS = 2800; // Bing (~1-2s) must not be cut off by fast Wikipedia
const BROWSER_UA =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 ' +
  '(KHTML, like Gecko) Chrome/126.0 Safari/537.36';
const WIKI_UA = 'MilrSearch/1.0 (https://milr-gamma.vercel.app)';

function sendJson(res, status, obj) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json');
  res.end(JSON.stringify(obj));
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
  return String(value || '')
    .replace(/\s+/g, ' ')
    // Tag-stripping leaves "Bangladesh ." — pull punctuation back in.
    .replace(/\s+([.,;:!?%\)\]])/g, '$1')
    .replace(/([\(\[])\s+/g, '$1')
    .trim()
    .slice(0, maxChars);
}

function validResult(title, url, snippet) {
  const cleanTitle = cleanText(title, MAX_TITLE_CHARS);
  const cleanUrl = typeof url === 'string' ? url.trim() : '';
  if (!cleanTitle || !/^https?:\/\//i.test(cleanUrl)) return null;
  // Adult/spam domains have leaked into DDG results for Bengali queries.
  if (/(xvideos|xnxx|pornhub|xhamster|redtube|youporn)/i.test(cleanUrl)) return null;
  return { title: cleanTitle, url: cleanUrl, snippet: cleanText(snippet, MAX_SNIPPET_CHARS) };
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
  'please tell explain give list find show search ' +
  'much many more most other another same own ' +
  'established founded admission admissions course courses address contact located website ' +
  'have has had having get got make made'
).split(' '));

const BENGALI_RE = /[\u0980-\u09FF]/;

// Bengali question/instruction words stripped like English stopwords, so
// "টাঙ্গাইল সরকারি টেকনিক্যাল স্কুল ও কলেজ কোথায়?" searches the institution
// name, not the question words (2026-12-17 relevance fix).
const BENGALI_STOPWORDS = new Set((
  'কোথায় কোথায় কবে কখন কী কি কেমন কেন কত কোন কে সম্পর্কে বলো বলুন জানতে চাই কীভাবে কিভাবে কেমনে ' +
  'তথ্য দাও দিন খোঁজ কর খুঁজে খুঁজুন সার্চ গুগল ও এবং এর এতে আছে হয় হয় ' +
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
  'ক্রিকেট':'cricket','স্কোর':'score','ভর্তি':'admission'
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
  if (/খবর|\bnews\b/.test(q))
    return 'Bangladesh latest news today Prothom Alo Daily Star';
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
  if (BENGALI_RE.test(q)) return keywords + ' Bangladesh';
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
        existing.result = { ...existing.result, snippet: result.snippet };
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
    if (host.includes('wikipedia.org')) score -= 2;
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
  const seenHosts = new Set(); const out = [];
  for (const x of kept) {
    let h = x.host.replace(/^www\./, '');
    if (h.endsWith('wikipedia.org')) h = 'wikipedia.org';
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
async function searchNewsData(timeoutMs) {
  const feeds = [
    'https://www.prothomalo.com/feed',
    'https://feeds.bbci.co.uk/bengali/rss.xml',
    // Daily Star frontpage RSS is stale (2022 items, checked 2026-12-17) — excluded.
  ];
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

// --- Wikipedia full-text search --------------------------------------------
// action=query&list=search searches page *content* (unlike opensearch,
// which only matches titles) and returns an HTML snippet per hit, so a
// full question or its keywords both find the right article. The article
// URL is constructed from the title.
async function searchWikipedia(query, lang, timeoutMs) {
  const res = await fetchWithTimeout(
    'https://' + lang + '.wikipedia.org/w/api.php?action=query&list=search' +
      '&srnamespace=0&srlimit=' + MAX_RESULTS + '&srprop=snippet' +
      '&format=json&formatversion=2&srsearch=' + encodeURIComponent(query),
    { headers: { 'User-Agent': WIKI_UA, Accept: 'application/json' } },
    timeoutMs
  );
  if (!res.ok) throw new Error('wiki-' + res.status);
  const data = await res.json();
  const hits = data && data.query && Array.isArray(data.query.search) ? data.query.search : [];
  return dedupeAndCap(hits.map((hit) => {
    const title = hit && typeof hit.title === 'string' ? hit.title : '';
    if (!title) return null;
    const url = 'https://' + lang + '.wikipedia.org/wiki/' +
      encodeURIComponent(title.replace(/ /g, '_'));
    return validResult(title, url, stripTags(hit.snippet || ''));
  }));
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
    const cacheKey = query.toLowerCase().replace(/\s+/g, ' ');
    const cached = cacheGet(cacheKey);
    if (cached) {
      res.setHeader('Cache-Control', 'public, max-age=300');
      return sendJson(res, 200, { results: cached });
    }

    const deadline = Date.now() + TOTAL_TIMEOUT_MS;
    const remaining = () => Math.max(0, deadline - Date.now());
    let results = [];

    const tavilyKey = process.env.TAVILY_API_KEY;
    if (tavilyKey && remaining() > 0) {
      try {
        results = await searchTavily(query, tavilyKey, Math.min(TAVILY_TIMEOUT_MS, remaining()));
      } catch (e) { results = []; }
    }
    if (!results.length && remaining() > 0) {
      const keywords = extractKeywords(query);
      const webQuery = expandWebQuery(query, keywords);
      const rankTokens = keywords + ' ' + bengaliToEnglishQuery(keywords) + ' ' + webQuery;
      const official = officialSources(query);
      const buildSources = (until) => {
        const left = () => Math.max(0, until - Date.now());
        const wikiTimeout = Math.min(WIKI_TIMEOUT_MS, left());
        const sources = [
          searchBing(webQuery, Math.min(BING_TIMEOUT_MS, left())),
          searchDuckDuckGo(webQuery, Math.min(DDG_TIMEOUT_MS, left())),
          searchWikipedia(keywords, 'en', wikiTimeout),
        ];
        if (/আবহাওয়া|আবহাওয়া|\bweather\b/i.test(query))
          sources.unshift(searchWeatherData(query, keywords, Math.min(BING_TIMEOUT_MS, left())));
        if (/ডলার|\bdollar\b|\busd\b/i.test(query))
          sources.unshift(searchExchangeData(Math.min(BING_TIMEOUT_MS, left())));
        if (/খবর|\bnews\b/i.test(query))
          sources.unshift(searchNewsData(Math.min(BING_TIMEOUT_MS, left())));
        if (/ক্রিকেট|cricket/i.test(query))
          sources.unshift(searchCricketData(Math.min(BING_TIMEOUT_MS, left())));
        if (/nid|ssc|hsc|admission|ভর্তি|সরকারি|government|polytechnic|পলিটেকনিক|জন্ম|পাসপোর্ট|নামজারি|ট্রেন/i.test(query + ' ' + webQuery))
          sources.push(searchBing(webQuery + ' site:gov.bd', Math.min(BING_TIMEOUT_MS, left())));
        if (keywords.toLowerCase() !== query.toLowerCase())
          sources.push(searchWikipedia(query, 'en', wikiTimeout));
        if (BENGALI_RE.test(query)) {
          sources.push(searchWikipedia(keywords, 'bn', wikiTimeout));
          const enQuery = bengaliToEnglishQuery(keywords);
          if (enQuery && enQuery.toLowerCase() !== keywords.toLowerCase()) {
            sources.push(searchWikipedia(enQuery, 'en', wikiTimeout));
            sources.push(searchBing(expandWebQuery(query, enQuery), Math.min(BING_TIMEOUT_MS, left())));
          }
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
        retrySources.push(searchWikipedia(keywords, BENGALI_RE.test(query) ? 'bn' : 'en',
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
