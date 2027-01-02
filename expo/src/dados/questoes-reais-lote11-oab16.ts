// Questões REAIS de prova oficial pública — LOTE 11 (2027-01-02):
// FGV, Exame de Ordem Unificado OAB 16º (XVI, 15/03/2015),
// 1ª fase, Tipo 1 (Branca).
// Caderno e gabaritos definitivos oficiais (s.oab.org.br):
// 16 caderno Tipo 1
// https://s.oab.org.br/arquivos/2019/10/8544acbf-7729-49ed-b3c4-7c2c73479824.pdf
// 16 gabaritos definitivos
// https://s.oab.org.br/arquivos/2019/10/37c7ad0e-c146-4b92-90ea-30c920eb26d7.pdf
// Hashes SHA-256 conferidos na coleta:
// 16 caderno  47835a26d012b1dddc024857cbe184ab515f1fafed8b78b3e124c54fcf26920d
// 16 gabarito 5c593b094ad269f599c37cb710850c6bd02aa07d7e4302cbd4071c4be516da95
// Nota sobre o gabarito: o documento oficial é o de
// gabaritos definitivos do XVI Exame, Tipo 1 – Branco, sem
// nenhuma questão anulada (todas as 80 com letra no
// gabarito definitivo). "certa" é o índice da letra do
// gabarito definitivo do Tipo 1 (A=0, B=1, C=2, D=3).
// Examinadas 80; entraram 52 ligadas a artigo existente do
// pacote (31 leis).
// Fora: 28 — nenhuma anulada (gabarito definitivo), 2 de
// Filosofia (questões 11 e 12) e 26 sem artigo claro no
// pacote ou com resposta não sustentada hoje (questão 3:
// mandado de segurança coletivo pelo Conselho Seccional,
// só Regulamento Geral sem âncora clara no EAOAB; questão
// 7: usar da palavra pela ordem para replicar acusação,
// cuja cláusula não consta da redação atual do art. 7º do
// EAOAB no pacote; questão 14: perda de objeto de ADI pela
// revogação da lei, jurisprudência do STF sem artigo único
// claro; questão 15: anotação em habeas data, Lei
// 9.507/1997; questão 19: supressão de expressão pela Casa
// revisora sem alteração de sentido, jurisprudência do STF
// não sustentada só pelo art. 65 da CF/88; questão 20: voto
// de presos provisórios em seções especiais, Pacto
// Internacional e resolução do TSE sem artigo único claro
// no pacote; questão 21: Convenção sobre Trabalhadores
// Migrantes; questão 22: Princípios de Paris e Lei
// 12.986/2014, CNDH; questão 23: sistema de solução de
// controvérsias do Mercosul, Protocolo de Olivos; questão
// 24: meios diplomáticos de solução de controvérsias
// internacionais, doutrina sem artigo único claro; questão
// 28: prescrição de ofício na execução fiscal, Lei
// 6.830/1980; questão 29: servidor público e uso de
// subordinados em atividades particulares, Lei 8.112/1990;
// questão 30: exclusividade na concessão de serviço
// público, Lei 8.987/1995; questão 32: delegação de poder
// de polícia de trânsito e radar, jurisprudência sem artigo
// único claro no pacote; questão 33: intervenção na
// concessão, Lei 8.987/1995; questão 35: estudo de impacto
// de vizinhança, Lei 10.257/2001; questão 36: Reserva
// Legal, Lei 12.651/2012; questão 48: faturização e sigilo
// de sociedades de fomento mercantil, fora do pacote;
// questão 49: cancelamento de protesto, Lei 9.492/1997;
// questão 54: processo eletrônico, Lei 11.419/2006; questão
// 55: embargos infringentes do CPC/1973, recurso abolido,
// sem correspondência clara no CPC do pacote; questão 68:
// prisão temporária, Lei 7.960/1989; questão 70: horas in
// itinere, cuja resposta de 2015 não é sustentada pela
// redação atual do art. 58 da CLT no pacote; questão 73:
// programa de computador criado por empregado, Lei
// 9.609/1998; questão 78: julgamento monocrático pelo
// art. 557 do CPC/1973, superado; questão 80: depósito
// recursal com diferença a menor e deserção, entendimento
// de 2015 não sustentado hoje diante da complementação do
// preparo). O XVI foi anterior ao CPC/2015: das questões de
// Processo Civil, só entraram as com correspondência em
// artigo do CPC do pacote e resposta sustentada hoje
// (questões 53, 56 e 57).
// Licença/uso: questão de exame público com fonte citada, tese do
// ato oficial (Lei 9.610/1998, art. 8º, IV); nenhuma licença da
// FGV/OAB foi concedida nem é alegada — uso comercial em app pago
// pede confirmação de advogado (ver ATRIBUICOES.md). Enunciado e
// alternativas são os da prova; o "porque" é da Lexia, ligado ao
// artigo do pacote. Alternativas são embaralhadas na exibição.
// Integração em questoes.ts é do coordenador (este arquivo ainda
// não é importado).
import type { Questao } from "./questoes.ts";

