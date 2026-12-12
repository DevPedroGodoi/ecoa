"""Gera os áudios do Ecoa com a voz Kokoro (sempre a mesma voz) e atualiza o app.

Só cria o que ainda não existe: rodar de novo depois de adicionar frases gera apenas as novas.
Uso (a partir da raiz do repositório):
    node ferramentas/extrair_conteudo.js
    python ferramentas/gerar_audio.py
Veja ferramentas/LEIA-ME.md para a instalação.
"""
import hashlib, json, os, re, subprocess, sys
import numpy as np, soundfile as sf
from kokoro_onnx import Kokoro

AQUI = os.path.dirname(os.path.abspath(__file__))
RAIZ = os.path.dirname(AQUI)
OUT = os.path.join(RAIZ, "audio")
MAN = os.path.join(AQUI, "audio.json")
MOD = os.path.join(AQUI, "modelos")

VOZ_EN, VOZ_PT = "af_heart", "pf_dora"   # não troque: a consistência da voz é parte do método
VEL = {"n_adulto": 1.0, "n_crianca": 0.92, "lenta": 0.74, "palavra": 0.88, "pt": 1.0}

os.makedirs(OUT, exist_ok=True)
k = Kokoro(os.path.join(MOD, "kokoro-v1.0.onnx"), os.path.join(MOD, "voices-v1.0.bin"))
c = json.load(open(os.path.join(AQUI, "conteudo.json"), encoding="utf-8"))
man = json.load(open(MAN, encoding="utf-8")) if os.path.exists(MAN) else {}
novos = 0

def make(kind, text, voice, speed, lang, say=None):
    global novos
    key = kind + "|" + text
    if key in man and os.path.exists(os.path.join(OUT, man[key][0])):
        return
    f = f"{kind}-{hashlib.sha1(key.encode()).hexdigest()[:10]}.mp3"
    a, sr = k.create(say or text, voice=voice, speed=speed, lang=lang)
    idx = np.where(np.abs(a) > 0.008)[0]          # corta silêncio das pontas
    if len(idx):
        a = a[max(0, idx[0] - int(.04 * sr)): min(len(a), idx[-1] + int(.09 * sr))]
    a = a / max(1e-6, np.abs(a).max()) * 0.89     # volume uniforme
    tmp = os.path.join(AQUI, "_tmp.wav"); sf.write(tmp, a, sr)
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", tmp, "-ac", "1", "-ar", "24000", "-b:a", "56k", os.path.join(OUT, f)], check=True)
    os.remove(tmp)
    man[key] = [f, round(len(a) / sr, 2)]; novos += 1

vistos = set()
for it in c["items"]:
    if it["t"] in vistos: continue
    vistos.add(it["t"])
    make("n", it["t"], VOZ_EN, VEL["n_crianca"] if it["kid"] else VEL["n_adulto"], "en-us")
    make("s", it["t"], VOZ_EN, VEL["lenta"], "en-us")
for w in c["words"]:
    make("w", w, VOZ_EN, VEL["palavra"], "en-us", say="uh" if w == "a" else w)
for p in c["pt"]:
    make("p", p, VOZ_PT, VEL["pt"], "pt-br")

json.dump(man, open(MAN, "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
# grava o mapa dentro do app
idx = os.path.join(RAIZ, "index.html")
html = open(idx, encoding="utf-8").read()
html, n = re.subn(r"const AUD=\{.*?\};\n", lambda m: "const AUD=" + json.dumps(man, ensure_ascii=False, separators=(",", ":")) + ";\n", html, count=1, flags=re.S)
if n != 1: sys.exit("Não achei 'const AUD=' no index.html")
open(idx, "w", encoding="utf-8").write(html)
print(f"{novos} áudios novos · {len(man)} no total · index.html atualizado")
