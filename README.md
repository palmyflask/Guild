![Guild release roadmap](https://raw.githubusercontent.com/palmyflask/discord/main/assets/guild-roadmap.webp)

![Guild](https://raw.githubusercontent.com/palmyflask/discord/main/assets/guild.gif)

# Guild — Cloudflare + Gemini build

Guild is an independent, Discord-style community chat app you can host
yourself. Open, transparent, community-first. This repository holds the
**Cloudflare + Gemini build** of Guild.

- **🌐 Website:** https://palmyflask.github.io/discord/
- **💻 Main repository:** https://github.com/palmyflask/discord
- **☁️ Cloudflare Worker:** https://guild.areturns13.workers.dev/health
- **👤 Owner:** Jayden Imel — palmyflask@outlook.com

## Assets (from the main repo)

- Roadmap photo: [assets/guild-roadmap.webp](https://github.com/palmyflask/discord/blob/main/assets/guild-roadmap.webp)
- Guild GIF: [assets/guild.gif](https://github.com/palmyflask/discord/blob/main/assets/guild.gif)

## Repository layout

| Folder | Contents |
| --- | --- |
| [`cloudflare/`](./cloudflare/) | `worker.js` — health + chat proxy placeholder (no keys); `wrangler.toml` |
| [`gemini/`](./gemini/) | Gemini build README and `prompt.md` for Gemini to build Guild (no API key) |
| [`docs/`](./docs/) | Documentation index and deploy/health instructions |

## Deploy the Cloudflare Worker

```sh
cd cloudflare
wrangler deploy
curl https://guild.areturns13.workers.dev/health
```

`GET /health` returns `{ "ok": true, "status": "ok", "service": "guild" }`.
`POST /chat` is a placeholder until `GEMINI_API_KEY` is set as a Cloudflare
secret (`wrangler secret put GEMINI_API_KEY`). **Never commit API keys.**

## Owner and contact

Guild is owned and maintained by **Jayden Imel**.

- ✉️ Email: palmyflask@outlook.com
- 🌐 Website: https://palmyflask.github.io/discord/
- 💻 GitHub: [@palmyflask](https://github.com/palmyflask)
