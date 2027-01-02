// Questões REAIS de prova oficial pública — LOTE 7 (2027-01-02):
// FGV, Exame de Ordem Unificado OAB 28º (XXVIII, 17/03/2019),
// 1ª fase, Tipo 1 (Branca).
// Caderno, gabarito preliminar retificado e comunicados
// oficiais (s.oab.org.br):
// 28 caderno Tipo 1
// https://s.oab.org.br/arquivos/2019/10/e4bb2b18-7543-41c3-89b6-e45f864ec928.pdf
// 28 gabaritos preliminares (republicados com a retificação)
// https://s.oab.org.br/arquivos/2019/10/02dee10a-75b8-472a-bcdb-d24e9df8e4a0.pdf
// 28 comunicado de retificação do gabarito da questão 47 do
// Tipo 1, de A para B (19/03/2019)
// https://s.oab.org.br/arquivos/2019/10/251c7b07-ce89-49a0-a462-9f605efab3f3.pdf
// 28 comunicado de anulação da questão 37 do Tipo 1
// (10/04/2019)
// https://s.oab.org.br/arquivos/2019/10/fef33622-92d9-45f7-92ed-56fa8c5c93ac.pdf
// Hashes SHA-256 conferidos na coleta:
// 28 caderno    55814b1a13a9f7cfa2698998ac95a6480e7331d8aa0b766832ed6943b778e5d8
// 28 gabarito   4b8bbb4c58afb50d7c957056e1b15a371609c810452534df55cb624466b9bc47
// 28 retificação 8fb80a386b7ac9afe56cfd33526490b16d4fe1646b8cabca79fff7cd1f30bf95
// 28 anulação   6d53674fb4b3c03a042d0bd05522959840e3a0a0f0951c0854eb1545170943e7
// Nota sobre o gabarito: não foi localizado gabarito
// definitivo separado no s.oab.org.br; o gabarito usado é o
// preliminar republicado já com a retificação da questão 47
// do Tipo 1 (de A para B, comunicado de 19/03/2019), mantido
// com a anulação da questão 37 do Tipo 1 pelo comunicado
// oficial de 10/04/2019, com pontuação a todos os
// examinandos; a questão 37 consta com letra no gabarito
// preliminar, mas ficou fora, como as demais anuladas dos
// lotes anteriores. "certa" é o índice da letra do gabarito
// preliminar retificado do Tipo 1 (A=0, B=1, C=2, D=3).
// Examinadas 80; entraram 60 ligadas a artigo existente do
// pacote (31 leis).
// Fora: 20 — 1 anulada (questão 37), 2 de Filosofia
// (questões 9 e 10) e 17 sem artigo claro no pacote
// (questões 2 e 6: só Código de Ética e Disciplina sem
// âncora no EAOAB; questão 7: só Regulamento Geral sem
// âncora no EAOAB; questão 18: Pacto Internacional dos
// Direitos Civis e Políticos; questão 20: Corte
// Internacional de Justiça, sem artigo único claro no
// pacote; questão 21: colheita de provas por representantes
// diplomáticos ou agentes consulares, vedação sem artigo
// claro no CPC do pacote; questão 27: modalidade convite da
// Lei 8.666/1993, revogada e sem correspondente no pacote
// (Lei 14.133/2021); questão 28: Lei 8.112/1990 (processo
// administrativo disciplinar); questão 29: Lei 8.987/1995
// (concessões); questão 32: desapropriação (Decreto-Lei
// 3.365/1941); questão 33: audiência pública em estudo de
// impacto ambiental (Lei 6.938/1981 e normas do CONAMA);
// questão 34: Lei 9.985/2000 (SNUC); questão 46: cheque
// pós-datado (Lei 7.357/1985 e Súmula 370 do STJ, sem âncora
// clara no pacote); questão 48: nota promissória/Lei
// Uniforme de Genebra; questão 62: indulto no porte de arma
// de uso restrito (Lei 8.072/1990 e Lei 10.826/2003, sem
// âncora no pacote além do racismo na CF/88); questão 68:
// Lei 9.296/1996 (interceptação telefônica); questão 75:
// Lei 11.770/2008 (empresa cidadã)).
// Licença/uso: questão de exame público com fonte citada, tese do
// ato oficial (Lei 9.610/1998, art. 8º, IV); nenhuma licença da
// FGV/OAB foi concedida nem é alegada — uso comercial em app pago
// pede confirmação de advogado (ver ATRIBUICOES.md). Enunciado e
// alternativas são os da prova; o "porque" é da Lexia, ligado ao
// artigo do pacote. Alternativas são embaralhadas na exibição.
// Integração em questoes.ts é do coordenador (este arquivo ainda
// não é importado).
import type { Questao } from "./questoes.ts";

