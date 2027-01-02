// Questões discursivas (2027-01-02, pedido do Andre): reais oficiais
// da 2ª fase da OAB/FGV quando públicas + autorais rotuladas.
//
// Reais desta entrega: 47º Exame de Ordem Unificado, área Direito
// Civil, prova prático-profissional aplicada em 18/10/2026 — peça
// (5,00) + 4 questões (1,25 cada), enunciados fiéis ao padrão de
// resposta oficial público da OAB (s.oab.org.br), com gabarito
// comentado no mesmo documento. Fonte e SHA-256 do PDF coletado
// abaixo, conferíveis. A rubrica por pontos é DERIVADA pela Lexia
// do gabarito comentado oficial (o PDF não traz a distribuição
// item a item): os valores por item (0,60/0,65/5,00) são os
// oficiais do enunciado e a soma da rubrica fecha neles — a tela
// diz isso, sem fingir que a distribuição é da banca.
//
// Uso/licença, nomeado sem exagero (mesma regra das objetivas
// reais): questão de exame oficial com fonte citada, pela tese do
// ato oficial fora da proteção autoral (Lei 9.610/1998, art. 8º,
// IV). Nenhuma licença da OAB/FGV foi concedida nem é alegada;
// uso comercial em app pago pede confirmação de advogado.
//
// Autorais: escritas pela Lexia no formato da 2ª fase (caso +
// itens A/B), rotuladas "autoral" na tela — nunca como prova real.
// Cada questão liga a artigos EXISTENTES do pacote de leis
// (Planalto, versão do manifest), que é o artigo vigente citado
// na correção.

export interface PontoRubrica {
  id: string;
  rotulo: string;
  valor: number;
  // Grupos de termos: ponto cheio exige um termo de CADA grupo
  // (sinônimos dentro do grupo). É o que separa "citou a palavra"
  // de "afirmou a tese" na correção local.
  grupos: string[][];
  // Artigo do pacote que fundamenta o ponto (vigente no manifest).
  fundamento?: { leiId: string; numero: string; rotulo: string };
}

export interface QuestaoDiscursiva {
  id: string;
  origem: "real" | "autoral";
  area: string;
  titulo: string;
  enunciado: string;
  valor: number;
  // Linhas de referência do caderno de respostas (peça: 150;
  // questão discursiva: 30). Editor conta linhas estimadas.
  limiteLinhas: number;
  fonte?: string;
  fonteUrl?: string;
  fonteHash?: string;
  rubrica: PontoRubrica[];
  // Exemplos da Lexia (boa = síntese do gabarito oficial/autoral;
  // fraca = autoral, com o que falta nomeado). Só aparecem depois
  // da correção, para não virar cola antes de escrever.
  exemploBom: string;
  exemploFraco: string;
  porqueFraco: string;
}

const FONTE_OAB47 =
  "FGV/OAB · 47º Exame de Ordem · 2ª fase Civil (18/10/2026) · padrão de resposta oficial";
const URL_OAB47 =
  "https://s.oab.org.br/arquivos/2026/10/a7b4be27-641c-4924-95b3-946d92c461fa.pdf";
const HASH_OAB47 =
  "286a3769626c2052100a89727eff6de6e9176203843bad205f0c34857f264c30";

