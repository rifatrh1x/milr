// Milr image generation — Vercel serverless function (POST /api/image).
//
// Why a server proxy: the free Pollinations classic API answers busy/limit
// situations with HTTP 402/503 JSON — and sometimes a "Busy right now"
// placeholder PICTURE with HTTP 200 — which the old client put straight
// into an <img> tag and presented as the result (Rifat's screenshot,
// 2026-12-14). This function fetches server-side, validates that the
// response is a real generated image, retries with backoff across
// models/seeds, and only then returns image bytes. If every attempt is
// busy it returns a clean JSON error so the client can show a friendly
// message + Retry button instead of a fake result.
//
// Request:  POST {"prompt":"...","width":1024,"height":1024}
// Success:  200 image/jpeg|png|webp bytes (X-Milr-Image-Model header)
// Failure:  400 bad_prompt/blocked · 429 rate_limited ·
//           503 {"error":"image_busy","retryAfterSec":N}
//
// No API keys. Free-tier reality: Pollinations classic allows roughly
// 1 image / 45s per IP; retries + model/seed variation mitigate, they
// cannot guarantee. Total work is bounded well under the function limit.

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

const BLOCKLIST = ['nude', 'naked', 'porn', 'sexual', 'erotic', 'nsfw', 'gore',
  'child abuse', 'terrorist', 'bomb making', 'weapon instructions'];
const MODELS = ['flux', 'turbo'];
const MAX_ATTEMPTS = 4;
const ATTEMPT_TIMEOUT_MS = 20000;
const TOTAL_BUDGET_MS = 50000;
// A real 768-1024px generated JPEG is tens of KB. The busy placeholder /
// error art is far smaller; anything under this is treated as not-a-result.
const MIN_IMAGE_BYTES = 12000;

function sendJson(res, status, obj) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json');
  res.end(JSON.stringify(obj));
}

function readBody(req) {
  if (req.body && typeof req.body === 'object') return Promise.resolve(req.body);
  return new Promise((resolve, reject) => {
    let raw = '';
    req.on('data', (chunk) => {
      raw += chunk;
      if (raw.length > 20000) reject(new Error('body-too-large'));
    });
    req.on('end', () => {
      try { resolve(raw ? JSON.parse(raw) : {}); } catch (e) { reject(e); }
    });
    req.on('error', reject);
  });
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// Best-effort per-IP guard so one user cannot burn the shared free quota.
const hits = new Map();
function rateLimited(req) {
  const ip = String((req.headers && (req.headers['x-forwarded-for'] || '')) || 'unknown')
    .split(',')[0].trim();
  const now = Date.now();
  const list = (hits.get(ip) || []).filter((t) => now - t < 10 * 60 * 1000);
  list.push(now);
  hits.set(ip, list);
  if (hits.size > 5000) hits.clear();
  return list.length > 20;
}

// Parse pixel dimensions from JPEG/PNG/WebP headers without dependencies.
// Returns {width,height} or null when unknown (unknown is not a rejection).
function imageDimensions(buf, contentType) {
  try {
    if (contentType.includes('png') && buf.length > 24 &&
        buf[0] === 0x89 && buf[1] === 0x50) {
      return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
    }
    if (contentType.includes('webp') && buf.length > 30 &&
        buf.toString('ascii', 0, 4) === 'RIFF') {
      const fmt = buf.toString('ascii', 12, 16);
      if (fmt === 'VP8X') {
        return {
          width: 1 + (buf[24] | (buf[25] << 8) | (buf[26] << 16)),
          height: 1 + (buf[27] | (buf[28] << 8) | (buf[29] << 16)),
        };
      }
      if (fmt === 'VP8 ' && buf.length > 30) {
        return { width: buf.readUInt16LE(26) & 0x3fff, height: buf.readUInt16LE(28) & 0x3fff };
      }
      if (fmt === 'VP8L' && buf.length > 25) {
        const bits = buf.readUInt32LE(21);
        return { width: 1 + (bits & 0x3fff), height: 1 + ((bits >> 14) & 0x3fff) };
      }
      return null;
    }
    if (buf[0] === 0xff && buf[1] === 0xd8) { // JPEG: scan for SOF markers
      let off = 2;
      while (off + 9 < buf.length) {
        if (buf[off] !== 0xff) { off += 1; continue; }
        const marker = buf[off + 1];
        if (marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 &&
            marker !== 0xc8 && marker !== 0xcc) {
          return { height: buf.readUInt16BE(off + 5), width: buf.readUInt16BE(off + 7) };
        }
        const len = buf.readUInt16BE(off + 2);
        if (len < 2) return null;
        off += 2 + len;
      }
    }
  } catch (e) { /* fall through */ }
  return null;
}

// Decide whether an upstream response is a real generated image.
// Exported for tests via module.exports._test.
function validateImageResponse(status, contentType, buf, wantW, wantH) {
  const type = String(contentType || '').toLowerCase();
  if (status !== 200) return { ok: false, reason: 'http-' + status };
  if (!/^image\/(jpeg|png|webp)/.test(type)) return { ok: false, reason: 'not-image' };
  if (!buf || buf.length < MIN_IMAGE_BYTES) return { ok: false, reason: 'too-small' };
  const dims = imageDimensions(buf, type);
  if (dims && dims.width > 0 && dims.height > 0) {
    // The busy placeholder is a wide banner; a square/tall request coming
    // back with a very different aspect ratio is not our picture.
    const wantRatio = wantW / wantH;
    const gotRatio = dims.width / dims.height;
    if (Math.abs(Math.log(gotRatio / wantRatio)) > Math.log(1.45)) {
      return { ok: false, reason: 'placeholder-aspect', dims };
    }
    if (dims.width < 256 || dims.height < 256) return { ok: false, reason: 'too-tiny', dims };
  }
  return { ok: true, dims };
}

function retryAfterSec(headers, bodyText) {
  const header = Number(headers && headers.get && headers.get('retry-after'));
  if (header > 0) return Math.min(header, 45);
  const m = /retry after (\d+)s/i.exec(String(bodyText || ''));
  if (m) return Math.min(Number(m[1]) || 10, 45);
  return 8;
}

async function attemptOnce(prompt, width, height, model, seed, timeoutMs) {
  const url = 'https://image.pollinations.ai/prompt/' + encodeURIComponent(prompt) +
    '?width=' + width + '&height=' + height + '&seed=' + seed +
    '&model=' + model + '&nologo=true&referrer=milr';
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      headers: { 'User-Agent': 'Milr/1.0 (+https://milr-gamma.vercel.app)' },
      signal: controller.signal,
    });
    const buf = Buffer.from(await res.arrayBuffer());
    const type = res.headers.get('content-type') || '';
    const verdict = validateImageResponse(res.status, type, buf, width, height);
    if (verdict.ok) return { ok: true, buf, type, model };
    return {
      ok: false, reason: verdict.reason, status: res.status,
      retryAfter: retryAfterSec(res.headers, buf.toString('utf8', 0, 600)),
    };
  } catch (e) {
    return { ok: false, reason: e && e.name === 'AbortError' ? 'timeout' : 'network', retryAfter: 5 };
  } finally {
    clearTimeout(timer);
  }
}

