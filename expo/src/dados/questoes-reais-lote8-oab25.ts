// Questões REAIS de prova oficial pública — LOTE 8 (2027-01-02):
// FGV, Exame de Ordem Unificado OAB 25º (XXV, 08/04/2018),
// 1ª fase, Tipo 1 (Branca).
// Caderno, gabarito preliminar e comunicado oficial
// (s.oab.org.br):
// 25 caderno Tipo 1
// https://s.oab.org.br/arquivos/2019/10/0a7c96e3-141b-4627-b7f3-dd5b5db062d0.pdf
// 25 gabaritos preliminares
// https://s.oab.org.br/arquivos/2019/10/4ec4500e-8317-4ff4-ade3-360c4041cf43.pdf
// 25 comunicado sem anulações, mantido integralmente o
// gabarito publicado em 08/04/2018 (08/05/2018)
// https://s.oab.org.br/arquivos/2019/10/846ba0b0-e402-4252-bac7-083324df7b0b.pdf
// Hashes SHA-256 conferidos na coleta:
// 25 caderno    82a15906e1b0ac7b4f36cc756f4b8e194a3bff2bb6ce7a3bffeb0b8ea64b729a
// 25 gabarito   61b385746370227a5265509725ba10abb4f07710ef64838acc6661f3c0cf102d
// 25 comunicado 3f7e78ecc10d6d43de4647596ad390c45a4bc781a662bba6373b3eb6090c0630
// Nota sobre o gabarito: não foi localizado gabarito
// definitivo separado no s.oab.org.br — a página oficial do
// XXV Exame lista apenas os gabaritos preliminares; após a
// análise dos recursos, o comunicado oficial de 08/05/2018
// informou que não foram realizadas anulações nas questões
// objetivas, sendo mantido integralmente o gabarito
// publicado em 08/04/2018. Por isso as letras são as do
// gabarito preliminar mantido, sem rotulá-lo de definitivo.
// "certa" é o índice da letra do gabarito preliminar mantido
// do Tipo 1 (A=0, B=1, C=2, D=3).
// Examinadas 80; entraram 60 ligadas a artigo existente do
// pacote (31 leis).
// Fora: 20 — nenhuma anulada (comunicado de 08/05/2018),
// 2 de Filosofia (questões 9 e 10) e 18 sem artigo claro no
// pacote (questões 1, 4 e 6: só Código de Ética e Disciplina
// sem âncora no EAOAB; questão 11: não recepção de lei
// anterior à CF/88, sem artigo único claro; questão 18:
// Convenção Americana sobre os Direitos Humanos, expulsão
// coletiva de estrangeiros; questão 19: Convenção 169 da
// OIT, consulta aos povos indígenas; questão 20: Convenção
// da Apostila de Haia, legalização de diploma estrangeiro;
// questão 27: Lei 8.112/1990 (sindicância e suspensão);
// questão 29: Lei 8.112/1990 (estágio probatório e
// exoneração); questão 30: Lei 8.987/1995 (concessão e
// caducidade); questão 31: Lei 13.019/2014 (termo de
// colaboração e chamamento público); questão 32:
// desapropriação indireta (Decreto-Lei 3.365/1941), sem
// artigo claro no pacote; questão 33: Lei 9.985/2000 (SNUC)
// e TAC da Lei 7.347/1985; questão 34: Lei 12.305/2010
// (plano intermunicipal de resíduos sólidos); questão 44:
// limite de desconto de crédito consignado, entendimento do
// STJ e lei específica, sem artigo claro no CDC do pacote;
// questão 46: arrendamento mercantil (Lei 6.099/1974);
// questão 48: nota promissória e cláusula à ordem (Lei
// Uniforme de Genebra); questão 49: nota promissória
// vinculada a contrato de abertura de crédito, súmulas do
// STJ, sem artigo claro no pacote).
// Licença/uso: questão de exame público com fonte citada, tese do
// ato oficial (Lei 9.610/1998, art. 8º, IV); nenhuma licença da
// FGV/OAB foi concedida nem é alegada — uso comercial em app pago
// pede confirmação de advogado (ver ATRIBUICOES.md). Enunciado e
// alternativas são os da prova; o "porque" é da Lexia, ligado ao
// artigo do pacote. Alternativas são embaralhadas na exibição.
// Integração em questoes.ts é do coordenador (este arquivo ainda
// não é importado).
import type { Questao } from "./questoes.ts";

