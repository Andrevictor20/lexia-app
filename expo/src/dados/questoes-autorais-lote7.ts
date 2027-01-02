// Questões AUTORAIS lote 7 (2027-01-02): 80 criadas para as áreas
// fracas do banco — 16 por grupo: Penal especial (Lei de Drogas e
// Lei de Execução Penal, 8 por lei), Trânsito e Juizados (CTB e
// Lei dos Juizados Especiais, 8 por lei), Educação e Saúde (LDB e
// SUS, 8 por lei), Administrativo (Processo Administrativo 6,
// Improbidade 5 e Licitações 5) e Civil/Processo fraco (LINDB 6,
// Inquilinato 5 e LGPD 5) — no estilo FGV/Cebraspe (caso curto +
// 4 alternativas). Critério: artigo vigente do pacote
// (expo/src/dados/leis.json) lido antes da redação, ainda não
// usado pelas autorais existentes, gabarito sustentado
// literalmente pelo texto do artigo, distrator por troca de
// prazo/sujeito/exceção, certa distribuída entre as 4 posições
// (4 por posição em cada grupo de 16). Rotuladas
// "Autoral Lexia · no estilo FGV/Cebraspe": nunca fingir questão
// de banca. Coordenador integra em questoes.ts (este arquivo não
// é importado ainda de propósito).
import type { Questao } from "./questoes.ts";