export const QUESTOES_REAIS_LOTE7_OAB28: Questao[] = [
  {
    "id": "real-fgv-oab28-q1",
    "leiId": "estatuto-advocacia",
    "numero": "22",
    "ref": "EAOAB · Art. 22",
    "area": "Processo",
    "q": "Eduardo contrata o advogado Marcelo para propor ação condenatória de obrigação de fazer em face de João. São convencionados honorários contratuais, porém o contrato de honorários advocatícios é omisso quanto à forma de pagamento. Proposta a ação, Marcelo cobra de Eduardo o pagamento de metade dos honorários acordados. De acordo com o Estatuto da OAB, assinale a afirmativa correta.",
    "alts": [
      "Marcelo pode cobrar de Eduardo metade dos honorários, pois na ausência de estipulação sobre a forma de pagamento, metade dos honorários é devida no início do serviço e metade é devida no final.",
      "Marcelo pode cobrar de Eduardo metade dos honorários, pois na ausência de estipulação sobre a forma de pagamento, os honorários são devidos integralmente desde o início do serviço.",
      "Marcelo não pode cobrar de Eduardo metade dos honorários, pois na ausência de estipulação sobre a forma de pagamento, os honorários somente são devidos após a decisão de primeira instância.",
      "Marcelo não pode cobrar de Eduardo metade dos honorários, pois na ausência de estipulação sobre a forma de pagamento, apenas um terço é devido no início do serviço."
    ],
    "certa": 3,
    "porque": "Salvo estipulação em contrário, um terço dos honorários é devido no início do serviço, outro terço até a decisão de primeira instância e o restante no final; metade não é devida só com a propositura da ação (EAOAB · Art. 22).",
    "origem": "real",
    "fonte": "FGV · OAB 28º Exame · Questão 1"
  },
  {
    "id": "real-fgv-oab28-q3",
    "leiId": "estatuto-advocacia",
    "numero": "72",
    "ref": "EAOAB · Art. 72",
    "area": "Processo",
    "q": "Maria teve processo disciplinar recém instaurado contra si pelo Conselho Seccional da OAB, no qual está inscrita. No dia seguinte à sua notificação por meio de edital, encontra-se no fórum com Tânia, sua ex-colega de faculdade, que veio comentar com Maria sobre o conteúdo do referido processo. De acordo com o Estatuto da OAB, Tânia poderia conhecer o conteúdo do processo disciplinar instaurado, em face de Maria,",
    "alts": [
      "por qualquer meio, dada a natureza pública de sua tramitação.",
      "se fosse parte, defensora de parte ou autoridade judiciária competente, dada a natureza sigilosa de sua tramitação.",
      "caso tivesse tido acesso à notificação inicial, feita por meio de edital, dada a natureza pública de sua tramitação.",
      "em nenhuma hipótese, dada a natureza sigilosa de sua tramitação."
    ],
    "certa": 1,
    "porque": "O processo disciplinar tramita em sigilo até o seu término, só tendo acesso às suas informações as partes, seus defensores e a autoridade judiciária competente (EAOAB · Art. 72).",
    "origem": "real",
    "fonte": "FGV · OAB 28º Exame · Questão 3"
  },
  {
    "id": "real-fgv-oab28-q4",
    "leiId": "estatuto-advocacia",
    "numero": "62",
    "ref": "EAOAB · Art. 62",
    "area": "Processo",
    "q": "Em certo Estado da Federação X, há notícias fundadas acerca de irregularidades na Caixa de Assistência dos Advogados, em razão de malversação de receitas, gerando hipótese de intervenção. Considerando a situação hipotética, assinale a afirmativa correta.",
    "alts": [
      "Quanto à receita destinada à Caixa de Assistência dos Advogados, cabe-lhe metade da receita das anuidades recebidas pelo Conselho Seccional. Diante da notícia de malversação dos valores, a intervenção na Caixa de Assistência dos advogados é atribuição do Conselho Seccional do estado X.",
      "Quanto à receita destinada à Caixa de Assistência dos Advogados, não lhe podem ser destinados valores decorrentes das anuidades recebidas pelo Conselho Seccional, mas apenas contribuições específicas. Diante da notícia de malversação dos valores, a intervenção na Caixa de Assistência dos advogados é atribuição do Conselho Federal da OAB.",
      "Quanto à receita destinada à Caixa de Assistência dos Advogados, cabe-lhe metade da receita das anuidades recebidas pelo Conselho Seccional. Diante da notícia de malversação dos valores, a intervenção na Caixa de Assistência dos advogados é atribuição do Conselho Federal da OAB.",
      "Quanto à receita destinada à Caixa de Assistência dos Advogados, não lhe podem ser destinados valores decorrentes das anuidades recebidas pelo Conselho Seccional, mas apenas contribuições específicas. Diante da notícia de malversação dos valores, a intervenção na Caixa de Assistência dos advogados é atribuição do Conselho Seccional do estado X."
    ],
    "certa": 0,
    "porque": "Cabe à Caixa de Assistência a metade da receita das anuidades recebidas pelo Conselho Seccional, e é o próprio Conselho Seccional que pode intervir nela em caso de descumprimento de suas finalidades (EAOAB · Art. 62).",
    "origem": "real",
    "fonte": "FGV · OAB 28º Exame · Questão 4"
  },
  {
    "id": "real-fgv-oab28-q5",
    "leiId": "estatuto-advocacia",
    "numero": "38",
    "ref": "EAOAB · Art. 38",
    "area": "Processo",
    "q": "Gabriel, advogado, teve aplicada contra si penalidade de suspensão, em razão da prática das seguintes condutas: atuar junto a cliente para a realização de ato destinado a fraudar a lei; recusar-se a prestar contas ao cliente de quantias recebidas dele e incidir em erros reiterados que evidenciaram inépcia profissional. Antes de decorrido o prazo para que pudesse requerer a reabilitação quanto à aplicação dessas sanções e após o trânsito em julgado das decisões administrativas, instaurou-se contra ele, em razão dessas punições prévias, novo processo disciplinar. Com base no caso narrado, assinale a opção que indica a penalidade disciplinar a ser aplicada.",
    "alts": [
      "De exclusão, para a qual é necessária a manifestação da maioria absoluta dos membros do Conselho Seccional competente.",
      "De suspensão, que o impedirá de exercer o mandato e implicará o cancelamento de sua inscrição na OAB.",
      "De exclusão, ficando o pedido de nova inscrição na OAB condicionado à prova de reabilitação.",
      "De suspensão, que o impedirá de exercer o mandato e o impedirá de exercer a advocacia em todo o território nacional, pelo prazo de doze a trinta meses."
    ],
    "certa": 2,
    "porque": "A exclusão é aplicável a quem sofreu, por três vezes, a sanção de suspensão, e o pedido de nova inscrição fica condicionado à prova de reabilitação (EAOAB · Art. 38).",
    "origem": "real",
    "fonte": "FGV · OAB 28º Exame · Questão 5"
  },
  {
    "id": "real-fgv-oab28-q8",
    "leiId": "estatuto-advocacia",
    "numero": "22",
    "ref": "EAOAB · Art. 22",
    "area": "Processo",
    "q": "Jorge é advogado, atuando no escritório modelo de uma universidade. Em certa ocasião, Jorge é consultado por um cliente, pois este gostaria de esclarecer dúvidas sobre honorários advocatícios. O cliente indaga a Jorge sobre o que seriam os honorários assistenciais. Considerando o disposto no Estatuto da Advocacia e da OAB, assinale a opção que apresenta a resposta de Jorge.",
    "alts": [
      "Os honorários assistenciais são aqueles pagos diretamente ao advogado que promove a juntada aos autos do seu contrato de honorários antes de expedir-se o mandado de levantamento ou precatório.",
      "Os honorários assistenciais são aqueles devidos ao advogado em periodicidade determinada, pela prestação de serviços advocatícios de forma continuada, nas situações que o cliente venha a ter necessidade, como contrapartida à chamada “advocacia de partido”.",
      "Os honorários assistenciais são aqueles fixados pelo juiz ao advogado indicado para patrocinar causa de juridicamente necessitado, no caso de impossibilidade da Defensoria Pública no local da prestação do serviço.",
      "Os honorários assistenciais são aqueles fixados em ações coletivas propostas por entidades de classe em substituição processual."
    ],
    "certa": 3,
    "porque": "Honorários assistenciais são os fixados em ações coletivas propostas por entidades de classe em substituição processual (EAOAB · Art. 22).",
    "origem": "real",
    "fonte": "FGV · OAB 28º Exame · Questão 8"
  },
  {
    "id": "real-fgv-oab28-q11",
    "leiId": "constituicao-federal",
    "numero": "60",
    "ref": "CF/88 · Art. 60",
    "area": "Constitucional",
    "q": "A população do Estado X, insatisfeita com os rumos da política nacional e os sucessivos escândalos de corrupção que assolam todas as esferas do governo, inicia uma intensa campanha pleiteando sua separação do restante da Federação brasileira. Um plebiscito é então organizado e 92% dos votantes opinaram favoravelmente à independência do Estado. Sobre a hipótese, com base no texto constitucional, assinale a afirmativa correta.",
    "alts": [
      "Diante do expressivo quórum favorável à separação do Estado X, a Assembleia Legislativa do referido ente deverá encaminhar ao Congresso Nacional proposta de Emenda Constitucional que, se aprovada, viabilizará a secessão do Estado X.",
      "Para o exercício do direito de secessão, exige-se lei estadual do ente separatista, dentro do período determinado por Lei Complementar federal, dependendo ainda de consulta prévia, mediante plebiscito, às populações dos demais Estados, após divulgação dos estudos de viabilidade, apresentados e publicados na forma da lei.",
      "Diante da autonomia dos entes federados, admite-se a dissolução do vínculo existente entre eles, de modo que o Estado X poderia formar um novo país, mas, além da aprovação da população local por meio de plebiscito ou referendo, seria necessária a edição de Lei Complementar federal autorizando a separação.",
      "A forma federativa de Estado é uma das cláusulas pétreas que norteiam a ordem constitucional brasileira, o que conduz à conclusão de que se revela inviável o exercício do direito de secessão por parte de qualquer dos entes federados, o que pode motivar a intervenção federal."
    ],
    "certa": 3,
    "porque": "A forma federativa de Estado é cláusula pétrea e não pode ser abolida nem por emenda constitucional; a secessão é inviável e pode motivar intervenção federal para manter a integridade nacional (CF/88 · Art. 60).",
    "origem": "real",
    "fonte": "FGV · OAB 28º Exame · Questão 11"
  },
  {
    "id": "real-fgv-oab28-q12",
    "leiId": "constituicao-federal",
    "numero": "102",
    "ref": "CF/88 · Art. 102",
    "area": "Constitucional",
    "q": "Numerosas decisões judiciais, contrariando portarias de órgãos ambientais e de comércio exterior, concederam autorização para que sociedades empresárias pudessem importar pneus usados. Diante disso, o Presidente da República ingressa com Arguição de Descumprimento de Preceito Fundamental (ADPF), sustentando que tais decisões judiciais autorizativas da importação de pneus usados teriam afrontado preceito fundamental, representado pelo direito à saúde e a um meio ambiente ecologicamente equilibrado. A partir do caso narrado, assinale a afirmativa correta.",
    "alts": [
      "A ADPF não se presta para impugnar decisões judiciais, pois seu objeto está adstrito às leis ou a atos normativos federais e estaduais de caráter geral e abstrato, assim entendidos aqueles provenientes do Poder Legislativo em sua função legislativa.",
      "A ADPF tem por objetivo evitar ou reparar lesão a preceito fundamental resultante de ato do Poder Público, ainda que de efeitos concretos ou singulares; logo, pode impugnar decisões judiciais que violem preceitos fundamentais da Constituição, desde que observada a subsidiariedade no seu uso.",
      "Embora as decisões judiciais possam ser impugnadas por ADPF, a alegada violação do direito à saúde e a um meio ambiente ecologicamente equilibrado não se insere no conceito de preceito fundamental, conforme rol taxativo constante na Lei Federal nº 9.882/99.",
      "A ADPF não pode ser admitida, pois o Presidente da República, na qualidade de chefe do Poder Executivo, não detém legitimidade ativa para suscitar a inconstitucionalidade de ato proferido por membros do Poder Judiciário, sob pena de vulneração ao princípio da separação dos poderes."
    ],
    "certa": 1,
    "porque": "A ADPF evita ou repara lesão a preceito fundamental resultante de ato do Poder Público, incluídas decisões judiciais, desde que observada a subsidiariedade no seu uso (CF/88 · Art. 102).",
    "origem": "real",
    "fonte": "FGV · OAB 28º Exame · Questão 12"
  },
  {
    "id": "real-fgv-oab28-q13",
    "leiId": "constituicao-federal",
    "numero": "5",
    "ref": "CF/88 · Art. 5º",
    "area": "Constitucional",
    "q": "Alisson, cidadão brasileiro, ingressa com requerimento administrativo, perante a Secretaria Fazendária do Município Y, pleiteando a revisão do valor do Imposto sobre a Propriedade Predial e Territorial Urbana (IPTU), uma vez que não concorda com os cálculos empregados pela autoridade fazendária. Alisson, decorridos 90 dias sem qualquer atualização no andamento do feito, retorna à repartição administrativa indagando o porquê da demora. Ele obtém como resposta que o trâmite do procedimento é sigiloso, mas que seria possível obter uma certidão com as informações postuladas mediante o pagamento de determinada quantia, a título de “taxa”. Diante da situação hipotética apresentada, com base no texto constitucional, assinale a afirmativa correta.",
    "alts": [
      "A atuação da Secretaria Fazendária revela-se inconstitucional, pois a obtenção de certidões em repartições públicas, contendo informações de interesse particular ou de interesse coletivo ou geral, é direito de todos, sem o pagamento de taxa, ressalvadas aquelas cujo sigilo seja imprescindível à segurança da sociedade e do Estado.",
      "Para a obtenção de certidão com informações de direito pessoal, como manifestação do direito de petição aos órgãos e poderes públicos, pode ser exigido o pagamento de taxas caso Alisson não demonstre ser hipossuficiente econômico.",
      "Embora inexista óbice à cobrança de taxas para cobrir as despesas com a emissão de certidões em repartições públicas, ainda que destinadas à defesa e ao esclarecimento de situações de interesse pessoal, Alisson poderá utilizar o habeas data para obter as informações relativas ao procedimento administrativo instaurado.",
      "Alisson não pode ter acesso ao feito, porque os procedimentos administrativos que versem sobre matéria tributária são de natureza sigilosa, somente podendo ser acessados, sem autorização judicial, por advogado regularmente constituído pelo contribuinte, bem como por órgãos da administração pública direta e indireta."
    ],
    "certa": 0,
    "porque": "É direito de todos, independentemente do pagamento de taxas, obter certidões em repartições públicas para defesa de direitos e esclarecimento de situações de interesse pessoal (CF/88 · Art. 5º).",
    "origem": "real",
    "fonte": "FGV · OAB 28º Exame · Questão 13"
  },
  {
    "id": "real-fgv-oab28-q14",
    "leiId": "constituicao-federal",
    "numero": "243",
    "ref": "CF/88 · Art. 243",
    "area": "Constitucional",
    "q": "Agentes do Ministério do Trabalho, em inspeção realizada em carvoaria situada na zona rural do Estado K, constataram que os trabalhadores locais encontravam-se sob exploração de trabalho escravo, sujeitando-se a jornadas de 16 horas consecutivas de labor, sem carteira assinada ou qualquer outro direito social ou trabalhista, em condições desumanas e insalubres, percebendo, como contraprestação, valor muito inferior ao salário mínimo nacional. Diante da situação narrada, com base na ordem constitucional vigente, assinale a afirmativa correta.",
    "alts": [
      "Diante da vedação ao confisco consagrada na Constituição de 1988, o descumprimento da função social, agravado pela situação de grave violação aos direitos humanos dos trabalhadores, enseja responsabilização administrativa, cível e criminal do proprietário, mas não autoriza a expropriação da propriedade rural.",
      "O uso de mão de obra escrava autoriza a progressividade das alíquotas do imposto sobre a propriedade territorial rural e, caso tal medida não se revele suficiente, será possível que a União promova a expropriação e destinação das terras à reforma agrária e a programas de habitação popular, mediante prévia e justa indenização do proprietário.",
      "A hipótese narrada enseja a desapropriação por interesse social para fins de reforma agrária, uma vez que o imóvel rural não cumpre a sua função social, mediante prévia e justa indenização em títulos da dívida agrária.",
      "A exploração de trabalho escravo na referida propriedade rural autoriza sua expropriação pelo Poder Público, sem qualquer indenização ao proprietário e sem prejuízo de outras sanções previstas em lei, admitindo-se, até mesmo, o confisco de todo e qualquer bem de valor econômico apreendido na carvoaria."
    ],
    "certa": 3,
    "porque": "Propriedade onde houver exploração de trabalho escravo será expropriada sem qualquer indenização ao proprietário, com confisco de todo bem de valor econômico apreendido (CF/88 · Art. 243).",
    "origem": "real",
    "fonte": "FGV · OAB 28º Exame · Questão 14"
  },
  {
    "id": "real-fgv-oab28-q15",
    "leiId": "constituicao-federal",
    "numero": "196",
    "ref": "CF/88 · Art. 196",
    "area": "Constitucional",
    "q": "Pablo, cidadão espanhol, decide passar férias no litoral do Nordeste brasileiro. Durante sua estadia, de modo acidental, corta-se gravemente com o facão que manuseava para abrir um coco verde, necessitando de imediato e urgente atendimento hospitalar. Ocorre que o hospital de emergência da localidade se recusa a atender Pablo, ao argumento de que, por ser estrangeiro, ele não faria jus aos serviços do Sistema Único de Saúde, devendo procurar um hospital particular. Com base na situação fictícia narrada, assinale a afirmativa correta.",
    "alts": [
      "A Constituição da República, no caput do Art. 5º, assegura a igualdade de todos os brasileiros natos e naturalizados perante a lei, sem distinções de qualquer natureza, de modo que Pablo, por ser estrangeiro, não faz jus ao direito social à saúde.",
      "A saúde, na qualidade de direito social, apenas pode ser prestada àqueles que contribuem para a manutenção da seguridade social; diante da impossibilidade de Pablo fazê-lo, por ser estrangeiro, não pode ser atendido pelos hospitais que integram o Sistema Único de Saúde.",
      "O Sistema Único de Saúde rege-se pelo princípio da universalidade da tutela à saúde, direito fundamental do ser humano; logo, ao ingressar no território brasileiro, Pablo, mesmo sendo cidadão espanhol, tem direito ao atendimento médico público e gratuito em caso de urgência.",
      "Pablo, apenas pode ser atendido em hospital público que integre o Sistema Único de Saúde caso se comprometa a custear todas as despesas com seu tratamento, salvo comprovação de ser hipossuficiente econômico, circunstância excepcional na qual terá direito ao atendimento gratuito."
    ],
    "certa": 2,
    "porque": "A saúde é direito de todos e dever do Estado, com acesso universal e igualitário às ações e serviços; o estrangeiro em território brasileiro tem direito ao atendimento público de urgência (CF/88 · Art. 196).",
    "origem": "real",
    "fonte": "FGV · OAB 28º Exame · Questão 15"
  },
  {
    "id": "real-fgv-oab28-q16",
    "leiId": "constituicao-federal",
    "numero": "50",
    "ref": "CF/88 · Art. 50",
    "area": "Constitucional",
    "q": "A Mesa da Câmara dos Deputados encaminhou ao Ministro de Estado da Saúde pedido escrito de informações acerca da sua participação na formulação da política pública e na execução das ações de saneamento básico no território nacional. Passados trinta dias do recebimento do documento, não há qualquer resposta por parte do ministério, sendo que o ministro da referida pasta entende que as questões suscitadas não demandam resposta ministerial, por não possuírem caráter técnico, mas apenas político. Indignado, o Presidente da Mesa da Câmara dos Deputados submete a questão à apreciação de sua assessoria jurídica. Sobre o caso narrado, assinale a opção que apresenta, de acordo com o sistema jurídico-constitucional brasileiro, a resposta correta.",
    "alts": [
      "O Ministro de Estado da Saúde, em exercício no âmbito do Poder Executivo, somente está obrigado a responder aos pedidos oriundos do Presidente da República, a quem hierarquicamente se submete.",
      "Em razão do princípio da independência entre os poderes da República, a ausência da resposta por parte do Poder Executivo não poderá acarretar sanções jurídicas, embora possa gerar uma crise entre os poderes.",
      "A ausência de resposta poderá fazer com que o Ministro responsável pela pasta venha a responder por crime, perante o Superior Tribunal de Justiça, caso seja denunciado pelo Ministério Público.",
      "O Ministro de Estado da Saúde poderá vir a responder por crime de responsabilidade, não lhe sendo assegurada discricionariedade para deixar de responder ao pedido de informações formulado pela Mesa da Câmara dos Deputados."
    ],
    "certa": 3,
    "porque": "As Mesas da Câmara e do Senado podem encaminhar pedidos escritos de informações a Ministro de Estado, e a recusa ou o não atendimento no prazo de trinta dias importa crime de responsabilidade (CF/88 · Art. 50).",
    "origem": "real",
    "fonte": "FGV · OAB 28º Exame · Questão 16"
  },
  {
    "id": "real-fgv-oab28-q17",
    "leiId": "constituicao-federal",
    "numero": "62",
    "ref": "CF/88 · Art. 62",
    "area": "Constitucional",
    "q": "Ante o iminente vencimento do prazo para adimplemento de compromissos internacionais assumidos pelo Brasil perante o Fundo Monetário Internacional, bem como diante da grave crise econômica enfrentada pelo Estado, o Presidente da República, no regular exercício do mandato, edita a Medida Provisória X. A medida dispõe sobre a possibilidade de detenção e sequestro, pelo governo federal, de bens imóveis com área superior a 250 m² situados em zonas urbanas, desde que não se trate de bem de família e que o imóvel esteja desocupado há mais de dois anos. Sobre a Medida Provisória X, com base na CRFB/88, assinale a afirmativa correta.",
    "alts": [
      "É inconstitucional, uma vez que a Constituição Federal de 1988 veda, expressamente, que tal espécie normativa disponha sobre matéria que vise a detenção ou o sequestro de bens.",
      "É inconstitucional, pois trata de matéria já regulamentada pelo legislador ordinário, qual seja, a possibilidade de desapropriação de bens imóveis urbanos por necessidade ou utilidade pública.",
      "Ela não se revela adequada ao cumprimento do requisito de urgência porque só produzirá efeitos no exercício financeiro seguinte, caso venha a ser convertida em lei até o último dia daquele em que foi editada.",
      "É constitucional, pois foram respeitados os requisitos de relevância e urgência, desde que seja submetida de imediato ao Congresso Nacional, perdendo eficácia se não for convertida em lei no prazo de 60 (sessenta) dias, prorrogável uma única vez por igual período."
    ],
    "certa": 0,
    "porque": "É vedada a edição de medida provisória sobre matéria que vise à detenção ou ao sequestro de bens (CF/88 · Art. 62).",
    "origem": "real",
    "fonte": "FGV · OAB 28º Exame · Questão 17"
  },
  {
    "id": "real-fgv-oab28-q19",
    "leiId": "ldb",
    "numero": "26-A",
    "ref": "LDB · Art. 26-A",
    "area": "Social",
    "q": "Você foi procurada, como advogada, por um pequeno grupo de estudantes negros que cursa o terceiro ano do ensino médio em uma escola particular. Os estudantes relatam que se sentem violados na sua cultura, porque os programas das disciplinas pertinentes não tratam de temas ligados à História da África e da população negra no Brasil. Indagam a você, como advogado(a), se a Escola não teria a obrigação de fazê-lo. Nesse caso, com base no Estatuto da Igualdade Racial, assinale a opção que apresenta a resposta correta a ser dada aos alunos.",
    "alts": [
      "O estudo de temas ligados à história da população negra na África e no Brasil e da cultura afro-brasileira é importante no sentido ético, mas não há obrigação legal das escolas nesse sentido.",
      "As escolas públicas devem promover o estudo da História da África e da história da população negra no Brasil, mas esse dever não se estende aos estabelecimentos privados de ensino que possuem autonomia na definição de seus currículos.",
      "A adoção de conteúdos referentes à cultura afro-brasileira, bem como aqueles referentes à história da população negra no Brasil, depende de determinação dos Conselhos de Educação, seja o Conselho Nacional, sejam os respectivos Conselhos Estaduais.",
      "As escolas de ensino fundamental e médio devem promover o estudo da História da África e da história da população negra no Brasil, bem como da cultura afro-brasileira, o que deve ocorrer no âmbito de todo o currículo escolar."
    ],
    "certa": 3,
    "porque": "Nos estabelecimentos de ensino fundamental e médio, públicos e privados, é obrigatório o estudo da história e cultura afro-brasileira, incluída a história da África e dos africanos, no âmbito de todo o currículo escolar (LDB · Art. 26-A).",
    "origem": "real",
    "fonte": "FGV · OAB 28º Exame · Questão 19"
  },
  {
    "id": "real-fgv-oab28-q22",
    "leiId": "constituicao-federal",
    "numero": "149-A",
    "ref": "CF/88 · Art. 149-A",
    "area": "Tributário",
    "q": "O Distrito Federal instituiu, por lei distrital, a contribuição para o custeio do serviço de iluminação pública. Um contribuinte insurgiu-se judicialmente contra tal cobrança, alegando que a instituição pelo Distrito Federal seria inconstitucional. Diante desse quadro, assinale a afirmativa correta.",
    "alts": [
      "O contribuinte tem razão, uma vez que, em virtude das peculiaridades do Distrito Federal, é a União o ente federado competente pela instituição da contribuição para o custeio do serviço de iluminação pública na capital federal.",
      "O contribuinte tem razão, uma vez que, em virtude das peculiaridades do Distrito Federal, é o Estado de Goiás o responsável pela instituição da contribuição para o custeio do serviço de iluminação pública na capital federal.",
      "O contribuinte não tem razão, pois o Distrito Federal possui delegação de capacidade tributária ativa feita pela União para a cobrança da contribuição para o custeio do serviço de iluminação pública.",
      "O contribuinte não tem razão, pois o Distrito Federal pode instituir a contribuição para o custeio do serviço de iluminação pública, assim como os Municípios."
    ],
    "certa": 3,
    "porque": "Os Municípios e o Distrito Federal podem instituir contribuição para o custeio do serviço de iluminação pública (CF/88 · Art. 149-A).",
    "origem": "real",
    "fonte": "FGV · OAB 28º Exame · Questão 22"
  },
  {
    "id": "real-fgv-oab28-q23",
    "leiId": "ctn",
    "numero": "201",
    "ref": "CTN · Art. 201",
    "area": "Tributário",
    "q": "O médico João da Silva está há 4 (quatro) anos sem pagar a anuidade cobrada pelo Conselho Regional de Medicina (CRM). Diante desse cenário, o CRM poderá",
    "alts": [
      "inscrever o débito em dívida ativa de natureza tributária, depois promovendo a competente ação de execução fiscal, regida pela Lei nº 6.830/80, para cobrança.",
      "promover a competente ação de execução fiscal regida pela Lei nº 6.830/80, sem necessidade de inscrição em dívida ativa, por serem as certidões de inadimplemento de anuidades expedidas pelos conselhos profissionais dotadas de natureza de título executivo extrajudicial.",
      "promover a competente ação de cobrança das anuidades, regida pelo Código de Processo Civil, a partir da comprovação do não pagamento das anuidades em atraso.",
      "promover a competente ação de execução das anuidades, regida pelo Código de Processo Civil, por serem as certidões de inadimplemento de anuidades expedidas pelos conselhos profissionais dotadas de natureza de título executivo extrajudicial."
    ],
    "certa": 0,
    "porque": "A anuidade de conselho profissional tem natureza tributária: o débito é inscrito em dívida ativa tributária e cobrado pela competente ação de execução fiscal (CTN · Art. 201).",
    "origem": "real",
    "fonte": "FGV · OAB 28º Exame · Questão 23"
  },
  {
    "id": "real-fgv-oab28-q24",
    "leiId": "constituicao-federal",
    "numero": "195",
    "ref": "CF/88 · Art. 195",
    "area": "Tributário",
    "q": "A União, por meio de lei ordinária, instituiu nova contribuição social (nova fonte de custeio) para financiamento da seguridade social. Para tanto, adotou, além da não cumulatividade, fato gerador e base de cálculo distintos dos discriminados na Constituição da República. A referida lei foi publicada em 1º de outubro de 2018, com entrada em vigor em 1º de fevereiro de 2019, determinando, como data de vencimento da contribuição, o dia 1º de março de 2019. A pessoa jurídica XYZ não realizou o pagamento, razão pela qual, em 10 de março de 2019, foi aconselhada, por seu(sua) advogado(a), a propor uma ação Declaratória de Inexistência de Relação Jurídica, em face da União. Assinale a opção que indica o fundamento que poderá ser alegado para contestar a nova contribuição.",
    "alts": [
      "Ela somente poderia ser instituída por meio de Lei Complementar.",
      "Ela violou o princípio da anterioridade anual.",
      "Ela violou o princípio da anterioridade nonagesimal.",
      "Ela somente poderia ser instituída por Emenda Constitucional."
    ],
    "certa": 0,
    "porque": "Outra fonte de custeio da seguridade social só pode ser instituída por lei complementar, obedecido o art. 154, I; lei ordinária não basta, ainda que a nova contribuição seja não cumulativa e tenha fato gerador e base de cálculo distintos (CF/88 · Art. 195).",
    "origem": "real",
    "fonte": "FGV · OAB 28º Exame · Questão 24"
  },
  {
    "id": "real-fgv-oab28-q25",
    "leiId": "ctn",
    "numero": "134",
    "ref": "CTN · Art. 134",
    "area": "Tributário",
    "q": "Pedro tem três anos de idade e é proprietário de um apartamento. Em janeiro deste ano, o Fisco notificou Pedro para o pagamento do Imposto Predial e Territorial Urbano (IPTU), por meio do envio do carnê de cobrança ao seu endereço. Os pais de Pedro, recebendo a correspondência, decidiram não pagar o tributo, mesmo possuindo recursos suficientes para tanto. Diante da impossibilidade de cumprimento da obrigação por Pedro, assinale a afirmativa correta.",
    "alts": [
      "Os pais de Pedro devem pagar o tributo, na qualidade de substitutos tributários.",
      "O Fisco deverá aguardar Pedro completar 18 anos para iniciar o processo de execução da dívida.",
      "Os pais de Pedro responderão pelo pagamento do tributo, uma vez que são responsáveis tributários na condição de terceiros.",
      "O Fisco deve cobrar o tributo dos pais de Pedro, já que são contribuintes do IPTU."
    ],
    "certa": 2,
    "porque": "Na impossibilidade de exigir o cumprimento da obrigação principal pelo contribuinte, os pais respondem solidariamente pelos tributos devidos por seus filhos menores, como responsáveis terceiros (CTN · Art. 134).",
    "origem": "real",
    "fonte": "FGV · OAB 28º Exame · Questão 25"
  },
  {
    "id": "real-fgv-oab28-q26",
    "leiId": "constituicao-federal",
    "numero": "150",
    "ref": "CF/88 · Art. 150",
    "area": "Tributário",
    "q": "O Estado Y lavrou auto de infração em face da pessoa jurídica PJ para cobrança de créditos de Impostos sobre a Circulação de Mercadorias e Prestação de Serviços (ICMS), decorrentes da produção e venda de livros eletrônicos. Adicionalmente aos créditos de ICMS, o Estado Y cobrou o pagamento de multa em decorrência do descumprimento de obrigação acessória legalmente prevista. Tendo isso em vista, assinale a afirmativa correta.",
    "alts": [
      "Há imunidade tributária em relação aos livros eletrônicos; por outro lado, é incorreta a cobrança da multa pelo descumprimento da obrigação acessória.",
      "Há imunidade tributária em relação aos livros eletrônicos; no entanto, tendo em vista a previsão legal, é correta a cobrança de multa pelo descumprimento da obrigação acessória.",
      "É correta a cobrança do ICMS, uma vez que a imunidade tributária somente abrange o papel destinado à impressão de livros, jornais e periódicos; da mesma forma, é correta a cobrança de multa pelo descumprimento da obrigação acessória, em vista da previsão legal.",
      "É correta a cobrança do ICMS, uma vez que a imunidade tributária somente abrange o papel destinado à impressão de livros, jornais e periódicos; no entanto, é incorreta a cobrança da multa pelo descumprimento da obrigação acessória."
    ],
    "certa": 1,
    "porque": "A imunidade tributária de livros abrange os livros eletrônicos, mas não afasta a multa pelo descumprimento de obrigação acessória legalmente prevista (CF/88 · Art. 150).",
    "origem": "real",
    "fonte": "FGV · OAB 28º Exame · Questão 26"
  },
  {
    "id": "real-fgv-oab28-q30",
    "leiId": "improbidade",
    "numero": "12",
    "ref": "Lei 8.429/1992 · Art. 12",
    "area": "Administrativo",
    "q": "A União celebrou convênio com o Município Alfa para a implantação de um sistema de esgotamento sanitário. O Governo Federal repassou recursos ao ente local, ficando o município encarregado da licitação e da contratação da sociedade empresária responsável pelas obras. Após um certame conturbado, cercado de denúncias de favorecimento e conduzido sob a estreita supervisão do prefeito, sagrou-se vencedora a sociedade empresária Vale Tudo Ltda. Em escutas telefônicas, devidamente autorizadas pelo Poder Judiciário, comprovou-se o direcionamento da licitação para favorecer a sociedade empresária Vale Tudo Ltda., que tem, como sócios, os filhos do prefeito do Município Alfa. Tendo sido feita perícia no orçamento, identificou-se superfaturamento no preço contratado. Com base na situação narrada, assinale a afirmativa correta.",
    "alts": [
      "Não compete ao Tribunal de Contas da União fiscalizar o emprego dos recursos em questão, pois, a partir do momento em que ocorre a transferência de titularidade dos valores, encerra-se a jurisdição da Corte de Contas Federal.",
      "O direcionamento da licitação constitui hipótese de frustração da licitude do certame, configurando ato de improbidade administrativa que atenta contra os princípios da Administração Pública e, por isso, sujeita os agentes públicos somente à perda da função pública e ao pagamento de multa civil.",
      "Apenas os agentes públicos estão sujeitos às ações de improbidade, de forma que terceiros, como é o caso da sociedade empresária Vale Tudo Ltda., não podem ser réus da ação judicial e, por consequência, imunes à eventual condenação ao ressarcimento do erário causado pelo superfaturamento.",
      "Por se tratar de ato de improbidade administrativa que causou prejuízo ao erário, os agentes públicos envolvidos e a sociedade empresária Vale Tudo Ltda. estão sujeitos ao integral ressarcimento do dano, sem prejuízo de outras medidas, como a proibição de contratar com o Poder Público ou receber incentivos fiscais por um prazo determinado."
    ],
    "certa": 3,
    "porque": "O ato de improbidade que causa lesão ao erário sujeita os responsáveis ao ressarcimento integral do dano e à proibição de contratar com o poder público ou receber incentivos fiscais ou creditícios por prazo determinado, sem prejuízo de outras sanções (Lei 8.429/1992 · Art. 12).",
    "origem": "real",
    "fonte": "FGV · OAB 28º Exame · Questão 30"
  },
  {
    "id": "real-fgv-oab28-q31",
    "leiId": "constituicao-federal",
    "numero": "109",
    "ref": "CF/88 · Art. 109",
    "area": "Administrativo",
    "q": "Os analistas de infraestrutura de determinado Ministério, ocupantes de cargo efetivo, pleiteiam há algum tempo uma completa reestruturação da carreira, com o aumento de cargos e de remunerações. Recentemente, a negociação com o Governo Federal esfriou dado o cenário de crise fiscal severa. Para forçar a retomada das negociações, a categoria profissional decidiu entrar em greve, mantendo em funcionamento apenas os serviços essenciais. Com base na hipótese apresentada, assinale a afirmativa correta.",
    "alts": [
      "Compete à Justiça Federal – e não à Justiça do Trabalho – julgar a abusividade do direito de greve dos analistas de infraestrutura.",
      "A Administração Pública não poderá, em nenhuma hipótese, fazer o desconto dos dias não trabalhados em decorrência do exercício do direito de greve pelos servidores públicos civis.",
      "O direito de greve dos servidores públicos civis não está regulamentado em lei, o que impede o exercício de tal direito.",
      "O direito de greve é constitucionalmente assegurado a todas as categorias profissionais, incluindo os militares das Forças Armadas, os policiais militares e os bombeiros militares."
    ],
    "certa": 0,
    "porque": "Compete à Justiça Federal processar e julgar as causas em que a União é interessada, incluída a abusividade da greve de servidores públicos federais, e não à Justiça do Trabalho (CF/88 · Art. 109).",
    "origem": "real",
    "fonte": "FGV · OAB 28º Exame · Questão 31"
  },
  {
    "id": "real-fgv-oab28-q35",
    "leiId": "codigo-civil",
    "numero": "1649",
    "ref": "CC · Art. 1.649",
    "area": "Civil",
    "q": "Mônica, casada pelo regime da comunhão total de bens, descobre que seu marido, Geraldo, alienou um imóvel pertencente ao patrimônio comum do casal, sem a devida vênia conjugal. A descoberta agrava a crise conjugal entre ambos e acaba conduzindo ao divórcio do casal. Tempos depois, Mônica ajuíza ação em face de seu ex-marido, objetivando a invalidação da alienação do imóvel. Sobre o caso narrado, assinale a afirmativa correta.",
    "alts": [
      "O juiz pode conhecer de ofício do vício decorrente do fato de Mônica não ter anuído com a alienação do bem.",
      "O fato de Mônica não ter anuído com a alienação do bem representa um vício que convalesce com o decurso do tempo.",
      "O vício decorrente da ausência de vênia conjugal não pode ser sanado pela posterior confirmação do ato por Mônica.",
      "Para que a pretensão de Mônica seja acolhida, ela deveria ter observado o prazo prescricional de dois anos, a contar da data do divórcio."
    ],
    "certa": 1,
    "porque": "A falta de outorga conjugal torna a alienação anulável, podendo o outro cônjuge pleitear a anulação até dois anos depois de terminada a sociedade conjugal; o vício convalesce com o decurso do prazo e não é conhecido de ofício (CC · Art. 1.649).",
    "origem": "real",
    "fonte": "FGV · OAB 28º Exame · Questão 35"
  },
  {
    "id": "real-fgv-oab28-q36",
    "leiId": "codigo-civil",
    "numero": "1255",
    "ref": "CC · Art. 1.255",
    "area": "Civil",
    "q": "Eduarda comprou um terreno não edificado, em um loteamento distante do centro, por R$ 50.000,00 (cinquenta mil reais). Como não tinha a intenção de construir de imediato, ela visitava o local esporadicamente. Em uma dessas ocasiões, Eduarda verificou que Laura, sem qualquer autorização, havia construído uma mansão com 10 quartos, sauna, piscina, cozinha gourmet etc., no seu terreno, em valor estimado em R$ 2.000.000,00 (dois milhões de reais). Laura, ao ser notificada por Eduarda, antes de qualquer prazo de usucapião, verificou a documentação e percebeu que cometera um erro: construíra sua mansão no lote “A” da quadra “B”, quando seu terreno, na verdade, é o lote “B” da quadra “A”. Diante do exposto, assinale a afirmativa correta.",
    "alts": [
      "Eduarda tem o direito de exigir judicialmente a demolição da mansão construída por Laura, independentemente de qualquer indenização.",
      "Laura, apesar de ser possuidora de má-fé, tem direito de ser indenizada pelas benfeitorias necessárias realizadas no imóvel de Eduarda.",
      "Laura, como é possuidora de boa-fé, adquire o terreno de Eduarda e a indeniza, uma vez que construiu uma mansão em imóvel inicialmente não edificado.",
      "Eduarda, apesar de ser possuidora de boa-fé, adquire o imóvel construído por Laura, tendo em vista a incidência do princípio pelo qual a superfície adere ao solo."
    ],
    "certa": 2,
    "porque": "Se a construção de boa-fé exceder consideravelmente o valor do terreno, quem edificou adquire a propriedade do solo, mediante pagamento da indenização fixada judicialmente, se não houver acordo (CC · Art. 1.255).",
    "origem": "real",
    "fonte": "FGV · OAB 28º Exame · Questão 36"
  },
  {
    "id": "real-fgv-oab28-q38",
    "leiId": "codigo-civil",
    "numero": "445",
    "ref": "CC · Art. 445",
    "area": "Civil",
    "q": "Maria decide vender sua mobília para Viviane, sua colega de trabalho. A alienante decidiu desfazer-se de seus móveis porque, após um serviço de dedetização, tomou conhecimento que vários já estavam consumidos internamente por cupins, mas preferiu omitir tal informação de Viviane. Firmado o acordo, 120 dias após a tradição, Viviane descobre o primeiro foco de cupim, pela erupção que se formou em um dos móveis adquiridos. Poucos dias depois, Viviane, após investigar a fundo a condição de toda a mobília adquirida, descobriu que estava toda infectada. Assim, 25 dias após a descoberta, moveu ação com o objetivo de redibir o negócio, devolvendo os móveis adquiridos, reavendo o preço pago, mais perdas e danos. Sobre o caso apresentado, assinale a afirmativa correta.",
    "alts": [
      "A demanda redibitória é tempestiva, porque o vício era oculto e, por sua natureza, só podia ser conhecido mais tarde, iniciando o prazo de 30 (trinta) dias da ciência do vício.",
      "Em vez de rejeitar a coisa, redibindo o contrato, deveria a adquirente reclamar abatimento no preço, em sendo o vício sanável.",
      "O pedido de perdas e danos não pode prosperar, porque o efeito da sentença redibitória se limita à restituição do preço pago, mais as despesas do contrato.",
      "A demanda redibitória é intempestiva, pois quando o vício só puder ser conhecido mais tarde, o prazo de 30 (trinta) dias é contado a partir da ciência, desde que dentro de 90 (noventa) dias da tradição."
    ],
    "certa": 0,
    "porque": "Quando o vício oculto, por sua natureza, só puder ser conhecido mais tarde, o prazo de trinta dias para a redibição conta-se da ciência, até o máximo de cento e oitenta dias para bens móveis; descoberta aos cento e vinte dias e ação vinte e cinco dias depois são tempestivas (CC · Art. 445).",
    "origem": "real",
    "fonte": "FGV · OAB 28º Exame · Questão 38"
  },
  {
    "id": "real-fgv-oab28-q39",
    "leiId": "codigo-civil",
    "numero": "1428",
    "ref": "CC · Art. 1.428",
    "area": "Civil",
    "q": "Os negócios de Clésio vão de mal a pior, e, em razão disso, ele toma uma decisão difícil: tomar um empréstimo de R$ 50.000,00 (cinquenta mil reais) com Antônia, dando, como garantia de pagamento, o penhor do seu relógio de ouro e diamantes, avaliado em R$ 200.000,00 (duzentos mil reais). Antônia, por sua vez, exige que, no instrumento de constituição do penhor, conste uma cláusula prevendo que, em caso de não pagamento da dívida, o relógio passará a ser de sua propriedade. Clésio aceita a inserção da cláusula, mas consulta seus serviços, como advogado(a), para saber da validade de tal medida. Sobre a cláusula proposta por Antônia, assinale a afirmativa correta.",
    "alts": [
      "É válida, tendo em vista o fato de que as partes podem, no exercício de sua autonomia privada, estipular esse tipo de acordo.",
      "É nula, tendo em vista o fato de que o Código Civil brasileiro proíbe o pacto comissório.",
      "É válida, uma vez que Clésio como proprietário do bem, não está impedido de realizar o negócio por um preço muito inferior ao de mercado, não se configurando a hipótese como pacto comissório.",
      "É válida, ainda que os valores entre o bem dado em garantia e o empréstimo sejam díspares, nada impede sua inserção, eis que não há qualquer vedação ao pacto comissório no direito brasileiro."
    ],
    "certa": 1,
    "porque": "É nula a cláusula que autoriza o credor pignoratício a ficar com o objeto da garantia se a dívida não for paga no vencimento: é o pacto comissório, vedado pelo Código Civil (CC · Art. 1.428).",
    "origem": "real",
    "fonte": "FGV · OAB 28º Exame · Questão 39"
  },
  {
    "id": "real-fgv-oab28-q40",
    "leiId": "codigo-civil",
    "numero": "1837",
    "ref": "CC · Art. 1.837",
    "area": "Civil",
    "q": "Matheus, sem filhos, casado com Jane, no regime de comunhão parcial de bens, falece após enfarto fulminante. De seu parentesco em linha reta são ainda vivos Carlos, seu pai, e Irene, sua avó materna. A partir da situação acima, assinale a opção que indica a sucessão de Matheus.",
    "alts": [
      "Serão herdeiros Carlos, Irene e Jane, a última em concorrência, atribuído quinhão de 1/3 do patrimônio para cada um deles.",
      "Serão herdeiros Carlos e Jane, atribuído quinhão de 2/3 ao pai e de 1/3 à Jane, cônjuge concorrente.",
      "Carlos será herdeiro sobre a totalidade dos bens, enquanto Jane apenas herda, em concorrência com este, os bens particulares do falecido.",
      "Serão herdeiros Carlos e Jane, esta herdeira concorrente, atribuído quinhão de metade do patrimônio para cada um destes."
    ],
    "certa": 3,
    "porque": "Concorrendo o cônjuge com um só ascendente em primeiro grau, caberá metade da herança a cada um; a avó é excluída pelo pai, ascendente mais próximo (CC · Art. 1.837).",
    "origem": "real",
    "fonte": "FGV · OAB 28º Exame · Questão 40"
  },
  {
    "id": "real-fgv-oab28-q41",
    "leiId": "codigo-civil",
    "numero": "1240-A",
    "ref": "CC · Art. 1.240-A",
    "area": "Civil",
    "q": "Aline manteve união estável com Marcos durante 5 (cinco) anos, época em que adquiriram o apartamento de 80 m² onde residiam, único bem imóvel no patrimônio de ambos. Influenciado por tormentosas discussões, Marcos abandonou o apartamento e a cidade, permanecendo Aline sozinha no imóvel, sustentando todas as despesas deste. Após 3 (três) anos sem notícias de seu paradeiro, Marcos retornou à cidade e exigiu sua meação no imóvel. Sobre o caso concreto, assinale a afirmativa correta.",
    "alts": [
      "Marcos faz jus à meação do imóvel em eventual dissolução de união estável.",
      "Aline poderá residir no imóvel em razão do direito real de habitação.",
      "Aline adquiriu o domínio integral, por meio de usucapião, já que Marcos abandonou o imóvel durante 2 (dois) anos.",
      "Aline e Marcos são condôminos sobre o bem, o que impede qualquer um deles de adquirí-lo por usucapião."
    ],
    "certa": 2,
    "porque": "Quem exerce por dois anos, ininterruptamente e sem oposição, posse direta e exclusiva sobre imóvel urbano de até 250 m² cuja propriedade dividia com ex-companheiro que abandonou o lar, utilizando-o para moradia, adquire o domínio integral por usucapião familiar (CC · Art. 1.240-A).",
    "origem": "real",
    "fonte": "FGV · OAB 28º Exame · Questão 41"
  },
  {
    "id": "real-fgv-oab28-q42",
    "leiId": "eca",
    "numero": "19-B",
    "ref": "ECA · Art. 19-B",
    "area": "Infância",
    "q": "Carla, de 11 anos de idade, com os pais destituídos do poder familiar, cresce em entidade de acolhimento institucional faz dois anos, sem nenhum interessado em sua adoção habilitado nos cadastros nacional ou internacional. Sensibilizado com a situação da criança, um advogado, que já possui três filhos, sendo um adotado, deseja acompanhar o desenvolvimento de Carla, auxiliando-a nos estudos e, a fim de criar vínculos com sua família, levando-a para casa nos feriados e férias escolares. De acordo com o Estatuto da Criança e do Adolescente, de que forma o advogado conseguirá obter a convivência temporária externa de Carla com sua família?",
    "alts": [
      "Acolhimento familiar.",
      "Guarda estatutária.",
      "Tutela.",
      "Apadrinhamento."
    ],
    "certa": 3,
    "porque": "A criança em programa de acolhimento institucional pode participar de programa de apadrinhamento, para estabelecer vínculos externos à instituição de convivência familiar e comunitária e colaboração com o seu desenvolvimento (ECA · Art. 19-B).",
    "origem": "real",
    "fonte": "FGV · OAB 28º Exame · Questão 42"
  },
  {
    "id": "real-fgv-oab28-q43",
    "leiId": "eca",
    "numero": "83",
    "ref": "ECA · Art. 83",
    "area": "Infância",
    "q": "Bruno, com quase doze anos de idade, morador de Niterói, na Região Metropolitana do Rio de Janeiro, foi aprovado em um processo de seleção de jogadores de futebol, para a categoria de base de um grande clube, sediado no Rio de Janeiro, capital – cidade contígua à de sua residência. Os treinamentos na nova equipe implicam deslocamento de Niterói ao Rio de Janeiro todos os dias, ida e volta. Ocorre que os pais de Bruno trabalham em horário integral, e não poderão acompanhá-lo. Os pais, buscando orientação, consultam você, como advogado(a), sobre qual seria a solução jurídica para que Bruno frequentasse os treinos, desacompanhado. Assinale a opção que apresenta sua orientação.",
    "alts": [
      "Bruno precisará de um alvará judicial, que pode ter validade de até dois anos, para poder se deslocar sozinho entre as comarcas.",
      "Bruno pode, simplesmente, ir aos treinos sozinho, não sendo necessária qualquer autorização judicial para tanto.",
      "Não é possível a frequência aos treinos desacompanhado, pois o adolescente não poderá se deslocar entre comarcas sem a companhia de, ao menos, um dos pais ou do responsável legal.",
      "Bruno poderá ir aos treinos desacompanhado dos pais, mas será necessário obter autorização judicial ou a designação de um tutor, que poderá ser um representante do clube."
    ],
    "certa": 1,
    "porque": "A autorização judicial para o menor de dezesseis anos viajar desacompanhado não é exigida quando se tratar de comarca contígua à da residência, na mesma unidade da Federação ou incluída na mesma região metropolitana (ECA · Art. 83).",
    "origem": "real",
    "fonte": "FGV · OAB 28º Exame · Questão 43"
  },
  {
    "id": "real-fgv-oab28-q44",
    "leiId": "cdc",
    "numero": "9",
    "ref": "CDC · Art. 9º",
    "area": "Consumidor",
    "q": "Mara adquiriu, diretamente pelo site da fabricante, o creme depilatório Belle et Belle, da empresa Bela Cosméticos Ltda. Antes de iniciar o uso, Mara leu atentamente o rótulo e as instruções, essas unicamente voltadas para a forma de aplicação do produto. Assim que iniciou a aplicação, Mara sentiu queimação na pele e removeu imediatamente o produto, mas, ainda assim, sofreu lesões nos locais de aplicação. A adquirente entrou em contato com a central de atendimento da fornecedora, que lhe explicou ter sido a reação alérgica provocada por uma característica do organismo da consumidora, o que poderia acontecer pela própria natureza química do produto. Não se dando por satisfeita, Mara procurou você, como advogado(a), a fim de saber se é possível buscar a compensação pelos danos sofridos. Nesse caso de clara relação de consumo, assinale a opção que apresenta a orientação a ser dada a Mara.",
    "alts": [
      "Poderá ser afastada a responsabilidade civil da fabricante, se esta comprovar que o dano decorreu exclusivamente de reação alérgica da consumidora, fator característico daquela destinatária final, não havendo, assim, qualquer ilícito praticado pela ré.",
      "Existe a hipótese de culpa exclusiva da vítima, na medida em que o CDC descreve que os produtos não colocarão em risco a saúde e a segurança do consumidor, excetuando aqueles de cuja natureza e fruição sejam extraídas a previsibilidade e a possibilidade de riscos perceptíveis pelo homem médio.",
      "O fornecedor está obrigado, necessariamente, a retirá-lo de circulação, por estar presente defeito no produto, sob pena de prática de crime contra o consumidor.",
      "Cuida-se da hipótese de violação ao dever de oferecer informações claras ao consumidor, na medida em que a periculosidade do uso de produto químico, quando composto por substâncias com potenciais alergênicos, deve ser apresentada em destaque ao consumidor."
    ],
    "certa": 3,
    "porque": "O fornecedor de produto potencialmente nocivo ou perigoso à saúde deve informar, de maneira ostensiva e adequada, a respeito de sua nocividade ou periculosidade, incluído o potencial alergênico de suas substâncias (CDC · Art. 9º).",
    "origem": "real",
    "fonte": "FGV · OAB 28º Exame · Questão 44"
  },
  {
    "id": "real-fgv-oab28-q45",
    "leiId": "cdc",
    "numero": "51",
    "ref": "CDC · Art. 51",
    "area": "Consumidor",
    "q": "João da Silva, idoso, ingressou com ação judicial para revisão de valores de reajuste do plano de saúde, contratado na modalidade individual. Alega que houve alteração do valor em decorrência da mudança de faixa etária, o que entende abusivo. Ao entrar em contato com a fornecedora, foi informado que o reajuste atendeu ao disposto pela agência reguladora, que é um órgão governamental, e que o reajuste seria adequado. Sobre o reajuste da mensalidade do plano de saúde de João, de acordo com entendimento do STJ firmado em Tema de Recurso Repetitivo, bem como à luz do Código do Consumidor, assinale a afirmativa correta.",
    "alts": [
      "Somente seria possível se o plano fosse coletivo, mesmo que isso não estivesse previsto em contrato, mas se encontrasse em acordo com percentual que não seja desarrazoado ou aleatório, portanto, não sendo abusivo.",
      "Poderia ser alterado por se tratar de plano individual, mesmo que em razão da faixa etária, desde que previsto em contrato, observasse as normas dos órgãos governamentais reguladores e o percentual não fosse desarrazoado, o que tornaria a prática abusiva.",
      "É possível o reajuste, ainda que em razão da faixa etária, sendo coletivo ou individual, mesmo que não previsto em contrato e em percentual que não onere excessivamente o consumidor ou discrimine o idoso.",
      "Não poderia ter sido realizado em razão de mudança de faixa etária, mesmo se tratando de plano individual, sendo correto o reajuste apenas com base na inflação, não havendo interferência do órgão governamental regulador nesse tema."
    ],
    "certa": 1,
    "porque": "O reajuste por faixa etária em plano de saúde individual não é abusivo por si só se previsto em contrato, observar as normas dos órgãos governamentais reguladores e o percentual não for desarrazoado ou aleatório; cláusula que coloque o consumidor em desvantagem exagerada é nula (CDC · Art. 51).",
    "origem": "real",
    "fonte": "FGV · OAB 28º Exame · Questão 45"
  },
  {
    "id": "real-fgv-oab28-q47",
    "leiId": "falencias",
    "numero": "163",
    "ref": "Lei 11.101/2005 · Art. 163",
    "area": "Empresarial",
    "q": "Indústria de Celulose Três Rios Ltda. requereu homologação de plano de recuperação extrajudicial no lugar do seu principal estabelecimento. No plano de recuperação apresentado há um crédito quirografário em moeda estrangeira, com pagamento segundo a variação cambial do euro. Foi prevista ainda pelo devedor a supressão da variação cambial pela substituição da moeda euro pelo real. O plano foi aprovado por credores que titularizam mais de três quintos dos créditos de cada classe, mas Licínio, o credor titular deste crédito, não o assinou. De acordo com as disposições legais para homologação da recuperação extrajudicial, assinale a afirmativa correta.",
    "alts": [
      "O plano pode ser homologado porque, mesmo sem a assinatura de Licínio, houve aprovação por credores que titularizam mais de três quintos dos créditos de cada classe.",
      "O plano não pode ser homologado porque, diante da supressão da variação cambial, o credor Licínio pode vetar sua aprovação, qualquer que seja o quórum de aprovação.",
      "O plano pode ser homologado porque o consentimento expresso de Licínio só é exigido para os créditos com garantia real, não se aplicando a exigência aos créditos quirografários.",
      "O plano não pode ser homologado por não ter atingido o quórum mínimo de aprovação, independentemente da supressão da cláusula de variação cambial."
    ],
    "certa": 1,
    "porque": "Nos créditos em moeda estrangeira, a variação cambial só pode ser afastada se o credor titular do crédito aprovar expressamente previsão diversa no plano de recuperação extrajudicial, qualquer que seja o quórum de aprovação (Lei 11.101/2005 · Art. 163).",
    "origem": "real",
    "fonte": "FGV · OAB 28º Exame · Questão 47"
  },
  {
    "id": "real-fgv-oab28-q49",
    "leiId": "sociedades-anonimas",
    "numero": "146",
    "ref": "Lei 6.404/1976 · Art. 146",
    "area": "Empresarial",
    "q": "Felipe Guerra, de nacionalidade portuguesa, residente em Maceió/AL, foi eleito diretor da Companhia Mangue do Porto Empreendimentos Imobiliários. Sabe-se que a referida companhia tem sede em Florânia/RN; que ela não tem Conselho de Administração e que Felipe Guerra não é seu acionista. Com base nessas informações, avalie a eleição de Felipe Guerra e assinale a afirmativa correta.",
    "alts": [
      "Não foi regular, em razão de não ter a qualidade de acionista da companhia.",
      "Foi regular, ainda que seu domicílio seja em Estado diverso daquele da sede da companhia.",
      "Não foi regular, em razão de sua nacionalidade.",
      "Foi regular, diante da ausência de Conselho de Administração; do contrário, seria irregular."
    ],
    "certa": 1,
    "porque": "Apenas pessoas naturais podem ser eleitas para os órgãos de administração da companhia; não se exige do diretor a qualidade de acionista nem domicílio na sede, e representante residente no País só é exigido de administrador residente ou domiciliado no exterior (Lei 6.404/1976 · Art. 146).",
    "origem": "real",
    "fonte": "FGV · OAB 28º Exame · Questão 49"
  },
  {
    "id": "real-fgv-oab28-q50",
    "leiId": "falencias",
    "numero": "86",
    "ref": "Lei 11.101/2005 · Art. 86",
    "area": "Empresarial",
    "q": "Jacinto Almenara EIRELI teve um bem de sua propriedade arrecadado pelo administrador judicial na falência de Rubim & Divisa Ltda., mas foi informado que o referido bem já tinha sido alienado pela massa. Ciente dessa circunstância, o(a) advogado(a) da EIRELI",
    "alts": [
      "não poderá pleitear a restituição do bem nem receber o preço da venda em razão de já ter sido alienado pela massa falida.",
      "deverá habilitar o crédito no processo de falência, com a classificação de quirografário, diante da impossibilidade de sua restituição in natura.",
      "poderá pleitear a restituição em dinheiro, recebendo o preço obtido com a venda do bem arrecadado, devidamente atualizado.",
      "deverá ajuizar ação revocatória para obter indenização da massa falida pela venda ilegal do bem arrecadado, que deveria lhe ter sido restituído."
    ],
    "certa": 2,
    "porque": "Se o bem arrecadado já tiver sido alienado pela massa falida, procede-se à restituição em dinheiro, recebendo o proprietário o preço obtido com a venda, devidamente atualizado (Lei 11.101/2005 · Art. 86).",
    "origem": "real",
    "fonte": "FGV · OAB 28º Exame · Questão 50"
  },
  {
    "id": "real-fgv-oab28-q51",
    "leiId": "cpc",
    "numero": "133",
    "ref": "CPC · Art. 133",
    "area": "Processo",
    "q": "Amauri ingressou com ação ordinária em face de Mercadinho dos Suínos Ltda., em decorrência do consumo de alimento inapropriado vendido pelo réu. O pedido foi julgado procedente em decisão transitada em julgado, condenando a pessoa jurídica ré a indenizar o autor em R$ 10.000,00 (dez mil reais). Na fase de cumprimento de sentença, não foram encontrados bens penhoráveis pertencentes à sociedade, razão pela qual o juízo competente decretou, de ofício, a desconsideração da personalidade jurídica, penhorando um automóvel pertencente a Flávio, sócio majoritário da sociedade ré. Diante de tal cenário, assinale a afirmativa correta.",
    "alts": [
      "A decisão está correta, pois o CPC admite a desconsideração da personalidade jurídica, independentemente de requerimento da parte interessada.",
      "A decisão está incorreta, diante da necessidade de requerimento da parte para que haja a desconsideração da personalidade jurídica, a qual possui natureza jurídica de processo autônomo.",
      "A decisão está incorreta, pois a desconsideração da personalidade jurídica exige, cumulativamente, o requerimento da parte interessada e a instauração do incidente, nos termos do CPC.",
      "Não é admissível a desconsideração da personalidade jurídica à luz do CPC."
    ],
    "certa": 2,
    "porque": "O incidente de desconsideração da personalidade jurídica é instaurado a pedido da parte ou do Ministério Público; não cabe ao juiz decretá-la de ofício, sem requerimento e sem a instauração do incidente (CPC · Art. 133).",
    "origem": "real",
    "fonte": "FGV · OAB 28º Exame · Questão 51"
  },
  {
    "id": "real-fgv-oab28-q52",
    "leiId": "cpc",
    "numero": "117",
    "ref": "CPC · Art. 117",
    "area": "Processo",
    "q": "As irmãs Odete e Nara celebraram contrato bancário, com cláusula de solidariedade, com uma pequena instituição financeira, com o objetivo de constituir uma empresa na cidade de Campos. Depois de sete anos, a instituição financeira, sem receber o valor que lhe era devido, propôs ação judicial em face das duas irmãs. Ocorre que a empresa familiar teve suas atividades encerradas por má gestão e as irmãs, há alguns anos, não mais se falam e, por isso, contrataram advogados(as) de escritórios de advocacia distintos para realizar a defesa judicial. Sobre a hipótese apresentada, assinale a afirmativa correta.",
    "alts": [
      "Caso o(a) advogado(a) de Nara perca o prazo do recurso de apelação, a alegação de prescrição no apelo interposto pelo advogado(a) de Odete, se acolhida, beneficiará Nara.",
      "O litisconsórcio formado pelas irmãs pode ser classificado como litisconsórcio passivo, necessário e unitário.",
      "Caberá à parte interessada alegar a prescrição, sendo vedado ao magistrado reconhecer a prescrição de ofício.",
      "Os prazos para as manifestações dos litisconsortes com advogados(as) de diferentes escritórios de advocacia serão contados em dobro, ainda quando os autos do processo forem eletrônicos."
    ],
    "certa": 0,
    "porque": "Os litisconsortes são litigantes distintos, mas os atos e as omissões de um não prejudicam os outros e podem beneficiá-los; a prescrição acolhida no apelo de uma devedora solidária beneficia a outra (CPC · Art. 117).",
    "origem": "real",
    "fonte": "FGV · OAB 28º Exame · Questão 52"
  },
  {
    "id": "real-fgv-oab28-q53",
    "leiId": "cpc",
    "numero": "48",
    "ref": "CPC · Art. 48",
    "area": "Processo",
    "q": "João Paulo faleceu em Atibaia (SP), vítima de um ataque cardíaco fulminante. Empresário de sucesso, domiciliado na cidade de São Paulo (SP), João Paulo possuía inúmeros bens, dentre os quais se incluem uma casa de praia em Búzios (RJ), uma fazenda em Lucas do Rio Verde (GO) e alguns veículos de luxo, atualmente estacionados em uma garagem em Salvador (BA). Neste cenário, assinale a opção que indica o foro competente para o inventário e a partilha dos bens deixados por João Paulo.",
    "alts": [
      "Os foros de Búzios (RJ) e de Lucas do Rio Verde (GO), concorrentemente.",
      "O foro de São Paulo (SP).",
      "O foro de Salvador (BA).",
      "O foro de Atibaia (SP)."
    ],
    "certa": 1,
    "porque": "O foro do domicílio do autor da herança é o competente para o inventário e a partilha, ainda que os bens estejam situados em outros lugares e o óbito tenha ocorrido em cidade diversa (CPC · Art. 48).",
    "origem": "real",
    "fonte": "FGV · OAB 28º Exame · Questão 53"
  },
  {
    "id": "real-fgv-oab28-q54",
    "leiId": "cpc",
    "numero": "1037",
    "ref": "CPC · Art. 1.037",
    "area": "Processo",
    "q": "Mariana ajuizou ação de cobrança em face do Banco Racional S/A, para buscar a restituição de valores pagos a título de “Tarifa de Manutenção de Conta”, cobrados durante o período em que era titular de conta corrente perante tal Banco. O juízo de primeiro grau, após a apresentação de contestação pelo Banco Racional S/A, determinou que, em razão de o Superior Tribunal de Justiça ter afetado para julgamento, sob o rito de “Recursos Especiais Repetitivos”, a questão concernente à legalidade da “Tarifa de Abertura de Conta”, o processo ajuizado por Mariana deveria ficar suspenso até a publicação do acórdão paradigma. Após ser intimado da decisão de suspensão, o(a) advogado(a) de Mariana analisou o processo afetado para julgamento pelo STJ, e entendeu que a questão debatida sob o rito de Recursos Repetitivos não era a mesma debatida no processo ajuizado por Mariana, porque discutia outra tarifa bancária. Diante disso, pretende insurgir-se contra a suspensão do processo, para que ele volte a tramitar regularmente. Sobre o procedimento a ser adotado por Mariana, assinale a afirmativa correta.",
    "alts": [
      "Deverá peticionar ao Superior Tribunal de Justiça, demonstrando a distinção de seu caso e requerendo o prosseguimento; caso seja negado o pedido, poderá interpor Agravo Interno.",
      "Deverá peticionar ao juízo de primeiro grau, demonstrando a distinção de seu caso e requerendo o prosseguimento; caso seja negado o pedido, poderá interpor Agravo de Instrumento.",
      "Deverá impetrar Mandado de Segurança em face da decisão de suspensão.",
      "Deverá peticionar ao juízo de primeiro grau, demonstrando a distinção de seu caso e requerendo o prosseguimento; caso seja negado o pedido, poderá interpor Agravo Interno."
    ],
    "certa": 1,
    "porque": "Demonstrando a distinção entre a questão do seu processo e a afetada para julgamento de recursos repetitivos, a parte requer o prosseguimento ao juízo de primeiro grau; indeferido o pedido, cabe agravo de instrumento (CPC · Art. 1.037).",
    "origem": "real",
    "fonte": "FGV · OAB 28º Exame · Questão 54"
  },
  {
    "id": "real-fgv-oab28-q55",
    "leiId": "cpc",
    "numero": "833",
    "ref": "CPC · Art. 833",
    "area": "Processo",
    "q": "Pedro propõe execução de alimentos, fundada em título extrajudicial, em face de Augusto, seu pai, no valor de R$ 10.000,00 (dez mil reais). Regularmente citado, Augusto não efetuou o pagamento do débito, não justificou a impossibilidade de fazê-lo, não provou que efetuou o pagamento e nem ofertou embargos à execução. Pedro, então, requereu a penhora do único bem pertencente a Augusto que fora encontrado, qual seja, R$ 10.000,00 (dez mil reais), que estavam depositados em caderneta de poupança. O juiz defere o pedido. Sobre a decisão judicial, assinale a afirmativa correta.",
    "alts": [
      "Ela foi equivocada, pois valores depositados em caderneta, em toda e qualquer hipótese, são impenhoráveis.",
      "Ela foi correta, pois o Código de Processo Civil permite a penhora de quaisquer valores depositados em aplicações financeiras.",
      "Ela foi equivocada, na medida em que o Código de Processo Civil assegura a impenhorabilidade da caderneta de poupança até o limite de cem salários-mínimos, independentemente da natureza do débito.",
      "Ela foi correta, pois o Código de Processo Civil admite a penhora de valores depositados em caderneta de poupança para o cumprimento de obrigações alimentícias."
    ],
    "certa": 3,
    "porque": "A impenhorabilidade da quantia depositada em caderneta de poupança não se aplica à penhora para pagamento de prestação alimentícia (CPC · Art. 833).",
    "origem": "real",
    "fonte": "FGV · OAB 28º Exame · Questão 55"
  },
  {
    "id": "real-fgv-oab28-q56",
    "leiId": "cpc",
    "numero": "95",
    "ref": "CPC · Art. 95",
    "area": "Processo",
    "q": "O fornecimento de energia elétrica à residência de Vicente foi interrompido em 2 de janeiro de 2018, porque, segundo a concessionária de serviço público, haveria um “gato” no local, ou seja, o medidor de energia teria sido indevidamente adulterado. Indignado, Vicente, representado por um(a) advogado(a), propôs, aproximadamente um mês depois, demanda em face da fornecedora e pediu o restabelecimento do serviço, pois o medidor estaria hígido. A fim de provar os fatos alegados, o autor requereu a produção de prova pericial. Citado poucos meses depois da propositura da demanda, a ré defendeu a correção de sua conduta, ratificou a existência de irregularidade no medidor de energia e, tal qual o autor, requereu a produção de perícia. Em dezembro de 2018, após arbitrar o valor dos honorários periciais e antes da realização da perícia, o juiz atribuiu apenas ao autor, que efetivamente foi intimado para tanto, o pagamento de tal verba. Sobre a hipótese apresentada, assinale a afirmativa correta.",
    "alts": [
      "A decisão judicial está correta, uma vez que, se ambas as partes requererem a produção de perícia, apenas o autor deve adiantar o pagamento.",
      "O juiz decidiu de modo incorreto, pois se ambas as partes requererem a produção de perícia, autor e réu devem adiantar os honorários periciais.",
      "A decisão está equivocada, na medida em que os honorários periciais são pagos apenas ao final do processo.",
      "A decisão está correta, pois o magistrado tinha a faculdade de atribuir a apenas uma das partes o pagamento do montante."
    ],
    "certa": 1,
    "porque": "A remuneração do perito é adiantada pela parte que requereu a perícia ou rateada quando a perícia for requerida por ambas as partes (CPC · Art. 95).",
    "origem": "real",
    "fonte": "FGV · OAB 28º Exame · Questão 56"
  },
  {
    "id": "real-fgv-oab28-q57",
    "leiId": "cpc",
    "numero": "130",
    "ref": "CPC · Art. 130",
    "area": "Processo",
    "q": "Felipe, a fim de cobrar dívida proveniente de contrato de mútuo firmado com Aline, ajuizou demanda de conhecimento em face de João Alberto, fiador. Surpreendido pela citação, João Alberto procura, no mesmo dia, um(a) advogado(a). Diante de tal quadro, assinale a opção que apresenta a medida mais adequada a ser adotada pelo(a) advogado(a) para obter a responsabilização de Aline.",
    "alts": [
      "Realizar o chamamento ao processo de Aline.",
      "Efetuar a denunciação da lide de Aline.",
      "Sustentar a ilegitimidade passiva de João Alberto, na medida em que somente após eventual tentativa malsucedida de responsabilização de Aline, João Alberto poderia ser demandado.",
      "Não promover a intervenção de terceiros e aguardar a fase executiva, momento em que deverá ser requerido o benefício de ordem, de modo que os bens de Aline sejam executados antes dos de João Alberto."
    ],
    "certa": 0,
    "porque": "É admissível o chamamento ao processo, requerido pelo réu, do afiançado, na ação em que o fiador for réu (CPC · Art. 130).",
    "origem": "real",
    "fonte": "FGV · OAB 28º Exame · Questão 57"
  },
  {
    "id": "real-fgv-oab28-q58",
    "leiId": "codigo-penal",
    "numero": "14",
    "ref": "CP · Art. 14",
    "area": "Penal",
    "q": "Douglas foi condenado pela prática de duas tentativas de roubo majoradas pelo concurso de agentes e restrição da liberdade das vítimas (Art. 157, § 2º, incisos II e V, c/c. o Art. 14, inciso II, por duas vezes, na forma do Art. 70, todos do CP). No momento de fixar a sanção penal, o juiz aplicou a pena base no mínimo legal, reconhecendo a confissão espontânea do agente, mas deixou de diminuir a pena na segunda fase. No terceiro momento, o magistrado aumentou a pena do máximo, considerando as circunstâncias do crime, em especial a quantidade de agentes (5 agentes) e o tempo que durou a restrição da liberdade das vítimas. Ademais, reduziu, ainda na terceira fase, a pena do mínimo legal em razão da tentativa, novamente fundamentando na gravidade do delito e naquelas circunstâncias de quantidade de agentes e restrição da liberdade. Após a aplicação da pena dos dois delitos, reconheceu o concurso formal de crimes, aumentando a pena de um deles de acordo com a quantidade de crimes praticados. O Ministério Público não recorreu. Considerando as informações narradas, de acordo com a jurisprudência pacificada do Superior Tribunal de Justiça, o(a) advogado(a) de Douglas, quanto à aplicação da pena, deverá buscar",
    "alts": [
      "a redução da pena na segunda fase diante do reconhecimento da atenuante da confissão espontânea.",
      "a redução do quantum de aumento em razão da presença das majorantes, que deverá ser aplicada de acordo com a quantidade de causas de aumento.",
      "o aumento do quantum de diminuição em razão do reconhecimento da tentativa, pois a fundamentação apresentada pelo magistrado foi inadequada.",
      "a redução do quantum de aumento em razão do reconhecimento do concurso de crimes, devido à fundamentação inadequada."
    ],
    "certa": 2,
    "porque": "A tentativa é punida com a pena do crime consumado diminuída de um a dois terços, conforme a proximidade da consumação; fundamentar a redução mínima só na gravidade, na quantidade de agentes e na restrição da liberdade é inadequado, cabendo aumentar o quantum de diminuição (CP · Art. 14).",
    "origem": "real",
    "fonte": "FGV · OAB 28º Exame · Questão 58"
  },
  {
    "id": "real-fgv-oab28-q59",
    "leiId": "codigo-penal",
    "numero": "258",
    "ref": "CP · Art. 258",
    "area": "Penal",
    "q": "Frederico, de maneira intencional, colocou fogo no jardim da residência de seu chefe de trabalho, causando perigo ao patrimônio deste e dos demais vizinhos da região, já que o fogo se alastrou rapidamente, aproximando-se da rede elétrica e de pessoas que passavam pelo local. Ocorre que Frederico não se certificou, com as cautelas necessárias, que não haveria ninguém no jardim, de modo que a conduta por ele adotada causou a morte de uma criança, queimada, que brincava no local. Desesperado, Frederico procura você, como advogado(a), e admite os fatos, indagando sobre eventuais consequências penais de seus atos. Considerando apenas as informações narradas, o(a) advogado(a) de Frederico deverá esclarecer que a conduta praticada configura crime de",
    "alts": [
      "homicídio doloso qualificado pelo emprego de fogo.",
      "incêndio doloso simples.",
      "homicídio culposo.",
      "incêndio doloso com aumento de pena em razão do resultado morte."
    ],
    "certa": 3,
    "porque": "Se do crime doloso de perigo comum, como o incêndio, resulta morte, a pena privativa de liberdade é aplicada em dobro; não se configura homicídio doloso ou culposo autônomo (CP · Art. 258).",
    "origem": "real",
    "fonte": "FGV · OAB 28º Exame · Questão 59"
  },
  {
    "id": "real-fgv-oab28-q60",
    "leiId": "codigo-penal",
    "numero": "90",
    "ref": "CP · Art. 90",
    "area": "Penal",
    "q": "Fabrício cumpria pena em livramento condicional, em razão de condenação pela prática de crime de lesão corporal grave. Em 10 de janeiro de 2018, quando restavam 06 meses de pena a serem cumpridos, ele descobre que foi novamente condenado, definitivamente, por crime de furto que teria praticado antes dos fatos que justificaram sua condenação pelo crime de lesão. A pena aplicada em razão da nova condenação foi de 02 anos e 06 meses de pena privativa de liberdade em regime inicial semiaberto. Apesar disso, somente procura seu(sua) advogado(a) em 05 de agosto de 2018, esclarecendo o ocorrido. Ao consultar os autos do processo de execução, o(a) advogado(a) verifica que, de fato, existe a nova condenação, mas que, até o momento, não houve revogação ou suspensão do livramento condicional. Considerando apenas as informações narradas, o(a) advogado(a) de Fabrício, de acordo com a jurisprudência do Superior Tribunal de Justiça, deverá esclarecer que",
    "alts": [
      "poderá haver a revogação do livramento condicional, tendo em vista que a nova condenação por crime doloso, aplicada pena privativa de liberdade, é causa de revogação obrigatória do benefício.",
      "não poderá haver a revogação do livramento condicional, tendo em vista que a nova condenação é apenas prevista como causa de revogação facultativa do benefício e não houve suspensão durante o período de prova.",
      "não poderá haver a revogação do livramento condicional, tendo em vista que a nova condenação não é prevista em lei como causa de revogação do livramento condicional, já que o fato que a justificou é anterior àquele que gerou a condenação em que cumpre o benefício.",
      "não poderá haver a revogação do livramento condicional, pois ultrapassado o período de prova, ainda que a nova condenação seja prevista no Código Penal como causa de revogação obrigatória do benefício."
    ],
    "certa": 3,
    "porque": "Se até o término do livramento condicional ele não é revogado, considera-se extinta a pena privativa de liberdade; ultrapassado o período de prova, a nova condenação por crime anterior não mais revoga o benefício (CP · Art. 90).",
    "origem": "real",
    "fonte": "FGV · OAB 28º Exame · Questão 60"
  },
  {
    "id": "real-fgv-oab28-q61",
    "leiId": "codigo-penal",
    "numero": "13",
    "ref": "CP · Art. 13",
    "area": "Penal",
    "q": "David, em dia de sol, levou sua filha, Vivi, de 03 anos, para a piscina do clube. Enquanto a filha brincava na piscina infantil, David precisou ir ao banheiro, solicitando, então, que sua amiga Carla, que estava no local, ficasse atenta para que nada de mal ocorresse com Vivi. Carla se comprometeu a cuidar da filha de David. Naquele momento, Vitor assumiu o posto de salva-vidas da piscina. Carla, que sempre fora apaixonada por Vitor, começou a conversar com ele e ambos ficam de costas para a piscina, não atentando para as crianças que lá estavam. Vivi começa a brincar com o filtro da piscina e acaba sofrendo uma sucção que a deixa embaixo da água por tempo suficiente para causar seu afogamento. David vê quando o ato acontece através de pequena janela no banheiro do local, mas o fecho da porta fica emperrado e ele não consegue sair. Vitor e Carla não veem o ato de afogamento da criança porque estavam de costas para a piscina conversando. Diante do resultado morte, David, Carla e Vitor ficam preocupados com sua responsabilização penal e procuram um advogado, esclarecendo que nenhum deles adotou comportamento positivo para gerar o resultado. Considerando as informações narradas, o advogado deverá esclarecer que:",
    "alts": [
      "Carla e Vitor, apenas, poderão responder por homicídio culposo, já que podiam atuar e possuíam obrigação de agir na situação.",
      "David, apenas, poderá responder por homicídio culposo, já que era o único com dever legal de agir por ser pai da criança.",
      "David, Carla, Vitor poderão responder por homicídio culposo, já que os três tinham o dever de agir.",
      "Vitor, apenas, poderá responder pelo crime de omissão de socorro."
    ],
    "certa": 0,
    "porque": "A omissão é penalmente relevante quando o omitente devia e podia agir para evitar o resultado: Carla assumiu a responsabilidade de cuidar da criança e Vitor, salva-vidas, tinha obrigação de vigilância; David estava impossibilitado de agir (CP · Art. 13).",
    "origem": "real",
    "fonte": "FGV · OAB 28º Exame · Questão 61"
  },
  {
    "id": "real-fgv-oab28-q63",
    "leiId": "execucao-penal",
    "numero": "66",
    "ref": "Lei 7.210/1984 · Art. 66",
    "area": "Penal",
    "q": "Sílvio foi condenado pela prática de crime de roubo, ocorrido em 10/01/2017, por decisão transitada em julgado, em 05/03/2018, à pena base de 4 anos de reclusão, majorada em 1/3 em razão do emprego de arma branca, totalizando 5 anos e 4 meses de pena privativa de liberdade, além de multa. Após ter sido iniciado o cumprimento definitivo da pena por Sílvio, foi editada, em 23/04/2018, a Lei nº 13.654/18, que excluiu a causa de aumento pelo emprego de arma branca no crime de roubo. Ao tomar conhecimento da edição da nova lei, a família de Sílvio procura um(a) advogado(a). Considerando as informações expostas, o(a) advogado(a) de Sílvio",
    "alts": [
      "não poderá buscar alteração da sentença, tendo em vista que houve trânsito em julgado da sentença penal condenatória.",
      "poderá requerer ao juízo da execução penal o afastamento da causa de aumento e, consequentemente, a redução da sanção penal imposta.",
      "deverá buscar a redução da pena aplicada, com afastamento da causa de aumento do emprego da arma branca, por meio de revisão criminal.",
      "deverá buscar a anulação da sentença condenatória, pugnando pela realização de novo julgamento com base na inovação legislativa."
    ],
    "certa": 1,
    "porque": "Compete ao juiz da execução aplicar aos casos julgados lei posterior que de qualquer modo favorecer o condenado, afastando a causa de aumento extinta, mesmo após o trânsito em julgado (Lei 7.210/1984 · Art. 66).",
    "origem": "real",
    "fonte": "FGV · OAB 28º Exame · Questão 63"
  },
  {
    "id": "real-fgv-oab28-q64",
    "leiId": "cpp",
    "numero": "44",
    "ref": "CPP · Art. 44",
    "area": "Processo",
    "q": "Gabriel, nascido em 31 de maio 1999, filho de Eliete, demonstrava sua irritação em razão do tratamento conferido por Jorge, namorado de sua mãe, para com esta. Insatisfeito, Jorge, no dia 1º de maio de 2017, profere injúria verbal contra Gabriel. Após a vítima contar para sua mãe sobre a ofensa sofrida, Eliete comparece, em 27 de maio de 2017, em sede policial e, na condição de representante do seu filho, renuncia ao direito de queixa. No dia 02 de agosto de 2017, porém, Gabriel, contra a vontade da mãe, procura auxílio de advogado, informando que tem interesse em ver Jorge responsabilizado criminalmente pela ofensa realizada. Diante da situação narrada, o(a) advogado(a) de Gabriel deverá esclarecer que",
    "alts": [
      "Jorge não poderá ser responsabilizado criminalmente, em razão da renúncia do representante legal do ofendido, sem prejuízo de indenização no âmbito cível.",
      "poderá ser proposta queixa-crime em face de Jorge, mas, para que o patrono assim atue, precisa de procuração com poderes especiais.",
      "Jorge não poderá ser responsabilizado criminalmente em razão da decadência, tendo em vista que ultrapassados três meses desde o conhecimento da autoria.",
      "poderá ser proposta queixa-crime em face de Jorge, pois, de acordo com o Código de Processo Penal, ao representante legal é vedado renunciar ao direito de queixa."
    ],
    "certa": 1,
    "porque": "Gabriel, já maior de dezoito anos, pode exercer o direito de queixa apesar da renúncia da mãe quando era menor, dentro do prazo decadencial; a queixa por procurador exige procuração com poderes especiais (CPP · Art. 44).",
    "origem": "real",
    "fonte": "FGV · OAB 28º Exame · Questão 64"
  },
  {
    "id": "real-fgv-oab28-q65",
    "leiId": "constituicao-federal",
    "numero": "105",
    "ref": "CF/88 · Art. 105",
    "area": "Processo",
    "q": "Marcus, advogado, atua em duas causas distintas que correm perante a Vara Criminal da Comarca de Fortaleza. Na primeira ação penal, Renato figura como denunciado em ação penal por crime de natureza tributária, enquanto, na segunda ação, Hélio consta como denunciado por crime de peculato. Entendendo pela atipicidade da conduta de Renato, Marcus impetra habeas corpus, perante o Tribunal de Justiça, em busca do “trancamento” da ação penal. Já em favor de Hélio, impetra mandado de segurança, também perante o Tribunal de Justiça, sob o fundamento de que o magistrado de primeira instância, de maneira recorrente, não estava permitindo o acesso aos autos do processo. Na mesma data são julgados o habeas corpus e o mandado de segurança por Câmara Criminal do Tribunal de Justiça do Ceará, sendo que a ordem de habeas corpus não foi concedida por maioria de votos, enquanto o mandado de segurança foi denegado por unanimidade. Intimado da decisão proferida no habeas corpus e no mandado de segurança, caberá a Marcus apresentar, em busca de combatê-las,",
    "alts": [
      "Recurso Ordinário Constitucional, nos dois casos.",
      "Recurso em Sentido Estrito e Recurso Ordinário Constitucional, respectivamente.",
      "Embargos infringentes, nos dois casos.",
      "Embargos infringentes e Recurso Ordinário Constitucional, respectivamente."
    ],
    "certa": 0,
    "porque": "Compete ao Superior Tribunal de Justiça julgar, em recurso ordinário, o habeas corpus e o mandado de segurança decididos em única ou última instância pelos tribunais estaduais, quando denegatória a decisão, nos dois casos (CF/88 · Art. 105).",
    "origem": "real",
    "fonte": "FGV · OAB 28º Exame · Questão 65"
  },
  {
    "id": "real-fgv-oab28-q66",
    "leiId": "cpp",
    "numero": "609",
    "ref": "CPP · Art. 609",
    "area": "Processo",
    "q": "Miguel foi denunciado pela prática de um crime de extorsão majorada pelo emprego de arma e concurso de agentes, sendo a pretensão punitiva do Estado julgada inteiramente procedente e aplicada sanção penal, em primeira instância, de 05 anos e 06 meses de reclusão e 14 dias multa. A defesa técnica de Miguel apresentou recurso alegando: (i) preliminar de nulidade em razão de violação ao princípio da correlação entre acusação e sentença; (ii) insuficiência probatória, já que as declarações da vítima, que não presta compromisso legal de dizer a verdade, não poderiam ser consideradas; (iii) que deveria ser afastada a causa de aumento do emprego de arma, uma vez que o instrumento utilizado era um simulacro de arma de fogo, conforme laudo acostado aos autos. A sentença foi integralmente mantida. Todos os desembargadores que participaram do julgamento votaram pelo não acolhimento da preliminar e pela manutenção da condenação. Houve voto vencido de um desembargador, que afastava apenas a causa de aumento do emprego de arma. Intimado do teor do acórdão, o(a) advogado(a) de Miguel deverá interpor",
    "alts": [
      "embargos infringentes e de nulidade, buscando o acolhimento da preliminar, sua absolvição e o afastamento da causa de aumento de pena reconhecida.",
      "embargos infringentes e de nulidade, buscando o acolhimento da preliminar e o afastamento da causa de aumento do emprego de arma, apenas.",
      "embargos de nulidade, buscando o acolhimento da preliminar, apenas.",
      "embargos infringentes, buscando o afastamento da causa de aumento do emprego de arma, apenas."
    ],
    "certa": 3,
    "porque": "Quando não for unânime a decisão de segunda instância desfavorável ao réu, admitem-se embargos infringentes e de nulidade, restritos à matéria objeto de divergência: só o afastamento da causa de aumento do emprego de arma (CPP · Art. 609).",
    "origem": "real",
    "fonte": "FGV · OAB 28º Exame · Questão 66"
  },
  {
    "id": "real-fgv-oab28-q67",
    "leiId": "cpp",
    "numero": "70",
    "ref": "CPP · Art. 70",
    "area": "Processo",
    "q": "Jucilei foi preso em flagrante quando praticava crime de estelionato (Art. 171 do CP), em desfavor da Petrobras, sociedade de economia mista federal. De acordo com os elementos informativos, a fraude teria sido realizada na cidade de Angra dos Reis, enquanto a obtenção da vantagem ilícita ocorreu na cidade do Rio de Janeiro, sendo Jucilei preso logo em seguida, mas já na cidade de Niterói. Ainda em sede policial, Jucilei entrou em contato com seu(sua) advogado(a), que compareceu à Delegacia para acompanhar seu cliente, que seria imediatamente encaminhado para a realização de audiência de custódia perante autoridade judicial. Considerando as informações narradas, o(a) advogado(a) deverá esclarecer ao seu cliente que será competente para processamento e julgamento de eventual ação penal pela prática do crime do Art. 171 do Código Penal, o juízo junto à",
    "alts": [
      "Vara Criminal Estadual da Comarca do Rio de Janeiro.",
      "Vara Criminal Estadual da Comarca de Angra dos Reis.",
      "Vara Criminal Federal com competência sobre a cidade do Rio de Janeiro.",
      "Vara Criminal Federal com competência sobre a cidade de Angra dos Reis."
    ],
    "certa": 0,
    "porque": "A competência é determinada, de regra, pelo lugar em que se consumar a infração: no estelionato, onde foi obtida a vantagem ilícita, no Rio de Janeiro, em vara criminal estadual, pois sociedade de economia mista federal não atrai a Justiça Federal (CPP · Art. 70).",
    "origem": "real",
    "fonte": "FGV · OAB 28º Exame · Questão 67"
  },
  {
    "id": "real-fgv-oab28-q69",
    "leiId": "cpp",
    "numero": "245",
    "ref": "CPP · Art. 245",
    "area": "Processo",
    "q": "Adolfo e Arnaldo são irmãos e existe a informação de que estão envolvidos na prática de crimes. Durante investigação da suposta prática de crime de tráfico de drogas, foi deferida busca e apreensão na residência de Adolfo, em busca de instrumentos utilizados na prática delitiva. O oficial de justiça, com mandado regularmente expedido, compareceu à residência de Adolfo às 03.00h, por ter informações de que às 07.00h ele deixaria o local. Apesar da não autorização para ingresso na residência por parte do proprietário, ingressou no local para cumprimento do mandado de busca e apreensão, efetivamente apreendendo um caderno com anotações que indicavam a prática do crime investigado. Quando deixavam o local, os policiais e o oficial de justiça se depararam, na rua ao lado, com Arnaldo, sendo que imediatamente uma senhora o apontou como autor de um crime de roubo majorado pelo emprego de arma, que teria ocorrido momentos antes. Diante disso, os policiais realizaram busca pessoal em Arnaldo, localizando um celular, que era produto do crime de acordo com a vítima, razão pela qual efetuaram a apreensão desse bem. Ao tomar conhecimento dos fatos, a mãe de Adolfo e Arnaldo procurou você, como advogado(a), para a adoção das medidas cabíveis. Assinale a opção que apresenta, sob o ponto de vista técnico, a medida que você poderá adotar.",
    "alts": [
      "Pleitear a invalidade da busca e apreensão residencial de Adolfo e a da busca e apreensão pessoal em Arnaldo.",
      "Pleitear a invalidade da busca e apreensão residencial de Adolfo, mas não a da busca e apreensão pessoal de Arnaldo.",
      "Não poderá pleitear a invalidade das buscas e apreensões.",
      "Pleitear a invalidade da busca e apreensão pessoal de Arnaldo, mas não a da busca e apreensão residencial de Adolfo."
    ],
    "certa": 1,
    "porque": "As buscas domiciliares são executadas de dia, salvo se o morador consentir que se realizem à noite; o ingresso às três horas, sem autorização, é inválido, mas a busca pessoal fundada em suspeita independe de mandado (CPP · Art. 245).",
    "origem": "real",
    "fonte": "FGV · OAB 28º Exame · Questão 69"
  },
  {
    "id": "real-fgv-oab28-q70",
    "leiId": "clt",
    "numero": "477-A",
    "ref": "CLT · Art. 477-A",
    "area": "Trabalho",
    "q": "A sociedade empresária Beta Ltda. está passando por grave crise econômica e financeira e, em razão disso, resolveu reduzir drasticamente suas atividades, encerrando unidades e terceirizando grande parte dos seus serviços. Por conta disso, a empresa, que possuía 500 empregados, dispensou 450 deles no dia 23 de janeiro de 2018. Diante do caso apresentado e dos preceitos da CLT, assinale a afirmativa correta.",
    "alts": [
      "Trata-se de dispensa em massa, sendo nula porque não autorizada em norma coletiva.",
      "Equivocou-se a empresa, porque para realizar a dispensa coletiva ela é obrigada a oferecer antes adesão ao Programa de Demissão Voluntária (PDV).",
      "A ordem de antiguidade obrigatoriamente deve ser respeitada, pelo que os 50 empregados mais antigos não poderão ser dispensados.",
      "A dispensa ocorreu validamente, pois a dispensa coletiva é equiparada à dispensa individual."
    ],
    "certa": 3,
    "porque": "As dispensas imotivadas individuais, plúrimas ou coletivas equiparam-se para todos os fins, não havendo necessidade de autorização prévia de entidade sindical ou de celebração de convenção ou acordo coletivo para sua efetivação (CLT · Art. 477-A).",
    "origem": "real",
    "fonte": "FGV · OAB 28º Exame · Questão 70"
  },
  {
    "id": "real-fgv-oab28-q71",
    "leiId": "clt",
    "numero": "10-A",
    "ref": "CLT · Art. 10-A",
    "area": "Trabalho",
    "q": "Alaor, insatisfeito com o pequeno lucro do restaurante do qual era sócio, retirou-se da sociedade empresária e averbou, na respectiva junta comercial, novo contrato social, onde constava sua retirada. O empresário, 36 meses após esse fato, foi surpreendido com sua citação em uma reclamação trabalhista ajuizada dias antes. Sobre a hipótese apresentada, considerando a atual redação da CLT, assinale a afirmativa correta.",
    "alts": [
      "Alaor responde solidariamente pelos débitos da sociedade na ação trabalhista em referência.",
      "Alaor responde subsidiariamente pelos débitos da sociedade na ação trabalhista em referência.",
      "Alaor não mais responde, na ação trabalhista em referência, pelos débitos da sociedade.",
      "No caso, primeiro responde a empresa devedora, depois, os sócios atuais e, em seguida, os sócios retirantes, que é o caso de Alaor."
    ],
    "certa": 2,
    "porque": "O sócio retirante responde subsidiariamente pelas obrigações trabalhistas somente em ações ajuizadas até dois anos depois de averbada a modificação do contrato; passados trinta e seis meses, não mais responde (CLT · Art. 10-A).",
    "origem": "real",
    "fonte": "FGV · OAB 28º Exame · Questão 71"
  },
  {
    "id": "real-fgv-oab28-q72",
    "leiId": "clt",
    "numero": "482",
    "ref": "CLT · Art. 482",
    "area": "Trabalho",
    "q": "Gerson Filho é motorista rodoviário e trabalha na sociedade empresária Viação Canela de Ouro Ltda. No dia 20 de agosto de 2018, ele se envolveu em grave acidente automobilístico, sendo, ao final da investigação, verificado que Gerson foi o responsável pelo sinistro, tendo atuado com dolo no evento danoso. Em razão disso, teve a perda da sua habilitação determinada pela autoridade competente. O empregador procura você, como advogado(a), afirmando que não há vaga disponível para Gerson em outra atividade na empresa e desejando saber o que deverá fazer para solucionar a questão da maneira mais econômica e em obediência às normas de regência. Diante desta situação e dos termos da CLT, assinale a afirmativa correta.",
    "alts": [
      "O contrato de Gerson deverá ser suspenso.",
      "O empregador deverá interromper o contrato de Gerson.",
      "O contrato do empregado deverá ser rompido por justa causa.",
      "A empresa deverá dispensar Gerson sem justa causa."
    ],
    "certa": 2,
    "porque": "Constitui justa causa a perda da habilitação para o exercício da profissão em decorrência de conduta dolosa do empregado, como a do motorista que perde a habilitação por acidente que causou dolosamente (CLT · Art. 482).",
    "origem": "real",
    "fonte": "FGV · OAB 28º Exame · Questão 72"
  },
  {
    "id": "real-fgv-oab28-q73",
    "leiId": "clt",
    "numero": "59-A",
    "ref": "CLT · Art. 59-A",
    "area": "Trabalho",
    "q": "Rita de Cássia é enfermeira em um hospital desde 10/01/2018, no qual trabalha em regime de escala de 12x36 horas, no horário das 7.00 às 19.00 horas. Tal escala encontrase prevista na convenção coletiva da categoria da empregada. Alguns plantões cumpridos por Rita de Cássia coincidiram com domingos e outros, com feriados. Em razão disso, a empregada solicitou ao seu gestor que as horas cumpridas nesses plantões fossem pagas em dobro. Sobre a pretensão da empregada, diante do que preconiza a CLT, assinale a afirmativa correta.",
    "alts": [
      "Ela fará jus ao pagamento com adicional de 100% apenas nos feriados.",
      "Ela não terá direito ao pagamento em dobro nem nos domingos nem nos feriados.",
      "Ela terá direito ao pagamento em dobro da escala que coincidir com o domingo.",
      "Ela receberá em dobro as horas trabalhadas nos domingos e feriados."
    ],
    "certa": 1,
    "porque": "No horário de doze horas seguidas por trinta e seis de descanso, a remuneração mensal pactuada abrange os pagamentos devidos pelo descanso semanal remunerado e pelo descanso em feriados, considerados compensados; não há pagamento em dobro nos domingos nem nos feriados (CLT · Art. 59-A).",
    "origem": "real",
    "fonte": "FGV · OAB 28º Exame · Questão 73"
  },
  {
    "id": "real-fgv-oab28-q74",
    "leiId": "clt",
    "numero": "4",
    "ref": "CLT · Art. 4º",
    "area": "Trabalho",
    "q": "Você, como advogado(a), foi procurado por Pedro para ajuizar ação trabalhista em face da ex-empregadora deste. Pedro lhe disse que após encerrar o expediente e registrar o efetivo horário de saída do trabalho, ficava na empresa em razão de eventuais tiroteios que ocorriam na região. Nos meses de verão, ocasionalmente, permanecia na empresa para esperar o escoamento da água decorrente das fortes chuvas. Diariamente, após o expediente, havia culto ecumênico de participação voluntária e, dada sua atividade em setor de contaminação radioativa, era obrigado a trocar de uniforme na empresa, o que levava cerca de 20 minutos. Considerando o labor de Pedro, de 10/12/2017 a 20/09/2018, e a atual legislação em vigor, assinale a afirmativa correta.",
    "alts": [
      "Apenas o período de troca de uniforme deve ser requerido como horário extraordinário.",
      "Todo o tempo que Pedro ficava na empresa gera hora extraordinária, devendo ser pleiteado como tal em sede de ação trabalhista.",
      "Nenhuma das hipóteses gera labor extraordinário.",
      "Como apenas a questão religiosa era voluntária, somente essa não gera horário extraordinário."
    ],
    "certa": 0,
    "porque": "Não é tempo à disposição do empregador permanecer na empresa, por escolha própria, buscando proteção pessoal em caso de insegurança ou más condições climáticas, nem para práticas religiosas; já a troca de uniforme obrigatória na empresa é computada como período extraordinário (CLT · Art. 4º).",
    "origem": "real",
    "fonte": "FGV · OAB 28º Exame · Questão 74"
  },
  {
    "id": "real-fgv-oab28-q76",
    "leiId": "clt",
    "numero": "897-A",
    "ref": "CLT · Art. 897-A",
    "area": "Trabalho",
    "q": "Prolatada a sentença em uma reclamação trabalhista, o autor opõe embargos de declaração no 3º dia contado da publicação e afirma que existe erro material no julgado, pois o número do processo encontra-se equivocado, assim como o nome das partes. Diante da situação retratada e dos termos da CLT, assinale a afirmativa correta.",
    "alts": [
      "O juiz não precisará dar vista dos embargos à parte contrária, diante da natureza do erro.",
      "A Lei é omissa a respeito, daí porque o juiz usará da equidade para ver se é o caso de conferir vista à parte adversa.",
      "Havendo, no caso em exame, possibilidade de efeito modificativo do julgado, a parte contrária poderá se manifestar em 8 dias.",
      "Independentemente do recurso e seu efeito perante o julgado, é direito da parte contrária se manifestar sobre os embargos em 10 dias."
    ],
    "certa": 0,
    "porque": "Os erros materiais podem ser corrigidos de ofício ou a requerimento de qualquer das partes; a oitiva da parte contrária só é exigida para eventual efeito modificativo dos embargos de declaração, não para a correção de erro material (CLT · Art. 897-A).",
    "origem": "real",
    "fonte": "FGV · OAB 28º Exame · Questão 76"
  },
  {
    "id": "real-fgv-oab28-q77",
    "leiId": "clt",
    "numero": "897",
    "ref": "CLT · Art. 897",
    "area": "Trabalho",
    "q": "No curso de uma ação trabalhista que se encontra em fase de execução de sentença, a executada, citada para pagar e garantir o juízo, apresentou exceção de pré-executividade almejando a nulidade de todos os atos, uma vez que não havia sido regularmente citada. Após regular trâmite, o juiz julgou procedente a exceção de pré-executividade e anulou todos os atos processuais praticados desde a citação, concedendo ainda prazo para a reclamada contestar a reclamação trabalhista. Sobre a hipótese, assinale a opção que indica o recurso cabível, a ser manejado pelo exequente, contra a decisão da exceção de pré-executividade.",
    "alts": [
      "Apelação.",
      "Recurso Ordinário.",
      "Agravo de Instrumento.",
      "Agravo de Petição."
    ],
    "certa": 3,
    "porque": "Cabe agravo de petição, no prazo de oito dias, das decisões do juiz nas execuções, como a que acolhe exceção de pré-executividade e anula os atos executivos (CLT · Art. 897).",
    "origem": "real",
    "fonte": "FGV · OAB 28º Exame · Questão 77"
  },
  {
    "id": "real-fgv-oab28-q78",
    "leiId": "clt",
    "numero": "507-B",
    "ref": "CLT · Art. 507-B",
    "area": "Trabalho",
    "q": "Uma sociedade empresária consultou você, como advogado(a), para encontrar uma maneira de, periodicamente, firmar com seus empregados uma quitação de direitos, de modo a prevenir conflitos trabalhistas. Diante disso, na qualidade de advogado(a) da empresa, assinale a opção que indica a solução proposta.",
    "alts": [
      "Poderá ser firmado termo de quitação anual de obrigações trabalhistas, perante o sindicato da categoria dos empregados.",
      "Os termos de quitação firmados entre empregados e empregadores nada valem, apenas sendo válidos os acordos judiciais; logo, a empresa nada pode fazer.",
      "Poderá ser firmado termo anual de quitação de obrigações trabalhistas no sindicato profissional ou no sindicato patronal.",
      "Basta firmar termo de quitação anual das obrigações trabalhistas por mútuo consentimento."
    ],
    "certa": 0,
    "porque": "É facultado a empregados e empregadores firmar termo de quitação anual de obrigações trabalhistas perante o sindicato dos empregados da categoria (CLT · Art. 507-B).",
    "origem": "real",
    "fonte": "FGV · OAB 28º Exame · Questão 78"
  },
  {
    "id": "real-fgv-oab28-q79",
    "leiId": "clt",
    "numero": "853",
    "ref": "CLT · Art. 853",
    "area": "Trabalho",
    "q": "Em uma greve ocorrida há dois dias dentro de uma indústria metalúrgica, o dirigente sindical, que é empregado da referida empresa, agrediu fisicamente o diretor com tapas e socos, sendo a agressão gravada pelo sistema de segurança existente no local. O dono da empresa, diante dessa prática, pretende dispensar o empregado por justa causa. Em razão disso, ele procura você, como advogado(a), no dia seguinte aos fatos narrados, para obter sua orientação. De acordo com o disposto na CLT, assinale a opção que apresenta sua recomendação jurídica e a respectiva justificativa.",
    "alts": [
      "Dispensar imediatamente o empregado por justa causa e ajuizar ação de consignação em pagamento dos créditos porventura devidos.",
      "Apresentar notícia-crime e solicitar da autoridade policial autorização para dispensar o empregado por justa causa.",
      "Suspender o empregado e, em até 30 dias, ajuizar inquérito para apuração de falta grave.",
      "Não fazer nada, porque a justa causa teria de ser aplicada no dia dos fatos, ocorrendo então perdão tácito."
    ],
    "certa": 2,
    "porque": "Contra empregado garantido com estabilidade, como o dirigente sindical, o empregador deve suspender o empregado e apresentar reclamação para instauração de inquérito de apuração de falta grave dentro de trinta dias, contados da suspensão (CLT · Art. 853).",
    "origem": "real",
    "fonte": "FGV · OAB 28º Exame · Questão 79"
  },
  {
    "id": "real-fgv-oab28-q80",
    "leiId": "clt",
    "numero": "895",
    "ref": "CLT · Art. 895",
    "area": "Trabalho",
    "q": "Francisco trabalhou em favor de uma empresa em Goiânia/GO. Após ser dispensado, mudou-se para São Paulo e neste Estado ajuizou reclamação trabalhista contra o ex-empregador. Este, após citado em Goiânia/GO, apresentou petição de exceção de incompetência territorial logo no segundo dia. Em razão disso, o juiz suspendeu o processo e conferiu vista ao excepto. Em seguida, proferiu decisão acolhendo a exceção e determinando a remessa dos autos ao juízo distribuidor de Goiânia/GO, local onde os serviços de Francisco foram prestados e que, no entendimento do magistrado, seria o juízo competente para julgar a reclamação trabalhista. Diante da situação retratada e do entendimento consolidado do TST, assinale a afirmativa correta.",
    "alts": [
      "O reclamante nada poderá fazer por se tratar de decisão interlocutória.",
      "Francisco poderá interpor de imediato Recurso Ordinário no prazo de 8 dias.",
      "Sendo as decisões interlocutórias irrecorríveis, Pedro deverá impetrar Mandado de Segurança.",
      "O recurso cabível para tentar reverter a decisão é o Agravo de Petição."
    ],
    "certa": 1,
    "porque": "Cabe recurso ordinário, no prazo de oito dias, das decisões definitivas ou terminativas das Varas e Juízos; a decisão que acolhe a exceção de incompetência territorial e remete os autos a outro juízo é terminativa para o juízo de origem e pode ser atacada de imediato (CLT · Art. 895).",
    "origem": "real",
    "fonte": "FGV · OAB 28º Exame · Questão 80"
  }
];
