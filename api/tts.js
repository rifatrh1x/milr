// Milr server voice (POST /api/tts) — Bengali speech that does NOT depend
// on the phone having Bengali TTS data installed (2026-12-14: Rifat's phone
// stayed silent / spoke badly with speechSynthesis). The client sends one
// short sentence chunk at a time; this proxies a free no-key TTS voice and
// returns MP3 audio the client plays with an <audio> element (stoppable,
// queueable, same on every phone).
//
// Request:  POST {"text":"<=200 chars","lang":"bn"|"en"}
// Response: 200 audio/mpeg | 400 bad input | 429 rate | 502 upstream fail
//           (client then falls back to speechSynthesis with a visible note)
//
// Honest limit: the upstream is Google Translate's free TTS voice
// (translate_tts, client=tw-ob) — no key, verified returning audio/mpeg
// for Bengali + English on 2026-12-14, but unofficial: it can rate-limit
// or change. That is why the client keeps the speechSynthesis fallback.
//
// Rifav's Milr calls this cross-origin for its spoken confirmations, so
// Rifat's Rifav origins get CORS (same allowlist as /api/chat).

const ALLOWED_ORIGINS = new Set([
  'https://rifav-app.vercel.app',
  'https://rifav5-omega.vercel.app',
]);

function applyCors(req, res) {
  const origin = req.headers && req.headers.origin;
  if (origin && ALLOWED_ORIGINS.has(origin)) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Vary', 'Origin');
    res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    res.setHeader('Access-Control-Max-Age', '86400');
  }
}

// Best-effort per-IP rate guard (serverless memory; resets on cold start).
// A spoken reply is ~5-15 chunks; 300 chunks / 10 min stays generous
// even when many Bangladeshi mobile users share one NAT IP, and still
// slows abuse.
const hits = new Map();
function rateLimited(ip) {
  const now = Date.now();
  const list = (hits.get(ip) || []).filter((t) => now - t < 10 * 60 * 1000);
  list.push(now);
  hits.set(ip, list);
  if (hits.size > 5000) hits.clear();
  return list.length > 300;
}

module.exports = async function handler(req, res) {
  applyCors(req, res);
  if (req.method === 'OPTIONS') { res.status(204).end(); return; }
  if (req.method !== 'POST') { res.status(405).json({ error: 'method' }); return; }

  let body = req.body;
  if (typeof body === 'string') {
    try { body = JSON.parse(body); } catch { body = null; }
  }
  const text = body && typeof body.text === 'string' ? body.text.trim() : '';
  const lang = body && body.lang === 'en' ? 'en' : 'bn';
  if (!text || text.length > 200) { res.status(400).json({ error: 'bad_text' }); return; }

  const ip = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim() || 'unknown';
  if (rateLimited(ip)) { res.status(429).json({ error: 'rate_limited' }); return; }

  if (!/[\u0980-\u09FFA-Za-z0-9]/.test(text)) {
    res.status(400).json({ error: 'bad_text' }); return;
  }
  // Two upstream hosts, tried in order: one transient failure must not
  // drop the user onto the phone voice (often no Bengali data at all).
  const hosts = ['translate.google.com', 'translate.googleapis.com'];
  let buf = null;
  let lastStatus = 0;
  for (const host of hosts) {
    const url = 'https://' + host + '/translate_tts?ie=UTF-8&client=tw-ob&ttsspeed=1'
      + '&tl=' + lang + '&q=' + encodeURIComponent(text);
    try {
      const upstream = await fetch(url, {
        headers: {
          'User-Agent': 'Mozilla/5.0 (Linux; Android 13) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120 Mobile Safari/537.36',
          Referer: 'https://translate.google.com/',
        },
        signal: AbortSignal.timeout(8000),
      });
      lastStatus = upstream.status;
      const type = upstream.headers.get('content-type') || '';
      if (!upstream.ok || !type.includes('audio')) continue;
      const b = Buffer.from(await upstream.arrayBuffer());
      if (b.length) { buf = b; break; }
    } catch { /* try next host */ }
  }
  if (!buf) {
    res.status(502).json({ error: 'tts_upstream', status: lastStatus });
    return;
  }
  if (!buf.length) { res.status(502).json({ error: 'tts_empty' }); return; }
  res.setHeader('Content-Type', 'audio/mpeg');
  res.setHeader('Content-Length', String(buf.length));
  // Same sentence = same audio; let the browser/CDN reuse it briefly.
  res.setHeader('Cache-Control', 'public, max-age=86400');
  res.status(200).send(buf);
}
