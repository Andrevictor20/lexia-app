// Questões REAIS de prova oficial pública — LOTE 13 (2027-01-02):
// FGV, Exame de Ordem Unificado OAB 11º (XI, 18/08/2013),
// 1ª fase, Tipo 1 (Branca).
// Caderno, gabaritos preliminares e comunicados oficiais
// (s.oab.org.br, via página oficial de editais e provas do
// XI Exame em examedeordem.oab.org.br):
// 11 caderno Tipo 1
// https://s.oab.org.br/arquivos/2019/10/f31c1eb2-096c-4187-8ba9-82a8753b1707.pdf
// 11 gabaritos preliminares
// https://s.oab.org.br/arquivos/2019/10/bf6ea3db-67dc-4e41-bf55-57ec819aef83.pdf
// 11 comunicado de 06/09/2013 (anulação da questão 31 do
// Tipo 1)
// https://s.oab.org.br/arquivos/2019/10/96e5788d-887f-4abc-a8e4-953d62326c75.pdf
// 11 comunicado de 17/09/2013 (sem outra anulação além da
// questão 31 do Tipo 1)
// https://s.oab.org.br/arquivos/2019/10/8adf4c86-3342-4ec3-819f-cacdc59250d1.PDF
// Hashes SHA-256 conferidos na coleta:
// 11 caderno    adb6cec3c156211100886503763fdf4c977faa855a9f4603ffb6c85c0c735f3f
// 11 gabarito   5be02febd9b89df87deae39cfb397415ab0634c4bc0fe170cfdd020b8850fa10
// 11 comunicado 06/09 4d148c9c3e6d9d1233fd12b833e0c5251f47811a4c1e95a5041547577659afbb
// 11 comunicado 17/09 5ac75d3071062058b6d71b013adafedcb9f9645cd2545db3b6b60c8cfdf95314
// Ressalva sobre o gabarito: não há, na página oficial do
// XI Exame, documento separado de gabaritos definitivos da
// 1ª fase. O documento oficial é o de gabaritos
// PRELIMINARES (18/08/2013), com a única alteração dos
// comunicados oficiais de 06/09/2013 e 17/09/2013, que
// anularam a questão 31 do Tipo 1 e declararam não ter
// havido outra anulação da prova objetiva. Por isso
// "certa" é o índice da letra do gabarito preliminar
// oficial do Tipo 1 assim mantido (A=0, B=1, C=2, D=3), sem
// rotulá-lo de definitivo; a anulada não entrou.
// Examinadas 80; entraram 54 ligadas a artigo existente do
// pacote (31 leis), com resposta sustentada pela redação
// atual do artigo.
// Fora: 26 — 1 anulada (questão 31), 2 de Filosofia
// (questões 11 e 12) e 23 sem artigo claro no pacote ou
// com resposta não sustentada hoje (questões 1 e 2: só
// Regulamento Geral do Estatuto da Advocacia, sem âncora
// clara no EAOAB; questões 5, 6 e 7: só Código de Ética e
// Disciplina sem âncora clara no EAOAB; questão 18: Lei
// 4.717/1965, ação popular; questão 19: Lei 9.868/1999;
// questão 20: Comissão Interamericana, Convenção
// Americana fora do pacote; questão 21: universalidade e
// relativismo cultural, doutrina de direitos humanos sem
// artigo único claro; questão 22: Magna Carta de 1215,
// marco histórico sem artigo do pacote; questão 23: Corte
// Interamericana, Convenção Americana fora do pacote;
// questão 24: mecanismos internacionais e Protocolo de
// Olivos do MERCOSUL, fora do pacote; questão 30: pregão
// presencial da Lei 10.520/2002, revogada, com regra de
// lances diversa na Lei 14.133/2021 do pacote; questão
// 32: autoexecutoriedade do poder de polícia, doutrina
// sem artigo único claro no pacote; questão 35:
// licenciamento e fiscalização ambiental, Lei
// Complementar 140/2011; questão 36: análise de relatório
// de impacto ambiental pelo Legislativo, sem artigo único
// claro no pacote; questão 50: microempreendedor
// individual, Lei Complementar 123/2006 fora do pacote;
// questão 52: cheque, Lei 7.357/1985 fora do pacote;
// questão 53: arresto e sequestro cautelares do
// CPC/1973, sem correspondência clara no CPC do pacote;
// questão 56: rito sumário do CPC/1973, abolido pelo
// CPC/2015; questão 59: classificação doutrinária de
// norma penal em branco, sem artigo único claro; questão
// 66: recursos contra decisão em revisão criminal, sem
// artigo único claro no pacote; questão 67: renúncia ao
// recurso, fenômeno processual doutrinário sem artigo
// único claro). O XI foi anterior ao CPC/2015: das
// questões de Processo Civil, só entraram as com
// correspondência em artigo do CPC do pacote e resposta
// sustentada hoje (questões 54, 55, 57 e 58).
// Licença/uso: questão de exame público com fonte citada, tese do
// ato oficial (Lei 9.610/1998, art. 8º, IV); nenhuma licença da
// FGV/OAB foi concedida nem é alegada — uso comercial em app pago
// pede confirmação de advogado (ver ATRIBUICOES.md). Enunciado e
// alternativas são os da prova; o "porque" é da Lexia, ligado ao
// artigo do pacote. Alternativas são embaralhadas na exibição.
// Integração em questoes.ts é do coordenador (este arquivo ainda
// não é importado).
import type { Questao } from "./questoes.ts";

