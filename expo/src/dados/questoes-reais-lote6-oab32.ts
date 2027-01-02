// Questões REAIS de prova oficial pública — LOTE 6 (2027-01-02):
// FGV, Exame de Ordem Unificado OAB 32º (XXXII, 13/06/2021),
// 1ª fase, Tipo 1 (Branca). O rodapé do caderno traz a data
// original de 07/03/2021; a prova foi aplicada em 13/06/2021,
// como consta do gabarito oficial.
// Caderno, gabarito definitivo e comunicado de anulação
// oficiais (s.oab.org.br):
// 32 caderno Tipo 1
// https://s.oab.org.br/arquivos/2021/06/c9115bff-9ec7-4ff3-a8d6-30022c5a0b86.pdf
// 32 gabaritos definitivos
// https://s.oab.org.br/arquivos/2021/06/a55fd796-bb53-4a73-afa7-69ba239926b5.pdf
// 32 comunicado de anulação das questões 45, 55 e 61 do Tipo 1
// (15/06/2021)
// https://s.oab.org.br/arquivos/2021/06/d5559ce2-4005-47ad-a5ef-7a6f78a96588.pdf
// Hashes SHA-256 conferidos na coleta:
// 32 caderno   40bbbfe9258dd2e662234f155cb23a3d0fb343dc490ddfc6ed85e01646e689b1
// 32 gabarito  1ca915bdb463a6491406b70503813856e0ceb94584aba12632757012555e7a91
// 32 comunicado 8e85bc482bd5c199bb1ef34abdde417c60afe4c2f41eff56ebe91e1e2cc97877
// Nota sobre as anulações: um segundo comunicado oficial, de
// 22/06/2021, anulou também as questões 3 e 74 do Tipo 1; não
// foi localizado o PDF dele no s.oab.org.br, e a conferência
// foi feita em cópia do documento oficial
// (https://arquivos.qconcursos.com/concurso/justificativa/33888/oab-2020-xxxii-exame-de-ordem-unificado-justificativa.pdf,
// SHA-256 020674064f72e4a41e65dd976dd01451bdc3c4e269dbc6ee6551e88521a6157e).
// As cinco anuladas (3, 45, 55, 61 e 74) constam com letra no
// gabarito definitivo, mas ficaram fora, como nos lotes
// anteriores. "certa" é o índice da letra do gabarito
// definitivo (A=0, B=1, C=2, D=3).
// Examinadas 80; entraram 58 ligadas a artigo existente do
// pacote (31 leis).
// Fora: 22 — 5 anuladas (questões 3, 45, 55, 61 e 74), 2 de
// Filosofia (questões 9 e 10) e 15 sem artigo claro no pacote
// (questões 6 e 7: só Código de Ética e Disciplina sem âncora
// no EAOAB; questão 14: Lei 13.300/2016 (mandado de injunção);
// questão 18: Convenção Americana sobre Direitos Humanos/Caso
// Velásquez Rodríguez; questão 19: Decreto 8.727/2016 (nome
// social); questão 20: homologação de sentença estrangeira sem
// artigo único claro no pacote; questão 21: Lei 13.445/2017
// (Migração); questão 28: Lei 8.112/1990 (processo
// administrativo disciplinar); questão 29: Lei 11.079/2004
// (parceria público-privada); questão 30: prescrição da
// improbidade na redação anterior à Lei 14.230/2021, que não
// corresponde ao texto atual do art. 23 da Lei 8.429/1992 no
// pacote; questão 31: servidão administrativa/Decreto-Lei
// 3.365/1941; questão 33: LC 140/2011 (competência ambiental);
// questão 47: nota promissória/Lei Uniforme de Genebra;
// questão 70: Lei 6.019/1974 (trabalho temporário); questão
// 77: Lei 5.584/1970 (dissídio de alçada)).
// Licença/uso: questão de exame público com fonte citada, tese do
// ato oficial (Lei 9.610/1998, art. 8º, IV); nenhuma licença da
// FGV/OAB foi concedida nem é alegada — uso comercial em app pago
// pede confirmação de advogado (ver ATRIBUICOES.md). Enunciado e
// alternativas são os da prova; o "porque" é da Lexia, ligado ao
// artigo do pacote. Alternativas são embaralhadas na exibição.
// Integração em questoes.ts é do coordenador (este arquivo ainda
// não é importado).
import type { Questao } from "./questoes.ts";

