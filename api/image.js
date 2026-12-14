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
// Known landmarks: a REAL Wikimedia Commons photo (free, no key) is tried
// first and returned with credit/source/license headers — AI models draw
// famous places wrong (memorial as an obelisk, 2026-12-14). AI generation
// is only the fallback, and the client labels it an AI approximation.
//
// Watermark (Rifat's screenshot, 2026-12-14 20:28): anonymous Pollinations
// images carry a visible "pollinations.ai" watermark (nologo needs an
// account), so AI generation now tries Gemini image generation FIRST with
// the existing server-side GEMINI_API_KEY (no visible watermark), and only
// falls back to Pollinations on quota/error/no-key — that fallback may
// still be watermarked, which the client label stays honest about.
// Free-tier reality: Pollinations classic allows roughly 1 image / 45s
// per IP; retries + model/seed variation mitigate, they cannot guarantee.
// Total work is bounded well under the function limit.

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

// ---- Gemini image generation (first choice: no visible watermark) --------
// Uses the GEMINI_API_KEY already configured for chat/vision. The key is
// read from the environment only and sent as a header, never logged.
const GEMINI_IMAGE_MODEL = 'gemini-2.5-flash-image';
const GEMINI_IMAGE_FALLBACK_MODEL = 'gemini-2.0-flash-preview-image-generation';
const GEMINI_TIMEOUT_MS = 25000;
const ASPECT_RATIOS = ['1:1', '2:3', '3:2', '3:4', '4:3', '4:5', '5:4', '9:16', '16:9', '21:9'];
function aspectRatioFor(width, height) {
  const want = width / height;
  let best = '1:1', bestDiff = Infinity;
  for (const ratio of ASPECT_RATIOS) {
    const parts = ratio.split(':');
    const diff = Math.abs(Math.log((Number(parts[0]) / Number(parts[1])) / want));
    if (diff < bestDiff) { bestDiff = diff; best = ratio; }
  }
  return best;
}
// Pull the first inline image part out of a generateContent response.
// Returns {buf, type} or null. Exported for tests.
function extractGeminiImage(data) {
  const candidates = (data && data.candidates) || [];
  for (const candidate of candidates) {
    const parts = (candidate && candidate.content && candidate.content.parts) || [];
    for (const part of parts) {
      const inline = part && (part.inlineData || part.inline_data);
      if (!inline || !inline.data) continue;
      const type = String(inline.mimeType || inline.mime_type || 'image/png').toLowerCase();
      if (!/^image\/(jpeg|png|webp)/.test(type)) continue;
      let buf;
      try { buf = Buffer.from(String(inline.data), 'base64'); } catch (e) { continue; }
      if (buf.length >= MIN_IMAGE_BYTES) return { buf, type };
    }
  }
  return null;
}
async function attemptGeminiImage(prompt, width, height, timeoutMs, model, modalities) {
  model = model || GEMINI_IMAGE_MODEL;
  modalities = modalities || ['IMAGE'];
  const key = process.env.GEMINI_API_KEY;
  if (!key) return { ok: false, reason: 'no-key' };
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(
      'https://generativelanguage.googleapis.com/v1beta/models/' +
        model + ':generateContent',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt +
            '. No text, no letters, no watermark, no logo in the image.' }] }],
          generationConfig: {
            responseModalities: modalities,
            imageConfig: { aspectRatio: aspectRatioFor(width, height) },
          },
        }),
        signal: controller.signal,
      });
    if (!res.ok) {
      // 429 = free quota exhausted, 400/403 = model/key issue: either way
      // the Pollinations fallback below still serves the user.
      return { ok: false, reason: 'gemini-' + res.status };
    }
    const data = await res.json();
    const image = extractGeminiImage(data);
    if (!image) return { ok: false, reason: 'gemini-no-image' };
    const verdict = validateImageResponse(200, image.type, image.buf, width, height);
    if (!verdict.ok) return { ok: false, reason: 'gemini-' + verdict.reason };
    return { ok: true, buf: image.buf, type: image.type, model };
  } catch (e) {
    return { ok: false, reason: e && e.name === 'AbortError' ? 'gemini-timeout' : 'gemini-network' };
  } finally {
    clearTimeout(timer);
  }
}