export const QUESTOES_REAIS_LOTE13_OAB11: Questao[] = [

  {
    "id": "real-fgv-oab11-q3",
    "leiId": "estatuto-advocacia",
    "numero": "22",
    "ref": "EAOAB · Art. 22",
    "area": "Processo",
    "q": "Deise, advogada renomada, com longos anos de experiência na profissão, obtém sentença condenatória favorável contra o município “X”. Após o trânsito em julgado, inicia a execução, apurando vultoso valor a receber para o seu cliente, bem como honorários advocatícios de sucumbência correspondente a dez por cento do principal. Além disso, a ilustre advogada possui contrato de honorários escrito, fixando outros dez por cento em decorrência do resultado final do processo, a titulo de honorários de êxito. No entanto, para manter cordial a sua relação com o cliente, não apresenta o contrato em Juízo, esperando o cumprimento espontâneo do mesmo, o que não veio a ocorrer. Assim, antes do pagamento do precatório, mas tendo sido o mesmo expedido, requer a advogada o bloqueio do valor correspondente ao seu contrato de honorários. Observado tal relato, segundo as regras do Estatuto da Advocacia, assinale a afirmativa correta.",
    "alts": [
      "O destaque correspondente aos honorários advocatícios definidos em contrato escrito pode ocorrer a qualquer momento antes do pagamento do precatório.",
      "O advogado, ocorrendo a existência de honorários advocatícios contratuais fixados por escrito, deve requerer o seu pagamento com a dedução do valor devido ao cliente antes da expedição do precatório.",
      "O pagamento dos honorários contratuais fixados em documento escrito deve ser realizado pelo cliente ou em ação judicial sem que possa ocorrer desconto no valor do precatório expedido em favor do cliente.",
      "O Juiz fazendário da condenação, em se tratando de acerto privado, não possui competência para definir se tal valor é ou não devido, sendo inviável o desconto no valor do precatório."
    ],
    "certa": 1,
    "porque": "Se o advogado juntar aos autos o contrato de honorários antes da expedição do mandado de levantamento ou precatório, o juiz deve determinar que lhe sejam pagos diretamente, por dedução da quantia a ser recebida pelo constituinte; expedido o precatório sem a juntada, não cabe o destaque posterior (EAOAB · Art. 22).",
    "origem": "real",
    "fonte": "FGV · OAB 11º Exame · Questão 3"
  },

  {
    "id": "real-fgv-oab11-q4",
    "leiId": "estatuto-advocacia",
    "numero": "72",
    "ref": "EAOAB · Art. 72",
    "area": "Processo",
    "q": "O advogado Caio solicitou vista de autos de processo disciplinar instaurado na OAB contra seu desafeto, o advogado Tício. Caio justificou seu pedido afirmando que juntaria às informações contidas no processo disciplinar em questão as de um determinado processo judicial no qual ambos atuaram, visando, com isso, demonstrar que Tício costumava ter comportamento aético. Com relação à hipótese sugerida, assinale a afirmativa correta.",
    "alts": [
      "Caio não poderá ter acesso aos autos do processo disciplinar instaurado contra Tício, porque demonstrou que juntaria às informações nele contidas as de um processo judicial em que ambos atuavam, prejudicando, assim, a boa administração da justiça.",
      "Caio não poderá ter acesso aos autos do processo disciplinar instaurado contra Tício, uma vez que os processos disciplinares instaurados na OAB contra advogados tramitam em sigilo, até o seu término, só tendo acesso às suas informações as partes, seus defensores e a autoridade judiciária competente.",
      "Caio poderá ter acesso aos autos do processo disciplinar instaurado contra Tício, desde que assine termo pelo qual se compromete a não divulgar a terceiros as informações nele contidas.",
      "Caio poderá ter acesso irrestrito aos autos do processo disciplinar instaurado contra Tício, uma vez que processos disciplinares instaurados na OAB contra advogados não tramitam em sigilo."
    ],
    "certa": 1,
    "porque": "O processo disciplinar tramita em sigilo até o seu término, só tendo acesso às suas informações as partes, seus defensores e a autoridade judiciária competente, de modo que terceiro desafeto não pode obter vista dos autos (EAOAB · Art. 72).",
    "origem": "real",
    "fonte": "FGV · OAB 11º Exame · Questão 4"
  },

  {
    "id": "real-fgv-oab11-q8",
    "leiId": "estatuto-advocacia",
    "numero": "7",
    "ref": "EAOAB · Art. 7º",
    "area": "Processo",
    "q": "Walter é advogado com atuação no Estado W e foi surpreendido pela acusação de participar de evento criminoso, tendo sido decretada sua prisão cautelar, por ordem judicial. Com relação ao caso relatado, nos termos do Estatuto da Advocacia, assinale a afirmativa correta.",
    "alts": [
      "O advogado deve ser apresentado ao Presidente da Seccional da OAB ou ao seu representante.",
      "O advogado ficará preso em sala de Estado-Maior ou equivalente até o final do processo.",
      "O advogado ficará restrito à sua residência, em prisão domiciliar, até reunião da seccional da OAB.",
      "O advogado sofrerá punição disciplinar pelo fato de estar respondendo a processo criminal."
    ],
    "certa": 1,
    "porque": "É direito do advogado não ser recolhido preso, antes de sentença transitada em julgado, senão em sala de Estado-Maior, com instalações e comodidades condignas, ou, em sua falta, em prisão domiciliar (EAOAB · Art. 7º).",
    "origem": "real",
    "fonte": "FGV · OAB 11º Exame · Questão 8"
  },

  {
    "id": "real-fgv-oab11-q9",
    "leiId": "estatuto-advocacia",
    "numero": "7",
    "ref": "EAOAB · Art. 7º",
    "area": "Processo",
    "q": "Úrsula, advogada com larga experiência profissional, necessita atualizar o seu arquivo de causas. Assim, requer o desarquivamento de determinados autos processuais de processo findo de um cliente, que tramitou sob sigilo, mas de época anterior à sua atuação. Ao dirigir-se ao cartório judicial, é surpreendida pela exigência de procuração com poderes especiais para retirar os autos. Nos termos do Estatuto da Advocacia, é direito do advogado retirar autos de processos findos",
    "alts": [
      "com procuração, inseridos poderes gerais, pelo prazo de cinco dias.",
      "com procuração, com poderes especiais, pelo prazo de quinze dias.",
      "sem procuração, com autorização do escrivão do cartório, pelo prazo de dez dias.",
      "sem procuração, pelo prazo de dez dias."
    ],
    "certa": 3,
    "porque": "É direito do advogado retirar autos de processos findos, mesmo sem procuração, pelo prazo de dez dias (EAOAB · Art. 7º).",
    "origem": "real",
    "fonte": "FGV · OAB 11º Exame · Questão 9"
  },

  {
    "id": "real-fgv-oab11-q10",
    "leiId": "estatuto-advocacia",
    "numero": "3",
    "ref": "EAOAB · Art. 3º",
    "area": "Processo",
    "q": "Ferrari é aluno destacado no curso de Direito, tendo, no decorrer dos anos, conseguido vários títulos universitários, dentre eles, medalhas e certificados. Indicado para representar a Universidade em que estudou, foi premiado em evento internacional sobre arbitragem. A repercussão desse fato aumentou seu prestígio e, por isso, recebeu numerosos convites para trabalhar em diversos escritórios de advocacia. Aceito o convite de um deles, passou a redigir minutas de contratos, sempre com supervisão de um advogado. Após um ano de estágio, conquistou a confiança dos advogados do seu setor e passou a ter autonomia cada vez maior. Diante dessas circunstâncias, passou a chancelar contratos sem a interferência de advogado. Nos termos do Estatuto da Advocacia, o estagiário deve atuar",
    "alts": [
      "autonomamente, após um ano de estágio.",
      "conjuntamente com um advogado, em todos os atos da advocacia.",
      "autonomamente, em alguns atos permitidos pelo advogado.",
      "vinculado ao advogado em atos judiciais, mas não em atos contratuais."
    ],
    "certa": 1,
    "porque": "O estagiário de advocacia regularmente inscrito pode praticar os atos privativos de advocacia em conjunto com advogado e sob responsabilidade deste, sem autonomia para chancelar contratos sozinho (EAOAB · Art. 3º).",
    "origem": "real",
    "fonte": "FGV · OAB 11º Exame · Questão 10"
  },

  {
    "id": "real-fgv-oab11-q13",
    "leiId": "constituicao-federal",
    "numero": "210",
    "ref": "CF/88 · Art. 210",
    "area": "Constitucional",
    "q": "Acerca da disciplina constitucional do direito à educação, assinale a afirmativa correta.",
    "alts": [
      "Os municípios atuarão prioritariamente na prestação do ensino fundamental e médio.",
      "Na prestação do ensino fundamental, além da utilização obrigatória da língua portuguesa, é assegurada às comunidades indígenas a utilização de suas línguas maternas.",
      "É permitido às universidades admitir professores estrangeiros, na forma da lei, mas é expressamente vedada a admissão de técnicos e de pesquisadores estrangeiros.",
      "O ensino é livre à iniciativa privada, independente de autorização e da avaliação de sua qualidade pelo Poder Público."
    ],
    "certa": 1,
    "porque": "O ensino fundamental regular é ministrado em língua portuguesa, assegurada às comunidades indígenas também a utilização de suas línguas maternas e processos próprios de aprendizagem (CF/88 · Art. 210).",
    "origem": "real",
    "fonte": "FGV · OAB 11º Exame · Questão 13"
  },

  {
    "id": "real-fgv-oab11-q14",
    "leiId": "constituicao-federal",
    "numero": "184",
    "ref": "CF/88 · Art. 184",
    "area": "Constitucional",
    "q": "Assinale a alternativa que completa corretamente o fragmento a seguir. A desapropriação para fins de reforma agrária ocorre mediante prévia e justa indenização",
    "alts": [
      "em dinheiro, incluindo-se as benfeitorias úteis e necessárias.",
      "em dinheiro, mas as benfeitorias não são passíveis de indenização.",
      "em títulos da dívida agrária, incluindo-se as benfeitorias úteis e necessárias.",
      "em títulos da dívida agrária, mas as benfeitorias úteis e necessárias serão indenizadas em dinheiro."
    ],
    "certa": 3,
    "porque": "A desapropriação para fins de reforma agrária é indenizada em títulos da dívida agrária, mas as benfeitorias úteis e necessárias são indenizadas em dinheiro (CF/88 · Art. 184).",
    "origem": "real",
    "fonte": "FGV · OAB 11º Exame · Questão 14"
  },

  {
    "id": "real-fgv-oab11-q15",
    "leiId": "constituicao-federal",
    "numero": "103-A",
    "ref": "CF/88 · Art. 103-A",
    "area": "Constitucional",
    "q": "Após reiteradas decisões sobre determinada matéria, o Supremo Tribunal Federal (STF) aprovou enunciado de Súmula Vinculante determinando que “é inconstitucional lei ou ato normativo estadual ou distrital que disponha sobre sistemas de consórcios e sorteios, inclusive bingos e loterias”. O Estado X, contudo, não concordando com a posição do Supremo Tribunal Federal (STF), edita lei dispondo exatamente sobre os sistemas de consórcios e sorteios em seu território. A partir da situação apresentada, assinale a afirmativa correta.",
    "alts": [
      "O Supremo Tribunal Federal (STF) poderá, de ofício, declarar a inconstitucionalidade da norma estadual produzida em desconformidade com a Súmula.",
      "Qualquer cidadão poderá propor a revisão ou o cancelamento de súmula vinculante que, nesse caso, será declarada mediante a decisão de dois terços dos membros do Supremo Tribunal Federal (STF).",
      "É cabível reclamação perante o Supremo Tribunal Federal (STF) para questionar a validade da lei do Estado X que dispõe sobre os sistemas de consórcios e sorteios em seu território.",
      "A súmula possui efeitos vinculantes em relação aos órgãos do Poder Judiciário e à Administração Pública direta e indireta, nas esferas federal, estadual e municipal, mas não vincula o Poder Legislativo na sua atividade legiferante."
    ],
    "certa": 3,
    "porque": "A súmula vinculante tem efeito vinculante em relação aos demais órgãos do Poder Judiciário e à administração pública direta e indireta, nas esferas federal, estadual e municipal, sem vincular o Poder Legislativo em sua atividade legiferante (CF/88 · Art. 103-A).",
    "origem": "real",
    "fonte": "FGV · OAB 11º Exame · Questão 15"
  },

  {
    "id": "real-fgv-oab11-q16",
    "leiId": "constituicao-federal",
    "numero": "182",
    "ref": "CF/88 · Art. 182",
    "area": "Constitucional",
    "q": "“M” vem desrespeitando o zoneamento estipulado pelo Município X em seu plano diretor, uma vez que mantém, com nítido caráter de especulação, terreno não utilizado em área residencial. Assinale a alternativa que indica medida que o Município X pode tomar para que “M” utilize adequadamente seu terreno.",
    "alts": [
      "Desapropriar o terreno, sem que haja pagamento de indenização.",
      "Desapropriar o terreno, mediante pagamento de indenização justa, prévia e em dinheiro.",
      "Determinar edificação compulsória naquele terreno.",
      "Instituir multa administrativa no patamar de até 100% do valor no IPTU do imóvel."
    ],
    "certa": 2,
    "porque": "Diante de solo urbano não edificado, subutilizado ou não utilizado em área incluída no plano diretor, o Município pode exigir do proprietário o parcelamento ou a edificação compulsórios (CF/88 · Art. 182).",
    "origem": "real",
    "fonte": "FGV · OAB 11º Exame · Questão 16"
  },

  {
    "id": "real-fgv-oab11-q17",
    "leiId": "constituicao-federal",
    "numero": "102",
    "ref": "CF/88 · Art. 102",
    "area": "Constitucional",
    "q": "No que concerne à reclamação constitucional, assinale a afirmativa correta.",
    "alts": [
      "A reclamação pode ser utilizada como sucedâneo de recurso, segundo a jurisprudência pacífica do Supremo Tribunal Federal.",
      "A Súmula do Supremo Tribunal Federal despida de eficácia vinculante é paradigma apto a dar ensejo ao conhecimento da reclamação.",
      "A reclamação é cabível, ainda que já tenha ocorrido o trânsito em julgado do ato judicial que se alega tenha desrespeitado decisão do Supremo Tribunal Federal.",
      "A reclamação pode ser utilizada tanto para a preservação da competência do Supremo Tribunal Federal quanto do Superior Tribunal de Justiça."
    ],
    "certa": 3,
    "porque": "Compete ao Supremo Tribunal Federal processar e julgar originariamente a reclamação para preservação de sua competência e garantia da autoridade de suas decisões, cabendo reclamação também ao Superior Tribunal de Justiça para preservar a sua competência (CF/88 · Art. 102).",
    "origem": "real",
    "fonte": "FGV · OAB 11º Exame · Questão 17"
  },

  {
    "id": "real-fgv-oab11-q25",
    "leiId": "constituicao-federal",
    "numero": "153",
    "ref": "CF/88 · Art. 153",
    "area": "Tributário",
    "q": "Assinale a alternativa que indica os impostos cujas alíquotas podem ser majoradas por ato do Poder Executivo, observados os parâmetros legais.",
    "alts": [
      "Imposto de Renda (IR), Imposto sobre Operações Financeiras (IOF) e Imposto sobre a Propriedade Territorial Rural (ITR).",
      "Imposto sobre a Importação (II), Imposto sobre a Exportação (IE) e Imposto sobre Grandes Fortunas (IGF).",
      "Imposto de Renda (IR) Imposto sobre a Propriedade Territorial Rural (ITR) e Imposto sobre Grandes Fortunas (IGF).",
      "Imposto sobre Produtos Industrializados (IPI), Imposto sobre Operações Financeiras (IOF) e Imposto sobre a Importação (II)."
    ],
    "certa": 3,
    "porque": "É facultado ao Poder Executivo, atendidas as condições e os limites estabelecidos em lei, alterar as alíquotas dos impostos sobre importação, exportação, produtos industrializados e operações financeiras (CF/88 · Art. 153).",
    "origem": "real",
    "fonte": "FGV · OAB 11º Exame · Questão 25"
  },

  {
    "id": "real-fgv-oab11-q26",
    "leiId": "constituicao-federal",
    "numero": "150",
    "ref": "CF/88 · Art. 150",
    "area": "Tributário",
    "q": "Determinada editora de livros, revistas e outras publicações foi autuada pela fiscalização de certo Estado, onde mantém a sede da sua indústria gráfica, pela falta de recolhimento de ICMS incidente sobre álbum de figurinhas. Nessa linha, à luz do entendimento do STF sobre a matéria em pauta, tal cobrança é",
    "alts": [
      "inconstitucional, por força da aplicação da isenção tributária.",
      "inconstitucional, por força da aplicação da imunidade tributária.",
      "constitucional, por força da inaplicabilidade da imunidade tributária.",
      "inconstitucional, por estar o referido tributo adstrito à competência tributária da União Federal."
    ],
    "certa": 1,
    "porque": "É vedado instituir impostos sobre livros, jornais, periódicos e o papel destinado a sua impressão, imunidade que alcança o álbum de figurinhas, tornando inconstitucional a cobrança de ICMS (CF/88 · Art. 150).",
    "origem": "real",
    "fonte": "FGV · OAB 11º Exame · Questão 26"
  },

  {
    "id": "real-fgv-oab11-q27",
    "leiId": "constituicao-federal",
    "numero": "158",
    "ref": "CF/88 · Art. 158",
    "area": "Tributário",
    "q": "A remuneração que os Municípios pagam a seus servidores está sujeita à incidência do Imposto sobre a Renda retido na fonte (IR-Fonte). Assinale a alternativa que indica o ente público ao qual pertence o produto da arrecadação do IR-Fonte nesse caso específico.",
    "alts": [
      "Ao Município que efetua o pagamento da remuneração.",
      "À União.",
      "Ao Estado em que está situado o Município que efetua o pagamento da remuneração.",
      "Metade à União e metade ao Município que efetua o pagamento da remuneração."
    ],
    "certa": 0,
    "porque": "Pertencem aos Municípios o produto da arrecadação do imposto da União sobre renda e proventos de qualquer natureza incidente na fonte sobre rendimentos pagos, a qualquer título, por eles (CF/88 · Art. 158).",
    "origem": "real",
    "fonte": "FGV · OAB 11º Exame · Questão 27"
  },

  {
    "id": "real-fgv-oab11-q28",
    "leiId": "constituicao-federal",
    "numero": "155",
    "ref": "CF/88 · Art. 155",
    "area": "Tributário",
    "q": "Com relação ao Imposto sobre a Propriedade de Veículos Automotores (IPVA), assinale a afirmativa correta.",
    "alts": [
      "É instituído pela União e repartido com o Estado em que tenha sido licenciado o veículo.",
      "É instituído pelo Estado e repartido com o Município em que tenha sido licenciado o veículo.",
      "É instituído pelo Estado em que tenha sido licenciado o veículo, que ficará com a integralidade do produto da arrecadação.",
      "É instituído pelo Município em que tenha sido licenciado o veículo, que ficará com a integralidade do produto da arrecadação."
    ],
    "certa": 1,
    "porque": "Compete aos Estados e ao Distrito Federal instituir o imposto sobre a propriedade de veículos automotores, pertencendo aos Municípios cinquenta por cento do produto da arrecadação do IPVA licenciado em seus territórios (CF/88 · Art. 155).",
    "origem": "real",
    "fonte": "FGV · OAB 11º Exame · Questão 28"
  },

  {
    "id": "real-fgv-oab11-q29",
    "leiId": "constituicao-federal",
    "numero": "240",
    "ref": "CF/88 · Art. 240",
    "area": "Administrativo",
    "q": "Determinada entidade de formação profissional, integrante dos chamados Serviços Sociais Autônomos (também conhecidos como “Sistema S”), foi, recentemente, questionada sobre a realização de uma compra sem prévia licitação. Assinale a alternativa que indica a razão do questionamento.",
    "alts": [
      "Tais entidades, vinculadas aos chamados serviços sociais autônomos, integram a Administração Pública.",
      "Tais entidades, apesar de não integrarem a Administração Pública, são dotadas de personalidade jurídica de direito público.",
      "Tais entidades desempenham, por concessão, serviço público de interesse coletivo.",
      "Tais entidades são custeadas, em parte, com contribuições compulsórias cobradas sobre a folha de salários."
    ],
    "certa": 3,
    "porque": "Ficam ressalvadas as contribuições compulsórias dos empregadores sobre a folha de salários destinadas às entidades privadas de serviço social e de formação profissional vinculadas ao sistema sindical, o que explica o questionamento sobre compras sem licitação dessas entidades custeadas com tais contribuições (CF/88 · Art. 240).",
    "origem": "real",
    "fonte": "FGV · OAB 11º Exame · Questão 29"
  },

  {
    "id": "real-fgv-oab11-q33",
    "leiId": "constituicao-federal",
    "numero": "37",
    "ref": "CF/88 · Art. 37",
    "area": "Administrativo",
    "q": "Um empregado público de uma sociedade de economia mista ajuizou uma ação para garantir o recebimento de valores acima do teto remuneratório constitucional, que tem como limite máximo os subsídios pagos aos Ministros do STF. Nesse caso, é correto afirmar que",
    "alts": [
      "o empregado tem direito a receber acima do teto, pois somente a administração pública direta está sujeita à referida limitação.",
      "o empregado não tem direito a receber acima do teto, pois toda a administração direta e indireta está sujeita à referida limitação.",
      "o empregado tem direito a receber acima do teto, pois somente a administração pública direta e as autarquias estão sujeitas à referida limitação.",
      "o empregado pode receber acima do teto, caso a sociedade de economia mista não receba recursos de nenhum ente federativo para despesas de pessoal ou de custeio em geral."
    ],
    "certa": 3,
    "porque": "O teto remuneratório aplica-se às empresas públicas e às sociedades de economia mista, e suas subsidiárias, que receberem recursos da União, dos Estados, do Distrito Federal ou dos Municípios para pagamento de despesas de pessoal ou de custeio em geral; sem esse recebimento, o empregado pode receber acima do teto (CF/88 · Art. 37).",
    "origem": "real",
    "fonte": "FGV · OAB 11º Exame · Questão 33"
  },

  {
    "id": "real-fgv-oab11-q34",
    "leiId": "licitacoes",
    "numero": "124",
    "ref": "Lei 14.133/2021 · Art. 124",
    "area": "Administrativo",
    "q": "Determinada construtora sagra-se vencedora numa licitação para a reforma do hall de acesso de uma autarquia estadual. O contrato foi assinado no dia 30 de abril, com duração até 30 de outubro daquele mesmo ano. Iniciada a execução do contrato, a Administração constata a necessidade de alteração no projeto original, a fim de incluir uma rampa de acesso para deficientes físicos. Com base na hipótese sugerida, assinale a afirmativa correta.",
    "alts": [
      "A alteração do projeto, pela Administração, autoriza a recomposição do equilíbrio econômico-financeiro, mas não a prorrogação do prazo de entrega da obra.",
      "A alteração do projeto, pela Administração, autoriza a recomposição do equilíbrio econômico-financeiro e também a prorrogação do prazo de entrega da obra.",
      "Os concorrentes que perderam a licitação podem questionar a validade da alteração, exigindo a realização de novo procedimento licitatório para a totalidade da obra.",
      "Os concorrentes que perderam a licitação podem questionar a validade da alteração, exigindo a realização de novo procedimento licitatório para a construção da rampa de acesso para deficientes físicos."
    ],
    "certa": 1,
    "porque": "Os contratos administrativos podem ser alterados unilateralmente pela Administração quando houver modificação do projeto ou das especificações para melhor adequação técnica, com restabelecimento do equilíbrio econômico-financeiro e ajuste do prazo de execução quando a alteração o exigir (Lei 14.133/2021 · Art. 124).",
    "origem": "real",
    "fonte": "FGV · OAB 11º Exame · Questão 34"
  },

  {
    "id": "real-fgv-oab11-q37",
    "leiId": "codigo-civil",
    "numero": "436",
    "ref": "CC · Art. 436",
    "area": "Civil",
    "q": "Visando ampliar sua linha de comércio, Mac Geral & Companhia adquiriu de AC Industrial S.A. mil unidades do equipamento destinado à fabricação de churros. Dentre as cláusulas contratuais firmadas pelas partes, fez-se inserir a obrigação de Mac Geral & Companhia realizar o transporte dos equipamentos, exclusivamente e ao preço de R$100,00 por equipamento, por meio de Rota Transportes Ltda., pessoa estranha ao instrumento contratual assinado. Com relação aos contratos civis, assinale a afirmativa incorreta.",
    "alts": [
      "AC Industrial S.A. poderá exigir de Mac Geral & Companhia o cumprimento da obrigação firmada em favor de Rota Transportes Ltda.",
      "Ao exigir o cumprimento da obrigação, Rota Transportes Ltda. deverá efetuar o transporte ao preço previamente ajustado pelas partes contratantes.",
      "Somente Rota Transportes Ltda. poderá exigir o cumprimento da obrigação.",
      "AC Industrial S/A poderá reservar-se o direito de substituir Rota Transportes Ltda., independentemente de sua anuência ou de Mac Geral & Companhia."
    ],
    "certa": 2,
    "porque": "Na estipulação em favor de terceiro, tanto o estipulante como o terceiro podem exigir o cumprimento da obrigação, de modo que é incorreto dizer que somente o terceiro beneficiário pode exigi-la (CC · Art. 436).",
    "origem": "real",
    "fonte": "FGV · OAB 11º Exame · Questão 37"
  },

  {
    "id": "real-fgv-oab11-q38",
    "leiId": "codigo-civil",
    "numero": "869",
    "ref": "CC · Art. 869",
    "area": "Civil",
    "q": "Diante de chuva forte e inesperada, Márcio constatou a inundação parcial da residência de sua vizinha Bianca, fato este que o levou a contratar serviços de chaveiro, bombeamento d’água e vigilância, de modo a evitar maiores prejuízos materiais até a chegada de Bianca. Utilizando-se do quadro fático fornecido pelo enunciado, assinale a afirmativa correta.",
    "alts": [
      "A falta de autorização expressa de Bianca a Márcio para a prática dos atos de preservação dos bens autoriza aquela a exigir reparação civil deste.",
      "Bianca não estará obrigada a adimplir os serviços contratados por Márcio, cabendo a este a quitação dos contratados.",
      "Se Márcio se fizer substituir por terceiro até a chegada de Bianca, promoverá a cessação de sua responsabilidade transferindo-a ao terceiro substituto.",
      "Os atos de solidariedade e espontaneidade de Márcio na proteção dos bens de Bianca são capazes de gerar a responsabilidade desta em reembolsar as despesas necessárias efetivadas, acrescidas de juros legais."
    ],
    "certa": 3,
    "porque": "Se o negócio for utilmente administrado, cumpre ao dono reembolsar ao gestor as despesas necessárias ou úteis que houver feito, com os juros legais desde o desembolso (CC · Art. 869).",
    "origem": "real",
    "fonte": "FGV · OAB 11º Exame · Questão 38"
  },

  {
    "id": "real-fgv-oab11-q39",
    "leiId": "codigo-civil",
    "numero": "818",
    "ref": "CC · Art. 818",
    "area": "Civil",
    "q": "A Lanchonete Mirim celebrou contrato de fornecimento de bebidas com a Distribuidora Céu Azul, ficando ajustada a entrega mensal de 200 latas de refrigerante, com pagamento em 30 dias após a entrega. Para tanto, Luciana, mãe de uma das sócias da lanchonete, sem o conhecimento das sócias da sociedade e de seu marido, celebrou contrato de fiança, por prazo indeterminado, com a distribuidora, a fim de garantir o cumprimento das obrigações assumidas pela lanchonete. Diante desse quadro, assinale a afirmativa correta.",
    "alts": [
      "Luciana não carece da autorização do cônjuge para celebrar o contrato de fiança com a sociedade Céu Azul, qualquer que seja o regime de bens.",
      "Pode-se estipular a fiança, ainda que sem o consentimento do devedor ou mesmo contra a sua vontade, sendo sempre por escrito e não se admitindo interpretação extensiva.",
      "Em caso de dação em pagamento, se a distribuidora vier a perder, por evicção, o bem dado pela lanchonete para pagar o débito, remanesce a obrigação do fiador.",
      "Luciana não poderá se exonerar, quando lhe convier, da fiança que tiver assinado, ficando obrigada por todos os efeitos da fiança até a extinção do contrato de fornecimento de bebidas."
    ],
    "certa": 1,
    "porque": "Pode-se estipular a fiança ainda que sem consentimento do devedor ou mesmo contra a sua vontade, sempre por escrito e sem interpretação extensiva (CC · Art. 818).",
    "origem": "real",
    "fonte": "FGV · OAB 11º Exame · Questão 39"
  },

  {
    "id": "real-fgv-oab11-q40",
    "leiId": "codigo-civil",
    "numero": "1653",
    "ref": "CC · Art. 1.653",
    "area": "Civil",
    "q": "A escritura pública, lavrada em notas de tabelião, é documento dotado de fé pública, notadamente no que tange ao fato de o ato de declaração ter sido praticado na presença do tabelião e ter sido feita sua regular anotação em assentos próprios, o que não importa na veracidade quanto ao conteúdo declarado. A respeito desse tema, assinale a afirmativa correta.",
    "alts": [
      "Aos cônjuges ou à entidade familiar é vedado destinar parte do seu patrimônio para instituir bem de família por escritura pública, cuja forma legal exige testamento.",
      "A escritura pública é essencial para a validade do pacto antenupcial, devendo ser declarado nulo se não atender à forma exigida por lei.",
      "A partilha amigável entre herdeiros capazes será feita por termo nos autos do inventário ou por escritura pública, não se admitindo escrito particular, ainda que homologado pelo Juiz.",
      "A doação será realizada por meio de escritura pública ou instrumento particular, não tendo validade a doação verbal, tendo em vista ser expressamente vedada pela norma."
    ],
    "certa": 1,
    "porque": "É nulo o pacto antenupcial se não for feito por escritura pública, forma essencial à sua validade (CC · Art. 1.653).",
    "origem": "real",
    "fonte": "FGV · OAB 11º Exame · Questão 40"
  },

  {
    "id": "real-fgv-oab11-q41",
    "leiId": "codigo-civil",
    "numero": "215",
    "ref": "CC · Art. 215",
    "area": "Civil",
    "q": "O legislador estabeleceu que, salvo se o negócio jurídico impuser forma especial, o fato jurídico poderá ser provado por meio de testemunhas, perícia, confissão, documento e presunção. Partindo do tema meios de provas, e tendo o Código Civil como aporte, assinale a afirmativa correta.",
    "alts": [
      "Na escritura pública admite-se que, caso o comparecente não saiba escrever, outra pessoa capaz e a seu rogo poderá assiná-la.",
      "A confissão é revogável mesmo que não decorra de coação e é anulável se resultante de erro de fato.",
      "A prova exclusivamente testemunhal é admitida, sem exceção, qualquer que seja o valor do negócio jurídico.",
      "A confissão é pessoal e, portanto, não se admite seja feita por um representante, ainda que respeitados os limites em que este possa vincular o representado."
    ],
    "certa": 0,
    "porque": "Na escritura pública, se algum comparecente não souber ou não puder escrever, outra pessoa capaz assinará por ele, a seu rogo (CC · Art. 215).",
    "origem": "real",
    "fonte": "FGV · OAB 11º Exame · Questão 41"
  },

  {
    "id": "real-fgv-oab11-q42",
    "leiId": "codigo-civil",
    "numero": "1699",
    "ref": "CC · Art. 1.699",
    "area": "Civil",
    "q": "Fernanda, mãe da menor Joana, celebrou um acordo na presença do Juiz de Direito para que Arnaldo, pai de Joana, pague, mensalmente, 20% (vinte por cento) de 01 (um) salário mínimo a título de alimentos para a menor. O Juiz homologou por sentença tal acordo, apesar de a necessidade de Joana ser maior do que a verba fixada, pois não existiam condições materiais para a majoração da pensão em face das possibilidades do devedor. Após um mês, Fernanda tomou conhecimento que Arnaldo trocou seu emprego por outro com salário maior e procurou seu advogado para saber da possibilidade de rever o valor dos alimentos fixados em sentença transitada em julgado. Analisando o caso concreto, assinale a afirmativa correta.",
    "alts": [
      "Não é possível rever o valor dos alimentos fixados, pois o mesmo já foi decidido em sentença com trânsito em julgado formal.",
      "Não é possível rever o valor dos alimentos fixados, pois o mesmo é fruto de acordo celebrado entre as partes e homologado por juiz de direito.",
      "É possível rever o valor dos alimentos, pois no caso concreto houve mudança do binômio “necessidade x possibilidade”.",
      "É possível rever o valor dos alimentos, pois o acordo celebrado entre as partes e homologado pelo juiz de direito está abaixo do limite mínimo de 30% (trinta por cento) de 01 (um) salário mínimo, fixado em lei, como mínimo indispensável que uma pessoa deve receber de alimentos."
    ],
    "certa": 2,
    "porque": "Se, fixados os alimentos, sobrevier mudança na situação financeira de quem os supre ou na de quem os recebe, pode o interessado reclamar ao juiz a exoneração, redução ou majoração do encargo (CC · Art. 1.699).",
    "origem": "real",
    "fonte": "FGV · OAB 11º Exame · Questão 42"
  },

  {
    "id": "real-fgv-oab11-q43",
    "leiId": "codigo-civil",
    "numero": "187",
    "ref": "CC · Art. 187",
    "area": "Civil",
    "q": "Pedro, engenheiro elétrico, mora na cidade do Rio de Janeiro e trabalha na Concessionária Iluminação S.A.. Ele é viúvo e pai de Bruno, de sete anos de idade, que estuda no colégio particular Amarelinho. Há três meses, Pedro celebrou contrato de financiamento para aquisição de um veículo importado, o que comprometeu bastante seu orçamento e, a partir de então, deixou de arcar com o pagamento das mensalidades escolares de Bruno. Por razões de trabalho, Pedro será transferido para uma cidade serrana, no interior do Estado e solicitou ao estabelecimento de ensino o histórico escolar de seu filho, a fim de transferi-lo para outra escola. Contudo, teve seu pedido negado pelo Colégio Amarelinho, sendo a negativa justificada pelo colégio como consequência da sua inadimplência com o pagamento das mensalidades escolares. Para surpresa de Pedro, na mesma semana da negativa, é informado pela diretora do Colégio Amarelinho que seu filho não mais participaria das atividades recreativas diuturnas do colégio, enquanto Pedro não quitar o débito das mensalidades vencidas e não pagas. Com base no caso narrado, assinale a afirmativa correta.",
    "alts": [
      "O Colégio Amarelinho atua no exercício regular do seu direito de cobrança e, portanto, não age com abuso de direito ao reter o histórico escolar de Bruno, haja vista a comprovada e imotivada inadimplência de Pedro.",
      "As condutas adotadas pelo Colégio Amarelinho configuram abuso de direito, pois são eticamente reprováveis, mas não configuram atos ilícitos indenizáveis.",
      "Tanto a retenção do histórico escolar de Bruno, quanto a negativa de participação do aluno nas atividades recreativas do colégio, configuram atos ilícitos objetivos e abusivos, independente da necessidade de provar a intenção dolosa ou culposa na conduta adotada pela diretora do Colégio Amarelinho.",
      "Para existir obrigação de indenizar do Colégio Amarelinho, com fundamento no abuso de direito, é imprescindível a presença de dolo ou culpa, requisito necessário para caracterizar o comportamento abusivo e o ilícito indenizável."
    ],
    "certa": 2,
    "porque": "Também comete ato ilícito o titular de um direito que, ao exercê-lo, excede manifestamente os limites impostos pelo seu fim econômico ou social, pela boa-fé ou pelos bons costumes, abuso que não exige prova de dolo ou culpa (CC · Art. 187).",
    "origem": "real",
    "fonte": "FGV · OAB 11º Exame · Questão 43"
  },

  {
    "id": "real-fgv-oab11-q44",
    "leiId": "eca",
    "numero": "99",
    "ref": "ECA · Art. 99",
    "area": "Infância",
    "q": "A interpretação e aplicação da Lei n. 8.069/90 (Estatuto da Criança e do Adolescente – ECA) deve perseguir os objetivos de proteção integral e prioritária dos direitos das crianças e dos adolescentes, que deles são titulares. Sobre o tema, assinale a afirmativa correta.",
    "alts": [
      "A aplicação das medidas específicas de proteção previstas pelo ECA pode se dar cumulativamente, devendo a autoridade competente escolher a mais adequada diante das necessidades específicas do destinatário.",
      "Se Joana, que tem 09 anos, tiver seus direitos violados por ação ou omissão do Estado, serão cabíveis as medidas específicas de proteção previstas pelo ECA que, dependendo das circunstâncias, não deverão ser aplicadas ao mesmo tempo.",
      "Se Júlio, que tem 09 anos, tiver seus direitos violados por abuso ou omissão dos pais, não serão aplicáveis as medidas específicas de proteção, mas, sim, medidas destinadas aos pais ou responsável, previstas pelo ECA.",
      "As medidas específicas de proteção previstas pelo ECA devem ser aplicadas de modo a afastar uma intervenção precoce, efetuada logo que a situação de perigo seja conhecida, sob pena de responsabilidade primária e solidária do poder público."
    ],
    "certa": 0,
    "porque": "As medidas específicas de proteção podem ser aplicadas isolada ou cumulativamente, bem como substituídas a qualquer tempo, conforme as necessidades da criança ou do adolescente (ECA · Art. 99).",
    "origem": "real",
    "fonte": "FGV · OAB 11º Exame · Questão 44"
  },

  {
    "id": "real-fgv-oab11-q45",
    "leiId": "eca",
    "numero": "198",
    "ref": "ECA · Art. 198",
    "area": "Infância",
    "q": "No que se refere aos procedimentos afetos à Justiça da Infância e da Juventude, inclusive os relativos à execução das medidas socioeducativas, assinale a afirmativa correta.",
    "alts": [
      "Será adotado o sistema recursal do Código de Processo Civil.",
      "Em todos os recursos, salvo nos embargos de declaração, o prazo para o Ministério Público e para a defesa será sempre de 30 (trinta) dias.",
      "É exigido o preparo para a interposição dos recursos.",
      "Os recursos não terão preferência de julgamento, nem dispensarão revisor."
    ],
    "certa": 0,
    "porque": "Nos procedimentos afetos à Justiça da Infância e da Juventude, inclusive os relativos à execução das medidas socioeducativas, adota-se o sistema recursal do Código de Processo Civil, com as adaptações previstas (ECA · Art. 198).",
    "origem": "real",
    "fonte": "FGV · OAB 11º Exame · Questão 45"
  },

  {
    "id": "real-fgv-oab11-q46",
    "leiId": "cdc",
    "numero": "18",
    "ref": "CDC · Art. 18",
    "area": "Consumidor",
    "q": "O Mercado A comercializa o produto desinfetante W, fabricado por “W.Industrial”. O proprietário do Mercado B, que adquiriu tal produto para uso na higienização das partes comuns das suas instalaçãoes, verifica que o volume contido no frasco está em desacordo com as informações do rótulo do produto. Em razão disso, o Mercado B propõe ação judicial em face do Mercado A, invocando a Lei n. 8.078/90 (CDC), arguindo vícios decorrentes de tal disparidade. O Mercado A, em defesa, apontou que se tratava de responsabilidade do fabricante e requereu a extinção do processo. A respeito do caso sugerido, assinale a alternativa correta.",
    "alts": [
      "O processo merece ser extinto por ilegitimidade passiva.",
      "O caso versa sobre fato do produto, logo a responsabilidade do réu é subsidiária.",
      "O processo deve ser extinto, pois o autor não se enquadra na condição de consumidor.",
      "Trata-se de vício do produto, logo o réu e o fabricante são solidariamente responsáveis."
    ],
    "certa": 3,
    "porque": "Os fornecedores de produtos de consumo duráveis ou não duráveis respondem solidariamente pelos vícios de qualidade ou quantidade que os tornem impróprios ou inadequados ao consumo ou lhes diminuam o valor, como a disparidade entre o volume do frasco e o rótulo (CDC · Art. 18).",
    "origem": "real",
    "fonte": "FGV · OAB 11º Exame · Questão 46"
  },

  {
    "id": "real-fgv-oab11-q47",
    "leiId": "cdc",
    "numero": "14",
    "ref": "CDC · Art. 14",
    "area": "Consumidor",
    "q": "Carla ajuizou ação de indenização por danos materiais, morais e estéticos em face do dentista Pedro, lastreada em prova pericial que constatou falha, durante um tratamento de canal, na prestação do serviço odontológico. O referido laudo comprovou a inadequação da terapia dentária adotada, o que resultou na necessidade de extração de três dentes da paciente, sendo que na execução da extração ocorreu fratura da mandíbula de Carla, o que gerou redução óssea e sequelas permanentes, que incluíram assimetria facial. Com base no caso concreto, à luz do Código de Defesa do Consumidor, assinale a afirmativa correta.",
    "alts": [
      "O dentista Pedro responderá objetivamente pelos danos causados à paciente Carla, em razão do comprovado fato do serviço, no prazo prescricional de cinco anos.",
      "Haverá responsabilidade de Pedro, independentemente de dolo ou culpa, diante da constatação do vício do serviço, no prazo decadencial de noventa dias.",
      "A obrigação de indenizar por parte de Pedro é subjetiva e fica condicionada à comprovação de dolo ou culpa.",
      "Inexiste relação de consumo no caso em questão, pois é uma relação privada, que encerra obrigação de meio pelo profissional liberal, aplicando-se o Código Civil."
    ],
    "certa": 2,
    "porque": "A responsabilidade pessoal dos profissionais liberais, como o dentista, será apurada mediante a verificação de culpa, diferentemente da responsabilidade objetiva dos demais fornecedores de serviços (CDC · Art. 14).",
    "origem": "real",
    "fonte": "FGV · OAB 11º Exame · Questão 47"
  },

  {
    "id": "real-fgv-oab11-q48",
    "leiId": "sociedades-anonimas",
    "numero": "172",
    "ref": "Lei 6.404/1976 · Art. 172",
    "area": "Empresarial",
    "q": "A respeito do capital autorizado, assinale a afirmativa correta.",
    "alts": [
      "O estatuto pode prever os casos ou as condições em que os acionistas não terão direito de preferência para subscrição.",
      "A autorização para aumento do capital social pode ser conferida à diretoria da companhia, que pode ser competente para deliberar sobre as emissões.",
      "O estatuto pode prever a emissão de partes beneficiárias ou bônus de subscrição, dentro do limite do capital autorizado.",
      "Somente os estatutos de companhias fechadas podem conter autorização para aumento de capital social, independentemente de reforma estatutária."
    ],
    "certa": 0,
    "porque": "No capital autorizado, o estatuto da companhia aberta que contiver autorização para aumento do capital pode prever a emissão de ações, debêntures conversíveis ou bônus de subscrição sem direito de preferência para os antigos acionistas, nas hipóteses legais (Lei 6.404/1976 · Art. 172).",
    "origem": "real",
    "fonte": "FGV · OAB 11º Exame · Questão 48"
  },

  {
    "id": "real-fgv-oab11-q49",
    "leiId": "codigo-civil",
    "numero": "1094",
    "ref": "CC · Art. 1.094",
    "area": "Empresarial",
    "q": "Cinco pessoas naturais residentes no município X decidiram constituir uma sociedade cooperativa e procuraram uma advogada para a elaboração do estatuto social. Com base nas disposições para esta espécie societária previstas no Código Civil, é correto afirmar que",
    "alts": [
      "o estatuto deverá conter cláusula indicativa do valor do capital social, que será fixo durante toda a existência da sociedade.",
      "aplicam-se às cooperativas as disposições do Código Civil referentes às sociedades anônimas, na omissão da legislação especial.",
      "os sócios responderão sempre de forma solidária, ilimitada e subsidiária pelas obrigações sociais, por ser a cooperativa uma sociedade de pessoas.",
      "se a cooperativa possuir capital social, as quotas serão intransferíveis a terceiros estranhos à sociedade, ainda que por direito hereditário."
    ],
    "certa": 3,
    "porque": "São características da sociedade cooperativa, entre outras, a variabilidade ou dispensa do capital social e a intransferibilidade das quotas do capital a terceiros estranhos à sociedade, ainda que por herança (CC · Art. 1.094).",
    "origem": "real",
    "fonte": "FGV · OAB 11º Exame · Questão 49"
  },

  {
    "id": "real-fgv-oab11-q51",
    "leiId": "falencias",
    "numero": "43",
    "ref": "Lei 11.101/2005 · Art. 43",
    "area": "Empresarial",
    "q": "Uma sociedade empresária atuante no mercado imobiliário, com sede e principal estabelecimento na cidade de Pedro Afonso, obteve concessão de sua recuperação judicial. Diante da necessidade de alienação de bens do ativo permanente, não relacionados previamente no plano de recuperação, foi convocada assembleia geral de credores. A proposta de alienação foi aprovada em razão do voto decisivo da credora Tuntum Imperatriz Representações Ltda., cujo sócio majoritário tem participação de 25% no capital da sociedade recuperanda. Com base nas disposições da Lei n. 11.101/2005 (Lei de Falências e Recuperação Judicial de Empresas), assinale a afirmativa correta.",
    "alts": [
      "A decisão é nula de pleno direito, pois a pretensão de alienação de bens do ativo permanente, não relacionados no plano, enseja a convolação da recuperação judicial em falência.",
      "A autorização para a alienação de bens do ativo permanente, não relacionados no plano de recuperação judicial, é uma prerrogativa exclusiva do administrador judicial.",
      "O voto de Tuntum Imperatriz Representações Ltda. não poderia ter sido considerado para fins de verificação do quorum de instalação e de deliberação da assembleia geral.",
      "A decisão assemblear é anulável, pois a sociedade Tuntum Imperatriz Representações Ltda. como credora, não poderia ter participado da assembleia geral."
    ],
    "certa": 2,
    "porque": "Sociedades que tenham sócio ou acionista com participação superior a dez por cento do capital social do devedor podem participar da assembleia geral de credores sem direito a voto e não são consideradas para fins de verificação do quórum de instalação e de deliberação (Lei 11.101/2005 · Art. 43).",
    "origem": "real",
    "fonte": "FGV · OAB 11º Exame · Questão 51"
  },

  {
    "id": "real-fgv-oab11-q54",
    "leiId": "cpc",
    "numero": "229",
    "ref": "CPC · Art. 229",
    "area": "Processo",
    "q": "A respeito do fenômeno processual do litisconsórcio, que consiste na pluralidade de sujeitos ocupando um ou ambos os polos da relação jurídica para litigar em conjunto no mesmo processo, assinale a afirmativa correta.",
    "alts": [
      "Não constitui fundamento para a formação de litisconsórcio a ocorrência de afinidade de questões por um ponto em comum de fato ou de direito.",
      "O juiz poderá limitar o litisconsórcio necessário quanto ao número de litigantes quando este comprometer a rápida solução do litígio ou dificultar a defesa.",
      "Na sistemática dos Juizados Especiais Cíveis não se admitirá a formação de litisconsórcio como forma de prestigiar uma prestação jurisdicional mais célere e simplificada.",
      "Quando os litisconsortes tiverem diferentes procuradores, ser-lhes-ão contados em dobro os prazos para contestar, para recorrer e, de modo geral, para falar nos autos."
    ],
    "certa": 3,
    "porque": "Os litisconsortes que tiverem diferentes procuradores, de escritórios de advocacia distintos, têm prazos contados em dobro para todas as suas manifestações, ressalvados os processos em autos eletrônicos (CPC · Art. 229).",
    "origem": "real",
    "fonte": "FGV · OAB 11º Exame · Questão 54"
  },

  {
    "id": "real-fgv-oab11-q55",
    "leiId": "cpc",
    "numero": "774",
    "ref": "CPC · Art. 774",
    "area": "Processo",
    "q": "No processo de execução, cabe ao credor instruir a petição inicial com o título extrajudicial, com o demonstrativo do crédito atualizado, comprovando tratar-se de crédito líquido, e a prova de que se operou a condição ou termo, tornando-o exigível. Sobre a temática, assinale a afirmativa correta.",
    "alts": [
      "Na execução por quantia certa com devedor solvente, cabe ao executado indicar os bens a serem penhorados.",
      "A expropriação segue, necessariamente, a seguinte ordem legal: alienação em hasta pública, alienação por iniciativa particular e adjudicação em favor do exequente.",
      "O juiz pode determinar de ofício, e a qualquer momento, a intimação do executado para indicar bens passíveis de penhora.",
      "Se admite, no processo de execução, a citação pelo correio, por oficial de justiça e por edital."
    ],
    "certa": 2,
    "porque": "É dever do executado, quando intimado, indicar ao juiz quais são e onde estão os bens sujeitos à penhora e os respectivos valores, podendo o juiz determinar essa intimação (CPC · Art. 774).",
    "origem": "real",
    "fonte": "FGV · OAB 11º Exame · Questão 55"
  },

  {
    "id": "real-fgv-oab11-q57",
    "leiId": "cpc",
    "numero": "72",
    "ref": "CPC · Art. 72",
    "area": "Processo",
    "q": "“Toda pessoa que se acha no exercício dos seus direitos tem capacidade para estar em juízo”, estabelece o Código de Processo Civil, e os incapazes serão assistidos ou representados por seus pais, tutores ou curadores. A respeito do tema estão corretas as afirmativas a seguir, à exceção de uma. Assinale-a.",
    "alts": [
      "O curador especial, nomeado em caso de executado citado com hora certa revel, tem legitimidade para opor embargos à execução.",
      "Ao curador especial não se aplica o ônus da impugnação especificada dos fatos articulados pelo autor.",
      "O juiz dará curador especial ao réu revel citado por edital, mas não àquele citado com hora certa.",
      "O juiz dará curador especial ao incapaz, ainda que tenha representante legal, quando houver colisão de interesses entre este e o representado."
    ],
    "certa": 1,
    "porque": "O juiz nomeará curador especial ao réu preso revel, bem como ao réu revel citado por edital ou com hora certa, enquanto não for constituído advogado; por isso é a exceção incorreta negar curador ao citado com hora certa (CPC · Art. 72).",
    "origem": "real",
    "fonte": "FGV · OAB 11º Exame · Questão 57"
  },

  {
    "id": "real-fgv-oab11-q58",
    "leiId": "cpc",
    "numero": "56",
    "ref": "CPC · Art. 56",
    "area": "Processo",
    "q": "Os critérios relativos de fixação de competência podem ser alterados pela ocorrência de alguns fenômenos processuais. Uma das situações que pode levar à modificação da competência, quando fixada com base em critérios relativos, é a ocorrência da chamada continência. Assinale a continência. alternativa que descreve, corretamente,",
    "alts": [
      "Fenômeno que ocorre entre duas ou mais ações, quando lhes for comum o objeto ou a causa de pedir.",
      "Fenômeno que ocorre entre duas ou mais ações quando há identidade quanto às partes e à causa de pedir, mas o objeto de uma, por ser mais amplo, abrange o das outras.",
      "Fenômeno que ocorre entre duas ou mais ações quando há entre elas identidade de partes, de causa de pedir e de pedido e todas tramitam em diferentes juízos simultaneamente.",
      "Fenômeno que ocorre entre duas ou mais ações quando possuem pedidos que, somados, não ultrapassam o valor de sessenta salários mínimos."
    ],
    "certa": 1,
    "porque": "Dá-se a continência entre duas ou mais ações quando houver identidade quanto às partes e à causa de pedir, mas o pedido de uma, por ser mais amplo, abrange o das demais (CPC · Art. 56).",
    "origem": "real",
    "fonte": "FGV · OAB 11º Exame · Questão 58"
  },

  {
    "id": "real-fgv-oab11-q60",
    "leiId": "codigo-penal",
    "numero": "26",
    "ref": "CP · Art. 26",
    "area": "Penal",
    "q": "Para aferição da inimputabilidade por doença mental ou desenvolvimento mental incompleto ou retardado, assinale a alternativa que indica o critério adotado pelo Código Penal vigente.",
    "alts": [
      "Biológico.",
      "Psicológico.",
      "Psiquiátrico.",
      "Biopsicológico."
    ],
    "certa": 3,
    "porque": "É isento de pena o agente que, por doença mental ou desenvolvimento mental incompleto ou retardado, era, ao tempo da ação ou da omissão, inteiramente incapaz de entender o caráter ilícito do fato ou de determinar-se de acordo com esse entendimento, critério biopsicológico (CP · Art. 26).",
    "origem": "real",
    "fonte": "FGV · OAB 11º Exame · Questão 60"
  },

  {
    "id": "real-fgv-oab11-q61",
    "leiId": "execucao-penal",
    "numero": "183",
    "ref": "Lei 7.210/1984 · Art. 183",
    "area": "Penal",
    "q": "Helena, condenada a pena privativa de liberdade, sofre, no curso da execução da referida pena, superveniência de doença mental. Nesse caso, o juiz da execução, verificando que a enfermidade mental tem caráter permanente, deverá",
    "alts": [
      "aplicar o Art. 41, do CP, que assim dispõe, verbis: “ O condenado a quem sobrevém doença mental deve ser recolhido a hospital de custódia e tratamento psiquiátrico ou, à falta, a outro estabelecimento adequado.”",
      "aplicar o Art. 97, do CP, que assim dispõe, verbis: “ Se o agente for inimputável, o juiz determinará sua internação (Art. 26). Se, todavia, o fato previsto como crime for punível com detenção, poderá o juiz submetê-lo a tratamento ambulatorial.”",
      "aplicar o Art. 183 da LEP (Lei n. 7.210/84), que assim dispõe, verbis: “Quando, no curso da execução da pena privativa de liberdade, sobrevier doença mental ou perturbação da saúde mental, o Juiz, de Ofício, a requerimento do Ministério Público, da Defensoria Pública ou da autoridade administrativa, poderá determinar a substituição da pena por medida de segurança.”",
      "aplicar o Art. 108 da LEP (Lei n. 7.210/84), que assim dispõe, verbis: “O condenado a quem sobrevier doença mental será internado em Hospital de Custódia e Tratamento Psiquiátrico”."
    ],
    "certa": 2,
    "porque": "Quando, no curso da execução da pena privativa de liberdade, sobrevier doença mental ou perturbação da saúde mental, o juiz poderá determinar a substituição da pena por medida de segurança (Lei 7.210/1984 · Art. 183).",
    "origem": "real",
    "fonte": "FGV · OAB 11º Exame · Questão 61"
  },

  {
    "id": "real-fgv-oab11-q62",
    "leiId": "codigo-penal",
    "numero": "129",
    "ref": "CP · Art. 129",
    "area": "Penal",
    "q": "Débora estava em uma festa com seu namorado Eduardo e algumas amigas quando percebeu que Camila, colega de faculdade, insinuava-se para Eduardo. Cega de raiva, Débora esperou que Camila fosse ao banheiro e a seguiu. Chegando lá e percebendo que estavam sozinhas no recinto, Débora desferiu vários tapas no rosto de Camila, causando-lhe lesões corporais de natureza leve. Camila, por sua vez, atordoada com o acontecido, somente deu por si quando Débora já estava saindo do banheiro, vangloriando-se da surra dada. Neste momento, com ódio de sua algoz, Camila levanta-se do chão, agarra Débora pelos cabelos e a golpeia com uma tesourinha de unha que carregava na bolsa, causando-lhe lesões de natureza grave. Com relação à conduta de Camila, assinale a afirmativa correta.",
    "alts": [
      "Agiu em legítima defesa.",
      "Agiu em legítima defesa, mas deverá responder pelo excesso doloso.",
      "Ficará isenta de pena por inexigibilidade de conduta diversa.",
      "Praticou crime de lesão corporal de natureza grave, mas poderá ter a pena diminuída."
    ],
    "certa": 3,
    "porque": "Se o agente comete a lesão corporal impelido por motivo de relevante valor social ou moral ou sob o domínio de violenta emoção, logo em seguida a injusta provocação da vítima, o juiz pode reduzir a pena de um sexto a um terço (CP · Art. 129).",
    "origem": "real",
    "fonte": "FGV · OAB 11º Exame · Questão 62"
  },

  {
    "id": "real-fgv-oab11-q63",
    "leiId": "codigo-penal",
    "numero": "7",
    "ref": "CP · Art. 7º",
    "area": "Penal",
    "q": "No ano de 2005, Pierre, jovem francês residente na Bulgária, atentou contra a vida do então presidente do Brasil que, na ocasião, visitava o referido país. Devidamente processado, segundo as leis locais, Pierre foi absolvido. Considerando apenas os dados descritos, assinale a afirmativa correta.",
    "alts": [
      "Não é aplicável a lei penal brasileira, pois como Pierre foi absolvido no estrangeiro, não ficou satisfeita uma das exigências previstas à hipótese de extraterritorialidade condicionada.",
      "É aplicável a lei penal brasileira, pois o caso narrado traz hipótese de extraterritorialidade incondicionada, exigindo-se, apenas, que o fato não tenha sido alcançado por nenhuma causa extintiva de punibilidade no estrangeiro.",
      "É aplicável a lei penal brasileira, pois o caso narrado traz hipótese de extraterritorialidade incondicionada, sendo irrelevante o fato de ter sido o agente absolvido no estrangeiro.",
      "Não é aplicável a lei penal brasileira, pois como o agente é estrangeiro e a conduta foi praticada em território também estrangeiro, as exigências relativas à extraterritorialidade condicionada não foram satisfeitas."
    ],
    "certa": 2,
    "porque": "Ficam sujeitos à lei brasileira, embora cometidos no estrangeiro, os crimes contra a vida ou a liberdade do Presidente da República, hipótese de extraterritorialidade incondicionada em que é irrelevante a absolvição no estrangeiro (CP · Art. 7º).",
    "origem": "real",
    "fonte": "FGV · OAB 11º Exame · Questão 63"
  },

  {
    "id": "real-fgv-oab11-q64",
    "leiId": "codigo-penal",
    "numero": "30",
    "ref": "CP · Art. 30",
    "area": "Penal",
    "q": "Sofia decide matar sua mãe. Para tanto, pede ajuda a Lara, amiga de longa data, com quem debate a melhor maneira de executar o crime, o melhor horário, local etc. Após longas discussões de como poderia executar seu intento da forma mais eficiente possível, a fim de não deixar nenhuma pista, Sofia pede emprestado a Lara um facão. A amiga prontamente atende ao pedido. Sofia despede-se agradecendo a ajuda e diz que, se tudo correr conforme o planejado, executará o homicídio naquele mesmo dia e assim o faz. No entanto, apesar dos cuidados, tudo é descoberto pela polícia. A respeito do caso narrado e de acordo com a teoria restritiva da autoria, assinale a afirmativa correta.",
    "alts": [
      "Sofia é a autora do delito e deve responder por homicídio com a agravante de o crime ter sido praticado contra ascendente. Lara, por sua vez, é apenas partícipe do crime e deve responder por homicídio, sem a presença da circunstância agravante.",
      "Sofia e Lara devem ser consideradas coautoras do crime de homicídio, incidindo, para ambas, a circunstância agravante de ter sido, o crime, praticado contra ascendente.",
      "Sofia e Lara devem ser consideradas coautoras do crime de homicídio. Todavia, a agravante de ter sido, o crime, praticado contra ascendente somente incide em relação à Sofia.",
      "Sofia é a autora do delito e deve responder por homicídio com a agravante de ter sido, o crime, praticado contra ascendente. Lara, por sua vez, é apenas partícipe do crime, mas a agravante também lhe será aplicada."
    ],
    "certa": 0,
    "porque": "Não se comunicam as circunstâncias e as condições de caráter pessoal, salvo quando elementares do crime, de modo que a agravante de crime contra ascendente atinge Sofia, autora, e não Lara, partícipe (CP · Art. 30).",
    "origem": "real",
    "fonte": "FGV · OAB 11º Exame · Questão 64"
  },

  {
    "id": "real-fgv-oab11-q65",
    "leiId": "cpp",
    "numero": "481",
    "ref": "CPP · Art. 481",
    "area": "Penal",
    "q": "Quanto ao julgamento pelo Tribunal do Júri, assinale a afirmativa incorreta.",
    "alts": [
      "As partes não poderão fazer referência, em plenário, à decisão de pronúncia, às decisões posteriores que julgaram admissível a acusação ou à determinação do uso de algemas como argumento de autoridade que beneficiem ou prejudiquem o acusado.",
      "Durante o julgamento, não será permitida a leitura de documento ou a exibição de objeto que não tiver sido juntado aos autos com a antecedência mínima de três dias úteis, dando-se ciência à outra parte.",
      "Durante os debates em Plenário, os jurados poderão solicitar ao orador, por intermédio do juiz-presidente do Tribunal do Júri, que esclareça algum fato por ele alegado em sua tese.",
      "Se a verificação de qualquer fato, reconhecida como essencial para o julgamento da causa, não puder ser realizada imediatamente, o juiz-presidente determinará que o Conselho de Sentença se recolha à sala secreta, ordenando a realização das diligências entendidas necessárias."
    ],
    "certa": 3,
    "porque": "Se a verificação de qualquer fato, reconhecida como essencial para o julgamento da causa, não puder ser realizada imediatamente, o juiz presidente dissolverá o Conselho de Sentença e ordenará a realização das diligências entendidas necessárias, e não o recolhimento à sala secreta (CPP · Art. 481).",
    "origem": "real",
    "fonte": "FGV · OAB 11º Exame · Questão 65"
  },

  {
    "id": "real-fgv-oab11-q68",
    "leiId": "codigo-penal",
    "numero": "2",
    "ref": "CP · Art. 2º",
    "area": "Penal",
    "q": "A Lei n. 9.099/95 modificou a espécie de ação penal para os crimes de lesão corporal leve e culposa. De acordo com o Art. 88 da referida lei, tais delitos passaram a ser de ação penal pública condicionada à representação. Tratando-se de questão relativa à Lei Processual Penal no Tempo, assinale a alternativa que corretamente expõe a regra a ser aplicada para processos em curso que não haviam transitado em julgado quando da alteração legislativa.",
    "alts": [
      "Aplica-se a regra do Direito Penal de retroagir a lei, por ser norma mais benigna.",
      "Aplica-se a regra do Direito Processual de imediatidade, em que a lei é aplicada no momento em que entra em vigor, sem que se questione se mais gravosa ou não.",
      "Aplica-se a regra do Direito Penal de irretroatividade da lei, por ser norma mais gravosa.",
      "Aplica-se a regra do Direito Processual de imediatidade, em que a lei é aplicada no momento em que entra em vigor, devendo-se questionar se a novatio legis é mais gravosa ou não."
    ],
    "certa": 0,
    "porque": "A norma que torna a lesão corporal leve e culposa de ação penal pública condicionada à representação é mais benigna ao réu e, como lei posterior que favorece o agente, aplica-se aos fatos anteriores ainda não julgados definitivamente (CP · Art. 2º).",
    "origem": "real",
    "fonte": "FGV · OAB 11º Exame · Questão 68"
  },

  {
    "id": "real-fgv-oab11-q69",
    "leiId": "cpp",
    "numero": "1",
    "ref": "CPP · Art. 1º",
    "area": "Penal",
    "q": "Em um processo em que se apura a prática dos delitos de supressão de tributo e evasão de divisas, o Juiz Federal da 4ª Vara Federal Criminal de Arroizinho determina a expedição de carta rogatória para os Estados Unidos da América, a fim de que seja interrogado o réu Mário. Em cumprimento à carta, o tribunal americano realiza o interrogatório do réu e devolve o procedimento à Justiça Brasileira, a 4ª Vara Federal Criminal. O advogado de defesa de Mário, ao se deparar com o teor do ato praticado, requer que o mesmo seja declarado nulo, tendo em vista que não foram obedecidas as garantias processuais brasileiras para o réu. Exclusivamente sobre o ponto de vista da Lei Processual no Espaço, a alegação do advogado está correta?",
    "alts": [
      "Sim, pois no processo penal vigora o princípio da extraterritorialidade, já que as normas processuais brasileiras podem ser aplicadas fora do território nacional.",
      "Não, pois no processo penal vigora o princípio da territorialidade, já que as normas processuais brasileiras só se aplicam no território nacional.",
      "Sim, pois no processo penal vigora o princípio da territorialidade, já que as normas processuais brasileiras podem ser aplicadas em qualquer território.",
      "Não, pois no processo penal vigora o princípio da extraterritorialidade, já que as normas processuais brasileiras podem ser aplicas fora no território nacional."
    ],
    "certa": 1,
    "porque": "O processo penal reger-se-á, em todo o território brasileiro, pelo Código de Processo Penal, vigendo o princípio da territorialidade, sem impor as garantias processuais brasileiras a ato praticado por tribunal estrangeiro no cumprimento de carta rogatória (CPP · Art. 1º).",
    "origem": "real",
    "fonte": "FGV · OAB 11º Exame · Questão 69"
  },

  {
    "id": "real-fgv-oab11-q70",
    "leiId": "previdencia",
    "numero": "118",
    "ref": "Lei 8.213/1991 · Art. 118",
    "area": "Trabalho",
    "q": "Rodrigo foi admitido pela empresa Dona Confecções, a título de experiência, por 45 dias. No 35º dia após a admissão, Rodrigo foi vítima de um acidente do trabalho de média proporção, que o obrigou ao afastamento por 18 dias. De acordo com o entendimento do TST:",
    "alts": [
      "Rodrigo não poderá ser dispensado pois, em razão do acidente do trabalho, possui garantia no emprego, mesmo no caso de contrato a termo.",
      "O contrato poderá ser rompido porque foi realizado por prazo determinado, de forma que nenhum fator, por mais relevante que seja, poderá elastecê-lo.",
      "Rodrigo poderá ser desligado porque a natureza jurídica da ruptura não será resilição unilateral, mas caducidade contratual, que é outra modalidade de rompimento.",
      "Rodrigo não pode ter o contrato rompido no termo final, pois em razão do acidente do trabalho sofrido, terá garantia no emprego até 5 meses após o retorno, conforme Lei previdenciária."
    ],
    "certa": 0,
    "porque": "O segurado que sofreu acidente do trabalho tem garantida, pelo prazo mínimo de doze meses, a manutenção do seu contrato de trabalho na empresa após a cessação do auxílio-doença acidentário, garantia reconhecida também no contrato por prazo determinado (Lei 8.213/1991 · Art. 118).",
    "origem": "real",
    "fonte": "FGV · OAB 11º Exame · Questão 70"
  },

  {
    "id": "real-fgv-oab11-q71",
    "leiId": "clt",
    "numero": "428",
    "ref": "CLT · Art. 428",
    "area": "Trabalho",
    "q": "A empresa Gomes Sardinha Móveis Ltda. é procurada por um jovem portador de deficiência, que tem 30 anos, e deseja ser contratado como aprendiz de marceneiro. A empresa tem dúvida sobre a possibilidade legal dessa contratação. A partir do caso relatado, assinale a afirmativa correta.",
    "alts": [
      "Não se aplica a idade máxima ao aprendiz portador de deficiência, de modo que a contratação é possível.",
      "A idade máxima do aprendiz é de 24 anos, não havendo exceção, pelo que não é possível a contratação.",
      "Havendo autorização da Superintendência Regional do Trabalho, o jovem poderá ser contratado como aprendiz, haja vista sua situação especial.",
      "Não existe idade máxima para a contratação de aprendizes, daí porque, em qualquer hipótese, a admissão é possível."
    ],
    "certa": 0,
    "porque": "Para o aprendiz com deficiência, não se aplica a idade máxima de vinte e quatro anos prevista para o contrato de aprendizagem, sendo possível a contratação aos trinta anos (CLT · Art. 428).",
    "origem": "real",
    "fonte": "FGV · OAB 11º Exame · Questão 71"
  },

  {
    "id": "real-fgv-oab11-q72",
    "leiId": "clt",
    "numero": "462",
    "ref": "CLT · Art. 462",
    "area": "Trabalho",
    "q": "Paulo, motorista de ônibus, mantém contrato de trabalho com a empresa Transporte Seguro S/A, no qual há estipulação escrita de que o motorista envolvido em acidente de trânsito será descontado pelas avarias e prejuízos causados. Em um dia comum, Paulo ultrapassou o sinal vermelho e colidiu com veículo que vinha do outro lado do cruzamento. Não houve vítimas, mas os veículos ficaram impedidos de trafegar em razão das avarias e o coletivo foi multado por avanço de sinal. A empresa entendeu por bem descontar do salário de Paulo o conserto do ônibus, bem como as despesas com o conserto do veículo de passeio. Diante disso, assinale a afirmativa correta.",
    "alts": [
      "A empresa agiu de forma incorreta, pois não poderia descontar nada de Paulo, dado o princípio da intangibilidade salarial.",
      "A empresa agiu de forma incorreta, pois só poderia descontar um dos danos, pois todos os descontos acarretaram bis in idem.",
      "A empresa agiu corretamente, pois Paulo agiu com culpa e havia previsão contratual para tanto.",
      "A empresa agiu de forma incorreta, pois não houve dolo por parte do empregado e é dela o risco do negócio. Logo, o desconto é descabido."
    ],
    "certa": 2,
    "porque": "Em caso de dano causado pelo empregado, o desconto salarial será lícito desde que essa possibilidade tenha sido acordada ou na ocorrência de dolo do empregado; havendo previsão contratual e culpa no acidente, o desconto é correto (CLT · Art. 462).",
    "origem": "real",
    "fonte": "FGV · OAB 11º Exame · Questão 72"
  },

  {
    "id": "real-fgv-oab11-q73",
    "leiId": "estatuto-advocacia",
    "numero": "20",
    "ref": "EAOAB · Art. 20",
    "area": "Trabalho",
    "q": "Marco Aurélio é advogado empregado em um escritório de advocacia, com CTPS assinada, tendo acertado na contratação a dedicação exclusiva. Num determinado mês, Marco cumpriu jornada de 2ª a 6ª feira das 12:00 às 21:00 h com intervalo de uma hora para refeição. Com base no caso apresentado, assinale a afirmativa correta.",
    "alts": [
      "Não haverá pagamento de adicional noturno porque a jornada não ultrapassou as 22:00 h",
      "Marco tem direito ao adicional noturno de 25% sobre a jornada compreendida entre 20:00 e 21:00 h",
      "Marco tem direito a horas extra, sendo assim reputadas as que ultrapassam a 4ª hora diária, com acréscimo de 50%.",
      "Marco tem direito ao adicional noturno de 20% sobre a jornada compreendida entre 20:00 e 21:00 h"
    ],
    "certa": 1,
    "porque": "As horas trabalhadas pelo advogado empregado no período das vinte horas de um dia até as cinco horas do dia seguinte são remuneradas como noturnas, acrescidas do adicional de vinte e cinco por cento (EAOAB · Art. 20).",
    "origem": "real",
    "fonte": "FGV · OAB 11º Exame · Questão 73"
  },

  {
    "id": "real-fgv-oab11-q74",
    "leiId": "clt",
    "numero": "625-G",
    "ref": "CLT · Art. 625-G",
    "area": "Trabalho",
    "q": "Félix trabalhou na empresa Só Patinhas Pet Shop de 03.01.2011 a 15.06.2011, quando recebeu aviso prévio indenizado. Em 10.07.2013 procurou a comissão de conciliação prévia de sua categoria, reclamando contra a ausência de pagamento de algumas horas extras. A sessão foi designada para 20.07.2013, mas a empresa não compareceu. Munido de declaração neste sentido, Félix ajuizou reclamação trabalhista em 22.07.2013 postulando as referidas horas extraordinárias. Em defesa, a ré arguiu prescrição bienal. A partir dessa situação, assinale a afirmativa correta.",
    "alts": [
      "Ocorreu prescrição porque a ação foi ajuizada após dois anos do rompimento do contrato.",
      "Não se cogita de prescrição no caso apresentado, pois com o ajuizamento da demanda perante a Comissão de Conciliação Prévia, o prazo prescricional foi suspenso.",
      "Está prescrito porque o período do aviso prévio não é computado para a contagem de prescrição, pois foi indenizado, e a apresentação de demanda na Comissão de Conciliação Prévia não gera qualquer efeito.",
      "Não se cogita de prescrição no caso apresentado, pois com o ajuizamento da demanda perante a Comissão de Conciliação Prévia, o prazo foi interrompido."
    ],
    "certa": 1,
    "porque": "O prazo prescricional será suspenso a partir da provocação da Comissão de Conciliação Prévia, recomeçando a fluir, pelo que lhe resta, a partir da tentativa frustrada de conciliação ou do esgotamento do prazo legal (CLT · Art. 625-G).",
    "origem": "real",
    "fonte": "FGV · OAB 11º Exame · Questão 74"
  },

  {
    "id": "real-fgv-oab11-q75",
    "leiId": "clt",
    "numero": "481",
    "ref": "CLT · Art. 481",
    "area": "Trabalho",
    "q": "Bernardo é contratado a título de experiência para exercer a função de auxiliar de almoxarife, com prazo de 60 dias. Em seu contrato consta uma cláusula assecuratória do direito recíproco de rescisão. Quarenta dias depois do início do contrato, a empresa manifesta desejo de não mais permanecer com Bernardo em seus quadros. Diante disso, e considerando a legislação de regência, assinale a afirmativa correta.",
    "alts": [
      "Bernardo não terá direito a qualquer indenização por tratar-se de contrato de experiência, de modo que sabia que a qualquer momento poderia ter o pacto rompido.",
      "Bernardo terá direito de receber aviso prévio e sua integração para todos os fins, além dos proporcionais de 13º salário, férias acrescidas de 1/3, saque do FGTS e indenização de 40% sobre o FGTS.",
      "Bernardo receberá como indenização metade dos dias que faltavam para o término do contrato – 20 dias -, além dos proporcionais de 13º salário e férias acrescidas de 1/3. Poderá ainda sacar o FGTS, mas sem direito à indenização de 40%.",
      "A empresa será obrigada a ressarcir Bernardo dos prejuízos que a este deu causa, além de ser obrigada a pagar, pela metade, todos os direitos como se fosse uma dispensa sem justa causa – aviso prévio, 13º proporcional, férias proporcionais acrescidas de 1/3 e 20% sobre o FGTS."
    ],
    "certa": 1,
    "porque": "Aos contratos por prazo determinado que contiverem cláusula asseguratória do direito recíproco de rescisão antes de expirado o termo ajustado aplicam-se os princípios que regem a rescisão dos contratos por prazo indeterminado, com aviso prévio e verbas da dispensa sem justa causa (CLT · Art. 481).",
    "origem": "real",
    "fonte": "FGV · OAB 11º Exame · Questão 75"
  },

  {
    "id": "real-fgv-oab11-q76",
    "leiId": "clt",
    "numero": "732",
    "ref": "CLT · Art. 732",
    "area": "Trabalho",
    "q": "Um determinado trabalhador ajuizou uma reclamação trabalhista e, na data designada, faltou injustificadamente à audiência. Seu advogado requereu o desentranhamento dos documentos, no que foi atendido. Dois meses depois, apresentou a mesma reclamação, mas posteriormente resolve desistir dela em mesa de audiência, o que foi homologado pelo magistrado, sendo extinto o processo sem resolução do mérito. Caso queira ajuizar uma nova ação, o trabalhador",
    "alts": [
      "terá de aguardar o prazo de seis meses, pois contra ele será aplicada a pena de perempção.",
      "poderá ajuizar a nova ação de imediato, contanto que pague o valor de uma multa que será arbitrada pelo juiz.",
      "não precisará aguardar nenhum prazo para ajuizar nova ação.",
      "deverá aguardar seis meses para ajuizar ação contra aquele empregador, mas não para outros que porventura venha a ter."
    ],
    "certa": 2,
    "porque": "A perempção de seis meses atinge o reclamante que, por duas vezes seguidas, der causa ao arquivamento da reclamação; tendo faltado uma vez e desistido da segunda ação, não precisa aguardar prazo para ajuizar nova ação (CLT · Art. 732).",
    "origem": "real",
    "fonte": "FGV · OAB 11º Exame · Questão 76"
  },

  {
    "id": "real-fgv-oab11-q77",
    "leiId": "clt",
    "numero": "818",
    "ref": "CLT · Art. 818",
    "area": "Trabalho",
    "q": "Após trabalhar como empregado durante 6 meses, Paulo ajuizou reclamação trabalhista em face de sua exempregadora, a empresa Alfa Beta Ltda., pretendendo horas extras, nulidade do pedido de demissão por coação, além de adicional de insalubridade. Na primeira audiência o feito foi contestado, negando a ré o trabalho extraordinário, a coação e a atividade insalubre. Foram juntados controles de ponto e carta de próprio punho de Paulo pedindo demissão, documentos estes que foram impugnados pelo autor. Não foi produzida a prova técnica (perícia). Para a audiência de prosseguimento, as partes estavam intimadas pessoalmente para depoimentos pessoais, sob pena de confissão, mas não compareceram, estando presentes apenas os advogados. Declarando as partes que não têm outras provas a produzir, o Juiz encerrou a fase de instrução, seguindo o processo concluso para sentença. Com base nestas considerações, analise a distribuição do ônus da prova e assinale a afirmativa correta.",
    "alts": [
      "A ausência das partes gera a confissão ficta recíproca, devendo ser aplicada a regra de que para os fatos constitutivos cabe o ônus da prova ao autor, e para os extintivos, modificativos e impeditivos, o ônus será do réu. Assim, todos os pedidos deverão ser julgados improcedentes.",
      "Não há confissão em razão da presença dos advogados. Mas não havendo outras provas, os pedidos deverão ser julgados improcedentes.",
      "Em razão da confissão, presumem-se verdadeiros os fatos alegados. Tal aliado ao princípio da proteção ao hipossuficiente leva à presunção de que Paulo foi coagido a pedir demissão, trabalhava extraordinariamente e faz jus ao adicional de insalubridade. Logo, os pedidos procedem.",
      "Em razão da confissão, os pedidos de horas extras e nulidade do pedido de demissão procedem. Porém, improcede o de adicional de insalubridade, pois necessária a prova pericial para configurar o grau de insalubridade. Logo, este pleito improcede."
    ],
    "certa": 0,
    "porque": "O ônus da prova incumbe ao reclamante quanto ao fato constitutivo de seu direito e ao reclamado quanto à existência de fato impeditivo, modificativo ou extintivo do direito do reclamante, regra que decide diante da confissão ficta recíproca das partes ausentes (CLT · Art. 818).",
    "origem": "real",
    "fonte": "FGV · OAB 11º Exame · Questão 77"
  },

  {
    "id": "real-fgv-oab11-q78",
    "leiId": "clt",
    "numero": "843",
    "ref": "CLT · Art. 843",
    "area": "Trabalho",
    "q": "Ícaro, piloto de avião, foi empregado da empresa VoeAlto Linhas Aéreas S/A de 12 de maio de 2010 a 20 de abril de 2012. Ao ser dispensado, deixou de receber parte de seus haveres trabalhistas da extinção, razão pela qual ajuizou reclamação trabalhista. A audiência foi designada para 10/10/2013. Porém, nessa data Ícaro estaria fora do país, já que necessitado de emprego e com a escassez do mercado nacional, empregou-se como piloto na China, onde reside, e não faz voos para o Brasil. Você é o advogado de Ícaro que, naturalmente, tem pressa em receber seus direitos sonegados. Assinale a alternativa que indica a medida legal a ser adotada para o mais rápido desenrolar do processo.",
    "alts": [
      "Deverá ser requerido o adiamento da audiência sem data posterior e, tão logo Ícaro informe quando poderá estar no Brasil, será requerido ao juiz a designação da realização da audiência.",
      "Como advogado de Ícaro você deverá ter procuração com poderes especiais para representá-lo e assisti-lo em audiência suprindo assim a ausência.",
      "Tendo em vista tratar-se de motivo relevante, e estar devidamente comprovado, Ícaro poderá fazer-se representar por outro empregado de mesma profissão ou por seu sindicato de classe.",
      "Tendo em vista tratar-se de motivo poderoso, e estar devidamente comprovado, Ícaro poderá fazer-se representar por membro de sua família ou outro empregado da mesma empresa empregadora."
    ],
    "certa": 2,
    "porque": "Se por doença ou qualquer outro motivo ponderoso, devidamente comprovado, não for possível ao empregado comparecer pessoalmente à audiência, poderá fazer-se representar por outro empregado que pertença à mesma profissão ou pelo seu sindicato (CLT · Art. 843).",
    "origem": "real",
    "fonte": "FGV · OAB 11º Exame · Questão 78"
  },

  {
    "id": "real-fgv-oab11-q79",
    "leiId": "clt",
    "numero": "856",
    "ref": "CLT · Art. 856",
    "area": "Trabalho",
    "q": "Tendo em vista a proximidade de realização de grande evento na área de esportes, a cidade de Tribobó do Oeste decidiu reformar seu estádio de futebol. Para tanto, após licitação, contratou a empresa Alfa Ltda. para executar a reforma no prazo de um ano. Faltando dois meses para a conclusão da obra e a realização do mega evento, os operários entraram em greve paralisando os trabalhos integralmente. Diante destes fatos, assinale a afirmativa que se coaduna com a legitimidade ativa para instauração do dissídio coletivo.",
    "alts": [
      "Tanto a empresa Alfa Ltda. como o Sindicato da categoria dos empregados poderá instaurar a instância, sendo o ato privativo das partes litigantes.",
      "Apenas o Sindicado dos Empregados poderá requerer a instauração do dissídio coletivo, já que se trata do sujeito ativo no caso de greve, sendo a empresa Alfa ré no processo.",
      "Por haver interesse público a legitimidade ativa é exclusiva da empresa e do sindicato, bem como do Ministério Público do Trabalho, em caráter excepcional.",
      "O dissídio poderá ser instaurado pelas partes por representação escrita ao Presidente do Tribunal; bem como por iniciativa do próprio Presidente e, ainda, por requerimento do Ministério Público do Trabalho."
    ],
    "certa": 3,
    "porque": "A instância do dissídio coletivo será instaurada mediante representação escrita ao Presidente do Tribunal, podendo também ser instaurada por iniciativa do presidente ou a requerimento da Procuradoria da Justiça do Trabalho sempre que ocorrer suspensão do trabalho (CLT · Art. 856).",
    "origem": "real",
    "fonte": "FGV · OAB 11º Exame · Questão 79"
  },

  {
    "id": "real-fgv-oab11-q80",
    "leiId": "clt",
    "numero": "872",
    "ref": "CLT · Art. 872",
    "area": "Trabalho",
    "q": "No acordo coletivo em vigor firmado pela empresa Pluma Comércio de Óculos Ltda. existe uma cláusula na qual os seus empregados podem adquirir as mercadorias lá produzidas a preço de custo. Emerson, empregado desta firma, pretendia comprar um par de óculos, mas o empregador exigiu que ele pagasse também o valor da margem mínima de lucro do comércio local. Diante do ocorrido, assinale a alternativa que contempla a ação que, de acordo com a CLT, deverá ser ajuizada por Emerson para fazer prevalecer o seu direito.",
    "alts": [
      "Execução de Título Extrajudicial.",
      "Mandado de Segurança.",
      "Ação de Cumprimento.",
      "Ação Monitória."
    ],
    "certa": 2,
    "porque": "Celebrado o acordo coletivo ou transitada em julgado a decisão normativa, segue-se o seu cumprimento, podendo os empregados apresentar reclamação para fazer valer o direito nela assegurado, a ação de cumprimento (CLT · Art. 872).",
    "origem": "real",
    "fonte": "FGV · OAB 11º Exame · Questão 80"
  },
];
