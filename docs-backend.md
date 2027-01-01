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

## 6. IA generativa FreeAI + Supabase (feito, 2027-01-01)

Decisões do Andre: IA de teste pelo freeai.com e conta no Supabase.
Chamada real provada pelo conector customizado do Muse (token no
cofre seguro, nunca no app/repo): modelos listados e pergunta
"Comprei online e quero devolver sem defeito. Posso?" respondida
corretamente citando [CDC · Art. 49] (7 dias, devolução imediata).
No app: pergunta minimizada (e-mail/CPF/telefone removidos), só lei
pública vai ao provedor, resposta externa só é aceita com citação
validada contra as fontes enviadas, fallback local em qualquer falha.
Produção: publicar `backend/worker-ia.js` como Cloudflare Worker
gratuito com o secret FREEAI_API_KEY e apontar ENDPOINT_IA para ele.

Supabase preparado no código, falta só o projeto: cliente em
`expo/src/logica/supabase.ts` (código por e-mail, login Google,
sincronização com mesclagem) atrás de EXPO_PUBLIC_SUPABASE_URL +
EXPO_PUBLIC_SUPABASE_ANON_KEY (chave pública; proteção é o RLS).
Passo do Andre no painel: 1) criar projeto gratuito em supabase.com;
2) SQL Editor > colar e rodar `supabase/schema.sql`; 3) Authentication
> Providers: ativar Email e Google; 4) Settings > API: copiar a URL
do projeto e a chave anon e cadastrar na configuração do app (nunca
a service_role). Sem isso, o app segue local-first honesto.