export const DISCURSIVAS_REAIS: QuestaoDiscursiva[] = [
  {
    id: "oab47-civil-peca",
    origem: "real",
    area: "Civil",
    titulo: "Peça prático-profissional · Direito Civil",
    enunciado:
      "Napoleão celebrou contrato de compra e venda de um automóvel zero-quilômetro da marca Botus, fabricado pela Botus Automóveis do Brasil Ltda., e vendido pela concessionária Carros Bons Ltda. Ficou estabelecido que o comprador pagaria o valor de R$ 120.000,00 à vista, na véspera da data prevista para a entrega do automóvel, o que foi rigorosamente cumprido por Napoleão.\n\nNo mesmo dia em que retirou o veículo da concessionária, Napoleão o conduziu por uma movimentada via da cidade do Rio de Janeiro (RJ), onde mora, de forma diligente e em velocidade compatível com os limites previstos. Todavia, ao pisar no freio visando parar em um sinal de trânsito, o automóvel não reduziu a velocidade. Em razão disso, Napoleão, ao empreender manobra evasiva para não atropelar um pedestre, veio a colidir contra um poste, causando danos de média monta ao veículo.\n\nApós o evento, o automóvel de Napoleão foi levado para a concessionária Carros Bons Ltda. Lá, constatou-se que, em razão de falha no software que comanda a central eletrônica, ocasionada por erro na montagem do veículo na fábrica, os freios não funcionaram, sendo essa a razão pela qual Napoleão não logrou êxito em parar o automóvel.\n\nO conserto do veículo demorou três semanas, custou R$ 20.000,00 e 90% do valor foi pago pela seguradora Seguro Bom, nos termos do seguro contratado por Napoleão para cobrir os eventos referentes a danos materiais em favor do próprio segurado e de terceiros. Em que pese o fato de o reparo ter sido efetuado de forma adequada, a existência de sinistro ocasionou a depreciação de cerca de 20% do valor de mercado do automóvel em relação a um veículo semelhante que não fora sinistrado, avaliado nos mesmos R$ 120.000,00 pagos por Napoleão. Não obstante o aborrecimento, Napoleão não suportou danos em sua esfera moral.\n\nNapoleão, representante comercial autônomo, fazia uso diário do veículo para o exercício de sua atividade profissional, possuindo hipossuficiência técnica quanto ao funcionamento mecânico e eletrônico do automóvel.\n\nNo período em que permaneceu sem o automóvel, Napoleão perdeu cerca de R$ 30.000,00 em negócios que, comprovadamente, deixou de realizar por serem de clientes situados em localidades distantes do Rio de Janeiro, que foram atendidos por representantes comerciais que conseguiram se deslocar até o local.\n\nDiante dos fatos narrados, na qualidade de advogado(a) de Napoleão, elabore a peça processual que melhor atenda aos interesses do seu cliente. (Valor: 5,00)\nObs.: a peça deve abranger todos os fundamentos de Direito que possam ser utilizados para dar respaldo à pretensão. A simples menção ou transcrição do dispositivo legal não confere pontuação.",
    valor: 5,
    limiteLinhas: 150,
    fonte: FONTE_OAB47,
    fonteUrl: URL_OAB47,
    fonteHash: HASH_OAB47,
    rubrica: [
      {
        id: "enderecamento", valor: 0.25,
        rotulo: "Petição inicial de ação indenizatória a uma Vara Cível do Rio de Janeiro",
        grupos: [["peticao inicial", "acao indenizatoria", "acao de indenizacao"], ["vara civel"], ["rio de janeiro"]],
      },
      {
        id: "partes", valor: 0.25,
        rotulo: "Autor Napoleão contra a fabricante Botus Automóveis do Brasil Ltda.",
        grupos: [["napoleao"], ["botus automoveis", "fabricante"]],
      },
      {
        id: "consumidor", valor: 0.75,
        rotulo: "Consumidor pela teoria finalista mitigada: hipossuficiência técnica (CDC, art. 2º)",
        grupos: [["consumidor"], ["finalista mitigada", "hipossuficiencia tecnica", "hipossuficiente"]],
        fundamento: { leiId: "cdc", numero: "2", rotulo: "CDC · Art. 2º" },
      },
      {
        id: "inversao", valor: 0.5,
        rotulo: "Inversão do ônus da prova (CDC, art. 6º, VIII, ou CPC, art. 373, § 1º)",
        grupos: [["inversao do onus", "inverter o onus", "onus da prova"]],
        fundamento: { leiId: "cdc", numero: "6", rotulo: "CDC · Art. 6º" },
      },
      {
        id: "responsabilidade", valor: 1,
        rotulo: "Responsabilidade objetiva do fabricante pelo fato/defeito do produto (CDC, art. 12, ou CC, art. 931)",
        grupos: [["responsabilidade objetiva", "independentemente de culpa", "independente de culpa"], ["fato do produto", "defeito", "acidente de consumo"]],
        fundamento: { leiId: "cdc", numero: "12", rotulo: "CDC · Art. 12" },
      },
      {
        id: "reparo", valor: 0.5,
        rotulo: "Dano emergente: R$ 2.000,00 do reparo que coube ao autor (10% de R$ 20.000,00)",
        grupos: [["2.000", "2000", "dois mil"]],
      },
      {
        id: "desvalorizacao", valor: 0.5,
        rotulo: "Dano emergente: R$ 24.000,00 de desvalorização do veículo sinistrado",
        grupos: [["24.000", "24000"], ["desvalorizacao", "depreciacao"]],
      },
      {
        id: "lucros", valor: 0.5,
        rotulo: "Lucros cessantes: R$ 30.000,00 dos negócios comprovadamente perdidos",
        grupos: [["lucros cessantes"], ["30.000", "30000"]],
        fundamento: { leiId: "codigo-civil", numero: "402", rotulo: "CC · Art. 402" },
      },
      {
        id: "pedidos", valor: 0.5,
        rotulo: "Pedidos: procedência com indenização de R$ 56.000,00, custas e honorários",
        grupos: [["56.000", "56000"], ["custas"], ["honorarios"]],
      },
      {
        id: "fechamento", valor: 0.25,
        rotulo: "Valor da causa de R$ 56.000,00, audiência de conciliação (CPC, art. 319, VII), protesto por provas e fechamento",
        grupos: [["valor da causa"], ["conciliacao", "audiencia"], ["provas", "protesto"]],
        fundamento: { leiId: "cpc", numero: "319", rotulo: "CPC · Art. 319" },
      },
    ],
    exemploBom:
      "Petição inicial de ação indenizatória a uma das Varas Cíveis da Comarca do Rio de Janeiro, de Napoleão contra Botus Automóveis do Brasil Ltda., fabricante. Napoleão é consumidor pela teoria finalista mitigada, comprovada a hipossuficiência técnica (CDC, art. 2º), cabendo a inversão do ônus da prova (CDC, art. 6º, VIII). O fabricante responde objetivamente pelo fato do produto defeituoso (CDC, art. 12). Danos: R$ 2.000,00 do reparo, R$ 24.000,00 de desvalorização (danos emergentes) e R$ 30.000,00 de lucros cessantes. Pedidos: procedência com indenização de R$ 56.000,00, inversão do ônus, custas e honorários; valor da causa de R$ 56.000,00, manifestação sobre audiência de conciliação e protesto por provas.",
    exemploFraco:
      "A concessionária deve pagar tudo porque o carro quebrou e o cliente ficou no prejuízo, inclusive dano moral pelo aborrecimento. Peço indenização justa.",
    porqueFraco:
      "Réu errado (o padrão cobra a fabricante), sem tese de consumidor nem inversão do ônus, sem responsabilidade objetiva fundamentada, sem quantificar os três danos e pedindo dano moral que o enunciado afastou.",
  },
  {
    id: "oab47-civil-q1",
    origem: "real",
    area: "Civil",
    titulo: "Questão 1 · Novação e impugnação ao cumprimento",
    enunciado:
      "A sociedade empresária Pizza Quente Ltda. celebrou acordo de confissão de dívidas com a fornecedora de queijos Laticínios Processados Ltda., por meio do qual aquela se obrigou a pagar a dívida de R$ 100.000,00, no prazo de 60 dias.\n\nVencida e não paga a dívida, a credora propôs Ação de Cobrança, cujo pedido foi julgado procedente por sentença, transitada em julgado.\n\nApós o pedido de cumprimento definitivo da sentença pela parte exequente, as partes – extrajudicialmente – firmaram novo contrato de fornecimento, no qual constava cláusula expressa que extinguia os débitos oriundos do contrato anterior de confissão de dívidas, substituindo-se por novo débito de R$ 150.000,00, a ser pago em 15 prestações de R$ 10.000,00.\n\nDiante do caso, responda aos questionamentos a seguir.\nA) Indique por qual modalidade obrigacional foi extinta a obrigação firmada no novo instrumento de confissão de dívidas. Justifique. (Valor: 0,60)\nB) No procedimento de cumprimento definitivo de sentença, indique o meio processual e a tese de defesa que devem ser apresentados pela parte executada. Justifique. (Valor: 0,65)\nObs.: o(a) examinando(a) deve fundamentar suas respostas. A mera citação do dispositivo legal não confere pontuação.",
    valor: 1.25,
    limiteLinhas: 30,
    fonte: FONTE_OAB47,
    fonteUrl: URL_OAB47,
    fonteHash: HASH_OAB47,
    rubrica: [
      {
        id: "novacao", valor: 0.35,
        rotulo: "A) Extinção por novação: nova dívida substitui e extingue a anterior",
        grupos: [["novacao"]],
      },
      {
        id: "novacao-fundamento", valor: 0.25,
        rotulo: "A) Fundamento: CC, art. 360, I",
        grupos: [["art. 360", "artigo 360", "360, i", "360, inciso i"]],
        fundamento: { leiId: "codigo-civil", numero: "360", rotulo: "CC · Art. 360" },
      },
      {
        id: "impugnacao", valor: 0.35,
        rotulo: "B) Meio: impugnação ao cumprimento de sentença (CPC, art. 525, caput)",
        grupos: [["impugnacao ao cumprimento", "impugnacao"]],
        fundamento: { leiId: "cpc", numero: "525", rotulo: "CPC · Art. 525" },
      },
      {
        id: "superveniente", valor: 0.3,
        rotulo: "B) Tese: extinção da obrigação superveniente à sentença (CPC, art. 525, § 1º, VII)",
        grupos: [["superveniente"], ["extincao da obrigacao", "novacao"]],
        fundamento: { leiId: "cpc", numero: "525", rotulo: "CPC · Art. 525" },
      },
    ],
    exemploBom:
      "A) A obrigação foi extinta pela novação: o devedor contraiu com a credora nova dívida para extinguir e substituir a anterior, na forma do art. 360, I, do Código Civil. B) O meio cabível é a impugnação ao cumprimento de sentença (CPC, art. 525, caput), invocando a extinção da obrigação pela novação, operada em momento superveniente à sentença (CPC, art. 525, § 1º, VII).",
    exemploFraco:
      "A) Houve pagamento parcelado da dívida antiga. B) Cabe apelação contra a sentença, porque o valor mudou depois.",
    porqueFraco:
      "Confunde novação com pagamento e indica recurso contra sentença já transitada em julgado, sem o meio próprio do cumprimento nem o fato superveniente.",
  },
  {
    id: "oab47-civil-q2",
    origem: "real",
    area: "Civil",
    titulo: "Questão 2 · Paternidade socioafetiva e revelia",
    enunciado:
      "Tiago, hoje com 22 anos, foi registrado aos 3 anos de idade por Sérgio, então companheiro de sua mãe, que o criou como filho, custeou a sua educação e com ele mantém, até hoje, convivência afetuosa e cotidiana. Sérgio sabia não ser o pai biológico e registrou o menino por vontade própria.\n\nJá adulto, Tiago localizou o pai biológico, Otávio, que sempre soube da gravidez, nunca conviveu com o filho e jamais lhe prestou assistência material ou afetiva. Realizado o exame de DNA em laboratório idôneo, com a participação voluntária de Otávio, o laudo apontou a probabilidade de paternidade de 99,9999%.\n\nTiago ajuizou ação de reconhecimento de paternidade biológica, sem pretender desconstituir o registro em que figura Sérgio, requerendo expressamente a manutenção deste e a averbação concomitante do nome de Otávio, com todos os efeitos jurídicos daí decorrentes.\n\nOtávio foi pessoalmente citado e deixou transcorrer in albis o prazo de contestação.\n\nDiante do caso narrado, como advogado(a) de Tiago, responda aos itens a seguir.\nA) É possível o reconhecimento do vínculo biológico com a manutenção simultânea da paternidade socioafetiva registral? Justifique. (Valor: 0,65)\nB) A revelia de Otávio autoriza que se reputem verdadeiros os fatos alegados na inicial? Justifique. (Valor: 0,60)\nObs.: o(a) examinando(a) deve fundamentar suas respostas. A mera citação do dispositivo legal não confere pontuação.",
    valor: 1.25,
    limiteLinhas: 30,
    fonte: FONTE_OAB47,
    fonteUrl: URL_OAB47,
    fonteHash: HASH_OAB47,
    rubrica: [
      {
        id: "concomitante", valor: 0.4,
        rotulo: "A) Sim: paternidade socioafetiva e biológica coexistem (multiparentalidade)",
        grupos: [["socioafetiva"], ["concomitante", "simultanea", "coexist", "multiparentalidade", "nao impede"]],
      },
      {
        id: "tema622", valor: 0.25,
        rotulo: "A) Fundamento: tese do STF no Tema 622",
        grupos: [["tema 622", "622"]],
      },
      {
        id: "revelia", valor: 0.35,
        rotulo: "B) Não: direito indisponível, revelia sem presunção de veracidade (CPC, art. 345, II)",
        grupos: [["indisponivel"], ["presuncao de veracidade", "reputem verdadeiros", "efeito da revelia", "nao produz"]],
        fundamento: { leiId: "cpc", numero: "345", rotulo: "CPC · Art. 345" },
      },
      {
        id: "onus-autor", valor: 0.25,
        rotulo: "B) Ônus do autor de provar os fatos constitutivos (CPC, art. 373, I)",
        grupos: [["onus"], ["fatos constitutivos", "provar"]],
        fundamento: { leiId: "cpc", numero: "373", rotulo: "CPC · Art. 373" },
      },
    ],
    exemploBom:
      "A) Sim. A paternidade socioafetiva, declarada ou não em registro público, não impede o reconhecimento do vínculo de filiação concomitante baseado na origem biológica, com os efeitos jurídicos próprios, conforme a tese do STF no Tema 622. B) Não. Versando o litígio sobre direito indisponível, a revelia não produz presunção de veracidade dos fatos alegados (CPC, art. 345, II); permanece com o autor o ônus de provar os fatos constitutivos do seu direito (CPC, art. 373, I).",
    exemploFraco:
      "A) Não, só pode haver um pai no registro; Tiago precisa escolher. B) Sim, quem não contesta confessa, então tudo da inicial é verdade.",
    porqueFraco:
      "Erra as duas teses: ignora a multiparentalidade do Tema 622 e aplica o efeito da revelia a direito indisponível.",
  },
  {
    id: "oab47-civil-q3",
    origem: "real",
    area: "Civil",
    titulo: "Questão 3 · Dados de saúde e tutela inibitória",
    enunciado:
      "Cecília, portadora de doença autoimune crônica, realizou exames em laboratório credenciado pela operadora de seu plano de saúde.\n\nSemanas depois, foi surpreendida por recusas sucessivas de contratação junto a três operadoras concorrentes, sem justificativa. Apurou, então, que sua operadora mantinha com essas sociedades empresárias um convênio de intercâmbio de bases de dados de beneficiários, remunerado por acesso, no qual eram compartilhados diagnósticos, resultados de exames e histórico de internações. As concorrentes utilizavam essas informações para decidir quem aceitar como beneficiário.\n\nCecília nunca prestou consentimento específico e destacado para esse compartilhamento, que também não constava do contrato firmado com a operadora.\n\nEla pretende, sobretudo, impedir que o compartilhamento continue e que seus dados sejam novamente utilizados para essa finalidade, ainda que não consiga demonstrar prejuízo econômico já consumado.\n\nDiante do caso narrado, como advogado(a) de Cecília, responda aos itens a seguir.\nA) O compartilhamento de dados realizado e o suposto uso dos dados pelas outras operadoras é lícito ou legítimo de acordo com a Lei Geral de Proteção de Dados? Justifique. (Valor: 0,65)\nB) A ausência de prova de dano impede a concessão da tutela destinada a impedir a continuidade do compartilhamento? Justifique, indicando a tutela a ser eventualmente requerida. (Valor: 0,60)\nObs.: o(a) examinando(a) deve fundamentar suas respostas. A mera citação do dispositivo legal não confere pontuação.",
    valor: 1.25,
    limiteLinhas: 30,
    fonte: FONTE_OAB47,
    fonteUrl: URL_OAB47,
    fonteHash: HASH_OAB47,
    rubrica: [
      {
        id: "vedado-compartilhar", valor: 0.4,
        rotulo: "A) Ilícito: vedado compartilhar dados de saúde entre controladores para vantagem econômica (LGPD, art. 11, § 4º)",
        grupos: [["dados de saude", "dado sensivel", "dados sensiveis"], ["vantagem economica", "remunerado", "vedada", "vedado", "ilicito"]],
        fundamento: { leiId: "lgpd", numero: "11", rotulo: "LGPD · Art. 11" },
      },
      {
        id: "selecao-riscos", valor: 0.25,
        rotulo: "A) Vedado tratar dados de saúde para seleção de riscos na contratação (LGPD, art. 11, § 5º)",
        grupos: [["selecao de riscos", "selecao de risco"]],
        fundamento: { leiId: "lgpd", numero: "11", rotulo: "LGPD · Art. 11" },
      },
      {
        id: "inibitoria", valor: 0.3,
        rotulo: "B) Tutela inibitória/específica contra a continuidade do ilícito (CPC, art. 497, parágrafo único)",
        grupos: [["tutela inibitoria", "inibitoria", "tutela especifica"]],
        fundamento: { leiId: "cpc", numero: "497", rotulo: "CPC · Art. 497" },
      },
      {
        id: "sem-dano", valor: 0.3,
        rotulo: "B) Irrelevante demonstrar dano ou culpa/dolo: basta a conduta contrária ao direito",
        grupos: [["irrelevante", "independe", "nao precisa", "sem prova de dano", "ausencia de dano"], ["dano", "culpa"]],
        fundamento: { leiId: "cpc", numero: "497", rotulo: "CPC · Art. 497" },
      },
    ],
    exemploBom:
      "A) Não. É vedada a comunicação ou o uso compartilhado, entre controladores, de dados de saúde com o objetivo de obter vantagem econômica (LGPD, art. 11, § 4º), e é vedado às operadoras tratar dados de saúde para seleção de riscos na contratação (§ 5º). B) Não impede: cabe tutela inibitória, e para a tutela específica destinada a inibir a continuação do ilícito é irrelevante demonstrar dano ou culpa/dolo (CPC, art. 497, parágrafo único).",
    exemploFraco:
      "A) É lícito, porque as operadoras têm convênio entre si. B) Sem provar prejuízo, Cecília não consegue nenhuma tutela; só resta pedir indenização depois.",
    porqueFraco:
      "Ignora a vedação expressa da LGPD para dados de saúde e confunde tutela inibitória com indenização por dano consumado.",
  },
  {
    id: "oab47-civil-q4",
    origem: "real",
    area: "Civil",
    titulo: "Questão 4 · Cadastro de inadimplentes e ônus dinâmico",
    enunciado:
      "Carla possui, desde julho de 2023, anotação em cadastro de inadimplentes referente à fatura de cartão de crédito por ela efetivamente contratada e não paga, dívida que reconhece e jamais impugnou.\n\nEm fevereiro de 2025, Carla foi surpreendida por uma segunda anotação, lançada pela operadora Telecom Sul S.A., relativa ao contrato de linha móvel celebrado por terceiro mediante o uso de documentos falsificados. Carla nunca manteve uma relação jurídica com a Telecom Sul.\n\nCarla ajuizou ação declaratória de inexistência de débito cumulada com indenização por danos morais e exclusão da anotação. A Telecom Sul contestou sustentando a regularidade da contratação e, na fase de especificação de provas, requereu prova oral e perícia grafotécnica, ambas indeferidas pelo Juízo. O feito foi saneado sem qualquer menção à distribuição do ônus da prova.\n\nNa sentença, o Juiz redistribuiu o ônus da prova, atribuindo à ré o encargo de demonstrar a regularidade da contratação e, por não ter ela se desincumbido, julgou procedentes todos os pedidos, inclusive o de dano moral.\n\nDiante do caso narrado, como advogado(a) da Telecom Sul S.A., responda aos itens a seguir.\nA) É devida a indenização por dano moral em razão da anotação lançada pela Telecom Sul? Justifique. (Valor: 0,65)\nB) É válida a redistribuição do ônus da prova operada apenas na sentença? Justifique. (Valor: 0,60)\nObs.: o(a) examinando(a) deve fundamentar suas respostas. A mera citação do dispositivo legal não confere pontuação.",
    valor: 1.25,
    limiteLinhas: 30,
    fonte: FONTE_OAB47,
    fonteUrl: URL_OAB47,
    fonteHash: HASH_OAB47,
    rubrica: [
      {
        id: "sumula385", valor: 0.4,
        rotulo: "A) Não cabe dano moral com anotação legítima preexistente (Súmula 385 do STJ)",
        grupos: [["sumula 385", "385"], ["preexistente", "anotacao legitima", "inscricao legitima"]],
      },
      {
        id: "cancelamento", valor: 0.25,
        rotulo: "A) Ressalvado o direito ao cancelamento/exclusão da anotação irregular",
        grupos: [["cancelamento", "exclusao da anotacao", "excluir a anotacao"]],
      },
      {
        id: "redistribuicao-invalida", valor: 0.3,
        rotulo: "B) Inválida: distribuição dinâmica exige decisão fundamentada (CPC, art. 373, § 1º)",
        grupos: [["invalida", "nao e valida", "nao valida"], ["decisao fundamentada", "fundamentada"]],
        fundamento: { leiId: "cpc", numero: "373", rotulo: "CPC · Art. 373" },
      },
      {
        id: "tempo-habil", valor: 0.3,
        rotulo: "B) Em momento que permita à parte onerada desincumbir-se do encargo (não na sentença)",
        grupos: [["desincumbir", "tempo habil", "oportunidade"], ["encargo", "sentenca", "surpresa"]],
        fundamento: { leiId: "cpc", numero: "373", rotulo: "CPC · Art. 373" },
      },
    ],
    exemploBom:
      "A) Não. Da anotação irregular em cadastro de proteção ao crédito não cabe indenização por dano moral quando preexistente a legítima inscrição, ressalvado o direito ao cancelamento, conforme a Súmula 385 do STJ. B) Não é válida: a distribuição dinâmica exige decisão fundamentada e proferida em momento que permita à parte onerada desincumbir-se do encargo (CPC, art. 373, § 1º), o que a redistribuição só na sentença não permite.",
    exemploFraco:
      "A) Sim, anotação indevida sempre gera dano moral presumido. B) Sim, o juiz pode redistribuir o ônus quando quiser, inclusive na sentença.",
    porqueFraco:
      "Ignora a Súmula 385 diante da anotação legítima anterior e o requisito temporal/fundamentado do ônus dinâmico.",
  },
];

