// Questões REAIS de prova oficial pública — LOTE 9 (2027-01-02):
// FGV, Exame de Ordem Unificado OAB 24º (XXIV, 19/11/2017),
// 1ª fase, Tipo 1 (Branca).
// Caderno oficial (s.oab.org.br); gabaritos preliminares e
// comunicado em cópias dos documentos oficiais
// (QConcursos):
// 24 caderno Tipo 1
// https://s.oab.org.br/arquivos/2019/10/dd43bd31-3a68-480c-9888-861ec6cd498b.pdf
// 24 gabaritos preliminares, cópia do documento oficial
// https://arquivos.qconcursos.com/prova/arquivo_gabarito/56029/fgv-2017-oab-exame-de-ordem-unificado-xxiv-primeira-fase-gabarito.pdf
// 24 comunicado de anulação da questão 71 do Tipo 1
// (13/12/2017), cópia do documento oficial
// https://arquivos.qconcursos.com/concurso/justificativa/12403/oab-2017-xxiv-exame-de-ordem-unificado-justificativa.pdf
// Hashes SHA-256 conferidos na coleta:
// 24 caderno    1116ed679f548adb8751edef06df79aaf0f571371155b414e6f0112ff9985bf7
// 24 gabarito   dfaaf8c97222d2d0a640bc47d64a5a22d5fc513849e700d198f91fe2674762b2
// 24 comunicado 728a208c608557854ac62da740a2ee53cd7c90d9c89924f875c99fc8f6b52048
// Nota sobre o gabarito: não foi localizado gabarito
// definitivo separado; o gabarito usado é o preliminar,
// localizado em cópia do documento oficial no QConcursos,
// com a anulação da questão 71 do Tipo 1 pelo comunicado
// de 13/12/2017, também em cópia do documento oficial,
// com pontuação a todos os examinandos; a questão 71
// consta com letra no gabarito preliminar, mas ficou
// fora. É, portanto, preliminar com anulação, não
// gabarito definitivo rotulado como tal. "certa" é o
// índice da letra do gabarito preliminar do Tipo 1
// (A=0, B=1, C=2, D=3).
// Examinadas 80; entraram 63 ligadas a artigo existente do
// pacote (31 leis).
// Fora: 17 — 1 anulada (questão 71), 2 de Filosofia
// (questões 9 e 10) e 14 sem artigo claro no pacote
// (questões 1 e 5: só Regulamento Geral sem âncora clara
// no EAOAB; questões 6 e 7: só Código de Ética e
// Disciplina sem âncora clara no EAOAB; questão 18:
// Comissão Interamericana de Direitos Humanos, Convenção
// Americana; questão 26: protesto de certidão de dívida
// ativa, Lei 9.492/1997; questão 27: poder hierárquico e
// dever de obediência, sem artigo único claro no pacote;
// questão 31: poder de polícia e autoexecutoriedade,
// doutrina sem artigo único claro; questão 32: parceria
// público-privada, Lei 11.079/2004; questão 33:
// edificação compulsória, Lei 10.257/2001, Estatuto da
// Cidade; questão 34: Lei 12.305/2010, logística reversa
// de pneus; questão 47: cheque e aval em branco, Lei
// 7.357/1985; questão 48: arrendamento mercantil, Lei
// 6.099/1974; questão 59: porte de armas, Lei
// 10.826/2003, crime único por jurisprudência sem artigo
// claro no pacote).
// Licença/uso: questão de exame público com fonte citada, tese do
// ato oficial (Lei 9.610/1998, art. 8º, IV); nenhuma licença da
// FGV/OAB foi concedida nem é alegada — uso comercial em app pago
// pede confirmação de advogado (ver ATRIBUICOES.md). Enunciado e
// alternativas são os da prova; o "porque" é da Lexia, ligado ao
// artigo do pacote. Alternativas são embaralhadas na exibição.
// Integração em questoes.ts é do coordenador (este arquivo ainda
// não é importado).
import type { Questao } from "./questoes.ts";

