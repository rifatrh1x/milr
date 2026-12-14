// Milr web search — Vercel serverless function (GET /api/search?q=...).
//
// Gives Milr fresh facts without any required API key:
//   1. If TAVILY_API_KEY is set in the Vercel project env, Tavily is tried
//      first (the key is read only from the environment, never logged and
//      never returned to the client).
//   2. Otherwise (or if Tavily fails/returns nothing): DuckDuckGo's HTML
//      results page AND Wikipedia opensearch+summaries run in parallel;
//      the first non-empty result set wins (DDG capped at 4s, total ~7s).
//
// Response is always JSON: { "results": [{ "title", "url", "snippet" }] }
// with at most 5 results, or { "results": [], "error": "<code>" }.
// Upstream failures still return 200 with an empty list so the client can
// simply continue the chat without search context. A missing q returns
// 400 {"results":[],"error":"missing_q"}; q is truncated to 200 chars.
// The whole lookup is capped at ~8 seconds and this handler never throws.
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
const WIKI_TIMEOUT_MS = 6000;  // opensearch + summaries, capped inside
const TAVILY_TIMEOUT_MS = 3500;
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
  return String(value || '').replace(/\s+/g, ' ').trim().slice(0, maxChars);
}

function validResult(title, url, snippet) {
  const cleanTitle = cleanText(title, MAX_TITLE_CHARS);
  const cleanUrl = typeof url === 'string' ? url.trim() : '';
  if (!cleanTitle || !/^https?:\/\//i.test(cleanUrl)) return null;
  return { title: cleanTitle, url: cleanUrl, snippet: cleanText(snippet, MAX_SNIPPET_CHARS) };
}

function dedupeAndCap(results) {
  const seen = new Set();
  const out = [];
  for (const r of results) {
    if (!r || seen.has(r.url)) continue;
    seen.add(r.url);
    out.push(r);
    if (out.length >= MAX_RESULTS) break;
  }
  return out;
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

// --- Wikipedia fallback ----------------------------------------------------
async function searchWikipedia(query, deadline) {
  const remaining = () => deadline - Date.now();
  const opensearchTimeout = Math.min(3500, remaining());
  const res = await fetchWithTimeout(
    'https://en.wikipedia.org/w/api.php?action=opensearch&namespace=0&format=json&limit=' +
      MAX_RESULTS + '&search=' + encodeURIComponent(query),
    { headers: { 'User-Agent': WIKI_UA, Accept: 'application/json' } },
    opensearchTimeout
  );
  if (!res.ok) throw new Error('wiki-' + res.status);
  const data = await res.json();
  const titles = Array.isArray(data && data[1]) ? data[1] : [];
  const descriptions = Array.isArray(data && data[2]) ? data[2] : [];
  const urls = Array.isArray(data && data[3]) ? data[3] : [];

  const results = await Promise.all(titles.slice(0, MAX_RESULTS).map(async (title, i) => {
    let snippet = descriptions[i] || '';
    if (remaining() > 300) {
      try {
        const summaryRes = await fetchWithTimeout(
          'https://en.wikipedia.org/api/rest_v1/page/summary/' +
            encodeURIComponent(String(title).replace(/ /g, '_')),
          { headers: { 'User-Agent': WIKI_UA, Accept: 'application/json' } },
          Math.min(2000, remaining())
        );
        if (summaryRes.ok) {
          const summary = await summaryRes.json();
          if (summary && typeof summary.extract === 'string' && summary.extract) {
            snippet = summary.extract;
          }
        }
      } catch (e) { /* keep the opensearch description */ }
    }
    return validResult(title, urls[i], snippet);
  }));
  return dedupeAndCap(results);
}

// Resolves with the first promise that settles with a non-empty array;
// resolves [] only when every promise settled empty/failed.
function firstNonEmpty(promises) {
  return new Promise((resolve) => {
    let pending = promises.length;
    if (!pending) return resolve([]);
    for (const promise of promises) {
      promise.then((r) => {
        if (r && r.length) resolve(r);
        else if (--pending === 0) resolve([]);
      }, () => {
        if (--pending === 0) resolve([]);
      });
    }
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
      // Run DDG and Wikipedia IN PARALLEL and take the first non-empty
      // result set. Sequential tries meant a slow/bot-walled DDG burned
      // 5s before Wikipedia (which answers in ~1-3s) even started, and the
      // client showed "search unavailable". Losers keep running briefly in
      // the background of this invocation; their errors are swallowed.
      const attempt = (promise) => promise.then(
        (r) => (Array.isArray(r) ? r : []),
        () => []
      );
      const ddg = attempt(searchDuckDuckGo(query, Math.min(DDG_TIMEOUT_MS, remaining())));
      const wiki = attempt(searchWikipedia(query, Math.min(deadline, Date.now() + WIKI_TIMEOUT_MS)));
      results = await firstNonEmpty([ddg, wiki]);
      if (!results.length) {
        // First finisher was empty; give the other its remaining budget.
        const settled = await Promise.all([ddg, wiki]);
        results = settled.find((r) => r.length) || [];
      }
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