module.exports = async function handler(req, res) {
  applyCors(req, res);
  if (req.method === 'OPTIONS') { res.statusCode = 204; return res.end(); }
  if (req.method !== 'POST') return sendJson(res, 405, { error: 'method_not_allowed' });
  if (rateLimited(req)) return sendJson(res, 429, { error: 'rate_limited' });

  let payload;
  try { payload = await readBody(req); }
  catch (e) { return sendJson(res, 400, { error: 'bad_json' }); }

  const prompt = String((payload && payload.prompt) || '').trim().slice(0, 500);
  if (!prompt) return sendJson(res, 400, { error: 'bad_prompt' });
  const lower = prompt.toLowerCase();
  if (BLOCKLIST.some((w) => lower.includes(w))) {
    return sendJson(res, 400, { error: 'blocked' });
  }
  const clamp = (v, dflt) => {
    const n = Math.round(Number(v) || dflt);
    return Math.min(1280, Math.max(512, n));
  };
  const width = clamp(payload.width, 1024);
  const height = clamp(payload.height, 1024);

  const started = Date.now();
  let lastRetry = 10;
  for (let attempt = 0; attempt < MAX_ATTEMPTS; attempt++) {
    const elapsed = Date.now() - started;
    if (attempt > 0 && elapsed > TOTAL_BUDGET_MS - 8000) break;
    const model = MODELS[attempt % MODELS.length];
    const seed = Math.floor(Math.random() * 1000000000);
    const timeout = Math.min(ATTEMPT_TIMEOUT_MS, Math.max(6000, TOTAL_BUDGET_MS - elapsed));
    const result = await attemptOnce(prompt, width, height, model, seed, timeout);
    if (result.ok) {
      res.statusCode = 200;
      res.setHeader('Content-Type', result.type);
      res.setHeader('Cache-Control', 'no-store');
      res.setHeader('X-Milr-Image-Model', result.model);
      return res.end(result.buf);
    }
    lastRetry = result.retryAfter || 8;
    if (attempt < MAX_ATTEMPTS - 1) {
      // Backoff: respect the service's own retry hint, capped so the whole
      // request stays inside the function budget; vary model+seed next try.
      const waitMs = Math.min(Math.max(lastRetry, 3), 9) * 1000 + attempt * 1000;
      if (Date.now() - started + waitMs > TOTAL_BUDGET_MS - 6000) break;
      await sleep(waitMs);
    }
  }
  return sendJson(res, 503, { error: 'image_busy', retryAfterSec: lastRetry });
};

module.exports._test = { validateImageResponse, imageDimensions, retryAfterSec, MIN_IMAGE_BYTES };
