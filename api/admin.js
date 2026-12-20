'use strict';
/* Milr Phase 5 admin: owner-only. Set MILR_ADMIN_TOKEN in Vercel env.
   No token configured = endpoint disabled (503), never public. */
const { CHUNKS, verifiedDateOf } = require('./knowledge.js');
const SOURCES = ['https://bangladesh.gov.bd/','https://services.nidw.gov.bd/','https://www.epassport.gov.bd/','https://bdris.gov.bd/','https://mutation.land.gov.bd/','https://bpsc.gov.bd/'];
function chunkDate(c){ try{return verifiedDateOf(c)||'';}catch(e){return '';} }
module.exports = async (req, res) => {
  res.setHeader('Cache-Control','no-store');
  const expected = process.env.MILR_ADMIN_TOKEN || '';
  if (!expected) return res.status(503).json({ error:'admin_not_configured' });
  const given = req.headers['x-admin-token'] || '';
  if (given !== expected) return res.status(401).json({ error:'unauthorized' });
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
    sources,
    note:'Serverless memory is temporary: user/message totals and reported answers need a database (next step). This dashboard shows knowledge + source health; local browser stats are shown in the UI.'
  });
};
