# Publicar o intermediário da IA (um clique depois do login)

Estado em 2027-01-01: `worker-ia.js` pronto e testado no contrato
(POST `{pergunta, contexto, fontes}` → `{resposta}`), `wrangler.toml`
pronto, app já lê o endereço de `EXPO_PUBLIC_ENDPOINT_IA` e cai para a
resposta local honesta sem ele. Falta só publicar, o que exige a conta
Cloudflare do Andre.

## Passo do Andre (único)

Entrar na conta dele em dash.cloudflare.com (ou autorizar o navegador
do Muse a operar depois do login dele, como no Supabase/Clerk).
Nenhuma senha ou chave passa pelo chat.

## Depois do login, Muse faz

1. `npx wrangler deploy` nesta pasta (Worker gratuito `lexia-ia`).
2. `npx wrangler secret put FREEAI_API_KEY` — a chave entra pelo cofre
   seguro direto no segredo do Worker; nunca no app, repo ou arquivo.
3. Conferir a URL `https://lexia-ia.<conta>.workers.dev` com uma
   pergunta jurídica real e citação validada.
4. Gravar a URL em `EXPO_PUBLIC_ENDPOINT_IA` (`.env`, `.env.example`
   e perfis do `eas.json`) e gerar o próximo APK.

Sem esse passo, o spark responde local extrativo com fonte e diz isso
na folha — não finge IA generativa.
