// Questões REAIS de prova oficial pública — LOTE 9 (2027-01-02):
// FGV, Exame de Ordem Unificado OAB 22º (XXII, 02/04/2017),
// 1ª fase, Tipo 1 (Branca).
// Caderno e gabaritos preliminares oficiais (s.oab.org.br):
// 22 caderno Tipo 1
// https://s.oab.org.br/arquivos/2019/10/3e984dd8-feb0-43f3-9002-d21b5c0b6aac.pdf
// 22 gabaritos preliminares
// https://s.oab.org.br/arquivos/2019/10/4504fcdc-ee9d-4d99-8860-118e3bb22c0d.pdf
// Hashes SHA-256 conferidos na coleta:
// 22 caderno  e0eaa59c15289cc5a83c2f88221502a45250cd59c5cfb37be1c3239b4f7c0e80
// 22 gabarito 1d59a8d095a649912ec53c33e544382ba60d92c9ffaf01a7f3c4cc3b6675a44e
// Nota sobre o gabarito: o gabarito usado é o preliminar
// oficial; não foi localizado gabarito definitivo separado
// nem comunicado oficial do XXII Exame no s.oab.org.br, e
// nenhuma retificação foi localizada. A ausência de
// anulações foi conferida em fonte secundária (Lauda OAB,
// questões anuladas por exame; histórico do Prova da
// Ordem), que registra nenhuma questão anulada no XXII.
// Por isso as letras são as do gabarito preliminar, sem
// rotulá-lo de definitivo. "certa" é o índice da letra do
// gabarito preliminar do Tipo 1 (A=0, B=1, C=2, D=3).
// Examinadas 80; entraram 58 ligadas a artigo existente do
// pacote (31 leis).
// Fora: 22 — nenhuma anulada localizada, 2 de Filosofia
// (questões 11 e 12) e 20 sem artigo claro no pacote
// (questões 1, 3 e 9: só Código de Ética e Disciplina sem
// âncora clara no EAOAB; questões 5 e 10: só Regulamento
// Geral sem âncora clara no EAOAB; questão 14: teoria das
// gerações de direitos fundamentais, doutrina sem artigo
// único claro; questão 18: mutação constitucional,
// doutrina sem artigo único claro; questão 19: Lei
// 13.300/2016, mandado de injunção; questão 20: Convenção
// Interamericana sobre Desaparecimento Forçado; questões
// 21 e 22: Convenção Americana de Direitos Humanos e
// Protocolo de São Salvador; questão 23: extradição pelo
// Estatuto do Estrangeiro; questão 32: OSCIP, Lei
// 9.790/1999; questão 34: prescrição de crédito não
// tributário, Lei 9.873/1999 e execução fiscal; questão
// 36: agrotóxico sem registro, lei específica fora do
// pacote; questão 52: nota promissória, Lei Uniforme de
// Genebra; questão 59: Lei 8.137/1990, crime tributário;
// questão 72: diárias acima de 50% do salário, cuja
// resposta de 2017 não é sustentada pela redação atual da
// CLT no pacote; questão 74: FGTS de aprendiz, Lei
// 8.036/1990; questão 75: empregado doméstico, Lei
// Complementar 150/2015).
// Licença/uso: questão de exame público com fonte citada, tese do
// ato oficial (Lei 9.610/1998, art. 8º, IV); nenhuma licença da
// FGV/OAB foi concedida nem é alegada — uso comercial em app pago
// pede confirmação de advogado (ver ATRIBUICOES.md). Enunciado e
// alternativas são os da prova; o "porque" é da Lexia, ligado ao
// artigo do pacote. Alternativas são embaralhadas na exibição.
// Integração em questoes.ts é do coordenador (este arquivo ainda
// não é importado).
import type { Questao } from "./questoes.ts";

