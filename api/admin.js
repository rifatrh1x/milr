'use strict';
/* Milr Phase 5 admin: owner-only. Set MILR_ADMIN_TOKEN in Vercel env.
   No token configured = endpoint disabled (503), never public.
   SECURITY (2026-12-24): per-IP rate limit (failed attempts count
   double), timing-safe token compare, GET only, security headers. */
const crypto = require('crypto');
const { CHUNKS, verifiedDateOf } = require('./knowledge.js');
const SOURCES = ['https://bangladesh.gov.bd/','https://services.nidw.gov.bd/','https://www.epassport.gov.bd/','https://bdris.gov.bd/','https://mutation.land.gov.bd/','https://bpsc.gov.bd/'];
function chunkDate(c){ try{return verifiedDateOf(c)||'';}catch(e){return '';} }

// Best-effort per-instance rate guard: max 10 attempts / 10 min per IP,
// a failed token counts as 2, so guessing is slowed hard while the
// owner's occasional dashboard open is unaffected.
const ADMIN_RATE_LIMIT = 10;
const ADMIN_RATE_WINDOW_MS = 10 * 60 * 1000;
const adminBuckets = new Map(); // ip -> [{t, w}]
function adminClientIp(req) {
  const forwarded = req.headers && req.headers['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.trim()) return forwarded.split(',')[0].trim();
  if (req.socket && req.socket.remoteAddress) return req.socket.remoteAddress;
  return 'unknown';
}
function adminRateState(req) {
  const now = Date.now();
  const ip = adminClientIp(req);
  const entries = (adminBuckets.get(ip) || []).filter((e) => now - e.t < ADMIN_RATE_WINDOW_MS);
  adminBuckets.set(ip, entries);
  if (adminBuckets.size > 5000) {
    for (const [key, value] of adminBuckets) if (!value.length) adminBuckets.delete(key);
  }
  return { ip, entries, used: entries.reduce((n, e) => n + e.w, 0) };
}
function tokenMatches(given, expected) {
  // Hash both sides so timingSafeEqual always compares equal lengths
  // and neither length nor content leaks through timing.
  const a = crypto.createHash('sha256').update(String(given || '')).digest();
  const b = crypto.createHash('sha256').update(String(expected || '')).digest();
  return crypto.timingSafeEqual(a, b);
}
module.exports = async (req, res) => {
  res.setHeader('Cache-Control','no-store');
  res.setHeader('X-Content-Type-Options','nosniff');
  res.setHeader('Referrer-Policy','no-referrer');
  res.setHeader('X-Frame-Options','DENY');
  if (req.method !== 'GET') return res.status(405).json({ error:'method_not_allowed' });
  const rate = adminRateState(req);
  if (rate.used >= ADMIN_RATE_LIMIT) {
    res.setHeader('Retry-After','600');
    return res.status(429).json({ error:'rate_limited' });
  }
  const expected = process.env.MILR_ADMIN_TOKEN || '';
  if (!expected) return res.status(503).json({ error:'admin_not_configured' });
  const given = req.headers['x-admin-token'] || '';
  if (!tokenMatches(given, expected)) {
    rate.entries.push({ t: Date.now(), w: 2 });
    return res.status(401).json({ error:'unauthorized' });
  }
  rate.entries.push({ t: Date.now(), w: 1 });
  const chunks = Array.isArray(CHUNKS) ? CHUNKS : [];
  const cutoff = Date.now() - 183*24*3600*1000;
  let stale = 0, undated = 0;
  const dated = chunks.map(c=>({ id:c.id||'', verified:chunkDate(c) }));
  dated.forEach(d=>{ const t=Date.parse(d.verified); if(!t) undated++; else if(t<cutoff) stale++; });
  const latest = dated.filter(d=>Date.parse(d.verified)).sort((a,b)=>Date.parse(b.verified)-Date.parse(a.verified)).slice(0,10);
  const sources = await Promise.all(SOURCES.map(async url=>{
    try{
      const ctl = new AbortController(); const to=setTimeout(()=>ctl.abort(),4000);
      const r = await fetch(url,{method:'HEAD',signal:ctl.signal,redirect:'follow'}); clearTimeout(to);
      return { host:new URL(url).host, ok:r.ok, status:r.status };
    }catch(e){ return { host:new URL(url).host, ok:false, status:'unreachable' }; }
  }));
  return res.status(200).json({
    knowledge:{ total:chunks.length, stale, undated, latest },
    database: (()=>{ try { return require('./db').status(); } catch(e){ return { configured:false }; } })(),
    sources,
    note:'Serverless memory is temporary: user/message totals and reported answers need a database (next step). This dashboard shows knowledge + source health; local browser stats are shown in the UI.'
  });
};
