# Milr — Rifat's own AI

Milr is Rifat's own AI software: a **standalone AI app** of its own, and also a
**special feature inside Rifav** (his social media app, route `/milr`).
Name finalised 2026-12-14 by Rifat; pronunciation "Miller" is fine with him.
**English-only UI** — no Bengali text in the app (verified: 0 Bengali
characters). Milr replies in the user's language, default English.
**Completely free, no login, no API key needed for users.**

Name check: no AI company/app named Milr found. MILR is a registered US
trademark of B.E. Meyers for a laser rangefinder (different field); milr is a
statistics R package; Cornell has a MILR degree. Told to Rifat before he chose.

## Final state (built overnight 2026-12-14)

### Standalone app — this folder, deploy-ready as-is
- `index.html` — single-file chat app, mobile-first, orange Milr branding
- `manifest.json` + `icon-192.png` / `icon-512.png` / `icon-maskable-512.png`
  / `apple-touch-icon.png` + `sw.js` — installable PWA, opens instantly,
  theme-color `#ff6402`
- `milr-logo.svg` — source logo
- Chat history + copy button + quick chips (post / caption / translate /
  idea / joke), new-chat button, install button when the browser offers it
- Settings: optional Gemini key for faster replies (see below)

### Brain — works immediately, no key
- Default: **Pollinations classic API** (`POST https://text.pollinations.ai/openai`,
  model `openai-fast`), free anonymous tier, verified live 2026-12-14.
- Honest free-tier limits: about **one request every 45 seconds per IP** and
  roughly **100 replies/day per IP**. The app waits out the gap with a
  friendly countdown instead of failing, retries once automatically after a
  429 (honouring `Retry-After`), and caps itself at 100 messages/day/device.
  Because the limit is per user IP, each visitor gets their own allowance.
- Optional upgrade: if a user pastes their own free Gemini API key in
  Settings, Milr uses Gemini (`gemini-3.8-flash` default) with no waiting.
  The key is stored only in that browser's localStorage, never sent anywhere
  except Google. Nobody needs this — it is purely a speed option.
- Character (system prompt, same in standalone + Rifav): friendly AI friend
  created by Rifat; standalone app + special feature in Rifav; posts,
  captions, translation, ideas, study help; never claims to be another
  company's AI; politely refuses harmful/illegal requests.

### Inside Rifav (separate codebase `~/workspace/rifav/`)
- `src/pages/Milr.tsx` — Milr chat page matching Rifav design (orange
  `#FF6402` gradient), public route `/milr` (guests included, no login)
- `src/lib/milr.ts` — shared brain + character prompt + limit handling
- Entry points: orange **Milr** pill in the top header (mobile + desktop)
  and **Milr AI** in the desktop sidebar
- `npm run build` passes (tsc + vite); Milr chunk ~8.6 kB (3.6 kB gzip)

## Training — Milr's knowledge (added overnight 2026-12-14)

Rifat ordered Milr trained a lot so all information can be obtained from it.
Honest note: the underlying AI model cannot be retrained for free, so
Milr's training is a **knowledge base + character + skills** embedded in its
system prompt. Full book: **`milr-knowledge.md`** in this folder.

What Milr now knows:
- **Itself:** Milr, created by Rifat, standalone app + special feature inside
  Rifav (`/milr`), completely free, no login/API key needed, friendly
  character, replies in the user's language (default English)
- **Rifat:** web developer/founder from Tangail, Bangladesh; founder of
  Rifav and RIFOI; React/Next.js/TypeScript/Tailwind/Supabase; Fiverr
  freelancer **rifathosenx** (e-commerce sites, landing pages, bug
  fix/redesign/speed) — Milr can tell people how to hire him
- **Rifav:** rifav-app.vercel.app, guest browsing, free Google/email signup,
  full feature list (posts, reactions, comments, follows, groups, messaging,
  Vibes, Reels, polls, Time Capsule, Close Circle, Mood/Notes, voice posts,
  badges, verified badge, push notifications, Milr inside); never promises
  badges/income/followers
- **RIFOI:** rifoi.vercel.app, COD + bKash/Nagad/Rocket, delivery 60 taka
  Dhaka 1–2 days / 120 taka outside 2–4 days / free over 1,500 taka, 7-day
  returns, contact rifathosen24x@gmail.com, hotline/WhatsApp 01312812139,
  how to order; never invents products/prices/stock
- **Skills:** chat, posts/captions/bios, translation, step-by-step study
  help, general knowledge, business/content/gift ideas, daily-life help,
  basic coding, jokes/stories/poems, summaries, advice
- **Honest limits + safety:** no live internet/news, knowledge may be
  outdated, can make mistakes, not a doctor/lawyer/financial advisor,
  politely refuses harmful/illegal requests, never asks for
  passwords/OTP/bank details, never claims to be Gemini/ChatGPT/others
- **FAQ ready answers:** who made you, is it free, login?, what is
  Rifav/RIFOI, how to join Rifav, how to order, how to hire Rifat, languages

Implementation: a condensed **4,432-character** system prompt (identical in
standalone `index.html` and Rifav `src/lib/milr.ts`) carries this knowledge
on every message. History sent to the free brain is capped (last 16
messages × 700 chars) so prompt + history stays under Pollinations'
16,000-character limit. New quick chips in both UIs: "What is Rifav?",
"Help me study", "Give me a business idea".

