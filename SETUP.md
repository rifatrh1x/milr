# Milr setup

Milr is a static frontend (`index.html`, `phase25.js`, `global.js`) plus
Vercel serverless functions in `api/`. No build step.

## Environment variables (Vercel → milr → Settings → Environment Variables)

See `.env.example` for names only. `GEMINI_API_KEY` is needed for vision;
`GROQ_API_KEY` / `OPENROUTER_API_KEY` add fallback speed; `TAVILY_API_KEY`
improves web search; `SUPABASE_URL` + `SUPABASE_ANON_KEY` power sign-in;
`MILR_ADMIN_TOKEN` unlocks the owner admin API (keep secret, never share);
`MILR_GUEST_SECRET` signs guest counters. Never put keys in code or chat.

## Deploy

Upload changed files to GitHub `rifatrh1x/milr` (root files at root,
`api/*.js` inside `api/`), then confirm Vercel Production is Ready and
test https://milr-gamma.vercel.app live (chat, Hub, Global Tools).

## Rollback

Restore the previous file versions from GitHub history (or the local
backup folder) and redeploy. Service-worker cache name in `sw.js` must
change whenever frontend files change, so phones drop the old copy.