export const QUESTOES_REAIS_LOTE8_OAB25: Questao[] = [
  {
    "id": "real-fgv-oab25-q2",
    "leiId": "estatuto-advocacia",
    "numero": "56",
    "ref": "EAOAB · Art. 56",
    "area": "Processo",
    "q": "Em determinada sessão do Conselho Seccional da OAB do Estado da Bahia, compareceram Arthur, Presidente do Conselho Federal da OAB; Daniel, Conselheiro Federal da OAB, integrante da delegação da Bahia, e Carlos, ex-Presidente do Conselho Seccional da OAB do Estado da Bahia. De acordo com o Estatuto da OAB, para as deliberações nessa sessão,",
    "alts": [
      "Arthur tem direito a voz e voto. Daniel e Carlos têm direito somente a voz.",
      "Daniel tem direito a voz e voto. Arthur e Carlos têm direito somente a voz.",
      "Daniel e Carlos têm direito a voz e voto. Arthur tem direito somente a voz.",
      "Arthur, Daniel e Carlos têm direito somente a voz."
    ],
    "certa": 3,
    "porque": "O Presidente do Conselho Federal e os Conselheiros Federais da delegação têm direito a voz nas sessões do Conselho Seccional, assim como os ex-presidentes do Seccional, membros honorários vitalícios somente com direito a voz (EAOAB · Art. 56).",
    "origem": "real",
    "fonte": "FGV · OAB 25º Exame · Questão 2"
  },
  {
    "id": "real-fgv-oab25-q3",
    "leiId": "estatuto-advocacia",
    "numero": "77",
    "ref": "EAOAB · Art. 77",
    "area": "Processo",
    "q": "O Tribunal de Ética e Disciplina de certo Conselho Seccional da OAB decidiu pela suspensão preventiva do advogado Hélio, acusado em processo disciplinar. Hélio, todavia, interpôs o recurso cabível contra tal decisão. Considerando as regras sobre os recursos em processos que tramitam perante a OAB, bem como a situação descrita, assinale a afirmativa correta.",
    "alts": [
      "Em regra, os recursos em processos que tramitam perante a OAB têm efeito suspensivo. Assim, no caso narrado, o recurso interposto por Hélio será dotado do aludido efeito.",
      "Em regra, os recursos em processos que tramitam perante a OAB não têm efeito suspensivo. Todavia, nesse caso, excepcionalmente, pode ser atribuído o efeito, se demonstrada a probabilidade de provimento ou se, sendo relevante a fundamentação, o recorrente indicar risco de dano grave ou de difícil reparação.",
      "Em regra, os recursos em processos que tramitam perante a OAB têm efeito suspensivo. Todavia, o recurso manejado por Hélio se inclui em hipótese excepcional, na qual é vedado o efeito suspensivo.",
      "Em regra, os recursos em processos que tramitam perante a OAB não têm efeito suspensivo, não sendo permitida a concessão de tal efeito por decisão da autoridade julgadora. Assim, no caso narrado, o recurso interposto por Hélio não será dotado de efeito suspensivo."
    ],
    "certa": 2,
    "porque": "Todos os recursos têm efeito suspensivo, exceto, entre outros, os que tratam de suspensão preventiva decidida pelo Tribunal de Ética e Disciplina (EAOAB · Art. 77).",
    "origem": "real",
    "fonte": "FGV · OAB 25º Exame · Questão 3"
  },
  {
    "id": "real-fgv-oab25-q5",
    "leiId": "estatuto-advocacia",
    "numero": "20",
    "ref": "EAOAB · Art. 20",
    "area": "Processo",
    "q": "Enzo, regularmente inscrito junto à OAB, foi contratado como empregado de determinada sociedade limitada, a fim de exercer atividades privativas de advogado. Foi celebrado, por escrito, contrato individual de trabalho, o qual estabelece que Enzo se sujeitará a regime de dedicação exclusiva. A jornada de trabalho acordada de Enzo é de oito horas diárias. Frequentemente, porém, é combinado que Enzo não compareça à sede da empresa pela manhã, durante a qual deve ficar, por três horas, “de plantão”, ou seja, à disposição do empregador, aguardando ordens. Nesses dias, posteriormente, no período da tarde, dirige-se à sede, a fim de exercer atividades no local, pelo período contínuo de seis horas. Considerando o caso narrado e a disciplina do Estatuto da Advocacia e da OAB, bem como do seu Regulamento Geral, assinale a afirmativa correta.",
    "alts": [
      "É vedada a pactuação de dedicação exclusiva. Deverão ser remuneradas como extraordinárias as horas diárias excedentes a quatro horas contínuas, incluindo-se as horas cumpridas por Enzo na sede da empresa, bem como as horas que ele permanece em sede externa, executando tarefas ou meramente aguardando ordens do empregador.",
      "É autorizada a pactuação do regime de dedicação exclusiva. Deverão ser remuneradas como extraordinárias as horas que excederem a jornada de oito horas diárias, o que inclui as horas cumpridas por Enzo na sede da empresa ou efetivamente executando atividades externas ordenadas pelo empregador. As horas em que Enzo apenas aguarda as ordens fora da sede são consideradas somente para efeito de compensação de horas.",
      "É autorizada a pactuação do regime de dedicação exclusiva. Deverão ser remuneradas como extraordinárias as horas que excederem a jornada de oito horas diárias, o que inclui tanto as horas cumpridas por Enzo na sede da empresa como as horas em que ele permanece em sede externa, executando tarefas ou meramente aguardando ordens do empregador.",
      "É autorizada a pactuação do regime de dedicação exclusiva. Deverão ser remuneradas como extraordinárias as horas que excederem a jornada de nove horas diárias, o que inclui as horas cumpridas por Enzo na sede da empresa ou efetivamente executando atividades externas ordenadas pelo empregador. As horas em que Enzo apenas aguarda as ordens fora da sede são consideradas somente para efeito de compensação de horas."
    ],
    "certa": 2,
    "porque": "No regime de dedicação exclusiva, a jornada do advogado empregado é de oito horas diárias, e o tempo à disposição do empregador, aguardando ou executando ordens dentro ou fora da sede, conta como período de trabalho para as horas extraordinárias (EAOAB · Art. 20).",
    "origem": "real",
    "fonte": "FGV · OAB 25º Exame · Questão 5"
  },
  {
    "id": "real-fgv-oab25-q7",
    "leiId": "estatuto-advocacia",
    "numero": "7",
    "ref": "EAOAB · Art. 7º",
    "area": "Processo",
    "q": "José Carlos Santos, advogado, dirigiu-se ao Ministério Público a fim de tomar apontamentos sobre investigação criminal em andamento, conduzida pelo Parquet, em face de seu cliente, em que foi decretado sigilo. Dias depois, José Carlos foi à delegacia de polícia no intuito de examinar e retirar cópias de autos de certo inquérito policial, em curso, no qual também foi decretado sigilo, instaurado contra outro cliente seu. Consoante o disposto no Estatuto da Advocacia e da OAB, assinale a afirmativa correta.",
    "alts": [
      "Em ambos os casos, José Carlos deverá apresentar procuração tanto para tomar apontamentos sobre a investigação em trâmite perante o Ministério Público quanto para examinar e retirar cópias do inquérito policial.",
      "Apenas é necessário que José Carlos apresente procuração para tomar apontamentos sobre a investigação em trâmite perante o Ministério Público, não sendo exigível a apresentação de procuração para examinar e retirar cópias do inquérito policial.",
      "Apenas é necessário que José Carlos apresente procuração para examinar e retirar cópias do inquérito policial, não sendo exigível a apresentação de procuração para tomar apontamentos sobre a investigação em trâmite perante o Ministério Público.",
      "Não é exigível a apresentação de procuração para examinar e retirar cópias do inquérito policial, nem para tomar apontamentos sobre a investigação em trâmite perante o Ministério Público."
    ],
    "certa": 0,
    "porque": "Em investigação ou inquérito sob sigilo, o advogado só acessa os elementos de prova já documentados mediante apresentação de procuração, tanto perante o Ministério Público quanto na delegacia (EAOAB · Art. 7º).",
    "origem": "real",
    "fonte": "FGV · OAB 25º Exame · Questão 7"
  },
  {
    "id": "real-fgv-oab25-q8",
    "leiId": "estatuto-advocacia",
    "numero": "43",
    "ref": "EAOAB · Art. 43",
    "area": "Processo",
    "q": "Carlos praticou infração disciplinar, oficialmente constatada em 09 de fevereiro de 2010. Em 11 de abril de 2013, foi instaurado processo disciplinar para apuração da infração, e Carlos foi notificado em 15 de novembro do mesmo ano. Em 20 de fevereiro de 2015, o processo ficou pendente de julgamento, que só veio a ocorrer em 1º de março de 2018. De acordo com o Estatuto da OAB, a pretensão à punibilidade da infração disciplinar praticada por Carlos",
    "alts": [
      "está prescrita, tendo em vista o decurso de mais de três anos entre a constatação oficial da falta e a instauração do processo disciplinar.",
      "está prescrita, tendo em vista o decurso de mais de seis meses entre a instauração do processo disciplinar e a notificação de Carlos.",
      "está prescrita, tendo em vista o decurso de mais de três anos de paralisação para aguardar julgamento.",
      "não está prescrita, tendo em vista que não decorreram cinco anos entre cada uma das etapas de constatação, instauração, notificação e julgamento."
    ],
    "certa": 2,
    "porque": "Aplica-se a prescrição a todo processo disciplinar paralisado por mais de três anos, pendente de despacho ou julgamento; o processo ficou mais de três anos aguardando julgamento (EAOAB · Art. 43).",
    "origem": "real",
    "fonte": "FGV · OAB 25º Exame · Questão 8"
  },
  {
    "id": "real-fgv-oab25-q12",
    "leiId": "constituicao-federal",
    "numero": "103-A",
    "ref": "CF/88 · Art. 103-A",
    "area": "Constitucional",
    "q": "O chefe do Poder Executivo do município Ômega, mediante decisão administrativa, resolve estender aos servidores inativos do município o direito ao auxílio-alimentação, contrariando a Súmula Vinculante nº 55 do Supremo Tribunal Federal. Para se insurgir contra a situação apresentada, assinale a opção que indica a medida judicial que deve ser adotada.",
    "alts": [
      "Ação Direta de Inconstitucionalidade, perante o Supremo Tribunal Federal, com o objetivo de questionar o decreto.",
      "Mandado de injunção, com o objetivo de exigir que o Poder Legislativo municipal edite lei regulamentando a matéria.",
      "Reclamação constitucional, com o objetivo de assegurar a autoridade da súmula vinculante.",
      "Habeas data, com o objetivo de solicitar explicações à administração pública municipal."
    ],
    "certa": 2,
    "porque": "A súmula vinculante tem efeito vinculante sobre a administração pública, e o ato administrativo que a contraria pode ser impugnado por reclamação constitucional para assegurar sua autoridade (CF/88 · Art. 103-A).",
    "origem": "real",
    "fonte": "FGV · OAB 25º Exame · Questão 12"
  },
  {
    "id": "real-fgv-oab25-q13",
    "leiId": "constituicao-federal",
    "numero": "60",
    "ref": "CF/88 · Art. 60",
    "area": "Constitucional",
    "q": "Por entender que o voto é um direito, e não um dever, um terço dos membros da Câmara dos Deputados articula proposição de emenda à Constituição de 1988, no sentido de tornar facultativo a todos os cidadãos o voto nas eleições a serem realizadas no país. Sabendo que a proposta gerará grande polêmica, o grupo de parlamentares resolve consultar um advogado especialista na matéria. De acordo com o sistema jurídico-constitucional brasileiro, assinale a opção que indica a orientação correta a ser dada pelo advogado.",
    "alts": [
      "Não é possível sua supressão por meio de Emenda Constitucional, porque o voto obrigatório é considerado cláusula pétrea da Constituição da República, de 1988.",
      "Não há óbice para que venha a ser objeto de alteração por via de Emenda Constitucional, embora o voto obrigatório tenha estatura constitucional.",
      "Para que a proposta de Emenda Constitucional seja analisada pelo Congresso Nacional, é necessária manifestação de um terço de ambas as Casas.",
      "A emenda, sendo aprovada pelo Congresso Nacional, somente será promulgada após a devida sanção presidencial."
    ],
    "certa": 1,
    "porque": "A cláusula pétrea protege o voto direto, secreto, universal e periódico, não a sua obrigatoriedade; tornar o voto facultativo pode ser objeto de emenda constitucional (CF/88 · Art. 60).",
    "origem": "real",
    "fonte": "FGV · OAB 25º Exame · Questão 13"
  },
  {
    "id": "real-fgv-oab25-q14",
    "leiId": "constituicao-federal",
    "numero": "203",
    "ref": "CF/88 · Art. 203",
    "area": "Social",
    "q": "Após uma vida dura de trabalho, Geraldo, que tem 80 anos, encontra-se doente em razão de um problema crônico nos rins e não possui meios de prover a própria manutenção. Morando sozinho e não possuindo parentes vivos, sempre trabalhou, ao longo da vida, fazendo pequenos biscates, jamais contribuindo com a previdência social. Instruído por amigos, procura um advogado para saber se o sistema jurídico-constitucional prevê algum meio assistencial para pessoas em suas condições. O advogado informa a Geraldo que, segundo a Constituição Federal,",
    "alts": [
      "é garantido o amparo à velhice somente àqueles que contribuíram com a seguridade social no decorrer de uma vida dedicada ao trabalho.",
      "é assegurado o auxílio de um salário mínimo apenas àqueles que comprovem, concomitantemente, ser idosos e possuir deficiência física impeditiva para o trabalho.",
      "seria garantida a prestação de assistência social a Geraldo caso ele comprovasse, por intermédio de laudos médicos, ser portador de deficiência física.",
      "há previsão, no âmbito da seguridade social, de prestação de assistência social a idosos na situação em que Geraldo se encontra."
    ],
    "certa": 3,
    "porque": "A assistência social é prestada a quem dela necessitar, independentemente de contribuição, e garante um salário mínimo mensal ao idoso que comprove não possuir meios de prover a própria manutenção (CF/88 · Art. 203).",
    "origem": "real",
    "fonte": "FGV · OAB 25º Exame · Questão 14"
  },
  {
    "id": "real-fgv-oab25-q15",
    "leiId": "constituicao-federal",
    "numero": "5",
    "ref": "CF/88 · Art. 5º",
    "area": "Constitucional",
    "q": "Jean Oliver, nascido em Paris, na França, naturalizou-se brasileiro no ano de 2003. Entretanto, no ano de 2016, foi condenado, na França, por comprovado envolvimento com tráfico ilícito de drogas (cocaína), no território francês, entre os anos de 2010 e 2014. Antes da condenação, em 2015, Jean passou a residir no Brasil. A França, com quem o Brasil possui tratado de extradição, requer a imediata extradição de Jean, a fim de que cumpra, naquele país, a pena de oito anos à qual foi condenado. Apreensivo, Jean procura um advogado e o questiona acerca da possibilidade de o Brasil extraditá-lo. O advogado, então, responde que, segundo o sistema jurídico-constitucional brasileiro, a extradição",
    "alts": [
      "não é possível, já que, a Constituição Federal, por não fazer distinção entre o brasileiro nato e o brasileiro naturalizado, não pode autorizar tal procedimento.",
      "não é possivel, pois o Brasil não extradita seus cidadãos nacionais naturalizados, por crime comum praticado após a oficialização do processo de naturalização.",
      "é possível, pois a Constituição Federal prevê a possibilidade de extradição em caso de comprovado envolvimento com tráfico ilícito de drogas, ainda que praticado após a naturalização.",
      "é possivel, pois a Constituição Federal autoriza que o Brasil extradite qualquer brasileiro quando comprovado o seu envolvimento na prática de crime hediondo em outro país."
    ],
    "certa": 2,
    "porque": "Nenhum brasileiro será extraditado, salvo o naturalizado em caso de crime comum praticado antes da naturalização ou de comprovado envolvimento em tráfico ilícito de entorpecentes, ainda que posterior à naturalização (CF/88 · Art. 5º).",
    "origem": "real",
    "fonte": "FGV · OAB 25º Exame · Questão 15"
  },
  {
    "id": "real-fgv-oab25-q16",
    "leiId": "constituicao-federal",
    "numero": "36",
    "ref": "CF/88 · Art. 36",
    "area": "Constitucional",
    "q": "O Estado Alfa deixou de aplicar, na manutenção e no desenvolvimento do ensino, o mínimo exigido da receita resultante de impostos estaduais, compreendida a proveniente de transferências. À luz desse quadro, algumas associações de estudantes procuram um advogado e o questionam se, nessa hipótese, seria possível decretar a intervenção federal no Estado Alfa. Com base na hipótese narrada, assinale a afirmativa correta.",
    "alts": [
      "A intervenção federal da União no Estado Alfa pode ser decretada, ex officio, pelo Presidente da República.",
      "A intervenção federal não é possível, pois, por ser um mecanismo excepcional, o rol previsto na Constituição que a autoriza é taxativo, não contemplando a situação narrada.",
      "A intervenção da União no Estado Alfa dependerá de requerimento do Procurador-Geral da República perante o Supremo Tribunal Federal.",
      "A intervenção federal não seria possível, pois a norma constitucional que exige a aplicação de percentual mínimo de receita na educação nunca foi regulamentada."
    ],
    "certa": 2,
    "porque": "Não aplicar o mínimo exigido da receita de impostos na manutenção e no desenvolvimento do ensino é hipótese de intervenção federal, cuja decretação depende de provimento, pelo STF, de representação do Procurador-Geral da República (CF/88 · Art. 36).",
    "origem": "real",
    "fonte": "FGV · OAB 25º Exame · Questão 16"
  },
  {
    "id": "real-fgv-oab25-q17",
    "leiId": "constituicao-federal",
    "numero": "142",
    "ref": "CF/88 · Art. 142",
    "area": "Constitucional",
    "q": "Policiais militares do estado Y decidiram entrar em greve em razão dos atrasos salariais e por considerarem inadequadas as condições de trabalho. Em razão desse quadro, a Associação de Esposas e Viúvas dos Policiais Militares procura um advogado para saber da constitucionalidade dessa decisão dos policiais militares. Sobre a hipótese apresentada, assinale a afirmativa correta.",
    "alts": [
      "Compete aos referidos policiais militares decidir sobre a oportunidade de exercer o direito de greve, que lhes é assegurado pela CRFB/88.",
      "O direito de greve pode ser livremente exercido pelos policiais militares estáveis, mas aqueles que estiverem em estágio probatório podem ser demitidos por falta injustificada ao serviço.",
      "O exercício do direito de greve, sob qualquer forma ou modalidade, é-lhes vedado, pois sua atividade é essencial à segurança da sociedade, tal qual ocorre com os militares das Forças Armadas.",
      "O direito de greve dos servidores públicos ainda não foi regulamentado por lei específica, o que torna a decisão constitucionalmente incorreta."
    ],
    "certa": 2,
    "porque": "Aos militares, incluídos os policiais militares, é vedado o exercício do direito de greve, em razão da hierarquia, da disciplina e da essencialidade da atividade de segurança (CF/88 · Art. 142).",
    "origem": "real",
    "fonte": "FGV · OAB 25º Exame · Questão 17"
  },
  {
    "id": "real-fgv-oab25-q21",
    "leiId": "lindb",
    "numero": "7",
    "ref": "LINDB · Art. 7º",
    "area": "Civil",
    "q": "Paulo, brasileiro, celebra no Brasil um contrato de prestação de serviços de consultoria no Brasil a uma empresa pertencente a François, francês residente em Paris, para a realização de investimentos no mercado imobiliário brasileiro. O contrato possui uma cláusula indicando a aplicação da lei francesa. Em ação proposta por Paulo no Brasil, surge uma questão envolvendo a capacidade de François para assumir e cumprir as obrigações previstas no contrato. Com relação a essa questão, a Justiça brasileira deverá aplicar",
    "alts": [
      "a lei brasileira, porque o contrato foi celebrado no Brasil.",
      "a lei francesa, porque François é residente da França.",
      "a lei brasileira, país onde os serviços serão prestados.",
      "a lei francesa, escolhida pelas partes mediante cláusula contratual expressa."
    ],
    "certa": 1,
    "porque": "A lei do país em que a pessoa é domiciliada determina as regras sobre a capacidade; François, residente na França, tem sua capacidade regida pela lei francesa, e não pela cláusula de escolha da lei do contrato (LINDB · Art. 7º).",
    "origem": "real",
    "fonte": "FGV · OAB 25º Exame · Questão 21"
  },
  {
    "id": "real-fgv-oab25-q22",
    "leiId": "ctn",
    "numero": "174",
    "ref": "CTN · Art. 174",
    "area": "Tributário",
    "q": "João, no final de janeiro de 2016, foi citado em execução fiscal, proposta no início do mesmo mês, para pagamento de valores do Imposto sobre a Propriedade Predial e Territorial Urbana (IPTU) referente aos anos de 2009 e 2010. Sabe-se que o IPTU em referência aos dois exercícios foi lançado e notificado ao sujeito passivo, respectivamente, em janeiro de 2009 e em janeiro de 2010. Após a ciência dos lançamentos, João não tomou qualquer providência em relação aos débitos. O município não adotou qualquer medida judicial entre a notificação dos lançamentos ao sujeito passivo e o ajuizamento da execução fiscal. Com base na hipótese apresentada, assinale a opção que indica o argumento apto a afastar a exigência fiscal.",
    "alts": [
      "O crédito tributário está extinto em virtude de decadência.",
      "O crédito tributário está extinto em virtude de parcelamento.",
      "A exigibilidade do crédito tributário está suspensa em virtude de compensação.",
      "O crédito tributário está extinto em virtude de prescrição."
    ],
    "certa": 3,
    "porque": "A ação para a cobrança do crédito tributário prescreve em cinco anos contados da constituição definitiva; lançados e notificados em 2009 e 2010, os créditos de IPTU já estavam prescritos na execução fiscal de janeiro de 2016 (CTN · Art. 174).",
    "origem": "real",
    "fonte": "FGV · OAB 25º Exame · Questão 22"
  },
  {
    "id": "real-fgv-oab25-q23",
    "leiId": "ctn",
    "numero": "172",
    "ref": "CTN · Art. 172",
    "area": "Tributário",
    "q": "Devido à crise que vem atingindo o Estado Y, seu governador, após examinar as principais reclamações dos contribuintes, decidiu estabelecer medidas que facilitassem o pagamento do Imposto sobre a Propriedade de Veículos Automotores (IPVA). Por meio de despacho administrativo, autorizado por lei, perdoou débitos de IPVA iguais ou inferiores a R$ 300,00 (trezentos reais) na época da publicação. Além disso, sancionou lei prorrogando o prazo para pagamento dos débitos de IPVA já vencidos. Com base no caso apresentado, assinale a opção que indica os institutos tributários utilizados pelo governo, respectivamente.",
    "alts": [
      "Remissão e isenção.",
      "Moratória e anistia.",
      "Remissão e moratória.",
      "Isenção e moratória."
    ],
    "certa": 2,
    "porque": "Perdoar débitos de pequena importância por despacho autorizado em lei é remissão do crédito tributário, e prorrogar o prazo de pagamento de débitos já vencidos é moratória (CTN · Art. 172).",
    "origem": "real",
    "fonte": "FGV · OAB 25º Exame · Questão 23"
  },
  {
    "id": "real-fgv-oab25-q24",
    "leiId": "constituicao-federal",
    "numero": "156",
    "ref": "CF/88 · Art. 156",
    "area": "Tributário",
    "q": "Em 2015, o Município X estabeleceu, por meio da Lei nº 123, alíquotas progressivas do Imposto sobre propriedade Predial e Territorial Urbana (IPTU), tendo em conta o valor do imóvel. Sobre a hipótese, assinale a afirmativa correta.",
    "alts": [
      "A lei é inconstitucional, pois a Constituição da República admite alíquotas progressivas do IPTU apenas se destinadas a assegurar o cumprimento da função social da propriedade urbana, o que não é a hipótese.",
      "A lei é inconstitucional, pois viola o Princípio da Isonomia.",
      "A lei está de acordo com a Constituição da República, e a fixação de alíquotas progressivas poderia até mesmo ser estabelecida por Decreto.",
      "A lei está de acordo com a Constituição da República, que estabelece a possibilidade de o IPTU ser progressivo em razão do valor do imóvel."
    ],
    "certa": 3,
    "porque": "O IPTU pode ser progressivo em razão do valor do imóvel, além da progressividade no tempo para assegurar a função social da propriedade urbana (CF/88 · Art. 156).",
    "origem": "real",
    "fonte": "FGV · OAB 25º Exame · Questão 24"
  },
  {
    "id": "real-fgv-oab25-q25",
    "leiId": "constituicao-federal",
    "numero": "158",
    "ref": "CF/88 · Art. 158",
    "area": "Tributário",
    "q": "O Município M, ao realizar a opção constitucionalmente prevista, fiscalizou e cobrou Imposto sobre Propriedade Territorial Rural (ITR), incidente sobre as propriedades rurais localizadas fora da sua área urbana. Em função desse fato, o Município M recebeu 50% (cinquenta por cento) do produto do imposto da União sobre a propriedade rural, relativo aos imóveis nele situados. Diante dessa situação, sobre a fiscalização e a cobrança do ITR pelo Município M, assinale a afirmativa correta.",
    "alts": [
      "Não são possíveis, por se tratar de imposto de competência da União.",
      "São possíveis, sendo igualmente correta a atribuição de 50% (cinquenta por cento) do produto da arrecadação do imposto a ele.",
      "São possíveis, porém, nesse caso, a totalidade do produto da arrecadação do imposto pertence ao Município.",
      "São possíveis, porém, nesse caso, 25% (vinte e cinco por cento) do produto da arrecadação do imposto pertence ao Município."
    ],
    "certa": 2,
    "porque": "Em regra pertencem ao Município cinquenta por cento do ITR dos imóveis nele situados, mas cabe a totalidade do produto quando o Município opta por fiscalizar e cobrar o imposto (CF/88 · Art. 158).",
    "origem": "real",
    "fonte": "FGV · OAB 25º Exame · Questão 25"
  },
  {
    "id": "real-fgv-oab25-q26",
    "leiId": "ctn",
    "numero": "132",
    "ref": "CTN · Art. 132",
    "area": "Tributário",
    "q": "A pessoa jurídica XXX é devedora de Contribuição Social sobre o Lucro Líquido (CSLL), além de multa de ofício e de juros moratórios (taxa Selic), relativamente ao exercício de 2014. O referido crédito tributário foi devidamente constituído por meio de lançamento de ofício, e sua exigibilidade se encontra suspensa por força de recurso administrativo. No ano de 2015, a pessoa jurídica XXX foi incorporada pela pessoa jurídica ZZZ. Sobre a responsabilidade tributária da pessoa jurídica ZZZ, no tocante ao crédito tributário constituído contra XXX, assinale a afirmativa correta.",
    "alts": [
      "A incorporadora ZZZ é responsável apenas pelo pagamento da CSLL e dos juros moratórios (taxa Selic).",
      "A incorporadora ZZZ é integralmente responsável tanto pelo pagamento da CSLL quanto pelo pagamento da multa e dos juros moratórios.",
      "A incorporadora ZZZ é responsável apenas pelo tributo, uma vez que, em razão da suspensão da exigibilidade, não é responsável pelo pagamento das multas e dos demais acréscimos legais.",
      "A incorporadora ZZZ é responsável apenas pela CSLL e pela multa, não sendo responsável pelo pagamento dos juros moratórios."
    ],
    "certa": 1,
    "porque": "A pessoa jurídica que resulta de incorporação responde pelos tributos devidos até a data do ato pela incorporada, incluídos a multa de ofício e os juros moratórios, ainda que a exigibilidade estivesse suspensa (CTN · Art. 132).",
    "origem": "real",
    "fonte": "FGV · OAB 25º Exame · Questão 26"
  },
  {
    "id": "real-fgv-oab25-q28",
    "leiId": "improbidade",
    "numero": "23",
    "ref": "Lei 8.429/1992 · Art. 23",
    "area": "Administrativo",
    "q": "Raimundo tornou-se prefeito de um pequeno município brasileiro. Seu mandato teve início em janeiro de 2009 e encerrou-se em dezembro de 2012. Em abril de 2010, sabendo que sua esposa estava grávida de gêmeos e que sua residência seria pequena para receber os novos filhos, Raimundo comprou um terreno e resolveu construir uma casa maior. No mesmo mês, com o orçamento familiar apertado, para não incorrer em novos custos, ele usou um trator de esteiras, de propriedade do município, para nivelar o terreno recém-adquirido. O Ministério Público teve ciência do fato em maio de 2015 e ajuizou, em setembro do mesmo ano, ação de improbidade administrativa contra Raimundo. Após análise da resposta preliminar, o juiz recebeu a ação e ordenou a citação do réu em dezembro de 2015. Considerando o enunciado da questão e a Lei de Improbidade Administrativa, em especial as disposições sobre prescrição, o prazo prescricional das eventuais sanções a serem aplicadas a Raimundo é de",
    "alts": [
      "cinco anos, tendo como termo inicial a data da infração (abril de 2010); logo, como a ação foi ajuizada em setembro de 2015, ocorreu a prescrição no caso concreto.",
      "três anos, tendo como termo inicial a data em que os fatos se tornaram conhecidos pelo Ministério Público (maio de 2015); logo, como a ação foi ajuizada em setembro de 2015, não ocorreu a prescrição no caso concreto.",
      "cinco anos, tendo como termo inicial o término do exercício do mandato (dezembro de 2012); logo, como a ação foi ajuizada em setembro de 2015, não ocorreu a prescrição no caso concreto.",
      "três anos, tendo como termo inicial o término do exercício do mandato (dezembro de 2012); logo, como a ação foi ajuizada em setembro de 2015, ocorreu a prescrição no caso concreto."
    ],
    "certa": 2,
    "porque": "Na redação vigente à época da prova, a ação de improbidade prescrevia em cinco anos contados do término do exercício do mandato; ajuizada em setembro de 2015, antes de dezembro de 2017, não houve prescrição — o art. 23 foi depois alterado pela Lei nº 14.230/2021 (Lei 8.429/1992 · Art. 23).",
    "origem": "real",
    "fonte": "FGV · OAB 25º Exame · Questão 28"
  },
  {
    "id": "real-fgv-oab25-q35",
    "leiId": "codigo-civil",
    "numero": "932",
    "ref": "CC · Art. 932",
    "area": "Civil",
    "q": "João, empresário individual, é titular de um estabelecimento comercial que funciona em loja alugada em um shopping-center movimentado. No estabelecimento, trabalham o próprio João, como gerente, sua esposa, como caixa, e Márcia, uma funcionária contratada para atuar como vendedora. Certo dia, Miguel, um fornecedor de produtos da loja, quando da entrega de uma encomenda feita por João, foi recebido por Márcia e sentiu-se ofendido por comentários preconceituosos e discriminatórios realizados pela vendedora. Assim, Miguel ingressou com ação indenizatória por danos morais em face de João. A respeito do caso narrado, assinale a afirmativa correta.",
    "alts": [
      "João não deve responder pelo dano moral, uma vez que não foi causado direta e imediatamente por conduta sua.",
      "João pode responder apenas pelo dano moral, caso reste comprovada sua culpa in vigilando em relação à conduta de Márcia.",
      "João pode responder apenas por parte da compensação por danos morais diante da verificação de culpa concorrente de terceiro.",
      "João deve responder pelos danos causados, não lhe assistindo alegar culpa exclusiva de terceiro."
    ],
    "certa": 3,
    "porque": "O empregador responde pela reparação civil dos atos de seus empregados no exercício do trabalho, ainda que não haja culpa de sua parte, sem poder alegar culpa exclusiva de terceiro (CC · Art. 932).",
    "origem": "real",
    "fonte": "FGV · OAB 25º Exame · Questão 35"
  },
  {
    "id": "real-fgv-oab25-q36",
    "leiId": "codigo-civil",
    "numero": "411",
    "ref": "CC · Art. 411",
    "area": "Civil",
    "q": "Em 05 de dezembro de 2016, Sérgio, mediante contrato de compra e venda, adquiriu de Fernando um computador seminovo (ano 2014) da marca Massa pelo valor de R$ 5.000,00. O pagamento foi integralizado à vista, no mesmo dia, e foi previsto no contrato que o bem seria entregue em até um mês, devendo Fernando contatar Sérgio, por telefone, para que este buscasse o computador em sua casa. No contrato, também foi prevista multa de R$ 500,00 caso o bem não fosse entregue no prazo combinado. Em 06 de janeiro de 2017, Sérgio, muito ansioso, ligou para Fernando perguntando pelo computador, mas teve como resposta que o atraso na entrega se deu porque a irmã de Fernando, Ana, que iria trazer um computador novo para ele do exterior, tinha perdido o voo e só chegaria após uma semana. Por tal razão, Fernando ainda dependia do computador antigo para trabalhar e não poderia entregá-lo de imediato a Sérgio. Acerca dos fatos narrados, assinale a afirmativa correta.",
    "alts": [
      "Sérgio poderá exigir de Fernando a execução específica da obrigação (entrega do bem) ou a cláusula penal de R$ 500,00, não podendo ser cumulada a multa com a obrigação principal.",
      "Sérgio poderá exigir de Fernando a execução específica da obrigação (entrega do bem) simultaneamente à multa de R$ 500,00, tendo em vista ser cláusula penal moratória.",
      "Sérgio somente poderá exigir de Fernando a execução específica da obrigação (entrega do bem), não a multa, pois o atraso foi por culpa de terceiro (Ana), e não de Fernando.",
      "Sérgio somente poderá exigir de Fernando a cláusula penal de R$ 500,00, não a execução específica da obrigação (entrega do bem), que depende de terceiro (Ana)."
    ],
    "certa": 1,
    "porque": "Estipulada a cláusula penal para o caso de mora, o credor pode exigir a pena cominada juntamente com o desempenho da obrigação principal; é cláusula penal moratória, cumulável com a entrega do bem (CC · Art. 411).",
    "origem": "real",
    "fonte": "FGV · OAB 25º Exame · Questão 36"
  },
  {
    "id": "real-fgv-oab25-q37",
    "leiId": "codigo-civil",
    "numero": "938",
    "ref": "CC · Art. 938",
    "area": "Civil",
    "q": "Marcos caminhava na rua em frente ao Edifício Roma quando, da janela de um dos apartamentos da frente do edifício, caiu uma torradeira elétrica, que o atingiu quando passava. Marcos sofreu fratura do braço direito, que foi diretamente atingido pelo objeto, e permaneceu seis semanas com o membro imobilizado, impossibilitado de trabalhar, até se recuperar plenamente do acidente. À luz do caso narrado, assinale a afirmativa correta.",
    "alts": [
      "O condomínio do Edifício Roma poderá vir a ser responsabilizado pelos danos causados a Marcos, com base na teoria da causalidade alternativa.",
      "Marcos apenas poderá cobrar indenização por danos materiais e morais do morador do apartamento do qual caiu o objeto, tendo que comprovar tal fato.",
      "Marcos não poderá cobrar nenhuma indenização a título de danos materiais pelo acidente sofrido, pois não permaneceu com nenhuma incapacidade permanente.",
      "Caso Marcos consiga identificar de qual janela caiu o objeto, o respectivo morador poderá alegar ausência de culpa ou dolo para se eximir de pagar qualquer indenização a ele."
    ],
    "certa": 0,
    "porque": "Quem habita prédio, ou parte dele, responde pelo dano proveniente das coisas que dele caírem em lugar indevido; não identificado o apartamento, o condomínio pode responder pela causalidade alternativa (CC · Art. 938).",
    "origem": "real",
    "fonte": "FGV · OAB 25º Exame · Questão 37"
  },
  {
    "id": "real-fgv-oab25-q38",
    "leiId": "codigo-civil",
    "numero": "1238",
    "ref": "CC · Art. 1.238",
    "area": "Civil",
    "q": "Jonas trabalha como caseiro da casa de praia da família Magalhães, exercendo ainda a função de cuidador da matriarca Lena, já com 95 anos. Dez dias após o falecimento de Lena, Jonas tem seu contrato de trabalho extinto pelos herdeiros. Contudo, ele permanece morando na casa, apesar de não manter qualquer outra relação jurídica com os herdeiros, que também já não frequentam mais o imóvel e permanecem incomunicáveis. Jonas decidiu, por sua própria conta, fazer diversas modificações na casa: alterou a pintura, cobriu a garagem (que passou a alugar para vizinhos) e ampliou a churrasqueira. Ele passou a dormir na suíte principal, assumiu as despesas de água, luz, gás e telefone, e apresentou-se, perante a comunidade, como “o novo proprietário do imóvel”. Doze anos após o falecimento de Lena, seu filho Adauto decide retomar o imóvel, mas Jonas se recusa a devolvê-lo. A partir da hipótese narrada, assinale a afirmativa correta.",
    "alts": [
      "Jonas não pode usucapir o bem, eis que é possuidor de má-fé.",
      "Adauto não tem direito à ação possessória, eis que o imóvel estava abandonado.",
      "Jonas não pode ser considerado possuidor, eis que é o caseiro do imóvel.",
      "Na hipótese indicada, a má-fé de Jonas não é um empecilho à usucapião."
    ],
    "certa": 3,
    "porque": "A usucapião extraordinária independe de título e de boa-fé e o prazo cai para dez anos quando o possuidor estabelece no imóvel sua moradia habitual; doze anos de posse bastam, e a má-fé não é empecilho (CC · Art. 1.238).",
    "origem": "real",
    "fonte": "FGV · OAB 25º Exame · Questão 38"
  },
  {
    "id": "real-fgv-oab25-q39",
    "leiId": "codigo-civil",
    "numero": "1848",
    "ref": "CC · Art. 1.848",
    "area": "Civil",
    "q": "Mário, cego, viúvo, faleceu em 1º de junho de 2017, deixando 2 filhos: Clara, casada com Paulo, e Júlio, solteiro. Em seu testamento público, feito de acordo com as formalidades legais, em 02 de janeiro de 2017, Mário gravou a legítima de Clara com cláusula de incomunicabilidade; além disso, deixou toda a sua parte disponível para Júlio. Sobre a situação narrada, assinale a afirmativa correta.",
    "alts": [
      "O testamento é inválido, pois, como Mário é cego, deveria estar regularmente assistido para celebrar o testamento validamente.",
      "A cláusula de incomunicabilidade é inválida, pois Mário não declarou a justa causa no testamento, como exigido pela legislação civil.",
      "A cláusula que confere a Júlio toda a parte disponível é inválida, pois Mário não pode tratar seus filhos de forma diferente.",
      "O testamento é inválido, pois, como Mário é cego, a legislação apenas lhe permite celebrar testamento cerrado."
    ],
    "certa": 1,
    "porque": "Sem justa causa declarada no testamento, o testador não pode gravar a legítima com cláusula de incomunicabilidade, de inalienabilidade ou de impenhorabilidade (CC · Art. 1.848).",
    "origem": "real",
    "fonte": "FGV · OAB 25º Exame · Questão 39"
  },
  {
    "id": "real-fgv-oab25-q40",
    "leiId": "codigo-civil",
    "numero": "1836",
    "ref": "CC · Art. 1.836",
    "area": "Civil",
    "q": "Ana, sem filhos, solteira e cujos pais são pré-mortos, tinha os dois avós paternos e a avó materna vivos, bem como dois irmãos: Bernardo (germano) e Carmem (unilateral). Ana falece sem testamento, deixando herança líquida no valor de R$ 60.000,00 (sessenta mil reais). De acordo com os fatos narrados, assinale a afirmativa correta.",
    "alts": [
      "Seus três avós receberão, cada um, R$ 20.000,00 (vinte mil reais), por direito de representação dos pais de Ana, pré-mortos.",
      "Seus avós paternos receberão, cada um, R$ 15.000,00 (quinze mil reais) e sua avó materna receberá R$ 30.000,00 (trinta mil reais), por direito próprio.",
      "Bernardo receberá R$ 40.000,00 (quarenta mil reais), por ser irmão germano, e Carmem receberá R$ 20.000,00 (vinte mil reais), por ser irmã unilateral.",
      "Bernardo e Carmem receberão, cada um, R$ 30.000,00 (trinta mil reais), por direito próprio."
    ],
    "certa": 1,
    "porque": "Na falta de descendentes, os ascendentes são chamados à sucessão por direito próprio e, havendo igualdade em grau e diversidade em linha, a linha paterna herda a metade e a materna a outra metade (CC · Art. 1.836).",
    "origem": "real",
    "fonte": "FGV · OAB 25º Exame · Questão 40"
  },
  {
    "id": "real-fgv-oab25-q41",
    "leiId": "codigo-civil",
    "numero": "237",
    "ref": "CC · Art. 237",
    "area": "Civil",
    "q": "Arlindo, proprietário da vaca Malhada, vendeu-a a seu vizinho, Lauro. Celebraram, em 10 de janeiro de 2018, um contrato de compra e venda, pelo qual Arlindo deveria receber do comprador a quantia de R$ 2.500,00, no momento da entrega do animal, agendada para um mês após a celebração do contrato. Nesse interregno, contudo, para surpresa de Arlindo, Malhada pariu dois bezerros. Sobre os fatos narrados, assinale a afirmativa correta.",
    "alts": [
      "Os bezerros pertencem a Arlindo.",
      "Os bezerros pertencem a Lauro.",
      "Um bezerro pertence a Arlindo e o outro, a Lauro.",
      "Deverá ser feito um sorteio para definir a quem pertencem os bezerros."
    ],
    "certa": 0,
    "porque": "Até a tradição, a coisa pertence ao devedor e os frutos percebidos são dele, cabendo ao credor apenas os pendentes; os bezerros nascidos antes da entrega pertencem a Arlindo (CC · Art. 237).",
    "origem": "real",
    "fonte": "FGV · OAB 25º Exame · Questão 41"
  },
  {
    "id": "real-fgv-oab25-q42",
    "leiId": "eca",
    "numero": "42",
    "ref": "ECA · Art. 42",
    "area": "Infância",
    "q": "Beatriz, quando solteira, adotou o bebê Théo. Passados dois anos da adoção, Beatriz começou a viver em união estável com Leandro. Em razão das constantes viagens a trabalho de Beatriz, Leandro era quem diariamente cuidava de Théo, participando de todas as atividades escolares. Théo reconheceu Leandro como pai. Quando Beatriz e Leandro terminaram o relacionamento, Théo já contava com 15 anos de idade. Leandro, atendendo a um pedido do adolescente, decide ingressar com ação de adoção unilateral do infante. Beatriz discorda do pedido, sob o argumento de que a união estável está extinta e que não mantém um bom relacionamento com Leandro. Considerando o Princípio do Superior Interesse da Criança e do Adolescente e a Prioridade Absoluta no Tratamento de seus Direitos, Théo pode ser adotado por Leandro?",
    "alts": [
      "Não, pois, para a adoção unilateral, é imprescindível que Beatriz concorde com o pedido.",
      "Sim, caso haja, no curso do processo, acordo entre Beatriz e Leandro, regulamentando a convivência familiar de Théo.",
      "Não, pois somente os pretendentes casados, ou que vivam em união estável, podem ingressar com ação de adoção unilateral.",
      "Sim, o pedido de adoção unilateral formulado por Leandro poderá, excepcionalmente, ser deferido e, ainda que de forma não consensual, regulamentada a convivência familiar de Théo com os pais."
    ],
    "certa": 3,
    "porque": "Ex-companheiros podem adotar excepcionalmente quando comprovados vínculos de afinidade e afetividade que justifiquem a concessão; pelo superior interesse do adolescente, o pedido unilateral de Leandro pode ser deferido, regulamentada a convivência familiar (ECA · Art. 42).",
    "origem": "real",
    "fonte": "FGV · OAB 25º Exame · Questão 42"
  },
  {
    "id": "real-fgv-oab25-q43",
    "leiId": "eca",
    "numero": "130",
    "ref": "ECA · Art. 130",
    "area": "Infância",
    "q": "Angélica, criança com 5 anos de idade, reside com a mãe Teresa, o padrasto Antônio e a tia materna Joana. A tia suspeita de que sua sobrinha seja vítima de abuso sexual praticado pelo padrasto. Isso porque, certa vez, ao tomar banho com Angélica, esta reclamou de dores na vagina e no ânus, que aparentavam estar bem vermelhos. Na ocasião, a sobrinha disse que “o papito coloca o dedo no meu bumbum e na minha perereca, e dói”. Joana narrou o caso para a irmã Teresa, que disse não acreditar no relato da filha, pois ela gostava de inventar histórias, e que, ainda que fosse verdade, não poderia fazer nada, pois depende financeiramente de Antônio. Joana, então, após registrar a ocorrência na Delegacia de Polícia, que apenas instaurou o inquérito policial e encaminhou a criança para exame de corpo de delito, busca orientação jurídica sobre o que fazer para colocá-la em segurança imediatamente. De acordo com o Estatuto da Criança e do Adolescente, a fim de resguardar a integridade de Angélica até que os fatos sejam devidamente apurados pelo Juízo Criminal competente, assinale a opção que indica a medida que poderá ser postulada por um advogado junto ao Juízo da Infância e da Juventude.",
    "alts": [
      "A aplicação da medida protetiva de acolhimento institucional de Angélica.",
      "Solicitar a suspensão do poder familiar de Antônio.",
      "Solicitar o afastamento de Antônio da moradia comum.",
      "Solicitar a destituição do poder familiar da mãe Teresa."
    ],
    "certa": 2,
    "porque": "Verificada hipótese de abuso sexual imposto pelos pais ou responsável, a autoridade judiciária pode determinar, como medida cautelar, o afastamento do agressor da moradia comum (ECA · Art. 130).",
    "origem": "real",
    "fonte": "FGV · OAB 25º Exame · Questão 43"
  },
  {
    "id": "real-fgv-oab25-q45",
    "leiId": "cdc",
    "numero": "14",
    "ref": "CDC · Art. 14",
    "area": "Consumidor",
    "q": "Eloá procurou o renomado Estúdio Max para tratamento de restauração dos fios do cabelo, que entendia muito danificados pelo uso de químicas capilares. A proposta do profissional empregado do estabelecimento foi a aplicação de determinado produto que acabara de chegar ao mercado, da marca mundialmente conhecida Ops, que promovia uma amostragem inaugural do produto em questão no próprio Estúdio Max. Eloá ficou satisfeita com o resultado da aplicação pelo profissional no estabelecimento, mas, nos dias que se seguiram, observou a queda e a quebra de muitos fios de cabelo, o que foi aumentando progressivamente. Retornando ao Estúdio, o funcionário que a havia atendido informou-lhe que poderia ter ocorrido reação química com outro produto utilizado por Eloá anteriormente ao tratamento, levando aos efeitos descritos pela consumidora, embora o produto da marca Ops não apontasse contraindicações. Eloá procurou você como advogado(a), narrando essa situação. Neste caso, assinale a opção que apresenta sua orientação.",
    "alts": [
      "Há evidente fato do serviço executado pelo profissional, cabendo ao Estúdio Max e ao fabricante do produto da marca Ops, em responsabilidade solidária, responderem pelos danos suportados pela consumidora.",
      "Há evidente fato do produto; por esse motivo, a ação judicial poderá ser proposta apenas em face da fabricante do produto da marca Ops, não havendo responsabilidade solidária do comerciante Estúdio Max.",
      "Há evidente fato do serviço, o que vincula a responsabilidade civil subjetiva exclusiva do profissional que sugeriu e aplicou o produto, com base na teoria do risco da atividade, excluindo-se a responsabilidade do Estúdio Max.",
      "Há evidente vício do produto, sendo a responsabilidade objetiva decorrente do acidente de consumo atribuída ao fabricante do produto da marca Ops e, em caráter subsidiário, ao Estúdio Max e ao profissional, e não do profissional que aplicou o produto."
    ],
    "certa": 0,
    "porque": "O fornecedor de serviços responde, independentemente de culpa, pelos danos de defeitos na prestação do serviço, e o fabricante responde pelo fato do produto, em responsabilidade solidária pelo acidente de consumo (CDC · Art. 14).",
    "origem": "real",
    "fonte": "FGV · OAB 25º Exame · Questão 45"
  },
  {
    "id": "real-fgv-oab25-q47",
    "leiId": "codigo-civil",
    "numero": "1145",
    "ref": "CC · Art. 1.145",
    "area": "Empresarial",
    "q": "O empresário individual José de Freitas alienou seu estabelecimento a outro empresário mediante os termos de um contrato escrito, averbado à margem de sua inscrição no Registro Público de Empresas Mercantis, publicado na imprensa oficial, mas não lhe restaram bens suficientes para solver o seu passivo. Em relação à alienação do estabelecimento empresarial nessas condições, sua eficácia depende",
    "alts": [
      "da quitação prévia dos créditos trabalhistas e fiscais vencidos no ano anterior ao da alienação do estabelecimento.",
      "do pagamento a todos os credores, ou do consentimento destes, de modo expresso ou tácito, em trinta dias a partir de sua notificação.",
      "da quitação ou anuência prévia dos credores com garantia real e, quanto aos demais credores, da notificação da transferência com antecedência de, no mínimo, sessenta dias.",
      "do consentimento expresso de todos os credores quirografários ou da consignação prévia das importâncias que lhes são devidas."
    ],
    "certa": 1,
    "porque": "Se ao alienante não restarem bens suficientes para solver o passivo, a eficácia da alienação do estabelecimento depende do pagamento de todos os credores ou do consentimento deles, expresso ou tácito, em trinta dias da notificação (CC · Art. 1.145).",
    "origem": "real",
    "fonte": "FGV · OAB 25º Exame · Questão 47"
  },
  {
    "id": "real-fgv-oab25-q50",
    "leiId": "falencias",
    "numero": "43",
    "ref": "Lei 11.101/2005 · Art. 43",
    "area": "Empresarial",
    "q": "Concessionária de Veículos Primeira Cruz Ltda. obteve concessão de sua recuperação judicial. Diante da necessidade de alienação de bens do ativo permanente, não relacionados previamente no plano de recuperação, foi convocada assembleia geral de credores. A proposta de alienação foi aprovada em razão do voto decisivo da credora Dutra & Corda Representações Ltda., cujo sócio majoritário P. Dutra tem participação de 32% (trinta e dois por cento) no capital da sociedade recuperanda. Com base nesses dados, é correto afirmar que",
    "alts": [
      "a decisão é nula de pleno direito, pois a pretensão de alienação de bens do ativo permanente, não relacionados no plano, enseja a convolação da recuperação judicial em falência.",
      "o voto da sociedade Dutra & Corda Representações Ltda. não poderia ter sido considerado para fins de verificação do quórum de instalação e de deliberação da assembleia geral.",
      "a decisão assemblear é anulável, pois a sociedade Dutra & Corda Representações Ltda., como credora, não poderia ter participado nem proferido voto na assembleia geral.",
      "a assembleia é nula, pois a autorização para a alienação de bens do ativo permanente, não relacionados no plano de recuperação judicial, é prerrogativa exclusiva do administrador judicial."
    ],
    "certa": 1,
    "porque": "Sociedade que tenha sócio com participação superior a dez por cento do capital do devedor pode participar da assembleia geral de credores, mas sem direito a voto e sem ser considerada para o quórum de instalação e de deliberação (Lei 11.101/2005 · Art. 43).",
    "origem": "real",
    "fonte": "FGV · OAB 25º Exame · Questão 50"
  },
  {
    "id": "real-fgv-oab25-q51",
    "leiId": "cpc",
    "numero": "340",
    "ref": "CPC · Art. 340",
    "area": "Processo",
    "q": "Alcebíades ajuizou demanda de obrigação de fazer pelo procedimento comum, com base em cláusula contratual, no foro da comarca de Petrópolis. Citada para integrar a relação processual, a ré Benedita lembrou-se de ter ajustado contratualmente que o foro para tratar judicialmente de qualquer desavença seria o da comarca de Niterói, e comunicou o fato ao seu advogado. Sobre o procedimento a ser adotado pela defesa, segundo o caso narrado, assinale a afirmativa correta.",
    "alts": [
      "A defesa poderá alegar a incompetência de foro antes da audiência de conciliação ou de mediação.",
      "A defesa poderá alegar a incompetência a qualquer tempo.",
      "A defesa só poderá alegar a incompetência de foro como preliminar da contestação, considerando tratar-se de regra de competência absoluta, sob pena de preclusão.",
      "A defesa tem o ônus de apresentar exceção de incompetência, em petição separada, no prazo de resposta."
    ],
    "certa": 0,
    "porque": "Alegada a incompetência relativa do foro de eleição, a contestação pode ser protocolada no foro de domicílio do réu e fica suspensa a audiência de conciliação ou de mediação designada; a alegação pode preceder a audiência (CPC · Art. 340).",
    "origem": "real",
    "fonte": "FGV · OAB 25º Exame · Questão 51"
  },
  {
    "id": "real-fgv-oab25-q52",
    "leiId": "cpc",
    "numero": "733",
    "ref": "CPC · Art. 733",
    "area": "Processo",
    "q": "Aline e Alfredo, casados há 20 anos pelo regime da comunhão parcial de bens, possuem um filho maior de idade e plenamente capaz. Não obstante, Aline encontra-se grávida do segundo filho do casal, estando no sexto mês de gestação. Ocorre que, por divergências pessoais, o casal decide se divorciar e se dirige a um escritório de advocacia, onde demonstram consenso quanto à partilha de bens comuns e ao pagamento de pensão alimentícia, inexistindo quaisquer outras questões de cunho pessoal ou patrimonial. Assinale a opção que apresenta a orientação jurídica correta a ser prestada ao casal.",
    "alts": [
      "Inexistindo conflito de interesses quanto à partilha de bens comuns, Aline e Alfredo poderão ingressar com o pedido de divórcio pela via extrajudicial, desde que estejam devidamente assistidos por advogado ou defensor público.",
      "Aline e Alfredo deverão ingressar com ação judicial de divórcio, uma vez que a existência de nascituro impede a realização de divórcio consensual pela via extrajudicial, ou seja, por escritura pública.",
      "O divórcio consensual de Aline e Alfredo somente poderá ser homologado após a partilha de bens do casal.",
      "A partilha deverá ser feita mediante ação judicial, embora o divórcio possa ser realizado extrajudicialmente."
    ],
    "certa": 1,
    "porque": "O divórcio consensual por escritura pública só é possível não havendo nascituro ou filhos incapazes; com a gravidez de Aline, o divórcio deve ser judicial (CPC · Art. 733).",
    "origem": "real",
    "fonte": "FGV · OAB 25º Exame · Questão 52"
  },
  {
    "id": "real-fgv-oab25-q53",
    "leiId": "cdc",
    "numero": "82",
    "ref": "CDC · Art. 82",
    "area": "Consumidor",
    "q": "A sociedade empresária Sucesso veiculou propaganda enganosa acerca de um determinado produto, com especificações distintas daquelas indicadas no material publicitário. Aproximadamente 500.000 consumidores, dentre os quais alguns hipossuficientes, compraram o produto. Diante disso, a Associação de Defesa do Consumidor, constituída há 10 anos, cogitou a possibilidade de ajuizar ação civil pública, com base na Lei nº 7.347/85, para obter indenização para tais consumidores. Diante dessas informações, assinale a afirmativa correta.",
    "alts": [
      "O Ministério Público é parte ilegítima para a propositura da ação civil pública.",
      "A Associação de Defesa do Consumidor pode propor a ação civil pública.",
      "Qualquer consumidor lesado pode propor a ação civil pública.",
      "A propositura da ação civil pública pela Defensoria dispensa a participação do Ministério Público no processo."
    ],
    "certa": 1,
    "porque": "São legitimadas para a defesa coletiva dos consumidores as associações legalmente constituídas há pelo menos um ano que incluam entre seus fins a defesa dos direitos do consumidor, como a associação constituída há dez anos (CDC · Art. 82).",
    "origem": "real",
    "fonte": "FGV · OAB 25º Exame · Questão 53"
  },
  {
    "id": "real-fgv-oab25-q54",
    "leiId": "cpc",
    "numero": "334",
    "ref": "CPC · Art. 334",
    "area": "Processo",
    "q": "Almir ingressa com ação pelo procedimento comum em face de José, pleiteando obrigação de fazer consistente na restauração do sinteco aplicado no piso de seu apartamento, uma vez que, dias após a realização do serviço ter sido concluída, o verniz começou a apresentar diversas manchas irregulares. Em sua inicial, afirma ter interesse na autocomposição. O juiz da causa, verificando que a petição inicial preenche os requisitos essenciais, não sendo caso de improcedência liminar do pedido, designa audiência de conciliação a ser realizada dentro de 60 (sessenta) dias, promovendo, ainda, a citação do réu com 30 (trinta) dias de antecedência. Com base na legislação processual aplicável ao caso apresentado, assinale a afirmativa correta.",
    "alts": [
      "Caso Almir e José cheguem a um acordo durante a audiência de conciliação, a autocomposição obtida será reduzida a termo pelo conciliador e, independentemente da sua homologação pelo magistrado, já constitui título executivo judicial, bastando que o instrumento seja referendado pelos advogados dos transatores ou por conciliador credenciado junto ao tribunal.",
      "Agiu equivocadamente o magistrado, uma vez que o CPC/15 prevê a imprescindibilidade do prévio oferecimento de contestação por José, no prazo de 15 (quinze) dias úteis a serem contados de sua citação e antes da designação da audiência conciliatória, sob pena de vulnerar o princípio constitucional da ampla defesa e do contraditório, também reproduzido na legislação adjetiva.",
      "Caso Almir, autor da ação, deixe de comparecer injustificadamente à audiência de conciliação, tal ausência é considerada pelo CPC/15 como ato atentatório à dignidade da justiça, sendo sancionado com multa de até dois por cento da vantagem econômica pretendida ou do valor da causa, revertida em favor do Estado.",
      "Almir e José não precisam comparecer à audiência de conciliação acompanhados por seus advogados, uma vez que, nessa fase processual, a relação processual ainda não foi integralmente formada e não há propriamente uma lide, a qual apenas surgirá quando do oferecimento da contestação pelo réu."
    ],
    "certa": 2,
    "porque": "O não comparecimento injustificado do autor ou do réu à audiência de conciliação ou de mediação é ato atentatório à dignidade da justiça, sancionado com multa de até dois por cento da vantagem econômica pretendida ou do valor da causa, revertida à União ou ao Estado (CPC · Art. 334).",
    "origem": "real",
    "fonte": "FGV · OAB 25º Exame · Questão 54"
  },
  {
    "id": "real-fgv-oab25-q55",
    "leiId": "cpc",
    "numero": "339",
    "ref": "CPC · Art. 339",
    "area": "Processo",
    "q": "Tancredo ajuizou equivocadamente, em abril de 2017, demanda reivindicatória em face de Gilberto, caseiro do sítio Campos Verdes, porque Gilberto parecia ostentar a condição de proprietário. Diante do narrado, assinale a afirmativa correta.",
    "alts": [
      "Gilberto deverá realizar a nomeação à autoria no prazo de contestação.",
      "Gilberto poderá alegar ilegitimidade ad causam na contestação, indicando aquele que considera proprietário.",
      "Trata-se de vício sanável, podendo o magistrado corrigir o polo passivo de ofício, substituindo Gilberto da relação processual, ainda que este não tenha indicado alguém.",
      "Gilberto poderá promover o chamamento ao processo de seu patrão, a quem está subordinado."
    ],
    "certa": 1,
    "porque": "Quando alegar sua ilegitimidade, incumbe ao réu indicar o sujeito passivo da relação jurídica discutida sempre que tiver conhecimento; Gilberto deve indicar o proprietário na contestação (CPC · Art. 339).",
    "origem": "real",
    "fonte": "FGV · OAB 25º Exame · Questão 55"
  },
  {
    "id": "real-fgv-oab25-q56",
    "leiId": "cpc",
    "numero": "85",
    "ref": "CPC · Art. 85",
    "area": "Processo",
    "q": "Alice, em razão de descumprimento contratual por parte de Lucas, constituiu Osvaldo como seu advogado para ajuizar uma ação de cobrança com pedido de condenação em R$ 300.000,00 (trezentos mil reais), valor atribuído à causa. A ação foi julgada procedente, mas não houve a condenação em honorários sucumbenciais. Interposta apelação por Lucas, veio a ser desprovida, sendo certificado o trânsito em julgado. Considerando o exposto, assinale a afirmativa correta.",
    "alts": [
      "Em razão do trânsito em julgado e da preclusão, não há mais possibilidade de fixação dos honorários sucumbenciais.",
      "Como não houve condenação, presume-se que há fixação implícita de honorários sucumbenciais na média entre o mínimo e o máximo, ou seja, 15% do valor da condenação.",
      "O trânsito em julgado não impede a discussão no mesmo processo, podendo ser requerida a fixação dos honorários sucumbenciais por meio de simples petição.",
      "Deve ser proposta ação autônoma para definição dos honorários sucumbenciais e de sua cobrança."
    ],
    "certa": 3,
    "porque": "Se a decisão transitada em julgado for omissa quanto ao direito aos honorários de sucumbência ou ao seu valor, é cabível ação autônoma para sua definição e cobrança (CPC · Art. 85).",
    "origem": "real",
    "fonte": "FGV · OAB 25º Exame · Questão 56"
  },
  {
    "id": "real-fgv-oab25-q57",
    "leiId": "cpc",
    "numero": "1024",
    "ref": "CPC · Art. 1.024",
    "area": "Processo",
    "q": "Lucas, em litígio instaurado contra Alberto, viu seus pedidos serem julgados procedentes em primeira instância, o que veio a ser confirmado pelo tribunal local em sede de apelação. Com a publicação do acórdão proferido em sede de apelação na imprensa oficial, Alberto interpôs recurso especial, alegando que o julgado teria negado vigência a dispositivo de lei federal. Simultaneamente, Lucas opôs embargos de declaração contra o mesmo acórdão, suscitando a existência de omissão. Nessa situação hipotética,",
    "alts": [
      "o recurso especial de Alberto deverá ser considerado extemporâneo, visto que interposto antes do julgamento dos embargos de declaração de Lucas.",
      "Alberto, após o julgamento dos embargos de declaração de Lucas, terá o direito de complementar ou alterar as razões de seu recurso especial, independentemente do resultado do julgamento dos embargos de declaração.",
      "Alberto não precisará ratificar as razões de seu recurso especial para que o recurso seja processado e julgado se os embargos de declaração de Lucas forem rejeitados, não alterando a decisão recorrida.",
      "Alberto deverá interpor novo recurso especial após o julgamento dos embargos de declaração."
    ],
    "certa": 2,
    "porque": "Rejeitados os embargos de declaração ou não alterada a conclusão do julgamento, o recurso interposto pela outra parte antes do julgamento dos embargos é processado e julgado independentemente de ratificação (CPC · Art. 1.024).",
    "origem": "real",
    "fonte": "FGV · OAB 25º Exame · Questão 57"
  },
  {
    "id": "real-fgv-oab25-q58",
    "leiId": "codigo-penal",
    "numero": "121",
    "ref": "CP · Art. 121",
    "area": "Penal",
    "q": "Márcia e Plínio se encontraram em um quarto de hotel e, após discutirem o relacionamento por várias horas, acabaram por se ofender reciprocamente. Márcia, então, querendo dar fim à vida de ambos, ingressa no banheiro do quarto e liga o gás, aproveitando-se do fato de que Plínio estava dormindo. Em razão do forte cheiro exalado, quando ambos já estavam desmaiados, os seguranças do hotel invadem o quarto e resgatam o casal, que foi levado para o hospital. Tanto Plínio quanto Márcia acabaram sofrendo lesões corporais graves. Registrado o fato na delegacia, Plínio, revoltado com o comportamento de Márcia, procura seu advogado e pergunta se a conduta dela configuraria crime. Considerando as informações narradas, o advogado de Plínio deverá esclarecer que a conduta de Márcia configura crime de",
    "alts": [
      "lesão corporal grave, apenas.",
      "tentativa de homicídio qualificado e tentativa de suicídio.",
      "tentativa de homicídio qualificado, apenas.",
      "tentativa de suicídio, por duas vezes."
    ],
    "certa": 2,
    "porque": "Matar alguém mediante asfixia ou outro meio insidioso ou cruel qualifica o homicídio; ligar o gás para matar Plínio, que sobreviveu, configura tentativa de homicídio qualificado, e não tentativa de suicídio quanto a ele (CP · Art. 121).",
    "origem": "real",
    "fonte": "FGV · OAB 25º Exame · Questão 58"
  },
  {
    "id": "real-fgv-oab25-q59",
    "leiId": "codigo-penal",
    "numero": "8",
    "ref": "CP · Art. 8º",
    "area": "Penal",
    "q": "Francisco, brasileiro, é funcionário do Banco do Brasil, sociedade de economia mista, e trabalha na agência de Lisboa, em Portugal. Passando por dificuldades financeiras, acaba desviando dinheiro do banco para uma conta particular, sendo o fato descoberto e julgado em Portugal. Francisco é condenado pela infração praticada. Extinta a pena, ele retorna ao seu país de origem e é surpreendido ao ser citado, em processo no Brasil, para responder pelo mesmo fato, razão pela qual procura seu advogado. Considerando as informações narradas, o advogado de Francisco deverá informar que, de acordo com o previsto no Código Penal,",
    "alts": [
      "ele não poderá responder no Brasil pelo mesmo fato, por já ter sido julgado e condenado em Portugal.",
      "ele somente poderia ser julgado no Brasil por aquele mesmo fato, caso tivesse sido absolvido em Portugal.",
      "ele pode ser julgado também no Brasil por aquele fato, sendo totalmente indiferente a condenação sofrida em Portugal.",
      "ele poderá ser julgado também no Brasil por aquele fato, mas a pena cumprida em Portugal atenua ou será computada naquela imposta no Brasil, em caso de nova condenação."
    ],
    "certa": 3,
    "porque": "A pena cumprida no estrangeiro atenua a pena imposta no Brasil pelo mesmo crime, quando diversas, ou nela é computada, quando idênticas; Francisco pode ser julgado também no Brasil, com esse abatimento (CP · Art. 8º).",
    "origem": "real",
    "fonte": "FGV · OAB 25º Exame · Questão 59"
  },
  {
    "id": "real-fgv-oab25-q60",
    "leiId": "codigo-penal",
    "numero": "86",
    "ref": "CP · Art. 86",
    "area": "Penal",
    "q": "Em 2014, Túlio foi condenado definitivamente pela prática de um crime de estupro ao cumprimento de pena de 6 anos. Após preencher todos os requisitos legais, foi a ele deferido livramento condicional. No curso do livramento, Túlio vem novamente a ser condenado definitivamente por outro crime de estupro praticado durante o período de prova. Preocupada com as consequências dessa nova condenação, a família de Túlio procura o advogado para esclarecimentos. Considerando as informações narradas, o advogado de Túlio deverá esclarecer à família que a nova condenação funciona, na revogação do livramento, como causa",
    "alts": [
      "obrigatória, não sendo possível a obtenção de livramento condicional em relação ao novo delito.",
      "obrigatória, sendo possível a obtenção de livramento condicional após cumprimento de mais de 2/3 das penas somadas.",
      "facultativa, não sendo possível a obtenção de livramento condicional em relação ao novo delito.",
      "facultativa, sendo possível a obtenção de livramento condicional após cumprimento de mais de 2/3 das penas somadas."
    ],
    "certa": 0,
    "porque": "Revoga-se obrigatoriamente o livramento condicional se o liberado é condenado, em sentença irrecorrível, por crime cometido durante a vigência do benefício, e revogado o livramento ele não pode ser novamente concedido para o novo delito (CP · Art. 86).",
    "origem": "real",
    "fonte": "FGV · OAB 25º Exame · Questão 60"
  },
  {
    "id": "real-fgv-oab25-q61",
    "leiId": "codigo-penal",
    "numero": "27",
    "ref": "CP · Art. 27",
    "area": "Penal",
    "q": "Laura, nascida em 21 de fevereiro de 2000, é inimiga declarada de Lívia, nascida em 14 de dezembro de 1999, sendo que o principal motivo da rivalidade está no fato de que Lívia tem interesse no namorado de Laura. Durante uma festa, em 19 de fevereiro de 2018, Laura vem a saber que Lívia anunciou para todos que tentaria manter relações sexuais com o referido namorado. Soube, ainda, que Lívia disse que, na semana seguinte, iria desferir um tapa no rosto de Laura, na frente de seus colegas, como forma de humilhá-la. Diante disso, para evitar que as ameaças de Lívia se concretizassem, Laura, durante a festa, desfere facadas no peito de Lívia, mas terceiros intervêm e encaminham Lívia diretamente para o hospital. Dois dias depois, Lívia vem a falecer em virtude dos golpes sofridos. Descobertos os fatos, o Ministério Público ofereceu denúncia em face de Laura pela prática do crime de homicídio qualificado. Confirmados integralmente os fatos, a defesa técnica de Laura deverá pleitear o reconhecimento da",
    "alts": [
      "inimputabilidade da agente.",
      "legítima defesa.",
      "inexigibilidade de conduta diversa.",
      "atenuante da menoridade relativa."
    ],
    "certa": 0,
    "porque": "Os menores de dezoito anos são penalmente inimputáveis; Laura, nascida em 21 de fevereiro de 2000, tinha dezessete anos na data dos fatos, em 19 de fevereiro de 2018 (CP · Art. 27).",
    "origem": "real",
    "fonte": "FGV · OAB 25º Exame · Questão 61"
  },
  {
    "id": "real-fgv-oab25-q62",
    "leiId": "codigo-penal",
    "numero": "70",
    "ref": "CP · Art. 70",
    "area": "Penal",
    "q": "Juarez, com a intenção de causar a morte de um casal de vizinhos, aproveita a situação em que o marido e a esposa estão juntos, conversando na rua, e joga um artefato explosivo nas vítimas, sendo a explosão deste material bélico a causa eficiente da morte do casal. Apesar de todos os fatos e a autoria restarem provados em inquérito encaminhado ao Ministério Público com relatório final de indiciamento de Juarez, o Promotor de Justiça se mantém inerte em razão de excesso de serviço, não apresentando denúncia no prazo legal. Depois de vários meses com omissão do Promotor de Justiça, o filho do casal falecido procura o advogado da família para adoção das medidas cabíveis. No momento da apresentação de queixa em ação penal privada subsidiária da pública, o advogado do filho do casal, sob o ponto de vista técnico, de acordo com o Código Penal, deverá imputar a Juarez a prática de dois crimes de homicídio em",
    "alts": [
      "concurso material, requerendo a soma das penas impostas para cada um dos delitos.",
      "concurso formal, requerendo a exasperação da pena mais grave em razão do concurso de crimes.",
      "continuidade delitiva, requerendo a exasperação da pena mais grave em razão do concurso de crimes.",
      "concurso formal, requerendo a soma das penas impostas para cada um dos delitos."
    ],
    "certa": 3,
    "porque": "Numa só ação dolosa com desígnios autônomos contra duas vítimas, há concurso formal impróprio e as penas se aplicam cumulativamente, somadas, e não apenas exasperadas (CP · Art. 70).",
    "origem": "real",
    "fonte": "FGV · OAB 25º Exame · Questão 62"
  },
  {
    "id": "real-fgv-oab25-q63",
    "leiId": "codigo-penal",
    "numero": "157",
    "ref": "CP · Art. 157",
    "area": "Penal",
    "q": "Flávia conheceu Paulo durante uma festa de aniversário. Após a festa, ambos foram para a casa de Paulo, juntamente com Luiza, amiga de Flávia, sob o alegado desejo de se conhecerem melhor. Em determinado momento, Paulo, sem qualquer violência real ou grave ameaça, ingressa no banheiro para urinar, ocasião em que Flávia e Luiza colocam um pedaço de madeira na fechadura, deixando Paulo preso dentro do local. Aproveitando-se dessa situação, subtraem diversos bens da residência de Paulo e deixam o imóvel, enquanto a vítima, apesar de perceber a subtração, não tinha condição de reagir. Horas depois, vizinhos escutam os gritos de Paulo e chamam a Polícia. De imediato, Paulo procura seu advogado para esclarecimentos sobre a responsabilidade penal de Luiza e Flávia. Considerando as informações narradas, o advogado de Paulo deverá esclarecer que as condutas de Luiza e Flávia configuram crime de",
    "alts": [
      "roubo majorado.",
      "furto qualificado, apenas.",
      "cárcere privado, apenas.",
      "furto qualificado e cárcere privado."
    ],
    "certa": 0,
    "porque": "Subtrair coisa móvel alheia depois de reduzir a vítima, por qualquer meio, à impossibilidade de resistência é roubo, majorado pelo concurso de pessoas ao prenderem Paulo no banheiro para subtrair os bens (CP · Art. 157).",
    "origem": "real",
    "fonte": "FGV · OAB 25º Exame · Questão 63"
  },
  {
    "id": "real-fgv-oab25-q64",
    "leiId": "cpp",
    "numero": "302",
    "ref": "CPP · Art. 302",
    "area": "Processo",
    "q": "No dia 15 de maio de 2017, Caio, pai de um adolescente de 14 anos, conduzia um veículo automotor, em via pública, às 14h, quando foi solicitada sua parada em uma blitz. Após consultar a placa do automóvel, os policiais constataram que o veículo era produto de crime de roubo ocorrido no dia 13 de maio de 2017, às 09h. Diante da suposta prática do crime de receptação, realizaram a prisão e encaminharam Caio para a Delegacia. Em sede policial, a vítima do crime de roubo foi convidada a comparecer e, em observância a todas as formalidades legais, reconheceu Caio como o autor do crime que sofrera. A autoridade policial lavrou auto de prisão em flagrante pelo crime de roubo em detrimento de receptação. O Ministério Público, em audiência de custódia, manifesta-se pela conversão da prisão em flagrante em preventiva, valorizando o fato de Caio ser reincidente, conforme confirmação constante de sua Folha de Antecedentes Criminais. Quando de sua manifestação, o advogado de Caio, sob o ponto de vista técnico, deverá requerer",
    "alts": [
      "liberdade provisória, pois, apesar da prisão em flagrante ser legal, não estão presentes os pressupostos para prisão preventiva.",
      "relaxamento da prisão, em razão da ausência de situação de flagrante.",
      "revogação da prisão preventiva, pois a prisão em flagrante pelo crime de roubo foi ilegal.",
      "substituição da prisão preventiva por prisão domiliciar, pois Caio é responsável pelos cuidados de adolescente de 14 anos."
    ],
    "certa": 1,
    "porque": "Só há flagrante delito nas hipóteses legais, como estar cometendo a infração, acabar de cometê-la ou ser perseguido logo após; encontrado dois dias depois, sem perseguição, Caio não estava em flagrante e a prisão deve ser relaxada (CPP · Art. 302).",
    "origem": "real",
    "fonte": "FGV · OAB 25º Exame · Questão 64"
  },
  {
    "id": "real-fgv-oab25-q65",
    "leiId": "cpp",
    "numero": "593",
    "ref": "CPP · Art. 593",
    "area": "Processo",
    "q": "Luiz foi condenado, em primeira instância, pela prática de crime de homicídio qualificado em razão de recurso que dificultou a defesa da vítima. Durante seu interrogatório em Plenário, Luiz confessou a prática delitiva, mas disse que não houve recurso que dificultou a defesa da vítima, tendo em vista que ele estava discutindo com ela quando da ação delitiva. Insatisfeito com o reconhecimento da qualificadora pelos jurados, já que, diferentemente do que ocorreu em relação à autoria, não haveria qualquer prova em relação àquela, o advogado apresentou, de imediato, recurso de apelação. Considerando apenas as informações narradas, o advogado de Luiz deverá buscar, em sede de recurso,",
    "alts": [
      "o reconhecimento de nulidade, com consequente realização de nova sessão de julgamento.",
      "o reconhecimento de que a decisão dos jurados foi manifestamente contrária à prova dos autos em relação à qualificadora, com consequente realização de nova sessão de julgamento.",
      "o afastamento da qualificadora pelo Tribunal de 2ª instância, com imediata readequação, pelo órgão, da pena aplicada pelo juízo do Tribunal do Júri.",
      "o afastamento da qualificadora pelo Tribunal de 2ª instância, com baixa dos autos, para que o juízo do Tribunal do Júri aplique nova pena."
    ],
    "certa": 1,
    "porque": "Cabe apelação das decisões do Tribunal do Júri quando a decisão dos jurados for manifestamente contrária à prova dos autos, com a consequente realização de nova sessão de julgamento (CPP · Art. 593).",
    "origem": "real",
    "fonte": "FGV · OAB 25º Exame · Questão 65"
  },
  {
    "id": "real-fgv-oab25-q66",
    "leiId": "cpp",
    "numero": "18",
    "ref": "CPP · Art. 18",
    "area": "Processo",
    "q": "Maria, 15 anos de idade, comparece à Delegacia em janeiro de 2017, acompanhada de seu pai, e narra que João, 18 anos, mediante grave ameaça, teria constrangido-a a manter com ele conjunção carnal, demonstrando interesse, juntamente com seu representante, na responsabilização criminal do autor do fato. Instaurado inquérito policial para apurar o crime de estupro, todas as testemunhas e João afirmaram que a relação foi consentida por Maria, razão pela qual, após promoção do Ministério Público pelo arquivamento por falta de justa causa, o juiz homologou o arquivamento com base no fundamento apresentado. Dois meses após o arquivamento, uma colega de classe de Maria a procura e diz que teve medo de contar antes a qualquer pessoa, mas em seu celular havia filmagem do ato sexual entre Maria e João, sendo que no vídeo ficava demonstrado o emprego de grave ameaça por parte deste. Maria, então, entrega o vídeo ao advogado da família. Considerando a situação narrada, o advogado de Maria",
    "alts": [
      "nada poderá fazer sob o ponto de vista criminal, tendo em vista que a decisão de arquivamento fez coisa julgada material.",
      "poderá apresentar o vídeo ao Ministério Público, sendo possível o desarquivamento do inquérito ou oferecimento de denúncia por parte do Promotor de Justiça, em razão da existência de prova nova.",
      "nada poderá fazer sob o ponto de vista criminal, tendo em vista que, apesar de a decisão de arquivamento não ter feito coisa julgada material, o vídeo não poderá ser considerado prova nova, já que existia antes do arquivamento do inquérito.",
      "poderá iniciar, de imediato, ação penal privada subsidiária da pública em razão da omissão do Ministério Público no oferecimento de denúncia em momento anterior."
    ],
    "certa": 1,
    "porque": "Depois de ordenado o arquivamento do inquérito por falta de base para a denúncia, podem ser feitas novas pesquisas se de outras provas houver notícia; o vídeo é prova nova que permite o desarquivamento (CPP · Art. 18).",
    "origem": "real",
    "fonte": "FGV · OAB 25º Exame · Questão 66"
  },
  {
    "id": "real-fgv-oab25-q67",
    "leiId": "maria-da-penha",
    "numero": "16",
    "ref": "Lei 11.340/2006 · Art. 16",
    "area": "Penal",
    "q": "Bruna compareceu à Delegacia e narrou que foi vítima de um crime de ameaça, delito este de ação penal pública condicionada à representação, que teria sido praticado por seu marido Rui, em situação de violência doméstica e familiar contra a mulher. Disse, ainda, ter interesse que seu marido fosse responsabilizado criminalmente por seu comportamento. O procedimento foi encaminhado ao Ministério Público, que ofereceu denúncia em face de Rui pela prática do crime de ameaça (Art. 147 do Código Penal, nos termos da Lei nº 11.340/06). Bruna, porém, comparece à Delegacia, antes do recebimento da denúncia, e afirma não mais ter interesse na responsabilização penal de seu marido, com quem continua convivendo. Posteriormente, Bruna e Rui procuram o advogado da família e informam sobre o novo comparecimento de Bruna à Delegacia. Considerando as informações narradas, o advogado deverá esclarecer que",
    "alts": [
      "a retratação de Bruna, perante a autoridade policial, até o momento, é irrelevante e não poderá ser buscada proposta de suspensão condicional do processo.",
      "a retratação de Bruna, perante a autoridade policial, até o momento, é válida e suficiente para impedir o recebimento da denúncia.",
      "não cabe retratação do direito de representação após o oferecimento da denúncia; logo, a retratação foi inválida.",
      "não cabe retratação do direito de representação nos crimes praticados no âmbito de violência doméstica e familiar contra a mulher, e nem poderá ser buscada proposta de transação penal."
    ],
    "certa": 0,
    "porque": "Na violência doméstica, a renúncia à representação só é admitida perante o juiz, em audiência especialmente designada, antes do recebimento da denúncia; a retratação na delegacia é irrelevante e não cabe suspensão condicional do processo (Lei 11.340/2006 · Art. 16).",
    "origem": "real",
    "fonte": "FGV · OAB 25º Exame · Questão 67"
  },
  {
    "id": "real-fgv-oab25-q68",
    "leiId": "cpp",
    "numero": "268",
    "ref": "CPP · Art. 268",
    "area": "Processo",
    "q": "Zeca e Juca foram denunciados pela prática de crime de sequestro, figurando como vítima Vanda. Por ocasião do interrogatório, Zeca nega a autoria delitiva e diz que nem conhece Juca; já Juca alega que conhece Zeca e que somente este seria o autor do fato, declarando-se inocente. Após a instrução, o juiz profere sentença absolvendo os denunciados. No dia da publicação da sentença, Vanda e Juca procuram seus respectivos advogados e reiteram a certeza quanto à autoria delitiva de Zeca e ao interesse em intervir no processo como assistentes de acusação. Considerando apenas as informações narradas, assinale a afirmativa correta.",
    "alts": [
      "O advogado de Juca poderá requerer a intervenção de seu cliente como assistente de acusação, devendo, porém, o Ministério Público ser ouvido previamente sobre a admissão do assistente.",
      "Os advogados de Juca e Vanda não poderão requerer a intervenção de seus clientes como assistentes de acusação, tendo em vista que já foi proferida sentença.",
      "O advogado de Vanda poderá requerer a intervenção de sua cliente como assistente de acusação, mas não poderá solicitar a realização de nova audiência para elaborar as perguntas que entender pertinentes.",
      "O advogado de Vanda poderá requerer a intervenção de sua cliente como assistente de acusação, e do despacho que admitir ou não o assistente caberá recurso em sentido estrito."
    ],
    "certa": 2,
    "porque": "Em todos os termos da ação pública, o ofendido pode intervir como assistente do Ministério Público, mesmo após a sentença, sem direito a repetir atos já praticados, como nova audiência para suas perguntas (CPP · Art. 268).",
    "origem": "real",
    "fonte": "FGV · OAB 25º Exame · Questão 68"
  },
  {
    "id": "real-fgv-oab25-q69",
    "leiId": "constituicao-federal",
    "numero": "5",
    "ref": "CF/88 · Art. 5º",
    "area": "Processo",
    "q": "O Ministério Público ofereceu denúncia em face de Matheus, imputando-lhe a prática de um crime de estelionato. Na cota da denúncia, o Promotor de Justiça solicitou a realização de exame grafotécnico para comparar as assinaturas constantes da documentação falsa, utilizada como instrumento da prática do estelionato, com as de Matheus. Após ser citado, Matheus procura seu advogado e esclarece, em sigilo, que realmente foi autor do crime de estelionato. Considerando as informações narradas, sob o ponto de vista técnico, o advogado deverá esclarecer que Matheus",
    "alts": [
      "deverá realizar o exame grafotécnico, segundo as determinações que lhe forem realizadas, já que prevalece no Processo Penal o Princípio da Verdade Real.",
      "poderá se recusar a realizar o exame grafotécnico até o momento de seu interrogatório, ocasião em que deverá fornecer padrão para o exame grafotécnico, ainda que com assinaturas diferentes daquelas tradicionalmente utilizadas por ele.",
      "deverá realizar o exame grafotécnico, tendo em vista que, no recebimento da denúncia, prevalece o princípio do in dubio pro societatis.",
      "poderá se recusar a realizar o exame grafotécnico durante todo o processo, e essa omissão não pode ser interpretada como confissão dos fatos narrados na denúncia."
    ],
    "certa": 3,
    "porque": "O direito de não produzir prova contra si mesmo ampara a recusa a fornecer padrão para exame grafotécnico, e essa omissão não pode ser interpretada como confissão dos fatos (CF/88 · Art. 5º).",
    "origem": "real",
    "fonte": "FGV · OAB 25º Exame · Questão 69"
  },
  {
    "id": "real-fgv-oab25-q70",
    "leiId": "clt",
    "numero": "543",
    "ref": "CLT · Art. 543",
    "area": "Trabalho",
    "q": "Em março de 2015, Lívia foi contratada por um estabelecimento comercial para exercer a função de caixa, cumprindo jornada de segunda-feira a sábado das 8h às 18h, com intervalo de 30 minutos para refeição. Em 10 de março de 2017, Lívia foi dispensada sem justa causa, com aviso prévio indenizado, afastando-se de imediato. Em 30 de março de 2017, Lívia registrou sua candidatura a dirigente sindical e, em 8 de abril de 2017, foi eleita vice-presidente do sindicato dos comerciários da sua região. Diante desse fato, Lívia ponderou com a direção da empresa que não seria possível a sua dispensa, mas o empregador insistiu na manutenção da dispensa afirmando que o aviso prévio não poderia ser considerado para fins de garantia no emprego. Sobre a hipótese narrada, de acordo com a CLT e com o entendimento consolidado do TST, assinale a afirmativa correta.",
    "alts": [
      "O período do aviso prévio é integrado ao contrato para todos os fins, daí porque Lívia, que foi eleita enquanto o pacto laboral estava em vigor, não poderá ser dispensada sem justa causa.",
      "Não se computa o aviso prévio para fins de tempo de serviço nem anotação na CTPS do empregado e, em razão disso, Lívia não terá direito à estabilidade oriunda da eleição para dirigente sindical.",
      "O aviso prévio é computado para todos os fins, mas, como a candidatura da empregada ocorreu no decorrer do aviso prévio, Lívia não terá garantia no emprego.",
      "A Lei e a jurisprudência não tratam dessa situação especial, razão pela qual caberá ao magistrado, no caso concreto, decidir se o aviso prévio será computado ao contrato."
    ],
    "certa": 2,
    "porque": "A garantia de emprego do dirigente sindical corre do registro da candidatura, mas, pelo entendimento consolidado do TST, o registro feito durante o aviso prévio indenizado não assegura a garantia, ainda que o aviso se compute para os demais fins (CLT · Art. 543).",
    "origem": "real",
    "fonte": "FGV · OAB 25º Exame · Questão 70"
  },
  {
    "id": "real-fgv-oab25-q71",
    "leiId": "clt",
    "numero": "484-A",
    "ref": "CLT · Art. 484-A",
    "area": "Trabalho",
    "q": "Ferdinando trabalha na sociedade empresária Alfa S.A. há 4 anos, mas anda desestimulado com o emprego e deseja dar um novo rumo à sua vida, retornando, em tempo integral, aos estudos para tentar uma outra carreira profissional. Imbuído desta intenção, Ferdinando procurou seu chefe, em 08/03/2018, e apresentou uma proposta para, de comum acordo, ser dispensado da empresa, com formulação de um distrato. Diante do caso apresentado e dos termos da CLT, assinale a afirmativa correta.",
    "alts": [
      "A realização da extinção contratual por vontade mútua é viável, mas a indenização será reduzida pela metade e o empregado não receberá seguro desemprego.",
      "A ruptura contratual por consenso pode ser feita, mas depende de homologação judicial ou do sindicato de classe do empregado.",
      "O contrato não pode ser extinto por acordo entre as partes, já que falta previsão legal para tanto, cabendo ao empregado pedir demissão ou o empregador o dispensar sem justa causa.",
      "O caso pode ser considerado desídia por parte do empregado, gerando então a dispensa por justa causa, sem direito a qualquer indenização."
    ],
    "certa": 0,
    "porque": "O contrato de trabalho pode ser extinto por acordo entre empregado e empregador, com aviso prévio indenizado e indenização do FGTS pela metade, e sem direito ao seguro-desemprego (CLT · Art. 484-A).",
    "origem": "real",
    "fonte": "FGV · OAB 25º Exame · Questão 71"
  },
  {
    "id": "real-fgv-oab25-q72",
    "leiId": "previdencia",
    "numero": "11",
    "ref": "Lei 8.213/1991 · Art. 11",
    "area": "Previdenciário",
    "q": "Efigênia foi empregada da sociedade empresária Luz Eterna S.A., exercendo, por último, o cargo de chefe do setor de Recursos Humanos. Após décadas de dedicação à empresa, Efigênia se aposentou por tempo de contribuição e saiu do emprego por vontade própria, recebendo a indenização legal. Ocorre que, após seis meses da jubilação, Efigênia passou a sentir falta da rotina que o seu trabalho gerava e também do convívio com os colegas de trabalho, daí porque manifestou desejo de retornar ao mercado de trabalho. Ciente disso, a ex-empregadora ofereceu novamente o emprego a Efigênia, nas mesmas condições vigentes antes da aposentadoria, já que ela era excelente empregada e tinha profundo conhecimento das rotinas do setor de RH. Com base na situação retratada e na Lei, assinale a afirmativa correta.",
    "alts": [
      "Uma vez que Efigênia se aposentou, ela não pode assumir emprego na mesma sociedade empresária na qual se jubilou, por vedação legal expressa, sob pena de nulidade do segundo contrato.",
      "Se Efigênia voltar a trabalhar na sociedade empresária, o seu contracheque terá o desconto do INSS mensal, sendo irrelevante que ela seja aposentada.",
      "A ex-empregada pode voltar a trabalhar porque sua liberdade é garantida pela Constituição da República, mas deverá optar entre receber o salário do empregador ou a aposentadoria pelo INSS, já que não é possível o acúmulo.",
      "O tempo trabalhado antes da aposentadoria, caso seja quitado pela sociedade empresária, será considerado para fins de pagamento de adicional por tempo de serviço no segundo contrato."
    ],
    "certa": 1,
    "porque": "O aposentado que volta a exercer atividade como empregado é segurado obrigatório da Previdência Social nessa atividade, com desconto da contribuição sobre o salário, sem precisar optar entre salário e aposentadoria (Lei 8.213/1991 · Art. 11).",
    "origem": "real",
    "fonte": "FGV · OAB 25º Exame · Questão 72"
  },
  {
    "id": "real-fgv-oab25-q73",
    "leiId": "clt",
    "numero": "507-A",
    "ref": "CLT · Art. 507-A",
    "area": "Trabalho",
    "q": "Jerônimo Fernandes Silva foi admitido pela sociedade empresária Usina Açúcar Feliz S.A. em 12 de fevereiro de 2018 para exercer a função de gerente regional, recebendo salário de R$ 22.000,00 mensais. Jerônimo cuida de toda a Usina, analisando os contratos de venda dos produtos fabricados, comprando insumos e materiais, além de gerenciar os 80 empregados que a sociedade empresária possui. A sociedade empresária pretende inserir cláusula compromissória de arbitragem no contrato de trabalho. Diante da situação retratada e dos preceitos da CLT, assinale a afirmativa correta.",
    "alts": [
      "A cláusula compromissória de arbitragem pode ser estipulada no momento da contratação, desde que o empregado manifeste concordância expressa.",
      "A cláusula compromissória de arbitragem é viável, se o empregado for portador de diploma de nível superior.",
      "Não cabe arbitragem nas lides trabalhistas individuais, pelo que nula eventual estipulação nesse sentido.",
      "É possível a estipulação de cláusula compromissória de arbitragem, desde que isso seja homologado pelo sindicato de classe."
    ],
    "certa": 0,
    "porque": "Nos contratos com remuneração superior a duas vezes o teto dos benefícios do Regime Geral, a cláusula compromissória de arbitragem pode ser pactuada por iniciativa do empregado ou mediante sua concordância expressa (CLT · Art. 507-A).",
    "origem": "real",
    "fonte": "FGV · OAB 25º Exame · Questão 73"
  },
  {
    "id": "real-fgv-oab25-q74",
    "leiId": "clt",
    "numero": "4",
    "ref": "CLT · Art. 4º",
    "area": "Trabalho",
    "q": "Lúcio foi dispensado do emprego, no qual trabalhou de 17/11/2017 a 20/03/2018, por seu empregador. Na sociedade empresária em que trabalhou, Lúcio batia o cartão de ponto apenas no início e no fim da jornada efetiva de trabalho, sem considerar o tempo de café da manhã, de troca de uniforme (que consistia em vestir um jaleco branco e tênis comum, que ficavam na posse do empregado) e o tempo em que jogava pingue-pongue após almoçar, já que o fazia em 15 minutos, e poderia ficar jogando até o término do intervalo integral. Você foi procurado por Lúcio para, como advogado, ingressar com ação pleiteando horas extras pelo tempo indicado no enunciado não constante dos controles de horário. Sobre o caso, à luz da CLT, assinale a afirmativa correta.",
    "alts": [
      "Lúcio não faz jus às horas extras pelas atividades indicadas, pois as mesmas não constituem tempo à disposição do empregador.",
      "Lúcio faz jus às horas extras pelas atividades indicadas, pois as mesmas constituem tempo à disposição do empregador, já que Lúcio estava nas dependências da empresa.",
      "Apenas o tempo de alimentação e café da manhã devem ser considerados como tempo à disposição, já que o outro representa lazer do empregado.",
      "Apenas o tempo em que ficava jogando poderá ser pretendido como hora extra, pois Lúcio não desfrutava integralmente da pausa alimentar."
    ],
    "certa": 0,
    "porque": "Não é tempo à disposição do empregador o período de alimentação, higiene pessoal, troca de roupa ou uniforme e lazer nas dependências da empresa, sem prestação de serviços nem ordens a aguardar (CLT · Art. 4º).",
    "origem": "real",
    "fonte": "FGV · OAB 25º Exame · Questão 74"
  },
  {
    "id": "real-fgv-oab25-q75",
    "leiId": "clt",
    "numero": "71",
    "ref": "CLT · Art. 71",
    "area": "Trabalho",
    "q": "Jorge trabalhou para a Sapataria Bico Fino Ltda., de 16/11/2017 a 20/03/2018. Na ocasião realizava jornada das 9h às 18h, com 15 minutos de intervalo. Ao ser dispensado ajuizou ação trabalhista, reclamando o pagamento de uma hora integral pela ausência do intervalo, além dos reflexos disso nas demais parcelas intercorrentes do contrato de trabalho. Diante disso, e considerando o texto da CLT, assinale a afirmativa correta.",
    "alts": [
      "Jorge faz jus a 45 minutos acrescidos de 50%, porém sem os reflexos, dada a natureza jurídica indenizatória da parcela.",
      "Jorge faz jus a 45 minutos acrescidos de 50%, além dos reflexos, dada a natureza jurídica salarial da parcela.",
      "Jorge faz jus a uma hora integral acrescida de 50%, porém sem os reflexos, dada a natureza jurídica indenizatória da parcela.",
      "Jorge faz jus a uma hora integral acrescida de 50%, porém sem os reflexos, dada a natureza jurídica salarial da parcela."
    ],
    "certa": 0,
    "porque": "Concedido só parcialmente o intervalo intrajornada mínimo de uma hora, paga-se, com natureza indenizatória e sem reflexos, apenas o período suprimido de quarenta e cinco minutos, acrescido de cinquenta por cento (CLT · Art. 71).",
    "origem": "real",
    "fonte": "FGV · OAB 25º Exame · Questão 75"
  },
  {
    "id": "real-fgv-oab25-q76",
    "leiId": "clt",
    "numero": "791",
    "ref": "CLT · Art. 791",
    "area": "Trabalho",
    "q": "Silvio contratou você como advogado para ajuizar ação trabalhista em face do empregador. Entretanto, na audiência, o juiz constatou que não havia procuração nos autos. Diante disso, você requereu fosse efetivado registro em ata de audiência no qual Silvio o constituía como procurador. Silvio anuiu com o requerimento. Com base na hipótese narrada, nos termos da CLT, assinale a afirmativa correta.",
    "alts": [
      "O mandato, no caso, é válido e os poderes são apenas para o foro em geral.",
      "O mandato, no caso, é inválido, e seria necessário e obrigatório o requerimento de prazo para juntada de procuração.",
      "O mandato, no caso, é válido e os poderes são para o foro em geral, bem como os especiais, dentre eles os poderes para transigir.",
      "O mandato é válido apenas para a representação na audiência, devendo os demais atos serem regularizados e juntada a procuração para atos futuros."
    ],
    "certa": 0,
    "porque": "A constituição de procurador com poderes para o foro em geral pode ser feita por simples registro em ata de audiência, a requerimento verbal do advogado e com anuência da parte, sem os poderes especiais (CLT · Art. 791).",
    "origem": "real",
    "fonte": "FGV · OAB 25º Exame · Questão 76"
  },
  {
    "id": "real-fgv-oab25-q77",
    "leiId": "falencias",
    "numero": "6",
    "ref": "Lei 11.101/2005 · Art. 6º",
    "area": "Trabalho",
    "q": "Jéssica trabalhou na sociedade empresária Móveis Perfeitos Ltda. por 4 (quatro) anos, quando foi dispensada sem justa causa, sem receber as verbas resilitórias. Em razão disso, ajuizou reclamação trabalhista pelo rito ordinário postulando os direitos relativos à sua saída, além de horas extras, equiparação salarial, adicional de insalubridade e indenização por dano moral porque foi privada da indenização que serviria para pagar as suas contas regulares. Na audiência designada, após feito o pregão, a sociedade empresária informou, e comprovou documentalmente, que conseguira no mês anterior a sua recuperação judicial, motivo pelo qual requereu a suspensão da reclamação trabalhista por 180 dias, conforme previsto em Lei, sob pena de o prosseguimento acarretar a nulidade do feito. Diante da situação concreta e dos termos da legislação em vigor, assinale a afirmativa correta.",
    "alts": [
      "A sociedade empresária está correta, porque, em havendo concessão de recuperação judicial, a Lei determina a suspensão de todas as ações.",
      "A Lei não traz nenhuma previsão a respeito, daí porque ficará a critério do prudente arbítrio do juiz deferir a suspensão processual requerida.",
      "A sociedade empresária está equivocada, pois a suspensão da reclamação trabalhista somente ocorreria na fase executória, o que não é o caso.",
      "O Juiz do Trabalho, tendo sido deferida a recuperação judicial, deve suspender o processo, declarar sua incompetência e enviar os autos à Justiça Estadual."
    ],
    "certa": 2,
    "porque": "O deferimento da recuperação judicial suspende as execuções contra o devedor, mas a reclamação trabalhista em fase de conhecimento prossegue até a apuração do crédito, sem suspensão por cento e oitenta dias nessa fase (Lei 11.101/2005 · Art. 6º).",
    "origem": "real",
    "fonte": "FGV · OAB 25º Exame · Questão 77"
  },
  {
    "id": "real-fgv-oab25-q78",
    "leiId": "clt",
    "numero": "899",
    "ref": "CLT · Art. 899",
    "area": "Trabalho",
    "q": "Em sede de reclamações trabalhista duas sociedades empresárias foram condenadas em primeira instância. A Massa Falida da Calçados Sola Dura Ltda. e a Institutos de Seguros Privados do Brasil, sociedade empresária em liquidação extrajudicial. Acerca do depósito recursal, na qualidade de advogado das empresas você deverá",
    "alts": [
      "deixar de recolher o depósito recursal e custas nos dois casos, já que se trata de massa falida de empresa em liquidação extrajudicial.",
      "deixar de recolher o depósito recursal e as custas no caso da massa falida, mas recolher ambos para a empresa em liquidação extrajudicial.",
      "recolher nos dois casos o depósito recursal e as custas, sob pena de deserção.",
      "deixar de recolher o depósito recursal no caso da massa falida, mas recolher ambos para a empresa em liquidação extrajudicial e as custas para a massa falida."
    ],
    "certa": 1,
    "porque": "A massa falida é isenta de depósito recursal e de custas, mas a empresa em liquidação extrajudicial não goza dessa isenção e deve recolher ambos (CLT · Art. 899).",
    "origem": "real",
    "fonte": "FGV · OAB 25º Exame · Questão 78"
  },
  {
    "id": "real-fgv-oab25-q79",
    "leiId": "clt",
    "numero": "879",
    "ref": "CLT · Art. 879",
    "area": "Trabalho",
    "q": "Em reclamação trabalhista já na fase de execução, o juiz determinou que o autor apresentasse os cálculos de liquidação, determinação esta que foi cumprida pelo exequente em fevereiro de 2018. Então, o calculista do juízo analisou as contas e entendeu que elas estavam corretas, pelo que o juiz homologou os cálculos ofertados e determinou a citação do executado para pagamento em 48 horas, sob pena de execução. Considerando a narrativa apresentada e os termos da CLT, assinale a afirmativa correta.",
    "alts": [
      "Agiu corretamente o juiz, porque as contas foram atestadas pelo calculista como corretas.",
      "Equivocou-se o magistrado, porque deveria obrigatoriamente conferir vista dos cálculos ao executado.",
      "Uma vez que o juiz do Trabalho tem amplo poder de direção e controle do processo, sua decisão está amparada na norma cogente.",
      "O juiz tem a faculdade de abrir vista ao executado por 10 dias, mas não obrigação de fazê-lo."
    ],
    "certa": 1,
    "porque": "Elaborados os cálculos de liquidação, o juiz deve abrir vista às partes pelo prazo sucessivo de dez dias para impugnação fundamentada, antes de homologá-los e citar o executado para pagamento (CLT · Art. 879).",
    "origem": "real",
    "fonte": "FGV · OAB 25º Exame · Questão 79"
  },
  {
    "id": "real-fgv-oab25-q80",
    "leiId": "clt",
    "numero": "895",
    "ref": "CLT · Art. 895",
    "area": "Trabalho",
    "q": "Em determinada Vara do Trabalho foi prolatada uma sentença que, após publicada, não foi objeto de recurso por nenhum dos litigantes. Quinze meses depois, uma das partes ajuizou ação rescisória perante o Tribunal Regional do Trabalho local, tendo o acórdão julgado improcedente o pedido da rescisória. Ainda inconformada, a parte deseja que o TST aprecie a demanda. Assinale a opção que indica, na hipótese, o recurso cabível para o Tribunal Superior do Trabalho.",
    "alts": [
      "Recurso Ordinário.",
      "Recurso de Revista.",
      "Recurso Especial.",
      "Agravo de Instrumento."
    ],
    "certa": 0,
    "porque": "Cabe recurso ordinário para a instância superior das decisões definitivas ou terminativas dos Tribunais Regionais em processos de sua competência originária, como a ação rescisória julgada pelo TRT (CLT · Art. 895).",
    "origem": "real",
    "fonte": "FGV · OAB 25º Exame · Questão 80"
  }
];
