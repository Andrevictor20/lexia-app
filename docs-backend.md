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
fontes:[{leiId, rotulo, texto}]}` → `{resposta}`. O intermediário
é a Edge Function `ia` do Supabase guardando a chave do freeai.com
como segredo (decisão do Andre em 2027-01-01, sem Cloudflare; ver
etapa 10; a chave nunca vai no app). Sem endpoint, o app responde
local e diz isso na folha.

## 3. Estudo (feito)

Banco autoral de 24 questões ligado ao artigo, fila do dia com revisão
espaçada, simulado com pontos fracos e correção de discursiva por
rubrica local; correção generativa usa o mesmo `ENDPOINT_IA`.

## 4. Contas e sincronização (feito, Supabase ligado)

Perfil local nomeável e código de sincronização (exportar/importar
com mesclagem que nunca apaga o local) na tela Plano, mais conta
Supabase real (etapa 6/7 abaixo): código por e-mail e sincronização
com mesclagem que nunca apaga o local. Sem senha guardada no app.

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
Produção: publicar a Edge Function `supabase/functions/ia` com o
segredo FREEAI_API_KEY e apontar ENDPOINT_IA para ela (etapa 10; o
caminho Cloudflare Worker foi aposentado).

Supabase ligado de verdade (2027-01-01): projeto `lexia` na
organização do Andre, região sa-east-1 (São Paulo), schema
`public.sincronizacao` com RLS executado, provedor Email ativado.
URL pública `https://gnfmfydyrtmhgxmvafim.supabase.co` e chave
publishable configuradas como variáveis públicas do Expo
(`expo/.env` local, `expo/.env.example` e `env` dos perfis em
`expo/eas.json`; chave publishable é pública por desenho, quem
protege é o RLS; service_role nunca foi lida nem usada).
Provas reais sem criar usuário: `GET /auth/v1/settings` 200 com
email=true e google=false; leitura anônima da tabela 200 com lista
vazia; escrita anônima barrada pelo RLS com 401 (42501). Login por
código não foi provado com envio real para não usar e-mail do Andre
nem criar usuário falso; o app pede o código com create_user=true.
Antes do primeiro login real, conferir no painel (Authentication >
Email Templates) se o e-mail traz o código de 6 dígitos
({{ .Token }}), e não só o link mágico.
Google pelo Supabase segue desativado (exigiria Google Cloud); o
login com Google entrou pelo Clerk na etapa 8 abaixo, por decisão
do Andre.

## 8. Conta pelo Clerk, Google pronto (feito, 2027-01-01)

Decisão do Andre: login com Google por serviço pronto, sem operar no
Google Cloud. Aplicação Clerk `Lexia` criada (instância development,
domínio `eminent-gnat-7273.clerk.accounts.dev`), Google ativado com
credenciais prontas do Clerk e e-mail por código ativado. Chave
publicável de desenvolvimento configurada como variável pública do
Expo (`expo/.env` local, `expo/.env.example` e `env` dos perfis em
`expo/eas.json`; é pública por desenho).

No app: `ClerkProvider` com sessão persistida no cofre do aparelho
(expo-secure-store; na web, o Clerk guarda no navegador), tela Plano
com **Entrar com Google** e **código por e-mail** (conta nova cai no
cadastro com o mesmo código), sair da conta e **Sincronizar agora**.
A sincronização usa o token do Clerk como autenticação de terceiros
no Supabase (integração ativada no painel, domínio do Clerk acima) e
mescla sem apagar o local. Sem conta, tudo segue local-first e tudo
liberado nesta fase.

Schema: `supabase/schema.sql` foi atualizado para o Clerk —
`usuario_id` texto (id `user_...`) e políticas RLS comparando com o
`sub` do token. **Falta rodar esse schema novo no SQL Editor do
projeto lexia** (idempotente): em 2027-01-01 a tabela ao vivo ainda
estava no formato antigo (uuid), provado por escrita anônima com id
de texto recusada com 22P02. Sem rodar, o login funciona mas a
sincronização falha sem apagar nada local.

Provas sem criar usuário nem usar e-mail do Andre: JWKS do Clerk
200 com 1 chave; export web embutiu chave publicável e os botões
Entrar com Google / Receber código por e-mail / Sincronizar agora;
leitura anônima no Supabase 200 vazia. O que só o primeiro login
real do Andre prova: Google de ponta a ponta no aparelho, código
por e-mail chegando, sessão persistindo ao reabrir e sincronização
gravando/lendo a linha dele (depois do schema novo rodado).
Instância development é para teste; produção pede instância
production do Clerk com domínio próprio e credenciais Google
próprias quando o app for publicar.

## 9. Correção do teste no aparelho — 0.3.1 (2027-01-01)

Andre testou a 0.3.0 e apontou: faltava tela de login achável e a IA
citou artigo aleatório para "Ola" (CF Art. 187, porque "ola" casa
dentro de "agrícola"). Correções: botão **Entrar** no cabeçalho do
Início abrindo tela de login própria (Google pelo Clerk + código por
e-mail + Continuar sem conta, tudo liberado sem conta); IA local com
casamento por palavra inteira/radical longo, limiar de relevância e
saudação respondendo curto sem citar artigo, com testes de regressão.
O schema novo do Clerk foi rodado no Supabase em 2027-01-01 com
sucesso. Na época o intermediário da IA estava pronto como
Cloudflare Worker; logo depois o Andre trocou para o Supabase
mesmo, sem Cloudflare (etapa 10).

