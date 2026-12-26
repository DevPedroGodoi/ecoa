// Ecoa: funciona sem internet. Este arquivo é GERADO por ferramentas/gerar_sw.js; não edite sw.js à mão.
const VERSAO = "b862f15180";
const AUDIO_VERSAO = "336ba6eebf";
const BASE = ["./", "index.html", "privacidade.html", "manifest.webmanifest", "icon-192.png", "icon-512.png", "icon-maskable-512.png"];
const AUDIOS = ["n-0062e2289c.mp3","n-03e266f481.mp3","n-052339edeb.mp3","n-065bc9b252.mp3","n-06957a63a0.mp3","n-06c3f79320.mp3","n-09e7447cb8.mp3","n-0bad820bfa.mp3","n-0ef384e587.mp3","n-0ff20763e2.mp3","n-11d82b42d2.mp3","n-14cca6c655.mp3","n-20d267c3eb.mp3","n-229b88ba62.mp3","n-22b7420295.mp3","n-24175b3b62.mp3","n-266c501390.mp3","n-2acce92c27.mp3","n-2f667141a4.mp3","n-355967db8a.mp3","n-384430ba1d.mp3","n-394b1937b8.mp3","n-3e44586467.mp3","n-3fa6568bb1.mp3","n-3ffd236899.mp3","n-40105740fa.mp3","n-4248e6dd2c.mp3","n-42acf19332.mp3","n-4359383830.mp3","n-437f7030d8.mp3","n-474d48271f.mp3","n-4ba5dec834.mp3","n-4d899af1bb.mp3","n-501e42a1a5.mp3","n-52692a82b0.mp3","n-5426e85f8a.mp3","n-59416af406.mp3","n-5992744d49.mp3","n-5ab929a870.mp3","n-5ef513aec0.mp3","n-5f23f1cb35.mp3","n-600b225cf5.mp3","n-61b8ed8474.mp3","n-65b5fb5ab9.mp3","n-65cc3d5061.mp3","n-66113d57d4.mp3","n-6b3b36d6bb.mp3","n-6d7ce55334.mp3","n-71264ff0dd.mp3","n-7b79de6c3d.mp3","n-7f8cd11703.mp3","n-8037c02f35.mp3","n-80bb8b4923.mp3","n-81760ea0b0.mp3","n-83e83bf8a6.mp3","n-855dc90b52.mp3","n-8644e872b0.mp3","n-8937fc4d6b.mp3","n-8b211c2d3a.mp3","n-8e88d1546b.mp3","n-9132bf3776.mp3","n-91c6f89003.mp3","n-91e7060c76.mp3","n-9362329dd4.mp3","n-94d6112d0c.mp3","n-95063e1565.mp3","n-956a3700c8.mp3","n-9802fa819a.mp3","n-984fa71011.mp3","n-98e0ada487.mp3","n-9c6b582d9e.mp3","n-9d6844030d.mp3","n-9e0cd1b3b6.mp3","n-a0e8e59932.mp3","n-a36f66e64d.mp3","n-a481835217.mp3","n-a5ce8c9480.mp3","n-aa260caf93.mp3","n-b02ce81dc6.mp3","n-b210953b45.mp3","n-b23eb5ce32.mp3","n-b6c3a91d9c.mp3","n-b7d2bf19fd.mp3","n-ba54095744.mp3","n-bc21e6f162.mp3","n-bc87ebf018.mp3","n-bf833f78fa.mp3","n-c524bd9a3f.mp3","n-c7e2125eaf.mp3","n-cd351ba9a4.mp3","n-cf8891ca03.mp3","n-d1ea551341.mp3","n-d4eb558368.mp3","n-d7935ad0ea.mp3","n-d7be2be6e7.mp3","n-da8a40eea3.mp3","n-dae891ddda.mp3","n-e568069abf.mp3","n-e63d64c50f.mp3","n-e778976766.mp3","n-eeacb0af00.mp3","n-ef755b810b.mp3","n-f0a7b79ae5.mp3","n-f2392a12e3.mp3","n-f8bbd4127d.mp3","n-f9706152f7.mp3","n-fd69d9cec6.mp3","n-fdfcbfa2e8.mp3","n-feb2e1b46b.mp3","n-ff4a262f23.mp3","n-ffe30fa88e.mp3","p-0193550138.mp3","p-01c7612303.mp3","p-0fc24ca53f.mp3","p-14958ee983.mp3","p-1832ca5dc4.mp3","p-1ad813929a.mp3","p-1b67a4c22f.mp3","p-1c50a0e5e4.mp3","p-1d40993db1.mp3","p-24fd1f63a9.mp3","p-2563728676.mp3","p-2a1a9a0389.mp3","p-2c45567939.mp3","p-33e04848ac.mp3","p-3779773bcd.mp3","p-4758842dd7.mp3","p-4ce47000aa.mp3","p-53f0f820fe.mp3","p-559cfb62bd.mp3","p-5b83679361.mp3","p-5d821e08e1.mp3","p-616ba79f0d.mp3","p-6bbb0c92ee.mp3","p-7d208e7d2b.mp3","p-7ddbc4aa0b.mp3","p-7f5dffc10f.mp3","p-7f8cdea521.mp3","p-81cdcb6491.mp3","p-88f65d22f1.mp3","p-89b535ddf1.mp3","p-8eb327aa41.mp3","p-90796eaec6.mp3","p-918b45f797.mp3","p-94b8441f8e.mp3","p-984b50aeee.mp3","p-9a2c2572f7.mp3","p-9bdcadb3ee.mp3","p-a9988b85fe.mp3","p-ad26ca04eb.mp3","p-add6c31301.mp3","p-af07414245.mp3","p-af591fccd4.mp3","p-b07e5301e7.mp3","p-b1292f111a.mp3","p-b1ab43cab7.mp3","p-bd7853e0c5.mp3","p-bde3801498.mp3","p-bdedce3d8b.mp3","p-be299921e4.mp3","p-bf721d8356.mp3","p-c03956fb2f.mp3","p-c070af3483.mp3","p-c5faf2ae4a.mp3","p-c920724033.mp3","p-cd6d460b51.mp3","p-d02024dcac.mp3","p-d0d7803206.mp3","p-d3a6fac12c.mp3","p-dae8682fea.mp3","p-e23d8c597d.mp3","p-e322cd6bca.mp3","p-e67e5015b7.mp3","p-e6dc44726f.mp3","p-eaab34aa42.mp3","p-f39ef36a76.mp3","p-f9512db144.mp3","s-0102ffd3eb.mp3","s-03dc099538.mp3","s-05c36ccb43.mp3","s-0ca82bbc2d.mp3","s-0dab3b5c92.mp3","s-0e75c2b784.mp3","s-0f3caf364f.mp3","s-104654464a.mp3","s-1074a2ff95.mp3","s-11ef6f1138.mp3","s-15ce8f48ab.mp3","s-16fc48c8d5.mp3","s-176b18a807.mp3","s-1781db7442.mp3","s-18de9f73ea.mp3","s-192e7f3cbd.mp3","s-23bed77410.mp3","s-301c7d3569.mp3","s-30f22007f6.mp3","s-325504f6bb.mp3","s-327861eacf.mp3","s-3329a32f15.mp3","s-3491cfcc04.mp3","s-34f4fce84a.mp3","s-3c4d016de4.mp3","s-3d34b0b3ac.mp3","s-3f187fccdb.mp3","s-404488dba8.mp3","s-4460b82b2f.mp3","s-44d6db6b67.mp3","s-4759396b17.mp3","s-47777c66e6.mp3","s-4c305457b8.mp3","s-4eaaafc44d.mp3","s-50aaa0e552.mp3","s-54c5e0237d.mp3","s-572c259aa0.mp3","s-595bc5efc6.mp3","s-5a83cab2f9.mp3","s-616557a96a.mp3","s-622f1a6537.mp3","s-62649027b4.mp3","s-62649eb869.mp3","s-6448ed96a8.mp3","s-646e86ed22.mp3","s-695929e155.mp3","s-69f71f9867.mp3","s-6a9e1d315e.mp3","s-6b13304f06.mp3","s-6da4adfcf5.mp3","s-6df2679846.mp3","s-706167d194.mp3","s-7519937d2d.mp3","s-76b24a4331.mp3","s-79476c586c.mp3","s-7d003f5448.mp3","s-7e522d5fa7.mp3","s-82473689fc.mp3","s-8430ed34c0.mp3","s-88a339ada7.mp3","s-8a03a1f56f.mp3","s-8a20b804e4.mp3","s-8d627f3bc9.mp3","s-8df345af4e.mp3","s-934e0fbbf4.mp3","s-98082312fe.mp3","s-99762e3823.mp3","s-9a453d8e18.mp3","s-9a93b20838.mp3","s-9be473ae22.mp3","s-9c21b2bf33.mp3","s-9f0b349e89.mp3","s-a0a9d975fc.mp3","s-a1b01b1fc8.mp3","s-a4a3fbd4c8.mp3","s-a6f1ee89d5.mp3","s-a745622ba1.mp3","s-ab5b93bafb.mp3","s-b110e0ab19.mp3","s-b424a5771b.mp3","s-b68f10e3ce.mp3","s-b709d2c86d.mp3","s-bb442609e2.mp3","s-bb4ff698f6.mp3","s-bc47438ea2.mp3","s-c011ef5c59.mp3","s-c612d5e178.mp3","s-c8f1ea1ca5.mp3","s-c9777c94b8.mp3","s-cb521a469f.mp3","s-cd4fe26d71.mp3","s-d1a8e57d70.mp3","s-d2f8f18c90.mp3","s-d325537970.mp3","s-d43163cb96.mp3","s-d5591c99f5.mp3","s-d5df0297ce.mp3","s-d6a433cd40.mp3","s-d89e8f9af6.mp3","s-d908644e1c.mp3","s-dbe6b0322d.mp3","s-ddcebcca03.mp3","s-e66a78e7c6.mp3","s-e8e904fb84.mp3","s-e971890bb9.mp3","s-eb71d48878.mp3","s-ed125ddb95.mp3","s-ed9a4629b1.mp3","s-efd8822d9d.mp3","s-f297555a13.mp3","s-fbf6270cce.mp3","w-006d2ca80b.mp3","w-013e66eea5.mp3","w-01c57b991e.mp3","w-03cd9586b3.mp3","w-08fb00dd35.mp3","w-0921b70b49.mp3","w-09d15c3ad7.mp3","w-0aea3afb40.mp3","w-0b1c9cd44b.mp3","w-0c660dc745.mp3","w-0d53605e5a.mp3","w-0dd8f03a12.mp3","w-1226e38b2e.mp3","w-140aa28d84.mp3","w-140b3613ad.mp3","w-144dfbc156.mp3","w-159fa604a8.mp3","w-166bdf8143.mp3","w-18673417f9.mp3","w-1929784581.mp3","w-1b8d0ab0ce.mp3","w-1bcb640988.mp3","w-1bdb067c89.mp3","w-1bfcd4341f.mp3","w-1ce1cd4b83.mp3","w-1d0b632152.mp3","w-1d0d2c216d.mp3","w-1f3789b54d.mp3","w-1f42632a03.mp3","w-2035e86289.mp3","w-208796a8bb.mp3","w-20afcb4421.mp3","w-20ddc6afa9.mp3","w-217ae13b14.mp3","w-227cc80447.mp3","w-22ffd7bb45.mp3","w-230a21f60a.mp3","w-23c270ba13.mp3","w-23d857e974.mp3","w-23d872187f.mp3","w-252ca3d2a9.mp3","w-2790368ebb.mp3","w-28695a38d2.mp3","w-2c00023ece.mp3","w-2c6cfbf47f.mp3","w-2d52000331.mp3","w-2daff2f91f.mp3","w-2fffc017ed.mp3","w-31f570b88b.mp3","w-3394e8839c.mp3","w-33b7d34600.mp3","w-38602dbdd9.mp3","w-386e660a54.mp3","w-3a518fc89d.mp3","w-3aa6290e57.mp3","w-3d1aaee932.mp3","w-3e52e30de2.mp3","w-40f5cfd34a.mp3","w-42da061288.mp3","w-445e081ad3.mp3","w-4531597ec3.mp3","w-49a2bf6592.mp3","w-4a301886e2.mp3","w-4c27edb424.mp3","w-4c464908c4.mp3","w-4da8596941.mp3","w-4dc996581c.mp3","w-4e1bf86ec5.mp3","w-5052aa1428.mp3","w-505660f67e.mp3","w-51640699c8.mp3","w-559d1a93c0.mp3","w-565fdfbd1f.mp3","w-56a06cc968.mp3","w-5782a0bacf.mp3","w-58a9173bd5.mp3","w-5b3ccd3aa5.mp3","w-5c7b993ee3.mp3","w-5cbc0ca1e2.mp3","w-5d6dfa79f7.mp3","w-5f22d6aa2d.mp3","w-5fa0dd3825.mp3","w-5fc36d6fb3.mp3","w-6054be00c2.mp3","w-6186065e23.mp3","w-62cac89985.mp3","w-65c08d849f.mp3","w-68c2eac724.mp3","w-6981ef8db2.mp3","w-6cb4f198c7.mp3","w-6f795e99b3.mp3","w-701cca0f57.mp3","w-72150795e9.mp3","w-7389920146.mp3","w-74a5499890.mp3","w-755898c4bb.mp3","w-756817d5c8.mp3","w-7685fd35da.mp3","w-77435b57d0.mp3","w-788e05e495.mp3","w-79d2b1d6d9.mp3","w-7de71dd7eb.mp3","w-7e4c545558.mp3","w-810573a266.mp3","w-81cf99bc1a.mp3","w-82961d64df.mp3","w-877f078a2f.mp3","w-88d1e6d8aa.mp3","w-88d56c5236.mp3","w-8a8159f683.mp3","w-8aa29346fa.mp3","w-8ca85cda45.mp3","w-8cfd6f3a87.mp3","w-8de8a09ca1.mp3","w-8ee6cdf68c.mp3","w-927a79c3eb.mp3","w-93081cf191.mp3","w-93d53a1376.mp3","w-93fa0b08ef.mp3","w-95209a8554.mp3","w-95b72f7961.mp3","w-988454c01a.mp3","w-9923f91a9b.mp3","w-9b1aa82b06.mp3","w-9b65e6aa4a.mp3","w-9cd64b3f5b.mp3","w-9cec8fb034.mp3","w-9e3d0b546b.mp3","w-a4fc7aa92f.mp3","w-a69c9fdf30.mp3","w-a6aca923d2.mp3","w-a7d6aa1dc2.mp3","w-a973f0e619.mp3","w-ab3a63ccc0.mp3","w-acc30819ec.mp3","w-af07a5a914.mp3","w-b004418aec.mp3","w-b0e1a28e31.mp3","w-b52737d13d.mp3","w-b67017d586.mp3","w-b675935201.mp3","w-b772a6d777.mp3","w-b7c1a06af1.mp3","w-b816cea712.mp3","w-b8a1ac6ff0.mp3","w-b906d5ee48.mp3","w-b92f4d8e90.mp3","w-bb8ee434de.mp3","w-bcda15bcd2.mp3","w-bd47ebdf82.mp3","w-bda1d5402f.mp3","w-be85e00bc4.mp3","w-bf7da36460.mp3","w-c06bf983d2.mp3","w-c57502f5f4.mp3","w-c5a692f6e8.mp3","w-c738ac7dd2.mp3","w-ca0d4b4089.mp3","w-ca68eeb8f1.mp3","w-cb80d88656.mp3","w-cbe71ac3ce.mp3","w-cd325d42fa.mp3","w-cdfe5c9e15.mp3","w-cf1e2d3957.mp3","w-d11b991971.mp3","w-d11bbb8ef1.mp3","w-d13c933ef4.mp3","w-d3456b899e.mp3","w-d47791dbf6.mp3","w-d622d7f9a9.mp3","w-d797473feb.mp3","w-d8b55043b9.mp3","w-d98e3a1987.mp3","w-da402e550b.mp3","w-db2df2a16d.mp3","w-db66cf57f0.mp3","w-dcd1714674.mp3","w-dd9756b223.mp3","w-df8285e206.mp3","w-e23c621dbe.mp3","w-e3520535b6.mp3","w-e40b986756.mp3","w-e4773811a4.mp3","w-e502d7872f.mp3","w-e5aa4a25e3.mp3","w-e66d2923b4.mp3","w-e6773cbe5f.mp3","w-e6e5cddae4.mp3","w-e74cb3950c.mp3","w-ee25b43f89.mp3","w-eeb935d9c9.mp3","w-ef21907723.mp3","w-ef97e73711.mp3","w-f0bbba5fb0.mp3","w-f64a1bb5e7.mp3","w-f669c61623.mp3","w-f746b4f75a.mp3","w-f880eb58c0.mp3","w-f8cd93b9c1.mp3","w-f9c0cde92e.mp3","w-fc34f333b5.mp3","w-fc97a8eb75.mp3","w-fef60920d5.mp3","w-ff3edd8b33.mp3"];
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
