// Questões REAIS de prova oficial pública — LOTE 8 (2027-01-02):
// FGV, Exame de Ordem Unificado OAB 26º (XXVI, 05/08/2018),
// 1ª fase, Tipo 1 (Branca).
// Caderno, gabarito preliminar atualizado e comunicados
// oficiais (s.oab.org.br):
// 26 caderno Tipo 1
// https://s.oab.org.br/arquivos/2019/10/e446f40e-9823-474b-a511-74cc5635ad48.pdf
// 26 gabaritos preliminares (atualizados em 06/08/2018)
// https://s.oab.org.br/arquivos/2019/10/48088ce2-453e-41c0-9ee2-c1b329901dbc.pdf
// 26 comunicado de retificação do gabarito preliminar,
// só do Tipo 2 – Verde, questões 12, 13, 16 e 17
// (06/08/2018); o Tipo 1 não foi alterado
// https://s.oab.org.br/arquivos/2019/10/36f69da7-53d4-47e1-9df1-6d97439256ab.pdf
// 26 comunicado sem anulações, mantido integralmente o
// gabarito publicado em 05/08/2018 com a atualização de
// 06/08/2018 (27/08/2018)
// https://s.oab.org.br/arquivos/2019/10/569a4ccd-33c2-4799-92ee-5aa05b09523e.pdf
// Hashes SHA-256 conferidos na coleta:
// 26 caderno    0a1554c9886075c839ffa455a1c001ee18b58db885a29dce0e0b2facf9e8b1bf
// 26 gabarito   abc51f7359d4383216aa375f4f3aa30b3861a5772d99ead9f9ad8317c22f1447
// 26 retificação 5dd21a4a9910e0efdd3a4fc222475c09061d6985a3730c8b516122ff3baa05a1
// 26 comunicado 27/08/2018
//               a4fa99a7517a8fbffe3db3b7a842b73283caa5bc8a1374cdad8cd0309bc35af4
// Nota sobre o gabarito: não foi localizado gabarito
// definitivo separado no s.oab.org.br — a página oficial do
// XXVI Exame lista apenas os gabaritos preliminares
// atualizados em 06/08/2018; o gabarito usado é esse
// preliminar atualizado, cuja retificação de 06/08/2018
// alcançou só o Tipo 2 – Verde (questões 12, 13, 16 e 17,
// por erro material), sem alterar o Tipo 1, e que foi
// mantido integralmente pelo comunicado oficial de
// 27/08/2018, que informou não ter havido anulação de
// questão da prova objetiva. É, portanto, preliminar
// mantido, não gabarito definitivo rotulado como tal.
// "certa" é o índice da letra do gabarito preliminar
// atualizado do Tipo 1 (A=0, B=1, C=2, D=3).
// Examinadas 80; entraram 59 ligadas a artigo existente do
// pacote (31 leis).
// Fora: 21 — nenhuma anulada (comunicado de 27/08/2018),
// 2 de Filosofia (questões 9 e 10) e 19 sem artigo claro no
// pacote (questão 1: sigilo de árbitra/mediadora, só Código
// de Ética e Disciplina sem âncora clara no EAOAB; questão
// 7: mandato extrajudicial sem prazo, só Código de Ética e
// Disciplina sem âncora no EAOAB; questão 11: revogação da
// ordem constitucional pretérita, doutrina do poder
// constituinte sem artigo único claro; questão 15: mutação
// constitucional, doutrina sem artigo único claro; questão
// 18: Lei 9.474/1997 (refugiados); questão 20: penhora de
// bens de Estado estrangeiro e imunidade de execução,
// Convenção de Viena e doutrina sem artigo único claro no
// pacote; questão 21: asilo diplomático em consulado,
// tratados e doutrina sem artigo único claro no pacote;
// questão 22: Lei Complementar 105/2001 (sigilo bancário);
// questão 24: Lei 6.830/1980 (execução fiscal, seguro-
// garantia e intimação pessoal da Fazenda); questão 30:
// pagamento sem liquidação e equilíbrio econômico-
// financeiro, Leis 8.666/1993 e 4.320/1964, sem
// correspondente claro no pacote (Lei 14.133/2021);
// questão 33: Lei 11.445/2007 (saneamento básico); questão
// 34: Lei 12.651/2012 (Código Florestal, Cadastro Ambiental
// Rural); questão 46: nota promissória e aval póstumo/Lei
// Uniforme de Genebra; questão 47: Lei 9.611/1998
// (transporte multimodal); questões 51 e 57: Lei
// 7.347/1985 (ação civil pública); questão 60: indulto em
// crime hediondo (Lei 8.072/1990, sem âncora no pacote além
// da CF/88); questão 64: Lei 7.960/1989 (prisão
// temporária); questão 67: Lei 12.850/2013 (organização
// criminosa, ação controlada)).
// Licença/uso: questão de exame público com fonte citada, tese do
// ato oficial (Lei 9.610/1998, art. 8º, IV); nenhuma licença da
// FGV/OAB foi concedida nem é alegada — uso comercial em app pago
// pede confirmação de advogado (ver ATRIBUICOES.md). Enunciado e
// alternativas são os da prova; o "porque" é da Lexia, ligado ao
// artigo do pacote. Alternativas são embaralhadas na exibição.
// Integração em questoes.ts é do coordenador (este arquivo ainda
// não é importado).
import type { Questao } from "./questoes.ts";

