// Ecoa: funciona sem internet. Este arquivo é GERADO por ferramentas/gerar_sw.js; não edite sw.js à mão.
const VERSAO = "__VERSAO__";
const AUDIO_VERSAO = "__AUDIO__";
const BASE = ["./", "index.html", "privacidade.html", "manifest.webmanifest", "icon-192.png", "icon-512.png", "icon-maskable-512.png"];
const AUDIOS = __LISTA__;
const C_APP = "ecoa-app-" + VERSAO, C_AUDIO = "ecoa-audio-" + AUDIO_VERSAO, C_FONTES = "ecoa-fontes-1";

self.addEventListener("install", e => {
  e.waitUntil(caches.open(C_APP).then(c => c.addAll(BASE)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k.startsWith("ecoa-") && ![C_APP, C_AUDIO, C_FONTES].includes(k)) await caches.delete(k);
    await self.clients.claim();
    baixarAudios();
  })());
});

// Baixa os áudios aos poucos, em segundo plano, para as lições funcionarem sem internet.
let baixando = false;
async function baixarAudios() {
  if (baixando) return; baixando = true;
  try {
    const c = await caches.open(C_AUDIO);
    for (let i = 0; i < AUDIOS.length; i += 6) {
      await Promise.all(AUDIOS.slice(i, i + 6).map(async f => {
        const u = new URL("audio/" + f, self.registration.scope).href;
        if (await c.match(u)) return;
        try { const r = await fetch(u); if (r.ok) await c.put(u, r); } catch (e) {}
      }));
    }
    let falta = 0;
    for (const f of AUDIOS) if (!(await c.match(new URL("audio/" + f, self.registration.scope).href))) falta++;
    if (!falta) for (const cl of await self.clients.matchAll({ includeUncontrolled: true })) cl.postMessage("offline-ok");
  } finally { baixando = false; }
}
self.addEventListener("message", e => { if (e.data === "audios") baixarAudios(); });

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.hostname === "fonts.googleapis.com" || url.hostname === "fonts.gstatic.com") {
    e.respondWith(caches.open(C_FONTES).then(async c => {
      const hit = await c.match(req);
      const rede = fetch(req).then(r => { if (r.ok || r.type === "opaque") c.put(req, r.clone()); return r; }).catch(() => hit);
      return hit || rede;
    }));
    return;
  }
  if (url.origin !== location.origin) return;
  if (url.pathname.includes("/audio/")) {
    // áudio: do celular primeiro (os nomes mudam quando o som muda)
    e.respondWith(caches.open(C_AUDIO).then(async c => {
      const k = url.origin + url.pathname, hit = await c.match(k);
      if (hit) return hit;
      const r = await fetch(k);
      if (r.ok) c.put(k, r.clone());
      return r;
    }));
    return;
  }
  // páginas e arquivos do app: internet primeiro (para receber atualizações), celular se estiver sem internet
  e.respondWith((async () => {
    const c = await caches.open(C_APP);
    try {
      const r = await Promise.race([fetch(req), new Promise((_, n) => setTimeout(() => n("lento"), 5000))]);
      if (r.ok) c.put(req, r.clone());
      return r;
    } catch (err) {
      return (await c.match(req, { ignoreSearch: true })) ||
        (req.mode === "navigate" ? await c.match("index.html") : undefined) || Response.error();
    }
  })());
});
