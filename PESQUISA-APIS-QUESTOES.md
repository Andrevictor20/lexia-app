# Pesquisa — APIs e fontes abertas de questões (2027-01-02)

Pedido do Andre: pesquisar APIs abertas de questões/provas/OAB/
concursos/dados abertos com licença, limites, custo e qualidade,
sem raspar plataforma fechada nem violar termos; e seguir a coleta
em lotes rumo a 5–20 mil questões, sem prometer número sem prova.

Banco na data: 473 questões (329 reais + 144 autorais) + lote 2 com
176 reais novas ainda não integradas (`questoes-reais-lote2.ts`).

## Resumo honesto

Não existe API pública gratuita de questões jurídicas brasileiras
com licença clara para uso comercial. As rotas reais são três:

1. **PDF oficial público das bancas/órgãos** (rota atual da Lexia):
   grátis, gabarito definitivo conferível com hash, mas coleta
   manual prova a prova e nenhuma licença concedida — tese do ato
   oficial (Lei 9.610/1998, art. 8º, IV) + fonte citada +
   confirmação de advogado antes de app pago.
2. **QAPI (OTUNAC)**, API comercial de questões de concursos:
   caminho mais rápido para milhares, pago por chamada, com
   atribuição obrigatória e termos próprios. Decisão de custo e
   contrato do Andre; nenhuma conta foi criada nesta pesquisa.
3. **Expandir o pacote de leis** (Estatuto da OAB, Código
   Eleitoral, LGPD, Código Florestal, Lei de Migração, LRF fiscal
   etc.): destrava blocos inteiros hoje descartados em cada prova
   (só Ética da OAB são 8 questões/exame).

## Úteis / avaliadas

### QAPI — OTUNAC (comercial, a única API de questões de concurso achada)

- URLs: https://qapi.otunac.com/ · docs
  https://qapi.otunac.com/docs/questoes · termos
  https://qapi.otunac.com/terms · https://qapi.otunac.com/llms.txt
  · changelog https://qapi.otunac.com/changelog
- Conteúdo alegado pelo fornecedor: mais de 161 mil questões de
  concursos com gabarito e comentário em JSON; filtros por banca,
  órgão, cargo, matéria, assunto, ano e enunciado; `qCode`
  estável; provas em PDF com links permanentes. Não auditado por
  nós: qualidade dos comentários e licença subjacente das questões
  (das bancas) não foram verificadas.
- Custo (tabela pública): R$ 0,01 por chamada, até 10 questões por
  chamada (listagens de no máximo 10/página), sem mensalidade,
  créditos pré-pagos que não expiram; conta nova ganha R$ 1,00
  (100 chamadas ≈ até 1.000 questões). Listagem de provas custa
  100 cotas (R$ 1,00) por chamada. Recarga PIX de R$ 5 a
  R$ 10.000; cartão R$ 100/300/500 em até 6x.
  Estimativa pela tabela (não é promessa do fornecedor): 10 mil
  questões ≈ 1.000 chamadas ≈ R$ 10 em créditos, fora o trabalho
  de ligar cada questão a artigo do pacote e revisar qualidade.
- Acesso: header `Q-Api-Key`; cadastro pede nome, e-mail, CPF e
  senha; 1 conta por CPF, chave intransferível. Limite de servidor
  citado: 1.000 req/min.
- Termos (resumo): uso lícito para desenvolvimento, pesquisa,
  educação e integração em sistemas de preparação; proibido
  redistribuir/comercializar o conteúdo sem autorização expressa,
  scraping em massa para copiar a base completa, treinar IA sem
  contrato específico e criar/alimentar serviço concorrente.
  Importação em massa para banco próprio é permitida para compor
  produtos de terceiros, condicionada a atribuição visível
  obrigatória (ex.: "Questões fornecidas por QAPI"), obrigação que
  persiste após o fim do contrato para o conteúdo já importado.
  Uso como parte de projeto educacional (app de estudo, simulados)
  é permitido pelos termos.
- Veredito: útil se o Andre aceitar pagar, atribuir e assinar os
  termos; é contrato com o fornecedor, não licença das bancas —
  a ressalva jurídica do app pago continua valendo.

### Provas oficiais públicas (FGV/OAB, Cebraspe, AOCP/TRF2 etc.)

- URLs usadas: `s.oab.org.br` (cadernos e gabaritos definitivos da
  OAB), `cdn.cebraspe.org.br`, `static.trf2.jus.br`.
- Custo zero, qualidade máxima (enunciado oficial + gabarito
  definitivo + hash SHA-256 conferível), sem API: coleta manual
  por PDF, prova a prova.
- Licença: nenhuma concedida. Uso atual apoiado na tese do ato
  oficial fora da proteção autoral, fonte citada em cada questão;
  uso comercial em app pago pede confirmação de advogado.
- FCC e Vunesp: descartadas na coleta anterior — sem caderno +
  gabarito definitivo públicos baixáveis (portal do candidato /
  403); sem hash conferível, não entra.
- Veredito: rota principal e mais defensável; o gargalo é mão de
  obra de coleta/revisão, não acesso.

### Dados abertos governamentais (descoberta, não banco de questões)

- **dados.gov.br**: catálogo CKAN; API em
  https://dados.gov.br/swagger-ui/index.html e catálogo
  https://www.gov.br/conecta/catalogo/apis/api-portal-de-dados-abertos
  (base legal: LAI e Decreto 8.777/2016). Útil para descobrir
  datasets; não há banco de questões jurídicas pronto lá. Licença
  varia por dataset (ex.: ODbL em alguns) — conferir caso a caso.
