# Guild docs — Cloudflare + Gemini build

- **Website:** https://palmyflask.github.io/discord/
- **Main repository:** https://github.com/palmyflask/discord
- **This repository:** https://github.com/palmyflask/Guild
- **Owner:** Jayden Imel — palmyflask@outlook.com

## Layout

| Folder | Contents |
| --- | --- |
| [`cloudflare/`](../cloudflare/) | `worker.js` (health + chat proxy placeholder, no keys) and `wrangler.toml` |
| [`gemini/`](../gemini/) | Gemini build README and `prompt.md` brief (no API key) |
| [`docs/`](./) | This documentation index |

## Cloudflare Worker

Deploy from the `cloudflare/` folder:

```sh
cd cloudflare
wrangler deploy
```

Expected URL: https://guild.areturns13.workers.dev/

Verify health:

```sh
curl https://guild.areturns13.workers.dev/health
```

Expected: `{ "ok": true, "status": "ok", "service": "guild", ... }`

`POST /chat` is a placeholder until `GEMINI_API_KEY` is set as a Cloudflare
secret (`wrangler secret put GEMINI_API_KEY`). Never commit API keys.

## Assets (main repo)

- Roadmap photo: https://github.com/palmyflask/discord/blob/main/assets/guild-roadmap.webp
- Guild GIF: https://github.com/palmyflask/discord/blob/main/assets/guild.gif
