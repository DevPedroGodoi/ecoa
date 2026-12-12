// Lê as frases do app (index.html) e grava conteudo.json com tudo o que precisa de áudio.
// Uso: node ferramentas/extrair_conteudo.js
const fs = require("fs"), path = require("path");
const raiz = path.join(__dirname, "..");
const s = fs.readFileSync(path.join(raiz, "index.html"), "utf8");
const a = s.indexOf("const A_THEMES=["), b = s.indexOf("const ALL={};");
if (a < 0 || b < 0) throw new Error("Não achei A_THEMES/K_ISLES no index.html");
const { A_THEMES, K_ISLES } = new Function(s.slice(a, b) + ";return {A_THEMES,K_ISLES}")();
const cleanW = w => w.replace(/[^A-Za-z0-9'’-]/g, "");
const items = [], words = new Set(), pt = new Set();
A_THEMES.forEach(t => t.items.forEach(([id, en, p, sl, v]) => {
  items.push({ t: en, kid: 0 }); pt.add(p);
  (v || []).forEach(x => items.push({ t: en.replace(sl, x[0]), kid: 0 }));
}));
K_ISLES.forEach(t => t.items.forEach(([id, en, p, pic, key]) => {
  items.push({ t: en, kid: 1 }); pt.add(p); words.add(key.toLowerCase());
}));
items.forEach(i => i.t.split(" ").forEach(w => { w = cleanW(w).toLowerCase(); if (w) words.add(w); }));
fs.writeFileSync(path.join(__dirname, "conteudo.json"), JSON.stringify({ items, words: [...words], pt: [...pt] }));
console.log(`frases ${items.length} · palavras ${words.size} · português ${pt.size}`);
