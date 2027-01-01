# Publicar a IA generativa no Supabase (sem Cloudflare)

Decisão do Andre em 2027-01-01: intermediário da IA no Supabase
mesmo, sem Cloudflare. A função está pronta em
`supabase/functions/ia/index.ts` (contrato POST
`{pergunta, contexto, fontes}` → `{resposta}`, chave do freeai.com
lida do segredo `FREEAI_API_KEY`, nunca no app/repo). O caminho
Cloudflare (`backend/worker-ia.js`) foi aposentado e substituído
por esta função.

## Passo exato que falta no painel do Supabase

Projeto `lexia` em supabase.com/dashboard (o Andre entra na conta
dele e autoriza operar no navegador, como no Supabase/Clerk;
nenhuma senha ou chave passa pelo chat):

1. **Edge Functions → Secrets** (ou Project Settings → Edge
   Functions): criar o segredo `FREEAI_API_KEY` com o token do
   freeai.com, colado direto no painel a partir do cofre seguro.
2. **Edge Functions → Deploy a new function**: nome `ia`, colar o
   conteúdo de `supabase/functions/ia/index.ts` e publicar. Em
   "Verify JWT" da função, deixar **desligado** (o spark funciona
   sem conta nesta fase; a função exige o cabeçalho `apikey`
   presente, que o app manda com a chave publicável — barra
   chamada casual, não é autenticação; ver `supabase/config.toml`).
3. Conferir com uma pergunta jurídica real na URL
   `https://gnfmfydyrtmhgxmvafim.supabase.co/functions/v1/ia`
   (citação validada pelo app; falha cai para a resposta local).

## Depois de publicada

Gravar a URL em `EXPO_PUBLIC_ENDPOINT_IA` (`expo/.env`,
`expo/.env.example` e perfis do `expo/eas.json`) e gerar o próximo
APK. Antes disso o endpoint fica vazio de propósito e o spark
responde local extrativo com fonte, dizendo isso na folha.

Ressalva conhecida: função sem login consome cota do freeai.com de
quem tiver a URL e a chave publicável — aceitável no teste, fechar
(login ou limite) antes de divulgar o app.
