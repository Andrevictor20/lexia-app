// Questões REAIS de prova oficial pública — LOTE 7 (2027-01-02):
// FGV, Exame de Ordem Unificado OAB 29º (XXIX, 30/06/2019),
// 1ª fase, Tipo 1 (Branca).
// Caderno, gabarito preliminar e comunicados de anulação
// oficiais (s.oab.org.br):
// 29 caderno Tipo 1
// https://s.oab.org.br/eou/cadernotipo1xxixeou.pdf
// 29 gabaritos preliminares
// https://s.oab.org.br/eou/gabaritoprelimxxixeou.pdf
// 29 comunicado de anulação das questões 20 e 34 do Tipo 1
// (15/07/2019)
// https://s.oab.org.br/eou/comunicadoxxixeou.pdf
// 29 comunicado ratificando as anulações, sem novas anulações
// após os recursos (26/07/2019)
// https://s.oab.org.br/eou/COMUNICADOEOUXXIX_II.pdf
// Hashes SHA-256 conferidos na coleta:
// 29 caderno    30943cf8575db8c8ebb4ef5b9960c00bbe80b6efb6f0ef6e2c1dc6c0218c1039
// 29 gabarito   4672182d1168403c2b5c95ab8e58e7268ab66001347e0fdff988b8a57f502b01
// 29 comunicado 15/07/2019
//               b6849b6e9ae9e393e638dddac9dcfe7defa6f92b1b0c19e0bacd97c2db06270e
// 29 comunicado 26/07/2019
//               13a244787220205d323537e4c33c96542b23a1a0ca87125058be5afa0e035b93
// Nota sobre o gabarito: não foi localizado gabarito definitivo
// separado do XXIX Exame no s.oab.org.br; vale o gabarito
// preliminar acima, mantido pelos comunicados oficiais, que
// anularam as questões 20 e 34 do Tipo 1 (15/07/2019) e, após
// os recursos, ratificaram as anulações sem novas anulações
// (26/07/2019). As anuladas ficaram fora, como nos lotes
// anteriores. "certa" é o índice da letra do gabarito
// preliminar do Tipo 1 (A=0, B=1, C=2, D=3).
// Examinadas 80; entraram 58 ligadas a artigo existente do
// pacote (31 leis).
// Fora: 22 — 2 anuladas (questões 20 e 34), 2 de Filosofia
// (questões 9 e 10) e 18 sem artigo claro no pacote (questão
// 3: associação de advogados, só Regulamento Geral sem âncora
// no EAOAB; questões 7 e 8: só Código de Ética e Disciplina
// sem âncora no EAOAB; questão 13: Lei 12.527/2011 (acesso à
// informação); questão 17: Lei 4.717/1965 (ação popular);
// questão 18: Protocolo de San Salvador; questão 19: sistemas
// regionais de direitos humanos; questão 24: Lei Complementar
// 105/2001 (sigilo bancário); questão 28: improbidade culposa
// na redação anterior à Lei 14.230/2021, que não corresponde
// ao texto atual do art. 10 da Lei 8.429/1992 no pacote;
// questão 29: Lei 8.987/1995 (concessões) e Decreto-Lei
// 3.365/1941 (desapropriação); questão 30: Lei 12.846/2013
// (anticorrupção); questão 31: Lei 11.079/2004 (parceria
// público-privada); questão 32: Decreto-Lei 25/1937
// (tombamento); questão 33: Lei 7.347/1985 (ação civil
// pública); questão 50: nota promissória/Lei Uniforme de
// Genebra; questão 54: Lei 10.259/2001 (Juizados Especiais
// Federais); questão 58: consunção/progressão criminosa,
// doutrina sem artigo único claro; questão 73: garantias de
// emprego compósitas, de súmulas e artigos vários, sem artigo
// único claro).
// Licença/uso: questão de exame público com fonte citada, tese do
// ato oficial (Lei 9.610/1998, art. 8º, IV); nenhuma licença da
// FGV/OAB foi concedida nem é alegada — uso comercial em app pago
// pede confirmação de advogado (ver ATRIBUICOES.md). Enunciado e
// alternativas são os da prova; o "porque" é da Lexia, ligado ao
// artigo do pacote. Alternativas são embaralhadas na exibição.
// Integração em questoes.ts é do coordenador (este arquivo ainda
// não é importado).
import type { Questao } from "./questoes.ts";

