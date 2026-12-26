# Professor Ecoa no GitHub Pages (servidor gratuito da Cloudflare)

A versão do Claude usa o próprio Claude. A versão do GitHub Pages precisa de um pequeno servidor,
que fica de graça na Cloudflare: o arquivo `worker.js` desta pasta.

## Quanto custa

Nada, no plano gratuito (Workers Free):

- A Cloudflare dá uma cota grátis de IA por dia (10.000 "neurons"). Com o modelo usado aqui, isso dá
  algo em torno de 100 perguntas por dia; as conversas gastam um pouco mais.
- Quando a cota do dia acaba, o servidor para de responder até 21h (horário de Brasília), quando a cota renova.
  O app avisa: "O professor gratuito chegou ao limite de perguntas de hoje".
- No plano gratuito não existe cobrança por passar da cota. Não cadastre cartão nem mude para o plano pago
  se quiser ter certeza de custo zero.

## Instalação (uns 10 minutos, pelo navegador)

1. Crie uma conta grátis em https://dash.cloudflare.com/sign-up (só e-mail e senha).
2. No menu da esquerda, abra **Compute (Workers)** › **Workers & Pages** e clique em **Create**.
3. Escolha **Start with Hello World!**, dê o nome `ecoa-professor` e clique em **Deploy**.
4. Clique em **Edit code**. Apague tudo o que estiver lá, cole o conteúdo inteiro de `worker.js`
   e clique em **Deploy** (canto superior direito).
5. Volte para a página do worker, abra **Settings** › **Bindings** › **Add binding**, escolha **Workers AI**,
   escreva o nome `AI` (maiúsculas) e salve.
6. Copie o endereço do worker, que aparece como `https://ecoa-professor.SEU-NOME.workers.dev`.
   Abrindo esse endereço no navegador deve aparecer `{"ok":true,"servico":"Professor Ecoa","ia":true}`.
7. No `index.html`, coloque o endereço em `const PROF_URL='';` (entre as aspas) e publique.

Os nomes dos menus da Cloudflare mudam de vez em quando; se algum não bater, procure por "Workers" e "Bindings".

## Segurança

- Só o site `https://devpedrogodoi.github.io` (e `http://localhost:8765`, para testes) pode usar o servidor.
  Para outro endereço, edite `ORIGENS` em `ferramentas/worker_modelo.js`.
- Cada pessoa pode fazer no máximo 40 perguntas a cada 10 minutos.
- O servidor não guarda as perguntas.

## Mudar o jeito do professor responder

Os textos que orientam a IA ficam no `index.html`, entre `PROMPTS-INICIO` e `PROMPTS-FIM`, e valem para as
duas versões. Depois de mudar, rode `node ferramentas/gerar_worker.js` e cole o novo `worker.js` na Cloudflare
(passo 4).
