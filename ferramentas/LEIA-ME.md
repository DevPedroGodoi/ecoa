# Ferramentas de áudio do Ecoa

Todas as falas do app (frases, versões lentas, palavras soltas e o português do modo "Ouvir no fone")
são arquivos MP3 gravados **uma única vez** com a mesma voz, para soarem sempre iguais.

- Inglês: voz `af_heart` do modelo Kokoro (feminina, inglês americano)
- Português: voz `pf_dora`
- Licença do modelo: Apache 2.0, que permite uso comercial

## Arquivos

| Arquivo | Para que serve |
|---|---|
| `extrair_conteudo.js` | Lê as frases do `index.html` e lista tudo o que precisa de áudio |
| `gerar_audio.py` | Gera só os áudios que faltam, em `audio/`, e atualiza o mapa `const AUD` no `index.html` |
| `audio.json` | Mapa texto → arquivo e duração (o mesmo que está dentro do app) |
| `roteiro_locucao.csv` | Roteiro para locutores nativos, com o nome exato de cada arquivo |

## Instalação (uma vez)

Requer Python 3.10 ou mais novo, Node.js, ffmpeg e espeak-ng.

```bash
# Ubuntu/Debian: sudo apt install ffmpeg espeak-ng   ·   macOS: brew install ffmpeg espeak-ng
python3 -m venv ferramentas/.venv
source ferramentas/.venv/bin/activate
pip install -r ferramentas/requirements.txt
mkdir -p ferramentas/modelos
curl -L -o ferramentas/modelos/kokoro-v1.0.onnx https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/kokoro-v1.0.onnx
curl -L -o ferramentas/modelos/voices-v1.0.bin  https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/voices-v1.0.bin
```

Os modelos têm cerca de 350 MB e não vão para o Git.

## Depois de adicionar ou mudar frases no app

1. Edite as frases em `A_THEMES` (adultos) ou `K_ISLES` (crianças), dentro do `index.html`.
2. Rode, a partir da raiz do repositório:

```bash
source ferramentas/.venv/bin/activate
node ferramentas/extrair_conteudo.js
python ferramentas/gerar_audio.py
```

3. Faça o commit de `index.html`, `audio/` e `ferramentas/audio.json`.

Frases que ainda não têm áudio continuam funcionando: o app usa a voz do navegador até o arquivo existir.

## Trocar pelas gravações de locutores

1. O locutor grava cada linha do `roteiro_locucao.csv` e entrega os arquivos com o **mesmo nome** da coluna `arquivo`.
   A versão normal é calma, de estudo (como um professor falando claro, não a fala corrida do dia a dia).
   A versão lenta deve manter a mesma melodia da normal, só ainda mais devagar, com meio segundo de silêncio no começo e no fim.
2. Converta para MP3 mono, 24 kHz, e coloque em `audio/`, substituindo os atuais:
   `ffmpeg -i gravacao.wav -ac 1 -ar 24000 -b:a 56k audio/NOME.mp3`
3. As durações no mapa ficam um pouco diferentes. Para ajustar o karaokê, apague `ferramentas/audio.json`
   e rode o gerador de novo **só depois** de copiar as gravações (ou peça para o Claude recalcular as durações).

## Funcionar sem internet (sw.js)

O arquivo `sw.js` guarda o app e todos os áudios no celular, para as lições funcionarem sem internet.
Ele é gerado: **sempre que mudar o `index.html`, a `privacidade.html` ou os áudios, rode**

    node ferramentas/gerar_sw.js

e publique o `sw.js` novo junto. Sem isso o app continua funcionando, mas quem já instalou só recebe
os áudios novos depois que o `sw.js` mudar.
