// Questões REAIS de prova oficial pública — LOTE 6 (2027-01-02):
// FGV, Exame de Ordem Unificado OAB 33º (XXXIII, 17/10/2021),
// 1ª fase, Tipo 1 (Branca).
// Caderno, gabarito definitivo e comunicado de anulação
// oficiais (s.oab.org.br):
// 33 caderno Tipo 1
// https://s.oab.org.br/arquivos/2021/10/dcde2e9e-98cd-4837-aac3-5d05920ec255.pdf
// 33 gabaritos definitivos
// https://s.oab.org.br/arquivos/2021/10/0f6c7896-6e63-4791-b96e-9861acd22b66.pdf
// 33 comunicado de anulação da questão 59 do Tipo 1
// (19/10/2021)
// https://s.oab.org.br/arquivos/2021/10/aa44d8f7-5a89-4f78-9256-94862fcc2554.pdf
// Hashes SHA-256 conferidos na coleta:
// 33 caderno    f3d248892e71cc4bd1fd4bab53eba8c12263a02b355330dc947933e27d7f9afa
// 33 gabarito   3b95b65f59cba6dd21f7db1808761265655ce1fb2462a596e8a104758040754e
// 33 comunicado 2e1f696ee687c7236fa14eec0c2f07823b83c21ab34a1e2ee98e291339e9306d
// Nota sobre o gabarito: o PDF oficial acima traz no corpo
// "GABARITOS DEFINITIVOS" do XXXIII Exame; a questão 59 do
// Tipo 1 consta nele como "A", mas foi anulada de ofício pelo
// comunicado oficial de 19/10/2021 acima, com pontuação a
// todos os examinandos; por isso ficou fora, como as demais
// anuladas dos lotes anteriores. "certa" é o índice da letra
// do gabarito definitivo (A=0, B=1, C=2, D=3).
// Examinadas 80; entraram 66 ligadas a artigo existente do
// pacote (31 leis).
// Fora: 14 — 1 anulada (questão 59), 2 de Filosofia
// (questões 9 e 10) e 11 sem artigo claro no pacote (questões
// 2 e 8: só Código de Ética e Disciplina/Provimento de
// publicidade sem âncora no EAOAB; questão 18: Declaração e
// Programa de Ação de Viena; questão 20: Lei 13.445/2017
// (Migração); questão 27: Lei 13.869/2019 (abuso de
// autoridade); questão 29: Lei 13.303/2016 (estatais);
// questão 31: Lei 12.846/2013 (anticorrupção); questão 34:
// Lei 9.985/2000 (SNUC); questão 46: nota promissória/Lei
// Uniforme de Genebra; questão 48: Lei 5.474/1968
// (duplicata); questão 71: Lei 11.788/2008 (estágio)).
// Licença/uso: questão de exame público com fonte citada, tese do
// ato oficial (Lei 9.610/1998, art. 8º, IV); nenhuma licença da
// FGV/OAB foi concedida nem é alegada — uso comercial em app pago
// pede confirmação de advogado (ver ATRIBUICOES.md). Enunciado e
// alternativas são os da prova; o "porque" é da Lexia, ligado ao
// artigo do pacote. Alternativas são embaralhadas na exibição.
// Integração em questoes.ts é do coordenador (este arquivo ainda
// não é importado).
import type { Questao } from "./questoes.ts";

