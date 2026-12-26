// Professor Ecoa: servidor gratuito (Cloudflare Workers + Workers AI).
// Este arquivo é GERADO por ferramentas/gerar_worker.js a partir do index.html.
// Para mudar o jeito do professor responder, mude os textos no index.html e gere de novo.
// Instalação: veja professor/LEIA-ME.md.

// Sites que podem usar este servidor. Outros endereços são recusados.
const ORIGENS = ["https://devpedrogodoi.github.io", "http://localhost:8765"];
// Modelo de IA (cobra da cota grátis diária da Cloudflare; ao acabar, o servidor responde "daily_limit").
const MODELO = "@cf/meta/llama-3.3-70b-instruct-fp8-fast";
// Limite por pessoa (endereço de internet): no máximo 40 perguntas a cada 10 minutos.
const JANELA = 10 * 60 * 1000, MAX_POR_JANELA = 40;

/*PROMPTS*/

const ips = new Map();

export default {
  async fetch(req, env) {
    const origin = req.headers.get("Origin") || "";
    const permitido = ORIGENS.includes(origin);
    const cors = {
      "Access-Control-Allow-Origin": permitido ? origin : ORIGENS[0],
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
      "Access-Control-Max-Age": "86400",
      "Vary": "Origin",
    };
    const out = (o, status = 200) => new Response(JSON.stringify(o), {
      status, headers: { ...cors, "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" },
    });
    if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });
    if (req.method === "GET") return out({ ok: true, servico: "Professor Ecoa", ia: !!env.AI });
    if (req.method !== "POST") return out({ error: "method" }, 405);
    if (!permitido) return out({ error: "origin" }, 403);
    if (!env.AI) return out({ error: "no_ai" }, 500);

    const ip = req.headers.get("CF-Connecting-IP") || "?", agora = Date.now();
    const vezes = (ips.get(ip) || []).filter(t => agora - t < JANELA);
    if (vezes.length >= MAX_POR_JANELA) return out({ error: "busy" }, 429);
    vezes.push(agora); ips.set(ip, vezes);
    if (ips.size > 5000) ips.clear();

    let b;
    try { const t = await req.text(); if (t.length > 16000) return out({ error: "big" }, 413); b = JSON.parse(t); }
    catch (e) { return out({ error: "bad_request" }, 400); }
    const q = typeof b.q === "string" ? b.q.slice(0, 300) : "";
    let messages;
    if (b.mode === "conversa") {
      const sc = SCN.find(s => s[0] === b.sc);
      if (!sc) return out({ error: "bad_request" }, 400);
      const turns = (Array.isArray(b.turns) ? b.turns : []).slice(-18)
        .filter(t => t && (t.role === "user" || t.role === "assistant") && typeof t.content === "string")
        .map(t => ({ role: t.role, content: t.content.slice(0, 1200) }));
      messages = [{ role: "system", content: convRules(sc) }, { role: "user", content: "Comece a cena agora." }, ...turns];
    } else if (b.mode === "como" || b.mode === "duvida") {
      if (!q.trim()) return out({ error: "bad_request" }, 400);
      messages = [{ role: "user", content: pfPrompt(b.mode, q, !!b.kid) }];
    } else return out({ error: "bad_request" }, 400);

    for (let tentativa = 0; tentativa < 2; tentativa++) {
      let r;
      try { r = await env.AI.run(MODELO, { messages, max_tokens: 700, temperature: 0.4 }); }
      catch (e) {
        const m = String(e && e.message || e);
        if (/4006|daily free allocation|neurons/i.test(m)) return out({ error: "daily_limit" }, 429);
        if (tentativa) return out({ error: "upstream" }, 502);
        continue;
      }
      const v = lerJSON(r && r.response);
      if (v) return out({ ok: true, r: v });
    }
    return out({ error: "bad_json" }, 502);
  },
};

function lerJSON(x) {
  if (x && typeof x === "object") return x;
  if (typeof x !== "string") return null;
  try { return JSON.parse(x); } catch (e) {}
  const m = x.match(/```(?:json)?\s*([\s\S]*?)```/);
  if (m) { try { return JSON.parse(m[1]); } catch (e) {} }
  const a = x.indexOf("{"), z = x.lastIndexOf("}");
  if (a >= 0 && z > a) { try { return JSON.parse(x.slice(a, z + 1)); } catch (e) {} }
  return null;
}
