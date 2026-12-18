// Guild — Cloudflare Worker (placeholder, no keys in code)
// Owner: Jayden Imel <palmyflask@outlook.com>
// Website: https://palmyflask.github.io/discord/
// Main repo: https://github.com/palmyflask/discord
//
// Endpoints:
//   GET  /        -> health JSON
//   GET  /health  -> health JSON
//   POST /chat    -> chat proxy placeholder (not configured yet)
//
// To enable the Gemini chat proxy later, set the secret in Cloudflare
// (never commit a key):  wrangler secret put GEMINI_API_KEY

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json", ...corsHeaders },
  });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (request.method === "OPTIONS") {
      return new Response(null, { headers: corsHeaders });
    }

    if (url.pathname === "/" || url.pathname === "/health") {
      return json({
        ok: true,
        status: "ok",
        service: "guild",
        message: "Guild Cloudflare Worker is running.",
        website: "https://palmyflask.github.io/discord/",
        repo: "https://github.com/palmyflask/Guild",
      });
    }

    if (url.pathname === "/chat") {
      if (request.method !== "POST") {
        return json({ ok: false, error: "Use POST /chat" }, 405);
      }
      // Placeholder only: no API key is stored in this repository.
      // When GEMINI_API_KEY is configured as a Cloudflare secret,
      // forward the chat request to Gemini here and return its reply.
      if (!env || !env.GEMINI_API_KEY) {
        return json(
          {
            ok: false,
            error: "Chat proxy not configured yet.",
            detail:
              "Set GEMINI_API_KEY as a Cloudflare secret (wrangler secret put GEMINI_API_KEY). Do not commit keys.",
          },
          501
        );
      }
      return json(
        { ok: false, error: "Chat proxy placeholder: Gemini forwarding not implemented yet." },
        501
      );
    }

    return json({ ok: false, error: "Not found" }, 404);
  },
};