export const QUESTOES_AUTORAIS_LOTE7: Questao[] = [
  {
    "id": "autoral-drogas-28-l71",
    "leiId": "drogas",
    "numero": "28",
    "ref": "Lei 11.343/2006 · Art. 28",
    "area": "Penal",
    "q": "Pessoa guarda droga para consumo pessoal, sem autorização, e é reincidente. Segundo a Lei de Drogas, ela será submetida a:",
    "alts": [
      "Advertência sobre os efeitos das drogas, prestação de serviços à comunidade ou medida educativa de comparecimento a programa ou curso educativo; prestação de serviços e medida educativa têm prazo máximo de cinco meses, elevado a dez meses em caso de reincidência.",
      "Detenção de seis meses a um ano, substituível por multa.",
      "Prestação de serviços à comunidade por até dez meses, e até vinte meses se reincidente.",
      "Apenas advertência, vedadas prestação de serviços e medida educativa."
    ],
    "certa": 0,
    "porque": "O art. 28 prevê advertência, prestação de serviços e medida educativa, com prazos máximos de 5 e, na reincidência, 10 meses.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-drogas-33-l72",
    "leiId": "drogas",
    "numero": "33",
    "ref": "Lei 11.343/2006 · Art. 33",
    "area": "Penal",
    "q": "Agente primário, de bons antecedentes, que não se dedica a atividades criminosas nem integra organização criminosa, vende drogas sem autorização. Segundo a Lei de Drogas:",
    "alts": [
      "A pena é de detenção de um a três anos e multa de cem a trezentos dias-multa.",
      "A conduta é punida com reclusão de cinco a quinze anos e pagamento de quinhentos a mil e quinhentos dias-multa, podendo as penas ser reduzidas de um sexto a dois terços por preencher os requisitos legais.",
      "A redução é vedada ao agente primário de bons antecedentes.",
      "A pena é de reclusão de três a dez anos e pagamento de setecentos a mil e duzentos dias-multa."
    ],
    "certa": 1,
    "porque": "O art. 33, caput, comina reclusão de 5 a 15 anos e 500 a 1.500 dias-multa; o § 4º permite redução de 1/6 a 2/3 nas condições descritas.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-drogas-35-l73",
    "leiId": "drogas",
    "numero": "35",
    "ref": "Lei 11.343/2006 · Art. 35",
    "area": "Penal",
    "q": "Duas pessoas se associam, ainda que sem reiteração, para praticar tráfico de drogas; outras se associam para a prática reiterada de financiamento do tráfico. Segundo a Lei de Drogas:",
    "alts": [
      "A associação do caput exige, sempre, prática reiterada dos crimes.",
      "A pena é de reclusão de oito a vinte anos e pagamento de mil e quinhentos a quatro mil dias-multa.",
      "Associarem-se duas ou mais pessoas para praticar, reiteradamente ou não, os crimes dos arts. 33, caput e § 1º, e 34 é punido com reclusão de três a dez anos e pagamento de setecentos a mil e duzentos dias-multa, incorrendo nas mesmas penas quem se associa para a prática reiterada do crime do art. 36.",
      "O tipo exige associação de pelo menos três pessoas."
    ],
    "certa": 2,
    "porque": "O art. 35 pune a associação de duas ou mais pessoas, reiteradamente ou não, e equipara a associação para a prática reiterada do art. 36.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-drogas-36-l74",
    "leiId": "drogas",
    "numero": "36",
    "ref": "Lei 11.343/2006 · Art. 36",
    "area": "Penal",
    "q": "Empresário financia e custeia, de forma habitual, a produção ilícita de drogas por terceiros. Segundo a Lei de Drogas, essa conduta é punida com:",
    "alts": [
      "Reclusão de cinco a quinze anos e pagamento de quinhentos a mil e quinhentos dias-multa.",
      "Reclusão de três a dez anos e pagamento de setecentos a mil e duzentos dias-multa.",
      "Detenção de seis meses a dois anos e multa.",
      "Reclusão de oito a vinte anos e pagamento de mil e quinhentos a quatro mil dias-multa."
    ],
    "certa": 3,
    "porque": "O art. 36 comina ao financiamento ou custeio reclusão de 8 a 20 anos e 1.500 a 4.000 dias-multa.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-drogas-37-l75",
    "leiId": "drogas",
    "numero": "37",
    "ref": "Lei 11.343/2006 · Art. 37",
    "area": "Penal",
    "q": "Pessoa colabora, como informante, com associação destinada ao tráfico ilícito de drogas. Segundo a Lei de Drogas, ela incorre em:",
    "alts": [
      "Reclusão de dois a seis anos e pagamento de trezentos a setecentos dias-multa.",
      "Reclusão de cinco a quinze anos e pagamento de quinhentos a mil e quinhentos dias-multa.",
      "Isenção de pena, por não praticar diretamente o tráfico.",
      "Reclusão de oito a vinte anos e pagamento de mil e quinhentos a quatro mil dias-multa."
    ],
    "certa": 0,
    "porque": "O art. 37 pune colaborar como informante com reclusão de 2 a 6 anos e 300 a 700 dias-multa.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-drogas-40-l76",
    "leiId": "drogas",
    "numero": "40",
    "ref": "Lei 11.343/2006 · Art. 40",
    "area": "Penal",
    "q": "Traficante pratica o crime nas imediações de estabelecimento de ensino, visando atingir adolescentes. Segundo a Lei de Drogas:",
    "alts": [
      "As penas são aplicadas em dobro em qualquer dessas hipóteses.",
      "As penas dos arts. 33 a 37 são aumentadas de um sexto a dois terços, pois a lei prevê essa causa de aumento tanto para infração nas dependências ou imediações de estabelecimentos de ensino quanto para prática que envolva ou vise atingir criança ou adolescente.",
      "As penas são reduzidas de um terço a dois terços.",
      "O aumento só se aplica quando evidenciada a transnacionalidade do delito."
    ],
    "certa": 1,
    "porque": "O art. 40 prevê aumento de 1/6 a 2/3, inclusive nas imediações de estabelecimento de ensino e quando a prática visa atingir criança ou adolescente.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-drogas-41-l77",
    "leiId": "drogas",
    "numero": "41",
    "ref": "Lei 11.343/2006 · Art. 41",
    "area": "Penal",
    "q": "Indiciado colabora voluntariamente com a investigação e o processo, identificando os demais coautores e recuperando parcialmente o produto do crime de tráfico. Segundo a Lei de Drogas, em caso de condenação, ele:",
    "alts": [
      "Será isento de pena automaticamente.",
      "Terá a pena reduzida de um sexto a metade.",
      "Terá a pena reduzida de um terço a dois terços.",
      "Basta confessar a própria conduta, sem identificar coautores nem recuperar o produto, para obter a redução."
    ],
    "certa": 2,
    "porque": "O art. 41 prevê redução de 1/3 a 2/3 pela colaboração voluntária na identificação dos demais coautores ou partícipes e na recuperação total ou parcial do produto.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-drogas-44-l78",
    "leiId": "drogas",
    "numero": "44",
    "ref": "Lei 11.343/2006 · Art. 44",
    "area": "Penal",
    "q": "Condenado por tráfico pede fiança, conversão da pena em restritiva de direitos e livramento condicional após cumprir metade da pena, sendo reincidente específico. Segundo a Lei de Drogas:",
    "alts": [
      "Cabe fiança e conversão em restritiva de direitos ao primário.",
      "O livramento condicional ocorre após metade da pena, inclusive para o reincidente específico.",
      "São cabíveis sursis, graça e indulto, vedada apenas a anistia.",
      "O crime é inafiançável e insuscetível de sursis, graça, indulto, anistia e liberdade provisória, vedada a conversão em restritiva de direitos; o livramento condicional só ocorre após dois terços da pena e é vedado ao reincidente específico."
    ],
    "certa": 3,
    "porque": "O art. 44 veda fiança, sursis, graça, indulto, anistia, liberdade provisória e conversão, e exige 2/3 para o livramento, vedado ao reincidente específico.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-execucao-penal-41-l79",
    "leiId": "execucao-penal",
    "numero": "41",
    "ref": "Lei 7.210/1984 · Art. 41",
    "area": "Penal",
    "q": "Preso pede entrevista pessoal e reservada com o advogado, visita de parentes em dias determinados, chamamento nominal e atestado anual de pena a cumprir. Segundo a Lei de Execução Penal:",
    "alts": [
      "Todos são direitos do preso, ao lado de alimentação suficiente, vestuário, trabalho remunerado, previdência social, pecúlio e assistência material, à saúde, jurídica, educacional, social e religiosa; proporcionalidade de tempo, visita e contato com o mundo exterior podem ser suspensos ou restringidos por ato motivado do juiz da execução.",
      "O preso só tem direito a alimentação e vestuário.",
      "A entrevista com o advogado deve ser sempre monitorada pela administração.",
      "O atestado de pena a cumprir é emitido mensalmente pelo diretor do estabelecimento."
    ],
    "certa": 0,
    "porque": "O art. 41 lista os direitos do preso, incluídos entrevista reservada, visita, chamamento nominal e atestado anual; o § 1º permite suspender ou restringir os incisos V, X e XV por ato motivado.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-execucao-penal-50-l710",
    "leiId": "execucao-penal",
    "numero": "50",
    "ref": "Lei 7.210/1984 · Art. 50",
    "area": "Penal",
    "q": "Condenado a pena privativa de liberdade foge, é flagrado com aparelho telefônico que permite comunicação externa e recusa o procedimento de identificação do perfil genético. Segundo a Lei de Execução Penal:",
    "alts": [
      "Possuir aparelho telefônico é apenas falta média.",
      "Ele comete falta grave nas três condutas, e o disposto sobre falta grave se aplica, no que couber, também ao preso provisório.",
      "A falta grave só se aplica ao condenado definitivo, nunca ao preso provisório.",
      "Recusar a identificação do perfil genético é direito do preso e não configura falta."
    ],
    "certa": 1,
    "porque": "O art. 50 considera falta grave fugir, possuir ou utilizar aparelho telefônico e recusar a identificação do perfil genético, aplicando-se ao preso provisório no que couber.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-execucao-penal-52-l711",
    "leiId": "execucao-penal",
    "numero": "52",
    "ref": "Lei 7.210/1984 · Art. 52",
    "area": "Penal",
    "q": "Preso pratica fato previsto como crime doloso que ocasiona subversão da ordem interna e é incluído no regime disciplinar diferenciado. Segundo a Lei de Execução Penal, esse regime tem:",
    "alts": [
      "Duração máxima de um ano, vedada repetição por nova falta grave.",
      "Visitas semanais livres, com contato físico permitido.",
      "Duração máxima de até dois anos, recolhimento em cela individual, visitas quinzenais de duas pessoas por vez por duas horas, sem contato físico, e saída da cela por duas horas diárias para banho de sol, em grupos de até quatro presos sem contato com presos do mesmo grupo criminoso.",
      "Cela coletiva e proibição de banho de sol durante todo o regime."
    ],
    "certa": 2,
    "porque": "O art. 52 fixa duração máxima de 2 anos, cela individual, visitas quinzenais controladas e banho de sol diário de 2 horas.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-execucao-penal-66-l712",
    "leiId": "execucao-penal",
    "numero": "66",
    "ref": "Lei 7.210/1984 · Art. 66",
    "area": "Penal",
    "q": "Surge lei posterior mais favorável a condenado, que também pede progressão de regime, remição e saída temporária, enquanto estabelecimento penal funciona em condições inadequadas. Segundo a Lei de Execução Penal, compete ao juiz da execução:",
    "alts": [
      "Inspecionar os estabelecimentos apenas uma vez por ano.",
      "Deixar a progressão de regime exclusivamente ao diretor do estabelecimento.",
      "Aplicar a lei posterior favorável somente por decisão do tribunal que proferiu a sentença.",
      "Aplicar a lei posterior que favorecer o condenado, decidir sobre progressão ou regressão, detração e remição e livramento condicional, autorizar saídas temporárias, inspecionar mensalmente os estabelecimentos penais e interditar, no todo ou em parte, o que funcionar em condições inadequadas."
    ],
    "certa": 3,
    "porque": "O art. 66 atribui ao juiz da execução aplicar lei posterior favorável, decidir progressão, remição e livramento, autorizar saídas temporárias, inspecionar mensalmente e interditar estabelecimento inadequado.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-execucao-penal-112-l713",
    "leiId": "execucao-penal",
    "numero": "112",
    "ref": "Lei 7.210/1984 · Art. 112",
    "area": "Penal",
    "q": "Apenado primário, condenado por crime cometido com violência ou grave ameaça fora das exceções legais, pede progressão de regime. Segundo a Lei de Execução Penal:",
    "alts": [
      "Ele deve cumprir ao menos vinte e cinco por cento da pena e ostentar boa conduta carcerária, comprovada pelo diretor do estabelecimento e pelos resultados do exame criminológico; a decisão do juiz será motivada e precedida de manifestação do Ministério Público e do defensor.",
      "Basta cumprir um sexto da pena, sem exigência de boa conduta.",
      "Deve cumprir ao menos quarenta por cento da pena, dispensado o exame criminológico.",
      "A progressão é automática ao atingir o percentual, sem decisão motivada nem oitiva do Ministério Público e do defensor."
    ],
    "certa": 0,
    "porque": "O art. 112, I, exige 25% para o primário condenado por crime com violência ou grave ameaça, além de boa conduta e exame criminológico, com decisão motivada.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-execucao-penal-122-l714",
    "leiId": "execucao-penal",
    "numero": "122",
    "ref": "Lei 7.210/1984 · Art. 122",
    "area": "Penal",
    "q": "Condenado em regime semiaberto pede saída temporária para frequentar curso superior na comarca do juízo da execução; outro, condenado por crime hediondo, pede o mesmo benefício. Segundo a Lei de Execução Penal:",
    "alts": [
      "A saída temporária também é cabível para visita à família em datas comemorativas, como hipótese vigente.",
      "A saída temporária, sem vigilância direta, pode ser autorizada para frequência a curso supletivo profissionalizante ou de instrução de ensino médio ou superior, pelo tempo necessário às atividades discentes e com possível monitoração eletrônica; não tem esse direito o condenado por crime hediondo ou com violência ou grave ameaça contra pessoa.",
      "A vigilância direta é obrigatória em toda saída temporária.",
      "O condenado por crime hediondo tem direito à saída temporária nas mesmas condições."
    ],
    "certa": 1,
    "porque": "O art. 122 mantém a saída temporária para curso profissionalizante ou de ensino médio ou superior e a veda ao condenado por crime hediondo ou com violência ou grave ameaça.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-execucao-penal-126-l715",
    "leiId": "execucao-penal",
    "numero": "126",
    "ref": "Lei 7.210/1984 · Art. 126",
    "area": "Penal",
    "q": "Condenado em regime fechado trabalha e estuda, conclui o ensino médio durante a pena e depois sofre acidente que o impede de prosseguir. Segundo a Lei de Execução Penal:",
    "alts": [
      "A remição por estudo é de um dia a cada oito horas, ainda que em um único dia.",
      "A remição por trabalho é de um dia a cada dois dias trabalhados.",
      "Ele pode remir um dia de pena a cada doze horas de frequência escolar, divididas no mínimo em três dias, e um dia a cada três dias de trabalho; o tempo de estudo é acrescido de um terço pela conclusão do ensino médio certificada, o acidentado continua a beneficiar-se da remição e esta é declarada pelo juiz, ouvidos Ministério Público e defesa.",
      "O acidente que impede o trabalho ou o estudo faz cessar o benefício da remição."
    ],
    "certa": 2,
    "porque": "O art. 126 prevê 1 dia a cada 12 horas de estudo divididas em no mínimo 3 dias, 1 dia a cada 3 de trabalho, acréscimo de 1/3 pela conclusão e manutenção do benefício ao acidentado.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-execucao-penal-131-l716",
    "leiId": "execucao-penal",
    "numero": "131",
    "ref": "Lei 7.210/1984 · Art. 131",
    "area": "Penal",
    "q": "Condenado reúne os requisitos do Código Penal para o livramento condicional. Segundo a Lei de Execução Penal, o benefício:",
    "alts": [
      "É concedido pelo diretor do estabelecimento penal.",
      "Dispensa a oitiva do Ministério Público e do Conselho Penitenciário.",
      "Só pode ser concedido pelo juiz que proferiu a sentença condenatória.",
      "Poderá ser concedido pelo juiz da execução, presentes os requisitos do art. 83 do Código Penal, ouvidos o Ministério Público e o Conselho Penitenciário."
    ],
    "certa": 3,
    "porque": "O art. 131 atribui a concessão do livramento condicional ao juiz da execução, ouvidos Ministério Público e Conselho Penitenciário.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-ctb-168-l71",
    "leiId": "ctb",
    "numero": "168",
    "ref": "CTB · Art. 168",
    "area": "Administrativo",
    "q": "Condutor transporta criança em veículo automotor sem observar as normas de segurança especiais do Código de Trânsito Brasileiro. Essa conduta constitui:",
    "alts": [
      "Infração gravíssima, punida com multa, com retenção do veículo até que a irregularidade seja sanada.",
      "Infração grave, punida apenas com multa.",
      "Infração gravíssima, com remoção definitiva do veículo.",
      "Infração leve, punida com advertência."
    ],
    "certa": 0,
    "porque": "O art. 168 classifica o transporte de crianças sem as normas de segurança como infração gravíssima, com multa e retenção até sanar a irregularidade.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-ctb-175-l72",
    "leiId": "ctb",
    "numero": "175",
    "ref": "CTB · Art. 175",
    "area": "Administrativo",
    "q": "Condutor faz arrancada brusca e derrapagem com deslizamento de pneus para exibir manobra perigosa, reincidindo doze meses depois. Segundo o Código de Trânsito Brasileiro:",
    "alts": [
      "É infração gravíssima com multa de cinco vezes, sem suspensão do direito de dirigir.",
      "É infração gravíssima, com multa de dez vezes, suspensão do direito de dirigir e apreensão do veículo, recolhimento do documento de habilitação e remoção do veículo, aplicando-se a multa em dobro na reincidência no período de doze meses.",
      "É infração grave, punida apenas com multa.",
      "Na reincidência em vinte e quatro meses, a multa é aplicada em triplo."
    ],
    "certa": 1,
    "porque": "O art. 175 prevê infração gravíssima, multa de dez vezes, suspensão, apreensão, recolhimento do documento e remoção, com multa em dobro na reincidência em 12 meses.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-ctb-176-l73",
    "leiId": "ctb",
    "numero": "176",
    "ref": "CTB · Art. 176",
    "area": "Administrativo",
    "q": "Condutor envolvido em sinistro com vítima, podendo fazê-lo, deixa de prestar socorro, de preservar o local e de se identificar ao policial. Segundo o Código de Trânsito Brasileiro:",
    "alts": [
      "Comete infração gravíssima com multa de dez vezes e apreensão do veículo.",
      "Só há infração se ele tiver causado o sinistro.",
      "Comete infração gravíssima, punida com multa de cinco vezes e suspensão do direito de dirigir, com recolhimento do documento de habilitação.",
      "Comete infração média, punida apenas com multa."
    ],
    "certa": 2,
    "porque": "O art. 176 classifica deixar de socorrer, preservar o local ou identificar-se como infração gravíssima, com multa de cinco vezes e suspensão.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-ctb-230-l74",
    "leiId": "ctb",
    "numero": "230",
    "ref": "CTB · Art. 230",
    "area": "Administrativo",
    "q": "Condutor dirige veículo não registrado e não licenciado, com placa sem condições de legibilidade e visibilidade. Segundo o Código de Trânsito Brasileiro:",
    "alts": [
      "Comete infração grave, punida com multa e retenção para regularização.",
      "Comete infração média, punida apenas com multa.",
      "Comete infração gravíssima, mas sem apreensão nem remoção do veículo.",
      "Comete infração gravíssima, punida com multa e apreensão do veículo, com remoção do veículo."
    ],
    "certa": 3,
    "porque": "O art. 230, V e VI, classifica conduzir veículo não registrado e licenciado ou com placa ilegível como infração gravíssima, com multa, apreensão e remoção.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-ctb-244-l75",
    "leiId": "ctb",
    "numero": "244",
    "ref": "CTB · Art. 244",
    "area": "Administrativo",
    "q": "Motociclista transporta passageiro sem capacete e criança de nove anos. Segundo o Código de Trânsito Brasileiro:",
    "alts": [
      "Comete infração gravíssima, punida com multa e suspensão do direito de dirigir, com retenção do veículo até regularização e recolhimento do documento de habilitação, pois é vedado transportar criança menor de dez anos ou sem condições de cuidar da própria segurança.",
      "A vedação alcança apenas criança menor de sete anos.",
      "É infração grave, punida apenas com multa.",
      "É infração média, como transportar passageiro com capacete sem viseira."
    ],
    "certa": 0,
    "porque": "O art. 244, II e V, classifica passageiro sem capacete e transporte de criança menor de 10 anos como infração gravíssima, com multa, suspensão, retenção e recolhimento do documento.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-ctb-306-l76",
    "leiId": "ctb",
    "numero": "306",
    "ref": "CTB · Art. 306",
    "area": "Administrativo",
    "q": "Condutor é flagrado com concentração de 0,3 miligrama de álcool por litro de ar alveolar e sinais de alteração da capacidade psicomotora. Segundo o Código de Trânsito Brasileiro:",
    "alts": [
      "O crime só se constata por teste de alcoolemia, vedados vídeo e prova testemunhal.",
      "Conduzir com capacidade psicomotora alterada por álcool ou outra substância psicoativa que determine dependência é crime punido com detenção de seis meses a três anos, multa e suspensão ou proibição de obter permissão ou habilitação; a conduta se constata por concentração igual ou superior a seis decigramas por litro de sangue ou 0,3 miligrama por litro de ar alveolar, ou por sinais de alteração, admitidos vários meios de prova com contraprova.",
      "A pena é de reclusão de um a quatro anos, sem multa.",
      "Qualquer traço de álcool, mesmo sem alteração da capacidade psicomotora nem concentração mínima, configura o crime."
    ],
    "certa": 1,
    "porque": "O art. 306 pune a condução com capacidade psicomotora alterada e admite constatação por concentração mínima ou sinais, com vários meios de prova.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-ctb-308-l77",
    "leiId": "ctb",
    "numero": "308",
    "ref": "CTB · Art. 308",
    "area": "Administrativo",
    "q": "Motorista participa, em via pública e sem autorização, de corrida automobilística gerando risco, e dela resulta morte, sem que ele quisesse o resultado nem assumisse o risco. Segundo o Código de Trânsito Brasileiro:",
    "alts": [
      "Resultando morte, a pena permanece de detenção de seis meses a três anos.",
      "O crime do caput só se configura se houver lesão corporal ou morte.",
      "A participação não autorizada em corrida, disputa, competição ou exibição de perícia gerando risco é punida com detenção de seis meses a três anos, multa e suspensão ou proibição de dirigir; resultando morte sem dolo nem assunção do risco, a pena privativa é de reclusão de cinco a dez anos, sem prejuízo das demais penas.",
      "Mesmo autorizada pela autoridade competente, a corrida em via pública configura o crime."
    ],
    "certa": 2,
    "porque": "O art. 308 pune a corrida ou exibição não autorizada gerando risco e prevê reclusão de 5 a 10 anos se resultar morte culposa.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-ctb-309-l78",
    "leiId": "ctb",
    "numero": "309",
    "ref": "CTB · Art. 309",
    "area": "Administrativo",
    "q": "Pessoa dirige veículo automotor em via pública sem permissão para dirigir ou habilitação, gerando perigo de dano. Segundo o Código de Trânsito Brasileiro:",
    "alts": [
      "O crime se configura ainda que não gere perigo de dano.",
      "A pena é de reclusão de um a três anos e multa.",
      "Além da detenção, é obrigatória a suspensão do direito de dirigir como pena cumulativa.",
      "Comete crime punido com detenção de seis meses a um ano, ou multa, alcançando também quem dirige com o direito de dirigir cassado, desde que gere perigo de dano."
    ],
    "certa": 3,
    "porque": "O art. 309 exige dirigir em via pública sem permissão ou habilitação, ou com direito cassado, gerando perigo de dano, com detenção de 6 meses a 1 ano ou multa.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-juizados-3-l79",
    "leiId": "juizados",
    "numero": "3",
    "ref": "Lei 9.099/1995 · Art. 3º",
    "area": "Processo",
    "q": "Pessoa propõe no Juizado Especial Cível causa de trinta e cinco salários mínimos e ação de despejo para uso próprio, mas também causa de natureza alimentar. Segundo a Lei dos Juizados Especiais:",
    "alts": [
      "O Juizado tem competência para causas cíveis de menor complexidade de até quarenta salários mínimos, despejo para uso próprio e possessórias sobre imóveis até esse limite, ficando excluídas as causas alimentares, falimentares, fiscais, de interesse da Fazenda Pública, de acidentes de trabalho, de resíduos e de estado e capacidade das pessoas; optar pelo procedimento importa renúncia ao crédito excedente, excetuada a conciliação.",
      "A competência cível é limitada a vinte salários mínimos.",
      "Causas de natureza alimentar estão incluídas na competência do Juizado.",
      "A opção pelo procedimento importa renúncia ao excedente mesmo na hipótese de conciliação."
    ],
    "certa": 0,
    "porque": "O art. 3º fixa o limite de 40 salários mínimos, inclui despejo para uso próprio, exclui causas alimentares e prevê renúncia ao excedente exceto na conciliação.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-juizados-9-l710",
    "leiId": "juizados",
    "numero": "9",
    "ref": "Lei 9.099/1995 · Art. 9º",
    "area": "Processo",
    "q": "Em causa de quinze salários mínimos no Juizado Especial, a parte comparece sem advogado e o réu pessoa jurídica manda preposto sem vínculo empregatício. Segundo a Lei dos Juizados Especiais:",
    "alts": [
      "A assistência por advogado é obrigatória em qualquer valor.",
      "Nas causas de até vinte salários mínimos as partes comparecem pessoalmente, podendo ser assistidas por advogado, sendo a assistência obrigatória nas de valor superior; o mandato ao advogado pode ser verbal, salvo poderes especiais, e a pessoa jurídica pode ser representada por preposto credenciado, com carta de preposição com poderes para transigir, sem necessidade de vínculo empregatício.",
      "O preposto deve, necessariamente, ter vínculo empregatício com a pessoa jurídica.",
      "O mandato ao advogado é sempre escrito, inclusive sem poderes especiais."
    ],
    "certa": 1,
    "porque": "O art. 9º torna facultativa a assistência até 20 salários mínimos, admite mandato verbal salvo poderes especiais e preposto sem vínculo empregatício.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-juizados-20-l711",
    "leiId": "juizados",
    "numero": "20",
    "ref": "Lei 9.099/1995 · Art. 20",
    "area": "Processo",
    "q": "Demandado não comparece à sessão de conciliação nem à audiência de instrução e julgamento no Juizado Especial Cível. Segundo a Lei dos Juizados Especiais:",
    "alts": [
      "O processo é extinto sem julgamento do mérito.",
      "Os fatos são tidos por verdadeiros de forma absoluta, ainda que o juiz se convença do contrário.",
      "Reputam-se verdadeiros os fatos alegados no pedido inicial, salvo se o contrário resultar da convicção do juiz.",
      "A consequência só se aplica à audiência de instrução e julgamento, não à sessão de conciliação."
    ],
    "certa": 2,
    "porque": "O art. 20 prevê a presunção de veracidade dos fatos do pedido inicial diante do não comparecimento, salvo convicção contrária do juiz.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-juizados-38-l712",
    "leiId": "juizados",
    "numero": "38",
    "ref": "Lei 9.099/1995 · Art. 38",
    "area": "Processo",
    "q": "Juiz do Juizado Especial profere sentença sem relatório e cogita condenar em quantia ilíquida, embora o pedido seja genérico. Segundo a Lei dos Juizados Especiais:",
    "alts": [
      "O relatório é elemento obrigatório da sentença do Juizado.",
      "A sentença condenatória por quantia ilíquida é admitida quando o pedido é genérico.",
      "A sentença dispensa mencionar os elementos de convicção do juiz.",
      "A sentença mencionará os elementos de convicção do juiz, com breve resumo dos fatos relevantes ocorridos em audiência, dispensado o relatório, e não se admitirá sentença condenatória por quantia ilíquida, ainda que genérico o pedido."
    ],
    "certa": 3,
    "porque": "O art. 38 dispensa o relatório, exige elementos de convicção e breve resumo dos fatos e veda condenação ilíquida.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-juizados-41-l713",
    "leiId": "juizados",
    "numero": "41",
    "ref": "Lei 9.099/1995 · Art. 41",
    "area": "Processo",
    "q": "Parte vencida quer recorrer de sentença do Juizado Especial Cível; outra quer recorrer de sentença homologatória de conciliação. Segundo a Lei dos Juizados Especiais:",
    "alts": [
      "Da sentença cabe recurso para o próprio Juizado, excetuada a homologatória de conciliação ou laudo arbitral; o recurso é julgado por turma de três juízes togados em exercício no primeiro grau e as partes serão obrigatoriamente representadas por advogado.",
      "O recurso é apelação dirigida ao tribunal de justiça.",
      "A sentença homologatória de conciliação também admite o recurso ao próprio Juizado.",
      "No recurso, a representação por advogado é facultativa."
    ],
    "certa": 0,
    "porque": "O art. 41 prevê recurso ao próprio Juizado, exceto de homologatória de conciliação ou laudo arbitral, julgado por três juízes togados, com advogado obrigatório.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-juizados-61-l714",
    "leiId": "juizados",
    "numero": "61",
    "ref": "Lei 9.099/1995 · Art. 61",
    "area": "Processo",
    "q": "Crime tem pena máxima de dois anos cumulada com multa, e há também uma contravenção penal. Segundo a Lei dos Juizados Especiais:",
    "alts": [
      "Menor potencial ofensivo é definido pela pena mínima não superior a dois anos.",
      "Ambos são infrações penais de menor potencial ofensivo, pois assim se consideram as contravenções penais e os crimes a que a lei comine pena máxima não superior a dois anos, cumulada ou não com multa.",
      "Só são de menor potencial ofensivo os crimes com pena máxima de até um ano.",
      "A cumulação com multa exclui o crime do conceito."
    ],
    "certa": 1,
    "porque": "O art. 61 define menor potencial ofensivo pelas contravenções e crimes com pena máxima não superior a 2 anos, cumulada ou não com multa.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-juizados-76-l715",
    "leiId": "juizados",
    "numero": "76",
    "ref": "Lei 9.099/1995 · Art. 76",
    "area": "Processo",
    "q": "Ministério Público propõe transação penal a autor de infração que já foi beneficiado pelo mesmo instituto há três anos. Segundo a Lei dos Juizados Especiais:",
    "alts": [
      "A pena aplicada na transação importa reincidência e consta de certidão de antecedentes para todos os fins.",
      "O benefício anterior só impede nova proposta se ocorrido nos últimos dois anos.",
      "Havendo representação ou crime de ação penal pública incondicionada, não sendo caso de arquivamento, o Ministério Público pode propor aplicação imediata de pena restritiva de direitos ou multa, mas a proposta não se admite se o agente foi beneficiado anteriormente, no prazo de cinco anos, por pena restritiva ou multa nos termos do artigo; aceita e acolhida, a pena não importa reincidência nem consta de certidão de antecedentes, salvo para impedir novo benefício em cinco anos, e não tem efeitos civis.",
      "A proposta de transação é feita pelo juiz, de ofício, sem participação do Ministério Público."
    ],
    "certa": 2,
    "porque": "O art. 76 prevê a proposta do Ministério Público, veda novo benefício em 5 anos e afasta reincidência, registro em certidão e efeitos civis.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-juizados-89-l716",
    "leiId": "juizados",
    "numero": "89",
    "ref": "Lei 9.099/1995 · Art. 89",
    "area": "Processo",
    "q": "Acusado por crime com pena mínima de um ano, não processado nem condenado por outro crime, recebe proposta de suspensão condicional do processo ao ser denunciado. Segundo a Lei dos Juizados Especiais:",
    "alts": [
      "O critério é a pena máxima igual ou inferior a um ano.",
      "A suspensão do processo é de um a dois anos.",
      "Durante a suspensão, a prescrição continua a correr normalmente.",
      "O Ministério Público, ao oferecer a denúncia, pode propor a suspensão do processo por dois a quatro anos, presentes os requisitos da suspensão condicional da pena, sob condições como reparação do dano, proibição de frequentar lugares e de ausentar-se da comarca sem autorização e comparecimento mensal a juízo; expirado o prazo sem revogação, declara-se extinta a punibilidade e não corre prescrição durante a suspensão."
    ],
    "certa": 3,
    "porque": "O art. 89 admite suspensão de 2 a 4 anos para crimes com pena mínima igual ou inferior a 1 ano, com condições, extinção da punibilidade ao final e prescrição suspensa.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-ldb-10-l71",
    "leiId": "ldb",
    "numero": "10",
    "ref": "LDB · Art. 10",
    "area": "Social",
    "q": "Estado deve assegurar ensino fundamental, oferecer ensino médio e organizar transporte escolar da rede estadual; o Distrito Federal discute suas competências. Segundo a LDB:",
    "alts": [
      "Os Estados devem assegurar o ensino fundamental e oferecer, com prioridade, o ensino médio a todos que o demandarem, assumir o transporte escolar dos alunos da rede estadual, permitindo aos professores o uso de assentos vagos em trechos autorizados, e ao Distrito Federal aplicam-se as competências referentes aos Estados e aos Municípios.",
      "O ensino médio prioritário é incumbência exclusiva dos Municípios.",
      "O transporte escolar da rede estadual é incumbência exclusiva dos Municípios.",
      "Ao Distrito Federal aplicam-se apenas as competências dos Estados."
    ],
    "certa": 0,
    "porque": "O art. 10 atribui aos Estados ensino fundamental, oferta prioritária do médio e transporte da rede estadual, aplicando ao Distrito Federal competências de Estados e Municípios.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-ldb-13-l72",
    "leiId": "ldb",
    "numero": "13",
    "ref": "LDB · Art. 13",
    "area": "Social",
    "q": "Docente é chamado a participar da proposta pedagógica, elaborar plano de trabalho e criar estratégias para alunos de menor rendimento. Segundo a LDB, os docentes incumbem-se de:",
    "alts": [
      "Apenas ministrar aulas, sem participar da proposta pedagógica.",
      "Participar da elaboração da proposta pedagógica, elaborar e cumprir plano de trabalho segundo essa proposta, zelar pela aprendizagem, estabelecer estratégias de recuperação para alunos de menor rendimento, ministrar dias letivos e horas-aula e participar do planejamento, da avaliação e do desenvolvimento profissional, colaborando com a articulação da escola com famílias e comunidade.",
      "Não estabelecer estratégias de recuperação, tarefa exclusiva da direção.",
      "Não colaborar com famílias e comunidade, por ser atribuição administrativa."
    ],
    "certa": 1,
    "porque": "O art. 13 lista as incumbências docentes, da proposta pedagógica e plano de trabalho à recuperação de alunos e articulação com famílias e comunidade.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-ldb-22-l73",
    "leiId": "ldb",
    "numero": "22",
    "ref": "LDB · Art. 22",
    "area": "Social",
    "q": "Escola define as finalidades da educação básica e trata alfabetização plena e formação de leitores como objetivos precípuos. Segundo a LDB:",
    "alts": [
      "A educação básica tem por finalidade exclusiva preparar para exames de ingresso no ensino superior.",
      "Alfabetização plena e formação de leitores são objetivos facultativos e secundários.",
      "A educação básica tem por finalidades desenvolver o educando, assegurar-lhe a formação comum indispensável ao exercício da cidadania e fornecer-lhe meios para progredir no trabalho e em estudos posteriores, sendo objetivos precípuos a alfabetização plena e a formação de leitores.",
      "A formação para a cidadania está fora das finalidades da educação básica."
    ],
    "certa": 2,
    "porque": "O art. 22 define as finalidades da educação básica e elege alfabetização plena e formação de leitores como objetivos precípuos.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-ldb-29-l74",
    "leiId": "ldb",
    "numero": "29",
    "ref": "LDB · Art. 29",
    "area": "Social",
    "q": "Creche atende criança de cinco anos e afirma que a educação infantil substitui a família e cuida só do aspecto intelectual. Segundo a LDB:",
    "alts": [
      "A educação infantil alcança a criança de até seis anos como primeira etapa do ensino fundamental.",
      "A educação infantil substitui a ação da família e da comunidade.",
      "A finalidade é apenas o desenvolvimento intelectual da criança.",
      "A educação infantil, primeira etapa da educação básica, tem como finalidade o desenvolvimento integral da criança de até cinco anos, nos aspectos físico, psicológico, intelectual e social, complementando a ação da família e da comunidade."
    ],
    "certa": 3,
    "porque": "O art. 29 define a educação infantil como primeira etapa da educação básica, para criança de até 5 anos, com desenvolvimento integral e complementação da família e da comunidade.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-ldb-34-l75",
    "leiId": "ldb",
    "numero": "34",
    "ref": "LDB · Art. 34",
    "area": "Social",
    "q": "Escola de ensino fundamental organiza jornada de quatro horas em sala de aula e discute tempo integral e ensino noturno. Segundo a LDB:",
    "alts": [
      "A jornada escolar no ensino fundamental incluirá pelo menos quatro horas de trabalho efetivo em sala de aula, sendo progressivamente ampliado o período de permanência, ressalvados o ensino noturno e as formas alternativas autorizadas, e o ensino fundamental será ministrado progressivamente em tempo integral, a critério dos sistemas de ensino.",
      "A jornada mínima é de seis horas de trabalho efetivo em sala de aula para todos.",
      "O tempo integral é obrigatório de imediato, sem critério dos sistemas de ensino.",
      "O ensino noturno não admite ressalva à jornada mínima."
    ],
    "certa": 0,
    "porque": "O art. 34 fixa pelo menos 4 horas de trabalho efetivo, ressalva ensino noturno e alternativas e prevê tempo integral progressivo a critério dos sistemas.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-ldb-35-l76",
    "leiId": "ldb",
    "numero": "35",
    "ref": "LDB · Art. 35",
    "area": "Social",
    "q": "Rede estrutura o ensino médio com duração de três anos voltado também a trabalho, cidadania, ética e pensamento crítico. Segundo a LDB:",
    "alts": [
      "A duração mínima do ensino médio é de dois anos.",
      "O ensino médio, etapa final da educação básica, com duração mínima de três anos, tem por finalidades consolidar e aprofundar conhecimentos do fundamental, preparar basicamente para o trabalho e a cidadania, aprimorar o educando como pessoa humana, com formação ética, autonomia intelectual e pensamento crítico, e compreender os fundamentos científico-tecnológicos dos processos produtivos, relacionando teoria e prática.",
      "O ensino médio tem por finalidade exclusiva a preparação para o trabalho.",
      "O ensino médio é a etapa inicial da educação básica."
    ],
    "certa": 1,
    "porque": "O art. 35 define o ensino médio como etapa final da educação básica, com duração mínima de 3 anos e as finalidades descritas.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-ldb-43-l77",
    "leiId": "ldb",
    "numero": "43",
    "ref": "LDB · Art. 43",
    "area": "Social",
    "q": "Universidade mantém pesquisa, extensão aberta à população e ações de universalização da educação básica. Segundo a LDB, a educação superior tem por finalidade:",
    "alts": [
      "Promover extensão fechada, restrita aos seus alunos e professores.",
      "Apenas formar diplomados, vedadas pesquisa e extensão.",
      "Estimular a criação cultural, o espírito científico e o pensamento reflexivo, formar diplomados aptos à inserção profissional e à participação no desenvolvimento da sociedade, incentivar pesquisa e investigação científica, divulgar conhecimentos, promover extensão aberta à população e atuar em favor da universalização e do aprimoramento da educação básica.",
      "Não atuar em favor da educação básica, por ser nível distinto."
    ],
    "certa": 2,
    "porque": "O art. 43 enumera as finalidades da educação superior, incluídas pesquisa, extensão aberta à população e aprimoramento da educação básica.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-ldb-53-l78",
    "leiId": "ldb",
    "numero": "53",
    "ref": "LDB · Art. 53",
    "area": "Social",
    "q": "Universidade quer criar curso em sua sede, fixar currículo e vagas e decidir sobre contratação de professores. Segundo a LDB, no exercício de sua autonomia, ela pode:",
    "alts": [
      "Fixar número ilimitado de vagas, sem considerar a capacidade institucional.",
      "Fixar currículos sem observar diretrizes gerais pertinentes.",
      "Decidir sobre contratação de professores sem limite dos recursos orçamentários disponíveis.",
      "Criar, organizar e extinguir, em sua sede, cursos e programas de educação superior obedecendo às normas gerais da União e do respectivo sistema, fixar currículos observadas as diretrizes gerais, fixar vagas conforme a capacidade institucional e as exigências do meio, conferir graus e diplomas e, por seus colegiados de ensino e pesquisa, decidir dentro dos recursos orçamentários sobre contratação e dispensa de professores e planos de carreira docente."
    ],
    "certa": 3,
    "porque": "O art. 53 assegura autonomia universitária para cursos, currículos, vagas e títulos, com colegiados decidindo sobre professores dentro do orçamento.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-sus-15-l79",
    "leiId": "sus",
    "numero": "15",
    "ref": "SUS · Art. 15",
    "area": "Social",
    "q": "Em calamidade pública, autoridade de saúde precisa requisitar bens e serviços de particulares, e os entes discutem plano de saúde e normas para serviços privados. Segundo a Lei do SUS:",
    "alts": [
      "União, Estados, Distrito Federal e Municípios exercem, em seu âmbito, atribuições como definir controle, avaliação e fiscalização, administrar recursos, elaborar e atualizar periodicamente o plano de saúde e elaborar normas para serviços privados de saúde; em perigo iminente, calamidade pública ou epidemia, a autoridade competente pode requisitar bens e serviços de pessoas naturais ou jurídicas, assegurada justa indenização.",
      "Essas atribuições são exclusivas da União.",
      "A requisição em calamidade dispensa justa indenização.",
      "É vedado aos entes elaborar plano de saúde."
    ],
    "certa": 0,
    "porque": "O art. 15 distribui atribuições comuns aos entes e autoriza requisição de bens e serviços em calamidade, com justa indenização.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-sus-16-l710",
    "leiId": "sus",
    "numero": "16",
    "ref": "SUS · Art. 16",
    "area": "Social",
    "q": "Direção nacional do SUS organiza vigilância sanitária de portos, aeroportos e fronteiras e promove descentralização. Segundo a Lei do SUS, compete-lhe:",
    "alts": [
      "A vigilância sanitária de fronteiras é competência exclusiva dos Municípios.",
      "Estabelecer normas e executar a vigilância sanitária de portos, aeroportos e fronteiras, podendo a execução ser complementada por Estados, Distrito Federal e Municípios, promover a descentralização dos serviços e ações de abrangência estadual e municipal e estabelecer o Sistema Nacional de Auditoria, coordenando a avaliação técnica e financeira do SUS em cooperação com Estados, Municípios e Distrito Federal.",
      "Centralizar na União os serviços e ações de abrangência municipal.",
      "O Sistema Nacional de Auditoria é organizado exclusivamente pelos Estados."
    ],
    "certa": 1,
    "porque": "O art. 16 atribui à direção nacional vigilância de portos, aeroportos e fronteiras, descentralização e o Sistema Nacional de Auditoria.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-sus-17-l711",
    "leiId": "sus",
    "numero": "17",
    "ref": "SUS · Art. 17",
    "area": "Social",
    "q": "Direção estadual do SUS pretende descentralizar serviços aos Municípios e executar supletivamente ações de saúde. Segundo a Lei do SUS, compete-lhe:",
    "alts": [
      "É vedado executar supletivamente ações e serviços de saúde.",
      "Descentralizar serviços e ações para a União.",
      "Promover a descentralização para os Municípios dos serviços e ações de saúde, acompanhar, controlar e avaliar as redes hierarquizadas, prestar apoio técnico e financeiro aos Municípios e executar supletivamente ações e serviços de saúde, coordenar e, complementarmente, executar vigilância epidemiológica e sanitária, alimentação e nutrição, saúde do trabalhador e saúde bucal, e estabelecer normas suplementares de controle e avaliação.",
      "Estabelecer normas complementares apenas no âmbito municipal de atuação."
    ],
    "certa": 2,
    "porque": "O art. 17 atribui à direção estadual descentralização aos Municípios, apoio e execução supletiva, coordenação complementar e normas suplementares.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-sus-18-l712",
    "leiId": "sus",
    "numero": "18",
    "ref": "SUS · Art. 18",
    "area": "Social",
    "q": "Município planeja e executa serviços públicos de saúde, forma consórcio intermunicipal e contrata prestadores privados. Segundo a Lei do SUS, à direção municipal compete:",
    "alts": [
      "Apenas planejar, cabendo a execução dos serviços públicos à União.",
      "É vedado formar consórcios administrativos intermunicipais.",
      "Contratar prestadores privados sem controlar nem avaliar sua execução.",
      "Planejar, organizar, controlar e avaliar ações e serviços de saúde e gerir e executar os serviços públicos de saúde, executar vigilância epidemiológica e sanitária, alimentação e nutrição, saneamento básico, saúde do trabalhador e saúde bucal, formar consórcios administrativos intermunicipais e, observado o art. 26, celebrar contratos e convênios com prestadores privados, controlando e avaliando sua execução."
    ],
    "certa": 3,
    "porque": "O art. 18 atribui à direção municipal gestão e execução dos serviços, vigilâncias, consórcios intermunicipais e contratos com privados sob controle e avaliação.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-sus-25-l713",
    "leiId": "sus",
    "numero": "25",
    "ref": "SUS · Art. 25",
    "area": "Social",
    "q": "Na hipótese de participação complementar de serviços privados no SUS, entidade filantrópica sem fins lucrativos disputa preferência com empresa lucrativa. Segundo a Lei do SUS:",
    "alts": [
      "As entidades filantrópicas e as sem fins lucrativos terão preferência para participar do Sistema Único de Saúde.",
      "As entidades com fins lucrativos terão preferência para participar do SUS.",
      "É vedada a participação de entidades filantrópicas no SUS.",
      "A preferência é exclusiva de entidades públicas."
    ],
    "certa": 0,
    "porque": "O art. 25 concede preferência às entidades filantrópicas e sem fins lucrativos para participar do SUS.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-sus-26-l714",
    "leiId": "sus",
    "numero": "26",
    "ref": "SUS · Art. 26",
    "area": "Social",
    "q": "Serviços privados contratados pelo SUS discutem remuneração, e dirigente de entidade contratada quer exercer cargo de chefia no SUS. Segundo a Lei do SUS:",
    "alts": [
      "A remuneração é fixada isoladamente pela direção municipal, sem aprovação do Conselho Nacional de Saúde.",
      "Critérios e valores de remuneração e parâmetros de cobertura são estabelecidos pela direção nacional do SUS e aprovados no Conselho Nacional de Saúde, com fundamentação em demonstrativo econômico-financeiro que garanta a qualidade; os contratados se submetem às normas do SUS, mantido o equilíbrio econômico-financeiro, e é vedado a proprietários, administradores e dirigentes de entidades contratadas exercer cargo de chefia ou função de confiança no SUS.",
      "Dirigente de entidade contratada pode exercer cargo de chefia no SUS.",
      "Os serviços contratados não se submetem às normas técnicas e administrativas do SUS."
    ],
    "certa": 1,
    "porque": "O art. 26 atribui critérios e valores à direção nacional aprovados no Conselho Nacional de Saúde e veda chefia no SUS a dirigentes de contratadas.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-sus-27-l715",
    "leiId": "sus",
    "numero": "27",
    "ref": "SUS · Art. 27",
    "area": "Social",
    "q": "Gestores formulam política de recursos humanos em saúde e usam serviços públicos do SUS como campo de prática. Segundo a Lei do SUS:",
    "alts": [
      "A política de recursos humanos é formalizada e executada só pela União.",
      "A dedicação exclusiva aos serviços do SUS deve ser desvalorizada.",
      "A política de recursos humanos será formalizada e executada articuladamente pelas diferentes esferas de governo, com organização de sistema de formação em todos os níveis de ensino, inclusive pós-graduação, programas de aperfeiçoamento permanente e valorização da dedicação exclusiva ao SUS; os serviços públicos do SUS constituem campo de prática para ensino e pesquisa, mediante normas específicas elaboradas com o sistema educacional.",
      "É vedado usar serviços públicos do SUS para ensino e pesquisa."
    ],
    "certa": 2,
    "porque": "O art. 27 prevê política articulada de recursos humanos, formação e aperfeiçoamento, valorização da dedicação exclusiva e campo de prática para ensino e pesquisa.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-sus-36-l716",
    "leiId": "sus",
    "numero": "36",
    "ref": "SUS · Art. 36",
    "area": "Social",
    "q": "Gestor quer transferir recursos do SUS para ação não prevista no plano de saúde, sem emergência nem calamidade. Segundo a Lei do SUS:",
    "alts": [
      "O planejamento é descendente, do nível federal ao local.",
      "A transferência para ação não prevista no plano é livre, sem exceção necessária.",
      "Os planos de saúde não têm relação com a proposta orçamentária.",
      "O planejamento e o orçamento do SUS são ascendentes, do nível local ao federal, ouvidos os órgãos deliberativos, compatibilizando necessidades e recursos nos planos de Municípios, Estados, Distrito Federal e União; os planos são a base das atividades e seu financiamento consta da proposta orçamentária, sendo vedada transferência para ações não previstas nos planos, exceto em situações emergenciais ou de calamidade pública na saúde."
    ],
    "certa": 3,
    "porque": "O art. 36 prevê planejamento ascendente, planos como base com financiamento orçamentário e vedação de transferência fora do plano, salvo emergência ou calamidade.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-processo-adm-18-l71",
    "leiId": "processo-adm",
    "numero": "18",
    "ref": "Lei 9.784/1999 · Art. 18",
    "area": "Administrativo",
    "q": "Servidor com interesse indireto na matéria, cujo cônjuge atuou como perito, e que litiga com o interessado, é designado para processo administrativo. Segundo a Lei do Processo Administrativo Federal, ele:",
    "alts": [
      "É impedido de atuar, pois é impedido o servidor ou autoridade que tenha interesse direto ou indireto, tenha participado ou venha a participar como perito, testemunha ou representante, ou se tais situações ocorrerem quanto a cônjuge, companheiro ou parente e afins até o terceiro grau, ou esteja litigando judicial ou administrativamente com o interessado ou seu cônjuge ou companheiro.",
      "Só é impedido se tiver interesse direto na matéria.",
      "O impedimento por parentesco alcança apenas até o segundo grau.",
      "Litigar com o interessado não gera impedimento."
    ],
    "certa": 0,
    "porque": "O art. 18 prevê impedimento por interesse direto ou indireto, atuação como perito, testemunha ou representante, inclusive de cônjuge e parentes até o terceiro grau, e por litígio com o interessado.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-processo-adm-26-l72",
    "leiId": "processo-adm",
    "numero": "26",
    "ref": "Lei 9.784/1999 · Art. 26",
    "area": "Administrativo",
    "q": "Órgão intima interessado com dois dias de antecedência; há interessados indeterminados e uma intimação irregular seguida de comparecimento. Segundo a Lei do Processo Administrativo Federal:",
    "alts": [
      "A antecedência mínima é de três dias corridos.",
      "A intimação conterá identificação do intimado e do órgão, finalidade, data, hora e local, se deve comparecer pessoalmente ou fazer-se representar, informação da continuidade do processo independentemente do comparecimento e fatos e fundamentos legais, observando antecedência mínima de três dias úteis; pode ser feita por ciência no processo, via postal com aviso de recebimento, telegrama ou outro meio que assegure certeza da ciência, e, para indeterminados, desconhecidos ou domicílio indefinido, por publicação oficial, sendo nula sem as prescrições legais, mas o comparecimento supre falta ou irregularidade.",
      "A intimação é sempre por publicação oficial, mesmo com interessado conhecido.",
      "O comparecimento do administrado não supre falta ou irregularidade da intimação."
    ],
    "certa": 1,
    "porque": "O art. 26 disciplina conteúdo, antecedência de três dias úteis, meios de intimação, publicação para indeterminados e suprimento pelo comparecimento.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-processo-adm-38-l73",
    "leiId": "processo-adm",
    "numero": "38",
    "ref": "Lei 9.784/1999 · Art. 38",
    "area": "Administrativo",
    "q": "Na fase instrutória, interessado junta documentos, pede perícia e a administração quer recusar prova impertinente sem fundamentar. Segundo a Lei do Processo Administrativo Federal:",
    "alts": [
      "Documentos e perícias só podem ser pedidos depois da decisão.",
      "A recusa de prova impertinente dispensa decisão fundamentada.",
      "O interessado pode, na fase instrutória e antes da decisão, juntar documentos e pareceres, requerer diligências e perícias e aduzir alegações; os elementos probatórios serão considerados na motivação do relatório e da decisão e só poderão ser recusadas, mediante decisão fundamentada, as provas ilícitas, impertinentes, desnecessárias ou protelatórias.",
      "Os elementos probatórios não precisam ser considerados na motivação."
    ],
    "certa": 2,
    "porque": "O art. 38 assegura produção probatória na instrução e só admite recusa fundamentada de provas ilícitas, impertinentes, desnecessárias ou protelatórias.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-processo-adm-50-l74",
    "leiId": "processo-adm",
    "numero": "50",
    "ref": "Lei 9.784/1999 · Art. 50",
    "area": "Administrativo",
    "q": "Administração nega direito, dispensa licitação e decide recurso sem indicar fatos e fundamentos. Segundo a Lei do Processo Administrativo Federal:",
    "alts": [
      "A motivação pode ser implícita e genérica nessas hipóteses.",
      "Decidir recurso administrativo dispensa motivação.",
      "É vedado motivar por concordância com pareceres anteriores.",
      "Os atos devem ser motivados, com indicação dos fatos e fundamentos jurídicos, quando neguem, limitem ou afetem direitos, imponham ou agravem deveres, encargos ou sanções, decidam concurso ou seleção pública, dispensem ou declarem inexigibilidade de licitação, decidam recursos, decorram de reexame de ofício, deixem de aplicar jurisprudência firmada ou discrepem de pareceres e relatórios oficiais, ou importem anulação, revogação, suspensão ou convalidação; a motivação será explícita, clara e congruente, podendo consistir em concordância com fundamentos anteriores, que serão parte integrante do ato."
    ],
    "certa": 3,
    "porque": "O art. 50 exige motivação com fatos e fundamentos nas hipóteses listadas, de forma explícita, clara e congruente.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-processo-adm-56-l75",
    "leiId": "processo-adm",
    "numero": "56",
    "ref": "Lei 9.784/1999 · Art. 56",
    "area": "Administrativo",
    "q": "Administrado recorre de decisão por razões de mérito, sem prestar caução, e a autoridade prolatora não reconsidera. Segundo a Lei do Processo Administrativo Federal:",
    "alts": [
      "Das decisões administrativas cabe recurso por razões de legalidade e de mérito, dirigido à autoridade que proferiu a decisão, a qual, se não a reconsiderar no prazo de cinco dias, o encaminhará à autoridade superior, e, salvo exigência legal, a interposição independe de caução.",
      "O recurso só cabe por razões de legalidade, não de mérito.",
      "O recurso é dirigido diretamente à autoridade superior, sem reconsideração.",
      "A interposição do recurso sempre depende de caução."
    ],
    "certa": 0,
    "porque": "O art. 56 admite recurso por legalidade e mérito, com reconsideração em cinco dias e independência de caução salvo exigência legal.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-processo-adm-65-l76",
    "leiId": "processo-adm",
    "numero": "65",
    "ref": "Lei 9.784/1999 · Art. 65",
    "area": "Administrativo",
    "q": "Anos depois de sanção administrativa, surgem fatos novos que indicam sua inadequação, e cogita-se agravar a pena na revisão. Segundo a Lei do Processo Administrativo Federal:",
    "alts": [
      "A revisão só é cabível no prazo de cinco anos da sanção.",
      "Processos administrativos de que resultem sanções poderão ser revistos a qualquer tempo, a pedido ou de ofício, quando surgirem fatos novos ou circunstâncias relevantes suscetíveis de justificar a inadequação da sanção, e da revisão não poderá resultar agravamento da sanção.",
      "A revisão só ocorre a pedido do sancionado, nunca de ofício.",
      "Da revisão pode resultar agravamento da sanção."
    ],
    "certa": 1,
    "porque": "O art. 65 permite revisão a qualquer tempo, a pedido ou de ofício, por fatos novos ou circunstâncias relevantes, sem agravamento.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-improbidade-2-l77",
    "leiId": "improbidade",
    "numero": "2",
    "ref": "Lei de Improbidade · Art. 2º",
    "area": "Administrativo",
    "q": "Pessoa exerce transitoriamente e sem remuneração função em entidade pública, e empresa privada celebra convênio com a administração envolvendo recursos públicos. Segundo a Lei de Improbidade Administrativa:",
    "alts": [
      "Agente público exige remuneração e vínculo permanente.",
      "O particular que celebra convênio com recursos públicos nunca se sujeita às sanções.",
      "Considera-se agente público o agente político, o servidor público e todo aquele que exerce, ainda que transitoriamente ou sem remuneração, por eleição, nomeação, designação, contratação ou outra forma de investidura ou vínculo, mandato, cargo, emprego ou função nas entidades referidas na lei; quanto a recursos de origem pública, sujeita-se às sanções o particular, pessoa física ou jurídica, que celebra convênio, contrato de repasse, contrato de gestão, termo de parceria, termo de cooperação ou ajuste equivalente.",
      "Só o servidor público efetivo é considerado agente público."
    ],
    "certa": 2,
    "porque": "O art. 2º define agente público de forma ampla, inclusive transitório e sem remuneração, e sujeita o particular conveniado quanto a recursos públicos.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-improbidade-10-l78",
    "leiId": "improbidade",
    "numero": "10",
    "ref": "Lei de Improbidade · Art. 10",
    "area": "Administrativo",
    "q": "Agente, culposamente e sem perda patrimonial efetiva, descumpre formalidade e causa mera perda decorrente de atividade econômica. Segundo a Lei de Improbidade Administrativa:",
    "alts": [
      "A lesão ao erário pode ser culposa e com perda presumida.",
      "Haverá ressarcimento mesmo sem perda patrimonial efetiva.",
      "A mera perda em atividade econômica sempre acarreta improbidade.",
      "Constitui improbidade que causa lesão ao erário ação ou omissão dolosa que enseje, efetiva e comprovadamente, perda patrimonial, desvio, apropriação, malbaratamento ou dilapidação; se a inobservância de formalidades não implicar perda patrimonial efetiva, não haverá ressarcimento, vedado enriquecimento sem causa, e a mera perda decorrente de atividade econômica não acarreta improbidade, salvo ato doloso praticado com essa finalidade."
    ],
    "certa": 3,
    "porque": "O art. 10 exige dolo e perda efetiva e comprovada, afasta ressarcimento sem perda efetiva e a mera perda econômica sem dolo.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-improbidade-16-l79",
    "leiId": "improbidade",
    "numero": "16",
    "ref": "Lei de Improbidade · Art. 16",
    "area": "Administrativo",
    "q": "Em ação de improbidade, pede-se indisponibilidade de bens, inclusive poupança de quarenta salários mínimos e bem de família sem origem ilícita, com urgência presumida. Segundo a Lei de Improbidade Administrativa:",
    "alts": [
      "Pode ser formulado, em caráter antecedente ou incidente, pedido de indisponibilidade para garantir integral recomposição do erário ou acréscimo por enriquecimento ilícito, deferido apenas mediante demonstração de perigo de dano irreparável ou risco ao resultado útil e probabilidade dos atos, após oitiva do réu em cinco dias, ou sem oitiva prévia se o contraditório frustrar a medida, sem presunção de urgência; é vedada a indisponibilidade de até quarenta salários mínimos em poupança, aplicações ou conta-corrente e do bem de família, salvo se fruto de vantagem patrimonial indevida.",
      "A urgência da indisponibilidade é presumida.",
      "A indisponibilidade incide também sobre valores de multa civil.",
      "A poupança pode ser bloqueada em qualquer valor, sem limite protegido."
    ],
    "certa": 0,
    "porque": "O art. 16 condiciona a indisponibilidade a perigo e probabilidade, sem urgência presumida, e protege até 40 salários mínimos e o bem de família.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-improbidade-17-b-l710",
    "leiId": "improbidade",
    "numero": "17-B",
    "ref": "Lei de Improbidade · Art. 17-B",
    "area": "Administrativo",
    "q": "Ministério Público negocia acordo de não persecução civil com ressarcimento parcial e sem homologação judicial, e o agente descumpre acordo anterior. Segundo a Lei de Improbidade Administrativa:",
    "alts": [
      "O acordo dispensa homologação judicial.",
      "O Ministério Público pode celebrar o acordo desde que advenham, ao menos, integral ressarcimento do dano e reversão à pessoa jurídica lesada da vantagem indevida, dependendo cumulativamente de oitiva do ente federativo lesado, aprovação em até sessenta dias pelo órgão competente para arquivamento de inquéritos civis se anterior à ação e homologação judicial, antes ou depois do ajuizamento; o descumprimento impede novo acordo por cinco anos do conhecimento pelo Ministério Público.",
      "Basta o ressarcimento parcial do dano para celebrar o acordo.",
      "Descumprido o acordo, novo acordo pode ser celebrado imediatamente."
    ],
    "certa": 1,
    "porque": "O art. 17-B exige integral ressarcimento, reversão da vantagem, oitiva do ente lesado, aprovação ministerial quando cabível e homologação judicial, com impedimento de 5 anos pelo descumprimento.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-improbidade-23-l711",
    "leiId": "improbidade",
    "numero": "23",
    "ref": "Lei de Improbidade · Art. 23",
    "area": "Administrativo",
    "q": "Ato de improbidade permanente cessou há anos, instaura-se inquérito civil e depois a prescrição é interrompida pelo ajuizamento da ação. Segundo a Lei de Improbidade Administrativa:",
    "alts": [
      "A ação prescreve em cinco anos da ocorrência do fato.",
      "A suspensão pelo inquérito civil é por prazo ilimitado.",
      "A ação prescreve em oito anos da ocorrência do fato ou, nas infrações permanentes, do dia em que cessou a permanência; a instauração de inquérito civil ou processo administrativo suspende a prescrição por no máximo cento e oitenta dias corridos, o inquérito será concluído em trezentos e sessenta e cinco dias corridos, prorrogável uma única vez por igual período mediante ato fundamentado, e, interrompida a prescrição, o prazo recomeça pela metade.",
      "Interrompida a prescrição, o prazo recomeça integralmente."
    ],
    "certa": 2,
    "porque": "O art. 23 fixa prescrição de 8 anos, suspensão máxima de 180 dias, inquérito de 365 dias prorrogável uma vez e recomeço pela metade após interrupção.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-licitacoes-17-l712",
    "leiId": "licitacoes",
    "numero": "17",
    "ref": "Lei 14.133/2021 · Art. 17",
    "area": "Administrativo",
    "q": "Edital prevê habilitação antes da apresentação de propostas e do julgamento, e a licitação será presencial. Segundo a Lei de Licitações:",
    "alts": [
      "A homologação antecede sempre a fase recursal.",
      "A forma presencial é livre, sem motivação, ata ou gravação.",
      "A habilitação pode ser antecipada mesmo sem previsão no edital.",
      "O processo observa, em sequência, as fases preparatória, de divulgação do edital, de apresentação de propostas e lances, de julgamento, de habilitação, recursal e de homologação; a habilitação pode anteceder propostas e julgamento mediante ato motivado com benefícios explicitados e previsão expressa no edital, e as licitações serão preferencialmente eletrônicas, admitida a forma presencial motivada, com sessão registrada em ata e gravada em áudio e vídeo."
    ],
    "certa": 3,
    "porque": "O art. 17 ordena as fases, permite antecipar a habilitação motivadamente com previsão no edital e prefere a forma eletrônica.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-licitacoes-33-l713",
    "leiId": "licitacoes",
    "numero": "33",
    "ref": "Lei 14.133/2021 · Art. 33",
    "area": "Administrativo",
    "q": "Administração define critério de julgamento de propostas em leilão e em contratação por maior retorno econômico. Segundo a Lei de Licitações, os critérios são:",
    "alts": [
      "Menor preço, maior desconto, melhor técnica ou conteúdo artístico, técnica e preço, maior lance no caso de leilão e maior retorno econômico.",
      "Maior preço, menor desconto e sorteio entre licitantes.",
      "Apenas menor preço e técnica e preço.",
      "Maior lance em qualquer modalidade e menor retorno econômico."
    ],
    "certa": 0,
    "porque": "O art. 33 lista menor preço, maior desconto, melhor técnica ou conteúdo artístico, técnica e preço, maior lance em leilão e maior retorno econômico.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-licitacoes-62-l714",
    "leiId": "licitacoes",
    "numero": "62",
    "ref": "Lei 14.133/2021 · Art. 62",
    "area": "Administrativo",
    "q": "Licitante apresenta documentos jurídicos e econômico-financeiros, mas não comprova capacidade técnica nem regularidade fiscal, social e trabalhista. Segundo a Lei de Licitações:",
    "alts": [
      "A habilitação se divide apenas em jurídica e econômico-financeira.",
      "A habilitação verifica o conjunto de informações e documentos necessários e suficientes para demonstrar a capacidade do licitante de realizar o objeto, dividindo-se em jurídica, técnica, fiscal, social e trabalhista e econômico-financeira.",
      "A capacidade de realizar o objeto é presumida, sem documentos.",
      "O julgamento do preço integra a fase de habilitação."
    ],
    "certa": 1,
    "porque": "O art. 62 define a habilitação e suas divisões jurídica, técnica, fiscal, social e trabalhista e econômico-financeira.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-licitacoes-107-l715",
    "leiId": "licitacoes",
    "numero": "107",
    "ref": "Lei 14.133/2021 · Art. 107",
    "area": "Administrativo",
    "q": "Contrato de serviços contínuos, com previsão em edital, será prorrogado sucessivamente e a autoridade atesta preços vantajosos. Segundo a Lei de Licitações:",
    "alts": [
      "A vigência máxima das prorrogações é de cinco anos.",
      "A prorrogação dispensa previsão em edital.",
      "Contratos de serviços e fornecimentos contínuos poderão ser prorrogados sucessivamente, respeitada a vigência máxima decenal, desde que haja previsão em edital e a autoridade competente ateste que condições e preços permanecem vantajosos, permitida negociação com o contratado ou extinção sem ônus para qualquer das partes.",
      "A vantajosidade é presumida, sem ateste da autoridade competente."
    ],
    "certa": 2,
    "porque": "O art. 107 permite prorrogações sucessivas de contratos contínuos até vigência decenal, com previsão em edital e ateste de vantajosidade.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-licitacoes-156-l716",
    "leiId": "licitacoes",
    "numero": "156",
    "ref": "Lei 14.133/2021 · Art. 156",
    "area": "Administrativo",
    "q": "Responsável por infração administrativa recebe multa e impedimento de licitar, e discute reparação do dano. Segundo a Lei de Licitações:",
    "alts": [
      "A multa pode chegar apenas a dez por cento do valor do contrato.",
      "O impedimento alcança todos os entes federativos por até seis anos.",
      "A aplicação da sanção exclui a obrigação de reparar integralmente o dano.",
      "As sanções são advertência, multa, impedimento de licitar e contratar e declaração de inidoneidade; a multa, calculada conforme edital ou contrato, fica entre meio por cento e trinta por cento do valor do contrato, o impedimento dura no máximo três anos no âmbito do ente que aplicou a sanção, a inidoneidade dura de três a seis anos em todos os entes federativos, advertência, impedimento e inidoneidade podem cumular-se com multa e a aplicação das sanções não exclui a reparação integral do dano."
    ],
    "certa": 3,
    "porque": "O art. 156 lista as sanções, fixa multa de 0,5% a 30%, impedimento de até 3 anos no ente, inidoneidade de 3 a 6 anos em todos os entes e preserva a reparação integral.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lindb-1-l71",
    "leiId": "lindb",
    "numero": "1",
    "ref": "LINDB · Art. 1º",
    "area": "Civil",
    "q": "Lei é publicada sem disposição contrária, sofre nova publicação para correção antes de vigorar e, depois de vigente, recebe correção. Segundo a LINDB:",
    "alts": [
      "Salvo disposição contrária, a lei começa a vigorar em todo o país quarenta e cinco dias depois de oficialmente publicada; nos Estados estrangeiros, sua obrigatoriedade, quando admitida, inicia-se três meses depois da publicação; nova publicação para correção antes da vigência faz o prazo correr da nova publicação e correções a texto já em vigor consideram-se lei nova.",
      "A lei vigora em todo o país trinta dias depois da publicação.",
      "Nos Estados estrangeiros, a obrigatoriedade inicia-se quarenta e cinco dias depois da publicação.",
      "Correção a texto já em vigor retroage à publicação original."
    ],
    "certa": 0,
    "porque": "O art. 1º fixa vigência em 45 dias, 3 meses no estrangeiro quando admitida, novo prazo na republicação corretiva e lei nova na correção de texto vigente.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lindb-4-l72",
    "leiId": "lindb",
    "numero": "4",
    "ref": "LINDB · Art. 4º",
    "area": "Civil",
    "q": "Juiz enfrenta caso sobre o qual a lei é omissa. Segundo a LINDB, ele decidirá de acordo com:",
    "alts": [
      "A extinção do processo sem julgamento, por ausência de lei.",
      "A analogia, os costumes e os princípios gerais de direito.",
      "A equidade, sempre antes da analogia, dos costumes e dos princípios gerais.",
      "A lei estrangeira do domicílio das partes, em qualquer caso."
    ],
    "certa": 1,
    "porque": "O art. 4º manda decidir, na omissão da lei, por analogia, costumes e princípios gerais de direito.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lindb-6-l73",
    "leiId": "lindb",
    "numero": "6",
    "ref": "LINDB · Art. 6º",
    "area": "Civil",
    "q": "Lei nova entra em vigor e pretende desfazer ato já consumado, direito com termo pré-fixo e decisão judicial sem recurso. Segundo a LINDB:",
    "alts": [
      "A lei nova retroage e desfaz a coisa julgada.",
      "A lei em vigor tem apenas efeito futuro, sem efeito imediato e geral.",
      "A lei em vigor terá efeito imediato e geral, respeitados o ato jurídico perfeito, o direito adquirido e a coisa julgada; ato jurídico perfeito é o já consumado segundo a lei vigente ao tempo em que se efetuou, direitos adquiridos incluem os exercíveis e os cujo começo de exercício tenha termo pré-fixo ou condição pré-estabelecida inalterável a arbítrio de outrem, e coisa julgada é a decisão judicial de que já não caiba recurso.",
      "Direito adquirido exige que o exercício já tenha começado, sem termo ou condição."
    ],
    "certa": 2,
    "porque": "O art. 6º prevê efeito imediato e geral com respeito a ato jurídico perfeito, direito adquirido e coisa julgada, definindo os três institutos.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lindb-20-l74",
    "leiId": "lindb",
    "numero": "20",
    "ref": "LINDB · Art. 20",
    "area": "Civil",
    "q": "Órgão de controle invalida contrato com base apenas em valor jurídico abstrato, sem examinar consequências nem alternativas. Segundo a LINDB:",
    "alts": [
      "A regra se aplica apenas à esfera judicial.",
      "Considerar as consequências práticas é facultativo.",
      "As possíveis alternativas não precisam ser enfrentadas na motivação.",
      "Nas esferas administrativa, controladora e judicial, não se decidirá com base em valores jurídicos abstratos sem considerar as consequências práticas da decisão, e a motivação demonstrará a necessidade e a adequação da medida ou da invalidação de ato, contrato, ajuste, processo ou norma administrativa, inclusive em face das possíveis alternativas."
    ],
    "certa": 3,
    "porque": "O art. 20 veda decisão por valores abstratos sem consequências práticas e exige motivação de necessidade e adequação inclusive diante de alternativas.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lindb-24-l75",
    "leiId": "lindb",
    "numero": "24",
    "ref": "LINDB · Art. 24",
    "area": "Civil",
    "q": "Revisão administrativa quer invalidar situação plenamente constituída com base em mudança posterior de orientação geral. Segundo a LINDB:",
    "alts": [
      "A revisão quanto à validade de ato, contrato, ajuste, processo ou norma administrativa cuja produção já se completou levará em conta as orientações gerais da época, sendo vedado declarar inválidas situações plenamente constituídas com base em mudança posterior de orientação geral; orientações gerais são interpretações em atos públicos de caráter geral, jurisprudência judicial ou administrativa majoritária e prática administrativa reiterada e de amplo conhecimento público.",
      "A orientação nova invalida automaticamente situações plenamente constituídas.",
      "Só a jurisprudência do Supremo Tribunal Federal conta como orientação geral.",
      "Prática administrativa reiterada nunca é orientação geral."
    ],
    "certa": 0,
    "porque": "O art. 24 protege situações plenamente constituídas contra mudança posterior de orientação geral e define orientações gerais.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lindb-28-l76",
    "leiId": "lindb",
    "numero": "28",
    "ref": "LINDB · Art. 28",
    "area": "Civil",
    "q": "Agente público emite opinião técnica com erro simples, sem dolo nem erro grosseiro, e discute responsabilidade pessoal. Segundo a LINDB:",
    "alts": [
      "O agente responde pessoalmente por qualquer erro, ainda que simples.",
      "O agente público responderá pessoalmente por suas decisões ou opiniões técnicas em caso de dolo ou erro grosseiro.",
      "O agente nunca responde pessoalmente por decisões ou opiniões técnicas.",
      "Opinião técnica só gera responsabilidade pessoal em caso de dolo, nunca de erro grosseiro."
    ],
    "certa": 1,
    "porque": "O art. 28 prevê responsabilidade pessoal do agente público por decisões ou opiniões técnicas em caso de dolo ou erro grosseiro.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-inquilinato-1-l77",
    "leiId": "inquilinato",
    "numero": "1",
    "ref": "Lei do Inquilinato · Art. 1º",
    "area": "Civil",
    "q": "Contratam-se locação de imóvel urbano, vaga autônoma de garagem, espaço em apart-hotel e arrendamento mercantil. Segundo a Lei do Inquilinato:",
    "alts": [
      "A vaga autônoma de garagem regula-se pela Lei do Inquilinato.",
      "Imóvel de propriedade de Município locado regula-se pela Lei do Inquilinato.",
      "A locação de imóvel urbano regula-se por essa lei, continuando regulados pelo Código Civil e leis especiais as locações de imóveis da União, Estados, Municípios, autarquias e fundações públicas, de vagas autônomas de garagem ou estacionamento, de espaços para publicidade e em apart-hotéis, hotéis-residência ou equiparados, bem como o arrendamento mercantil em qualquer modalidade.",
      "O arrendamento mercantil está incluído na Lei do Inquilinato."
    ],
    "certa": 2,
    "porque": "O art. 1º submete a locação de imóvel urbano à lei e exclui, entre outras, vagas autônomas, apart-hotéis, imóveis públicos e arrendamento mercantil.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-inquilinato-12-l78",
    "leiId": "inquilinato",
    "numero": "12",
    "ref": "Lei do Inquilinato · Art. 12",
    "area": "Civil",
    "q": "Após divórcio, cônjuge permanece no imóvel locado residencial e o fiador quer exonerar-se. Segundo a Lei do Inquilinato:",
    "alts": [
      "A locação se extingue automaticamente com o divórcio.",
      "O fiador se exonera imediatamente, sem responder por nenhum período posterior.",
      "A comunicação da sub-rogação pode ser apenas oral.",
      "A locação residencial prosseguirá automaticamente com o cônjuge ou companheiro que permanecer no imóvel, a sub-rogação será comunicada por escrito ao locador e ao fiador, se essa for a garantia, e o fiador poderá exonerar-se em trinta dias do recebimento da comunicação, ficando responsável pelos efeitos da fiança durante cento e vinte dias após a notificação ao locador."
    ],
    "certa": 3,
    "porque": "O art. 12 prevê prosseguimento automático com quem permanece, comunicação escrita e exoneração do fiador em 30 dias, com responsabilidade por 120 dias.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-inquilinato-18-l79",
    "leiId": "inquilinato",
    "numero": "18",
    "ref": "Lei do Inquilinato · Art. 18",
    "area": "Civil",
    "q": "Locador e locatário querem, de comum acordo, fixar novo aluguel e modificar a cláusula de reajuste. Segundo a Lei do Inquilinato:",
    "alts": [
      "É lícito às partes fixar, de comum acordo, novo valor para o aluguel, bem como inserir ou modificar cláusula de reajuste.",
      "O novo valor do aluguel só pode ser fixado unilateralmente pelo locador.",
      "A cláusula de reajuste é imutável durante a locação.",
      "Novo valor de aluguel só pode ser fixado judicialmente."
    ],
    "certa": 0,
    "porque": "O art. 18 permite às partes, de comum acordo, fixar novo aluguel e inserir ou modificar cláusula de reajuste.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-inquilinato-22-l710",
    "leiId": "inquilinato",
    "numero": "22",
    "ref": "Lei do Inquilinato · Art. 22",
    "area": "Civil",
    "q": "Locatário exige imóvel em estado de uso, recibo discriminado e pagamento pelo locador de despesas extraordinárias de condomínio. Segundo a Lei do Inquilinato, o locador é obrigado a:",
    "alts": [
      "Fornecer quitação genérica das importâncias pagas pelo locatário.",
      "Entregar o imóvel em estado de servir ao uso a que se destina, garantir o uso pacífico, manter forma e destino, responder por vícios ou defeitos anteriores, fornecer recibo discriminado das importâncias pagas, vedada quitação genérica, pagar taxas de administração e intermediações, impostos, taxas e prêmio de seguro complementar contra fogo, salvo disposição expressa em contrário, e pagar as despesas extraordinárias de condomínio.",
      "Transferir sempre ao locatário as despesas extraordinárias de condomínio.",
      "Não responder por vícios ou defeitos anteriores à locação."
    ],
    "certa": 1,
    "porque": "O art. 22 lista as obrigações do locador, incluídos uso pacífico, vícios anteriores, recibo discriminado e despesas extraordinárias de condomínio.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-inquilinato-28-l711",
    "leiId": "inquilinato",
    "numero": "28",
    "ref": "Lei do Inquilinato · Art. 28",
    "area": "Civil",
    "q": "Locatário, com direito de preferência, manifesta aceitação parcial da proposta de venda dentro do prazo. Segundo a Lei do Inquilinato:",
    "alts": [
      "A aceitação parcial preserva integralmente o direito de preferência.",
      "O prazo para aceitação integral é de sessenta dias.",
      "O direito de preferência caducará se não manifestada, de maneira inequívoca, sua aceitação integral à proposta, no prazo de trinta dias.",
      "Manifestação equívoca de aceitação basta para exercer a preferência."
    ],
    "certa": 2,
    "porque": "O art. 28 faz caducar a preferência sem aceitação integral e inequívoca em 30 dias.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lgpd-2-l712",
    "leiId": "lgpd",
    "numero": "2",
    "ref": "LGPD · Art. 2º",
    "area": "Civil",
    "q": "Empresa afirma que a proteção de dados pessoais se funda apenas em privacidade e sigilo absoluto, excluindo livre iniciativa. Segundo a LGPD, a disciplina tem como fundamentos:",
    "alts": [
      "Apenas a privacidade e o sigilo absoluto dos dados.",
      "A livre iniciativa e a livre concorrência estão excluídas dos fundamentos.",
      "A autodeterminação informativa é vedada como fundamento.",
      "O respeito à privacidade, a autodeterminação informativa, a liberdade de expressão, informação, comunicação e opinião, a inviolabilidade da intimidade, da honra e da imagem, o desenvolvimento econômico e tecnológico e a inovação, a livre iniciativa, a livre concorrência e a defesa do consumidor e os direitos humanos, o livre desenvolvimento da personalidade, a dignidade e o exercício da cidadania pelas pessoas naturais."
    ],
    "certa": 3,
    "porque": "O art. 2º enumera os fundamentos da proteção de dados, da privacidade e autodeterminação à livre iniciativa e aos direitos humanos.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lgpd-15-l713",
    "leiId": "lgpd",
    "numero": "15",
    "ref": "LGPD · Art. 15",
    "area": "Civil",
    "q": "Finalidade do tratamento foi alcançada, período terminou, titular revogou o consentimento e a autoridade nacional determinou o fim por violação. Segundo a LGPD, o término do tratamento ocorrerá:",
    "alts": [
      "Na verificação de que a finalidade foi alcançada ou os dados deixaram de ser necessários ou pertinentes, no fim do período de tratamento, na comunicação do titular, inclusive revogação do consentimento resguardado o interesse público, ou por determinação da autoridade nacional quando houver violação da lei.",
      "A revogação do consentimento nunca acarreta término do tratamento.",
      "A autoridade nacional não pode determinar o término por violação da lei.",
      "O fim do período é irrelevante se os dados ainda forem úteis ao controlador."
    ],
    "certa": 0,
    "porque": "O art. 15 lista as hipóteses de término do tratamento: finalidade alcançada, fim do período, comunicação do titular e determinação da autoridade nacional.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lgpd-21-l714",
    "leiId": "lgpd",
    "numero": "21",
    "ref": "LGPD · Art. 21",
    "area": "Civil",
    "q": "Controlador usa, em prejuízo do titular, dados pessoais referentes ao exercício regular de direitos por ele. Segundo a LGPD:",
    "alts": [
      "Esses dados podem ser utilizados livremente em prejuízo do titular.",
      "Os dados pessoais referentes ao exercício regular de direitos pelo titular não podem ser utilizados em seu prejuízo.",
      "A vedação alcança apenas dados pessoais sensíveis.",
      "O uso em prejuízo é permitido com consentimento genérico do titular."
    ],
    "certa": 1,
    "porque": "O art. 21 veda utilizar em prejuízo do titular dados referentes ao exercício regular de seus direitos.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lgpd-46-l715",
    "leiId": "lgpd",
    "numero": "46",
    "ref": "LGPD · Art. 46",
    "area": "Civil",
    "q": "Agentes de tratamento adotam apenas medidas técnicas depois do lançamento do serviço, sem medidas administrativas. Segundo a LGPD:",
    "alts": [
      "Bastam medidas técnicas, dispensadas as administrativas.",
      "As medidas de segurança só são exigidas após a execução do serviço.",
      "Os agentes devem adotar medidas de segurança, técnicas e administrativas, aptas a proteger os dados de acessos não autorizados e de destruição, perda, alteração, comunicação ou tratamento inadequado ou ilícito, observadas desde a concepção do produto ou serviço até sua execução, podendo a autoridade nacional dispor sobre padrões técnicos mínimos conforme natureza, risco, tecnologia, sensibilidade e princípios da lei.",
      "É vedado à autoridade nacional dispor sobre padrões técnicos mínimos."
    ],
    "certa": 2,
    "porque": "O art. 46 exige medidas técnicas e administrativas de segurança desde a concepção até a execução, com padrões mínimos da autoridade nacional.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lgpd-50-l716",
    "leiId": "lgpd",
    "numero": "50",
    "ref": "LGPD · Art. 50",
    "area": "Civil",
    "q": "Controladores e operadores querem formular, por associação, regras de boas práticas e governança em privacidade. Segundo a LGPD:",
    "alts": [
      "As regras de boas práticas são obrigatórias e formuladas pela autoridade nacional para todos.",
      "As regras devem permanecer sigilosas, sem publicação nem atualização.",
      "Só o controlador pode formular regras, vedada a atuação de operadores e associações.",
      "Controladores e operadores, no âmbito de suas competências, individualmente ou por associações, poderão formular regras de boas práticas e de governança sobre organização, funcionamento, procedimentos, reclamações e petições de titulares, segurança, padrões técnicos, obrigações, ações educativas e supervisão e mitigação de riscos, levando em conta natureza, escopo, finalidade, probabilidade e gravidade dos riscos e benefícios; as regras serão publicadas e atualizadas periodicamente e poderão ser reconhecidas e divulgadas pela autoridade nacional."
    ],
    "certa": 3,
    "porque": "O art. 50 permite a controladores e operadores, inclusive por associações, formular regras de boas práticas e governança, publicadas e atualizadas periodicamente.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  }
];