export const QUESTOES_REAIS_LOTE6_OAB33: Questao[] = [
  {
    "id": "real-fgv-oab33-q1",
    "leiId": "estatuto-advocacia",
    "numero": "26",
    "ref": "EAOAB · Art. 26",
    "area": "Processo",
    "q": "Gabriel, advogado, exerce o patrocínio de Bruno em certo processo administrativo. Todavia, foi necessário o substabelecimento do mandato a Henrique. Considerando a hipótese apresentada, assinale a afirmativa correta.",
    "alts": [
      "O substabelecimento do mandato com reserva de poderes a Henrique exigirá inequívoco conhecimento de Bruno.",
      "Diante de substabelecimento com reserva de poderes, Henrique deverá ajustar antecipadamente os seus honorários com Bruno.",
      "Caso Bruno não aceite a atuação de Henrique, por preferir o trabalho de outro advogado, Gabriel deverá privilegiar a atuação do outro profissional com ele no processo.",
      "Diante de substabelecimento com reserva de poderes a Henrique, este não poderá cobrar honorários sem a intervenção de Gabriel."
    ],
    "certa": 3,
    "porque": "O advogado substabelecido com reserva de poderes não pode cobrar honorários sem a intervenção daquele que lhe conferiu o substabelecimento (EAOAB · Art. 26).",
    "origem": "real",
    "fonte": "FGV · OAB 33º Exame · Questão 1"
  },
  {
    "id": "real-fgv-oab33-q3",
    "leiId": "estatuto-advocacia",
    "numero": "9",
    "ref": "EAOAB · Art. 9º",
    "area": "Processo",
    "q": "Lia, aluna do oitavo período de uma Faculdade de Direito, obteve de certo escritório de advocacia a proposta de um estágio profissional. Assim, pretende providenciar sua inscrição como estagiária junto à OAB. Lia deverá requerer sua inscrição como estagiária junto ao Conselho Seccional em cujo território se situa",
    "alts": [
      "a sede do escritório onde atuará.",
      "a sede principal da sua atividade de estagiária de advocacia.",
      "o seu domicílio de pessoa física.",
      "a Faculdade de Direito em que estuda."
    ],
    "certa": 3,
    "porque": "A inscrição do estagiário é feita no Conselho Seccional em cujo território se localize seu curso jurídico (EAOAB · Art. 9º).",
    "origem": "real",
    "fonte": "FGV · OAB 33º Exame · Questão 3"
  },
  {
    "id": "real-fgv-oab33-q4",
    "leiId": "estatuto-advocacia",
    "numero": "5",
    "ref": "EAOAB · Art. 5º",
    "area": "Processo",
    "q": "Anderson, advogado, decidiu renunciar ao mandato outorgado por Adriana. Nessa hipótese, segundo o Estatuto da Advocacia e da OAB, é correto afirmar que Anderson continuará a representar Adriana por",
    "alts": [
      "10 dias, contados da notificação da renúncia, ainda que Adriana constitua novo advogado antes desse prazo.",
      "15 dias, contados da notificação da renúncia, ainda que Adriana constitua novo advogado antes desse prazo.",
      "15 dias, contados da notificação da renúncia, exceto se Adriana constituir novo advogado antes desse prazo.",
      "10 dias, contados da notificação da renúncia, exceto se Adriana constituir novo advogado antes desse prazo."
    ],
    "certa": 3,
    "porque": "O advogado que renunciar ao mandato continuará, durante os dez dias seguintes à notificação da renúncia, a representar o mandante, salvo se for substituído antes do término desse prazo (EAOAB · Art. 5º).",
    "origem": "real",
    "fonte": "FGV · OAB 33º Exame · Questão 4"
  },
  {
    "id": "real-fgv-oab33-q5",
    "leiId": "estatuto-advocacia",
    "numero": "23",
    "ref": "EAOAB · Art. 23",
    "area": "Processo",
    "q": "A entidade de classe X, atuando em substituição processual, obteve, no âmbito de certo processo coletivo, decisão favorável aos membros da categoria. A advogada Cleide patrocinou a demanda, tendo convencionado com a entidade, previamente, certo valor em honorários. Ao final do feito, foram fixados honorários sucumbenciais pelo juiz. Sobre o caso apresentado, assinale a afirmativa correta.",
    "alts": [
      "Cleide deverá optar entre os honorários convencionais e os sucumbenciais.",
      "Cleide terá direito aos honorários sucumbenciais, sem prejuízo dos honorários convencionais.",
      "Cleide só terá direito aos honorários convencionais e não aos sucumbenciais, que competirão à entidade de classe.",
      "Cleide terá apenas direito aos honorários convencionais e não aos sucumbenciais, que reverterão ao Fundo de Amparo ao Trabalhador."
    ],
    "certa": 1,
    "porque": "Os honorários de sucumbência pertencem ao advogado, sem prejuízo dos honorários convencionais ajustados com o cliente (EAOAB · Art. 23).",
    "origem": "real",
    "fonte": "FGV · OAB 33º Exame · Questão 5"
  },
  {
    "id": "real-fgv-oab33-q6",
    "leiId": "estatuto-advocacia",
    "numero": "11",
    "ref": "EAOAB · Art. 11",
    "area": "Processo",
    "q": "Carlos é aluno do primeiro período do curso de Direito. Vinícius é bacharel em Direito, que ainda não realizou o Exame da Ordem. Fernanda é advogada inscrita na OAB. Todos eles são aprovados em concurso público realizado por Tribunal de Justiça para o preenchimento de vagas de Técnico Judiciário. Após a investidura de Carlos, Vinícius e Fernanda em tal cargo efetivo e, enquanto permanecerem em atividade, é correto afirmar que",
    "alts": [
      "Carlos não poderá frequentar o estágio ministrado pela instituição de ensino superior em que está matriculado.",
      "Vinícius preencherá os requisitos necessários para ser inscrito como advogado na OAB, caso venha a ser aprovado no Exame da Ordem.",
      "Fernanda deverá ter sua inscrição na OAB cancelada de ofício ou em virtude de comunicação que pode ser feita por qualquer pessoa.",
      "Fernanda deverá ter sua inscrição na OAB suspensa, restaurando-se o número em caso de novo pedido."
    ],
    "certa": 2,
    "porque": "Cancela-se a inscrição do profissional que passar a exercer, em caráter definitivo, atividade incompatível com a advocacia, de ofício ou por comunicação de qualquer pessoa (EAOAB · Art. 11).",
    "origem": "real",
    "fonte": "FGV · OAB 33º Exame · Questão 6"
  },
  {
    "id": "real-fgv-oab33-q7",
    "leiId": "estatuto-advocacia",
    "numero": "32",
    "ref": "EAOAB · Art. 32",
    "area": "Processo",
    "q": "Antônio, residente no Município do Rio de Janeiro, ajuizou em tal foro, assistido pelo advogado Bernardo, ação ordinária em face do Banco Legal, com pedido de pagamento de indenização por danos morais supostamente sofridos por ter sido ofendido por segurança quando tentava ingressar em agência bancária localizada em Niterói. Ao despachar a petição inicial, o juiz verificou que Antônio ocultou a circunstância de que já havia proposto, perante um dos juizados especiais cíveis da comarca de Niterói, outra ação em face do Banco Legal em razão dos mesmos fatos, na qual o pedido indenizatório foi julgado improcedente, em decisão que já havia transitado em julgado quando ajuizada a ação no Rio de Janeiro. Em tal situação, caso se comprove que Bernardo agiu de forma coligada com Antônio para lesar o Banco Legal, Bernardo será responsabilizado",
    "alts": [
      "solidariamente com Antônio, conforme apurado em ação própria.",
      "solidariamente com Antônio, conforme apurado nos próprios autos.",
      "subsidiariamente com Antônio, conforme apurado em ação própria.",
      "subsidiariamente em relação a Antônio, conforme apurado nos próprios autos."
    ],
    "certa": 0,
    "porque": "Em caso de lide temerária, o advogado é solidariamente responsável com o cliente, desde que coligado com este para lesar a parte contrária, apurado em ação própria (EAOAB · Art. 32).",
    "origem": "real",
    "fonte": "FGV · OAB 33º Exame · Questão 7"
  },
  {
    "id": "real-fgv-oab33-q11",
    "leiId": "constituicao-federal",
    "numero": "31",
    "ref": "CF/88 · Art. 31",
    "area": "Constitucional",
    "q": "Ao apreciar as contas anuais do chefe do Poder Executivo do Município Y, o Tribunal de Contas emitiu parecer técnico contrário à sua aprovação, por entender que diversos dispositivos da Lei de Responsabilidade Fiscal teriam sido violados. Ainda assim, em contrariedade a tal entendimento, a Câmara Municipal, por decisão dos seus membros, com apenas um voto vencido, julgou e aprovou tais contas. À luz da hipótese narrada, com fundamento no texto constitucional, assinale a afirmativa correta.",
    "alts": [
      "A aprovação das contas do Prefeito do Município Y se deu em conformidade com o disposto no texto constitucional, já que parecer prévio do Tribunal de Contas não possui caráter vinculante, deixando de prevalecer por voto de, ao menos, dois terços dos membros da Câmara Municipal.",
      "O parecer técnico emitido pelo Tribunal de Contas possui, excepcionalmente, caráter vinculante, de modo que, no caso em análise, as contas anuais apresentadas pelo Chefe do Executivo não poderiam ter sido aprovadas pela Câmara Municipal.",
      "O Tribunal de Contas, órgão de controle externo auxiliar do Poder Legislativo, tem competência para analisar, julgar e rejeitar, em caráter definitivo, as contas anuais apresentadas pelo Chefe do Executivo local; portanto, é desnecessária a submissão do seu parecer à Câmara Municipal.",
      "Como corolário da autonomia financeira e orçamentária inerente aos três poderes, as contas anuais do Chefe do Executivo municipal não se submetem à aprovação da Câmara local, eis que tal situação implica em indevida ingerência do Poder Legislativo sobre o Poder Executivo."
    ],
    "certa": 0,
    "porque": "O parecer prévio do Tribunal de Contas sobre as contas do Prefeito só deixa de prevalecer por decisão de dois terços dos membros da Câmara Municipal (CF/88 · Art. 31).",
    "origem": "real",
    "fonte": "FGV · OAB 33º Exame · Questão 11"
  },
  {
    "id": "real-fgv-oab33-q12",
    "leiId": "constituicao-federal",
    "numero": "22",
    "ref": "CF/88 · Art. 22",
    "area": "Constitucional",
    "q": "A Lei Y do Estado Beta obriga pessoas físicas ou jurídicas, independentemente da atividade que exerçam, a oferecer estacionamento ao público, a cercar o respectivo local e a manter funcionários próprios para garantia da segurança, sob pena de pagamento de indenização em caso de prejuízos causados ao dono do veículo. A Confederação Nacional do Comércio procurou seus serviços, como advogado(a), visando obter esclarecimentos quanto à constitucionalidade da referida lei estadual. Sobre a Lei Y, com base na ordem jurídico-constitucional vigente, assinale a afirmativa correta.",
    "alts": [
      "É inconstitucional, pois viola a competência privativa da União de legislar sobre matéria concernente ao Direito Civil.",
      "É inconstitucional, pois, conforme a Constituição Federal, compete ao ente municipal legislar sobre Direito do Consumidor.",
      "É constitucional, pois versa sobre matéria afeta ao Direito do Consumidor, cuja competência legislativa privativa pertence ao Estado Beta.",
      "É constitucional, pois, tratando a Lei de temática afeta ao Direito Civil, a competência legislativa concorrente entre a União e os Estados permite que Beta legisle sobre a matéria."
    ],
    "certa": 0,
    "porque": "Compete privativamente à União legislar sobre direito civil, de modo que lei estadual sobre estacionamento e indenização ao dono do veículo é inconstitucional (CF/88 · Art. 22).",
    "origem": "real",
    "fonte": "FGV · OAB 33º Exame · Questão 12"
  },
  {
    "id": "real-fgv-oab33-q13",
    "leiId": "constituicao-federal",
    "numero": "30",
    "ref": "CF/88 · Art. 30",
    "area": "Constitucional",
    "q": "No Município X, foi editada lei proibindo a queima da palha de cana-de-açúcar e o uso do fogo em atividades agrícolas. Tal diploma legal foi, então, impugnado pelo sindicato patronal representante dos produtores de álcool da região, ao argumento de que a municipalidade não detém competência para dispor sobre o assunto. A partir do caso enunciado, com base no texto constitucional, assinale a afirmativa correta.",
    "alts": [
      "Os Municípios apenas detêm competência para legislar sobre assuntos de interesse local; logo, como a proteção do meio ambiente engloba interesse federal e estadual, a lei municipal é inconstitucional.",
      "A lei municipal é constitucional, eis que os Municípios possuem competência para dispor sobre a proteção do meio ambiente e o controle da poluição, no limite de seu interesse local e em harmonia com a disciplina estabelecida pelos demais entes federados.",
      "Os Municípios têm competência para legislar sobre assuntos de interesse local; mas como o direito ao meio ambiente equilibrado demanda tratamento uniforme por todas as unidades da Federação, a lei municipal é inconstitucional.",
      "Os Municípios possuem competência exclusiva para legislar sobre assuntos de interesse local e a preservação do meio ambiente, de modo que a lei municipal em questão é constitucional."
    ],
    "certa": 1,
    "porque": "O Município pode legislar sobre assuntos de interesse local e suplementar a legislação federal e estadual, inclusive para proteger o meio ambiente no limite do interesse local (CF/88 · Art. 30).",
    "origem": "real",
    "fonte": "FGV · OAB 33º Exame · Questão 13"
  },
  {
    "id": "real-fgv-oab33-q14",
    "leiId": "constituicao-federal",
    "numero": "5",
    "ref": "CF/88 · Art. 5º",
    "area": "Constitucional",
    "q": "A União, com o objetivo de recrudescer o combate aos crimes contra o patrimônio, insere, por meio da Lei Ordinária federal X, um novo artigo no Título II da Parte Especial do Código Penal, dispondo que “as penas de prestação de serviços à comunidade, se não forem cumpridas em até 10 (dez) dias após o trânsito em julgado da condenação, comunicam-se, desde que maiores de 18 (dezoito) e menores de 60 (sessenta) anos, aos parentes em linha reta dos condenados.” Sobre a hipotética situação narrada, com base no ordenamento constitucional vigente, assinale a afirmativa correta.",
    "alts": [
      "A Lei X é formal e materialmente constitucional, pois compete à União legislar privativamente sobre direito penal e processual.",
      "A Lei X é inconstitucional, porque, apesar de a edição de normas com conteúdo penal estar inserida no rol de competências privativas da União, normas que impliquem em situação mais gravosa aos apenados demandam lei complementar.",
      "A Lei X é formal e materialmente constitucional, pois o princípio da intransmissibilidade da pena, inserido no rol de direitos e garantias fundamentais, restringe-se às sanções que impliquem em privação ou restrição à liberdade.",
      "A Lei X é materialmente inconstitucional, pois as penas de prestação de serviços não podem transcender a pessoa do condenado, sob pena de ofensa ao princípio da pessoalidade ou intransmissibilidade da pena."
    ],
    "certa": 3,
    "porque": "Nenhuma pena passará da pessoa do condenado, de modo que a prestação de serviços à comunidade não pode se comunicar aos parentes do condenado (CF/88 · Art. 5º).",
    "origem": "real",
    "fonte": "FGV · OAB 33º Exame · Questão 14"
  },
  {
    "id": "real-fgv-oab33-q15",
    "leiId": "constituicao-federal",
    "numero": "35",
    "ref": "CF/88 · Art. 35",
    "area": "Constitucional",
    "q": "O Município Alfa, situado no Estado Beta, negou-se a apresentar contas anuais de numerosos exercícios ao Tribunal de Contas do referido Estado. Convencido de não se tratar de meros equívocos, mas sim de tentativa de dissimular uma série de irregularidades administrativas, o Governador do Estado Beta encaminhou a questão à Procuradoria do Estado, a fim de saber se a situação ensejaria uma intervenção. A Procuradoria de Beta, após análise da Constituição Federal, informou corretamente que o caso",
    "alts": [
      "não admite intervenção em Alfa, pois o fato de os Municípios brasileiros serem entes federativos autônomos lhes garante total independência no trato de seus recursos, impossibilitando a ingerência de outros entes.",
      "pode ensejar intervenção federal no Município Alfa, sendo que o Presidente da República somente poderá vir a decretá-la após solicitação formal por parte do Governador de Beta e o devido controle político pelo Congresso Nacional.",
      "enseja a intervenção estadual por decreto do próprio Governador de Beta, sendo o referido ato necessariamente dirigido, posteriormente, à Assembleia Legislativa de Beta, para que realize o devido controle político.",
      "admite a intervenção estadual no Município Alfa, mas o Governador somente poderá decretá-la após a devida e formal solicitação por parte da Câmara Municipal de Alfa, que deverá, em seguida, exercer o controle político do ato."
    ],
    "certa": 2,
    "porque": "O Estado pode intervir no Município que não prestar contas devidas, na forma da lei, por decreto do Governador submetido à Assembleia Legislativa (CF/88 · Art. 35).",
    "origem": "real",
    "fonte": "FGV · OAB 33º Exame · Questão 15"
  },
  {
    "id": "real-fgv-oab33-q16",
    "leiId": "constituicao-federal",
    "numero": "5",
    "ref": "CF/88 · Art. 5º",
    "area": "Constitucional",
    "q": "O parlamentar José, em apresentação na Câmara dos Deputados, afirmou que os direitos à informação e à liberdade jornalística possuem normatividade absoluta e, por esta razão, não podem ceder quando em colisão com os direitos à privacidade e à intimidade, já que estes últimos apenas tutelam interesses meramente individuais. Preocupado com o que reputou “um discurso radical”, o deputado Pedro recorreu a um advogado constitucionalista, a fim de que este lhe esclarecesse sobre quais direitos devem prevalecer quando os direitos à intimidade e à privacidade colidem com os direitos à liberdade jornalística e à informação. O advogado afirmou que, segundo o sistema jurídico-constitucional brasileiro, o parlamentar José",
    "alts": [
      "está correto, pois, em razão do patamar atingido pelo Estado Democrático de Direito contemporâneo, os direitos à liberdade jornalística e à informação possuem valor absoluto em confronto com qualquer outro direito fundamental.",
      "está equivocado, pois os tribunais entendem que os direitos à intimidade e à privacidade têm prevalência apriorística sobre os direitos à liberdade jornalística e à informação.",
      "está equivocado, pois, tratando-se de uma colisão entre direitos fundamentais, se deve buscar a conciliação entre eles, aplicando-se cada um em extensão variável, conforme a relevância que apresentem no caso concreto específico.",
      "está correto, pois a questão envolve tão somente um conflito aparente de normas, que poderá ser adequadamente solucionado se corretamente utilizados os critérios da hierarquia, da temporalidade e da especialidade."
    ],
    "certa": 2,
    "porque": "Intimidade, privacidade, informação e liberdade de expressão são direitos fundamentais sem hierarquia prévia, devendo ser conciliados conforme o caso concreto (CF/88 · Art. 5º).",
    "origem": "real",
    "fonte": "FGV · OAB 33º Exame · Questão 16"
  },
  {
    "id": "real-fgv-oab33-q17",
    "leiId": "constituicao-federal",
    "numero": "5",
    "ref": "CF/88 · Art. 5º",
    "area": "Constitucional",
    "q": "João, considerado suspeito de ter comercializado drogas ilícitas em festa realizada há duas semanas em badalada praia do Município Delta, após investigação policial, teve localizado seu endereço. Os policiais, sem perda de tempo, resolvem se dirigir para o referido endereço, e lá chegando, às 22h, mesmo sem permissão, entram na casa de João e realizam uma busca por provas e evidências. Segundo o sistema jurídico-constitucional brasileiro, a ação policial",
    "alts": [
      "respeitou o direito à inviolabilidade domiciliar, já que a Constituição da República dispensa a necessidade de mandado judicial em situações nas quais esteja em questão a possibilidade de obtenção de provas para investigação criminal em curso.",
      "desrespeitou o direito à inviolabilidade domiciliar, já que, como a Constituição da República não prevê explicitamente qualquer exceção a este direito, o ingresso na casa alheia, contra a vontade do morador, sempre exige ordem judicial.",
      "respeitou o direito à inviolabilidade domiciliar, já que o sistema jurídico brasileiro considera que a plena fruição desse direito somente pode ser relativizada em situações nas quais o seu exercício venha a conceder proteção a alguma ação criminosa.",
      "desrespeitou o direito à inviolabilidade domiciliar, já que, embora esse direito não seja absoluto e possua restrições expressas no próprio texto constitucional, a atuação dos agentes estatais não se deu no âmbito destas exceções."
    ],
    "certa": 3,
    "porque": "A casa é asilo inviolável e nela ninguém pode penetrar sem consentimento do morador, salvo nas exceções constitucionais, entre elas a determinação judicial durante o dia (CF/88 · Art. 5º).",
    "origem": "real",
    "fonte": "FGV · OAB 33º Exame · Questão 17"
  },
  {
    "id": "real-fgv-oab33-q19",
    "leiId": "constituicao-federal",
    "numero": "60",
    "ref": "CF/88 · Art. 60",
    "area": "Constitucional",
    "q": "Você, como advogada(o) atuante na defesa dos Direitos Humanos, foi convidada(o) para participar de um programa de debate na rádio local sobre a questão da pena de morte. Um dos debatedores, em certo ponto do programa, afirmou que, caso fosse aprovada uma Proposta de Emenda Constitucional (PEC) suprimindo a vedação da pena de morte presente na Constituição, o Brasil poderia adotar esse tipo de pena. Na opinião desse debatedor, tratar-se-ia apenas de vontade política e não de questão jurídica. Diante disso, cabe a você esclarecer que",
    "alts": [
      "essa PEC poderia ser aprovada pelo Congresso Nacional e surtir seus efeitos jurídicos mas, por se tratar de uma questão política, o ideal seria que essa decisão fosse precedida de amplo debate popular.",
      "essa PEC poderia ser aprovada pelo Congresso Nacional mas, de acordo com a Constituição da República, uma decisão nesse sentido somente poderia ser implementada após aprovação em referendo popular.",
      "essa PEC não é juridicamente adequada, porque tal vedação é cláusula pétrea da Constituição e porque o Brasil promulgou o Protocolo Adicional à Convenção Americana sobre Direitos Humanos referente à abolição da pena de morte.",
      "de acordo com a Constituição da República e a Convenção Americana sobre Direitos Humanos, apenas o Supremo Tribunal Federal poderia admitir a pena de morte, porque possui competência para relativizar a proteção a um direito fundamental, desde que para proteger outro direito fundamental."
    ],
    "certa": 2,
    "porque": "Não será objeto de deliberação proposta de emenda tendente a abolir direitos e garantias individuais, como a vedação da pena de morte, cláusula pétrea (CF/88 · Art. 60).",
    "origem": "real",
    "fonte": "FGV · OAB 33º Exame · Questão 19"
  },
  {
    "id": "real-fgv-oab33-q21",
    "leiId": "cpc",
    "numero": "23",
    "ref": "CPC · Art. 23",
    "area": "Processo",
    "q": "Carlyle Schneider, engenheiro suíço, morava em Madison, Wisconsin, Estados Unidos da América, há 12 anos. Em meados de 2015, participou da construção de dois edifícios em Florianópolis, Brasil, dos quais se afeiçoou de tal modo, que decidiu adquirir uma unidade residencial em cada prédio. Portanto, apesar de bem estabelecido em Madison, era o Sr. Schneider proprietário de dois imóveis no Brasil. Em 10/12/2017, viajou à Alemanha e, ao visitar um antigo casarão a ser restaurado, foi surpreendido pelo desabamento da construção sobre si, falecendo logo em seguida. Carlyle Schneider deixou 3 (três) filhos, que moravam na Suíça. A respeito dos limites da jurisdição nacional e da cooperação internacional, com base nas normas constantes do Código de Processo Civil, assinale a afirmativa correta.",
    "alts": [
      "Em matéria de sucessão hereditária, compete exclusivamente à autoridade judiciária da Suíça, país de nacionalidade do autor da herança e de nacionalidade e residência dos herdeiros legítimos, proceder à partilha dos dois bens imóveis situados no Brasil.",
      "Em matéria de sucessão hereditária, compete concorrentemente à autoridade judiciária da Alemanha, local de óbito do autor da herança, proceder à partilha dos dois bens imóveis situados no Brasil.",
      "Em matéria de sucessão hereditária, compete exclusivamente ao Estado brasileiro, local de situação dos imóveis, proceder ao inventário e à partilha dos dois bens imóveis.",
      "Em matéria de sucessão hereditária, compete concorrentemente à autoridade judiciária dos Estados Unidos da América, país de residência do autor da herança, proceder à partilha dos dois bens imóveis situados no Brasil."
    ],
    "certa": 2,
    "porque": "Compete exclusivamente à autoridade judiciária brasileira, em matéria de sucessão hereditária, proceder ao inventário e à partilha de bens situados no Brasil (CPC · Art. 23).",
    "origem": "real",
    "fonte": "FGV · OAB 33º Exame · Questão 21"
  },
  {
    "id": "real-fgv-oab33-q22",
    "leiId": "ctn",
    "numero": "20",
    "ref": "CTN · Art. 20",
    "area": "Tributário",
    "q": "Um carregamento de computadores foi abandonado no porto pelo importador, que não chegou a realizar o desembaraço aduaneiro dentro do prazo previsto na legislação tributária. Por isso, a autoridade tributária, após o devido processo legal, aplicou a pena de perdimento e realizou leilão para alienação dos computadores. Diante dessa situação, a base de cálculo do imposto sobre a importação incidente na hipótese será o valor",
    "alts": [
      "de mercado dos bens.",
      "da arrematação.",
      "arbitrado pela autoridade tributária.",
      "estimado dos bens, deduzindo-se os custos com armazenagem e as comissões do leiloeiro público."
    ],
    "certa": 1,
    "porque": "Tratando-se de produto apreendido ou abandonado, levado a leilão, a base de cálculo do imposto de importação é o preço da arrematação (CTN · Art. 20).",
    "origem": "real",
    "fonte": "FGV · OAB 33º Exame · Questão 22"
  },
  {
    "id": "real-fgv-oab33-q23",
    "leiId": "constituicao-federal",
    "numero": "148",
    "ref": "CF/88 · Art. 148",
    "area": "Tributário",
    "q": "A Assembleia Legislativa do Estado Alfa, castigado por chuvas torrenciais que causaram graves enchentes, aprovou lei complementar estadual de iniciativa parlamentar que instituiu empréstimo compulsório sobre a aquisição de veículos automotores no território estadual, vinculando os recursos obtidos ao combate dos efeitos das enchentes. Diante desse cenário, assinale a afirmativa correta.",
    "alts": [
      "A iniciativa da lei que instituiu o empréstimo compulsório é privativa do chefe do Poder Executivo.",
      "O empréstimo compulsório necessita de lei complementar estadual para sua instituição.",
      "O Estado não pode instituir empréstimos compulsórios.",
      "A vinculação da receita de empréstimos compulsórios é inconstitucional."
    ],
    "certa": 2,
    "porque": "Somente a União, mediante lei complementar, pode instituir empréstimos compulsórios, de modo que o Estado não pode instituí-los (CF/88 · Art. 148).",
    "origem": "real",
    "fonte": "FGV · OAB 33º Exame · Questão 23"
  },
  {
    "id": "real-fgv-oab33-q24",
    "leiId": "ctn",
    "numero": "174",
    "ref": "CTN · Art. 174",
    "area": "Tributário",
    "q": "Lei municipal específica instituiu contribuição de melhoria para custeio de pavimentação asfáltica integralmente custeada pelo ente público na Rua ABC, localizada no Município X. Finalizada a obra e seguido o devido procedimento previsto na legislação para cálculo e cobrança deste tributo, Lucas, proprietário de imóvel substancialmente valorizado em decorrência da obra, recebeu notificação, em 01/06/2021, para pagamento do tributo até 30/06/2021. Contudo, nem pagou nem impugnou o débito tributário. Diante desse cenário, assinale a afirmativa correta.",
    "alts": [
      "O prazo decadencial para constituição deste crédito tributário se encerra em cinco anos contados a partir da data de 01/06/2021.",
      "O prazo decadencial para constituição deste crédito tributário se encerra em cinco anos contados a partir da data de 30/06/2021.",
      "O prazo prescricional para cobrança deste crédito tributário se encerra em cinco anos contados a partir da data de 01/06/2021.",
      "O prazo prescricional para cobrança deste crédito tributário se encerra em cinco anos contados a partir da data de 30/06/2021."
    ],
    "certa": 3,
    "porque": "A ação para a cobrança do crédito tributário prescreve em cinco anos, contados da data da sua constituição definitiva, aqui o vencimento sem pagamento nem impugnação (CTN · Art. 174).",
    "origem": "real",
    "fonte": "FGV · OAB 33º Exame · Questão 24"
  },
  {
    "id": "real-fgv-oab33-q25",
    "leiId": "constituicao-federal",
    "numero": "195",
    "ref": "CF/88 · Art. 195",
    "area": "Tributário",
    "q": "Em 10/11/2020, foi publicada lei ordinária federal que majorava a alíquota de contribuição previdenciária a ser cobrada do empregador, incidente sobre a folha de salários e demais rendimentos do trabalho pagos ou creditados, a qualquer título, à pessoa física que lhe preste serviço, mesmo sem vínculo empregatício. Diante desse cenário, a nova alíquota poderá ser aplicada",
    "alts": [
      "a partir da data da publicação da lei.",
      "noventa dias a contar da data da publicação da lei.",
      "a partir do primeiro dia do exercício financeiro seguinte.",
      "a partir de noventa dias contados do primeiro dia do exercício financeiro seguinte."
    ],
    "certa": 1,
    "porque": "As contribuições sociais só podem ser exigidas após decorridos noventa dias da data da publicação da lei que as houver instituído ou modificado (CF/88 · Art. 195).",
    "origem": "real",
    "fonte": "FGV · OAB 33º Exame · Questão 25"
  },
  {
    "id": "real-fgv-oab33-q26",
    "leiId": "ctn",
    "numero": "133",
    "ref": "CTN · Art. 133",
    "area": "Tributário",
    "q": "Panificadora Pães Fofos Ltda., tendo como sócio-administrador José, alienou seu fundo de comércio à Panificadora Flor de Lisboa Ltda., deixando de atuar comercialmente. Contudo, 9 meses após a alienação do fundo de comércio, a Panificadora Pães Fofos Ltda. alugou um novo ponto comercial e retornou às atividades de panificação. Diante desse cenário, assinale a afirmativa correta.",
    "alts": [
      "A Panificadora Flor de Lisboa Ltda. responde, integralmente, pelos tributos relativos ao fundo adquirido, devidos até à data do ato de aquisição.",
      "Ambas as panificadoras respondem, solidariamente, pelos tributos relativos ao fundo adquirido, devidos até à data do ato de aquisição.",
      "A Panificadora Pães Fofos Ltda. responde, subsidiariamente, pelos tributos relativos ao fundo adquirido, devidos até à data do ato de aquisição.",
      "A Panificadora Pães Fofos Ltda. e José, seu sócio-administrador, respondem, subsidiariamente, pelos tributos relativos ao fundo adquirido, devidos até à data do ato de aquisição."
    ],
    "certa": 0,
    "porque": "Quem adquire fundo de comércio responde integralmente pelos tributos devidos até a aquisição se o alienante cessar a exploração ou só a retomar depois de seis meses (CTN · Art. 133).",
    "origem": "real",
    "fonte": "FGV · OAB 33º Exame · Questão 26"
  },
  {
    "id": "real-fgv-oab33-q28",
    "leiId": "constituicao-federal",
    "numero": "20",
    "ref": "CF/88 · Art. 20",
    "area": "Administrativo",
    "q": "Há muitos anos, Bruno invadiu sorrateiramente uma terra devoluta indispensável à defesa de fronteira, que já havia sido devidamente discriminada. Como não houve oposição, Bruno construiu uma casa, na qual passou a residir com sua família, além de usar o terreno subjacente para a agricultura de subsistência. A União, muitos anos depois do início da utilização do bem por Bruno, promoveu a sua notificação para desocupar o imóvel, em decorrência de sua finalidade de interesse público. Na qualidade de advogado(a) consultado(a) por Bruno, assinale a afirmativa correta.",
    "alts": [
      "Bruno terá que desocupar o bem em questão e não terá direito à indenização pelas acessões e benfeitorias realizadas, pois era mero detentor do bem da União.",
      "A União não poderia ter notificado Bruno para desocupar bem que não lhe pertence, na medida em que todas as terras devolutas são de propriedade dos estados em que se situam.",
      "Bruno pode invocar o direito fundamental à moradia para reter o bem em questão, até que a União efetue o pagamento pelas acessões e benfeitorias realizadas.",
      "Caso Bruno preencha os requisitos da usucapião extraordinária, não precisará desocupar o imóvel da União."
    ],
    "certa": 0,
    "porque": "As terras devolutas indispensáveis à defesa das fronteiras são bens da União, e o ocupante é mero detentor, sem direito a indenização por acessões e benfeitorias (CF/88 · Art. 20).",
    "origem": "real",
    "fonte": "FGV · OAB 33º Exame · Questão 28"
  },
  {
    "id": "real-fgv-oab33-q30",
    "leiId": "constituicao-federal",
    "numero": "5",
    "ref": "CF/88 · Art. 5º",
    "area": "Administrativo",
    "q": "Luciano, proprietário de um terreno localizado no Município Ômega, viajou para o exterior, pelo período de 8 meses, para realizar curso de especialização profissional. Quando retornou de viagem, verificou que o Município, sem expedir qualquer notificação, de forma irregular e ilícita, invadiu sua propriedade e construiu uma escola, em verdadeiro apossamento administrativo. As aulas na nova escola municipal já se iniciaram há dois meses e verifica-se a evidente impossibilidade de se reverter a situação sem ensejar prejuízos aos interesses da coletividade. Ao buscar assistência jurídica junto a conhecido escritório de advocacia, foi manejada em favor de Luciano ação de",
    "alts": [
      "indenização por retrocessão, por abuso de poder da municipalidade, que gera direito à justa e imediata indenização, exigível quando do trânsito em julgado da ação.",
      "indenização por desapropriação indireta, que visa à justa e posterior indenização, a ser paga por meio de precatório.",
      "reintegração de posse por tredestinação ilícita, por desvio de finalidade, que visa à justa e posterior indenização, a ser paga por meio de precatório.",
      "interdito proibitório por desvio de finalidade, que gera direito à justa e imediata indenização, exigível quando do trânsito em julgado da ação."
    ],
    "certa": 1,
    "porque": "O apossamento administrativo de imóvel particular, sem desapropriação regular, gera direito à justa indenização por desapropriação indireta, paga por precatório (CF/88 · Art. 5º).",
    "origem": "real",
    "fonte": "FGV · OAB 33º Exame · Questão 30"
  },
  {
    "id": "real-fgv-oab33-q32",
    "leiId": "improbidade",
    "numero": "11",
    "ref": "Lei 8.429/1992 · Art. 11",
    "area": "Administrativo",
    "q": "João da Silva, Governador do Estado Alfa, de forma dolosa, no exercício das funções, revelou, em entrevista a veículo de imprensa, fato de que tinha ciência em razão de suas atribuições e que devia permanecer em segredo, consistente em relatório de inteligência policial, cujas diligências ainda estavam em curso. A publicização indevida comprometeu as atividades de inteligência, bem como de investigação em andamento, relacionadas com a prevenção e repressão de infrações. O Ministério Público estadual instaurou inquérito civil para apurar os fatos e, finda a investigação, restou comprovada a prática de ato ilícito, razão pela qual o MP ajuizou ação",
    "alts": [
      "civil pública por ato de improbidade administrativa que atentou contra os princípios da administração pública.",
      "por crime de responsabilidade, já que nenhum agente político se sujeita ao regime jurídico da lei de improbidade administrativa.",
      "por crime de responsabilidade, já que Governador de Estado não se sujeita ao regime jurídico da lei de improbidade administrativa.",
      "civil pública com pedido de impeachment, por abuso de poder político e ofensa ao decoro e à moralidade administrativa."
    ],
    "certa": 0,
    "porque": "Revelar fato de que se tem ciência em razão das atribuições e que deva permanecer em segredo é ato de improbidade que atenta contra os princípios da administração pública (Lei 8.429/1992 · Art. 11).",
    "origem": "real",
    "fonte": "FGV · OAB 33º Exame · Questão 32"
  },
  {
    "id": "real-fgv-oab33-q33",
    "leiId": "constituicao-federal",
    "numero": "225",
    "ref": "CF/88 · Art. 225",
    "area": "Administrativo",
    "q": "Determinado empreendedor requereu ao órgão ambiental competente licença ambiental para indústria geradora de significativa poluição atmosférica, que seria instalada em zona industrial que, contudo, já está saturada. Após a análise técnica necessária, feita com base nos riscos e impactos já de antemão conhecidos em razão de certeza científica, concluiu-se que os impactos negativos decorrentes da atividade não poderiam sequer ser mitigados a contento, diante da sinergia e cumulatividades com as atividades das demais fábricas já existentes na localidade. Assim, o órgão ambiental indeferiu o pedido de licença, com objetivo de impedir a ocorrência de danos ambientais, já que sabidamente a atividade comprometeria a capacidade de suporte dos ecossistemas locais. Assinale a opção que indica o princípio de Direito Ambiental em que a decisão de indeferimento do pedido de licença está fundada específica e diretamente.",
    "alts": [
      "Princípio da precaução, eis que a operação do empreendimento pretendido causa riscos hipotéticos que devem ser evitados.",
      "Princípio da prevenção, eis que a operação do empreendimento pretendido causa perigo certo, com riscos previamente conhecidos.",
      "Princípio do poluidor-pagador, eis que a operação do empreendimento pretendido está condicionada à adoção das cautelas ambientais cabíveis para mitigar e reparar os danos ambientais.",
      "Princípio da responsabilidade ambiental objetiva, eis que a operação do empreendimento pretendido está condicionada ao prévio depósito de caução para garantir o pagamento de eventuais danos ambientais."
    ],
    "certa": 1,
    "porque": "Diante de perigo certo e impactos previamente conhecidos, o indeferimento da licença ambiental funda-se no princípio da prevenção do dano ao meio ambiente ecologicamente equilibrado (CF/88 · Art. 225).",
    "origem": "real",
    "fonte": "FGV · OAB 33º Exame · Questão 33"
  },
  {
    "id": "real-fgv-oab33-q35",
    "leiId": "codigo-civil",
    "numero": "1699",
    "ref": "CC · Art. 1.699",
    "area": "Civil",
    "q": "Antônio, advogado, passou a residir com sua namorada Lorena, em 2012, com objetivo declarado, pelo próprio casal, de constituir uma união estável, ainda que não guarnecida por escritura pública. A partir de então, Antônio começou a participar do cotidiano de Lucas, filho de Lorena, cuja identidade do pai biológico a própria mãe desconhecia. No início de 2018, Antônio procedeu ao reconhecimento voluntário de paternidade socioafetiva de Lucas, com base no Provimento nº 63/2017 CNJ. Em meados de agosto de 2020, a convivência de Antônio e Lorena chegou ao fim. Diante deste cenário, Antônio comprometeu-se a pagar alimentos para Lucas, que estava com 13 anos de idade, até os 21 anos de idade do filho, no valor de R$ 2.500,00 (dois mil e quinhentos reais), mediante acordo homologado judicialmente. Porém, no final de 2020, Antônio recebeu a notícia de que o escritório de que ele é sócio perdeu um de seus principais clientes, fato cujo impacto financeiro gerou a redução de 30% dos seus rendimentos mensais. Quando soube de tal notícia, Antônio procurou Lorena, como representante legal de Lucas, para fixar um valor mais baixo de pensão a ser pago, ao menos durante um período, mas ela recusou-se a estabelecer um novo acordo. Conforme este contexto, assinale a afirmativa correta.",
    "alts": [
      "A redução do encargo alimentar apenas poderá acontecer caso Lucas, por meio de sua representante legal, Lorena, concorde com ela.",
      "Os filhos socioafetivos não tem o direito de pleitear alimentos frente aos seus pais.",
      "Diante da mudança de sua situação financeira, Antônio poderá requerer ao juiz a redução do encargo alimentar.",
      "Caso eventual pedido de redução do valor pago a título de obrigação alimentar seja procedente, Lucas nunca mais poderá pleitear a majoração do encargo, nem mesmo se a situação financeira de Antônio melhorar."
    ],
    "certa": 2,
    "porque": "Se, fixados os alimentos, sobrevier mudança na situação financeira de quem os supre, pode o interessado reclamar ao juiz a redução do encargo (CC · Art. 1.699).",
    "origem": "real",
    "fonte": "FGV · OAB 33º Exame · Questão 35"
  },
  {
    "id": "real-fgv-oab33-q36",
    "leiId": "codigo-civil",
    "numero": "94",
    "ref": "CC · Art. 94",
    "area": "Civil",
    "q": "Bruna visitou a mansão neoclássica que André herdara de seu tio e cuja venda estava anunciando. Bruna ficou fascinada com a sala principal, decorada com um piano do século XIX e dois quadros do conhecido pintor Monet, e com os banheiros, ornados com torneiras desenhadas pelos melhores profissionais da época. Diante disso, decidiu comprá-la. Na ausência de acordo específico entre Bruna e André, por ocasião da transferência da propriedade, Bruna receberá",
    "alts": [
      "a mansão com os quadros, o piano e as torneiras, pois todos esses bens são classificados como benfeitorias, que seguem o destino do bem principal vendido.",
      "apenas a mansão, eis que o princípio da gravitação jurídica não é aplicável aos demais bens citados no caso.",
      "a mansão juntamente com as torneiras dos banheiros, consideradas partes integrantes, mas não os quadros e o piano, considerados pertenças.",
      "a mansão e os quadros, pois, sendo considerados pertenças, impõe-se a regra de que o acessório deve seguir o destino do principal, mas o piano e as torneiras poderão ser removidos por André antes da transferência."
    ],
    "certa": 2,
    "porque": "Os negócios jurídicos que dizem respeito ao bem principal não abrangem as pertenças, salvo se o contrário resultar da lei, da vontade das partes ou das circunstâncias do caso (CC · Art. 94).",
    "origem": "real",
    "fonte": "FGV · OAB 33º Exame · Questão 36"
  },
  {
    "id": "real-fgv-oab33-q37",
    "leiId": "codigo-civil",
    "numero": "420",
    "ref": "CC · Art. 420",
    "area": "Civil",
    "q": "Valdeir e Max assinaram contrato particular de promessa de compra e venda com direito de arrependimento, no qual Valdeir prometeu vender o apartamento 901 de sua propriedade por R$ 500.000,00 (quinhentos mil reais). Max, por sua vez, se comprometeu a comprar o imóvel e, no mesmo ato de assinatura do contrato, pagou arras penitenciais de R$ 50.000,00 (cinquenta mil reais). A escritura definitiva de compra e venda seria outorgada em 90 (noventa) dias a contar da assinatura da promessa de compra e venda, com o consequente pagamento do saldo do preço. Contudo, 10 (dez) dias antes da assinatura da escritura de compra e venda, Valdeir celebrou escritura definitiva de compra e venda, alienando o imóvel à Ana Lúcia que pagou a importância de R$ 750.000,00 (setecentos e cinquenta mil reais) pelo mesmo imóvel. Max, surpreendido e indignado, procura você, como advogado(a), para defesa de seus interesses. Sobre a hipótese apresentada, assinale a afirmativa correta.",
    "alts": [
      "Max poderá exigir de Valdeir a importância paga a título de arras mais o equivalente, com atualização monetária segundo índices oficiais regularmente estabelecidos, juros e honorários de advogado.",
      "Por se tratar de arras penitenciais, Max poderá exigir de Valdeir apenas R$ 50.000,00 (cinquenta mil reais), e exigir a reparação pelas perdas e danos que conseguir comprovar.",
      "Max poderá exigir de Valdeir até o triplo pago a título de arras penitencias.",
      "Max não poderá exigir nada além do que pagou a título de arras penitenciais."
    ],
    "certa": 0,
    "porque": "Nas arras penitenciais, quem as recebeu e descumpriu deve devolvê-las com o equivalente, sem indenização suplementar (CC · Art. 420).",
    "origem": "real",
    "fonte": "FGV · OAB 33º Exame · Questão 37"
  },
  {
    "id": "real-fgv-oab33-q38",
    "leiId": "codigo-civil",
    "numero": "582",
    "ref": "CC · Art. 582",
    "area": "Civil",
    "q": "Antônio decide ceder gratuitamente a posse de um de seus imóveis residenciais a Carlos, seu grande amigo que vem passando por dificuldades financeiras, sem fixar prazo para a devolução do bem. Passados 5 (cinco) anos, Antônio decide notificar Carlos para que se retire do imóvel, após descobrir que estava deteriorado por pura desídia do possuidor, que não estava realizando os atos de conservação necessários. Carlos realiza uma contranotificação, informando que não vai devolver o imóvel, na medida em que ainda necessita dele para sua moradia. Em razão disso, Carlos decide arbitrar o aluguel pelo uso do bem imóvel. Neste contexto, assinale a afirmativa correta.",
    "alts": [
      "O contrato firmado é de depósito, motivo pelo qual tem Carlos o dever de guardá-lo e conservá-lo até que Antônio o reclame, sob pena de pagar alugueis.",
      "O contrato firmado é de mútuo, que transfere o domínio da coisa emprestada ao mutuário, correndo por conta deste os riscos desde a tradição, sendo indevidos os alugueis.",
      "O contrato celebrado é de comodato, sendo o comodatário obrigado a conservar a coisa emprestada e, uma vez constituído em mora, a pagar alugueis.",
      "O contrato pactuado é de locação, que se iniciou com a renúncia à cobrança de alugueis pelo locador e, após a notificação, tornou a exigi-los, como é da natureza do contrato."
    ],
    "certa": 2,
    "porque": "No comodato, o comodatário é obrigado a conservar a coisa emprestada e, constituído em mora na devolução, a pagar o aluguel arbitrado pelo comodante (CC · Art. 582).",
    "origem": "real",
    "fonte": "FGV · OAB 33º Exame · Questão 38"
  },
  {
    "id": "real-fgv-oab33-q39",
    "leiId": "codigo-civil",
    "numero": "950",
    "ref": "CC · Art. 950",
    "area": "Civil",
    "q": "Matheus, médico clínico-geral, recebe para atendimento em seu consultório o paciente Victor, mergulhador profissional. Realizando a anamnese, Victor relata que é alérgico à ácido acetilsalicílico. Desatento, Matheus ministra justamente esta droga a Victor como parte de seu tratamento. Victor tem danos permanentes em razão do agravamento de sua asma pelo uso inadequado do medicamento, tendo que comprar novos medicamentos para seu tratamento e, ainda mais grave, fica impedido de trabalhar nos dois anos seguintes. A respeito da responsabilidade civil de Matheus, assinale a afirmativa correta.",
    "alts": [
      "Ele responderá pelo regime objetivo de responsabilidade civil, tendo em vista que a atividade de Matheus é arriscada.",
      "Ele deverá indenizar Victor independentemente de culpa, isto é, de imperícia de sua parte, considerando existir relação de consumo.",
      "Ele, sendo profissional liberal, terá apurada sua responsabilidade mediante a verificação de culpa, responsabilizando-se unicamente pelos danos diretos verificados no caso.",
      "Ele deverá indenizar Victor pelas despesas do tratamento e pelos lucros cessantes até o fim da convalescença, além da pensão correspondente à importância do trabalho para que se inabilitou."
    ],
    "certa": 3,
    "porque": "Se da ofensa resultar defeito que impeça o exercício do ofício, a indenização inclui despesas do tratamento, lucros cessantes até o fim da convalescença e pensão correspondente ao trabalho inabilitado (CC · Art. 950).",
    "origem": "real",
    "fonte": "FGV · OAB 33º Exame · Questão 39"
  },
  {
    "id": "real-fgv-oab33-q40",
    "leiId": "codigo-civil",
    "numero": "1969",
    "ref": "CC · Art. 1.969",
    "area": "Civil",
    "q": "Marta, 75 anos, solteira, sem filhos, com todos os ascendentes falecidos, é irmã de Alberto e prima de Donizete. Proprietária de alguns imóveis, Marta procurou um cartório para lavrar testamento público em 2019. Ainda que seu contato com o irmão Alberto fosse ocasional, sendo muito mais próxima de Donizete, optou por dividir sua herança entre ambos. Contudo, ao longo de 2020, durante a pandemia de Covid-19, Marta passou a residir junto de Donizete e sua família. Enquanto a convivência somente aumentou o afeto e a consideração entre os primos, o contato entre Marta e Alberto tornou-se ainda mais raro. Não por outro motivo, em agosto de 2020, Marta procurou o mesmo cartório e lavrou um novo testamento público, o qual nomeava Donizete como seu único herdeiro. Em janeiro de 2021, Marta faleceu. Ao tomar conhecimento da disposição de última vontade da irmã, Alberto consulta você, como advogado(a), a respeito da situação. Com efeito, é correto afirmar que",
    "alts": [
      "o testamento feito por Marta em agosto de 2020 revoga o testamento feito pela mesma em 2019. Portanto, toda herança de Marta deverá ser transmitida a Donizete.",
      "no testamento, Marta deveria deixar ao menos metade de sua herança para Alberto, seu irmão e, assim, herdeiro necessário.",
      "Marta apenas poderia afastar o direito à herança de Alberto por meio de deserdação fundada no abandono afetivo.",
      "Marta encontrava-se proibida de testar novamente desde o momento em que testou pela primeira vez no ano de 2019, pois o testamento é sempre irrevogável."
    ],
    "certa": 0,
    "porque": "O testamento pode ser revogado pelo mesmo modo e forma como pode ser feito, de modo que o testamento posterior revoga o anterior incompatível (CC · Art. 1.969).",
    "origem": "real",
    "fonte": "FGV · OAB 33º Exame · Questão 40"
  },
  {
    "id": "real-fgv-oab33-q41",
    "leiId": "codigo-civil",
    "numero": "929",
    "ref": "CC · Art. 929",
    "area": "Civil",
    "q": "Daniel, habilitado e dentro do limite de velocidade, dirigia seu carro na BR 101 quando uma criança atravessou a pista, à sua frente. Daniel, para evitar o atropelamento da criança, saiu de sua faixa de rolamento e colidiu com o carro de Mário, taxista, que estava a serviço e não teve nenhuma culpa no acidente. Daniel se nega ao pagamento de qualquer valor a Mário por alegar que a responsabilidade, em verdade, seria de José, pai da criança. A respeito da responsabilidade de Daniel pelos danos causados no acidente em análise, assinale a afirmativa correta.",
    "alts": [
      "Ele não praticou ato ilícito mas, ainda assim, terá que indenizar Mário.",
      "Ele praticou ato ilícito ao causar danos a Mario, violando o princípio do neminem laedere.",
      "Ele não praticou ato ilícito e não terá que indenizar Mario por atuar em estado de necessidade.",
      "Ele praticou ato ilícito ao causar danos a Mário e responderá objetivamente pelos danos a que der causa."
    ],
    "certa": 0,
    "porque": "Quem age em estado de necessidade não pratica ato ilícito, mas, se a pessoa lesada não for culpada do perigo, terá direito à indenização do prejuízo sofrido (CC · Art. 929).",
    "origem": "real",
    "fonte": "FGV · OAB 33º Exame · Questão 41"
  },
  {
    "id": "real-fgv-oab33-q42",
    "leiId": "eca",
    "numero": "241-B",
    "ref": "ECA · Art. 241-B",
    "area": "Infância",
    "q": "Paulo recebeu vídeos pornográficos em seu celular, enviados por um amigo para um grupo de mensagens do qual faz parte. Em um dos vídeos, Paulo percebeu que havia uma criança em cena de ato libidinoso e nudez. Por isso, Paulo não repassou o vídeo ou o divulgou sob qualquer forma, mantendo-o em sigilo, arquivado no seu celular, sequer mencionando-o. Sobre o fato acima, assinale a afirmativa correta.",
    "alts": [
      "A conduta de Paulo foi correta, pois produzir e divulgar imagens de cunho pornográfico envolvendo crianças, e não apenas seu armazenamento, é crime específico do ECA.",
      "Paulo praticou ato designado genericamente como pedofilia, mas sem cunho criminoso, por não ter sido ele o autor do vídeo.",
      "Paulo ao armazenar, ainda que sem divulgar a terceiros, o vídeo de natureza pornográfica envolvendo criança, cometeu crime específico do ECA.",
      "Paulo praticou ato designado genericamente como pedofilia, mas sem cunho criminoso, por não ter divulgado o vídeo, mas apenas o armazenado."
    ],
    "certa": 2,
    "porque": "Adquirir, possuir ou armazenar vídeo que contenha cena de sexo explícito ou pornográfica envolvendo criança ou adolescente é crime, ainda que sem divulgação (ECA · Art. 241-B).",
    "origem": "real",
    "fonte": "FGV · OAB 33º Exame · Questão 42"
  },
  {
    "id": "real-fgv-oab33-q43",
    "leiId": "eca",
    "numero": "198",
    "ref": "ECA · Art. 198",
    "area": "Infância",
    "q": "João, de 17 anos, teve sua participação como artista, em determinado espetáculo público, vedada pela autoridade judiciária, ao argumento de que se trataria de exposição indevida a conteúdo psicologicamente danoso. Procurado pela genitora de João para defender sua participação no espetáculo, você, como advogado(a) deve",
    "alts": [
      "impetrar mandado de segurança contra a decisão que reputa ilegal.",
      "interpor recurso de apelação com vistas a reformar a decisão.",
      "interpor recurso de agravo de instrumento para suspender os efeitos da decisão.",
      "ajuizar ação rescisória contra a decisão que reputa ilegal."
    ],
    "certa": 1,
    "porque": "Nos procedimentos da Justiça da Infância e da Juventude adota-se o sistema recursal do Código de Processo Civil, cabendo apelação contra a decisão que veda a participação no espetáculo (ECA · Art. 198).",
    "origem": "real",
    "fonte": "FGV · OAB 33º Exame · Questão 43"
  },
  {
    "id": "real-fgv-oab33-q44",
    "leiId": "cdc",
    "numero": "37",
    "ref": "CDC · Art. 37",
    "area": "Consumidor",
    "q": "A era digital vem revolucionando o Direito, que busca se adequar aos mais diversos canais de realização da vida inserida ou tangenciada por elementos virtuais. Nesse cenário, consagram-se avanços normativos a fim de atender às situações jurídicas que se apresentam, sendo ponto importante a recorrência dos chamados youtubers, atividade não rara realizada por crianças e destinada ao público infantil. Nesse contexto, os youtubers mirins vêm desenvolvendo atividades que necessitam de intervenção jurídica, notadamente quando se mostram portadores de prática publicitária. A esse respeito, instrumentos normativos que visam a salvaguardar interesses na publicidade infantil estão em vigor e outros previstos em projetos de lei. Sobre o fato narrado, de acordo com o CDC, assinale a afirmativa correta.",
    "alts": [
      "A comunicação mercadológica realizada por youtubers mirins para o público infantil não pode ser considerada abusiva em razão da deficiência de julgamento e experiência das crianças, porque é realizada igualmente por crianças.",
      "A publicidade que se aproveita da deficiência de julgamento e experiência da criança ou se prevaleça da sua idade e conhecimento imaturo para lhe impingir produtos ou serviços é considerada abusiva.",
      "A publicidade não pode ser considerada abusiva ou enganosa se o público para a qual foi destinado, de forma fácil e imediata, identifica a mensagem mercadológica como tal.",
      "A publicidade dirigida às crianças, que se aproveite da sua deficiência de julgamento para lhe impingir produtos ou serviços, é considerada enganosa."
    ],
    "certa": 1,
    "porque": "É abusiva a publicidade que se aproveite da deficiência de julgamento e experiência da criança para lhe impingir produtos ou serviços (CDC · Art. 37).",
    "origem": "real",
    "fonte": "FGV · OAB 33º Exame · Questão 44"
  },
  {
    "id": "real-fgv-oab33-q45",
    "leiId": "cdc",
    "numero": "81",
    "ref": "CDC · Art. 81",
    "area": "Consumidor",
    "q": "Godofredo procurou a Seguradora X para contratar seguro residencial, mas a venda direta foi-lhe negada, ao argumento de que o proponente possuía restrição financeira junto aos órgãos de proteção ao crédito. Godofredo explicou que pagaria o seguro à vista, mas, ainda assim, a Seguradora negou a contratação. Indignado, Godofredo registrou sua reclamação no Ministério Público, que verificou significativo número de pessoas na mesma situação, merecendo melhor análise quanto ao cabimento ou não de medida para a defesa de interesses e direitos de consumidores a título coletivo. Sobre a hipótese apresentada, à luz do Código de Defesa do Consumidor, assinale a afirmativa correta.",
    "alts": [
      "A questão versa sobre interesses heterogêneos, não cabendo ação coletiva, bem como casos de restrição creditícia possibilitam a recusa de contratação do seguro mesmo quando o pagamento do prêmio for à vista.",
      "A matéria consagra hipótese de direito individual homogêneo, podendo ser objeto de ação coletiva para a defesa dos interesses e direitos dos consumidores, e a recusa à contratação somente pode ser posta se o pagamento do prêmio for parcelado.",
      "A Seguradora não pode recusar a proposta nem mesmo após análise de risco, quando a contratação se der mediante pronto pagamento do prêmio, conforme expressamente disposto na norma consumerista e cuida-se da hipótese de direito difuso, justificando a ação coletiva.",
      "A Seguradora pode recusar a contratação, mesmo mediante pronto pagamento, sob a justificativa de que o proponente possui anotação de restrição financeira junto aos órgãos de proteção ao crédito; quanto à defesa coletiva essa é incabível pela natureza da demanda, sendo possível apenas a formação de litisconsórcio ativo."
    ],
    "certa": 1,
    "porque": "A defesa coletiva dos consumidores alcança os direitos individuais homogêneos, decorrentes de origem comum, como a recusa de contratação de seguro a quem pagaria à vista (CDC · Art. 81).",
    "origem": "real",
    "fonte": "FGV · OAB 33º Exame · Questão 45"
  },
  {
    "id": "real-fgv-oab33-q47",
    "leiId": "falencias",
    "numero": "6",
    "ref": "Lei 11.101/2005 · Art. 6º",
    "area": "Empresarial",
    "q": "Na Comarca de Imperatriz/MA funcionam 4 (quatro) Varas Cíveis, com competência concorrente para o julgamento de causas de falência e recuperação judicial. Em 22 de agosto de 2019, foi apresentado requerimento de falência de uma sociedade empresária enquadrada como empresa de pequeno porte, com principal estabelecimento naquele município. O requerimento foi distribuído para a 3ª Vara Cível. Tendo sido determinada a citação do devedor, no prazo da contestação, Coelho Dutra, administrador e representante legal da sociedade, requereu sua recuperação judicial, devidamente autorizado por deliberação dos sócios. Com base nestas informações, assinale a afirmativa correta.",
    "alts": [
      "O requerimento de recuperação judicial não está sujeito à distribuição por dependência, podendo ser apreciado por qualquer um dos quatro juízos cíveis da comarca.",
      "A distribuição do pedido de falência previne a jurisdição para o pedido de recuperação judicial formulado pelo devedor, de modo que será competente o juízo da 3ª Vara Cível.",
      "Por se tratar de devedor enquadrado como empresa de pequeno porte, há tratamento diferenciado para o pedido de recuperação judicial, estando prevento o juízo que conheceu do pedido de falência.",
      "Como o devedor não se enquadra na definição legal de microempresa (incluído o microempreendedor individual), o requerimento de recuperação judicial não está sujeito à distribuição por dependência."
    ],
    "certa": 1,
    "porque": "A distribuição do pedido de falência previne a jurisdição para qualquer outro pedido de falência ou de recuperação judicial relativo ao mesmo devedor (Lei 11.101/2005 · Art. 6º).",
    "origem": "real",
    "fonte": "FGV · OAB 33º Exame · Questão 47"
  },
  {
    "id": "real-fgv-oab33-q49",
    "leiId": "inquilinato",
    "numero": "51",
    "ref": "Lei do Inquilinato · Art. 51",
    "area": "Civil",
    "q": "Farmácias Mundo Novo Ltda. é locatária de um imóvel não residencial onde funciona uma de suas filiais. No curso da vigência do contrato, que se encontra sob a égide do direito à renovação, faleceu um dos sócios, Sr. Deodato. Diante deste acontecimento, os sócios remanescentes deliberaram dissolver a sociedade. A sócia Angélica, prima de Deodato, gostaria de continuar a locação, aproveitando a localização excelente do ponto e a manutenção do aviamento objetivo da empresa. Angélica consulta um advogado especializado para saber se teria direito à renovação, mesmo não sendo a locatária do imóvel. Assinale a afirmativa que apresenta a resposta dada.",
    "alts": [
      "Angélica tem direito à renovação da locação como sub-rogatária da sociedade dissolvida, mas deve informar ao locador sua condição no prazo de 30 (trinta) dias do arquivamento da ata de encerramento da liquidação, sob pena de decadência.",
      "Angélica não tem direito à renovação da locação, pois somente a sociedade dissolvida poderia exercer tal direito, por ter sido a parte contratante, incidindo o princípio da relatividade dos contratos.",
      "Angélica tem direito à renovação da locação como sub-rogatária da sociedade dissolvida, mas deve continuar a explorar o mesmo ramo de atividade que a sociedade dissolvida.",
      "Angélica não tem direito à renovação da locação, pois tal direito somente é conferido ao(s) sócio(s) remanescente(s) quando a sociedade sofre resolução por morte de sócio, e não dissolução."
    ],
    "certa": 2,
    "porque": "Dissolvida a sociedade por morte de um dos sócios, o sócio sobrevivente fica sub-rogado no direito à renovação da locação comercial, desde que continue no mesmo ramo (Lei do Inquilinato · Art. 51).",
    "origem": "real",
    "fonte": "FGV · OAB 33º Exame · Questão 49"
  },
  {
    "id": "real-fgv-oab33-q50",
    "leiId": "codigo-civil",
    "numero": "1080-A",
    "ref": "CC · Art. 1.080-A",
    "area": "Empresarial",
    "q": "Em razão das medidas de isolamento social propagadas nos anos de 2020 e 2021, muitos administradores precisaram de orientação quanto à licitude da realização de reuniões ou assembleias de sócios nas sociedades limitadas, de forma digital, ou à possibilidade do modelo híbrido, ou seja, o conclave é presencial, mas com a possibilidade de participação remota de sócio, inclusive proferindo voto. Assinale a afirmativa que apresenta a orientação correta.",
    "alts": [
      "Na sociedade limitada é vedada tanto a reunião ou assembleia de sócios, de forma digital, quanto a participação do sócio e o voto à distância.",
      "Na sociedade limitada é vedada a reunião ou assembleia de sócios, de forma digital, mas é possível a participação de sócio e o voto à distância.",
      "Na sociedade limitada é vedada a participação e voto à distância nas reuniões e assembleias, mas é possível a reunião ou assembleia de forma digital.",
      "Na sociedade limitada é possível tanto a reunião ou a assembleia de sócios, de forma digital, quanto a participação do sócio e o voto à distância."
    ],
    "certa": 3,
    "porque": "Na sociedade limitada, o sócio pode participar e votar a distância e a reunião ou assembleia pode ser realizada de forma digital (CC · Art. 1.080-A).",
    "origem": "real",
    "fonte": "FGV · OAB 33º Exame · Questão 50"
  },
  {
    "id": "real-fgv-oab33-q51",
    "leiId": "cpc",
    "numero": "321",
    "ref": "CPC · Art. 321",
    "area": "Processo",
    "q": "Joana, em decorrência de diversos problemas conjugais, decidiu se divorciar de Marcelo. Contudo, em razão da resistência do cônjuge em consentir com sua decisão, foi preciso propor ação de divórcio. Após distribuída a ação, o juiz determinou a emenda da petição inicial, tendo em vista a ausência de cópia da certidão do casamento celebrado entre as partes, dentre os documentos anexados à inicial. Considerando o caso narrado e as disposições legais a respeito da ausência de documentos indispensáveis à propositura da ação, assinale a afirmativa correta.",
    "alts": [
      "Ausente documento indispensável à propositura da ação, a petição inicial deve ser indeferida de imediato.",
      "A certidão de casamento é documento indispensável à propositura de qualquer ação. Constatando-se sua ausência, deve o autor ser intimado para emendar ou completar a inicial no prazo de 5 (cinco) dias.",
      "Ausente documento indispensável à propositura da ação, o autor deve ser intimado para emendar ou completar a inicial no prazo de 15 (quinze) dias.",
      "A ausência de documento indispensável à propositura da ação configura hipótese de improcedência liminar."
    ],
    "certa": 2,
    "porque": "Verificando que a petição inicial não preenche os requisitos ou apresenta defeitos capazes de dificultar o julgamento de mérito, o juiz determinará a emenda em 15 dias (CPC · Art. 321).",
    "origem": "real",
    "fonte": "FGV · OAB 33º Exame · Questão 51"
  },
  {
    "id": "real-fgv-oab33-q52",
    "leiId": "cpc",
    "numero": "685",
    "ref": "CPC · Art. 685",
    "area": "Processo",
    "q": "Karine teve conhecimento de que Pedro propôs ação reivindicatória em face de Joana relativamente à Fazenda Felicidade, situada em Atibaia. Karine, furiosa, apresenta oposição, por entender que aquela fazenda lhe pertence, já que a recebeu em testamento pelo falecido tio de Joana. Sobre o caso narrado, assinale a afirmativa correta.",
    "alts": [
      "Se a oposição foi proposta antes do início da audiência do processo originário, a oposição será apensada aos autos e tramitará simultaneamente à ação reivindicatória, sendo ambas julgadas pela mesma sentença.",
      "Se houver possibilidade de julgamento conjunto, o juiz deverá observar a relação de prejudicialidade existente entre a oposição apresentada por Karine e a ação reivindicatória proposta por Pedro, sendo que o pedido desta última deve ser julgado em primeiro lugar.",
      "Os opostos formam um litisconsórcio passivo unitário, devendo a sentença dividir de modo idêntico o mérito para ambos.",
      "Se Pedro reconhecer a procedência do pedido da opoente, Karine deverá ser reconhecida como legítima proprietária do imóvel."
    ],
    "certa": 0,
    "porque": "Admitido o processamento, a oposição será apensada aos autos e tramitará simultaneamente à ação originária, sendo ambas julgadas pela mesma sentença (CPC · Art. 685).",
    "origem": "real",
    "fonte": "FGV · OAB 33º Exame · Questão 52"
  },
  {
    "id": "real-fgv-oab33-q53",
    "leiId": "cpc",
    "numero": "1012",
    "ref": "CPC · Art. 1.012",
    "area": "Processo",
    "q": "Após anos de relacionamento conjugal, Adriana e Marcelo resolvem se divorciar. Diante da recusa do cônjuge ao pagamento de alimentos, Adriana, desempregada, resolve ingressar com ação a fim de exigir o pagamento. A ação teve regular processamento, tendo o juiz proferido sentença de procedência, condenando o réu ao pagamento de R$ 2.000,00 (dois mil reais) mensais à autora, sendo publicada no dia seguinte. Inconformado, o réu interpõe recurso de apelação, mas Adriana promove, imediatamente, o cumprimento provisório da decisão. Diante das informações expostas, assinale a afirmativa correta.",
    "alts": [
      "A sentença não pode ser executada neste momento, pois o recurso de apelação possui efeito suspensivo.",
      "A sentença não pode ser executada, uma vez que a sentença declaratória não permite a execução provisória.",
      "Poderá ser iniciada a execução provisória, pois a sentença que condena a pagar alimentos começa a produzir efeitos imediatamente após a sua publicação.",
      "Pode ser iniciada execução provisória, pois os recursos de apelação nunca possuem efeito suspensivo."
    ],
    "certa": 2,
    "porque": "A sentença que condena a pagar alimentos começa a produzir efeitos imediatamente após a sua publicação, permitindo o cumprimento provisório apesar da apelação (CPC · Art. 1.012).",
    "origem": "real",
    "fonte": "FGV · OAB 33º Exame · Questão 53"
  },
  {
    "id": "real-fgv-oab33-q54",
    "leiId": "cpc",
    "numero": "976",
    "ref": "CPC · Art. 976",
    "area": "Processo",
    "q": "O Tribunal de Justiça do Estado do Rio de Janeiro, se deparando com pedido de instauração de Incidente de Resolução de Demandas Repetitivas (IRDR) para solucionar as causas de um acidente aéreo com numerosas vítimas, que demandaria a realização de prova pericial para aferir se houve falha elétrica ou se algum outro fator causou a queda da aeronave, designou sessão de julgamento para análise colegiada a respeito do cabimento do incidente. A respeito da referida análise quanto ao cabimento e às consequências da instauração, assinale a afirmativa correta.",
    "alts": [
      "O IRDR é cabível, e, uma vez admitida sua instauração, não haverá a suspensão dos processos ajuizados pelas múltiplas vítimas, e o entendimento firmado no IRDR apenas será aplicável aos processos que venham a ser ajuizados após a sua prolação.",
      "O IRDR não é cabível, uma vez que a técnica processual visa apenas a resolver controvérsia sobre questão unicamente de direito, seja processual ou material.",
      "A instauração do IRDR é possível, uma vez que visa a resolver controvérsia sobre questão de fato, com o objetivo de permitir a realização de prova pericial única, tal como na hipótese concreta.",
      "Não é possível instaurar o IRDR, que apenas é cabível em primeira instância e nos tribunais superiores."
    ],
    "certa": 1,
    "porque": "O incidente de resolução de demandas repetitivas é cabível quando houver controvérsia sobre questão unicamente de direito, e não sobre questão de fato a ser provada por perícia (CPC · Art. 976).",
    "origem": "real",
    "fonte": "FGV · OAB 33º Exame · Questão 54"
  },
  {
    "id": "real-fgv-oab33-q55",
    "leiId": "cpc",
    "numero": "525",
    "ref": "CPC · Art. 525",
    "area": "Processo",
    "q": "João Carlos ajuizou ação em face do Shopping Sky Mall, objetivando a devolução dos valores que superem o limite máximo previsto em lei de seu município, pagos em virtude do estacionamento de seu automóvel. Julgado procedente o pedido e iniciado o cumprimento de sentença, o executado apresentou impugnação, alegando ser inexigível a obrigação. Sustentou que o Supremo Tribunal Federal, em controle difuso de constitucionalidade, reconheceu a inconstitucionalidade da referida lei municipal que ampara o título judicial. Considerando que a decisão do STF foi proferida após o trânsito em julgado da ação movida por João Carlos, assinale a afirmativa correta.",
    "alts": [
      "É possível acolher a alegação do executado veiculada em sua impugnação, pois a decisão do STF sempre se sobrepõe ao título judicial.",
      "É possível acolher a alegação do executado apresentada em sua impugnação, pois não houve a modulação dos efeitos da decisão do STF.",
      "Não é possível acolher a alegação do executado veiculada por meio de impugnação, sendo necessário o ajuizamento de ação rescisória para desconstituir o título.",
      "Não é possível acolher a alegação do executado apresentada em sua impugnação, pois o reconhecimento da inconstitucionalidade se deu em controle difuso de inconstitucionalidade."
    ],
    "certa": 2,
    "porque": "Se a decisão do STF sobre a inconstitucionalidade for proferida após o trânsito em julgado da decisão exequenda, cabe ação rescisória, e não impugnação ao cumprimento (CPC · Art. 525).",
    "origem": "real",
    "fonte": "FGV · OAB 33º Exame · Questão 55"
  },
  {
    "id": "real-fgv-oab33-q56",
    "leiId": "cpc",
    "numero": "1012",
    "ref": "CPC · Art. 1.012",
    "area": "Processo",
    "q": "A corretora de seguros XYZ ajuizou ação de cobrança em face da Alegria Assistência Médica, pugnando pelo pagamento da taxa de comissão de corretagem que a segunda se recusa a pagar, apesar de a autora estar prestando devidamente serviços de corretagem. O juízo de primeiro grau julgou pela procedência do pedido, na mesma oportunidade concedendo tutela antecipada, para que a Alegria faça os pagamentos da comissão devida mensalmente. Nessa circunstância, o(a) advogado(a) da Alegria Assistência Médica, buscando imediatamente suspender os efeitos da sentença, deve",
    "alts": [
      "interpor Recurso Extraordinário, no prazo de 15 dias úteis, para que o Supremo Tribunal Federal reforme a sentença e pleiteando efeito suspensivo.",
      "interpor Apelação Cível, no prazo de 15 dias úteis, objetivando a reforma da sentença, e pleitear efeito suspensivo diretamente ao tribunal, por pedido próprio, durante a tramitação da apelação em primeiro grau.",
      "impetrar Mandado de Segurança contra a decisão que reputa ilegal, tendo como autoridade coatora o juizo sentenciante, para sustar os efeitos da sentença.",
      "interpor Agravo de Instrumento, no prazo de 15 dias úteis, para reforma da tutela antecipada."
    ],
    "certa": 1,
    "porque": "Contra a sentença cabe apelação em 15 dias úteis, e o efeito suspensivo pode ser requerido ao tribunal durante a tramitação do recurso em primeiro grau (CPC · Art. 1.012).",
    "origem": "real",
    "fonte": "FGV · OAB 33º Exame · Questão 56"
  },
  {
    "id": "real-fgv-oab33-q57",
    "leiId": "cpc",
    "numero": "300",
    "ref": "CPC · Art. 300",
    "area": "Processo",
    "q": "Thiago, empresário com renda mensal de R$ 1.000.000,00 (um milhão de reais), ajuizou ação pelo procedimento comum em face do plano de saúde X, com pedido de tutela provisória de urgência, para que o plano seja compelido a custear tratamento médico no valor de R$ 300.000,00 (trezentos mil reais). O juízo, embora entendendo estarem presentes a probabilidade de existência do direito alegado por Thiago e o risco à sua saúde, condicionou a concessão da tutela provisória de urgência à prestação de caução equivalente a R$ 100.000,00 (cem mil reais), de modo a ressarcir eventuais prejuízos que o plano de saúde X possa sofrer em havendo a cessação de eficácia da medida. A este respeito, assinale a afirmativa correta.",
    "alts": [
      "A exigência de caução para concessão de tutela provisória de urgência no caso em tela é desprovida de fundamento legal, razão pela qual é indevida.",
      "A decisão judicial que condicione a concessão de tutela provisória de urgência à prestação de caução é impugnável por meio de preliminar no recurso de apelação.",
      "A decisão está em desconformidade com o Código de Processo Civil, pois a caução para a concessão de tutela provisória deve ser de, no mínimo, 50% do valor econômico da pretensão.",
      "A exigência de caução, para concessão de tutela provisória de urgência, é admissível como forma de proteção ao ressarcimento de danos que o requerido possa sofrer em virtude da tutela."
    ],
    "certa": 3,
    "porque": "Para a concessão da tutela provisória de urgência, o juiz pode exigir caução real ou fidejussória idônea para ressarcir os danos que a outra parte possa vir a sofrer (CPC · Art. 300).",
    "origem": "real",
    "fonte": "FGV · OAB 33º Exame · Questão 57"
  },
  {
    "id": "real-fgv-oab33-q58",
    "leiId": "codigo-penal",
    "numero": "70",
    "ref": "CP · Art. 70",
    "area": "Penal",
    "q": "Félix, com dolo de matar seus vizinhos Lucas e Mário, detona uma granada na varanda da casa desses, que ali conversavam tranquilamente, obtendo o resultado desejado. Os fatos são descobertos pelo Ministério Público, que denuncia Félix por dois crimes autônomos de homicídio, em concurso material. Após regular procedimento, o Tribunal do Júri condenou o réu pelos dois crimes imputados e o magistrado, ao aplicar a pena, reconheceu o concurso material. Diante da sentença publicada, Félix indaga, reservadamente, se sua conduta efetivamente configuraria concurso material de dois crimes de homicídio dolosos. Na ocasião, o(a) advogado(a) do réu, sob o ponto de vista técnico, deverá esclarecer ao seu cliente que sua conduta configura dois crimes autônomos de homicídio,",
    "alts": [
      "em concurso material, sendo necessária a soma das penas aplicadas para cada um dos delitos.",
      "devendo ser reconhecida a forma continuada e, consequentemente, aplicada a regra da exasperação de uma das penas e não do cúmulo material.",
      "devendo ser reconhecido o concurso formal próprio e, consequentemente, aplicada a regra da exasperação de uma das penas e não do cúmulo material.",
      "devendo ser reconhecido o concurso formal impróprio, o que também imporia a regra da soma das penas aplicadas."
    ],
    "certa": 3,
    "porque": "No concurso formal, se a ação ou omissão é dolosa e os crimes resultam de desígnios autônomos, as penas aplicam-se cumulativamente, como no concurso material (CP · Art. 70).",
    "origem": "real",
    "fonte": "FGV · OAB 33º Exame · Questão 58"
  },
  {
    "id": "real-fgv-oab33-q60",
    "leiId": "codigo-penal",
    "numero": "317",
    "ref": "CP · Art. 317",
    "area": "Penal",
    "q": "Vitor, embora não tenha prestado concurso público, está exercendo, transitoriamente e sem receber qualquer remuneração, uma função pública. Em razão do exercício dessa função pública, Vitor aceita promessa de José, particular, de lhe pagar R$ 500,00 (quinhentos reais) em troca de um auxílio relacionado ao exercício dessa função. Ocorre que, apesar do auxílio, José não fez a transferência do valor prometido. Os fatos são descobertos pelo superior hierárquico de Vitor, que o indaga sobre o ocorrido. Na ocasião, Vitor confirma o acontecido, mas esclarece que não acreditava estar causando prejuízo para a Administração Pública. Em seguida, preocupado com as consequências jurídicas de seus atos, Vitor procura seu advogado em busca de assegurar que sua conduta fora legítima. Considerando apenas as informações narradas, o advogado de Vitor deverá esclarecer que sua conduta",
    "alts": [
      "não configura crime em razão de a função ser apenas transitória, logo não pode ser considerado funcionário público para efeitos penais, apesar de o recebimento de remuneração ser dispensável a tal conceito.",
      "não configura crime em razão de não receber remuneração pela prestação da função pública, logo não pode ser considerado funcionário público para efeitos penais, apesar de o exercício da função transitória não afastar, por si só, tal conceito.",
      "configura crime de corrupção ativa, na sua modalidade tentada.",
      "configura crime de corrupção passiva, na sua modalidade consumada."
    ],
    "certa": 3,
    "porque": "Solicitar ou aceitar promessa de vantagem indevida em razão da função pública configura corrupção passiva consumada, ainda que a vantagem não seja entregue (CP · Art. 317).",
    "origem": "real",
    "fonte": "FGV · OAB 33º Exame · Questão 60"
  },
  {
    "id": "real-fgv-oab33-q61",
    "leiId": "codigo-penal",
    "numero": "29",
    "ref": "CP · Art. 29",
    "area": "Penal",
    "q": "João e Carlos procuram Paulo para que, juntos, pratiquem um crime de roubo de carga. Apesar de se recusar a acompanhá-los na ação delituosa, Paulo oferece a garagem de sua casa para a guarda da carga roubada, conduta que seria fundamental na empreitada criminosa, já que João e Carlos não teriam outro local para esconder os bens subtraídos. Apenas por terem conseguido o acordo com Paulo, João e Carlos operam a subtração. Ao chegarem à casa de Paulo, este lhes informa que a garagem estava ocupada naquele momento e não poderia mais ser utilizada. Assim, o trio que dividiria os lucros procura o vizinho Pedro e, após contarem o ocorrido, pedem a garagem emprestada por um tempo, proposta que é aceita por Pedro. Sendo todos os fatos apurados e recuperada a carga na garagem de Pedro, as famílias de Paulo e Pedro procuram um(a) advogado(a) para saber acerca da situação jurídica deles. Na ocasião da assistência jurídica, o(a) advogado(a) deverá esclarecer que",
    "alts": [
      "ambos poderão ser responsabilizados pelo crime de roubo majorado.",
      "Paulo poderá ser responsabilizado pelo crime de roubo majorado, enquanto Pedro, apenas pelo crime de receptação.",
      "Paulo poderá ser responsabilizado pelo crime de roubo majorado, enquanto Pedro, apenas pelo crime de favorecimento real.",
      "Pedro e Paulo poderão ser responsabilizados pelo crime de favorecimento real."
    ],
    "certa": 2,
    "porque": "Quem, de qualquer modo, concorre para o crime incide nas penas a este cominadas, como o partícipe que oferece a garagem essencial à guarda da carga roubada (CP · Art. 29).",
    "origem": "real",
    "fonte": "FGV · OAB 33º Exame · Questão 61"
  },
  {
    "id": "real-fgv-oab33-q62",
    "leiId": "codigo-penal",
    "numero": "28",
    "ref": "CP · Art. 28",
    "area": "Penal",
    "q": "Após o expediente, Márcio saiu com seus colegas de trabalho para comemorar o sucesso das vendas naquele mês e sua escolha como melhor funcionário do período. Ao chegarem ao bar, Márcio entregou a chave de seu carro aos colegas, alertando-os que iria beber até se embriagar e cair. Após cumprir a promessa feita aos colegas, Márcio, completamente alterado, se dirigiu até o caixa do bar para pagar sua conta. Devido a divergências quanto à quantidade de bebida consumida, Márcio iniciou uma forte discussão com o atendente do estabelecimento e arremessou a garrafa de cerveja que segurava em sua direção, acertando a cabeça do funcionário e causando-lhe ferimentos de natureza grave. Preocupado com as consequências jurídicas de seu ato, Márcio o(a) procura, na condição de advogado(a), para assistência técnica. Considerando apenas as informações expostas, sob o ponto de vista técnico, você, como advogado(a), deverá esclarecer que a conduta praticada por Márcio configura",
    "alts": [
      "crime de lesão corporal grave, diante da embriaguez culposa, podendo ser reconhecida causa de diminuição de pena, já que a embriaguez era completa.",
      "conduta típica e ilícita, mas não culpável, diante da embriaguez culposa, afastando a culpabilidade do agente.",
      "crime de lesão corporal grave, com reconhecimento de agravante, diante da embriaguez preordenada.",
      "crime de lesão corporal grave, diante da embriaguez voluntária."
    ],
    "certa": 3,
    "porque": "A embriaguez voluntária ou culposa, pelo álcool ou substância de efeitos análogos, não exclui a imputabilidade penal (CP · Art. 28).",
    "origem": "real",
    "fonte": "FGV · OAB 33º Exame · Questão 62"
  },
  {
    "id": "real-fgv-oab33-q63",
    "leiId": "codigo-penal",
    "numero": "77",
    "ref": "CP · Art. 77",
    "area": "Penal",
    "q": "Vitor foi condenado pela prática de um crime de lesão corporal leve no contexto da violência doméstica e familiar contra a mulher, sendo aplicada pena privativa de liberdade de três meses de detenção, a ser cumprida em regime aberto, já que era primário e de bons antecedentes. Considerando a natureza do delito, o juiz deixou de substituir a pena privativa de liberdade por restritiva de direitos e não aplicou qualquer outro dispositivo legal que impedisse o recolhimento do autor ao cárcere. No momento da apelação, a defesa técnica de Vitor, de acordo com a legislação brasileira,",
    "alts": [
      "não poderá requerer a substituição da pena privativa de liberdade por restritiva de direitos, mas poderá pleitear a suspensão condicional da pena, que, inclusive, admite que seja fixada prestação de serviços à comunidade e limitação de final de semana por espaço de tempo.",
      "não poderá requerer a substituição da pena privativa de liberdade por restritiva de direitos, mas poderá pleitear a suspensão condicional da pena, que não admite que seja fixada como condição o cumprimento de prestação de serviços à comunidade.",
      "não poderá requerer a substituição da pena privativa de liberdade por restritiva de direitos e nem a suspensão condicional da pena, mas poderá pleitear que o regime aberto seja cumprido em prisão domiciliar com tornozeleira eletrônica.",
      "poderá requerer a substituição da pena privativa de liberdade por restritiva de direitos, que, contudo, não poderá ser apenas de prestação pecuniária por expressa vedação legal."
    ],
    "certa": 0,
    "porque": "Não cabendo a substituição por restritiva de direitos na violência doméstica, pode ser pleiteada a suspensão condicional da pena privativa de liberdade não superior a dois anos (CP · Art. 77).",
    "origem": "real",
    "fonte": "FGV · OAB 33º Exame · Questão 63"
  },
  {
    "id": "real-fgv-oab33-q64",
    "leiId": "cpp",
    "numero": "158",
    "ref": "CPP · Art. 158",
    "area": "Processo",
    "q": "Vanessa foi presa em flagrante, logo após cometer um crime de furto em residência. A proprietária do imóvel, Jurema, 61 anos, informou aos policiais que viu, pelas câmeras de segurança, Vanessa escalando o alto muro da residência e ingressando na casa, acreditando a vítima que a mesma rompeu o cadeado da porta, já que este encontrava-se arrombado. Por determinação da autoridade policial, um perito oficial compareceu à residência de Jurema e realizou laudo pericial para confirmar que o muro que Vanessa pulou era de grande altura e demandava esforço no ato. Deixou, porém, de realizar a perícia no cadeado e na porta por onde Vanessa teria entrado na casa. Vanessa foi denunciada pelo crime de furto qualificado, sendo imputado pelo Ministério Público a qualificadora da escalada e do rompimento de obstáculo. No curso da instrução, assistida a ré pela Defensoria Pública, as partes tiveram acesso ao laudo pericial e, em seu interrogatório, Vanessa confessou os fatos, inclusive o rompimento do cadeado para ingresso na residência, bem como informou que sabia que a lesada era uma senhora de idade. A vítima Jurema não compareceu, alegando que não poderia deixar sua residência exposta, já que o cadeado da casa ainda estava arrombado, argumentando ser idosa, acostando sua carteira de habilitação, e destacando que as imagens da câmera de segurança, já juntadas ao processo, confirmavam a autoria delitiva. Você, como advogado(a), foi constituído(a) por Vanessa para a apresentação de alegações finais. Considerando as informações expostas, você deverá alegar que",
    "alts": [
      "a perícia realizada no muro não poderá ser considerada prova, mas tão só elemento informativo a ser confirmado por provas produzidas sob o crivo do contraditório, tendo em vista que as partes não participaram da elaboração do laudo.",
      "deve ser afastada a qualificadora com fundamento no rompimento de obstáculo, já que não foi produzida prova pericial, não sendo suficiente a confissão da acusada.",
      "a perícia realizada para demonstrar a escalada foi inválida, pois não foi realizada por dois peritos oficiais, nos termos da determinação do Código de Processo Penal.",
      "a idade da vítima não foi comprovada por documento idôneo, não podendo ser reconhecida agravante por tal fundamento."
    ],
    "certa": 1,
    "porque": "Quando a infração deixar vestígios, é indispensável o exame de corpo de delito, não podendo supri-lo a confissão do acusado, como na qualificadora do rompimento de obstáculo (CPP · Art. 158).",
    "origem": "real",
    "fonte": "FGV · OAB 33º Exame · Questão 64"
  },
  {
    "id": "real-fgv-oab33-q65",
    "leiId": "cpp",
    "numero": "25",
    "ref": "CPP · Art. 25",
    "area": "Processo",
    "q": "Durante uma festa em uma casa noturna, Michele se desentende com sua amiga Flávia e lhe desfere um tapa no rosto, causando-lhe lesão corporal de natureza leve. Flávia, então, se dirige à autoridade policial e registra o fato, manifestando expressamente seu interesse em representar contra Michele, tendo em vista a natureza de ação penal pública condicionada à representação. Findo o procedimento policial, os autos foram encaminhados ao Juizado Especial competente e o Ministério Público apresentou proposta de transação penal à Michele, que não a aceitou. Após o oferecimento de denúncia pelo Parquet, Flávia se diz arrependida e manifesta ao seu advogado interesse em se retratar da representação oferecida, destacando que ainda não foi recebida a inicial acusatória. Considerando os fatos acima narrados, você, como advogado(a) de Flávia, deverá esclarecer que",
    "alts": [
      "a representação será irretratável na hipótese, por já ter sido oferecida a denúncia.",
      "a retratação da representação poderá ser realizada até o momento da sentença, não dependendo de formalidades legais.",
      "a retratação da representação será cabível até o recebimento da denúncia, em audiência perante o juiz, especialmente designada para tal finalidade.",
      "a representação será irretratável, independentemente do momento processual, por se tratar de ação penal de natureza pública, de modo que o Ministério Público continua sendo o titular da ação."
    ],
    "certa": 0,
    "porque": "A representação será irretratável depois de oferecida a denúncia, ainda que esta ainda não tenha sido recebida (CPP · Art. 25).",
    "origem": "real",
    "fonte": "FGV · OAB 33º Exame · Questão 65"
  },
  {
    "id": "real-fgv-oab33-q66",
    "leiId": "ctb",
    "numero": "294",
    "ref": "CTB · Art. 294",
    "area": "Penal",
    "q": "Fernando foi preso em flagrante e indiciado pela suposta prática do crime previsto no Art. 306 da Lei 9.503/97 (Código de Trânsito Brasileiro), pois conduzia veículo automotor em via pública sob a influência de álcool. O magistrado competente, ao analisar o auto de prisão em flagrante, concedeu a liberdade provisória, aplicando a cautelar de suspensão da habilitação para dirigir veículo automotor. Fernando, entendendo que a cautelar prejudicaria seu sustento, já que era motorista de caminhão, solicita que você, como advogado(a), adote as medidas cabíveis para questionar a decisão do magistrado de aplicar a cautelar alternativa de suspensão da habilitação. Considerando apenas as informações expostas, de acordo com a Lei nº 9.503/97, o(a) advogado(a) de Fernando",
    "alts": [
      "não poderá apresentar recurso, tendo em vista que a decisão que aplica cautelar alternativa é irrecorrível.",
      "poderá apresentar recurso de apelação.",
      "poderá apresentar recurso em sentido estrito.",
      "poderá apresentar recurso de agravo."
    ],
    "certa": 2,
    "porque": "Da decisão que decretar, como medida cautelar, a suspensão da habilitação para dirigir veículo automotor cabe recurso em sentido estrito (CTB · Art. 294).",
    "origem": "real",
    "fonte": "FGV · OAB 33º Exame · Questão 66"
  },
  {
    "id": "real-fgv-oab33-q67",
    "leiId": "cpp",
    "numero": "478",
    "ref": "CPP · Art. 478",
    "area": "Processo",
    "q": "Bartolomeu foi denunciado e pronunciado pela suposta prática de um crime de homicídio qualificado. No dia da sessão plenária do Tribunal do Júri, no momento dos debates orais, o Promotor de Justiça iniciou sua fala lendo o teor da denúncia para que os jurados tivessem conhecimento sobre os fatos imputados. Após, afirmou que estaria presente a prova da materialidade e de autoria, passando a ler a decisão de pronúncia e destacar que esta demonstraria a veracidade do que assegurava sobre a prova da prática do crime por Bartolomeu. Por fim, o Parquet leu reportagem jornalística que apontava Bartolomeu como possível autor do homicídio, sendo certo que tal documentação foi acostada ao procedimento sete dias antes da sessão plenária, tendo a defesa acesso à mesma quatro dias úteis antes do julgamento. Em sua fala, a defesa técnica de Bartolomeu pugnou pela absolvição, negando a autoria, e consignou em ata seu inconformismo com a leitura da denúncia, a menção à pronúncia e a leitura da reportagem jornalística. O réu foi condenado. Considerando as informações narradas, com base nas previsões legais e sob o ponto de vista técnico, no momento de apresentar recurso de apelação, o(a) advogado(a) de Bartolomeu poderá alegar a existência de nulidade, em razão",
    "alts": [
      "da leitura da denúncia, da menção à pronúncia e leitura da reportagem jornalística.",
      "da menção à pronúncia e leitura da reportagem jornalística, apenas.",
      "da leitura da reportagem jornalística, apenas.",
      "da menção à pronúncia, apenas."
    ],
    "certa": 3,
    "porque": "Durante os debates no júri, as partes não podem, sob pena de nulidade, fazer referência à decisão de pronúncia como argumento de autoridade (CPP · Art. 478).",
    "origem": "real",
    "fonte": "FGV · OAB 33º Exame · Questão 67"
  },
  {
    "id": "real-fgv-oab33-q68",
    "leiId": "execucao-penal",
    "numero": "197",
    "ref": "Lei 7.210/1984 · Art. 197",
    "area": "Penal",
    "q": "Paulo, advogado, foi intimado de duas decisões proferidas pelo juízo da execução penal do Rio de Janeiro, em relação a dois de seus clientes. Na primeira, foi determinada a perda de 1/5 (um quinto) dos dias remidos por Lúcio, considerando que foi reconhecida, por meio de procedimento regular, observadas as exigências legais, a prática de falta grave pelo mesmo. Na segunda decisão, o pedido de progressão de regime formulado por Paulo em relação ao apenado Flávio foi deferido, tendo o magistrado fixado, como condição a ser observada no regime aberto, o cumprimento de prestação de serviços à comunidade. Diante das intimações, Paulo poderá apresentar",
    "alts": [
      "recurso em sentido estrito para questionar as duas decisões do magistrado, que seriam ilegais.",
      "agravo para questionar as duas decisões do magistrado, que seriam ilegais.",
      "agravo para questionar apenas a decisão que determinou a perda dos dias remidos, que seria ilegal, mas não a que fixou condições especiais para a progressão de regime.",
      "agravo para questionar a decisão que fixou a prestação de serviço à comunidade como condição para a progressão para o regime aberto, não havendo ilegalidade, porém, na determinação da perda de 1/5 (um quinto) dos dias remidos por Lúcio."
    ],
    "certa": 3,
    "porque": "Das decisões proferidas pelo juiz da execução penal caberá recurso de agravo, sem efeito suspensivo, como contra a condição imposta no regime aberto (Lei 7.210/1984 · Art. 197).",
    "origem": "real",
    "fonte": "FGV · OAB 33º Exame · Questão 68"
  },
  {
    "id": "real-fgv-oab33-q69",
    "leiId": "cpp",
    "numero": "28-A",
    "ref": "CPP · Art. 28-A",
    "area": "Processo",
    "q": "Carlos, em relatório final conclusivo de inquérito policial, foi indiciado pela prática do crime de receptação qualificada (Art. 180, §1º, CP – pena: 3 a 8 anos de reclusão e multa). Recebido o procedimento investigatório, o Promotor de Justiça verificou, na Folha de Antecedentes Criminais, que Carlos possuía uma única anotação e era tecnicamente primário, mas que teria sido beneficiado, oito anos antes da suposta nova prática delitiva, por proposta de suspensão condicional do processo em relação a crime de estelionato. Considerando as informações expostas, você, como advogado(a) de Carlos, deverá esclarecer que, de acordo com o Código de Processo Penal,",
    "alts": [
      "poderá ser proposto acordo de não persecução penal, independentemente da confissão do indiciado, podendo, contudo, ser imposto ressarcimento do dano e prestação de serviço à comunidade por tempo limitado em caso de aceitação.",
      "não poderá ser proposto o acordo de não persecução penal, tendo em vista que o suposto autor já foi beneficiado com suspensão condicional do processo anteriormente.",
      "poderá ser proposto acordo de não persecução penal, considerando a pena e natureza do crime, mas Carlos necessariamente deverá confessar a prática delitiva.",
      "não poderá ser proposto o acordo de não persecução penal, em razão da pena máxima prevista para o delito ultrapassar quatro anos de reclusão."
    ],
    "certa": 2,
    "porque": "O acordo de não persecução penal pode ser proposto para infração sem violência ou grave ameaça e com pena mínima inferior a quatro anos, desde que o investigado confesse formal e circunstancialmente (CPP · Art. 28-A).",
    "origem": "real",
    "fonte": "FGV · OAB 33º Exame · Questão 69"
  },
  {
    "id": "real-fgv-oab33-q70",
    "leiId": "clt",
    "numero": "477",
    "ref": "CLT · Art. 477",
    "area": "Trabalho",
    "q": "Walmir foi empregado da sociedade empresária Lanchonete Chapa Quente Ltda., na qual atuou como atendente por um ano e três meses, sendo dispensado sem justa causa em julho de 2021. A sociedade empresária procura você, como advogado(a), para saber o modo de pagamento dos direitos devidos a Walmir. De acordo com o que dispõe a CLT, sabendo-se que a norma coletiva nada dispõe a respeito, assinale a afirmativa correta.",
    "alts": [
      "Uma vez que o contrato vigorou por mais de um ano, deve ser feita a homologação perante o sindicato de classe do empregado ou perante o Ministério do Trabalho.",
      "O pagamento poderá ocorrer na própria empresa, pois não há mais necessidade de homologação da rescisão contratual pelo sindicato profissional ou pelo Ministério do Trabalho.",
      "Não havendo discórdia sobre o valor devido a Walmir, deverá ser apresentada uma homologação de acordo extrajudicial na Justiça do Trabalho, com assinatura de advogado comum.",
      "A sociedade empresária, ao optar por fazer o pagamento em suas próprias instalações, deverá obrigatoriamente depositar o valor na conta do trabalhador para ter a prova futura do adimplemento."
    ],
    "certa": 1,
    "porque": "Na extinção do contrato de trabalho, o pagamento das verbas rescisórias pode ser feito na própria empresa, sem homologação pelo sindicato ou pelo Ministério do Trabalho (CLT · Art. 477).",
    "origem": "real",
    "fonte": "FGV · OAB 33º Exame · Questão 70"
  },
  {
    "id": "real-fgv-oab33-q72",
    "leiId": "clt",
    "numero": "192",
    "ref": "CLT · Art. 192",
    "area": "Trabalho",
    "q": "Um grupo de investidores está estimando custos para montar empresas em diversos ramos. Por isso, procuraram você, como advogado(a), para serem informados sobre os custos dos adicionais de periculosidade e insalubridade nas folhas de pagamento. Sobre a orientação dada, de acordo com o texto da CLT, assinale a afirmativa correta.",
    "alts": [
      "O adicional de insalubridade varia entre os graus mínimo, médio e máximo sobre o salário mínimo; o de periculosidade tem percentual fixo: 30% do salário básico do empregado.",
      "Os adicionais de periculosidade e insalubridade variam entre os graus mínimo, médio e máximo, sendo, respectivamente, de 10%, 20% e 30% do salário dos empregados.",
      "As atividades com inflamáveis, explosivos e energia elétrica são consideradas as de maior risco, com um adicional de 50% sobre as remunerações dos empregados.",
      "O direito do empregado ao adicional de insalubridade ou periculosidade só pode cessar com a mudança de função ou por determinação judicial."
    ],
    "certa": 0,
    "porque": "O adicional de insalubridade varia nos graus mínimo, médio e máximo sobre o salário mínimo, enquanto o de periculosidade é fixo, de 30% do salário básico (CLT · Art. 192).",
    "origem": "real",
    "fonte": "FGV · OAB 33º Exame · Questão 72"
  },
  {
    "id": "real-fgv-oab33-q73",
    "leiId": "clt",
    "numero": "468",
    "ref": "CLT · Art. 468",
    "area": "Trabalho",
    "q": "Genilson e Carla trabalham como operadores de atendimento em uma sociedade empresária de telemarketing. Ambos possuem plano de saúde empresarial, previsto no regulamento interno e custeado integralmente pelo empregador, com direito a uma ampla rede credenciada e quarto particular em caso de eventual internação. Ocorre que a sociedade empresária, desejando reduzir seus custos, alterou o regulamento e informou seus empregados que o plano foi modificado, com redução significativa da rede credenciada e que, eventual internação hospitalar, seria feita em enfermaria – e não mais em quarto particular. Sobre a alteração efetuada e de acordo com a CLT, assinale a afirmativa correta.",
    "alts": [
      "A alteração não é válida para Genilson e Carla, porque só pode ser efetivada para aqueles admitidos após a mudança.",
      "A alteração é válida para Genilson e Carla, porque o plano de saúde continuou a ser mantido, ainda que em condições diferentes.",
      "A alteração somente será válida para os admitidos anteriormente à mudança.",
      "A alteração, que alcança apenas os admitidos após a mudança, deve ser homologada judicialmente."
    ],
    "certa": 0,
    "porque": "A alteração prejudicial de regulamento da empresa, como a redução do plano de saúde, só atinge os trabalhadores admitidos após a alteração, não os já contratados (CLT · Art. 468).",
    "origem": "real",
    "fonte": "FGV · OAB 33º Exame · Questão 73"
  },
  {
    "id": "real-fgv-oab33-q74",
    "leiId": "clt",
    "numero": "477",
    "ref": "CLT · Art. 477",
    "area": "Trabalho",
    "q": "Suelen trabalhava na Churrascaria Boi Mal Passado Ltda. como auxiliar de cozinha, recebendo salário fixo de R$ 1.500,00 (um mil e quinhentos reais) mensais. Por encontrar-se em dificuldade financeira, Suelen pediu ao seu empregador um empréstimo de R$ 4.500,00 (quatro mil e quinhentos reais) para ser descontado em parcelas de R$ 500,00 (quinhentos reais) ao longo do tempo. Sensibilizado com a situação da empregada, a sociedade empresária fez o empréstimo solicitado, mas 1 mês após Suelen pediu demissão, sem ter pago qualquer parcela do empréstimo. Considerando a situação de fato, a previsão da CLT e que a empresa elaborará o termo de rescisão do contrato de trabalho (TRCT), assinale a afirmativa correta.",
    "alts": [
      "A sociedade empresária poderá descontar todo o resíduo do empréstimo do TRCT.",
      "A sociedade empresária poderá, no máximo, descontar no TRCT o valor de R$ 1.500,00 (um mil e quinhentos reais).",
      "Não pode haver qualquer desconto no TRCT, porque o empréstimo tem a natureza de contrato civil, de modo que a sociedade empresária deverá cobrá-lo na justiça comum.",
      "Por Lei, a sociedade empresária tem direito de descontar no TRCT o dobro da remuneração do empregado por eventual dívida dele."
    ],
    "certa": 1,
    "porque": "No termo de rescisão do contrato de trabalho, qualquer compensação no pagamento não poderá exceder o equivalente a um mês de remuneração do empregado (CLT · Art. 477).",
    "origem": "real",
    "fonte": "FGV · OAB 33º Exame · Questão 74"
  },
  {
    "id": "real-fgv-oab33-q75",
    "leiId": "clt",
    "numero": "165",
    "ref": "CLT · Art. 165",
    "area": "Trabalho",
    "q": "Jorge e Manoel integram a Comissão Interna de Prevenção de Acidentes (CIPA) da empresa na qual trabalham. Jorge é representante do empregador e Manoel, representante dos empregados. Durante a vigência dos seus mandatos, ambos foram dispensados, sem justa causa, na mesma semana, recebendo aviso prévio indenizado. Considerando a situação de fato e a previsão da CLT, assinale a afirmativa correta.",
    "alts": [
      "Não há empecilho à dispensa de Jorge, mas Manoel tem garantia no emprego e não poderia ser desligado sem justa causa.",
      "Ambos os empregados podem ser dispensados, porque o empregador concedeu aviso prévio indenizado.",
      "Jorge, por ser representante do empregador junto à CIPA e dele ter confiança, não poderá ser dispensado, exceto por justa causa.",
      "Nenhum empregado integrante da CIPA pode ser dispensado sem justa causa durante o mandato e até 1 ano após."
    ],
    "certa": 0,
    "porque": "Os titulares da representação dos empregados nas CIPAs não podem sofrer despedida arbitrária, garantia que não alcança o representante do empregador (CLT · Art. 165).",
    "origem": "real",
    "fonte": "FGV · OAB 33º Exame · Questão 75"
  },
  {
    "id": "real-fgv-oab33-q76",
    "leiId": "clt",
    "numero": "844",
    "ref": "CLT · Art. 844",
    "area": "Trabalho",
    "q": "Maurício ajuizou reclamação trabalhista, em agosto de 2021, contra a sua ex-empregadora, a sociedade empresária Sorvetes Glacial Ltda., postulando o pagamento de horas extras e verbas resilitórias. No dia da audiência inaugural, feito o pregão com pontualidade, o autor compareceu acompanhado de seu advogado, estando ainda presente o advogado da empresa, mas ausente o preposto. O advogado do réu requereu que se aguardasse o prazo de 15 minutos, mas diante da negativa do advogado do autor, que não concordou em aguardar, teve início a audiência. O advogado do autor requereu a aplicação da revelia e o advogado do réu informou que havia protocolizado defesa com documentos pelo processo judicial eletrônico (PJe), requerendo que fossem recebidos. Diante da situação e dos termos da CLT, assinale a afirmativa correta.",
    "alts": [
      "Deverá ser aplicada a revelia em razão da ausência do preposto e desprezada a defesa.",
      "Há nulidade do ato porque a CLT determina que se aguarde a parte até 15 minutos após o horário designado.",
      "Sendo a CLT omissa a respeito, caberá ao juiz definir se haverá revelia ou remarcação da audiência.",
      "A defesa e os documentos apresentados devem ser aceitos."
    ],
    "certa": 3,
    "porque": "Ainda que ausente o reclamado, presente o advogado na audiência, serão aceitos a contestação e os documentos eventualmente apresentados (CLT · Art. 844).",
    "origem": "real",
    "fonte": "FGV · OAB 33º Exame · Questão 76"
  },
  {
    "id": "real-fgv-oab33-q77",
    "leiId": "clt",
    "numero": "896",
    "ref": "CLT · Art. 896",
    "area": "Trabalho",
    "q": "Renata, professora de Artes, lecionou na Escola do Futuro. Em sede de reclamação trabalhista, um de seus pedidos foi julgado improcedente, sendo certo que o que você pleiteava, na qualidade de advogado(a) de Renata, estava fundamentado na aplicação incontroversa de súmula do TST a respeito da matéria. Ainda assim, o TRT respectivo, ao julgar seu recurso, manteve a decisão de primeira instância. Considerando que a referida decisão não deixou margem à oposição de embargos de declaração, assinale a opção que indica a medida jurídica a ser adotada.",
    "alts": [
      "Interposição de agravo de instrumento.",
      "Interposição de agravo de petição.",
      "Ajuizamento de ação rescisória.",
      "Interposição de recurso de revista."
    ],
    "certa": 3,
    "porque": "Cabe recurso de revista contra decisão proferida em grau de recurso ordinário que contrariar súmula de jurisprudência uniforme do Tribunal Superior do Trabalho (CLT · Art. 896).",
    "origem": "real",
    "fonte": "FGV · OAB 33º Exame · Questão 77"
  },
  {
    "id": "real-fgv-oab33-q78",
    "leiId": "clt",
    "numero": "855-B",
    "ref": "CLT · Art. 855-B",
    "area": "Trabalho",
    "q": "Duas irmãs costureiras trabalharam juntas em uma confecção. A mais velha era empregadora da mais nova, que gerenciava a atividade. Devido a um desentendimento em família, a irmã mais nova foi dispensada. Em decorrência da relação fraternal, chegaram a um bom termo sem a necessidade de ajuizamento da demanda. Porém, por segurança de ambas, gostariam de ver garantidos, judicialmente, os termos do acordo e procuraram você, como advogado consultor. Diante disso, observados os termos da CLT, assinale a afirmativa correta.",
    "alts": [
      "Deverá ser distribuída uma petição requerendo a homologação de acordo extrajudicial, sendo que as partes deverão obrigatoriamente estar representadas por advogado, ainda que comum.",
      "Deverá ser ajuizada uma ação trabalhista e realizado um acordo na primeira audiência, vigorando o jus postulandi.",
      "Deverá ser distribuída uma petição requerendo a homologação de acordo extrajudicial, sendo que as partes não precisarão estar representadas por advogado, em razão do jus postulandi.",
      "Deverá ser distribuída uma petição requerendo a homologação de acordo extrajudicial, sendo que as partes deverão obrigatoriamente estar representadas por advogados distintos."
    ],
    "certa": 3,
    "porque": "Na homologação de acordo extrajudicial, é obrigatória a representação das partes por advogado, e elas não poderão ser representadas por advogado comum (CLT · Art. 855-B).",
    "origem": "real",
    "fonte": "FGV · OAB 33º Exame · Questão 78"
  },
  {
    "id": "real-fgv-oab33-q79",
    "leiId": "clt",
    "numero": "895",
    "ref": "CLT · Art. 895",
    "area": "Trabalho",
    "q": "Uma sociedade de economia mista do Estado do Maranhão, após devidamente citada em reclamação trabalhista de um empregado, apresentou defesa e produziu provas em juízo, mas foi condenada na sentença. Assinale a opção que, de acordo com a CLT, indica o prazo que a empresa em questão possui para recorrer ao TRT.",
    "alts": [
      "8 dias úteis.",
      "16 dias úteis.",
      "8 dias corridos.",
      "16 dias corridos."
    ],
    "certa": 0,
    "porque": "Cabe recurso ordinário para a instância superior das decisões definitivas das Varas e Juízos, no prazo de oito dias (CLT · Art. 895).",
    "origem": "real",
    "fonte": "FGV · OAB 33º Exame · Questão 79"
  },
  {
    "id": "real-fgv-oab33-q80",
    "leiId": "clt",
    "numero": "899",
    "ref": "CLT · Art. 899",
    "area": "Trabalho",
    "q": "A sociedade empresária Refeições Tempero de Casa Ltda. é ré em uma reclamação trabalhista movida por sua ex-empregada Rosângela, que lá atuou como cozinheira. Após devidamente contestada e instruída, foi prolatada sentença, em outubro de 2021, julgando os pedidos procedentes em parte. Ocorre que no mesmo dia da publicação da sentença, a sociedade empresária teve sua recuperação judicial deferida pela justiça estadual. Nada foi decidido a respeito de gratuidade de justiça para a sociedade empresária. Diante da situação apresentada, da previsão contida na CLT e considerando que a sociedade pretende recorrer da sentença, assinale a afirmativa correta.",
    "alts": [
      "Com a recuperação judicial deferida, a sociedade empresária fica dispensada de efetuar qualquer preparo para recorrer.",
      "A sociedade empresária terá de recolher as custas, mas não precisará efetuar o depósito recursal para recorrer.",
      "Como a sociedade empresária não teve a falência decretada, mas sim a recuperação judicial deferida, efetuará normalmente o preparo.",
      "A sociedade empresária, diante da recuperação judicial deferida, pagará metade das custas e do depósito recursal."
    ],
    "certa": 1,
    "porque": "São isentas do depósito recursal as empresas em recuperação judicial, mas as custas processuais continuam devidas para recorrer (CLT · Art. 899).",
    "origem": "real",
    "fonte": "FGV · OAB 33º Exame · Questão 80"
  }
];