export const QUESTOES_REAIS_LOTE9_OAB22: Questao[] = [
  {
    "id": "real-fgv-oab22-q2",
    "leiId": "estatuto-advocacia",
    "numero": "70",
    "ref": "EAOAB · Art. 70",
    "area": "Processo",
    "q": "Cláudio, advogado inscrito na Seccional da OAB do Estado do Rio de Janeiro, praticou infração disciplinar em território abrangido pela Seccional da OAB do Estado da São Paulo. Após representação do interessado, o Conselho de Ética e Disciplina da Seccional da OAB do Estado do Rio de Janeiro instaurou processo disciplinar para apuração da infração. Sobre o caso, de acordo com o Estatuto da OAB, o Conselho de Ética e Disciplina da Seccional da OAB do Estado do Rio de Janeiro",
    "alts": [
      "não tem competência para punir disciplinarmente Cláudio, pois a competência é exclusivamente do Conselho Seccional em cuja base territorial tenha ocorrido a infração, salvo se a falta for cometida perante o Conselho Federal.",
      "tem competência para punir disciplinarmente Cláudio, pois a competência é exclusivamente do Conselho Seccional em que o advogado se encontra inscrito, salvo se a falta for cometida perante o Conselho Federal.",
      "tem competência para punir disciplinarmente Cláudio, pois a competência é concorrente entre o Conselho Seccional em que o advogado se encontra inscrito e o Conselho Seccional em cuja base territorial tenha ocorrido a infração, salvo se a falta for cometida perante o Conselho Federal.",
      "não tem competência para punir disciplinarmente Cláudio, pois a competência é exclusivamente do Conselho Federal, ainda que a falta não tenha sido cometida perante este, quando o advogado for inscrito em uma Seccional e a infração tiver ocorrido na base territorial de outra."
    ],
    "certa": 0,
    "porque": "A competência para punir disciplinarmente é do Conselho Seccional em cuja base territorial ocorreu a infração, salvo falta cometida perante o Conselho Federal (EAOAB · Art. 70).",
    "origem": "real",
    "fonte": "FGV · OAB 22º Exame · Questão 2"
  },
  {
    "id": "real-fgv-oab22-q4",
    "leiId": "estatuto-advocacia",
    "numero": "60",
    "ref": "EAOAB · Art. 60",
    "area": "Processo",
    "q": "Em determinada subseção da OAB, constatou-se grave violação à disciplina prevista na Lei nº 8.906/94, no que diz respeito ao exercício de suas atribuições de representar a OAB perante os poderes constituídos e de fazer valer as prerrogativas do advogado. Considerando a situação hipotética narrada, assinale a afirmativa correta.",
    "alts": [
      "Compete ao Conselho Federal da OAB intervir na aludida subseção mediante voto de dois terços de seus membros.",
      "Compete ao Conselho Federal da OAB intervir na aludida subseção mediante decisão por maioria do Órgão Especial do Conselho Pleno.",
      "Compete ao Conselho Seccional respectivo da OAB intervir na aludida subseção mediante decisão unânime de sua diretoria.",
      "Compete ao Conselho Seccional respectivo da OAB intervir na aludida subseção mediante voto de dois terços de seus membros."
    ],
    "certa": 3,
    "porque": "Compete ao Conselho Seccional intervir na subseção, mediante voto de dois terços de seus membros (EAOAB · Art. 60).",
    "origem": "real",
    "fonte": "FGV · OAB 22º Exame · Questão 4"
  },
  {
    "id": "real-fgv-oab22-q6",
    "leiId": "estatuto-advocacia",
    "numero": "4",
    "ref": "EAOAB · Art. 4º",
    "area": "Processo",
    "q": "Carolina, Júlia, Bianca e Maria são advogadas. Carolina é servidora estadual não enquadrada em hipótese de incompatibilidade; Júlia está cumprindo suspensão por infração disciplinar; Bianca está licenciada por requerimento próprio justificado; e Maria é servidora federal não enquadrada em hipótese de incompatibilidade. As quatro peticionam, como advogadas, isoladamente e em atos distintos, em ação judicial proposta em face da União. Diante da situação narrada, de acordo com o Estatuto da OAB, são válidos os atos praticados",
    "alts": [
      "por Carolina, apenas.",
      "por Carolina e Bianca, apenas.",
      "por Carolina, Bianca e Maria, apenas.",
      "por Carolina, Julia, Bianca e Maria."
    ],
    "certa": 0,
    "porque": "Só são válidos os atos de Carolina: Júlia está suspensa, Bianca licenciada e Maria, servidora federal, está impedida de advogar contra a União, também pelo impedimento do art. 30 (EAOAB · Art. 4º).",
    "origem": "real",
    "fonte": "FGV · OAB 22º Exame · Questão 6"
  },
  {
    "id": "real-fgv-oab22-q7",
    "leiId": "estatuto-advocacia",
    "numero": "45",
    "ref": "EAOAB · Art. 45",
    "area": "Processo",
    "q": "O Conselho Seccional X da OAB criou dez subseções e uma Caixa de Assistência dos Advogados. Dentre as subseções, inclui-se a Subseção Y, cuja área territorial abrange um município. Considerando a hipótese narrada, analise as afirmativas a seguir e assinale a única correta.",
    "alts": [
      "O Conselho Seccional X é dotado de personalidade jurídica própria; já a Caixa de Assistência dos Advogados e a Subseção Y não possuem personalidade jurídica própria, caracterizando-se como partes autônomas do Conselho Seccional X.",
      "O Conselho Seccional X e a Caixa de Assistência dos Advogados são dotados de personalidade jurídica própria; já a Subseção Y não possui personalidade jurídica própria, caracterizando-se como parte autônoma do Conselho Seccional X.",
      "O Conselho Seccional X, a Caixa de Assistência dos Advogados e a Subseção Y não possuem personalidade jurídica própria. Trata-se de órgãos da Ordem dos Advogados do Brasil (OAB), a qual é dotada de personalidade jurídica.",
      "O Conselho Seccional X, a Caixa de Assistência dos Advogados e a Subseção Y possuem, cada qual, personalidade jurídica própria."
    ],
    "certa": 1,
    "porque": "O Conselho Seccional e a Caixa de Assistência têm personalidade jurídica própria; a subseção é parte autônoma do Conselho Seccional, sem personalidade própria (EAOAB · Art. 45).",
    "origem": "real",
    "fonte": "FGV · OAB 22º Exame · Questão 7"
  },
  {
    "id": "real-fgv-oab22-q8",
    "leiId": "estatuto-advocacia",
    "numero": "7-A",
    "ref": "EAOAB · Art. 7-A",
    "area": "Processo",
    "q": "Viviane, Paula e Milena são advogadas. Viviane acaba de dar à luz, Paula adotou uma criança e Milena está em período de amamentação. Diante da situação narrada, de acordo com o Estatuto da OAB, assinale a afirmativa correta.",
    "alts": [
      "Viviane e Milena têm direito a reserva de vaga nas garagens dos fóruns dos tribunais.",
      "Viviane e Paula têm direito à suspensão de prazos processuais, em qualquer hipótese, desde que haja notificação por escrito ao cliente.",
      "Viviane, Paula e Milena têm direito de preferência na ordem das audiências a serem realizadas a cada dia, mediante comprovação de sua condição.",
      "Paula e Milena têm direito a entrar nos tribunais sem serem submetidas a detectores de metais e aparelhos de raio-X."
    ],
    "certa": 2,
    "porque": "A advogada gestante, lactante ou que der à luz tem preferência na ordem das audiências de cada dia, mediante comprovação da condição (EAOAB · Art. 7-A).",
    "origem": "real",
    "fonte": "FGV · OAB 22º Exame · Questão 8"
  },
  {
    "id": "real-fgv-oab22-q13",
    "leiId": "constituicao-federal",
    "numero": "86",
    "ref": "CF/88 · Art. 86",
    "area": "Constitucional",
    "q": "O Presidente da República descumpriu ordem judicial, emanada de autoridade competente, impondo à União o pagamento de vantagens atrasadas, devidas aos servidores públicos federais ativos e inativos. A Advocacia Geral da União argumentava que a mora era justificável por conta da ausência de previsão de recursos públicos em lei orçamentária específica. Apesar disso, um grupo de parlamentares, interessado em provocar a atuação do Ministério Público, entendeu ter ocorrido crime comum de desobediência, procurando você para que, como advogado(a), informe que órgão seria competente para julgar ilícito dessa natureza. Dito isto e a par da conduta descrita, é correto afirmar que o Presidente da República deve ser julgado",
    "alts": [
      "pela Câmara dos Deputados, após autorização do Senado Federal.",
      "pelo Senado Federal, após autorização da Câmara dos Deputados.",
      "pelo Supremo Tribunal Federal, após autorização da Câmara dos Deputados.",
      "pelo Supremo Tribunal Federal, após autorização do Congresso Nacional."
    ],
    "certa": 2,
    "porque": "Admitida a acusação contra o Presidente por crime comum pela Câmara dos Deputados, o julgamento cabe ao Supremo Tribunal Federal (CF/88 · Art. 86).",
    "origem": "real",
    "fonte": "FGV · OAB 22º Exame · Questão 13"
  },
  {
    "id": "real-fgv-oab22-q15",
    "leiId": "constituicao-federal",
    "numero": "222",
    "ref": "CF/88 · Art. 222",
    "area": "Constitucional",
    "q": "Enzo, brasileiro naturalizado há três anos, apaixonado por ópera, ao saber que a sociedade empresária de radiodifusão, Rádio WXZ, situada na capital do Estado Alfa, encontra-se em dificuldade econômica, apresenta uma proposta para ingressar na sociedade. Nessa proposta, compromete-se a adquirir 25% do capital total da sociedade empresária, com a condição inafastável de que o controle total sobre o conteúdo da programação veiculada pela rádio seja de sua inteira responsabilidade, de forma a garantir a inclusão de um programa diário, com duração de uma hora, sobre ópera. A proposta foi aceita pelos atuais sócios, mas Enzo, preocupado com a licitude do negócio, dada a sua condição de brasileiro naturalizado, procura a consultoria de um advogado. Considerando a hipótese apresentada, segundo o sistema jurídico-constitucional brasileiro, assinale a afirmativa correta.",
    "alts": [
      "Não será possível a concretização do negócio nos termos apresentados, tendo em vista que a Constituição da República não permite que os meios de comunicação divulguem manifestações culturais estrangeiras.",
      "Será possível a concretização do negócio nos termos apresentados, posto que Enzo é brasileiro naturalizado e a Constituição da República veda qualquer distinção entre brasileiro nato e brasileiro naturalizado.",
      "Não será possível a concretização do negócio nos termos acima apresentados, pois a Constituição da República veda que brasileiro naturalizado há menos de dez anos possa estabelecer o conteúdo da programação da rádio.",
      "Será possível a concretização do negócio nos termos acima apresentados, pois a Constituição da República, em respeito aos princípios liberais que sustenta, não interfere no conteúdo pactuado entre contratantes privados."
    ],
    "certa": 2,
    "porque": "Brasileiro naturalizado há menos de dez anos não pode ser responsável pelo conteúdo da programação de empresa de radiodifusão (CF/88 · Art. 222).",
    "origem": "real",
    "fonte": "FGV · OAB 22º Exame · Questão 15"
  },
  {
    "id": "real-fgv-oab22-q16",
    "leiId": "constituicao-federal",
    "numero": "37",
    "ref": "CF/88 · Art. 37",
    "area": "Constitucional",
    "q": "Carlos, contando com 59 (cinquenta e nove) anos de idade, resolve se inscrever em concurso público para o cargo de Agente de Polícia, dos quadros da Policia Civil do Estado Beta. Todavia, sua inscrição é negada com base no edital, que reproduz a Lei Estadual X, segundo a qual o candidato, no momento da inscrição, deve ter entre 18 (dezoito) e 32 (trinta e dois) anos de idade. Inconformado, Carlos consulta um advogado a respeito de possível violação do direito fundamental à igualdade. Diante do caso concreto, assinale a opção que se harmoniza com a ordem jurídico-constitucional brasileira.",
    "alts": [
      "Houve violação ao princípio da igualdade, pois o sistema jurídico-constitucional brasileiro veda, em caráter absoluto, que a lei estabeleça requisitos de ordem etária para o provimento de cargos públicos.",
      "Não houve violação ao princípio da igualdade, pois o sistema jurídico-constitucional brasileiro permite que a lei estabeleça limite de idade para inscrição em concurso público quando tal medida se justificar pela natureza das atribuições do cargo a ser preenchido.",
      "Houve violação ao princípio da razoabilidade, pois as atividades inerentes ao cargo a ser ocupado não justificam a previsão do critério etário como requisito para inscrição no concurso público que visa ao seu provimento.",
      "Não houve violação ao princípio da igualdade, pois o sistema jurídico-constitucional brasileiro concede aos administradores públicos poder discricionário para definir, por via editalícia, independentemente da lei, os limites etários para a participação em concursos."
    ],
    "certa": 1,
    "porque": "Limite de idade em concurso público não viola a igualdade quando justificado pela natureza das atribuições do cargo, nos requisitos estabelecidos em lei (CF/88 · Art. 37).",
    "origem": "real",
    "fonte": "FGV · OAB 22º Exame · Questão 16"
  },
  {
    "id": "real-fgv-oab22-q17",
    "leiId": "constituicao-federal",
    "numero": "68",
    "ref": "CF/88 · Art. 68",
    "area": "Constitucional",
    "q": "O Presidente da República, objetivando adotar medidas urgentes para melhorar o desempenho da máquina burocrática pública, solicita delegação ao Congresso Nacional a fim de normatizar, por meio de lei delegada, a tramitação mais eficiente de processos no âmbito da Administração Pública. O Congresso Nacional, embora tenha concordado com o pedido formulado, especifica, por meio de resolução, que o projeto de lei delegada proposto pelo Presidente da República, antes de adentrar o sistema jurídico vigente pela via legal, deverá ser por ele avaliado. O Presidente da República, tendo dúvidas sobre se a condição imposta pelo Poder Legislativo é violadora da ordem jurídico-constitucional brasileira, solicita esclarecimentos à sua assessoria jurídica. Sobre a exigência do Congresso Nacional, assinale a afirmativa correta.",
    "alts": [
      "A exigência é constitucional, posto que a CRFB/88 prevê a possibilidade de controle prévio sobre o conteúdo normativo da delegação, quando a resolução assim o previr.",
      "A exigência é inconstitucional, posto que a autorização para a edição de lei delegada, quando concedido pelo Congresso Nacional, retira desse órgão qualquer possibilidade de controle sobre o seu conteúdo.",
      "A exigência é constitucional, podendo o Parlamento arrogar-se o direito de propor emendas ao conteúdo normativo do projeto de lei proposto pelo Presidente da República.",
      "A exigência é inconstitucional, pois a lei delegada é espécie normativa cujo fundamento encontra-se alicerçado no princípio da total independência de um Poder nos assuntos de outro."
    ],
    "certa": 0,
    "porque": "A resolução do Congresso que delega pode exigir apreciação prévia do projeto de lei delegada pelo próprio Congresso (CF/88 · Art. 68).",
    "origem": "real",
    "fonte": "FGV · OAB 22º Exame · Questão 17"
  },
  {
    "id": "real-fgv-oab22-q24",
    "leiId": "constituicao-federal",
    "numero": "12",
    "ref": "CF/88 · Art. 12",
    "area": "Constitucional",
    "q": "Luca nasceu em Nápoles, na Itália, em 1997. É filho de Marta, uma ilustre pintora italiana, e Jorge, um escritor brasileiro. Quando de seu nascimento, seus pais o registraram apenas perante o registro civil italiano. Luca nunca procurou se informar sobre seu direito à nacionalidade brasileira, mas, agora, vislumbrando seu futuro, ele entra em contato com um escritório especializado, a fim de saber se e como poderia obter a nacionalidade brasileira. Assinale a opção que apresenta, em conformidade com a legislação brasileira, o procedimento indicado pelo escritório.",
    "alts": [
      "Luca não tem direito à nacionalidade brasileira, eis que seu pai não estava ou está a serviço do Brasil.",
      "Luca não poderá mais obter a nacionalidade brasileira, tendo em vista que já é maior de idade.",
      "Luca tem direito à nacionalidade brasileira, mas, ainda que a obtenha, não será considerado brasileiro nato.",
      "Luca deverá ir residir no Brasil e fazer a opção pela nacionalidade brasileira."
    ],
    "certa": 3,
    "porque": "O filho de brasileiro nascido no exterior pode optar pela nacionalidade brasileira depois da maioridade, desde que resida no Brasil (CF/88 · Art. 12).",
    "origem": "real",
    "fonte": "FGV · OAB 22º Exame · Questão 24"
  },
  {
    "id": "real-fgv-oab22-q25",
    "leiId": "ctn",
    "numero": "125",
    "ref": "CTN · Art. 125",
    "area": "Tributário",
    "q": "João e Pedro são, por lei, contribuintes obrigados solidariamente a pagar determinado tributo. Foi publicada lei que isenta os ex-combatentes do pagamento de tal tributo, sendo este o caso pessoal somente de João. Tendo em vista essa situação, assinale a afirmativa correta.",
    "alts": [
      "Sendo um caso de isenção pessoal, a lei não exonera Pedro, que permanece obrigado a pagar o saldo remanescente, descontada a parcela isenta em favor de João.",
      "Pedro ficará totalmente exonerado do pagamento, aproveitando-se da isenção em favor de João.",
      "O imposto poderá ser cobrado de Pedro ou de João, pois a solidariedade afasta a isenção em favor deste.",
      "Pedro permanece obrigado a pagar integralmente o imposto, nada obstante a isenção em favor de João."
    ],
    "certa": 0,
    "porque": "A isenção pessoal concedida a um dos obrigados solidários não exonera os demais, que respondem pelo saldo remanescente (CTN · Art. 125).",
    "origem": "real",
    "fonte": "FGV · OAB 22º Exame · Questão 25"
  },
  {
    "id": "real-fgv-oab22-q26",
    "leiId": "constituicao-federal",
    "numero": "150",
    "ref": "CF/88 · Art. 150",
    "area": "Tributário",
    "q": "O Município X instituiu taxa a ser cobrada, exclusivamente, sobre o serviço público de coleta, remoção e tratamento de lixo e resíduos provenientes de imóveis. A igreja ABC, com sede no Município X, foi notificada da cobrança da referida taxa. Sobre a hipótese apresentada, assinale a afirmativa correta.",
    "alts": [
      "As Igrejas são imunes; portanto, não devem pagar a taxa instituída pelo Município X.",
      "A taxa é inconstitucional, pois não é específica e divisível.",
      "A taxa é inconstitucional, uma vez que os Municípios não são competentes para a instituição de taxas de serviço público.",
      "A taxa é constitucional e as Igrejas não são imunes."
    ],
    "certa": 3,
    "porque": "A imunidade dos templos alcança impostos, não taxas por serviço público específico e divisível prestado ao contribuinte (CF/88 · Art. 150).",
    "origem": "real",
    "fonte": "FGV · OAB 22º Exame · Questão 26"
  },
  {
    "id": "real-fgv-oab22-q27",
    "leiId": "ctn",
    "numero": "81",
    "ref": "CTN · Art. 81",
    "area": "Tributário",
    "q": "O Município Alfa realizou obras nas praças públicas de determinado bairro, incluindo iluminação e arborização. Tais obras acarretaram a valorização imobiliária de dezenas de residências daquela região. Em decorrência disso, o município instituiu contribuição de melhoria. Sobre a contribuição em questão, segundo o CTN, assinale a afirmativa correta.",
    "alts": [
      "É inválida, pois deveria ter sido instituída pelo Estado Beta, onde está localizado o Município Alfa.",
      "É válida, porque foi instituída para fazer face ao custo de obra pública da qual decorre a valorização imobiliária.",
      "É válida, mas poderia ter sido instituída independentemente da valorização dos imóveis dos contribuintes.",
      "É inválida, porque deveria ter, como limite individual, o valor global da despesa realizada pelo Poder Público na obra e não a valorização de cada imóvel."
    ],
    "certa": 1,
    "porque": "A contribuição de melhoria é cobrada para fazer face ao custo de obra pública da qual decorra valorização imobiliária (CTN · Art. 81).",
    "origem": "real",
    "fonte": "FGV · OAB 22º Exame · Questão 27"
  },
  {
    "id": "real-fgv-oab22-q28",
    "leiId": "constituicao-federal",
    "numero": "195",
    "ref": "CF/88 · Art. 195",
    "area": "Tributário",
    "q": "Por meio da Lei Ordinária nº 123, a União instituiu contribuição não cumulativa destinada a garantir a expansão da seguridade social, utilizando, para tanto, fato gerador e base de cálculo distintos dos discriminados na Constituição da República. A referida lei foi publicada em 1º de setembro de 2015, com entrada em vigor em 2 de janeiro de 2016, determinando o dia 1º de fevereiro do mesmo ano como data de pagamento. Por considerar indevida a contribuição criada pela União, a pessoa jurídica A, atuante no ramo de supermercados, não realizou o seu pagamento, razão pela qual, em 5 de julho de 2016, foi lavrado auto de infração para a sua cobrança. Considerando a situação em comento, assinale a opção que indica o argumento que poderá ser alegado pela contribuinte para impugnar a referida cobrança.",
    "alts": [
      "A nova contribuição viola o princípio da anterioridade nonagesimal.",
      "A nova contribuição viola o princípio da anterioridade anual.",
      "A nova contribuição somente poderia ser instituída por meio de lei complementar.",
      "A Constituição da República veda a instituição de contribuições não cumulativas."
    ],
    "certa": 2,
    "porque": "Nova fonte de custeio da seguridade social, além das previstas, só pode ser instituída por lei complementar (CF/88 · Art. 195).",
    "origem": "real",
    "fonte": "FGV · OAB 22º Exame · Questão 28"
  },
  {
    "id": "real-fgv-oab22-q29",
    "leiId": "constituicao-federal",
    "numero": "37",
    "ref": "CF/88 · Art. 37",
    "area": "Administrativo",
    "q": "O governador do estado Alfa, diante de grave crise financeira que assola as contas estaduais, elaborou numerosos projetos de lei para diminuir os gastos públicos e atender ao disposto na Lei de Responsabilidade Fiscal. Dentre esses projetos encontram-se: i) corte de 25% (vinte e cinco por cento) dos cargos em comissão do Poder Executivo; ii) redução dos subsídios e vencimentos dos servidores públicos estáveis em 10% (dez por cento) de seu valor nominal. Com relação à constitucionalidade de tais projetos, assinale a afirmativa correta.",
    "alts": [
      "Os projetos são constitucionais, porque cabe ao Estado zelar por suas finanças, à luz dos princípios aplicáveis à Administração Pública.",
      "O projeto que determina o corte de cargos em comissão é inconstitucional, pois resultará na exoneração dos servidores que os ocupam.",
      "O projeto que reduz diretamente os subsídios e vencimentos pagos aos servidores públicos é inconstitucional.",
      "Os projetos são inconstitucionais, porque há direito adquirido à imutabilidade de regime jurídico dos servidores públicos."
    ],
    "certa": 2,
    "porque": "Os subsídios e vencimentos dos servidores públicos são irredutíveis, ressalvadas as hipóteses constitucionais (CF/88 · Art. 37).",
    "origem": "real",
    "fonte": "FGV · OAB 22º Exame · Questão 29"
  },
  {
    "id": "real-fgv-oab22-q30",
    "leiId": "constituicao-federal",
    "numero": "5",
    "ref": "CF/88 · Art. 5º",
    "area": "Administrativo",
    "q": "O Município Beta foi assolado por chuvas que provocaram o desabamento de várias encostas, que abalaram a estrutura de diversos imóveis, os quais ameaçam ruir, especialmente se não houver imediata limpeza dos terrenos comprometidos. Diante do iminente perigo público a residências e à vida de pessoas, o Poder Público deve, prontamente, utilizar maquinário, que não consta de seu patrimônio, para realizar as medidas de contenção pertinentes. Assinale a opção que indica a adequada modalidade de intervenção na propriedade privada para a utilização do maquinário necessário.",
    "alts": [
      "Requisição administrativa.",
      "Tombamento.",
      "Desapropriação.",
      "Servidão administrativa."
    ],
    "certa": 0,
    "porque": "Em perigo público iminente, a autoridade pode usar propriedade particular por requisição administrativa, assegurada indenização posterior se houver dano (CF/88 · Art. 5º).",
    "origem": "real",
    "fonte": "FGV · OAB 22º Exame · Questão 30"
  },
  {
    "id": "real-fgv-oab22-q31",
    "leiId": "licitacoes",
    "numero": "82",
    "ref": "Lei 14.133/2021 · Art. 82",
    "area": "Administrativo",
    "q": "A Administração Federal irá realizar sucessivos contratos de compra de produtos de papelaria, de uso contínuo nos órgãos para os quais os bens estão destinados. Para tanto, pretende fazer uso dos mecanismos legais que melhor atendam ao princípio da eficiência. No caso, acerca da modalidade de licitação a ser adotada, assinale a afirmativa correta.",
    "alts": [
      "É cabível a utilização do regime diferenciado de contratações públicas (RDC).",
      "Deverá ser utilizada a modalidade leilão para cada uma das compras a contratar.",
      "É possível o processamento das compras pelo sistema de registro de preços, mediante a utilização da modalidade pregão.",
      "É obrigatória a utilização da modalidade convite, independentemente do valor orçado."
    ],
    "certa": 2,
    "porque": "As compras podem ser processadas pelo sistema de registro de preços, inclusive mediante pregão (Lei 14.133/2021 · Art. 82).",
    "origem": "real",
    "fonte": "FGV · OAB 22º Exame · Questão 31"
  },
  {
    "id": "real-fgv-oab22-q33",
    "leiId": "constituicao-federal",
    "numero": "37",
    "ref": "CF/88 · Art. 37",
    "area": "Administrativo",
    "q": "O Município Beta procedeu ao recadastramento de seus servidores efetivos e constatou que 6 (seis) bacharéis em contabilidade exerciam variados cargos na estrutura administrativa, todos providos mediante concurso público. Verificou também que existiam 10 (dez) cargos vagos de auditores fiscais de tributos, decorrentes de aposentadorias havidas nos últimos anos. O Município, considerando a necessidade de incrementar receitas, editou lei reorganizando sua estrutura funcional de modo a reenquadrar aqueles servidores como auditores fiscais de tributos. Com base na hipótese apresentada, acerca do provimento de cargo público, assinale a afirmativa correta.",
    "alts": [
      "A medida é inválida, porque o provimento originário de cargo efetivo em uma determinada carreira exige concurso público específico.",
      "A medida é válida, porque os servidores reenquadrados são concursados, configurando-se na espécie mera transformação de cargos, expressamente prevista na CRFB/88.",
      "A medida é inválida, porque o provimento de todo e qualquer cargo faz-se exclusivamente mediante concurso público.",
      "A medida é válida, porque os servidores reenquadrados são concursados e não há aumento de despesa, uma vez que os cargos preenchidos já existiam."
    ],
    "certa": 0,
    "porque": "O provimento originário de cargo efetivo exige aprovação prévia em concurso público específico para a carreira (CF/88 · Art. 37).",
    "origem": "real",
    "fonte": "FGV · OAB 22º Exame · Questão 33"
  },
  {
    "id": "real-fgv-oab22-q35",
    "leiId": "constituicao-federal",
    "numero": "225",
    "ref": "CF/88 · Art. 225",
    "area": "Administrativo",
    "q": "A sociedade empresária Asfalto Joia S/A, vencedora de licitação realizada pela União, irá construir uma rodovia com quatro pistas de rolamento, ligando cinco estados da Federação. Sobre o licenciamento ambiental e o estudo de impacto ambiental dessa obra, assinale a afirmativa correta.",
    "alts": [
      "Em caso de instalação de obra ou atividade potencialmente causadora de significativa degradação do meio ambiente, é exigível a realização de Estudo prévio de Impacto Ambiental (EIA), sem o qual não é possível se licenciar nesta hipótese.",
      "O licenciamento ambiental dessa obra é facultativo, podendo ser realizado com outros estudos ambientais diferentes do Estudo prévio de Impacto Ambiental (EIA), visto que ela se realiza em mais de uma unidade da Federação.",
      "O Relatório de Impacto Ambiental (RIMA), gerado no âmbito do Estudo prévio de Impacto Ambiental (EIA), deve ser apresentado com rigor científico e linguagem técnica, a fim de permitir, quando da sua divulgação, a informação adequada para o público externo.",
      "Qualquer atividade ou obra, para ser instalada, dependerá da realização de Estudo prévio de Impacto Ambiental (EIA), ainda que não seja potencialmente causadora de significativa degradação ambiental."
    ],
    "certa": 0,
    "porque": "Obra ou atividade potencialmente causadora de significativa degradação do meio ambiente exige estudo prévio de impacto ambiental para o licenciamento (CF/88 · Art. 225).",
    "origem": "real",
    "fonte": "FGV · OAB 22º Exame · Questão 35"
  },
  {
    "id": "real-fgv-oab22-q37",
    "leiId": "codigo-civil",
    "numero": "96",
    "ref": "CC · Art. 96",
    "area": "Civil",
    "q": "Ricardo realizou diversas obras no imóvel que Cláudia lhe emprestou: reparou um vazamento existente na cozinha; levantou uma divisória na área de serviço para formar um novo cômodo, destinado a servir de despensa; ampliou o número de tomadas disponíveis; e trocou o portão manual da garagem por um eletrônico. Quando Cláudia pediu o imóvel de volta, Ricardo exigiu o ressarcimento por todas as benfeitorias realizadas, embora sequer a tenha consultado previamente sobre as obras. Somente pode-se considerar benfeitoria necessária, a justificar o direito ao ressarcimento,",
    "alts": [
      "o reparo do vazamento na cozinha.",
      "a formação de novo cômodo, destinado a servir de despensa, pelo levantamento de divisória na área de serviço.",
      "a ampliação do número de tomadas.",
      "a troca do portão manual da garagem por um eletrônico."
    ],
    "certa": 0,
    "porque": "O reparo do vazamento é benfeitoria necessária, feita para conservar o bem e evitar que se deteriore (CC · Art. 96).",
    "origem": "real",
    "fonte": "FGV · OAB 22º Exame · Questão 37"
  },
  {
    "id": "real-fgv-oab22-q38",
    "leiId": "codigo-civil",
    "numero": "827",
    "ref": "CC · Art. 827",
    "area": "Civil",
    "q": "João e Maria, casados e donos de extenso patrimônio, celebraram contrato de fiança em favor de seu filho, Carlos, contrato este acessório a contrato de locação residencial urbana, com duração de 30 meses, celebrado entre Carlos, locatário, e Marcelo, proprietário do apartamento e locador, com vigência a partir de 1º de setembro de 2015. Contudo, em novembro de 2016, Carlos não pagou o aluguel. Considerando que não houve renúncia a nenhum benefício pelos fiadores, assinale a afirmativa correta.",
    "alts": [
      "Marcelo poderá cobrar diretamente de João e Maria, fiadores, tendo em vista que eles são devedores solidários do afiançado, Carlos.",
      "Marcelo poderá cobrar somente de João, tendo em vista que Maria não é fiadora, mas somente deu a outorga uxória.",
      "Marcelo poderá cobrar de Carlos, locatário, mas não dos fiadores, pois não respondem pela dívida do contrato de locação.",
      "Marcelo poderá cobrar de João e Maria, fiadores, após tentar cobrar a dívida de Carlos, locatário, tendo em vista que os fiadores são devedores subsidiários."
    ],
    "certa": 3,
    "porque": "Sem renúncia ao benefício de ordem, os fiadores respondem subsidiariamente, depois de tentada a cobrança do locatário (CC · Art. 827).",
    "origem": "real",
    "fonte": "FGV · OAB 22º Exame · Questão 38"
  },
  {
    "id": "real-fgv-oab22-q39",
    "leiId": "codigo-civil",
    "numero": "492",
    "ref": "CC · Art. 492",
    "area": "Civil",
    "q": "Antônio, vendedor, celebrou contrato de compra e venda com Joaquim, comprador, no dia 1º de setembro de 2016, cujo objeto era um carro da marca X no valor de R$ 20.000,00, sendo o pagamento efetuado à vista na data de assinatura do contrato. Ficou estabelecido ainda que a entrega do bem seria feita 30 dias depois, em 1º de outubro de 2016, na cidade do Rio de Janeiro, domicílio do vendedor. Contudo, no dia 25 de setembro, uma chuva torrencial inundou diversos bairros da cidade e o carro foi destruído pela enchente, com perda total. Considerando a descrição dos fatos, Joaquim",
    "alts": [
      "não faz jus à devolução do pagamento de R$ 20.000,00.",
      "terá direito à devolução de 50% do valor, tendo em vista que Antônio, vendedor, não teve culpa.",
      "terá direito à devolução de 50% do valor, tendo em vista que Antônio, vendedor, teve culpa.",
      "terá direito à devolução de 100% do valor, pois ainda não havia ocorrido a tradição no momento do perecimento do bem."
    ],
    "certa": 3,
    "porque": "Até a tradição, os riscos da coisa correm por conta do vendedor; perecendo o carro antes da entrega, o comprador tem direito à devolução integral do preço (CC · Art. 492).",
    "origem": "real",
    "fonte": "FGV · OAB 22º Exame · Questão 39"
  },
  {
    "id": "real-fgv-oab22-q40",
    "leiId": "codigo-civil",
    "numero": "410",
    "ref": "CC · Art. 410",
    "area": "Civil",
    "q": "Festas Ltda., compradora, celebrou, após negociações paritárias, contrato de compra e venda com Chocolates S/A, vendedora. O objeto do contrato eram 100 caixas de chocolate, pelo preço total de R$ 1.000,00, a serem entregues no dia 1º de novembro de 2016, data em que se comemorou o aniversário de 50 anos de existência da sociedade. No contrato, estava prevista uma multa de R$ 1.000,00 caso houvesse atraso na entrega. Chocolates S/A, devido ao excesso de encomendas, não conseguiu entregar as caixas na data combinada, mas somente dois dias depois. Festas Ltda., dizendo que a comemoração já havia acontecido, recusou-se a receber e ainda cobrou a multa. Por sua vez, Chocolates S/A não aceitou pagar a multa, afirmando que o atraso de dois dias não justificava sua cobrança e que o produto vendido era o melhor do mercado. Sobre os fatos narrados, assinale a afirmativa correta.",
    "alts": [
      "Festas Ltda. tem razão, pois houve o inadimplemento absoluto por perda da utilidade da prestação e a multa é uma cláusula penal compensatória.",
      "Chocolates S/A não deve pagar a multa, pois a cláusula penal, quantificada em valor idêntico ao valor da prestação principal, é abusiva.",
      "Chocolates S/A adimpliu sua prestação, ainda que dois dias depois, razão pela qual nada deve a título de multa.",
      "Festas Ltda. só pode exigir 2% de multa (R$ 20,00), teto da cláusula penal, segundo o Código de Defesa do Consumidor."
    ],
    "certa": 0,
    "porque": "Perdida a utilidade da prestação entregue após a festa, há inadimplemento absoluto e a multa funciona como cláusula penal compensatória (CC · Art. 410).",
    "origem": "real",
    "fonte": "FGV · OAB 22º Exame · Questão 40"
  },
  {
    "id": "real-fgv-oab22-q41",
    "leiId": "codigo-civil",
    "numero": "942",
    "ref": "CC · Art. 942",
    "area": "Civil",
    "q": "André é motorista da transportadora Via Rápida Ltda. Certo dia, enquanto dirigia um ônibus da empresa, se distraiu ao tentar se comunicar com um colega, que dirigia outro coletivo ao seu lado, e precisou fazer uma freada brusca para evitar um acidente. Durante a manobra, Olívia, uma passageira do ônibus, sofreu uma queda no interior do veículo, fraturando o fêmur direito. Além do abalo moral, a passageira teve despesas médicas e permaneceu por semanas sem trabalhar para se recuperar da fratura. Olívia decide, então, ajuizar ação indenizatória pelos danos morais e materiais sofridos. Em referência ao caso narrado, assinale a afirmativa correta.",
    "alts": [
      "Olívia deve, primeiramente, ajuizar a ação em face da transportadora, e apenas demandar André se não obtiver a reparação pretendida, pois a responsabilidade do motorista é subsidiária.",
      "Olívia pode ajuizar ação em face da transportadora e de André, simultânea ou alternativamente, pois ambos são solidariamente responsáveis.",
      "Olívia apenas pode demandar, nesse caso, a transportadora, mas esta terá direito de regresso em face de André, se for condenada ao dever de indenizar.",
      "André e a transportadora são solidariamente responsáveis e podem ser demandados diretamente por Olívia, mas aquele que vier a pagar a indenização não terá regresso em face do outro."
    ],
    "certa": 1,
    "porque": "A transportadora responde pelos atos de seu empregado no exercício do trabalho e o motorista pelo dano que causou, solidariamente, podendo a vítima demandar um ou ambos (CC · Art. 942).",
    "origem": "real",
    "fonte": "FGV · OAB 22º Exame · Questão 41"
  },
  {
    "id": "real-fgv-oab22-q42",
    "leiId": "codigo-civil",
    "numero": "1829",
    "ref": "CC · Art. 1.829",
    "area": "Civil",
    "q": "Clara e Sérgio são casados pelo regime da comunhão parcial de bens. Durante o casamento, o casal adquiriu onerosamente um apartamento e Sérgio herdou um sítio de seu pai. Sérgio morre deixando, além de Clara, Joaquim, filho do casal. Sobre os direitos de Clara, segundo os fatos narrados, assinale a afirmativa correta.",
    "alts": [
      "Clara é herdeira do apartamento, em concorrência com Joaquim.",
      "Clara é meeira no apartamento e herdeira do sítio, em concorrência com Joaquim.",
      "Clara é herdeira do apartamento e do sítio, em concorrência com Joaquim.",
      "Clara é meeira no sítio e herdeira do apartamento, em concorrência com Joaquim."
    ],
    "certa": 1,
    "porque": "Clara é meeira no apartamento adquirido onerosamente na comunhão parcial e herdeira, em concorrência com o filho, no sítio recebido por herança pelo marido (CC · Art. 1.829).",
    "origem": "real",
    "fonte": "FGV · OAB 22º Exame · Questão 42"
  },
  {
    "id": "real-fgv-oab22-q43",
    "leiId": "codigo-civil",
    "numero": "1378",
    "ref": "CC · Art. 1.378",
    "area": "Civil",
    "q": "George vende para Marília um terreno não edificado de sua propriedade, enfatizando a existência de uma “vista eterna para a praia” que se encontra muito próxima do imóvel, mesmo sem qualquer documento comprovando o fato. Marília adquire o bem, mas, dez anos após a compra, é surpreendida com a construção de um edifício de vinte andares exatamente entre o seu terreno e o mar, impossibilitando totalmente a vista que George havia prometido ser eterna. Diante do exposto e considerando que a construção do edifício ocorreu em um terreno de terceiro, assinale a afirmativa correta.",
    "alts": [
      "Uma vez transcorrido o prazo de 10 anos, Marília pode pleitear o reconhecimento da usucapião da servidão de vista.",
      "Mesmo sem registro, Marília pode ser considerada titular de uma servidão de vista por destinação de George, o antigo proprietário do terreno.",
      "Mesmo sendo uma servidão aparente, as circunstâncias do caso não permitem a usucapião de vista.",
      "Sem que tenha sido formalmente constituída, não é possível reconhecer servidão de vista em favor de Marília."
    ],
    "certa": 3,
    "porque": "A servidão se constitui mediante registro do título no Cartório de Registro de Imóveis; sem formalização, não se reconhece servidão de vista (CC · Art. 1.378).",
    "origem": "real",
    "fonte": "FGV · OAB 22º Exame · Questão 43"
  },
  {
    "id": "real-fgv-oab22-q44",
    "leiId": "eca",
    "numero": "93",
    "ref": "ECA · Art. 93",
    "area": "Infância",
    "q": "João, criança de 07 anos de idade, perambulava pela rua sozinho, sujo e com fome, quando, por volta das 23 horas, foi encontrado por um guarda municipal, que resolve encaminhálo diretamente para uma entidade de acolhimento institucional, que fica a 100 metros do local onde ele foi achado. João é imediatamente acolhido pela entidade em questão. Sobre o procedimento adotado pela entidade de acolhimento institucional, de acordo com o que dispõe o Estatuto da Criança e do Adolescente, assinale a afirmativa correta.",
    "alts": [
      "A entidade pode regularmente acolher crianças e adolescentes, independentemente de determinação da autoridade competente e da expedição de guia de acolhimento.",
      "A entidade somente pode acolher crianças e adolescentes encaminhados pela autoridade competente por meio de guia de acolhimento.",
      "A entidade pode acolher regularmente crianças e adolescentes sem a expedição da guia de acolhimento apenas quando o encaminhamento for feito pelo Conselho Tutelar.",
      "A entidade pode, em caráter excepcional e de urgência, acolher uma criança sem determinação da autoridade competente e guia de acolhimento, desde que faça a comunicação do fato à autoridade judicial em até 24 horas."
    ],
    "certa": 3,
    "porque": "Em caráter excepcional e de urgência, a entidade pode acolher criança sem determinação judicial, comunicando o fato à autoridade judiciária em até 24 horas (ECA · Art. 93).",
    "origem": "real",
    "fonte": "FGV · OAB 22º Exame · Questão 44"
  },
  {
    "id": "real-fgv-oab22-q45",
    "leiId": "eca",
    "numero": "244-B",
    "ref": "ECA · Art. 244-B",
    "area": "Infância",
    "q": "João, maior, e sua namorada Lara, com 14 anos de idade, são capturados pela polícia logo após praticarem crime de roubo, majorado pelo emprego de arma de fogo. O Juízo da Infância e da Juventude aplicou a medida socioeducativa de internação para Lara, ressaltando que a adolescente já sofrera a medida de semiliberdade pela prática de ato infracional análogo ao crime de tráfico de drogas. O Juízo Criminal condenou João pelo crime de roubo em concurso com corrupção de menores. João apela da condenação pelo crime de corrupção de menores, sob o argumento de Lara não ser mais uma criança, bem como alegando que ela já está corrompida. Com base no caso apresentado, assiste razão à defesa de João?",
    "alts": [
      "Não, pois é irrelevante o fato de Lara já ter sofrido medida socioeducativa.",
      "Não, pois Lara ainda é uma criança.",
      "Sim, já que o crime de corrupção de menores exige que o menor não esteja corrompido.",
      "Sim, visto que no crime de corrupção de menores, a vítima tem que ser uma criança."
    ],
    "certa": 0,
    "porque": "Corromper ou facilitar a corrupção de menor de 18 anos para a prática de infração penal é crime, sendo irrelevante que o adolescente já tenha sofrido medida socioeducativa (ECA · Art. 244-B).",
    "origem": "real",
    "fonte": "FGV · OAB 22º Exame · Questão 45"
  },
  {
    "id": "real-fgv-oab22-q46",
    "leiId": "cdc",
    "numero": "2",
    "ref": "CDC · Art. 2º",
    "area": "Consumidor",
    "q": "Alvina, condômina de um edifício residencial, ingressou com ação para reparação de danos, aduzindo falha na prestação dos serviços de modernização dos elevadores. Narrou ser moradora do 10º andar e que hospedou parentes durante o período dos festejos de fim de ano. Alegou que o serviço nos elevadores estava previsto para ser concluído em duas semanas, mas atrasou mais de seis semanas, o que implicou falta de elevadores durante o período em que recebeu seus hóspedes, fazendo com que seus convidados, todos idosos, tivessem que utilizar as escadas, o que gerou transtornos e dificuldades, já que os hóspedes deixaram de fazer passeios e outras atividades turísticas diante das dificuldades de acesso. Sentindo-se constrangida e tendo que alterar todo o planejamento de atividades para o período, Alvina afirmou ter sofrido danos extrapatrimoniais decorrentes da mora do fornecedor de serviço, que, ainda que regularmente notificado pelo condomínio, quedou-se inerte e não apresentou qualquer justificativa que impedisse o cumprimento da obrigação de forma tempestiva. Diante da situação apresentada, assinale a afirmativa correta.",
    "alts": [
      "Existe relação de consumo apenas entre o condomínio e o fornecedor de serviço, não tendo Alvina legitimidade para ingressar com ação indenizatória, por estar excluída da cadeia da relação consumerista.",
      "Inexiste relação consumerista na hipótese, e sim relação contratual regida pelo Código Civil, tendo a multa contratual pelo atraso na execução do serviço cunho indenizatório, que deve servir a todos os condôminos e não a Alvina, individualmente.",
      "Existe relação de consumo, mas não cabe ação individual, e sim a perpetrada por todos os condôminos, em litisconsórcio, tendo como objeto apenas a cobrança de multa contratual e indenização coletiva.",
      "Existe relação de consumo entre a condômina e o fornecedor, com base da teoria finalista, podendo Alvina ingressar individualmente com a ação indenizatória, já que é destinatária final e quem sofreu os danos narrados."
    ],
    "certa": 3,
    "porque": "A condômina é destinatária final do serviço e sofreu os danos, havendo relação de consumo pela teoria finalista e legitimidade para demandar individualmente (CDC · Art. 2º).",
    "origem": "real",
    "fonte": "FGV · OAB 22º Exame · Questão 46"
  },
  {
    "id": "real-fgv-oab22-q47",
    "leiId": "cdc",
    "numero": "6",
    "ref": "CDC · Art. 6º",
    "area": "Consumidor",
    "q": "Mário firmou contrato de seguro de vida e acidentes pessoais, apontando como beneficiários sua esposa e seu filho. O negócio foi feito via telemarketing, com áudio gravado, recebendo informações superficiais a respeito da cobertura completa a partir do momento da contratação, atendido pequeno prazo de carência em caso de morte ou invalidez parcial e total, além do envio de brindes em caso de contratação imediata. Mário contratou o serviço na mesma oportunidade por via telefônica, com posterior envio de contrato escrito para a residência do segurado. Mário veio a óbito noventa dias após a contratação. Os beneficiários de Mário, ao entrarem em contato com a seguradora, foram informados de que não poderiam receber a indenização securitária contratada, que ainda estaria no período de carência, ainda que a operadora de telemarketing, que vendeu o seguro para Mário, garantisse a cobertura. Verificando o contrato, os beneficiários perceberam o engano de compreensão da informação, já que estava descrito haver período de carência para o evento morte “nos termos da lei civil”. Com base na hipótese apresentada, assinale a afirmativa correta.",
    "alts": [
      "A informação foi clara por estar escrita, embora mencionada superficialmente pela operadora de telemarketing, e o período de carência é lícito, mesmo nas relações de consumo.",
      "A fixação do período de carência é lícita, mesmo nas relações de consumo. Todavia, a informação prestada quanto ao prazo de carência, embora descrita no contrato, não foi clara o suficiente, evidenciando, portanto, a vulnerabilidade do consumidor.",
      "A falta de informação e o equívoco na imposição de prazo de carência não são admitidas nas relações de consumo, e sim nas relações genuinamente civilistas.",
      "O dever de informação do consumidor foi respeitado, na medida em que estava descrito no contrato, sendo o período de carência instituto ilícito, por se tratar de relação de consumo."
    ],
    "certa": 1,
    "porque": "A carência pode ser lícita, mas o consumidor tem direito à informação adequada e clara; informação contratual insuficiente evidencia sua vulnerabilidade (CDC · Art. 6º).",
    "origem": "real",
    "fonte": "FGV · OAB 22º Exame · Questão 47"
  },
  {
    "id": "real-fgv-oab22-q48",
    "leiId": "codigo-civil",
    "numero": "979",
    "ref": "CC · Art. 979",
    "area": "Empresarial",
    "q": "Fagundes e Pilar são noivos e pretendem se casar adotando o regime de separação de bens mediante celebração de pacto antenupcial. Fagundes é empresário individual e titular do estabelecimento Borracharia Dona Inês Ltda. ME. Celebrado o pacto antenupcial entre os nubentes, o advogado contratado por Fagundes providenciará o arquivamento e a averbação do documento",
    "alts": [
      "no Registro Público de Empresas Mercantis e a publicação na imprensa oficial.",
      "no Registro Público de Empresas Mercantis e no Registro Civil de Pessoas Naturais.",
      "no Registro Civil de Pessoas Naturais e a publicação na imprensa oficial.",
      "no Registro Público de Empresas Mercantis e no Registro Civil de Títulos e Documentos."
    ],
    "certa": 1,
    "porque": "O pacto antenupcial do empresário individual deve ser arquivado no Registro Público de Empresas Mercantis e averbado no Registro Civil de Pessoas Naturais (CC · Art. 979).",
    "origem": "real",
    "fonte": "FGV · OAB 22º Exame · Questão 48"
  },
  {
    "id": "real-fgv-oab22-q49",
    "leiId": "inquilinato",
    "numero": "54-A",
    "ref": "Lei do Inquilinato · Art. 54-A",
    "area": "Civil",
    "q": "Matheus, empresário individual, pretende alugar um imóvel para instalar seu estabelecimento e nele localizar seu ponto empresarial. Antes de celebrar o contrato, ele procura você para, como advogado(a), informar-lhe sobre aspectos concernentes à locação não residencial. Sobre a locação não residencial, assinale a afirmativa correta.",
    "alts": [
      "Na ação de despejo que tiver por fundamento exclusivo o término do prazo contratual, tendo sido proposta a ação em até 30 dias do cumprimento de notificação ao locatário comunicando o intento de retomada, será concedida liminar para desocupação em quinze dias, ouvida a parte contrária e se prestada caução pelo autor no valor equivalente a dois meses de aluguel.",
      "Na locação não residencial de imóvel urbano, na qual o locador procede à prévia aquisição do imóvel especificado pelo pretendente à locação, a fim de que seja a este locado por prazo determinado, poderá ser convencionado no contrato a renúncia ao direito de revisão do valor dos aluguéis durante o prazo de vigência do contrato.",
      "Nas locações de espaço em shopping centers, o locador poderá recusar a renovação do contrato pleiteada pelo locatário se o imóvel vier a ser utilizado pelo locador, que não poderá ser destinado ao uso no mesmo ramo da atividade do locatário.",
      "Nas locações por prazo determinado de imóveis utilizados por estabelecimentos de ensino autorizados e fiscalizados pelo Poder Público, o contrato poderá ser rescindido por denúncia do locador, a qualquer tempo, independentemente de notificação ou aviso."
    ],
    "certa": 1,
    "porque": "Na locação built to suit, as partes podem convencionar a renúncia ao direito de revisão do valor dos aluguéis durante a vigência do contrato (Lei do Inquilinato · Art. 54-A).",
    "origem": "real",
    "fonte": "FGV · OAB 22º Exame · Questão 49"
  },
  {
    "id": "real-fgv-oab22-q50",
    "leiId": "falencias",
    "numero": "86",
    "ref": "Lei 11.101/2005 · Art. 86",
    "area": "Empresarial",
    "q": "Mauriti & Cia Ltda. celebrou contrato de alienação fiduciária em garantia com a sociedade empresária Gama. Com a decretação de falência da fiduciante, o advogado da fiduciária pleiteou a restituição do bem alienado, sendo informado pelo administrador judicial que o bem se encontrava na posse do falido na época da decretação da falência, porém não foi encontrado para ser arrecadado. Considerando os fatos narrados, o credor fiduciário terá direito à restituição em dinheiro do valor da avaliação do bem atualizado?",
    "alts": [
      "Não, em razão de este não ter sido encontrado para arrecadação.",
      "Sim, devendo, para tanto, habilitar seu crédito na falência como quirografário.",
      "Sim, mesmo que o bem alienado não mais exista ao tempo do pedido de restituição ou que não tenha sido arrecadado.",
      "Não, por não ter a propriedade plena do bem alienado fiduciariamente, e sim resolúvel."
    ],
    "certa": 2,
    "porque": "Cabe restituição em dinheiro quando o bem alienado não mais existe ao tempo do pedido ou não foi arrecadado pela massa (Lei 11.101/2005 · Art. 86).",
    "origem": "real",
    "fonte": "FGV · OAB 22º Exame · Questão 50"
  },
  {
    "id": "real-fgv-oab22-q51",
    "leiId": "cpc",
    "numero": "134",
    "ref": "CPC · Art. 134",
    "area": "Processo",
    "q": "A instauração do incidente de desconsideração da personalidade jurídica foi requerida em um processo de execução por título extrajudicial. O advogado do executado manifestou-se contrariamente ao pedido, sob a alegação de cerceamento de defesa de seu cliente, somente cabendo a desconsideração se requerida em ação de conhecimento ajuizada especificamente contra o sócio da sociedade empresária devedora. Sobre a argumentação acima, assinale a afirmativa correta.",
    "alts": [
      "Procede, porque o pressuposto para a aplicação da desconsideração da personalidade jurídica é sempre a conduta ilícita do sócio perpetrada por meio da personalidade da pessoa jurídica; portanto, é imprescindível a demonstração cabal da culpa em ação de conhecimento.",
      "Procede, porque o requerimento de instauração do incidente de desconsideração deve demonstrar o preenchimento dos pressupostos legais específicos, dentre eles o desvio de finalidade da pessoa jurídica, que só pode ser feito em ação de conhecimento, onde estarão preservados o contraditório e a ampla defesa.",
      "Não procede, porque, ao contrário do afirmado pelo advogado, o incidente de desconsideração só é cabível no cumprimento de sentença e na execução de título executivo extrajudicial, pois, no processo de conhecimento, a desconsideração só pode ser decretada na sentença de mérito.",
      "Não procede, porque o incidente de desconsideração é cabível em todas as fases do processo de conhecimento, no cumprimento de sentença e na execução fundada em título executivo extrajudicial."
    ],
    "certa": 3,
    "porque": "O incidente de desconsideração da personalidade jurídica é cabível em todas as fases do processo de conhecimento, no cumprimento de sentença e na execução por título extrajudicial (CPC · Art. 134).",
    "origem": "real",
    "fonte": "FGV · OAB 22º Exame · Questão 51"
  },
  {
    "id": "real-fgv-oab22-q53",
    "leiId": "cpc",
    "numero": "1009",
    "ref": "CPC · Art. 1.009",
    "area": "Processo",
    "q": "Jorge ajuizou demanda contra Maria, requerendo sua condenação à realização de obrigação de fazer e ao pagamento de quantia certa. Fez requerimento de tutela provisória de urgência em relação à obrigação de fazer. Após o transcurso da fase postulatória e probatória sem a análise do mencionado requerimento, sobreveio sentença de procedência de ambos os pedidos autorais, em que o juízo determina o imediato cumprimento da obrigação de fazer. Diante de tal situação, Maria instruiu seu advogado a recorrer apenas da parte da sentença relativa à obrigação de fazer. Nessa circunstância, o advogado de Maria deve",
    "alts": [
      "impetrar Mandado de Segurança contra a decisão que reputa ilegal, tendo como autoridade coatora o juízo sentenciante.",
      "interpor Agravo de Instrumento, impugnando o deferimento da tutela provisória, pois ausentes seus requisitos.",
      "interpor Apelação, impugnando o deferimento da tutela provisória e a condenação final à obrigação de fazer.",
      "interpor Agravo de Instrumento, impugnando a tutela provisória e a condenação final à obrigação de fazer."
    ],
    "certa": 2,
    "porque": "A tutela provisória confirmada na sentença e a condenação final são impugnadas por apelação, recurso contra a sentença (CPC · Art. 1.009).",
    "origem": "real",
    "fonte": "FGV · OAB 22º Exame · Questão 53"
  },
  {
    "id": "real-fgv-oab22-q54",
    "leiId": "cpc",
    "numero": "114",
    "ref": "CPC · Art. 114",
    "area": "Processo",
    "q": "Antônia contratou os arquitetos Nivaldo e Amanda para realizar o projeto de reforma de seu apartamento. No contrato celebrado entre os três, foi fixado o prazo de trinta dias para a prestação do serviço de arquitetura, o que não foi cumprido, embora tenha sido feito o pagamento dos valores devidos pela contratante. Com o objetivo de rescindir o contrato celebrado e ser ressarcida do montante pago, Antônia procura um advogado, mas lhe informa que não gostaria de processar Amanda, por serem amigas de infância. Sobre a hipótese apresentada, assinale a opção que indica o procedimento correto a ser adotado.",
    "alts": [
      "Será possível o ajuizamento da ação unicamente em face de Nivaldo, na medida em que a hipótese tratada é de litisconsórcio simples. A sentença proferida contra Nivaldo será ineficaz em relação a Amanda.",
      "Não será possível o ajuizamento da ação unicamente em face de Nivaldo, uma vez que a hipótese tratada é de litisconsórcio necessário. Caso a ação não seja ajuizada em face de Amanda, o juiz deverá determinar que seja requerida sua citação, sob pena de extinção do processo.",
      "Será possível o ajuizamento da ação unicamente em face de Nivaldo, na medida em que a hipótese tratada é de litisconsórcio facultativo. A sentença proferida contra Nivaldo será eficaz em relação a Amanda, pois entre eles há comunhão de direitos ou de obrigações.",
      "Não será possível o ajuizamento da ação unicamente em face de Nivaldo, uma vez que a hipótese tratada é de litisconsórcio simples. A sentença proferida contra Nivaldo será ineficaz."
    ],
    "certa": 1,
    "porque": "Havendo litisconsórcio necessário, a ação não pode tramitar só contra um dos litisconsortes; o juiz deve determinar a citação da ausente, sob pena de extinção (CPC · Art. 114).",
    "origem": "real",
    "fonte": "FGV · OAB 22º Exame · Questão 54"
  },
  {
    "id": "real-fgv-oab22-q55",
    "leiId": "cpc",
    "numero": "292",
    "ref": "CPC · Art. 292",
    "area": "Processo",
    "q": "João ajuizou ação indenizatória contra Maria, postulando a condenação ao pagamento de R$ 100.000,00 a título de reparação por danos materiais e R$ 50.000,00 por indenização de danos morais, em razão do descumprimento de um contrato firmado entre eles, referente à compra e venda de dois imóveis, cujos valores eram R$ 500.000,00 e R$ 200.000,00. Maria, citada, apresentou contestação e reconvenção, pedindo a declaração de invalidade parcial do contrato relativo ao imóvel de R$ 200.000,00, bem como a condenação de João ao pagamento de indenização por danos morais, no valor de R$ 20.000,00. Diante de tal situação, assinale a opção que apresenta o valor da causa da reconvenção.",
    "alts": [
      "O valor deve ser o mesmo da ação principal, qual seja, R$ 150.000,00, por ser ação acessória.",
      "Não é necessário dar valor à causa na reconvenção.",
      "O valor deve ser de R$ 220.000,00, referente à soma do pedido de declaração de invalidade parcial do contrato e do pleito de indenização por danos morais.",
      "O valor deve ser de R$ 200.000,00, referente ao pedido de declaração de invalidade parcial do contrato, sendo o pleito de indenização por danos morais meramente estimado, dispensando a indicação como valor da causa."
    ],
    "certa": 2,
    "porque": "Na cumulação de pedidos, o valor da causa é a soma dos valores de todos eles, totalizando R$ 220.000,00 no caso (CPC · Art. 292).",
    "origem": "real",
    "fonte": "FGV · OAB 22º Exame · Questão 55"
  },
  {
    "id": "real-fgv-oab22-q56",
    "leiId": "cpc",
    "numero": "1009",
    "ref": "CPC · Art. 1.009",
    "area": "Processo",
    "q": "Carlos ajuizou, em 18/03/2016, ação contra o Banco Sucesso, pelo procedimento comum, pretendendo a revisão de determinadas cláusulas de um contrato de abertura de crédito. Após a apresentação de contestação e réplica, iniciou-se a fase de produção de provas, tendo o Banco Sucesso requerido a produção de prova pericial para demonstrar a ausência de abusividade dos juros remuneratórios. A prova foi indeferida e o pedido foi julgado procedente para revisar o contrato e limitar a cobrança de tais juros. Sobre a posição do Banco Sucesso, assinale a afirmativa correta.",
    "alts": [
      "Ele deve interpor recurso de agravo de instrumento contra a decisão que indeferiu a produção de prova. Não o tendo feito, a questão está preclusa e não admite rediscussão.",
      "Ele deve apresentar petição de protesto contra a decisão que indeferiu a produção de prova, evitando-se a preclusão, com o objetivo de rediscuti-la em apelação.",
      "Ele deve permanecer inerte em relação à decisão de indeferimento de produção de prova, mas poderá rediscutir a questão em preliminar de apelação.",
      "Ele deve interpor recurso de agravo retido contra a decisão que indeferiu a produção de prova, evitando-se a preclusão, com o objetivo de rediscuti-la em apelação."
    ],
    "certa": 2,
    "porque": "O indeferimento de produção de prova não é agravável de instrumento e deve ser rediscutido em preliminar de apelação (CPC · Art. 1.009).",
    "origem": "real",
    "fonte": "FGV · OAB 22º Exame · Questão 56"
  },
  {
    "id": "real-fgv-oab22-q57",
    "leiId": "cpc",
    "numero": "503",
    "ref": "CPC · Art. 503",
    "area": "Processo",
    "q": "Gláucia ajuizou, em abril de 2016, ação de alimentos em face de Miguel com fundamento na paternidade. O réu, na contestação, alegou não ser pai de Gláucia. Após a produção de provas e o efetivo contraditório, o magistrado decidiu favoravelmente ao réu. Inconformada com a sentença de improcedência que teve por base o exame de DNA negativo, Gláucia resolve agora propor ação de investigação de paternidade em face de Miguel. Sobre a hipótese apresentada, assinale a afirmativa correta.",
    "alts": [
      "O magistrado deve rejeitar a nova demanda com base na perempção.",
      "A demanda de paternidade deve ser admitida, já que apenas a questão relativa aos alimentos é que transitou em julgado no processo anterior.",
      "A questão prejudicial, relativa à paternidade, não é alcançada pela coisa julgada, pois a cognição judicial foi restrita a provas documentais e testemunhais.",
      "A questão prejudicial, relativa à paternidade, é atingida pela coisa julgada, e o novo processo deve ser extinto sem resolução do mérito."
    ],
    "certa": 3,
    "porque": "Decidida expressamente, com contraditório e prova, a questão prejudicial da paternidade faz coisa julgada e impede nova ação de investigação sobre o mesmo fato (CPC · Art. 503).",
    "origem": "real",
    "fonte": "FGV · OAB 22º Exame · Questão 57"
  },
  {
    "id": "real-fgv-oab22-q58",
    "leiId": "cpc",
    "numero": "916",
    "ref": "CPC · Art. 916",
    "area": "Processo",
    "q": "Jair promove ação em face de Carlos para cobrar uma dívida proveniente de contrato (não escrito) de prestação de serviços celebrado pelas partes. Com o trânsito em julgado da sentença que condenou Carlos a pagar o valor devido, Jair requer o cumprimento de sentença. O executado foi intimado regularmente na pessoa do seu advogado. No prazo da impugnação, deposita o correspondente a 30% do valor devido e requer o parcelamento do remanescente em até 6 (seis) prestações. O juiz defere o pedido do executado, fundamentando sua decisão no princípio da menor onerosidade, mas o exequente se insurge por intermédio de agravo de instrumento, alegando que o parcelamento legal não se aplica ao cumprimento de sentença. Diante da situação hipotética, a decisão do juiz está",
    "alts": [
      "correta, pois o parcelamento legal pode ser aplicado no caso de cumprimento de sentença.",
      "equivocada, tendo em vista que só poderia deferir se fosse feito depósito de 50%.",
      "equivocada, pois há vedação expressa para a concessão do parcelamento legal no caso de cumprimento de sentença.",
      "correta, pois sempre se deve encontrar a forma mais efetiva para a execução."
    ],
    "certa": 2,
    "porque": "O parcelamento legal da execução não se aplica ao cumprimento de sentença (CPC · Art. 916).",
    "origem": "real",
    "fonte": "FGV · OAB 22º Exame · Questão 58"
  },
  {
    "id": "real-fgv-oab22-q60",
    "leiId": "codigo-penal",
    "numero": "17",
    "ref": "CP · Art. 17",
    "area": "Penal",
    "q": "Acreditando estar grávida, Pâmela, 18 anos, desesperada porque ainda morava com os pais e eles sequer a deixavam namorar, utilizando um instrumento próprio, procura eliminar o feto sozinha no banheiro de sua casa, vindo a sofrer, em razão de tal comportamento, lesão corporal de natureza grave. Encaminhada ao hospital para atendimento médico, fica constatado que, na verdade, ela não se achava e nunca esteve grávida. O Hospital, todavia, é obrigado a noticiar o fato à autoridade policial, tendo em vista que a jovem de 18 anos chegou ao local em situação suspeita, lesionada. Diante disso, foi instaurado procedimento administrativo investigatório próprio e, com o recebimento dos autos, o Ministério Público ofereceu denúncia em face de Pâmela pela prática do crime de “aborto provocado pela gestante”, qualificado pelo resultado de lesão corporal grave, nos termos dos Art. 124 c/c o Art. 127, ambos do Código Penal. Diante da situação narrada, assinale a opção que apresenta a alegação do advogado de Pâmela.",
    "alts": [
      "A atipicidade de sua conduta.",
      "O afastamento da qualificadora, tendo em vista que esta somente pode ser aplicada aos crimes de aborto provocado por terceiro, com ou sem consentimento da gestante, mas não para o delito de autoaborto de Pâmela.",
      "A desclassificação para o crime de lesão corporal grave, afastando a condenação pelo aborto.",
      "O reconhecimento da tentativa do crime de aborto qualificado pelo resultado."
    ],
    "certa": 0,
    "porque": "Não havendo gravidez, é absolutamente impróprio o objeto do aborto pretendido, configurando crime impossível e atipicidade da conduta (CP · Art. 17).",
    "origem": "real",
    "fonte": "FGV · OAB 22º Exame · Questão 60"
  },
  {
    "id": "real-fgv-oab22-q61",
    "leiId": "eca",
    "numero": "241-B",
    "ref": "ECA · Art. 241-B",
    "area": "Infância",
    "q": "Mariano, 59 anos de idade, possuía em sua residência 302 vídeos e fotografias com cenas de sexo explícito envolvendo adolescentes. Descobertos os fatos, foi denunciado pela prática de 302 crimes do Art. 241-B da Lei nº 8.069/90 (“Adquirir, possuir ou armazenar, por qualquer meio, fotografia, vídeo ou outra forma de registro que contenha cena de sexo explícito ou pornográfica envolvendo criança ou adolescente”), em concurso material, sendo descrito que possuía o material proibido. Os adolescentes das imagens não foram localizados. Encerrada a instrução e confirmados os fatos, o Ministério Público pugnou pela condenação nos termos da denúncia. Em sede de alegações finais, diante da confissão do acusado e sendo a prova inquestionável, sob o ponto de vista técnico, o advogado de Mariano deverá pleitear",
    "alts": [
      "a absolvição de Mariano, tendo em vista que ele não participava de nenhuma das cenas de sexo explícito envolvendo adolescente.",
      "o reconhecimento de crime único do Art. 241-B da Lei nº 8.069/90.",
      "o reconhecimento do concurso formal de crimes entre os 302 delitos praticados.",
      "a extinção da punibilidade do acusado, em razão do desinteresse dos adolescentes em ver Mariano processado."
    ],
    "certa": 1,
    "porque": "Possuir ou armazenar vários registros pornográficos envolvendo adolescentes configura crime único, e não um crime por arquivo (ECA · Art. 241-B).",
    "origem": "real",
    "fonte": "FGV · OAB 22º Exame · Questão 61"
  },
  {
    "id": "real-fgv-oab22-q62",
    "leiId": "codigo-penal",
    "numero": "115",
    "ref": "CP · Art. 115",
    "area": "Penal",
    "q": "No dia 15 de abril de 2011, João, nascido em 18 de maio de 1991, foi preso em flagrante pela prática do crime de furto simples, sendo, em seguida, concedida liberdade provisória. A denúncia somente foi oferecida e recebida em 18 de abril de 2014, ocasião em que o juiz designou o dia 18 de junho de 2014 para a realização da audiência especial de suspensão condicional do processo oferecida pelo Ministério Público. A proposta foi aceita pelo acusado e pela defesa técnica, iniciando-se o período de prova naquele mesmo dia. Três meses depois, não tendo o acusado cumprido as condições estabelecidas, a suspensão foi revogada, o que ocorreu em decisão datada de 03 de outubro de 2014. Ao final da fase instrutória, a pretensão punitiva foi acolhida, sendo aplicada ao acusado a pena de 01 ano de reclusão em regime aberto, substituída por restritiva de direitos. A sentença condenatória foi publicada em 19 de maio de 2016, tendo transitado em julgado para a acusação. Intimado da decisão respectiva, João procura você, na condição de advogado(a), para saber sobre eventual prescrição, pois tomou conhecimento de que a pena de 01 ano, em tese, prescreve em 04 anos, mas que, no caso concreto, por força da menoridade relativa, deve o prazo ser reduzido de metade. Diante desse quadro, você, como advogado(a), deverá esclarecer que",
    "alts": [
      "ocorreu a prescrição da pretensão punitiva entre a data do fato e a do recebimento da denúncia.",
      "ocorreu a prescrição da pretensão punitiva entre a data do recebimento da denúncia e a da publicação da sentença condenatória.",
      "ocorreu a prescrição da pretensão executória entre a data do recebimento da denúncia e a da publicação da sentença condenatória.",
      "não há que se falar em prescrição, no caso apresentado."
    ],
    "certa": 3,
    "porque": "Computados o prazo prescricional reduzido pela idade e a suspensão do processo durante o período de prova, não ocorreu prescrição no caso (CP · Art. 115).",
    "origem": "real",
    "fonte": "FGV · OAB 22º Exame · Questão 62"
  },
  {
    "id": "real-fgv-oab22-q63",
    "leiId": "codigo-penal",
    "numero": "20",
    "ref": "CP · Art. 20",
    "area": "Penal",
    "q": "Tony, a pedido de um colega, está transportando uma caixa com cápsulas que acredita ser de remédios, sem ter conhecimento que estas, na verdade, continham Cloridrato de Cocaína em seu interior. Por outro lado, José transporta em seu veículo 50g de Cannabis Sativa L. (maconha), pois acreditava que poderia ter pequena quantidade do material em sua posse para fins medicinais. Ambos foram abordados por policiais e, diante da apreensão das drogas, denunciados pela prática do crime de tráfico de entorpecentes. Considerando apenas as informações narradas, o advogado de Tony e José deverá alegar em favor dos clientes, respectivamente, a ocorrência de",
    "alts": [
      "erro de tipo, nos dois casos.",
      "erro de proibição, nos dois casos.",
      "erro de tipo e erro de proibição.",
      "erro de proibição e erro de tipo."
    ],
    "certa": 2,
    "porque": "O erro sobre elemento do tipo exclui o dolo, e o erro de proibição, do art. 21, diz respeito à consciência da ilicitude do fato (CP · Art. 20).",
    "origem": "real",
    "fonte": "FGV · OAB 22º Exame · Questão 63"
  },
  {
    "id": "real-fgv-oab22-q64",
    "leiId": "codigo-penal",
    "numero": "70",
    "ref": "CP · Art. 70",
    "area": "Penal",
    "q": "Gilson, 35 anos, juntamente com seu filho Rafael, de 15 anos, em dificuldades financeiras, iniciaram atos para a subtração de um veículo automotor. Gilson portava arma de fogo e, quando a vítima tentou empreender fuga, ele efetua disparos contra ela, a fim de conseguir subtrair o carro. O episódio levou o proprietário do automóvel a falecer. Apesar disso, os agentes não levaram o veículo, já que outras pessoas que estavam no local chamaram a Polícia. Descobertos os fatos, Gilson é denunciado pelo crime de latrocínio consumado e corrupção de menores em concurso formal, sendo ao final da instrução, após confessar os fatos, condenado à pena mínima de 20 anos pelo crime do Art. 157, § 3º, do Código Penal, e à pena mínima de 01 ano pelo delito de corrupção de menores, não havendo reconhecimento de quaisquer agravantes ou atenuantes. Reconhecido, porém, o concurso formal de crimes, ao invés de as penas serem somadas, a pena mais grave foi aumentada de 1/6, resultando em um total de 23 anos e 04 meses de reclusão. Considerando a situação narrada, o advogado de Gilson poderia pleitear, observando a jurisprudência dos Tribunais Superiores, em sede de recurso de apelação,",
    "alts": [
      "a aplicação da regra do cúmulo material em detrimento da exasperação, pelo concurso formal de crimes.",
      "a aplicação da pena intermediária abaixo do mínimo legal, em razão do reconhecimento da atenuante da confissão espontânea.",
      "o reconhecimento da modalidade tentada do latrocínio, já que o veículo automotor não foi subtraído.",
      "o afastamento da condenação por corrupção de menor, pela natureza material do delito."
    ],
    "certa": 0,
    "porque": "No concurso formal, se a exasperação resultar pena maior que a do cúmulo material, aplica-se a regra mais benéfica do cúmulo material (CP · Art. 70).",
    "origem": "real",
    "fonte": "FGV · OAB 22º Exame · Questão 64"
  },
  {
    "id": "real-fgv-oab22-q65",
    "leiId": "cpp",
    "numero": "581",
    "ref": "CPP · Art. 581",
    "area": "Processo",
    "q": "Daniel foi autor de um crime de homicídio doloso consumado em desfavor de William. Após a denúncia e ao fim da primeira fase do procedimento bifásico dos crimes dolosos contra a vida, Daniel foi pronunciado. Inconformado, o advogado do acusado interpôs o recurso cabível, mas o juiz de primeira instância, ao realizar o primeiro juízo de admissibilidade, negou seguimento ao recurso. Novamente inconformado com a decisão, o defensor de Daniel impetrou nova medida. Considerando a situação narrada, assinale a opção que indica o recurso interposto da decisão de pronúncia e a medida para combater a decisão que denegou o recurso anterior, respectivamente.",
    "alts": [
      "Apelação e Recurso em Sentido Estrito.",
      "Recurso em Sentido Estrito e novo Recurso em Sentido Estrito.",
      "Recurso em Sentido Estrito e Carta Testemunhável.",
      "Apelação e Carta Testemunhável."
    ],
    "certa": 2,
    "porque": "Da decisão de pronúncia cabe recurso em sentido estrito e, denegado o recurso, carta testemunhável, prevista no art. 639 (CPP · Art. 581).",
    "origem": "real",
    "fonte": "FGV · OAB 22º Exame · Questão 65"
  },
  {
    "id": "real-fgv-oab22-q66",
    "leiId": "cpp",
    "numero": "158",
    "ref": "CPP · Art. 158",
    "area": "Processo",
    "q": "Fagner, irmão de Vitor, compareceu à Delegacia e narrou que foi vítima de agressões que lhe causaram lesão corporal de natureza leve. Afirmou Fagner, em sede policial, que Vitor desferiu um soco em seu rosto, deixando a agressão vestígios, mas esclareceu que não necessitou de atendimento médico. Apesar de demonstrar interesse inequívoco em ver seu irmão responsabilizado criminalmente pelo ato praticado, não assinou termo de representação formal, além de não realizar exame de corpo de delito. Vitor foi denunciado pela prática do crime do Art. 129, § 9º, do Código Penal. Durante a instrução, Fagner não foi localizado para ser ouvido, não havendo outras testemunhas presenciais. Vitor, em seu interrogatório, contudo, confirmou que desferiu um soco no rosto de seu irmão. Em relação aos documentos do processo, consta apenas a Folha de Antecedentes Criminais do acusado. Considerando apenas as informações narradas na hipótese, assinale a afirmativa correta.",
    "alts": [
      "O processo deve ser extinto sem julgamento do mérito, pois a representação do ofendido necessariamente deve ser expressa e formal.",
      "Não existe prova da materialidade, pois, quando a infração penal deixa vestígios, o exame de corpo de delito é indispensável, não podendo supri-lo a confissão do acusado.",
      "Não existe prova da materialidade, pois o Código de Processo Penal apenas admite o exame de corpo de delito direto.",
      "Existe prova da materialidade, pois o Código de Processo Penal admite a figura do exame de corpo de delito indireto e este ocorreu no caso concreto."
    ],
    "certa": 1,
    "porque": "Quando a infração deixa vestígios, o exame de corpo de delito é indispensável e a confissão do acusado não pode supri-lo (CPP · Art. 158).",
    "origem": "real",
    "fonte": "FGV · OAB 22º Exame · Questão 66"
  },
  {
    "id": "real-fgv-oab22-q67",
    "leiId": "cpp",
    "numero": "2",
    "ref": "CPP · Art. 2º",
    "area": "Processo",
    "q": "Em 23 de novembro de 2015 (segunda feira), sendo o dia seguinte dia útil em todo o país, Técio, advogado de defesa de réu em ação penal de natureza condenatória, é intimado da sentença condenatória de seu cliente. No curso do prazo recursal, porém, entrou em vigor nova lei de natureza puramente processual, que alterava o Código de Processo Penal e passava a prever que o prazo para apresentação de recurso de apelação seria de 03 dias e não mais de 05 dias. No dia 30 de novembro de 2015, dia útil, Técio apresenta recurso de apelação acompanhado das respectivas razões. Considerando a hipótese narrada, o recurso do advogado é",
    "alts": [
      "intempestivo, aplicando-se o princípio do tempus regit actum (o tempo rege o ato), e o novo prazo recursal deve ser observado.",
      "tempestivo, aplicando-se o princípio do tempus regit actum (o tempo rege o ato), e o antigo prazo recursal deve ser observado.",
      "intempestivo, aplicando-se o princípio do tempus regit actum (o tempo rege o ato), e o antigo prazo recursal deve ser observado.",
      "tempestivo, aplicando-se o princípio constitucional da irretroatividade da lei mais gravosa, e o antigo prazo recursal deve ser observado."
    ],
    "certa": 1,
    "porque": "A lei processual penal tem aplicação imediata, mas o prazo recursal já em curso é regido pela lei vigente ao seu início, pelo tempus regit actum (CPP · Art. 2º).",
    "origem": "real",
    "fonte": "FGV · OAB 22º Exame · Questão 67"
  },
  {
    "id": "real-fgv-oab22-q68",
    "leiId": "cpp",
    "numero": "229",
    "ref": "CPP · Art. 229",
    "area": "Processo",
    "q": "Durante audiência de instrução e julgamento em processo em que é imputada a José a prática de um crime de roubo majorado pelo concurso de agentes, Laís e Lívia, testemunhas de acusação, divergem em suas declarações. Laís garante que presenciou o crime e que dois eram os autores do delito; já Lívia também diz que estava presente, mas afirma que José estava sozinho quando o crime foi cometido. A vítima não foi localizada para prestar depoimento. Diante dessa situação, poderá o advogado de José requerer",
    "alts": [
      "a realização de contradita das testemunhas.",
      "a realização de acareação das testemunhas.",
      "a instauração de incidente de falsidade.",
      "a suspensão do processo até a localização da vítima, para superar divergência."
    ],
    "certa": 1,
    "porque": "Havendo divergência entre testemunhas sobre fato relevante, pode ser requerida a acareação entre elas (CPP · Art. 229).",
    "origem": "real",
    "fonte": "FGV · OAB 22º Exame · Questão 68"
  },
  {
    "id": "real-fgv-oab22-q69",
    "leiId": "cpp",
    "numero": "95",
    "ref": "CPP · Art. 95",
    "area": "Processo",
    "q": "Ricardo foi denunciado, perante a 1ª Vara Criminal de determinada cidade, pela prática de crime de associação para o tráfico com mais 04 outros indivíduos, destacando a denúncia o local, o período e a existência de outros indivíduos não identificados, integrantes da mesma associação. Foi condenado em primeira instância e foi mantida a prisão preventiva, apresentando a defesa recurso de apelação. No dia seguinte da condenação, na cadeia, Ricardo vem a ser notificado em razão de denúncia diversa oferecida pelo Ministério Público, agora perante a 2ª Vara Criminal da mesma cidade, pela prática do mesmo crime de associação para o tráfico, em iguais período e local da primeira denúncia, mas, dessa vez, foram denunciados também os indivíduos não identificados mencionados no primeiro processo. Ricardo, então, entra em contato com seu advogado, informando da nova notificação. Considerando a situação narrada, caberá ao advogado de Ricardo apresentar exceção de",
    "alts": [
      "litispendência.",
      "coisa julgada.",
      "incompetência.",
      "ilegitimidade."
    ],
    "certa": 0,
    "porque": "Denunciado o mesmo fato, no mesmo período e local, em dois processos, cabe exceção de litispendência (CPP · Art. 95).",
    "origem": "real",
    "fonte": "FGV · OAB 22º Exame · Questão 69"
  },
  {
    "id": "real-fgv-oab22-q70",
    "leiId": "clt",
    "numero": "458",
    "ref": "CLT · Art. 458",
    "area": "Trabalho",
    "q": "Lino trabalha como diagramador na sociedade empresária XYZ Ltda., localizada em um grande centro urbano, e recebe do empregador, além do salário, moradia e plano de assistência odontológica, graciosamente. Sobre o caso narrado, de acordo com a CLT, assinale a afirmativa correta.",
    "alts": [
      "Ambos os benefícios serão incorporados ao salário de Lino.",
      "Somente o benefício da habitação será integrado ao salário de Lino.",
      "Nenhum dos benefícios será incorporado ao salário de Lino.",
      "Somente o benefício do plano de assistência odontológica será integrado ao salário de Lino."
    ],
    "certa": 1,
    "porque": "A habitação fornecida habitualmente por liberalidade integra o salário; o plano de assistência odontológica não é considerado salário (CLT · Art. 458).",
    "origem": "real",
    "fonte": "FGV · OAB 22º Exame · Questão 70"
  },
  {
    "id": "real-fgv-oab22-q71",
    "leiId": "clt",
    "numero": "469",
    "ref": "CLT · Art. 469",
    "area": "Trabalho",
    "q": "Célio e Paulo eram funcionários da sociedade empresária Minério Ltda. e trabalhavam no município do Rio de Janeiro. Por necessidade de serviço, eles foram deslocados para trabalhar em outros municípios. Célio continuou morando no mesmo lugar, porque o município em que passou a laborar era contíguo ao Rio de Janeiro. Paulo, no entanto, mudou-se definitivamente, com toda a família, para o município em que passou a trabalhar, distante 350 km do Rio de Janeiro. Dois anos depois, ambos foram dispensados. A sociedade empresária nada pagou aos funcionários quando das transferências de locais de trabalho, salvo a despesa com a mudança de Paulo. Ambos ajuizaram ações trabalhistas. A partir da hipótese sugerida, assinale a afirmativa correta.",
    "alts": [
      "Célio e Paulo não têm direito ao adicional de transferência.",
      "Apenas Paulo tem direito ao adicional de transferência.",
      "Apenas Célio tem direito ao adicional de transferência.",
      "Ambos têm direito ao adicional de transferência."
    ],
    "certa": 0,
    "porque": "Não há adicional de transferência sem mudança de domicílio ou quando a transferência é definitiva, como nos casos de Célio e Paulo (CLT · Art. 469).",
    "origem": "real",
    "fonte": "FGV · OAB 22º Exame · Questão 71"
  },
  {
    "id": "real-fgv-oab22-q73",
    "leiId": "clt",
    "numero": "193",
    "ref": "CLT · Art. 193",
    "area": "Trabalho",
    "q": "Na convenção coletiva de determinada categoria, ficou estipulado que o adicional de periculosidade seria pago na razão de 15% sobre o salário-base, pois, comprovadamente, os trabalhadores permaneciam em situação de risco durante metade da jornada cumprida. Sobre a cláusula em questão, assinale a afirmativa correta.",
    "alts": [
      "A cláusula não é válida, pois se trata de norma de ordem pública.",
      "A validade da cláusula depende de homologação judicial.",
      "A cláusula é válida, porque a Constituição da República garante eficácia aos acordos e às convenções coletivas.",
      "A legalidade da cláusula será avaliada pelo juiz, porque a Lei e o TST são silentes a respeito."
    ],
    "certa": 0,
    "porque": "O adicional de periculosidade é norma de ordem pública de 30% sobre o salário-base, não podendo convenção coletiva reduzi-lo a 15% (CLT · Art. 193).",
    "origem": "real",
    "fonte": "FGV · OAB 22º Exame · Questão 73"
  },
  {
    "id": "real-fgv-oab22-q76",
    "leiId": "clt",
    "numero": "790-A",
    "ref": "CLT · Art. 790-A",
    "area": "Trabalho",
    "q": "Lucas é vigilante. Nessa condição, trabalhou como terceirizado durante um ano em um estabelecimento comercial privado e, a seguir, em um órgão estadual da administração direta, no qual permaneceu por dois anos. Dispensado, ajuizou ação contra o ex-empregador e contra os dois tomadores dos seus serviços (a empresa privada e o Estado), pleiteando o pagamento de horas extras durante todo o período contratual e a responsabilidade subsidiária dos tomadores nos respectivos períodos em que receberam o serviço. A sentença julgou procedente o pedido e os réus pretendem recorrer. Em relação às custas, com base nos ditames da CLT, assinale a afirmativa correta.",
    "alts": [
      "Cada réu deverá recolher 1/3 das custas.",
      "Havendo participação do Estado, ninguém pagará custas.",
      "Somente o Estado ficará dispensado das custas.",
      "Cada réu deverá recolher a integralidade das custas."
    ],
    "certa": 2,
    "porque": "São isentos de custas os entes públicos indicados em lei, como o Estado, mas não a empresa privada tomadora dos serviços (CLT · Art. 790-A).",
    "origem": "real",
    "fonte": "FGV · OAB 22º Exame · Questão 76"
  },
  {
    "id": "real-fgv-oab22-q77",
    "leiId": "cpc",
    "numero": "914",
    "ref": "CPC · Art. 914",
    "area": "Trabalho",
    "q": "Expedida carta precatória executória numa demanda trabalhista, o juízo deprecante cita o devedor para pagamento, mas ele permanece inerte. Então, o oficial de justiça retorna e penhora um dos imóveis do executado, avaliando-o e garantindo o juízo. Imediatamente o executado ajuíza embargos de devedor, alegando que o bem penhorado foi subavaliado, apresentando a documentação que entende provar que o valor de mercado do bem é muito superior àquele lançado no auto pelo oficial de justiça. Sobre a hipótese apresentada, de acordo com a legislação em vigor e o entendimento consolidado do TST, assinale a opção que, justificadamente, indica o juízo competente para apreciar os embargos.",
    "alts": [
      "O juízo deprecante é competente, pois dele se origina a execução.",
      "O julgamento poderá competir aos juízos deprecante ou ao deprecado, porque a Lei não traz previsão.",
      "O juízo deprecado será competente, porque a matéria se refere a suposto vício na penhora.",
      "A Lei e a jurisprudência são omissas a respeito, daí porque a parte poderá escolher qual dos juízos apreciará os embargos."
    ],
    "certa": 2,
    "porque": "Na execução por carta precatória, embargos sobre vício ou subavaliação da penhora são apreciados pelo juízo deprecado (CPC · Art. 914).",
    "origem": "real",
    "fonte": "FGV · OAB 22º Exame · Questão 77"
  },
  {
    "id": "real-fgv-oab22-q78",
    "leiId": "cpc",
    "numero": "700",
    "ref": "CPC · Art. 700",
    "area": "Trabalho",
    "q": "Jorge foi dispensado e, no dia designado para homologação da ruptura contratual, a empresa informou que não tinha dinheiro para pagar a indenização. O TRCT estava preenchido, com o valor total de R$ 5.000,00 que Jorge deveria receber. Diante da situação narrada pela empresa e da extrema necessidade de Jorge, o sindicato concordou em fazer a homologação apenas para liberar o FGTS e permitir o acesso ao seguro-desemprego, lançando no TRCT um carimbo de que nada havia sido pago. Jorge, então, ajuizou ação monitória na Justiça do Trabalho, cobrando a dívida de R$ 5.000,00. Sobre a situação narrada, assinale a afirmativa correta.",
    "alts": [
      "O comportamento de Jorge é viável, sendo que, nesse caso, o juiz expedirá mandado de pagamento, nos moldes do CPC.",
      "Na Justiça do Trabalho, a ação monitória somente é possível em causas de até dois salários mínimos, sendo que da sentença não caberá recurso, o que não é a hipótese retratada.",
      "Jorge deveria ajuizar ação de execução de título extrajudicial, que é a natureza jurídica do TRCT preenchido, mas não quitado.",
      "Jorge agiu mal, porque não cabe ação monitória na Justiça do Trabalho, em razão da incompatibilidade de procedimentos."
    ],
    "certa": 0,
    "porque": "O TRCT com valor certo e anotação de não pagamento é prova escrita suficiente para ação monitória, aplicável ao processo do trabalho (CPC · Art. 700).",
    "origem": "real",
    "fonte": "FGV · OAB 22º Exame · Questão 78"
  },
  {
    "id": "real-fgv-oab22-q79",
    "leiId": "cpc",
    "numero": "343",
    "ref": "CPC · Art. 343",
    "area": "Trabalho",
    "q": "A sociedade empresária Sanear Conservação e Limpeza Ltda. ajuizou ação de consignação em pagamento em face do exempregado Pedro Braga, afirmando que ele se negava a receber as verbas resilitórias a que faria jus. Citado, Pedro Braga apresentou resposta sob a forma de contestação e reconvenção, postulando diversos direitos alegadamente lesados e incluindo no polo passivo a sociedade empresária Réptil Imobiliária, tomadora dos serviços terceirizados do empregado, requerendo dela a responsabilidade subsidiária. Diante da situação retratada e da norma de regência, assinale a afirmativa correta.",
    "alts": [
      "Não é possível, em sede de reconvenção, ajuizar ação contra quem não é parte na lide principal.",
      "A pretensão de Pedro somente se viabilizará se a sociedade empresária Réptil Imobiliária concordar em figurar na reconvenção.",
      "Não há óbice a se incluir na reconvenção pessoa que não figure na lide original.",
      "A Lei processual é omissa a respeito; assim ficará a critério do juiz aceitar a inclusão da sociedade empresária Réptil Imobiliária."
    ],
    "certa": 2,
    "porque": "A reconvenção pode ser proposta contra o autor e terceiro que não figurava na lide original (CPC · Art. 343).",
    "origem": "real",
    "fonte": "FGV · OAB 22º Exame · Questão 79"
  },
  {
    "id": "real-fgv-oab22-q80",
    "leiId": "clt",
    "numero": "897",
    "ref": "CLT · Art. 897",
    "area": "Trabalho",
    "q": "Em reclamação trabalhista que se encontra na fase de execução, o executado apresentou exceção de pré-executividade. Após ser conferida vista à parte contrária, o juiz julgou-a procedente e reconheceu a nulidade da citação e de todos os atos subsequentes, determinando nova citação para que o réu pudesse contestar a demanda. Considerando essa situação e o que dispõe a CLT, assinale a opção que indica o recurso que o exequente deverá apresentar para tentar reverter a decisão.",
    "alts": [
      "Apelação.",
      "Agravo de Petição.",
      "Recurso de Revista.",
      "Recurso Ordinário."
    ],
    "certa": 1,
    "porque": "Da decisão que acolhe exceção de pré-executividade e extingue a execução por nulidade da citação cabe agravo de petição (CLT · Art. 897).",
    "origem": "real",
    "fonte": "FGV · OAB 22º Exame · Questão 80"
  }
];