// Autorais Lexia no formato da 2ª fase — rotuladas, não são prova.
export const DISCURSIVAS_AUTORAIS: QuestaoDiscursiva[] = [
  {
    id: "autoral-cdc42",
    origem: "autoral",
    area: "Consumidor",
    titulo: "Cobrança indevida e repetição em dobro",
    enunciado:
      "Marina pagou, por débito automático, fatura de telefonia de R$ 400,00 que incluía serviço que nunca contratou. Ao reclamar, a operadora reconheceu o erro, mas devolveu apenas os R$ 400,00, sem correção, alegando engano do sistema de faturamento. Como advogado(a) de Marina, responda:\nA) Ela tem direito a receber valor maior que o pago? Justifique. (Valor: 0,65)\nB) A alegação de engano do sistema afasta esse direito? Justifique. (Valor: 0,60)",
    valor: 1.25,
    limiteLinhas: 30,
    rubrica: [
      {
        id: "dobro", valor: 0.4,
        rotulo: "A) Repetição do indébito em dobro do que pagou em excesso (CDC, art. 42, parágrafo único)",
        grupos: [["repeticao do indebito", "dobro"], ["excesso", "indevida", "indevido"]],
        fundamento: { leiId: "cdc", numero: "42", rotulo: "CDC · Art. 42" },
      },
      {
        id: "correcao-juros", valor: 0.25,
        rotulo: "A) Acrescido de correção monetária e juros legais",
        grupos: [["correcao monetaria"], ["juros"]],
        fundamento: { leiId: "cdc", numero: "42", rotulo: "CDC · Art. 42" },
      },
      {
        id: "engano", valor: 0.35,
        rotulo: "B) Só afasta se engano justificável comprovado; erro de sistema da fornecedora não basta",
        grupos: [["engano justificavel"], ["comprov", "nao basta", "onus", "fornecedora", "operadora"]],
        fundamento: { leiId: "cdc", numero: "42", rotulo: "CDC · Art. 42" },
      },
      {
        id: "constrangimento", valor: 0.25,
        rotulo: "B) Cobrança sem exposição a ridículo, constrangimento ou ameaça (CDC, art. 42, caput)",
        grupos: [["sem constrangimento", "nao pode gerar constrangimento", "constrangimento", "ridiculo", "ameaca"]],
        fundamento: { leiId: "cdc", numero: "42", rotulo: "CDC · Art. 42" },
      },
    ],
    exemploBom:
      "A) Sim: o consumidor cobrado em quantia indevida tem direito à repetição do indébito pelo dobro do que pagou em excesso, com correção monetária e juros legais (CDC, art. 42, parágrafo único). B) Não basta alegar erro de sistema: a exceção é o engano justificável, que a fornecedora deve comprovar; a cobrança, ademais, não pode expor o consumidor a constrangimento (art. 42, caput).",
    exemploFraco: "A) Não, devolveu o valor e está tudo certo. B) Erro de computador sempre desculpa a empresa.",
    porqueFraco: "Ignora a repetição em dobro do art. 42 e trata a exceção do engano justificável como automática.",
  },
  {
    id: "autoral-clt71",
    origem: "autoral",
    area: "Trabalho",
    titulo: "Intervalo intrajornada suprimido",
    enunciado:
      "Rafael trabalha 8 horas diárias em centro de distribuição. Por ordem da chefia, faz apenas 20 minutos de intervalo para refeição, embora a jornada ultrapasse 6 horas. Como advogado(a) de Rafael, responda:\nA) Qual intervalo a lei garante e ele foi respeitado? Justifique. (Valor: 0,60)\nB) Qual a consequência da supressão parcial do intervalo? Justifique. (Valor: 0,65)",
    valor: 1.25,
    limiteLinhas: 30,
    rubrica: [
      {
        id: "intervalo-minimo", valor: 0.35,
        rotulo: "A) Jornada acima de 6h: intervalo mínimo de 1 hora (CLT, art. 71, caput)",
        grupos: [["1 hora", "uma hora", "60 minutos"], ["intervalo"]],
        fundamento: { leiId: "clt", numero: "71", rotulo: "CLT · Art. 71" },
      },
      {
        id: "violacao", valor: 0.25,
        rotulo: "A) 20 minutos violam o mínimo legal (salvo acordo/contrato coletivo nos limites da lei)",
        grupos: [["20 minutos", "viol", "nao respeit", "descumpr"]],
        fundamento: { leiId: "clt", numero: "71", rotulo: "CLT · Art. 71" },
      },
      {
        id: "indenizacao-periodo", valor: 0.4,
        rotulo: "B) Indenização do período suprimido (40 minutos) com acréscimo de 50% (CLT, art. 71, § 4º)",
        grupos: [["indeniza", "pagamento"], ["50%", "cinquenta por cento"], ["suprimido", "nao concedido", "periodo"]],
        fundamento: { leiId: "clt", numero: "71", rotulo: "CLT · Art. 71" },
      },
      {
        id: "natureza", valor: 0.25,
        rotulo: "B) Natureza indenizatória da parcela (CLT, art. 71, § 4º)",
        grupos: [["natureza indenizatoria", "indenizatoria"]],
        fundamento: { leiId: "clt", numero: "71", rotulo: "CLT · Art. 71" },
      },
    ],
    exemploBom:
      "A) Em trabalho contínuo acima de 6 horas, o intervalo para repouso ou alimentação é de no mínimo 1 hora (CLT, art. 71, caput); 20 minutos violam o mínimo. B) A supressão parcial gera indenização do período suprimido — 40 minutos — com acréscimo de 50% sobre a remuneração da hora normal, de natureza indenizatória (art. 71, § 4º).",
    exemploFraco: "A) Intervalo é liberalidade da empresa. B) Sem intervalo, ganha hora extra integral do dia todo com reflexos salariais.",
    porqueFraco: "Desconhece o mínimo do art. 71 e erra a consequência vigente: indenização só do período suprimido, natureza indenizatória.",
  },
  {
    id: "autoral-cf37",
    origem: "autoral",
    area: "Constitucional",
    titulo: "Responsabilidade civil do Estado",
    enunciado:
      "Viatura de órgão público, conduzida por servidor em serviço, avançou o sinal e destruiu a motocicleta de Paulo, que estava parado regularmente. O órgão negou indenização alegando que Paulo não provou culpa do motorista. Como advogado(a) de Paulo, responda:\nA) Paulo precisa provar culpa do servidor? Justifique. (Valor: 0,65)\nB) O Estado pode cobrar do servidor o que pagar? Justifique. (Valor: 0,60)",
    valor: 1.25,
    limiteLinhas: 30,
    rubrica: [
      {
        id: "objetiva-estado", valor: 0.4,
        rotulo: "A) Responsabilidade objetiva do Estado por dano de agente em serviço (CF, art. 37, § 6º)",
        grupos: [["responsabilidade objetiva", "objetiva"], ["agente", "servidor"], ["dano"]],
        fundamento: { leiId: "constituicao-federal", numero: "37", rotulo: "CF · Art. 37" },
      },
      {
        id: "sem-culpa", valor: 0.25,
        rotulo: "A) Independe de culpa: bastam dano e nexo causal",
        grupos: [["independe de culpa", "independentemente de culpa", "sem provar culpa", "nao precisa provar culpa"], ["nexo"]],
        fundamento: { leiId: "constituicao-federal", numero: "37", rotulo: "CF · Art. 37" },
      },
      {
        id: "regresso", valor: 0.35,
        rotulo: "B) Direito de regresso contra o agente responsável (CF, art. 37, § 6º)",
        grupos: [["regresso"]],
        fundamento: { leiId: "constituicao-federal", numero: "37", rotulo: "CF · Art. 37" },
      },
      {
        id: "dolo-culpa-agente", valor: 0.25,
        rotulo: "B) Regresso nos casos de dolo ou culpa do agente",
        grupos: [["dolo", "culpa"]],
        fundamento: { leiId: "constituicao-federal", numero: "37", rotulo: "CF · Art. 37" },
      },
    ],
    exemploBom:
      "A) Não: as pessoas jurídicas de direito público respondem objetivamente pelos danos que seus agentes, nessa qualidade, causarem a terceiros (CF, art. 37, § 6º); bastam dano e nexo causal, independentemente de culpa. B) Sim, assegurado o direito de regresso contra o agente responsável nos casos de dolo ou culpa.",
    exemploFraco: "A) Sim, sem culpa provada não há indenização contra o Estado. B) O Estado nunca pode cobrar do servidor.",
    porqueFraco: "Aplica responsabilidade subjetiva ao Estado e ignora o regresso do art. 37, § 6º.",
  },
  {
    id: "autoral-lgpd42",
    origem: "autoral",
    area: "Civil",
    titulo: "Dano por tratamento de dados pessoais",
    enunciado:
      "Loja virtual vazou nome, CPF e histórico de compras de clientes por falha de segurança. Beatriz teve o nome usado em compras fraudulentas e sofreu prejuízo. Como advogado(a) de Beatriz, responda:\nA) Quem responde pelo dano e com que fundamento? Justifique. (Valor: 0,65)\nB) O juiz pode facilitar a prova de Beatriz? Justifique. (Valor: 0,60)",
    valor: 1.25,
    limiteLinhas: 30,
    rubrica: [
      {
        id: "controlador-repara", valor: 0.4,
        rotulo: "A) Controlador/operador que causar dano em violação à LGPD é obrigado a repará-lo (LGPD, art. 42)",
        grupos: [["controlador", "operador"], ["reparar", "repara", "indeniza"], ["dano"]],
        fundamento: { leiId: "lgpd", numero: "42", rotulo: "LGPD · Art. 42" },
      },
      {
        id: "dano-tipos", valor: 0.25,
        rotulo: "A) Dano patrimonial, moral, individual ou coletivo",
        grupos: [["patrimonial", "moral", "individual", "coletivo"]],
        fundamento: { leiId: "lgpd", numero: "42", rotulo: "LGPD · Art. 42" },
      },
      {
        id: "inversao-lgpd", valor: 0.35,
        rotulo: "B) Juiz pode inverter o ônus da prova a favor do titular (LGPD, art. 42, § 2º)",
        grupos: [["inverter o onus", "inversao do onus", "onus da prova"], ["titular", "beatriz", "hipossuficien", "verossimilhanca"]],
        fundamento: { leiId: "lgpd", numero: "42", rotulo: "LGPD · Art. 42" },
      },
      {
        id: "exclusao", valor: 0.25,
        rotulo: "B) Ressalvadas as hipóteses de exclusão de responsabilidade (LGPD, art. 43)",
        grupos: [["exclusao", "excludente", "art. 43", "artigo 43"]],
        fundamento: { leiId: "lgpd", numero: "43", rotulo: "LGPD · Art. 43" },
      },
    ],
    exemploBom:
      "A) O controlador que, no tratamento de dados pessoais, causar dano patrimonial ou moral em violação à LGPD é obrigado a repará-lo (art. 42). B) Sim: no processo civil, o juiz pode inverter o ônus da prova a favor do titular quando verossímil a alegação ou hipossuficiente (art. 42, § 2º), ressalvadas as exclusões do art. 43.",
    exemploFraco: "A) Ninguém responde, vazamento é risco da internet. B) Beatriz prova tudo sozinha, sem nenhuma facilitação.",
    porqueFraco: "Ignora o dever de reparação do art. 42 e a inversão do ônus a favor do titular.",
  },
];

export const DISCURSIVAS: QuestaoDiscursiva[] = [
  ...DISCURSIVAS_REAIS,
  ...DISCURSIVAS_AUTORAIS,
];