export const QUESTOES_REAIS_LOTE6_OAB32: Questao[] = [
  {
    "id": "real-fgv-oab32-q1",
    "leiId": "estatuto-advocacia",
    "numero": "7",
    "ref": "EAOAB · Art. 7º",
    "area": "Processo",
    "q": "A advogada Clotilde, em manifestação oral em juízo, proferiu algumas palavras sobre o adversário processual de seu cliente. Na ocasião, a pessoa mencionada alegou que teria sido vítima de crime de injúria. Considerando o disposto no Estatuto da Advocacia e da OAB, é correto afirmar que",
    "alts": [
      "as palavras proferidas podem constituir crime de injúria, a fim de se tutelar a adequada condução da atividade jurisdicional. Além disso, Clotilde poderá responder disciplinarmente perante a OAB pelos excessos que tiver cometido.",
      "a imunidade profissional conferida a Clotilde assegura que as palavras proferidas não constituem injúria, tampouco são passíveis de responsabilização disciplinar perante a OAB, independentemente da alegação de excesso.",
      "a imunidade profissional conferida a Clotilde assegura que as palavras proferidas não constituem injúria. Contudo, ela poderá responder disciplinarmente perante a OAB pelos excessos que tiver cometido.",
      "as palavras proferidas podem constituir crime de injúria, a fim de se tutelar a adequada condução da atividade jurisdicional. Contudo, não são passíveis de responsabilização disciplinar perante a OAB, independentemente da alegação de excesso."
    ],
    "certa": 2,
    "porque": "O advogado tem imunidade profissional pelas manifestações no exercício da atividade, sem prejuízo das sanções disciplinares pelos excessos (EAOAB · Art. 7º).",
    "origem": "real",
    "fonte": "FGV · OAB 32º Exame · Questão 1"
  },
  {
    "id": "real-fgv-oab32-q2",
    "leiId": "estatuto-advocacia",
    "numero": "7-A",
    "ref": "EAOAB · Art. 7º-A",
    "area": "Processo",
    "q": "Maria, advogada, adotou o recém-nascido João. A fim de organizar sua rotina, Maria verifica que tem contestação a apresentar em quinze dias e audiência agendada em quarenta dias, em processos distintos, nos quais figura como única advogada das partes que representa. Sobre a situação apresentada, assinale a afirmativa correta.",
    "alts": [
      "Maria, ao comparecer ao fórum para a realização da audiência, terá direito a reserva de vaga na garagem.",
      "Maria terá preferência de ordem para a realização da audiência, mediante comprovação de sua condição.",
      "Maria terá o prazo para apresentar a contestação interrompido, desde que notifique o cliente por escrito.",
      "Maria, ao comparecer ao fórum para a realização da audiência, não deverá ser submetida a detectores de metais e aparelhos de raio X, se estiver acompanhada de João."
    ],
    "certa": 1,
    "porque": "A advogada adotante tem preferência na ordem das audiências realizadas a cada dia, mediante comprovação de sua condição (EAOAB · Art. 7º-A).",
    "origem": "real",
    "fonte": "FGV · OAB 32º Exame · Questão 2"
  },
  {
    "id": "real-fgv-oab32-q4",
    "leiId": "cpc",
    "numero": "10",
    "ref": "CPC · Art. 10",
    "area": "Processo",
    "q": "O advogado Gerson responde a processo disciplinar perante a OAB pela prática de infração prevista na Lei nº 8.906/94. No curso do feito, dá-se a apreciação, pelo órgão julgador, de matéria processual sobre a qual se entendeu cabível decisão de ofício. Não é conferida oportunidade de manifestação sobre tal matéria à defesa de Gerson. Considerando o caso narrado, assinale a afirmativa correta.",
    "alts": [
      "Em grau recursal, é vedada decisão com base em fundamento sobre o qual não foi dada oportunidade de manifestação à defesa de Gerson, ainda que se trate de matéria que se deva decidir de ofício. Excepcionam-se, dessa regra, as medidas de urgência previstas na Lei nº 8.906/94. Por sua vez, em primeiro grau, cuidando-se de matéria de ordem pública, passível de decisão de ofício, ou tratando-se de medidas de urgência previstas na Lei nº 8.906/94, autoriza-se a apreciação sem que seja facultada prévia manifestação às partes.",
      "Em qualquer grau de julgamento, é vedada decisão com base em fundamento sobre o qual não foi dada oportunidade de manifestação à defesa de Gerson, ainda que se trate de matéria sobre a qual se deva decidir de ofício. Excepcionam-se dessa regra as medidas de urgência previstas na Lei nº 8.906/94.",
      "Em grau recursal, é vedada decisão com base em fundamento sobre o qual não foi dada oportunidade de manifestação à defesa de Gerson, ainda que se trate de matéria que se deva decidir de ofício. Tal vedação abrange, inclusive, as medidas de urgência previstas na Lei nº 8.906/94. Por sua vez, em primeiro grau, tratando-se de matéria de ordem pública, passível de decisão de ofício, ou em caso de medidas de urgência, autoriza-se a apreciação sem que seja facultada prévia manifestação às partes.",
      "Em qualquer grau de julgamento, é vedada decisão com base em fundamento sobre o qual não foi dada oportunidade de manifestação à defesa de Gerson, ainda que se cuide de matéria sobre a qual se deva decidir de ofício, ou que se trate de medidas de urgência previstas na Lei nº 8.906/94."
    ],
    "certa": 1,
    "porque": "Em grau algum de jurisdição se decide com base em fundamento sem oportunidade de manifestação, ainda que de ofício, ressalvadas as tutelas de urgência (CPC · Art. 10).",
    "origem": "real",
    "fonte": "FGV · OAB 32º Exame · Questão 4"
  },
  {
    "id": "real-fgv-oab32-q5",
    "leiId": "estatuto-advocacia",
    "numero": "7",
    "ref": "EAOAB · Art. 7º",
    "area": "Processo",
    "q": "O advogado Júnior foi procurado pela família de João, preso em razão da decretação de prisão temporária em certo estabelecimento prisional. Dirigindo-se ao local, Júnior foi informado que João é considerado um preso de alta periculosidade pelo sistema prisional, tendo em vista o cometimento de diversos crimes violentos, inclusive contra um advogado, integração a organização criminosa e descobrimento de um plano de fuga a ser executado pelo mesmo grupo. Diante de tais circunstâncias, o diretor do estabelecimento conduziu Júnior a uma sala especial, onde poderia conversar com João na presença de um agente prisional destinado a garantir a segurança do próprio Júnior e dos demais. Além disso, foi exigida a apresentação de procuração pelo advogado antes de deixar o estabelecimento prisional. Considerando o caso narrado, assinale a afirmativa correta.",
    "alts": [
      "É exigível a apresentação de procuração. Quanto às condições exigidas para a realização da entrevista, por serem devidamente justificadas, não indicam violação de direitos.",
      "Não é exigível a apresentação de procuração. Já as condições exigidas para a realização da entrevista violam direitos e implicam o cometimento de fato penalmente típico pelo diretor do estabelecimento.",
      "É exigível a apresentação de procuração. Já as condições exigidas para a realização da entrevista indicam violação de direitos, devendo ser combatidas por meio das medidas judiciais cabíveis, tais como a impetração de habeas corpus.",
      "Não é exigível a apresentação de procuração. Já as condições exigidas para a realização da entrevista indicam violação de direitos, devendo ser combatidas por meio das medidas judiciais cabíveis, tais como a impetração de habeas corpus, não se tratando de fato tipificado penalmente."
    ],
    "certa": 1,
    "porque": "É direito do advogado comunicar-se com cliente preso, pessoal e reservadamente, mesmo sem procuração; violar essa prerrogativa é fato penalmente típico (EAOAB · Art. 7º).",
    "origem": "real",
    "fonte": "FGV · OAB 32º Exame · Questão 5"
  },
  {
    "id": "real-fgv-oab32-q8",
    "leiId": "estatuto-advocacia",
    "numero": "15",
    "ref": "EAOAB · Art. 15",
    "area": "Processo",
    "q": "A sociedade de advogados “A e B Advogados” está sediada no Rio de Janeiro. Entretanto, em razão das circunstâncias de mercado dos seus clientes, verificou que seria necessário ao bom desempenho das suas atividades profissionais constituir uma filial em São Paulo. No que se refere ao ato de constituição da filial e a atuação dos sócios, assinale a afirmativa correta.",
    "alts": [
      "O ato de constituição da filial deve ser averbado no registro da sociedade e arquivado no Conselho Seccional de São Paulo, ficando todos seus sócios obrigados à inscrição suplementar junto ao Conselho Seccional de São Paulo.",
      "O ato de constituição da filial deve ser averbado no registro da sociedade e arquivado no Conselho Seccional de São Paulo, ficando obrigados à inscrição suplementar junto ao Conselho Seccional de São Paulo apenas aqueles sócios que habitualmente exercerem a profissão naquela localidade, considerando-se habitualidade a intervenção judicial que exceder cinco causas por ano.",
      "O ato de constituição da filial deve ser averbado no registro da sociedade e arquivado no Conselho Seccional do Rio de Janeiro, ficando obrigados à inscrição suplementar junto ao Conselho Seccional de São Paulo apenas aqueles sócios que habitualmente exercerem a profissão naquela localidade, considerando-se habitualidade a intervenção judicial que exceder cinco causas por ano.",
      "O ato de constituição da filial deve ser averbado no registro da sociedade e arquivado no Conselho Seccional do Rio de Janeiro, ficando todos seus sócios obrigados à inscrição suplementar junto ao Conselho Seccional de São Paulo."
    ],
    "certa": 0,
    "porque": "O ato de constituição de filial é averbado no registro da sociedade e arquivado no Conselho Seccional onde ela se instalar, ficando os sócios obrigados à inscrição suplementar (EAOAB · Art. 15).",
    "origem": "real",
    "fonte": "FGV · OAB 32º Exame · Questão 8"
  },
  {
    "id": "real-fgv-oab32-q11",
    "leiId": "constituicao-federal",
    "numero": "164",
    "ref": "CF/88 · Art. 164",
    "area": "Constitucional",
    "q": "Em razão de profunda crise fiscal vivenciada pela República Delta, que teve como consequência a diminuição drástica de suas receitas tributárias, o governo do país resolveu recorrer a um empréstimo, de forma a obter os recursos financeiros necessários para que o Tesouro Nacional pudesse honrar os compromissos assumidos. Neste sentido, o Presidente da República, seguindo os trâmites institucionais exigidos, recorre ao Banco Central, a fim de obter os referidos recursos a juros mais baixos que os praticados pelos bancos privados nacionais ou internacionais. Se situação similar viesse a ocorrer na República Federativa do Brasil, segundo o nosso sistema jurídico-constitucional, o Banco Central",
    "alts": [
      "teria que conceder o empréstimo, como instituição integrante do Poder Executivo, mas observando o limite máximo de cinquenta por cento de suas reservas.",
      "não poderia conceder o referido empréstimo para o Tesouro Nacional brasileiro, com base em expressa disposição constante na Constituição Federal de 1988.",
      "avaliaria as condições concretas do caso, podendo, ou não, conceder o empréstimo, atuando em bases semelhantes às utilizadas pela iniciativa privada.",
      "não poderia fazê-lo em termos que viessem a colocar em risco a saúde financeira da instituição, embora esteja obrigado a realizar o empréstimo."
    ],
    "certa": 1,
    "porque": "É vedado ao Banco Central conceder, direta ou indiretamente, empréstimos ao Tesouro Nacional (CF/88 · Art. 164).",
    "origem": "real",
    "fonte": "FGV · OAB 32º Exame · Questão 11"
  },
  {
    "id": "real-fgv-oab32-q12",
    "leiId": "constituicao-federal",
    "numero": "210",
    "ref": "CF/88 · Art. 210",
    "area": "Constitucional",
    "q": "No Munícipio Alfa, 20% (vinte por cento) da população pertence a uma comunidade indígena. Hoje, o Município vive uma grande polêmica, porque alguns líderes da referida comunidade têm protestado contra a política educacional do Município, segundo a qual o ensino fundamental deve ser ofertado exclusivamente em língua portuguesa, rejeitando a possibilidade de a língua materna da comunidade indígena ser também utilizada no referido processo educacional. Sobre a posição defendida pelos referidos líderes da comunidade indígena, segundo o sistema jurídico-constitucional brasileiro, assinale a afirmativa correta.",
    "alts": [
      "Encontra base na Constituição de 1988, que, respeitando uma posição multiculturalista, abdica de definir uma língua específica como idioma oficial no território brasileiro.",
      "Não encontra fundamento na Constituição da República, que estabelece a língua portuguesa como a única língua passível de ser utilizada no ensino fundamental.",
      "Alicerça-se na Constituição de 1988, que assegura aos membros da comunidade indígena o direito de, no processo de aprendizagem do ensino fundamental, utilizar sua língua materna.",
      "Não se alicerça na Constituição de 1988, principalmente porque o reconhecimento da nacionalidade brasileira ao indígena tem por condição a capacidade deste último de se comunicar em língua portuguesa."
    ],
    "certa": 2,
    "porque": "No ensino fundamental regular, às comunidades indígenas é assegurada a utilização de suas línguas maternas e processos próprios de aprendizagem (CF/88 · Art. 210).",
    "origem": "real",
    "fonte": "FGV · OAB 32º Exame · Questão 12"
  },
  {
    "id": "real-fgv-oab32-q13",
    "leiId": "constituicao-federal",
    "numero": "86",
    "ref": "CF/88 · Art. 86",
    "area": "Constitucional",
    "q": "No dia 1º de janeiro de 2015, foi eleito o Presidente da República Alfa, para um mandato de quatro anos. Pouco depois, já no exercício do cargo, foi denunciado pelo Ministério Público de Alfa por ter sido flagrado cometendo o crime (comum) de lesão corporal contra um parente. Embora o referido crime não guarde nenhuma relação com o exercício da função, o Presidente da República Alfa mostra-se temeroso com a possibilidade de ser imediatamente afastado do exercício da presidência e preso. Se a situação ocorrida na República Alfa acontecesse no Brasil, segundo o sistema jurídico-constitucional brasileiro, dar-se-ia",
    "alts": [
      "o afastamento do Presidente da República se o Senado Federal deliberasse dessa maneira por maioria absoluta.",
      "a permanência do Presidente da República no exercício da função, embora tenha que responder pelo crime cometido após a finalização do seu mandato.",
      "o afastamento do Presidente da República se, após autorização da Câmara dos Deputados, houvesse sua condenação pelo Supremo Tribunal Federal.",
      "a autorização para que o Presidente da República finalizasse o seu mandato, caso o Senado Federal assim decidisse, após manifestação da Câmara dos Deputados."
    ],
    "certa": 1,
    "porque": "Na vigência do mandato, o Presidente da República não pode ser responsabilizado por atos estranhos ao exercício de suas funções (CF/88 · Art. 86).",
    "origem": "real",
    "fonte": "FGV · OAB 32º Exame · Questão 13"
  },
  {
    "id": "real-fgv-oab32-q15",
    "leiId": "constituicao-federal",
    "numero": "137",
    "ref": "CF/88 · Art. 137",
    "area": "Constitucional",
    "q": "Durante pronunciamento em rede nacional, o Presidente da República é alertado por seus assessores sobre a ocorrência de um ataque balístico, em solo pátrio, oriundo de país fronteiriço ao Brasil. Imediatamente, anuncia que tal agressão armada não ficará sem resposta. Após reunir-se com o Conselho da República e o Conselho de Defesa Nacional, solicita autorização ao Congresso Nacional para decretar o estado de sítio e adotar as seguintes medidas: I – a população que reside nas proximidades da área atacada deve permanecer dentro de suas casas ou em abrigos indicados pelo governo; II – imposição de restrições relativas à inviolabilidade da correspondência e ao sigilo das comunicações. A partir do enunciado proposto, com base na ordem constitucional vigente, assinale a afirmativa correta.",
    "alts": [
      "Cabe ao Congresso Nacional decidir, por maioria absoluta, sobre a decretação do estado de sítio, visto que as medidas propostas pelo Presidente da República revelam-se compatíveis com a ordem constitucional.",
      "Além de as medidas a serem adotadas serem incompatíveis com a ordem constitucional, a resposta à agressão armada estrangeira é causa de decretação do estado de defesa, mas não do estado de sítio.",
      "Embora as medidas a serem adotadas guardem compatibilidade com a ordem constitucional, a decretação do estado de sítio prescinde de prévia aprovação pelo Congresso Nacional.",
      "Cabe ao Congresso Nacional decidir, por maioria simples, sobre a instituição do estado de sítio, mas as medidas propostas pelo Presidente apresentam flagrante inconstitucionalidade."
    ],
    "certa": 0,
    "porque": "A declaração de guerra ou resposta a agressão armada estrangeira autoriza o estado de sítio, decidido pelo Congresso Nacional por maioria absoluta (CF/88 · Art. 137).",
    "origem": "real",
    "fonte": "FGV · OAB 32º Exame · Questão 15"
  },
  {
    "id": "real-fgv-oab32-q16",
    "leiId": "constituicao-federal",
    "numero": "30",
    "ref": "CF/88 · Art. 30",
    "area": "Constitucional",
    "q": "A Constituição do Estado Alfa, em seu Art. 32, dispõe que “os vencimentos dos servidores públicos municipais da administração direta e indireta são pagos até o último dia de cada mês, corrigindo-se monetariamente seus valores se o pagamento se der além desse prazo”. Considerando os termos do preceito mencionado, assinale a afirmativa correta.",
    "alts": [
      "Embora a CRFB/88 preconize ser de competência dos Municípios dispor sobre assuntos de interesse local, incumbe à União legislar, privativamente, sobre a organização administrativa e financeira dos entes federados; logo, o Art. 32 da Constituição do Estado Alfa é inconstitucional.",
      "Apesar de o Art. 32 da Constituição do Estado Alfa não apresentar vício formal de inconstitucionalidade, ele apresenta vício de ordem material, pois a CRFB/88 dispõe que os vencimentos dos servidores públicos devem ser pagos até o quinto dia útil do mês subsequente.",
      "O Art. 32 da Constituição do Estado Alfa não padece de vício de inconstitucionalidade, pois a CRFB/88 autoriza os Estados a dispor sobre a organização administrativa dos entes municipais que se encontram em sua circunscrição territorial.",
      "O referido dispositivo da Constituição do Estado Alfa é inconstitucional porque, ao estabelecer regra afeta aos servidores municipais, viola, com isso, a autonomia municipal para disciplinar a matéria."
    ],
    "certa": 3,
    "porque": "Compete aos Municípios legislar sobre assuntos de interesse local, como o pagamento de seus servidores, sem interferência da Constituição estadual (CF/88 · Art. 30).",
    "origem": "real",
    "fonte": "FGV · OAB 32º Exame · Questão 16"
  },
  {
    "id": "real-fgv-oab32-q17",
    "leiId": "constituicao-federal",
    "numero": "58",
    "ref": "CF/88 · Art. 58",
    "area": "Constitucional",
    "q": "Deputados Federais da oposição articularam-se na Câmara dos Deputados e obtiveram apoio de 1/3 (um terço) dos respectivos membros para instaurarem Comissão Parlamentar de Inquérito (CPI), visando a apurar supostos ilícitos praticados pelo Presidente da República. Para evitar que integrantes da base governista se imiscuíssem e atrapalhassem as investigações, foi deliberado que somente integrantes dos partidos oposicionistas comporiam a Comissão. Diante do caso hipotético narrado, com base na ordem constitucional vigente, assinale a afirmativa correta.",
    "alts": [
      "O procedimento está viciado porque não foi atingido o quórum mínimo de maioria simples, exigido pela Constituição de 1988, para a instauração da Comissão Parlamentar de Inquérito.",
      "O procedimento encontra-se viciado porque não assegurou a representação proporcional dos partidos ou blocos parlamentares que participam da Casa Legislativa.",
      "O procedimento encontra-se viciado em razão da inobservância do quórum mínimo exigido, de maioria absoluta.",
      "O procedimento narrado não apresenta quaisquer vícios de ordem material e formal, estando de acordo com os preceitos da Constituição de 1988."
    ],
    "certa": 1,
    "porque": "Na constituição das comissões, inclusive de inquérito, assegura-se a representação proporcional dos partidos ou blocos parlamentares (CF/88 · Art. 58).",
    "origem": "real",
    "fonte": "FGV · OAB 32º Exame · Questão 17"
  },
  {
    "id": "real-fgv-oab32-q22",
    "leiId": "ctn",
    "numero": "186",
    "ref": "CTN · Art. 186",
    "area": "Tributário",
    "q": "A sociedade empresária Quitutes da Vó Ltda. teve sua falência decretada, tendo dívidas de obrigação tributária principal relativas a tributos e multas, dívida de R$ 300.000,00 decorrente de acidente de trabalho, bem como dívidas civis com garantia real. Diante desse cenário, assinale a afirmativa correta.",
    "alts": [
      "O crédito tributário de obrigação principal tem preferência sobre as dívidas civis com garantia real.",
      "A dívida decorrente de acidente de trabalho tem preferência sobre o crédito tributário de obrigação principal.",
      "O crédito tributário decorrente de multas tem preferência sobre a dívida de R$ 300.000,00 decorrente de acidente de trabalho.",
      "O crédito relativo às multas tem preferência sobre o crédito tributário de obrigação principal."
    ],
    "certa": 1,
    "porque": "O crédito tributário prefere a qualquer outro, ressalvados os créditos decorrentes da legislação do trabalho ou do acidente de trabalho (CTN · Art. 186).",
    "origem": "real",
    "fonte": "FGV · OAB 32º Exame · Questão 22"
  },
  {
    "id": "real-fgv-oab32-q23",
    "leiId": "constituicao-federal",
    "numero": "155",
    "ref": "CF/88 · Art. 155",
    "area": "Tributário",
    "q": "Maria Silva, que, durante sua vida, foi domiciliada no Distrito Federal, faleceu deixando um apartamento no Rio de Janeiro e um automóvel que, embora registrado no DETRAN do Amazonas, atualmente está em uso por um de seus herdeiros no Ceará. O inventário está em curso no Distrito Federal. Quanto ao Imposto de Transmissão Causa Mortis e Doação – ITCMD devido, assinale a afirmativa correta.",
    "alts": [
      "O ITCMD referente ao apartamento compete ao Distrito Federal, local onde o inventário está sendo processado.",
      "O ITCMD referente ao automóvel compete ao Ceará, local onde o bem está sendo usado.",
      "O ITCMD referente ao automóvel compete ao Distrito Federal, local onde o inventário está sendo processado.",
      "O ITCMD referente ao automóvel compete ao Amazonas, local onde o bem está registrado."
    ],
    "certa": 2,
    "porque": "O ITCMD sobre bem móvel compete ao Estado onde se processar o inventário, domicílio do de cujus (CF/88 · Art. 155).",
    "origem": "real",
    "fonte": "FGV · OAB 32º Exame · Questão 23"
  },
  {
    "id": "real-fgv-oab32-q24",
    "leiId": "ctn",
    "numero": "43",
    "ref": "CTN · Art. 43",
    "area": "Tributário",
    "q": "Rodrigo, em janeiro de 2018, objetivando melhorar o seu inglês, mudou-se para a Austrália para realizar um intercâmbio de 5 (cinco) meses, sem, contudo, prestar qualquer tipo de informação à Secretaria da Receita Federal do Brasil. Durante o seu intercâmbio, precisando aumentar sua renda, Rodrigo prestou alguns serviços no exterior, recebendo por mês o equivalente a R$ 20.000,00 (vinte mil reais), totalizando R$ 100.000,00 (cem mil reais) ao longo dos cinco meses. Tais valores foram tributados na Austrália. Em abril do ano seguinte, Rodrigo questiona você sobre se deve declarar tais rendimentos à Secretaria da Receita Federal do Brasil, para fins de apuração do Imposto sobre a Renda de Pessoa Física (IRPF). Sobre a hipótese formulada e considerando que o Brasil não possui convenção internacional com a Austrália para evitar a bitributação, assinale a afirmativa correta.",
    "alts": [
      "Como os rendimentos foram obtidos no exterior, o Fisco Federal não possui competência para cobrá-los; sendo assim, Rodrigo não deve declará-los.",
      "Como os rendimentos foram tributados no exterior, Rodrigo não deve declará-los, sob pena de bitributação.",
      "Rodrigo não está obrigado a declarar e recolher o IRPF, uma vez que os rendimentos obtidos no exterior estão alcançados por imunidade.",
      "Os rendimentos de Rodrigo deverão ser declarados e tributados, uma vez que, tratando-se de residente fiscal no Brasil, a tributação do imposto sobre a renda independe da origem dos rendimentos."
    ],
    "certa": 3,
    "porque": "A incidência do imposto de renda independe da origem dos rendimentos, alcançando o residente fiscal no Brasil também pela renda obtida no exterior (CTN · Art. 43).",
    "origem": "real",
    "fonte": "FGV · OAB 32º Exame · Questão 24"
  },
  {
    "id": "real-fgv-oab32-q25",
    "leiId": "constituicao-federal",
    "numero": "154",
    "ref": "CF/88 · Art. 154",
    "area": "Tributário",
    "q": "Decretado estado de calamidade pública financeira, o Presidente da República edita Medida Provisória (MP), instituindo, temporariamente, imposto extraordinário, incidente sobre os serviços de qualquer natureza, a ser suprimido, gradativamente, no prazo máximo de 5 (cinco) anos. Em seu último parágrafo, a MP prevê que entra em vigor e passa a gerar efeitos a partir da sua publicação, o que se dá em 20/12/2019. Assinale a opção que apresenta o vício da referida Medida Provisória, tal como editada.",
    "alts": [
      "À Lei Complementar, e não a uma MP, cabe instituir impostos extraordinários.",
      "A instituição de impostos extraordinários só é permitida na iminência ou no caso de guerra externa.",
      "À União é vedado cobrar tributos no mesmo exercício financeiro em que haja sido publicada a lei que os instituiu ou aumentou.",
      "A referida MP viola a competência constitucional privativa dos Municípios para instituir impostos sobre serviços de qualquer natureza."
    ],
    "certa": 1,
    "porque": "A União só pode instituir imposto extraordinário na iminência ou no caso de guerra externa (CF/88 · Art. 154).",
    "origem": "real",
    "fonte": "FGV · OAB 32º Exame · Questão 25"
  },
  {
    "id": "real-fgv-oab32-q26",
    "leiId": "ctn",
    "numero": "202",
    "ref": "CTN · Art. 202",
    "area": "Tributário",
    "q": "José está sendo executado por dívida tributária municipal não paga. Na Certidão de Dívida Ativa (CDA) que instrui a execução fiscal, constam o nome do devedor e seu domicílio; a quantia devida e a maneira de calcular os juros de mora; a origem e natureza do crédito, com menção do decreto municipal em que está fundado; e a data em que foi inscrito. José oferece embargos à execução, atacando a CDA, que reputa incorreta. Diante desse cenário, José",
    "alts": [
      "tem razão, pois cabe à Fazenda Pública o ônus da prova de que a CDA cumpre todos os requisitos obrigatoriamente exigidos por lei.",
      "tem razão, pois a CDA deve mencionar dispositivo de lei em que o crédito tributário está fundado.",
      "não tem razão, pois esta CDA goza de presunção iuris et de iure (absoluta) de certeza e liquidez.",
      "não tem razão, pois esta CDA contém todos os requisitos obrigatoriamente exigidos por lei."
    ],
    "certa": 1,
    "porque": "O termo de inscrição da dívida ativa deve indicar a origem e a natureza do crédito, com o dispositivo de lei em que seja fundado (CTN · Art. 202).",
    "origem": "real",
    "fonte": "FGV · OAB 32º Exame · Questão 26"
  },
  {
    "id": "real-fgv-oab32-q27",
    "leiId": "constituicao-federal",
    "numero": "37",
    "ref": "CF/88 · Art. 37",
    "area": "Administrativo",
    "q": "Amadeu, assim que concluiu o ensino médio, inscreveu-se e foi aprovado em concurso público para o cargo de técnico administrativo do quadro permanente de determinado Tribunal Regional Federal, cargo em que alcançou a estabilidade, após o preenchimento dos respectivos requisitos legais. Enquanto estava no exercício das funções desse cargo, Amadeu cursou e concluiu a Faculdade de Direito, razão pela qual decidiu prestar concurso público e foi aprovado para ingressar como advogado de certa sociedade de economia mista federal, que recebe recursos da União para o seu custeio geral. Diante dessa situação hipotética, assinale a afirmativa correta.",
    "alts": [
      "Amadeu poderá acumular o cargo no Tribunal com o emprego na sociedade de economia mista federal, se houver compatibilidade de horários.",
      "A estabilidade já alcançada por Amadeu estende-se à sociedade de economia mista, considerando-se que aquela se consuma no serviço público, e não no cargo.",
      "Amadeu, ao ser contratado pela sociedade de economia mista, continua submetido ao teto remuneratório do serviço público federal.",
      "Amadeu poderia ser transferido para integrar os quadros da sociedade de economia mista sem a realização de novo concurso público."
    ],
    "certa": 2,
    "porque": "O teto remuneratório aplica-se também às sociedades de economia mista que recebem recursos da União para custeio geral (CF/88 · Art. 37).",
    "origem": "real",
    "fonte": "FGV · OAB 32º Exame · Questão 27"
  },
  {
    "id": "real-fgv-oab32-q32",
    "leiId": "codigo-civil",
    "numero": "100",
    "ref": "CC · Art. 100",
    "area": "Administrativo",
    "q": "O Município Delta está passando por graves dificuldades financeiras e recebeu da sociedade empresária Incorporatudo uma proposta para alienar determinada praça pública, situada em bairro valorizado, por montante consideravelmente superior ao praticado no mercado, em decorrência do grande interesse que a Incorporatudo tem de promover um empreendimento de luxo no local. Diante dessa situação hipotética, assinale a afirmativa correta.",
    "alts": [
      "O Município Delta pode alienar o bem em questão, mediante autorização por Decreto e sem licitação, diante da obtenção do lucro que poderia ser revertido para a coletividade.",
      "O bem em foco, por ser dominical, poderia ser alienado pelo Município Delta mediante autorização legislativa, dispensada a licitação em razão do alto valor oferecido.",
      "O bem público em comento, em razão de ser de uso comum, só poderia ser alienado se houvesse a sua prévia desafetação e fossem seguidos os ditames da lei geral de licitações.",
      "O bem de uso especial é passível de alienação pelo Município Delta, apesar de, na hipótese, ser necessária a licitação."
    ],
    "certa": 2,
    "porque": "Os bens públicos de uso comum são inalienáveis enquanto conservarem essa qualificação, exigindo prévia desafetação e licitação para a alienação (CC · Art. 100).",
    "origem": "real",
    "fonte": "FGV · OAB 32º Exame · Questão 32"
  },
  {
    "id": "real-fgv-oab32-q34",
    "leiId": "constituicao-federal",
    "numero": "24",
    "ref": "CF/88 · Art. 24",
    "area": "Administrativo",
    "q": "O Estado Z promulga lei autorizando a supressão de vegetação em Área de Preservação Permanente para pequenas construções. A área máxima para supressão, segundo a lei, é de 100 metros quadrados quando utilizados para lazer e de 500 metros quadrados quando utilizados para fins comerciais. Sobre a referida lei, assinale a afirmativa correta.",
    "alts": [
      "A lei é válida, uma vez que é competência privativa dos Estados legislar sobre as Áreas de Preservação Permanente inseridas em seu território.",
      "A lei é válida apenas com relação à utilização com finalidade de lazer, uma vez que é vedada a exploração comercial em Área de Preservação Permanente.",
      "A lei é inconstitucional, uma vez que compete aos Municípios legislar sobre impactos ambientais de âmbito local.",
      "A lei é inconstitucional, uma vez que é competência da União dispor sobre normas gerais sobre proteção do meio ambiente."
    ],
    "certa": 3,
    "porque": "Compete à União legislar sobre normas gerais de proteção do meio ambiente, não podendo a lei estadual autorizar supressão em Área de Preservação Permanente contra elas (CF/88 · Art. 24).",
    "origem": "real",
    "fonte": "FGV · OAB 32º Exame · Questão 34"
  },
  {
    "id": "real-fgv-oab32-q35",
    "leiId": "codigo-civil",
    "numero": "1240-A",
    "ref": "CC · Art. 1.240-A",
    "area": "Civil",
    "q": "Joel e Simone se casaram em regime de comunhão total de bens em 2010. Em 2015, depois de vários períodos conturbados, Joel abandonou a primeira e única residência de 150 m², em área urbana, que o casal havia adquirido mediante pagamento à vista, com recursos próprios de ambos, e não dá qualquer notícia sobre seu paradeiro ou intenções futuras. Em 2018, após Simone ter iniciado um relacionamento com Roberto, Joel reaparece subitamente, notificando sua ex-mulher, que não é proprietária nem possuidora de outro imóvel, de que deseja retomar sua parte no bem, eis que não admitiria que ela passasse a morar com Roberto no apartamento que ele e ela haviam comprado juntos. Sobre a hipótese narrada, assinale a afirmativa correta.",
    "alts": [
      "Apesar de ser possuidora de boa-fé, Simone pode se considerar proprietária da totalidade do imóvel, tendo em vista a efetivação da usucapião extraordinária.",
      "Uma vez que a permanência de Simone no imóvel é decorrente de um negócio jurídico realizado entre ela e Joel, é correto indicar um desdobramento da posse no caso narrado.",
      "Como Joel deixou o imóvel há mais de dois anos, Simone pode alegar usucapião da fração do imóvel originalmente pertencente ao ex-cônjuge.",
      "A hipótese de usucapião é impossível, diante do condomínio sobre o imóvel entre Joel e Simone, eis que ambos são proprietários."
    ],
    "certa": 2,
    "porque": "Quem exerce posse direta, exclusiva e ininterrupta por dois anos sobre imóvel urbano de até 250 m², após abandono do lar pelo ex-cônjuge, adquire o domínio integral (CC · Art. 1.240-A).",
    "origem": "real",
    "fonte": "FGV · OAB 32º Exame · Questão 35"
  },
  {
    "id": "real-fgv-oab32-q36",
    "leiId": "codigo-civil",
    "numero": "1358-I",
    "ref": "CC · Art. 1.358-I",
    "area": "Civil",
    "q": "Liz e seu marido Hélio adquirem uma fração de tempo em regime de multipropriedade imobiliária no hotel-fazenda Cidade Linda, no estado de Goiás. Pelos termos do negócio, eles têm direito a ocupar uma das unidades do empreendimento durante os meses de dezembro e janeiro, em regime fixo. No ano seguinte à realização do negócio, as filhas do casal, Samantha e Laura, ficam doentes exatamente em dezembro, o que os impede de viajar. Para contornar a situação, Liz oferece à sua mãe, Alda, o direito de ir para o Cidade Linda no lugar deles. Ao chegar ao local, porém, Alda é barrada pela administração do hotel, sob o fundamento de que somente a família proprietária poderia ocupar as instalações da unidade. Você, como advogado(a), deve esclarecer se o ato é legal, assinalando a opção que indica sua orientação.",
    "alts": [
      "O ato é legal, pois o regime de multipropriedade, ao contrário do condominial, é personalíssimo.",
      "O ato é ilegal, pois, como hipótese de condomínio necessário, a multipropriedade admite o uso das unidades por terceiros.",
      "O ato é ilegal, pois a possibilidade de cessão da fração de tempo do multiproprietário em comodato é expressamente prevista no Código Civil.",
      "O ato é legal, pois o multiproprietário tem apenas o direito de doar ou vender a sua fração de tempo, mas nunca cedê-la em comodato."
    ],
    "certa": 2,
    "porque": "É direito do multiproprietário ceder a sua fração de tempo em locação ou comodato (CC · Art. 1.358-I).",
    "origem": "real",
    "fonte": "FGV · OAB 32º Exame · Questão 36"
  },
  {
    "id": "real-fgv-oab32-q37",
    "leiId": "codigo-civil",
    "numero": "727",
    "ref": "CC · Art. 727",
    "area": "Civil",
    "q": "Hugo, corretor de imóveis, recebe oferta de contrato, por prazo indeterminado, para intermediar a realização de negócios sobre novo empreendimento imobiliário, cujo lançamento ocorrerá em data próxima, obtendo as seguintes informações: (i) as características gerais do empreendimento, com a descrição da planta, da área e do valor de cada unidade autônoma projetada, em condomínio edilício; (ii) o valor oferecido em remuneração pelos serviços de corretagem correspondente a 4% sobre o valor da venda. Entusiasmado, Hugo entra em contato com diversos clientes (potenciais compradores), a fim de mediar a celebração de compromissos de compra e venda com o dono do negócio. Nesse ínterim, consegue marcar uma reunião entre o incorporador (dono do negócio) e seu melhor cliente, sócio de uma grande rede de farmácias, pretendendo adquirir a loja principal do empreendimento. Após a reunião, em que as partes se mostraram interessadas em prosseguir com as negociações, nenhum dos futuros contratantes tornou a responder ao corretor, que não mais atuou nesse empreendimento, ante a sua dispensa. Soube, meses depois, que o negócio havia sido fechado entre o incorporador e o comprador, em negociação direta, ao valor de R$ 5.000.000,00 (cinco milhões de reais). Diante do exposto, assinale a afirmativa correta.",
    "alts": [
      "A dispensa do corretor não ilide o dever de pagar a remuneração que lhe era devida, pois o negócio se realizou posteriormente, como fruto de sua mediação.",
      "Ainda que tenha iniciado a negociação com a atuação do corretor, uma vez concluído o negócio diretamente entre as partes, nenhuma remuneração será devida.",
      "A ausência do corretor na negociação que resultou no acordo de venda evidencia o descumprimento do dever de diligência e prudência, motivo pelo qual perde o direito à remuneração.",
      "O corretor tem direito à remuneração parcial e proporcional, pois, apesar de dispensado, iniciou a intermediação, e o negócio ao final se concretizou."
    ],
    "certa": 0,
    "porque": "A dispensa do corretor não ilide o dever de pagar a remuneração se o negócio se realizou posteriormente como fruto de sua mediação (CC · Art. 727).",
    "origem": "real",
    "fonte": "FGV · OAB 32º Exame · Questão 37"
  },
  {
    "id": "real-fgv-oab32-q38",
    "leiId": "codigo-civil",
    "numero": "1851",
    "ref": "CC · Art. 1.851",
    "area": "Civil",
    "q": "Ao falecer em 2019, Januário deixa duas filhas vivas: Rosana, mãe de Luna, e Helena, mãe de Gabriel. O filho mais velho de Januário, Humberto, falecera em 2016, deixando-lhe dois netos: Lucas e João. Sobre a sucessão de Januário, assinale a afirmativa correta.",
    "alts": [
      "Lucas, João, Luna, Gabriel e Vinícius são seus herdeiros.",
      "Helena, Rosana, Lucas e João são seus herdeiros, cada um herdando uma quota igual da herança deixada por Januário.",
      "Apenas Helena e Rosana são suas herdeiras.",
      "São seus herdeiros Helena, Rosana e os sobrinhos Lucas e João, que receberão, cada um, metade equivalente ao quinhão de uma das tias."
    ],
    "certa": 3,
    "porque": "Os filhos do herdeiro pré-morto sucedem por representação, recebendo juntos o quinhão que caberia ao pai (CC · Art. 1.851).",
    "origem": "real",
    "fonte": "FGV · OAB 32º Exame · Questão 38"
  },
  {
    "id": "real-fgv-oab32-q39",
    "leiId": "codigo-civil",
    "numero": "399",
    "ref": "CC · Art. 399",
    "area": "Civil",
    "q": "Érico é amigo de Astolfo, famoso colecionador de obras de arte. Érico, que está abrindo uma galeria de arte, perguntou se Astolfo aceitaria locar uma das pinturas de seu acervo para ser exibida na grande noite de abertura, como forma de atrair mais visitantes. Astolfo prontamente aceitou a proposta, e ambos celebraram o contrato de locação da obra, tendo Érico se obrigado a restituí-la já no dia seguinte ao da inauguração. O aluguel, fixado em parcela única, foi pago imediatamente na data de celebração do contrato. A abertura da galeria foi um grande sucesso, e Érico, assoberbado de trabalho nos dias que se seguiram, não providenciou a devolução da obra de arte para Astolfo. Embora a galeria dispusesse de moderna estrutura de segurança, cerca de uma semana após a inauguração, Diego, estudante universitário, invadiu o local e vandalizou todas as obras de arte ali expostas, destruindo por completo a pintura que fora cedida por Astolfo. As câmeras de segurança possibilitaram a pronta identificação do vândalo. De acordo com o caso narrado, assinale a afirmativa correta.",
    "alts": [
      "Érico tem o dever de indenizar Astolfo, integralmente, pelos prejuízos sofridos em decorrência da destruição da pintura.",
      "Érico não pode ser obrigado a indenizar Astolfo pelos prejuízos decorrentes da destruição da pintura porque Diego, o causador do dano, foi prontamente identificado.",
      "Érico não pode ser obrigado a indenizar Astolfo pelos prejuízos decorrentes da destruição da pintura porque adotou todas as medidas de segurança necessárias para proteger a obra de arte.",
      "Érico somente estará obrigado a indenizar Astolfo se restar comprovado que colaborou, em alguma medida, para que Diego realizasse os atos de vandalismo."
    ],
    "certa": 0,
    "porque": "O devedor em mora responde pela impossibilidade da prestação, ainda que resultante de caso fortuito, salvo prova de que o dano ocorreria mesmo sem o atraso (CC · Art. 399).",
    "origem": "real",
    "fonte": "FGV · OAB 32º Exame · Questão 39"
  },
  {
    "id": "real-fgv-oab32-q40",
    "leiId": "codigo-civil",
    "numero": "564",
    "ref": "CC · Art. 564",
    "area": "Civil",
    "q": "Leandro decide realizar uma doação com a finalidade exclusiva de remunerar serviços prestados voluntária e espontaneamente por Carmen em sua ONG (Organização Não Governamental). Oferece, então, um pequeno imóvel residencial, avaliado em R$ 100.000,00 (cem mil reais), por instrumento particular, oportunidade na qual o doador fez questão de estipular uma obrigação: Carmen teria que realizar benfeitorias específicas na casa, tais como a troca dos canos enferrujados, da fiação deteriorada, bem como a finalização do acabamento das paredes, com a devida pintura final. A donatária aceita os termos da doação e assina o documento particular, imitindo-se na posse do bem e dando início às obras. Alguns dias depois, orientada por um vizinho, reúne-se com o doador e decide formalizar a doação pela via de escritura pública, no ofício competente, constando também cláusula de renúncia antecipada do doador a pleitear a revogação da doação por ingratidão. Dois anos depois, após sérios desentendimentos e ofensas públicas desferidas por Carmen, esta é condenada, em processo cível, a indenizar Leandro ante a prática de ato ilícito, qualificado como injúria grave. Leandro, então, propõe uma ação de revogação da doação. Diante desse fato, assinale a afirmativa correta.",
    "alts": [
      "Mesmo diante da prática de injúria grave por parte de Carmen, Leandro não pode pretender revogar a doação, porque houve renúncia expressa no contrato.",
      "A doação para Carmen se qualifica como condicional, eis que depende do cumprimento da obrigação de realizar as obras para a sua confirmação.",
      "A doação para Carmen não pode ser revogada por ingratidão, porque o ato de liberalidade do doador teve motivação puramente remuneratória.",
      "O ordenamento admite que a doação para Carmen fosse realizada por instrumento particular, razão pela qual a realização da escritura pública foi um ato desnecessário."
    ],
    "certa": 2,
    "porque": "Não se revogam por ingratidão as doações puramente remuneratórias (CC · Art. 564).",
    "origem": "real",
    "fonte": "FGV · OAB 32º Exame · Questão 40"
  },
  {
    "id": "real-fgv-oab32-q41",
    "leiId": "codigo-civil",
    "numero": "937",
    "ref": "CC · Art. 937",
    "area": "Civil",
    "q": "Carlos, motorista de táxi, estava parado em um cruzamento devido ao sinal vermelho. De repente, de um prédio em péssimo estado de conservação, de propriedade da sociedade empresária XYZ e alugado para a sociedade ABC, caiu um bloco de mármore da fachada e atingiu seu carro. Sobre o fato narrado, assinale a afirmativa correta.",
    "alts": [
      "Carlos pode pleitear, da sociedade XYZ, indenização pelos danos sofridos.",
      "Carlos pode pleitear indenização pelos danos sofridos apenas da sociedade ABC.",
      "A sociedade XYZ pode se eximir de responsabilidade alegando culpa da sociedade ABC.",
      "A sociedade ABC pode se eximir de responsabilidade alegando culpa exclusiva da vítima."
    ],
    "certa": 0,
    "porque": "O dono de edifício responde pelos danos que resultarem de sua ruína, se esta provier de falta de reparos cuja necessidade fosse manifesta (CC · Art. 937).",
    "origem": "real",
    "fonte": "FGV · OAB 32º Exame · Questão 41"
  },
  {
    "id": "real-fgv-oab32-q42",
    "leiId": "eca",
    "numero": "136",
    "ref": "ECA · Art. 136",
    "area": "Infância",
    "q": "A proteção da estrutura familiar da criança e do adolescente e o fomento ao convívio familiar em condições salutares à pessoa em desenvolvimento fizeram com que o legislador, na concepção do Estatuto da Criança e do Adolescente, previsse medidas aplicáveis aos pais ou responsáveis em casos de problemas familiares envolvendo crianças e adolescentes. Diante do exposto, assinale a afirmativa correta.",
    "alts": [
      "As medidas de inclusão em programa oficial ou comunitário de auxílio, de orientação e tratamento a alcoólatras e toxicômanos, e de encaminhamento a tratamento psicológico ou psiquiátrico podem ser aplicadas direta e autonomamente pelos Conselhos Tutelares.",
      "As medidas de encaminhamento a cursos ou programas de orientação e de matricular obrigatoriamente o filho ou pupilo e acompanhar sua frequência e seu aproveitamento escolar somente podem ser aplicadas pela autoridade judiciária.",
      "As medidas de encaminhamento a serviços e programas oficiais ou comunitários de proteção, apoio e promoção da família e de obrigação de encaminhar a criança ou o adolescente a tratamento especializado não podem ser aplicadas diretamente pelos Conselhos Tutelares.",
      "As medidas de encaminhamento a tratamento psiquiátrico, de perda da guarda, de destituição da tutela ou de suspensão ou destituição do poder familiar somente podem ser aplicadas pela autoridade judiciária."
    ],
    "certa": 0,
    "porque": "Compete ao Conselho Tutelar aplicar as medidas aos pais ou responsáveis previstas no art. 129, incisos I a VII, como inclusão em programa de auxílio e encaminhamento a tratamento (ECA · Art. 136).",
    "origem": "real",
    "fonte": "FGV · OAB 32º Exame · Questão 42"
  },
  {
    "id": "real-fgv-oab32-q43",
    "leiId": "eca",
    "numero": "140",
    "ref": "ECA · Art. 140",
    "area": "Infância",
    "q": "Augusto, que atua como Promotor de Justiça com atribuição na área de Justiça da Infância e da Juventude do Município Sigma, é casado com a filha de Isabela, cujo outro filho, Ramiro, pretende se candidatar à função de conselheiro tutelar no mesmo município. Considerando o caso hipotético narrado e de acordo com as normas do Estatuto da Criança e do Adolescente, assinale a afirmativa correta.",
    "alts": [
      "O impedimento legal para que Ramiro desempenhe a função de conselheiro tutelar no Município Sigma não se extingue com a dissolução do casamento de sua irmã.",
      "O parentesco por afinidade entre Augusto e Ramiro configura impedimento legal para que Ramiro desempenhe a função de conselheiro tutelar no município da comarca em que Augusto atua.",
      "A situação não impede que Ramiro sirva na função de conselheiro tutelar no município sob a atuação de Augusto, mas o impede de atuar nos atendimentos em que Augusto figure como promotor.",
      "A situação não impede que Ramiro atue na função de conselheiro tutelar, porque o ECA veda apenas que parentes, consanguíneos ou por adoção, do representante do Ministério Público com atuação na Justiça da Infância e da Juventude sirvam no mesmo conselho tutelar."
    ],
    "certa": 1,
    "porque": "É impedido de servir no mesmo Conselho Tutelar o parente, consanguíneo ou por afinidade, até o segundo grau, do representante do Ministério Público com atuação na Justiça da Infância e da Juventude (ECA · Art. 140).",
    "origem": "real",
    "fonte": "FGV · OAB 32º Exame · Questão 43"
  },
  {
    "id": "real-fgv-oab32-q44",
    "leiId": "cdc",
    "numero": "88",
    "ref": "CDC · Art. 88",
    "area": "Consumidor",
    "q": "Maria compareceu à loja Bela, que integra rede de franquias de produtos de beleza e cuidados com a pele. A vendedora ofereceu a Maria a possibilidade de experimentar gratuitamente o produto na própria loja, sendo questionada pela cliente se esta poderia fazer uso com quadro de acne em erupção e inflamada, oportunidade em que a funcionária afirmou que sim. Porém, imediatamente após a aplicação do produto, Maria sentiu ardência e vermelhidão intensas, não o comprando. Logo após sair da loja, a situação agravou-se, e Maria buscou imediato atendimento médico de emergência, onde se constataram graves lesões na pele. Da leitura do rótulo obtido através do site da loja, evidenciou-se erro da vendedora, que utilizou no rosto da cliente produto contraindicado para o seu caso. Nessa situação, à luz do Código de Defesa do Consumidor e do entendimento do Superior Tribunal de Justiça, é correto afirmar que",
    "alts": [
      "é objetiva a responsabilidade civil da vendedora que aplicou o produto em Maria sem observar as contraindicações, afastando-se a responsabilidade da empresa por culpa de terceiro.",
      "a responsabilidade civil objetiva recai exclusivamente sobre a franqueadora, a quem faculta-se ingressar com ação de regresso em face da franqueada.",
      "se a franqueadora for demandada judicialmente, não poderá invocar denunciação da lide à franqueada, por se tratar de acidente de consumo.",
      "não há relação de consumo, uma vez que se tratou de hipótese de amostra grátis, sem que tenha se materializado a relação de consumo, em razão de o produto não ter sido comprado por Maria."
    ],
    "certa": 2,
    "porque": "Na hipótese de acidente de consumo, é vedada a denunciação da lide, cabendo ação de regresso em processo autônomo (CDC · Art. 88).",
    "origem": "real",
    "fonte": "FGV · OAB 32º Exame · Questão 44"
  },
  {
    "id": "real-fgv-oab32-q46",
    "leiId": "codigo-civil",
    "numero": "1052",
    "ref": "CC · Art. 1.052",
    "area": "Empresarial",
    "q": "Alexandre Larocque pretende constituir sociedade do tipo limitada sem se reunir a nenhuma outra pessoa e consulta sua advogada para saber a possibilidade de efetivar sua pretensão. Assinale a opção que apresenta a resposta dada pela advogada ao seu cliente.",
    "alts": [
      "É possível. A sociedade limitada pode ser constituída por uma pessoa, hipótese em que se aplicarão ao ato de instituição, no que couberem, as disposições sobre o contrato social.",
      "Não é possível. A sociedade limitada só pode ser unipessoal acidentalmente e pelo prazo máximo de 180 dias, nos casos em que remanescer apenas um sócio pessoa natural.",
      "Não é possível. Apenas a empresa pública e a subsidiária integral podem ser sociedades unipessoais e constituídas com apenas sócio pessoa jurídica.",
      "É possível, desde que o capital mínimo da sociedade limitada seja igual ou superior a 100 (cem) salários mínimos e esteja totalmente integralizado."
    ],
    "certa": 0,
    "porque": "A sociedade limitada pode ser constituída por uma ou mais pessoas, aplicando-se ao ato de instituição, no que couberem, as disposições sobre o contrato social (CC · Art. 1.052).",
    "origem": "real",
    "fonte": "FGV · OAB 32º Exame · Questão 46"
  },
  {
    "id": "real-fgv-oab32-q48",
    "leiId": "codigo-civil",
    "numero": "1137",
    "ref": "CC · Art. 1.137",
    "area": "Empresarial",
    "q": "Andropoulos Inc. é uma sociedade constituída na Grécia, com sede em Atenas e sócios de nacionalidade grega, exceto a sócia Querência, brasileira nata, que detém participação de 80% do capital, dividido em quotas. Se essa sociedade quiser atuar no Brasil por meio de uma sucursal em São Paulo/SP, será necessário",
    "alts": [
      "ter, permanentemente, representante no Brasil, com poderes para resolver quaisquer questões, exceto receber citação judicial pela sociedade.",
      "transferir sua sede para o Brasil, na hipótese de nacionalizar-se, mediante deliberação unânime de seus sócios, independentemente de autorização do Poder Executivo.",
      "obter autorização do Poder Executivo e, em até seis meses do início de sua atividade, realizar sua inscrição na Junta Comercial do Estado de São Paulo, lugar em que deve se estabelecer.",
      "sujeitar-se às leis e aos tribunais brasileiros quanto às operações praticadas no Brasil, e qualquer modificação no contrato dependerá da aprovação do Poder Executivo para produzir efeitos no país."
    ],
    "certa": 3,
    "porque": "A sociedade estrangeira autorizada a funcionar no Brasil sujeita-se às leis e aos tribunais brasileiros, e qualquer modificação no contrato depende de aprovação do Poder Executivo (CC · Art. 1.137).",
    "origem": "real",
    "fonte": "FGV · OAB 32º Exame · Questão 48"
  },
  {
    "id": "real-fgv-oab32-q49",
    "leiId": "codigo-civil",
    "numero": "50",
    "ref": "CC · Art. 50",
    "area": "Empresarial",
    "q": "Moema, Madalena e Carmen são sócias em uma sociedade empresária administrada por Antônio Cardoso. O objeto social é a distribuição de artigos de limpeza e asseio. Moema tem 90% do capital, Madalena tem 9% e Carmen, 1%. Ficando caracterizada confusão patrimonial pelo cumprimento repetitivo pela sociedade de obrigações pessoais das sócias por ação do administrador e a mando delas, o juiz poderá desconsiderar a personalidade jurídica da sociedade, para atingir os bens particulares",
    "alts": [
      "de Moema, somente.",
      "de Antônio, somente.",
      "de Moema, Madalena, Carmen e Antônio.",
      "de Moema e Madalena, somente."
    ],
    "certa": 2,
    "porque": "Caracterizada a confusão patrimonial, a desconsideração atinge os bens particulares de administradores ou sócios beneficiados direta ou indiretamente pelo abuso (CC · Art. 50).",
    "origem": "real",
    "fonte": "FGV · OAB 32º Exame · Questão 49"
  },
  {
    "id": "real-fgv-oab32-q50",
    "leiId": "codigo-civil",
    "numero": "1076",
    "ref": "CC · Art. 1.076",
    "area": "Empresarial",
    "q": "A sociedade Nerópolis Fretamentos de Cargas Ltda. está passando por grave crise financeira e precisa, com a máxima urgência, pleitear recuperação judicial. A pedido de um dos administradores, o sócio Irapuan Pinheiro, titular de 70% do capital social, autorizou o pedido de recuperação judicial por esse administrador, o que foi feito. Acerca da situação narrada, assinale a afirmativa correta.",
    "alts": [
      "A conduta do sócio Irapuan Pinheiro foi ilícita, pois somente por decisão unânime dos sócios é possível pleitear a recuperação judicial de sociedade limitada.",
      "A conduta do administrador foi lícita, pois é dispensável, em qualquer caso, a manifestação da assembleia de sócios para o pedido de recuperação judicial de sociedade limitada.",
      "A conduta do sócio Irapuan Pinheiro foi lícita, pois, em caso de urgência, é possível a qualquer sócio titular de mais da metade do capital social autorizar os administradores a requerer recuperação judicial.",
      "A conduta do administrador foi ilícita, pois deveria ter sido convocada assembleia de sócios para deliberar sobre a matéria com quórum de, no mínimo, 3/4 (três quartos) do capital social."
    ],
    "certa": 2,
    "porque": "O pedido de recuperação judicial depende de deliberação dos sócios por votos correspondentes a mais da metade do capital social (CC · Art. 1.076).",
    "origem": "real",
    "fonte": "FGV · OAB 32º Exame · Questão 50"
  },
  {
    "id": "real-fgv-oab32-q51",
    "leiId": "cpc",
    "numero": "282",
    "ref": "CPC · Art. 282",
    "area": "Processo",
    "q": "Patrícia aluga seu escritório profissional no edifício Law Offices, tendo ajuizado ação em face de sua locadora, a fim de rever o valor do aluguel. Aberto prazo para a apresentação de réplica, ficou silente a parte autora. O juiz, ao examinar os autos para prolação da sentença, verificou não ter constado o nome do patrono da autora da publicação do despacho para oferta de réplica. Entretanto, não foi determinada a repetição do ato, e o pedido foi julgado procedente. Sobre o processo em questão, assinale a afirmativa correta.",
    "alts": [
      "Se a ré alegar, em sede de apelação, a irregularidade da intimação para apresentação de réplica, deverá ser pronunciada a nulidade.",
      "Não havia necessidade de repetição da intimação para apresentação de réplica, já que o mérito foi decidido em favor da parte autora.",
      "Caso tivesse sido reconhecida a irregularidade da intimação para apresentação de réplica, caberia ao juiz retomar o processo do seu início, determinando novamente a citação da ré.",
      "Independentemente de ter havido ou não prejuízo à parte autora, a intimação deveria ter sido repetida, sob pena de ofensa ao princípio do contraditório."
    ],
    "certa": 1,
    "porque": "Quando puder decidir o mérito a favor da parte a quem aproveite a declaração de nulidade, o juiz não a pronunciará nem mandará repetir o ato (CPC · Art. 282).",
    "origem": "real",
    "fonte": "FGV · OAB 32º Exame · Questão 51"
  },
  {
    "id": "real-fgv-oab32-q52",
    "leiId": "cpc",
    "numero": "1018",
    "ref": "CPC · Art. 1.018",
    "area": "Processo",
    "q": "Guilherme, em 13/03/2019, ajuizou ação indenizatória contra Rodrigo, a qual tramita no Juízo da 5ª Vara Cível da Comarca de Belo Horizonte, em autos físicos. Em contestação, Rodrigo defendeu, preliminarmente, a incompetência do Poder Judiciário, pois as partes teriam pactuado convenção de arbitragem no contrato que fundamentava a demanda movida por Guilherme. Rodrigo, no mérito de sua defesa, requereu a improcedência do pedido indenizatório, uma vez que teria cumprido o contrato celebrado entre as partes. Após a apresentação de réplica, o Juízo da 5ª Vara Cível da Comarca de Belo Horizonte proferiu decisão na qual rejeitou a preliminar arguida por Rodrigo e intimou as partes para informar as provas que pretendiam produzir. Inconformado, Rodrigo interpôs agravo de instrumento contra a parcela da decisão que rejeitou a preliminar de convenção de arbitragem. No entanto, Rodrigo não cumpriu a obrigação de comunicação ao juízo de primeiro grau da interposição do agravo no prazo de 3 dias, deixando de apresentar a cópia da petição do agravo de instrumento e o comprovante de sua interposição para o Juízo da 5ª Vara Cível da Comarca de Belo Horizonte. Para que o recurso de Rodrigo não seja conhecido com base nesse vício formal, assinale a opção que apresenta a medida a ser adotada por Guilherme.",
    "alts": [
      "Ele não pode fazer nada, pois o vício formal é sanável, de ofício, pelo desembargador responsável por relatar o agravo de instrumento, o qual deve intimar Rodrigo para apresentar cópia da petição do agravo de instrumento e o comprovante de sua interposição.",
      "Ele poderá, em qualquer momento da tramitação do agravo de instrumento, apontar que Rodrigo descumpriu a exigência de comunicação ao primeiro grau.",
      "Ele deverá, em suas contrarrazões ao agravo de instrumento, apontar que Rodrigo descumpriu a exigência de comunicação em questão.",
      "Ele não precisará fazer nada, pois esse vício formal é insanável e poderá ser conhecido, de ofício, pelo desembargador responsável por relatar o agravo de instrumento."
    ],
    "certa": 2,
    "porque": "O descumprimento da comunicação da interposição do agravo de instrumento ao juízo de primeiro grau importa inadmissibilidade, se arguido e provado pelo agravado nas contrarrazões (CPC · Art. 1.018).",
    "origem": "real",
    "fonte": "FGV · OAB 32º Exame · Questão 52"
  },
  {
    "id": "real-fgv-oab32-q53",
    "leiId": "cpc",
    "numero": "535",
    "ref": "CPC · Art. 535",
    "area": "Processo",
    "q": "O Juízo da 1ª Vara de Fazenda Pública da Comarca da Capital do Estado do Rio de Janeiro, em ação ajuizada por Jorge, servidor público, condenou o Município do Rio de Janeiro ao pagamento de verbas remuneratórias atrasadas que não haviam sido pagas pelo ente municipal. Após o trânsito em julgado, Jorge deu início ao cumprimento de sentença do valor de R$ 600.000 (seiscentos mil reais), tendo o Município apresentado impugnação no prazo de 25 dias úteis após sua intimação, alegando haver excesso de execução de R$ 200.000,00 (duzentos mil reais), na medida em que Jorge teria computado juros e correção monetária de forma equivocada ao calcular o valor exequendo. Diante dessa situação hipotética, assinale a afirmativa correta.",
    "alts": [
      "A impugnação do Município do Rio de Janeiro se afigura intempestiva, na medida em que o prazo previsto no Código de Processo Civil para a impugnação ao cumprimento de sentença é de 15 (quinze) dias úteis.",
      "O juiz, considerando que o Município do Rio de Janeiro não efetuou o pagamento voluntário do crédito exequendo no prazo de 15 dias úteis após sua intimação, deverá aplicar multa de 10% (dez por cento) sobre o valor da dívida.",
      "Jorge, tendo em vista que o Município do Rio de Janeiro impugnou apenas parcialmente o crédito ao alegar excesso, poderá prosseguir com a execução da parte que não foi questionada, requerendo a expedição do respectivo precatório judicial da parcela incontroversa da dívida.",
      "O Município do Rio de Janeiro, ao alegar o excesso de execução, não precisava declarar, de imediato, em sua impugnação, o valor que entende correto da dívida, podendo deixar para fazê-lo em momento posterior."
    ],
    "certa": 2,
    "porque": "Impugnada apenas parte do crédito pela Fazenda Pública, a parte não questionada é objeto de cumprimento, com expedição do precatório da parcela incontroversa (CPC · Art. 535).",
    "origem": "real",
    "fonte": "FGV · OAB 32º Exame · Questão 53"
  },
  {
    "id": "real-fgv-oab32-q54",
    "leiId": "constituicao-federal",
    "numero": "102",
    "ref": "CF/88 · Art. 102",
    "area": "Processo",
    "q": "Em determinado Mandado de Segurança individual, contra ato de um dos Ministros de Estado, o Superior Tribunal de Justiça, em sua competência constitucional originária, denegou a segurança na primeira e única instância de jurisdição. Diante do julgamento desse caso concreto, assinale a opção que apresenta a hipótese de cabimento para o Recurso Ordinário Constitucional dirigido ao STF.",
    "alts": [
      "Os mandados de segurança, os habeas data e os mandados de injunção decididos em única instância pelos tribunais superiores, quando denegatória a decisão.",
      "Os mandados de segurança, os habeas data e os mandados de injunção decididos em última instância pelos tribunais superiores, quando concessiva a decisão.",
      "Os mandados de segurança decididos em única instância pelos tribunais regionais federais ou pelos tribunais de justiça dos Estados e do Distrito Federal e Territórios, quando denegatória a decisão.",
      "Os processos em que forem partes, de um lado, Estado estrangeiro ou organismo internacional e, de outro, Município ou pessoa residente ou domiciliada no país."
    ],
    "certa": 0,
    "porque": "Cabe recurso ordinário ao STF dos mandados de segurança decididos em única instância pelos tribunais superiores, quando denegatória a decisão (CF/88 · Art. 102).",
    "origem": "real",
    "fonte": "FGV · OAB 32º Exame · Questão 54"
  },
  {
    "id": "real-fgv-oab32-q56",
    "leiId": "cpc",
    "numero": "866",
    "ref": "CPC · Art. 866",
    "area": "Processo",
    "q": "Em virtude do inadimplemento do pagamento de uma nota promissória, o Banco Mais Dinheiro ajuizou ação de execução por título extrajudicial em face do Supermercado Baratão. Citado o réu, não houve o pagamento da dívida, tampouco foram encontrados bens penhoráveis. Em consequência, o exequente requereu a penhora de 100% do faturamento do executado, o que foi deferido pela juíza responsável pelo processo, sob o fundamento de que se tratava de dívida muito elevada. O executado interpôs agravo de instrumento impugnando essa decisão. Sobre tais fatos, assinale a afirmativa correta.",
    "alts": [
      "O agravante tem razão, na medida em que a penhora da integralidade do faturamento tornaria inviável o exercício da atividade empresarial.",
      "O agravante não tem razão, uma vez que a penhora do faturamento equivale à penhora de dinheiro e é a primeira na ordem de preferência legal, o que autoriza a constrição da integralidade do faturamento.",
      "O agravo deve ser provido, pois o faturamento de empresa executada é impenhorável.",
      "O agravo deve ser desprovido, visto que não existe limite para o percentual do faturamento a ser objeto de penhora, cabendo ao juiz sua fixação no percentual necessário para a imediata satisfação da execução."
    ],
    "certa": 0,
    "porque": "A penhora de percentual do faturamento deve ser fixada em patamar que não torne inviável o exercício da atividade empresarial (CPC · Art. 866).",
    "origem": "real",
    "fonte": "FGV · OAB 32º Exame · Questão 56"
  },
  {
    "id": "real-fgv-oab32-q57",
    "leiId": "cpc",
    "numero": "523",
    "ref": "CPC · Art. 523",
    "area": "Processo",
    "q": "Em determinada demanda indenizatória, houve a condenação do réu para pagar a quantia de R$ 10.000 (dez mil reais) em sentença transitada em julgada em prol do autor. Na qualidade de patrono deste último, assinale a opção que representa a medida adequada a ser providenciada.",
    "alts": [
      "Aguardar o depósito judicial da quantia referente à condenação, pois as sentenças que condenam a obrigação de pagar são instauradas de ofício, independentemente de requerimento do exequente, assim como as obrigações de fazer e não fazer.",
      "Peticionar a inclusão de multa legal e honorários advocatícios tão logo seja certificado o trânsito em julgado, independentemente de qualquer prazo para que o réu cumpra voluntáriamente a obrigação, já que ela deveria ter sido cumprida logo após a publicação da sentença.",
      "Aguardar a iniciativa do juiz para instauração da fase executiva, para atender ao princípio da cooperação, consagrado no Art. 6º do CPC.",
      "Peticionar para iniciar a fase executiva após a certificação do trânsito em julgado, requerendo a intimação do devedor para pagamento voluntário no prazo de 15 dias, sob pena de acréscimos de consectários legais."
    ],
    "certa": 3,
    "porque": "No cumprimento de sentença, o devedor é intimado, a requerimento do exequente, para pagar em 15 dias, sob pena de multa e honorários (CPC · Art. 523).",
    "origem": "real",
    "fonte": "FGV · OAB 32º Exame · Questão 57"
  },
  {
    "id": "real-fgv-oab32-q58",
    "leiId": "codigo-penal",
    "numero": "64",
    "ref": "CP · Art. 64",
    "area": "Penal",
    "q": "João, em 17/06/2015, foi condenado pela prática de crime militar próprio. Após cumprir a pena respectiva, João, em 30/02/2018, veio a praticar um crime de roubo com violência real, sendo denunciado pelo órgão ministerial. No curso da instrução criminal, João reparou o dano causado à vítima, bem como, quando interrogado, admitiu a prática do delito. No momento da sentença condenatória, o magistrado reconheceu a agravante da reincidência, não reconhecendo atenuantes da pena e nem causas de aumento e de diminuição da reprimenda penal. Considerando as informações expostas, em sede de apelação, o advogado de João poderá requerer",
    "alts": [
      "o reconhecimento da atenuante da confissão e da causa de diminuição de pena do arrependimento posterior, mas não o afastamento da agravante da reincidência.",
      "o reconhecimento das atenuantes da reparação do dano e da confissão, mas não o afastamento da agravante da reincidência.",
      "o reconhecimento das atenuantes da confissão e da reparação do dano e o afastamento da agravante da reincidência.",
      "o reconhecimento da atenuante da confissão e da causa de diminuição de pena do arrependimento posterior, bem como o afastamento da agravante da reincidência."
    ],
    "certa": 2,
    "porque": "Não prevalece a reincidência se o crime anterior é militar próprio, e são atenuantes a reparação do dano e a confissão espontânea (CP · Art. 64).",
    "origem": "real",
    "fonte": "FGV · OAB 32º Exame · Questão 58"
  },
  {
    "id": "real-fgv-oab32-q59",
    "leiId": "codigo-penal",
    "numero": "339",
    "ref": "CP · Art. 339",
    "area": "Penal",
    "q": "Francisco foi vítima de uma contravenção penal de vias de fato, pois, enquanto estava de costas para o autor, recebeu um tapa em sua cabeça. Acreditando que a infração teria sido praticada por Roberto, seu desafeto que estava no local, compareceu em sede policial e narrou o ocorrido, apontando, de maneira precipitada, o rival como autor. Diante disso, foi instaurado procedimento investigatório em desfavor de Roberto, sendo, posteriormente, verificado em câmeras de segurança que, na verdade, um desconhecido teria praticado o ato. Ao tomar conhecimento dos fatos, antes mesmo de ouvir Roberto ou Francisco, o Ministério Público ofereceu denúncia em face deste, por denunciação caluniosa. Considerando apenas as informações expostas, você, como advogado(a) de Francisco, deverá, sob o ponto de vista técnico, pleitear",
    "alts": [
      "a absolvição, pois Francisco deu causa à instauração de investigação policial imputando a Roberto a prática de contravenção, e não crime.",
      "extinção da punibilidade diante da ausência de representação, já que o crime é de ação penal pública condicionada à representação.",
      "reconhecimento de causa de diminuição de pena em razão da tentativa, pois não foi proposta ação penal em face de Roberto.",
      "a absolvição, pois o tipo penal exige dolo direto por parte do agente."
    ],
    "certa": 3,
    "porque": "A denunciação caluniosa exige dar causa a investigação imputando crime ou contravenção a quem o agente sabe ser inocente, com dolo direto (CP · Art. 339).",
    "origem": "real",
    "fonte": "FGV · OAB 32º Exame · Questão 59"
  },
  {
    "id": "real-fgv-oab32-q60",
    "leiId": "codigo-penal",
    "numero": "155",
    "ref": "CP · Art. 155",
    "area": "Penal",
    "q": "Paulo é dono de uma loja de compra e venda de veículos usados. Procurado por um cliente interessado na aquisição de um veículo Audi Q7 e não tendo nenhum similar para vender, Paulo promete ao cliente que conseguirá aquele modelo no prazo de sete dias. No dia seguinte, Paulo verifica que um carro, do mesmo modelo pretendido, se achava estacionado no pátio de um supermercado e, assim, aciona Júlio e Felipe, conhecidos furtadores de carros da localidade, prometendo a eles adquirir o veículo após sua subtração pela dupla, logo pensando na venda vantajosa que faria para o cliente interessado. Júlio e Felipe, tranquilos com a venda que seria realizada, subtraíram o carro referido e Paulo efetuou a compra e o pagamento respectivo. Dias após, Paulo vende o carro para o cliente. Todavia, a polícia identificou a autoria do furto, em razão de a ação ter sido monitorada pelo sistema de câmeras do supermercado, sendo o veículo apreendido e recuperado com o cliente de Paulo. Paulo foi denunciado pela prática dos crimes de receptação qualificada e furto qualificado em concurso material. Confirmados integralmente os fatos durante a instrução, inclusive com a confissão de Paulo, sob o ponto de vista técnico, cabe ao advogado de Paulo buscar o reconhecimento do",
    "alts": [
      "crime de receptação simples e furto qualificado, em concurso material.",
      "crime de receptação qualificada, apenas.",
      "crime de furto qualificado, apenas.",
      "crime de receptação simples, apenas."
    ],
    "certa": 2,
    "porque": "Quem promove a subtração e depois adquire a coisa furtada responde pelo furto qualificado, sendo a receptação posterior mero exaurimento (CP · Art. 155).",
    "origem": "real",
    "fonte": "FGV · OAB 32º Exame · Questão 60"
  },
  {
    "id": "real-fgv-oab32-q62",
    "leiId": "codigo-penal",
    "numero": "7",
    "ref": "CP · Art. 7º",
    "area": "Penal",
    "q": "Paulo e Júlia viajaram para Portugal, em novembro de 2019, em comemoração ao aniversário de um ano de casamento. Na cidade de Lisboa, dentro do quarto do hotel, por ciúmes da esposa que teria olhado para terceira pessoa durante o jantar, Paulo veio a agredi-la, causando-lhe lesões leves reconhecidas no laudo próprio. Com a intervenção de funcionários do hotel que ouviram os gritos da vítima, Paulo acabou encaminhado para Delegacia, sendo liberado mediante o pagamento de fiança e autorizado seu retorno ao Brasil. Paulo, na semana seguinte, retornou para o Brasil, sem que houvesse qualquer ação penal em seu desfavor em Portugal, enquanto Júlia permaneceu em Lisboa. Ciente de que o fato já era do conhecimento das autoridades brasileiras e preocupado com sua situação jurídica no país, Paulo procura você, na condição de advogado(a), para obter sua orientação. Considerando apenas as informações narradas, você, como advogado(a), deve esclarecer que a lei brasileira",
    "alts": [
      "não poderá ser aplicada, tendo em vista que houve prisão em flagrante em Portugal e em razão da vedação do bis in idem.",
      "poderá ser aplicada diante do retorno de Paulo ao Brasil, independentemente do retorno de Júlia e de sua manifestação de vontade sobre o interesse de ver o autor responsabilizado criminalmente.",
      "poderá ser aplicada, desde que Júlia retorne ao país e ofereça representação no prazo decadencial de seis meses.",
      "poderá ser aplicada, ainda que Paulo venha a ser denunciado e absolvido pela justiça de Portugal."
    ],
    "certa": 1,
    "porque": "A lei brasileira aplica-se ao crime praticado por brasileiro no exterior, presentes as condições legais, entre elas o retorno do agente ao Brasil (CP · Art. 7º).",
    "origem": "real",
    "fonte": "FGV · OAB 32º Exame · Questão 62"
  },
  {
    "id": "real-fgv-oab32-q63",
    "leiId": "ctb",
    "numero": "310",
    "ref": "CTB · Art. 310",
    "area": "Penal",
    "q": "Cláudio, durante a comemoração do aniversário de 18 anos do filho Alceu, sem qualquer envolvimento pretérito com o aparato policial e judicial, permitiu que este conduzisse seu veículo automotor em via pública, mesmo sabendo que o filho não tinha habilitação legal para tanto. Cerca de 50 minutos após iniciar a condução, apesar de não ter causado qualquer acidente, Alceu é abordado por policiais militares, que o encaminham para a Delegacia ao verificarem a falta de carteira de motorista. Em sede policial, Alceu narra o ocorrido, e Cláudio, preocupado com as consequências jurídicas de seus atos, liga para o advogado da família para esclarecimentos, informando que a autoridade policial pretendia lavrar termo circunstanciado pela prática do crime de entregar veículo a pessoa não habilitada (Art. 310 da Lei nº 9.503/97, Código de Trânsito Brasileiro, cuja pena em abstrato prevista é de detenção de 06 meses a 01 ano, ou multa). Considerando apenas as informações narradas, o(a) advogado(a) de Cláudio deverá esclarecer que, de acordo com as previsões da Lei nº 9.503/97 (Código de Trânsito Brasileiro), sua conduta",
    "alts": [
      "configura o delito imputado, na forma consumada, com natureza de crime de perigo abstrato, cabendo oferecimento de proposta de transação penal por parte do Ministério Público.",
      "configura o crime previsto no Art. 310 do CTB, na forma consumada, que independe de lesão ou perigo concreto, cabendo oferecimento de proposta de composição civil dos danos por parte do Ministério Público.",
      "não configura o crime do Art. 310 do CTB, mas mero ilícito de natureza administrativa, tendo em vista que o crime trazido pelo Código de Trânsito Brasileiro para aquele que entrega a direção de veículo automotor a pessoa não habilitada é classificado como de perigo concreto.",
      "configura o crime de entrega de veículo a pessoa não habilitada, em sua modalidade tentada, tendo em vista que a punição do agente pelo crime previsto no Código de Trânsito Brasileiro na modalidade consumada exige que haja resultado lesão, sendo classificado como crime de dano."
    ],
    "certa": 0,
    "porque": "Entregar a direção de veículo a pessoa não habilitada é crime de perigo abstrato, consumado independentemente de lesão, admitindo transação penal (CTB · Art. 310).",
    "origem": "real",
    "fonte": "FGV · OAB 32º Exame · Questão 63"
  },
  {
    "id": "real-fgv-oab32-q64",
    "leiId": "execucao-penal",
    "numero": "54",
    "ref": "Lei 7.210/1984 · Art. 54",
    "area": "Penal",
    "q": "Rafael, preso provisório, agride dolosamente o seu companheiro de cela, causando-lhe lesão corporal de natureza grave e gerando grande confusão que iniciou uma subversão da ordem interna. Após procedimento disciplinar, assegurado direito de defesa, o diretor do estabelecimento prisional aplica a Rafael sanção disciplinar consistente na sua inclusão no regime disciplinar diferenciado, pelo período de 45 dias. Considerando os fatos narrados, o advogado de Rafael poderá buscar o reconhecimento da ilegalidade da sanção aplicada, porque",
    "alts": [
      "o fato praticado pelo preso não constitui falta grave.",
      "a inclusão do preso em regime disciplinar diferenciado depende de decisão do juízo competente.",
      "o preso provisório não está sujeito ao regime disciplinar diferenciado.",
      "a inclusão no regime disciplinar diferenciado não pode ultrapassar o período inicial de 30 dias, apesar da possível prorrogação por igual período."
    ],
    "certa": 1,
    "porque": "A inclusão do preso no regime disciplinar diferenciado depende de prévio e fundamentado despacho do juiz competente (Lei 7.210/1984 · Art. 54).",
    "origem": "real",
    "fonte": "FGV · OAB 32º Exame · Questão 64"
  },
  {
    "id": "real-fgv-oab32-q65",
    "leiId": "cpp",
    "numero": "18",
    "ref": "CPP · Art. 18",
    "area": "Processo",
    "q": "Após concluído inquérito policial para apurar a prática do crime de homicídio em desfavor de Jonas, o Ministério Público requereu o seu arquivamento por falta de justa causa, pois não conseguiu identificar o(s) autor(es) do delito, o que restou devidamente homologado pelo juiz competente. Um mês após o arquivamento do inquérito policial, uma testemunha, que não havia sido anteriormente identificada, compareceu à delegacia de polícia alegando possuir informações quanto ao autor do homicídio de Jonas. A família de Jonas, ao tomar conhecimento dos fatos, procura você, como advogado(a) da família, para esclarecimentos. Diante da notícia de existência de novas provas aptas a identificar o autor do crime, você deverá esclarecer aos familiares da vítima que o órgão ministerial",
    "alts": [
      "poderá promover o desarquivamento do inquérito, pois a decisão de arquivamento não faz coisa julgada material independentemente de seu fundamento.",
      "não poderá promover o desarquivamento do inquérito, pois a decisão de arquivamento é imutável na presente hipótese.",
      "não poderá promover o desarquivamento do inquérito, pois se trata de mera notícia, inexistindo efetivamente qualquer prova nova quanto à autoria do delito.",
      "poderá promover o desarquivamento do inquérito, pois a decisão de arquivamento fez apenas coisa julgada formal no caso concreto."
    ],
    "certa": 3,
    "porque": "Depois de ordenado o arquivamento do inquérito, a autoridade policial pode proceder a novas pesquisas se tiver notícia de outras provas (CPP · Art. 18).",
    "origem": "real",
    "fonte": "FGV · OAB 32º Exame · Questão 65"
  },
  {
    "id": "real-fgv-oab32-q66",
    "leiId": "cpp",
    "numero": "93",
    "ref": "CPP · Art. 93",
    "area": "Processo",
    "q": "Rita foi denunciada pela suposta prática de crime de furto qualificado, pois teria, mediante fraude, subtraído uma bicicleta de sua amiga Regina. Ao ser citada, de imediato Rita procurou seu advogado, informando que, na verdade, a bicicleta seria de sua propriedade e que, inclusive, já era autora de ação cível na qual buscava o reconhecimento da propriedade do objeto, mas que a questão não seria de simples solução. Com base apenas nas informações expostas, o advogado de Rita poderá buscar",
    "alts": [
      "a suspensão da ação penal diante da existência de questão prejudicial obrigatória, ficando, nessa hipótese, suspenso também o curso do prazo prescricional.",
      "a suspensão da ação penal diante da existência de questão prejudicial facultativa, e, caso o juiz indefira o pedido, caberá recurso em sentido estrito.",
      "a suspensão da ação penal diante da existência de questão prejudicial facultativa, podendo o magistrado também decretar a suspensão de ofício.",
      "a intervenção do Ministério Público na ação de natureza cível, mas não a suspensão da ação penal, diante da independência entre as instâncias."
    ],
    "certa": 2,
    "porque": "Se a decisão sobre a existência da infração depender de questão prejudicial facultativa, o juiz pode suspender o processo, de ofício ou a requerimento (CPP · Art. 93).",
    "origem": "real",
    "fonte": "FGV · OAB 32º Exame · Questão 66"
  },
  {
    "id": "real-fgv-oab32-q67",
    "leiId": "cpp",
    "numero": "95",
    "ref": "CPP · Art. 95",
    "area": "Processo",
    "q": "Vitor foi denunciado pela suposta prática dos crimes de furto e ameaça, já que teria ingressado em estabelecimento comercial e, enquanto subtraía produtos, teria, para garantir o sucesso da empreitada delitiva, ameaçado o funcionário que realizava sua abordagem. Considerando que o funcionário não compareceu em juízo para esclarecimento dos fatos, Vitor veio a ser absolvido por insuficiência de provas, transitando em julgado a sentença. Outro promotor de justiça, ao tomar conhecimento dos fatos e localizar o funcionário para ser ouvido em juízo, veio a denunciar Vitor pelo mesmo evento, mas, dessa vez, pelo crime de roubo impróprio. Após citação, caberá ao(à) advogado(a) de Vitor, sob o ponto de vista técnico,",
    "alts": [
      "buscar a desclassificação para o crime de furto simples em concurso com o de ameaça no momento das alegações finais, mas não a extinção do processo, considerando que a absolvição anterior foi fundamentada em insuficiência probatória.",
      "requerer, em resposta à acusação, a absolvição sumária de Vitor, pois está provado que o fato não ocorreu.",
      "apresentar exceção de litispendência, requerendo a extinção do processo.",
      "apresentar exceção de coisa julgada, buscando extinção do processo."
    ],
    "certa": 3,
    "porque": "Contra nova ação pelo mesmo fato já julgado com trânsito em julgado cabe exceção de coisa julgada (CPP · Art. 95).",
    "origem": "real",
    "fonte": "FGV · OAB 32º Exame · Questão 67"
  },
  {
    "id": "real-fgv-oab32-q68",
    "leiId": "constituicao-federal",
    "numero": "109",
    "ref": "CF/88 · Art. 109",
    "area": "Processo",
    "q": "Caio praticou um crime de furto (Art. 155 – pena: reclusão, de 1 a 4 anos, e multa) no interior da sede da Caixa Econômica Federal, empresa pública, em Vitória (ES), ocasião em que subtraiu dinheiro e diversos bens públicos. Ao sair do estabelecimento, para assegurar a fuga, subtraiu, mediante grave ameaça, o carro da vítima, Cláudia (Art. 157 – pena: reclusão, de 4 a 10 anos, e multa). Houve perseguição policial, somente vindo Caio a ser preso na cidade de Cariacica, onde foi encontrado em seu poder um celular produto de crime anterior (Art. 180 – pena: reclusão, de 1 a 4 anos, e multa). Considerando a conexão existente entre os crimes de furto simples, roubo simples e receptação, bem como a jurisprudência dos Tribunais Superiores, assinale a opção que indica a Vara Criminal competente para o julgamento de Caio.",
    "alts": [
      "A Justiça Estadual, em relação aos três crimes, sendo competente, territorialmente, a comarca de Vitória.",
      "A Justiça Estadual, em relação aos três crimes, sendo competente, territorialmente, a comarca de Cariacica.",
      "A Justiça Federal, em relação ao crime de furto, e a Vara Criminal de Vitória, da Justiça Estadual, no que tange aos crimes de roubo e receptação.",
      "A Justiça Federal, em relação a todos os delitos."
    ],
    "certa": 3,
    "porque": "Compete à Justiça Federal julgar as infrações praticadas em detrimento de bens de empresa pública federal, atraindo os crimes conexos (CF/88 · Art. 109).",
    "origem": "real",
    "fonte": "FGV · OAB 32º Exame · Questão 68"
  },
  {
    "id": "real-fgv-oab32-q69",
    "leiId": "cpp",
    "numero": "311",
    "ref": "CPP · Art. 311",
    "area": "Processo",
    "q": "Em 14/01/2021, Valentim, reincidente, foi denunciado como incurso nas sanções penais do Art. 14 da Lei nº 10.826/03, cuja pena prevista é de reclusão, de 2 a 4 anos, narrando a denúncia que, em 10/01/2017, o denunciado portava, em via pública, arma de fogo de uso permitido. Após recebimento da denúncia e apresentação de resposta à acusação, o magistrado, verificando que a única outra anotação que constava da Folha de Antecedentes Criminais era referente a delito da mesma natureza, decretou, apesar da ausência de requerimento, a prisão preventiva do denunciado, destacando o risco de reiteração delitiva. Ao tomar conhecimento dos fatos, sob o ponto de vista técnico, a defesa de Valentim deverá argumentar que a prisão é inadequada porque",
    "alts": [
      "não poderia ter sido decretada de ofício e pela ausência de contemporaneidade, apesar de a pena máxima, por si só, não impedir o decreto prisional na situação diante da reincidência.",
      "não poderia ter sido decretada de ofício, não havia contemporaneidade e porque, considerando a pena máxima, os pressupostos legais não estariam preenchidos.",
      "não haveria contemporaneidade, apesar da possibilidade de decretação de ofício pelo momento processual e com base na reincidência.",
      "não haveria contemporaneidade e considerando a pena máxima prevista para o delito, apesar de, pelo momento processual, ser possível a decretação de ofício."
    ],
    "certa": 0,
    "porque": "A prisão preventiva não pode ser decretada de ofício, exige contemporaneidade dos fatos e, sendo o agente reincidente, a pena máxima não a impede (CPP · Art. 311).",
    "origem": "real",
    "fonte": "FGV · OAB 32º Exame · Questão 69"
  },
  {
    "id": "real-fgv-oab32-q71",
    "leiId": "clt",
    "numero": "75-D",
    "ref": "CLT · Art. 75-D",
    "area": "Trabalho",
    "q": "Luiz e Selma são casados e trabalham para o mesmo empregador. Ambos são teletrabalhadores, tendo o empregador montado um home office no apartamento do casal, de onde eles trabalham na recepção e no tratamento de dados informatizados. Para a impressão dos dados que serão objeto de análise, o casal necessitará de algumas resmas de papel, assim como de toner para a impressora que utilizarão. Assinale a opção que indica quem deverá arcar com esses gastos, de acordo com a CLT.",
    "alts": [
      "Cada parte deverá arcar com 50% desse gasto.",
      "A empresa deverá arcar com o gasto porque é seu o risco do negócio.",
      "A responsabilidade por esse gasto deverá ser prevista em contrato escrito.",
      "O casal deverá arcar com o gasto, pois não há como o empregador fiscalizar se o material será utilizado apenas no trabalho."
    ],
    "certa": 2,
    "porque": "As despesas com aquisição, manutenção e fornecimento de equipamentos e infraestrutura do teletrabalho são previstas em contrato escrito (CLT · Art. 75-D).",
    "origem": "real",
    "fonte": "FGV · OAB 32º Exame · Questão 71"
  },
  {
    "id": "real-fgv-oab32-q72",
    "leiId": "clt",
    "numero": "457",
    "ref": "CLT · Art. 457",
    "area": "Trabalho",
    "q": "Desde abril de 2019, Denilson é empregado em uma indústria de cosméticos, com carteira profissional assinada. No último contracheque de Denilson verifica-se o pagamento das seguintes parcelas: abono, prêmio, comissão e diária para viagem. Considerando essa situação, assinale a opção que indica a verba que, de acordo com a CLT, integra o salário e constitui base de incidência de encargo trabalhista.",
    "alts": [
      "Abono.",
      "Prêmio.",
      "Comissão.",
      "Diária para viagem."
    ],
    "certa": 2,
    "porque": "As comissões pagas pelo empregador integram o salário, ao contrário de abonos, prêmios e diárias para viagem (CLT · Art. 457).",
    "origem": "real",
    "fonte": "FGV · OAB 32º Exame · Questão 72"
  },
  {
    "id": "real-fgv-oab32-q73",
    "leiId": "clt",
    "numero": "462",
    "ref": "CLT · Art. 462",
    "area": "Trabalho",
    "q": "Regina foi admitida pela sociedade empresária Calçados Macios Ltda., em abril de 2020, para exercer a função de estoquista. No processo de admissão, foi ofertado a Regina um plano de previdência privada, parcialmente patrocinado pelo empregador. Uma vez que as condições pareceram vantajosas, Regina aderiu formalmente ao plano em questão. No primeiro contracheque, Regina, verificou que, na parte de descontos, havia subtrações a título de INSS e de previdência privada. Assinale a opção que indica, de acordo com a CLT, a natureza jurídica desses descontos.",
    "alts": [
      "Ambos são descontos legais.",
      "INSS é desconto legal e previdência privada, contratual.",
      "Ambos são descontos contratuais.",
      "INSS é desconto contratual e previdência privada, legal."
    ],
    "certa": 1,
    "porque": "Ao empregador é vedado efetuar descontos nos salários salvo adiantamentos, dispositivos de lei ou contrato coletivo, sendo o INSS desconto legal e a previdência privada, contratual (CLT · Art. 462).",
    "origem": "real",
    "fonte": "FGV · OAB 32º Exame · Questão 73"
  },
  {
    "id": "real-fgv-oab32-q75",
    "leiId": "clt",
    "numero": "474",
    "ref": "CLT · Art. 474",
    "area": "Trabalho",
    "q": "Bruno era empregado em uma sociedade empresária, na qual atuava como teleoperador de vendas on-line de livros e artigos religiosos, usando, em sua estação de trabalho, computador e headset. Em determinado dia, o sistema de câmeras internas flagrou Bruno acessando, pelo computador, um site pornográfico por 30 minutos, durante o horário de expediente. Esse fato foi levado à direção no dia seguinte, que, indignada, puniu Bruno com suspensão por 40 dias, apesar de ele nunca ter tido qualquer deslize funcional anterior. Diante da situação apresentada e dos termos da CLT, assinale a afirmativa correta.",
    "alts": [
      "A punição, tal qual aplicada pela empresa, importa na rescisão injusta do contrato de trabalho.",
      "A punição é compatível com a gravidade da falta, devendo Bruno retornar ao emprego após os 40 dias de suspensão.",
      "A empresa deveria dispensar Bruno por justa causa, porque pornografia é crime, e, como não o fez, considera-se perdoada a falta.",
      "A empresa errou, porque, sendo a primeira falta praticada pelo empregado, a Lei determina que se aplique a pena de advertência."
    ],
    "certa": 0,
    "porque": "A suspensão do empregado por mais de 30 dias consecutivos importa a rescisão injusta do contrato de trabalho (CLT · Art. 474).",
    "origem": "real",
    "fonte": "FGV · OAB 32º Exame · Questão 75"
  },
  {
    "id": "real-fgv-oab32-q76",
    "leiId": "clt",
    "numero": "884",
    "ref": "CLT · Art. 884",
    "area": "Trabalho",
    "q": "A sociedade empresária de transportes Mundo Pequeno Ltda. foi condenada ao pagamento de horas extras e diferença salarial na ação movida por Mauro Duarte, seu ex-empregado. Após o trânsito em julgado e apuração do valor devido, a executada foi citada para efetuar o pagamento de R$ 120.000,00. Ocorre que a sociedade empresária pretende apresentar embargos à execução, pois entende que o valor homologado é superior ao devido, mas não tem o dinheiro disponível para depositar nos autos. Sobre o caso relatado, de acordo com o que está previsto na CLT, assinale a afirmativa correta.",
    "alts": [
      "Na Justiça do Trabalho não é necessário garantir o juízo para ajuizar embargos à execução.",
      "A sociedade empresária poderá apresentar seguro-garantia judicial para então apresentar embargos à execução.",
      "A sociedade empresária poderá assinar uma nota promissória judicial e, com isso, ter direito a ajuizar embargos de devedor.",
      "Se for comprovada a situação de necessidade, a sociedade empresária, depositando 50% do valor da dívida, poderá embargar."
    ],
    "certa": 1,
    "porque": "Garantida a execução, inclusive por seguro-garantia judicial, o executado pode apresentar embargos à execução (CLT · Art. 884).",
    "origem": "real",
    "fonte": "FGV · OAB 32º Exame · Questão 76"
  },
  {
    "id": "real-fgv-oab32-q78",
    "leiId": "clt",
    "numero": "876",
    "ref": "CLT · Art. 876",
    "area": "Trabalho",
    "q": "Após ser alvo de um inquérito civil junto ao Ministério Público do Trabalho – MPT, tendo sido investigada pela prática de suposta irregularidade, a sociedade empresária Vida Global assinou um Termo de Ajuste de Conduta (TAC) com o MPT para sanar o problema e evitar a judicialização daquela situação, o que poderia abalar sua credibilidade perante os investidores nacionais e estrangeiros. Ocorre que a sociedade empresária não cumpriu o que foi estipulado no TAC, seja no tocante à obrigação de fazer, seja no pagamento de multa pelo dano moral coletivo. Diante dessa situação, e de acordo com os termos da CLT, assinale a afirmativa correta.",
    "alts": [
      "O parquet deverá propor execução de título judicial.",
      "O MPT deverá ajuizar execução de título extrajudicial.",
      "A ação própria para a cobrança será o inquérito judicial.",
      "O MPT deverá propor reclamação trabalhista pelo rito ordinário."
    ],
    "certa": 1,
    "porque": "São executados na Justiça do Trabalho os termos de ajuste de conduta firmados perante o Ministério Público do Trabalho, títulos executivos extrajudiciais (CLT · Art. 876).",
    "origem": "real",
    "fonte": "FGV · OAB 32º Exame · Questão 78"
  },
  {
    "id": "real-fgv-oab32-q79",
    "leiId": "clt",
    "numero": "855-A",
    "ref": "CLT · Art. 855-A",
    "area": "Trabalho",
    "q": "No decorrer de uma execução trabalhista, não se conseguiu penhorar nenhum bem da empresa executada nem reter qualquer numerário dela em ativos financeiros. Então, o exequente instaurou um incidente de desconsideração de personalidade jurídica para direcionar a execução em face de um sócio. O referido sócio foi citado e, no prazo de 15 dias, manifestou-se contrariamente à sua execução. Submetida a manifestação ao contraditório e não havendo outras provas a produzir, o juiz julgou procedente o incidente e incluiu o sócio no polo passivo da execução na condição de executado, sendo, então, publicada essa decisão. Considerando a situação retratada e os ditames da CLT, assinale a afirmativa correta.",
    "alts": [
      "Por ser interlocutória, essa decisão é irrecorrível, devendo o sócio se submeter ao comando e pagar a dívida.",
      "O sócio em questão poderá recorrer da decisão independentemente de garantia do juízo.",
      "Sendo a Lei omissa a respeito, caberá ao juiz definir se a decisão do incidente poderá ser objeto de recurso e se será necessário garantir o juízo.",
      "O sócio poderá recorrer da decisão, mas terá de garantir o juízo em 50%."
    ],
    "certa": 1,
    "porque": "Da decisão que acolhe o incidente de desconsideração na execução cabe agravo de petição, independentemente de garantia do juízo (CLT · Art. 855-A).",
    "origem": "real",
    "fonte": "FGV · OAB 32º Exame · Questão 79"
  },
  {
    "id": "real-fgv-oab32-q80",
    "leiId": "clt",
    "numero": "852-A",
    "ref": "CLT · Art. 852-A",
    "area": "Trabalho",
    "q": "Melissa era uma empregada terceirizada do setor de limpeza que atuou durante todo o seu contrato em uma sociedade de economia mista federal, que era a tomadora dos serviços (contratante). Após ter sido dispensada e não ter recebido nem mesmo as verbas resilitórias, Melissa ajuizou reclamação trabalhista contra o ex-empregador e contra a sociedade de economia mista federal, requerendo desta a responsabilidade subsidiária por ser tomadora dos serviços. O volume dos pedidos de Melissa alcança o valor de R$ 17.000,00. Considerando os fatos narrados, assinale a afirmativa correta.",
    "alts": [
      "A ação tramitará pelo procedimento sumaríssimo, de modo que Melissa poderá conduzir, no máximo, duas testemunhas.",
      "Diante do valor dos pedidos formulados, a reclamação deverá se submeter ao rito sumário e, da decisão que vier a ser proferida, não caberá recurso.",
      "A reclamação adotará o rito especial misto e será possível a citação por edital caso o ex-empregador não seja localizado na fase de conhecimento.",
      "A demanda observará rito ordinário, independentemente do valor do pedido de Melissa, pois um dos réus é ente público."
    ],
    "certa": 0,
    "porque": "Os dissídios de até 40 salários-mínimos tramitam pelo procedimento sumaríssimo, excluídas apenas as demandas contra a Administração direta, autárquica e fundacional (CLT · Art. 852-A).",
    "origem": "real",
    "fonte": "FGV · OAB 32º Exame · Questão 80"
  }
];