export const QUESTOES_REAIS_LOTE8_OAB26: Questao[] = [
  {
    "id": "real-fgv-oab26-q2",
    "leiId": "estatuto-advocacia",
    "numero": "25",
    "ref": "EAOAB · Art. 25",
    "area": "Processo",
    "q": "O advogado Fabrício foi contratado por José para seu patrocínio em processo judicial, por meio de instrumento firmado no dia 14/11/2012. No exercício do mandato, Fabrício distribuiu, em 23/11/2012, petição inicial em que José figurava como autor. No dia 06/11/2013, nos autos do processo, Fabrício foi intimado de sentença, a qual fixou honorários advocatícios sucumbenciais, no valor de dez mil reais, em seu favor. A referida sentença transitou em julgado em 21/11/2013. Considerando que não houve causa de suspensão ou interrupção do prazo prescricional, de acordo com a disciplina do Estatuto da Advocacia e da OAB, assinale a afirmativa correta.",
    "alts": [
      "A pretensão de cobrança dos honorários sucumbenciais, fixados em favor de Fabrício, prescreve no prazo de cinco anos, a contar de 14/11/2012.",
      "A pretensão de cobrança dos honorários sucumbenciais, fixados em favor de Fabrício, prescreve no prazo de cinco anos, a contar de 06/11/2013.",
      "A pretensão de cobrança dos honorários sucumbenciais, fixados em favor de Fabrício, prescreve no prazo de cinco anos, a contar de 21/11/2013.",
      "A pretensão de cobrança dos honorários sucumbenciais, fixados em favor de Fabrício, é imprescritível, tendo em vista seu caráter alimentar."
    ],
    "certa": 2,
    "porque": "Prescreve em cinco anos a ação de cobrança de honorários de advogado, contado o prazo do trânsito em julgado da decisão que os fixar; aqui, de 21/11/2013 (EAOAB · Art. 25).",
    "origem": "real",
    "fonte": "FGV · OAB 26º Exame · Questão 2"
  },
  {
    "id": "real-fgv-oab26-q3",
    "leiId": "estatuto-advocacia",
    "numero": "7",
    "ref": "EAOAB · Art. 7º",
    "area": "Processo",
    "q": "O advogado Fred dirigiu-se, em certa ocasião, a uma delegacia de polícia e a um presídio, a fim de entrevistar clientes seus que se encontravam, respectivamente, prestando depoimento e preso. Na mesma data, o advogado Jorge realizou audiências na sede de um juizado especial cível e no interior de certo fórum regional da comarca. Considerando o disposto no Estatuto da Advocacia e da OAB, assinale a afirmativa correta.",
    "alts": [
      "É direito de Fred e Jorge a instalação de salas especiais permanentes para os advogados nos seguintes locais visitados: sede do juizado especial cível e fórum regional da comarca. Quanto aos demais, embora seja recomendável a existência de salas especiais, não há dever legal de instalação.",
      "É direito de Fred e Jorge a instalação de salas especiais permanentes para os advogados em todos os locais visitados. Quanto aos quatro locais, há dever legal de instalação das salas.",
      "É direito de Fred e Jorge a instalação de salas especiais permanentes para os advogados nos seguintes locais visitados: sede do juizado especial cível, fórum regional da comarca e presídio. Quanto à delegacia de polícia, embora seja recomendável a existência de salas especiais, não há dever legal de instalação.",
      "É direito de Fred e Jorge a instalação de salas especiais permanentes para os advogados nos seguintes locais visitados: fórum regional da comarca e presídio. Quanto aos demais, embora seja recomendável a existência de salas especiais, não há dever legal de instalação."
    ],
    "certa": 1,
    "porque": "O Poder Judiciário e o Poder Executivo devem instalar, em todos os juizados, fóruns, tribunais, delegacias de polícia e presídios, salas especiais permanentes para os advogados (EAOAB · Art. 7º).",
    "origem": "real",
    "fonte": "FGV · OAB 26º Exame · Questão 3"
  },
  {
    "id": "real-fgv-oab26-q4",
    "leiId": "estatuto-advocacia",
    "numero": "15",
    "ref": "EAOAB · Art. 15",
    "area": "Processo",
    "q": "O advogado Pasquale integra a sociedade de advogados X, juntamente com três sócios. Todavia, as suas funções na aludida sociedade apenas ocupam parte de sua carga horária semanal disponível. Por isso, a fim de ocupar o tempo livre, o advogado estuda duas propostas: de um lado, pensa em criar, paralelamente, uma sociedade unipessoal de advocacia; de outro, estuda aceitar a oferta, proposta pela sociedade de advogados Y, de integrar seus quadros. Considerando que todas as pessoas jurídicas mencionadas teriam sede na mesma área territorial de um Conselho Seccional da OAB, assinale a afirmativa correta.",
    "alts": [
      "É permitido que Pasquale integre simultaneamente a sociedade de advogados X e a sociedade de advogados Y. Todavia, não é autorizado que integre simultaneamente a sociedade de advogados X e a sociedade unipessoal de advocacia.",
      "É permitido que Pasquale integre simultaneamente a sociedade de advogados X e a sociedade unipessoal de advocacia. Todavia, não é autorizado que integre simultaneamente a sociedade de advogados X e a sociedade de advogados Y.",
      "Não é permitido que Pasquale integre simultaneamente a sociedade de advogados X e a sociedade de advogados Y. Tampouco é autorizado que integre simultaneamente a sociedade de advogados X e a sociedade unipessoal de advocacia.",
      "É permitido que Pasquale integre simultaneamente a sociedade de advogados X e a sociedade de advogados Y. Também é autorizado que integre simultaneamente a sociedade de advogados X e a sociedade unipessoal de advocacia."
    ],
    "certa": 2,
    "porque": "Nenhum advogado pode integrar mais de uma sociedade de advogados, constituir mais de uma sociedade unipessoal de advocacia, ou integrar simultaneamente uma sociedade de advogados e uma sociedade unipessoal, com sede ou filial na mesma área territorial do respectivo Conselho Seccional (EAOAB · Art. 15).",
    "origem": "real",
    "fonte": "FGV · OAB 26º Exame · Questão 4"
  },
  {
    "id": "real-fgv-oab26-q5",
    "leiId": "estatuto-advocacia",
    "numero": "41",
    "ref": "EAOAB · Art. 41",
    "area": "Processo",
    "q": "Júlio Silva sofreu sanção de censura por infração disciplinar não resultante da prática de crime; Tatiana sofreu sanção de suspensão por infração disciplinar não resultante da prática de crime; e Rodrigo sofreu sanção de suspensão por infração disciplinar resultante da prática de crime ao qual foi condenado. Transcorrido um ano após a aplicação e o cumprimento das sanções, os três pretendem obter a reabilitação, mediante provas efetivas de seu bom comportamento. De acordo com o EOAB, assinale a afirmativa correta.",
    "alts": [
      "Júlio e Tatiana fazem jus à reabilitação, que pode ser concedida após um ano mediante provas efetivas de bom comportamento, nos casos de qualquer sanção disciplinar. O pedido de Rodrigo, porém, depende também da reabilitação criminal.",
      "Apenas Júlio faz jus à reabilitação, que pode ser concedida após um ano mediante provas efetivas de bom comportamento, somente nos casos de sanção disciplinar de censura.",
      "Todos fazem jus à reabilitação, que pode ser concedida após um ano mediante provas efetivas de bom comportamento, nos casos de qualquer sanção disciplinar, independentemente se resultantes da prática de crime, tendo em vista que são esferas distintas de responsabilidade.",
      "Ninguém faz jus à reabilitação, que só pode ser concedida após dois anos mediante provas efetivas de bom comportamento, nos casos de sanção disciplinar de censura, e após três anos nos casos de sanção disciplinar de suspensão."
    ],
    "certa": 0,
    "porque": "É permitido ao que tenha sofrido qualquer sanção disciplinar requerer, um ano após seu cumprimento, a reabilitação, em face de provas efetivas de bom comportamento; quando a sanção resultar da prática de crime, o pedido depende também da correspondente reabilitação criminal (EAOAB · Art. 41).",
    "origem": "real",
    "fonte": "FGV · OAB 26º Exame · Questão 5"
  },
  {
    "id": "real-fgv-oab26-q6",
    "leiId": "estatuto-advocacia",
    "numero": "18",
    "ref": "EAOAB · Art. 18",
    "area": "Processo",
    "q": "Juan e Pablo, ambos advogados, atuaram conjuntamente patrocinando uma demanda trabalhista em favor de certo trabalhador empregado. Tiveram bastante sucesso no exercício dessa função, tendo se valido de teses jurídicas notórias. Em razão disso, após o fim desse processo, duas pessoas jurídicas contrataram, respectivamente, Juan e Pablo, como integrantes de seus departamentos jurídicos, em relação empregatícia. A sociedade que empregou Juan determinou que ele atue de forma consultiva, emitindo parecer sobre a mesma questão jurídica tratada naquele primeiro processo, embora adotando orientação diversa, desta feita favorável aos empregadores. A pessoa jurídica que emprega Pablo pretende que ele realize sua defesa, em juízo, em processos nos quais ela é ré, sobre a mesma questão, também sustentando o posicionamento favorável aos empregadores. Considerando o caso narrado, assinale a afirmativa correta.",
    "alts": [
      "Juan e Pablo podem, de maneira legítima, recusar a atuação consultiva e o patrocínio das demandas judiciais, respectivamente, sem que isso implique violação aos seus deveres profissionais.",
      "Apenas Juan pode, de maneira legítima, recusar a atuação consultiva sem que isso implique violação aos seus deveres profissionais.",
      "Apenas Pablo pode, de maneira legítima, recusar o patrocínio das demandas judiciais sem que isso implique violação aos seus deveres profissionais.",
      "As recusas quanto à atuação consultiva e ao patrocínio das demandas judiciais, por Juan e Pablo, respectivamente, implicam violações aos seus deveres profissionais."
    ],
    "certa": 0,
    "porque": "A relação de emprego, na qualidade de advogado, não retira a isenção técnica nem reduz a independência profissional inerentes à advocacia, de modo que Juan e Pablo podem recusar a atuação contrária à tese que sustentaram (EAOAB · Art. 18).",
    "origem": "real",
    "fonte": "FGV · OAB 26º Exame · Questão 6"
  },
  {
    "id": "real-fgv-oab26-q8",
    "leiId": "estatuto-advocacia",
    "numero": "60",
    "ref": "EAOAB · Art. 60",
    "area": "Processo",
    "q": "O Conselho Seccional X pretende criar a subseção Z, que abrange três municípios. Estima-se que, na área territorial pretendida para a subseção Z, haveria cerca de cinquenta advogados profissionalmente domiciliados. O mesmo Conselho Seccional também pretende criar as subseções W e Y, de modo que W abrangeria a região norte e Y abrangeria a região sul de um mesmo município. Considerando o caso narrado, de acordo com o Estatuto da Advocacia e da OAB, assinale a afirmativa correta.",
    "alts": [
      "Não é autorizada, pelo Estatuto da Advocacia e da OAB, a criação da subseção Z com a área territorial pretendida. Quanto às subseções W e Y, poderão ser criadas se contarem, cada qual, com um número mínimo de cem advogados nela profissionalmente domiciliados.",
      "Não é autorizada, pelo Estatuto da Advocacia e da OAB, a criação da subseção Z, em razão da área territorial pretendida. Quanto às subseções W e Y, poderão ser criadas se contarem, cada qual, com um número mínimo de quinze advogados nela profissionalmente domiciliados.",
      "A criação da subseção Z, com a área territorial pretendida, é autorizada pelo Estatuto da Advocacia e da OAB. Da mesma forma, as subseções W e Y poderão ser criadas se contarem, cada qual, com um número mínimo de quinze advogados nelas profissionalmente domiciliados.",
      "A criação da subseção Z, com a área territorial pretendida, é autorizada pelo Estatuto da Advocacia e da OAB. Já a criação das subseções W e Y, em razão da área territorial pretendida, não é autorizada pelo Estatuto da Advocacia e da OAB, independentemente do número de advogados nela profissionalmente domiciliados."
    ],
    "certa": 2,
    "porque": "A área territorial da Subseção pode abranger um ou mais municípios, ou parte de município, inclusive da capital do Estado, contando com um mínimo de quinze advogados nela profissionalmente domiciliados (EAOAB · Art. 60).",
    "origem": "real",
    "fonte": "FGV · OAB 26º Exame · Questão 8"
  },
  {
    "id": "real-fgv-oab26-q12",
    "leiId": "constituicao-federal",
    "numero": "136",
    "ref": "CF/88 · Art. 136",
    "area": "Constitucional",
    "q": "Durante ato de protesto político, realizado na praça central do Município Alfa, os manifestantes, inflamados por grupos oposicionistas, começam a depredar órgãos públicos locais, bem como invadem e saqueiam estabelecimentos comerciais, situação que foge do controle das forças de segurança. Diante do quadro de evidente instabilidade social, o Presidente da República, por Decreto, institui o estado de defesa no Município Alfa por prazo indeterminado, até que seja restaurada a ordem pública e a paz social. No Decreto, ainda são fixadas restrições aos direitos de reunião e ao sigilo de correspondência e comunicação telefônica. Acerca do caso apresentado, assinale a afirmativa correta.",
    "alts": [
      "Durante o estado de defesa, podem ser estabelecidas restrições aos direitos de reunião e ao sigilo de correspondência e comunicação telefônica, mas o referido decreto não poderia estender-se por prazo indeterminado, estando em desconformidade com a ordem constitucional.",
      "Ao decretar a medida, o Chefe do Poder Executivo não poderia adotar medidas de restrição ao sigilo de correspondência e comunicação telefônica, o que denota que o decreto é materialmente inconstitucional.",
      "O decreto é formalmente inconstitucional, porque o Presidente da República somente poderia decretar medida tão drástica mediante lei previamente aprovada em ambas as casas do Congresso Nacional.",
      "O decreto presidencial, na forma enunciada, não apresenta qualquer vício de inconstitucionalidade, sendo assegurada, pelo texto constitucional, a possibilidade de o Presidente da República determinar, por prazo indeterminado, restrições aos referidos direitos."
    ],
    "certa": 0,
    "porque": "No estado de defesa podem ser restringidos os direitos de reunião e ao sigilo de correspondência e de comunicação telefônica, mas o tempo de duração não será superior a trinta dias, prorrogável uma vez por igual período — nunca por prazo indeterminado (CF/88 · Art. 136).",
    "origem": "real",
    "fonte": "FGV · OAB 26º Exame · Questão 12"
  },
  {
    "id": "real-fgv-oab26-q13",
    "leiId": "constituicao-federal",
    "numero": "64",
    "ref": "CF/88 · Art. 64",
    "area": "Constitucional",
    "q": "O deputado federal Alberto propôs, no exercício de suas atribuições, projeto de lei de grande interesse para o Poder Executivo federal. Ao perceber que o momento político é favorável à sua aprovação, a bancada do governo pede ao Presidente da República que, utilizando-se de suas prerrogativas, solicite urgência (regime de urgência constitucional) para a apreciação da matéria pelo Congresso Nacional. Em dúvida, o Presidente da República recorre ao seu corpo jurídico, que, atendendo à sua solicitação, informa que, de acordo com o sistema jurídico-constitucional brasileiro, o pleito da base governista",
    "alts": [
      "é viável, pois é prerrogativa do chefe do Poder Executivo solicitar o regime de urgência constitucional em todos os projetos de lei que tramitem no Congresso Nacional.",
      "não pode ser atendido, pois o regime de urgência constitucional somente pode ser solicitado pelo presidente da mesa de uma das casas do Congresso Nacional.",
      "viola a CRFB/88, pois o regime de urgência constitucional somente pode ser requerido pelo Presidente da República em projetos de lei de sua própria iniciativa.",
      "não pode ser atendido, pois, nos casos urgentes, o Presidente da República deve veicular a matéria por meio de medida provisória e não solicitar que o Legislativo aprecie a matéria em regime de urgência."
    ],
    "certa": 2,
    "porque": "O Presidente da República poderá solicitar urgência apenas para apreciação de projetos de sua iniciativa, não de projeto de lei proposto por deputado federal (CF/88 · Art. 64).",
    "origem": "real",
    "fonte": "FGV · OAB 26º Exame · Questão 13"
  },
  {
    "id": "real-fgv-oab26-q14",
    "leiId": "constituicao-federal",
    "numero": "12",
    "ref": "CF/88 · Art. 12",
    "area": "Constitucional",
    "q": "Afonso, nascido em Portugal e filho de pais portugueses, mudou-se para o Brasil ao completar 25 anos, com a intenção de advogar no estado da Bahia, local onde moram seus avós paternos. Após cumprir todos os requisitos exigidos e ser regularmente inscrito nos quadros da OAB local, Afonso permanece, por 13 (treze) anos ininterruptos, laborando e residindo em Salvador. Com base na hipótese narrada, sobre os direitos políticos e de nacionalidade de Afonso, assinale a afirmativa correta.",
    "alts": [
      "Afonso somente poderá se tornar cidadão brasileiro quando completar 15 (quinze) anos ininterruptos de residência na República Federativa do Brasil, devendo, ainda, demonstrar que não sofreu qualquer condenação penal e requerer a nacionalidade brasileira.",
      "Uma vez comprovada sua idoneidade moral, Afonso poderá, na forma da lei, adquirir a qualidade de brasileiro naturalizado e, nessa condição, desde que preenchidos os demais pressupostos legais, candidatar-se ao cargo de prefeito da cidade de Salvador.",
      "Afonso poderá se naturalizar brasileiro caso demonstre ser moralmente idôneo, mas não poderá alistar-se como eleitor ou exercer quaisquer dos direitos políticos elencados na Constituição da República Federativa do Brasil.",
      "Afonso, por ser originário de país de língua portuguesa, adquirirá a qualidade de brasileiro nato ao demonstrar, na forma da lei, residência ininterrupta por 1 (um) ano em solo pátrio e idoneidade moral."
    ],
    "certa": 1,
    "porque": "São brasileiros naturalizados os originários de países de língua portuguesa que, exigida apenas idoneidade moral, residam por um ano ininterrupto no Brasil e requeiram a nacionalidade; naturalizado, Afonso pode candidatar-se a prefeito, cargo não privativo de brasileiro nato (CF/88 · Art. 12).",
    "origem": "real",
    "fonte": "FGV · OAB 26º Exame · Questão 14"
  },
  {
    "id": "real-fgv-oab26-q16",
    "leiId": "constituicao-federal",
    "numero": "14",
    "ref": "CF/88 · Art. 14",
    "area": "Constitucional",
    "q": "Juliano, governador do estado X, casa-se com Mariana, deputada federal eleita pelo estado Y, a qual já possuía uma filha chamada Letícia, advinda de outro relacionamento pretérito. Na vigência do vínculo conjugal, enquanto Juliano e Mariana estão no exercício de seus mandatos, Letícia manifesta interesse em também ingressar na vida política, candidatando-se ao cargo de deputada estadual, cujas eleições estão marcadas para o mesmo ano em que completa 23 (vinte e três) anos de idade. A partir das informações fornecidas e com base no texto constitucional, assinale a afirmativa correta.",
    "alts": [
      "Letícia preenche a idade mínima para concorrer ao cargo de deputada estadual, mas não poderá concorrer no estado X, por expressa vedação constitucional, enquanto durar o mandato de Juliano.",
      "Uma vez que Letícia está ligada a Juliano, seu padrasto, por laços de mera afinidade, inexiste vedação constitucional para que concorra ao cargo de deputada estadual no estado X.",
      "Letícia não poderá concorrer por não ter atingido a idade mínima exigida pela Constituição como condição de elegibilidade para o exercício do mandato de deputada estadual.",
      "Letícia não poderá concorrer nos estados X e Y, uma vez que a Constituição dispõe sobre a inelegibilidade reflexa ou indireta para os parentes consanguíneos ou afins até o 2º grau nos territórios de jurisdição dos titulares de mandato eletivo."
    ],
    "certa": 0,
    "porque": "São inelegíveis, no território de jurisdição do titular, o cônjuge e os parentes consanguíneos ou afins, até o segundo grau, do Presidente da República, de Governador de Estado ou Território, do Distrito Federal, de Prefeito ou de quem os haja substituído dentro dos seis meses anteriores ao pleito; Letícia, enteada do governador, não pode concorrer no estado X, embora tenha a idade mínima de 21 anos para deputada estadual (CF/88 · Art. 14).",
    "origem": "real",
    "fonte": "FGV · OAB 26º Exame · Questão 16"
  },
  {
    "id": "real-fgv-oab26-q17",
    "leiId": "constituicao-federal",
    "numero": "5",
    "ref": "CF/88 · Art. 5º",
    "area": "Constitucional",
    "q": "Antônio, líder ativista que defende a proibição do uso de quaisquer drogas, cientifica as autoridades sobre a realização de manifestação contra projeto de lei sobre a liberação do uso de entorpecentes. Marina, líder ativista do movimento pela liberação do uso de toda e qualquer droga, ao tomar conhecimento de tal evento, resolve, então, sem solicitar autorização à autoridade competente, marcar, para o mesmo dia e local, manifestação favorável ao citado projeto de lei, de forma a impedir a propagação das ideias defendidas por Antônio. Nesse sentido, segundo o sistema jurídico-constitucional brasileiro, assinale a afirmativa correta.",
    "alts": [
      "Marina pode dar continuidade à sua iniciativa, pois, com fundamento no princípio do Estado Democrático, está amplamente livre para expressar suas ideias.",
      "Marina não poderia dar continuidade à sua iniciativa, pois o direito de reunião depende de prévia autorização por parte da autoridade competente.",
      "Marina não poderia dar continuidade à sua iniciativa, já que sua reunião frustraria a reunião de Antônio, anteriormente convocada para o mesmo local.",
      "Marina pode dar continuidade à sua iniciativa, pois é livre o direito de reunião quando o país não se encontra em estado de sítio ou em estado de defesa."
    ],
    "certa": 2,
    "porque": "Todos podem reunir-se pacificamente, sem armas, em locais abertos ao público, independentemente de autorização, desde que não frustrem outra reunião anteriormente convocada para o mesmo local, sendo apenas exigido prévio aviso à autoridade competente (CF/88 · Art. 5º).",
    "origem": "real",
    "fonte": "FGV · OAB 26º Exame · Questão 17"
  },
  {
    "id": "real-fgv-oab26-q19",
    "leiId": "constituicao-federal",
    "numero": "109",
    "ref": "CF/88 · Art. 109",
    "area": "Constitucional",
    "q": "No estado em que você reside há cerca de quinze anos, cinco homens foram assassinados por tiros disparados por pessoas encapuzadas. Houve uma alteração da cena do crime, sugerindo a mesma forma de atuação de outros assassinatos que vinham sendo praticados por um grupo de extermínio que contaria com a participação de policiais. Na época, a Polícia Civil instaurou inquérito para apurar os fatos, mas concluiu pela ausência de elementos suficientes de autoria, encaminhando os autos ao Ministério Público, que pediu o arquivamento do caso. A Justiça acolheu o pedido e alegou não haver informações sobre autoria, motivação ou envolvimento de policiais. Segundo opinião de especialistas, a apuração policial do caso foi prematuramente interrompida. A Polícia Civil teria deixado de realizar diligências imprescindíveis à elucidação da autoria do episódio. Manter o arquivamento do inquérito, sem a investigação adequada, significaria ratificar a atuação institucionalmente violenta de agentes de segurança pública e, consequentemente, referendar grave violação de direitos humanos. Para a hipótese narrada, como advogado de uma instituição de direitos humanos, assinale a opção processual prevista pela Constituição da República.",
    "alts": [
      "O MPF deve ingressar com ação diretamente no Supremo Tribunal Federal para assegurar o direito de acesso à justiça.",
      "O advogado deve apresentar pedido de avocatória no Superior Tribunal de Justiça, a fim de que se garanta a continuidade das investigações.",
      "O Procurador Geral da República deve suscitar, perante o Superior Tribunal de Justiça, incidente de deslocamento de competência para a Justiça Federal.",
      "O advogado deve ajuizar ação competente junto à Corte Interamericana de Direitos Humanos."
    ],
    "certa": 2,
    "porque": "Nas hipóteses de grave violação de direitos humanos, o Procurador-Geral da República, com a finalidade de assegurar o cumprimento de obrigações decorrentes de tratados internacionais de direitos humanos dos quais o Brasil seja parte, poderá suscitar, perante o Superior Tribunal de Justiça, em qualquer fase do inquérito ou processo, incidente de deslocamento de competência para a Justiça Federal (CF/88 · Art. 109).",
    "origem": "real",
    "fonte": "FGV · OAB 26º Exame · Questão 19"
  },
  {
    "id": "real-fgv-oab26-q23",
    "leiId": "ctn",
    "numero": "144",
    "ref": "CTN · Art. 144",
    "area": "Tributário",
    "q": "Em março de 2016, o Município X publicou lei instituindo novos critérios de apuração e ampliando os poderes de investigação das autoridades administrativas. Com base nessa nova orientação, em outubro do mesmo ano, o fisco municipal verificou a ausência de declaração e recolhimento de valores do Imposto Sobre Serviços de Qualquer Natureza - ISSQN devidos pela pessoa jurídica Y, referentes ao ano-calendário 2014; diante dessa constatação, lavrou auto de infração para cobrança dos valores inadimplidos. No que tange à possibilidade de aplicação da nova legislação ao presente caso, assinale a afirmativa correta.",
    "alts": [
      "É inaplicável, pois não respeitou o princípio da anterioridade anual.",
      "É inaplicável, pois o fisco somente poderia lavrar o auto de infração com base nos critérios de apuração previstos em lei vigente no momento da ocorrência do fato gerador.",
      "É aplicável, pois a legislação que institui novos critérios de apuração e amplia poderes de investigação das autoridades administrativas aplica-se aos lançamentos referentes a fatos geradores ocorridos antes de sua vigência.",
      "É aplicável, pois foi observado o princípio da anterioridade nonagesimal."
    ],
    "certa": 2,
    "porque": "Aplica-se ao lançamento a legislação que, posteriormente à ocorrência do fato gerador da obrigação, tenha instituído novos critérios de apuração ou processos de fiscalização, ou ampliado os poderes de investigação das autoridades administrativas (CTN · Art. 144).",
    "origem": "real",
    "fonte": "FGV · OAB 26º Exame · Questão 23"
  },
  {
    "id": "real-fgv-oab26-q25",
    "leiId": "constituicao-federal",
    "numero": "147",
    "ref": "CF/88 · Art. 147",
    "area": "Tributário",
    "q": "Admita que, em 2016, foi criado um Território Federal no Brasil, dividido em municípios. Joaquim reside nesse Território e recebeu da União, no presente ano, uma guia para o pagamento do Imposto sobre a Propriedade Predial e Territorial Urbana (IPTU) do seu imóvel. Na semana seguinte, recebeu também uma guia do município em que mora. Levando em conta a situação descrita, assinale a afirmativa correta.",
    "alts": [
      "Apenas a União é competente para, no caso, exigir o IPTU.",
      "Apenas o Município onde Joaquim reside é competente para exigir o IPTU.",
      "Tanto o Estado, onde se localiza o Território, quanto o Município seriam competentes para exigir o IPTU.",
      "Tanto a União quanto o Município em que Joaquim reside seriam competentes para exigir o IPTU."
    ],
    "certa": 1,
    "porque": "Competem à União, em Território Federal, os impostos estaduais e, se o Território não for dividido em Municípios, cumulativamente, os impostos municipais; dividido em Municípios, o IPTU é do Município (CF/88 · Art. 147).",
    "origem": "real",
    "fonte": "FGV · OAB 26º Exame · Questão 25"
  },
  {
    "id": "real-fgv-oab26-q26",
    "leiId": "ctn",
    "numero": "77",
    "ref": "CTN · Art. 77",
    "area": "Tributário",
    "q": "José, preocupado com o meio ambiente, faz uso de um processo caseiro de transformação do lixo orgânico em adubo, bem como separa o lixo inorgânico, destinando-o à reciclagem. Por isso, sempre que os caminhões que prestam o serviço público de coleta de lixo passam por sua casa, não encontram lixo a ser recolhido. José, então, se insurge contra a cobrança da taxa municipal de coleta de lixo proveniente de imóveis, alegando que, como não faz uso do serviço, a cobrança em relação a ele é indevida. Acerca desse cenário, assinale a afirmativa correta.",
    "alts": [
      "Por ser a taxa de um tributo contraprestacional, a não utilização do serviço pelo contribuinte retira seu fundamento de validade.",
      "A coleta de lixo domiciliar nessas condições não configura a prestação de um serviço público específico e divisível, sendo inconstitucional.",
      "Por se tratar de serviço público prestado à coletividade em geral, no interesse da saúde pública, seu custeio deve ocorrer por meio dos recursos genéricos auferidos com a cobrança de impostos.",
      "A cobrança é devida, pois o serviço está sendo potencialmente colocado à disposição do contribuinte."
    ],
    "certa": 3,
    "porque": "As taxas têm como fato gerador a utilização, efetiva ou potencial, de serviço público específico e divisível, prestado ao contribuinte ou posto à sua disposição; a coleta domiciliar posta à disposição fundamenta a cobrança ainda sem uso efetivo (CTN · Art. 77).",
    "origem": "real",
    "fonte": "FGV · OAB 26º Exame · Questão 26"
  },
  {
    "id": "real-fgv-oab26-q27",
    "leiId": "improbidade",
    "numero": "3",
    "ref": "Lei 8.429/1992 · Art. 3º",
    "area": "Administrativo",
    "q": "Raul e Alberto inscreveram-se para participar de um concorrido concurso público. Como Raul estava mais preparado, combinaram que ele faria a prova rapidamente e, logo após, deixaria as respostas na lixeira do banheiro para que Alberto pudesse ter acesso a elas. A fraude só veio a ser descoberta após o ingresso de Raul e de Alberto no cargo, fato que ensejou o afastamento deles. Após rígida investigação policial e administrativa, não foi identificada, na época do certame, a participação de agentes públicos no esquema. Sobre os procedimentos de Raul e de Alberto, com base nas disposições da Lei de Improbidade Administrativa, assinale a afirmativa correta.",
    "alts": [
      "Eles enriqueceram ilicitamente graças aos salários recebidos e, por isso, devem responder por ato de improbidade administrativa.",
      "Eles causaram prejuízo ao erário, consistente nos salários pagos indevidamente e, por isso, devem responder por ato de improbidade administrativa.",
      "Eles frustraram a licitude de concurso público, atentando contra os princípios da Administração Pública, e, por isso, devem responder por ato de improbidade administrativa.",
      "Eles não praticaram ato de improbidade administrativa, pois, no momento em que ocorreu a fraude no concurso público, não houve a participação de agentes públicos."
    ],
    "certa": 3,
    "porque": "As disposições da Lei de Improbidade são aplicáveis àquele que, mesmo não sendo agente público, induza ou concorra dolosamente para a prática do ato de improbidade; sem participação de agente público na fraude ao concurso, Raul e Alberto não respondem por improbidade (Lei 8.429/1992 · Art. 3º).",
    "origem": "real",
    "fonte": "FGV · OAB 26º Exame · Questão 27"
  },
  {
    "id": "real-fgv-oab26-q28",
    "leiId": "constituicao-federal",
    "numero": "37",
    "ref": "CF/88 · Art. 37",
    "area": "Administrativo",
    "q": "Em uma movimentada rodovia concedida pela União a uma empresa privada, um veículo particular colidiu com outro, deixando diversos destroços espalhados pela faixa de rolamento. Um dos objetos deixados sobre a pista cortou o pneu de um terceiro automóvel, causando a colisão deste em uma mureta de proteção. Com base no fragmento acima, assinale a afirmativa correta.",
    "alts": [
      "A concessionária deve responder objetivamente pelos danos causados, com fundamento na teoria do risco administrativo.",
      "Em nenhuma hipótese a concessionária poderá ser responsabilizada pelo evento danoso.",
      "A concessionária responde pelos danos materiais causados ao terceiro veículo, com fundamento na teoria do risco integral, isto é, ficou comprovado que o dano foi causado por culpa exclusiva de terceiro ou por força maior.",
      "O proprietário do terceiro automóvel só será reparado pelos danos materiais caso demonstre a culpa da concessionária, caracterizada, por exemplo, pela demora excessiva em promover a limpeza da rodovia."
    ],
    "certa": 0,
    "porque": "As pessoas jurídicas de direito público e as de direito privado prestadoras de serviços públicos responderão pelos danos que seus agentes, nessa qualidade, causarem a terceiros, assegurado o direito de regresso contra o responsável nos casos de dolo ou culpa — responsabilidade objetiva, pela teoria do risco administrativo (CF/88 · Art. 37).",
    "origem": "real",
    "fonte": "FGV · OAB 26º Exame · Questão 28"
  },
  {
    "id": "real-fgv-oab26-q29",
    "leiId": "processo-adm",
    "numero": "56",
    "ref": "Lei 9.784/1999 · Art. 56",
    "area": "Administrativo",
    "q": "Marcos, servidor do Poder Executivo federal, entende que completou os requisitos para a aposentadoria voluntária, razão pela qual requereu, administrativamente, a concessão do benefício ao órgão competente. O pedido foi negado pela Administração. Não satisfeito com a decisão, Marcos interpôs recurso administrativo. Tendo o enunciado como parâmetro e considerando o disposto na Lei nº 9.784/99, assinale a afirmativa correta.",
    "alts": [
      "O recurso, salvo disposição legal diversa, tramitará por, no mínimo, três instâncias administrativas.",
      "O recurso será dirigido à autoridade que proferiu a decisão, que, se não a reconsiderar, encaminhará o apelo à autoridade superior.",
      "O recurso e todos os atos subsequentes praticados pela Administração no âmbito do processo administrativo, em regra, devem apresentar forma determinada.",
      "Marcos somente poderá alegar questões de legalidade, como a incompetência da autoridade que proferiu a decisão, não lhe sendo permitido solicitar o reexame do mérito da questão apreciada."
    ],
    "certa": 1,
    "porque": "O recurso administrativo será dirigido à autoridade que proferiu a decisão, a qual, se não a reconsiderar no prazo de cinco dias, o encaminhará à autoridade superior, e cabe em face de razões de legalidade e de mérito (Lei 9.784/1999 · Art. 56).",
    "origem": "real",
    "fonte": "FGV · OAB 26º Exame · Questão 29"
  },
  {
    "id": "real-fgv-oab26-q31",
    "leiId": "constituicao-federal",
    "numero": "5",
    "ref": "CF/88 · Art. 5º",
    "area": "Processo",
    "q": "Maria solicitou ao Município Alfa licença de localização e funcionamento para exercer determinada atividade empresarial, apresentando todos os documentos necessários para tanto. Contudo, transcorrido mais de ano do mencionado pedido, não houve qualquer manifestação por parte da autoridade competente para sua apreciação. Diante dessa situação, na qualidade de advogado, assinale a afirmativa que indica o procedimento correto.",
    "alts": [
      "Não se pode adotar qualquer medida contra a inércia da autoridade competente, considerando que o princípio da razoável duração do processo não se aplica à via administrativa.",
      "Deve-se ajuizar uma ação popular contra a omissão da autoridade competente, diante do preenchimento dos respectivos requisitos e da violação ao princípio da impessoalidade.",
      "Deve-se impetrar mandado de segurança, uma vez que a omissão da autoridade competente para a expedição do ato de licença constitui abuso de poder.",
      "Deve-se impetrar habeas data diante da inércia administrativa, considerando que a omissão da autoridade competente viola o direito à informação."
    ],
    "certa": 1,
    "porque": "Conceder-se-á mandado de segurança para proteger direito líquido e certo, não amparado por habeas corpus ou habeas data, quando o responsável pela ilegalidade ou abuso de poder for autoridade pública; a omissão por mais de um ano em apreciar o pedido de licença é abuso de poder (CF/88 · Art. 5º).",
    "origem": "real",
    "fonte": "FGV · OAB 26º Exame · Questão 31"
  },
  {
    "id": "real-fgv-oab26-q32",
    "leiId": "constituicao-federal",
    "numero": "41",
    "ref": "CF/88 · Art. 41",
    "area": "Administrativo",
    "q": "Maria foi aprovada em concurso para o cargo de analista judiciário do Tribunal Regional Federal da 2ª Região, mas, após ter adquirido a estabilidade, foi demitida sem a observância das normas relativas ao processo administrativo disciplinar. Em razão disso, Maria ajuizou ação anulatória do ato demissional, na qual obteve êxito por meio de decisão jurisdicional transitada em julgado. Nesse interregno, contudo, Alfredo, também regularmente aprovado em concurso e estável, foi promovido e passou a ocupar o cargo que era de Maria. Sobre a hipótese apresentada, assinale a afirmativa correta.",
    "alts": [
      "A invalidação do ato demissional de Maria não poderá importar na sua reintegração ao cargo anterior, considerando que está ocupado por Alfredo.",
      "Maria, em razão de ter adquirido a estabilidade, independentemente da existência e necessidade do cargo que ocupava, deverá ser posta em disponibilidade.",
      "Maria deverá ser readaptada em cargo superior ao que ocupava anteriormente, diante da ilicitude de seu ato demissional.",
      "Em decorrência da invalidade do ato demissional, Maria deve ser reintegrada ao cargo que ocupava e Alfredo deverá ser reconduzido para o cargo de origem."
    ],
    "certa": 2,
    "porque": "Invalidada por sentença judicial a demissão do servidor estável, ele será reintegrado, e o eventual ocupante da vaga, se estável, reconduzido ao cargo de origem, sem direito a indenização (CF/88 · Art. 41).",
    "origem": "real",
    "fonte": "FGV · OAB 26º Exame · Questão 32"
  },
  {
    "id": "real-fgv-oab26-q35",
    "leiId": "codigo-civil",
    "numero": "156",
    "ref": "CC · Art. 156",
    "area": "Civil",
    "q": "A cidade de Asa Branca foi atingida por uma tempestade de grandes proporções. As ruas ficaram alagadas e a população sofreu com a inundação de suas casas e seus locais de trabalho. Antônio, que tinha uma pequena barcaça, aproveitou a ocasião para realizar o transporte dos moradores pelo triplo do preço que normalmente seria cobrado, tendo em vista a premente necessidade dos moradores de recorrer a esse tipo de transporte. Nesse caso, em relação ao citado negócio jurídico, ocorreu",
    "alts": [
      "estado de perigo.",
      "dolo.",
      "lesão.",
      "erro."
    ],
    "certa": 2,
    "porque": "Configura-se o estado de perigo quando alguém, premido da necessidade de salvar-se, ou a pessoa de sua família, de grave dano conhecido pela outra parte, assume obrigação excessivamente onerosa, como pagar o triplo pelo transporte em meio à inundação (CC · Art. 156).",
    "origem": "real",
    "fonte": "FGV · OAB 26º Exame · Questão 35"
  },
  {
    "id": "real-fgv-oab26-q36",
    "leiId": "codigo-civil",
    "numero": "399",
    "ref": "CC · Art. 399",
    "area": "Civil",
    "q": "Lúcio, comodante, celebrou contrato de comodato com Pedro, comodatário, no dia 1º de outubro de 2016, pelo prazo de dois meses. O objeto era um carro da marca Y no valor de R$ 30.000,00. A devolução do bem deveria ser feita na cidade Alfa, domicílio do comodante, em 1º de dezembro de 2016. Pedro, no entanto, não devolveu o bem na data marcada e resolveu viajar com amigos para o litoral até a virada do ano. Em 1º de janeiro de 2017, desabou um violento temporal sobre a cidade Alfa, e Pedro, ao voltar da viagem, encontra o carro destruído. Com base nos fatos narrados, sobre a posição de Lúcio, assinale a afirmativa correta.",
    "alts": [
      "Fará jus a perdas e danos, visto que Pedro não devolveu o carro na data prevista.",
      "Nada receberá, pois o perecimento se deu em razão de fato fortuito ou de força maior.",
      "Não terá direito a perdas e danos, pois cedeu o uso do bem a Pedro.",
      "Receberá 50% do valor do bem, pois, por fato inimputável a Pedro, o bem não foi devolvido."
    ],
    "certa": 2,
    "porque": "O devedor em mora responde pela impossibilidade da prestação, embora essa impossibilidade resulte de caso fortuito ou de força maior, se estes ocorrerem durante o atraso, salvo se provar isenção de culpa, ou que o dano sobreviria ainda quando a obrigação fosse oportunamente desempenhada (CC · Art. 399).",
    "origem": "real",
    "fonte": "FGV · OAB 26º Exame · Questão 36"
  },
  {
    "id": "real-fgv-oab26-q37",
    "leiId": "codigo-civil",
    "numero": "1285",
    "ref": "CC · Art. 1.285",
    "area": "Civil",
    "q": "Ronaldo é proprietário de um terreno que se encontra cercado de imóveis edificados e decide vender metade dele para Abílio. Dois anos após o negócio feito com Abílio, Ronaldo, por dificuldades financeiras, descumpre o que havia sido acordado e constrói uma casa na parte da frente do terreno – sem deixar passagem aberta para Abílio – e a vende para José, que imediatamente passa a habitar o imóvel. Diante do exposto, assinale a afirmativa correta.",
    "alts": [
      "Abílio tem direito real de servidão de passagem pelo imóvel de José, mesmo contra a vontade deste, com base na usucapião.",
      "A venda realizada por Ronaldo é nula, tendo em vista que José não foi comunicado do direito real de servidão de passagem existente em favor de Abílio.",
      "Abílio tem direito a passagem forçada pelo imóvel de José, independentemente de registro, eis que seu imóvel ficou em situação de encravamento após a construção e venda feita por Ronaldo.",
      "Como não participou da avença entre Ronaldo e Abílio, José não está obrigado a conceder passagem ao segundo, em função do caráter personalíssimo da obrigação assumida."
    ],
    "certa": 0,
    "porque": "Se ocorrer alienação parcial do prédio, de modo que uma das partes perca o acesso a via pública, o proprietário da outra é obrigado a tolerar a passagem, e o dono do prédio encravado pode constranger o vizinho a lhe dar passagem forçada (CC · Art. 1.285).",
    "origem": "real",
    "fonte": "FGV · OAB 26º Exame · Questão 37"
  },
  {
    "id": "real-fgv-oab26-q38",
    "leiId": "codigo-civil",
    "numero": "1238",
    "ref": "CC · Art. 1.238",
    "area": "Civil",
    "q": "Diante da crise que se abateu sobre seus negócios, Eriberto contrai empréstimo junto ao seu amigo Jorge, no valor de R$ 200.000,00, constituindo, como garantia, hipoteca do seu sítio, com vencimento em 20 anos. Esgotado o prazo estipulado e diante do não pagamento da dívida, Jorge decide executar a hipoteca, mas vem a saber que o imóvel foi judicialmente declarado usucapido por Jonathan, que o ocupava de forma mansa e pacífica para sua moradia durante o tempo necessário para ser reconhecido como o novo proprietário do bem. Diante do exposto, assinale a opção correta.",
    "alts": [
      "Como o objeto da hipoteca não pertence mais a Eriberto, a dívida que ele tinha com Jorge deve ser declarada extinta.",
      "Se a hipoteca tiver sido constituída após o início da posse ad usucapionem de Jonathan, o imóvel permanecerá hipotecado mesmo após a usucapião, em respeito ao princípio da ambulatoriedade.",
      "Diante da consumação da usucapião, Jorge tem direito de regresso contra Jonathan, haja vista que o bem usucapido era objeto de sua garantia.",
      "Sendo a usucapião um modo de aquisição originária da propriedade, Jonathan pode adquirir a propriedade do imóvel livre da hipoteca que Eriberto constituíra em favor de Jorge."
    ],
    "certa": 2,
    "porque": "Quem, por quinze anos, sem interrupção nem oposição, possuir como seu um imóvel, adquire-lhe a propriedade, independentemente de título e boa-fé; a usucapião é modo de aquisição originária, e Jonathan adquire o imóvel livre da hipoteca constituída por Eriberto (CC · Art. 1.238).",
    "origem": "real",
    "fonte": "FGV · OAB 26º Exame · Questão 38"
  },
  {
    "id": "real-fgv-oab26-q39",
    "leiId": "codigo-civil",
    "numero": "283",
    "ref": "CC · Art. 283",
    "area": "Civil",
    "q": "Paula é credora de uma dívida de R$ 900.000,00 assumida solidariamente por Marcos, Vera, Teresa, Mirna, Júlio, Simone, Úrsula, Nestor e Pedro, em razão de mútuo que a todos aproveita. Antes do vencimento da dívida, Paula exonera Vera e Mirna da solidariedade, por serem amigas de longa data. Dois meses antes da data de vencimento, Júlio, em razão da perda de seu emprego, de onde provinha todo o sustento de sua família, cai em insolvência. Ultrapassada a data de vencimento, Paula decide cobrar a dívida. Sobre a hipótese apresentada, assinale a afirmativa correta.",
    "alts": [
      "Vera e Mirna não podem ser exoneradas da solidariedade, eis que o nosso ordenamento jurídico não permite renunciar a solidariedade de somente alguns dos devedores.",
      "Se Marcos for cobrado por Paula, deverá efetuar o pagamento integral da dívida e, posteriormente, poderá cobrar dos demais as suas quotas-partes. A parte de Júlio será rateada entre todos os devedores solidários, inclusive Vera e Mirna.",
      "Se Simone for cobrada por Paula deverá efetuar o pagamento integral da dívida e, posteriormente, poderá cobrar dos demais as suas quotas-partes, inclusive Júlio.",
      "Se Mirna for cobrada por Paula, deverá efetuar o pagamento integral da dívida e, posteriormente, poderá cobrar as quotas-partes dos demais. A parte de Júlio será rateada entre todos os devedores solidários, com exceção de Vera."
    ],
    "certa": 3,
    "porque": "O devedor que satisfez a dívida por inteiro tem direito a exigir de cada um dos co-devedores a sua quota, dividindo-se igualmente por todos a do insolvente, se o houver — inclusive entre os exonerados da solidariedade, como Vera e Mirna (CC · Art. 283).",
    "origem": "real",
    "fonte": "FGV · OAB 26º Exame · Questão 39"
  },
  {
    "id": "real-fgv-oab26-q40",
    "leiId": "codigo-civil",
    "numero": "477",
    "ref": "CC · Art. 477",
    "area": "Civil",
    "q": "Jorge, engenheiro e construtor, firma, em seu escritório, contrato de empreitada com Maria, dona da obra. Na avença, foi acordado que Jorge forneceria os materiais da construção e concluiria a obra, nos termos do projeto, no prazo de seis meses. Acordou-se, também, que o pagamento da remuneração seria efetivado em duas parcelas: a primeira, correspondente à metade do preço, a ser depositada no prazo de 30 (trinta) dias da assinatura do contrato; e a segunda, correspondente à outra metade do preço, no ato de entrega da obra concluída. Maria, cinco dias após a assinatura da avença, toma conhecimento de que sobreveio decisão em processo judicial que determinou a penhora sobre todo o patrimônio de Jorge, reconhecendo que este possui dívida substancial com um credor que acaba de realizar ato de constrição sobre todos os seus bens (em virtude do valor elevado da dívida). Diante de tal situação, Maria pode",
    "alts": [
      "recusar o pagamento do preço até que a obra seja concluída ou, pelo menos, até o momento em que o empreiteiro prestar garantia suficiente de que irá realizá-la.",
      "resolver o contrato por onerosidade excessiva, haja vista que o fato superveniente e imprevisível tornou o acordo desequilibrado, afetando o sinalagma contratual.",
      "exigir o cumprimento imediato da prestação (atividade de construção), em virtude do vencimento antecipado da obrigação de fazer, a cargo do empreiteiro.",
      "desistir do contrato, sem qualquer ônus, pelo exercício do direito de arrependimento, garantido em razão da natureza de contrato de consumo."
    ],
    "certa": 1,
    "porque": "Se, depois de concluído o contrato, sobrevier a uma das partes contratantes diminuição em seu patrimônio capaz de comprometer ou tornar duvidosa a prestação pela qual se obrigou, a outra parte pode recusar-se à prestação que lhe incumbe, até que aquela satisfaça a que lhe compete ou dê garantia bastante de satisfazê-la (CC · Art. 477).",
    "origem": "real",
    "fonte": "FGV · OAB 26º Exame · Questão 40"
  },
  {
    "id": "real-fgv-oab26-q41",
    "leiId": "codigo-civil",
    "numero": "1843",
    "ref": "CC · Art. 1.843",
    "area": "Civil",
    "q": "Lúcio, viúvo, tendo como únicos parentes um sobrinho, Paulo, e um tio, Fernando, fez testamento de acordo com todas as formalidades legais e deixou toda a sua herança ao seu amigo Carlos, que tinha uma filha, Juliana. O herdeiro instituído no ato de última vontade morreu antes do testador. Morto Lúcio, foi aberta a sucessão. Assinale a opção que indica como será feita a partilha.",
    "alts": [
      "Juliana receberá todos os bens de Lúcio.",
      "Juliana receberá a parte disponível e Paulo, a legítima .",
      "Paulo e Fernando receberão, cada um, metade dos bens de Lúcio.",
      "Paulo receberá todos os bens de Lúcio."
    ],
    "certa": 0,
    "porque": "Na falta de irmãos, herdarão os filhos destes e, não os havendo, os tios; caduco o testamento pela morte do herdeiro instituído antes do testador, Paulo, sobrinho, recebe todos os bens, excluindo o tio Fernando (CC · Art. 1.843).",
    "origem": "real",
    "fonte": "FGV · OAB 26º Exame · Questão 41"
  },
  {
    "id": "real-fgv-oab26-q42",
    "leiId": "eca",
    "numero": "241-B",
    "ref": "ECA · Art. 241-B",
    "area": "Infância",
    "q": "Em cumprimento de mandado de busca e apreensão do Juízo Criminal, policiais encontraram fotografias de adolescentes vestidas, em posições sexuais, com foco nos órgãos genitais, armazenadas no computador de um artista inglês. O advogado do artista, em sua defesa, alega a ausência de cena pornográfica, uma vez que as adolescentes não estavam nuas, e que a finalidade do armazenamento seria para comunicar às autoridades competentes. Considerando o crime de posse de material pornográfico, previsto no Art. 241-B do ECA, merecem prosperar os argumentos da defesa?",
    "alts": [
      "Sim, pois, para caracterização da pornografia, as adolescentes teriam que estar nuas.",
      "Não, uma vez que bastava afirmar que as fotos são de adolescentes, e não de crianças.",
      "Sim, uma vez que a finalidade do artista era apenas a de comunicar o fato às autoridades competentes.",
      "Não, pois a finalidade pornográfica restou demonstrada, e o artista não faz jus a excludente de tipicidade."
    ],
    "certa": 3,
    "porque": "É crime adquirir, possuir, armazenar ou solicitar fotografia, vídeo ou outra forma de registro que contenha cena de sexo explícito ou pornográfica envolvendo criança ou adolescente, ainda que sem nudez; a excludente de tipicidade por finalidade de comunicar às autoridades só alcança agente público, membro de entidade pública ou privada de proteção à criança e ao adolescente e prestador de serviço de acesso, não o artista (ECA · Art. 241-B).",
    "origem": "real",
    "fonte": "FGV · OAB 26º Exame · Questão 42"
  },
  {
    "id": "real-fgv-oab26-q43",
    "leiId": "eca",
    "numero": "166",
    "ref": "ECA · Art. 166",
    "area": "Infância",
    "q": "Maria, em uma maternidade na cidade de São Paulo, manifesta o desejo de entregar Juliana, sua filha recém-nascida, para adoção. Assim, Maria, encaminhada para a Vara da Infância e da Juventude, após ser atendida por uma assistente social e por uma psicóloga, é ouvida em audiência, com a assistência do defensor público e na presença do Ministério Público, afirmando desconhecer o pai da criança e não ter contato com sua família, que vive no interior do Ceará, há cinco anos. Assim, após Maria manifestar o desejo formal de entregar a filha para adoção, o Juiz decreta a extinção do poder familiar, determinando que Juliana vá para a guarda provisória de família habilitada para adoção no cadastro nacional. Passados oito dias do ato, Maria procura um advogado, arrependida, afirmando que gostaria de criar a filha. De acordo com o ECA, Maria poderá reaver a filha?",
    "alts": [
      "Sim, uma vez que a mãe poderá se retratar até a data da publicação da sentença de adoção.",
      "Sim, pois ela poderá se arrepender até 10 dias após a data de prolação da sentença de extinção do poder familiar.",
      "Não, considerando a extinção do poder familiar por sentença.",
      "Não, já que Maria somente poderia se retratar até a data da audiência, quando concordou com a adoção."
    ],
    "certa": 3,
    "porque": "O consentimento é retratável até a data da realização da audiência, e os pais podem exercer o arrependimento no prazo de dez dias, contado da data de prolação da sentença de extinção do poder familiar; passados oito dias, Maria ainda pode reaver a filha (ECA · Art. 166).",
    "origem": "real",
    "fonte": "FGV · OAB 26º Exame · Questão 43"
  },
  {
    "id": "real-fgv-oab26-q44",
    "leiId": "cdc",
    "numero": "14",
    "ref": "CDC · Art. 14",
    "area": "Consumidor",
    "q": "Dora levou seu cavalo de raça para banho, escovação e cuidados específicos nos cascos, a ser realizado pelos profissionais da Hípica X. Algumas horas depois de o animal ter sido deixado no local, a fornecedora do serviço entrou em contato com Dora para informar-lhe que, durante o tratamento, o cavalo apresentou sinais de doença cardíaca. Já era sabido por Dora que os equipamentos utilizados poderiam causar estresse no animal. Foi chamado o médico veterinário da própria Hípica X, mas o cavalo faleceu no dia seguinte. Dora, que conhecia a pré-existência da doença do animal, ingressou com ação judicial em face da Hípica X pleiteando reparação pelos danos morais suportados, em decorrência do ocorrido durante o tratamento de higiene. Nesse caso, à luz do Código de Defesa do Consumidor (CDC), é correto afirmar que a Hípica X",
    "alts": [
      "não poderá ser responsabilizada se provar que a conduta no procedimento de higiene foi adequada, seguindo padrões fixados pelos órgão competentes, e que a doença do animal que o levou a óbito era pré-existente ao procedimento de higienização do animal.",
      "poderá ser responsabilizada em razão de o evento deflagrador da identificação da doença do animal ter ocorrido durante a sua higienização, ainda que se comprove ser pré-existente a doença e que tenham sido seguidos os padrões fixados por órgãos competentes para o procedimento de higienização, pois o nexo causal resta presumido na hipótese.",
      "não poderá ser responsabilizada somente se provar que prestou os primeiros socorros, pois a pre-existência da doença não inibiria a responsabilidade civil objetiva dos fornecedores do serviço; somente a conduta de chamar atendimento médico foi capaz de desconstruir o nexo causal entre o procedimento de higiene e o evento do óbito.",
      "poderá ser responsabilizada em solidariedade com o profissional veterinário, pois os serviços foram prestados por ambos os fornecedores, em responsabilidade objetiva, mesmo que Dora comprove que o procedimento de higienização do cavalo tenha potencializado o evento que levou ao óbito do animal, ainda que seguidos os padrões estipulados pelos órgãos competentes."
    ],
    "certa": 1,
    "porque": "O fornecedor de serviços só não será responsabilizado quando provar a inexistência do defeito ou a culpa exclusiva do consumidor ou de terceiro; provados o procedimento adequado e a doença cardíaca pré-existente do cavalo, não há defeito nem nexo causal com a higienização (CDC · Art. 14).",
    "origem": "real",
    "fonte": "FGV · OAB 26º Exame · Questão 44"
  },
  {
    "id": "real-fgv-oab26-q45",
    "leiId": "cdc",
    "numero": "37",
    "ref": "CDC · Art. 37",
    "area": "Consumidor",
    "q": "A Construtora X instalou um estande de vendas em um shopping center da cidade, apresentando folder de empreendimento imobiliário de dez edifícios residenciais com área comum que incluía churrasqueira, espaço gourmet, salão de festas, parquinho infantil, academia e piscina. A proposta fez tanto sucesso que, em apenas um mês, foram firmados contratos de compra e venda da integralidade das unidades. A Construtora X somente realizou a entrega dois anos após o prazo originário de entrega dos imóveis e sem pagamento de qualquer verba pela mora, visto que o contrato previa exclusão de cláusula penal, e também deixou de entregar a área comum de lazer que constava do folder. Nesse caso, à luz do Código de Defesa do Consumidor, cabe",
    "alts": [
      "ação individual ou coletiva, em razão da propaganda enganosa evidenciada pela ausência da entrega da parte comum indicada no folder de venda.",
      "ação individual ou coletiva, em busca de ressarcimento decorrente da demora na entrega; contudo, não se configura, na hipótese, propaganda enganosa, mas apenas inadimplemento contratual, sendo viável a exclusão da cláusula penal.",
      "ação coletiva, somente, haja vista que cada adquirente, individualmente, não possui interesse processual decorrente da propaganda enganosa.",
      "ação individual ou coletiva, a fim de buscar tutela declaratória de nulidade do contrato, inválido de pleno direito por conter cláusula abusiva que fixou impedimento de qualquer cláusula penal."
    ],
    "certa": 0,
    "porque": "É proibida toda publicidade enganosa, assim entendida qualquer modalidade de informação ou comunicação de caráter publicitário, inteira ou parcialmente falsa, capaz de induzir em erro o consumidor a respeito de características do produto, como a área comum de lazer anunciada no folder e não entregue; cabe ação individual ou coletiva (CDC · Art. 37).",
    "origem": "real",
    "fonte": "FGV · OAB 26º Exame · Questão 45"
  },
  {
    "id": "real-fgv-oab26-q48",
    "leiId": "sociedades-anonimas",
    "numero": "1",
    "ref": "Lei 6.404/1976 · Art. 1º",
    "area": "Empresarial",
    "q": "Leandro, Alcides e Inácio pretendem investir recursos oriundos de investimentos no mercado de capitais para constituir uma companhia fechada por subscrição particular do capital. A sociedade será administrada por Inácio e sua irmã, que não será sócia. Considerando-se o tipo societário e a responsabilidade legal dos sócios a ele inerente, assinale a afirmativa correta.",
    "alts": [
      "Leandro, Alcides e Inácio responderão limitadamente até o preço de emissão das ações por eles subscritas.",
      "Leandro, Alcides e Inácio responderão limitadamente até o valor das quotas por eles subscritas, mas solidariamente pela integralização do capital.",
      "Leandro, Alcides e Inácio responderão ilimitada, solidária e subsidiariamente pelas obrigações sociais.",
      "Leandro e Alcides responderão limitadamente até o preço de emissão das ações por eles subscritas, e Inácio, como administrador, ilimitada e subsidiariamente, pelas obrigações sociais."
    ],
    "certa": 0,
    "porque": "A companhia ou sociedade anônima terá o capital dividido em ações, e a responsabilidade dos sócios ou acionistas será limitada ao preço de emissão das ações subscritas ou adquiridas, inclusive a do administrador sócio (Lei 6.404/1976 · Art. 1º).",
    "origem": "real",
    "fonte": "FGV · OAB 26º Exame · Questão 48"
  },
  {
    "id": "real-fgv-oab26-q49",
    "leiId": "falencias",
    "numero": "6",
    "ref": "Lei 11.101/2005 · Art. 6º",
    "area": "Empresarial",
    "q": "Antes da decretação de falência da sociedade Talismã & Sandolândia Ltda., foi ajuizada ação de execução por título extrajudicial por Frigorífico Rio Sono Ltda., esta enquadrada como empresa de pequeno porte. Com a notícia da decretação da falência pela publicação da sentença no Diário da Justiça, o advogado da exequente tomará ciência de que a execução do título extrajudicial",
    "alts": [
      "não será suspensa, em razão do enquadramento da credora como empresa de pequeno porte.",
      "está suspensa pelo prazo improrrogável de 180 (cento e oitenta) dias, contados da publicação da sentença.",
      "não será suspensa, em razão de ter sido ajuizada pelo credor antes da decretação da falência.",
      "está suspensa, devendo o credor se submeter às regras do processo falimentar e ter seu crédito verificado e classificado."
    ],
    "certa": 0,
    "porque": "A decretação da falência implica a suspensão das execuções ajuizadas contra o devedor, relativas a créditos ou obrigações sujeitos à falência, devendo o credor se submeter às regras do processo falimentar e ter seu crédito verificado e classificado (Lei 11.101/2005 · Art. 6º).",
    "origem": "real",
    "fonte": "FGV · OAB 26º Exame · Questão 49"
  },
  {
    "id": "real-fgv-oab26-q50",
    "leiId": "codigo-civil",
    "numero": "1156",
    "ref": "CC · Art. 1.156",
    "area": "Empresarial",
    "q": "Cruz Machado pretende iniciar o exercício individual de empresa e adotar como firma, exclusivamente, o nome pelo qual é conhecido pela população de sua cidade – “Monsenhor”. De acordo com as informações acima e as regras legais de formação de nome empresarial para o empresário individual, assinale a afirmativa correta.",
    "alts": [
      "A pretensão de Cruz Machado é possível, pois o empresário individual pode escolher livremente a formação de sua firma.",
      "A pretensão de Cruz Machado não é possível, pois o empresário individual deve adotar denominação indicativa do objeto social como espécie de nome empresarial.",
      "A pretensão de Cruz Machado não é possível, pois o empresário individual opera sob firma constituída por seu nome, completo ou abreviado.",
      "A pretensão de Cruz Machado é possível, pois o empresário individual pode substituir seu nome civil por uma designação mais precisa de sua pessoa."
    ],
    "certa": 3,
    "porque": "O empresário opera sob firma constituída por seu nome, completo ou abreviado, aditando-lhe, se quiser, designação mais precisa da sua pessoa ou do gênero de atividade; não pode adotar exclusivamente o apelido pelo qual é conhecido (CC · Art. 1.156).",
    "origem": "real",
    "fonte": "FGV · OAB 26º Exame · Questão 50"
  },
  {
    "id": "real-fgv-oab26-q52",
    "leiId": "cpc",
    "numero": "694",
    "ref": "CPC · Art. 694",
    "area": "Processo",
    "q": "Marina propôs ação de reconhecimento e extinção de união estável em face de Caio, que foi regularmente citado para comparecer à audiência de mediação. Sobre a audiência de mediação, assinale a afirmativa correta.",
    "alts": [
      "Se houver interesse de incapaz, o Ministério Público deverá ser intimado a comparecer à audiência de mediação.",
      "É faculdade da parte estar acompanhada de advogado ou defensor público à audiência.",
      "Em virtude do princípio da unidade da audiência, permite-se apenas uma única sessão de mediação que, se restar frustrada sem acordo, deverá ser observado o procedimento comum.",
      "É licito que, para a realização de mediação extrajudicial, Marina e Caio peçam a suspensão do processo."
    ],
    "certa": 3,
    "porque": "Nas ações de família, todos os esforços serão empreendidos para a solução consensual da controvérsia, e, a requerimento das partes, o juiz pode determinar a suspensão do processo enquanto os litigantes se submetem a mediação extrajudicial ou a atendimento multidisciplinar (CPC · Art. 694).",
    "origem": "real",
    "fonte": "FGV · OAB 26º Exame · Questão 52"
  },
  {
    "id": "real-fgv-oab26-q53",
    "leiId": "cpc",
    "numero": "331",
    "ref": "CPC · Art. 331",
    "area": "Processo",
    "q": "José ajuizou ação de indenização por danos morais, materiais e estéticos em face de Pedro. O juiz competente, ao analisar a petição inicial, considerou os pedidos incompatíveis entre si, razão pela qual a indeferiu, com fundamento na inépcia. Nessa situação hipotética, assinale a opção que indica o recurso que José deverá interpor.",
    "alts": [
      "Apelação, sendo facultado ao juiz, no prazo de cinco dias, retratar-se do pronunciamento que indeferiu a petição inicial.",
      "Apelação, sendo os autos diretamente remetidos ao Tribunal de Justiça após a citação de Pedro para a apresentação de contrarrazões.",
      "Apelação, sendo que o recurso será diretamente remetido ao Tribunal de Justiça, sem a necessidade de citação do réu para apresentação de contrarrazões.",
      "Agravo de Instrumento, inexistindo previsão legal de retratação por parte do magistrado."
    ],
    "certa": 3,
    "porque": "Indeferida a petição inicial, o autor poderá apelar, facultado ao juiz, no prazo de cinco dias, retratar-se (CPC · Art. 331).",
    "origem": "real",
    "fonte": "FGV · OAB 26º Exame · Questão 53"
  },
  {
    "id": "real-fgv-oab26-q54",
    "leiId": "cpc",
    "numero": "311",
    "ref": "CPC · Art. 311",
    "area": "Processo",
    "q": "Alexandre ajuizou ação em face da prestadora de serviço de iluminação pública de sua cidade, questionando os valores cobrados nas últimas contas, bem como pleiteando a condenação da Ré no pagamento de indenização por danos morais. A título de tutela provisória, requereu a retirada de seu nome dos cadastros de inadimplentes, tendo a juíza competente deferido liminarmente a tutela da evidência sob o fundamento de que a ré costuma apresentar contestações padronizadas em processos semelhantes, o que caracterizaria abuso de direito de defesa. Sobre o procedimento adotado, assinale a afirmativa correta.",
    "alts": [
      "O juiz errou ao conceder liminarmente a tutela da evidência, na medida em que esta somente é cabível quando há súmula vinculante sobre o tema.",
      "O juiz acertou ao conceder liminarmente a tutela da evidência, pois a apresentação de contestação padronizada em outro processo configura abuso de direito de defesa.",
      "O juiz acertou ao conceder liminarmente a tutela da evidência, uma vez que, assim como na tutela de urgência, é dever do juiz conceder a tutela independentemente da oitiva do réu.",
      "O juiz errou ao conceder liminarmente a tutela da evidência, pois é necessária a oitiva do réu antes de concedê-la com fundamento no abuso do direito de defesa."
    ],
    "certa": 0,
    "porque": "A tutela da evidência fundada no abuso do direito de defesa não está entre as hipóteses em que o juiz pode decidir liminarmente, reservadas aos incisos II e III; é necessária a oitiva do réu antes de concedê-la (CPC · Art. 311).",
    "origem": "real",
    "fonte": "FGV · OAB 26º Exame · Questão 54"
  },
  {
    "id": "real-fgv-oab26-q55",
    "leiId": "cpc",
    "numero": "523",
    "ref": "CPC · Art. 523",
    "area": "Processo",
    "q": "Cláudia, intimada pelo juízo da Vara Z para pagar a Cleide o valor de R$ 20.000,00, com fundamento em cumprimento definitivo de sentença, realiza, no prazo de 15 dias, o pagamento de R$ 5.000,00. De acordo com o que dispõe o CPC/2015, deve incidir",
    "alts": [
      "multa de 10% e honorários advocatícios sobre R$15.000,00.",
      "multa de 10% sobre R$15.000,00 e honorários advocatícios sobre R$ 20.000,00.",
      "multa de 10% e honorários advocatícios sobre R$ 20.000,00.",
      "multa de 10% e honorários advocatícios sobre R$5.000,00."
    ],
    "certa": 3,
    "porque": "Efetuado o pagamento parcial no prazo, a multa de dez por cento e os honorários de advogado de dez por cento incidirão sobre o restante — aqui, sobre os R$ 15.000,00 não pagos (CPC · Art. 523).",
    "origem": "real",
    "fonte": "FGV · OAB 26º Exame · Questão 55"
  },
  {
    "id": "real-fgv-oab26-q56",
    "leiId": "juizados",
    "numero": "55",
    "ref": "Lei 9.099/1995 · Art. 55",
    "area": "Processo",
    "q": "Luciana, por meio de seu advogado, propôs demanda em face de Carlos, perante determinado Juizado Especial Cível, na qual pediu, a título de indenização por danos materiais, a condenação do réu ao pagamento de R$ 20.000,00. Ao julgar parcialmente procedente o pedido, o juízo a quo condenou o demandado ao pagamento de R$ 15.000,00. Luciana se conformou com a decisão, ao passo que Carlos recorreu, a fim de diminuir o valor da condenação para R$10.000,00 e, bem assim, requereu a condenação da recorrida ao pagamento de custas e honorários. Embora tenha diminuído o valor da condenação para R$ 10.000,00, conforme requerido no recurso, o órgão ad quem não condenou Luciana ao pagamento de custas e honorários. Diante de tal quadro, é correto afirmar, especificamente no que se refere às custas e aos honorários, que",
    "alts": [
      "o órgão recursal errou, pois a gratuidade prevista pela Lei nº 9.099/95 só abrange o primeiro grau de jurisdição.",
      "o órgão ad quem acertou, uma vez que, no âmbito do segundo grau, somente o recorrente vencido pode arcar com a sucumbência.",
      "o órgão ad quem acertou, uma vez que, no âmbito do segundo grau, somente é possível condenação em custas e honorários se houver litigância de má-fé.",
      "o órgão recursal agiu corretamente, pois os processos que tramitam sob o rito da Lei nº 9.099/95 são gratuitos, indistintamente, em qualquer grau de jurisdição."
    ],
    "certa": 0,
    "porque": "Em segundo grau, o recorrente, vencido, pagará as custas e honorários de advogado; Carlos, recorrente, venceu o recurso e diminuiu a condenação, de modo que Luciana, recorrida, não arca com a sucumbência (Lei 9.099/1995 · Art. 55).",
    "origem": "real",
    "fonte": "FGV · OAB 26º Exame · Questão 56"
  },
  {
    "id": "real-fgv-oab26-q58",
    "leiId": "juizados",
    "numero": "88",
    "ref": "Lei 9.099/1995 · Art. 88",
    "area": "Penal",
    "q": "Patrícia foi a um shopping center a fim de comprar um celular para sua filha, Maria, de 10 anos, que a acompanhava. Não encontrando o modelo desejado, Patrícia saiu da loja, esclarecendo o ocorrido para a criança que, inconformada com o fato, começou a chorar. Patrícia chamou a atenção de sua filha, o que fez com que seu colega de trabalho Henrique, que passava pelo local, a advertisse, de que não deveria assim agir com a criança, iniciando uma discussão e acabando por empurrá-la contra a parede. Em razão do comportamento de Henrique, Patrícia sofre uma pequena lesão na perna. Ela efetuou o registro e a perícia confirmou a lesão; contudo, dois dias depois, ela compareceu à Delegacia e desistiu da representação. Em razão de a vítima ser do sexo feminino, o Ministério Público ofereceu denúncia contra Henrique pela prática do crime de lesão corporal no âmbito da violência doméstica e familiar contra a mulher, previsto no Art. 129, § 9º, do Código Penal. Considerando as informações narradas, o advogado de Henrique deverá alegar que",
    "alts": [
      "apesar de o crime ser de lesão corporal no âmbito da violência doméstica e familiar contra a mulher, será cabível, em caso de condenação, a substituição da pena privativa de liberdade por restritiva de direito.",
      "o crime em tese praticado é de lesão corporal leve simples, de modo que, apesar de irrelevante a vontade da vítima para o oferecimento da denúncia, pode ser oferecida proposta de suspensão condicional do processo.",
      "apesar de o crime ser de lesão corporal no âmbito da violência doméstica e familiar contra a mulher, deverá ser rejeitada a denúncia por depender de representação da vítima.",
      "o crime em tese praticado é de lesão corporal leve simples, devendo a denúncia ser rejeitada por depender de representação da vítima."
    ],
    "certa": 1,
    "porque": "Dependerá de representação a ação penal relativa aos crimes de lesões corporais leves e lesões culposas; a agressão de colega de trabalho, sem relação doméstica e familiar, é lesão corporal leve simples, e, desistida a representação, a denúncia deve ser rejeitada (Lei 9.099/1995 · Art. 88).",
    "origem": "real",
    "fonte": "FGV · OAB 26º Exame · Questão 58"
  },
  {
    "id": "real-fgv-oab26-q59",
    "leiId": "codigo-penal",
    "numero": "92",
    "ref": "CP · Art. 92",
    "area": "Penal",
    "q": "Mário foi denunciado pela prática de crime contra a Administração Pública, sendo imputada a ele a responsabilidade pelo desvio de R$ 500.000,00 dos cofres públicos. Após a instrução e confirmação dos fatos, foi proferida sentença condenatória aplicando a pena privativa de liberdade de 3 anos de reclusão, que transitou em julgado. Na decisão, nada consta sobre a perda do cargo público por Mário. Diante disso, ele procura um advogado para esclarecimentos em relação aos efeitos de sua condenação. Considerando as informações narradas, o advogado de Mário deverá esclarecer que",
    "alts": [
      "a perda do cargo, nos crimes praticados por funcionário público contra a Administração, é efeito automático da condenação, sendo irrelevante sua não previsão em sentença, desde que a pena aplicada seja superior a 04 anos.",
      "a perda do cargo, nos crimes praticados por funcionário público contra a Administração, é efeito automático da condenação, desde que a pena aplicada seja superior a 01 ano.",
      "a perda do cargo não é efeito automático da condenação, devendo ser declarada em sentença, mas não poderia ser aplicada a Mário diante da pena aplicada ser inferior a 04 anos.",
      "a perda do cargo não é efeito automático da condenação, devendo ser declarada em sentença, mas poderia ter sido aplicada, no caso de Mário, mesmo sendo a pena inferior a 04 anos."
    ],
    "certa": 3,
    "porque": "A perda de cargo, função pública ou mandato eletivo é efeito da condenação quando aplicada pena privativa de liberdade por tempo igual ou superior a um ano, nos crimes praticados com abuso de poder ou violação de dever para com a Administração Pública, mas os efeitos da condenação não são automáticos, devendo ser motivadamente declarados na sentença; com três anos, poderia ter sido aplicada a Mário (CP · Art. 92).",
    "origem": "real",
    "fonte": "FGV · OAB 26º Exame · Questão 59"
  },
  {
    "id": "real-fgv-oab26-q61",
    "leiId": "codigo-penal",
    "numero": "2",
    "ref": "CP · Art. 2º",
    "area": "Penal",
    "q": "Jorge foi condenado, definitivamente, pela prática de determinado crime, e se encontrava em cumprimento dessa pena. Ao mesmo tempo, João respondia a uma ação penal pela prática de crime idêntico ao cometido por Jorge. Durante o cumprimento da pena por Jorge e da submissão ao processo por João, foi publicada e entrou em vigência uma lei que deixou de considerar as condutas dos dois como criminosas. Ao tomarem conhecimento da vigência da lei nova, João e Jorge o procuram, como advogado, para a adoção das medidas cabíveis. Com base nas informações narradas, como advogado de João e de Jorge, você deverá esclarecer que",
    "alts": [
      "não poderá buscar a extinção da punibilidade de Jorge em razão de a sentença condenatória já ter transitado em julgado, mas poderá buscar a de João, que continuará sendo considerado primário e de bons antecedentes.",
      "poderá buscar a extinção da punibilidade dos dois, fazendo cessar todos os efeitos civis e penais da condenação de Jorge, inclusive não podendo ser considerada para fins de reincidência ou maus antecedentes.",
      "poderá buscar a extinção da punibilidade dos dois, fazendo cessar todos os efeitos penais da condenação de Jorge, mas não os extrapenais.",
      "não poderá buscar a extinção da punibilidade dos dois, tendo em vista que os fatos foram praticados anteriormente à edição da lei."
    ],
    "certa": 0,
    "porque": "Ninguém pode ser punido por fato que lei posterior deixa de considerar crime, cessando em virtude dela a execução e os efeitos penais da sentença condenatória, ainda que transitada em julgado; os efeitos extrapenais, porém, subsistem (CP · Art. 2º).",
    "origem": "real",
    "fonte": "FGV · OAB 26º Exame · Questão 61"
  },
  {
    "id": "real-fgv-oab26-q62",
    "leiId": "codigo-penal",
    "numero": "74",
    "ref": "CP · Art. 74",
    "area": "Penal",
    "q": "Pretendendo causar unicamente um crime de dano em determinado estabelecimento comercial, após discussão com o gerente do local, Bruno, influenciado pela ingestão de bebida alcoólica, arremessa uma grande pedra em direção às janelas do estabelecimento. Todavia, sua conduta imprudente fez com que a pedra acertasse a cabeça de Vitor, que estava jantando no local com sua esposa, causando sua morte. Por outro lado, a janela do estabelecimento não foi atingida, permanecendo intacta. Preocupado com as consequências de seus atos, após indiciamento realizado pela autoridade policial, Bruno procura seu advogado para esclarecimentos. Considerando a ocorrência do resultado diverso do pretendido pelo agente, o advogado deve esclarecer que Bruno tecnicamente será responsabilizado pela(s) seguinte(s) prática(s) criminosa(s):",
    "alts": [
      "homicídio culposo e tentativa de dano, em concurso material.",
      "homicídio culposo, apenas.",
      "homicídio culposo e tentativa de dano, em concurso formal.",
      "homicídio doloso, apenas."
    ],
    "certa": 2,
    "porque": "Quando, por acidente ou erro na execução do crime, sobrevém resultado diverso do pretendido, o agente responde por culpa, se o fato é previsto como crime culposo; não atingida a janela, Bruno responde apenas pelo homicídio culposo de Vitor (CP · Art. 74).",
    "origem": "real",
    "fonte": "FGV · OAB 26º Exame · Questão 62"
  },
  {
    "id": "real-fgv-oab26-q63",
    "leiId": "codigo-penal",
    "numero": "71",
    "ref": "CP · Art. 71",
    "area": "Penal",
    "q": "Cadu, com o objetivo de matar toda uma família de inimigos, pratica, durante cinco dias consecutivos, crimes de homicídio doloso, cada dia causando a morte de cada um dos cinco integrantes da família, sempre com o mesmo modus operandi e no mesmo local. Os fatos, porém, foram descobertos, e o autor, denunciado pelos cinco crimes de homicídio, em concurso material. Com base nas informações expostas e nas previsões do Código Penal, provada a autoria delitiva em relação a todos os delitos, o advogado de Cadu",
    "alts": [
      "não poderá buscar o reconhecimento da continuidade delitiva, tendo em vista que os crimes foram praticados com violência à pessoa, somente cabendo reconhecimento do concurso material.",
      "não poderá buscar o reconhecimento de continuidade delitiva, tendo em vista que os crimes foram praticados com violência à pessoa, podendo, porém, o advogado pleitear o reconhecimento do concurso formal de delitos.",
      "poderá buscar o reconhecimento da continuidade delitiva, mesmo sendo o delito praticado com violência contra a pessoa, cabendo, apenas, aplicação da regra de exasperação da pena de 1/6 a 2/3.",
      "poderá buscar o reconhecimento da continuidade delitiva, mas, diante da violência contra a pessoa e da diversidade de vítimas, a pena mais grave poderá ser aumentada em até o triplo."
    ],
    "certa": 1,
    "porque": "Nos crimes dolosos, contra vítimas diferentes, cometidos com violência ou grave ameaça à pessoa, o juiz poderá aumentar a pena de um só dos crimes, se idênticas, ou a mais grave, se diversas, até o triplo, observadas as regras do concurso material — a continuidade delitiva específica (CP · Art. 71).",
    "origem": "real",
    "fonte": "FGV · OAB 26º Exame · Questão 63"
  },
  {
    "id": "real-fgv-oab26-q65",
    "leiId": "cpp",
    "numero": "78",
    "ref": "CPP · Art. 78",
    "area": "Processo",
    "q": "Maria recebe ligação de duas delegacias diferentes, informando a prisão em flagrante de seus dois filhos. Após contatar seu advogado, Maria foi informada de que Caio, seu filho mais velho, praticou, em Niterói, um crime de lesão corporal grave consumado, mas somente veio a ser preso no Rio de Janeiro. Soube, ainda, que Bruno, seu filho mais novo, foi preso por praticar um crime de roubo simples (pena: 04 a 10 anos de reclusão e multa) em Niterói e um crime de extorsão majorada (pena: 04 a 10 anos de reclusão, aumentada de 1/3 a 1/2, e multa) em São Gonçalo, sendo certo que a prova do roubo influenciaria na prova da extorsão, já que o carro subtraído no roubo foi utilizado quando da prática do segundo delito. Considerando apenas as informações constantes do enunciado, o advogado de Maria deverá esclarecer que o(s) juízo(s) competente(s) para julgar Caio e Bruno será(ão),",
    "alts": [
      "Niterói, nos dois casos, sendo que, entre os crimes de roubo e extorsão, há, de acordo com o Código de Processo Penal, continência.",
      "Niterói, nos dois casos, sendo que, entre os crimes de roubo e extorsão, há, de acordo com o Código de Processo Penal, conexão.",
      "Rio de Janeiro e São Gonçalo, respectivamente, sendo que, entre os crimes de roubo e extorsão, há, de acordo com o Código de Processo Penal, continência.",
      "Niterói e São Gonçalo, respectivamente, sendo que, entre os crimes de roubo e extorsão, há, de acordo com o Código de Processo Penal, conexão."
    ],
    "certa": 0,
    "porque": "Na determinação da competência por conexão ou continência, prevalecerá a do lugar da infração à qual for cominada a pena mais grave; Caio é julgado em Niterói, lugar da consumação da lesão, e Bruno em São Gonçalo, lugar da extorsão majorada, crime mais grave conexo ao roubo pela prova (CPP · Art. 78).",
    "origem": "real",
    "fonte": "FGV · OAB 26º Exame · Questão 65"
  },
  {
    "id": "real-fgv-oab26-q66",
    "leiId": "juizados",
    "numero": "74",
    "ref": "Lei 9.099/1995 · Art. 74",
    "area": "Penal",
    "q": "Maicon, na condução de veículo automotor, causou lesão corporal de natureza leve em Marta, desconhecida que dirigia outro automóvel, que inicialmente disse ter interesse em representar em face do autor dos fatos, diante da prática do crime do Art. 303, caput, do Código de Trânsito Brasileiro. Em audiência preliminar, com a presença de Maicon e Marta acompanhados por seus advogados e pelo Ministério Público, houve composição dos danos civis, reduzida a termo e homologada pelo juiz em sentença. No dia seguinte, Marta se arrepende, procura seu advogado e afirma não ter interesse na execução do acordo celebrado. Considerando apenas as informações narradas, o advogado de Marta deverá",
    "alts": [
      "interpor recurso de apelação da sentença que homologou a composição dos danos civis.",
      "esclarecer que o acordo homologado acarretou renúncia ao direito de representação.",
      "interpor recurso em sentido estrito da sentença que homologou composição dos danos civis.",
      "esclarecer que, sendo crime de ação penal de natureza pública, não caberia composição dos danos civis, mas sim transação penal, de modo que a sentença é nula."
    ],
    "certa": 3,
    "porque": "Tratando-se de ação penal pública condicionada à representação, como a lesão corporal culposa de trânsito, o acordo de composição dos danos civis homologado acarreta a renúncia ao direito de representação (Lei 9.099/1995 · Art. 74).",
    "origem": "real",
    "fonte": "FGV · OAB 26º Exame · Questão 66"
  },
  {
    "id": "real-fgv-oab26-q68",
    "leiId": "cpp",
    "numero": "17",
    "ref": "CPP · Art. 17",
    "area": "Processo",
    "q": "Um Delegado de Polícia, ao tomar conhecimento de um suposto crime de ação penal pública incondicionada, determina, de ofício, a instauração de inquérito policial. Após adotar diligência, verifica que, na realidade, a conduta investigada era atípica. O indiciado, então, pretende o arquivamento do inquérito e procura seu advogado para esclarecimentos, informando que deseja que o inquérito seja imediatamente arquivado. Considerando as informações narradas, o advogado deverá esclarecer que a autoridade policial",
    "alts": [
      "deverá arquivar imediatamente o inquérito, fazendo a decisão de arquivamento por atipicidade coisa julgada material.",
      "não poderá arquivar imediatamente o inquérito, mas deverá encaminhar relatório final ao Poder Judiciário para arquivamento direto e imediato por parte do magistrado.",
      "deverá elaborar relatório final de inquérito e, após o arquivamento, poderá proceder a novos atos de investigação, independentemente da existência de provas novas.",
      "poderá elaborar relatório conclusivo, mas a promoção de arquivamento caberá ao Ministério Público, havendo coisa julgada em caso de homologação do arquivamento por atipicidade."
    ],
    "certa": 2,
    "porque": "A autoridade policial não poderá mandar arquivar autos de inquérito; cabe a ela elaborar o relatório conclusivo e ao Ministério Público promover o arquivamento, ainda que por atipicidade da conduta (CPP · Art. 17).",
    "origem": "real",
    "fonte": "FGV · OAB 26º Exame · Questão 68"
  },
  {
    "id": "real-fgv-oab26-q69",
    "leiId": "cpp",
    "numero": "580",
    "ref": "CPP · Art. 580",
    "area": "Processo",
    "q": "Pablo e Leonardo foram condenados, em primeira instância, pela prática do crime de furto qualificado, à pena de 02 anos e 06 meses de reclusão e 12 dias-multa, por fatos que teriam ocorrido quando Pablo tinha 18 anos e Leonardo, 21 anos. A pena-base foi aumentada, não sendo reconhecidas atenuantes ou agravantes nem causas de aumento ou diminuição. Intimados da sentença, o promotor e o advogado de Leonardo não tiveram interesse em apresentar recurso, mas o advogado de Pablo apresentou recurso de apelação. Por ocasião do julgamento do recurso, entenderam os desembargadores por reconhecer que o crime restou tentado, bem como que deveria ser aplicada a atenuante da menoridade relativa a Pablo. Com base nas informações expostas, os efeitos da decisão do Tribunal",
    "alts": [
      "não poderão ser estendidos a Leonardo, tendo em vista que houve trânsito em julgado da sua condenação.",
      "poderão ser integralmente estendidos a Leonardo, aplicando-se a atenuante e a causa de diminuição de pena da tentativa.",
      "poderão ser parcialmente estendidos a Leonardo, aplicando-se a causa de diminuição de pena da tentativa, mas não a atenuante.",
      "não poderão ser estendidos a Leonardo, pois, ainda que sem trânsito em julgado, em recurso exclusivo de Pablo não poderia haver reformatio in mellius para o corréu."
    ],
    "certa": 3,
    "porque": "No caso de concurso de agentes, a decisão do recurso interposto por um dos réus, se fundado em motivos que não sejam de caráter exclusivamente pessoal, aproveitará aos outros; a tentativa aproveita a Leonardo, mas a atenuante da menoridade relativa, pessoal de Pablo, não (CPP · Art. 580).",
    "origem": "real",
    "fonte": "FGV · OAB 26º Exame · Questão 69"
  },
  {
    "id": "real-fgv-oab26-q70",
    "leiId": "clt",
    "numero": "457",
    "ref": "CLT · Art. 457",
    "area": "Trabalho",
    "q": "Jorge era caixa bancário e trabalhava para o Banco Múltiplo S/A. Recebia salário fixo de R$ 4.000,00 mensais. Além disso, recebia comissão de 3% sobre cada seguro de carro, vida e previdência oferecido e aceito pelos clientes do Banco, o que fazia concomitantemente com suas atividades de caixa, computando-se o desempenho para suas metas e da agência. Os produtos em referência não eram do banco, mas, sim, da Seguradora Múltiplo S/A, empresa do mesmo grupo econômico do empregador de Jorge. Diante disso, observando o entendimento jurisprudencial consolidado do TST, bem como as disposições da CLT, assinale a afirmativa correta.",
    "alts": [
      "Os valores recebidos a título de comissão não devem integrar a remuneração de Jorge, por se tratar de liberalidade.",
      "Os valores recebidos a título de comissão não devem integrar a remuneração de Jorge, porque relacionados a produtos de terceiros.",
      "Os valores recebidos a título de comissão devem integrar a remuneração de Jorge.",
      "Os valores recebidos a título de comissão não devem integrar a remuneração de Jorge, uma vez que ocorreram dentro do horário normal de trabalho, para o qual Jorge já é remunerado pelo banco."
    ],
    "certa": 2,
    "porque": "Integram o salário, além da importância fixa estipulada, as gratificações legais e as comissões pagas pelo empregador; as comissões pela venda de seguros do grupo econômico, no exercício das funções de caixa, integram a remuneração de Jorge (CLT · Art. 457).",
    "origem": "real",
    "fonte": "FGV · OAB 26º Exame · Questão 70"
  },
  {
    "id": "real-fgv-oab26-q71",
    "leiId": "clt",
    "numero": "3",
    "ref": "CLT · Art. 3º",
    "area": "Trabalho",
    "q": "Paulo é policial militar da ativa da Brigada Militar do Rio Grande do Sul. Como policial militar, trabalha em regime de escala 24h x 72h.Nos dias em que não tem plantão no quartel, atua como segurança em uma joalheria de um shopping center, onde tem que trabalhar três dias por semana, não pode se fazer substituir por ninguém, recebe remuneração fixa mensal e tem que cumprir uma rotina de 8 horas a cada dia laborado. Os comandos do trabalho lhe são repassados pelo gerente-geral da loja, sendo que ainda ajuda nas arrumações de estoque, na conferência de mercadorias e em algumas outras funções internas. Paulo não teve a CTPS anotada pela joalheria. Diante dessa situação, à luz das normas da CLT e da jurisprudência consolidada do TST, assinale a afirmativa correta.",
    "alts": [
      "Estão preenchidos os requisitos da relação de emprego, razão pela qual Paulo tem vínculo empregatício com a joalheria, independentemente do fato de ser policial militar da ativa, e de sofrer eventual punição disciplinar administrativa prevista no estatuto do Policial Militar.",
      "Estão preenchidos os requisitos da relação de emprego, mas Paulo não poderá ter vínculo empregatício com a joalheria, em razão da punição disciplinar administrativa prevista no estatuto do Policial Militar.",
      "Não estão presentes os requisitos da relação de emprego, uma vez que Paulo poderá ser requisitado pela Brigada Militar e não poderá trabalhar nesse dia para a joalheria.",
      "Estão preenchidos os requisitos da relação de emprego, sendo indiferente à relação de emprego uma eventual punição disciplinar administrativa prevista no estatuto do Policial Militar, mas Paulo não pode ter vínculo empregatício com a joalheria tendo em vista que a função pública exige dedicação exclusiva."
    ],
    "certa": 2,
    "porque": "Considera-se empregado toda pessoa física que prestar serviços de natureza não eventual a empregador, sob a dependência deste e mediante salário; preenchidos os requisitos, Paulo tem vínculo empregatício com a joalheria, independentemente de ser policial militar da ativa e de eventual punição disciplinar administrativa (CLT · Art. 3º).",
    "origem": "real",
    "fonte": "FGV · OAB 26º Exame · Questão 71"
  },
  {
    "id": "real-fgv-oab26-q72",
    "leiId": "clt",
    "numero": "139",
    "ref": "CLT · Art. 139",
    "area": "Trabalho",
    "q": "Considerando a grave crise financeira que o país atravessa, a fim de evitar a dispensa de alguns funcionários, a metalúrgica Multiforte Ltda. pretende suspender sua produção por um mês. O Sindicato dos Empregados da indústria metalúrgica contratou você para, como advogado, buscar a solução para o caso. Segundo o texto da CLT, assinale a opção que apresenta a solução de acordo mais favorável aos interesses dos empregados.",
    "alts": [
      "Implementar a suspensão dos contratos de trabalho dos empregados por 30 dias, por meio de acordo individual de trabalho.",
      "Conceder férias coletivas de 30 dias.",
      "Promover o lockout.",
      "Implementar a suspensão dos contratos de trabalho dos empregados por 30 dias, por meio de acordo coletivo de trabalho."
    ],
    "certa": 0,
    "porque": "Poderão ser concedidas férias coletivas a todos os empregados de uma empresa ou de determinados estabelecimentos ou setores da empresa; é a solução mais favorável aos empregados para a suspensão da produção por um mês, sem perda salarial (CLT · Art. 139).",
    "origem": "real",
    "fonte": "FGV · OAB 26º Exame · Questão 72"
  },
  {
    "id": "real-fgv-oab26-q73",
    "leiId": "clt",
    "numero": "59",
    "ref": "CLT · Art. 59",
    "area": "Trabalho",
    "q": "Felisberto foi contratado como técnico pela sociedade empresária Montagens Rápidas Ltda., em janeiro de 2018, recebendo salário correspondente ao mínimo legal. Ele não está muito satisfeito, mas espera, no futuro, galgar degraus dentro da empresa. O empregado em questão trabalha na seguinte jornada: de segunda a sexta-feira, das 10h às 19h48min com intervalo de uma hora para refeição, tendo assinado acordo particular por ocasião da admissão para não trabalhar aos sábados e trabalhar mais 48 minutos de segunda a sexta-feira. Com base na situação retratada e na Lei, considerando que a norma coletiva da categoria de Felisberto é silente a respeito, assinale a afirmativa correta.",
    "alts": [
      "Há direito ao pagamento de horas extras, porque a compensação de horas teria de ser feita por acordo coletivo ou convenção coletiva, não se admitindo acordo particular para tal fim.",
      "Não existe direito ao pagamento de sobrejornada, porque as partes podem estipular qualquer quantidade de jornada, independentemente de limites.",
      "A Lei é omissa a respeito da forma pela qual a compensação de horas deva ser realizada, razão pela qual caberá ao juiz, valendo-se de bom senso e razoabilidade, julgar por equidade.",
      "A situação não gera direito a horas extras, porque é possível estipular compensação semanal de horas, inclusive por acordo particular, como foi o caso."
    ],
    "certa": 1,
    "porque": "É lícito o regime de compensação de jornada estabelecido por acordo individual, tácito ou escrito, para a compensação no mesmo mês; os 48 minutos a mais de segunda a sexta, para não trabalhar aos sábados, não geram horas extras (CLT · Art. 59).",
    "origem": "real",
    "fonte": "FGV · OAB 26º Exame · Questão 73"
  },
  {
    "id": "real-fgv-oab26-q74",
    "leiId": "clt",
    "numero": "611-A",
    "ref": "CLT · Art. 611-A",
    "area": "Trabalho",
    "q": "Em 2018, um sindicato de empregados acertou, em acordo coletivo com uma sociedade empresária, a redução geral dos salários de seus empregados em 15% durante 1 ano. Nesse caso, conforme dispõe a CLT,",
    "alts": [
      "uma contrapartida de qualquer natureza será obrigatória e deverá ser acertada com a sociedade empresária.",
      "a contrapartida será a garantia no emprego a todos os empregados envolvidos durante a vigência do acordo coletivo.",
      "a existência de alguma vantagem para os trabalhadores para validar o acordo coletivo será desnecessária.",
      "a norma em questão será nula, porque a redução geral de salário somente pode ser acertada por convenção coletiva de trabalho."
    ],
    "certa": 3,
    "porque": "Se for pactuada cláusula que reduza o salário ou a jornada, a convenção coletiva ou o acordo coletivo de trabalho deverão prever a proteção dos empregados contra dispensa imotivada durante o prazo de vigência do instrumento coletivo (CLT · Art. 611-A).",
    "origem": "real",
    "fonte": "FGV · OAB 26º Exame · Questão 74"
  },
  {
    "id": "real-fgv-oab26-q75",
    "leiId": "clt",
    "numero": "468",
    "ref": "CLT · Art. 468",
    "area": "Trabalho",
    "q": "Lucas trabalhava em uma empresa estatal, cuja norma interna regulamentar previa a necessidade de sindicância administrativa para apuração de falta e aplicação de suspensão. Após quatro anos de contrato sem qualquer intercorrência, em determinada semana, Lucas faltou sem qualquer comunicação ou justificativa por dois dias consecutivos. Diante disso, logo após o seu retorno ao trabalho, seu superior hierárquico aplicou a pena de suspensão por três dias. Na qualidade de advogado de Lucas, que tem interesse em manter o emprego, você deverá requerer",
    "alts": [
      "a rescisão indireta do contrato por punição excessiva.",
      "a nulidade da punição, pois não foi observada a norma regulamentar da empresa.",
      "a conversão da suspensão em advertência.",
      "a ausência de nexo de causalidade e o decurso de tempo entre a punição e a falta."
    ],
    "certa": 1,
    "porque": "Nos contratos individuais de trabalho só é lícita a alteração das respectivas condições por mútuo consentimento, e ainda assim desde que não resultem prejuízos ao empregado, sob pena de nulidade; a norma regulamentar que exigia sindicância integra o contrato, e a suspensão aplicada sem observá-la é nula (CLT · Art. 468).",
    "origem": "real",
    "fonte": "FGV · OAB 26º Exame · Questão 75"
  },
  {
    "id": "real-fgv-oab26-q76",
    "leiId": "clt",
    "numero": "841",
    "ref": "CLT · Art. 841",
    "area": "Trabalho",
    "q": "Em sede de reclamação trabalhista, o autor forneceu o endereço da ré na inicial, para o qual foi expedida notificação citatória. Decorridos cinco dias da expedição da citação, não tendo havido qualquer comunicado ao juízo, houve a realização da audiência, à qual apenas compareceu o autor e seu advogado, o qual requereu a aplicação da revelia e confissão da sociedade empresária-ré. O juiz indagou ao advogado do autor o fundamento para o requerimento, já que não havia nenhuma referência à citação no processo, além da expedição da notificação. Diante disso, na qualidade de advogado do autor, à luz do texto legal da CLT, assinale a opção correta.",
    "alts": [
      "Presume-se recebida a notificação 48h após ser postada, sendo o não recebimento ônus de prova do destinatário.",
      "A mera ausência do réu, independentemente de citado ou não, enseja revelia e confissão.",
      "Descabe o requerimento de revelia e confissão se não há confirmação no processo do recebimento da notificação citatória.",
      "O recebimento da notificação é presunção absoluta; logo, são cabíveis de plano a revelia e a confissão."
    ],
    "certa": 1,
    "porque": "A notificação do reclamado será feita em registro postal com franquia, presumindo-se recebida 48 horas após a postagem, sendo do destinatário o ônus de provar o não recebimento; decorridos cinco dias da expedição, cabem revelia e confissão (CLT · Art. 841).",
    "origem": "real",
    "fonte": "FGV · OAB 26º Exame · Questão 76"
  },
  {
    "id": "real-fgv-oab26-q77",
    "leiId": "clt",
    "numero": "899",
    "ref": "CLT · Art. 899",
    "area": "Trabalho",
    "q": "Vando ajuizou reclamação trabalhista em desfavor da sociedade empresária Cetro Dourado Ltda., na qual trabalhou por 5 anos e 3 meses, na condição de vigia noturno. A sociedade empresária não compareceu à audiência, daí porque o pedido foi julgado procedente à sua revelia. Contudo, a sociedade empresária interpôs recurso ordinário no prazo legal e efetuou o recolhimento das custas e do depósito recursal, mas com valor inferior ao devido (R$ 10,00 a menos nas custas e R$ 500,00 a menos no depósito recursal). Com base na situação retratada, na lei e no entendimento consolidado do TST, assinale a afirmativa correta.",
    "alts": [
      "O recurso não pode ser conhecido, porque houve revelia; assim, a sociedade empresária fica juridicamente impedida de recorrer.",
      "Na Justiça do Trabalho, não existe possibilidade de se sanar vício referente à diferença no preparo, motivo pelo qual o recurso será considerado deserto.",
      "O juiz deverá assinalar prazo de 5 dias para que a sociedade empresária efetue o recolhimento da diferença das custas e do depósito recursal, sob pena de deserção.",
      "Em tese, seria possível que a sociedade empresária recolhesse a diferença das custas, mas não há previsão jurisprudencial de prazo para complementar o depósito recursal."
    ],
    "certa": 0,
    "porque": "Os recursos serão interpostos por simples petição e terão efeito meramente devolutivo, e a admissão do recurso depende do prévio depósito e do recolhimento das custas; insuficiente o preparo, o juiz assinalará prazo de cinco dias para o recolhimento da diferença, sob pena de deserção (CLT · Art. 899).",
    "origem": "real",
    "fonte": "FGV · OAB 26º Exame · Questão 77"
  },
  {
    "id": "real-fgv-oab26-q78",
    "leiId": "clt",
    "numero": "884",
    "ref": "CLT · Art. 884",
    "area": "Trabalho",
    "q": "Uma entidade filantrópica foi condenada em reclamação trabalhista movida por uma ex-empregada, em fevereiro de 2018. A sentença transitou em julgado e agora se encontra na fase de execução. Apresentados os cálculos e conferida vista à executada, o juiz homologou a conta apresentada pela exequente. Em relação à pretensão da entidade de ajuizar embargos de devedor para questionar a decisão homologatória, assinale a afirmativa correta.",
    "alts": [
      "Não há necessidade de garantia do juízo, no caso apresentado, para o ajuizamento de embargos de devedor.",
      "Se a executada deseja questionar os cálculos, deverá garantir o juízo com dinheiro ou bens e, então, ajuizar embargos de devedor.",
      "A executada, por ser filantrópica, poderá ajuizar embargos à execução, desde que garanta a dívida em 50%.",
      "A entidade filantrópica não tem finalidade lucrativa, daí por que não pode ser empregadora, de modo que a execução contra ela não se justifica, e ela poderá ajuizar embargos a qualquer momento."
    ],
    "certa": 2,
    "porque": "A exigência da garantia da execução ou penhora para apresentação de embargos não se aplica às entidades filantrópicas e/ou àqueles que compõem ou compuseram a diretoria dessas instituições (CLT · Art. 884).",
    "origem": "real",
    "fonte": "FGV · OAB 26º Exame · Questão 78"
  },
  {
    "id": "real-fgv-oab26-q79",
    "leiId": "clt",
    "numero": "844",
    "ref": "CLT · Art. 844",
    "area": "Trabalho",
    "q": "Uma sociedade empresária ajuizou ação de consignação em pagamento em face do seu ex-empregado, com o objetivo de realizar o depósito das verbas resilitórias devidas ao trabalhador e obter quitação judicial da obrigação. No dia designado para a audiência una, a empresa não compareceu nem se justificou, estando presente o ex-empregado. Indique, de acordo com a CLT, o instituto jurídico que ocorrerá em relação ao processo.",
    "alts": [
      "Revelia.",
      "Remarcação da audiência.",
      "Arquivamento.",
      "Confissão ficta."
    ],
    "certa": 0,
    "porque": "O não-comparecimento do reclamante à audiência importa o arquivamento da reclamação, e o não-comparecimento do reclamado importa revelia, além de confissão quanto à matéria de fato; ausente a empresa autora da consignação, o processo é arquivado (CLT · Art. 844).",
    "origem": "real",
    "fonte": "FGV · OAB 26º Exame · Questão 79"
  },
  {
    "id": "real-fgv-oab26-q80",
    "leiId": "clt",
    "numero": "855-B",
    "ref": "CLT · Art. 855-B",
    "area": "Trabalho",
    "q": "Gustavo foi empregado da empresa Pizzaria Massa Deliciosa. Após a extinção do seu contrato, ocorrida em julho de 2018, as partes dialogaram e confeccionaram um termo de acordo extrajudicial, que levaram à Justiça do Trabalho para homologação. O acordo em questão foi assinado pelas partes e por um advogado, que era comum às partes. Considerando o caso narrado, segundo os ditames da CLT, assinale a afirmativa correta.",
    "alts": [
      "Viável a homologação do acordo extrajudicial, porque fruto de manifestação de vontade das partes envolvidas.",
      "Não será possível a homologação, porque empregado e empregador não podem ter advogado comum.",
      "Impossível a pretensão, porque, na Justiça do Trabalho, não existe procedimento especial de jurisdição voluntária, mas apenas contenciosa.",
      "Para a validade do acordo proposto, seria necessário que o empregado ganhasse mais de duas vezes o teto da Previdência Social. QUESTIONÁRIO DE PERCEPÇÃO SOBRE A PROVA Este questionário é de preenchimento facultativo pelo examinando. Como se trata de mera pesquisa, não influi no resultado final do exame. As questões têm como objetivo avaliar a qualidade e a adequação da prova que você acabou de realizar. Assinale suas respostas nos espaços próprios (canto inferior direito) da sua folha de respostas. A OAB e a FGV agradecem sua colaboração. Na sua avaliação, o grau de dificuldade desta prova, quanto ao conteúdo programático abordado, foi (A) muito fácil. (B) fácil. (C) médio. (D) difícil. Assinale a alternativa que indique a sua avaliação quanto à capacidade crítica e interpretativa desta prova em relação ao cenário e ao ordenamento jurídico contemporâneo. (A) Plenamente satisfatória. (B) Satisfatória. (C) Pouco satisfatória. (D) Insatisfatória. Considerando a extensão da prova em relação ao tempo total, você considera que ela foi (A) muito longa. (B) longa. (C) adequada. (D) curta. Os enunciados das questões da prova estavam claros e objetivos? (A) Sim, todos. (B) Sim, a maioria. (C) Poucos. (D) Não, nenhum. As questões das diversas áreas do Direito (Civil, Penal, Trabalho, Administrativo, etc.) apresentavam o mesmo nível de dificuldade e compreensão? (A) Sim, todas. (B) Sim, a maioria. (C) Não houve esse nivelamento. (D) Não tenho como opinar. As informações/instruções fornecidas para a resolução da prova foram suficientes e adequadas? (A) Sim, até excessivas. (B) Sim, todas elas. (C) Sim, somente algumas. (D) Não, nenhuma delas. Assinale o tipo de dificuldade que você encontrou ao responder à prova. Indique a preponderante. (A) Desconhecimento do conteúdo. (B) Forma diferente de abordagem do conteúdo. (C) Falta de motivação para fazer a prova. (D) Não tive qualquer tipo de dificuldade para responder à prova. Considerando sua preparação para esta prova, você conclui que (A) não estudou a maioria dos conteúdos abordados. (B) estudou a maioria dos conteúdos abordados, mas não os assimilou. (C) estudou e assimilou muitos dos conteúdos abordados. (D) estudou e assimilou todos os conteúdos abordados. Qual foi o tempo gasto para concluir a prova? (A) Menos de três horas. (B) Entre três e quatro horas. (C) Entre quatro e cinco horas. (D) Não consegui terminar. Você considera o layout (formatação e diagramação) desta prova (A) muito bom. (B) bom. (C) regular. (D) ruim."
    ],
    "certa": 2,
    "porque": "O processo de homologação de acordo extrajudicial terá início por petição conjunta, sendo obrigatória a representação das partes por advogado, e as partes não poderão ser representadas por advogado comum (CLT · Art. 855-B).",
    "origem": "real",
    "fonte": "FGV · OAB 26º Exame · Questão 80"
  }
];
