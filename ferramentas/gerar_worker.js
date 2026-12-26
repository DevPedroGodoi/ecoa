// Gera professor/worker.js com os mesmos textos (prompts) que o app usa.
// Uso (na raiz do repositório): node ferramentas/gerar_worker.js
const fs = require("fs"), path = require("path");
const raiz = path.join(__dirname, "..");
const html = fs.readFileSync(path.join(raiz, "index.html"), "utf8");
const a = html.indexOf("/*PROMPTS-INICIO"), b = html.indexOf("/*PROMPTS-FIM*/");
if (a < 0 || b < 0) throw new Error("Não achei os marcadores PROMPTS no index.html");
const bloco = html.slice(html.indexOf("*/", a) + 2, b).trim();
const modelo = fs.readFileSync(path.join(__dirname, "worker_modelo.js"), "utf8");
fs.writeFileSync(path.join(raiz, "professor", "worker.js"), modelo.replace("/*PROMPTS*/", bloco));
console.log("professor/worker.js gerado");
