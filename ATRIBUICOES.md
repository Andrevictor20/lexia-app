# Atribuições de terceiros — Lexia

## affectUI (MIT)

Componentes gratuitos do affectUI (https://www.affectui.com), licença
MIT, adaptados para React Native nos tokens e springs da Lexia — o
código web original exige React 19/DOM, então aqui ficam a anatomia e
os princípios, sem copiar o código-fonte:

- **Button** → `BotaoAffect` em `expo/src/componentes/affect.tsx`
  (usado nos estados vazios).
- **Text Field** → `CampoTextoAffect` no mesmo arquivo (busca dos
  Salvos, com limpar e anel de foco).
- **Reaction Bar** → `BarraReacaoAffect` no mesmo arquivo (Útil /
  Não ajudou / Denunciar sob a resposta da IA no spark).
- **OTP Input** → `expo/src/componentes/OtpCodigo.tsx` (código por
  e-mail no login).
- **Segmented Control** → `Segmentos` em
  `expo/src/componentes/comuns.tsx` (pílula que desliza).

Itens pagos do affectUI (fluxo mobile, Cited Answer) **não** foram
usados nem copiados: entraram só como princípio nomeado (folha que
muda de passo; fonte citada que acende antes de abrir), implementado
do zero.

Licença MIT: uso, cópia, modificação e distribuição permitidos com
manutenção do aviso de copyright e da permissão. Copyright dos
componentes originais: affectUI e seus contribuidores.

## Questões reais de prova oficial (2027-01-02)

31 questões reais do Cebraspe, PGE/PR 2024 (Procurador do Estado,
prova objetiva de 17/11/2024), em
`expo/src/dados/questoes-reais.ts`, cada uma com fonte citada na
tela e gabarito definitivo oficial. Caderno e gabarito:
https://cdn.cebraspe.org.br/concursos/PGE_PR_24_PROCURADOR/arquivos/007_PGEPR_001_01.PDF
e
https://cdn.cebraspe.org.br/concursos/PGE_PR_24_PROCURADOR/arquivos/GAB_DEFINITIVO_007_PGEPR_001_01.PDF
(SHA-256 na coleta: caderno `faa28f8f…a3`, gabarito `c57bd619…f5`;
questões anuladas ficaram fora).

Uso/licença, nomeado sem exagero: questão de concurso público com
fonte citada, pela tese do ato oficial fora da proteção autoral
(Lei 9.610/1998, art. 8º, IV). Nenhuma licença da banca foi
concedida nem é alegada aqui; o uso comercial em app com plano
pago pede confirmação de advogado antes do lançamento pago. O
enunciado e as alternativas são os da prova; o comentário
("porque") é da Lexia, ligado ao artigo do pacote.

### Coleta ampla (2027-01-02): +298 questões reais, total 329

Mesma regra: só caderno + gabarito definitivo oficiais públicos,
anuladas fora, cada questão ligada a artigo existente do pacote e
com fonte citada na tela. Examinadas 600 questões nas provas abaixo;
entraram 298. Fora: 29 anuladas, 240 sem artigo claro no pacote
(Ética/OAB, legislação estadual, LRF, LGPD e outras leis fora do
pacote, doutrina, gestão, lógica), 11 dependentes de texto-base,
22 aproveitáveis acima do teto da coleta. FCC e Vunesp ficaram fora:
sem caderno + gabarito definitivo públicos baixáveis (portal do
candidato / 403), sem hash conferível não entra.

- FGV · Exame de Ordem OAB 43º (27/04/2025) e 44º (17/08/2025),
  Tipo 1: 119 questões. PDFs oficiais em s.oab.org.br
  (145104f9…, 2d003602…, fda2cc49…, b6fb7503…; SHA-256
  318777b8…, 31e27871…, 1fdbbcc9…, ae020716…).
- Cebraspe · PGE/PI 2025, PGE/ES 2025, PGE/RN 2024 (Procurador do
  Estado): 117 questões. cdn.cebraspe.org.br (PGE_PI_25,
  PGE_ES_25_PROCURADOR, PGE_RN_23_PROCURADOR; SHA-256 0e395f57…,
  bba4e2ed…, 7ad1dbfc…, 529604d5…, 08895993…, f7f7fa08…).
- Instituto AOCP · TRF2 2024 (Analista AJ/Adm, Técnico Adm, Tipo 1):
  62 questões. static.trf2.jus.br (SHA-256 8fd175d0…, 133d2706…,
  97abdf58…, gabarito definitivo 8ff56a14…).

Licença/uso: o mesmo nomeado acima, sem exagero — nenhuma licença
das bancas concedida ou alegada; confirmação de advogado antes de
uso comercial em app pago. Não é um banco de milhões: é o que as
fontes oficiais públicas sustentam com gabarito definitivo e artigo
do pacote.

### Coleta lote 2 (2027-01-02): +176 questões reais FGV/OAB

Mesma regra: só caderno + gabarito definitivo oficiais públicos,
anuladas fora, cada questão ligada a artigo existente do pacote e
com fonte citada na tela. Arquivo novo
`expo/src/dados/questoes-reais-lote2.ts` (exporta
`QUESTOES_REAIS_LOTE2`; integração em `questoes.ts` é do
coordenador, ainda não importado). Pesquisa de APIs/fontes em
`PESQUISA-APIS-QUESTOES.md`, na raiz do app-mvp.

- FGV · Exame de Ordem OAB 45º (21/12/2025), 46º (03/05/2026) e
  47º (06/09/2026), 1ª fase, Tipo 1 (Branca): examinadas 240
  (80/exame), entraram 176 (45º: 57, 46º: 60, 47º: 59). Fora: 1
  anulada (47º, questão 47), 36 de Ética/Filosofia/Eleitoral (leis
  fora do pacote) e 27 sem artigo claro no pacote (LGPD, Lei de
  Migração, LRF fiscal, tratados e leis especiais fora do pacote).
- PDFs oficiais em s.oab.org.br, SHA-256 conferidos na coleta:
  - 45 caderno https://s.oab.org.br/arquivos/2025/12/d092ea6d-5bdc-435e-a043-31520b8cdc95.pdf
    `491405044d76b11475edb33170ec5d42590b790f856dc774517653f220380518`
  - 45 gabarito definitivo https://s.oab.org.br/arquivos/2026/01/038bd1b7-d255-4323-ac1f-c59351757484.pdf
    `a3c90403f91370714d631063896eac3e96a5cfdd0490e7490e5a4b58b20345a6`
  - 46 caderno https://s.oab.org.br/arquivos/2026/05/b5f2a4bd-8885-4f42-909f-a2ecac329dab.pdf
    `100b3e057e476afc37a699471d26025758c074e0f8d7c8aa28eaa6ef52b1ecfa`
  - 46 gabarito definitivo https://s.oab.org.br/arquivos/2026/05/0662d6ed-01a3-4ee5-905f-a6704d72992b.pdf
    `c57ac6a6c713f5efa3c3976506cb7f204f734b8ffb34d22cc0d3e23ab6651a5a`
  - 47 caderno https://s.oab.org.br/arquivos/2026/09/7d502f11-d906-4378-bd43-27e0c854b981.pdf
    `c93735cf586d20dc38d938e215c568c2478cbd71d06bcc1e2eeff58589cb6b3a`
  - 47 gabarito definitivo https://s.oab.org.br/arquivos/2026/09/572dc8e2-78a0-4e37-b6de-20709e2c59ab.pdf
    `480e9da40f4609a9515c20a9de6a239e8be601069b34e3bc09ac699d3d69d669`

Licença/uso: o mesmo nomeado acima, sem exagero — nenhuma licença
da FGV/OAB concedida ou alegada; confirmação de advogado antes de
uso comercial em app pago.

## Lote 3 (2027-01-02) — sem QAPI, só oficial e autoral

Decisão do Andre: sem QAPI. Pacote de leis expandido com fontes
oficiais do Planalto: EAOAB Lei 8.906/1994 (96 artigos), LGPD Lei
13.709/2018 (79), Inquilinato Lei 8.245/1991 (91) e Código
Eleitoral Lei 4.737/1965 (389) — pacote com 31 leis e 9.979
artigos. Questões reais FGV/OAB 40º/41º/42º Exames, 1ª fase Tipo 1:
examinadas 240, entraram 196 (62+68+66), fora 44 (3 anuladas
incluindo 40º q46 anulada por comunicado oficial posterior, 6
filosofia, 35 sem artigo claro). URLs e SHA-256 dos cadernos e
gabaritos definitivos oficiais no cabeçalho de
`expo/src/dados/questoes-reais-lote3.ts`. Mais 80 autorais novas
(20 por lei nova) em `questoes-autorais-lote3.ts`, rotuladas como
autorais. Banco: 925 questões (701 reais + 224 autorais). Licença:
nenhuma licença FGV/OAB concedida ou alegada; tese do ato oficial
(Lei 9.610/1998, art. 8º, IV); confirmação de advogado antes de
uso comercial em app pago.

## Lote 5 (2027-01-02) — sem QAPI, só oficial e autoral

Questões reais FGV/OAB 34º/35º/36º Exames, 1ª fase Tipo 1:
examinadas 240, entraram 189 (69+58+62) ligadas a artigo do
pacote; fora 51 (5 anuladas: 34º q63, 35º q50/q59, 36º q50/q51;
6 filosofia; 40 sem artigo claro no pacote). URLs e SHA-256 de
cadernos, gabaritos e comunicados oficiais nos cabeçalhos de
`expo/src/dados/questoes-reais-lote5-oab34.ts`,
`questoes-reais-lote5-oab35.ts` e `questoes-reais-lote5-oab36.ts`.
Ressalva registrada nos cabeçalhos: para 34º/35º/36º a OAB não
publica PDF separado de gabaritos definitivos; a letra aplicada é
a do gabarito preliminar oficial mantido, com anulações dos
comunicados oficiais e conferência cruzada registrada. Mais 80
autorais novas em `questoes-autorais-lote5.ts`, rotuladas como
autorais. Banco: 1.466 questões (1.082 reais + 384 autorais).
Licença: nenhuma licença FGV/OAB concedida ou alegada; tese do
ato oficial (Lei 9.610/1998, art. 8º, IV); confirmação de
advogado antes de uso comercial em app pago.

## Discursivas 2ª fase (2027-01-02)

5 discursivas reais do 47º Exame de Ordem Unificado, área Direito
Civil, prova prático-profissional de 18/10/2026 (peça de 5,00 +
4 questões de 1,25), enunciados fiéis ao padrão de resposta
oficial público:
https://s.oab.org.br/arquivos/2026/10/a7b4be27-641c-4924-95b3-946d92c461fa.pdf
(SHA-256 na coleta:
286a3769626c2052100a89727eff6de6e9176203843bad205f0c34857f264c30).
A rubrica por pontos é derivada pela Lexia do gabarito comentado
oficial (o PDF não traz distribuição item a item); valores por
item são os oficiais. Mais 4 discursivas autorais da Lexia no
formato da 2ª fase, rotuladas como autorais. Licença: nenhuma
licença OAB/FGV concedida ou alegada; tese do ato oficial
(Lei 9.610/1998, art. 8º, IV); confirmação de advogado antes de
uso comercial em app pago.

## Lote 8 (2027-01-02) — sem QAPI, só oficial e autoral

Questões reais FGV/OAB 25º/26º/27º Exames, 1ª fase Tipo 1:
examinadas 240, entraram 178 (60+59+59) ligadas a artigo do
pacote; fora 62 (1 anulada: 27º q41; 6 filosofia; 55 sem artigo
claro no pacote). URLs e SHA-256 dos cadernos, gabaritos e
comunicados oficiais nos cabeçalhos de
`expo/src/dados/questoes-reais-lote8-oab25.ts`,
`questoes-reais-lote8-oab26.ts` e `questoes-reais-lote8-oab27.ts`.
Ressalva registrada nos cabeçalhos: sem gabarito definitivo
separado localizado no s.oab.org.br; a letra aplicada é a do
gabarito preliminar oficial mantido (25º e 26º sem anulações por
comunicado oficial; 27º com retificação da q1 e anulação da q41),
sem rotular preliminar como definitivo. Mais 80 autorais novas
nas leis mais fracas em `questoes-autorais-lote8.ts`, rotuladas
como autorais. Banco: 2.248 questões (1.624 reais + 624
autorais). Licença: nenhuma licença FGV/OAB concedida ou alegada;
tese do ato oficial (Lei 9.610/1998, art. 8º, IV); confirmação
de advogado antes de uso comercial em app pago.
