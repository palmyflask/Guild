# Guild — Gemini build

This folder holds the Gemini build brief for Guild, the independent,
Discord-style community chat app you can host yourself.

- **Website:** https://palmyflask.github.io/discord/
- **Main repository:** https://github.com/palmyflask/discord
- **This repository:** https://github.com/palmyflask/Guild
- **Cloudflare Worker:** https://guild.areturns13.workers.dev/health
- **Owner:** Jayden Imel — palmyflask@outlook.com

## How to use

1. Open [`prompt.md`](./prompt.md) and give it to Gemini as the build brief.
2. Gemini should build/extend Guild following that prompt, keeping the
   Cloudflare Worker in [`../cloudflare/`](../cloudflare/) as the chat proxy.
3. **No API key is stored in this repository.** When the chat proxy is
   enabled, set `GEMINI_API_KEY` as a Cloudflare secret only:

   ```sh
   cd cloudflare
   wrangler secret put GEMINI_API_KEY
   ```

Never commit a Gemini (or any other) API key to Git.