export const QUESTOES_REAIS_LOTE11_OAB16: Questao[] = [
  {
    "id": "real-fgv-oab16-q1",
    "leiId": "estatuto-advocacia",
    "numero": "3",
    "ref": "EAOAB · Art. 3º",
    "area": "Processo",
    "q": "Bernardo é bacharel em Direito, mas não está inscrito nos quadros da Ordem dos Advogados do Brasil, apesar de aprovado no Exame de Ordem. Não obstante, tem atuação na área de advocacia, realizando consultorias e assessorias jurídicas. A partir da hipótese apresentada, nos termos do Regulamento Geral da Ordem dos Advogados do Brasil, assinale a afirmativa correta.",
    "alts": [
      "Tal conduta é permitida, por ter o bacharel logrado aprovação no Exame de Ordem.",
      "Tal conduta é proibida, por ser equiparada à captação de clientela.",
      "Tal conduta é permitida mediante autorização do Presidente da Seccional da Ordem dos Advogados do Brasil.",
      "Tal conduta é proibida, tendo em vista a ausência de inscrição na Ordem dos Advogados do Brasil."
    ],
    "certa": 3,
    "porque": "O exercício da advocacia é privativo dos inscritos na OAB, de modo que a aprovação no Exame de Ordem, sem inscrição, não autoriza consultorias e assessorias jurídicas (EAOAB · Art. 3º).",
    "origem": "real",
    "fonte": "FGV · OAB 16º Exame · Questão 1"
  },
  {
    "id": "real-fgv-oab16-q2",
    "leiId": "estatuto-advocacia",
    "numero": "5",
    "ref": "EAOAB · Art. 5º",
    "area": "Processo",
    "q": "João é advogado da sociedade empresária X Ltda., atuando em diversas causas do interesse da companhia. Ocorre que o controle da sociedade foi alienado para uma sociedade estrangeira, que resolveu contratar novos profissionais em várias áreas, inclusive a jurídica. Por força dessa circunstância, rompeu-se a avença entre o advogado e o seu cliente. Assim, João renunciou ao mandato em todos os processos, comunicando formalmente o ato à cliente. Após a renúncia, houve novo contrato com renomado escritório de advocacia, que, em todos os processos, apresentou o instrumento de mandato antes do término do prazo legal à retirada do advogado anterior. Na renúncia focalizada no enunciado, consoante o Estatuto da Advocacia, deve o advogado",
    "alts": [
      "afastar-se imediatamente após a substituição por outro advogado.",
      "funcionar como parecerista no processo pela continuidade da representação.",
      "atuar em conjunto com o advogado sucessor por quinze dias.",
      "aguardar dez dias para verificar a atuação dos seus sucessores."
    ],
    "certa": 0,
    "porque": "O advogado que renuncia ao mandato continua a representar o mandante por dez dias, salvo se for substituído antes do término desse prazo, caso em que se afasta imediatamente após a substituição (EAOAB · Art. 5º).",
    "origem": "real",
    "fonte": "FGV · OAB 16º Exame · Questão 2"
  },
  {
    "id": "real-fgv-oab16-q4",
    "leiId": "estatuto-advocacia",
    "numero": "7",
    "ref": "EAOAB · Art. 7º",
    "area": "Processo",
    "q": "Isabella, advogada atuante na área pública, é procurada por cliente que deseja contratá-la e que informa a existência de processo já terminado, no qual foram debatidos fatos que poderiam interessar à nova causa. Antes de realizar o contrato de prestação de serviços, dirige-se ao Juízo competente e requer vista dos autos findos, não anexando instrumento de mandato. Nesse caso, consoante o Estatuto da Advocacia, a advogada pode",
    "alts": [
      "ter vista dos autos somente no balcão do cartório.",
      "ter vista dos autos no local onde se arquivam os autos.",
      "retirar os autos de cartório por dez dias.",
      "retirar os autos, se anexar instrumento de mandato."
    ],
    "certa": 2,
    "porque": "É direito do advogado retirar autos de processos findos, mesmo sem procuração, pelo prazo de dez dias (EAOAB · Art. 7º).",
    "origem": "real",
    "fonte": "FGV · OAB 16º Exame · Questão 4"
  },
  {
    "id": "real-fgv-oab16-q5",
    "leiId": "estatuto-advocacia",
    "numero": "34",
    "ref": "EAOAB · Art. 34",
    "area": "Processo",
    "q": "Epitácio é defendido pelo advogado Anderson em processo relacionado à dissolução de sua sociedade conjugal. Posteriormente, Epitácio vem a se envolver em processo de natureza societária e contrata novo advogado especialista na matéria. Designada audiência para a oitiva de testemunhas, a defesa de Epitácio arrola como testemunha o advogado Anderson, diante do seu conhecimento de fatos decorrentes do litígio de família, obtidos exclusivamente diante do seu exercício profissional e relevantes para o desfecho do litígio empresarial. Consoante o Estatuto da Advocacia, o advogado deve",
    "alts": [
      "atuar como testemunha em qualquer situação.",
      "depor, porém sem revelar fatos ligados ao sigilo profissional.",
      "resguardar-se e requerer autorização escrita do cliente.",
      "buscar suprimento judicial para depor em Juízo."
    ],
    "certa": 1,
    "porque": "Violar, sem justa causa, o sigilo profissional é infração disciplinar, de modo que o advogado pode depor como testemunha, mas sem revelar fatos ligados ao sigilo (EAOAB · Art. 34).",
    "origem": "real",
    "fonte": "FGV · OAB 16º Exame · Questão 5"
  },
  {
    "id": "real-fgv-oab16-q6",
    "leiId": "estatuto-advocacia",
    "numero": "34",
    "ref": "EAOAB · Art. 34",
    "area": "Processo",
    "q": "Pedro, em determinado momento, recebeu uma proposta de Antônio, colega de colégio, que se propôs a agenciar a indicação de novos clientes, mediante pagamento de comissão, a ser retirada dos honorários cobrados aos clientes, nos moldes da prática desenvolvida entre vendedores da área comercial. Com base no caso relatado, observadas as regras do Estatuto da OAB, assinale a afirmativa correta.",
    "alts": [
      "O advogado pode aceitar a sugestão, tendo em vista a moderna visão mercantil da profissão.",
      "Caso a Seccional da OAB autorize, registrando avença escrita entre o advogado e o agenciador, é possível.",
      "Sendo publicizada a relação entre o advogado e o agenciador, está preenchido o requisito legal.",
      "Há vedação quanto ao agenciamento de clientela, sem exceções."
    ],
    "certa": 3,
    "porque": "Valer-se de agenciador de causas, mediante participação nos honorários a receber, é infração disciplinar, havendo vedação ao agenciamento de clientela (EAOAB · Art. 34).",
    "origem": "real",
    "fonte": "FGV · OAB 16º Exame · Questão 6"
  },
  {
    "id": "real-fgv-oab16-q8",
    "leiId": "estatuto-advocacia",
    "numero": "7",
    "ref": "EAOAB · Art. 7º",
    "area": "Processo",
    "q": "Ao decretar segredo de Justiça nos autos de determinada investigação policial, o magistrado alertou o Delegado de Polícia de que, aos advogados ali constituídos, deveria ser facultado o acesso à integralidade dos elementos de prova já documentados nos autos, ressaltando, no entanto, expressa e reservadamente, que ninguém, nem mesmo advogado constituído por meio de instrumento de procuração, poderia ter acesso à medida cautelar de interceptação telefônica em andamento. Sobre a advertência do magistrado, assinale a afirmativa correta.",
    "alts": [
      "A advertência é ilegal, pois é direito do advogado, apresentando procuração do investigado, ter vista da integralidade de procedimentos de qualquer natureza.",
      "A advertência é ilegal, pois é direito do advogado ter vista de procedimentos de qualquer natureza, independentemente da apresentação de procuração.",
      "A advertência é lícita, pois, em se tratando de procedimento sob segredo de Justiça, é permitido ao advogado, munido de procuração do investigado, o acesso aos elementos de prova já documentados nos autos, mas não a medidas cautelares ainda em andamento.",
      "A advertência é lícita, pois nem mesmo advogados munidos de procuração podem ter acesso a autos de procedimentos sob segredo de Justiça."
    ],
    "certa": 2,
    "porque": "Nos autos sujeitos a sigilo, o advogado munido de procuração examina os elementos de prova já documentados, podendo a autoridade delimitar o acesso a diligências em andamento ainda não documentadas (EAOAB · Art. 7º).",
    "origem": "real",
    "fonte": "FGV · OAB 16º Exame · Questão 8"
  },
  {
    "id": "real-fgv-oab16-q9",
    "leiId": "estatuto-advocacia",
    "numero": "34",
    "ref": "EAOAB · Art. 34",
    "area": "Processo",
    "q": "Ao final de audiência de instrução e julgamento realizada em determinada vara criminal, o juiz solicita que o advogado não deixe o recinto, bem como que ele atue em outras duas audiências que ali seriam realizadas em seguida. O advogado recusa-se a participar das outras duas audiências mencionadas, até mesmo por haver Defensor Público disponível. Com base no caso exposto, assinale a afirmativa correta.",
    "alts": [
      "O advogado não cometeu infração ética, porque apenas resta configurada infração disciplinar na recusa do advogado a prestar assistência jurídica quando há impossibilidade da Defensoria Pública.",
      "O advogado cometeu infração ética, porque ele já estava na sala de audiências.",
      "O advogado não cometeu infração ética, porque é vedado ao advogado participar de duas audiências sucessivas.",
      "O advogado cometeu infração ética, porque ele tem o dever de contribuir para a boa administração da justiça."
    ],
    "certa": 0,
    "porque": "Só é infração disciplinar recusar-se, sem justo motivo, a prestar assistência jurídica quando nomeado em virtude de impossibilidade da Defensoria Pública, que no caso estava disponível (EAOAB · Art. 34).",
    "origem": "real",
    "fonte": "FGV · OAB 16º Exame · Questão 9"
  },
  {
    "id": "real-fgv-oab16-q10",
    "leiId": "estatuto-advocacia",
    "numero": "34",
    "ref": "EAOAB · Art. 34",
    "area": "Processo",
    "q": "O advogado Felício é contatado pelo seu cliente Paulo que pretende promover ação de responsabilidade civil em face de Rosa, por danos causados à sua honra e ao seu patrimônio material. Nas tratativas, o cliente cientifica o advogado que presenciara diversos atos criminosos praticados por Rosa e por seus familiares Marta e Fábio. Contratado para realizar os seus serviços profissionais, apresenta diversas ações contra o réu Rosa em que descreve seus crimes e os praticados por Marta e Fábio, seus filhos. A petição é subscrita somente pelo advogado e a procuração tem os poderes gerais para o foro. Nos termos do Estatuto da Advocacia,",
    "alts": [
      "é inerente à atividade postulatória a menção a crimes praticados pelas partes ou terceiros.",
      "é decorrente do processo a indicação dos fatos essenciais ao deslinde da causa, inclusive os criminosos, que somente demandam ciência do advogado.",
      "é essencial a autorização escrita para imputação a terceiro de fato definido como crime.",
      "é possível a descrição de fatos criminosos atribuídos a partes ou a terceiros por autorização verbal."
    ],
    "certa": 2,
    "porque": "Fazer, em nome do constituinte e sem autorização escrita deste, imputação a terceiro de fato definido como crime é infração disciplinar, sendo essencial a autorização escrita (EAOAB · Art. 34).",
    "origem": "real",
    "fonte": "FGV · OAB 16º Exame · Questão 10"
  },
  {
    "id": "real-fgv-oab16-q13",
    "leiId": "constituicao-federal",
    "numero": "12",
    "ref": "CF/88 · Art. 12",
    "area": "Constitucional",
    "q": "Alessandro Bilancia, italiano, com 55 anos de idade, ao completar 15 anos de residência ininterrupta no Brasil, decide assumir a nacionalidade “brasileira”, naturalizando-se. Trata-se de renomado professor, cuja elevada densidade intelectual e capacidade de liderança são muito bem vistas por um dos maiores partidos políticos brasileiros. Na certeza de que Alessandro poderá fortalecer os quadros do governo caso o partido em questão seja vencedor nas eleições presidenciais, a cúpula partidária já ventila a possibilidade de contar com o auxílio do referido professor na complexa tarefa de governar o País. Analise as situações abaixo e assinale a única possibilidade idealizada pela cúpula partidária que encontra respaldo na Constituição Federal.",
    "alts": [
      "Alessandro Bilancia, graças ao seu reconhecido saber jurídico e à sua ilibada reputação, poderá ser indicado para compor o quadro de ministros do Supremo Tribunal Federal.",
      "Alessandro Bilancia, na hipótese de concorrer ao cargo de deputado federal e ser eleito, poderá ser indicado para exercer a Presidência da Câmara dos Deputados.",
      "Alessandro Bilancia, na hipótese de concorrer ao cargo de senador e ser eleito, pode ser o líder do partido na Casa, embora não possa presidir o Senado Federal.",
      "Alessandro Bilancia, dada a sua ampla e sólida condição intelectual, pode ser nomeado para assumir qualquer ministério do governo."
    ],
    "certa": 2,
    "porque": "São privativos de brasileiro nato os cargos de Presidente da Câmara dos Deputados, de Presidente do Senado Federal e de Ministro do Supremo Tribunal Federal, podendo o naturalizado ser senador e líder do partido, mas não presidir o Senado (CF/88 · Art. 12).",
    "origem": "real",
    "fonte": "FGV · OAB 16º Exame · Questão 13"
  },
  {
    "id": "real-fgv-oab16-q16",
    "leiId": "constituicao-federal",
    "numero": "53",
    "ref": "CF/88 · Art. 53",
    "area": "Constitucional",
    "q": "Caio da Silva, Senador da República pelo Estado “Z”, no decorrer do recesso parlamentar, viaja de férias com a família para um resort situado no Estado “X”, a fim de descansar. Todavia, em meio aos hóspedes que ali se encontravam, deparou-se com Tício dos Santos, um ferrenho adversário político, com quem acabou por travar áspera discussão em torno de temas políticos já discutidos anteriormente no Senado. Caio da Silva, durante a discussão, atribuiu ao seu adversário a responsabilidade pela prática de fatos definidos como crimes, além de injuriá-lo com vários adjetivos ofensivos. Tício dos Santos, inconformado com as agressões públicas a ele desferidas, decidiu ajuizar queixa-crime em face de Caio da Silva. Tendo em vista as particularidades da narrativa acima e considerando o que dispõe a Constituição Federal, assinale a afirmativa correta.",
    "alts": [
      "Caio da Silva, por estar fora do espaço físico do Congresso Nacional, não é alcançado pela garantia da imunidade material, respondendo pelos crimes contra a honra que praticou.",
      "Caio da Silva, mesmo fora do espaço físico do Congresso Nacional, é alcançado pela garantia da imunidade material, tendo em vista que as ofensas proferidas estão relacionadas ao exercício da atividade parlamentar.",
      "Caio da Silva não está coberto pela garantia da imunidade material, tendo em vista que as ofensas foram proferidas em um momento de recesso parlamentar, o que afasta qualquer relação com a atividade de Senador.",
      "Caio da Silva não está coberto pela garantia da imunidade material, visto que, durante o recesso parlamentar, sequer estava no território do Estado que representa na condição de Senador."
    ],
    "certa": 1,
    "porque": "Deputados e Senadores são invioláveis por suas opiniões, palavras e votos, alcançando a imunidade material as ofensas relacionadas ao exercício da atividade parlamentar, mesmo fora do Congresso e no recesso (CF/88 · Art. 53).",
    "origem": "real",
    "fonte": "FGV · OAB 16º Exame · Questão 16"
  },
  {
    "id": "real-fgv-oab16-q17",
    "leiId": "constituicao-federal",
    "numero": "36",
    "ref": "CF/88 · Art. 36",
    "area": "Constitucional",
    "q": "Determinado Governador de Estado, inconformado com decisões proferidas pelo Poder Judiciário local, que determinaram o fechamento de diversos estabelecimentos comprovadamente envolvidos com ilícitos, decidiu que os órgãos estaduais a ele subordinados não cumpririam as decisões judiciais. Alegou que os negócios desenvolvidos nesses estabelecimentos, mesmo sendo ilícitos, geravam empregos e aumentavam a arrecadação do Estado, e que o não cumprimento das ordens emanadas do Poder Judiciário se justificava em razão da repercussão econômica que o seu cumprimento teria. Das opções a seguir, assinale a que se mostra consentânea com a Constituição Federal.",
    "alts": [
      "O Presidente da República, após a requisição do Supremo Tribunal Federal, decretará a intervenção federal, dispensado, nesse caso, o controle pelo Congresso Nacional.",
      "O Governador de Estado, tendo por base a inafastável autonomia concedida aos Estados em uma organização federativa, está juridicamente autorizado a adotar o indicado posicionamento.",
      "O Presidente da República poderá decretar a intervenção federal, se provocado pelo Procurador Geral da República e com autorização prévia do Congresso Nacional, que exercerá um controle político.",
      "O Supremo Tribunal Federal, prescindindo de qualquer atuação por parte do Presidente da República, determinará, ele próprio, a intervenção federal, que será posteriormente apreciada pelo Congresso Nacional."
    ],
    "certa": 0,
    "porque": "Na desobediência a ordem ou decisão judiciária, a intervenção federal depende de requisição do Supremo Tribunal Federal e é decretada pelo Presidente da República, dispensada a apreciação pelo Congresso Nacional (CF/88 · Art. 36).",
    "origem": "real",
    "fonte": "FGV · OAB 16º Exame · Questão 17"
  },
  {
    "id": "real-fgv-oab16-q18",
    "leiId": "constituicao-federal",
    "numero": "5",
    "ref": "CF/88 · Art. 5º",
    "area": "Constitucional",
    "q": "O diretor de RH de uma multinacional da área de telecomunicações, em reunião corporativa, afirmou que o mundo globalizado vem produzindo grandes inovações, exigindo o reconhecimento de novas profissões desconhecidas até então. Feitas essas considerações, solicitou à diretoria que alterasse o quadro de cargos e funções da empresa, incluindo as seguintes profissões: gestor de mídias sociais, gerente de marketing digital e desenvolvedor de aplicativos móveis. O presidente da sociedade empresária, posicionando-se contra o pedido formulado, alegou que o exercício de qualquer atividade laborativa pressupõe a sua devida regulamentação em lei, o que ainda não havia ocorrido em relação às referidas profissões. Com base na teoria da eficácia das normas constitucionais, é correto afirmar que o presidente da sociedade empresária",
    "alts": [
      "argumentou em harmonia com a ordem constitucional, pois o dispositivo da Constituição Federal que afirma ser livre o exercício de qualquer trabalho, ofício ou profissão, atendidas as qualificações profissionais que a lei estabelecer, possui eficácia limitada, exigindo regulamentação legal para que possa produzir efeitos.",
      "apresentou argumentos contrários à ordem constitucional, pois o dispositivo da Constituição Federal que afirma ser livre o exercício de qualquer trabalho, ofício ou profissão, atendidas as qualificações profissionais que a lei estabelecer, possui eficácia contida, de modo que, inexistindo lei que regulamente o exercício da atividade profissional, é livre o seu exercício.",
      "apresentou argumentos contrários à ordem constitucional, pois o dispositivo da Constituição Federal que afirma ser livre o exercício de qualquer trabalho, ofício ou profissão, atendidas as qualificações profissionais que a lei estabelecer, possui eficácia plena, já que a liberdade do exercício profissional não pode ser restringida, mas apenas ampliada.",
      "argumentou em harmonia com a ordem constitucional, pois o dispositivo da Constituição Federal que afirma ser livre o exercício de qualquer trabalho, ofício ou profissão, atendidas as qualificações profissionais que a lei estabelecer, não possui nenhuma eficácia, devendo ser objeto de mandado de injunção para a sua devida regulamentação."
    ],
    "certa": 1,
    "porque": "É livre o exercício de qualquer trabalho, ofício ou profissão, atendidas as qualificações profissionais que a lei estabelecer, norma de eficácia contida que, sem lei regulamentadora, deixa livre o exercício (CF/88 · Art. 5º).",
    "origem": "real",
    "fonte": "FGV · OAB 16º Exame · Questão 18"
  },
  {
    "id": "real-fgv-oab16-q25",
    "leiId": "ctn",
    "numero": "175",
    "ref": "CTN · Art. 175",
    "area": "Tributário",
    "q": "A União concedeu isenção, pelo prazo de cinco anos, da Contribuição para o Financiamento da Seguridade Social (COFINS) para as indústrias de veículos automotores terrestres que cumprissem determinadas condições. Sobre a isenção tributária, é possível afirmar que",
    "alts": [
      "as indústrias de aviação podem requerer a fruição do benefício, pois a norma que concede isenção deve ser interpretada extensivamente.",
      "a União poderá, a qualquer tempo, revogar ou modificar a isenção concedida.",
      "a isenção da COFINS pode ser concedida mediante decreto, desde que a norma seja específica.",
      "as indústrias de veículos automotores terrestres não estão dispensadas do cumprimento das obrigações acessórias, pois elas são independentes da existência da obrigação principal."
    ],
    "certa": 3,
    "porque": "A isenção exclui o crédito tributário, mas a exclusão não dispensa o cumprimento das obrigações acessórias dependentes da obrigação principal ou dela consequentes (CTN · Art. 175).",
    "origem": "real",
    "fonte": "FGV · OAB 16º Exame · Questão 25"
  },
  {
    "id": "real-fgv-oab16-q26",
    "leiId": "ctn",
    "numero": "163",
    "ref": "CTN · Art. 163",
    "area": "Tributário",
    "q": "Determinado contribuinte verificou a existência de débitos vencidos de Imposto sobre a Propriedade Predial e Territorial Urbana (IPTU) e da taxa de coleta de lixo com o Município M. Os dois tributos são relativos ao ano-calendário de 2012 e se referem ao imóvel onde reside. O contribuinte pagou ao Município M montante insuficiente para a quitação de ambos os tributos. Diante de tais débitos, a autoridade administrativa municipal que recebeu o pagamento",
    "alts": [
      "determinará, primeiramente, a imputação do pagamento à taxa e, posteriormente, ao imposto.",
      "determinará o pagamento na ordem decrescente dos prazos prescricionais.",
      "determinará o pagamento na ordem crescente dos montantes.",
      "determinará, primeiramente, a imputação do pagamento ao imposto e, posteriormente, à taxa."
    ],
    "certa": 0,
    "porque": "Na imputação do pagamento, a autoridade determina primeiro as contribuições de melhoria, depois as taxas e por fim os impostos, de modo que a taxa é imputada antes do IPTU (CTN · Art. 163).",
    "origem": "real",
    "fonte": "FGV · OAB 16º Exame · Questão 26"
  },
  {
    "id": "real-fgv-oab16-q27",
    "leiId": "ctn",
    "numero": "185",
    "ref": "CTN · Art. 185",
    "area": "Tributário",
    "q": "Uma obrigação tributária referente ao Imposto sobre Circulação de Mercadorias e Serviços (ICMS) teve seu fato gerador ocorrido em 1º de junho de 2012. O débito foi objeto de lançamento em 21 de janeiro de 2014. A inscrição em dívida ativa ocorreu em 02 de junho de 2014. A execução fiscal foi ajuizada em 21 de outubro de 2014 e, em 02 de março de 2015, o juiz proferiu despacho citatório nos autos da execução fiscal. Considerando que o contribuinte devedor alienou todos os seus bens sem reservar montante suficiente para o pagamento do tributo devido, assinale a opção que indica o marco temporal, segundo o CTN, caracterizador da fraude à execução fiscal, em termos de data de alienação.",
    "alts": [
      "21 de janeiro de 2014",
      "02 de junho de 2014",
      "02 de março de 2015",
      "21 de outubro de 2014"
    ],
    "certa": 1,
    "porque": "Presume-se fraudulenta a alienação de bens por sujeito passivo em débito com a Fazenda Pública por crédito regularmente inscrito como dívida ativa, aqui em 02 de junho de 2014, sem reserva de bens suficientes (CTN · Art. 185).",
    "origem": "real",
    "fonte": "FGV · OAB 16º Exame · Questão 27"
  },
  {
    "id": "real-fgv-oab16-q31",
    "leiId": "constituicao-federal",
    "numero": "71",
    "ref": "CF/88 · Art. 71",
    "area": "Administrativo",
    "q": "O Estado X está ampliando a sua rede de esgotamento sanitário. Para tanto, celebrou contrato de obra com a empresa “Enge-X-Sane”, no valor de R$ 50.000.000,00 (cinquenta milhões de reais). A fim de permitir a conclusão das obras, com a extensão da rede de esgotamento a quatro comunidades carentes, o Estado celebrou termo aditivo com a referida empresa, no valor de R$ 10.000.000,00 (dez milhões de reais), custeados com recursos transferidos pela União, mediante convênio, elevando, assim, o valor total do contrato para R$ 60.000.000,00 (sessenta milhões de reais). Considerando que foram formuladas denúncias de sobrepreço ao Tribunal de Contas da União, assinale a afirmativa correta.",
    "alts": [
      "O Tribunal de Contas da União não tem competência para apurar eventual irregularidade, uma vez que se trata de obra pública estadual, devendo o interessado formular denúncia ao Tribunal de Contas do Estado.",
      "O Tribunal de Contas da União não tem competência para apurar eventual irregularidade, mas pode, de ofício, remeter os elementos da denúncia para o Tribunal de Contas do Estado.",
      "O Tribunal de Contas da União é competente para fiscalizar a obra e pode determinar, diante de irregularidades, a imediata sustação da execução do contrato impugnado.",
      "O Tribunal de Contas da União é competente para fiscalizar a obra e pode indicar prazo para que o órgão ou a entidade adote as providências necessárias ao exato cumprimento da lei, se verificada ilegalidade."
    ],
    "certa": 3,
    "porque": "Compete ao Tribunal de Contas da União fiscalizar a aplicação de recursos da União transferidos mediante convênio e, verificada ilegalidade, assinalar prazo para que o órgão adote as providências necessárias ao exato cumprimento da lei (CF/88 · Art. 71).",
    "origem": "real",
    "fonte": "FGV · OAB 16º Exame · Questão 31"
  },
  {
    "id": "real-fgv-oab16-q34",
    "leiId": "codigo-civil",
    "numero": "101",
    "ref": "CC · Art. 101",
    "area": "Administrativo",
    "q": "O prédio que abrigava a Biblioteca Pública do Município de Molhadinho foi parcialmente destruído em um incêndio, que arruinou quase metade do acervo e prejudicou gravemente a estrutura do prédio. Os livros restantes já foram transferidos para uma nova sede. O Prefeito de Molhadinho pretende alienar o prédio antigo, ainda cheio de entulho e escombros. Sobre o caso descrito, assinale a afirmativa correta.",
    "alts": [
      "Não é possível, no ordenamento jurídico atual, a alienação de bens públicos.",
      "O antigo prédio da biblioteca, bem público de uso especial, somente pode ser alienado após ato formal de desafetação.",
      "É possível a alienação do antigo prédio da biblioteca, por se tratar de bem público dominical.",
      "Por se tratar de um prédio com livre acesso do público em geral, trata-se de bem público de uso comum, insuscetível de alienação."
    ],
    "certa": 2,
    "porque": "Cessada a destinação do prédio à biblioteca pública, o bem é dominical e pode ser alienado, observadas as exigências da lei (CC · Art. 101).",
    "origem": "real",
    "fonte": "FGV · OAB 16º Exame · Questão 34"
  },
  {
    "id": "real-fgv-oab16-q37",
    "leiId": "codigo-civil",
    "numero": "5",
    "ref": "CC · Art. 5º",
    "area": "Civil",
    "q": "Os tutores de José consideram que o rapaz, aos 16 anos, tem maturidade e discernimento necessários para praticar os atos da vida civil. Por isso, decidem conferir ao rapaz a sua emancipação. Consultam, para tanto, um advogado, que lhes aconselha corretamente no seguinte sentido:",
    "alts": [
      "José poderá ser emancipado em procedimento judicial, com a oitiva do tutor sobre as condições do tutelado.",
      "José poderá ser emancipado via instrumento público, sendo desnecessária a homologação judicial.",
      "José poderá ser emancipado via instrumento público ou particular, sendo necessário procedimento judicial.",
      "José poderá ser emancipado por instrumento público, com averbação no registro de pessoas naturais."
    ],
    "certa": 0,
    "porque": "A menoridade cessa pela emancipação concedida por sentença do juiz, ouvido o tutor, se o menor tiver dezesseis anos completos (CC · Art. 5º).",
    "origem": "real",
    "fonte": "FGV · OAB 16º Exame · Questão 37"
  },
  {
    "id": "real-fgv-oab16-q38",
    "leiId": "codigo-civil",
    "numero": "1811",
    "ref": "CC · Art. 1.811",
    "area": "Civil",
    "q": "Márcia era viúva e tinha três filhos: Hugo, Aurora e Fiona. Aurora, divorciada, vivia sozinha e tinha dois filhos, Rui e Júlia. Márcia faleceu e Aurora renunciou à herança da mãe. Sobre a divisão da herança de Márcia, assinale a afirmativa correta.",
    "alts": [
      "Diante da renúncia de Aurora, a herança de Márcia deve ser dividida entre Hugo e Fiona, cabendo a cada um metade da herança.",
      "Diante da renúncia de Aurora, a herança de Márcia deve ser dividida entre Hugo, Fiona, Rui e Júlia, em partes iguais, cabendo a cada um 1/4 da herança.",
      "Diante da renúncia de Aurora, a herança de Márcia deve ser dividida entre Hugo, Fiona, Rui e Júlia, cabendo a Hugo e Fiona 1/3 da herança, e a Rui e Júlia 1/6 da herança para cada um.",
      "Aurora não pode renunciar à herança de sua mãe, uma vez que tal faculdade não é admitida quando se tem descendentes de primeiro grau."
    ],
    "certa": 0,
    "porque": "Ninguém pode suceder representando herdeiro renunciante, de modo que os filhos de Aurora não herdam em seu lugar e a herança se divide entre Hugo e Fiona (CC · Art. 1.811).",
    "origem": "real",
    "fonte": "FGV · OAB 16º Exame · Questão 38"
  },
  {
    "id": "real-fgv-oab16-q39",
    "leiId": "codigo-civil",
    "numero": "535",
    "ref": "CC · Art. 535",
    "area": "Civil",
    "q": "Maria entregou à sociedade empresária JL Veículos Usados um veículo Vectra, ano 2008, de sua propriedade, para ser vendido pelo valor de R$ 18.000,00. Restou acordado que o veículo ficaria exposto na loja pelo prazo máximo de 30 dias. Considerando a hipótese acima e as regras do contrato estimatório, assinale a afirmativa correta.",
    "alts": [
      "O veículo pode ser objeto de penhora pelos credores da JL Veículos Usados, mesmo que não pago integralmente o preço.",
      "A sociedade empresária JL Veículos Usados suportará a perda ou deterioração do veículo, não se eximindo da obrigação de pagar o preço ajustado, ainda que a restituição se impossibilite sem sua culpa.",
      "Ainda que não pago integralmente o preço a Maria, o veículo consignado poderá ser objeto de penhora, caso a sociedade empresária JL Veículos Usados seja acionada judicialmente por seus credores.",
      "Maria poderá dispor do veículo enquanto perdurar o contrato estimatório, com fundamento na manutenção da reserva do domínio e da posse indireta da coisa."
    ],
    "certa": 1,
    "porque": "No contrato estimatório, o consignatário não se exonera da obrigação de pagar o preço se a restituição da coisa se tornar impossível, ainda que por fato a ele não imputável (CC · Art. 535).",
    "origem": "real",
    "fonte": "FGV · OAB 16º Exame · Questão 39"
  },
  {
    "id": "real-fgv-oab16-q40",
    "leiId": "codigo-civil",
    "numero": "1220",
    "ref": "CC · Art. 1.220",
    "area": "Civil",
    "q": "Mediante o emprego de violência, Mélvio esbulhou a posse da Fazenda Vila Feliz. A vítima do esbulho, Cassandra, ajuizou ação de reintegração de posse em face de Mélvio após um ano e meio, o que impediu a concessão de medida liminar em seu favor. Passados dois anos desde a invasão, Mélvio teve que trocar o telhado da casa situada na fazenda, pois estava danificado. Passados cinco anos desde a referida obra, a ação de reintegração de posse transitou em julgado e, na ocasião, o telhado colocado por Mélvio já se encontrava severamente danificado. Diante de sua derrota, Mélvio argumentou que faria jus ao direito de retenção pelas benfeitorias erigidas, exigindo que Cassandra o reembolsasse. A respeito do pleito de Mélvio, assinale a afirmativa correta.",
    "alts": [
      "Mélvio não faz jus ao direito de retenção por benfeitorias, pois sua posse é de má-fé e as benfeitorias, ainda que necessárias, não devem ser indenizadas, porque não mais existiam quando a ação de reintegração de posse transitou em julgado.",
      "Mélvio é possuidor de boa-fé, fazendo jus ao direito de retenção por benfeitorias e devendo ser indenizado por Cassandra com base no valor delas.",
      "Mélvio é possuidor de má-fé, não fazendo jus ao direito de retenção por benfeitorias, mas deve ser indenizado por Cassandra com base no valor delas.",
      "Mélvio é possuidor de má-fé, fazendo jus ao direito de retenção por benfeitorias e devendo ser indenizado pelo valor atual delas."
    ],
    "certa": 0,
    "porque": "Ao possuidor de má-fé serão ressarcidas somente as benfeitorias necessárias, sem direito de retenção, e não cabe indenização pelo telhado que já não existia ao transitar em julgado a reintegração (CC · Art. 1.220).",
    "origem": "real",
    "fonte": "FGV · OAB 16º Exame · Questão 40"
  },
  {
    "id": "real-fgv-oab16-q41",
    "leiId": "codigo-civil",
    "numero": "936",
    "ref": "CC · Art. 936",
    "area": "Civil",
    "q": "Daniel, morador do Condomínio Raio de Luz, após consultar a convenção do condomínio e constatar a permissão de animais de estimação, realizou um sonho antigo e adquiriu um cachorro da raça Beagle. Ocorre que o animal, muito travesso, precisou dos serviços de um adestrador, pois estava destruindo móveis e sapatos do dono. Assim, Daniel contratou Cleber, adestrador renomado, para um pacote de seis meses de sessões. Findo o período do treinamento, Daniel, satisfeito com o resultado, resolve levar o cachorro para se exercitar na área de lazer do condomínio e, encontrando-a vazia, solta a coleira e a guia para que o Beagle possa correr livremente. Minutos depois, a moradora Diana, com 80 (oitenta) anos de idade, chega à área de lazer com seu neto Theo. Ao perceber a presença da octogenária, o cachorro pula em suas pernas, Diana perde o equilíbrio, cai e fratura o fêmur. Diana pretende ser indenizada pelos danos materiais e compensada pelos danos estéticos. Com base no caso narrado, assinale a opção correta.",
    "alts": [
      "Há responsabilidade civil valorada pelo critério subjetivo e solidária de Daniel e Cleber, aquele por culpa na vigilância do animal e este por imperícia no adestramento do Beagle, pelo fato de não evitarem que o cachorro avançasse em terceiros.",
      "Há responsabilidade civil valorada pelo critério objetivo e extracontratual de Daniel, havendo obrigação de indenizar e compensar os danos causados, haja vista a ausência de prova de alguma das causas legais excludentes do nexo causal, quais sejam, força maior ou culpa exclusiva da vítima.",
      "Não há responsabilidade civil de Daniel valorada pelo critério subjetivo, em razão da ocorrência de força maior, isto é, da chegada inesperada da moradora Diana, caracterizando a inevitabilidade do ocorrido, com rompimento do nexo de causalidade.",
      "Há responsabilidade valorada pelo critério subjetivo e contratual apenas de Daniel em relação aos danos sofridos por Diana; subjetiva, em razão da evidente culpa na custódia do animal; e contratual, por serem ambos moradores do Condomínio Raio de Luz."
    ],
    "certa": 1,
    "porque": "O dono do animal ressarcirá o dano por este causado, se não provar culpa da vítima ou força maior, respondendo objetivamente pelos danos da queda de Diana (CC · Art. 936).",
    "origem": "real",
    "fonte": "FGV · OAB 16º Exame · Questão 41"
  },
  {
    "id": "real-fgv-oab16-q42",
    "leiId": "codigo-civil",
    "numero": "399",
    "ref": "CC · Art. 399",
    "area": "Civil",
    "q": "Joana deu seu carro a Lúcia, em comodato, pelo prazo de 5 dias, findo o qual Lúcia não devolveu o veículo. Dois dias depois, forte tempestade danificou a lanterna e o parachoque dianteiro do carro de Joana. Inconformada com o ocorrido, Joana exigiu que Lúcia a indenizasse pelos danos causados ao veículo. Diante do fato narrado, assinale a afirmativa correta.",
    "alts": [
      "Lúcia incorreu em inadimplemento absoluto, pois não cumpriu sua prestação no termo ajustado, o que inutilizou a prestação para Joana.",
      "Lúcia não está em mora, pois Joana não a interpelou, judicial ou extrajudicialmente.",
      "Lúcia deve indenizar Joana pelos danos causados ao veículo, salvo se provar que os mesmos ocorreriam ainda que tivesse adimplido sua prestação no termo ajustado.",
      "Lúcia não responde pelos danos causados ao veículo, pois foram decorrentes de força maior."
    ],
    "certa": 2,
    "porque": "O devedor em mora responde pela impossibilidade da prestação, salvo se provar que o dano ocorreria ainda que a obrigação fosse oportunamente desempenhada (CC · Art. 399).",
    "origem": "real",
    "fonte": "FGV · OAB 16º Exame · Questão 42"
  },
  {
    "id": "real-fgv-oab16-q43",
    "leiId": "codigo-civil",
    "numero": "1477",
    "ref": "CC · Art. 1.477",
    "area": "Civil",
    "q": "A Companhia GAMA e o Banco RENDA celebraram entre si contrato de mútuo, por meio do qual a companhia recebeu do banco a quantia de R$ 500.000,00 (quinhentos mil reais), obrigando-se a restituí-la, acrescida dos juros convencionados, no prazo de três anos, contados da entrega do numerário. Em garantia do pagamento do débito, a Companhia GAMA constituiu, em favor do Banco RENDA, por meio de escritura pública levada ao cartório do registro de imóveis, direito real de hipoteca sobre determinado imóvel de sua propriedade. A Companhia GAMA, dois meses depois, celebrou outro contrato de mútuo com o Banco BETA, no valor de R$ 200.000,00 (duzentos mil reais), obrigando-se a restituir a quantia, acrescida dos juros convencionados, no prazo de dois anos, contados da entrega do numerário. Em garantia do pagamento do débito, a Companhia GAMA constituiu, em favor do Banco BETA, por meio de escritura pública levada ao cartório do registro de imóveis, uma segunda hipoteca sobre o mesmo imóvel gravado pela hipoteca do Banco RENDA. Chegado o dia do vencimento do mútuo celebrado com o Banco BETA, a Companhia GAMA não reembolsou a quantia devida ao banco, muito embora tivesse bens suficientes para honrar todas as suas dívidas. Nesse caso, é correto afirmar que",
    "alts": [
      "o Banco BETA tem direito a promover imediatamente a execução judicial da hipoteca que lhe foi conferida.",
      "a hipoteca constituída pela companhia GAMA em favor do Banco BETA é nula, uma vez que o bem objeto da garantia já se encontrava gravado por outra hipoteca.",
      "a hipoteca constituída pela GAMA em favor do Banco BETA é nula, uma vez que tal hipoteca garante dívida cujo vencimento é inferior ao da dívida garantida pela primeira hipoteca, constituída em favor do Banco RENDA.",
      "o Banco BETA não poderá promover a execução judicial da hipoteca que lhe foi conferida antes de vencida a dívida contraída pela Companhia GAMA junto ao Banco RENDA."
    ],
    "certa": 3,
    "porque": "Salvo o caso de insolvência do devedor, o credor da segunda hipoteca, embora vencida, não poderá executar o imóvel antes de vencida a primeira (CC · Art. 1.477).",
    "origem": "real",
    "fonte": "FGV · OAB 16º Exame · Questão 43"
  },
  {
    "id": "real-fgv-oab16-q44",
    "leiId": "eca",
    "numero": "2",
    "ref": "ECA · Art. 2º",
    "area": "Infância",
    "q": "O Estatuto da Criança e do Adolescente estabelece que pessoas com até doze anos de idade incompletos são consideradas crianças e aquelas entre doze e dezoito anos incompletos, adolescentes. Estabelece, ainda, o Art. 2º, parágrafo único, que “Nos casos expressos em lei, aplica-se excepcionalmente este Estatuto às pessoas entre dezoito e vinte e um anos de idade”. Partindo da análise do caráter etário descrito no enunciado, assinale a afirmativa correta.",
    "alts": [
      "O texto foi derrogado, não tendo qualquer aplicabilidade no aspecto penal, que considera a maioridade penal aos dezoito anos, não podendo, portanto, ser aplicada qualquer medida socioeducativa a pessoas entre dezoito e vinte e um anos incompletos, pois o critério utilizado para a incidência é a idade na data do julgamento e não a idade na data do fato.",
      "A proteção integral às crianças e adolescentes, primado do ECA, estendeu a proteção da norma especial aos que ainda não tenham completado a maioridade civil, nisso havendo a proteção especialmente destinada aos menores de vinte e um anos, nos âmbitos do Direito Civil e do Direito Penal.",
      "O texto destacado no parágrafo único desarmoniza-se da regra do Código Civil de 2002 que estabelece que a maioridade civil dá-se aos dezoito anos; por esse motivo, a regra indicada no enunciado não tem mais aplicabilidade no âmbito civil.",
      "Ao menor emancipado não se aplicam os princípios e as normas previstas no ECA; por isso, o estabelecido no texto transcrito, desde a entrada em vigor da norma especial em 1990, não era aplicada aos menores emancipados, exceto para fins de Direito Penal."
    ],
    "certa": 2,
    "porque": "O Estatuto aplica-se excepcionalmente às pessoas entre dezoito e vinte e um anos apenas nos casos expressos em lei, sem aplicabilidade geral no âmbito civil após a maioridade aos dezoito anos (ECA · Art. 2º).",
    "origem": "real",
    "fonte": "FGV · OAB 16º Exame · Questão 44"
  },
  {
    "id": "real-fgv-oab16-q45",
    "leiId": "eca",
    "numero": "36",
    "ref": "ECA · Art. 36",
    "area": "Infância",
    "q": "B e P, vizinhos da criança Y, cuidam do menino desde a tenra idade, quando o pai da criança faleceu e sua genitora, por motivos profissionais, mudou-se para localidade distante, fazendo visitas esporádicas ao infante, mas sempre enviando ajuda de custo para a alimentação do filho. Quando a criança completou um ano de idade, a genitora alcançou patamar financeiro estável, passando a ter meios para custear os gastos da criança também com educação, lazer, saúde etc. Assim, buscou a restituição do convívio diário com a criança Y, levando-a para morar consigo, o que gerou discordância dos vizinhos B e P, que ingressaram com Ação de Guarda e Tutela do menor, argumentando a construção de laços afetivos intensos e que a criança iria sofrer com a distância. Analise a situação e, sob o ponto de vista jurídico, assinale a afirmativa correta.",
    "alts": [
      "O afastamento da genitora do convívio cotidiano com a criança Y impede a reconstrução de laços afetivos, devendo ser, de pronto, conferida a guarda provisória aos vizinhos que o criaram e, ao final, a tutela do menor aos demandantes B e P.",
      "A reintegração à família natural, no caso, junto à mãe, deve ser priorizada em relação a outra providência, não havendo justo motivo para que a criança seja posta sob tutela na hipótese narrada, uma vez que isso demandaria a perda ou suspensão do poder familiar, o que não encontra aplicabilidade nos estritos termos do enunciado.",
      "Os vizinhos que detinham a guarda de fato da criança Y têm prioridade no exercício do encargo de tutores, considerando esse o atendimento ao melhor interesse da criança, podendo eles assumir a função mesmo que a mãe mantenha o poder familiar, ante a precariedade e provisoriedade do referido encargo jurídico.",
      "A mãe da criança Y pode anuir com o pedido de colocação da criança sob tutela se considerar que atenderá ao melhor interesse do infante, hipótese em que a sentença homologatória poderá ser revogada a qualquer tempo, caso mudem as circunstâncias que a justificaram, não fazendo, pois, coisa julgada material."
    ],
    "certa": 1,
    "porque": "O deferimento da tutela pressupõe a prévia decretação da perda ou suspensão do poder familiar, que a mãe mantém, devendo ser priorizada a reintegração à família natural (ECA · Art. 36).",
    "origem": "real",
    "fonte": "FGV · OAB 16º Exame · Questão 45"
  },
  {
    "id": "real-fgv-oab16-q46",
    "leiId": "cdc",
    "numero": "12",
    "ref": "CDC · Art. 12",
    "area": "Consumidor",
    "q": "A responsabilidade civil dos fornecedores de serviços e produtos, estabelecida pelo Código do Consumidor, reconheceu a relação jurídica qualificada pela presença de uma parte vulnerável, devendo ser observados os princípios da boa-fé, lealdade contratual, dignidade da pessoa humana e equidade. A respeito da temática, assinale a afirmativa correta.",
    "alts": [
      "A responsabilidade civil subjetiva dos fabricantes impõe ao consumidor a comprovação da existência de nexo de causalidade que o vincule ao fornecedor, mediante comprovação da culpa, invertendo-se o ônus da prova no que tange ao resultado danoso suportado.",
      "A responsabilidade civil do fabricante é subjetiva e subsidiária quando o comerciante é identificado e encontrado para responder pelo vício ou fato do produto, cabendo ao segundo a responsabilidade civil objetiva.",
      "A responsabilidade civil objetiva do fabricante somente poderá ser imputada se houver demostração dos elementos mínimos que comprovem o nexo de causalidade que justifique a ação proposta, ônus esse do consumidor.",
      "A inversão do ônus da prova nas relações de consumo é questão de ordem pública e de imputação imediata, cabendo ao fabricante a carga probatória frente ao consumidor, em razão da responsabilidade civil objetiva."
    ],
    "certa": 2,
    "porque": "O fabricante responde, independentemente da existência de culpa, pelos danos de defeitos de seus produtos, cabendo ao consumidor demonstrar os elementos mínimos do nexo de causalidade (CDC · Art. 12).",
    "origem": "real",
    "fonte": "FGV · OAB 16º Exame · Questão 46"
  },
  {
    "id": "real-fgv-oab16-q47",
    "leiId": "cdc",
    "numero": "107",
    "ref": "CDC · Art. 107",
    "area": "Consumidor",
    "q": "As negociações mercantis adotaram uma nova ordem quando o Código de Defesa do Consumidor foi implementado no sistema jurídico nacional. A norma visa a proteger a parte mais frágil econômica e tecnicamente de práticas abusivas, conferindo-lhe a tutela do Art. 4º, I, do CDC, que consagra a presunção de vulnerabilidade absoluta geral inerente a todos os consumidores. Essa nova ordem ainda conferiu especial atenção à Convenção Coletiva adotada em outros ramos do Direito, passando também a constituir forma de equacionamento de conflitos nas relações de consumo antes mesmo da judicialização das questões, ou mesmo se antecipando à instalação dos litígios. A respeito da Convenção Coletiva de Consumo, prevista no microssistema do Código de Defesa do Consumidor, assinale a afirmativa correta.",
    "alts": [
      "A Convenção regularmente constituída torna-se obrigatória a partir da assinatura dos legitimados, dispensando-se o registro do instrumento em cartório de títulos e documentos.",
      "A Convenção não poderá regulamentar as relações de consumo no que diz respeito ao preço e às garantias de produtos e serviços, atribuições do Departamento de Proteção e Defesa do Consumidor.",
      "A Convenção regularmente constituída vincula os signatários, mas, caso o fornecedor se desligue da entidade celebrante à qual estava vinculado, eximir-se-á do cumprimento do estabelecido.",
      "A Convenção firmada por entidades civis de consumidores e associações de fornecedores somente obrigará os filiados às entidades signatárias."
    ],
    "certa": 3,
    "porque": "A convenção coletiva de consumo somente obrigará os filiados às entidades signatárias (CDC · Art. 107).",
    "origem": "real",
    "fonte": "FGV · OAB 16º Exame · Questão 47"
  },
  {
    "id": "real-fgv-oab16-q50",
    "leiId": "codigo-civil",
    "numero": "1032",
    "ref": "CC · Art. 1.032",
    "area": "Empresarial",
    "q": "Terezinha, sócia minoritária e administradora da sociedade Z & Cia. Ltda., com participação de 23% no capital social, foi excluída da sociedade por ter se apropriado de bens sociais e alienado-os de forma fraudulenta. A exclusão extrajudicial observou todos os requisitos legais, tendo sido inclusive, aprovada em assembleia própria, com quórum superior à metade do capital social. Após a deliberação, foi alterado o contrato social com a nova composição societária e realizado o arquivamento na Junta Comercial. Efetuado o registro da alteração contratual, Z & Cia. Ltda. deverá",
    "alts": [
      "realizar a liquidação das quotas de Terezinha, com base no último balanço aprovado; a ex-sócia não responderá pelas obrigações sociais anteriores porque, na sociedade limitada, sua responsabilidade é restrita ao valor do capital social.",
      "ser dissolvida, cabendo aos sócios remanescentes investir o liquidante em suas funções; a ex-sócia receberá o valor de suas quotas, apurado com base em balanço especial, no curso da liquidação, após o pagamento aos credores.",
      "reduzir compulsoriamente o capital, sendo vedado aos demais sócios suprir o valor da quota de Terezinha; esta responderá subsidiariamente pelas obrigações sociais até dois anos contados da data da deliberação que a excluiu da sociedade.",
      "realizar a liquidação das quotas de Terezinha, com base em balanço especial; a ex-sócia responderá pelas obrigações sociais anteriores, até dois anos após a averbação da resolução da sociedade na Junta Comercial."
    ],
    "certa": 3,
    "porque": "A exclusão do sócio não o exime da responsabilidade pelas obrigações sociais anteriores até dois anos após averbada a resolução da sociedade, liquidando-se suas quotas com base em balanço especial (CC · Art. 1.032).",
    "origem": "real",
    "fonte": "FGV · OAB 16º Exame · Questão 50"
  },
  {
    "id": "real-fgv-oab16-q51",
    "leiId": "codigo-civil",
    "numero": "1188",
    "ref": "CC · Art. 1.188",
    "area": "Empresarial",
    "q": "Uma das obrigações da sociedade empresária é seguir um sistema de contabilidade, mecanizado ou não, com base na escrituração uniforme de seus livros, em correspondência com a documentação respectiva, e levantar anualmente o balanço patrimonial e o de resultado econômico. A partir do exposto, assinale a afirmativa correta.",
    "alts": [
      "A ausência de autenticação dos instrumentos de escrituração na Junta Comercial não impede que os livros da sociedade empresária sejam utilizados em juízo como prova documental a seu favor.",
      "Em razão da evolução tecnológica, passou a ser vedada a escrituração manual do Livro Diário, devendo a sociedade empresária adotar livros digitais para a escrituração de suas operações.",
      "O balanço patrimonial deverá exprimir, com fidelidade e clareza, a situação real da empresa e indicará o ativo e o passivo distintamente.",
      "Os assentos lançados nos livros da sociedade empresária, por qualquer dos contabilistas encarregados de sua escrituração, não obrigam a pessoa jurídica, se tais livros não estiverem autenticados na Junta Comercial."
    ],
    "certa": 2,
    "porque": "O balanço patrimonial deverá exprimir, com fidelidade e clareza, a situação real da empresa e indicará, distintamente, o ativo e o passivo (CC · Art. 1.188).",
    "origem": "real",
    "fonte": "FGV · OAB 16º Exame · Questão 51"
  },
  {
    "id": "real-fgv-oab16-q52",
    "leiId": "propriedade-industrial",
    "numero": "6",
    "ref": "Lei 9.279/1996 · Art. 6º",
    "area": "Empresarial",
    "q": "A respeito dos legitimados, assinale a opção que indica as pessoas que podem requerer patente de invenção ou modelo de utilidade, de acordo com a Lei nº 9.279/96.",
    "alts": [
      "O próprio autor, se maior de 18 anos, os herdeiros ou sucessores do autor, o cessionário ou o empregador ou tomador de serviços, no caso de patente desenvolvida por empregado ou prestador de serviço.",
      "O próprio autor, os herdeiros ou sucessores do autor, o cessionário ou aquele a quem a lei ou o contrato de trabalho ou de prestação de serviços determinar que pertença a titularidade da patente ou do modelo de utilidade.",
      "O próprio autor, pessoa natural ou sociedade empresária, o cessionário da patente ou aquele a quem a lei ou o contrato de trabalho ou de prestação de serviços determinar que pertença a titularidade da patente ou do modelo de utilidade.",
      "O próprio autor, os herdeiros ou sucessores do autor até 5 (cinco) anos da data do óbito, o cessionário ou o empregador ou tomador de serviços, no caso de patente desenvolvida por empregado ou prestador de serviço."
    ],
    "certa": 1,
    "porque": "A patente poderá ser requerida pelo autor, pelos herdeiros ou sucessores, pelo cessionário ou por aquele a quem a lei ou o contrato de trabalho ou de prestação de serviços determinar que pertença a titularidade (Lei 9.279/1996 · Art. 6º).",
    "origem": "real",
    "fonte": "FGV · OAB 16º Exame · Questão 52"
  },
  {
    "id": "real-fgv-oab16-q53",
    "leiId": "cpc",
    "numero": "780",
    "ref": "CPC · Art. 780",
    "area": "Processo",
    "q": "Daniel possui uma pequena mercearia e costuma aceitar cheques de seus clientes, como forma de pagamento. Ocorre que, no último mês, três dos cheques apresentados no prazo foram devolvidos por insuficiência de fundos. Daniel não obteve êxito na cobrança amigável, não lhe restando, portanto, outra alternativa senão recorrer ao Poder Judiciário. Com base nessa situação hipotética, assinale a afirmativa correta.",
    "alts": [
      "Daniel pode cumular várias execuções, sendo o mesmo devedor, ainda que fundadas em títulos diferentes e diversa a forma do processo, desde que o juízo seja competente para todas.",
      "É vedado ao juiz examinar de ofício os requisitos que autorizam a cumulação de execuções.",
      "Daniel pode cumular várias execuções, fundadas em títulos diferentes, ainda que diversos os devedores, desde que para todas elas seja competente o juízo e idêntica a forma do processo.",
      "Daniel pode cumular várias execuções, sendo o mesmo devedor, ainda que fundadas em títulos diversos, desde que seja competente o juízo e haja identidade na forma do processo."
    ],
    "certa": 3,
    "porque": "O exequente pode cumular várias execuções, ainda que fundadas em títulos diferentes, quando o executado for o mesmo e para todas forem competentes o mesmo juízo e idêntico o procedimento (CPC · Art. 780).",
    "origem": "real",
    "fonte": "FGV · OAB 16º Exame · Questão 53"
  },
  {
    "id": "real-fgv-oab16-q56",
    "leiId": "cpc",
    "numero": "80",
    "ref": "CPC · Art. 80",
    "area": "Processo",
    "q": "A repressão à má-fé processual é disciplinada em diversas fontes normativas que orientam a aplicação do direito. A multa por litigância de má-fé pode ser aplicada ao autor, réu e interveniente e mesmo ao causídico, o que deve ser apurado em ação própria, baseada no Estatuto da OAB. Partindo do tema em questão, analise as situações do cotidiano forense apresentadas a seguir e assinale a única em que restou caracterizada a ocorrência de má-fé processual.",
    "alts": [
      "A propositura de várias ações idênticas quanto às partes, à causa de pedir e ao pedido, distribuídas a juízos distintos, com nomen iuris diversos, objetivando concessão de medida liminar e revisão de cláusulas de um mesmo contrato, configura má-fé processual de conduta temerária.",
      "A propositura de ação cautelar de exibição de documentos e, sucessivamente, a propositura de ação de revisão de contrato, gerando a perda do objeto da primeira por motivo superveniente, caracteriza conduta despida de probidade e merece a aplicação da multa por litigância de má-fé.",
      "O protocolo intempestivo de petição intercorrente e de recurso geram, indubitavelmente, a presunção de má-fé do signatário, ao buscar postergar o feito e gerar tumulto processual, cabendo a aplicação de multa em tais hipóteses.",
      "Na impugnação ao cumprimento de sentença, quando o fundamento do pedido disser respeito a excesso na execução, a lei estabelece ser imprescindível que o impugnante aponte o valor que entende correto, sob pena de rejeição da medida impugnativa e a presunção de litigância de má-fé pela postergação do feito."
    ],
    "certa": 0,
    "porque": "Considera-se litigante de má-fé aquele que proceder de modo temerário em qualquer incidente ou ato do processo, como propor várias ações idênticas em juízos distintos para obter liminar (CPC · Art. 80).",
    "origem": "real",
    "fonte": "FGV · OAB 16º Exame · Questão 56"
  },
  {
    "id": "real-fgv-oab16-q57",
    "leiId": "cpc",
    "numero": "642",
    "ref": "CPC · Art. 642",
    "area": "Processo",
    "q": "Márcio faleceu, deixando bens imóveis e móveis a inventariar, assim como filho capaz e Antonieta, viúva, então casada pelo regime de comunhão parcial de bens. Além dos bens, Márcio deixou dívidas tributárias e débito vencido e exigível em favor de Carlos. Analisando os aspectos processuais do inventário, assinale a afirmativa correta.",
    "alts": [
      "Carlos possui legitimidade para requerer a habilitação de seu crédito junto ao juízo do inventário a qualquer tempo no processo de inventário.",
      "É dado a Carlos requerer o recebimento de seu crédito por meio da adjudicação dos bens já reservados, mediante concordância dos herdeiros.",
      "O Ministério Público e a Fazenda Pública não possuem legitimidade concorrente para requerer a abertura do inventário judicial por ocasião do falecimento de Márcio.",
      "O credor de Antonieta não goza de legitimidade concorrente para requerer a abertura do inventário judicial."
    ],
    "certa": 1,
    "porque": "Se o credor do espólio requerer que, em vez de dinheiro, lhe sejam adjudicados os bens já reservados para o pagamento, o juiz deferirá o pedido, concordando todas as partes (CPC · Art. 642).",
    "origem": "real",
    "fonte": "FGV · OAB 16º Exame · Questão 57"
  },
  {
    "id": "real-fgv-oab16-q58",
    "leiId": "inquilinato",
    "numero": "19",
    "ref": "Lei 8.245/1991 · Art. 19",
    "area": "Civil",
    "q": "Ludmila é proprietária de imóvel residencial locado a Renato por mais de três anos, não chegando a um acordo para fixação do valor do aluguel no momento do seu reajuste. Diante do impasse quanto ao valor, Renato ajuizou ação revisional de aluguel sem pedido de fixação de aluguel provisório, atendendo a todos os requisitos da petição inicial, bem como colacionando documentação consistente em vários laudos de corretores de imóveis atestando qual seria o novo valor de mercado pretendido para o aluguel mensal. Citada, Ludmila respondeu apresentando contestação, colacionando vários laudos de corretores de imóveis atestando que o valor de mercado seria duas vezes superior ao indicado por Renato em sua petição inicial. Acerca da ação revisional de aluguel, assinale a afirmativa correta.",
    "alts": [
      "Diante do impasse contratual, tanto Ludmila quanto Renato têm legitimidade para ajuizamento da ação revisional de aluguel.",
      "O valor fixado pela sentença proferida na ação revisional ajuizada por Renato não produzirá retroativos à citação.",
      "Na ação revisional de aluguel ajuizada por Renato, é dado ao magistrado liminarmente fixar alugueres provisórios de ofício, quando fornecidos pelas partes elementos suficientes.",
      "No caso narrado, a fixação de alugueres provisórios pelo magistrado não pode ser objeto de pedido de revisão por Ludmila, em nenhuma hipótese, antes da audiência de conciliação."
    ],
    "certa": 0,
    "porque": "Não havendo acordo, o locador ou o locatário, após três anos de vigência do contrato, poderão pedir revisão judicial do aluguel, tendo ambos legitimidade para a ação revisional (Lei 8.245/1991 · Art. 19).",
    "origem": "real",
    "fonte": "FGV · OAB 16º Exame · Questão 58"
  },
  {
    "id": "real-fgv-oab16-q59",
    "leiId": "codigo-penal",
    "numero": "29",
    "ref": "CP · Art. 29",
    "area": "Penal",
    "q": "Maria Joaquina, empregada doméstica de uma residência, profundamente apaixonada pelo vizinho Fernando, sem que este soubesse, escuta sua conversa com uma terceira pessoa acordando o furto da casa em que ela trabalha durante os dias de semana à tarde. Para facilitar o sucesso da operação de seu amado, ela deixa a porta aberta ao sair do trabalho. Durante a empreitada criminosa, sem saber que a porta da frente se encontrava destrancada, Fernando e seu comparsa arrombam a porta dos fundos, ingressam na residência e subtraem diversos objetos. Diante desse quadro fático, assinale a opção que apresenta a correta responsabilidade penal de Maria Joaquina.",
    "alts": [
      "Deverá responder pelo mesmo crime de Fernando, na qualidade de partícipe, eis que contribuiu de alguma forma para o sucesso da empreitada criminosa ao não denunciar o plano.",
      "Deverá responder pelo crime de furto qualificado pelo concurso de agentes, afastada a qualificadora do rompimento de obstáculo, por esta não se encontrar na linha de seu conhecimento.",
      "Não deverá responder por qualquer infração penal, sendo a sua participação irrelevante para o sucesso da empreitada criminosa.",
      "Deverá responder pelo crime de omissão de socorro."
    ],
    "certa": 2,
    "porque": "Quem, de qualquer modo, concorre para o crime incide nas penas a este cominadas, na medida de sua culpabilidade, mas a participação de Maria Joaquina foi irrelevante para o furto, pois Fernando entrou arrombando a porta dos fundos, sem usar a porta deixada aberta (CP · Art. 29).",
    "origem": "real",
    "fonte": "FGV · OAB 16º Exame · Questão 59"
  },
  {
    "id": "real-fgv-oab16-q60",
    "leiId": "codigo-penal",
    "numero": "26",
    "ref": "CP · Art. 26",
    "area": "Penal",
    "q": "Patrício e Luiz estavam em um bar, quando o primeiro, mediante ameaça de arma de fogo, obriga o último a beber dois copos de tequila. Luiz ficou inteiramente embriagado. A dupla, então, deixou o local, sendo que Patrício conduzia Luiz, que caminhava com muitas dificuldades. Ao encontrarem Juliana, que caminhava sozinha pela calçada, Patrício e Luiz, se utilizando da arma que era portada pelo primeiro, constrangeram-na a com eles praticar sexo oral, sendo flagrados por populares que passavam ocasionalmente pelo local, ocorrendo a prisão em flagrante. Denunciados pelo crime de estupro, no curso da instrução, mediante perícia, restou constatado que Patrício era possuidor de doença mental grave e que, quando da prática do fato, era inteiramente incapaz de entender o caráter ilícito do seu comportamento, situação, aliás, que permanece até o momento do julgamento. Também ficou demonstrado que, no momento do crime, Luiz estava completamente embriagado. O Ministério Público requereu a condenação dos acusados. Não havendo dúvida com relação ao injusto, tecnicamente, a defesa técnica dos acusados deverá requerer, nas alegações finais,",
    "alts": [
      "a absolvição dos acusados por força da inimputabilidade, aplicando, porém, medida de segurança para ambos.",
      "a absolvição de Luiz por ausência de culpabilidade em razão da embriaguez culposa e a absolvição imprópria de Patrício, com aplicação, para este, de medida de segurança.",
      "a absolvição de Luiz por ausência de culpabilidade em razão da embriaguez completa decorrente de força maior e a absolvição imprópria de Patrício, com aplicação, para este, de medida de segurança.",
      "a absolvição imprópria de Patrício, com a aplicação de medida de segurança, e a condenação de Luiz na pena mínima, porque a embriaguez nunca exclui a culpabilidade."
    ],
    "certa": 2,
    "porque": "É isento de pena o agente que, por doença mental, era inteiramente incapaz de entender o caráter ilícito do fato, cabendo absolvição imprópria com medida de segurança para Patrício, e a embriaguez completa de Luiz, decorrente de força maior, exclui a culpabilidade (CP · Art. 26).",
    "origem": "real",
    "fonte": "FGV · OAB 16º Exame · Questão 60"
  },
  {
    "id": "real-fgv-oab16-q61",
    "leiId": "codigo-penal",
    "numero": "110",
    "ref": "CP · Art. 110",
    "area": "Penal",
    "q": "Felipe, menor de 21 anos de idade e reincidente, no dia 10 de abril de 2009, foi preso em flagrante pela prática do crime de roubo. Foi solto no curso da instrução e acabou condenado em 08 de julho de 2010, nos termos do pedido inicial, ficando a pena acomodada em 04 anos de reclusão em regime fechado e multa de 10 dias, certo que houve a compensação da agravante da reincidência com a atenuante da menoridade. A decisão transitou em julgado para ambas as partes em 20 de julho de 2010. Foi expedido mandado de prisão e Felipe nunca veio a ser preso. Considerando a questão fática, assinale a afirmativa correta.",
    "alts": [
      "A extinção da punibilidade pela prescrição da pretensão executória ocorrerá em 20 de julho de 2016.",
      "A extinção da punibilidade pela prescrição da pretensão executória ocorreu em 20 de julho de 2014.",
      "A extinção da punibilidade pela prescrição da pretensão executória ocorrerá em 20 de julho de 2022.",
      "A extinção da punibilidade pela prescrição da pretensão executória ocorrerá em 20 de novembro de 2015."
    ],
    "certa": 3,
    "porque": "A prescrição executória regula-se pela pena aplicada de quatro anos, com prazo de oito anos reduzido à metade pela menoridade e aumentado de um terço pela reincidência, totalizando cinco anos e quatro meses do trânsito em julgado (CP · Art. 110).",
    "origem": "real",
    "fonte": "FGV · OAB 16º Exame · Questão 61"
  },
  {
    "id": "real-fgv-oab16-q62",
    "leiId": "codigo-penal",
    "numero": "24",
    "ref": "CP · Art. 24",
    "area": "Penal",
    "q": "Carlos e seu filho de dez anos caminhavam por uma rua com pouco movimento e bastante escura, já de madrugada, quando são surpreendidos com a vinda de um cão pitbull na direção deles. Quando o animal iniciou o ataque contra a criança, Carlos, que estava armado e tinha autorização para assim se encontrar, efetuou um disparo na direção do cão, que não foi atingido, ricocheteando a bala em uma pedra e acabando por atingir o dono do animal, Leandro, que chegava correndo em sua busca, pois notou que ele fugira clandestinamente da casa. A vítima atingida veio a falecer, ficando constatado que Carlos não teria outro modo de agir para evitar o ataque do cão contra o seu filho, não sendo sua conduta tachada de descuidada. Diante desse quadro, assinale a opção que apresenta a situação jurídica de Carlos.",
    "alts": [
      "Carlos atuou em legítima defesa de seu filho, devendo responder, porém, pela morte de Leandro.",
      "Carlos atuou em estado de necessidade defensivo, devendo responder, porém, pela morte de Leandro.",
      "Carlos atuou em estado de necessidade e não deve responder pela morte de Leandro.",
      "Carlos atuou em estado de necessidade putativo, razão pela qual não deve responder pela morte de Leandro."
    ],
    "certa": 2,
    "porque": "Age em estado de necessidade quem pratica o fato para salvar de perigo atual, que não provocou nem podia de outro modo evitar, direito próprio ou alheio, não respondendo Carlos pela morte de Leandro (CP · Art. 24).",
    "origem": "real",
    "fonte": "FGV · OAB 16º Exame · Questão 62"
  },
  {
    "id": "real-fgv-oab16-q63",
    "leiId": "codigo-penal",
    "numero": "77",
    "ref": "CP · Art. 77",
    "area": "Penal",
    "q": "Moura, maior de 70 anos, primário e de bons antecedentes, mediante grave ameaça, subtraiu o relógio da vítima Lúcia, avaliado em R$ 550,00 (quinhentos e cinquenta reais). Cerca de 45 minutos após a subtração, Moura foi procurado e localizado pelos policiais que foram avisados do ocorrido, sendo a coisa subtraída recuperada, não sofrendo a vítima qualquer prejuízo patrimonial. O fato foi confessado e Moura foi condenado pela prática do crime de roubo simples, ficando a pena acomodada em 04 anos de reclusão em regime aberto e multa de 10 dias. Procurado pela família do acusado, você, como advogado poderá apelar, buscando",
    "alts": [
      "o reconhecimento da forma tentada do roubo.",
      "a aplicação do sursis da pena.",
      "o reconhecimento da atipicidade comportamental por força da insignificância.",
      "a redução da pena abaixo do mínimo legal, em razão das atenuantes da confissão espontânea e da senilidade."
    ],
    "certa": 1,
    "porque": "A execução da pena privativa de liberdade não superior a quatro anos poderá ser suspensa quando o condenado for maior de setenta anos, cabendo o sursis a Moura (CP · Art. 77).",
    "origem": "real",
    "fonte": "FGV · OAB 16º Exame · Questão 63"
  },
  {
    "id": "real-fgv-oab16-q64",
    "leiId": "codigo-penal",
    "numero": "123",
    "ref": "CP · Art. 123",
    "area": "Penal",
    "q": "Paloma, sob o efeito do estado puerperal, logo após o parto, durante a madrugada, vai até o berçário onde acredita encontrar-se seu filho recém-nascido e o sufoca até a morte, retornando ao local de origem sem ser notada. No dia seguinte, foi descoberta a morte da criança e, pelo circuito interno do hospital, é verificado que Paloma foi a autora do crime. Todavia, constatou-se que a criança morta não era o seu filho, que se encontrava no berçário ao lado, tendo ela se equivocado quanto à vítima desejada. Diante desse quadro, Paloma deverá responder pelo crime de",
    "alts": [
      "homicídio culposo.",
      "homicídio doloso simples.",
      "infanticídio.",
      "homicídio doloso qualificado."
    ],
    "certa": 2,
    "porque": "Matar, sob a influência do estado puerperal, o próprio filho, durante o parto ou logo após, é infanticídio, não afastado pelo equívoco quanto à criança atingida (CP · Art. 123).",
    "origem": "real",
    "fonte": "FGV · OAB 16º Exame · Questão 64"
  },
  {
    "id": "real-fgv-oab16-q65",
    "leiId": "cpp",
    "numero": "17",
    "ref": "CPP · Art. 17",
    "area": "Processo",
    "q": "O inquérito policial pode ser definido como um procedimento investigatório prévio, cuja principal finalidade é a obtenção de indícios para que o titular da ação penal possa propô-la contra o suposto autor da infração penal. Sobre o tema, assinale a afirmativa correta.",
    "alts": [
      "A exigência de indícios de autoria e materialidade para oferecimento de denúncia torna o inquérito policial um procedimento indispensável.",
      "O despacho que indeferir o requerimento de abertura de inquérito policial é irrecorrível.",
      "O inquérito policial é inquisitivo, logo o defensor não poderá ter acesso aos elementos informativos que nele constem, ainda que já documentados.",
      "A autoridade policial, ainda que convencida da inexistência do crime, não poderá mandar arquivar os autos do inquérito já instaurado."
    ],
    "certa": 3,
    "porque": "A autoridade policial não poderá mandar arquivar autos de inquérito, ainda que convencida da inexistência do crime (CPP · Art. 17).",
    "origem": "real",
    "fonte": "FGV · OAB 16º Exame · Questão 65"
  },
  {
    "id": "real-fgv-oab16-q66",
    "leiId": "cpp",
    "numero": "92",
    "ref": "CPP · Art. 92",
    "area": "Processo",
    "q": "Melinda Cunha foi denunciada pela prática do crime de bigamia. Ocorre que existe ação em curso no juízo cível onde se discute a validade do primeiro casamento celebrado pela denunciada. Entendendo o magistrado penal que a existência da infração penal depende da solução da controvérsia no juízo cível e que esta é séria e fundada, estaremos diante de",
    "alts": [
      "prejudicial obrigatória, o que levará à suspensão do processo criminal e do prazo prescricional.",
      "prejudicial facultativa, podendo o magistrado suspender o processo por, no máximo, 06 meses.",
      "prejudicial obrigatória, o que levará à suspensão do processo criminal, mas não do curso do prazo prescricional.",
      "prejudicial facultativa, podendo o magistrado suspender o processo por, no máximo, 01 ano."
    ],
    "certa": 0,
    "porque": "Se a existência da infração depender de controvérsia séria e fundada sobre o estado civil das pessoas, a ação penal fica suspensa até a decisão no juízo cível, prejudicial obrigatória que também suspende o prazo prescricional (CPP · Art. 92).",
    "origem": "real",
    "fonte": "FGV · OAB 16º Exame · Questão 66"
  },
  {
    "id": "real-fgv-oab16-q67",
    "leiId": "constituicao-federal",
    "numero": "109",
    "ref": "CF/88 · Art. 109",
    "area": "Processo",
    "q": "Juan da Silva foi autor de uma contravenção penal, em detrimento dos interesses da Caixa Econômica Federal, empresa pública. Praticou, ainda, outra contravenção em conexão, dessa vez em detrimento dos bens do Banco do Brasil, sociedade de economia mista. Dessa forma, para julgá-lo será competente",
    "alts": [
      "a Justiça Estadual, pelas duas infrações.",
      "a Justiça Federal, no caso da contravenção praticada em detrimento da Caixa Econômica Federal, e Justiça Estadual, no caso da infração em detrimento do Banco do Brasil.",
      "a Justiça Federal, pelas duas infrações.",
      "a Justiça Federal, no caso de contravenção praticada em detrimento do Banco do Brasil, e Justiça Estadual pela infração em detrimento da Caixa Econômica Federal."
    ],
    "certa": 0,
    "porque": "Compete aos juízes federais processar infrações penais em detrimento de empresa pública, excluídas as contravenções, de modo que as duas contravenções são julgadas pela Justiça Estadual (CF/88 · Art. 109).",
    "origem": "real",
    "fonte": "FGV · OAB 16º Exame · Questão 67"
  },
  {
    "id": "real-fgv-oab16-q69",
    "leiId": "juizados",
    "numero": "82",
    "ref": "Lei 9.099/1995 · Art. 82",
    "area": "Processo",
    "q": "Scott procurou um advogado, pois tinha a intenção de ingressar com queixa-crime contra dois vizinhos que vinham lhe injuriando constantemente. Narrados os fatos e conferida procuração com poderes especiais, o patrono da vítima ingressou com a ação penal no Juizado Especial Criminal, órgão efetivamente competente, contudo o magistrado rejeitou a queixa apresentada. Dessa decisão do magistrado caberá",
    "alts": [
      "recurso em sentido estrito, no prazo de 05 dias.",
      "apelação, no prazo de 05 dias.",
      "recurso em sentido estrito, no prazo de 02 dias.",
      "apelação, no prazo de 10 dias."
    ],
    "certa": 3,
    "porque": "Da decisão de rejeição da denúncia ou queixa caberá apelação, interposta no prazo de dez dias (Lei 9.099/1995 · Art. 82).",
    "origem": "real",
    "fonte": "FGV · OAB 16º Exame · Questão 69"
  },
  {
    "id": "real-fgv-oab16-q71",
    "leiId": "clt",
    "numero": "193",
    "ref": "CLT · Art. 193",
    "area": "Trabalho",
    "q": "Hugo, José e Luiz são colegas de trabalho na mesma empresa. Hugo trabalha diretamente com o transporte de material inflamável, de modo permanente, nas dependências da empresa. José faz a rendição de Hugo durante o intervalo para alimentação e, no restante do tempo, exerce a função de teleoperador. Luiz também exerce a função de teleoperador. Acontece que, no intervalo para a alimentação, Luiz pega carona com José no transporte de inflamáveis, cujo trajeto dura cerca de dois minutos. Diante dessa situação, assinale a afirmativa correta.",
    "alts": [
      "Como Hugo, José e Luiz têm contato com inflamáveis, os três têm direito ao adicional de periculosidade.",
      "Apenas Hugo, que lida diretamente com os inflamáveis em toda a jornada, tem direito ao adicional de periculosidade.",
      "Hugo faz jus ao adicional de periculosidade integral; José, ao proporcional ao tempo de exposição ao inflamável; e Luiz não tem direito ao adicional, sendo certo que a empresa não exerce qualquer atividade na área de eletricidade.",
      "Hugo e José têm direito ao adicional de periculosidade. Luiz não faz jus ao direito respectivo."
    ],
    "certa": 3,
    "porque": "São perigosas as atividades que impliquem exposição permanente a inflamáveis, fazendo jus ao adicional Hugo e José, de contato permanente e intermitente, mas não Luiz, de contato apenas eventual (CLT · Art. 193).",
    "origem": "real",
    "fonte": "FGV · OAB 16º Exame · Questão 71"
  },
  {
    "id": "real-fgv-oab16-q72",
    "leiId": "clt",
    "numero": "487",
    "ref": "CLT · Art. 487",
    "area": "Trabalho",
    "q": "Patrícia recebeu a comunicação de sua dispensa em 05/05/2013, e na carta constava que o aviso prévio seria trabalhado. Após 15 (quinze) dias do curso do aviso prévio, Patrícia adoeceu gravemente, entrando em gozo de benefício previdenciário de auxílio-doença por 60 (sessenta) dias. Entretanto, ao que seria o prazo final do aviso prévio, Patrícia foi dispensada e a empresa consignou as verbas rescisórias, não pagando o reajuste da data-base da categoria, ocorrida no curso do aviso prévio. Sobre o caso apresentado, assinale a afirmativa correta.",
    "alts": [
      "Os efeitos da dispensa, no caso de concessão de auxílio-doença no curso do aviso prévio, só se concretizam depois de expirado o benefício previdenciário. Portanto, a empresa só poderia dispensar Patrícia depois disso, devendo pagar a diferença salarial decorrente do reajuste da data-base, com reflexos nas verbas rescisórias.",
      "A empresa errou apenas com relação a não pagar as diferenças salariais do reajuste da data-base, pois ocorreu no curso do contrato de emprego, dada a projeção do aviso prévio. No mais, não há efeitos, já que o auxílio-doença não tem o condão de prorrogar o contrato de trabalho já terminado.",
      "A empresa está correta, já que a manifestação de vontade da dispensa se deu antes do auxílio-doença e antes da data-base da categoria, logo configurado ato jurídico perfeito.",
      "A dispensa fica prorrogada, mas não há alteração pecuniária, pois a comunicação da dispensa já havia ocorrido e a projeção do aviso prévio é mera ficção jurídica."
    ],
    "certa": 0,
    "porque": "Concedido auxílio-doença no curso do aviso prévio, os efeitos da dispensa só se concretizam depois de expirado o benefício, e o reajustamento salarial coletivo no curso do aviso beneficia a empregada pré-avisada (CLT · Art. 487).",
    "origem": "real",
    "fonte": "FGV · OAB 16º Exame · Questão 72"
  },
  {
    "id": "real-fgv-oab16-q74",
    "leiId": "clt",
    "numero": "458",
    "ref": "CLT · Art. 458",
    "area": "Trabalho",
    "q": "João trabalha na área de vendas em uma empresa de cigarros. Recebe do empregador, em razão do seu cargo, moradia e pagamento da conta de luz do apartamento, além de ter veículo cedido com combustível. Tal se dá em razão da necessidade do trabalho, dado que João trabalha em local distante de grande centro, sendo responsável pela distribuição e venda dos produtos na região. Além disso, João recebe uma quota mensal de 10 pacotes de cigarro por mês, independentemente de sua remuneração, não sendo necessário prestar contas do que faz com os cigarros. A partir do caso narrado, assinale a afirmativa correta.",
    "alts": [
      "Os valores relativos à habitação, à energia elétrica e ao veículo integram a remuneração de João, por serem salário-utilidade, mas não o cigarro, por ser nocivo à saúde.",
      "Os valores de habitação e veículo integram a remuneração de João. A energia elétrica e o combustível, não, pois já incorporados, respectivamente, na habitação e no veículo. O valor do cigarro não é integrado, face à nocividade à saúde.",
      "Nenhum dos valores da utilidade integram a remuneração de João.",
      "Tratando-se de salário in natura, todos os valores integram a remuneração de João, pois são dados com a ideia de contraprestação aos serviços."
    ],
    "certa": 2,
    "porque": "Utilidades fornecidas em razão da necessidade do trabalho, como moradia, energia e veículo, não integram a remuneração, e em caso algum é permitido o pagamento com drogas nocivas, como o cigarro (CLT · Art. 458).",
    "origem": "real",
    "fonte": "FGV · OAB 16º Exame · Questão 74"
  },
  {
    "id": "real-fgv-oab16-q75",
    "leiId": "clt",
    "numero": "71",
    "ref": "CLT · Art. 71",
    "area": "Trabalho",
    "q": "As sociedades empresárias ALFA e BETA, que atuam no ramo hoteleiro, foram fiscalizadas pela autoridade competente e multadas porque concediam intervalo de 30 minutos para refeição aos empregados que tinham carga horária de trabalho superior a 6 horas diárias. Ambas recorreram administrativamente da multa aplicada, sendo que a sociedade empresária ALFA alegou e comprovou que a redução da pausa alimentar havia sido acertada em acordo individual feito diretamente com todos os empregados, e a sociedade empresária BETA alegou e comprovou que a redução havia sido autorizada pela Superintendência Regional do Trabalho. De acordo com a Constituição, a CLT e o entendimento sumulado pelo TST, assinale a afirmativa correta.",
    "alts": [
      "As duas sociedades empresárias estão erradas, pois o intervalo mínimo a ser respeitado seria de uma hora para refeição e descanso.",
      "A sociedade empresária BETA não deveria ser multada, pois a autoridade administrativa autorizou no seu caso a redução do intervalo.",
      "As duas sociedades empresárias estão corretas, pois a diminuição da pausa alimentar tem justificativa jurídica e deve ser respeitada.",
      "A sociedade empresária ALFA não deveria ser multada, pois a Constituição Federal reconhece os acordos individuais em razão da autonomia privada."
    ],
    "certa": 1,
    "porque": "O limite mínimo de uma hora para repouso ou refeição poderá ser reduzido por ato da autoridade administrativa competente, não bastando acordo individual com os empregados (CLT · Art. 71).",
    "origem": "real",
    "fonte": "FGV · OAB 16º Exame · Questão 75"
  },
  {
    "id": "real-fgv-oab16-q76",
    "leiId": "clt",
    "numero": "852-A",
    "ref": "CLT · Art. 852-A",
    "area": "Trabalho",
    "q": "Antônio é assistente administrativo na sociedade empresária Setler Conservação Ltda., que presta serviços terceirizados à União. Ele está com o seu contrato em vigor, mas não recebeu o ticket refeição dos últimos doze meses, o que alcança o valor de R$ 2.400,00 (R$ 200,00 em cada mês). Em razão dessa irregularidade, estimulada pela ausência de fiscalização por parte da União, Antônio pretende cobrar o ticket por meio de reclamação trabalhista contra a empregadora e o tomador dos serviços, objetivando garantir deste a responsabilidade subsidiária, na forma da Súmula 331 do TST. Diante da hipótese, assinale a afirmativa correta.",
    "alts": [
      "A ação deverá seguir o procedimento ordinário, vez que há litisconsórcio passivo, sendo, em razão disso, obrigatório o rito comum.",
      "A ação deverá seguir o procedimento sumaríssimo, uma vez que o valor do pedido é inferior a 40 salários mínimos.",
      "A ação tramitará pelo rito ordinário porque um dos réus é ente público.",
      "O autor poderá optar pelo procedimento que lhe seja mais vantajoso."
    ],
    "certa": 2,
    "porque": "Estão excluídas do procedimento sumaríssimo as demandas em que é parte a Administração Pública direta, autárquica e fundacional, tramitando a ação pelo rito ordinário por ser a União um dos réus (CLT · Art. 852-A).",
    "origem": "real",
    "fonte": "FGV · OAB 16º Exame · Questão 76"
  },
  {
    "id": "real-fgv-oab16-q77",
    "leiId": "clt",
    "numero": "872",
    "ref": "CLT · Art. 872",
    "area": "Trabalho",
    "q": "Julgado dissídio coletivo entre uma categoria profissional e a patronal, em que foram concedidas algumas vantagens econômicas à categoria dos empregados, estas não foram cumpridas de imediato pela empresa Alfa Ltda. Diante disso, o sindicato profissional decidiu ajuizar ação de cumprimento em face da empresa. Sobre o caso apresentado, assinale a afirmativa correta.",
    "alts": [
      "Deverá aguardar o trânsito em julgado da decisão, para ajuizar a referida ação.",
      "Poderá ajuizar a ação, pois o trânsito em julgado da sentença normativa é dispensável.",
      "Não juntada a certidão de trânsito em julgado da sentença normativa, o feito será extinto sem resolução de mérito.",
      "Incabível a ação de cumprimento, no caso."
    ],
    "certa": 1,
    "porque": "Deixando o empregador de satisfazer o pagamento conforme a decisão normativa, o sindicato pode apresentar reclamação juntando certidão da decisão, sendo dispensável o trânsito em julgado (CLT · Art. 872).",
    "origem": "real",
    "fonte": "FGV · OAB 16º Exame · Questão 77"
  },
  {
    "id": "real-fgv-oab16-q79",
    "leiId": "clt",
    "numero": "790-B",
    "ref": "CLT · Art. 790-B",
    "area": "Trabalho",
    "q": "Jairo requereu adicional de periculosidade em ação trabalhista movida em face de seu empregador. A gratuidade de justiça foi deferida e o perito realizou o laudo para receber ao final da demanda, tudo nos termos e nas limitações de valores fixados pelo Conselho Superior da Justiça do Trabalho. Contudo, não foi constatada atividade em situação que ensejasse o pagamento do adicional pretendido. Diante disso, assinale a afirmativa correta.",
    "alts": [
      "A União fica responsável pelo pagamento dos honorários periciais.",
      "Como Jairo é beneficiário da gratuidade de justiça, está isento do pagamento de custas; logo, não poderá custear os honorários do perito, que ficam dispensados.",
      "A parte ré fica responsável pelo custeio da perícia, face à inversão do ônus da prova pela hipossuficiência do empregado.",
      "Jairo deverá custear os honorários parceladamente ou compensá-los com o que vier a receber no restante da demanda."
    ],
    "certa": 0,
    "porque": "Sendo sucumbente na pretensão objeto da perícia o beneficiário da gratuidade de justiça, a União responde pelo pagamento dos honorários periciais (CLT · Art. 790-B).",
    "origem": "real",
    "fonte": "FGV · OAB 16º Exame · Questão 79"
  }
];
