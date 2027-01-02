# Importar questões com zero intervenção

Pedido do Andre (2027-01-02): "quero intervir o menos possível".
Nada de colar seed grande no painel e nenhum segredo novo para
criar. A Edge Function `importar-questoes` busca o lote sozinha
no próprio repositório público `lexia-app` (fonte fixa no código
da função) e grava em `public.questoes` com a chave de serviço
que já existe no ambiente da função
(`SUPABASE_SERVICE_ROLE_KEY`).

## Como uma leva nova entra

1. Questões novas/corrigidas no banco embutido
   (`expo/src/dados/questoes.ts` e lotes).
2. `node pipeline/gerar-lote-questoes.mjs --versao=N` com N maior
   que a versão publicada. Gera `data/questoes.json` (lote
   inteiro) e `data/questoes-manifest.json` (versão, total,
   sha256).
3. Publicar os dois arquivos no `lexia-app` (push normal).
4. Disparar: `node pipeline/importar-questoes.mjs` — um POST sem
   corpo na função e a conferência da contagem. Chega ao aparelho
   na atualização do banco offline, sem novo APK.

## Proteção contra abuso (sem token)

Quem dispara não escolhe o que entra: o corpo do pedido é
ignorado e a fonte é fixa no código da função. Disparar de novo é
idempotente (upsert por `id`) e barato — a função lê primeiro o
manifesto pequeno e, se o banco já tem aquela versão com o total
esperado, não baixa o lote nem grava nada. Importação que grava
tem trava de 1 por minuto por instância (429 com `retry-after`).
Hash do lote confere com o manifesto; lote com questão inválida
é recusado inteiro; versão menor que a publicada é recusada
(409). Verify JWT desligado porque quem dispara não é usuário
logado; a escrita usa service role só dentro da função.

Contrato: `GET` devolve `{total, maxVersao}`; `POST` devolve
`{importado, versao, gravadas?, total, maxVersao}` ou
`{importado: false, motivo, ...}` quando já está atual.

## Publicação da função (uma vez, pelo navegador do Muse)

Pré-requisito: tabela existe (`supabase/schema-questoes.sql`).
**Edge Functions → Deploy a new function**: nome
`importar-questoes`, colar
`supabase/functions/importar-questoes/index.ts`, Verify JWT
**desligado**. Nenhum segredo a criar. Depois disso, leva nova é
só os 4 passos acima, sem painel.

Testes sem rede:
`node --test supabase/functions/importar-questoes/index.test.ts`
