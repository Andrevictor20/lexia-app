// Questões REAIS de prova oficial pública — LOTE 10 (2027-01-02):
// FGV, Exame de Ordem Unificado OAB 19º (XIX, 03/04/2016),
// 1ª fase, Tipo 1 (Branca).
// Caderno e gabaritos preliminares oficiais (s.oab.org.br);
// comunicado em cópia do documento oficial (QConcursos):
// 19 caderno Tipo 1
// https://s.oab.org.br/arquivos/2019/10/252248a1-72f1-499a-a0a1-86dceffcd256.PDF
// 19 gabaritos preliminares
// https://s.oab.org.br/arquivos/2019/10/0e4841f4-3119-4349-a44c-673a36c21318.pdf
// 19 comunicado sem anulações, mantido integralmente o
// gabarito publicado em 03/04/2016 (28/04/2016), cópia do
// documento oficial
// https://arquivos.qconcursos.com/concurso/justificativa/8192/oab-2016-xix-exame-de-ordem-unificado-justificativa.pdf
// Hashes SHA-256 conferidos na coleta:
// 19 caderno    1ddb377bd410408f99854f9811fc4d76a981d61ddda08eee020cedf5fe745bf6
// 19 gabarito   6165ee651bb868f8bada4908edadd8748670425855920bb4c2632e94afa71935
// 19 comunicado ff67f82baa488a317f997136af047743865eb70bccd3ff50eb680927dbaf40e3
// Nota sobre o gabarito: não foi localizado gabarito
// definitivo separado nem comunicado oficial separado de
// retificação; o gabarito usado é o preliminar oficial do
// s.oab.org.br, que já traz no Tipo 1 as letras da
// retificação por erro material noticiada à época
// (questão 71: D, e não B; questão 73: B, e não D), e o
// comunicado de 28/04/2016, em cópia do documento oficial
// no QConcursos, informou não ter havido anulação de
// questão da prova objetiva, mantido integralmente o
// gabarito publicado em 03/04/2016. É, portanto,
// preliminar retificado e mantido, não gabarito definitivo
// rotulado como tal. "certa" é o índice da letra desse
// gabarito do Tipo 1 (A=0, B=1, C=2, D=3).
// Examinadas 80; entraram 54 ligadas a artigo existente do
// pacote (31 leis).
// Fora: 26 — nenhuma anulada (comunicado de 28/04/2016),
// 2 de Filosofia (questões 11 e 12) e 24 sem artigo claro
// no pacote ou com resposta não sustentada hoje (questão
// 1: só Código de Ética e Disciplina sem âncora clara no
// EAOAB; questão 9: conflito de competência entre
// Subseções e Conselho Seccional, só Regulamento Geral
// sem âncora clara no EAOAB; questão 15: foro de Deputado
// Federal em qualquer infração penal comum, resposta de
// 2016 não sustentada após a restrição do foro pelo STF;
// questão 17: história constitucional, sem artigo único
// claro; questão 20: Convenção sobre a Eliminação de
// Todas as Formas de Discriminação contra a Mulher e Lei
// 9.029/1995; questão 21: Convenção Suplementar sobre a
// Abolição da Escravatura; questão 22: nome social de
// servidora, norma infraconstitucional fora do pacote sem
// artigo único claro; questão 24: Convenção sobre os
// Aspectos Civis do Sequestro Internacional de Crianças;
// questão 25: embargos à execução fiscal, Lei 6.830/1980;
// questão 29: parceria público-privada, Lei 11.079/2004;
// questão 30: remoção punitiva e desvio de finalidade,
// doutrina e Lei 8.112/1990 sem artigo único claro no
// pacote; questão 31: consórcio público, Lei 11.107/2005;
// questão 34: teoria dos motivos determinantes, doutrina
// sem artigo único claro no pacote; questão 36: Sistema
// Nacional de Unidades de Conservação, Lei 9.985/2000;
// questão 48: EIRELI, instituto extinto e artigo do
// Código Civil revogado no pacote; questão 50: registro
// público de empresas mercantis, Lei 8.934/1994; questão
// 51: arbitragem, Lei 9.307/1996; questão 52: nota
// promissória vinculada a abertura de crédito, Lei
// Uniforme de Genebra e súmula sem artigo claro no
// pacote; questão 53: nunciação de obra nova do CPC/1973,
// sem correspondência no CPC do pacote; questão 56:
// efeito suspensivo de recurso especial no procedimento
// do CPC/1973, superado; questão 57: retratação em 48
// horas do CPC/1973, prazo não sustentado pela redação
// atual do CPC no pacote; questão 63: tortura, Lei
// 9.455/1997; questão 72: hora noturna rural, Lei
// 5.889/1973; questão 74: estabilidade de diretora
// suplente de cooperativa de crédito, Lei 5.764/1971 e
// súmula sem artigo claro no pacote). O XIX foi o último
// exame antes do CPC/2015: das questões de Processo
// Civil, só entraram as com correspondência em artigo do
// CPC do pacote e resposta sustentada hoje (questões 54,
// 55 e 58).
// Licença/uso: questão de exame público com fonte citada, tese do
// ato oficial (Lei 9.610/1998, art. 8º, IV); nenhuma licença da
// FGV/OAB foi concedida nem é alegada — uso comercial em app pago
// pede confirmação de advogado (ver ATRIBUICOES.md). Enunciado e
// alternativas são os da prova; o "porque" é da Lexia, ligado ao
// artigo do pacote. Alternativas são embaralhadas na exibição.
// Integração em questoes.ts é do coordenador (este arquivo ainda
// não é importado).
import type { Questao } from "./questoes.ts";

