// Gera sw.js (funcionar sem internet) com a lista dos áudios e as versões.
// Rode depois de mudar o index.html ou os áudios: node ferramentas/gerar_sw.js
const fs = require("fs"), path = require("path"), crypto = require("crypto");
const raiz = path.join(__dirname, "..");
const h = (...b) => { const x = crypto.createHash("sha256"); b.forEach(v => x.update(v)); return x.digest("hex").slice(0, 10); };
const audios = fs.readdirSync(path.join(raiz, "audio")).filter(f => f.endsWith(".mp3")).sort();
const aHash = h(...audios.map(f => f + fs.readFileSync(path.join(raiz, "audio", f)).length + h(fs.readFileSync(path.join(raiz, "audio", f)))));
const base = ["index.html", "privacidade.html", "manifest.webmanifest", "icon-192.png", "icon-512.png", "icon-maskable-512.png"];
const vHash = h(aHash, ...base.map(f => fs.readFileSync(path.join(raiz, f))));
const out = fs.readFileSync(path.join(__dirname, "sw_modelo.js"), "utf8")
  .replace("__VERSAO__", vHash).replace("__AUDIO__", aHash).replace("__LISTA__", JSON.stringify(audios));
fs.writeFileSync(path.join(raiz, "sw.js"), out);
console.log("sw.js gerado:", audios.length, "áudios, versão", vHash);
