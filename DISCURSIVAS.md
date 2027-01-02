# Questões discursivas — desenho e primeira entrega (2027-01-02)

Pedido do Andre: como adicionar questões discursivas e corrigi-las,
com rubrica por questão, exemplos de resposta boa e fraca, artigo
vigente, avaliações variadas fora dos casos dourados, correção só
aceita citando lei e medição de acerto antes/depois.

## Como adicionar

Uma questão é um objeto em `expo/src/dados/discursivas.ts`:
enunciado, valor, limite de linhas, rubrica (pontos nomeados com
valor, grupos de termos/sinônimos e artigo do pacote que
fundamenta), exemplo bom, exemplo fraco e por que é fraco.
Real oficial entra só com caderno/padrão público da banca, fonte
e SHA-256 do PDF; autoral entra rotulada "autoral", nunca como
prova. A soma da rubrica tem que fechar no valor da questão e
todo fundamento tem que existir no pacote de leis — os dois são
cobrados por teste (`discursivas.test.ts`).

## Primeira entrega: 9 questões

- **5 reais oficiais**: 47º Exame de Ordem Unificado (FGV/OAB),
  área Direito Civil, 2ª fase de 18/10/2026 — peça (5,00, até 150
  linhas) + 4 questões (1,25, até 30 linhas), enunciados fiéis ao
  padrão de resposta oficial público em s.oab.org.br
  (SHA-256 `286a3769…4c30`, URL e hash no arquivo de dados e em
  `ATRIBUICOES.md`). O PDF oficial traz enunciado + gabarito
  comentado, sem distribuição item a item: a rubrica por pontos é
  **derivada pela Lexia do gabarito comentado**, com os valores
  por item oficiais (0,60/0,65/5,00) — a tela diz isso.
- **4 autorais da Lexia** no formato da 2ª fase (CDC art. 42,
  CLT art. 71, CF art. 37 § 6º, LGPD art. 42), rotuladas.

## Como corrige

1. **Editor** com contagem de linhas estimadas (~80 caracteres,
   como o caderno), caracteres e palavras, medidor até o limite
   e rascunho guardado no aparelho.
2. **Rubrica visível antes de escrever** (pontos e valores, sem
   os termos de conferência).
3. **Correção local no aparelho**: cada ponto exige um termo de
   cada grupo (tese + elemento), com guarda de negação ("não
   houve novação" não pontua), crédito parcial proporcional e
   trava contra lista de termos (nota limitada a 40%). Resultado:
   nota estimada, presente/parcial/faltante por ponto, artigo
   vigente do pacote (versão do manifest) clicável e se o aluno
   citou o fundamento.
4. **Correção externa opcional com consentimento específico**:
   a resposta sai do aparelho só com o consentimento marcado na
   tela (e sem revogação em Privacidade), redigida de
   segredo/documento/contato, para a Edge Function `ia` no novo
   modo `discursiva` (enunciado + rubrica + resposta + artigos do
   pacote como única lei citável, prompt versionado). A correção
   externa **só é aceita se citar artigo do pacote enviado e
   nomear pontos presentes e faltantes**; fora disso é recusada
   e vale a local. **Falta republicar a Edge Function** para o
   modo novo valer no servidor — sem isso, a externa cai no
   fallback honesto nomeado na tela.
5. **Exemplos bom e fraco** por questão, só depois de corrigir.
6. **Histórico e revisão espaçada** no aparelho: tentativa com
   nota/presentes/faltantes; revisão em 1 dia (nota < 50%), 3
   dias (< 70%) ou 7/15/30/45 dias conforme repetição; vencida
   aparece como "revisar hoje" na lista.

## Limite, nomeado na tela e aqui

Correção automática não é a banca: confere pontos da rubrica e
fundamento citado, mas não julga argumentação, coesão nem
português, pode errar para mais ou para menos (tese equivalente
com palavras fora da rubrica pode não pontuar; repetir termos em
frases pode pontuar sem raciocinar). A IA externa também erra.
Nota é estimativa de estudo, nunca nota oficial da FGV/OAB.

## Medição antes/depois

31 respostas variadas rotuladas ponto a ponto (paráfrase boa,
parcial, tese errada com palavras-chave, negação, lista de
termos, fora do tema, vazia; 6 acrescentadas depois do ajuste),
148 pontos de rubrica, em
`expo/src/logica/discursivas-avaliacoes.ts`:

| | precisão | revocação | F1 | erro médio da nota |
|---|---|---|---|---|
| Antes (termo solto = ponto cheio) | 0,689 | 1,000 | 0,816 | 21,3% do valor |
| Depois (grupos + negação + trava) | 1,000 | 1,000 | 1,000 | 7,5% do valor |

Ressalva honesta: conjunto pequeno, rotulado pela própria Lexia
— mede a melhora do corretor contra a linha de base, não é
validação independente nem acerto contra corretor humano da
banca. O erro de nota restante vem de créditos parciais.

## Arquivos

- `expo/src/dados/discursivas.ts` — questões e rubricas.
- `expo/src/logica/discursivas.ts` — contagem, correção local,
  histórico/revisão, pedido e aceitação da externa.
- `expo/src/logica/discursivas-avaliacoes.ts` — casos e medição.
- `expo/src/logica/discursivas.test.ts` — 11 testes.
- `expo/src/componentes/Discursivas.tsx` — tela (lista, editor,
  correção, IA, exemplos, histórico).
- `expo/src/telas/Estudar.tsx` — integração mínima: a linha
  "Discursivas" abre a tela nova (o cartão discursivo antigo do
  quiz adaptativo continua como estava).
- `supabase/functions/ia/index.ts` — modo `discursiva` (requer
  republicar a função; sem push nesta entrega).
- `screenshots-discursivas/` — 8 fotos + vídeo vertical
  824×1830 (prévia web do componente real, não aparelho).
