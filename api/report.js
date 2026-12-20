// Milr "Report wrong answer" — Phase 1.
// POST /api/report {question, answer, reason?, confidence?, source?}
// Stores nothing personal: no IP, no account, no cookies in the report.
// Reports are kept in a bounded in-memory list on this instance and logged
// (truncated) for the owner; a durable admin dashboard is a later phase.
// Rate-limited per IP (best effort, same honest limit as /api/chat).
'use strict';

const ALLOWED_ORIGINS = new Set([
  'https://rifav-app.vercel.app',
  'https://rifav5-omega.vercel.app',
]);
const MAX_BODY = 12000;
const reports = []; // newest last, bounded
const buckets = new Map();

function sendJson(res, status, obj) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json');
  res.end(JSON.stringify(obj));
}
function clientIp(req) {
  const f = req.headers && req.headers['x-forwarded-for'];
  if (typeof f === 'string' && f.trim()) return f.split(',')[0].trim();
  return (req.socket && req.socket.remoteAddress) || 'unknown';
}
function limited(req) {
  const now = Date.now();
  const ip = clientIp(req);
  const stamps = (buckets.get(ip) || []).filter((t) => now - t < 10 * 60 * 1000);
  stamps.push(now);
  buckets.set(ip, stamps);
  if (buckets.size > 2000) {
    for (const [k, v] of buckets) if (!v.length || now - v[v.length - 1] > 10 * 60 * 1000) buckets.delete(k);
  }
  return stamps.length > 10;
}
function clean(v, max) {
  return typeof v === 'string' ? v.replace(/\s+/g, ' ').trim().slice(0, max) : '';
}
// Mask obvious secrets a user might paste into a report.
function maskSecrets(text) {
  return String(text || '')
    .replace(/\b\d{13,17}\b/g, '[masked-number]')
    .replace(/\b(?:otp|password|pin)\s*[:=]?\s*\S+/gi, '[masked]');
}

module.exports = async function handler(req, res) {
  const origin = req.headers && req.headers.origin;
  if (origin && ALLOWED_ORIGINS.has(origin)) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Vary', 'Origin');
    res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  }
  if (req.method === 'OPTIONS') { res.statusCode = 204; return res.end(); }
  if (req.method !== 'POST') return sendJson(res, 405, { error: 'method_not_allowed' });
  if (limited(req)) {
    res.setHeader('Retry-After', '60');
    return sendJson(res, 429, { error: 'rate_limited',
      message: "I'm busy right now. Please try again in a minute." });
  }
  let payload = req.body;
  if (!payload || typeof payload !== 'object') {
    try {
      const raw = await new Promise((resolve, reject) => {
        let buf = '';
        req.on('data', (c) => { buf += c; if (buf.length > MAX_BODY) reject(new Error('too_big')); });
        req.on('end', () => resolve(buf));
        req.on('error', reject);
      });
      payload = JSON.parse(raw || '{}');
    } catch (e) {
      return sendJson(res, 400, { error: 'bad_json' });
    }
  }
  const question = maskSecrets(clean(payload.question, 500));
  const answer = maskSecrets(clean(payload.answer, 1500));
  if (!answer) return sendJson(res, 400, { error: 'bad_report' });
  const report = {
    at: new Date().toISOString(),
    question,
    answer,
    reason: clean(payload.reason, 200),
    confidence: clean(payload.confidence, 30),
    source: clean(payload.source, 200),
  };
  reports.push(report);
  if (reports.length > 200) reports.shift();
  console.log('[milr-report]', JSON.stringify(report).slice(0, 1200));
  return sendJson(res, 200, { ok: true });
};
module.exports._reports = reports; // test hook only