export const QUESTOES_REAIS_LOTE7_OAB29: Questao[] = [
  {
    "id": "real-fgv-oab29-q1",
    "leiId": "estatuto-advocacia",
    "numero": "3",
    "ref": "EAOAB · Art. 3º",
    "area": "Processo",
    "q": "Júnior é bacharel em Direito. Formou-se no curso jurídico há seis meses e não prestou, ainda, o Exame de Ordem para sua inscrição como advogado, embora pretenda fazê-lo em breve. Por ora, Júnior é inscrito junto à OAB como estagiário e exerce estágio profissional de advocacia em certo escritório credenciado pela OAB, há um ano. Nesse exercício, poucas semanas atrás, juntamente com o advogado José dos Santos, devidamente inscrito como tal, prestou consultoria jurídica sobre determinado tema, solicitada por um cliente do escritório. Os atos foram assinados por ambos. Todavia, o cliente sentiu-se lesado nessa consultoria, alegando culpa grave na sua elaboração. Considerando o caso hipotético, bem como a disciplina do Estatuto da Advocacia e da OAB, assinale a opção correta.",
    "alts": [
      "Júnior não poderia atuar como estagiário e deverá responder em âmbito disciplinar por essa atuação indevida. Já a responsabilidade pelo conteúdo da atuação na atividade de consultoria praticada é de José.",
      "Júnior não poderia atuar como estagiário e deverá responder em âmbito disciplinar por essa atuação indevida. Já a responsabilidade pelo conteúdo da atuação na atividade de consultoria praticada é solidária entre Júnior e José.",
      "Júnior poderia atuar como estagiário. Já a responsabilidade pelo conteúdo da atuação na atividade de consultoria praticada é solidária entre Júnior e José.",
      "Júnior poderia atuar como estagiário. Já a responsabilidade pelo conteúdo da atuação na atividade de consultoria praticada é de José."
    ],
    "certa": 3,
    "porque": "O estagiário regularmente inscrito pode praticar os atos da advocacia em conjunto com advogado e sob responsabilidade deste, como na consultoria assinada por Júnior e José (EAOAB · Art. 3º).",
    "origem": "real",
    "fonte": "FGV · OAB 29º Exame · Questão 1"
  },
  {
    "id": "real-fgv-oab29-q2",
    "leiId": "estatuto-advocacia",
    "numero": "7",
    "ref": "EAOAB · Art. 7º",
    "area": "Processo",
    "q": "O advogado X foi preso em flagrante enquanto furtava garrafas de vinho, de valor bastante expressivo, em determinado supermercado. Conduzido à delegacia, foi lavrado o auto de prisão em flagrante, sem a presença de representante da OAB. Com base no disposto no Estatuto da Advocacia e da OAB, assinale a afirmativa correta.",
    "alts": [
      "A lavratura do auto de prisão em flagrante foi eivada de nulidade, em razão da ausência de representante da OAB, devendo a prisão ser relaxada.",
      "A lavratura do auto de prisão em flagrante não é viciada, desde que haja comunicação expressa à seccional da OAB respectiva.",
      "A lavratura do auto de prisão em flagrante foi eivada de nulidade, em razão da ausência de representante da OAB, devendo ser concedida liberdade provisória não cumulada com aplicação de medidas cautelares diversas da prisão.",
      "A lavratura do auto de prisão em flagrante não é viciada e independe de comunicação à seccional da OAB respectiva."
    ],
    "certa": 1,
    "porque": "Preso em flagrante por motivo não ligado ao exercício da advocacia, o advogado não exige representante da OAB no auto, mas sim comunicação expressa à seccional (EAOAB · Art. 7º).",
    "origem": "real",
    "fonte": "FGV · OAB 29º Exame · Questão 2"
  },
  {
    "id": "real-fgv-oab29-q4",
    "leiId": "estatuto-advocacia",
    "numero": "7",
    "ref": "EAOAB · Art. 7º",
    "area": "Processo",
    "q": "O advogado João, conselheiro em certo Conselho Seccional da OAB, foi condenado, pelo cometimento de crime de tráfico de influência, a uma pena privativa de liberdade. João respondeu ao processo todo em liberdade, apenas tendo sido decretada a prisão após o trânsito em julgado da sentença condenatória. Quanto aos direitos de João, considerando o disposto no Estatuto da Advocacia e da OAB, assinale a afirmativa correta.",
    "alts": [
      "João tem direito à prisão domiliciar em razão de suas atividades profissionais, ou à prisão em sala de Estado Maior, durante todo o cumprimento da pena que se inicia, a critério do juiz competente.",
      "João tem direito a ser preso em sala de Estado Maior durante o cumprimento integral da pena que se inicia. Apenas na falta desta, em razão de suas atividades profissionais, terá direito à prisão domiciliar.",
      "João não tem direito a ser preso em sala de Estado Maior em nenhum momento do cumprimento da pena que se inicia, nem terá direito, em decorrência de suas atividades profissionais, à prisão domiliciar.",
      "João tem direito a ser preso em sala de Estado Maior apenas durante o transcurso de seu mandato como conselheiro, mas não terá direito, em decorrência de suas atividades profissionais, à prisão domiciliar."
    ],
    "certa": 2,
    "porque": "A sala de Estado Maior, ou prisão domiciliar na sua falta, vale antes do trânsito em julgado; condenado definitivamente, João não tem esse direito no cumprimento da pena (EAOAB · Art. 7º).",
    "origem": "real",
    "fonte": "FGV · OAB 29º Exame · Questão 4"
  },
  {
    "id": "real-fgv-oab29-q5",
    "leiId": "estatuto-advocacia",
    "numero": "75",
    "ref": "EAOAB · Art. 75",
    "area": "Processo",
    "q": "O Conselho Seccional X da OAB proferiu duas decisões, ambas unânimes e definitivas, em dois processos distintos. Acerca da matéria que é objeto do processo 1, há diversos julgados, em sentido diametralmente oposto, proferidos pelo Conselho Seccional Y da OAB. Quanto ao processo 2, há apenas uma decisão contrária, outrora proferida pelo Conselho Federal da OAB. De acordo com a situação narrada, assinale a afirmativa correta.",
    "alts": [
      "Cabe recurso da decisão proferida no processo 1 ao Conselho Federal da OAB, com fundamento na divergência com as decisões emanadas do Conselho Seccional Y. Também cabe recurso da decisão proferida no processo 2 ao Conselho Federal da OAB, com base na divergência com a decisão anterior do Conselho Federal.",
      "Não cabe recurso da decisão proferida no processo 1 ao Conselho Federal da OAB, com fundamento na divergência com as decisões emanadas do Conselho Seccional Y. No entanto, cabe recurso da decisão proferida no processo 2 ao Conselho Federal da OAB, com base na divergência com a decisão anterior do Conselho Federal.",
      "Cabe recurso da decisão proferida no processo 1 ao Conselho Federal da OAB, com fundamento na divergência com as decisões emanadas do Conselho Seccional Y. No entanto, não cabe recurso da decisão proferida no processo 2 ao Conselho Federal da OAB, com base na divergência com a decisão anterior do Conselho Federal.",
      "Não cabem recursos das decisões proferidas no processo 1 e no processo 2, tendo em vista a definitividade das decisões emanadas do Conselho Seccional."
    ],
    "certa": 0,
    "porque": "Cabe recurso ao Conselho Federal de decisão definitiva unânime do Conselho Seccional que contrarie decisão do Conselho Federal ou de outro Conselho Seccional, como nos dois processos (EAOAB · Art. 75).",
    "origem": "real",
    "fonte": "FGV · OAB 29º Exame · Questão 5"
  },
  {
    "id": "real-fgv-oab29-q6",
    "leiId": "estatuto-advocacia",
    "numero": "49",
    "ref": "EAOAB · Art. 49",
    "area": "Processo",
    "q": "A conduta de um juiz em certa comarca implicou violação a prerrogativas de advogados previstas na Lei nº 8.906/94, demandando representação administrativo-disciplinar em face do magistrado. Considerando a hipótese narrada, de acordo com o Regulamento Geral do Estatuto da Advocacia e da OAB, assinale a afirmativa correta.",
    "alts": [
      "É competência dos presidentes do Conselho Federal, do Conselho Seccional ou da Subseção formularem a representação administrativa cabível. Em razão da natureza da autoridade e da providência, o ato não pode ser delegado a outro advogado.",
      "É competência apenas dos presidentes do Conselho Federal ou do Conselho Seccional formularem a representação administrativa cabível. Todavia, pode ser designado outro advogado, investido de poderes bastantes, para o ato.",
      "É competência apenas do presidente do Conselho Seccional formular a representação administrativa cabível. Em razão da natureza da autoridade e da providência, o ato não pode ser delegado a outro advogado.",
      "É competência dos presidentes do Conselho Federal, do Conselho Seccional ou da Subseção formularem a representação administrativa cabível. Todavia, pode ser designado outro advogado, investido de poderes bastantes, para o ato."
    ],
    "certa": 3,
    "porque": "Os presidentes dos Conselhos e das Subseções têm legitimidade para agir contra quem infrinja o Estatuto, podendo designar outro advogado com poderes bastantes para a representação (EAOAB · Art. 49).",
    "origem": "real",
    "fonte": "FGV · OAB 29º Exame · Questão 6"
  },
  {
    "id": "real-fgv-oab29-q11",
    "leiId": "constituicao-federal",
    "numero": "103",
    "ref": "CF/88 · Art. 103",
    "area": "Constitucional",
    "q": "O Estado Alfa promulgou, em 2018, a Lei Estadual X, concedendo unilateralmente isenção sobre o tributo incidente em operações relativas à circulação interestadual de mercadorias (ICMS) usadas como insumo pela indústria automobilística. O Estado Alfa, com isso, atraiu o interesse de diversas montadoras em ali se instalarem. A Lei Estadual X, no entanto, contraria norma da Constituição da República que dispõe caber a lei complementar regular a forma de concessão de incentivos, isenções e benefícios fiscais relativos ao ICMS, mediante deliberação dos Estados e do Distrito Federal. Em razão da Lei Estadual X, o Estado Beta, conhecido polo automobilístico, sofrerá drásticas perdas em razão da redução na arrecadação tributária, com a evasão de indústrias e fábricas para o Estado Alfa. Diante do caso narrado, com base na ordem jurídico-constitucional vigente, assinale a afirmativa correta.",
    "alts": [
      "O Governador do Estado Beta não detém legitimidade ativa para a propositura da Ação Direta de Inconstitucionalidade em face da Lei Estadual X, uma vez que, em âmbito estadual, apenas a Mesa da Assembleia Legislativa do respectivo ente está no rol taxativo de legitimados previsto na Constituição.",
      "A legitimidade do Governador do Estado Beta restringe-se à possibilidade de propor, perante o respectivo Tribunal de Justiça, representação de inconstitucionalidade de leis ou atos normativos estaduais ou municipais em face da Constituição Estadual.",
      "A legitimidade ativa do Governador para a Ação Direta de Inconstitucionalidade vincula-se ao objeto da ação, pelo que deve haver pertinência da norma impugnada com os objetivos do autor da ação; logo, não podem impugnar ato normativo oriundo de outro Estado da Federação.",
      "O Governador do Estado Beta é legitimado ativo para propor Ação Direta de Inconstitucionalidade em face da Lei Estadual X, a qual, mesmo sendo oriunda de ente federativo diverso, provoca evidentes reflexos na economia do Estado Beta."
    ],
    "certa": 3,
    "porque": "O Governador de Estado é legitimado para propor ação direta de inconstitucionalidade, inclusive contra lei de outro Estado que afete a economia do seu (CF/88 · Art. 103).",
    "origem": "real",
    "fonte": "FGV · OAB 29º Exame · Questão 11"
  },
  {
    "id": "real-fgv-oab29-q12",
    "leiId": "constituicao-federal",
    "numero": "173",
    "ref": "CF/88 · Art. 173",
    "area": "Constitucional",
    "q": "O Deputado Federal X, defensor de posições políticas estatizantes, convencido de que seria muito lucrativo o fato de o Estado passar a explorar, ele próprio, atividades econômicas, pretende propor projeto de lei que viabilize a criação de diversas empresas públicas. Esses entes teriam, como único pressuposto para sua criação, a possibilidade de alcançar alto grau de rentabilidade. Com isso, seria legalmente inviável a criação de empresas públicas deficitárias. Antes de submeter o projeto de lei à Câmara, o Deputado Federal X consulta seus assistentes jurídicos, que, analisando a proposta, informam, corretamente, que seu projeto é",
    "alts": [
      "inconstitucional, pois a criação de empresas públicas, sendo ato estratégico da política nacional, é atribuição exclusiva do Presidente da República, que poderá concretizá-la por meio de decreto.",
      "constitucional, muito embora deva o projeto de lei seguir o rito complementar, o que demandará a obtenção de um quórum de maioria absoluta em ambas as casas do Congresso Nacional.",
      "inconstitucional, pois a exploração direta da atividade econômica pelo Estado só será permitida quando necessária à segurança nacional ou caracterizado relevante interesse nacional.",
      "constitucional, pois a Constituição Federal, ao estabelecer a livre concorrência entre seus princípios econômicos, não criou obstáculos à participação do Estado na exploração da atividade econômica."
    ],
    "certa": 2,
    "porque": "A exploração direta de atividade econômica pelo Estado só é permitida quando necessária à segurança nacional ou a relevante interesse coletivo, não pela mera rentabilidade (CF/88 · Art. 173).",
    "origem": "real",
    "fonte": "FGV · OAB 29º Exame · Questão 12"
  },
  {
    "id": "real-fgv-oab29-q14",
    "leiId": "constituicao-federal",
    "numero": "5",
    "ref": "CF/88 · Art. 5º",
    "area": "Constitucional",
    "q": "O diretor da unidade prisional de segurança máxima ABC expede uma portaria vedando, no âmbito da referida entidade de internação coletiva, quaisquer práticas de cunho religioso direcionadas aos presos, apresentando, como motivo para tal ato, a necessidade de a Administração Pública ser laica. A partir da situação hipotética narrada, assinale a afirmativa correta.",
    "alts": [
      "A motivação do ato administrativo encontra-se equivocada, uma vez que o preâmbulo da Constituição da República de 1988 faz expressa menção à “proteção de Deus”, também assegurando aos entes federados ampla liberdade para estabelecer e subvencionar os cultos religiosos e igrejas.",
      "O ato expedido pelo diretor encontra plena correspondência com a ordem constitucional brasileira, a qual veda, aos entes federados, estabelecer cultos religiosos ou igrejas, subvencioná-los ou firmar qualquer espécie de colaboração de interesse público.",
      "A Constituição da República de 1988 dispõe que, nos termos da lei, é assegurada assistência religiosa nas entidades civis e militares de internação coletiva, de modo que a portaria expedida pelo diretor viola um direito fundamental dos internos.",
      "Inexiste incompatibilidade entre a portaria e a Constituição da República de 1988, uma vez que a liberdade religiosa apenas se apresenta no ensino confessional, ministrado, em caráter facultativo, nos estabelecimentos públicos e privados de ensino, não sendo tal direito extensível aos presos."
    ],
    "certa": 2,
    "porque": "É assegurada, nos termos da lei, a assistência religiosa nas entidades civis e militares de internação coletiva, o que a portaria do diretor violou (CF/88 · Art. 5º).",
    "origem": "real",
    "fonte": "FGV · OAB 29º Exame · Questão 14"
  },
  {
    "id": "real-fgv-oab29-q15",
    "leiId": "constituicao-federal",
    "numero": "57",
    "ref": "CF/88 · Art. 57",
    "area": "Constitucional",
    "q": "O senador João fora eleito Presidente do Senado Federal. Ao aproximar-se o fim do exercício integral do seu mandato bienal, começa a planejar seu futuro na referida casa legislativa. Ciente do prestígio que goza entre seus pares, discursa no plenário, anunciando a intenção de permanecer na função até o fim de seu mandato como senador, o que ocorrerá em quatro anos. Assim, para que tal desejo se materialize, será necessário que seja reeleito nos dois próximos pleitos (dois mandatos bienais). Sobre a intenção do senador, segundo o sistema jurídico-constitucional brasileiro, assinale a afirmativa correta.",
    "alts": [
      "Será possível, já que não há limites temporais para o exercício da presidência nas casas legislativas do Congresso Nacional.",
      "Não será possivel, pois a Constituição proíbe a reeleição para esse mesmo cargo no período bienal imediatamente subsequente.",
      "É parcialmente possível, pois, nos moldes da reeleição ao cargo de Presidente da República, ele poderá concorrer à reeleição uma única vez.",
      "Não é possível, pois o exercício da referida presidência inviabiliza a possibilidade de, no futuro, vir a exercê-la novamente."
    ],
    "certa": 1,
    "porque": "O mandato dos membros das Mesas das Casas Legislativas é de dois anos, vedada a recondução para o mesmo cargo na eleição imediatamente subsequente (CF/88 · Art. 57).",
    "origem": "real",
    "fonte": "FGV · OAB 29º Exame · Questão 15"
  },
  {
    "id": "real-fgv-oab29-q16",
    "leiId": "constituicao-federal",
    "numero": "69",
    "ref": "CF/88 · Art. 69",
    "area": "Constitucional",
    "q": "Em 2005, visando a conferir maior estabilidade e segurança jurídica à fiscalização das entidades dedicadas à pesquisa e à manipulação de material genético, o Congresso Nacional decidiu discipliná-las por meio da Lei Complementar X, embora a Constituição Federal não reserve a matéria a essa espécie normativa. Posteriormente, durante o ano de 2017, com os avanços tecnológicos e científicos na área, entrou em vigor a Lei Ordinária Y prevendo novos mecanismos fiscalizatórios a par dos anteriormente estabelecidos, bem como derrogando alguns artigos da Lei Complementar X. Diante da situação narrada, assinale a afirmativa correta.",
    "alts": [
      "A Lei Ordinária Y é formalmente inconstitucional, não podendo dispor sobre matéria já tratada por Lei Complementar, em razão da superioridade hierárquica desta em relação àquela.",
      "Embora admissível a edição da Lei Ordinária Y tratando de novos mecanismos a par dos já existentes, a revogação de dispositivos da Lei Complementar X exigiria idêntica espécie normativa.",
      "A Lei Complementar X está inquinada de vício formal, já que a edição dessa espécie normativa encontra-se vinculada às hipóteses taxativamente elencadas pela Constituição Federal de 1988.",
      "A Lei Complementar X, por tratar de matéria a respeito da qual não se exige a referida espécie normativa, pode vir a ser revogada por Lei Ordinária posterior que verse sobre a mesma temática."
    ],
    "certa": 3,
    "porque": "Lei complementar só é exigida nas matérias que a Constituição reserva a ela; fora delas, a lei complementar pode ser revogada por lei ordinária posterior sobre a mesma temática (CF/88 · Art. 69).",
    "origem": "real",
    "fonte": "FGV · OAB 29º Exame · Questão 16"
  },
  {
    "id": "real-fgv-oab29-q21",
    "leiId": "constituicao-federal",
    "numero": "109",
    "ref": "CF/88 · Art. 109",
    "area": "Processo",
    "q": "João da Silva prestou serviços de consultoria diretamente ao Comitê Olímpico Internacional (COI), entidade com sede na Suíça, por ocasião dos Jogos Olímpicos realizados no Rio de Janeiro, em 2016. Até o presente momento, João não recebeu integralmente os valores devidos. Na hipótese de recorrer a uma cobrança judicial, o pedido deve ser feito",
    "alts": [
      "na justiça federal, pois o COI é uma organização internacional estatal.",
      "na justiça estadual, pois o COI não é um organismo de direito público externo.",
      "por auxílio direto, intermediado pelo Ministério Público, nos termos do tratado Brasil-Suíça.",
      "na justiça federal, por se tratar de uma organização internacional com sede no exterior."
    ],
    "certa": 1,
    "porque": "A Justiça Federal julga causas entre organismo internacional e pessoa domiciliada no País, mas o COI não é organismo de direito público externo, cabendo a cobrança à Justiça estadual (CF/88 · Art. 109).",
    "origem": "real",
    "fonte": "FGV · OAB 29º Exame · Questão 21"
  },
  {
    "id": "real-fgv-oab29-q22",
    "leiId": "ctn",
    "numero": "174",
    "ref": "CTN · Art. 174",
    "area": "Tributário",
    "q": "A Fazenda Pública apurou que fato gerador, ocorrido em 12/10/2007, referente a um imposto sujeito a lançamento por declaração, não havia sido comunicado pelo contribuinte ao Fisco. Por isso, efetuou o lançamento de ofício do tributo em 05/11/2012, tendo sido o contribuinte notificado desse lançamento em 09/11/2012, para pagamento em 30 dias. Não sendo a dívida paga, nem tendo o contribuinte impugnado o lançamento, a Fazenda Pública inscreveu, em 05/10/2017, o débito em dívida ativa, tendo ajuizado a ação de execução fiscal em 08/01/2018. Diante desse cenário, assinale a afirmativa correta.",
    "alts": [
      "A cobrança é indevida, pois o crédito tributário foi extinto pelo decurso do prazo decadencial.",
      "A cobrança é indevida, pois já teria se consumado o prazo prescricional para propor a ação de execução fiscal.",
      "A cobrança é devida, pois a inscrição em dívida ativa do crédito tributário, em 05/10/2017, suspendeu, por 180 dias, a contagem do prazo prescricional para propositura da ação de execução fiscal.",
      "A cobrança é devida, pois não transcorreram mais de 10 anos entre a ocorrência do fato gerador (12/10/2007) e a inscrição em dívida ativa do crédito tributário (05/10/2017)."
    ],
    "certa": 1,
    "porque": "A ação de cobrança prescreve em cinco anos da constituição definitiva do crédito, em 2012; a inscrição em dívida ativa em 2017 não suspendeu esse prazo para a execução ajuizada em 2018 (CTN · Art. 174).",
    "origem": "real",
    "fonte": "FGV · OAB 29º Exame · Questão 22"
  },
  {
    "id": "real-fgv-oab29-q23",
    "leiId": "constituicao-federal",
    "numero": "150",
    "ref": "CF/88 · Art. 150",
    "area": "Tributário",
    "q": "O Município X, na tentativa de fazer com que os cofres municipais pudessem receber determinado tributo com mais celeridade, publicou, em maio de 2017, uma lei que alterava a data de recolhimento daquela exação. A lei dispunha que os efeitos das suas determinações seriam imediatos. Nesse sentido, assinale a afirmativa correta.",
    "alts": [
      "Segundo a Lei de Introdução às Normas do Direito Brasileiro (LINDB), a lei é válida, mas apenas poderia entrar em vigor 45 (quarenta e cinco) dias após a sua publicação.",
      "A lei é inconstitucional, uma vez que não respeitou o princípio da anterioridade.",
      "A lei é constitucional, uma vez que, nessa hipótese, não se sujeita ao princípio da anterioridade.",
      "A lei é válida, mas só poderia vigorar 90 (noventa) dias após a sua publicação."
    ],
    "certa": 2,
    "porque": "A anterioridade veda cobrar tributo instituído ou aumentado no mesmo exercício, mas a simples alteração da data de recolhimento não é instituição nem aumento, podendo ter efeito imediato (CF/88 · Art. 150).",
    "origem": "real",
    "fonte": "FGV · OAB 29º Exame · Questão 23"
  },
  {
    "id": "real-fgv-oab29-q25",
    "leiId": "constituicao-federal",
    "numero": "148",
    "ref": "CF/88 · Art. 148",
    "area": "Tributário",
    "q": "A União, diante de grave desastre natural que atingiu todos os estados da Região Norte, e considerando ainda a severa crise econômica e financeira do país, edita Medida Provisória, que institui Empréstimo Compulsório, para que as medidas cabíveis e necessárias à reorganização das localidades atingidas sejam adotadas. Sobre a constitucionalidade da referida tributação, assinale a afirmativa correta.",
    "alts": [
      "O Empréstimo Compulsório não pode ser instituído para atender às despesas extraordinárias decorrentes de calamidade pública.",
      "O Empréstimo Compulsório deve ser instituído por meio de Lei Complementar, sendo vedado pela CRFB/88 que Medida Provisória trate desse assunto.",
      "Nenhum tributo pode ser instituído por meio de Medida Provisória.",
      "A União pode instituir Empréstimo Compulsório para atender às despesas decorrentes de calamidade pública, sendo possível, diante da situação de relevância e urgência, a edição de Medida Provisória com esse propósito."
    ],
    "certa": 1,
    "porque": "O empréstimo compulsório só pode ser instituído pela União mediante lei complementar, espécie que medida provisória não pode substituir (CF/88 · Art. 148).",
    "origem": "real",
    "fonte": "FGV · OAB 29º Exame · Questão 25"
  },
  {
    "id": "real-fgv-oab29-q26",
    "leiId": "ctn",
    "numero": "97",
    "ref": "CTN · Art. 97",
    "area": "Tributário",
    "q": "O Chefe do Executivo do Município X editou o Decreto 123, em que corrige o valor venal dos imóveis para efeito de cobrança do Imposto Predial e Territorial Urbano (IPTU), de acordo com os índices inflacionários anuais de correção monetária. No caso narrado, a medida",
    "alts": [
      "fere o princípio da legalidade, pois a majoração da base de cálculo somente pode ser realizada por meio de lei em sentido formal.",
      "está de acordo com o princípio da legalidade, pois a majoração da base de cálculo do IPTU dispensa a edição de lei em sentido formal.",
      "está de acordo com o princípio da legalidade, pois a atualização monetária da base de cálculo do IPTU pode ser realizada por meio de decreto.",
      "fere o princípio da legalidade, pois a atualização monetária da base de cálculo do IPTU não dispensa a edição de lei em sentido formal."
    ],
    "certa": 2,
    "porque": "A atualização do valor monetário da base de cálculo não é majoração de tributo, podendo a correção do valor venal do IPTU pelos índices inflacionários ser feita por decreto (CTN · Art. 97).",
    "origem": "real",
    "fonte": "FGV · OAB 29º Exame · Questão 26"
  },
  {
    "id": "real-fgv-oab29-q27",
    "leiId": "processo-adm",
    "numero": "54",
    "ref": "Lei 9.784/1999 · Art. 54",
    "area": "Administrativo",
    "q": "Luciana, imbuída de má-fé, falsificou documentos com a finalidade de se passar por filha de Astolfo (recentemente falecido, com quem ela não tinha qualquer parentesco), movida pela intenção de obter pensão por morte do pretenso pai, que era servidor público federal. Para tanto, apresentou os aludidos documentos forjados e logrou a concessão do benefício junto ao órgão de origem, em março de 2011, com registro no Tribunal de Contas da União, em julho de 2014. Contudo, em setembro de 2018, a administração verificou a fraude, por meio de processo administrativo em que ficou comprovada a má-fé de Luciana, após o devido processo legal. Sobre essa situação hipotética, no que concerne ao exercício da autotutela, assinale a afirmativa correta.",
    "alts": [
      "A administração tem o poder-dever de anular a concessão do benefício diante da má-fé de Luciana, pois não ocorreu a decadência.",
      "O transcurso do prazo de mais de cinco anos da concessão da pensão junto ao órgão de origem importa na decadência do poder-dever da administração de anular a concessão do benefício.",
      "O controle realizado pelo Tribunal de Contas por meio do registro sana o vício do ato administrativo, de modo que a administração não mais pode exercer a autotutela.",
      "Ocorreu a prescrição do poder-dever da administração de anular a concessão do benefício, na medida em que transcorrido o prazo de três anos do registro perante o Tribunal de Contas."
    ],
    "certa": 0,
    "porque": "O direito de anular atos favoráveis ao destinatário decai em cinco anos, salvo comprovada má-fé, como a fraude de Luciana, de modo que a administração deve anular a pensão (Lei 9.784/1999 · Art. 54).",
    "origem": "real",
    "fonte": "FGV · OAB 29º Exame · Questão 27"
  },
  {
    "id": "real-fgv-oab29-q35",
    "leiId": "codigo-civil",
    "numero": "1411",
    "ref": "CC · Art. 1.411",
    "area": "Civil",
    "q": "Arnaldo institui usufruto de uma casa em favor das irmãs Bruna e Cláudia, que, no intuito de garantir uma fonte de renda, alugam o imóvel. Dois anos depois da constituição do usufruto, Cláudia falece, e Bruna, mesmo sem “cláusula de acrescer” expressamente estipulada, passa a receber integralmente os valores decorrentes da locação. Um ano após o falecimento de Cláudia, Arnaldo vem a falecer. Seus herdeiros pleiteiam judicialmente uma parcela dos valores integralmente recebidos por Bruna no intervalo entre o falecimento de Cláudia e de Arnaldo e, concomitantemente, a extinção do usufruto em função da morte de seu instituidor. Diante do exposto, assinale a afirmativa correta.",
    "alts": [
      "Na ausência da chamada “cláusula de acrescer”, parte do usufruto teria se extinguido com a morte de Cláudia, mas o usufruto como um todo não se extingue com a morte de Arnaldo.",
      "Bruna tinha direito de receber a integralidade dos aluguéis independentemente de estipulação expressa, tendo em vista o grau de parentesco com Cláudia, mas o usufruto automaticamente se extingue com a morte de Arnaldo.",
      "A morte de Arnaldo só extingue a parte do usufruto que caberia a Bruna, mas permanece em vigor no que tange à parte que cabe a Cláudia, legitimando os herdeiros desta a receberem metade dos valores decorrentes da locação, caso esta permaneça em vigor.",
      "A morte de Cláudia extingue integralmente o usufruto, pois instituído em caráter simultâneo, razão pela qual os herdeiros de Arnaldo têm direito de receber a integralidade dos valores recebidos por Bruna, após o falecimento de sua irmã."
    ],
    "certa": 0,
    "porque": "No usufruto em favor de duas pessoas, sem cláusula de acrescer, extingue-se a parte da que falece, mas o usufruto não se extingue pela morte do instituidor Arnaldo (CC · Art. 1.411).",
    "origem": "real",
    "fonte": "FGV · OAB 29º Exame · Questão 35"
  },
  {
    "id": "real-fgv-oab29-q36",
    "leiId": "codigo-civil",
    "numero": "130",
    "ref": "CC · Art. 130",
    "area": "Civil",
    "q": "Eva celebrou com sua neta Adriana um negócio jurídico, por meio do qual doava sua casa de praia para a neta caso esta viesse a se casar antes da morte da doadora. O ato foi levado a registro no cartório do Registro de Imóveis da circunscrição do bem. Pouco tempo depois, Adriana tem notícia de que Eva não utilizava a casa de praia há muitos anos e que o imóvel estava completamente abandonado, deteriorando-se a cada dia. Adriana fica preocupada com o risco de ruína completa da casa, mas não tem, por enquanto, nenhuma perspectiva de casar-se. De acordo com o caso narrado, assinale a afirmativa correta.",
    "alts": [
      "Adriana pode exigir que Eva autorize a realização de obras urgentes no imóvel, de modo a evitar a ruína da casa.",
      "Adriana nada pode fazer para evitar a ruína da casa, pois, nos termos do contrato, é titular de mera expectativa de fato.",
      "Adriana pode exigir que Eva lhe transfira desde logo a propriedade da casa, mas perderá esse direito se Eva vier a falecer sem que Adriana tenha se casado.",
      "Adriana pode apressar-se para casar antes da morte de Eva, mas, se esta já tiver vendido a casa de praia para uma terceira pessoa ao tempo do casamento, a doação feita para Adriana não produzirá efeito."
    ],
    "certa": 0,
    "porque": "Ao titular de direito eventual sob condição suspensiva é permitido praticar os atos destinados a conservá-lo, como exigir obras urgentes para evitar a ruína da casa doada (CC · Art. 130).",
    "origem": "real",
    "fonte": "FGV · OAB 29º Exame · Questão 36"
  },
  {
    "id": "real-fgv-oab29-q37",
    "leiId": "codigo-civil",
    "numero": "1846",
    "ref": "CC · Art. 1.846",
    "area": "Civil",
    "q": "Mariana e Maurílio são filhos biológicos de Aldo. Este, por sua vez, nunca escondeu ser mais próximo de seu filho Maurílio, com quem diariamente trabalhava. Quando do falecimento de Aldo, divorciado na época, seus filhos constataram a existência de testamento, que destinou todos os bens do falecido exclusivamente para Maurílio. Sobre a situação narrada, assinale a afirmativa correta.",
    "alts": [
      "O testamento de Aldo deverá ser integralmente cumprido, e, por tal razão, todos os bens do autor da herança serão transmitidos a Maurílio.",
      "A disposição de última vontade é completamente nula, porque Mariana é herdeira necessária, devendo os bens ser divididos igualmente entre os dois irmãos.",
      "Deverá haver redução da disposição testamentária, respeitando-se, assim, a legítima de Mariana, herdeira necessária, que corresponde a um quinhão de 50% da totalidade herança.",
      "Deverá haver redução da disposição testamentária, respeitando a legítima de Mariana, herdeira necessária, que corresponde a um quinhão de 25% da totalidade da herança."
    ],
    "certa": 3,
    "porque": "A legítima dos herdeiros necessários é a metade da herança; havendo dois filhos, a de Mariana é um quarto do total, cabendo reduzir a disposição testamentária (CC · Art. 1.846).",
    "origem": "real",
    "fonte": "FGV · OAB 29º Exame · Questão 37"
  },
  {
    "id": "real-fgv-oab29-q38",
    "leiId": "codigo-civil",
    "numero": "1638",
    "ref": "CC · Art. 1.638",
    "area": "Civil",
    "q": "Asdrúbal praticou feminicídio contra sua esposa Ermingarda, com quem tinha três filhos, dois menores de 18 anos e um maior. Nesse caso, quanto aos filhos, assinale a afirmativa correta.",
    "alts": [
      "Asdrúbal terá suspenso o poder familiar sobre os três filhos, por ato de autoridade policial.",
      "Asdrúbal perderá o poder familiar sobre os filhos menores, por ato judicial.",
      "Asdrúbal terá suspenso o poder familiar sobre os filhos menores, por ato judicial.",
      "Asdrúbal perderá o poder familiar sobre os três filhos, por ato de autoridade policial."
    ],
    "certa": 1,
    "porque": "Perde por ato judicial o poder familiar quem pratica feminicídio contra o outro titular do poder familiar, alcançando os filhos menores de Asdrúbal (CC · Art. 1.638).",
    "origem": "real",
    "fonte": "FGV · OAB 29º Exame · Questão 38"
  },
  {
    "id": "real-fgv-oab29-q39",
    "leiId": "codigo-civil",
    "numero": "38",
    "ref": "CC · Art. 38",
    "area": "Civil",
    "q": "Gumercindo, 77 anos de idade, vinha sofrendo os efeitos do Mal de Alzheimer, que, embora não atingissem sua saúde física, perturbavam sua memória. Durante uma distração de seu enfermeiro, conseguiu evadir-se da casa em que residia. A despeito dos esforços de seus familiares, ele nunca foi encontrado, e já se passaram nove anos do seu desaparecimento. Agora, seus parentes lidam com as dificuldades relativas à administração e disposição do seu patrimônio. Assinale a opção que indica o que os parentes devem fazer para receberem a propriedade dos bens de Gumercindo.",
    "alts": [
      "Somente com a localização do corpo de Gumercindo será possível a decretação de sua morte e a transferência da propriedade dos bens para os herdeiros.",
      "Eles devem requerer a declaração de ausência, com nomeação de curador dos bens, e, após um ano, a sucessão provisória; a sucessão definitiva, com transferência da propriedade dos bens, só poderá ocorrer depois de dez anos de passada em julgado a sentença que concede a abertura da sucessão provisória.",
      "Eles devem requerer a sucessão definitiva do ausente, pois ele já teria mais de oitenta anos de idade, e as últimas notícias dele datam de mais de cinco anos.",
      "Eles devem requerer que seja declarada a morte presumida, sem decretação de ausência, por ele se encontrar desaparecido há mais de dois anos, abrindo-se, assim, a sucessão."
    ],
    "certa": 2,
    "porque": "Pode-se requerer a sucessão definitiva provando que o ausente conta oitenta anos de idade e que de cinco anos datam as últimas notícias dele, como Gumercindo (CC · Art. 38).",
    "origem": "real",
    "fonte": "FGV · OAB 29º Exame · Questão 39"
  },
  {
    "id": "real-fgv-oab29-q40",
    "leiId": "codigo-civil",
    "numero": "1216",
    "ref": "CC · Art. 1.216",
    "area": "Civil",
    "q": "Em 05/05/2005, Aloísio adquiriu uma casa de 500 m² registrada em nome de Bruno, que lhe vendeu o imóvel a preço de mercado. A escritura e o registro foram realizados de maneira usual. Em 05/09/2005, o imóvel foi alugado, e Aloísio passou a receber mensalmente o valor de R$ 3.000,00 pela locação, por um período de 6 anos. Em 10/10/2009, Aloísio é citado em uma ação reinvindicatória movida por Elisabeth, que pleiteia a retomada do imóvel e a devolução de todos os valores recebidos por Aloísio a título de locação, desde o momento da sua celebração. Uma vez que Elisabeth é judicialmente reconhecida como a verdadeira proprietária do imóvel em 10/10/2011, pergunta-se: é correta a pretensão da autora ao recebimento de todos os aluguéis recebidos por Aloísio?",
    "alts": [
      "Sim. Independentemente da sentença de mérito, a própria contestação automaticamente transforma a posse de Aloísio em posse de má-fé desde o seu nascedouro, razão pela qual todos os valores recebidos pelo possuidor devem ser ressarcidos.",
      "Não. Sem a ocorrência de nenhum outro fato, somente após uma sentença favorável ao pedido de Elisabeth, na reivindicatória, é que seus argumentos poderiam ser considerados verdadeiros, o que caracterizaria a transformação da posse de boa-fé em posse de má-fé. Como o possuidor de má-fé tem direito aos frutos, Aloísio não é obrigado a devolver os valores que recebeu pela locação.",
      "Não. Sem a ocorrência de nenhum outro fato, e uma vez que Elisabeth foi vitoriosa em seu pleito, a posse de Aloísio passa a ser qualificada como de má-fé desde a sua citação no processo – momento em que Aloísio tomou conhecimento dos fatos ao final reputados como verdadeiros –, exigindo, em tais condições, a devolução dos frutos recebidos entre 10/10/2009 e a data de encerramento do contrato de locação.",
      "Não. Apesar de Elisabeth ter obtido o provimento judicial que pretendia, Aloísio não lhe deve qualquer valor, pois, sendo possuidor com justo título, tem, em seu favor, a presunção absoluta de veracidade quanto a sua boa-fé."
    ],
    "certa": 2,
    "porque": "O possuidor de má-fé responde pelos frutos desde que se constituiu de má-fé, aqui da citação em 10/10/2009, e não pelos aluguéis anteriores de boa-fé (CC · Art. 1.216).",
    "origem": "real",
    "fonte": "FGV · OAB 29º Exame · Questão 40"
  },
  {
    "id": "real-fgv-oab29-q41",
    "leiId": "codigo-civil",
    "numero": "930",
    "ref": "CC · Art. 930",
    "area": "Civil",
    "q": "Márcia transitava pela via pública, tarde da noite, utilizando uma bicicleta que lhe fora emprestada por sua amiga Lúcia. Em certo momento, Márcia ouviu gritos oriundos de uma rua transversal e, ao se aproximar, verificou que um casal discutia violentamente. Ricardo, em estado de fúria e munido de uma faca, desferia uma série de ofensas à sua esposa Janaína e a ameaçava de agressão física. De modo a impedir a violência iminente, Márcia colidiu com a bicicleta contra Ricardo, o que foi suficiente para derrubá-lo e impedir a agressão, sem que ninguém saísse gravemente ferido. A bicicleta, porém, sofreu uma avaria significativa, de tal modo que o reparo seria mais caro do que adquirir uma nova, de modelo semelhante. De acordo com o caso narrado, assinale a afirmativa correta.",
    "alts": [
      "Lúcia não poderá ser indenizada pelo dano material causado à bicicleta.",
      "Márcia poderá ser obrigada a indenizar Lúcia pelo dano material causado à bicicleta, mas não terá qualquer direito de regresso.",
      "Apenas Ricardo poderá ser obrigado a indenizar Lúcia pelo dano material causado à bicicleta.",
      "Márcia poderá ser obrigada a indenizar Lúcia pelo dano material causado à bicicleta e terá direito de regresso em face de Janaína."
    ],
    "certa": 3,
    "porque": "Quem causa dano para remover perigo iminente indeniza o dono da coisa e tem ação regressiva contra aquele em defesa de quem causou o dano, Janaína (CC · Art. 930).",
    "origem": "real",
    "fonte": "FGV · OAB 29º Exame · Questão 41"
  },
  {
    "id": "real-fgv-oab29-q42",
    "leiId": "eca",
    "numero": "48",
    "ref": "ECA · Art. 48",
    "area": "Infância",
    "q": "Júlio, após completar 17 anos de idade, deseja, contrariando seus pais adotivos, buscar informações sobre a sua origem biológica junto à Vara da Infância e da Juventude de seu domicílio. Lá chegando, a ele é informado que não poderia ter acesso ao seu processo, pois a adoção é irrevogável. Inconformado, Júlio procura um amigo, advogado, a fim de fazer uma consulta sobre seus direitos. De acordo com o Estatuto da Criança e do Adolescente, assinale a opção que apresenta a orientação jurídica correta para Júlio.",
    "alts": [
      "Ele poderá ter acesso ao processo, desde que receba orientação e assistência jurídica e psicológica.",
      "Ele não poderá ter acesso ao processo até adquirir a maioridade.",
      "Ele poderá ter acesso ao processo apenas se assistido por seus pais adotivos.",
      "Ele não poderá ter acesso ao processo, pois a adoção é irrevogável."
    ],
    "certa": 0,
    "porque": "O acesso ao processo de adoção pode ser deferido ao adotado menor de 18 anos, a seu pedido, assegurada orientação e assistência jurídica e psicológica (ECA · Art. 48).",
    "origem": "real",
    "fonte": "FGV · OAB 29º Exame · Questão 42"
  },
  {
    "id": "real-fgv-oab29-q43",
    "leiId": "eca",
    "numero": "147",
    "ref": "ECA · Art. 147",
    "area": "Infância",
    "q": "Gabriel, adolescente com 17 anos de idade, entrou armado em uma loja de conveniência na cidade de Belo Horizonte, Minas Gerais, exigindo que o operador de caixa entregasse todo o dinheiro que ali existisse. Um dos clientes da loja, policial civil em folga, reagiu ao assalto, atirando em Gabriel, mas não acertando. Assustado, Gabriel empreendeu fuga, correndo em direção a Betim, comarca limítrofe a Belo Horizonte e onde residem seus pais, lá sendo capturado por policiais que se encontravam em uma viatura. Sobre o caso, assinale a opção que indica quem será competente para as medidas judiciais necessárias, inclusive a eventual estipulação de medida socioeducativa, desconsiderando qualquer fator de conexão, continência ou prevenção.",
    "alts": [
      "O Juiz da Infância e da Juventude da comarca de Belo Horizonte, ou o juiz que exerce essa função, por ser a capital do estado.",
      "O Juiz da Infância e da Juventude, ou o juiz que exerce essa função, da comarca de Belo Horizonte, por ser o foro onde ocorreu o ato infracional cometido por Gabriel.",
      "O Juiz Criminal da comarca de Betim, por ser onde residem os pais do adolescente.",
      "O Juiz da Infância e da Juventude, ou o juiz que exerce essa função, da comarca de Betim, por ser onde residem os pais do adolescente."
    ],
    "certa": 1,
    "porque": "Nos casos de ato infracional, é competente a autoridade do lugar da ação ou omissão, Belo Horizonte, onde Gabriel praticou o ato (ECA · Art. 147).",
    "origem": "real",
    "fonte": "FGV · OAB 29º Exame · Questão 43"
  },
  {
    "id": "real-fgv-oab29-q44",
    "leiId": "cdc",
    "numero": "6",
    "ref": "CDC · Art. 6º",
    "area": "Consumidor",
    "q": "Antônio é deficiente visual e precisa do auxílio de amigos ou familiares para compreender diversas questões da vida cotidiana, como as contas de despesas da casa e outras questões de rotina. Pensando nessa dificuldade, Antônio procura você, como advogado(a), para orientá-lo a respeito dos direitos dos deficientes visuais nas relações de consumo. Nesse sentido, assinale a afirmativa correta.",
    "alts": [
      "O consumidor poderá solicitar às fornecedoras de serviços, em razão de sua deficiência visual, o envio das faturas das contas detalhadas em Braille.",
      "As informações sobre os riscos que o produto apresenta, por sua própria natureza, devem ser prestadas em formatos acessíveis somente às pessoas que apresentem deficiência visual.",
      "A impossibilidade operacional impede que a informação de serviços seja ofertada em formatos acessíveis, considerando a diversidade de deficiências, o que justifica a dispensa de tal obrigatoriedade por expressa determinação legal.",
      "O consumidor poderá solicitar as faturas em Braille, mas bastará ser indicado o preço, dispensando-se outras informações, por expressa disposição legal."
    ],
    "certa": 0,
    "porque": "A informação adequada e clara é direito básico do consumidor e deve ser acessível à pessoa com deficiência, que pode solicitar as faturas detalhadas em Braille (CDC · Art. 6º).",
    "origem": "real",
    "fonte": "FGV · OAB 29º Exame · Questão 44"
  },
  {
    "id": "real-fgv-oab29-q45",
    "leiId": "cdc",
    "numero": "2",
    "ref": "CDC · Art. 2º",
    "area": "Consumidor",
    "q": "A concessionária de veículo X adquiriu, da montadora, trinta unidades de veículo do mesmo modelo e de cores diversificadas, a fim de guarnecer seu estoque, e direcionou três veículos desse total para uso da própria pessoa jurídica. Ocorre que cinco veículos apresentaram problemas mecânicos decorrentes de falha na fabricação, que comprometiam a segurança dos passageiros. Desses automóveis, um pertencia à concessionária e os outros quatro, a particulares que adquiriram o bem na concessionária. Nesse caso, com base no Código de Defesa do Consumidor (CDC), assinale a afirmativa correta.",
    "alts": [
      "Entre os consumidores particulares e a montadora inexiste relação jurídica, posto que a aquisição dos veículos se deu na concessionária.",
      "Entre os consumidores particulares e a montadora, por se tratar de falha na fabricação, há relação jurídica protegida pelo CDC; a relação jurídica entre a concessionária e a montadora, no que se refere à unidade adquirida pela pessoa jurídica para uso próprio, é de direito comum civil.",
      "Existe, entre a concessionária e a montadora, relação jurídica regida pelo CDC, mesmo que ambas sejam pessoas jurídicas, no que diz respeito ao veículo adquirido pela concessionária para uso próprio, e não para venda.",
      "Somente há relação jurídica protegida pelo CDC entre o consumidor e a concessionária, que deverá ingressar com ação de regresso contra a montadora, caso seja condenada em ação judicial, não sendo possível aos consumidores demandarem diretamente contra a montadora."
    ],
    "certa": 2,
    "porque": "Consumidor é quem adquire produto como destinatário final, inclusive pessoa jurídica, como a concessionária quanto ao veículo comprado para uso próprio (CDC · Art. 2º).",
    "origem": "real",
    "fonte": "FGV · OAB 29º Exame · Questão 45"
  },
  {
    "id": "real-fgv-oab29-q46",
    "leiId": "codigo-civil",
    "numero": "967",
    "ref": "CC · Art. 967",
    "area": "Empresarial",
    "q": "Luzia Betim pretende iniciar uma sociedade empresária em nome próprio. Para tanto, procura assessoria jurídica quanto à necessidade de inscrição no Registro Empresarial para regularidade de exercício da empresa. Na condição de consultor(a), você responderá que a inscrição do empresário individual é",
    "alts": [
      "dispensada até o primeiro ano de início da atividade, sendo obrigatória a partir de então.",
      "obrigatória antes do início da atividade.",
      "dispensada, caso haja opção pelo enquadramento como microempreendedor individual.",
      "obrigatória, se não houver enquadramento como microempresa ou empresa de pequeno porte."
    ],
    "certa": 1,
    "porque": "É obrigatória a inscrição do empresário no Registro Público de Empresas Mercantis da sede antes do início de sua atividade (CC · Art. 967).",
    "origem": "real",
    "fonte": "FGV · OAB 29º Exame · Questão 46"
  },
  {
    "id": "real-fgv-oab29-q47",
    "leiId": "falencias",
    "numero": "161",
    "ref": "Lei 11.101/2005 · Art. 161",
    "area": "Empresarial",
    "q": "Madeireira Juína Ltda. requereu a homologação de plano de recuperação extrajudicial em Juara/MT, lugar de seu principal estabelecimento. Após o pedido de homologação e antes da publicação do edital para apresentação de impugnação ao plano, um dos credores com privilégio geral que haviam assinado o plano pretende desistir unilateralmente da adesão. Tal credor possui um terço dos créditos de sua classe submetidos ao plano. Com relação ao credor com privilégio geral, após a distribuição do pedido de homologação, assinale a afirmativa correta.",
    "alts": [
      "Não poderá desistir da adesão ao plano, mesmo com a anuência expressa dos demais signatários.",
      "Poderá desistir da adesão em razão da natureza contratual do plano, que permite, a qualquer tempo, sua denúncia.",
      "Não poderá desistir da adesão ao plano, salvo com a anuência expressa dos demais signatários.",
      "Poderá desistir da adesão ao plano, desde que seja titular de mais de 1/4 do total dos créditos de sua classe."
    ],
    "certa": 2,
    "porque": "Após a distribuição do pedido de homologação da recuperação extrajudicial, o credor não pode desistir da adesão ao plano salvo com anuência expressa dos demais signatários (Lei 11.101/2005 · Art. 161).",
    "origem": "real",
    "fonte": "FGV · OAB 29º Exame · Questão 47"
  },
  {
    "id": "real-fgv-oab29-q48",
    "leiId": "falencias",
    "numero": "116",
    "ref": "Lei 11.101/2005 · Art. 116",
    "area": "Empresarial",
    "q": "Ribamar é sócio da sociedade empresária Junco, Fiquene & Cia. Ltda. Após uma infrutífera negociação de plano de recuperação judicial, a assembleia de credores rejeitou o plano, acarretando a decretação de falência da sociedade. O desgaste, que já existia entre Ribamar e os demais sócios, intensificou-se com a decretação da falência, ensejando pedido de retirada da sociedade, com base nas disposições reguladoras da sociedade limitada. Diante dos fatos narrados, assinale a afirmativa correta.",
    "alts": [
      "A decretação da falência suspende o exercício do direito de retirada do sócio Ribamar.",
      "A sociedade deverá apurar os haveres do sócio dissidente Ribamar, que serão pagos como créditos extraconcursais.",
      "O juiz da falência deverá avaliar o pedido de retirada do sócio Ribamar e, eventualmente, deferi-lo na ação de dissolução parcial.",
      "A decretação de falência não suspende o direito de retirada do sócio Ribamar, mas o pagamento de seus haveres deverá ser incluído como crédito subordinado."
    ],
    "certa": 0,
    "porque": "A decretação da falência suspende o exercício do direito de retirada ou de recebimento do valor das quotas por parte dos sócios da sociedade falida (Lei 11.101/2005 · Art. 116).",
    "origem": "real",
    "fonte": "FGV · OAB 29º Exame · Questão 48"
  },
  {
    "id": "real-fgv-oab29-q49",
    "leiId": "codigo-civil",
    "numero": "974",
    "ref": "CC · Art. 974",
    "area": "Empresarial",
    "q": "Álvares Florence tem um filho relativamente incapaz e consulta você, como advogado(a), para saber da possibilidade de transferir para o filho parte das quotas que possui na sociedade empresária Redenção da Serra Alimentos Ltda., cujo capital social se encontra integralizado. Apoiado na disposição do Código Civil sobre o assunto, você respondeu que",
    "alts": [
      "é permitido o ingresso do relativamente incapaz na sociedade, bastando que esteja assistido por seu pai no instrumento de alteração contratual.",
      "não é permitida a participação de menor, absoluta ou relativamente incapaz, em sociedade, exceto nos tipos de sociedades por ações.",
      "não é permitida a participação de incapaz em sociedade, mesmo que esteja representado ou assistido, salvo se a transmissão das quotas se der em razão de sucessão causa mortis.",
      "é permitido o ingresso do relativamente incapaz na sociedade, desde que esteja assistido no instrumento de alteração contratual, devendo constar a vedação do exercício da administração da sociedade por ele."
    ],
    "certa": 3,
    "porque": "O incapaz devidamente assistido pode participar de sociedade de capital integralizado, desde que não exerça a administração, constando essa vedação do contrato (CC · Art. 974).",
    "origem": "real",
    "fonte": "FGV · OAB 29º Exame · Questão 49"
  },
  {
    "id": "real-fgv-oab29-q51",
    "leiId": "cpc",
    "numero": "903",
    "ref": "CPC · Art. 903",
    "area": "Processo",
    "q": "Maria, ao perceber que o seu bem imóvel foi arrematado por preço vil, em processo de execução de título extrajudicial, procurou você, como advogado(a), para saber que defesa poderá invalidar a arrematação. Você verifica que, no 28º dia após o aperfeiçoamento da arrematação, a carta de arrematação foi expedida. Uma semana depois, você prepara a peça processual. Assinale a opção que indica a peça processual correta a ser proposta.",
    "alts": [
      "Impugnação à execução.",
      "Petição simples nos próprios autos do processo de execução.",
      "Ação autônoma de invalidação da arrematação.",
      "Embargos do executado."
    ],
    "certa": 2,
    "porque": "Após a expedição da carta de arrematação, a invalidação da arrematação por preço vil só pode ser pleiteada por ação autônoma (CPC · Art. 903).",
    "origem": "real",
    "fonte": "FGV · OAB 29º Exame · Questão 51"
  },
  {
    "id": "real-fgv-oab29-q52",
    "leiId": "cdc",
    "numero": "97",
    "ref": "CDC · Art. 97",
    "area": "Consumidor",
    "q": "Em virtude do rompimento de uma represa, o Ministério Público do Estado do Acre ajuizou ação em face da empresa responsável pela sua construção, buscando a condenação pelos danos materiais e morais sofridos pelos habitantes da região atingida pelo incidente. O pedido foi julgado procedente, tendo sido fixada a responsabilidade da ré pelos danos causados, mas sem a especificação dos valores indenizatórios. Em virtude dos fatos narrados, Ana Clara teve sua casa destruída, de modo que possui interesse em buscar a indenização pelos prejuízos sofridos. Na qualidade de advogado(a) de Ana Clara, assinale a orientação correta a ser dada à sua cliente.",
    "alts": [
      "Considerando que Ana Clara não constou do polo ativo da ação indenizatória, não poderá se valer de seus efeitos.",
      "Ana Clara e seus sucessores poderão promover a liquidação e a execução da sentença condenatória.",
      "A sentença padece de nulidade, pois o Ministério Público não detém legitimidade para ajuizar ação no lugar das vítimas.",
      "A prolatação de condenação genérica, sem especificar vítimas ou valores, contraria disposição legal."
    ],
    "certa": 1,
    "porque": "A liquidação e a execução da sentença coletiva podem ser promovidas pela vítima e seus sucessores, como Ana Clara, ainda que não tenha sido autora da ação (CDC · Art. 97).",
    "origem": "real",
    "fonte": "FGV · OAB 29º Exame · Questão 52"
  },
  {
    "id": "real-fgv-oab29-q53",
    "leiId": "cpc",
    "numero": "525",
    "ref": "CPC · Art. 525",
    "area": "Processo",
    "q": "Na vigência do Código de Processo Civil de 2015, José ajuizou ação contra Luíza, postulando uma indenização de R$ 100.000,00 (cem mil reais), tendo o pedido formulado sido julgado integralmente procedente, por meio de sentença transitada em julgado. Diante disso, José deu início ao procedimento de cumprimento de sentença, tendo Luíza (executada) apresentado impugnação, a qual, no entanto, foi rejeitada pelo respectivo juízo, por meio de decisão contra a qual não foi interposto recurso no prazo legal. Prosseguiu-se ao procedimento do cumprimento de sentença para satisfação do crédito reconhecido em favor de José. Ocorre que, após o trânsito em julgado da sentença exequenda e a rejeição da impugnação, o Supremo Tribunal Federal proferiu acórdão, em sede de controle de constitucionalidade concentrado, reconhecendo a inconstitucionalidade da lei que fundamentou o título executivo judicial que havia condenado Luíza na fase de conhecimento. Diante da decisão do Supremo Tribunal Federal sobre a situação hipotética, Luiza poderá",
    "alts": [
      "interpor recurso de agravo de instrumento contra a decisão que rejeitou sua impugnação, mesmo já tendo se exaurido o prazo legal para tanto, uma vez que o Supremo Tribunal Federal reconheceu a inconstitucionalidade da lei que fundamentou a sentença exequenda.",
      "interpor recurso de apelação contra a decisão que rejeitou sua impugnação, mesmo já tendo se exaurido o prazo legal para tanto, uma vez que o Supremo Tribunal Federal reconheceu a inconstitucionalidade da lei que fundamentou a sentença exequenda.",
      "oferecer nova impugnação ao cumprimento de sentença, alegando a inexigibilidade da obrigação, tendo em vista que, após o julgamento de sua primeira impugnação, o Supremo Tribunal Federal reconheceu a inconstitucionalidade da lei que fundamentou a sentença proferida na fase de conhecimento, que serviu de título executivo judicial.",
      "ajuizar ação rescisória, em virtude de a sentença estar fundada em lei julgada inconstitucional pelo Supremo Tribunal Federal, em sede de controle concentrado de constitucionalidade."
    ],
    "certa": 3,
    "porque": "Se a decisão do STF que declara inconstitucional a lei do título é posterior ao trânsito em julgado da sentença exequenda, cabe ação rescisória, e não nova impugnação (CPC · Art. 525).",
    "origem": "real",
    "fonte": "FGV · OAB 29º Exame · Questão 53"
  },
  {
    "id": "real-fgv-oab29-q55",
    "leiId": "cpc",
    "numero": "334",
    "ref": "CPC · Art. 334",
    "area": "Processo",
    "q": "Maria ajuizou ação em face de José, sem mencionar, na inicial, se pretendia ou não realizar audiência de conciliação ou mediação. Assim, o juiz designou a referida audiência, dando ciência às partes. O réu informou ter interesse na realização de tal audiência, enquanto Maria, devidamente intimada, quedou-se silente. Chegado o dia da audiência de conciliação, apenas José, o réu, compareceu. A respeito do caso narrado, assinale a opção que apresenta possível consequência a ser suportada por Maria.",
    "alts": [
      "Não existem consequências previstas na legislação pela ausência da autora à audiência de conciliação ou mediação.",
      "Caso não compareça, nem apresente justificativa pela ausência, Maria será multada em até 2% da vantagem econômica pretendida ou do valor da causa.",
      "Diante da ausência da autora à audiência de conciliação ou mediação, o processo deverá ser extinto.",
      "Diante da ausência da autora à audiência de conciliação ou mediação, as alegações apresentadas pelo réu na contestação serão consideradas verdadeiras."
    ],
    "certa": 1,
    "porque": "O não comparecimento injustificado à audiência de conciliação ou mediação é ato atentatório à dignidade da justiça, sancionado com multa de até 2% da vantagem pretendida ou do valor da causa (CPC · Art. 334).",
    "origem": "real",
    "fonte": "FGV · OAB 29º Exame · Questão 55"
  },
  {
    "id": "real-fgv-oab29-q56",
    "leiId": "constituicao-federal",
    "numero": "105",
    "ref": "CF/88 · Art. 105",
    "area": "Processo",
    "q": "O Tribunal de Justiça do Estado X, em mandado de segurança de sua competência originária, denegou a ordem em ação dessa natureza impetrada por Flávio. Este, por seu advogado, inconformado com a referida decisão, interpôs recurso especial. Sobre a hipótese, assinale a afirmativa correta.",
    "alts": [
      "O Superior Tribunal de Justiça poderá conhecer do recurso especial, por aplicação do princípio da fungibilidade recursal.",
      "O recurso especial não é cabível na hipótese, eis que as decisões denegatórias em mandados de segurança de competência originária de Tribunais de Justiça somente podem ser impugnadas por meio de recurso extraordinário.",
      "O recurso especial não deve ser conhecido, na medida em que o recurso ordinário é que se mostra cabível no caso em tela.",
      "As decisões denegatórias de mandados de segurança de competência originária de Tribunais são irrecorríveis, razão pela qual o recurso não deve ser conhecido."
    ],
    "certa": 2,
    "porque": "Compete ao STJ julgar, em recurso ordinário, os mandados de segurança decididos em única instância pelos Tribunais de Justiça quando denegatória a decisão (CF/88 · Art. 105).",
    "origem": "real",
    "fonte": "FGV · OAB 29º Exame · Questão 56"
  },
  {
    "id": "real-fgv-oab29-q57",
    "leiId": "cpc",
    "numero": "311",
    "ref": "CPC · Art. 311",
    "area": "Processo",
    "q": "Pedro, na qualidade de advogado, é procurado por Alfredo, para que seja proposta uma demanda em face de João, já que ambos não conseguiram se compor amigavelmente. A fim de embasar suas alegações de fato, Alfredo entrega a Pedro contundentes documentos, que efetivamente são juntados à petição inicial, pela qual, além da procedência dos pedidos, Pedro requer a concessão de liminar em favor de seu cliente. Malgrado a existência de tese firmada em julgamento de recurso repetitivo favorável a Alfredo, o juiz indefere a liminar, sob o fundamento de que não existe urgência capaz de justificar o requerimento. Posto isso, a decisão está",
    "alts": [
      "correta, pois, ainda que o autor tenha razão, o devido processo legal impõe que seu direito seja reconhecido apenas na sentença, exceto na hipótese de urgência, o que não é o caso.",
      "incorreta, pois, se as alegações de fato puderem ser comprovadas apenas documentalmente e houver tese firmada em julgamento de casos repetitivos, como no caso, a liminar pode ser deferida.",
      "correta, pois a liminar só poderia ser deferida se, em vez de tese firmada em sede de recurso repetitivo, houvesse súmula vinculante favorável ao pleito do autor.",
      "incorreta, pois a tutela de evidência sempre pode ser concedida liminarmente."
    ],
    "certa": 1,
    "porque": "A tutela da evidência cabe, mesmo liminarmente, quando os fatos podem ser comprovados apenas documentalmente e há tese firmada em julgamento de casos repetitivos (CPC · Art. 311).",
    "origem": "real",
    "fonte": "FGV · OAB 29º Exame · Questão 57"
  },
  {
    "id": "real-fgv-oab29-q59",
    "leiId": "codigo-penal",
    "numero": "159",
    "ref": "CP · Art. 159",
    "area": "Penal",
    "q": "Em 05/10/2018, Lúcio, com o intuito de obter dinheiro para adquirir uma moto em comemoração ao seu aniversário de 18 anos, que aconteceria em 09/10/2018, sequestra Danilo, com a ajuda de um amigo ainda não identificado. No mesmo dia, a dupla entra em contato com a família da vítima, exigindo o pagamento da quantia de R$ 50.000,00 (cinquenta mil reais) para sua liberação. Duas semanas após a restrição da liberdade da vítima, período durante o qual os autores permaneceram em constante contato com a família da vítima exigindo o pagamento do resgate, a polícia encontrou o local do cativeiro e conseguiu libertar Danilo, encaminhando, de imediato, Lúcio à Delegacia. Em sede policial, Lúcio entra em contato com o advogado da família. Considerando os fatos narrados, o(a) advogado(a) de Lúcio, em entrevista pessoal e reservada, deverá esclarecer que sua conduta",
    "alts": [
      "não permite que seja oferecida denúncia pelo Ministério Público, pois o Código Penal adota a Teoria da Ação para definição do tempo do crime, sendo Lúcio inimputável para fins penais.",
      "não permite que seja oferecida denúncia pelo órgão ministerial, pois o Código Penal adota a Teoria do Resultado para definir o tempo do crime, e, sendo este de natureza formal, sua consumação se deu em 05/10/2018.",
      "configura fato típico, ilícito e culpável, podendo Lúcio ser responsabilizado, na condição de imputável, pelo crime de extorsão mediante sequestro qualificado na forma consumada.",
      "configura fato típico, ilícito e culpável, podendo Lúcio ser responsabilizado, na condição de imputável, pelo crime de extorsão mediante sequestro qualificado na forma tentada, já que o crime não se consumou por circunstâncias alheias à sua vontade, pois não houve obtenção da vantagem indevida."
    ],
    "certa": 2,
    "porque": "A extorsão mediante sequestro é crime permanente e se consuma com a privação da liberdade para exigir resgate, qualificada pelo sequestro por mais de 24 horas, já imputável Lúcio durante a permanência (CP · Art. 159).",
    "origem": "real",
    "fonte": "FGV · OAB 29º Exame · Questão 59"
  },
  {
    "id": "real-fgv-oab29-q60",
    "leiId": "codigo-penal",
    "numero": "13",
    "ref": "CP · Art. 13",
    "area": "Penal",
    "q": "Após discussão em uma casa noturna, Jonas, com a intenção de causar lesão, aplicou um golpe de arte marcial em Leonardo, causando fratura em seu braço. Leonardo, então, foi encaminhado ao hospital, onde constatou-se a desnecessidade de intervenção cirúrgica e optou-se por um tratamento mais conservador com analgésicos para dor, o que permitiria que ele retornasse às suas atividades normais em 15 dias. A equipe médica, sem observar os devidos cuidados exigidos, ministrou o remédio a Leonardo sem observar que era composto por substância à qual o paciente informara ser alérgico em sua ficha de internação. Em razão da medicação aplicada, Leonardo sofreu choque anafilático, evoluindo a óbito, conforme demonstrado em seu laudo de exame cadavérico. Recebidos os autos do inquérito, o Ministério Público ofereceu denúncia em face de Jonas, imputando-lhe o crime de homicídio doloso. Diante dos fatos acima narrados e considerando o estudo da teoria da equivalência, o(a) advogado(a) de Jonas deverá alegar que a morte de Leonardo decorreu de causa superveniente",
    "alts": [
      "absolutamente independente, devendo ocorrer desclassificação para que Jonas responda pelo crime de lesão corporal seguida de morte.",
      "relativamente independente, devendo ocorrer desclassificação para o crime de lesão corporal seguida de morte, já que a morte teve relação com sua conduta inicial.",
      "relativamente independente, que, por si só, causou o resultado, devendo haver desclassificação para o crime de homicídio culposo.",
      "relativamente independente, que, por si só, produziu o resultado, devendo haver desclassificação para o crime de lesão corporal, não podendo ser imputado o resultado morte."
    ],
    "certa": 3,
    "porque": "A superveniência de causa relativamente independente que, por si só, produziu o resultado exclui a imputação da morte, respondendo Jonas só pela lesão corporal (CP · Art. 13).",
    "origem": "real",
    "fonte": "FGV · OAB 29º Exame · Questão 60"
  },
  {
    "id": "real-fgv-oab29-q61",
    "leiId": "codigo-penal",
    "numero": "121",
    "ref": "CP · Art. 121",
    "area": "Penal",
    "q": "Sandra, mãe de Enrico, de 4 anos de idade, fruto de relacionamento anterior, namorava Fábio. Após conturbado término do relacionamento, cujas discussões tinham como principal motivo a criança e a relação de Sandra com o ex-companheiro, Fábio comparece à residência de Sandra, enquanto esta trabalhava, para buscar seus pertences. Na ocasião, ele encontrou Enrico e uma irmã de Sandra, que cuidava da criança. Com raiva pelo término da relação, Fábio, aproveitando-se da distração da tia, conversa com a criança sobre como seria legal voar do 8º andar apenas com uma pequena toalha funcionando como paraquedas. Diante do incentivo de Fábio, Enrico pula da varanda do apartamento com a toalha e vem a sofrer lesões corporais de natureza grave, já que cai em cima de uma árvore. Descobertos os fatos, a família de Fábio procura advogado para esclarecimentos sobre as consequências jurídicas do ato. Considerando as informações narradas, sob o ponto de vista técnico, deverá o advogado esclarecer que a conduta de Fábio configura",
    "alts": [
      "conduta atípica, já que não houve resultado de morte a partir da instigação ao suicídio.",
      "crime de instigação ao suicídio consumado, com pena inferior àquela prevista para quando há efetiva morte.",
      "crime de instigação ao suicídio na modalidade tentada.",
      "crime de homicídio na modalidade tentada."
    ],
    "certa": 3,
    "porque": "Criança de 4 anos não tem capacidade de suicídio a instigar; usar Enrico como instrumento para a própria queda configura homicídio tentado de Fábio (CP · Art. 121).",
    "origem": "real",
    "fonte": "FGV · OAB 29º Exame · Questão 61"
  },
  {
    "id": "real-fgv-oab29-q62",
    "leiId": "cpp",
    "numero": "60",
    "ref": "CPP · Art. 60",
    "area": "Processo",
    "q": "João, por força de divergência ideológica, publicou, em 03 de fevereiro de 2019, artigo ofensivo à honra de Mário, dizendo que este, quando no exercício de função pública na Prefeitura do município de São Caetano, desviou verba da educação em benefício de empresa de familiares. Mário, inconformado com a falsa notícia, apresentou queixa-crime em face de João, sendo a inicial recebida em 02 de maio de 2019. Após observância do procedimento adequado, o juiz designou data para a realização da audiência de instrução e julgamento, sendo as partes regularmente intimadas. No dia da audiência, apenas o querelado João e sua defesa técnica compareceram. Diante da ausência injustificada do querelante, poderá a defesa de João requerer ao juiz o reconhecimento",
    "alts": [
      "da decadência, que é causa de extinção da punibilidade.",
      "do perdão do ofendido, que é causa de extinção da punibilidade.",
      "do perdão judicial, que é causa de exclusão da culpabilidade.",
      "da perempção, que é causa de extinção da punibilidade."
    ],
    "certa": 3,
    "porque": "Considera-se perempta a ação penal privada quando o querelante deixa de comparecer, sem motivo justificado, a ato do processo a que deva estar presente, como a audiência (CPP · Art. 60).",
    "origem": "real",
    "fonte": "FGV · OAB 29º Exame · Questão 62"
  },
  {
    "id": "real-fgv-oab29-q63",
    "leiId": "codigo-penal",
    "numero": "65",
    "ref": "CP · Art. 65",
    "area": "Penal",
    "q": "Durante a madrugada, Lucas ingressou em uma residência e subtraiu um computador. Quando se preparava para sair da residência, ainda dentro da casa, foi surpreendido pela chegada do proprietário. Assustado, ele o empurrou e conseguiu fugir com a coisa subtraída. Na manhã seguinte, arrependeu-se e resolveu devolver a coisa subtraída ao legítimo dono, o que efetivamente veio a ocorrer. O proprietário, revoltado com a conduta anterior de Lucas, compareceu em sede policial e narrou o ocorrido. Intimado pelo Delegado para comparecer em sede policial, Lucas, preocupado com uma possível responsabilização penal, procura o advogado da família e solicita esclarecimentos sobre a sua situação jurídica, reiterando que já no dia seguinte devolvera o bem subtraído. Na ocasião da assistência jurídica, o(a) advogado(a) deverá informar a Lucas que poderá ser reconhecido(a)",
    "alts": [
      "a desistência voluntária, havendo exclusão da tipicidade de sua conduta.",
      "o arrependimento eficaz, respondendo o agente apenas pelos atos até então praticados.",
      "o arrependimento posterior, não sendo afastada a tipicidade da conduta, mas gerando aplicação de causa de diminuição de pena.",
      "a atenuante da reparação do dano, apenas, não sendo, porém, afastada a tipicidade da conduta."
    ],
    "certa": 3,
    "porque": "A reparação do dano antes do julgamento atenua a pena, mas, havendo violência na subtração, não cabe arrependimento posterior nem se afasta a tipicidade (CP · Art. 65).",
    "origem": "real",
    "fonte": "FGV · OAB 29º Exame · Questão 63"
  },
  {
    "id": "real-fgv-oab29-q64",
    "leiId": "cpp",
    "numero": "226",
    "ref": "CPP · Art. 226",
    "area": "Processo",
    "q": "Glauber foi denunciado pela prática de um crime de roubo majorado. Durante a audiência de instrução e julgamento, que ocorreu na ausência do réu, em razão do temor da vítima e da impossibilidade de realização de videoconferência, o Ministério Público solicitou que a vítima descrevesse as características físicas do autor do fato. Após a vítima descrever que o autor seria branco e baixo e responder às perguntas formuladas pelas partes, ela foi conduzida à sala especial, para a realização de reconhecimento formal. No ato de reconhecimento, foram colocados, com as mesmas roupas, lado a lado, Glauber, branco e baixo, Lucas, branco e alto, e Thiago, negro e baixo, apesar de a carceragem do Tribunal de Justiça estar repleta de presos para a realização de audiências, inclusive com as características descritas pela ofendida. A vítima reconheceu Glauber como o autor dos fatos, sendo lavrado auto subscrito pelo juiz, pela vítima e por duas testemunhas presenciais. Considerando as informações narradas, o advogado de Glauber, em busca de futuro reconhecimento de nulidade da instrução ou absolvição de seu cliente, de acordo com o Código de Processo Penal e a jurisprudência dos Tribunais Superiores, deverá consignar, na assentada da audiência, seu inconformismo em relação ao reconhecimento realizado pela vítima,",
    "alts": [
      "em razão da oitiva da vítima na ausência do réu, já que o direito de autodefesa inclui o direito de presença em todos os atos do processo.",
      "tendo em vista que, de acordo com as previsões do Código de Processo Penal, ela não poderia ter descrito as características do autor dos fatos antes da realização do reconhecimento.",
      "em razão das características físicas apresentadas pelas demais pessoas colocadas ao lado do réu quando da realização do ato, tendo em vista a possibilidade de participarem outras pessoas com características semelhantes.",
      "tendo em vista que o auto de reconhecimento deveria ter sido subscrito pelo juiz, pelo réu, por seu defensor e pelo Ministério Público, além de três testemunhas presenciais."
    ],
    "certa": 2,
    "porque": "No reconhecimento de pessoa, o suspeito deve ser colocado, se possível, ao lado de outras com qualquer semelhança com ele, o que não ocorreu com Glauber (CPP · Art. 226).",
    "origem": "real",
    "fonte": "FGV · OAB 29º Exame · Questão 64"
  },
  {
    "id": "real-fgv-oab29-q65",
    "leiId": "cpp",
    "numero": "623",
    "ref": "CPP · Art. 623",
    "area": "Processo",
    "q": "Vanessa foi condenada pela prática de um crime de furto qualificado pela 1ª Vara Criminal de Curitiba, em razão de suposto abuso de confiança que decorreria da relação entre a vítima e Vanessa. Como as partes não interpuseram recurso, a sentença de primeiro grau transitou em julgado. Apesar de existirem provas da subtração de coisa alheia móvel, a vítima não foi ouvida por ocasião da instrução por não ter sido localizada. Durante a execução da pena por Vanessa, a vítima é localizada, confirma a subtração por Vanessa, mas diz que sequer conhecia a autora dos fatos antes da prática delitiva. Vanessa procura seu advogado para esclarecimento sobre eventual medida cabível. Considerando apenas as informações narradas, o advogado de Vanessa deve esclarecer que",
    "alts": [
      "não poderá apresentar revisão criminal, tendo em vista que a pena já está sendo executada, mas poderá ser buscada reparação civil.",
      "caberá apresentação de revisão criminal, sendo imprescindível a representação de Vanessa por advogado, devendo a medida ser iniciada perante o próprio juízo da condenação.",
      "não poderá apresentar revisão criminal em favor da cliente, tendo em vista que a nova prova não é apta a justificar a absolvição de Vanessa, mas tão só a redução da pena.",
      "caberá apresentação de revisão criminal, podendo Vanessa apresentar a ação autônoma independentemente de estar assistida por advogado, ou por meio de procurador legalmente habilitado."
    ],
    "certa": 3,
    "porque": "A revisão criminal pode ser pedida pelo próprio réu ou por procurador legalmente habilitado, mesmo durante a execução da pena, para corrigir a qualificadora afastada pela nova prova (CPP · Art. 623).",
    "origem": "real",
    "fonte": "FGV · OAB 29º Exame · Questão 65"
  },
  {
    "id": "real-fgv-oab29-q66",
    "leiId": "cpp",
    "numero": "581",
    "ref": "CPP · Art. 581",
    "area": "Processo",
    "q": "Vitor foi denunciado pela prática de um crime de peculato. O magistrado, quando da análise da inicial acusatória, decide rejeitar a denúncia em razão de ausência de justa causa. O Ministério Público apresentou recurso em sentido estrito, sendo os autos encaminhados ao Tribunal, de imediato, para decisão. Todavia, Vitor, em consulta ao sítio eletrônico do Tribunal de Justiça, toma conhecimento da existência do recurso ministerial, razão pela qual procura seu advogado e demonstra preocupação com a revisão da decisão do juiz de primeira instância. Considerando as informações narradas, de acordo com a jurisprudência do Supremo Tribunal Federal, o advogado de Vitor deverá esclarecer que",
    "alts": [
      "o Tribunal não poderá conhecer do recurso apresentado, tendo em vista que a decisão de rejeição da denúncia é irrecorrível.",
      "o Tribunal não poderá conhecer do recurso apresentado, pois caberia recurso de apelação, e não recurso em sentido estrito.",
      "ele deveria ter sido intimado para apresentar contrarrazões, apesar de ainda não figurar como réu, mas tão só como denunciado.",
      "caso o Tribunal dê provimento ao recurso, os autos serão encaminhados para o juízo de primeira instância para nova decisão sobre recebimento ou não da denúncia."
    ],
    "certa": 2,
    "porque": "Cabe recurso em sentido estrito da decisão que não recebe a denúncia, devendo o denunciado ser intimado para contrarrazões antes do julgamento pelo tribunal (CPP · Art. 581).",
    "origem": "real",
    "fonte": "FGV · OAB 29º Exame · Questão 66"
  },
  {
    "id": "real-fgv-oab29-q67",
    "leiId": "cpp",
    "numero": "146",
    "ref": "CPP · Art. 146",
    "area": "Processo",
    "q": "Luiz foi denunciado pela prática de um crime de estelionato. Durante a instrução, o ofendido apresentou, por meio de assistente de acusação, documento supostamente assinado por Luiz, que confirmaria a prática delitiva. Ao ter acesso aos autos, Luiz informa ao patrono ter certeza de que aquele documento seria falso, pois não foi por ele assinado. Com base nas informações narradas, de acordo com as previsões do Código de Processo Penal, o advogado de Luiz poderá",
    "alts": [
      "alegar apenas a insuficiência de provas e requerer a extração de cópias para o Ministério Público, mas não poderá, neste processo, verificar a veracidade do documento.",
      "alegar, desde que seja procurador com poderes especiais, a falsidade do documento para fins de instauração de incidente de falsidade.",
      "arguir, com procuração com poderes gerais, a falsidade do documento, gerando incidente de falsidade em autos em apartado.",
      "alegar, oralmente, a falsidade do documento, devendo o incidente ser decidido nos autos principais."
    ],
    "certa": 1,
    "porque": "A arguição de falsidade de documento feita por procurador exige poderes especiais, para instauração do incidente de falsidade (CPP · Art. 146).",
    "origem": "real",
    "fonte": "FGV · OAB 29º Exame · Questão 67"
  },
  {
    "id": "real-fgv-oab29-q68",
    "leiId": "cpp",
    "numero": "182",
    "ref": "CPP · Art. 182",
    "area": "Processo",
    "q": "Tomás e Sérgio foram denunciados como incursos nas sanções penais do crime do Art. 217-A do Código Penal (estupro de vulnerável), narrando a acusação que, no delito, teria ocorrido ato libidinoso diverso da conjunção carnal, já que os denunciados teriam passado as mãos nos seios da criança, e que teria sido praticado em concurso de agentes. Durante a instrução, foi acostado ao procedimento laudo elaborado por um perito psicólogo oficial, responsável pela avaliação da criança apontada como vítima, concluindo que o crime teria, de fato, ocorrido. As partes tiveram acesso posterior ao conteúdo do laudo, apesar de intimadas da realização da perícia anteriormente. O magistrado responsável pelo julgamento do caso, avaliando a notícia concreta de que Tomás e Sérgio, durante o deslocamento para a audiência de instrução e julgamento, teriam um plano de fuga, o que envolveria diversos comparsas armados, determinou que o interrogatório fosse realizado por videoconferência. No momento do ato, os denunciados foram ouvidos separadamente um do outro pelo magistrado, ambos acompanhados por defesa técnica no estabelecimento penitenciário e em sala de audiência durante todo ato processual. Insatisfeitos com a atuação dos patronos e acreditando na existência de ilegalidades no procedimento, Tomás e Sérgio contratam José para assistência técnica. Considerando apenas as informações narradas, José deverá esclarecer que",
    "alts": [
      "o interrogatório dos réus não poderia ter sido realizado separadamente, tendo em vista que o acusado tem direito a conhecer todas as provas que possam lhe prejudicar.",
      "não poderia ter sido realizado interrogatório por videoconferência, mas tão só oitiva das testemunhas na ausência dos acusados, diante do direito de presença do réu e ausência de previsão legal do motivo mencionado pelo magistrado.",
      "o laudo acostado ao procedimento foi válido em relação à sua elaboração, mas o juiz não ficará adstrito aos termos dele, podendo aceitá-lo ou rejeitá-lo, no todo ou em parte.",
      "o laudo deverá ser desentranhado dos autos, tendo em vista que elaborado por apenas um perito oficial, sendo certo que a lei exige que sejam dois profissionais e que seja oportunizada às partes apresentação de quesitos complementares."
    ],
    "certa": 2,
    "porque": "O juiz não fica adstrito ao laudo pericial, podendo aceitá-lo ou rejeitá-lo, no todo ou em parte, ao julgar Tomás e Sérgio (CPP · Art. 182).",
    "origem": "real",
    "fonte": "FGV · OAB 29º Exame · Questão 68"
  },
  {
    "id": "real-fgv-oab29-q69",
    "leiId": "constituicao-federal",
    "numero": "109",
    "ref": "CF/88 · Art. 109",
    "area": "Processo",
    "q": "Anderson, Cláudio e Jorge arquitetam um plano para praticar crime contra a agência de um banco, empresa pública federal, onde Jorge trabalhava como segurança. Encerrado o expediente, em 03/12/2017, Jorge permite a entrada de Anderson e Cláudio no estabelecimento e, em conjunto, destroem um dos cofres da agência e subtraem todo o dinheiro que estava em seu interior. Após a subtração do dinheiro, os agentes roubam o carro de Júlia, que trafegava pelo local, e fogem, sendo, porém, presos dias depois, em decorrência da investigação realizada. Considerando que a conduta dos agentes configura os crimes de furto qualificado (pena: 2 a 8 anos e multa) e roubo majorado (pena: 4 a 10 anos e multa, com causa de aumento de 1/3 até metade), praticados em conexão, após solicitação de esclarecimentos pelos envolvidos, o(a) advogado(a) deverá informar que",
    "alts": [
      "a Justiça Federal será competente para julgamento de ambos os delitos conexos.",
      "a Justiça Estadual será competente para julgamento de ambos os delitos conexos.",
      "a Justiça Federal será competente para julgamento do crime de furto qualificado e a Justiça Estadual, para julgamento do crime de roubo majorado, havendo separação dos processos.",
      "tanto a Justiça Estadual quanto a Federal serão competentes, considerando que não há relação de especialidade entre estas, prevalecendo o critério da prevenção."
    ],
    "certa": 0,
    "porque": "Compete à Justiça Federal julgar infrações penais em detrimento de bens de empresa pública federal, atraindo por conexão o roubo praticado na fuga (CF/88 · Art. 109).",
    "origem": "real",
    "fonte": "FGV · OAB 29º Exame · Questão 69"
  },
  {
    "id": "real-fgv-oab29-q70",
    "leiId": "clt",
    "numero": "477-B",
    "ref": "CLT · Art. 477-B",
    "area": "Trabalho",
    "q": "A sociedade empresária Ômega Ltda. deseja reduzir em 20% o seu quadro de pessoal, motivo pelo qual realizou um acordo coletivo com o sindicato de classe dos seus empregados, prevendo um Programa de Demissão Incentivada (PDI), com vantagens econômicas para aqueles que a ele aderissem. Gilberto, empregado da empresa havia 15 anos, aderiu ao referido Programa em 12/10/2018, recebeu a indenização prometida sem fazer qualquer ressalva e, três meses depois, ajuizou reclamação trabalhista contra o ex-empregador. Diante da situação apresentada e dos termos da CLT, assinale a afirmativa correta.",
    "alts": [
      "A adesão ao Programa de Demissão Incentivada (PDI) não impede a busca, com sucesso, por direitos lesados.",
      "A quitação plena e irrevogável pela adesão ao Programa de Demissão Incentivada (PDI) somente ocorreria se isso fosse acertado em convenção coletiva, mas não em acordo coletivo.",
      "O empregado não terá sucesso na ação, pois conferiu quitação plena.",
      "A demanda não terá sucesso, exceto se Gilberto previamente devolver em juízo o valor recebido pela adesão ao Programa de Demissão Incentivada (PDI)."
    ],
    "certa": 2,
    "porque": "O plano de demissão incentivada previsto em acordo coletivo enseja quitação plena e irrevogável dos direitos da relação empregatícia, salvo disposição em contrário (CLT · Art. 477-B).",
    "origem": "real",
    "fonte": "FGV · OAB 29º Exame · Questão 70"
  },
  {
    "id": "real-fgv-oab29-q71",
    "leiId": "clt",
    "numero": "75-C",
    "ref": "CLT · Art. 75-C",
    "area": "Trabalho",
    "q": "Rogério foi admitido, em 08/12/2017, em uma locadora de automóveis, como responsável pelo setor de contratos, razão pela qual não necessitava comparecer diariamente à empresa, pois as locações eram feitas on-line. Rogério comparecia à locadora uma vez por semana para conferir e assinar as notas de devolução dos automóveis. Assim, Rogério trabalhava em sua residência, com todo o equipamento fornecido pelo empregador, sendo que seu contrato de trabalho previa expressamente o trabalho remoto a distância e as atividades desempenhadas. Após um ano trabalhando desse modo, o empregador entendeu que Rogério deveria trabalhar nas dependências da empresa. A decisão foi comunicada a Rogério, por meio de termo aditivo ao contrato de trabalho assinado por ele, com 30 dias de antecedência. Ao ser dispensado em momento posterior, Rogério procurou você, como advogado(a), indagando sobre possível ação trabalhista por causa desta situação. Sobre a hipótese de ajuizamento, ou não, da referida ação, assinale a afirmativa correta.",
    "alts": [
      "Não se tratando da modalidade de teletrabalho, deverá ser requerida a desconsideração do trabalho em domicílio, já que havia comparecimento semanal nas dependências do empregador.",
      "Não deverá ser requerido o pagamento de horas extras pelo trabalho sem limite de horário, dado o trabalho em domicílio, porém poderá ser requerido trabalho extraordinário em virtude das ausências de intervalo de 11h entre os dias de trabalho, bem como o intervalo para repouso e alimentação.",
      "Em vista da modalidade de teletrabalho, a narrativa não demonstra qualquer irregularidade a ser requerida em eventual demanda trabalhista.",
      "Deverá ser requerido que os valores correspondentes aos equipamentos usados para o trabalho em domicílio sejam considerados salário-utilidade."
    ],
    "certa": 2,
    "porque": "O teletrabalho deve constar expressamente do contrato e a alteração para o presencial se faz com registro em aditivo e prazo de transição, como ocorreu com Rogério, sem irregularidade (CLT · Art. 75-C).",
    "origem": "real",
    "fonte": "FGV · OAB 29º Exame · Questão 71"
  },
  {
    "id": "real-fgv-oab29-q72",
    "leiId": "clt",
    "numero": "58",
    "ref": "CLT · Art. 58",
    "area": "Trabalho",
    "q": "Fábio trabalha em uma mineradora como auxiliar administrativo. A sociedade empresária, espontaneamente, sem qualquer previsão em norma coletiva, fornece ônibus para o deslocamento dos funcionários para o trabalho, já que ela se situa em local cujo transporte público modal passa apenas em alguns horários, de forma regular, porém insuficiente para a demanda. O fornecimento do transporte pela empresa é gratuito, e Fábio despende cerca de uma hora para ir e uma hora para voltar do trabalho no referido transporte. Além do tempo de deslocamento, Fábio trabalha em uma jornada de 8 horas, com uma hora de pausa para repouso e alimentação. Insatisfeito, ele procura você, como advogado(a), a fim de saber se possui algum direito a reclamar perante a Justiça do Trabalho. Considerando que Fábio foi contratado em dezembro de 2017, bem como a legislação em vigor, assinale a afirmativa correta.",
    "alts": [
      "Fábio faz jus a duas horas extras diárias, em razão do tempo despendido no transporte.",
      "Fábio não faz jus às horas extras, pois o transporte fornecido era gratuito.",
      "Fábio faz jus às horas extras, porque o transporte público era insuficiente, sujeitando o trabalhador aos horários estipulados pelo empregador.",
      "Fábio não faz jus a horas extras, porque o tempo de transporte não é considerado tempo à disposição do empregador."
    ],
    "certa": 3,
    "porque": "O tempo de deslocamento residência-trabalho, inclusive em transporte fornecido pelo empregador, não é computado na jornada por não ser tempo à disposição (CLT · Art. 58).",
    "origem": "real",
    "fonte": "FGV · OAB 29º Exame · Questão 72"
  },
  {
    "id": "real-fgv-oab29-q74",
    "leiId": "clt",
    "numero": "468",
    "ref": "CLT · Art. 468",
    "area": "Trabalho",
    "q": "Plínio foi contratado, em 30/11/2017, como auxiliar administrativo de uma fábrica de motores. Graças ao seu ótimo desempenho, foi promovido, passando a gerente de operações, cargo dispensado do registro de horário, com padrão salarial cinco vezes mais elevado que o cargo efetivo imediatamente abaixo. Plínio era o responsável pela empresa, apenas enviando relatório mensal à diretoria. Em razão da nova função, Plínio passou a receber uma gratificação equivalente a 50% do salário básico recebido na função anteriormente exercida. O rendimento de Plínio, oito meses após a promoção, deixou de ser satisfatório, por questões pessoais. Em decorrência disso, a empresa retirou de Plínio a função gerencial e ele voltou à função que exercia antes, deixando de receber a gratificação de função. Diante disso, assinale a afirmativa correta.",
    "alts": [
      "O cargo que Plínio passou a ocupar não era de confiança, razão pela qual a alteração contratual equivale a rebaixamento, sendo, portanto, ilícita.",
      "O cargo que Plínio passou a ocupar era de confiança, porém não poderia haver o retorno ao cargo anterior com a perda da gratificação de função, razão pela qual a alteração contratual equivale a rebaixamento, sendo, portanto, ilícita.",
      "O cargo que Plínio passou a ocupar era de confiança, e a reversão ao cargo efetivo foi lícita, mas não a perda da remuneração, pois equivale a diminuição salarial, o que é constitucionalmente vedado.",
      "O cargo que Plínio passou a ocupar era de confiança, razão pela qual se admite a reversão ao cargo anterior, sendo lícita a perda da gratificação de função."
    ],
    "certa": 3,
    "porque": "A reversão do empregado do cargo de confiança ao cargo efetivo não é alteração unilateral ilícita e não assegura a manutenção da gratificação de função (CLT · Art. 468).",
    "origem": "real",
    "fonte": "FGV · OAB 29º Exame · Questão 74"
  },
  {
    "id": "real-fgv-oab29-q75",
    "leiId": "clt",
    "numero": "611-A",
    "ref": "CLT · Art. 611-A",
    "area": "Trabalho",
    "q": "Os empregados de uma sociedade empresária do setor metalúrgico atuavam em turnos ininterruptos de revezamento, cumprindo jornada de 6 horas diárias, conforme previsto na Constituição Federal, observado o regular intervalo. O sindicato dos empregados, provocado pela sociedade empresária, convocou assembleia no ano de 2018, e, após debate e votação, aprovou acordo coletivo para que a jornada passasse a ser de 8 horas diárias, com o respectivo acréscimo salarial, observado o regular intervalo, mas sem que houvesse qualquer vantagem adicional para os trabalhadores. Diante da situação apresentada e de acordo com a previsão da CLT, assinale a afirmativa correta.",
    "alts": [
      "É nulo o acordo coletivo em questão, e caberá ao interessado nessa declaração ajuizar ação de cumprimento.",
      "A validade de tal estipulação, por não prever benefício para os trabalhadores, depende de homologação da Justiça do Trabalho.",
      "É obrigatório que a contrapartida seja a estabilidade de todos os funcionários na vigência do acordo coletivo.",
      "O acordo coletivo é válido, porque sua estipulação não depende da indicação de vantagem adicional para os empregados."
    ],
    "certa": 3,
    "porque": "O acordo coletivo tem prevalência sobre a lei ao dispor sobre jornada de trabalho, e a ausência de contrapartida adicional não invalida a estipulação (CLT · Art. 611-A).",
    "origem": "real",
    "fonte": "FGV · OAB 29º Exame · Questão 75"
  },
  {
    "id": "real-fgv-oab29-q76",
    "leiId": "clt",
    "numero": "897",
    "ref": "CLT · Art. 897",
    "area": "Trabalho",
    "q": "Em sede de impugnação à sentença de liquidação, o juiz julgou improcedente o pedido, ocorrendo o mesmo em relação aos embargos à execução ajuizados pela executada. A princípio, você, na qualidade de advogado(a) da executada, entendeu por bem não apresentar recurso. Contudo, foi apresentado o recurso cabível pelo exequente. Diante disso, assinale a afirmativa correta.",
    "alts": [
      "A parte exequente interpôs agravo de petição, e a executada poderá interpor agravo de petição na modalidade de recurso adesivo.",
      "Ambas as partes poderiam interpor agravo de petição na hipótese, porém não mais existe essa possibilidade para a executada, pois esta não apresentou o recurso no prazo próprio.",
      "A parte autora interpôs recurso de revista, e não resta recurso para a parte executada.",
      "A parte autora apresentou recurso ordinário, e a executada poderá apresentar agravo de petição."
    ],
    "certa": 0,
    "porque": "Das decisões do juiz nas execuções cabe agravo de petição, que a executada pode interpor na modalidade adesiva ao recurso do exequente (CLT · Art. 897).",
    "origem": "real",
    "fonte": "FGV · OAB 29º Exame · Questão 76"
  },
  {
    "id": "real-fgv-oab29-q77",
    "leiId": "clt",
    "numero": "843",
    "ref": "CLT · Art. 843",
    "area": "Trabalho",
    "q": "Em março de 2019, durante uma audiência trabalhista que envolvia a sociedade empresária ABC S/A, o juiz indagou à pessoa que se apresentou como preposto se ela era empregada da empresa, recebendo como resposta que não. O juiz, então, manifestou seu entendimento de que uma sociedade anônima deveria, obrigatoriamente, fazer-se representar por empregado, concluindo que a sociedade empresária não estava adequadamente representada. Decretou, então, a revelia, excluiu a defesa protocolizada e sentenciou o feito na própria audiência, julgando os pedidos inteiramente procedentes. Diante desse quadro e do que prevê a CLT, assinale a afirmativa correta.",
    "alts": [
      "Nada há a ser feito, porque uma S/A, por exceção, precisa conduzir um empregado para representá-la.",
      "O advogado da ré deverá interpor recurso ordinário no prazo de 8 dias, buscando anular a sentença, pois o preposto não precisa ser empregado da reclamada.",
      "O advogado da ré deverá impetrar mandado de segurança, porque a exigência de que o preposto seja empregado, por não ser prevista em Lei, violou direito líquido e certo da empresa.",
      "Uma vez que a CLT faculta ao juiz aceitar ou não como preposto pessoa que não seja empregada, o advogado deverá formular um pedido de reconsideração judicial."
    ],
    "certa": 1,
    "porque": "O preposto do empregador não precisa ser empregado da reclamada, de modo que a revelia decretada deve ser atacada por recurso ordinário (CLT · Art. 843).",
    "origem": "real",
    "fonte": "FGV · OAB 29º Exame · Questão 77"
  },
  {
    "id": "real-fgv-oab29-q78",
    "leiId": "clt",
    "numero": "841",
    "ref": "CLT · Art. 841",
    "area": "Trabalho",
    "q": "O réu, em sede de reclamação trabalhista, ajuizada em 20/04/2018, apresentou defesa no processo eletrônico, a qual não foi oferecida sob sigilo. Feito o pregão, logo após a abertura da audiência, a parte autora manifestou interesse em desistir da ação. Sobre a desistência da ação pela parte autora, assinale a afirmativa correta.",
    "alts": [
      "O juiz deverá, imediatamente, homologar a desistência.",
      "Não é possível desistir da ação após a propositura desta.",
      "Oferecida a contestação, ainda que eletronicamente, o reclamante não poderá, sem o consentimento do reclamado, desistir da ação.",
      "O oferecimento da defesa pelo réu em nada se relaciona à questão da desistência de pedidos ou da demanda."
    ],
    "certa": 2,
    "porque": "Oferecida a contestação, ainda que eletronicamente, o reclamante não pode desistir da ação sem o consentimento do reclamado (CLT · Art. 841).",
    "origem": "real",
    "fonte": "FGV · OAB 29º Exame · Questão 78"
  },
  {
    "id": "real-fgv-oab29-q79",
    "leiId": "clt",
    "numero": "895",
    "ref": "CLT · Art. 895",
    "area": "Trabalho",
    "q": "Augusto foi empregado de uma lavanderia por 2 anos, tendo sido desligado em setembro de 2018. Após receber as verbas da ruptura, procurou um advogado com a intenção de ajuizar reclamação trabalhista para postular horas extras não recebidas durante o pacto laboral. Após a entrevista e colheita de todas as informações, o advogado de Augusto entrou em contato com a ex-empregadora na tentativa de formular um acordo, que, após debatido e negociado, teve sucesso e foi reduzido a termo. Então, as partes ajuizaram uma homologação de acordo extrajudicial na Justiça do Trabalho, em petição conjunta assinada pelo advogado de cada requerente, mas que não foi homologado pelo juiz, por este entender que o valor da conciliação era desfavorável ao trabalhador. Desse modo, o magistrado extinguiu o feito sem resolução do mérito. Diante da situação e dos termos da CLT, assinale a afirmativa correta.",
    "alts": [
      "Agiu corretamente o juiz, porque não há previsão desse tipo de demanda na Justiça do Trabalho.",
      "As partes poderão interpor recurso ordinário da decisão que negou a homologação desejada.",
      "Augusto e seu ex-empregador deverão propor novamente a ação, que deverá ser levada à livre distribuição para outro juízo.",
      "Nada poderá ser feito na ação proposta, porque o juiz não é obrigado a homologar acordo."
    ],
    "certa": 1,
    "porque": "Cabe recurso ordinário das decisões definitivas das Varas do Trabalho, como a que negou a homologação do acordo extrajudicial e extinguiu o feito (CLT · Art. 895).",
    "origem": "real",
    "fonte": "FGV · OAB 29º Exame · Questão 79"
  },
  {
    "id": "real-fgv-oab29-q80",
    "leiId": "constituicao-federal",
    "numero": "114",
    "ref": "CF/88 · Art. 114",
    "area": "Trabalho",
    "q": "Considere as situações a seguir. I. Victor é um artista mirim e precisa de autorização judicial para poder participar de uma peça cinematográfica como ator coadjuvante. II. A empresa FFX Ltda. foi multada por um auditor fiscal do trabalho e deseja anular judicialmente o auto de infração, alegando vícios e nulidades. III. O empregado Regis teve concedido pelo INSS auxílio-doença comum, mas entende que deveria receber auxílio-doença acidentário, daí porque pretende a conversão judicial do benefício. IV. Jonilson, advogado, foi contratado por um cliente para o ajuizamento de uma ação de despejo, mas esse cliente não pagou os honorários contratuais que haviam sido acertados. Diante da norma de regência acerca da competência, assinale a opção que indica quem deverá ajuizar ação na Justiça do Trabalho para ver seu pleito atendido.",
    "alts": [
      "Victor e Jonilson",
      "Regis e a empresa FFX Ltda.",
      "Victor e Regis",
      "Apenas a empresa FFX Ltda."
    ],
    "certa": 3,
    "porque": "Compete à Justiça do Trabalho julgar as ações relativas às penalidades administrativas impostas pelos órgãos de fiscalização das relações de trabalho, como a multa da empresa FFX (CF/88 · Art. 114).",
    "origem": "real",
    "fonte": "FGV · OAB 29º Exame · Questão 80"
  }
];
