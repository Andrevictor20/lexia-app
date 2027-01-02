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
