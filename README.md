# Milr — Rifat's own AI

Milr is Rifat's own AI software: a **standalone AI app** of its own, and also a
**special feature inside Rifav** (his social media app, route `/milr`).
Name finalised 2026-12-14 by Rifat; pronunciation "Miller" is fine with him.
**Completely free for users — no login, no payment, no API key needed.**

- Standalone: https://milr-gamma.vercel.app
  (static mirror: https://rifatrh1x.github.io/milr/)
- Inside Rifav: https://rifav-app.vercel.app/milr (guests included)

Name check (done before Rifat chose the name): no AI company/app named Milr
found. MILR is a registered US trademark of B.E. Meyers for a laser
rangefinder (different field); `milr` is a statistics R package; Cornell has
a MILR degree.

## Honest statement — what Milr is and is not

Milr was **built by Rifat**: the app, name, character, knowledge base,
features and design are his. Milr is **not an AI model trained from scratch**
— training a model from scratch is not possible for free. Under the hood,
Milr connects to **third-party AI models through free APIs** (Google Gemini
free tier as the fast brain, Pollinations free API as fallback). Milr's own
"training" is its knowledge book (`milr-knowledge.md`) + character + skills,
embedded in its system prompt. Milr never claims to be Gemini, ChatGPT, or
any other company's AI; if asked how it works, it answers honestly in the
terms above. A fine-tuned open model is a possible later step, only with
Rifat's approval.

## Features (big upgrade, 2026-12-14)

### Chat core
- Streaming replies, word by word, with a typing indicator until the first
  token arrives
- Chat history saved on the device, new-chat button, copy button,
  quick-start chips (post / caption / translate / idea / joke / study …)
- Replies in the user's language (Bengali, English, others); default English
- Installable PWA: home-screen icon, opens instantly, orange Milr branding
  (theme colour `#ff6402`)

### Fun modes
- Playful one-tap modes that change how Milr answers — e.g. funnier, more
  creative, story/joke style, or focused study style — without changing who
  Milr is. Turn a mode off to return to normal friendly chat.

### Personas
- Selectable personas that adjust Milr's tone and role for the conversation
  (for example a teacher-like helper, a writing coach, or a cheerful friend).
  Personas change style only: Milr still says Rifat created it and keeps the
  same safety rules in every persona.

### Voice
- **Voice input:** tap the microphone and speak instead of typing
  (browser speech recognition; availability depends on browser/device).
- **Voice replies:** Milr can read its answers aloud (browser
  text-to-speech), with the option to stop playback. Voice quality and
  available languages depend on the device.

### Images — understand and generate
- **Image understanding:** attach or upload a photo and ask Milr about it —
  describe it, read text in it, explain what's happening, help with a
  homework photo, suggest a caption, and more.
- **Image generation:** ask Milr to create an image from a description.
  Every generated image is clearly labelled **"AI-generated"** in the app,
  and users should keep that label when sharing. Generated images can be
  wrong or strange in details (hands, text, logos) — check before use, and
  never present a generated image as a real photo.

### Web search (toggle)
- A **search toggle**: when it is **on**, Milr can look up current
  information on the web (news, prices, weather, scores, recent events) and
  answer using what it finds. When it is **off**, Milr answers only from its
  own knowledge and says so for live questions. Search needs the optional
  `TAVILY_API_KEY` on the server (see below); without it, chat keeps working
  and search simply reports that it is unavailable.

### Tools
- Built-in quick tools for common jobs — writing posts/captions/bios,
  translation, summarising long text, study help step by step, business and
  content ideas, daily-life help, and basic coding help — reachable from
  quick chips / tool shortcuts instead of typing a long prompt.

### Memory
- Milr can remember helpful facts the user chooses to save (name,
  preferences, ongoing projects) so later chats feel personal. Memory is
  stored **locally on the user's device**, can be viewed and cleared in
  Settings, and is never required — guest chat works fully without it.
  Users should not save passwords, OTP codes, or bank details in memory;
  Milr will never ask for them.

### Streaks
- A daily-use streak encourages coming back: chat with Milr on consecutive
  days to grow the streak. Streaks are stored locally on the device; they
  are a friendly nudge only — no prizes, payments, or penalties.

### Share links
- Share a conversation with a link: the recipient opens it and reads the
  chat. **The link itself contains the chat text**, so anyone who has the
  link can read that conversation — do not share chats containing private
  information. There is no server copy to delete; a shared link keeps
  working as long as someone has it.

### Settings (English / Bengali)
- Interface language: **English or Bengali (EN/BN)** setting; default
  English. (Milr's replies always follow the language the user writes in,
  whatever the interface language.)
- Memory on/off and clear-memory, voice reply on/off, search default,
  theme/display options where available, and the optional personal Gemini
  key for faster replies (see Brain below).

### Info pages
- In-app info pages explaining what Milr is, who made it (Rifat), how it
  works honestly (third-party models via free APIs), privacy in plain words,
  and how to install the app.

### Inside Rifav
- Milr also lives inside Rifav at `/milr` (separate codebase
  `~/workspace/rifav/`): public route, guests included, orange **Milr** pill
  in the header and **Milr AI** in the desktop sidebar. Rifav-side Milr uses
  the same brain (see Architecture), so one server key powers both.

## Architecture

Single-page app + two small Vercel serverless functions. No database, no
user accounts, no build step for the standalone app.

```
Browser (index.html, PWA)
  │
  ├─ POST /api/chat    ──► api/chat.js ──► Google Gemini (fast brain)
  │        ▲                    │            env: GEMINI_API_KEY
  │        │                    └─ no key / quota / error ─► client fallback
  │        │
  │        └─ Rifav (/milr) calls this same endpoint cross-origin (CORS,
  │           allowed origins: rifav-app.vercel.app, rifav5-omega.vercel.app)
  │
  ├─ POST /api/search  ──► api/search.js ──► Tavily web search (optional)
  │                                         env: TAVILY_API_KEY
  │
  └─ Fallback brain (direct from browser): Pollinations classic free API
     POST https://text.pollinations.ai/openai  (model: openai-fast)
```

- **`index.html`** — the whole standalone app (UI, fun modes, personas,
  voice, images, tools, memory, streaks, share links, settings, info
  pages). Plus `manifest.json`, icons, `sw.js` (PWA), `milr-logo.svg`.
- **`api/chat.js`** — Vercel function, multi-provider **racing**: Gemini
  (`gemini-2.5-flash` + `gemini-3.8-flash`), Groq (`llama-3.3-70b-versatile`
  + `llama-3.1-8b-instant`) and OpenRouter free models are called **in
  parallel**; the first provider to produce a real token wins and the rest
  are aborted. This exists because a single model can hang for ~15s on the
  free tier while another answers in seconds — sequential fallback made
  every reply wait for the slowest failure. Keys are read only from env
  (`GEMINI_API_KEY`, optional `GROQ_API_KEY`, optional
  `OPENROUTER_API_KEY`; never logged or returned); providers without a key
  are skipped silently. Vision (image) requests go to Gemini only. Streams
  SSE `data: {"delta":"..."}` … `data: [DONE]` with an immediate ping,
  bounded total wait and stream-idle timeout. Input is validated (message
  count and size caps). CORS is allowed only for the Rifav origins above,
  so Rifav needs no second key. **No keys at all → `501 {"error":"no_key"}`**
  and the client silently falls back to the free brain.
- **`api/search.js`** — Vercel function for the web-search toggle. Reads the
  optional `TAVILY_API_KEY`; when the toggle is on, the client sends the
  query here and Milr answers using the returned results. No key → search
  reports unavailable and normal chat continues.
- **Pollinations fallback** — free anonymous tier, streaming. Honest limits:
  about **one request every 45 seconds per IP** and roughly **100
  replies/day per IP**. The app waits out the gap with a friendly countdown,
  retries once after a 429 (honouring `Retry-After`), and caps itself at
  100 messages/day/device. Because the limit is per user IP, each visitor
  gets their own allowance. This is also what the GitHub Pages mirror uses
  (no `/api/*` there — the fallback is automatic and silent).
- **Optional personal Gemini key** — a user may paste their own free Gemini
  key in Settings for faster replies on their own device. It is stored only
  in that browser's localStorage and sent only to Google. Nobody needs this.
- **Character/knowledge** — the system prompt (condensed from
  `milr-knowledge.md`) is identical in the standalone app and Rifav
  (`src/lib/milr.ts`); keep them in sync when teaching Milr new facts.
  History sent to the free brain is capped so prompt + history stays under
  Pollinations' character limit.

Known honest weakness: the `/api/*` endpoints accept the Milr system prompt
from the client, so in theory someone could misuse the quota as a generic
chat proxy. Validation caps size and the key itself stays secret. Tighten
later if abused (server-side prompt, rate limiting) — see Growth plan.

## Free services and limits

Total running cost today: **$0**. Every service is a free tier; limits are
real and can change — the app is built to degrade gracefully (fallback
brain, countdowns, clear messages) instead of breaking.

| Service | Used for | Free-tier limit (honest) | If the limit is hit |
|---|---|---|---|
| Vercel (Hobby) | Hosting + `api/chat.js`, `api/search.js` | Free bandwidth/function quotas; non-commercial terms | Site/functions pause until quota resets; GitHub Pages mirror still serves the app with the fallback brain |
| Google Gemini API (free tier) | Fast brain for every visitor | Project-level quota shared by **all** visitors; exact RPM/RPD depends on model — check AI Studio dashboard | 429s → Milr automatically falls back to Pollinations |
| Pollinations classic API | Fallback brain (and GitHub Pages) | ~1 request / 45 s per IP, ~100 replies/day per IP | Friendly countdown, one automatic retry; slower replies |
| Tavily (optional) | Web search toggle | Free-tier monthly search credits — check the Tavily dashboard for the current allowance | Falls back to DuckDuckGo/Wikipedia search; normal chat unaffected |
| GitHub Pages | Static mirror of the app | Static hosting only, no server functions | Mirror always uses the Pollinations fallback |
| Browser Web Speech API | Voice input + voice replies | Free, but browser/device dependent; recognition may use the browser vendor's service | Mic/speaker buttons hide or report unavailable; typing always works |
| Free image provider | Image generation | Provider's free quota/queue; quality varies | Generation reports busy/unavailable; chat unaffected |

### Environment variables (Vercel project `milr` → Settings → Environment Variables)

| Name | Required? | Purpose |
|---|---|---|
| `GEMINI_API_KEY` | For fast replies for everyone | Server-side Gemini brain (also the only vision provider). Free key from https://aistudio.google.com/apikey (Google sign-in, no card). **Never paste it in chat, code, or GitHub.** Without it, Milr still works via Groq/OpenRouter if set, else the Pollinations fallback. One key here also powers Rifav's `/milr` via CORS — no second key needed there. |
| `GROQ_API_KEY` | Optional, recommended | Adds Groq's very fast Llama models to the provider race in `api/chat.js`. Free key: sign in at https://console.groq.com → API Keys → Create API Key (no card). Paste it **only** into Vercel env, never in chat/code/GitHub. |
| `OPENROUTER_API_KEY` | Optional, recommended | Adds OpenRouter free models to the race. Free key: sign in at https://openrouter.ai → Keys → Create Key (no card for free models). Paste it **only** into Vercel env, never in chat/code/GitHub. |
| `TAVILY_API_KEY` | Optional | Improves the web-search toggle (`api/search.js`): with it, Tavily is used first; without it, search still works free via DuckDuckGo/Wikipedia fallback (less reliable). Free key from Tavily's dashboard. Same secrecy rule: env only, never in code/chat. |

**Rifat's steps for the two optional keys (about 2 minutes each):**
1. Open https://console.groq.com, sign in with Google, go to **API Keys**,
   create a key and copy it. Then Vercel → project `milr` → **Settings →
   Environment Variables** → add `GROQ_API_KEY` with that value → Save.
2. Same at https://openrouter.ai (sign in → **Keys** → Create Key), add as
   `OPENROUTER_API_KEY` in the same Vercel project.
3. Redeploy the `milr` project. Milr immediately starts racing the new
   models too — no code change needed. Never send either key in chat.

After adding or changing an env var, redeploy the `milr` project
(Deployments → latest → Redeploy, or push any commit).

## Privacy notes

- **No accounts, no tracking database.** Guest chat history, memory, streaks
  and settings are stored **locally in the user's browser** (localStorage).
  Clearing browser data or using Settings → clear removes them.
- **Chat content** is sent to the AI provider that answers (Gemini via the
  server function, or Pollinations directly from the browser) so it can
  generate the reply. Do not send passwords, OTP codes, bank/card details,
  or private keys to Milr — it will never ask for them.
- **Share links contain the chat text inside the link itself.** Anyone with
  the link can read that conversation. There is no server copy, so a link
  cannot be revoked — share only what you are happy for others to read.
- **Images** the user attaches are sent to the AI provider for
  understanding; generated images come from the image provider and are
  labelled "AI-generated".
- **Voice input** uses the browser's speech recognition, which on some
  browsers sends audio to the browser vendor's service to transcribe.
  Voice replies are generated on-device by the browser.
- **Web search** (only when the toggle is on) sends the search query to
  Tavily. With the toggle off, nothing is searched.
- **API keys** live only in Vercel environment variables (server) or, for
  the optional personal key, only in that user's browser. Keys are never
  logged, returned to clients, or committed to GitHub.

## Install Milr like an app

Milr is a PWA — installable from the browser, no app store needed.

- **Android (Chrome):** open https://milr-gamma.vercel.app → tap the
  install button in Milr if shown, or Chrome menu (⋮) → **Install app** /
  **Add to Home screen** → Install. Milr appears on the home screen and
  opens full-screen.
- **iPhone/iPad (Safari):** open the site in Safari → Share button →
  **Add to Home Screen** → Add. (Install only works from Safari on iOS,
  not Chrome.)
- **Windows (Chrome/Edge):** open the site → install icon in the address
  bar (or menu → **Install Milr**) → Install. Milr gets its own window and
  Start-menu entry.
- **Mac (Chrome/Edge/Safari):** Chrome/Edge — install icon in the address
  bar → Install. Safari — File → **Add to Dock**. Milr then opens like a
  desktop app.

Uninstalling is just removing the icon/app; chat history and memory live in
the browser profile, so they survive uninstall/reinstall on the same browser
until browser data is cleared.

## Wrapper guide (summary) — real APK / desktop app later

Only with Rifat's approval; the PWA already covers phones and desktops free.

- **Android APK, free:** wrap the PWA with a **TWA** (Trusted Web Activity,
  e.g. via PWABuilder/Bubblewrap) — a thin native shell around the live
  site, so updates deploy by updating the website. **Capacitor** is the
  alternative if native plugins (push, filesystem, etc.) are ever needed;
  it bundles the web app inside the APK. Either produces an installable
  APK for direct sharing at $0.
- **Google Play:** publishing needs a Play developer account — **$25
  one-time** fee plus identity verification, then store listing, privacy
  policy, and (for new personal accounts) a closed test with testers before
  production. Deferred until Rifat decides/earns it; do not pay without his
  say-so.
- **Desktop (Windows/Mac):** **Tauri** (small, fast, uses the system
  webview) or **Electron** (bigger, bundles Chromium) can wrap the same
  web app into installers. Tauri is the lighter default choice if this is
  ever wanted; code-signing certificates are the main cost/complexity, and
  unsigned builds show OS warnings.

## Troubleshooting

| Symptom | Likely cause | Fix |
|---|---|---|
| Replies are slow, countdown shown | Gemini key not set, or Gemini quota hit → Pollinations fallback (45 s gap) | Check `GEMINI_API_KEY` exists in Vercel env (Production) and redeploy; check quota in AI Studio |
| "Search unavailable" with toggle on | DuckDuckGo/Wikipedia fallback found nothing, or Tavily credits used up | Try again / rephrase; optionally add `TAVILY_API_KEY` env and redeploy |
| Fast replies work on Vercel site but not GitHub Pages mirror | Expected: Pages has no `/api/*`, always uses fallback brain | Use https://milr-gamma.vercel.app for fast replies |
| Milr inside Rifav is slow | Standalone brain unreachable/quota, or CORS origin changed | Verify `api/chat.js` CORS still lists `rifav-app.vercel.app` and `rifav5-omega.vercel.app`; test standalone first |
| Voice button missing / does nothing | Browser doesn't support speech recognition (common on some browsers/iOS) | Use Chrome on Android/desktop for voice input; typing always works; check mic permission |
| Image generation fails or queues | Free image provider busy/quota | Wait and retry; chat is unaffected |
| Old version of the app after an update | PWA/service-worker cache | Close and reopen the tab/app, pull to refresh, or clear site data once |
| History/memory/streak disappeared | Browser data cleared, private mode, or different browser/device | Expected — everything is local per browser; no account to restore from |
| Share link opens empty/broken | Link was truncated when copied (long chats make long links) | Re-copy the full link; share shorter chats where possible |
| Bengali interface text looks wrong | EN/BN setting or font rendering | Switch language in Settings and report the exact screen to Rifat |

## Launch checklist (big upgrade)

- [ ] Code for this upgrade merged in `index.html` + `api/chat.js` +
      `api/search.js`; `README.md`, `CHANGELOG.md`, `milr-knowledge.md`
      updated (this docs pass)
- [ ] Condensed system prompt in `index.html` and Rifav `src/lib/milr.ts`
      updated from `milr-knowledge.md` and kept identical
- [ ] `GEMINI_API_KEY` set in Vercel `milr` project (Production); redeployed
- [ ] Optional: `TAVILY_API_KEY` set; search toggle tested on and off
- [ ] Push to GitHub repo `milr` (root `index.html`); Vercel auto-deploy green
- [ ] Live test on https://milr-gamma.vercel.app: normal chat, fun mode,
      persona, voice in/out, image understand, image generate (label
      visible), search on/off, a tool, memory save + clear, streak,
      share link opened in a private window, EN/BN switch, info pages
- [ ] Live test inside Rifav: https://rifav-app.vercel.app/milr answers
      fast (CORS path), header pill + sidebar entry work, guest access OK
- [ ] Install test: Android Chrome install + iPhone Safari Add to Home
      Screen; icon, name, theme colour correct
- [ ] Fallback test: temporarily confirm behaviour with no Gemini key /
      on the GitHub Pages mirror (countdown, still answers)
- [ ] Privacy spot-check: no key in repo/chat/logs; share-link warning
      visible; memory clear actually clears
- [ ] Announce only after the above pass (Rifav post, LinkedIn) — with
      Rifat's approval, honest wording, no income/user promises

## Growth and cost plan (brief)

- **Now ($0):** free tiers everywhere; fallback brain absorbs quota spikes.
  Watch Gemini/Tavily dashboards weekly as usage grows.
- **First pressure points:** shared Gemini quota (all visitors), Tavily
  credits, Vercel function/bandwidth quotas, and abuse of `/api/*` as a
  generic proxy. Mitigations before spending: server-side system prompt,
  per-IP rate limiting, response caching for common questions, shorter
  history caps, and keeping the Pollinations fallback.
- **Spend only when earned:** if Milr/Rifav/RIFOI income exists and free
  quotas are the bottleneck, options in order — a second free-tier project
  key is **not** a loophole to abuse; instead consider paid Gemini/Tavily
  tiers, Vercel Pro, or a fine-tuned open model on cheap hosting. Any
  spending needs Rifat's explicit approval first.
- **Growth levers (free):** Milr inside Rifav (every Rifav user sees it),
  share links that bring new visitors, streaks for return visits, fun
  modes/personas and image generation for shareable moments, EN/BN
  interface for Bangladeshi users, and honest "built by Rifat, free for
  everyone" positioning. No virality or income promises.

## Training — Milr's knowledge

Full book: **`milr-knowledge.md`** in this folder (identity, Rifat, Rifav,
RIFOI, skills, new features, honest limits, FAQ). To teach Milr more: add
facts there, then update the condensed system prompt in BOTH `index.html`
and `~/workspace/rifav/src/lib/milr.ts` (keep identical, prompt under
~6,000 chars), re-test, redeploy. This is knowledge-base training, not
model retraining — say so plainly whenever asked.

## Deploy

1. GitHub: public repo **`milr`** under rifatrh1x; app files at repo root
   (`index.html` must be at root, `api/` folder for the functions).
2. Vercel: project `milr` imported from the repo, framework "Other", no
   build command, output = root. Env vars as above. Result:
   `milr-gamma.vercel.app`.
3. Rifav: Milr page/lib in the `rifav5` repo; Vercel auto-deploys. Rifav
   calls the standalone `/api/chat` cross-origin (CORS), so no Rifav-side
   key is required.
4. After every deploy, send one real message on standalone and inside
   Rifav to confirm the brain answers from a browser origin.

## Rifat's steps

- **None required for users** — Milr works with no login and no key.
- One-time, already done for fast replies: `GEMINI_API_KEY` in Vercel env
  (see table above). Optional later: `TAVILY_API_KEY` for web search.
- Optional, any time: paste a free Gemini key in Milr Settings for faster
  replies on his own device only.

## Later ideas (only with Rifat's approval)

- "@Milr" mentions in Rifav posts/comments, per-user chat history in
  Supabase, Play Store listing (see Wrapper guide), fine-tuned open model.
