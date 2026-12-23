// Milr Phase 2 RAG — hybrid retrieval (local foundation, 2026-12-23)
// Keyword scorer (existing, proven) + semantic cosine over 384-dim
// embeddings, fused with Reciprocal Rank Fusion. No network, no keys:
// embeddings are precomputed offline (scripts/embed-bank.mjs) and the
// query embedder is injected by the caller. If embeddings are missing
// or the embedder fails, behaviour is exactly today's keyword search.
'use strict';

const DIM = 384;
// e5 cosine scores sit in a narrow high band (~0.75-0.95); below this a
// semantic hit is treated as unrelated and never injected.
const SEMANTIC_MIN = 0.78;
const RRF_K = 60;

function cosine(a, b) {
  if (!a || !b || a.length !== b.length) return 0;
  let dot = 0, na = 0, nb = 0;
  for (let i = 0; i < a.length; i++) { dot += a[i] * b[i]; na += a[i] * a[i]; nb += b[i] * b[i]; }
  if (!na || !nb) return 0;
  return dot / (Math.sqrt(na) * Math.sqrt(nb));
}

// embeddings: Map/object id -> Float32Array|number[] (384)
function semanticRank(queryVec, chunks, embeddings, limit) {
  if (!queryVec || queryVec.length !== DIM || !embeddings) return [];
  const scored = [];
  for (const c of chunks) {
    const v = embeddings instanceof Map ? embeddings.get(c.id) : embeddings[c.id];
    if (!v || v.length !== DIM) continue;
    const s = cosine(queryVec, v);
    if (s >= SEMANTIC_MIN) scored.push({ c, score: s });
  }
  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, limit || 10);
}

// keywordHits: [{...chunk,_score}] from retrieveKnowledge (already guarded)
// semanticHits: [{c,score}] from semanticRank
// Exact keyword phrase hits must stay first (2026-12-22 routing lesson):
// caller passes exactId; it is pinned to rank 1 regardless of fusion.
function fuse(keywordHits, semanticHits, opts) {
  const o = opts || {};
  const max = o.maxChunks || 3;
  const fused = new Map();
  const add = (chunk, rank, kind, raw) => {
    const cur = fused.get(chunk.id) || { chunk, rrf: 0, kinds: [], raw: {} };
    cur.rrf += 1 / (RRF_K + rank + 1);
    cur.kinds.push(kind); cur.raw[kind] = raw;
    fused.set(chunk.id, cur);
  };
  (keywordHits || []).forEach((c, i) => add(c, i, 'keyword', c._score));
  (semanticHits || []).forEach((h, i) => add(h.c, i, 'semantic', h.score));
  let out = [...fused.values()].sort((a, b) => b.rrf - a.rrf);
  if (o.exactId) {
    const idx = out.findIndex(x => x.chunk.id === o.exactId);
    if (idx > 0) out.unshift(out.splice(idx, 1)[0]);
  }
  return out.slice(0, max).map(x => Object.assign({}, x.chunk, {
    _score: x.raw.keyword || 0,
    _semantic: x.raw.semantic || 0,
    _rrf: x.rrf,
    _via: x.kinds.join('+'),
  }));
}

// Main entry. embedQuery: async (text)=>Float32Array(384) or null.
// Any embedder error -> keyword-only (never break a reply).
async function hybridRetrieve(query, deps) {
  const d = deps || {};
  const keywordHits = d.retrieveKnowledge(query, 10, d.chunks);
  let semanticHits = [];
  if (typeof d.embedQuery === 'function' && d.embeddings) {
    try {
      const vec = await d.embedQuery('query: ' + query);
      semanticHits = semanticRank(vec, d.chunks || [], d.embeddings, 10);
    } catch (e) { semanticHits = []; }
  }
  const exact = typeof d.exactPhraseHit === 'function'
    ? d.exactPhraseHit(query, d.chunks) : null;
  return fuse(keywordHits, semanticHits, {
    maxChunks: d.maxChunks || 3,
    exactId: exact && exact.chunk ? exact.chunk.id : null,
  });
}

module.exports = { DIM, SEMANTIC_MIN, cosine, semanticRank, fuse, hybridRetrieve };

// --- Production wiring (keyword-first, phone-safe) ---
// Semantic runs ONLY when keyword retrieval is weak and MILR_RAG_ENABLED=1
// and an embedder is available. Embedder is optional dynamic import of
// @huggingface/transformers (server-side; never shipped to phones).
// Any failure/timeout -> '' and caller keeps today's keyword context.
let _extractor = null, _extractorFailed = false;
async function defaultEmbedQuery(text) {
  if (_extractorFailed) return null;
  try {
    if (!_extractor) {
      const tf = await import('@huggingface/transformers');
      _extractor = await tf.pipeline('feature-extraction', 'Xenova/multilingual-e5-small', { dtype: 'q8' });
    }
    const r = await _extractor(text, { pooling: 'mean', normalize: true });
    return Array.from(r.data);
  } catch (e) { _extractorFailed = true; return null; }
}
let _embeddings = undefined;
function loadEmbeddings() {
  if (_embeddings !== undefined) return _embeddings;
  try { _embeddings = require('./embeddings.json'); } catch (e) { _embeddings = null; }
  return _embeddings;
}
async function ragContext(query, deps) {
  try {
    if (String(process.env.MILR_RAG_ENABLED || '') !== '1') return '';
    const d = deps || {};
    const kw = d.retrieveKnowledge(query, 3, d.chunks);
    const top = kw.length ? (kw[0]._score || 0) : 0;
    if (top >= 3.5) return ''; // keyword already strong: no semantic cost
    const embeddings = d.embeddings || loadEmbeddings();
    if (!embeddings) return '';
    const work = hybridRetrieve(query, {
      retrieveKnowledge: d.retrieveKnowledge, exactPhraseHit: d.exactPhraseHit,
      chunks: d.chunks, embeddings,
      embedQuery: d.embedQuery || defaultEmbedQuery,
    });
    const hits = await Promise.race([work, new Promise(r => setTimeout(() => r(null), 2500))]);
    if (!hits || !hits.length) return '';
    const extra = hits.filter(c => !kw.some(k => k.id === c.id));
    if (!extra.length) return '';
    return '\nSEMANTICALLY RELATED VERIFIED KNOWLEDGE (RAG; use only if relevant):\n' +
      extra.map(c => '- [' + c.id + '] ' + c.text).join('\n');
  } catch (e) { return ''; }
}
module.exports = { cosine, semanticRank, fuse, hybridRetrieve, ragContext, SEMANTIC_MIN };