- **INEP/ENEM**: microdados em
  https://www.gov.br/inep/pt-br/acesso-a-informacao/dados-abertos/microdados/enem
  (ZIP anual em `download.inep.gov.br/microdados/`; arquivos
  enormes, ex.: CSV de 2023 com 1,78 GB). Licença do portal citada
  como CC BY-ND 3.0 (sem obras derivadas) — inadequada para
  adaptar/comentar em app pago sem análise. E ENEM não é jurídico.
  Descartado para questões da Lexia; fica como referência de dados
  abertos.
- **APIs legislativas** (para manter o pacote de leis, não
  questões): Câmara `dadosabertos.camara.leg.br/api/v2` (sem
  chave; listagens 15 padrão / 100 máx.), Senado
  `legis.senado.leg.br/dadosabertos` (público sem auth; acima de
  ~10 req/s pode retornar 429), LexML/normas.leg.br (URN Lex,
  texto artigo a artigo). Úteis para atualizar artigos do pacote.
- **CNJ DataJud**: fonte secundária indica chave própria e
  redistribuição restrita (Resolução CNJ 446/2022); não verificado
  na fonte primária. Não é banco de questões; descartado aqui.

### Repositórios/datasets abertos de OAB (índice, não fonte de cópia)

- Hugging Face `russ7/oab_exams_2011_2025_combined`: exames
  2010–2025 extraídos de terceiros (poppler + GPT-4o), campos
  id/question_number/exam_id/nullified/question/choices/answerKey.
  Licença não confirmada na página consultada.
- Hugging Face `eduagarcia/oab_exams`: 1K–10K linhas, parquet de
  ~1,27 MB; licença não confirmada.
- Hugging Face `felipeoes/oab_bench`: só 80 questões do 42º exame
  + 5 discursivas simuladas (não reais); acesso gated. Descartado
  como fonte.
- `juliadollis/oab-comentadas-leisllmv1` e
  `DiggerUFBA/OABench-Consumidor` (91 questões de Consumidor):
  benchmarks com comentários gerados; licença não confirmada —
  não copiar comentários.
- GitHub `own-pt/oab-exams` (artigo arXiv 1712.05128): dataset
  acadêmico antigo extraído dos PDFs oficiais da FGV + LexML;
  desatualizado.
- Veredito comum: servem para estimar teto e localizar exames,
  nunca como fonte do texto gravado — o texto da Lexia vem do PDF
  oficial, com hash.

## Descartadas

- **Open Trivia Database** (https://opentdb.com/api_config.php):
  grátis, sem chave, CC BY-SA 4.0 (atribuição + share-alike), máx.
  50 questões/chamada, 1 req/5s por IP, ~5,3 mil questões, 24
  categorias **sem Direito**, em inglês, qualidade variável de
  contribuidores. Não é jurídico brasileiro e o share-alike é
  incompatível com app fechado/pago sem análise. Descartada.
- **The Trivia API** (https://the-trivia-api.com/docs/ e
  /pricing/): 14 mil+ questões, 10 categorias (sem Direito), até
  50/req, 20 req/5s sem chave; grátis só não comercial
  (CC BY-NC 4.0), comercial exige assinatura. Descartada pelos
  mesmos motivos, mais o NC.
- **enem.dev / enem-api** (https://api.enem.dev/v1, docs
  docs.enem.dev, repo `yunger7/enem-api`): API comunitária do
  ENEM 2009–2023, sem chave, ~1 req/s, GPL-2.0 (código e
  dataset). Não é jurídico, a GPL contamina dataset derivado e há
  defeitos de extração relatados. Descartada.
- **Plataformas fechadas de questões** (QConcursos, TecConcursos,
  Gran, Estratégia, Passei Direto, JurisWay, Corte40, SimuleiOAB,
  SIJUR e similares): **não raspar** — termos e paywall. Foram
  usadas só como índice para localizar links oficiais e conferir
  anulações; a fonte gravada é sempre o PDF oficial.

## Teto real estimado (sem promessa)

Medido nos lotes reais: cada exame OAB de 80 questões rende
57–60 aproveitáveis com o pacote atual (43º: 59, 44º: 60, 45º: 57,
46º: 60, 47º: 59); cada prova Cebraspe/AOCP jurídica rende
16–41. Ética (8/exame), Filosofia (2) e Eleitoral (2) ficam fora
porque as leis não estão no pacote; o resto das perdas é lei
especial fora do pacote (LGPD, Migração, LRF fiscal, tratados).

- **Só PDF oficial, pacote atual:** 5 mil questões reais exigiriam
  da ordem de 85 exames OAB equivalentes ou 150+ provas de
  concurso coletadas e revisadas uma a uma. Exames unificados da
  OAB são 3/ano; o arquivo histórico (1º–47º) soma ~3.760
  questões brutas, mas exames antigos têm lei revogada/alterada e
  caem em qualidade — teto realista de poucos milhares, com
  revisão de vigência, em coleta contínua de muitos lotes. 20 mil
  só por essa rota não é realista.
- **Com pacote expandido** (EAOAB, Eleitoral, LGPD, Florestal,
  Migração, LRF): cada exame OAB passaria a render ~68–75, e
  provas de concurso renderiam mais; ainda assim, 5 mil pede
  dezenas de provas revisadas.
- **Com QAPI:** o teto de acesso deixa de ser o problema (161 mil
  alegadas); o gargalo vira custo por chamada, atribuição
  obrigatória, termos do fornecedor e o trabalho de ligar/revisar
  cada questão ao artigo do pacote. 5–20 mil é alcançável em
  volume, mas só com decisão de contrato/custo do Andre e a mesma
  confirmação jurídica para app pago.

Recomendação: manter a coleta oficial em lotes (qualidade e
defesa jurídica), expandir o pacote de leis para destravar blocos,
e tratar QAPI como decisão separada de custo/contrato se a meta de
5–20 mil virar prioridade de prazo.