export const QUESTOES_REAIS_LOTE10_OAB19: Questao[] = [
  {
    "id": "real-fgv-oab19-q2",
    "leiId": "estatuto-advocacia",
    "numero": "7",
    "ref": "EAOAB · Art. 7º",
    "area": "Processo",
    "q": "O advogado Carlos dirigiu-se a uma Delegacia de Polícia para tentar obter cópia de autos de inquérito no âmbito do qual seu cliente havia sido intimado para prestar esclarecimentos. No entanto, a vista dos autos foi negada pela autoridade policial, ao fundamento de que os autos estavam sob segredo de Justiça. Mesmo após Carlos ter apresentado procuração de seu cliente, afirmou o Delegado que, uma vez que o juiz havia decretado sigilo nos autos, a vista somente seria permitida com autorização judicial. Nos termos do Estatuto da Advocacia, é correto afirmar que",
    "alts": [
      "Carlos pode ter acesso aos autos de qualquer inquérito, mesmo sem procuração.",
      "Carlos pode ter acesso aos autos de inquéritos sob segredo de Justiça, desde que esteja munido de procuração do investigado.",
      "em caso de inquérito sob segredo de Justiça, apenas o magistrado que decretou o sigilo poderá afastar parcialmente o sigilo, autorizando o acesso aos autos pelo advogado Carlos.",
      "o segredo de Justiça de inquéritos em andamento é oponível ao advogado Carlos, mesmo munido de procuração."
    ],
    "certa": 1,
    "porque": "Advogado munido de procuração do investigado pode ter acesso aos autos de inquérito sob segredo de Justiça (EAOAB · Art. 7º).",
    "origem": "real",
    "fonte": "FGV · OAB 19º Exame · Questão 2"
  },
  {
    "id": "real-fgv-oab19-q3",
    "leiId": "estatuto-advocacia",
    "numero": "50",
    "ref": "EAOAB · Art. 50",
    "area": "Processo",
    "q": "Tício, presidente de determinada Subseção da OAB, valendo-se da disciplina do Art. 50 da Lei Federal nº 8.906/94 (Estatuto da OAB), pretende requisitar, ao cartório de certa Vara de Fazenda Pública, cópias de peças dos autos de um processo judicial que não estão cobertas pelo sigilo. Assim, analisou o entendimento jurisprudencial consolidado no Supremo Tribunal Federal sobre o tema, a fim de apurar a possibilidade da requisição, bem como, caso positivo, a necessidade de motivação e pagamento dos custos respectivos. Diante da situação narrada, Tício estará correto ao concluir que",
    "alts": [
      "não dispõe de tal prerrogativa, pois o citado dispositivo legal foi declarado inconstitucional pelo Supremo Tribunal Federal, uma vez que compete privativamente aos tribunais organizar as secretarias e cartórios judiciais, não se sujeitando a requisições da OAB, por expressa disciplina constitucional.",
      "pode realizar tal requisição, pois o citado dispositivo legal foi declarado constitucional pelo Supremo Tribunal Federal, independentemente de motivação e pagamento dos respectivos custos.",
      "pode realizar tal requisição, pois o Supremo Tribunal Federal, em sede de controle de constitucionalidade, assegurou-a, desde que acompanhada de motivação compatível com as finalidades da Lei nº 8.906/94 e o pagamento dos respectivos custos.",
      "não dispõe de tal prerrogativa, pois ao citado dispositivo legal foi conferida, pelo Supremo Tribunal Federal, interpretação conforme a Constituição Federal para excluir os presidentes de Subseções, garantindo a requisição apenas aos Presidentes do Conselho Federal da OAB e dos Conselhos Seccionais, desde que motivada."
    ],
    "certa": 2,
    "porque": "Presidente de Subseção pode requisitar cópias de peças de autos, desde que a requisição seja motivada de forma compatível com as finalidades do Estatuto e pagos os respectivos custos, conforme a interpretação conforme do STF (EAOAB · Art. 50).",
    "origem": "real",
    "fonte": "FGV · OAB 19º Exame · Questão 3"
  },
  {
    "id": "real-fgv-oab19-q4",
    "leiId": "estatuto-advocacia",
    "numero": "28",
    "ref": "EAOAB · Art. 28",
    "area": "Processo",
    "q": "Formaram-se em uma Faculdade de Direito, na mesma turma, Luana, Leonardo e Bruno. Luana, 35 anos, já exercia função de gerência em um banco quando se graduou. Leonardo, 30 anos, é prefeito do município de Pontal. Bruno, 28 anos, é policial militar no mesmo município. Os três pretendem praticar atividades privativas de advocacia. Considerando as incompatibilidades e impedimentos ao exercício da advocacia, assinale a opção correta.",
    "alts": [
      "Luana não está proibida de exercer a advocacia, pois é empregada de instituição privada, inexistindo impedimentos ou incompatibilidades.",
      "Bruno, como os servidores públicos, apenas é impedido de exercer a advocacia contra a Fazenda Pública que o remunera.",
      "Os três graduados, Luana, Leonardo e Bruno, exercem funções incompatíveis com a advocacia, sendo determinada a proibição total de exercício das atividades privativas de advogado.",
      "Leonardo é impedido de exercer a advocacia apenas contra ou em favor de pessoas jurídicas de direito público, empresas públicas, sociedades de economia mista, fundações públicas, entidades paraestatais ou empresas concessionárias ou permissionárias de serviço público."
    ],
    "certa": 2,
    "porque": "Gerência de instituição financeira, chefia do Poder Executivo municipal e atividade policial são incompatíveis com a advocacia, com proibição total do exercício das atividades privativas de advogado (EAOAB · Art. 28).",
    "origem": "real",
    "fonte": "FGV · OAB 19º Exame · Questão 4"
  },
  {
    "id": "real-fgv-oab19-q5",
    "leiId": "estatuto-advocacia",
    "numero": "26",
    "ref": "EAOAB · Art. 26",
    "area": "Processo",
    "q": "Daniel contratou a advogada Beatriz para ajuizar ação em face de seu vizinho Théo, buscando o ressarcimento de danos causados em razão de uma obra indevida no condomínio. No curso do processo, Beatriz substabeleceu o mandato a Ana, com reserva de poderes. Sentenciado o feito e julgado procedente o pedido de Daniel, o juiz condenou Théo ao pagamento de honorários sucumbenciais. Com base na hipótese apresentada, assinale a afirmativa correta.",
    "alts": [
      "Ana poderá promover a execução dos honorários sucumbenciais nos mesmos autos judiciais, se assim lhe convier, independentemente da intervenção de Beatriz.",
      "Ana e Beatriz poderão promover a execução dos honorários sucumbenciais, isoladamente ou em conjunto, mas devem fazê-lo em processo autônomo.",
      "Ana poderá promover a execução dos honorários sucumbenciais nos mesmos autos, se assim lhe convier, mas dependerá da intervenção de Beatriz.",
      "Ana não terá direito ao recebimento de honorários sucumbenciais, cabendo-lhe executar Beatriz pelos valores que lhe sejam devidos, caso não haja o adimplemento voluntário."
    ],
    "certa": 2,
    "porque": "Advogada substabelecida com reserva de poderes não pode cobrar honorários de sucumbência sem a intervenção da advogada que lhe conferiu o substabelecimento, ainda que a execução seja nos mesmos autos (EAOAB · Art. 26).",
    "origem": "real",
    "fonte": "FGV · OAB 19º Exame · Questão 5"
  },
  {
    "id": "real-fgv-oab19-q6",
    "leiId": "estatuto-advocacia",
    "numero": "10",
    "ref": "EAOAB · Art. 10",
    "area": "Processo",
    "q": "Victor nasceu no Estado do Rio de Janeiro e formou-se em Direito no Estado de São Paulo. Posteriormente, passou a residir, e pretende atuar profissionalmente como advogado, em Fortaleza, Ceará. Porém, em razão de seus contatos no Rio de Janeiro, foi convidado a intervir também em feitos judiciais em favor de clientes nesse Estado, cabendo-lhe patrocinar seis causas no ano de 2015. Diante do exposto, assinale a opção correta.",
    "alts": [
      "A inscrição principal de Victor deve ser realizada no Conselho Seccional de São Paulo, já que a inscrição principal do advogado é feita no Conselho Seccional em cujo território se localize seu curso jurídico. Além da principal, Victor terá a faculdade de promover sua inscrição suplementar nos Conselhos Seccionais do Ceará e do Rio de Janeiro, onde pretende exercer a profissão.",
      "A inscrição principal de Victor deve ser realizada no Conselho Seccional do Rio de Janeiro, pois o Estatuto da OAB determina que esta seja promovida no Conselho Seccional em cujo território o advogado exercer intervenção judicial que exceda três causas por ano. Além da principal, Victor poderá promover sua inscrição suplementar nos Conselhos Seccionais do Ceará e de São Paulo.",
      "A inscrição principal de Victor deve ser realizada no Conselho Seccional do Ceará. Isso porque a inscrição principal do advogado deve ser feita no Conselho Seccional em cujo território pretende estabelecer o seu domicílio profissional. A promoção de inscrição suplementar no Conselho Seccional do Rio de Janeiro será facultativa, pois as intervenções judiciais pontuais, como as causas em que Victor atuará, não configuram habitualidade no exercício da profissão.",
      "A inscrição principal de Victor deve ser realizada no Conselho Seccional do Ceará. Afinal, a inscrição principal do advogado deve ser feita no Conselho Seccional em cujo território ele pretende estabelecer o seu domicílio profissional. Além da principal, Victor deverá promover a inscrição suplementar no Conselho Seccional do Rio de Janeiro, já que esta é exigida diante de intervenção judicial que exceda cinco causas por ano."
    ],
    "certa": 3,
    "porque": "A inscrição principal é a do domicílio profissional, no Ceará, e a suplementar no Rio de Janeiro é exigida porque a intervenção judicial excede cinco causas por ano (EAOAB · Art. 10).",
    "origem": "real",
    "fonte": "FGV · OAB 19º Exame · Questão 6"
  },
  {
    "id": "real-fgv-oab19-q7",
    "leiId": "estatuto-advocacia",
    "numero": "63",
    "ref": "EAOAB · Art. 63",
    "area": "Processo",
    "q": "Os jovens Rodrigo, 30 anos, e Bibiana, 35 anos, devidamente inscritos em certa seccional da OAB, desejam candidatar-se, pela primeira vez, a cargos de diretoria do Conselho Seccional respectivo. Rodrigo está regularmente inscrito na referida seccional da OAB há seis anos, sendo dois anos como estagiário. Bibiana, por sua vez, exerceu regularmente a profissão por três anos, após a conclusão do curso de Direito. Contudo, afastou-se por dois anos e retornou à advocacia há um ano. Ambos não exercem funções incompatíveis com a advocacia, ou cargos exoneráveis ad nutum. Tampouco integram listas para provimento de cargos em tribunais ou ostentam condenação por infração disciplinar. Bibiana e Rodrigo estão em dia com suas anuidades. Considerando a situação narrada, assinale a afirmativa correta.",
    "alts": [
      "Apenas Bibiana preenche as condições de elegibilidade para os cargos.",
      "Apenas Rodrigo preenche as condições de elegibilidade para os cargos.",
      "Bibiana e Rodrigo preenchem as condições de elegibilidade para os cargos.",
      "Nenhum dos dois advogados preenche as condições de elegibilidade para os cargos."
    ],
    "certa": 3,
    "porque": "Cargo de diretoria do Conselho Seccional exige mais de cinco anos de efetivo exercício da profissão; Rodrigo tem quatro anos como advogado, pois dois foram como estagiário, e Bibiana tem quatro, logo nenhum preenche a condição (EAOAB · Art. 63).",
    "origem": "real",
    "fonte": "FGV · OAB 19º Exame · Questão 7"
  },
  {
    "id": "real-fgv-oab19-q8",
    "leiId": "estatuto-advocacia",
    "numero": "34",
    "ref": "EAOAB · Art. 34",
    "area": "Processo",
    "q": "Os advogados Ivan e Dimitri foram nomeados, por determinado magistrado, para prestarem assistência jurídica a certo jurisdicionado, em razão da impossibilidade da Defensoria Pública. As questões jurídicas debatidas no processo relacionavam-se à interpretação dada a um dispositivo legal. Ivan recusou-se ao patrocínio da causa, alegando que a norma discutida também lhe é aplicável, não sendo, por isso, possível que ele sustente em juízo a interpretação legal benéfica à parte assistida e prejudicial aos seus próprios interesses. Dimitri também se recusou ao patrocínio, pois já defendeu interpretação diversa da mesma norma em outro processo. Sobre a hipótese apresentada, é correto afirmar que",
    "alts": [
      "Ivan e Dimitri cometeram infração disciplinar, pois é vedado ao advogado recusar-se a prestar assistência jurídica, sem justo motivo, quando nomeado em virtude de impossibilidade da Defensoria Pública.",
      "apenas Dimitri cometeu infração disciplinar, pois não se configura legítima a recusa por ele apresentada ao patrocínio da causa, sendo vedado ao advogado, sem justo motivo, recusar-se a prestar assistência jurídica, quando nomeado em virtude de impossibilidade da Defensoria Pública.",
      "apenas Ivan cometeu infração disciplinar, pois não se configura legítima a recusa por ele apresentada ao patrocínio da causa, sendo vedado ao advogado, sem justo motivo, recusar-se a prestar assistência jurídica, quando nomeado.",
      "nenhum dos advogados cometeu infração disciplinar, pois se afiguram legítimas as recusas apresentadas ao patrocínio da causa."
    ],
    "certa": 3,
    "porque": "Recusar assistência jurídica nomeada só é infração disciplinar sem justo motivo; o conflito com o próprio interesse e a defesa anterior de interpretação diversa são justos motivos, sem infração de nenhum dos dois (EAOAB · Art. 34).",
    "origem": "real",
    "fonte": "FGV · OAB 19º Exame · Questão 8"
  },
  {
    "id": "real-fgv-oab19-q10",
    "leiId": "estatuto-advocacia",
    "numero": "66",
    "ref": "EAOAB · Art. 66",
    "area": "Processo",
    "q": "Carlos integrou a chapa de candidatos ao Conselho Seccional que obteve a maioria dos votos válidos e tomou posse em 1º de janeiro do ano seguinte ao de sua eleição. Um ano após o início do mandato, Carlos passou a ocupar um cargo de direção no Conselho de Administração de uma empresa, controlada pela Administração Pública, sediada em outro estado da Federação. Nesse caso, de acordo com o Estatuto da OAB, assinale a afirmativa correta.",
    "alts": [
      "Não se extingue o mandato de Carlos, pois a ocupação de cargo de direção em empresa controlada pela Administração Pública, em estado da Federação distinto do abrangido pelo Conselho Seccional, não configura incompatibilidade a ensejar o cancelamento de sua inscrição.",
      "Extingue-se automaticamente o mandato de Carlos, pois a ocupação de cargo de direção em empresa controlada pela Administração Pública, em qualquer circunstância, configura incompatibilidade a ensejar o cancelamento de sua inscrição.",
      "Extingue-se o mandato de Carlos mediante deliberação de dois terços dos membros do Conselho Seccional, pois a ocupação de cargo de direção em empresa controlada pela Administração Pública pode configurar incompatibilidade a ensejar o cancelamento de sua inscrição.",
      "Não se extingue o mandato de Carlos, pois a ocupação de cargo de direção em empresa controlada pela Administração Pública, em qualquer circunstância, não configura incompatibilidade a ensejar o cancelamento de sua inscrição."
    ],
    "certa": 1,
    "porque": "Cargo de direção em empresa controlada pela Administração Pública é incompatível com a advocacia e o cancelamento da inscrição extingue automaticamente o mandato (EAOAB · Art. 66).",
    "origem": "real",
    "fonte": "FGV · OAB 19º Exame · Questão 10"
  },
  {
    "id": "real-fgv-oab19-q13",
    "leiId": "constituicao-federal",
    "numero": "14",
    "ref": "CF/88 · Art. 14",
    "area": "Constitucional",
    "q": "André, jovem de 25 anos, é Vereador pelo Município M, do Estado E. Portanto, com domicílio eleitoral nesse Estado. Suas perspectivas políticas se alteram quando, ao liderar um grande movimento de combate à corrupção, o seu nome ganha notoriedade em âmbito nacional. A partir de então, passa a receber inúmeras propostas para concorrer a diversos cargos eletivos, advindas, inclusive, de outros Estados da Federação, a exemplo do Estado X. Nessas condições, seduzido pelas propostas, analisa algumas possibilidades. De acordo com a Constituição Federal, assinale a opção que indica o cargo eletivo ao qual André pode concorrer.",
    "alts": [
      "Deputado Estadual pelo Estado X.",
      "Deputado Federal pelo Estado E.",
      "Senador da República pelo Estado E.",
      "Governador pelo Estado E."
    ],
    "certa": 1,
    "porque": "Aos 25 anos e com domicílio eleitoral no Estado E, André pode concorrer a Deputado Federal por esse Estado; Senador e Governador exigem 30 anos e Deputado Estadual pelo Estado X exigiria domicílio eleitoral na circunscrição (CF/88 · Art. 14).",
    "origem": "real",
    "fonte": "FGV · OAB 19º Exame · Questão 13"
  },
  {
    "id": "real-fgv-oab19-q14",
    "leiId": "constituicao-federal",
    "numero": "103-A",
    "ref": "CF/88 · Art. 103-A",
    "area": "Constitucional",
    "q": "O instituto da súmula vinculante aos poucos vai tendo suas características cristalizadas a partir da interpretação dos seus contornos constitucionais pela jurisprudência do Supremo Tribunal Federal. Considerando a importância assumida pelo instituto, determinada associação de classe procura seu advogado e solicita esclarecimentos a respeito dos legitimados a requerer a edição da súmula vinculante, dos seus efeitos e do órgão que pode editá-la. Com base no fragmento acima, assinale a opção que se apresenta em consonância com os delineamentos desse instituto.",
    "alts": [
      "Pode ser editada pelos tribunais superiores quando houver reiteradas decisões, proferidas na sua esfera de competência, que recomendem a uniformização de entendimento junto aos órgãos jurisdicionais inferiores.",
      "Estão legitimados a propor a sua edição, exclusivamente, os legitimados para o ajuizamento da ação direta de inconstitucionalidade e da ação declaratória de constitucionalidade, estabelecidos no Art. 103 da Constituição Federal.",
      "Pode dizer respeito a qualquer situação jurídica constituída sob a égide das normas brasileiras, de natureza constitucional ou infraconstitucional, e ser especificamente direcionada à resolução de um caso concreto, nele exaurindo a sua eficácia.",
      "A vinculação sumular incide sobre a administração pública direta e indireta e os demais órgãos do Poder Judiciário, não podendo, porém, atingir o Poder Legislativo."
    ],
    "certa": 3,
    "porque": "A súmula vinculante é editada pelo STF e tem efeito vinculante sobre os demais órgãos do Poder Judiciário e a administração pública direta e indireta, sem atingir o Poder Legislativo (CF/88 · Art. 103-A).",
    "origem": "real",
    "fonte": "FGV · OAB 19º Exame · Questão 14"
  },
  {
    "id": "real-fgv-oab19-q16",
    "leiId": "constituicao-federal",
    "numero": "32",
    "ref": "CF/88 · Art. 32",
    "area": "Constitucional",
    "q": "O Governador do Distrito Federal, ao tomar conhecimento de que existe jurisprudência pacífica do Supremo Tribunal Federal a respeito da competência do Município para legislar sobre os requisitos de segurança das agências bancárias, solicita à Procuradoria Geral do Distrito Federal que se manifeste acerca da possibilidade de lei distrital tratar da matéria. Sobre a hipótese apresentada, de acordo com a Constituição Federal de 1988, assinale a afirmativa correta.",
    "alts": [
      "Haveria tal possibilidade, pois o Distrito Federal possui competências legislativas reservadas aos Estados e aos Municípios.",
      "Haveria tal possibilidade, pois a competência legislativa do Distrito Federal, como sede da União, abarca as competências legislativas da União, dos Estados e dos Municípios.",
      "Não seria possível, pois o Distrito Federal tem competências taxativamente expressas, que não podem abarcar aquelas concedidas aos Municípios.",
      "Não seria possível, pois as competências legislativas do Distrito Federal seriam apenas aquelas reservadas aos Estados-membros da União."
    ],
    "certa": 0,
    "porque": "Ao Distrito Federal são atribuídas as competências legislativas reservadas aos Estados e aos Municípios, podendo lei distrital tratar de matéria de competência municipal (CF/88 · Art. 32).",
    "origem": "real",
    "fonte": "FGV · OAB 19º Exame · Questão 16"
  },
  {
    "id": "real-fgv-oab19-q18",
    "leiId": "constituicao-federal",
    "numero": "5",
    "ref": "CF/88 · Art. 5º",
    "area": "Constitucional",
    "q": "José, internado em um hospital público para tratamento de saúde, solicita a presença de um pastor para lhe conceder assistência religiosa. O pedido, porém, é negado pela direção do hospital, sob a alegação de que, por se tratar de instituição pública, a assistência não seria possível em face da laicidade do Estado. Inconformado, José consulta um advogado. Após a análise da situação, o advogado esclarece, com correto embasamento constitucional, que",
    "alts": [
      "a negativa emanada pelo hospital foi correta, tendo em vista que a Constituição Federal de 1988, ao consagrar a laicidade do Estado brasileiro, rejeita a expressão religiosa em espaços públicos.",
      "a direção do hospital não tem razão, pois, embora a Constituição Federal de 1988 reconheça a laicidade do Estado, a assistência religiosa é um direito garantido pela mesma ordem constitucional.",
      "a correção ou incorreção da negativa da direção do hospital depende de sua consonância, ou não, com o regulamento da própria instituição, já que se está perante direito disponível.",
      "a decisão sobre a possibilidade, ou não, de haver assistência religiosa em entidades públicas de saúde depende exclusivamente de comando normativo legal, já que a temática não é de estatura constitucional."
    ],
    "certa": 1,
    "porque": "É assegurada a prestação de assistência religiosa nas entidades civis e militares de internação coletiva, e a laicidade do Estado não autoriza negar esse direito no hospital público (CF/88 · Art. 5º).",
    "origem": "real",
    "fonte": "FGV · OAB 19º Exame · Questão 18"
  },
  {
    "id": "real-fgv-oab19-q19",
    "leiId": "constituicao-federal",
    "numero": "66",
    "ref": "CF/88 · Art. 66",
    "area": "Constitucional",
    "q": "O Presidente da República tem dúvidas sobre como proceder em determinado projeto de lei que vem gerando muitas críticas na imprensa. No décimo quarto dia útil do prazo para sancionar ou vetar o referido projeto de lei, o Chefe do Executivo consulta o Advogado-Geral da União para saber os efeitos jurídicos que adviriam do transcurso do prazo de quinze dias úteis sem a adoção de nenhuma providência expressa, simplesmente permanecendo silente. De acordo com a sistemática constitucional, essa situação implicaria",
    "alts": [
      "veto total, que ainda será apreciado em sessão conjunta das casas do Congresso Nacional.",
      "sanção tácita, o que não exclui a possibilidade de o Chefe do Poder Executivo promulgar a lei.",
      "sanção tácita, o que convalida eventual vício de iniciativa, ainda que da lei decorra aumento de despesa.",
      "veto parcial, que ainda será apreciado em sessão separada, pelo plenário de cada uma das Casas do Congresso Nacional."
    ],
    "certa": 1,
    "porque": "Decorrido o prazo de quinze dias úteis sem sanção ou veto expresso, o silêncio do Presidente importa sanção tácita, sem excluir a possibilidade de ele promulgar a lei (CF/88 · Art. 66).",
    "origem": "real",
    "fonte": "FGV · OAB 19º Exame · Questão 19"
  },
  {
    "id": "real-fgv-oab19-q23",
    "leiId": "constituicao-federal",
    "numero": "5",
    "ref": "CF/88 · Art. 5º",
    "area": "Constitucional",
    "q": "Ex-dirigente de federação sul-americana de futebol, após deixar o cargo que exercia em seu país de origem, sabedor de que existe uma investigação em curso na Colômbia, opta por fixar residência no Brasil, pelo fato de ser estrangeiro casado com brasileira, com a qual tem dois filhos pequenos. Anos depois, já tendo se naturalizado brasileiro, o governo da Colômbia pede a sua extradição em razão de sentença que o condenou por crime praticado quando ocupava cargo na federação sul-americana de futebol. Essa extradição",
    "alts": [
      "não poderá ser concedida, porque o Brasil não extradita seus nacionais.",
      "não poderá ser concedida, porque o extraditando tem filhos menores sob sua dependência econômica.",
      "poderá ser concedida, porque o extraditando não é brasileiro nato.",
      "poderá ser concedida se o país de origem do extraditando tiver tratado de extradição com a França."
    ],
    "certa": 2,
    "porque": "Brasileiro naturalizado pode ser extraditado por crime comum praticado antes da naturalização, não se aplicando a vedação absoluta de extradição do brasileiro nato (CF/88 · Art. 5º).",
    "origem": "real",
    "fonte": "FGV · OAB 19º Exame · Questão 23"
  },
  {
    "id": "real-fgv-oab19-q26",
    "leiId": "constituicao-federal",
    "numero": "155",
    "ref": "CF/88 · Art. 155",
    "area": "Tributário",
    "q": "A pessoa jurídica Verdes Campos Ltda. realiza transporte de cargas entre os estados “X” e “Y” por meio de sua frota de 30 caminhões. Sobre a referida prestação de serviço de transporte, assinale a opção correta.",
    "alts": [
      "Incide o ISS, de competência dos Municípios.",
      "Não incide qualquer imposto.",
      "Incide o ICMS, de competência dos Estados.",
      "Incide o IPVA, de competência dos Estados."
    ],
    "certa": 2,
    "porque": "Prestação de serviço de transporte interestadual de cargas é fato gerador do ICMS, imposto de competência dos Estados e do Distrito Federal (CF/88 · Art. 155).",
    "origem": "real",
    "fonte": "FGV · OAB 19º Exame · Questão 26"
  },
  {
    "id": "real-fgv-oab19-q27",
    "leiId": "ctn",
    "numero": "186",
    "ref": "CTN · Art. 186",
    "area": "Tributário",
    "q": "A falência da sociedade XYZ Ltda. foi decretada em 5/6/2014. Nessa data, a pessoa jurídica já possuía dois imóveis hipotecados para garantia de dívidas diversas. A União tem créditos tributários a receber da sociedade, inscritos em dívida ativa em abril de 2013. Baseado nos fatos narrados, assinale a afirmativa correta.",
    "alts": [
      "A União tem direito de preferência sobre todo e qualquer credor, porque o crédito tributário foi inscrito em dívida ativa antes da decretação da falência.",
      "A União tem direito de preferência sobre os credores com garantia real, pois o crédito tributário prefere a qualquer outro, seja qual for sua natureza ou o tempo de sua constituição.",
      "A União tem de respeitar a preferência dos credores hipotecários, no limite do valor dos bens gravados.",
      "A União tem de respeitar a preferência dos credores hipotecários, no limite do valor das dívidas garantidas pelas hipotecas."
    ],
    "certa": 2,
    "porque": "Na falência, o crédito tributário não prefere aos créditos com garantia real, no limite do valor do bem gravado, devendo a União respeitar a preferência dos credores hipotecários nesse limite (CTN · Art. 186).",
    "origem": "real",
    "fonte": "FGV · OAB 19º Exame · Questão 27"
  },
  {
    "id": "real-fgv-oab19-q28",
    "leiId": "constituicao-federal",
    "numero": "154",
    "ref": "CF/88 · Art. 154",
    "area": "Tributário",
    "q": "O Estado X, visando aumentar a sua arrecadação, instituiu novo imposto, não previsto na Constituição Federal. Sobre a hipótese, assinale a afirmativa correta.",
    "alts": [
      "O Estado X pode instituir imposto, mediante lei complementar, desde que previsto na Constituição Estadual.",
      "Para exercer a competência residual do Estado X, é necessária lei de iniciativa do Governador do Estado.",
      "O Estado X não pode instituir o imposto novo, tendo em vista que a competência residual para a instituição de novos impostos é somente da União.",
      "É vedada à União, aos Estados, ao Distrito Federal e aos Municípios, a instituição de impostos não previstos na Constituição Federal."
    ],
    "certa": 2,
    "porque": "A competência residual para instituir, mediante lei complementar, impostos não previstos na Constituição é somente da União, não podendo o Estado criar imposto novo (CF/88 · Art. 154).",
    "origem": "real",
    "fonte": "FGV · OAB 19º Exame · Questão 28"
  },
  {
    "id": "real-fgv-oab19-q32",
    "leiId": "constituicao-federal",
    "numero": "49",
    "ref": "CF/88 · Art. 49",
    "area": "Administrativo",
    "q": "A pretexto de regulamentar a Lei nº 8.987/1995, que dispõe sobre a concessão e a permissão de serviços públicos, o Presidente da República editou o Decreto XYZ, que estabelece diversas hipóteses de gratuidade para os serviços de transporte de passageiros. A respeito da possibilidade de controle do Decreto XYZ, expedido pelo chefe do Poder Executivo, assinale a afirmativa correta.",
    "alts": [
      "Como ato de natureza essencialmente política, o Decreto XYZ não está sujeito a qualquer forma de controle.",
      "Como ato discricionário, o Decreto XYZ não está sujeito a qualquer forma de controle.",
      "Como ato normativo infralegal, o Decreto XYZ está sujeito apenas ao controle pelo Poder Judiciário.",
      "Como ato normativo infralegal, o Decreto XYZ sujeita-se ao controle judicial e ao controle legislativo."
    ],
    "certa": 3,
    "porque": "Decreto regulamentar que exorbita do poder regulamentar sujeita-se ao controle judicial e ao controle legislativo, cabendo ao Congresso Nacional sustar os atos normativos do Poder Executivo que exorbitem desse poder (CF/88 · Art. 49).",
    "origem": "real",
    "fonte": "FGV · OAB 19º Exame · Questão 32"
  },
  {
    "id": "real-fgv-oab19-q33",
    "leiId": "constituicao-federal",
    "numero": "37",
    "ref": "CF/88 · Art. 37",
    "area": "Administrativo",
    "q": "Um paciente de um hospital psiquiátrico estadual conseguiu fugir da instituição em que estava internado, ao aproveitar um momento em que os servidores de plantão largaram seus postos para acompanhar um jogo de futebol na televisão. Na fuga, ao pular de um viaduto próximo ao hospital, sofreu uma queda e, em razão dos ferimentos, veio a falecer. Nesse caso,",
    "alts": [
      "o Estado não responde pela morte do paciente, uma vez que não configurado o nexo de causalidade entre a ação ou omissão estatal e o dano.",
      "o Estado responde de forma subjetiva, uma vez que não configurado o nexo de causalidade entre a ação ou omissão estatal e o dano.",
      "o Estado não responde pela morte do paciente, mas, caso comprovada a negligência dos servidores, estes respondem de forma subjetiva.",
      "o Estado responde pela morte do paciente, garantido o direito de regresso contra os servidores no caso de dolo ou culpa."
    ],
    "certa": 3,
    "porque": "A pessoa jurídica de direito público responde pelos danos que seus agentes causarem a terceiros, assegurado o direito de regresso contra o responsável nos casos de dolo ou culpa (CF/88 · Art. 37).",
    "origem": "real",
    "fonte": "FGV · OAB 19º Exame · Questão 33"
  },
  {
    "id": "real-fgv-oab19-q35",
    "leiId": "constituicao-federal",
    "numero": "225",
    "ref": "CF/88 · Art. 225",
    "area": "Administrativo",
    "q": "Pedro, em visita a determinado Município do interior do Estado do Rio de Janeiro, decide pichar e deteriorar a fachada de uma Igreja local tombada, por seu valor histórico e cultural, pelo Instituto Estadual do Patrimônio Histórico-Cultural – INEPAC, autarquia estadual. Considerando o caso em tela, assinale a afirmativa correta.",
    "alts": [
      "Pedro será responsabilizado apenas administrativamente, com pena de multa, uma vez que os bens integrantes do patrimônio cultural brasileiro não se sujeitam, para fins de tutela, ao regime de responsabilidade civil ambiental, que trata somente do meio ambiente natural.",
      "Pedro será responsabilizado administrativa e penalmente, não podendo ser responsabilizado civilmente, pois o dano, além de não poder ser considerado de natureza ambiental, não pode ser objeto de simultânea recuperação e indenização.",
      "Pedro, por ter causado danos ao meio ambiente cultural, poderá ser responsabilizado administrativa, penal e civilmente, sendo admissível o manejo de ação civil pública pelo Ministério Público, demandando a condenação em dinheiro e o cumprimento de obrigação de fazer.",
      "Pedro, além de responder administrativa e penalmente, será solidariamente responsável com o INEPAC pela recuperação e indenização do dano, sendo certo que ambos responderão de forma subjetiva, havendo necessidade de inequívoca demonstração de dolo ou culpa por parte de Pedro e dos servidores públicos responsáveis."
    ],
    "certa": 2,
    "porque": "Dano ao meio ambiente, inclusive o cultural, sujeita o infrator a sanções penais e administrativas e à obrigação de reparar os danos, sendo cabível ação civil pública com condenação em dinheiro e obrigação de fazer (CF/88 · Art. 225).",
    "origem": "real",
    "fonte": "FGV · OAB 19º Exame · Questão 35"
  },
  {
    "id": "real-fgv-oab19-q37",
    "leiId": "codigo-civil",
    "numero": "252",
    "ref": "CC · Art. 252",
    "area": "Civil",
    "q": "No dia 2 de agosto de 2014, Teresa celebrou contrato de compra e venda com Carla, com quem se obrigou a entregar 50 computadores ou 50 impressoras, no dia 20 de setembro de 2015. O contrato foi silente sobre quem deveria realizar a escolha do bem a ser entregue. Sobre os fatos narrados, assinale a afirmativa correta.",
    "alts": [
      "Trata-se de obrigação facultativa, uma vez que Carla tem a faculdade de escolher qual das prestações entregará a Teresa.",
      "Como se trata de obrigação alternativa, Teresa pode se liberar da obrigação entregando 50 computadores ou 50 impressoras, à sua escolha, uma vez que o contrato não atribuiu a escolha ao credor.",
      "Se a escolha da prestação a ser entregue cabe a Teresa, ela poderá optar por entregar a Carla 25 computadores e 25 impressoras.",
      "Se, por culpa de Teresa, não se puder cumprir nenhuma das prestações, não competindo a Carla a escolha, ficará aquela obrigada a pagar somente os lucros cessantes."
    ],
    "certa": 1,
    "porque": "Nas obrigações alternativas, a escolha da prestação cabe ao devedor se outra coisa não se estipulou, podendo Teresa liberar-se entregando os computadores ou as impressoras (CC · Art. 252).",
    "origem": "real",
    "fonte": "FGV · OAB 19º Exame · Questão 37"
  },
  {
    "id": "real-fgv-oab19-q38",
    "leiId": "codigo-civil",
    "numero": "1879",
    "ref": "CC · Art. 1.879",
    "area": "Civil",
    "q": "Os pais de Raimundo já haviam falecido e, como ele não tinha filhos, seu sobrinho Otávio era seu único parente vivo. Seu melhor amigo era Alfredo. Em um determinado dia, Raimundo resolveu fazer sozinho uma trilha perigosa pela Floresta dos Urucuns e, ao se perder na mata, acidentou-se gravemente. Ao perceber que podia morrer, redigiu em um papel, datado e assinado por ele, declarando a circunstância excepcional em que se encontrava e que gostaria de deixar toda a sua fortuna para Alfredo. Em razão do acidente, Raimundo veio a falecer, sendo encontrado pelas equipes de resgate quatro dias depois do óbito. Ao seu lado, estava o papel com sua última declaração escrita em vida, que foi recolhido pela equipe de resgate e entregue à Polícia. Ao saber do ocorrido, Otávio consulta seu advogado para saber se a declaração escrita por Raimundo tinha validade. Com base na hipótese narrada, assinale a afirmativa correta.",
    "alts": [
      "O testamento deixado por Raimundo não tem validade em virtude da ausência das formalidades legais para o ato de última vontade, em especial a presença de testemunhas.",
      "O testamento deixado por Raimundo tem validade, mas suas disposições terão que ser reduzidas em 50%, pelo fato de Otávio ser herdeiro de Raimundo.",
      "O testamento deixado por Raimundo poderá ser confirmado, a critério do juiz, uma vez que a lei admite o testamento particular sem a presença de testemunhas quando o testador estiver em circunstâncias excepcionais.",
      "O testamento deixado por Raimundo não tem validade porque a lei só admite o testamento público, lavrado na presença de um tabelião."
    ],
    "certa": 2,
    "porque": "Em circunstâncias excepcionais declaradas na cédula, o testamento particular de próprio punho e assinado pelo testador, sem testemunhas, poderá ser confirmado a critério do juiz (CC · Art. 1.879).",
    "origem": "real",
    "fonte": "FGV · OAB 19º Exame · Questão 38"
  },
  {
    "id": "real-fgv-oab19-q39",
    "leiId": "codigo-civil",
    "numero": "1610",
    "ref": "CC · Art. 1.610",
    "area": "Civil",
    "q": "Júlio, casado com Isabela durante 23 anos, com quem teve 3 filhos, durante audiência realizada em ação de divórcio cumulada com partilha de bens proposta por Isabela, reconhece, perante o Juízo de Família, um filho havido de relacionamento extraconjugal. Posteriormente, arrependido, Júlio deseja revogar tal reconhecimento. Sobre os fatos narrados, assinale a afirmativa correta.",
    "alts": [
      "O reconhecimento de filho só é válido se for realizado por escritura pública ou testamento.",
      "O reconhecimento de filho realizado por Júlio perante o Juízo de Família é ato irrevogável.",
      "O reconhecimento de filho em Juízo só tem validade em ação própria com essa finalidade.",
      "Júlio só poderia revogar o ato se este tivesse sido realizado por testamento."
    ],
    "certa": 1,
    "porque": "O reconhecimento de filho é irrevogável, ainda que feito perante o Juízo de Família em ação de divórcio (CC · Art. 1.610).",
    "origem": "real",
    "fonte": "FGV · OAB 19º Exame · Questão 39"
  },
  {
    "id": "real-fgv-oab19-q40",
    "leiId": "codigo-civil",
    "numero": "156",
    "ref": "CC · Art. 156",
    "area": "Civil",
    "q": "Juliana foi avisada que seu filho Marcos sofreu um terrível acidente de carro em uma cidade com poucos recursos no interior do Ceará e que ele está correndo risco de morte devido a um grave traumatismo craniano. Diante dessa notícia, Juliana celebra um contrato de prestação de serviços médicos em valores exorbitantes, muito superiores aos praticados habitualmente, para que a única equipe de médicos especializados da cidade assuma o tratamento de seu filho. Tendo em vista a hipótese apresentada, assinale a afirmativa correta.",
    "alts": [
      "O negócio jurídico pode ser anulado por vício de consentimento denominado estado de perigo, no prazo prescricional de quatro anos, a contar da data da celebração do contrato.",
      "O negócio jurídico celebrado por Juliana é nulo, por vício resultante de dolo, tendo em vista o fato de que a equipe médica tinha ciência da situação de Marcos e se valeu de tal condição para fixar honorários em valores excessivos.",
      "O contrato de prestação de serviços médicos é anulável por vício resultante de estado de perigo, no prazo decadencial de quatro anos, contados da data da celebração do contrato.",
      "O contrato celebrado por Juliana é nulo, por vício resultante de lesão, e por tal razão não será suscetível de confirmação e nem convalescerá pelo decurso do tempo."
    ],
    "certa": 2,
    "porque": "Premida pela necessidade de salvar o filho de grave dano, Juliana assumiu obrigação excessivamente onerosa, configurando estado de perigo e anulabilidade no prazo decadencial de quatro anos (CC · Art. 156).",
    "origem": "real",
    "fonte": "FGV · OAB 19º Exame · Questão 40"
  },
  {
    "id": "real-fgv-oab19-q41",
    "leiId": "codigo-civil",
    "numero": "884",
    "ref": "CC · Art. 884",
    "area": "Civil",
    "q": "Joaquim celebrou, por instrumento particular, contrato de mútuo com Ronaldo, pelo qual lhe emprestou R$ 50.000,00 (cinquenta mil reais), a serem pagos 30 dias depois. No dia do vencimento do empréstimo, Ronaldo não adimpliu a prestação. O tempo passou, Joaquim se manteve inerte, e a dívida prescreveu. Inconformado, Joaquim pretende ajuizar ação de enriquecimento sem causa contra Ronaldo. Sobre os fatos narrados, assinale a afirmativa correta.",
    "alts": [
      "A ação de enriquecimento sem causa é cabível, uma vez que Ronaldo se enriqueceu indevidamente à custa de Joaquim.",
      "Como a ação de enriquecimento sem causa é subsidiária, é cabível seu ajuizamento por não haver, na hipótese, outro meio de recuperar o empréstimo concedido.",
      "Não cabe o ajuizamento da ação de enriquecimento sem causa, pois há título jurídico a justificar o enriquecimento de Ronaldo.",
      "A pretensão de ressarcimento do enriquecimento sem causa prescreve simultaneamente à pretensão relativa à cobrança do valor mutuado."
    ],
    "certa": 2,
    "porque": "Só há restituição por enriquecimento sem justa causa; o contrato de mútuo é título jurídico que justifica o recebimento, e a prescrição da cobrança não autoriza a ação de enriquecimento sem causa (CC · Art. 884).",
    "origem": "real",
    "fonte": "FGV · OAB 19º Exame · Questão 41"
  },
  {
    "id": "real-fgv-oab19-q42",
    "leiId": "codigo-civil",
    "numero": "239",
    "ref": "CC · Art. 239",
    "area": "Civil",
    "q": "A peça Liberdade, do famoso escultor Lúcio, foi vendida para a Galeria da Vinci pela importância de R$ 100.000,00 (cem mil reais). Ele se comprometeu a entregar a obra dez dias após o recebimento da quantia estabelecida, que foi paga à vista. A galeria organizou, então, uma grande exposição, na qual a principal atração seria a escultura Liberdade. No dia ajustado, quando dirigia seu carro para fazer a entrega, Lúcio avançou o sinal, colidiu com outro veículo, e a obra foi completamente destruída. O anúncio pela galeria de que a peça não seria mais exposta fez com que diversas pessoas exercessem o direito de restituição dos valores pagos a título de ingresso. Sobre os fatos narrados, assinale a afirmativa correta.",
    "alts": [
      "Lúcio deverá entregar outra obra de seu acervo à escolha da Galeria da Vinci, em substituição à escultura Liberdade.",
      "A Galeria da Vinci poderá cobrar de Lúcio o equivalente pecuniário da escultura Liberdade mais o prejuízo decorrente da devolução do valor dos ingressos relativos à exposição.",
      "Por se tratar de obrigação de fazer infungível, a Galeria da Vinci não poderá mandar executar a prestação às expensas de Lúcio, restando-lhe pleitear perdas e danos.",
      "Com o pagamento do preço, transferiu-se a propriedade da escultura para a Galeria da Vinci, razão pela qual ela deve suportar o prejuízo pela perda do bem."
    ],
    "certa": 1,
    "porque": "Perdendo-se a coisa certa por culpa do devedor, ele responde pelo equivalente pecuniário mais perdas e danos, incluído o prejuízo com a devolução dos ingressos (CC · Art. 239).",
    "origem": "real",
    "fonte": "FGV · OAB 19º Exame · Questão 42"
  },
  {
    "id": "real-fgv-oab19-q43",
    "leiId": "codigo-civil",
    "numero": "63",
    "ref": "CC · Art. 63",
    "area": "Civil",
    "q": "Júlia, casada com José sob o regime da comunhão universal de bens e mãe de dois filhos, Ana e João, fez testamento no qual destinava metade da parte disponível de seus bens à constituição de uma fundação de amparo a mulheres vítimas de violência obstétrica. Aberta a sucessão, verificou-se que os bens destinados à constituição da fundação eram insuficientes para cumprir a finalidade pretendida por Júlia, que, por sua vez, nada estipulou em seu testamento caso se apresentasse a hipótese de insuficiência de bens. Diante da situação narrada, assinale a afirmativa correta.",
    "alts": [
      "A disposição testamentária será nula e os bens serão distribuídos integralmente entre Ana e João.",
      "O testamento será nulo e os bens serão integralmente divididos entre José, Ana e João.",
      "Os bens de Júlia serão incorporados à outra fundação que tenha propósito igual ou semelhante ao amparo de mulheres vítimas de violência obstétrica.",
      "Os bens destinados serão incorporados à outra fundação determinada pelos herdeiros necessários de Júlia, após a aprovação do Ministério Público."
    ],
    "certa": 2,
    "porque": "Sendo os bens insuficientes para constituir a fundação e nada dispondo a instituidora em contrário, eles são incorporados a outra fundação que se proponha a fim igual ou semelhante (CC · Art. 63).",
    "origem": "real",
    "fonte": "FGV · OAB 19º Exame · Questão 43"
  },
  {
    "id": "real-fgv-oab19-q44",
    "leiId": "eca",
    "numero": "244-B",
    "ref": "ECA · Art. 244-B",
    "area": "Infância",
    "q": "O adolescente F, 16 anos, filho de Pedro, foi surpreendido por seu pai enquanto falava pela internet com Fábio, 30 anos, que o induzia à prática de ato tipificado como infração penal. Pedro informou imediatamente o ocorrido à autoridade policial, que instaurou a persecução penal cabível. No caso narrado, ao induzir o adolescente F à prática de ato tipificado como infração penal, a conduta de Fábio",
    "alts": [
      "configura crime nos termos do ECA, ainda que realizada por meio eletrônico e que não venha a ser provada a corrupção do adolescente, por se tratar de delito formal.",
      "não configura crime nos termos do ECA, pois a mera indução sem a prática do ato pelo adolescente configura infração administrativa, já que se trata de delito material.",
      "configura infração penal, tipificada na Lei de Contravenções Penais, mas a materialidade do crime com a prova da corrupção do adolescente é imprescindível à condenação do réu em observância ao princípio do favor rei.",
      "não configura crime nos termos estabelecidos pelo ECA, posto que inexiste tipificação se o ato for praticado por meio eletrônico, não havendo de se aplicar analogia em malam partem."
    ],
    "certa": 0,
    "porque": "Corromper ou facilitar a corrupção de menor de 18 anos é crime formal, ainda que por meio eletrônico e independentemente da prova da efetiva corrupção do adolescente (ECA · Art. 244-B).",
    "origem": "real",
    "fonte": "FGV · OAB 19º Exame · Questão 44"
  },
  {
    "id": "real-fgv-oab19-q45",
    "leiId": "codigo-civil",
    "numero": "4",
    "ref": "CC · Art. 4º",
    "area": "Infância",
    "q": "Marcelo, com 17 anos, e seu irmão Caio, com 20 anos de idade, permanecem sozinhos na casa da família, enquanto os pais viajam por 30 dias em férias no exterior. Durante tal período, Marcelo, que acabou de terminar o ensino médio, recebe uma excelente proposta de trabalho. Ao comparecer à empresa para assinar o contrato de trabalho, Marcelo é impedido pela falta de um responsável. Marcelo, então, procura orientação de um advogado. Assinale a opção que apresenta a ação que deverá ser ajuizada, de acordo com o Estatuto da Criança e do Adolescente, para que o adolescente não perca a oportunidade de emprego.",
    "alts": [
      "Marcelo deve ingressar com ação de emancipação, com pedido de antecipação de tutela.",
      "Caio deve ingressar com ação de guarda de Marcelo, requerendo a sua guarda provisória.",
      "Caio deve ingressar com ação, objetivando o direito de assistir Marcelo para a prática do ato.",
      "Caio deve ingressar com ação de tutela de Marcelo, com pedido liminar."
    ],
    "certa": 2,
    "porque": "Aos 17 anos, Marcelo é relativamente incapaz e deve ser assistido na prática do ato; a ausência temporária dos pais não é caso de guarda, tutela ou emancipação, cabendo ao irmão maior pedir o direito de assisti-lo (CC · Art. 4º).",
    "origem": "real",
    "fonte": "FGV · OAB 19º Exame · Questão 45"
  },
  {
    "id": "real-fgv-oab19-q46",
    "leiId": "estatuto-idoso",
    "numero": "15",
    "ref": "Lei 10.741/2003 · Art. 15",
    "area": "Consumidor",
    "q": "Amadeu, aposentado, aderiu ao plano de saúde coletivo ofertado pelo sindicato ao qual esteve vinculado por força de sua atividade laborativa por mais de 30 anos. Ao completar 60 anos, o valor da mensalidade sofreu aumento significativo (cerca de 400%), o que foi questionado por Amadeu, a quem os funcionários do sindicato explicaram que o aumento decorreu da mudança de faixa etária do aposentado. A respeito do tema, assinale a afirmativa correta.",
    "alts": [
      "O aumento do preço é abusivo e a norma consumerista deve ser aplicada ao caso, mesmo em se tratando de plano de saúde coletivo e, principalmente, que envolva interessado com amparo legal no Estatuto do Idoso.",
      "O aumento do preço é legítimo, tendo em vista que o idoso faz maior uso dos serviços cobertos e o equilíbrio contratual exige que não haja onerosidade excessiva para qualquer das partes, não se aplicando o CDC à hipótese, por se tratar de contrato de plano de saúde coletivo envolvendo pessoas idosas.",
      "O aumento do valor da mensalidade é legítimo, uma vez que a majoração de preço é natural e periodicamente aplicada aos contratos de trato continuado, motivo pelo qual o CDC autoriza que o critério faixa etária sirva como parâmetro para os reajustes econômicos.",
      "O aumento do preço é abusivo, mas o microssistema consumerista não deve ser utilizado na hipótese, sob pena de incorrer em colisão de normas, uma vez que o Estatuto do Idoso estabelece a disciplina aplicável às relações jurídicas que envolvam pessoa idosa."
    ],
    "certa": 0,
    "porque": "É vedada a discriminação da pessoa idosa nos planos de saúde pela cobrança de valores diferenciados em razão da idade, sendo abusivo o aumento por mudança de faixa etária, com aplicação da norma consumerista mesmo em plano coletivo (Lei 10.741/2003 · Art. 15).",
    "origem": "real",
    "fonte": "FGV · OAB 19º Exame · Questão 46"
  },
  {
    "id": "real-fgv-oab19-q47",
    "leiId": "cdc",
    "numero": "19",
    "ref": "CDC · Art. 19",
    "area": "Consumidor",
    "q": "Antônio desenvolve há mais de 40 anos atividade de comércio no ramo de hortifrúti. Seus clientes chegam cedo para adquirir verduras frescas entregues pelos produtores rurais da região. Antônio também vende no varejo, com pesagem na hora, grãos e cereais adquiridos em sacas de 30 quilos, de uma marca muito conhecida e respeitada no mercado. Determinado dia, a cliente Maria desconfiou da pesagem e fez a conferência na sua balança caseira, que apontou suposta divergência de peso. Procedeu com a imediata denúncia junto ao Órgão Oficial de Fiscalização, que confirmou que o instrumento de medição do comerciante estava com problemas de calibragem e que não estava aferido segundo padrões oficiais, gerando prejuízo aos consumidores. A cliente denunciante buscou ser ressarcida pelo vício de quantidade dos produtos. Com base na hipótese sugerida, assinale a afirmativa correta.",
    "alts": [
      "Trata-se de responsabilidade civil solidária, podendo Maria acionar tanto o comerciante quanto os produtores.",
      "Trata-se de responsabilidade civil subsidiária, pois o comerciante só responde se os demais fornecedores não forem identificados.",
      "Trata-se de responsabilidade civil exclusiva do comerciante, na qualidade de fornecedor imediato.",
      "Trata-se de responsabilidade civil objetiva, motivo pelo qual inexistem excludentes de responsabilidade."
    ],
    "certa": 2,
    "porque": "O fornecedor imediato é responsável pelo vício de quantidade quando faz a pesagem e o instrumento utilizado não está aferido segundo os padrões oficiais (CDC · Art. 19).",
    "origem": "real",
    "fonte": "FGV · OAB 19º Exame · Questão 47"
  },
  {
    "id": "real-fgv-oab19-q49",
    "leiId": "falencias",
    "numero": "83",
    "ref": "Lei 11.101/2005 · Art. 83",
    "area": "Empresarial",
    "q": "Eugênio de Castro é sócio e administrador designado no contrato da sociedade empresária Vale do Taquari Empreendimentos Hoteleiros Ltda. De acordo com cláusula contratual, o referido administrador faz jus à percepção de pró-labore bimestral no valor fixo de R$ 4.000,00 (quatro mil reais). Com a decretação da falência da referida sociedade, sua advogada verificou que não consta o crédito do cliente na relação de credores publicada no Diário Oficial. Assinale a opção que indica a classificação correta na habilitação de crédito a ser apresentada ao Juízo da falência.",
    "alts": [
      "Crédito subordinado.",
      "Crédito quirografário.",
      "Crédito subquirografário.",
      "Crédito equiparado ao trabalhista, até o limite de 150 salários mínimos."
    ],
    "certa": 0,
    "porque": "Na falência, os créditos dos sócios e administradores sem vínculo trabalhista, como o pró-labore do sócio administrador, são classificados como subordinados (Lei 11.101/2005 · Art. 83).",
    "origem": "real",
    "fonte": "FGV · OAB 19º Exame · Questão 49"
  },
  {
    "id": "real-fgv-oab19-q54",
    "leiId": "cpc",
    "numero": "332",
    "ref": "CPC · Art. 332",
    "area": "Processo",
    "q": "Brenda, atualmente com 20 anos de idade, estudante do 2º período de direito, percebe mensalmente pensão decorrente da morte de seu pai. Sucede, contudo, que ela recebeu uma correspondência do fundo que lhe paga a pensão, notificando-a de que, no dia 20 do próximo mês, quando completará 21 anos, seu benefício será extinto. Inconformada, Brenda ajuizou ação judicial, requerendo em antecipação de tutela a continuidade dos pagamentos e, por sentença, a manutenção desse direito até, pelo menos, completar 24 anos de idade, quando deverá terminar a faculdade. Tal demanda, contudo, é rejeitada liminarmente pelo juiz da 3ª Vara, sob o argumento de que aquela matéria de direito já está pacificada de forma contrária aos interesses da Autora na jurisprudência dos Tribunais Superiores e, ainda, por ele já ter proferido, em outros casos com a mesma questão de direito, diversas sentenças de improcedência. Sobre os fatos descritos, assinale a afirmativa correta.",
    "alts": [
      "A decisão acima mencionada, se transitada em julgado, não faz coisa julgada material, na medida em que a ausência de citação do Réu impede a formação regular do processo.",
      "No caso de eventual recurso de Brenda, o juízo que proferiu a sentença poderá, se assim entender, retratar-se.",
      "Se a matéria de mérito estivesse pacificada nos Tribunais Superiores em favor da autora, poderia o magistrado, ao receber a petição inicial, sentenciar o feito e julgar desde logo procedente o pedido.",
      "Mesmo que a demanda envolvesse necessidade de produção de prova pericial, o magistrado poderia se valer da improcedência liminar, tendo em vista a força dos precedentes dos Tribunais Superiores."
    ],
    "certa": 1,
    "porque": "Julgado liminarmente improcedente o pedido por contrariar entendimento pacificado dos tribunais superiores, interposta a apelação o juiz pode retratar-se (CPC · Art. 332).",
    "origem": "real",
    "fonte": "FGV · OAB 19º Exame · Questão 54"
  },
  {
    "id": "real-fgv-oab19-q55",
    "leiId": "cpc",
    "numero": "485",
    "ref": "CPC · Art. 485",
    "area": "Processo",
    "q": "João, maior e capaz, correntista do Banco Grana Alta S/A, ao verificar o extrato da sua conta-corrente, constata a realização de um saque indevido no valor de R$ 2.000,00 (dois mil reais), razão pela qual ingressa com ação de indenização por dano material em face da referida instituição financeira. Contudo, antes mesmo da citação da sociedade ré, João comunica ao juízo seu desinteresse no prosseguimento do feito. A partir do caso apresentado, assinale a afirmativa correta.",
    "alts": [
      "A desistência da ação produz, como um dos seus efeitos, o fenômeno da coisa julgada material, obstando que o autor intente nova demanda com conteúdo idêntico perante o Poder Judiciário.",
      "Tendo em vista que a causa versa sobre direito indisponível, poderá o juiz, de ofício, dar prosseguimento ao feito, determinando a citação da instituição financeira para que apresente, no prazo de 15 dias, sua resposta.",
      "A desistência somente produzirá efeitos, extinguindo o processo, se houver o prévio consentimento do Banco Grana Alta S/A.",
      "Diante da desistência unilateral do autor da ação, operar-se-á a extinção do processo sem resolução do mérito."
    ],
    "certa": 3,
    "porque": "A desistência da ação antes da citação e da contestação extingue o processo sem resolução do mérito, pois o consentimento do réu só é exigido após oferecida a contestação (CPC · Art. 485).",
    "origem": "real",
    "fonte": "FGV · OAB 19º Exame · Questão 55"
  },
  {
    "id": "real-fgv-oab19-q58",
    "leiId": "cpc",
    "numero": "300",
    "ref": "CPC · Art. 300",
    "area": "Processo",
    "q": "Juliana ajuizou ação declaratória de inexistência de débito cumulada com indenização por danos morais, com pedido de antecipação dos efeitos da tutela para retirada de seu nome dos órgãos de proteção ao crédito, em face de BG Financeira S/A, com quem mantém contrato de empréstimo bancário. A autora instruiu a inicial com os comprovantes de pagamento das prestações que atestam a pontualidade no cumprimento das parcelas do empréstimo. Considerando a hipótese narrada e as regras sobre a antecipação de tutela prevista no Código de Processo Civil, assinale a afirmativa correta.",
    "alts": [
      "O juiz somente poderá conceder a antecipação dos efeitos da tutela após a BG Financeira S/A apresentar sua contestação.",
      "Tendo sido demonstrados o fumus boni iuris e o periculum in mora, deverá o juiz deferir a antecipação dos efeitos da tutela, in limine, para a retirada do nome de Juliana dos órgãos de restrição ao crédito.",
      "A concessão dos efeitos da tutela antecipada, uma vez deferida, somente perderá sua eficácia com o trânsito em julgado da sentença.",
      "O CPC veda expressamente a concessão dos efeitos da tutela antecipada no bojo da sentença que extingue o processo com resolução de mérito."
    ],
    "certa": 1,
    "porque": "Demonstrados a probabilidade do direito e o perigo de dano, a tutela de urgência pode ser concedida liminarmente, inclusive para retirar o nome da autora dos órgãos de restrição ao crédito (CPC · Art. 300).",
    "origem": "real",
    "fonte": "FGV · OAB 19º Exame · Questão 58"
  },
  {
    "id": "real-fgv-oab19-q59",
    "leiId": "codigo-penal",
    "numero": "15",
    "ref": "CP · Art. 15",
    "area": "Penal",
    "q": "Durante uma discussão, Theodoro, inimigo declarado de Valentim, seu cunhado, golpeou a barriga de seu rival com uma faca, com intenção de matá-lo. Ocorre que, após o primeiro golpe, pensando em seus sobrinhos, Theodoro percebeu a incorreção de seus atos e optou por não mais continuar golpeando Valentim, apesar de saber que aquela única facada não seria suficiente para matá-lo. Neste caso, Theodoro",
    "alts": [
      "não responderá por crime algum, diante de seu arrependimento.",
      "responderá pelo crime de lesão corporal, em virtude de sua desistência voluntária.",
      "responderá pelo crime de lesão corporal, em virtude de seu arrependimento eficaz.",
      "responderá por tentativa de homicídio."
    ],
    "certa": 1,
    "porque": "Na desistência voluntária, o agente só responde pelos atos já praticados, respondendo Theodoro pela lesão corporal e não por tentativa de homicídio (CP · Art. 15).",
    "origem": "real",
    "fonte": "FGV · OAB 19º Exame · Questão 59"
  },
  {
    "id": "real-fgv-oab19-q60",
    "leiId": "codigo-penal",
    "numero": "73",
    "ref": "CP · Art. 73",
    "area": "Penal",
    "q": "Pedro e Paulo bebiam em um bar da cidade quando teve início uma discussão sobre futebol. Pedro, objetivando atingir Paulo, desfere contra ele um disparo que atingiu o alvo desejado e também terceira pessoa que se encontrava no local, certo que ambas as vítimas faleceram, inclusive aquela cuja morte não era querida pelo agente. Para resolver a questão no campo jurídico, deve ser aplicada a seguinte modalidade de erro:",
    "alts": [
      "erro sobre a pessoa.",
      "aberratio ictus.",
      "aberratio criminis.",
      "erro determinado por terceiro."
    ],
    "certa": 1,
    "porque": "Quando, por erro no uso dos meios de execução, o agente atinge pessoa diversa da pretendida, além do alvo, configura-se aberratio ictus (CP · Art. 73).",
    "origem": "real",
    "fonte": "FGV · OAB 19º Exame · Questão 60"
  },
  {
    "id": "real-fgv-oab19-q61",
    "leiId": "codigo-penal",
    "numero": "349",
    "ref": "CP · Art. 349",
    "area": "Penal",
    "q": "Após realizarem o roubo de um caminhão de carga, os roubadores não sabem como guardar as coisas subtraídas até o transporte para outro Estado no dia seguinte. Diante dessa situação, procuram Paulo, amigo dos criminosos, e pedem para que ele guarde a carga subtraída no seu galpão por 24 horas, admitindo a origem ilícita do material. Paulo, para ajudá-los, permite que a carga fique no seu galpão, que é utilizado como uma oficina mecânica, até o dia seguinte. A polícia encontra na mesma madrugada todo o material no galpão de Paulo, que é preso em flagrante. Diante desse quadro fático, Paulo deverá responder pelo crime de",
    "alts": [
      "receptação.",
      "receptação qualificada.",
      "roubo majorado.",
      "favorecimento real."
    ],
    "certa": 3,
    "porque": "Prestar auxílio a criminoso, fora da coautoria ou da receptação, para tornar seguro o proveito do crime, guardando a carga roubada, configura favorecimento real (CP · Art. 349).",
    "origem": "real",
    "fonte": "FGV · OAB 19º Exame · Questão 61"
  },
  {
    "id": "real-fgv-oab19-q62",
    "leiId": "codigo-penal",
    "numero": "3",
    "ref": "CP · Art. 3º",
    "area": "Penal",
    "q": "Em razão do aumento do número de crimes de dano qualificado contra o patrimônio da União (pena: detenção de 6 meses a 3 anos e multa), foi editada uma lei que passou a prever que, entre 20 de agosto de 2015 e 31 de dezembro de 2015, tal delito (Art. 163, parágrafo único, inciso III, do Código Penal) passaria a ter pena de 2 a 5 anos de detenção. João, em 20 de dezembro de 2015, destrói dolosamente um bem de propriedade da União, razão pela qual foi denunciado, em 8 de janeiro de 2016, como incurso nas sanções do Art. 163, parágrafo único, inciso III, do Código Penal. Considerando a hipótese narrada, no momento do julgamento, em março de 2016, deverá ser considerada, em caso de condenação, a pena de",
    "alts": [
      "6 meses a 3 anos de detenção, pois a Constituição prevê o princípio da retroatividade da lei penal mais benéfica ao réu.",
      "2 a 5 anos de detenção, pois a lei temporária tem ultratividade gravosa.",
      "6 meses a 3 anos de detenção, pois aplica-se o princípio do tempus regit actum (tempo rege o ato).",
      "2 a 5 anos de detenção, pois a lei excepcional tem ultratividade gravosa."
    ],
    "certa": 1,
    "porque": "A lei temporária tem ultratividade gravosa e continua a reger o fato praticado durante a sua vigência, ainda que o julgamento ocorra depois de decorrido o seu período de duração (CP · Art. 3º).",
    "origem": "real",
    "fonte": "FGV · OAB 19º Exame · Questão 62"
  },
  {
    "id": "real-fgv-oab19-q64",
    "leiId": "codigo-penal",
    "numero": "339",
    "ref": "CP · Art. 339",
    "area": "Penal",
    "q": "Patrício, ao chegar em sua residência, constatou o desaparecimento de um relógio que havia herdado de seu falecido pai. Suspeitando de um empregado que acabara de contratar para trabalhar em sua casa e que ficara sozinho por todo o dia no local, Patrício registrou o fato na Delegacia própria, apontando, de maneira precipitada, o empregado como autor da subtração, sendo instaurado o respectivo inquérito em desfavor daquele “suspeito”. Ao final da investigação, o inquérito foi arquivado a requerimento do Ministério Público, ficando demonstrado que o indiciado não fora o autor da infração. Considerando que Patrício deu causa à instauração de inquérito policial em desfavor de empregado cuja inocência restou demonstrada, é correto afirmar que o seu comportamento configura",
    "alts": [
      "fato atípico.",
      "crime de denunciação caluniosa dolosa.",
      "crime de denunciação caluniosa culposa.",
      "calúnia."
    ],
    "certa": 0,
    "porque": "Denunciação caluniosa exige dar causa à instauração de inquérito sabendo ser o imputado inocente; a imputação precipitada, sem esse dolo, é fato atípico (CP · Art. 339).",
    "origem": "real",
    "fonte": "FGV · OAB 19º Exame · Questão 64"
  },
  {
    "id": "real-fgv-oab19-q65",
    "leiId": "cpp",
    "numero": "581",
    "ref": "CPP · Art. 581",
    "area": "Processo",
    "q": "Antônio foi denunciado e condenado pela prática de um crime de roubo simples à pena privativa de liberdade de 4 anos de reclusão, a ser cumprido em regime fechado, e 10 dias-multa. Publicada a sentença no Diário Oficial, o advogado do réu se manteve inerte. Antônio, que estava preso, foi intimado pessoalmente, em momento posterior, manifestando interesse em recorrer do regime de pena aplicado. Diante disso, 2 dias após a intimação pessoal de Antônio, mas apenas 10 dias após a publicação no Diário Oficial, sua defesa técnica interpôs recurso de apelação. O juiz de primeira instância denegou a apelação, afirmando a intempestividade. Contra essa decisão, o advogado de Antônio deverá apresentar",
    "alts": [
      "Recurso de Agravo.",
      "Carta Testemunhável.",
      "Recurso Ordinário Constitucional.",
      "Recurso em Sentido Estrito."
    ],
    "certa": 3,
    "porque": "Da decisão que denega a apelação cabe recurso em sentido estrito (CPP · Art. 581).",
    "origem": "real",
    "fonte": "FGV · OAB 19º Exame · Questão 65"
  },
  {
    "id": "real-fgv-oab19-q66",
    "leiId": "cpp",
    "numero": "2",
    "ref": "CPP · Art. 2º",
    "area": "Processo",
    "q": "João, no dia 2 de janeiro de 2015, praticou um crime de apropriação indébita majorada. Foi, então, denunciado como incurso nas sanções penais do Art. 168, §1º, inciso III, do Código Penal. No curso do processo, mas antes de ser proferida sentença condenatória, dispositivos do Código de Processo Penal de natureza exclusivamente processual sofrem uma reforma legislativa, de modo que o rito a ser seguido no recurso de apelação é modificado. O advogado de João entende que a mudança foi prejudicial, pois é possível que haja uma demora no julgamento dos recursos. Nesse caso, após a sentença condenatória, é correto afirmar que o advogado de João",
    "alts": [
      "deverá respeitar o novo rito do recurso de apelação, pois se aplica ao caso o princípio da imediata aplicação da nova lei.",
      "não deverá respeitar o novo rito do recurso de apelação, em razão do princípio da irretroatividade da lei prejudicial e de o fato ter sido praticado antes da inovação.",
      "não deverá respeitar o novo rito do recurso de apelação, em razão do princípio da ultratividade da lei.",
      "deverá respeitar o novo rito do recurso de apelação, pois se aplica ao caso o princípio da extratividade."
    ],
    "certa": 0,
    "porque": "A lei processual penal aplica-se desde logo aos atos processuais, sem prejuízo da validade dos atos realizados sob a vigência da lei anterior, devendo ser respeitado o novo rito da apelação (CPP · Art. 2º).",
    "origem": "real",
    "fonte": "FGV · OAB 19º Exame · Questão 66"
  },
  {
    "id": "real-fgv-oab19-q67",
    "leiId": "cpp",
    "numero": "131",
    "ref": "CPP · Art. 131",
    "area": "Processo",
    "q": "No dia 18 de março de 2015, Bruce foi indiciado pela prática de um crime de roubo majorado que teve como vítima Lourdes, famosa atriz com patrimônio avaliado em R$ 3.000.000,00 (três milhões de reais). Antes de oferecer denúncia, entendendo que haveria indícios veementes da autoria e de que a casa de Bruce havia sido adquirida com os proventos da infração, o Ministério Público requereu, em 14 de abril de 2015, o sequestro desse bem imóvel, sendo a medida deferida e concluída a diligência do sequestro no dia seguinte. Em 26 de agosto de 2015, Bruce o procura para, na condição de advogado, confirmar que a casa foi adquirida com proventos do crime, mas diz que, até aquela data, não foi denunciado. Considerando a situação narrada, em relação à medida assecuratória decretada, o advogado de Bruce deverá requerer o levantamento do sequestro, pois",
    "alts": [
      "a medida assecuratória decretada pelo magistrado foi inadequada, tendo em vista que caberia o arresto.",
      "a ação penal não foi intentada nos 60 dias posteriores à conclusão da diligência.",
      "a medida assecuratória não poderia ter sido decretada antes do oferecimento da denúncia.",
      "o Ministério Público não tinha legitimidade para requerer a medida, pois não havia interesse da Fazenda Pública e o ofendido não era pobre."
    ],
    "certa": 1,
    "porque": "O sequestro será levantado se a ação penal não for intentada no prazo de sessenta dias, contado da conclusão da diligência (CPP · Art. 131).",
    "origem": "real",
    "fonte": "FGV · OAB 19º Exame · Questão 67"
  },
  {
    "id": "real-fgv-oab19-q68",
    "leiId": "cpp",
    "numero": "222",
    "ref": "CPP · Art. 222",
    "area": "Processo",
    "q": "Thales foi denunciado pela prática de um crime de apropriação indébita. Para oitiva da vítima Marcos, residente em cidade diversa do juízo competente, foi expedida carta precatória, sendo todas as partes intimadas dessa expedição. Antes do retorno, foi realizada audiência de instrução e julgamento, mas apenas foram ouvidas as testemunhas de acusação João e José, que apresentaram versões absolutamente discrepantes sobre circunstâncias relevantes, sendo que ambas afirmaram que estavam no local dos fatos. Hélio, padre que escutou a confissão de Thales e tinha conhecimento sobre a dinâmica delitiva, em razão de seu dever de guardar segredo, não foi intimado. Com a concordância das partes, a audiência de continuação para oitiva das testemunhas de defesa e interrogatório foi remarcada. Considerando apenas as informações narradas, assinale a afirmativa correta.",
    "alts": [
      "O depoimento de João foi inválido, já que a oitiva do ofendido deve ser realizada antes das demais testemunhas e a expedição de carta precatória suspende a instrução criminal.",
      "O juiz poderá fazer a contradita, diante das contradições sobre circunstâncias relevantes nos depoimentos das testemunhas.",
      "Hélio está proibido de depor sem autorização da parte interessada, salvo quando não for possível, por outro modo, obter a prova do fato.",
      "O advogado do acusado não precisa ser intimado pessoalmente da data designada para audiência a ser realizada no juízo deprecado."
    ],
    "certa": 3,
    "porque": "As partes são intimadas da expedição da carta precatória, cuja expedição não suspende a instrução criminal, não sendo exigida a intimação pessoal do advogado da data da audiência no juízo deprecado (CPP · Art. 222).",
    "origem": "real",
    "fonte": "FGV · OAB 19º Exame · Questão 68"
  },
  {
    "id": "real-fgv-oab19-q69",
    "leiId": "juizados",
    "numero": "76",
    "ref": "Lei 9.099/1995 · Art. 76",
    "area": "Penal",
    "q": "Em 16/02/2016, Gisele praticou um crime de lesão corporal culposa simples no trânsito, vitimando Maria Clara. Gisele, então, procura seu advogado para saber se faz jus à transação penal, esclarecendo que já foi condenada definitivamente por uma vez a pena restritiva de direitos pela prática de furto e que já se beneficiou do instituto da transação há 7 anos. Deverá o advogado esclarecer sobre o benefício que",
    "alts": [
      "não cabe oferecimento de proposta de transação penal porque Gisele já possui condenação anterior com trânsito em julgado.",
      "não cabe oferecimento de proposta de transação penal porque Gisele já foi beneficiada pela transação em momento anterior.",
      "poderá ser oferecida proposta de transação penal porque só quem já se beneficiou da transação penal nos 3 anos anteriores não poderá receber novamente o benefício.",
      "a condenação pela prática de furto e a transação penal obtida há 7 anos não impedem o oferecimento de proposta de transação penal."
    ],
    "certa": 3,
    "porque": "A transação penal só é impedida por condenação definitiva a pena privativa de liberdade ou por benefício anterior no prazo de cinco anos; condenação a pena restritiva de direitos e benefício há sete anos não impedem a proposta (Lei 9.099/1995 · Art. 76).",
    "origem": "real",
    "fonte": "FGV · OAB 19º Exame · Questão 69"
  },
  {
    "id": "real-fgv-oab19-q70",
    "leiId": "clt",
    "numero": "468",
    "ref": "CLT · Art. 468",
    "area": "Trabalho",
    "q": "Jonilson trabalhava na sociedade empresária XYZ Ltda. e atuava como analista financeiro. Mostrando bom desempenho, o empregador o promoveu ao cargo de confiança de gerente financeiro e, dali em diante, passou a lhe pagar, além do salário, uma gratificação de função de 50% do salário. Oito anos após, a empresa resolveu retornar Jonilson ao cargo de origem e suprimiu a gratificação de função. Diante da situação apresentada, nos termos da CLT, assinale a afirmativa correta.",
    "alts": [
      "Uma alteração desse vulto necessitaria de ordem judicial, a ser declarada em ação revisional.",
      "A reversão é válida, pois não há estabilidade em cargos de gerência.",
      "Pode haver a reversão, mas a gratificação de função não pode ser suprimida.",
      "A alteração contratual é nula, tratando-se na verdade de rebaixamento."
    ],
    "certa": 1,
    "porque": "A reversão do empregado ao cargo efetivo anteriormente ocupado, deixando o exercício de função de confiança, não é alteração unilateral ilícita e não assegura a manutenção da gratificação de função (CLT · Art. 468).",
    "origem": "real",
    "fonte": "FGV · OAB 19º Exame · Questão 70"
  },
  {
    "id": "real-fgv-oab19-q71",
    "leiId": "clt",
    "numero": "475",
    "ref": "CLT · Art. 475",
    "area": "Trabalho",
    "q": "Maria trabalha para a sociedade empresária Beta e recentemente foi aposentada por invalidez. Diante desse fato, a empresa cancelou o plano de saúde de Maria. Em relação à hipótese retratada e de acordo com a lei e o entendimento sumulado do TST, assinale a afirmativa correta.",
    "alts": [
      "A sociedade empresária agiu corretamente, pois a aposentadoria por invalidez rompeu o contrato de trabalho.",
      "A sociedade empresária poderia, diante da situação retratada e a seu exclusivo critério, manter ou não o plano de saúde.",
      "A sociedade empresária terá obrigação de manter o plano por 12 meses, quando terminaria a estabilidade da obreira.",
      "A sociedade empresária se equivocou, porque o contrato está suspenso, devendo ser mantido o plano de saúde."
    ],
    "certa": 3,
    "porque": "A aposentadoria por invalidez suspende o contrato de trabalho, devendo ser mantido o plano de saúde da empregada, conforme o entendimento sumulado do TST referido no enunciado (CLT · Art. 475).",
    "origem": "real",
    "fonte": "FGV · OAB 19º Exame · Questão 71"
  },
  {
    "id": "real-fgv-oab19-q73",
    "leiId": "clt",
    "numero": "59",
    "ref": "CLT · Art. 59",
    "area": "Trabalho",
    "q": "Maria trabalha como soldadora em uma empresa há 7 anos. Sua jornada contratual deveria ser de segunda a sexta-feira, das 9 às 18h, com intervalo de uma hora para refeição e, aos sábados, das 8 às 12h. Nos últimos 3 anos, no entanto, o empregador vem exigindo de Maria a realização de uma hora extra diária, pois realizou um grande negócio de exportação e precisa cumprir rigorosamente os prazos fixados. Findo o contrato de exportação, o empregador determinou que Maria retornasse à sua jornada contratual original. Nesse caso, considerando o entendimento consolidado do TST, assinale a afirmativa correta.",
    "alts": [
      "As horas extras se incorporaram ao salário de Maria e dela não podem ser retiradas, sendo vedada a alteração maléfica.",
      "O empregador deverá pagar a Maria uma indenização de 1 mês de horas extras por cada ano de horas extras trabalhadas e, assim, suprimir o pagamento da sobrejornada.",
      "O empregador deverá conceder uma indenização à empregada pelo prejuízo financeiro, que deverá ser arbitrada de comum acordo entre as partes e homologada no sindicato.",
      "Maria terá de continuar a trabalhar em regime de horas extras, pois não se admite a novação objetiva na relação de emprego."
    ],
    "certa": 1,
    "porque": "Suprimidas as horas extras prestadas com habitualidade por pelo menos um ano, o empregador deve indenização de um mês das horas suprimidas por ano ou fração igual ou superior a seis meses, conforme o entendimento consolidado do TST referido no enunciado (CLT · Art. 59).",
    "origem": "real",
    "fonte": "FGV · OAB 19º Exame · Questão 73"
  },
  {
    "id": "real-fgv-oab19-q75",
    "leiId": "previdencia",
    "numero": "19",
    "ref": "Lei 8.213/1991 · Art. 19",
    "area": "Trabalho",
    "q": "Jorge é um teletrabalhador e cumpre jornada preestabelecida pelo empregador, que o monitora por meio de meios telemáticos. A empresa montou um home office na residência do empregado, fornecendo móveis (mesa e cadeira ergonômica), computador e impressora. Em determinado dia de trabalho, quando conferia relatórios, a cadeira em que Jorge estava sentado quebrou e ele, devido à queda violenta, machucou-se. Na hipótese, de acordo com a Lei,",
    "alts": [
      "ocorreu acidente do trabalho, sendo irrelevante se o trabalho é prestado na residência do empregado.",
      "não se pode cogitar de acidente do trabalho no teletrabalho, pois o empregado está em seu domicílio e não sob as vistas do empregador.",
      "o evento jamais poderá ser considerado acidente do trabalho, uma vez que a situação não foi testemunhada por ninguém.",
      "todo acidente domiciliar é acidente do trabalho, segundo a legislação previdenciária."
    ],
    "certa": 0,
    "porque": "Acidente do trabalho é o que ocorre pelo exercício do trabalho a serviço da empresa, sendo irrelevante que o teletrabalho seja prestado na residência do empregado (Lei 8.213/1991 · Art. 19).",
    "origem": "real",
    "fonte": "FGV · OAB 19º Exame · Questão 75"
  },
  {
    "id": "real-fgv-oab19-q76",
    "leiId": "clt",
    "numero": "843",
    "ref": "CLT · Art. 843",
    "area": "Trabalho",
    "q": "A sociedade empresária Sucos Naturais Ltda., empresa de pequeno porte, teve contra si ajuizada uma reclamação trabalhista, na qual Alice, uma de suas ex-empregadas, postula o pagamento de horas extras. Para a audiência, a sociedade empresária enviou como preposto o empregado que foi contratado para substituir Alice. Em razão disso, o advogado da reclamante protestou contra tal fato, requerendo a aplicação da confissão, pois o preposto não havia presenciado os fatos. Segundo a sistemática da CLT, assinale a afirmativa correta.",
    "alts": [
      "A impugnação deve ser acolhida, pois não se pode admitir a existência de um preposto que não tenha testemunhado os fatos.",
      "A lei é omissa acerca de o preposto precisar, ou não, ter testemunhado os fatos, daí porque, diante da omissão legislativa, caberá ao juiz definir.",
      "A impugnação deve ser acolhida, pois é necessário que o preposto tenha vivenciado os fatos, tanto assim que ele obrigatoriamente deverá ser empregado da empresa.",
      "A impugnação deve ser rejeitada, pois o preposto precisa apenas ter conhecimento dos fatos."
    ],
    "certa": 3,
    "porque": "O preposto que substitui o empregador precisa apenas ter conhecimento do fato, não sendo exigido que o tenha presenciado (CLT · Art. 843).",
    "origem": "real",
    "fonte": "FGV · OAB 19º Exame · Questão 76"
  },
  {
    "id": "real-fgv-oab19-q77",
    "leiId": "clt",
    "numero": "764",
    "ref": "CLT · Art. 764",
    "area": "Trabalho",
    "q": "Na fase de execução de uma reclamação trabalhista, as partes se apresentaram ao juiz da causa postulando a homologação de acordo que envolveria 80% do valor que estava sendo executado. Diante dessa situação, de acordo com a CLT e o entendimento consolidado do TST, assinale a afirmativa correta.",
    "alts": [
      "O juiz não pode homologar o acordo porque estará violando a coisa julgada, pois o pagamento estará sendo feito em valor inferior àquele determinado pela Justiça.",
      "O juiz tem a obrigação de homologar o acordo, se essa é a legítima vontade das partes, sem vícios ou dúvidas.",
      "O acordo, uma vez homologado, faz coisa julgada material para todos, sem exceção, somente podendo ser desconstituído por ação anulatória.",
      "É possível a homologação do acordo, que pode ser realizado a qualquer momento, mas ficará a critério do juiz fazê-lo à luz do caso concreto."
    ],
    "certa": 3,
    "porque": "É lícito às partes celebrar acordo que ponha termo ao processo, mas a homologação em execução fica a critério do juiz à luz do caso concreto, sem obrigação de homologar (CLT · Art. 764).",
    "origem": "real",
    "fonte": "FGV · OAB 19º Exame · Questão 77"
  },
  {
    "id": "real-fgv-oab19-q78",
    "leiId": "clt",
    "numero": "818",
    "ref": "CLT · Art. 818",
    "area": "Trabalho",
    "q": "José ajuizou reclamação trabalhista em face da sociedade empresária ABCD Ltda., requerendo horas extras. A sociedade empresária apresentou contestação negando as horas extras e juntou os cartões de ponto, os quais continham horários variados de entrada e saída, marcados por meio de relógio de ponto. O advogado do autor impugnou a documentação. Com base no caso apresentado, assinale a afirmativa correta.",
    "alts": [
      "Na qualidade de advogado do autor, você não precisará produzir qualquer outra prova, pois já impugnou a documentação.",
      "Na qualidade de advogado da ré, você deverá produzir prova testemunhal, já que a documentação foi impugnada.",
      "Na qualidade de advogado do autor, o ônus da prova será do seu cliente, razão pela qual você deverá produzir outros meios de prova em razão da sua impugnação à documentação.",
      "Dada a variação de horários nos documentos, presumem-se os mesmos inválidos diante da impugnação, razão pela qual só caberá o ônus da prova à empresa ré."
    ],
    "certa": 2,
    "porque": "O ônus da prova do fato constitutivo do direito às horas extras incumbe ao reclamante; a simples impugnação dos cartões de ponto com horários variados não os invalida, devendo o autor produzir outros meios de prova (CLT · Art. 818).",
    "origem": "real",
    "fonte": "FGV · OAB 19º Exame · Questão 78"
  },
  {
    "id": "real-fgv-oab19-q79",
    "leiId": "constituicao-federal",
    "numero": "114",
    "ref": "CF/88 · Art. 114",
    "area": "Trabalho",
    "q": "Hudson ajuizou ação na Justiça do Trabalho na qual postula exclusivamente diferenças na complementação de sua aposentadoria. Hudson explica que, durante 35 anos, foi empregado de uma empresa estatal e contribuiu para o ente de previdência privada fechada, da qual a ex-empregadora é instituidora e patrocinadora. Ocorre que, ao longo do tempo, os empregados da ativa tiveram reajustes salariais que não foram observados na complementação da aposentadoria de Hudson, gerando diferenças, que agora o autor cobra tanto da ex-empregadora quanto do ente de previdência privada. Considerando o caso e de acordo com a CLT, assinale a afirmativa correta.",
    "alts": [
      "O processo deverá ser remetido pelo Juiz do Trabalho para a justiça estadual.",
      "A reclamação trabalhista deverá ser extinta sem resolução do mérito por falta de competência.",
      "A ação trabalhista deverá ter curso normal, com citação e designação de audiência para produção de provas.",
      "O destino do feito dependerá dos termos da contestação, pois pode haver prorrogação de competência."
    ],
    "certa": 0,
    "porque": "Diferenças de complementação de aposentadoria de previdência privada fechada não estão na competência da Justiça do Trabalho, devendo o processo ser remetido à justiça estadual (CF/88 · Art. 114).",
    "origem": "real",
    "fonte": "FGV · OAB 19º Exame · Questão 79"
  },
  {
    "id": "real-fgv-oab19-q80",
    "leiId": "clt",
    "numero": "899",
    "ref": "CLT · Art. 899",
    "area": "Trabalho",
    "q": "João foi empregado da sociedade empresária Girassol Terceirização Ltda. e trabalhou como vigilante terceirizado na sociedade empresária Passo Fundo Ltda. durante todo o seu contrato. João foi dispensado e não recebeu nenhuma verba da extinção contratual, motivando-o a ajuizar ação contra ambas as sociedades empresárias. Em audiência, a sociedade empresária Girassol Terceirização Ltda. comprovou documentalmente ter sido decretada a sua falência, ao passo que a sociedade empresária Passo Fundo Ltda. comprovou, nas mesmas condições, ter conseguido a recuperação judicial. As partes estiveram regularmente representadas e assistidas, nenhuma delas requereu a sua exclusão da lide e o pedido foi julgado procedente em parte, com condenação principal da sociedade empresária Girassol e responsabilidade subsidiária da sociedade empresária Passo Fundo. Diante da situação retratada, da previsão legal e do entendimento do TST, considerando que as sociedades empresárias recorrerão, assinale a afirmativa correta.",
    "alts": [
      "Diante da situação jurídica das sociedades empresárias, elas ficam dispensadas do preparo.",
      "A sociedade empresária Girassol precisará realizar preparo, mas a sociedade empresária Passo Fundo, não.",
      "Ambas as sociedades empresárias precisarão realizar o preparo integralmente.",
      "A sociedade empresária Girassol não precisará realizar preparo, mas a sociedade empresária Passo Fundo, sim."
    ],
    "certa": 3,
    "porque": "A massa falida é dispensada do preparo e do depósito recursal, mas a sociedade em recuperação judicial não, devendo realizar o preparo (CLT · Art. 899).",
    "origem": "real",
    "fonte": "FGV · OAB 19º Exame · Questão 80"
  }
];
