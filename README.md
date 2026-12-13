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
