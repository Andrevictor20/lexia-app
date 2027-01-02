# Importar questões sem colar arquivo grande no painel

O `seed-questoes.sql` passou de 800 KB — grande demais para colar
no SQL Editor, e toda leva nova de questões repetiria o problema.
Caminho permanente: o script `pipeline/importar-questoes.mjs` lê o
banco embutido (`expo/src/dados/questoes.ts`) e manda lotes JSON
pequenos (50 por vez) para a Edge Function `importar-questoes`,
que valida e grava em `public.questoes` com upsert por `id`.
Rodar de novo não duplica; leva nova entra com `--versao` maior e
chega ao aparelho na atualização, sem novo APK.

## Passos únicos no painel (uma vez só, tudo pequeno)

Pré-requisito: a tabela existe (`supabase/schema-questoes.sql`,
arquivo pequeno, rodado uma vez no SQL Editor). O passo antigo de
rodar o seed inteiro **não** é mais necessário.

1. **Criar o segredo da importação.** Gere um valor longo e
   aleatório (ex.: `openssl rand -hex 32` no seu terminal, ou o
   gerador do seu cofre de senhas) e guarde no cofre. No painel do
   projeto `lexia`: **Edge Functions → Secrets** → criar
   `IMPORT_TOKEN` com esse valor. Ele nunca vai no chat, no repo
   nem no app.
2. **Publicar a função.** **Edge Functions → Deploy a new
   function**: nome `importar-questoes`, colar o conteúdo de
   `supabase/functions/importar-questoes/index.ts` (arquivo
   pequeno, ~12 KB) e publicar. Em **Verify JWT**, deixar
   **desligado**: quem chama é o script, não um usuário logado —
   a proteção é o cabeçalho `x-import-token` conferido dentro da
   função contra o segredo do passo 1 (comparação em tempo
   constante, token nunca logado). A chave de serviço do banco
   (`SUPABASE_SERVICE_ROLE_KEY`) já existe no ambiente da função;
   nada a criar.
3. **Rodar a importação** (da raiz do repo, com o token só na
   variável de ambiente da sessão):

   ```bash
   read -s LEXIA_IMPORT_TOKEN; export LEXIA_IMPORT_TOKEN
   node pipeline/importar-questoes.mjs --versao=1
   unset LEXIA_IMPORT_TOKEN
   ```

   O script confere o banco antes (total e maior versão), manda
   lote a lote imprimindo a contagem de cada um, e termina com a
   conferência final. Prova de lote real: saída terminando em
   `conferência final: total=<nº de questões> maxVersao=1` e
   `pronto: <n> gravadas`. Sem token no ambiente ele nem tenta a
   rede; `--dry-run` só mostra quantos lotes seriam.

## Uso contínuo

- Questões novas/corrigidas no banco embutido: rode de novo com
  `--versao` maior que a publicada. Versão menor é barrada pelo
  script (rebaixaria o banco); `--forcar` só se for de propósito.
- Contrato da função: `GET` com o cabeçalho devolve
  `{total, maxVersao}`; `POST {versao, questoes}` (máx. 100 por
  lote) devolve `{recebidas, gravadas, versao, total}`. Lote com
  questão inválida (alternativas fora de 4–5, gabarito fora,
  origem fora de `autoral`/`real`, real sem fonte, id repetido)
  é recusado inteiro com os detalhes, sem gravar metade.
- Token vazou ou trocou de mão: gere outro, atualize o segredo
  `IMPORT_TOKEN` no painel e a variável de ambiente. Nada mais
  muda (app e banco não conhecem o token).
- Testes sem rede:
  `node --test supabase/functions/importar-questoes/index.test.ts pipeline/importar-questoes.test.mjs`