export const QUESTOES_REAIS_LOTE9_OAB24: Questao[] = [
  {
    "id": "real-fgv-oab24-q2",
    "leiId": "estatuto-advocacia",
    "numero": "22",
    "ref": "EAOAB · Art. 22",
    "area": "Processo",
    "q": "O advogado Inácio foi indicado para defender em juízo pessoa economicamente hipossuficiente, pois no local onde atua não houve disponibilidade de defensor público para tal patrocínio. Sobre o direito de Inácio à percepção de honorários, assinale a afirmativa correta.",
    "alts": [
      "Os honorários serão fixados pelo juiz, apenas em caso de êxito, de natureza sucumbencial, a serem executados em face da parte adversa.",
      "Os honorários serão fixados pelo juiz, independentemente de êxito, segundo tabela organizada pelo Conselho Seccional da OAB e pagos pelo Estado.",
      "Os honorários serão fixados pelo juiz, apenas em caso de êxito, independentemente de observância aos patamares previstos na tabela organizada pelo Conselho Seccional da OAB, a serem pagos pelo Estado.",
      "Os honorários serão fixados pelo juiz, independentemente de êxito, segundo tabela organizada pelo Conselho Seccional da OAB, e pagos pelo patrocinado caso possua patrimônio, a ser executado no prazo de cinco anos, a contar da data da nomeação."
    ],
    "certa": 1,
    "porque": "Advogado indicado para patrocinar juridicamente necessitado, diante da impossibilidade da Defensoria Pública, tem honorários fixados pelo juiz segundo tabela do Conselho Seccional e pagos pelo Estado (EAOAB · Art. 22).",
    "origem": "real",
    "fonte": "FGV · OAB 24º Exame · Questão 2"
  },
  {
    "id": "real-fgv-oab24-q3",
    "leiId": "estatuto-advocacia",
    "numero": "7-A",
    "ref": "EAOAB · Art. 7-A",
    "area": "Processo",
    "q": "A advogada Ana encontra-se no quinto mês de gestação. Em razão de exercer a profissão como única patrona nas causas em que atua, ela receia encontrar algumas dificuldades durante a gravidez e após o parto. Considerando o caso narrado, assinale a afirmativa correta.",
    "alts": [
      "O Estatuto da OAB confere a Ana o direito de entrar nos tribunais sem submissão aos detectores de metais, vagas reservadas nas garagens dos fóruns onde atuar, preferência na ordem das audiências a serem realizadas a cada dia e suspensão dos prazos processuais quando der à luz.",
      "O Estatuto da OAB não dispõe sobre direitos especialmente conferidos às advogadas grávidas, mas aplicam-se a Ana as disposições da CLT relativas à proteção à maternidade e à trabalhadora gestante.",
      "O Estatuto da OAB confere a Ana o direito de entrar nos tribunais sem submissão aos detectores de metais e preferência na ordem das audiências a serem realizadas a cada dia, mas não dispõe sobre vagas reservadas nas garagens dos fóruns e suspensão dos prazos processuais quando der à luz.",
      "O Estatuto da OAB confere a Ana o direito de entrar nos tribunais sem submissão aos detectores de metais, preferência na ordem das audiências a serem realizadas a cada dia e vagas reservadas nas garagens dos fóruns, mas não dispõe sobre suspensão dos prazos processuais quando der à luz."
    ],
    "certa": 0,
    "porque": "A advogada gestante tem direito a entrar em tribunais sem detectores de metais, vaga reservada em garagens dos fóruns, preferência nas audiências e suspensão de prazos quando der à luz, sendo única patrona (EAOAB · Art. 7-A).",
    "origem": "real",
    "fonte": "FGV · OAB 24º Exame · Questão 3"
  },
  {
    "id": "real-fgv-oab24-q4",
    "leiId": "estatuto-advocacia",
    "numero": "7",
    "ref": "EAOAB · Art. 7º",
    "area": "Processo",
    "q": "Tânia, advogada, dirigiu-se à sala de audiências de determinada Vara Criminal, a fim de acompanhar a realização das audiências designadas para aquele dia em feitos nos quais não oficia. Tânia verificou que os processos não envolviam segredo de justiça e buscou ingressar na sala de audiências no horário designado. Não obstante, certo funcionário deu-lhe duas orientações. A primeira orientação foi de que ela não poderia permanecer no local se todas as cadeiras estivessem ocupadas, pois não seria autorizada a permanência de advogados de pé, a fim de evitar tumulto na sala. A segunda orientação foi no sentido de que, caso ingressassem na sala, Tânia e os demais presentes não poderiam sair até o fim de cada ato, salvo se houvesse licença do juiz, para evitar que a entrada e saída de pessoas atrapalhasse o regular andamento das audiências. Considerando o caso narrado, assinale a afirmativa correta.",
    "alts": [
      "A primeira orientação dada pelo funcionário viola os direitos assegurados ao advogado, pois Tânia possui o direito de permanecer, mesmo que de pé, na sala de audiências. Todavia, a segunda orientação coaduna-se com o poder-dever do magistrado de presidir e evitar tumulto no ato judicial, não violando, por si, direitos normatizados no Estatuto da OAB.",
      "A segunda orientação dada pelo funcionário viola os direitos assegurados ao advogado, pois Tânia possui o direito de retirar-se a qualquer momento, indepentemente de licença do juiz, da sala de audiências. Todavia, a primeira orientação coaduna-se com o poder-dever do magistrado de presidir e evitar tumulto no ato judicial, não violando, por si, direitos normatizados no Estatuto da OAB.",
      "Ambas as orientações violam os direitos assegurados, pelo Estatuto da OAB, ao advogado, pois Tânia possui o direito de permanecer, mesmo que de pé, na sala de audiências, bem como de se retirar a qualquer momento, indepentemente de licença do juiz.",
      "Nenhuma das orientações viola os direitos assegurados ao advogado, pois se coadunam com o poder-dever do magistrado de presidir e evitar tumulto no ato judicial, não contrariando, por si sós, direitos normatizados no Estatuto da OAB."
    ],
    "certa": 2,
    "porque": "É direito do advogado ingressar e permanecer, mesmo de pé, em sala de audiências e retirar-se independentemente de licença do juiz (EAOAB · Art. 7º).",
    "origem": "real",
    "fonte": "FGV · OAB 24º Exame · Questão 4"
  },
  {
    "id": "real-fgv-oab24-q8",
    "leiId": "estatuto-advocacia",
    "numero": "10",
    "ref": "EAOAB · Art. 10",
    "area": "Processo",
    "q": "O advogado Gennaro exerce suas atividades em sociedade de prestação de serviços de advocacia, sediada na capital paulista. Todas as demandas patrocinadas por Gennaro tramitam perante juízos com competência em São Paulo. Todavia, recentemente, a esposa de Gennaro obteve trabalho no Rio de Janeiro. Após buscarem a melhor solução, o casal resolveu que fixaria sua residência, com ânimo definitivo, na capital fluminense, cabendo a Gennaro continuar exercendo as mesmas funções no escritório de São Paulo. Nos dias em que não tem atividades profissionais, o advogado, valendo-se da ponte área, retorna ao domicílio do casal no Rio de Janeiro. Considerando o caso narrado, assinale a afirmativa correta.",
    "alts": [
      "O Estatuto da Advocacia e da OAB impõe que Gennaro requeira a transferência de sua inscrição principal como advogado para o Conselho Seccional do Rio de Janeiro.",
      "O Estatuto da Advocacia e da OAB impõe que Gennaro requeira a inscrição suplementar como advogado junto ao Conselho Seccional do Rio de Janeiro.",
      "O Estatuto da Advocacia e da OAB impõe que Gennaro requeira a inscrição suplementar como advogado junto ao Conselho Federal da OAB.",
      "O Estatuto da Advocacia e da OAB não impõe que Gennaro requeira a transferência de sua inscrição principal ou requeira inscrição suplementar."
    ],
    "certa": 3,
    "porque": "A inscrição principal segue o domicílio profissional, sede principal da advocacia; morar no Rio e advogar habitualmente em São Paulo não impõe transferência nem inscrição suplementar (EAOAB · Art. 10).",
    "origem": "real",
    "fonte": "FGV · OAB 24º Exame · Questão 8"
  },
  {
    "id": "real-fgv-oab24-q11",
    "leiId": "constituicao-federal",
    "numero": "102",
    "ref": "CF/88 · Art. 102",
    "area": "Constitucional",
    "q": "Considere a seguinte situação hipotética: Decreto Legislativo do Congresso Nacional susta Ato Normativo do Presidente da República que exorbita dos limites da delegação legislativa concedida. Insatisfeito com tal Iniciativa do Congresso Nacional e levando em consideração o sistema brasileiro de controle de constitucionalidade, o Presidente da República pode",
    "alts": [
      "deflagrar o controle repressivo concentrado mediante uma Arguição de Descumprimento de Preceito Fundamental (ADPF), pois não cabe Ação Direta de Inconstitucionalidade de decreto legislativo.",
      "recorrer ao controle preventivo jurisdicional mediante o ajuizamento de um Mandado de Segurança perante o Supremo Tribunal Federal.",
      "deflagrar o controle repressivo político mediante uma representação de inconstitucionalidade, pois se trata de um ato do Poder Legislativo.",
      "deflagrar o controle repressivo concentrado mediante uma Ação Direta de Inconstitucionalidade (ADI), uma vez que o decreto legislativo é ato normativo primário."
    ],
    "certa": 3,
    "porque": "Decreto legislativo que susta ato normativo do Presidente é ato normativo primário e pode ser impugnado por ação direta de inconstitucionalidade perante o STF (CF/88 · Art. 102).",
    "origem": "real",
    "fonte": "FGV · OAB 24º Exame · Questão 11"
  },
  {
    "id": "real-fgv-oab24-q12",
    "leiId": "constituicao-federal",
    "numero": "14",
    "ref": "CF/88 · Art. 14",
    "area": "Constitucional",
    "q": "Edinaldo, estudante de Direito, realizou intensas reflexões a respeito da eficácia e da aplicabilidade do Art. 14, § 4º, da Constituição da República, segundo o qual “os inalistáveis e os analfabetos são inelegíveis”. A respeito da norma obtida a partir desse comando, à luz da sistemática constitucional, assinale a afirmativa correta.",
    "alts": [
      "Ela veicula programa a ser implementado pelos cidadãos, sem interferência estatal, visando à realização de fins sociais e políticos.",
      "Ela tem eficácia plena e aplicabilidade direta, imediata e integral, pois, desde que a CRFB/88 entrou em vigor, já está apta a produzir todos os seus efeitos.",
      "Ela apresenta contornos programáticos, dependendo sempre de regulamentação infraconstitucional para alcançar plenamente sua eficácia.",
      "Ela tem aplicabilidade indireta e imediata, não integral, produzindo efeitos restritos e limitados em normas infraconstitucionais quando da promulgação da Constituição da República."
    ],
    "certa": 1,
    "porque": "A inelegibilidade dos inalistáveis e analfabetos tem eficácia plena e aplicabilidade direta, imediata e integral (CF/88 · Art. 14).",
    "origem": "real",
    "fonte": "FGV · OAB 24º Exame · Questão 12"
  },
  {
    "id": "real-fgv-oab24-q13",
    "leiId": "constituicao-federal",
    "numero": "5",
    "ref": "CF/88 · Art. 5º",
    "area": "Constitucional",
    "q": "Atos generalizados de violência e vandalismo foram praticados nas capitais de alguns estados do país, com ações orquestradas pelo crime organizado. Identificados e presos alguns dos líderes desses movimentos, numerosos políticos, com apoio popular, propuseram a criação, pela forma juridicamente correta, de um juízo especial para apreciação desses fatos, em caráter temporário, a fim de que o julgamento dos líderes presos se revele exemplar. Ao submeterem essa ideia a um advogado constitucionalista, este afirma que, segundo a ordem jurídico-constitucional brasileira, a criação de tal juízo",
    "alts": [
      "é constitucional, pois o apoio popular tem o condão de legitimar a atuação do poder público, ainda que esta seja contrária ao ordenamento jurídico vigente.",
      "é inconstitucional, em razão de vedação expressa da Constituição da República de 1988 à criação de juízo ou tribunal de exceção.",
      "necessita de previsão legislativa ordinária, já que a criação de juízos é competência do Poder Legislativo, após iniciativa do Poder Judiciário.",
      "pressupõe a necessária alteração da Constituição da República de 1988, por via de emenda, de maneira a suprimir a vedação ali existente."
    ],
    "certa": 1,
    "porque": "É vedada a criação de juízo ou tribunal de exceção, ainda que temporário e com apoio popular (CF/88 · Art. 5º).",
    "origem": "real",
    "fonte": "FGV · OAB 24º Exame · Questão 13"
  },
  {
    "id": "real-fgv-oab24-q14",
    "leiId": "constituicao-federal",
    "numero": "17",
    "ref": "CF/88 · Art. 17",
    "area": "Constitucional",
    "q": "Numerosos partidos políticos de oposição ao governo federal iniciaram tratativas a fim de se fundirem, criando um novo partido, o Partido Delta. Almejam, com isso, criar uma força política de maior relevância no contexto nacional. Preocupados com a repercussão da iniciativa no âmbito das políticas regionais e percebendo que as tratativas políticas estão avançadas, alguns deputados federais buscam argumentos jurídico-constitucionais que impeçam a criação desse novo partido. Em reunião, concluem que, embora o quadro jurídico-constitucional brasileiro não vede a fusão de partidos políticos, estes, como pessoas jurídicas de direito público, somente poderão ser criados mediante lei aprovada no Congresso Nacional. Ao submeterem essas conclusões a um competente advogado, este, alicerçado na Constituição da República, afirma que os deputados federais",
    "alts": [
      "estão corretos quanto à possibilidade de fusão entre partidos políticos, mas equivocados quanto à necessidade de criação de partido por via de lei, já que, no Brasil, os partidos políticos possuem personalidade jurídica de direito privado.",
      "estão equivocados quanto à possibilidade de fusão entre partidos políticos no Brasil, embora estejam corretos quanto à necessidade de que a criação de partidos políticos se dê pela via legal, por serem pessoas jurídicas de direito público.",
      "estão equivocados, pois a Constituição da República não só proibiu a fusão entre partidos políticos como também deixou a critério do novo partido político escolher a personalidade jurídica de direito que irá assumir, pública ou privada.",
      "estão corretos, pois a Constituição da República, ao exigir que a criação ou a fusão de partidos políticos se dê pela via legislativa, concedeu ao Congresso Nacional amplos poderes de fiscalização para sua criação ou fusão."
    ],
    "certa": 0,
    "porque": "Partidos políticos podem fundir-se e têm personalidade jurídica de direito privado, não sendo criados por lei (CF/88 · Art. 17).",
    "origem": "real",
    "fonte": "FGV · OAB 24º Exame · Questão 14"
  },
  {
    "id": "real-fgv-oab24-q15",
    "leiId": "constituicao-federal",
    "numero": "31",
    "ref": "CF/88 · Art. 31",
    "area": "Constitucional",
    "q": "Em observância aos princípios da transparência, publicidade e responsabilidade fiscal, o prefeito do Município Alfa elabora detalhado relatório contendo a prestação de contas anual, ficando tal documento disponível, para consulta e apreciação, no respectivo Poder Legislativo e no órgão técnico responsável pela sua elaboração. Carlos, morador do Município Alfa, contribuinte em dia com suas obrigações civis e políticas, constata diversas irregularidades nos demonstrativos apresentados, apontando indícios de superfaturamento e desvios de verbas em obras públicas. Em função do exposto e com base na Constituição da República, você, como advogado de Carlos, deve esclarecer que",
    "alts": [
      "a fiscalização das referidas informações, concernentes ao Município Alfa, conforme previsto na Constituição brasileira, é de responsabilidade exclusiva dos Tribunais de Contas do Estado ou do Município, onde houver.",
      "Carlos tem legitimidade para questionar as contas do Município Alfa, já que, todos os anos, as contas permanecem à disposição dos contribuintes durante sessenta dias para exame e apreciação.",
      "a impugnação das contas apresentadas pelo Chefe do Executivo local exige a adesão mínima de um terço dos eleitores do Município Alfa.",
      "a CRFB/88 não prevê qualquer forma de participação popular no controle das contas públicas, razão pela qual Carlos deve recorrer ao Ministério Público Estadual para que seja apresentada ação civil pública impugnando os atos lesivos ao patrimônio público praticados pelo prefeito do Município Alfa."
    ],
    "certa": 1,
    "porque": "As contas do Município ficam anualmente à disposição dos contribuintes por sessenta dias para exame e apreciação, podendo Carlos questioná-las (CF/88 · Art. 31).",
    "origem": "real",
    "fonte": "FGV · OAB 24º Exame · Questão 15"
  },
  {
    "id": "real-fgv-oab24-q16",
    "leiId": "constituicao-federal",
    "numero": "208",
    "ref": "CF/88 · Art. 208",
    "area": "Constitucional",
    "q": "Maria, maior e capaz, reside no Município Sigma e tem um filho, Lucas, pessoa com deficiência, com 8 (oito) anos de idade. Por ser uma pessoa humilde, sem dispor de recursos financeiros para arcar com os custos de um colégio particular, Maria procura a Secretaria de Educação do Município Sigma para matricular seu filho na rede pública. Seu requerimento é encaminhado à assessoria jurídica do órgão municipal, para que seja emitido o respectivo parecer para a autoridade executiva competente. A partir dos fatos narrados, considerando a ordem jurídico-constitucional vigente, assinale a afirmativa correta.",
    "alts": [
      "O pedido formulado por Maria deve ser indeferido, uma vez que incumbe ao Município atuar apenas na educação infantil, a qual é prestada até os 5 (cinco) anos de idade por meio de creches e pré-escolas. Logo, pelo sistema constitucional de repartição de competências, Lucas, pela sua idade, deve cursar o Ensino Fundamental em instituição estadual de ensino.",
      "O parecer da assessoria jurídica deve ser favorável ao pleito formulado por Maria, garantindo ao menor uma vaga na rede de ensino municipal. Pode, ainda, alertar que a Constituição da República prevê expressamente a possibilidade de a autoridade competente ser responsabilizada pelo não oferecimento do ensino obrigatório ou mesmo pela sua oferta irregular.",
      "O pleito de Maria deve ser deferido, ressalvando-se que Lucas, por ser pessoa com deficiência, necessita de atendimento educacional especializado, não podendo ser incluído na rede regular de ensino do Município Sigma.",
      "A assessoria jurídica da Secretaria de Educação do Município Sigma deve opinar pela rejeição do pedido formulado por Maria, pois incumbe privativamente à União, por meio do Ministério da Educação e Cultura (MEC), organizar e prestar a educação básica obrigatória e gratuita dos 4 (quatro) aos 17 (dezessete) anos de idade."
    ],
    "certa": 1,
    "porque": "O ensino fundamental obrigatório e gratuito deve ser ofertado na rede pública, inclusive a criança com deficiência em rede regular, respondendo a autoridade pelo não oferecimento ou oferta irregular (CF/88 · Art. 208).",
    "origem": "real",
    "fonte": "FGV · OAB 24º Exame · Questão 16"
  },
  {
    "id": "real-fgv-oab24-q17",
    "leiId": "constituicao-federal",
    "numero": "184",
    "ref": "CF/88 · Art. 184",
    "area": "Constitucional",
    "q": "Marcos recebeu, por herança, grande propriedade rural no estado Sigma. Dedicado à medicina e não possuindo maior interesse pelas atividades agropecuárias desenvolvidas por sua família, Marcos deixou, nos últimos anos, de dar continuidade a qualquer atividade produtiva nas referidas terras. Ciente de que sua propriedade não está cumprindo uma função social, Marcos procura um advogado para saber se existe alguma possibilidade jurídica de vir a perdê-la. Segundo o que dispõe o sistema jurídico-constitucional vigente no Brasil, assinale a opção que apresenta a resposta correta.",
    "alts": [
      "O direito de Marcos a manter suas terras deverá ser respeitado, tendo em vista que tem título jurídico reconhecidamente hábil para caracterizar o seu direito adquirido.",
      "A propriedade que não cumpre sua função social poderá ser objeto de expropriação, sem qualquer indenização ao proprietário que deu azo a tal descumprimento; no caso, Marcos.",
      "A propriedade, por interesse social, poderá vir a ser objeto de desapropriação, devendo ser, no entanto, respeitado o direito de Marcos à indenização.",
      "O direito de propriedade de Marcos está cabalmente garantido, já que a desapropriação é instituto cabível somente nos casos de cultura ilegal de plantas psicotrópicas."
    ],
    "certa": 2,
    "porque": "Propriedade rural que não cumpre função social pode ser desapropriada por interesse social para reforma agrária, mediante indenização ao proprietário (CF/88 · Art. 184).",
    "origem": "real",
    "fonte": "FGV · OAB 24º Exame · Questão 17"
  },
  {
    "id": "real-fgv-oab24-q19",
    "leiId": "constituicao-federal",
    "numero": "68",
    "ref": "CF/88 · Art. 68 do ADCT",
    "area": "Constitucional",
    "q": "Você, como advogada(o) que atua na defesa dos Direitos Humanos, foi chamada(o) para atuar em um caso em que há uma disputa pela terra entre produtores rurais e uma comunidade quilombola. Você sabe que, de acordo com o Decreto nº 4.887/03 do Governo Federal, “consideram-se remanescentes das comunidades dos quilombos, os grupos étnico-raciais, segundo critérios de auto-atribuição, com trajetória histórica própria, dotados de relações territoriais específicas, com presunção de ancestralidade negra relacionada com a resistência à opressão histórica sofrida”. Em relação a essas pessoas remanescentes de quilombos, é correto dizer que a Constituição Federal de 1988",
    "alts": [
      "assegura o direito às suas tradições, mas não garante a propriedade da terra ocupada por elas.",
      "prevê o direito à consulta aos quilombolas sempre que houver proposta oficial de exploração de riquezas minerais de suas terras.",
      "afirma o direito à posse da terra quando ocupada de boa-fé por esses grupos.",
      "reconhece a propriedade definitiva das terras que estejam ocupando, cabendo ao Estado a emissão dos títulos respectivos."
    ],
    "certa": 3,
    "porque": "Aos remanescentes das comunidades dos quilombos que estejam ocupando suas terras é reconhecida a propriedade definitiva, devendo o Estado emitir os títulos (CF/88 · Art. 68 do ADCT).",
    "origem": "real",
    "fonte": "FGV · OAB 24º Exame · Questão 19"
  },
  {
    "id": "real-fgv-oab24-q20",
    "leiId": "cpc",
    "numero": "961",
    "ref": "CPC · Art. 961",
    "area": "Civil",
    "q": "Henrique e Ruth se casaram no Brasil e se mudaram para a Holanda, onde permaneceram por quase 4 anos. Após um período difícil, o casal, que não tem filhos, nem bens, decide, de comum acordo, se divorciar e Ruth pretende retornar ao Brasil. Com relação à dissolução do casamento, assinale a afirmativa correta.",
    "alts": [
      "O divórcio só poderá ser requerido no Brasil, eis que o casamento foi realizado no Brasil.",
      "O divórcio, se efetivado na Holanda, precisa ser reconhecido e homologado perante o STJ para que tenha validade no Brasil.",
      "O divórcio consensual pode ser reconhecido no Brasil sem que seja necessário proceder à homologação.",
      "Para requerer o divórcio no Brasil, o casal deverá, primeiramente, voltar a residir no país."
    ],
    "certa": 2,
    "porque": "A sentença estrangeira de divórcio consensual produz efeitos no Brasil independentemente de homologação pelo STJ (CPC · Art. 961).",
    "origem": "real",
    "fonte": "FGV · OAB 24º Exame · Questão 20"
  },
  {
    "id": "real-fgv-oab24-q21",
    "leiId": "lindb",
    "numero": "10",
    "ref": "LINDB · Art. 10",
    "area": "Civil",
    "q": "Roger, suíço radicado no Brasil há muitos anos, faleceu em sua casa no Rio Grande do Sul, deixando duas filhas e um filho, todos maiores de idade. Suas filhas residem no Brasil, mas o filho se mudara para a Suíça antes mesmo do falecimento de Roger, lá residindo. Roger possuía diversos bens espalhados pelo sul do Brasil e uma propriedade no norte da Suíça. Com referência à sucessão de Roger, assinale a afirmativa correta.",
    "alts": [
      "Se o inventário de Roger for processado no Brasil, sua sucessão deverá ser regulada pela lei suíça, que é a lei de nacionalidade de Roger.",
      "A capacidade do filho de Roger para sucedê-lo será regulada pela lei suíça.",
      "Se Roger tivesse deixado testamento, seria aplicada, quanto à sua forma, a lei da nacionalidade dele, independentemente de onde houvesse sido lavrado.",
      "O inventário de Roger não poderá ser processado no Brasil, em razão de existirem bens no estrangeiro a partilhar."
    ],
    "certa": 1,
    "porque": "A capacidade do herdeiro para suceder é regulada pela lei do país de seu domicílio, no caso a lei suíça (LINDB · Art. 10).",
    "origem": "real",
    "fonte": "FGV · OAB 24º Exame · Questão 21"
  },
  {
    "id": "real-fgv-oab24-q22",
    "leiId": "ctn",
    "numero": "123",
    "ref": "CTN · Art. 123",
    "area": "Tributário",
    "q": "João e Maria celebraram entre si contrato de locação, sendo João o locador e proprietário do imóvel. No contrato, eles estipularam que a responsabilidade pelo pagamento do Imposto sobre a Propriedade Predial e Territorial Urbana (IPTU) do imóvel será de Maria, locatária. Com base nessas informações, assinale a afirmativa correta.",
    "alts": [
      "O contrato será ineficaz entre as partes, pois transferiu a obrigação de pagar o imposto para pessoa não prevista em lei.",
      "O contrato firmado entre particulares não poderá se opor ao fisco municipal, no que tange à alteração do sujeito passivo do tributo.",
      "O contrato é válido e eficaz, e, por consequência dele, a responsabilidade pelo pagamento do tributo se tornará solidária, podendo o fisco municipal cobrá-lo de João e/ou de Maria.",
      "No caso de o fisco municipal cobrar o tributo de João, ele não poderá ajuizar ação regressiva em face de Maria."
    ],
    "certa": 1,
    "porque": "Convenções particulares sobre responsabilidade pelo pagamento de tributo não podem ser opostas à Fazenda Pública para alterar o sujeito passivo (CTN · Art. 123).",
    "origem": "real",
    "fonte": "FGV · OAB 24º Exame · Questão 22"
  },
  {
    "id": "real-fgv-oab24-q23",
    "leiId": "ctn",
    "numero": "127",
    "ref": "CTN · Art. 127",
    "area": "Tributário",
    "q": "Considere que Luís é um andarilho civilmente capaz que não elegeu nenhum lugar como seu domicílio tributário, não tem domicílio civil, nem residência fixa, e não desempenha habitualmente atividades em endereço certo. A partir da hipótese apresentada, de acordo com o Código Tributário Nacional e no silêncio de legislação específica, assinale a afirmativa correta.",
    "alts": [
      "Luís nunca terá domicílio tributário.",
      "O domicílio tributário de Luís será o lugar da situação de seus bens ou da ocorrência do fato gerador.",
      "O domicílio tributário de Luís será, necessariamente, a sede da entidade tributante.",
      "O domicílio tributário de Luís será a residência de seus parentes mais próximos ou o lugar da situação dos bens de Luís."
    ],
    "certa": 1,
    "porque": "Sem domicílio eleito, civil ou residência habitual, considera-se domicílio tributário o lugar da situação dos bens ou da ocorrência do fato gerador (CTN · Art. 127).",
    "origem": "real",
    "fonte": "FGV · OAB 24º Exame · Questão 23"
  },
  {
    "id": "real-fgv-oab24-q24",
    "leiId": "ctn",
    "numero": "185-A",
    "ref": "CTN · Art. 185-A",
    "area": "Tributário",
    "q": "O Estado A ajuizou execução fiscal em face da pessoa jurídica B, com o objetivo de cobrar crédito referente ao Imposto sobre a Circulação de Mercadorias e Prestação de Serviços (ICMS). Nesse sentido, requereu, em sua petição inicial, que, após a citação, fosse determinada a imediata indisponibilidade de bens e direitos da contribuinte. Nesse caso, o juiz deve indeferir o pedido, porque a decretação da indisponibilidade de bens e direitos",
    "alts": [
      "ocorre somente após o insucesso do pedido de constrição sobre ativos financeiros, embora desnecessária qualquer outra providência.",
      "ocorre somente após a expedição de ofícios aos registros públicos do domicílio do executado, embora desnecessária qualquer outra providência.",
      "ocorre somente após o exaurimento das diligências na busca por bens penhoráveis.",
      "é impossível durante a execução fiscal."
    ],
    "certa": 2,
    "porque": "A indisponibilidade de bens e direitos na execução fiscal só é decretada após citação, não pagamento, não apresentação de bens à penhora e exaurimento das diligências de busca (CTN · Art. 185-A).",
    "origem": "real",
    "fonte": "FGV · OAB 24º Exame · Questão 24"
  },
  {
    "id": "real-fgv-oab24-q25",
    "leiId": "ctn",
    "numero": "177",
    "ref": "CTN · Art. 177",
    "area": "Tributário",
    "q": "O Município X, graças a uma lei municipal publicada no ano de 2014, concedeu isenção de IPTU aos proprietários de imóveis cujas áreas não ultrapassassem 70m². João possui um imóvel nessa condição e procura seus serviços, como advogado(a), para saber se deve pagar a taxa de coleta de resíduos sólidos urbanos, instituída pelo município por meio de lei publicada em junho de 2017, a ser exigida a partir do exercício financeiro seguinte. Diante desse quadro fático, assinale a afirmativa correta.",
    "alts": [
      "João não deve pagar a taxa de coleta, uma vez que a isenção do IPTU se aplica a qualquer outro tributo.",
      "João não deve pagar a taxa de coleta, porque, sendo a lei instituidora da taxa posterior à lei que concedeu a isenção, por esta é abrangida, ficando João desobrigado do IPTU e da taxa.",
      "João deve pagar a taxa de coleta, porque a isenção só é extensiva às contribuições de melhoria instituídas pelo município.",
      "João deve pagar a taxa de coleta, porque, salvo disposição de lei em contrário, a isenção não é extensiva às taxas."
    ],
    "certa": 3,
    "porque": "Salvo disposição de lei em contrário, a isenção de IPTU não se estende às taxas, devendo ser paga a taxa de coleta de resíduos (CTN · Art. 177).",
    "origem": "real",
    "fonte": "FGV · OAB 24º Exame · Questão 25"
  },
  {
    "id": "real-fgv-oab24-q28",
    "leiId": "constituicao-federal",
    "numero": "37",
    "ref": "CF/88 · Art. 37",
    "area": "Administrativo",
    "q": "Marcelo é médico do Corpo de Bombeiros Militar do Estado Beta e foi aprovado em concurso público para o cargo de médico civil junto a um determinado hospital da União, que é uma autarquia federal. A partir do fato apresentado, acerca da acumulação de cargos públicos, assinale a afirmativa correta.",
    "alts": [
      "Por exercer atividade militar, Marcelo não pode acumular os cargos em comento.",
      "Marcelo pode acumular os cargos em questão, pois não existe, no ordenamento pátrio, qualquer vedação à acumulação de cargos ou de empregos públicos em geral.",
      "A acumulação de cargos por Marcelo não é viável, sendo cabível somente quando os cargos pertencem ao mesmo ente da Federação.",
      "É possível a acumulação de cargos por Marcelo, desde que haja compatibilidade de horários."
    ],
    "certa": 3,
    "porque": "É permitida a acumulação de dois cargos privativos de profissionais de saúde, como médico militar e médico civil, com compatibilidade de horários (CF/88 · Art. 37).",
    "origem": "real",
    "fonte": "FGV · OAB 24º Exame · Questão 28"
  },
  {
    "id": "real-fgv-oab24-q29",
    "leiId": "improbidade",
    "numero": "16",
    "ref": "Lei 8.429/1992 · Art. 16",
    "area": "Administrativo",
    "q": "Em ação civil pública por atos de improbidade que causaram prejuízo ao erário, ajuizada em desfavor de José, servidor público estadual estável, o Juízo de 1º grau, após os devidos trâmites, determinou a indisponibilidade de todos os bens do demandado, cujo patrimônio é superior aos danos e às demais imputações que constam na inicial. Apresentado o recurso pertinente, observa-se que a aludida decisão",
    "alts": [
      "não merece reforma, na medida em que José deve responder com todo o seu patrimônio, independentemente do prejuízo causado pelos atos de improbidade que lhe são imputados.",
      "deve ser reformada, considerando que somente podem ser objeto da cautelar os bens adquiridos depois da prática dos atos de improbidade imputados a José.",
      "deve ser reformada, pois não é possível, por ausência de previsão legal, a determinação de tal medida cautelar em ações civis públicas por ato de improbidade.",
      "deve ser reformada, porquanto a cautelar somente pode atingir tantos bens quantos bastassem para garantir as consequências financeiras dos atos de improbidade imputados a José."
    ],
    "certa": 3,
    "porque": "A indisponibilidade de bens em improbidade deve limitar-se ao necessário para garantir o ressarcimento do dano e demais consequências financeiras imputadas (Lei 8.429/1992 · Art. 16).",
    "origem": "real",
    "fonte": "FGV · OAB 24º Exame · Questão 29"
  },
  {
    "id": "real-fgv-oab24-q30",
    "leiId": "constituicao-federal",
    "numero": "183",
    "ref": "CF/88 · Art. 183",
    "area": "Administrativo",
    "q": "Determinado município é proprietário de um extenso lote localizado em área urbana, mas que não vem sendo utilizado pela Administração há anos. Em consequência do abandono, o imóvel foi ocupado por uma família de desempregados, que deu à área uma função social. O poder público teve ciência do fato, mas, como se tratava do final da gestão do então prefeito, não tomou qualquer medida para que o bem fosse desocupado. A situação perdurou mais de trinta anos, até que o município ajuizou a reintegração de posse. Sobre a questão apresentada, assinale a afirmativa correta.",
    "alts": [
      "O terreno não estava afetado a um fim público, razão pela qual pode ser adquirido por usucapião.",
      "O terreno é insuscetível de aquisição por meio de usucapião, mesmo sendo um bem dominical.",
      "O poder público municipal não poderá alienar a área em questão, dado que todos os bens públicos são inalienáveis.",
      "O bem será classificado como de uso especial, caso haja a reintegração de posse e o município decida construir uma grande praça no local anteriormente ocupado pela família."
    ],
    "certa": 1,
    "porque": "Imóveis públicos não são adquiridos por usucapião, ainda que sejam bens dominicais ocupados por mais de trinta anos (CF/88 · Art. 183).",
    "origem": "real",
    "fonte": "FGV · OAB 24º Exame · Questão 30"
  },
  {
    "id": "real-fgv-oab24-q35",
    "leiId": "codigo-civil",
    "numero": "121",
    "ref": "CC · Art. 121",
    "area": "Civil",
    "q": "Eduardo comprometeu-se a transferir para Daniela um imóvel que possui no litoral, mas uma cláusula especial no contrato previa que a transferência somente ocorreria caso a cidade em que o imóvel se localiza viesse a sediar, nos próximos dez anos, um campeonato mundial de surfe. Depois de realizado o negócio, todavia, o advento de nova legislação ambiental impôs regras impeditivas para a realização do campeonato naquele local. Sobre a incidência de tais regras, assinale a afirmativa correta.",
    "alts": [
      "Daniela tem direito adquirido à aquisição do imóvel, pois a cláusula especial configura um termo.",
      "Prevista uma condição na cláusula especial, Daniela tem direito adquirido à aquisição do imóvel.",
      "Há mera expectativa de direito à aquisição do imóvel por parte de Daniela, pois a cláusula especial tem natureza jurídica de termo.",
      "Daniela tem somente expectativa de direito à aquisição do imóvel, uma vez que há uma condição na cláusula especial."
    ],
    "certa": 3,
    "porque": "A transferência dependente de evento futuro e incerto está sujeita a condição, gerando mera expectativa de direito enquanto não implementada (CC · Art. 121).",
    "origem": "real",
    "fonte": "FGV · OAB 24º Exame · Questão 35"
  },
  {
    "id": "real-fgv-oab24-q36",
    "leiId": "inquilinato",
    "numero": "33",
    "ref": "Lei do Inquilinato · Art. 33",
    "area": "Civil",
    "q": "Caio, locador, celebrou com Marcos, locatário, contrato de locação predial urbana pelo período de 30 meses, sendo o instrumento averbado junto à matrícula do imóvel no RGI. Contudo, após seis meses do início da vigência do contrato, Caio resolveu se mudar para Portugal e colocou o bem à venda, anunciando-o no jornal pelo valor de R$ 500.000,00. Marcos tomou conhecimento do fato pelo anúncio e entrou em contato por telefone com Caio, afirmando estar interessado na aquisição do bem e que estaria disposto a pagar o preço anunciado. Caio, porém, disse que a venda do bem imóvel já tinha sido realizada pelo mesmo preço a Alexandre. Além disso, o adquirente do bem, Alexandre, iria denunciar o contrato de locação e Marcos teria que desocupar o imóvel em 90 dias. Acerca dos fatos narrados, assinale a afirmativa correta.",
    "alts": [
      "Marcos, tendo sido preterido na alienação do bem, poderá depositar o preço pago e as demais despesas do ato e haver para si a propriedade do imóvel.",
      "Marcos não tem direito de preferência na aquisição do imóvel, pois a locação é por prazo determinado.",
      "Marcos somente poderia exercer direito de preferência na aquisição do imóvel se fizesse oferta superior à de Alexandre.",
      "Marcos, tendo sido preterido na alienação do bem, poderá reclamar de Alexandre, adquirente, perdas e danos, e poderá permanecer no imóvel durante toda a vigência do contrato, mesmo se Alexandre denunciar o contrato de locação."
    ],
    "certa": 0,
    "porque": "Preterido no direito de preferência, o locatário pode depositar o preço e despesas e haver para si o imóvel, se o contrato estava averbado na matrícula (Lei do Inquilinato · Art. 33).",
    "origem": "real",
    "fonte": "FGV · OAB 24º Exame · Questão 36"
  },
  {
    "id": "real-fgv-oab24-q37",
    "leiId": "codigo-civil",
    "numero": "1213",
    "ref": "CC · Art. 1.213",
    "area": "Civil",
    "q": "Laurentino constituiu servidão de vista no registro competente, em favor de Januário, assumindo o compromisso de não realizar qualquer ato ou construção que embarace a paisagem de que Januário desfruta em sua janela. Após o falecimento de Laurentino, seu filho Lucrécio decide construir mais dois pavimentos na casa para ali passar a habitar com sua esposa. Diante do exposto, assinale a afirmativa correta.",
    "alts": [
      "Januário não pode ajuizar uma ação possessória, eis que a servidão é não aparente.",
      "Diante do falecimento de Laurentino, a servidão que havia sido instituída automaticamente se extinguiu.",
      "A servidão de vista pode ser considerada aparente quando houver algum tipo de aviso sobre sua existência.",
      "Januário pode ajuizar uma ação possessória, provando a existência da servidão com base no título."
    ],
    "certa": 3,
    "porque": "A servidão não aparente de vista, constituída por título registrado, pode ser defendida por ação possessória provando-se o título (CC · Art. 1.213).",
    "origem": "real",
    "fonte": "FGV · OAB 24º Exame · Questão 37"
  },
  {
    "id": "real-fgv-oab24-q38",
    "leiId": "codigo-civil",
    "numero": "1238",
    "ref": "CC · Art. 1.238",
    "area": "Civil",
    "q": "Quincas adentra terreno vazio e, de forma pública, passa a construir ali a sua moradia. Após o exercício ininterrupto da posse por 17 (dezessete) anos, pleiteia judicialmente o reconhecimento da propriedade do bem pela usucapião. Durante o processo, constatou-se que o imóvel estava hipotecado em favor de Jovelino, para o pagamento de numerários devidos por Adib, proprietário do imóvel. Com base nos fatos apresentados, assinale a afirmativa correta.",
    "alts": [
      "A hipoteca existente em benefício de Jovelino prevalece sobre eventual direito de Quincas, tendo em vista o princípio da prioridade no registro.",
      "A hipoteca é um impeditivo para o reconhecimento da usucapião, tendo em vista a função social do crédito garantido.",
      "Como a usucapião é modo originário de aquisição da propriedade, a hipoteca não é capaz de impedir a sua consumação.",
      "Quincas pode adquirir, pela usucapião, o imóvel em questão, porém ficará com o ônus de quitar o débito que a hipoteca garantia."
    ],
    "certa": 2,
    "porque": "A usucapião extraordinária é modo originário de aquisição da propriedade e não é impedida por hipoteca anterior sobre o imóvel (CC · Art. 1.238).",
    "origem": "real",
    "fonte": "FGV · OAB 24º Exame · Questão 38"
  },
  {
    "id": "real-fgv-oab24-q39",
    "leiId": "codigo-civil",
    "numero": "1840",
    "ref": "CC · Art. 1.840",
    "area": "Civil",
    "q": "Lúcia, sem ascendentes e sem descendentes, faleceu solteira e não deixou testamento. O pai de Lúcia tinha dois irmãos, que tiveram, cada qual, dois filhos, sendo, portanto, primos dela. Quando do falecimento de Lúcia, seus tios já haviam morrido. Ela deixou ainda um sobrinho, filho de seu único irmão, que também falecera antes dela. Sobre a sucessão de Lúcia, de acordo com os fatos narrados, assinale a afirmativa correta.",
    "alts": [
      "O sobrinho concorre com o tio na sucessão de Lúcia, partilhando-se por cabeça.",
      "O sobrinho representará seu pai, pré-morto, na sucessão de Lúcia.",
      "O filho do tio pré-morto será chamado à sucessão por direito de representação.",
      "O sobrinho é o único herdeiro chamado à sucessão e herda por direito próprio."
    ],
    "certa": 3,
    "porque": "Na linha colateral, o sobrinho, parente em terceiro grau, herda por direito próprio e exclui os primos, parentes em quarto grau (CC · Art. 1.840).",
    "origem": "real",
    "fonte": "FGV · OAB 24º Exame · Questão 39"
  },
  {
    "id": "real-fgv-oab24-q40",
    "leiId": "codigo-civil",
    "numero": "1696",
    "ref": "CC · Art. 1.696",
    "area": "Civil",
    "q": "João e Carla foram casados por cinco anos, mas, com o passar dos anos, o casamento se desgastou e eles se divorciaram. As três filhas do casal, menores impúberes, ficaram sob a guarda exclusiva da mãe, que trabalha em uma escola como professora, mas que está com os salários atrasados há quatro meses, sem previsão de recebimento. João vinha contribuindo para o sustento das crianças, mas, estranhamente, deixou de fazê-lo no último mês. Carla, ao procurá-lo, foi informada pelos pais de João que ele sofreu um atropelamento e está em estado grave na UTI do Hospital Boa Sorte. Como João é autônomo, não pode contribuir, justificadamente, com o sustento das filhas. Sobre a possibilidade de os avós participarem do sustento das crianças, assinale a afirmativa correta.",
    "alts": [
      "Em razão do divórcio, os sogros de Carla são ex-sogros, não são mais parentes, não podendo ser compelidos judicialmente a contribuir com o pagamento de alimentos para o sustento das netas.",
      "As filhas podem requerer alimentos avoengos, se comprovada a impossibilidade de Carla e de João garantirem o sustento das filhas.",
      "Os alimentos avoengos não podem ser requeridos, porque os avós só podem ser réus em ação de alimentos no caso de falecimento dos responsáveis pelo sustento das filhas.",
      "Carla não pode representar as filhas em ação de alimentos avoengos, porque apenas os genitores são responsáveis pelo sustento dos filhos."
    ],
    "certa": 1,
    "porque": "Comprovada a impossibilidade dos pais de sustentar as filhas, os alimentos podem ser requeridos aos avós, parentes de grau imediato (CC · Art. 1.696).",
    "origem": "real",
    "fonte": "FGV · OAB 24º Exame · Questão 40"
  },
  {
    "id": "real-fgv-oab24-q41",
    "leiId": "codigo-civil",
    "numero": "279",
    "ref": "CC · Art. 279",
    "area": "Civil",
    "q": "André, Mariana e Renata pegaram um automóvel emprestado com Flávio, comprometendo-se solidariamente a devolvê-lo em quinze dias. Ocorre que Renata, dirigindo acima do limite de velocidade, causou um acidente que levou à destruição total do veículo. Assinale a opção que apresenta os direitos que Flávio tem diante dos três.",
    "alts": [
      "Pode exigir, de qualquer dos três, o equivalente pecuniário do carro, mais perdas e danos.",
      "Pode exigir, de qualquer dos três, o equivalente pecuniário do carro, mas só pode exigir perdas e danos de Renata.",
      "Pode exigir, de cada um dos três, um terço do equivalente pecuniário do carro e das perdas e danos.",
      "Pode exigir, de cada um dos três, um terço do equivalente pecuniário do carro, mas só pode exigir perdas e danos de Renata."
    ],
    "certa": 1,
    "porque": "Perecindo a coisa por culpa de um devedor solidário, todos respondem pelo equivalente pecuniário, mas perdas e danos só são exigíveis do culpado (CC · Art. 279).",
    "origem": "real",
    "fonte": "FGV · OAB 24º Exame · Questão 41"
  },
  {
    "id": "real-fgv-oab24-q42",
    "leiId": "constituicao-federal",
    "numero": "5",
    "ref": "CF/88 · Art. 5º",
    "area": "Constitucional",
    "q": "Maria, aluna do 9º ano do Ensino Fundamental de uma escola que não adota a obrigatoriedade do uso de uniforme, frequenta regularmente culto religioso afro-brasileiro com seus pais. Após retornar das férias escolares, a aluna passou a ir às aulas com um lenço branco enrolado na cabeça, afirmando que necessitava permanecer coberta por 30 dias. As alunas Fernanda e Patrícia, incomodadas com a situação, procuraram a direção da escola para reclamar da vestimenta da aluna. O diretor da escola entrou em contato com o advogado do estabelecimento de ensino, a fim de obter subsídios para a sua decisão. A partir do caso narrado, assinale a opção que apresenta a orientação que você, como advogado da escola, daria ao diretor.",
    "alts": [
      "Proibir o acesso da aluna à escola.",
      "Marcar uma reunião com os pais da aluna Maria, a fim de compeli-los a descobrir a cabeça da filha.",
      "Permitir o acesso regular da aluna.",
      "Proibir o acesso das três alunas."
    ],
    "certa": 2,
    "porque": "A liberdade de consciência e de crença e o livre exercício dos cultos religiosos asseguram à aluna frequentar a escola com lenço de sua religião (CF/88 · Art. 5º).",
    "origem": "real",
    "fonte": "FGV · OAB 24º Exame · Questão 42"
  },
  {
    "id": "real-fgv-oab24-q43",
    "leiId": "eca",
    "numero": "51",
    "ref": "ECA · Art. 51",
    "area": "Infância",
    "q": "Os irmãos órfãos João, com 8 anos de idade, e Caio, com 5 anos de idade, crescem juntos em entidade de acolhimento institucional, aguardando colocação em família substituta. Não existem pretendentes domiciliados no Brasil interessados na adoção dos irmãos de forma conjunta, apenas separados. Existem famílias estrangeiras com interesse na adoção de crianças com o perfil dos irmãos e uma família de brasileiros domiciliados na Itália, sendo esta a última inscrita no cadastro. Considerando o direito à convivência familiar e comunitária de toda criança e de todo adolescente, assinale a opção que apresenta a solução que atende aos interesses dos irmãos.",
    "alts": [
      "Adoção nacional pela família brasileira domiciliada na Itália.",
      "Adoção internacional pela família estrangeira.",
      "Adoção nacional por famílias domiciliadas no Brasil, ainda que separados.",
      "Adoção internacional pela família brasileira domiciliada na Itália"
    ],
    "certa": 3,
    "porque": "Na adoção internacional, brasileiros domiciliados no exterior têm preferência sobre estrangeiros, preservando-se a adoção conjunta dos irmãos (ECA · Art. 51).",
    "origem": "real",
    "fonte": "FGV · OAB 24º Exame · Questão 43"
  },
  {
    "id": "real-fgv-oab24-q44",
    "leiId": "cdc",
    "numero": "6",
    "ref": "CDC · Art. 6º",
    "area": "Consumidor",
    "q": "Os arquitetos Everton e Joana adquiriram pacote de viagens para passar a lua de mel na Europa, primeira viagem internacional do casal. Ocorre que o trajeto do voo previa conexão em um país que exigia visto de trânsito, tendo havido impedimento do embarque dos noivos, ainda no Brasil, por não terem o visto exigido. O casal questionou a agência de turismo por não ter dado qualquer explicação prévia nesse sentido, e a fornecedora informou que não se responsabilizava pela informação de necessidade de visto para a realização da viagem. Diante do caso apresentado, assinale a afirmativa correta.",
    "alts": [
      "Cabe ação de reparação por danos extrapatrimoniais, em razão da insuficiência de informação clara e precisa, que deveria ter sido prestada pela agência de turismo, no tocante à necessidade de visto de trânsito para a conexão internacional prevista no trajeto.",
      "Não houve danos materiais a serem ressarcidos, já que os consumidores sequer embarcaram, situação muito diferente de terem de retornar, às próprias expensas, diretamente do país de conexão, interrompendo a viagem durante o percurso.",
      "Não ocorreram danos extrapatrimoniais por se tratar de pessoas que tinham capacidade de leitura e compreensão do contrato, sendo culpa exclusiva das próprias vítimas a interrupção da viagem por desconhecerem a necessidade de visto de trânsito para realizarem a conexão internacional.",
      "Houve culpa exclusiva da empresa aérea que emitiu os bilhetes de viagem, não podendo a agência de viagem ser culpabilizada, por ser o comerciante responsável subsidiariamente e não responder diretamente pelo fato do serviço."
    ],
    "certa": 0,
    "porque": "A agência de turismo deve prestar informação adequada e clara sobre visto de trânsito necessário, respondendo por danos extrapatrimoniais pela omissão (CDC · Art. 6º).",
    "origem": "real",
    "fonte": "FGV · OAB 24º Exame · Questão 44"
  },
  {
    "id": "real-fgv-oab24-q45",
    "leiId": "cdc",
    "numero": "18",
    "ref": "CDC · Art. 18",
    "area": "Consumidor",
    "q": "Osvaldo adquiriu um veículo zero quilômetro e, ao chegar a casa, verificou que, no painel do veículo, foi acionada a indicação de problema no nível de óleo. Ao abrir o capô, constatou sujeira de óleo em toda a área. Osvaldo voltou imediatamente à concessionária, que realizou uma rigorosa avaliação do veículo e constatou que havia uma rachadura na estrutura do motor, que, por isso, deveria ser trocado. Oswaldo solicitou um novo veículo, aduzindo que optou pela aquisição de um zero quilômetro por buscar um carro que tivesse toda a sua estrutura “de fábrica”. A concessionária se negou a efetuar a troca ou devolver o dinheiro, alegando que isso não descaracterizaria o veículo como novo e que o custo financeiro de faturamento e outras medidas administrativas eram altas, não justificando, por aquele motivo, o desfazimento do negócio. No mesmo dia, Osvaldo procura você, como advogado, para orientá-lo. Assinale a opção que apresenta a orientação dada.",
    "alts": [
      "Cuida-se de vício do produto, e a concessionária dispõe de até trinta dias para providenciar o reparo, fase que, ordinariamente, deve preceder o direito do consumidor de pleitear a troca do veículo.",
      "Trata-se de fato do produto, e o consumidor sempre pode exigir a imediata restituição da quantia paga, sem prejuízo de pleitear perdas e danos em juízo.",
      "Há evidente vício do produto, sendo subsidiária a responsabilidade da concessionária, devendo o consumidor ajuizar a ação de indenização por danos materiais em face do fabricante.",
      "Trata-se de fato do produto, e o consumidor não tem interesse de agir, pois está no curso do prazo para o fornecedor sanar o defeito."
    ],
    "certa": 0,
    "porque": "Rachadura no motor de veículo zero quilômetro é vício do produto; o fornecedor tem até trinta dias para saná-lo antes da troca ou restituição (CDC · Art. 18).",
    "origem": "real",
    "fonte": "FGV · OAB 24º Exame · Questão 45"
  },
  {
    "id": "real-fgv-oab24-q46",
    "leiId": "codigo-civil",
    "numero": "1052",
    "ref": "CC · Art. 1.052",
    "area": "Empresarial",
    "q": "Miguel e Paulo pretendem constituir uma sociedade do tipo limitada porque não pretendem responder subsidiariamente pelas obrigações sociais. Na consulta a um advogado previamente à elaboração do contrato, foram informados de que, nesse tipo societário, todos os sócios respondem",
    "alts": [
      "solidariamente pela integralização do capital social.",
      "até o valor da quota de cada um, sem solidariedade entre si e em relação à sociedade.",
      "até o valor da quota de cada um, após cinco anos da data do arquivamento do contrato.",
      "solidariamente pelas obrigações sociais."
    ],
    "certa": 0,
    "porque": "Na sociedade limitada, cada sócio responde pelo valor de suas quotas, mas todos respondem solidariamente pela integralização do capital social (CC · Art. 1.052).",
    "origem": "real",
    "fonte": "FGV · OAB 24º Exame · Questão 46"
  },
  {
    "id": "real-fgv-oab24-q49",
    "leiId": "falencias",
    "numero": "48",
    "ref": "Lei 11.101/2005 · Art. 48",
    "area": "Empresarial",
    "q": "A sociedade empresária Pará de Minas Veículos Ltda. pretende requerer sua recuperação judicial. Ao analisar a minuta de petição inicial, o gerente administrativo listou os impedimentos ao pedido de recuperação. Assinale a opção que apresenta um desses impedimentos.",
    "alts": [
      "O devedor ter, há menos de 5 (cinco) anos, obtido concessão de recuperação judicial.",
      "O devedor possuir ativo que não corresponda a, pelo menos, 50% (cinquenta por cento) do passivo quirografário.",
      "O devedor deixar de requerer sua autofalência nos 30 (trinta) dias seguintes ao vencimento de qualquer obrigação líquida.",
      "A sociedade ter como administrador pessoa condenada por crime contra o patrimônio ou contra a fé pública."
    ],
    "certa": 0,
    "porque": "Não pode requerer recuperação judicial o devedor que, há menos de cinco anos, obteve concessão de recuperação judicial (Lei 11.101/2005 · Art. 48).",
    "origem": "real",
    "fonte": "FGV · OAB 24º Exame · Questão 49"
  },
  {
    "id": "real-fgv-oab24-q50",
    "leiId": "falencias",
    "numero": "130",
    "ref": "Lei 11.101/2005 · Art. 130",
    "area": "Empresarial",
    "q": "O empresário individual Ives Diniz, em conluio com seus dois primos, realizou empréstimos simulados a fim de obter crédito para si; por esse e outros motivos, foi decretada sua falência. No curso do processo falimentar, o administrador judicial verificou a prática de outros atos praticados pelo devedor e seus primos, antes da falência; entre eles, a transferência de bens do estabelecimento a terceiros lastreados em pagamentos de dívidas fictícias, com nítido prejuízo à massa. De acordo com o enunciado e as disposições da Lei de Falência e Recuperação de Empresas, o advogado contratado pelo administrador judicial para defender os direitos e interesses da massa deverá",
    "alts": [
      "requerer, no juízo da falência, a instauração do incidente de desconsideração da personalidade jurídica.",
      "ajuizar ação revocatória em nome da massa falida no juízo da falência.",
      "ajuizar ação pauliana em nome do administrador judicial no juízo cível.",
      "requerer, no juízo da falência, o sequestro dos bens dos primos do empresário como medida antecedente à ação de responsabilidade civil."
    ],
    "certa": 1,
    "porque": "Atos praticados com intenção de prejudicar credores, como transferência por dívidas fictícias, são revogáveis por ação revocatória em nome da massa falida (Lei 11.101/2005 · Art. 130).",
    "origem": "real",
    "fonte": "FGV · OAB 24º Exame · Questão 50"
  },
  {
    "id": "real-fgv-oab24-q51",
    "leiId": "cpc",
    "numero": "334",
    "ref": "CPC · Art. 334",
    "area": "Processo",
    "q": "Leilane, autora da ação de indenização por danos morais, proposta em face de Carlindo na 5ª Vara Cível da comarca da capital, informou, em sua petição inicial, que não possuía interesse na audiência de conciliação prevista no Art. 334 do CPC/15. Mesmo assim, o magistrado marcou a audiência de conciliação e ordenou a citação do réu. O réu, regularmente citado, manifestou interesse na realização da referida audiência, na qual apenas o réu compareceu. O juiz, então, aplicou à autora a multa de 2% sobre o valor da causa. Sobre o procedimento do magistrado, a partir do caso apresentado, assinale a afirmativa correta.",
    "alts": [
      "O magistrado não deveria ter marcado a audiência de conciliação, já que a autora informou, em sua petição inicial, que não possuía interesse.",
      "O magistrado agiu corretamente, tendo em vista que a conduta da autora se caracteriza como um ato atentatório à dignidade da justiça.",
      "O magistrado deveria ter declarado o processo extinto sem resolução do mérito, e a multa não possui fundamento legal.",
      "A manifestação de interesse do réu na realização da referida audiência pode ser feita em até 72 horas antes da sua realização."
    ],
    "certa": 1,
    "porque": "A audiência de conciliação só não se realiza se ambas as partes manifestarem desinteresse; o não comparecimento injustificado é ato atentatório à dignidade da justiça, punido com multa (CPC · Art. 334).",
    "origem": "real",
    "fonte": "FGV · OAB 24º Exame · Questão 51"
  },
  {
    "id": "real-fgv-oab24-q52",
    "leiId": "cpc",
    "numero": "1030",
    "ref": "CPC · Art. 1.030",
    "area": "Processo",
    "q": "O advogado Jonas interpôs Recurso Especial contra acórdão do Tribunal de Justiça do Estado X. Ocorre que, no corrente ano, a Vice-Presidência/Presidência do referido Tribunal negou seguimento ao recurso interposto, afirmando que o acórdão recorrido se encontra no mesmo sentido de precedente do STJ, julgado sob o rito dos recursos repetitivos. Nessa hipótese, caso deseje impugnar a referida decisão, o advogado deverá interpor",
    "alts": [
      "Agravo de Instrumento, direcionado ao Ministro Presidente do STJ.",
      "Agravo em Recurso Especial, direcionado ao Ministro Presidente do STJ.",
      "Agravo em Recurso Especial, direcionado ao Vice-Presidente do Tribunal de Justiça do Estado X.",
      "Agravo Interno, direcionado ao órgão colegiado competente para revisar as decisões do Presidente/Vice-Presidente do Tribunal de Justiça."
    ],
    "certa": 3,
    "porque": "Contra decisão do presidente ou vice-presidente do tribunal que nega seguimento a recurso especial em conformidade com repetitivo cabe agravo interno (CPC · Art. 1.030).",
    "origem": "real",
    "fonte": "FGV · OAB 24º Exame · Questão 52"
  },
  {
    "id": "real-fgv-oab24-q53",
    "leiId": "cpc",
    "numero": "303",
    "ref": "CPC · Art. 303",
    "area": "Processo",
    "q": "O Sr. João, pessoa idosa e beneficiária de plano de saúde individual da sociedade “ABC Saúde Ltda.”, começa a sentir fortes dores no peito durante a madrugada e, socorrido por seus familiares, é encaminhado para a unidade hospitalar mais próxima. O médico responsável pelo atendimento inicial constata um quadro clínico grave, com risco de morte, sendo necessário o imediato encaminhamento do Sr. João para a Unidade de Terapia Intensiva (UTI) do hospital. Ao ser contatado, o plano de saúde informa que não autoriza a internação, uma vez que o Sr. João ainda não havia cumprido o período de carência exigido em contrato. Imediatamente, um dos filhos do Sr. João, advogado, elabora a ação cabível e recorre ao plantão judicial do Tribunal de Justiça do estado em que reside. A partir do caso narrado, assinale a alternativa correta.",
    "alts": [
      "A tutela de urgência a ser requerida deve ser deferida, tendo em vista os princípios da cooperação e da não surpresa que regem a codificação processual vigente, após a prévia oitiva do representante legal do plano de saúde “ABC Saúde Ltda.”, no prazo de 5 (cinco) dias úteis.",
      "Uma vez demonstrado o perigo de dano ou de risco ao resultado útil do processo, o magistrado poderá conceder tutela de evidência em favor do Sr. João, autorizando sua internação provisória na Unidade de Terapia Intensiva do hospital.",
      "Diante da urgência do caso, contemporânea à propositura da ação, a petição inicial redigida poderia limitar-se ao requerimento da tutela antecipada e à indicação do pedido final. Concedida a tutela antecipada, o autor deverá aditar a petição inicial em 15 (quinze) dias ou em outro prazo maior que o juiz fixar.",
      "Concedida a tutela provisória requerida em favor do Sr. João, ela conserva sua eficácia na pendência do processo, apenas podendo vir a ser revogada ou modificada com a prolação da sentença definitiva de mérito."
    ],
    "certa": 2,
    "porque": "Na tutela antecipada antecedente, a petição inicial pode limitar-se ao requerimento da tutela e indicação do pedido final, com aditamento posterior em quinze dias ou prazo maior fixado pelo juiz (CPC · Art. 303).",
    "origem": "real",
    "fonte": "FGV · OAB 24º Exame · Questão 53"
  },
  {
    "id": "real-fgv-oab24-q54",
    "leiId": "cpc",
    "numero": "496",
    "ref": "CPC · Art. 496",
    "area": "Processo",
    "q": "Maria dirigia seu carro em direção ao trabalho, quando se envolveu em acidente com um veículo do Município de São Paulo, afetado à Secretaria de Saúde. Em razão da gravidade do acidente, Maria permaneceu 06 (seis) meses internada, sendo necessária a realização de 03 (três) cirurgias. Quinze dias após a alta médica, a vítima ingressou com ação de reparação por danos morais e materiais em face do ente público. Na sentença, os pedidos foram julgados procedentes, com condenação do ente público ao pagamento de 200 (duzentos) salários mínimos, não tendo a ré interposto recurso. Diante de tais considerações, assinale a afirmativa correta.",
    "alts": [
      "Ainda que o Município de São Paulo não interponha qualquer recurso, a sentença está sujeita à remessa necessária, pois a condenação é superior a 100 (cem) salários mínimos, limite aplicável ao caso, o que impede o cumprimento de sentença pelo advogado da autora.",
      "A sentença está sujeita à remessa necessária em qualquer condenação que envolva a Fazenda Pública.",
      "A sentença não está sujeita à remessa necessária, porquanto a sentença condenatória é ilíquida. Maria poderá, assim, propor a execução contra a Fazenda Pública tão logo a sentença transite em julgado.",
      "A sentença não está sujeita à remessa necessária, pois a condenação é inferior a 500 (quinhentos) salários mínimos, limite aplicável ao caso. Após o trânsito em julgado, Maria poderá promover o cumprimento de sentença em face do Município de São Paulo."
    ],
    "certa": 3,
    "porque": "Sentença contra Município capital só se sujeita a remessa necessária se a condenação superar 500 salários mínimos (CPC · Art. 496).",
    "origem": "real",
    "fonte": "FGV · OAB 24º Exame · Questão 54"
  },
  {
    "id": "real-fgv-oab24-q55",
    "leiId": "juizados",
    "numero": "50",
    "ref": "Lei 9.099/1995 · Art. 50",
    "area": "Processo",
    "q": "Arthur ajuizou ação perante o Juizado Especial Cível da Comarca do Rio de Janeiro, com o objetivo de obter reparação por danos materiais, em razão de falha na prestação de serviços pela sociedade empresária Consultex. A sentença de improcedência dos pedidos iniciais foi publicada, mas não apreciou juridicamente um argumento relevante suscitado na inicial, desconsiderando, em sua fundamentação, importante prova do nexo de causalidade. Arthur pretende opor embargos de declaração para ver sanada tal omissão. Diante de tal cenário, assinale a afirmativa correta.",
    "alts": [
      "Arthur poderá opor embargos de declaração, suspendendo o prazo para interposição de recurso para a Turma Recursal.",
      "Os embargos não interrompem ou suspendem o prazo para interposição de recurso para a Turma Recursal, de modo que Arthur deverá optar entre os embargos ou o recurso, sob pena de preclusão.",
      "Eventuais embargos de declaração interpostos por Arthur interromperão o prazo para interposição de recurso para a Turma Recursal.",
      "Arthur não deverá interpor embargos de declaração pois estes não são cabíveis no âmbito de Juizados Especiais."
    ],
    "certa": 2,
    "porque": "Nos Juizados Especiais, os embargos de declaração interrompem o prazo para interposição de recurso (Lei 9.099/1995 · Art. 50).",
    "origem": "real",
    "fonte": "FGV · OAB 24º Exame · Questão 55"
  },
  {
    "id": "real-fgv-oab24-q56",
    "leiId": "cpc",
    "numero": "125",
    "ref": "CPC · Art. 125",
    "area": "Processo",
    "q": "Marcos se envolveu em um acidente, abalroando a motocicleta de Bruno, em razão de não ter visto que a pista estava interditada. Bruno ajuizou, em face de Marcos, ação de indenização por danos materiais, visando receber os valores necessários ao conserto de sua motocicleta. Marcos, ao receber a citação da ação, entendeu que a responsabilidade de pagamento era da Seguradora Confiança, em virtude de contrato de seguro que havia pactuado para seu veículo, antes do acidente. Diante de tal situação, assinale a afirmativa correta.",
    "alts": [
      "Marcos pode promover oposição em face de Bruno e da seguradora.",
      "Marcos pode promover denunciação da lide à seguradora.",
      "Marcos pode pedir a instauração de incidente de desconsideração da personalidade jurídica em face da seguradora.",
      "Marcos pode promover o chamamento ao processo da seguradora."
    ],
    "certa": 1,
    "porque": "O réu pode promover denunciação da lide à seguradora obrigada, por lei ou contrato, a indenizá-lo em ação regressiva (CPC · Art. 125).",
    "origem": "real",
    "fonte": "FGV · OAB 24º Exame · Questão 56"
  },
  {
    "id": "real-fgv-oab24-q57",
    "leiId": "cpc",
    "numero": "515",
    "ref": "CPC · Art. 515",
    "area": "Processo",
    "q": "O Supermercado “X” firmou contrato com a pessoa jurídica “Excelência” – sociedade empresária de renome - para que esta lhe prestasse assessoria estratégica e planejamento empresarial no processo de expansão de suas unidades por todo o país. Diante da discussão quanto ao cumprimento da prestação acordada, uma vez que o supermercado entendeu que o serviço fora prestado de forma deficiente, as partes se socorreram da arbitragem, em razão de expressa previsão do meio de solução de conflitos trazida no contrato. Na arbitragem, restou decidido que assistia razão ao supermercado, sendo a sociedade empresária “Excelência” condenada ao pagamento de indenização, além de multa de 30%. Considerando o exposto, assinale a afirmativa correta.",
    "alts": [
      "Por se tratar de um título executivo extrajudicial, deve ser instaurado um processo de execução.",
      "Por se tratar de um título executivo judicial, será promovido segundo as regras do cumprimento de sentença.",
      "A sentença arbitral só poderá ser executada junto ao Poder Judiciário após ser confirmada em processo de conhecimento, quando adquire força de título executivo judicial.",
      "A sentença arbitral será executada segundo as regras do cumprimento de sentença, tendo em vista seu caráter de título executivo extrajudicial."
    ],
    "certa": 1,
    "porque": "A sentença arbitral é título executivo judicial e seu cumprimento segue as regras do cumprimento de sentença (CPC · Art. 515).",
    "origem": "real",
    "fonte": "FGV · OAB 24º Exame · Questão 57"
  },
  {
    "id": "real-fgv-oab24-q58",
    "leiId": "codigo-penal",
    "numero": "44",
    "ref": "CP · Art. 44",
    "area": "Penal",
    "q": "Cássio foi denunciado pela prática de um crime de dano qualificado, por ter atingido bem municipal (Art. 163, parágrafo único, inciso III, do CP – pena: detenção de 6 meses a 3 anos e multa), merecendo destaque que, em sua Folha de Antecedentes Criminais, consta uma única condenação anterior, definitiva, oriunda de sentença publicada 4 anos antes, pela prática do crime de lesão corporal culposa praticada na direção de veículo automotor. Ao final da instrução, Cássio confessa integralmente os fatos, dizendo estar arrependido e esclarecendo que “perdeu a cabeça” no momento do crime, sendo certo que está trabalhando e tem 03 filhos com menos de 10 anos de idade que são por ele sustentados. Apenas com base nas informações constantes, o(a) advogado(a) de Cássio poderá pleitear, de acordo com as previsões do Código Penal, em sede de alegações finais,",
    "alts": [
      "o reconhecimento do perdão judicial.",
      "o reconhecimento da atenuante da confissão, mas nunca sua compensação com a reincidência.",
      "a substituição da pena privativa de liberdade por restritiva de direitos, apesar de o agente ser reincidente.",
      "o afastamento da agravante da reincidência, já que o crime pretérito foi praticado em sua modalidade culposa, e não dolosa."
    ],
    "certa": 2,
    "porque": "A substituição por restritiva de direitos pode ser concedida a reincidente não específico se a medida for socialmente recomendável (CP · Art. 44).",
    "origem": "real",
    "fonte": "FGV · OAB 24º Exame · Questão 58"
  },
  {
    "id": "real-fgv-oab24-q60",
    "leiId": "juizados",
    "numero": "89",
    "ref": "Lei 9.099/1995 · Art. 89",
    "area": "Penal",
    "q": "Bárbara, nascida em 23 de janeiro de 1999, no dia 15 de janeiro de 2017, decide sequestrar Felipe, por dez dias, para puni-lo pelo fim do relacionamento amoroso. No dia 16 de janeiro de 2017, efetivamente restringe a liberdade do ex-namorado, trancando-o em uma casa e mantendo consigo a única chave do imóvel. Nove dias após a restrição da liberdade, a polícia toma conhecimento dos fatos e consegue libertar Felipe, não tendo, assim, se realizado, em razão de circunstâncias alheias, a restrição da liberdade por dez dias pretendida por Bárbara. Considerando que, no dia 23 de janeiro de 2017, entrou em vigor nova lei, mais gravosa, alterando a sanção penal prevista para o delito de sequestro simples, passando a pena a ser de 01 a 05 anos de reclusão e não mais de 01 a 03 anos, o Ministério Público ofereceu denúncia em face de Bárbara, imputando-lhe a prática do crime do Art. 148 do Código Penal (Sequestro e Cárcere Privado), na forma da legislação mais recente, ou seja, aplicando-se, em caso de condenação, pena de 01 a 05 anos de reclusão. Diante da situação hipotética narrada, é correto afirmar que o advogado de Bárbara, de acordo com a jurisprudência do Supremo Tribunal Federal, deverá pleitear",
    "alts": [
      "a aplicação do instituto da suspensão condicional do processo.",
      "a aplicação da lei anterior mais benéfica, ou seja, a aplicação da pena entre o patamar de 01 a 03 anos de reclusão.",
      "o reconhecimento da inimputabilidade da acusada, em razão da idade.",
      "o reconhecimento do crime em sua modalidade tentada."
    ],
    "certa": 0,
    "porque": "Com pena mínima de um ano para o sequestro simples, é cabível a suspensão condicional do processo, preenchidos os requisitos legais (Lei 9.099/1995 · Art. 89).",
    "origem": "real",
    "fonte": "FGV · OAB 24º Exame · Questão 60"
  },
  {
    "id": "real-fgv-oab24-q61",
    "leiId": "codigo-penal",
    "numero": "16",
    "ref": "CP · Art. 16",
    "area": "Penal",
    "q": "Decidido a praticar crime de furto na residência de um vizinho, João procura o chaveiro Pablo e informa do seu desejo, pedindo que fizesse uma chave que possibilitasse o ingresso na residência, no que foi atendido. No dia do fato, considerando que a porta já estava aberta, João ingressa na residência sem utilizar a chave que lhe fora entregue por Pablo, e subtrai uma TV. Chegando em casa, narra o fato para sua esposa, que o convence a devolver o aparelho subtraído. No dia seguinte, João atende à sugestão da esposa e devolve o bem para a vítima, narrando todo o ocorrido ao lesado, que, por sua vez, comparece à delegacia e promove o registro próprio. Considerando o fato narrado, na condição de advogado(a), sob o ponto de vista técnico, deverá ser esclarecido aos familiares de Pablo e João que",
    "alts": [
      "nenhum deles responderá pelo crime, tendo em vista que houve arrependimento eficaz por parte de João e, como causa de excludente da tipicidade, estende-se a Pablo.",
      "ambos deverão responder pelo crime de furto qualificado, aplicando-se a redução de pena apenas a João, em razão do arrependimento posterior.",
      "ambos deverão responder pelo crime de furto qualificado, aplicando-se a redução de pena para os dois, em razão do arrependimento posterior, tendo em vista que se trata de circunstância objetiva.",
      "João deverá responder pelo crime de furto simples, com causa de diminuição do arrependimento posterior, enquanto Pablo não responderá pelo crime contra o patrimônio."
    ],
    "certa": 3,
    "porque": "João responde por furto simples com arrependimento posterior pela devolução voluntária antes do recebimento da denúncia; Pablo, cuja chave não foi usada, não concorreu eficazmente para o crime (CP · Art. 16).",
    "origem": "real",
    "fonte": "FGV · OAB 24º Exame · Questão 61"
  },
  {
    "id": "real-fgv-oab24-q62",
    "leiId": "codigo-penal",
    "numero": "115",
    "ref": "CP · Art. 115",
    "area": "Penal",
    "q": "No dia 28 de agosto de 2011, após uma discussão no trabalho quando todos comemoravam os 20 anos de João, este desfere uma facada no braço de Paulo, que fica revoltado e liga para a Polícia, sendo João preso em flagrante pela prática do injusto de homicídio tentado, obtendo liberdade provisória logo em seguida. O laudo de exame de delito constatou a existência de lesão leve. A denúncia foi oferecida em 23 de agosto de 2013 e recebida pelo juiz em 28 de agosto de 2013. Finda a primeira fase do procedimento do Tribunal do Júri, ocasião em que a vítima compareceu, confirmou os fatos, inclusive dizendo acreditar que a intenção do agente era efetivamente matá-la, e demonstrou todo seu inconformismo com a conduta do réu, João foi pronunciado, sendo a decisão publicada em 23 de agosto de 2015, não havendo impugnação pelas partes. Submetido a julgamento em sessão plenária em 18 de julho de 2017, os jurados afastaram a intenção de matar, ocorrendo em sentença, então, a desclassificação para o crime de lesão corporal simples, que tem a pena máxima prevista de 01 ano, sendo certo que o Código Penal prevê que a pena de 01 a 02 anos prescreve em 04 anos. Na ocasião, você, como advogado(a) de João, considerando apenas as informações narradas, deverá requerer que seja declarada a extinção da punibilidade pela",
    "alts": [
      "decadência, por ausência de representação da vítima.",
      "prescrição da pretensão punitiva, porque já foi ultrapassado o prazo prescricional entre a data do fato e a do recebimento da denúncia.",
      "prescrição da pretensão punitiva, porque já foi ultrapassado o prazo prescricional entre a data do oferecimento da denúncia e a da publicação da decisão de pronúncia.",
      "prescrição da pretensão punitiva, porque entre a data do recebimento da denúncia e a do julgamento pelo júri decorreu o prazo prescricional."
    ],
    "certa": 1,
    "porque": "Lesão corporal simples prescreve em quatro anos, prazo reduzido à metade porque João tinha 20 anos ao tempo do fato, já decorrido entre o fato e o recebimento da denúncia (CP · Art. 115).",
    "origem": "real",
    "fonte": "FGV · OAB 24º Exame · Questão 62"
  },
  {
    "id": "real-fgv-oab24-q63",
    "leiId": "drogas",
    "numero": "33",
    "ref": "Lei 11.343/2006 · Art. 33",
    "area": "Penal",
    "q": "Com dificuldades financeiras para comprar o novo celular pretendido, Vanessa, sem qualquer envolvimento pretérito com aparato policial ou judicial, aceita, a pedido de namorado de sua prima, que havia conhecido dois dias antes, transportar 500 g de cocaína de Alagoas para Sergipe. Apesar de aceitar a tarefa, Vanessa solicitou como recompensa R$ 5.000,00, já que estava muito nervosa por nunca ter adotado qualquer comportamento parecido. Após a transferência do valor acordado, Vanessa esconde o material entorpecente na mala de seu carro e inicia o transporte da substância. Ainda no estado de Alagoas, 30 minutos depois, Vanessa é abordada por policiais e presa em flagrante. Após denúncia pela prática do crime de tráfico de drogas com causa de aumento do Art. 40, inciso V, da Lei nº 11.343/06 (“caracterizado tráfico entre Estados da Federação ou entre estes e o Distrito Federal”), durante a instrução, todos os fatos são confirmados: Folha de Antecedentes Criminais sem outras anotações, primeira vez no transporte de drogas, transferência de valores, que o bem transportado era droga e que a pretensão era entregar o material em Sergipe. Intimado da sentença condenatória nos termos da denúncia, o advogado de Vanessa, de acordo com as previsões da Lei nº 11.343/06 e a jurisprudência do Superior Tribunal de Justiça, deverá pleitear",
    "alts": [
      "o reconhecimento da causa de diminuição de pena do tráfico privilegiado e reconhecimento da tentativa.",
      "o afastamento da causa de aumento e o reconhecimento da causa de diminuição de pena do tráfico privilegiado.",
      "o afastamento da causa de aumento, apenas.",
      "o reconhecimento da causa de diminuição de pena do tráfico privilegiado, apenas."
    ],
    "certa": 3,
    "porque": "Primária, de bons antecedentes e sem dedicação a atividades criminosas, Vanessa faz jus à diminuição do tráfico privilegiado, mantida a causa de aumento pelo destino interestadual (Lei 11.343/2006 · Art. 33).",
    "origem": "real",
    "fonte": "FGV · OAB 24º Exame · Questão 63"
  },
  {
    "id": "real-fgv-oab24-q64",
    "leiId": "codigo-penal",
    "numero": "104",
    "ref": "CP · Art. 104",
    "area": "Penal",
    "q": "Lívia, insatisfeita com o fim do relacionamento amoroso com Pedro, vai até a casa deste na companhia da amiga Carla e ambas começam a quebrar todos os porta-retratos da residência nos quais estavam expostas fotos da nova namorada de Pedro. Quando descobre os fatos, Pedro procura um advogado, que esclarece a natureza privada da ação criminal pela prática do crime de dano. Diante disso, Pedro opta por propor queixa-crime em face de Carla pela prática do crime de dano (Art. 163, caput, do Código Penal), já que nunca mantiveram boa relação e ele tinha conhecimento de que ela era reincidente, mas, quanto a Lívia, liga para ela e diz que nada fará, pedindo, apenas, que o fato não se repita. Apesar da decisão de Pedro, Lívia fica preocupada quanto à possibilidade de ele mudar de opinião, razão pela qual contrata um advogado junto com Carla para consultoria jurídica. Considerando apenas as informações narradas, o advogado deverá esclarecer que ocorreu",
    "alts": [
      "renúncia em relação a Lívia, de modo que a queixa-crime não deve ser recebida em relação a Carla.",
      "renúncia em relação a Lívia, de modo que a queixa-crime deve ser recebida apenas em relação a Carla.",
      "perempção em relação a Lívia, de modo que a queixa-crime deve ser recebida apenas em relação a Carla.",
      "perdão do ofendido em relação a Lívia, de modo que a queixa-crime deve ser recebida apenas em relação a Carla."
    ],
    "certa": 0,
    "porque": "A renúncia ao direito de queixa em relação a um dos autores do crime se estende a todos, impedindo o recebimento da queixa contra Carla (CP · Art. 104).",
    "origem": "real",
    "fonte": "FGV · OAB 24º Exame · Questão 64"
  },
  {
    "id": "real-fgv-oab24-q65",
    "leiId": "cpp",
    "numero": "609",
    "ref": "CPP · Art. 609",
    "area": "Processo",
    "q": "João foi denunciado pela prática do crime de furto qualificado previsto no Art. 155, § 4º, inciso I, do Código Penal. Em primeira instância, João foi absolvido. Em sede de recurso de apelação apresentado pelo Ministério Público, houve provimento parcial do recurso, sendo o agente condenado de maneira unânime. Apesar da unanimidade na condenação, o reconhecimento da qualificadora restou afastado por maioria de votos. Ademais, um dos desembargadores ainda votou pelo reconhecimento do privilégio do Art. 155, § 2º, do CP, mas restou isolado e vencido. Insatisfeito com a condenação pelo furto simples, o Ministério Público apresenta embargos infringentes em busca do reconhecimento da qualificadora. Considerando apenas as informações narradas, é correto afirmar que o advogado de João, sob o ponto de vista técnico, deverá defender",
    "alts": [
      "o não conhecimento dos embargos infringentes apresentados pelo Ministério Público e apresentar recurso de embargos infringentes em busca da absolvição de João.",
      "o conhecimento e não provimento dos embargos infringentes apresentados pelo Ministério Público e apresentar embargos infringentes em busca do reconhecimento do privilégio.",
      "o não conhecimento dos embargos infringentes apresentados pelo Ministério Público e apresentar embargos infringentes em busca do reconhecimento do privilégio.",
      "o conhecimento e não provimento dos embargos do Ministério Público e não poderá apresentar recurso de embargos infringentes."
    ],
    "certa": 2,
    "porque": "Embargos infringentes só cabem em favor do réu; os do Ministério Público não devem ser conhecidos e a defesa pode buscá-los pelo privilégio reconhecido em voto vencido (CPP · Art. 609).",
    "origem": "real",
    "fonte": "FGV · OAB 24º Exame · Questão 65"
  },
  {
    "id": "real-fgv-oab24-q66",
    "leiId": "constituicao-federal",
    "numero": "109",
    "ref": "CF/88 · Art. 109",
    "area": "Processo",
    "q": "Na cidade de Angra dos Reis, Sérgio encontra um documento adulterado (logo, falso), que, originariamente, fora expedido por órgão estadual. Valendo-se de tal documento, comparece a uma agência da Caixa Econômica Federal localizada na cidade do Rio de Janeiro e apresenta o documento falso ao gerente do estabelecimento. Desconfiando da veracidade da documentação, o gerente do estabelecimento bancário chama a Polícia, e Sérgio é preso em flagrante, sendo denunciado pela prática do crime de uso de documento falso (Art. 304 do Código Penal) perante uma das Varas Criminais da Justiça Estadual da cidade do Rio de Janeiro. Considerando as informações narradas, de acordo com a jurisprudência do Superior Tribunal de Justiça, o advogado de Sérgio deverá",
    "alts": [
      "alegar a incompetência, pois a Justiça Federal será competente, devendo ser considerada a cidade de Angra dos Reis para definir o critério territorial.",
      "alegar a incompetência, pois a Justiça Federal será competente, devendo ser considerada a cidade do Rio de Janeiro para definir o critério territorial.",
      "alegar a incompetência, pois, apesar de a Justiça Estadual ser competente, deverá ser considerada a cidade de Angra dos Reis para definir o critério territorial.",
      "reconhecer a competência do juízo perante o qual foi apresentada a denúncia."
    ],
    "certa": 1,
    "porque": "Crime contra empresa pública federal, como a Caixa Econômica Federal, é da competência da Justiça Federal, definida territorialmente pelo local do uso do documento falso (CF/88 · Art. 109).",
    "origem": "real",
    "fonte": "FGV · OAB 24º Exame · Questão 66"
  },
  {
    "id": "real-fgv-oab24-q67",
    "leiId": "codigo-penal",
    "numero": "145",
    "ref": "CP · Art. 145",
    "area": "Penal",
    "q": "Tiago, funcionário público, foi vítima de crime de difamação em razão de suas funções. Após Tiago narrar os fatos em sede policial e demonstrar interesse em ver o autor do fato responsabilizado, é instaurado inquérito policial para investigar a notícia de crime. Quando da elaboração do relatório conclusivo, a autoridade policial conclui pela prática delitiva da difamação, majorada por ser contra funcionário público em razão de suas funções, bem como identifica João como autor do delito. Tiago, então, procura seu advogado e informa a este as conclusões 1 (um) mês após os fatos. Considerando apenas as informações narradas, o advogado de Tiago, de acordo com a jurisprudência do Supremo Tribunal Federal, deverá esclarecer que",
    "alts": [
      "caberá ao Ministério Público oferecer denúncia em face de João após representação do ofendido, mas Tiago não poderá optar por oferecer queixa-crime.",
      "caberá a Tiago, assistido por seu advogado, oferecer queixa-crime, não podendo o ofendido optar por oferecer representação para o Ministério Público apresentar denúncia.",
      "Tiago poderá optar por oferecer queixa-crime, assistido por advogado, ou oferecer representação ao Ministério Público, para que seja analisada a possibilidade de oferecimento de denúncia.",
      "caberá ao Ministério Público oferecer denúncia, independentemente de representação do ofendido."
    ],
    "certa": 2,
    "porque": "Na difamação contra funcionário público em razão das funções, o ofendido pode optar por queixa-crime ou representação para denúncia do Ministério Público (CP · Art. 145).",
    "origem": "real",
    "fonte": "FGV · OAB 24º Exame · Questão 67"
  },
  {
    "id": "real-fgv-oab24-q68",
    "leiId": "cpp",
    "numero": "207",
    "ref": "CPP · Art. 207",
    "area": "Processo",
    "q": "Durante instrução probatória em que se imputava a João a prática de um crime de peculato, foram intimados para depor, em audiência de instrução e julgamento, os policiais civis que participaram das investigações, a ex-esposa de João, que tinha conhecimento dos fatos, e o padre para o qual João contava o que considerava seus pecados, inclusive sobre os desvios de dinheiro público. Preocupados, todos os intimados para depoimento foram à audiência, acompanhados de seus advogados, demonstrando interesse em não prestar declarações. Considerando apenas as informações narradas, assinale a afirmativa correta.",
    "alts": [
      "Apenas o advogado da ex-esposa de João poderá requerer que sua cliente seja eximida do dever de depor, devendo os demais prestar declarações.",
      "Todos os advogados poderão requerer que seus clientes sejam eximidos do dever de depor.",
      "Apenas o advogado do padre poderá buscar que ele não preste declarações, já que proibido, por ofício, de depor, devendo os demais prestar declarações.",
      "Apenas os advogados da ex-esposa de João e do padre poderão requerer que seus clientes não sejam ouvidos na condição de testemunhas."
    ],
    "certa": 3,
    "porque": "Padre está proibido de depor sobre fatos conhecidos em razão do ofício e ex-esposa pode recusar-se como testemunha, devendo os policiais depor (CPP · Art. 207).",
    "origem": "real",
    "fonte": "FGV · OAB 24º Exame · Questão 68"
  },
  {
    "id": "real-fgv-oab24-q69",
    "leiId": "cpp",
    "numero": "581",
    "ref": "CPP · Art. 581",
    "area": "Processo",
    "q": "Vinícius, sócio de um grande escritório de advocacia, especializado na área criminal, recebeu, no dia 02 de outubro de 2017, duas intimações de decisões referentes a dois clientes diferentes. A primeira intimação tratava de decisão proferida pela 1ª Câmara Criminal de determinado Tribunal de Justiça denegando a ordem de habeas corpus que havia sido apresentada perante o órgão em favor de Gilmar (após negativa em primeira instância), que responde preso a ação pela suposta prática de crime de roubo. A segunda intimação foi de decisão proferida pelo Juiz de Direito da 1ª Vara Criminal de Fortaleza, também denegando ordem de habeas corpus, mas, dessa vez, a medida havia sido apresentada em favor de Rubens, que figura como indiciado em inquérito que investiga a suposta prática do crime de tráfico de drogas. Diante das intimações realizadas, insatisfeito com as decisões proferidas, Vinícius, para combater as decisões prejudiciais a Gilmar e Rubens, deverá apresentar",
    "alts": [
      "Recurso Ordinário Constitucional e Recurso em Sentido Estrito, respectivamente.",
      "Recurso em Sentido Estrito, nos dois casos.",
      "Recurso Ordinário Constitucional, nos dois casos.",
      "Recurso Especial e Recurso Ordinário Constitucional, respectivamente."
    ],
    "certa": 0,
    "porque": "Denegado habeas corpus por tribunal cabe recurso ordinário constitucional; denegado por juiz de primeiro grau, recurso em sentido estrito (CPP · Art. 581).",
    "origem": "real",
    "fonte": "FGV · OAB 24º Exame · Questão 69"
  },
  {
    "id": "real-fgv-oab24-q70",
    "leiId": "clt",
    "numero": "193",
    "ref": "CLT · Art. 193",
    "area": "Trabalho",
    "q": "Solange é comissária de bordo em uma grande empresa de transporte aéreo e ajuizou reclamação trabalhista postulando adicional de periculosidade, alegando que permanecia em área de risco durante o abastecimento das aeronaves porque ele era feito com a tripulação a bordo. Iracema, vizinha de Solange, trabalha em uma unidade fabril recebendo adicional de insalubridade, mas, após cinco anos, sua atividade foi retirada da lista de atividades insalubres, por ato da autoridade competente. Sobre as duas situações, segundo a norma de regência e o entendimento consolidado do TST, assinale a afirmativa correta.",
    "alts": [
      "Solange não tem direito ao adicional de periculosidade e Iracema perderá o direito ao adicional de insalubridade.",
      "Solange tem direito ao adicional de periculosidade e Iracema manterá o adicional de insalubridade por ter direito adquirido.",
      "Solange não tem direito ao adicional de periculosidade e Iracema manterá o direito ao adicional de insalubridade.",
      "Solange tem direito ao adicional de periculosidade e Iracema perderá o direito ao adicional de insalubridade."
    ],
    "certa": 0,
    "porque": "Tripulante que permanece a bordo durante abastecimento não faz jus a periculosidade e adicional de insalubridade cessa se a atividade é retirada da lista oficial (CLT · Art. 193).",
    "origem": "real",
    "fonte": "FGV · OAB 24º Exame · Questão 70"
  },
  {
    "id": "real-fgv-oab24-q72",
    "leiId": "clt",
    "numero": "2",
    "ref": "CLT · Art. 2º",
    "area": "Trabalho",
    "q": "Carlos, professor de educação física e fisioterapeuta, trabalhou para a Academia Boa Forma S/A, que assinou sua CTPS. Cumpria jornada de segunda a sexta-feira, das 7h às 16h, com uma hora de intervalo para almoço. Ao longo da jornada de trabalho, ele ministrava quatro aulas de ginástica com 50 minutos de duração cada, e, também, fazia atendimentos fisioterápicos previamente marcados pelos alunos da Academia, na sociedade empresária Siga em Boa Forma Ltda., do mesmo grupo econômico da Academia, sem ter sua CTPS anotada. Dispensado, Carlos pretende ajuizar ação trabalhista. Diante disso, em relação ao vínculo de emprego de Carlos assinale a afirmativa correta.",
    "alts": [
      "O caso gera a duplicidade de contratos de emprego, sendo as empresas responsáveis solidárias dos débitos trabalhistas.",
      "O caso gera a duplicidade de contratos de emprego, sendo as empresas responsáveis subsidiárias dos débitos trabalhistas.",
      "O caso gera duplicidade de contratos de emprego, cada empresa com sua responsabilidade.",
      "O caso não gera coexistência de mais de um contrato de trabalho."
    ],
    "certa": 3,
    "porque": "Empregados de empresas do mesmo grupo econômico têm contrato de trabalho único, não coexistindo dois contratos pelo serviço prestado às empresas do grupo (CLT · Art. 2º).",
    "origem": "real",
    "fonte": "FGV · OAB 24º Exame · Questão 72"
  },
  {
    "id": "real-fgv-oab24-q73",
    "leiId": "clt",
    "numero": "74",
    "ref": "CLT · Art. 74",
    "area": "Trabalho",
    "q": "Um empresário explora o ramo de farmácias e drogarias, possuindo 18 filiais divididas por dois estados da Federação. Cada filial tem 5 empregados, todos com CTPS assinada. O empresário, desejando saber se precisa manter controle escrito dos horários de entrada e saída dos empregados, procura você para, como advogado, orientá-lo. Diante da situação retratada e com base na CLT, assinale a afirmativa correta.",
    "alts": [
      "O controle de ponto deverá ser mantido, porque a empresa possui mais de 10 empregados.",
      "A análise deverá ser feita por cada estado da Federação, sendo obrigatório o ponto se houver mais de 10 empregados no espaço geográfico do estado.",
      "O empresário não precisará manter controle escrito, porque tem menos de 10 empregados por estabelecimento.",
      "A Lei é omissa a respeito, daí porque, a título de cautela, é recomendável que seja marcado o controle, podendo haver a pré-assinalação da pausa alimentar."
    ],
    "certa": 2,
    "porque": "O controle escrito de horário é obrigatório por estabelecimento com mais de vinte empregados; filiais com cinco empregados não precisam mantê-lo (CLT · Art. 74).",
    "origem": "real",
    "fonte": "FGV · OAB 24º Exame · Questão 73"
  },
  {
    "id": "real-fgv-oab24-q74",
    "leiId": "previdencia",
    "numero": "21",
    "ref": "Lei 8.213/1991 · Art. 21",
    "area": "Trabalho",
    "q": "Sílvio é empregado da sociedade empresária Onda Azul Ltda. e, em determinado dia, no horário de almoço, ao se dirigir a um restaurante para fazer sua refeição, foi atropelado por um veículo, sofrendo lesões que o afastaram do serviço por 30 dias, inclusive com recebimento de benefício previdenciário. Diante da situação apresentada, assinale a afirmativa correta.",
    "alts": [
      "O fato não caracteriza acidente do trabalho, porque não aconteceu na empresa nem em deslocamento a serviço.",
      "O fato caracteriza acidente do trabalho, e, ao retornar, Sílvio tem garantia no emprego de 12 meses.",
      "A Lei é omissa a respeito, daí porque caberá ao juiz, no caso concreto, dizer se o evento foi acidente de trabalho.",
      "A empresa será obrigada a ressarcir o empregado, porque tem o dever de fornecer alimentação."
    ],
    "certa": 1,
    "porque": "Acidente no intervalo para refeição, fora do local de trabalho, equipara-se a acidente do trabalho e gera garantia de emprego de doze meses após o retorno, pelo art. 118 (Lei 8.213/1991 · Art. 21).",
    "origem": "real",
    "fonte": "FGV · OAB 24º Exame · Questão 74"
  },
  {
    "id": "real-fgv-oab24-q75",
    "leiId": "clt",
    "numero": "511",
    "ref": "CLT · Art. 511",
    "area": "Trabalho",
    "q": "Uma instituição bancária construiu uma escola para que os filhos dos seus empregados pudessem estudar. A escola tem a infraestrutura necessária, e o banco contratou as professoras que irão dar as aulas nos primeiros anos do Ensino Fundamental. Não existe controvérsia entre empregador e empregadas acerca do enquadramento sindical. Diante dessa situação, assinale a afirmativa correta.",
    "alts": [
      "Sendo o empregador das professoras um banco, elas são bancárias e estão vinculadas à convenção coletiva dessa categoria profissional.",
      "O professor integra categoria conexa, cabendo às professoras definir a que sindicatos pretendem se filiar.",
      "Uma vez que a atividade desenvolvida pelas professoras não é bancária, caberá à Justiça do Trabalho definir as regras que deverão permear os seus contratos.",
      "As professoras não são bancárias, porque integram categoria diferenciada."
    ],
    "certa": 3,
    "porque": "Professoras integram categoria profissional diferenciada, não se tornando bancárias pelo fato de o empregador ser banco (CLT · Art. 511).",
    "origem": "real",
    "fonte": "FGV · OAB 24º Exame · Questão 75"
  },
  {
    "id": "real-fgv-oab24-q76",
    "leiId": "clt",
    "numero": "11",
    "ref": "CLT · Art. 11",
    "area": "Trabalho",
    "q": "Um empregado de 65 anos foi admitido em 10/05/2011 e dispensado em 10/01/2013. Ajuizou reclamação trabalhista em 05/12/2016, postulando horas extras e informando, na petição inicial, que não haveria prescrição porque apresentara protesto judicial quanto às horas extras em 04/06/2015, conforme documentos que juntou aos autos. Diante da situação retratada, considerando a Lei e o entendimento consolidado do TST, assinale a afirmativa correta.",
    "alts": [
      "A prescrição ocorreu graças ao decurso do tempo e à inércia do titular.",
      "A prescrição foi interrompida com o ajuizamento do protesto.",
      "A prescrição ocorreu, porque não cabe protesto judicial na seara trabalhista.",
      "A prescrição não corre para os empregados maiores de 60 anos."
    ],
    "certa": 0,
    "porque": "Ajuizada a reclamação mais de dois anos após a extinção do contrato, ocorreu prescrição, sem efeito útil de protesto apresentado depois desse prazo (CLT · Art. 11).",
    "origem": "real",
    "fonte": "FGV · OAB 24º Exame · Questão 76"
  },
  {
    "id": "real-fgv-oab24-q77",
    "leiId": "clt",
    "numero": "819",
    "ref": "CLT · Art. 819",
    "area": "Trabalho",
    "q": "Jorge trabalhou em uma sociedade empresária francesa, no Brasil. Entendendo que o valor das horas extras não lhe havia sido pago corretamente, ajuizou ação trabalhista. Como impugnara os controles de horário, necessitou apresentar prova testemunhal, porém, sua única testemunha, apesar de trabalhar a seu lado, não fala português. Diante disso, Jorge requereu ao juiz a nomeação de um intérprete. Nesse caso, nada mais estando em discussão no processo, assinale a opção que indica a quem caberá o custeio dos honorários do intérprete.",
    "alts": [
      "A Jorge, que é a parte interessada no depoimento da testemunha.",
      "À União, porque Jorge é autor da ação.",
      "Ao réu, já que era empregador de Jorge e da testemunha, que era de nacionalidade igual à da sociedade empresária.",
      "O depoimento ocorrerá fora do processo, por tradutor juramentado, custeado pela parte requerente, que depois deverá juntá-lo ao processo."
    ],
    "certa": 0,
    "porque": "As despesas com intérprete de testemunha que não fala português correm por conta da parte interessada no depoimento (CLT · Art. 819).",
    "origem": "real",
    "fonte": "FGV · OAB 24º Exame · Questão 77"
  },
  {
    "id": "real-fgv-oab24-q78",
    "leiId": "clt",
    "numero": "895",
    "ref": "CLT · Art. 895",
    "area": "Trabalho",
    "q": "Contra ato de Juiz do Trabalho que determinou a antecipação de honorários periciais do seu cliente, mesmo não tendo ele condições financeiras para arcar com esse custo, você, na defesa dos interesses do cliente, impetrou mandado de segurança contra o ato judicial, mas, por unanimidade, não teve a segurança concedida. De acordo com a CLT, assinale a opção que indica o procedimento a ser adotado para tentar reverter a decisão.",
    "alts": [
      "Interpor Recurso Ordinário para o TST.",
      "Interpor Agravo de Instrumento para o STF.",
      "Interpor Agravo Interno para o próprio TRT.",
      "Nada mais pode ser feito, porque se trata de decisão irrecorrível."
    ],
    "certa": 0,
    "porque": "Da decisão do TRT em mandado de segurança de sua competência originária cabe recurso ordinário para o TST (CLT · Art. 895).",
    "origem": "real",
    "fonte": "FGV · OAB 24º Exame · Questão 78"
  },
  {
    "id": "real-fgv-oab24-q79",
    "leiId": "clt",
    "numero": "820",
    "ref": "CLT · Art. 820",
    "area": "Trabalho",
    "q": "Rodolfo Alencar ajuizou reclamação trabalhista em desfavor da sociedade empresária Sabonete Silvestre Ltda. Em síntese, ele afirma que cumpria longa jornada de trabalho, mas que não recebia as horas extras integralmente. A defesa nega o fato e advoga que toda a sobrejornada foi escorreitamente paga, nada mais sendo devido ao reclamante no particular. Na audiência designada, cada parte conduziu duas testemunhas, que começaram a ser ouvidas pelo juiz, começando pelas do autor. Após o magistrado fazer as perguntas que desejava, abriu oportunidade para que os advogados fizessem indagações, e o patrono do autor passou a fazer suas perguntas diretamente à testemunha, contra o que se opôs o juiz, afirmando que as perguntas deveriam ser feitas a ele, que, em seguida, perguntaria à testemunha. Diante do incidente instalado e de acordo com o regramento da CLT, assinale a afirmativa correta.",
    "alts": [
      "Correto o advogado, pois, de acordo com o CPC, o advogado fará perguntas diretamente à testemunha.",
      "A CLT não tem dispositivo próprio, daí porque poderia ser admitido tanto o sistema direto quanto o indireto.",
      "A CLT determina que o sistema seja híbrido, intercalando perguntas feitas diretamente pelo advogado, com indagações realizadas pelo juiz.",
      "Correto o magistrado, pois a CLT determina que o sistema seja indireto ou presidencial."
    ],
    "certa": 3,
    "porque": "No processo do trabalho, as perguntas às testemunhas são feitas por intermédio do juiz, sistema indireto ou presidencial (CLT · Art. 820).",
    "origem": "real",
    "fonte": "FGV · OAB 24º Exame · Questão 79"
  },
  {
    "id": "real-fgv-oab24-q80",
    "leiId": "clt",
    "numero": "879",
    "ref": "CLT · Art. 879",
    "area": "Trabalho",
    "q": "Em sede de processo trabalhista, após o trânsito em julgado da sentença e elaborada a conta de liquidação, foi aberto prazo de 10 dias para que as partes se manifestassem sobre a mesma. Contudo, o réu não se manifestou, e o autor concordou com a conta do juízo, que foi homologada. Considerada essa hipótese, em sede de embargos à execução do réu, interposto 05 dias após a garantia do juízo, este pretende discutir a conta de liquidação, aduzindo incorreção nos valores. Você, como advogado(a) do autor deverá, em resposta,",
    "alts": [
      "suscitar a preclusão do direito aos embargos à execução e expor as razões pelas quais entende pela validade dos cálculos do juízo.",
      "suscitar apenas que a conta está correta.",
      "suscitar a intempestividade dos embargos.",
      "suscitar apenas que a conta está correta e requerer o levantamento dos valores incontroversos."
    ],
    "certa": 0,
    "porque": "Não impugnada a conta de liquidação no prazo aberto, opera-se preclusão para discutir seus valores em embargos à execução (CLT · Art. 879).",
    "origem": "real",
    "fonte": "FGV · OAB 24º Exame · Questão 80"
  }
];
