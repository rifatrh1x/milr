// Milr Phase 1 — database access layer (2026-12-23).
//
// Behaviour contract (do not break):
//   * No env vars set  -> fully disabled. No network, no behaviour change.
//     Retrieval keeps using the local bank in api/knowledge.js exactly
//     as before Phase 1.
//   * Env vars set     -> chunks are loaded from Supabase (PostgREST) into
//     an in-memory cache, refreshed every 10 minutes in the background.
//     The cache is MERGED with the local bank (2026-12-23 fix): the
//     deployed local bank is the newest verified copy, so on the same
//     chunk id the local text/topic/source win and keywords are unioned;
//     DB-only chunks are kept. Previously the DB cache replaced the
//     local bank wholesale, so chunks/keywords added locally after the
//     last DB seed (e.g. the 12 people-demand chunks, local 1116 vs
//     DB 1104) silently vanished live and exact phrases missed.
//     Requests always answer from cache or local bank synchronously, so
//     a slow/paused database can never slow down or break a reply.
//   * Any DB error     -> log once, keep serving the local bank.
//
// Env (Vercel > milr project > Settings > Environment Variables):
//   MILR_DB_ENABLED          "1" to turn the layer on (default off)
//   MILR_SUPABASE_URL        https://<project-ref>.supabase.co
//   MILR_SUPABASE_ANON_KEY   publishable/anon key (read-only via RLS)
//   MILR_SUPABASE_SERVICE_KEY service_role key, SERVER ONLY, optional:
//                            enables feedback/usage writes. Never in
//                            browser code, never in chat.
'use strict';

const { CHUNKS: LOCAL_CHUNKS } = require('./knowledge');

const REFRESH_MS = 10 * 60 * 1000;
const PAGE_SIZE = 500;

let cache = null;        // { chunks, loadedAt, source: 'db' }
let refreshing = null;   // in-flight promise, de-dupes refreshes
let lastError = '';

function env() {
  return {
    enabled: String(process.env.MILR_DB_ENABLED || '').trim() === '1',
    url: String(process.env.MILR_SUPABASE_URL || process.env.SUPABASE_URL || '').trim().replace(/\/$/, ''),
    anonKey: String(process.env.MILR_SUPABASE_ANON_KEY || process.env.SUPABASE_ANON_KEY || '').trim(),
    serviceKey: String(process.env.MILR_SUPABASE_SERVICE_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY || '').trim(),
  };
}
function isConfigured() {
  const e = env();
  return e.enabled && /^https:\/\//.test(e.url) && !!e.anonKey;
}
function canWrite() {
  const e = env();
  return isConfigured() && !!e.serviceKey;
}

async function fetchPage(e, offset) {
  const url = e.url + '/rest/v1/milr_knowledge_chunks' +
    '?select=id,topic,text,keywords,source_text' +
    '&status=eq.active&order=id.asc&limit=' + PAGE_SIZE + '&offset=' + offset;
  const ctl = new AbortController();
  const timer = setTimeout(() => ctl.abort(), 8000);
  try {
    const r = await fetch(url, {
      headers: { apikey: e.anonKey, Authorization: 'Bearer ' + e.anonKey },
      signal: ctl.signal,
    });
    if (!r.ok) throw new Error('supabase HTTP ' + r.status);
    return await r.json();
  } finally {
    clearTimeout(timer);
  }
}

// Load every active chunk from the DB. Returns chunk objects in the exact
// shape api/knowledge.js uses ({id, topic, keywords, text, source}).
async function loadChunksFromDb() {
  const e = env();
  const rows = [];
  for (let offset = 0; ; offset += PAGE_SIZE) {
    const page = await fetchPage(e, offset);
    if (!Array.isArray(page)) throw new Error('unexpected supabase response');
    rows.push(...page);
    if (page.length < PAGE_SIZE) break;
  }
  // Never swap in a suspiciously small bank: if the DB copy is empty or
  // far smaller than the local verified bank, something is wrong with
  // the import — keep serving local and say so in the log.
  if (rows.length < Math.floor(LOCAL_CHUNKS.length * 0.9)) {
    throw new Error('db bank too small (' + rows.length + ' vs local ' +
      LOCAL_CHUNKS.length + '), keeping local bank');
  }
  return rows.map((r) => ({
    id: r.id,
    topic: r.topic || '',
    keywords: Array.isArray(r.keywords) ? r.keywords : [],
    text: r.text || '',
    source: r.source_text || '',
  }));
}

