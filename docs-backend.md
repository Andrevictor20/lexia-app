# Backend da Lexia — etapas e pontos de ligação

Decisões do Andre (2027-01-01): tudo liberado no Free nesta fase,
hospedagem do pacote no GitHub (repo `lexia-app`), sem APK novo até
ele pedir, Pix/Plus depois. Nada de gasto ou conta paga sem o sim dele.

## 1. Pacote de leis + atualização (feito)

Pipeline coleta do Planalto, gera `data/manifest.json` +
`data/leis/*.json` com hash por artigo e `data/diff.json`
antes/depois. O app confere o manifest no endereço fixo
`raw.githubusercontent.com/Andrevictor20/lexia-app/main/data`,
baixa só leis com hash mudado, valida e aplica atomicamente.
Publicar pacote novo = rodar o pipeline e commitar `data/`
(etapa 5 automatiza isso no GitHub Actions).

## 2. IA do spark (feito, local; generativa aguardando provedor)

Recuperação local nos 9.324 artigos do aparelho (sem custo, sem
chave, offline) + resposta extrativa só com trecho real e fonte
clicável; sem artigo correspondente, admite que não encontrou.
Ponto de ligação generativa: `ENDPOINT_IA` em
`expo/src/logica/ia.ts`. Contrato: POST `{pergunta, contexto,
fontes:[{leiId, rotulo, texto}]}` → `{resposta}`. O backend fino
recomendado é um Cloudflare Worker gratuito guardando a chave do
provedor que o Andre escolher (a chave nunca vai no app). Sem
endpoint, o app responde local e diz isso na folha.

## 3. Estudo (feito)

Banco autoral de 24 questões ligado ao artigo, fila do dia com revisão
espaçada, simulado com pontos fracos e correção de discursiva por
rubrica local; correção generativa usa o mesmo `ENDPOINT_IA`.

## 4. Contas e sincronização (feito, local-first)

Perfil local nomeável e código de sincronização (exportar/importar
com mesclagem que nunca apaga o local) na tela Plano. Ponto de
ligação para conta de verdade: `ENDPOINT_SYNC` em
`expo/src/logica/conta.ts`; recomendado Neon + Cloudflare gratuito
(direção do Baú) com login Google ou código por e-mail — exige
decisão/conta do Andre, sem senha guardada no app.

## 5. Pipeline agendado (feito)

`.github/workflows/atualizar-leis.yml`: todo dia às 03:00
(Fortaleza) e sob demanda (Actions > Atualizar leis > Run
workflow), roda os testes do pipeline, coleta do Planalto e
commita `data/` só se o pacote mudar; quarentena falha o job sem
commitar. O app pega na próxima abertura pela etapa 1. Para
desligar: Settings > Actions > Disable.