// Max 2 Gemini attempts (quota care): primary IMAGE-only; on 400/no-image
// retry TEXT+IMAGE (some tiers require it), on 404 try the preview model.
// 429/403 = quota/tier: stop immediately, do not burn more calls.
async function attemptGemini(prompt, width, height) {
  const first = await attemptGeminiImage(prompt, width, height, GEMINI_TIMEOUT_MS);
  if (first.ok) return first;
  if (first.reason === 'gemini-400' || first.reason === 'gemini-no-image') {
    const second = await attemptGeminiImage(prompt, width, height, 20000,
      GEMINI_IMAGE_MODEL, ['TEXT', 'IMAGE']);
    return second.ok ? second : { ok: false, reason: second.reason + '|after-' + first.reason };
  }
  if (first.reason === 'gemini-404') {
    const second = await attemptGeminiImage(prompt, width, height, 20000,
      GEMINI_IMAGE_FALLBACK_MODEL, ['TEXT', 'IMAGE']);
    return second.ok ? second : { ok: false, reason: second.reason + '|after-gemini-404' };
  }
  return first;
}

async function attemptOnce(prompt, width, height, model, seed, timeoutMs) {
  const url = 'https://image.pollinations.ai/prompt/' + encodeURIComponent(prompt) +
    '?width=' + width + '&height=' + height + '&seed=' + seed +
    '&model=' + model + '&nologo=true&referrer=milr';
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const headers = { 'User-Agent': 'Milr/1.0 (+https://milr-gamma.vercel.app)' };
    // Optional free Pollinations account key (sk_ secret, server env only):
    // Bearer header (never URL) + nologo=true above = watermark-free backup.
    if (process.env.POLLINATIONS_API_KEY) {
      headers.Authorization = 'Bearer ' + process.env.POLLINATIONS_API_KEY;
    }
    const res = await fetch(url, {
      headers,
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


// Landmark enrichment (mirror of the client map in index.html): image
// models draw famous places wrong from the name alone, so a known
// Bengali/English subject name is expanded into a detailed, correct
// visual description before generation. Keep in sync with index.html.
const LANDMARK_PROMPTS = [
  { keys: ['জাতীয় স্মৃতিসৌধ','জাতীয় স্মৃতিসৌধ','স্মৃতিসৌধ','national martyrs','martyrs memorial','smriti soudho','sriti soudho'],
    desc: 'the National Martyrs Memorial in Savar Bangladesh: seven tall triangular folded concrete fins rising in increasing height like folded wings, pale concrete panels, long reflecting pool and green lawn in front, clear sky, photorealistic architectural photography, correct proportions, no extra towers' },
  { keys: ['শহীদ মিনার','shaheed minar','shahid minar'],
    desc: 'the Shaheed Minar in Dhaka Bangladesh: tall white marble central column flanked by shorter white columns, a large red circle disc behind the top like a rising sun, wide steps and plaza, green trees, photorealistic, correct architecture' },
  { keys: ['সংসদ ভবন','জাতীয় সংসদ','sangsad','parliament house','national parliament'],
    desc: 'the Jatiyo Sangsad Bhaban National Parliament House in Dhaka designed by Louis Kahn: massive geometric concrete building with large circular and triangular openings cut into the facade, beside a calm artificial lake with reflections, green lawns, photorealistic architectural photography' },
  { keys: ['লালবাগ','lalbagh'],
    desc: 'Lalbagh Fort in Old Dhaka Bangladesh: 17th century Mughal fort with red brick walls, arched gateways, a small white mosque and the tomb of Pari Bibi, manicured green gardens, photorealistic' },
  { keys: ['আহসান মঞ্জিল','ahsan manzil'],
    desc: 'Ahsan Manzil pink palace on the Buriganga riverbank in Old Dhaka Bangladesh: ornate pink colonial palace with a central dome, arched windows, wide staircase, river and boats in front, photorealistic' },
  { keys: ['কক্সবাজার','cox'],
    desc: 'Cox Bazar beach in Bangladesh: very long wide sandy sea beach curving to the horizon, gentle Bay of Bengal waves, colourful wooden fishing boats, green hills in the distance, golden light, photorealistic landscape' },
  { keys: ['সুন্দরবন','sundarban'],
    desc: 'the Sundarbans mangrove forest in Bangladesh: dense mangrove trees with roots in tidal river water, a Royal Bengal tiger on the muddy bank, morning mist, photorealistic wildlife photography' },
  { keys: ['পদ্মা সেতু','padma bridge'],
    desc: 'the Padma Bridge in Bangladesh: very long modern steel truss bridge with double deck crossing the wide Padma river, vehicles on the roadway, boats below, blue sky, photorealistic aerial view' },
  { keys: ['ষাট গম্বুজ','sixty dome','shat gombuj'],
    desc: 'the Sixty Dome Mosque in Bagerhat Bangladesh: ancient brick mosque with many small domes on the roof, arched doorways, green lawn and pond in front, photorealistic' },
  { keys: ['পাহাড়পুর','paharpur','somapura'],
    desc: 'Somapura Mahavihara at Paharpur Bangladesh: ancient red brick Buddhist monastery ruins with a large central stepped pyramid-like shrine and rows of small cells around a courtyard, green grass, photorealistic' },
  { keys: ['কান্তজিউ','কান্তজীউ','kantajew','kantanagar'],
    desc: 'Kantajew Temple in Dinajpur Bangladesh: ornate terracotta Hindu temple completely covered in detailed clay relief carvings, pyramidal towers, photorealistic' },
  { keys: ['সেন্টমার্টিন','সেন্ট মার্টিন','saint martin','st martin'],
    desc: 'Saint Martin island in Bangladesh: small coral island with clear turquoise sea, white sand, coconut palm trees, colourful boats, photorealistic tropical landscape' },
  { keys: ['সাজেক','sajek'],
    desc: 'Sajek Valley in Bangladesh: green hilltop village above a sea of white clouds at sunrise, wooden cottages, winding hill road, photorealistic landscape' },
  { keys: ['জাফলং','jaflong'],
    desc: 'Jaflong in Sylhet Bangladesh: clear shallow river with round stones, wooden boats, green hills and waterfalls in the distance, photorealistic landscape' },
  { keys: ['রাতারগুল','ratargul'],
    desc: 'Ratargul swamp forest in Bangladesh: flooded forest with trees standing in still water, a small wooden boat between the trunks, soft green light, photorealistic' },
  { keys: ['টাঙ্গুয়ার','টাঙ্গুয়া','tanguar'],
    desc: 'Tanguar Haor wetland in Bangladesh: vast calm lake at sunset, a traditional wooden boat, distant green hills, birds in the sky, photorealistic landscape' },
  { keys: ['হাতিরঝিল','hatirjheel'],
    desc: 'Hatirjheel lake in Dhaka Bangladesh at dusk: modern curved bridges over calm water, city lights reflecting, colourful illuminated walkways, photorealistic cityscape' },
  { keys: ['বুড়িগঙ্গা','buriganga'],
    desc: 'the Buriganga river in Dhaka Bangladesh: busy river with colourful wooden boats and launches, old city buildings on the bank, golden afternoon light, photorealistic' },
  { keys: ['রিকশা','rickshaw'],
    desc: 'a colourful cycle rickshaw in Dhaka Bangladesh with hand-painted art panels, rickshaw puller pedalling through a lively street, photorealistic street photography' }
];
function enrichPrompt(prompt) {
  const hay = String(prompt || '').toLowerCase();
  for (const item of LANDMARK_PROMPTS) {
    if (item.keys.some((k) => hay.includes(k.toLowerCase()))) {
      if (hay.includes('folded concrete') || hay.includes('photorealistic architectural') ||
          hay.includes(item.desc.slice(0, 40).toLowerCase())) return prompt;
      return item.desc + ', accurate architecture, no distorted buildings, no text, no watermark';
    }
  }
  return prompt;
}


// ---- Real landmark photos from Wikimedia Commons -------------------------
const REAL_LANDMARKS = [
  { keys: ['জাতীয় স্মৃতিসৌধ','জাতীয় স্মৃতিসৌধ','স্মৃতিসৌধ','national martyrs','martyrs memorial','smriti soudho','sriti soudho'],
    commonsQuery: 'National Martyrs Memorial Savar',
    titleMust: ['martyrs','smriti','স্মৃতি'],
    titleExclude: ['wreath','tribute','laying','aerial','banner','map'] },
  { keys: ['শহীদ মিনার','শহিদ মিনার','shaheed minar','shahid minar'],
    commonsQuery: 'Shaheed Minar Dhaka',
    titleMust: ['shaheed minar','shahid minar','শহিদ মিনার','শহীদ মিনার'],
    titleExclude: ['সালথা','upazila','school','banner','map'] },
  { keys: ['সংসদ ভবন','জাতীয় সংসদ','জাতীয় সংসদ','sangsad','parliament house','national parliament'],
    commonsQuery: 'Jatiyo Sangsad Bhaban Dhaka',
    titleMust: ['sangsad','parliament'],
    titleExclude: ['banner','map','logo'] },
  { keys: ['লালবাগ কেল্লা','লালবাগের কেল্লা','লালবাগ','lalbagh fort','lalbagh kella','lalabagh fort'],
    commonsQuery: '"Lalbagh Fort"',
    titleMust: ['lalbagh','lalabagh','লালবাগ'],
    titleExclude: ['banner','drainage','market','bonsai','1875','1967','map'] },
  { keys: ['আহসান মঞ্জিল','ahsan manzil'],
    commonsQuery: 'Ahsan Manzil',
    titleMust: ['ahsan manzil'],
    titleExclude: ['banner','map'] },
  { keys: ['কক্সবাজার','কক্স বাজার',"cox's bazar",'coxs bazar','cox bazar'],
    commonsQuery: "Cox's Bazar sea beach",
    titleMust: ['cox'],
    titleExclude: ['lengurbill','hotel','airport','banner','map'] },
  { keys: ['সুন্দরবন','sundarbans','sundarban'],
    commonsQuery: 'Sundarban forest Bangladesh',
    titleMust: ['sundarban'],
    titleExclude: ['sunbird','kite','bee-eater','beekeepers','boat','tiger','tigress','banner','map'] },
  { keys: ['পদ্মা সেতু','padma bridge','padma multipurpose bridge'],
    commonsQuery: 'Padma Bridge Bangladesh',
    titleMust: ['padma bridge','padma multipurpose bridge'],
    titleExclude: ['banner','map','toll','construction'] },
];
function detectRealLandmark(text) {
  const hay = String(text || '').toLowerCase();
  for (const item of REAL_LANDMARKS) {
    if (item.keys.some((k) => hay.includes(k.toLowerCase()))) return item;
  }
  return null;
}
function stripHtmlText(html) {
  return String(html || '').replace(/<[^>]*>/g, ' ')
    .replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#0?39;/g, "'")
    .replace(/\s+/g, ' ').trim().slice(0, 160);
}
function selectCommonsPhoto(pages, landmark) {
  const freeLicense = /^(cc|creative commons|public domain|cc0|gfdl|free art)/i;
  const candidates = [];
  for (const page of (pages || [])) {
    const ii = page && page.imageinfo && page.imageinfo[0];
    if (!ii || !/^image\/(jpeg|png|webp)$/.test(ii.mime || '')) continue;
    if (!ii.thumburl || !ii.descriptionurl) continue;
    if ((ii.width || 0) < 800 || (ii.height || 0) < 450) continue;
    const title = String(page.title || '').toLowerCase();
    if (landmark.titleMust && !landmark.titleMust.some((t) => title.includes(t))) continue;
    if (landmark.titleExclude && landmark.titleExclude.some((t) => title.includes(t))) continue;
    const md = ii.extmetadata || {};
    const license = stripHtmlText(md.LicenseShortName && md.LicenseShortName.value);
    if (!freeLicense.test(license)) continue;
    const credit = stripHtmlText(md.Artist && md.Artist.value) ||
      stripHtmlText(md.Credit && md.Credit.value);
    let score = 0;
    if (ii.width >= ii.height) score += 3;
    if (ii.width >= 1600) score += 2;
    if (/front|view|sea beach|bridge 0|memorial 0/.test(title)) score += 1;
    candidates.push({ score, title: page.title, thumburl: ii.thumburl,
      source: ii.descriptionurl, license, credit });
  }
  candidates.sort((a, b) => b.score - a.score);
  return candidates[0] || null;
}
async function fetchCommonsPhoto(landmark) {
  const params = new URLSearchParams({
    action: 'query', generator: 'search', gsrsearch: landmark.commonsQuery,
    gsrnamespace: '6', gsrlimit: '20', prop: 'imageinfo',
    iiprop: 'url|size|mime|extmetadata', iiurlwidth: '1280',
    format: 'json', formatversion: '2',
  });
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 15000);
  try {
    const headers = { 'User-Agent': 'Milr/1.0 (+https://milr-gamma.vercel.app)' };
    const res = await fetch('https://commons.wikimedia.org/w/api.php?' + params,
      { headers, signal: controller.signal });
    if (!res.ok) return null;
    const data = await res.json();
    const photo = selectCommonsPhoto(data && data.query && data.query.pages, landmark);
    if (!photo) return null;
    const imgRes = await fetch(photo.thumburl, { headers, signal: controller.signal });
    if (!imgRes.ok) return null;
    const buf = Buffer.from(await imgRes.arrayBuffer());
    const type = imgRes.headers.get('content-type') || '';
    if (!/^image\/(jpeg|png|webp)/.test(type) || buf.length < 20000) return null;
    return { buf, type, credit: photo.credit, license: photo.license,
      source: photo.source, title: photo.title };
  } catch (e) {
    return null;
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

  const originalPrompt = String((payload && payload.originalPrompt) || '').slice(0, 500);
  const prompt = enrichPrompt(String((payload && payload.prompt) || '').trim().slice(0, 500)).slice(0, 900);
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

  // Known landmark -> real Wikimedia Commons photo first, with credit.
  const landmark = detectRealLandmark(originalPrompt + ' ' + prompt);
  if (landmark) {
    const real = await fetchCommonsPhoto(landmark);
    if (real) {
      res.statusCode = 200;
      res.setHeader('Content-Type', real.type);
      res.setHeader('Cache-Control', 'no-store');
      res.setHeader('X-Milr-Image-Kind', 'real');
      res.setHeader('X-Milr-Image-Credit', encodeURIComponent(real.credit || ''));
      res.setHeader('X-Milr-Image-License', encodeURIComponent(real.license || ''));
      res.setHeader('X-Milr-Image-Source', encodeURIComponent(real.source || ''));
      res.setHeader('X-Milr-Image-Title', encodeURIComponent(real.title || ''));
      return res.end(real.buf);
    }
    // No suitable real photo: fall through to AI generation; the client
    // labels that result an AI approximation for landmarks.
  }

  const started = Date.now();

  // AI generation: Gemini first (no visible watermark). On quota/error/
  // no-key, fall through to the Pollinations retry flow below — that
  // fallback can carry a pollinations.ai watermark (anonymous tier).
  const gemini = await attemptGemini(prompt, width, height);
  if (gemini.ok) {
    res.statusCode = 200;
    res.setHeader('Content-Type', gemini.type);
    res.setHeader('Cache-Control', 'no-store');
    res.setHeader('X-Milr-Image-Kind', 'ai');
    res.setHeader('X-Milr-Image-Model', gemini.model);
    return res.end(gemini.buf);
  }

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
      res.setHeader('X-Milr-Image-Kind', 'ai');
      res.setHeader('X-Milr-Image-Model', result.model);
      // Safe diagnostic: why Gemini did not serve (reason code only,
      // never key or upstream error body) for parent curl checks.
      res.setHeader('X-Milr-Image-Fallback', String(gemini.reason || 'unknown').slice(0, 80));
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
  res.setHeader('X-Milr-Image-Fallback', String(gemini.reason || 'unknown').slice(0, 80));
  return sendJson(res, 503, { error: 'image_busy', retryAfterSec: lastRetry, fallback: String(gemini.reason || 'unknown').slice(0, 80) });
};

module.exports._test = { validateImageResponse, imageDimensions, retryAfterSec, MIN_IMAGE_BYTES, enrichPrompt, LANDMARK_PROMPTS, REAL_LANDMARKS, detectRealLandmark, selectCommonsPhoto, stripHtmlText, aspectRatioFor, extractGeminiImage, GEMINI_IMAGE_MODEL, GEMINI_IMAGE_FALLBACK_MODEL, attemptGemini };
