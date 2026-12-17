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
const TOTAL_TIMEOUT_MS = 7000;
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
  'দাম':'price','আজ':'today','সংশোধন':'correction','পরীক্ষা':'exam'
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
  if (/ডলার|\bdollar\b|\busd\b|exchange rate/.test(q))
    return 'USD to BDT exchange rate today Bangladesh Bank dollar price';
  if (/আবহাওয়া|আবহাওয়া|\bweather\b/.test(q))
    return base.replace(/\b(weather|today|price)\b/gi,'').trim() + ' weather forecast Bangladesh';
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
  'nidw.gov.bd','bb.org.bd','bangladeshbank.org.bd','bteb.gov.bd',
  'techedu.gov.bd','educationboardresults.gov.bd','dhakaeducationboard.gov.bd',
  'du.ac.bd','bmd.gov.bd','weather.gov.bd','gov.bd'
];
function rankResults(results, keywords) {
  const tokens = [...new Set(String(keywords || '').toLowerCase()
    .split(/[^\p{L}\p{M}\p{N}]+/u).filter(t => t.length >= 3))];
  if (!tokens.length || results.length < 2) return results;
  const scored = results.map((r, i) => {
    const title = (r.title || '').toLowerCase();
    const snippet = (r.snippet || '').toLowerCase();
    const url = (r.url || '').toLowerCase();
    let host = '';
    try { host = new URL(r.url).hostname.toLowerCase(); } catch (e) {}
    let score = 0;
    for (const t of tokens) {
      if (title.includes(t)) score += 3;
      if (snippet.includes(t)) score += 1;
      if (url.includes(t)) score += 1;
    }
    if (host.endsWith('.gov.bd')) score += 6;
    else if (host.endsWith('.edu.bd') || host.endsWith('.ac.bd')) score += 5;
    if (OFFICIAL_DOMAINS.some(d => host === d || host.endsWith('.' + d))) score += 4;
    if (host.includes('wikipedia.org')) score -= 2; // demote vs real web hits
    // Bangladesh-context queries: India's SSC (Staff Selection
    // Commission, ssc.gov.in) must not outrank BD education boards.
    if ((host.endsWith('.gov.in') || host.endsWith('.nic.in')) &&
        /(bangladesh|ssc|hsc|nid|ঢাকা|বাংলা)/.test(tokens.join(' '))) score -= 6;
    return { r, i, score };
  });
  const best = Math.max(...scored.map(x => x.score));
  const kept = scored.filter(x => x.score > 0); // zero-overlap spam/ads never shown
  return kept.sort((a, b) => b.score - a.score || a.i - b.i)
    .slice(0, MAX_RESULTS).map(x => x.r);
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
      // Keywords for DDG and Wikipedia, plus Wikipedia on the original
      // query in case the exact phrasing matches better. Bengali queries
      // also search bn.wikipedia.org. All run in parallel; results are
      // merged/deduped with snippet-bearing results preferred.
      const keywords = extractKeywords(query);
      const webQuery = expandWebQuery(query, keywords);
      const wikiTimeout = Math.min(WIKI_TIMEOUT_MS, remaining());
      const sources = [
        searchBing(webQuery, Math.min(BING_TIMEOUT_MS, remaining())),
        searchDuckDuckGo(webQuery, Math.min(DDG_TIMEOUT_MS, remaining())),
        searchWikipedia(keywords, 'en', wikiTimeout),
      ];
      if (/আবহাওয়া|আবহাওয়া|\bweather\b/i.test(query)) {
        sources.unshift(searchWeatherData(query, keywords,
          Math.min(BING_TIMEOUT_MS, remaining())));
      }
      if (/ডলার|\bdollar\b|\busd\b/i.test(query)) {
        sources.unshift(searchExchangeData(Math.min(BING_TIMEOUT_MS, remaining())));
      }
      if (/nid|ssc|hsc|admission|ভর্তি|সরকারি|government|polytechnic|পলিটেকনিক/i.test(query + ' ' + webQuery)) {
        sources.push(searchBing(webQuery + ' site:gov.bd',
          Math.min(BING_TIMEOUT_MS, remaining())));
      }
      if (keywords.toLowerCase() !== query.toLowerCase()) {
        sources.push(searchWikipedia(query, 'en', wikiTimeout));
      }
      if (BENGALI_RE.test(query)) {
        sources.push(searchWikipedia(keywords, 'bn', wikiTimeout));
        const enQuery = bengaliToEnglishQuery(keywords);
        if (enQuery && enQuery.toLowerCase() !== keywords.toLowerCase()) {
          sources.push(searchWikipedia(enQuery, 'en', wikiTimeout));
          sources.push(searchBing(expandWebQuery(query, enQuery), Math.min(BING_TIMEOUT_MS, remaining())));
        }
      }
      results = rankResults(await collectMerged(sources, deadline),
        keywords + ' ' + bengaliToEnglishQuery(keywords) + ' ' + webQuery);
    }

    if (!results.length) {
      res.setHeader('Cache-Control', 'no-store');
      return sendJson(res, 200, { results: [], error: 'no_results' });
    }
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