**To teach Milr more later:** add facts to `milr-knowledge.md`, then update
the condensed prompt in BOTH `index.html` and `~/workspace/rifav/src/lib/milr.ts`
(keep them identical, prompt under ~6,000 chars), re-run tests, redeploy.

## Deploy (parent, via already-signed-in GitHub/Vercel browser)
1. GitHub: create public repo **`milr`** under rifatrh1x, upload everything in
   this folder to the repo root (`index.html` must be at root).
2. Vercel: Add New Project → import `milr` → framework "Other", no build
   command, output directory = root → Deploy. Result: `milr-*.vercel.app`.
3. Rifav: upload the 4 changed files (`src/pages/Milr.tsx`, `src/lib/milr.ts`,
   `src/App.tsx`, `src/components/Layout.tsx`) to the `rifav5` repo; Vercel
   auto-deploys. Then verify `rifav-app.vercel.app/milr` and the header pill.
4. After deploy, send one real message on each to confirm the free brain
   answers from a browser origin (CORS is documented as enabled by
   Pollinations, but this could not be fully verified from the build machine).

## Costs and limits — honest
- Hosting: Vercel free tier. Brain: Pollinations free tier. Total: **$0**.
- The free brain is slower than paid AI (45-second gap) and its limits/terms
  can change; it is best-effort with no uptime guarantee.
- If Milr grows: options are a free Gemini key server-side (higher limits),
  a Pollinations key, or a fine-tuned open model — all later, with Rifat's
  approval. None is needed to launch.

## Rifat's steps
- **None required.** Milr works with no login and no key.
- Optional, any time later: paste a free Gemini key in Milr Settings for
  faster replies (only for his own device).

## Later ideas (only with Rifat's approval)
- Voice input/replies, image understanding, "@Milr" mentions in Rifav
  posts/comments, per-user chat history in Supabase, Play Store listing.

## Speed upgrade (2026-12-14) — streaming + server-side Gemini

Rifat approved both speed fixes. Architecture, fastest first:

1. **Server-side Gemini (fast for EVERY visitor, once key is set)**
   - Standalone: `api/chat.js` (Vercel function, POST `/api/chat`)
   - Rifav: `api/milr.js` in the rifav codebase (POST `/api/milr`; the
     existing SPA rewrite in `vercel.json` does not block `/api/*`
     functions — same pattern as the existing `api/share-post.js`, so
     `vercel.json` was NOT changed)
   - Both read **`GEMINI_API_KEY`** from the Vercel environment, call
     `gemini-3.8-flash` (fallback `gemini-2.5-flash`), and stream the reply
     as SSE `data: {"delta":"..."}` … `data: [DONE]`. The key is never
     logged or returned. Input is validated (max 24 messages, 8,000
     chars/message, 30,000 total).
   - **No key set -> `501 {"error":"no_key"}`** and the client silently
     falls back to the free brain. On GitHub Pages `/api/chat` 404s and the
     same silent fallback happens. Nothing breaks before the key is added.
2. **Free Pollinations brain, now STREAMING** — answers appear word by word
   (`stream: true`, SSE delta parsing) in both UIs; typing indicator shows
   until the first token; 45-second pause countdown + one 429 retry kept;
   if SSE fails before any token, one non-streaming retry.
3. **Optional personal Gemini key in standalone Settings** — now also
   streamed (`streamGenerateContent?alt=sse`). Still optional, still stored
   only in that browser.

### Rifat's one-time step to switch on fast replies for everyone
1. Get a free key at https://aistudio.google.com/apikey (sign in with
   Google, accept terms, "Create API key" — no money, no card).
   **Never paste the key in chat, code or GitHub.**
2. Vercel dashboard -> project **`milr`** -> Settings -> Environment
   Variables -> add name **`GEMINI_API_KEY`**, paste the key as value
   (Production), Save.
3. ~~Same again in the Rifav project~~ — NOT needed (2026-12-14):
   Rifav-side Milr calls the standalone brain cross-origin
   (`https://milr-gamma.vercel.app/api/chat`, CORS allowed only for
   `rifav-app.vercel.app` and `rifav5-omega.vercel.app`), so one env key
   in the `milr` project makes BOTH fast. Rifav try order: `/api/milr`
   (only if an env key is ever added there) -> standalone brain ->
   Pollinations fallback. Adding the env to Rifav too stays optional.
4. Redeploy the `milr` project (Deployments -> latest -> Redeploy, or push
   any commit). After that, every visitor gets fast streamed replies with
   no 45-second wait; if Gemini quota/errors occur, Milr automatically
   falls back to the free brain.

Honest notes: Gemini free-tier quota is shared by all visitors (project
level), so very heavy use can hit 429s — fallback covers that. The
`/api/*` endpoints accept the Milr system prompt from the client, so in
theory someone could misuse the quota as a generic chat proxy; validation
caps size, and the key itself stays secret. Tighten later if abused
(server-side prompt / rate limit).

### Re-upload list for this upgrade
- milr repo: `index.html` (root), `api/chat.js` (new), `README.md` (root)
- rifav5 repo: `src/lib/milr.ts`, `src/pages/Milr.tsx`, `api/milr.js` (new)
  (`vercel.json` unchanged)