## 10. IA generativa no Supabase, sem Cloudflare (2027-01-01)

Decisão do Andre: "Usa o Supabase mesmo, sem Cloudflare" — uma
conta a menos para operar, reaproveitando o projeto `lexia` já
ligado. O intermediário virou Edge Function em
`supabase/functions/ia/index.ts`, mesmo contrato POST
`{pergunta, contexto, fontes}` → `{resposta}`, chave do freeai.com
lida do segredo `FREEAI_API_KEY` (Edge Functions > Secrets), nunca
no app/repo. Validação de citação e fallback local no app
inalterados; o app manda a chave publicável no cabeçalho `apikey`,
que a função exige. `verify_jwt` desligado em
`supabase/config.toml` porque o spark funciona sem conta nesta
fase — ressalva: quem tiver a URL e a chave publicável consome
cota do freeai.com; fechar antes de divulgar. O caminho Cloudflare
(`backend/worker-ia.js`, `backend/wrangler.toml`,
`backend/README-publicar-worker.md`) ficou aposentado e nomeado
como substituído.

Falta só o painel: cadastrar o segredo `FREEAI_API_KEY` e publicar
a função `ia` no projeto lexia (passo exato em
`supabase/README-publicar-ia.md`). Só depois disso
`EXPO_PUBLIC_ENDPOINT_IA` recebe a URL
`https://gnfmfydyrtmhgxmvafim.supabase.co/functions/v1/ia` e sai o
próximo APK; até lá o endpoint fica vazio e o spark segue local
honesto com fonte.

## 11. Boas práticas de IA do Vito (2027-01-01)

Estudo somente-leitura do Vito (commit `2716720e...`, sem LICENSE na
raiz: adaptação limpa de princípios, nada copiado) e mapa completo
prática → Lexia/fora com motivo em `docs-ia-vito-lexia.md`. Entrou:
classificação de intenção/esforço da pergunta; fastpath local sem
chamada externa para saudação, sem fonte, situação simples (trecho
extrativo basta) e pedido de escrita — provedor só em
análise/estudo/comparação; orçamento de fontes/contexto por esforço
com teto duro (6 fontes, 7.000 caracteres) no app e na Edge
Function; cooldown de 2 min do provedor após falha com fallback
local; erro classificado sem vazar detalhe/segredo; telemetria
sanitizada sem pergunta/dado pessoal (custo desconhecido é `null`,
nunca zero inventado); verificador da resposta externa além da
citação (artigo solto fora das fontes e alegação de escrita
executada recusam); política explícita de que a IA não executa
escrita sem toque/confirmação do usuário; prompt versionado
(`lexia-ia-v2-2027-01-01`) e roteamento de modelo por esforço na
Edge Function (todas as faixas no modelo gratuito já provado, sem
gasto), com limites de corpo/fontes/contexto e redação de segredo.
Ficou fora, com motivo no estudo: topologia de agentes/ADK, taint
como mecanismo, failover entre provedores (há um só) e rotinas de
IA. Evals golden em português em `expo/src/logica/ia-evals.test.ts`.
Contrato compatível: `{resposta}` ganhou `meta` ao lado; app antigo
sem intenção/esforço segue aceito. Sem APK novo; a publicação da
função com o segredo continua sendo o passo da etapa 10.

## 12. IA externa provada, função fechada com login e limite (2027-01-02)

Prova real de ponta a ponta na web 412×915 com a conta teste:
consentimento pedido antes de enviar, pergunta de análise chamou a
Edge Function publicada e, numa das rodadas, respondeu 200 em
8,9s citando [CDC · Art. 49] com fonte clicável. Nas outras, o
provedor estourou o timeout da função publicada (12s, versão
antiga no painel) e devolveu 502; o app caiu para a resposta
local com fonte, denunciou a resposta e revogou o consentimento
no Perfil, tudo gravado em vídeo vertical 824×1830
(`screenshots-ia-externa/ia-externa.mp4`). Causa medida da
intermitência: latência do freeai.com acima de 12s com frequência;
o token guardado no cofre do Muse responde 401 direto no
provedor (é outro token, não o segredo do Supabase, que funciona).

Correções desta parte: timeouts em camadas subiram (função
10/17/24s, app 13/20/28s por esforço); a função passou a exigir
JWT válido do Clerk (login obrigatório no app) verificado via
JWKS, com limite de uso por usuário de 20/min e 60/hora em
memória da instância (freio de abuso, não cota de plano); o app
manda o token da sessão e sem token nem chama, cai no local.
**Falta republicar a função no painel** para o fechamento e os
timeouts novos valerem ao vivo: colar `supabase/functions/ia/index.ts`
atualizado em Edge Functions → ia → Deploy, Verify JWT desligado
(a verificação do Clerk é dentro da função). Até lá, a versão
publicada segue a antiga, sem login nem limite.
