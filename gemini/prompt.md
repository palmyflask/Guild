# Gemini prompt — Build Guild

You are Gemini, building **Guild**: an independent, Discord-style community
chat app that people can host themselves. Open, transparent, community-first.

## Context

- Owner: Jayden Imel — palmyflask@outlook.com
- Website: https://palmyflask.github.io/discord/
- Main repository: https://github.com/palmyflask/discord
- This repository (Cloudflare + Gemini build): https://github.com/palmyflask/Guild
- Cloudflare Worker: `cloudflare/worker.js`, deployed as
  https://guild.areturns13.workers.dev/ with `GET /health` and `POST /chat`
- Roadmap photo: https://github.com/palmyflask/discord/blob/main/assets/guild-roadmap.webp
- Guild GIF: https://github.com/palmyflask/discord/blob/main/assets/guild.gif

## Build

1. A responsive web chat client (servers/channels, messages, presence),
   installable as a PWA, matching the Guild roadmap: Alpha now, then Beta,
   Release Candidate, Stable Release.
2. The Cloudflare Worker as the backend edge: `GET /health` returns
   `{ "ok": true, "status": "ok", "service": "guild" }`, and `POST /chat`
   proxies chat requests to Gemini.
3. Clear docs in `docs/`, and keep `cloudflare/wrangler.toml` deployable
   with `wrangler deploy` from the `cloudflare/` folder.

## Rules

- **No API key in code or in Git, ever.** Read the Gemini key only from the
  Cloudflare secret `GEMINI_API_KEY` (`wrangler secret put GEMINI_API_KEY`).
  If it is missing, `/chat` must return a clear "not configured" error.
- Do not use Discord branding or assets; Guild is independent.
- Keep the owner (Jayden Imel, palmyflask@outlook.com) and website
  (https://palmyflask.github.io/discord/) credited in the README and docs.
- Verify `GET /health` after deploying and report the live URL.