// Merge DB chunks with the local verified bank. Local wins per id
// (it ships with the deploy, so it is never older than the last seed);
// keywords are unioned so DB-side keyword additions are not lost;
// DB-only chunks are included so the database is still fully used.
function mergeChunks(dbChunks, localChunks) {
  const byId = new Map();
  for (const c of dbChunks || []) {
    if (c && c.id) byId.set(c.id, c);
  }
  for (const c of localChunks || []) {
    if (!c || !c.id) continue;
    const db = byId.get(c.id);
    if (!db) { byId.set(c.id, c); continue; }
    const keywords = Array.from(new Set([
      ...(Array.isArray(c.keywords) ? c.keywords : []),
      ...(Array.isArray(db.keywords) ? db.keywords : []),
    ]));
    byId.set(c.id, Object.assign({}, db, c, { keywords }));
  }
  return Array.from(byId.values());
}

async function refreshCache() {
  if (!isConfigured()) return null;
  if (refreshing) return refreshing;
  refreshing = (async () => {
    try {
      const chunks = await loadChunksFromDb();
      cache = { chunks: mergeChunks(chunks, LOCAL_CHUNKS), loadedAt: Date.now(), source: 'db+local' };
      lastError = '';
      console.log('[milr-db] loaded ' + chunks.length + ' chunks from database, merged bank ' + cache.chunks.length);
      return cache;
    } catch (err) {
      lastError = String((err && err.message) || err);
      console.error('[milr-db] load failed, using local bank:', lastError);
      return null;
    } finally {
      refreshing = null;
    }
  })();
  return refreshing;
}

// Synchronous, request-path safe: returns DB chunks when a fresh cache
// exists, otherwise the local bank. Kicks off a background refresh when
// the cache is missing/stale. Never throws, never waits on the network.
function currentChunks() {
  if (!isConfigured()) return LOCAL_CHUNKS;
  if (!cache || Date.now() - cache.loadedAt > REFRESH_MS) {
    refreshCache().catch(() => {});
  }
  return cache ? cache.chunks : LOCAL_CHUNKS;
}

function status() {
  const e = env();
  return {
    configured: isConfigured(),
    canWrite: canWrite(),
    cacheSource: cache ? cache.source : 'local',
    cacheChunks: cache ? cache.chunks.length : LOCAL_CHUNKS.length,
    cacheAgeMs: cache ? Date.now() - cache.loadedAt : null,
    lastError: lastError || undefined,
    urlSet: !!e.url,
  };
}

// Fire-and-forget writes (feedback reports, usage counters). No-ops when
// the service key is not configured; failures never affect the reply.
async function insertRow(table, row) {
  if (!canWrite()) return false;
  const e = env();
  const ctl = new AbortController();
  const timer = setTimeout(() => ctl.abort(), 5000);
  try {
    const r = await fetch(e.url + '/rest/v1/' + table, {
      method: 'POST',
      headers: {
        apikey: e.serviceKey,
        Authorization: 'Bearer ' + e.serviceKey,
        'Content-Type': 'application/json',
        Prefer: 'return=minimal',
      },
      body: JSON.stringify(row),
      signal: ctl.signal,
    });
    return r.ok;
  } catch (err) {
    console.error('[milr-db] insert into ' + table + ' failed:', err && err.message);
    return false;
  } finally {
    clearTimeout(timer);
  }
}
function logFeedback(report) {
  return insertRow('milr_feedback', {
    kind: 'wrong_answer',
    question: String(report.question || '').slice(0, 500),
    answer: String(report.answer || '').slice(0, 1500),
    reason: String(report.reason || '').slice(0, 200),
    confidence: String(report.confidence || '').slice(0, 30),
    source: String(report.source || '').slice(0, 200),
  });
}
async function bumpUsage(metric) {
  if (!canWrite()) return false;
  const e = env();
  const ctl = new AbortController();
  const timer = setTimeout(() => ctl.abort(), 5000);
  try {
    const r = await fetch(e.url + '/rest/v1/rpc/milr_bump_usage', {
      method: 'POST',
      headers: {
        apikey: e.serviceKey,
        Authorization: 'Bearer ' + e.serviceKey,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ p_metric: String(metric || 'messages') }),
      signal: ctl.signal,
    });
    return r.ok;
  } catch (err) {
    console.error('[milr-db] bumpUsage failed:', err && err.message);
    return false;
  } finally {
    clearTimeout(timer);
  }
}

// Warm the cache at cold start when configured (background, non-blocking).
if (isConfigured()) refreshCache().catch(() => {});

module.exports = {
  isConfigured, canWrite, currentChunks, refreshCache,
  loadChunksFromDb, logFeedback, bumpUsage, status,
  _setCacheForTest(chunks) { cache = chunks ? { chunks: mergeChunks(chunks, LOCAL_CHUNKS), loadedAt: Date.now(), source: 'db+local' } : null; },
  _mergeChunksForTest: mergeChunks,
};
