// Questões REAIS de prova oficial pública (2027-01-02): Cebraspe,
// PGE/PR 2024, Procurador do Estado, prova objetiva aplicada em
// 17/11/2024. Caderno e gabarito definitivo oficiais:
// https://cdn.cebraspe.org.br/concursos/PGE_PR_24_PROCURADOR/arquivos/007_PGEPR_001_01.PDF
// https://cdn.cebraspe.org.br/concursos/PGE_PR_24_PROCURADOR/arquivos/GAB_DEFINITIVO_007_PGEPR_001_01.PDF
// Hashes SHA-256 conferidos na coleta: caderno faa28f8f…a3,
// gabarito c57bd619…f5. Anuladas (X no gabarito) ficaram fora.
// Licença/uso: questão de concurso público com fonte citada, tese
// do ato oficial (Lei 9.610/1998, art. 8º, IV); nenhuma licença da
// banca foi concedida nem é alegada — uso comercial em app pago
// pede confirmação de advogado (ver ATRIBUICOES.md). Enunciado e
// alternativas são os da prova; o "porque" é da Lexia, ligado ao
// artigo do pacote. Alternativas são embaralhadas na exibição.
import type { Questao } from "./questoes.ts";

const QUESTOES_REAIS_CEBRASPE_PGE_PR_2024: Questao[] = [
  {
    "id": "real-cebraspe-pgepr24-q2",
    "leiId": "constituicao-federal",
    "numero": "5",
    "ref": "CF/88 · Art. 5º",
    "area": "Constitucional",
    "q": "Em relação a tratados e convenções internacionais sobre direitos humanos, assinale a opção correta.",
    "alts": [
      "Os tratados internacionais de direitos humanos não podem ser utilizados para complementar normas do direito interno brasileiro.",
      "A proteção dos direitos humanos no sistema constitucional brasileiro decorre da aplicação sistemática das normas internas em conjunto com as normas dos tratados internacionais de direitos humanos que o Brasil subscreve.",
      "A eficácia da proteção dos direitos humanos depende de expressa previsão nas normas.",
      "No sistema brasileiro, todos os tratados internacionais de direitos humanos têm status de emenda constitucional.",
      "A dignidade humana, embora considerada um vetor interpretativo das normas jurídicas, não é reconhecida como princípio jurídico."
    ],
    "certa": 1,
    "porque": "Tratados de direitos humanos complementam o direito interno; só têm status de emenda se aprovados pelo rito do art. 5º, § 3º.",
    "origem": "real",
    "fonte": "Cebraspe · PGE/PR 2024 · Procurador do Estado · Questão 2"
  },
  {
    "id": "real-cebraspe-pgepr24-q6",
    "leiId": "constituicao-federal",
    "numero": "102",
    "ref": "CF/88 · Art. 102",
    "area": "Constitucional",
    "q": "Assinale a opção correta relativamente à arguição de descumprimento de preceito fundamental (ADPF).",
    "alts": [
      "Cabe ao Congresso Nacional, mediante lei ordinária, definir os preceitos fundamentais passíveis de proteção por ADPF.",
      "A ADPF é ação destinada à reparação de lesões a preceitos constitucionais, de modo que não admite finalidade preventiva.",
      "Em regra, se contra lei municipal couber ação direta de inconstitucionalidade (ADI) perante tribunal de justiça, não caberá ADPF.",
      "Por meio da ADPF, podem-se impugnar tanto atos do poder público quanto atos de pessoas privadas praticados enquanto estas atuavam estritamente nessa condição.",
      "O objeto da ADPF é necessariamente ato de natureza normativa."
    ],
    "certa": 2,
    "porque": "ADPF é subsidiária: havendo ADI cabível contra a lei municipal no tribunal de justiça, em regra não cabe ADPF (CF, art. 102, § 1º).",
    "origem": "real",
    "fonte": "Cebraspe · PGE/PR 2024 · Procurador do Estado · Questão 6"
  },
  {
    "id": "real-cebraspe-pgepr24-q7",
    "leiId": "constituicao-federal",
    "numero": "225",
    "ref": "CF/88 · Art. 225",
    "area": "Constitucional",
    "q": "De acordo com as disposições da Constituição Federal de 1988 acerca do meio ambiente e a jurisprudência do STF correlata, julgue os itens subsequentes. I A repartição constitucional de competências, por ser matéria que diz respeito à estrutura da Federação, não guarda relação com a defesa do meio ambiente. II A princípio, lei estadual não pode criar formas de licenciamento ambiental para atividades potencialmente poluidoras se disso resultar flexibilização das regras federais sobre o tema. III Lei estadual pode prever a dispensa do estudo de impacto ambiental para atividade econômica em área de floresta e de reflorestamento. IV Segundo o STF, leis locais podem, validamente, autorizar práticas culturais que causem sofrimento a animais. Assinale a opção correta.",
    "alts": [
      "Apenas o item II está certo.",
      "Apenas o item III está certo.",
      "Apenas os itens I, II e IV estão certos.",
      "Apenas os itens I, III e IV estão certos.",
      "Todos os itens estão certos."
    ],
    "certa": 0,
    "porque": "Só o item II está certo: lei estadual não pode flexibilizar o licenciamento ambiental federal (CF, art. 225).",
    "origem": "real",
    "fonte": "Cebraspe · PGE/PR 2024 · Procurador do Estado · Questão 7"
  },
  {
    "id": "real-cebraspe-pgepr24-q8",
    "leiId": "constituicao-federal",
    "numero": "196",
    "ref": "CF/88 · Art. 196",
    "area": "Constitucional",
    "q": "Considerando a jurisprudência do STF pertinente ao direito à saúde, assinale a opção correta.",
    "alts": [
      "Serviços de saúde pública não podem ser prestados por organizações sociais ou organizações da sociedade civil de interesse público.",
      "O STF entende não caber ao Poder Judiciário interferir em políticas públicas de saúde, em razão do princípio da separação dos poderes.",
      "A pessoa interessada em obter acesso a medicamento pela via judicial deve ajuizar ação contra as três esferas de entes da Federação.",
      "Se uma pessoa contratante de plano de saúde privado obtiver atendimento no Sistema Único de Saúde (SUS) para procedimento que seria de responsabilidade da empresa responsável pelo plano de saúde, não caberá o ressarcimento do SUS por tal empresa, dado o direito do paciente de escolher onde buscar tratamento.",
      "São admissíveis, em princípio, ações judiciais nas quais se postule o fornecimento de medicamento sem registro na Agência Nacional de Vigilância Sanitária (ANVISA)."
    ],
    "certa": 4,
    "porque": "A saúde é direito de todos e dever do Estado (CF, art. 196); em princípio, admite-se ação por medicamento sem registro na ANVISA.",
    "origem": "real",
    "fonte": "Cebraspe · PGE/PR 2024 · Procurador do Estado · Questão 8"
  },
  {
    "id": "real-cebraspe-pgepr24-q14",
    "leiId": "licitacoes",
    "numero": "141",
    "ref": "Lei 14.133/2021 · Art. 141",
    "area": "Administrativo",
    "q": "A respeito de licitações e contratos administrativos sob a égide da Lei n.º 14.133/2021, assinale a opção correta.",
    "alts": [
      "A prática ilícita do superfaturamento ocorre quando o preço orçado para licitação é expressivamente superior aos preços referenciais de mercado.",
      "Com a edição da citada lei, foi superada a distinção entre atividade-meio e atividade-fim, dada a previsão legal da possibilidade de terceirização dos serviços das duas formas de atividades.",
      "Nas compras, é vedada a exigência de amostra do bem antes da fase de julgamento das propostas ou de lances, a fim de se evitar a restrição da competitividade.",
      "Para a alteração da ordem cronológica de pagamentos, são imprescindíveis a justificativa prévia da autoridade competente e a comunicação posterior ao órgão de controle interno da administração pública e ao tribunal de contas competente.",
      "No registro de preços com indicação limitada a unidades de contratação, sem indicação do total a ser adquirido, a participação de outro órgão na ata deverá ser precedida de aceitação do órgão gerenciador e do fornecedor."
    ],
    "certa": 3,
    "porque": "Alterar a ordem cronológica de pagamentos exige justificativa prévia e comunicação ao controle interno e ao tribunal de contas (Lei 14.133/2021, art. 141).",
    "origem": "real",
    "fonte": "Cebraspe · PGE/PR 2024 · Procurador do Estado · Questão 14"
  },
  {
    "id": "real-cebraspe-pgepr24-q15",
    "leiId": "constituicao-federal",
    "numero": "37",
    "ref": "CF/88 · Art. 37",
    "area": "Administrativo",
    "q": "Acerca da responsabilidade civil extracontratual do Estado, assinale a opção correta, considerando, no que couber, o entendimento do STF.",
    "alts": [
      "É subsidiária a responsabilidade do Estado por danos causados por pessoas jurídicas de direito privado prestadoras de serviço público a terceiros usuários e não usuários do serviço, apesar da natureza objetiva da obrigação.",
      "No direito positivo do Brasil, falta norma expressa acerca da responsabilidade civil do Estado por atos judiciais, por isso sua análise jurídica é feita com base em fontes doutrinárias e jurisprudenciais.",
      "Havendo lesão a particular por ato que configura improbidade administrativa, eventual ação regressiva do Estado contra o agente público ímprobo, tenha ele agido culposa ou dolosamente, será imprescritível.",
      "A pessoa física delegatária de serviço público responderá objetivamente pelos danos que causar no desempenho de suas funções.",
      "Quanto à ação regressiva, o STF afastou a aplicação da teoria da dupla garantia, por entendê-la contrária ao direito fundamental de acesso da pessoa lesada ao Poder Judiciário."
    ],
    "certa": 0,
    "porque": "A responsabilidade do Estado é objetiva (CF, art. 37, § 6º) e subsidiária quando o dano é de prestadora privada de serviço público.",
    "origem": "real",
    "fonte": "Cebraspe · PGE/PR 2024 · Procurador do Estado · Questão 15"
  },
  {
    "id": "real-cebraspe-pgepr24-q27",
    "leiId": "constituicao-federal",
    "numero": "155",
    "ref": "CF/88 · Art. 155",
    "area": "Tributário",
    "q": "Com relação à seletividade aplicável ao ICMS, assinale a opção correta conforme a Constituição Federal de 1988 (CF) e a jurisprudência do STF.",
    "alts": [
      "A técnica da seletividade do ICMS pressupõe menores alíquotas quanto mais supérfluos forem os bens e serviços.",
      "Segundo a jurisprudência do STF, a calibragem das alíquotas do ICMS, quando presente sua seletividade em função da essencialidade da mercadoria ou do serviço, deve considerar exclusivamente a qualidade intrínseca da mercadoria ou do serviço.",
      "As operações relativas aos combustíveis, ao gás natural, à energia elétrica, às comunicações e ao transporte coletivo são, por força de lei, consideradas essenciais, razão pela qual as alíquotas do ICMS incidente sobre elas não podem ser superiores às aplicáveis às operações em geral.",
      "Aplica-se ao ICMS o mesmo regime constitucional da seletividade aplicado ao IPI, sendo imperativa a observância da técnica quando da instituição daquele imposto estadual.",
      "Caso decida por implementar a seletividade em relação ao ICMS, o legislador estadual terá irrestrita discricionariedade para eleger as alíquotas dos produtos e serviços."
    ],
    "certa": 2,
    "porque": "Combustíveis, gás natural, energia elétrica, comunicações e transporte coletivo são essenciais por lei, com teto de alíquota do ICMS (CF, art. 155, § 2º).",
    "origem": "real",
    "fonte": "Cebraspe · PGE/PR 2024 · Procurador do Estado · Questão 27"
  },
  {
    "id": "real-cebraspe-pgepr24-q36",
    "leiId": "cpc",
    "numero": "835",
    "ref": "CPC · Art. 835",
    "area": "Processo",
    "q": "A respeito da penhora sobre o faturamento segundo a jurisprudência dos tribunais superiores, assinale a opção correta.",
    "alts": [
      "A penhora sobre o faturamento é equiparada à penhora em dinheiro.",
      "A autoridade judicial pode aplicar em abstrato o princípio da menor onerosidade quando entender incabível a penhora sobre o faturamento.",
      "A penhora sobre o faturamento, em atenção ao princípio da preservação da empresa, deve ser a última ratio, somente podendo ser realizada após a comprovação do esgotamento das diligências para localização de bens.",
      "A penhora sobre o faturamento empresarial não poderá ocorrer sem a observância da ordem de classificação estabelecida em lei.",
      "Admite-se a penhora sobre o faturamento ainda que os bens já penhorados não sejam de difícil alienação."
    ],
    "certa": 4,
    "porque": "Penhora sobre faturamento é admitida ainda que os bens já penhorados não sejam de difícil alienação (CPC, art. 835).",
    "origem": "real",
    "fonte": "Cebraspe · PGE/PR 2024 · Procurador do Estado · Questão 36"
  },
  {
    "id": "real-cebraspe-pgepr24-q50",
    "leiId": "cpc",
    "numero": "332",
    "ref": "CPC · Art. 332",
    "area": "Processo",
    "q": "Considerando as regras de direito processual civil pertinentes à improcedência liminar do pedido, à resposta do réu, à intervenção de terceiros e ao valor da causa, julgue os seguintes itens. I A reconvenção pode ser proposta contra o autor da demanda originária e terceiro, bem como pode ser proposta pelo réu em litisconsórcio com terceiro. II É nulo o pronunciamento do magistrado que tenha julgado liminarmente improcedente o pedido do autor antes da citação do réu. III No caso de denunciação da lide realizada pela parte autora na petição inicial, o litisdenunciado pode assumir a posição de litisconsorte do denunciante, acrescentando novos argumentos à petição inicial, para que, posteriormente, seja citado o réu. IV A correção do valor da causa, quando fixado de forma equivocada pelo autor, pode ocorrer tanto por iniciativa do réu, por meio de impugnação do valor da causa, quanto de ofício e por arbitramento pelo órgão jurisdicional. Estão certos apenas os itens",
    "alts": [
      "I e II.",
      "I e IV.",
      "II e III.",
      "I, III e IV.",
      "II, III e IV."
    ],
    "certa": 3,
    "porque": "Estão certos os itens I, III e IV sobre improcedência liminar e temas correlatos (CPC, art. 332).",
    "origem": "real",
    "fonte": "Cebraspe · PGE/PR 2024 · Procurador do Estado · Questão 50"
  },
  {
    "id": "real-cebraspe-pgepr24-q57",
    "leiId": "cpc",
    "numero": "674",
    "ref": "CPC · Art. 674",
    "area": "Processo",
    "q": "A empresa pública estadual X é credora da exportadora Y, sendo a dívida garantida por hipoteca do bem imóvel W, de propriedade da devedora. Após a averbação da hipoteca no registro de imóveis, a exportadora Y foi citada em execução de título extrajudicial promovida pela instituição bancária Z e, durante o trâmite da execução, o bem imóvel W foi penhorado. Nessa situação hipotética, caso a empresa pública estadual X, que não participa da ação de execução nem foi intimada dos atos expropriatórios, deseje tomar providência para resguardar seu direito de preferência, ela deverá valer-se, de acordo com o CPC, da seguinte medida judicial:",
    "alts": [
      "intervenção anômala.",
      "denunciação da lide.",
      "embargos à execução.",
      "embargos de terceiro.",
      "oposição."
    ],
    "certa": 3,
    "porque": "Terceiro que sofre constrição indevida sobre bem seu defende-se por embargos de terceiro (CPC, art. 674).",
    "origem": "real",
    "fonte": "Cebraspe · PGE/PR 2024 · Procurador do Estado · Questão 57"
  },
  {
    "id": "real-cebraspe-pgepr24-q58",
    "leiId": "codigo-civil",
    "numero": "1647",
    "ref": "CC · Art. 1.647",
    "area": "Civil",
    "q": "João locou imóvel de sua propriedade ao estado do Paraná, pelo prazo de quinze anos, sem a vênia de sua esposa. Nessa situação hipotética,",
    "alts": [
      "o contrato existe, mas carece dos elementos de validade e de eficácia.",
      "o prazo excedente a dez anos será considerado não escrito.",
      "a esposa de João está desobrigada da observância do prazo excedente a dez anos.",
      "o contrato é nulo de pleno direito, por ausência de vênia conjugal.",
      "o contrato está passível de anulação pela esposa de João, por falta de formalidade legal."
    ],
    "certa": 2,
    "porque": "Locação de imóvel comum por mais de dez anos exige vênia conjugal; sem ela, o cônjuge fica desobrigado do prazo excedente (CC, art. 1.647).",
    "origem": "real",
    "fonte": "Cebraspe · PGE/PR 2024 · Procurador do Estado · Questão 58"
  },
  {
    "id": "real-cebraspe-pgepr24-q61",
    "leiId": "codigo-civil",
    "numero": "674",
    "ref": "CC · Art. 674",
    "area": "Civil",
    "q": "Maria recebeu de Carla, mediante instrumento público, poderes para praticar, em seu nome, atos em nome de Carla. Em referência a essa situação hipotética, assinale a opção correta.",
    "alts": [
      "Por eventuais somas que deva entregar à Carla e não o fizer, Maria pagará juros, contabilizados desde o momento em que constatado o abuso.",
      "Se Maria, utilizando crédito de Carla, comprar, em nome próprio, algo que deveria comprar para Carla, por assim ter sido expressamente designado no mandato, Carla poderá ajuizar ação para obrigá-la a ressarcir a quantia equivalente ao bem em pecúnia, uma vez que Maria não pode ser obrigada à entrega da coisa comprada.",
      "É exigido instrumento público para substabelecimento.",
      "Caso Carla faleça, Maria poderá, mesmo assim, concluir o negócio já começado.",
      "Maria responderá pelos danos causados por eventual substabelecido, ainda que não tenha agido com culpa na escolha deste ou nas instruções dadas a ele."
    ],
    "certa": 3,
    "porque": "Morto o mandante, o mandatário pode concluir o negócio já começado, se houver perigo na demora (CC, art. 674).",
    "origem": "real",
    "fonte": "Cebraspe · PGE/PR 2024 · Procurador do Estado · Questão 61"
  },
  {
    "id": "real-cebraspe-pgepr24-q62",
    "leiId": "codigo-civil",
    "numero": "356",
    "ref": "CC · Art. 356",
    "area": "Civil",
    "q": "Em razão de contrato, Marco se obrigou a pagar a Fábio dez mil reais. No entanto, Marco não pôde cumprir a obrigação pactuada, e Fábio aceitou o cumprimento na forma de prestação de serviços. Nesse caso hipotético, configurou-se a",
    "alts": [
      "compensação.",
      "sub-rogação convencional.",
      "novação objetiva.",
      "transação.",
      "dação em pagamento."
    ],
    "certa": 4,
    "porque": "Aceitar prestação diversa da devida, com consentimento do credor, é dação em pagamento (CC, art. 356).",
    "origem": "real",
    "fonte": "Cebraspe · PGE/PR 2024 · Procurador do Estado · Questão 62"
  },
  {
    "id": "real-cebraspe-pgepr24-q63",
    "leiId": "lindb",
    "numero": "9",
    "ref": "LINDB · Art. 9º",
    "area": "Civil",
    "q": "De acordo com a Lei de Introdução às Normas do Direito Brasileiro, a obrigação resultante de contrato reputa-se constituída no lugar onde",
    "alts": [
      "residir o aceitante.",
      "residir o proponente.",
      "foi proposta.",
      "foi firmada.",
      "tiver que ser cumprida."
    ],
    "certa": 1,
    "porque": "A obrigação contratual reputa-se constituída no lugar em que residir o proponente (LINDB, art. 9º, § 2º).",
    "origem": "real",
    "fonte": "Cebraspe · PGE/PR 2024 · Procurador do Estado · Questão 63"
  },
  {
    "id": "real-cebraspe-pgepr24-q64",
    "leiId": "codigo-civil",
    "numero": "123",
    "ref": "CC · Art. 123",
    "area": "Civil",
    "q": "Estipulada em negócio jurídico condição de não fazer coisa impossível, esta será considerada",
    "alts": [
      "inexistente.",
      "anulável, apenas se resolutiva.",
      "ineficaz.",
      "anulável.",
      "nula."
    ],
    "certa": 0,
    "porque": "Condição de não fazer coisa impossível é tida por inexistente (CC, art. 123).",
    "origem": "real",
    "fonte": "Cebraspe · PGE/PR 2024 · Procurador do Estado · Questão 64"
  },
  {
    "id": "real-cebraspe-pgepr24-q65",
    "leiId": "codigo-civil",
    "numero": "202",
    "ref": "CC · Art. 202",
    "area": "Civil",
    "q": "A prescrição será interrompida, somente uma vez, se",
    "alts": [
      "constatado que a parte autora estava casada com o réu na época da ocorrência do ato danoso que ensejou a ação.",
      "o autor estiver servindo nas Forças Armadas, em tempo de guerra.",
      "comprovada incapacidade absoluta do autor.",
      "o autor estiver ausente do país por motivo de estar em serviço público da União.",
      "houver qualquer ato inequívoco que importe reconhecimento do direito pelo devedor."
    ],
    "certa": 4,
    "porque": "A prescrição interrompe-se, uma só vez, por ato inequívoco de reconhecimento do direito pelo devedor (CC, art. 202, VI).",
    "origem": "real",
    "fonte": "Cebraspe · PGE/PR 2024 · Procurador do Estado · Questão 65"
  },
  {
    "id": "real-cebraspe-pgepr24-q66",
    "leiId": "codigo-civil",
    "numero": "967",
    "ref": "CC · Art. 967",
    "area": "Empresarial",
    "q": "Acerca da caracterização, da inscrição e da capacidade do empresário, assinale a opção correta.",
    "alts": [
      "O exercício de atividade própria de empresário por pessoa legalmente impedida de fazê-lo não enseja a sua responsabilização pelas obrigações contraídas nessa circunstância.",
      "O empresário casado em regime de comunhão universal de bens depende da outorga conjugal para alienar os imóveis que integrem o patrimônio da empresa.",
      "É obrigatória a inscrição do empresário, antes do início de sua atividade, no registro público de empresas mercantis da respectiva sede.",
      "A inscrição do empresário no registro público de empresas mercantis da respectiva sede é condição para a sua caracterização como empresário.",
      "O empresário poderá inscrever estabelecimento secundário em local sujeito à jurisdição de registro público de empresas mercantis diverso daquele onde está sediado, sem a necessidade de averbação daquela inscrição no registro da respectiva sede."
    ],
    "certa": 2,
    "porque": "A inscrição do empresário no registro público de empresas mercantis é obrigatória antes do início da atividade (CC, art. 967).",
    "origem": "real",
    "fonte": "Cebraspe · PGE/PR 2024 · Procurador do Estado · Questão 66"
  },
  {
    "id": "real-cebraspe-pgepr24-q68",
    "leiId": "codigo-civil",
    "numero": "1063",
    "ref": "CC · Art. 1.063",
    "area": "Empresarial",
    "q": "Acerca das sociedades limitadas, assinale a opção correta.",
    "alts": [
      "A renúncia de administrador torna-se eficaz, em relação à sociedade, desde o momento em que esta toma conhecimento da comunicação escrita do renunciante.",
      "A designação de administradores não sócios dependerá da aprovação unânime dos sócios, em qualquer hipótese.",
      "A responsabilidade de cada sócio restringe-se ao valor de suas quotas, mas todos respondem, subsidiariamente ao sócio majoritário, pela integralização do capital social.",
      "Os sócios respondem pessoalmente pela exata estimação de bens por eles conferidos ao capital social, permitida a contribuição em prestação de serviços.",
      "A administração atribuída no contrato a todos os sócios se estende de pleno direito aos que posteriormente adquiram essa qualidade."
    ],
    "certa": 0,
    "porque": "A renúncia de administrador vale perante a sociedade desde que ela toma conhecimento da comunicação escrita (CC, art. 1.063).",
    "origem": "real",
    "fonte": "Cebraspe · PGE/PR 2024 · Procurador do Estado · Questão 68"
  },
  {
    "id": "real-cebraspe-pgepr24-q70",
    "leiId": "falencias",
    "numero": "6",
    "ref": "Lei 11.101/2005 · Art. 6º",
    "area": "Empresarial",
    "q": "Considerando as disposições gerais e comuns à recuperação judicial e à falência previstas na Lei n.º 11.101/2005, assinale a opção correta.",
    "alts": [
      "A decretação da falência ou o deferimento do processamento da recuperação judicial não suspende o curso da prescrição das obrigações do devedor.",
      "A decretação da falência ou o deferimento do processamento da recuperação judicial suspende as execuções ajuizadas contra o devedor relativas a créditos ou obrigações sujeitas à recuperação judicial ou à falência.",
      "A disciplina da referida lei sobre o processo de falência e recuperação judicial alcança as sociedades de plano de assistência à saúde.",
      "É incompetente para deferir a recuperação judicial ou decretar a falência o juízo do local da filial de empresa sediada fora do Brasil.",
      "As despesas que os credores fizerem para tomar parte no processo são exigíveis na recuperação judicial ou na falência."
    ],
    "certa": 1,
    "porque": "Falência decretada ou recuperação deferida suspende as execuções contra o devedor por créditos sujeitos ao concurso (Lei 11.101/2005, art. 6º).",
    "origem": "real",
    "fonte": "Cebraspe · PGE/PR 2024 · Procurador do Estado · Questão 70"
  },
  {
    "id": "real-cebraspe-pgepr24-q72",
    "leiId": "constituicao-federal",
    "numero": "7",
    "ref": "CF/88 · Art. 7º",
    "area": "Trabalho",
    "q": "Considerando os direitos dos trabalhadores assegurados pelo art. 7.º da Constituição Federal de 1988, assinale a opção correta.",
    "alts": [
      "É direito dos trabalhadores urbanos e rurais a assistência gratuita a seus filhos e dependentes, desde o nascimento até os cinco anos de idade, em creches e pré-escolas.",
      "É garantida ao trabalhador a irredutibilidade do salário, sendo vedada sua redução por meio de acordo ou convenção coletiva de trabalho.",
      "Aos trabalhadores, exceto os que percebem remuneração variável, é garantido salário nunca inferior ao mínimo.",
      "O salário-família é direito constitucional exclusivo dos trabalhadores urbanos de baixa renda que tenham dependentes.",
      "Entre os direitos dos trabalhadores urbanos e rurais, para a melhoria de sua condição social, inclui-se o recebimento de seguro-desemprego em caso de desemprego voluntário."
    ],
    "certa": 0,
    "porque": "Assistência gratuita a filhos e dependentes até cinco anos, em creches e pré-escolas, é direito do trabalhador (CF, art. 7º, XXV).",
    "origem": "real",
    "fonte": "Cebraspe · PGE/PR 2024 · Procurador do Estado · Questão 72"
  },
  {
    "id": "real-cebraspe-pgepr24-q74",
    "leiId": "clt",
    "numero": "2",
    "ref": "CLT · Art. 2º",
    "area": "Trabalho",
    "q": "Assinale a opção correta acerca da sucessão de empregadores na relação de emprego.",
    "alts": [
      "O sócio retirante responderá, de forma subsidiária, por fraudes relativas à alteração societária cometidas com o intuito de o empregador furtar-se a obrigações trabalhistas.",
      "A sucessão trabalhista caracteriza-se pela transferência da titularidade da empresa ou do estabelecimento para outro grupo societário, de modo que a nova empresa formada, denominada sucessora, não assume as obrigações trabalhistas contraídas pela empresa sucedida.",
      "Sempre que uma ou mais empresas, cada qual com personalidade jurídica própria, estiver sob a direção, o controle ou a administração de outra, ou integrar grupo econômico, mesmo que resguardada a autonomia de cada uma, elas serão responsáveis subsidiariamente pelas obrigações decorrentes da relação de emprego.",
      "A responsabilidade do sócio retirante pelas obrigações trabalhistas da sociedade contraídas no período em que ele figurou como sócio é solidária, porém ele somente responde por elas em ações ajuizadas até dois anos depois de averbada a modificação do contrato.",
      "Para a configuração do grupo econômico, não basta a mera identidade de sócios, sendo necessárias a demonstração do interesse integrado, a efetiva comunhão de interesses e a atuação conjunta das empresas dele integrantes."
    ],
    "certa": 4,
    "porque": "Grupo econômico exige interesse integrado, comunhão de interesses e atuação conjunta; mera identidade de sócios não basta (CLT, art. 2º, § 3º).",
    "origem": "real",
    "fonte": "Cebraspe · PGE/PR 2024 · Procurador do Estado · Questão 74"
  },
  {
    "id": "real-cebraspe-pgepr24-q75",
    "leiId": "clt",
    "numero": "3",
    "ref": "CLT · Art. 3º",
    "area": "Trabalho",
    "q": "São requisitos do vínculo empregatício",
    "alts": [
      "a subordinação do prestador ao tomador do serviço; a não eventualidade da prestação do serviço; a prestação do serviço por pessoa física; a impessoalidade do prestador do serviço; e a onerosidade da prestação do serviço.",
      "a subordinação do prestador ao tomador do serviço; a não eventualidade da prestação do serviço; a prestação do serviço por pessoa física ou jurídica; a pessoalidade do prestador do serviço; e a onerosidade da prestação do serviço.",
      "a subordinação do prestador ao tomador do serviço; a não eventualidade da prestação do serviço; a prestação do serviço por pessoa física; a pessoalidade do prestador do serviço; e a onerosidade da prestação do serviço.",
      "a subordinação do prestador ao tomador do serviço; a efetiva prestação do serviço, de forma eventual ou não; a prestação do serviço por pessoa física; a pessoalidade do prestador do serviço; e a onerosidade da prestação do serviço.",
      "a subordinação do prestador ao tomador do serviço; a efetiva prestação do serviço, de forma eventual ou não; a prestação do serviço por pessoa física; a impessoalidade do prestador do serviço; e a onerosidade da prestação do serviço."
    ],
    "certa": 2,
    "porque": "Vínculo empregatício: pessoa física, pessoalidade, não eventualidade, subordinação e onerosidade (CLT, art. 3º).",
    "origem": "real",
    "fonte": "Cebraspe · PGE/PR 2024 · Procurador do Estado · Questão 75"
  },
  {
    "id": "real-cebraspe-pgepr24-q77",
    "leiId": "clt",
    "numero": "611",
    "ref": "CLT · Art. 611",
    "area": "Trabalho",
    "q": "Acerca da organização sindical, do conceito de categoria e das convenções coletivas de trabalho, assinale a opção correta conforme a legislação trabalhista e a jurisprudência do TST.",
    "alts": [
      "Convenção coletiva de trabalho é o acordo de caráter normativo pelo qual dois ou mais sindicatos representativos de categorias econômicas e profissionais estipulam condições de trabalho aplicáveis, no âmbito das respectivas representações, às relações individuais de trabalho.",
      "Poderá ser reconhecido mais de um sindicato representativo da mesma categoria econômica ou profissional, ou profissão liberal, em uma dada base territorial.",
      "A eleição para cargos de diretoria e do conselho fiscal será realizada por escrutínio secreto, durante pelo menos doze horas contínuas, na sede do sindicato, na de suas delegacias e seções e nos principais locais de trabalho, onde funcionarão as mesas coletoras designadas pelos delegados regionais do trabalho.",
      "A similitude de condições de vida oriunda da profissão ou do trabalho em comum, em situação de emprego na mesma atividade econômica ou em atividades econômicas similares ou conexas, compõe a expressão social elementar compreendida como categoria econômica.",
      "A administração do sindicato será exercida por uma diretoria, constituída por até sete membros, e por um conselho fiscal, composto de dois membros, sendo todos esses membros eleitos pela assembleia geral."
    ],
    "certa": 0,
    "porque": "Convenção coletiva é o acordo normativo entre sindicatos de categorias econômicas e profissionais (CLT, art. 611).",
    "origem": "real",
    "fonte": "Cebraspe · PGE/PR 2024 · Procurador do Estado · Questão 77"
  },
  {
    "id": "real-cebraspe-pgepr24-q79",
    "leiId": "clt",
    "numero": "852",
    "ref": "CLT · Art. 852-A",
    "area": "Trabalho",
    "q": "Em procedimento sumaríssimo na justiça do trabalho, pode ser parte",
    "alts": [
      "uma fundação pública.",
      "uma autarquia estadual.",
      "um município.",
      "um sindicato.",
      "o Distrito Federal."
    ],
    "certa": 3,
    "porque": "No sumaríssimo não são partes União, autarquias e fundações públicas; sindicato pode ser parte (CLT, art. 852-A).",
    "origem": "real",
    "fonte": "Cebraspe · PGE/PR 2024 · Procurador do Estado · Questão 79"
  },
  {
    "id": "real-cebraspe-pgepr24-q80",
    "leiId": "clt",
    "numero": "897",
    "ref": "CLT · Art. 897",
    "area": "Trabalho",
    "q": "Contra despacho que denegue a interposição de recurso trabalhista,",
    "alts": [
      "cabe agravo de instrumento.",
      "não cabe recurso.",
      "cabe agravo interno.",
      "cabe mandado de segurança.",
      "cabe agravo de petição."
    ],
    "certa": 0,
    "porque": "Contra despacho que denega recurso trabalhista cabe agravo de instrumento (CLT, art. 897, b).",
    "origem": "real",
    "fonte": "Cebraspe · PGE/PR 2024 · Procurador do Estado · Questão 80"
  },
  {
    "id": "real-cebraspe-pgepr24-q82",
    "leiId": "clt",
    "numero": "836",
    "ref": "CLT · Art. 836",
    "area": "Trabalho",
    "q": "Conforme expressa previsão da Consolidação das Leis do Trabalho (CLT), a ação rescisória trabalhista se sujeita ao",
    "alts": [
      "depósito de 20% do valor da condenação, salvo se o autor for a fazenda pública ou for beneficiário da gratuidade de justiça.",
      "depósito prévio de 20% do valor da causa, salvo prova de miserabilidade jurídica do autor.",
      "depósito prévio de 5% do valor da causa, salvo prova de miserabilidade jurídica do autor.",
      "depósito de 5% do valor da condenação, salvo se o autor for a fazenda pública ou for beneficiário da gratuidade de justiça.",
      "depósito prévio de 10% do valor da causa, salvo se o autor for a fazenda pública ou for beneficiário da gratuidade de justiça."
    ],
    "certa": 1,
    "porque": "A rescisória trabalhista exige depósito prévio de 20% do valor da causa, salvo miserabilidade jurídica (CLT, art. 836).",
    "origem": "real",
    "fonte": "Cebraspe · PGE/PR 2024 · Procurador do Estado · Questão 82"
  },
  {
    "id": "real-cebraspe-pgepr24-q83",
    "leiId": "clt",
    "numero": "769",
    "ref": "CLT · Art. 769",
    "area": "Trabalho",
    "q": "No processo trabalhista, caso seja indeferida a tutela provisória antes da sentença, caberá",
    "alts": [
      "mandado de segurança.",
      "recurso ordinário.",
      "agravo de petição.",
      "agravo de instrumento.",
      "recurso de revista."
    ],
    "certa": 0,
    "porque": "Indeferida a tutela provisória antes da sentença no processo trabalhista, o remédio é o mandado de segurança.",
    "origem": "real",
    "fonte": "Cebraspe · PGE/PR 2024 · Procurador do Estado · Questão 83"
  },
  {
    "id": "real-cebraspe-pgepr24-q84",
    "leiId": "clt",
    "numero": "821",
    "ref": "CLT · Art. 821",
    "area": "Trabalho",
    "q": "Com base na CLT, assinale a opção que apresenta, respectivamente, o número máximo de testemunhas que cada parte pode indicar na instrução do processo trabalhista pelo rito ordinário e o tempo máximo disponível, após o término dessa instrução, para cada parte aduzir razões finais, se o quiser.",
    "alts": [
      "três testemunhas; dez minutos",
      "cinco testemunhas; quinze minutos",
      "duas testemunhas; cinco minutos",
      "duas testemunhas; dez minutos",
      "três testemunhas; cinco minutos"
    ],
    "certa": 0,
    "porque": "No rito ordinário, cada parte indica no máximo três testemunhas e as razões finais são de dez minutos (CLT, arts. 821 e 850).",
    "origem": "real",
    "fonte": "Cebraspe · PGE/PR 2024 · Procurador do Estado · Questão 84"
  },
  {
    "id": "real-cebraspe-pgepr24-q85",
    "leiId": "clt",
    "numero": "899",
    "ref": "CLT · Art. 899",
    "area": "Trabalho",
    "q": "No rito ordinário do processo trabalhista, os recursos devem ser interpostos por simples petição, tendo, em regra geral, efeito",
    "alts": [
      "devolutivo e suspensivo, permitida a execução provisória até a sentença de liquidação.",
      "devolutivo apenas, não sendo permitida a execução provisória.",
      "devolutivo e suspensivo, não sendo permitida a execução provisória.",
      "devolutivo apenas, permitida a execução provisória até a penhora.",
      "devolutivo apenas, permitida a execução provisória até a sentença de liquidação."
    ],
    "certa": 3,
    "porque": "Recursos trabalhistas têm, em regra, só efeito devolutivo, permitida execução provisória até a penhora (CLT, art. 899).",
    "origem": "real",
    "fonte": "Cebraspe · PGE/PR 2024 · Procurador do Estado · Questão 85"
  },
  {
    "id": "real-cebraspe-pgepr24-q96",
    "leiId": "constituicao-federal",
    "numero": "22",
    "ref": "CF/88 · Art. 22",
    "area": "Constitucional",
    "q": "Determinado estado editou lei que proibiu a utilização de linguagem neutra ou dialeto não binário nas instituições formais públicas e privadas de ensino dentro do estado. Conforme definição prevista nessa lei, a linguagem neutra baseia-se na modificação da partícula final determinante do gênero nas palavras da língua portuguesa, seja na modalidade escrita, seja na modalidade falada, com o propósito de anular na linguagem a distinção de gênero baseada exclusivamente no masculino e no feminino. À luz da jurisprudência do STF, é correto afirmar que a referida lei estadual é",
    "alts": [
      "inconstitucional, pois compete aos municípios, no âmbito de sua competência supletiva, a edição de normas que tratem de currículos, conteúdos programáticos, metodologia de ensino ou modo de exercício da atividade docente.",
      "inconstitucional, pois viola a competência legislativa da União.",
      "constitucional, pois a competência privativa da União para legislar sobre diretrizes e bases da educação nacional não impede que leis estaduais, distritais e municipais estabeleçam princípios e regras específicas para a adequação da lei nacional à realidade local.",
      "constitucional, pois o estado tem competência concorrente com a União para legislar sobre diretrizes e bases da educação.",
      "constitucional, pois sua previsão está resguardada pelo princípio da gestão democrática da educação nacional, assegurada pelo texto constitucional à União, aos estados e aos municípios."
    ],
    "certa": 1,
    "porque": "Lei estadual que proíbe linguagem neutra no ensino invade a competência legislativa da União sobre diretrizes e bases da educação (CF, art. 22, XXIV).",
    "origem": "real",
    "fonte": "Cebraspe · PGE/PR 2024 · Procurador do Estado · Questão 96"
  },
  {
    "id": "real-cebraspe-pgepr24-q97",
    "leiId": "estatuto-idoso",
    "numero": "3",
    "ref": "Estatuto da Pessoa Idosa · Art. 3º",
    "area": "Social",
    "q": "De acordo com o Estatuto da Pessoa Idosa (Lei federal n.º 10.741/2003) e a jurisprudência dos tribunais superiores, julgue os itens a seguir. I É obrigatório que as instituições que se dedicam ao atendimento à pessoa idosa mantenham identificação externa visível, sob pena de interdição. II Ação que objetive a proteção de direitos difusos e coletivos de idosos deve ser proposta, preferencialmente, no foro do domicílio da pessoa idosa, cujo juízo terá competência relativa para processar a causa, ressalvadas as competências da justiça federal e a competência originária dos tribunais superiores. III De acordo com o STJ, além da reserva de duas vagas gratuitas por veículo de transporte rodoviário interestadual, os idosos com renda igual ou inferior a dois salários mínimos têm direito à dispensa do pagamento de eventuais custos relacionados diretamente com esse transporte, incluídas, por exemplo, tarifas de pedágio. Assinale a opção correta.",
    "alts": [
      "Apenas o item I está certo.",
      "Apenas o item II está certo.",
      "Apenas os itens I e III estão certos.",
      "Apenas os itens II e III estão certos.",
      "Todos os itens estão certos."
    ],
    "certa": 2,
    "porque": "Estão certos os itens I e III sobre atendimento à pessoa idosa, com absoluta prioridade (Lei 10.741/2003, art. 3º).",
    "origem": "real",
    "fonte": "Cebraspe · PGE/PR 2024 · Procurador do Estado · Questão 97"
  }
];

// FGV · Exame de Ordem OAB 43º (27/04/2025) e 44º (17/08/2025), caderno Tipo 1 e gabarito definitivo oficiais da OAB (URLs e SHA-256 em ATRIBUICOES.md).
// 119 questões; anuladas e sem artigo do pacote ficaram fora.
const QUESTOES_REAIS_FGV_OAB: Questao[] = [
  {
    "id": "real-fgv-oab43-q11",
    "leiId": "constituicao-federal",
    "numero": "5",
    "ref": "CF/88 · Art. 5º",
    "area": "Constitucional",
    "q": "O Presidente da República, por ter alegadamente atuado com o intuito de beneficiar pessoas de seu círculo de amizades pessoais, é acusado de influir diretamente no resultado de uma grande licitação, cujo procedimento ocorreu em órgão do Ministério X. Enzo, francês nato e naturalizado brasileiro, com candidatura deferida para disputar a eleição para vereador no Município em que reside, resolve consultá-lo(a), como advogado(a), para saber se ele poderia ajuizar uma ação constitucional para anular a referida licitação e para preservar a intangibilidade do patrimônio público, bem como a integridade do princípio da moralidade administrativa. Analisando a narrativa à luz do sistema jurídico-constitucional, assinale a afirmativa que apresenta, corretamente, a solução para o caso em tela.",
    "alts": [
      "Enzo, por ser francês nato, não tem legitimidade ativa para ajuizar ação constitucional com o objetivo almejado, mas pode impetrar um mandado de segurança perante o Superior Tribunal de Justiça para sustar a eficácia do ato.",
      "Enzo, na qualidade de cidadão brasileiro, pode ajuizar uma ação popular perante o Supremo Tribunal Federal.",
      "Enzo, no exercício de direito fundamental, pode ajuizar uma ação civil pública com o objetivo de proteger o interesse difuso de uma Administração Pública proba.",
      "Enzo, por ser naturalizado brasileiro e ostentar a qualidade de cidadão, pode ajuizar uma ação popular perante o Juízo competente de primeiro grau."
    ],
    "certa": 3,
    "porque": "Qualquer cidadão é parte legítima para propor ação popular que vise a anular ato lesivo ao patrimônio público e à moralidade administrativa (CF, art. 5º, LXXIII).",
    "origem": "real",
    "fonte": "FGV · OAB 43º Exame · Questão 11"
  },
  {
    "id": "real-fgv-oab43-q12",
    "leiId": "constituicao-federal",
    "numero": "100",
    "ref": "CF/88 · Art. 100",
    "area": "Constitucional",
    "q": "João, pessoa com deficiência, beneficiária de pensão alimentícia devida pelo Estado Beta, ingressou com ação judicial para receber valores atrasados. Após desfecho favorável a João, o Poder Judiciário determinou que o pagamento dos débitos alimentares em precatórios seja efetuado, de acordo com a ordem cronológica de apresentação, sem estabelecer qualquer prioridade para João. Com base na situação descrita e no sistema jurídico-constitucional brasileiro, assinale a opção que apresenta, corretamente, o esclarecimento que você, como advogado(a), daria a João.",
    "alts": [
      "João, por ser pessoa com deficiência, tem preferência no recebimento de precatórios referentes a débitos alimentares, independentemente do montante dos valores devidos.",
      "As pessoas com deficiência, como João, tal como outras classes de pessoas, têm preferência no recebimento de precatórios referentes a débitos alimentares, observados os balizamentos estabelecidos pela ordem jurídica.",
      "A pessoa com deficiência tem preferência absoluta, em relação a qualquer outro credor, no recebimento de precatórios e dívidas de pequeno valor, somente em casos de débitos alimentares de até cinco salários mínimos.",
      "A preferência no recebimento de precatórios não se aplica a débitos alimentares, mesmo que se trate de pessoa com deficiência, considerando que todos os credores têm a mesma necessidade vital."
    ],
    "certa": 1,
    "porque": "Débitos de natureza alimentícia têm pagamento preferencial sobre os demais, com prioridade adicional para pessoa com deficiência, no limite legal (CF, art. 100, §§ 1º e 2º).",
    "origem": "real",
    "fonte": "FGV · OAB 43º Exame · Questão 12"
  },
  {
    "id": "real-fgv-oab43-q13",
    "leiId": "constituicao-federal",
    "numero": "3",
    "ref": "CF/88 · Art. 3º",
    "area": "Constitucional",
    "q": "Em razão de fenômenos climáticos que vêm ocorrendo de forma reiterada nos últimos anos, os Estados de determinada região do país vêm sofrendo grandes perdas econômicas, o que acentua o desequilíbrio socioeconômico em relação às demais regiões do país. Por haver no plano federal o entendimento de serem necessárias medidas que incentivem as atividades econômicas da região prejudicada, surgiu a proposta para que bancos estatais concedessem juros favorecidos para financiar atividades consideradas prioritárias para a região. A essa proposta se opôs o Governador do Estado Beta, que, entendendo haver inconstitucionalidade nela, solicitou aconselhamento jurídico ao seu corpo de advogados. Sobre a hipótese, segundo a perspectiva jurídico-constitucional brasileira, assinale a opção que apresenta, corretamente, a orientação recebida.",
    "alts": [
      "O governador do Estado Beta está correto, em razão da violação ao princípio da igualdade de tratamento entre as regiões de um Estado Federal.",
      "A medida encontra respaldo constitucional por ser o combate às desigualdades regionais um objetivo fundamental da República.",
      "A proposta de bancos estatais oferecerem juros favorecidos afronta a ordem constitucional, mesmo que seja lícito combater as desigualdades regionais.",
      "O combate às desigualdades regionais não configura tema de índole constitucional, sendo seu enfrentamento delineado pela via legal, conforme a opção política do legislador."
    ],
    "certa": 1,
    "porque": "Reduzir as desigualdades sociais e regionais é objetivo fundamental da República (CF, art. 3º, III), o que respalda juros favorecidos para a região prejudicada.",
    "origem": "real",
    "fonte": "FGV · OAB 43º Exame · Questão 13"
  },
  {
    "id": "real-fgv-oab43-q14",
    "leiId": "constituicao-federal",
    "numero": "50",
    "ref": "CF/88 · Art. 50",
    "area": "Constitucional",
    "q": "A Comissão Parlamentar Permanente da Câmara dos Deputados convocou um Ministro de Estado para prestar esclarecimentos sobre um episódio ocorrido em sua pasta. O Ministro consultou você, na condição de profissional designado(a) para prestar assessoria jurídica à pasta, se ele deveria mesmo ir, já que não se tratava de uma Comissão Parlamentar de Inquérito (CPI), que possuiria poderes de investigação próprios das autoridades judiciais. Com base na situação descrita e no sistema jurídico-constitucional brasileiro de 1988, assinale a afirmativa correta.",
    "alts": [
      "O Ministro de Estado deve comparecer, mesmo não se tratando de uma convocação realizada por CPI, pois a Comissão Parlamentar Permanente da Câmara dos Deputados tem, de acordo com a CRFB/88, competência para convocá-lo.",
      "A CRFB/88 estabelece que o Ministro de Estado, como autoridade do Poder Executivo Federal, não pode ser convocado para prestar esclarecimentos à Comissão Parlamentar Permanente, sob pena de afronta ao princípio da separação dos Poderes.",
      "Assiste razão ao Ministro de Estado, porque, para prestar esclarecimentos a respeito de episódio ocorrido em sua pasta, ele só pode ser convocado por CPI, que possui poderes próprios das autoridades judiciais, incluindo o de tomar depoimentos de autoridades.",
      "Como o Ministro de Estado goza das mesmas imunidades do Presidente da República, já que atua por delegação desse último agente, não pode ser convocado por Comissão Parlamentar Permanente para prestar esclarecimentos sobre episódio ocorrido em sua pasta."
    ],
    "certa": 0,
    "porque": "As comissões da Câmara e do Senado podem convocar Ministro de Estado para prestar informações sobre assunto previamente determinado (CF, art. 50), não só a CPI.",
    "origem": "real",
    "fonte": "FGV · OAB 43º Exame · Questão 14"
  },
  {
    "id": "real-fgv-oab43-q15",
    "leiId": "constituicao-federal",
    "numero": "5",
    "ref": "CF/88 · Art. 5º",
    "area": "Constitucional",
    "q": "Durante um violento temporal, em que as chuvas torrenciais poderiam levar ao desabamento de uma casa, os bombeiros militares ingressaram em um domicílio, sem o consentimento do morador, à noite, para socorrer as pessoas que estavam no imóvel. Posteriormente, o morador propôs ação indenizatória por danos morais em face do ente federativo ao qual os bombeiros militares estavam vinculados, argumentando que o referido ingresso fora ilícito. Sobre a hipótese narrada, com base no sistema constitucional brasileiro, assinale a afirmativa correta.",
    "alts": [
      "A medida adotada pelos bombeiros militares, a despeito da boa intenção deles, foi incorreta, pois o domicílio é inviolável, o que pressupõe a autorização do morador para que pudessem ingressar no local e prestar socorro.",
      "A ação indenizatória não prosperará, pois os bombeiros militares, diante do desastre iminente, não precisam de consentimento do morador do imóvel para prestar socorro.",
      "A despeito do direito à inviolabilidade do domicílio não ser absoluto, o consentimento do morador somente pode ser dispensado por determinação judicial, logo a ação dos bombeiros foi ilícita.",
      "Houve desproporcionalidade na atuação dos agentes, o que permite a condenação do ente federativo na ação indenizatória, visto que a prestação de socorro, sem consentimento do morador, só pode ocorrer durante o dia."
    ],
    "certa": 1,
    "porque": "A casa é asilo inviolável, salvo, entre outras hipóteses, para prestar socorro, mesmo à noite e sem consentimento do morador (CF, art. 5º, XI).",
    "origem": "real",
    "fonte": "FGV · OAB 43º Exame · Questão 15"
  },
  {
    "id": "real-fgv-oab43-q16",
    "leiId": "constituicao-federal",
    "numero": "102",
    "ref": "CF/88 · Art. 102",
    "area": "Constitucional",
    "q": "O Presidente da República emitiu decreto autônomo, disciplinando a organização e o funcionamento da Administração Federal. O Senador da República Joelson Cruz, Presidente do Partido Político Beta, entende que esse decreto viola a Constituição da República, além de contrariar o interesse público. Por essa razão, pretende que o seu Partido ajuíze uma ação, pela via do controle concentrado de constitucionalidade, contra o ato presidencial. Todavia, por não ter formação jurídica, procura os advogados do Partido Político Beta, a fim de que lhe instruam sobre a melhor maneira de concretizar o seu intento. Diante disso, considerando o que estabelece o sistema jurídico-constitucional brasileiro, os advogados informaram, corretamente, que o decreto autônomo",
    "alts": [
      "deve ser atacado com o ajuizamento de ação popular, por se tratar de ato do Poder Executivo e em razão dos objetivos desejados pelo Senador Joelson Cruz.",
      "não se submete ao controle concentrado de constitucionalidade, pois esse tipo de diploma não possui natureza normativa, apresentando natureza mandamental.",
      "pode ser objeto de ação direta de inconstitucionalidade, por ser um diploma normativo que busca seu fundamento de validade diretamente na Constituição da República.",
      "só pode ser objeto de apreciação por meio de arguição de descumprimento de preceito fundamental, pois esse é o instrumento adequado para impugnar atos administrativos do Poder Executivo."
    ],
    "certa": 2,
    "porque": "Decreto autônomo que busca fundamento de validade diretamente na Constituição é diploma normativo impugnável por ação direta de inconstitucionalidade perante o STF (CF, arts. 84, VI, e 102, I, a).",
    "origem": "real",
    "fonte": "FGV · OAB 43º Exame · Questão 16"
  },
  {
    "id": "real-fgv-oab43-q18",
    "leiId": "constituicao-federal",
    "numero": "208",
    "ref": "CF/88 · Art. 208",
    "area": "Constitucional",
    "q": "Na condição de advogado(a), você foi procurado por um grupo de mães de crianças entre 6 e 10 anos que tentaram, sem sucesso, matricular seus filhos na rede básica de ensino. Elas alegam que já envidaram todos os esforços no âmbito administrativo, sendo-lhes sempre apresentada a justificativa da inexistência de vagas. Considerando a situação hipotética em questão, assinale a afirmativa correta.",
    "alts": [
      "Caso seja demonstrada a inércia do Estado em prover o efetivo acesso ao ensino de primeiro grau, comprovando-se ainda que a situação foi devidamente submetida ao crivo do Poder Judiciário local, esgostados todos os recursos cabíveis, frustada a obtenção de tutela eficaz, o caso poderá ser submetido diretamente pelas vítimas à análise da Comissão Interamericana de Direitos Humanos.",
      "De acordo com a interpretação fixada pelo Supremo Tribunal Federal em relação ao direito à educação, em razão do seu desenvolvimento progressivo, não se pode configurá-lo como típico direito subjetivo, cujo efetiva implementação possa ser determinada por decisão judicial.",
      "Apesar de o direito à educação, em razão da sua natureza social, estar previsto no Protocolo Adicional de São Salvador, no âmbito do Sistema Regional Americano de Proteção dos Direitos Humanos foram previstos meios próprios para sua proteção, não sendo possível a utilização do sistema de petições individuais regulado pela Convenção Americana sobre Direitos Humanos.",
      "Em razão de o Brasil não ter ratificado o Protocolo Adicional de São Salvador, o caso em questão não poderá ser submetido aos órgãos integrantes do Sistema Regional Americano de Proteção dos Direitos Humanos."
    ],
    "certa": 0,
    "porque": "O ensino fundamental obrigatório e gratuito é direito público subjetivo, e o não oferecimento pelo Poder Público importa responsabilidade da autoridade competente (CF, art. 208, I e § 1º).",
    "origem": "real",
    "fonte": "FGV · OAB 43º Exame · Questão 18"
  },
  {
    "id": "real-fgv-oab43-q21",
    "leiId": "cpc",
    "numero": "21",
    "ref": "CPC · Art. 21",
    "area": "Processo",
    "q": "Uma artista brasileira, que protagoniza filmes nos Estados Unidos, foi filmada em uma casa de festas no Brasil em estado de embriaguez e o vídeo foi postado por um portal de notícias americano. O vídeo “viralizou” e teve grande repercussão no Brasil. Com receio de prejudicar sua carreira com a exposição negativa de sua imagem, ela decidiu ajuizar uma ação no Brasil contra o portal de notícias, que tem sua sede nos Estados Unidos. Nesse cenário, com base nos limites da jurisdição nacional estabelecidos no Código de Processo Civil, assinale a afirmativa correta.",
    "alts": [
      "A autoridade judiciária brasileira não é competente para julgar a ação, porque o réu é pessoa jurídica estrangeira.",
      "A autoridade judiciária brasileira é competente para julgar a ação, porque a autora tem nacionalidade brasileira.",
      "A autoridade judiciária brasileira tem competência para processar e julgar a ação, porque os danos à imagem ocorreram no Brasil.",
      "A autoridade brasileira deve remeter o caso, por carta rogatória, à justiça norte-americana, tendo em vista que o portal de notícias é sediado nos Estados Unidos."
    ],
    "certa": 2,
    "porque": "Compete à autoridade judiciária brasileira processar e julgar ações em que o fundamento seja fato ocorrido ou ato praticado no Brasil (CPC, art. 21, III), como a filmagem e a repercussão do dano à imagem.",
    "origem": "real",
    "fonte": "FGV · OAB 43º Exame · Questão 21"
  },
  {
    "id": "real-fgv-oab43-q24",
    "leiId": "constituicao-federal",
    "numero": "165",
    "ref": "CF/88 · Art. 165",
    "area": "Constitucional",
    "q": "O projeto da Lei Orçamentária Anual (LOA) de determinado ente federativo, encaminhado ao Poder Legislativo pelo Poder Executivo, prevê apenas o orçamento fiscal do referido ente. Na mensagem de encaminhamento do projeto de LOA, está esclarecido que o orçamento de investimentos das empresas em que o ente, direta ou indiretamente, detenha a maioria do capital social com direito a voto, bem como o orçamento da seguridade social do ente, será encaminhado individualmente por meio de outros projetos. Diante desse cenário, sobre esse procedimento assinale a afirmativa correta.",
    "alts": [
      "Viola a regra constitucional de que o orçamento da seguridade social deve integrar a Lei de Diretrizes Orçamentárias.",
      "Não atende à regra constitucional de que a LOA compreenderá também o orçamento de investimentos e o orçamento da seguridade social.",
      "Está correto, pois apenas o orçamento fiscal compõe a LOA, devendo o orçamento de investimento e o orçamento da seguridade social serem previstos em leis próprias para cada um desses tipos de orçamentos.",
      "É inadequado em relação ao orçamento de investimentos, que deveria compor a LOA, mas é admitido em relação ao orçamento da seguridade social, que pode ser previsto em outra lei, desde que seu valor global esteja previsto na LOA."
    ],
    "certa": 1,
    "porque": "A lei orçamentária anual compreende o orçamento fiscal, o de investimentos das estatais e o da seguridade social, num só diploma (CF, art. 165, § 5º).",
    "origem": "real",
    "fonte": "FGV · OAB 43º Exame · Questão 24"
  },
  {
    "id": "real-fgv-oab43-q25",
    "leiId": "ctn",
    "numero": "144",
    "ref": "CTN · Art. 144",
    "area": "Tributário",
    "q": "João da Silva, profissional liberal, foi notificado pela Administração Tributária Federal, em 20 de janeiro de 2023, para prestar esclarecimentos sobre possíveis rendimentos não declarados recebidos no ano de 2019. Tais rendimentos foram identificados por meio de movimentação financeira de sua conta bancária, a partir da Lei Complementar Federal nº XXX/2022, publicada em 15 de dezembro de 2022, que alterou os critérios de fiscalização, ampliando os poderes de investigação do Fisco Federal, permitindo a este acesso aos dados financeiros bancários dos contribuintes (apenas créditos e débitos) para fins de fiscalização, lançamento tributário e cobrança de Imposto sobre a Renda. Irresignado com a notificação relativa aos fatos ocorridos vários anos atrás, João consulta seu(sua) advogado(a), que emite um sucinto parecer e uma orientação jurídica. Diante desse cenário e de acordo com o Código Tributário Nacional (CTN), assinale a afirmativa correta.",
    "alts": [
      "A notificação é inconstitucional por violar o princípio da irretroatividade tributária, uma vez que a referida nova lei só poderia produzir efeitos a partir da sua publicação.",
      "Por não ter respeitado a anterioridade nonagesimal, que imporia a vigência e eficácia daquela nova lei somente a partir do meio do mês de março de 2023, a notificação é indevida.",
      "A notificação é regular e atende às regras constitucionais e às do CTN, devendo João da Silva prestar os esclarecimentos quanto aos rendimentos recebidos e, se for o caso, recolher o imposto devido com os acréscimos devidos.",
      "Não poderá ocorrer lançamento tributário fundado em dados obtidos a partir de fiscalização com base na Lei Complementar nº XXX/2022, já que ela instituiu novos critérios de apuração ou processos de fiscalização depois da ocorrência do fato gerador da obrigação."
    ],
    "certa": 2,
    "porque": "Aplica-se ao lançamento a legislação posterior que institua novos critérios de apuração ou processos de fiscalização e amplie os poderes de investigação do Fisco (CTN, art. 144, § 1º).",
    "origem": "real",
    "fonte": "FGV · OAB 43º Exame · Questão 25"
  },
  {
    "id": "real-fgv-oab43-q26",
    "leiId": "ctn",
    "numero": "123",
    "ref": "CTN · Art. 123",
    "area": "Tributário",
    "q": "Um contrato de locação residencial traz cláusula expressa de que ao locatário caberá o encargo de pagar diretamente, para o Município ou a rede bancária, o IPTU incidente sobre o imóvel locado, enquanto durar o contrato de locação, devendo remeter, posteriormente, o comprovante de pagamento ao locador. Sobre a posição do locatário, à luz do Código Tributário Nacional, assinale a afirmativa correta.",
    "alts": [
      "O locatário pode ser considerado contribuinte de direito quanto a este IPTU.",
      "Em caso de inadimplemento deste IPTU, o locatário não poderá ser executado pelo Município.",
      "Quanto a este IPTU, o locatário tem responsabilidade tributária por substituição ao locador.",
      "O locatário é responsável tributário por sucessão do locador quanto a este IPTU."
    ],
    "certa": 1,
    "porque": "Convenções particulares sobre responsabilidade pelo pagamento de tributos não podem ser opostas à Fazenda Pública (CTN, art. 123); o locatário não é contribuinte nem responsável pelo IPTU.",
    "origem": "real",
    "fonte": "FGV · OAB 43º Exame · Questão 26"
  },
  {
    "id": "real-fgv-oab43-q27",
    "leiId": "constituicao-federal",
    "numero": "149-A",
    "ref": "CF/88 · Art. 149-A",
    "area": "Tributário",
    "q": "Visando à melhoria do serviço de iluminação pública e da segurança no Município Alfa, foi publicada lei municipal, em 20/02/2024, instituindo uma contribuição cuja arrecadação estaria vinculada ao custeio, à expansão e à melhoria do serviço de iluminação pública e de sistemas de monitoramento para a segurança e a preservação de logradouros públicos. Acerca desta lei, assinale a afirmativa correta.",
    "alts": [
      "A contribuição poderia ser instituída e vinculada a todas essas finalidades, por expressa previsão constitucional.",
      "É inconstitucional a tentativa de custear a iluminação pública por espécie tributária distinta de impostos.",
      "A implantação de sistemas de monitoramento para a segurança e a preservação de logradouros públicos somente poderia ser custeada com recursos advindos de taxas, e não de uma contribuição.",
      "A implantação de sistemas de monitoramento para a segurança e a preservação de logradouros públicos somente poderia ser custeada com recursos advindos de impostos, e não de uma contribuição."
    ],
    "certa": 0,
    "porque": "Os Municípios podem instituir contribuição para custeio, expansão e melhoria do serviço de iluminação pública e de sistemas de monitoramento para segurança de logradouros públicos (CF, art. 149-A).",
    "origem": "real",
    "fonte": "FGV · OAB 43º Exame · Questão 27"
  },
  {
    "id": "real-fgv-oab43-q28",
    "leiId": "constituicao-federal",
    "numero": "195",
    "ref": "CF/88 · Art. 195",
    "area": "Tributário",
    "q": "Nova lei federal ordinária, pretendendo oferecer uma oportunidade para que os empregadores possam quitar suas dívidas de contribuição previdenciária patronal, criou um programa de parcelamento de dívidas desse tributo em até 90 (noventa) meses. Diante desse cenário, assinale a afirmativa correta.",
    "alts": [
      "A nova lei, por não ser complementar, não poderia prever o parcelamento dessas dívidas de contribuições de seguridade social.",
      "O número máximo de meses de tal parcelamento extrapola o permitido pela Constituição Federal/88.",
      "O parcelamento das contribuições de seguridade social, por determinação da Constituição Federal/88, precisa ser acompanhado do pagamento de uma parcela inicial que represente 20% do valor total da dívida.",
      "A Constituição Federal, dada a relevância da seguridade social, veda a concessão de qualquer tipo de parcelamento de dívidas de contribuição previdenciária patronal."
    ],
    "certa": 1,
    "porque": "É vedada a concessão de parcelamento de contribuições previdenciárias em prazo superior a sessenta meses (CF, art. 195, § 11); noventa meses é inconstitucional.",
    "origem": "real",
    "fonte": "FGV · OAB 43º Exame · Questão 28"
  },
  {
    "id": "real-fgv-oab43-q29",
    "leiId": "ctn",
    "numero": "201",
    "ref": "CTN · Art. 201",
    "area": "Tributário",
    "q": "A sociedade empresária prestadora de serviços ABC Ltda., sediada no Município Alfa, deixou de declarar ao Fisco Municipal vários serviços que prestou no território desse município. Em razão disso, um agente fiscal do ISS municipal lavrou auto de infração com multa e encargos em face da referida sociedade empresária, por não ter prestado as declarações no prazo e na forma da legislação tributária. Notificada do auto de infração para o pagamento, a sociedade empresária nem pagou nem impugnou o lançamento. Em razão do não pagamento, a Procuradoria do Município ingressou com uma ação de cobrança pelo rito comum contra a sociedade ABC Ltda., fundamentada no Código de Processo Civil. Sobre a ação de cobrança ajuizada pela Procuradoria do Município, assinale a afirmativa correta.",
    "alts": [
      "A via judicial adequada para a cobrança seria a ação de execução fiscal, e não uma ação de cobrança regida pelo Código de Processo Civil.",
      "O prazo prescricional do Fisco Municipal para a constituição do crédito tributário era de cinco anos, contados do primeiro dia do exercício seguinte àquele em que o lançamento poderia ter sido efetuado.",
      "O prazo decadencial do Fisco Municipal para a constituição do crédito tributário era de cinco anos contados da data do fato gerador da obrigação tributária.",
      "A modalidade de lançamento efetivamente utilizada pelo agente fiscal do ISS foi o lançamento por declaração."
    ],
    "certa": 0,
    "porque": "Constituída definitivamente a dívida ativa tributária, a cobrança judicial se faz pela ação de execução fiscal, não por ação de cobrança pelo rito comum (CTN, art. 201).",
    "origem": "real",
    "fonte": "FGV · OAB 43º Exame · Questão 29"
  },
  {
    "id": "real-fgv-oab43-q33",
    "leiId": "improbidade",
    "numero": "1",
    "ref": "Lei 8.429/1992 · Art. 1º",
    "area": "Administrativo",
    "q": "Januário, ex-prefeito do Município Imaginário, teve conhecimento de um inquérito civil que tem por objeto avaliar condutas praticadas no exercício de seu mandato que se enquadram como atos de improbidade e que causaram prejuízo ao erário. Em razão disso, ele procurou você, na qualidade de advogada(o), para definir uma estratégia de defesa, destacando que tem provas de que atuou de forma culposa. Considerando o fato de a conduta ter sido culposa, à luz do disposto na Lei nº 8.429/1992, com a redação conferida pela Lei nº 14.230/2021, assinale a opção que apresenta, corretamente, a orientação jurídica prestada.",
    "alts": [
      "O fato é determinante para a estratégia de defesa, na medida em que os atos de improbidade não mais podem ser caracterizados na modalidade culposa.",
      "O fato é importante para a estratégia de defesa, para fins de redução da pena, pois os atos de improbidade que ocasionam prejuízo ao erário admitem a modalidade culposa.",
      "O fato é desinfluente para a respectiva estratégia de defesa, em um primeiro momento, pois os atos de improbidade admitem tanto a modalidade culposa quanto a dolosa.",
      "O fato não tem muita relevância para a estratégia de defesa, na medida em que a responsabilização por improbidade administrativa é objetiva."
    ],
    "certa": 0,
    "porque": "Após a Lei 14.230/2021, atos de improbidade são só as condutas dolosas tipificadas na lei (Lei 8.429/1992, art. 1º, § 1º); a culpa é determinante para a defesa.",
    "origem": "real",
    "fonte": "FGV · OAB 43º Exame · Questão 33"
  },
  {
    "id": "real-fgv-oab43-q34",
    "leiId": "constituicao-federal",
    "numero": "37",
    "ref": "CF/88 · Art. 37",
    "area": "Administrativo",
    "q": "Rodrigo agrediu fisicamente seu desafeto Afonso, quando estava no exercício de suas atribuições como servidor público do Estado Alfa, em decorrência de uma desavença entre eles, no momento em que realizava atendimento ao público. Em razão dos danos sofridos, Afonso ajuizou ação de responsabilidade civil em face do mencionado ente federativo. Depois do trânsito em julgado da sentença condenatória ao pagamento da quantia indenizatória de R$ 20.000 (vinte mil reais), o Estado Alfa ajuizou ação de regresso em desfavor de Rodrigo, com vistas a obter o ressarcimento do erário. O então agente público foi citado na última segunda-feira, motivo pelo qual ele procurou você, como advogado(a), para a realização da sua defesa no respectivo processo. Assinale a opção que indica, corretamente, a orientação jurídica que você prestou e que deve constar da contestação na ação de regresso em que Rodrigo é o demandado.",
    "alts": [
      "A responsabilidade civil do Estado é objetiva, com base na teoria do risco integral, enquanto a de Rodrigo, apesar de objetiva, com base na teoria do risco administrativo, admite a discussão acerca do elemento subjetivo.",
      "A responsabilidade civil é objetiva, com base na teoria do risco administrativo, tanto para Rodrigo quanto para o Estado Alfa, motivo pelo qual a peça de defesa deve se restringir a indicar eventuais causas excludentes do nexo de causalidade.",
      "A responsabilidade civil é subjetiva na situação de Rodrigo, sendo necessária a demonstração de dolo ou culpa na ação de regresso em questão, a qual foi ajuizada em decorrência da condenação do Estado fundada em sua responsabilização objetiva, com base na teoria do risco administrativo.",
      "A responsabilidade civil é subjetiva tanto para Rodrigo quanto para o Estado, com base na teoria do risco administrativo, admitindo, contudo, a discussão do elemento subjetivo em ambas as hipóteses, que é imprescindível para fins de romper o nexo de causalidade."
    ],
    "certa": 2,
    "porque": "A responsabilidade do Estado é objetiva, mas a do agente, em ação regressiva, é subjetiva, exigindo dolo ou culpa (CF, art. 37, § 6º).",
    "origem": "real",
    "fonte": "FGV · OAB 43º Exame · Questão 34"
  },
  {
    "id": "real-fgv-oab43-q35",
    "leiId": "constituicao-federal",
    "numero": "225",
    "ref": "CF/88 · Art. 225",
    "area": "Constitucional",
    "q": "Diante das numerosas tragédias climáticas registradas, ganhou força nas recentes discussões jurídicas a pauta relacionada à designada litigância climática, por meio da qual o Judiciário é instado a se manifestar para impor medidas com vistas a reduzir efeitos deletérios sobre o clima, especialmente por meio de ações civis públicas ajuizadas pelo Ministério Público. A associação Puravida, que atua na área ambiental, tem especial interesse na aludida matéria, de modo que procurou você, como advogado(a), para esclarecer dúvidas acerca do respectivo arcabouço jurídico. Com relação à atuação jurisdicional da litigância climática, assinale a afirmativa que apresenta, corretamente, seu esclarecimento.",
    "alts": [
      "Inexiste qualquer amparo no ordenamento jurídico, diante da primazia do princípio da livre iniciativa e do desenvolvimento econômico do país.",
      "Tem assento, exclusivamente, em normas infraconstitucionais, notadamente na lei que institui a Política Nacional sobre a Mudança do Clima (PNMC).",
      "A temática dispõe de previsão em normas nacionais e internacionais que versam sobre o tema, mas não há fundamento constitucional que lhe confira amparo.",
      "Decorre das normas previstas na CRFB/88 para a proteção do meio ambiente ecologicamente equilibrado e de normas internacionais, além das editadas internamente para tal fim, como a Política Nacional sobre a Mudança do Clima (PNMC)."
    ],
    "certa": 3,
    "porque": "A litigância climática decorre do direito ao meio ambiente ecologicamente equilibrado (CF, art. 225), somado a normas internacionais e à Política Nacional sobre Mudança do Clima.",
    "origem": "real",
    "fonte": "FGV · OAB 43º Exame · Questão 35"
  },
  {
    "id": "real-fgv-oab43-q37",
    "leiId": "codigo-civil",
    "numero": "196",
    "ref": "CC · Art. 196",
    "area": "Civil",
    "q": "Mário conduzia imprudentemente seu veículo quando perdeu o controle do automóvel e colidiu contra uma banca de jornais situada na calçada. João, que estava parado ao lado da banca, foi atingido e faleceu na hora do acidente. Mário permaneceu internado por cerca de dois meses antes de também falecer em decorrência dos ferimentos sofridos. Sobre as implicações do caso acima, segundo o ordenamento jurídico brasileiro, assinale a afirmativa correta.",
    "alts": [
      "Eventuais herdeiros de João terão o prazo decadencial de quatro anos para pleitear indenização em face do espólio de Mário.",
      "A prescrição iniciada em face de Mário continua a correr contra seu sucessor.",
      "O prazo prescricional, diante da inexistência de previsão legal específica, é de dez anos.",
      "A prescrição intercorrente, se ajuizada ação indenizatória pelos eventuais herdeiros de João, não observará o mesmo prazo de prescrição da pretensão, possuindo prazo fixo de cinco anos."
    ],
    "certa": 1,
    "porque": "A prescrição iniciada contra uma pessoa continua a correr contra o seu sucessor (CC, art. 196).",
    "origem": "real",
    "fonte": "FGV · OAB 43º Exame · Questão 37"
  },
  {
    "id": "real-fgv-oab43-q38",
    "leiId": "codigo-civil",
    "numero": "416",
    "ref": "CC · Art. 416",
    "area": "Civil",
    "q": "Cláudia comprou um apartamento e contratou o arquiteto Lúcio para elaborar o projeto de redecoração. Pelo contrato celebrado, Lúcio deverá entregar o projeto a Cláudia no prazo de 30 dias, contados da assinatura do instrumento. Em caso de mora, Lúcio fica obrigado a pagar multa diária a Cláudia. Considerando essa hipótese, assinale a afirmativa correta.",
    "alts": [
      "Caso haja atraso na entrega do projeto, Cláudia poderá exigir a multa de Lúcio, independentemente de alegar prejuízo da mora.",
      "A obrigação de pagar multa por dia de atraso afigura-se inválida, pois configura ônus manifestamente excessivo em detrimento do devedor.",
      "Havendo mora, caso Cláudia cobre a verba estipulada, não poderá exigir de Lúcio o cumprimento da obrigação principal, isto é, a entrega do projeto de redecoração.",
      "A obrigação de pagar a multa em caso de mora tem natureza jurídica de astreintes e não pode ser reduzida equitativamente pelo Juiz caso se revele manifestamente excessiva."
    ],
    "certa": 0,
    "porque": "Para exigir a pena convencional, o credor não precisa alegar prejuízo (CC, art. 416); a multa por dia de atraso pode ser cobrada independentemente de prova do dano da mora.",
    "origem": "real",
    "fonte": "FGV · OAB 43º Exame · Questão 38"
  },
  {
    "id": "real-fgv-oab43-q40",
    "leiId": "codigo-civil",
    "numero": "1829",
    "ref": "CC · Art. 1.829",
    "area": "Civil",
    "q": "Paulo e Glória mantiveram união estável por 22 anos, sem que nunca tivessem celebrado pacto de convivência. Ao longo da relação, amealharam, por esforço comum, patrimônio de R$ 1.600.000 (um milhão e seiscentos mil reais). Paulo faleceu, não deixando filhos nem pais, apenas seus quatro avós e dois irmãos. Diante dos fatos hipotéticos narrados, sobre a sucessão de Paulo, assinale a afirmativa correta.",
    "alts": [
      "Glória terá direito à meação, R$ 800.000 (oitocentos mil reais), mais metade do valor da herança, ou seja, R$ 400.000 (quatrocentos mil reais). O valor restante, de R$ 400.000 (quatrocentos mil reais), será dividido igualmente entre os avós de Paulo.",
      "Glória terá direito à meação, no valor de R$ 800.000 (oitocentos mil reais), ao direito real de habitação, mas não concorrerá com os ascendentes de Paulo.",
      "Glória terá direito ao valor total dos bens, já que o cônjuge afasta da sucessão os ascendentes do falecido.",
      "Glória terá direito à meação, no valor de R$ 800.000 (oitocentos mil reais), e o valor da herança será dividido em três partes iguais, recebendo Glória e os dois irmãos de Paulo, o correspondente a 1/3 (um terço) cada um."
    ],
    "certa": 0,
    "porque": "Na união estável sem pacto vale a comunhão parcial: Glória tem meação de metade do patrimônio comum e concorre com os ascendentes de segundo grau na herança, cabendo-lhe metade dela (CC, arts. 1.829, II, e 1.837).",
    "origem": "real",
    "fonte": "FGV · OAB 43º Exame · Questão 40"
  },
  {
    "id": "real-fgv-oab43-q41",
    "leiId": "codigo-civil",
    "numero": "938",
    "ref": "CC · Art. 938",
    "area": "Civil",
    "q": "No edifício em que reside Carolina, há, nas janelas das salas de todos os apartamentos, jardineiras com pequenas plantas. Trata-se de elemento original do projeto arquitetônico. Na sua jardineira, Carolina colocou alguns vasos de plantas. Certo dia, caiu um vaso da jardineira de Carolina sobre o carro de Thiago, que estava estacionado na rua, e causou um pequeno amassado. Sobre o caso narrado, assinale a afirmativa correta.",
    "alts": [
      "Carolina somente responde pelo prejuízo de Thiago, se este provar dolo por parte dela.",
      "Carolina somente responde pelo prejuízo de Thiago, se este provar dolo ou culpa por parte dela.",
      "Carolina responde pelo prejuízo de Thiago, independentemente de prova de dolo ou culpa por parte dela.",
      "Por se tratar de elemento original da construção, Carolina não tem responsabilidade pelo que cair da jardineira."
    ],
    "certa": 2,
    "porque": "Aquele que habita prédio responde pelo dano proveniente de coisas que dele caírem ou forem lançadas em lugar indevido (CC, art. 938).",
    "origem": "real",
    "fonte": "FGV · OAB 43º Exame · Questão 41"
  },
  {
    "id": "real-fgv-oab43-q42",
    "leiId": "codigo-civil",
    "numero": "1240",
    "ref": "CC · Art. 1.240",
    "area": "Civil",
    "q": "Fabiano e Vitória, casados pelo regime de comunhão parcial de bens, são possuidores de boa-fé de um imóvel residencial localizado no município de Quebrangulo, AL, com área de 160 m2 (cento e sessenta metros quadrados). O proprietário do imóvel é Graciliano, que se mudou para Maceió, no início do ano de 2011, nunca mais retornando à cidade. Destaca-se que Graciliano havia hipotecado o bem dias antes de sua mudança para a capital. No dia de ontem, o casal procurou você, como advogado(a), com o propósito da verificar uma possível usucapião, visto que residem no bem desde 2018. Com base no sistema jurídico brasileiro, assinale a opção que apresenta, corretamente, sua orientação.",
    "alts": [
      "A usucapião é forma de aquisição derivada, de modo que permanecem os ônus reais que gravavam o imóvel antes de sua declaração, não podendo ser oposta em caso de hipoteca.",
      "O casal, Fabiano e Vitória, poderá adquirir o domínio do imóvel por usucapião especial urbana, desde que demonstre a posse sem oposição, a utilização para sua moradia ou de sua família e que não seja proprietário de outro imóvel urbano ou rural.",
      "Em eventual falecimento do casal, os herdeiros não têm legitimidade na propositura da ação de usucapião, visto que o Código Civil impede o acréscimo da posse a dos seus antecessores, ainda que sejam contínuas e pacíficas.",
      "O sistema jurídico brasileiro inibe que um casal casado por regime da comunhão adquira um bem por usucapião, mesmo para fins de moradia, pois nesse regime devem ser partilhados apenas os bens adquiridos a título oneroso."
    ],
    "certa": 1,
    "porque": "Quem possui como sua área urbana de até 250 m², por cinco anos ininterruptos e sem oposição, usando-a para moradia e sem ser proprietário de outro imóvel, adquire o domínio por usucapião especial urbana (CC, art. 1.240).",
    "origem": "real",
    "fonte": "FGV · OAB 43º Exame · Questão 42"
  },
  {
    "id": "real-fgv-oab43-q43",
    "leiId": "eca",
    "numero": "129",
    "ref": "ECA · Art. 129",
    "area": "Infância",
    "q": "Herminda, de 50 anos, é tia materna de Júlia, de 16 anos. Após verificar que Júlia teve notas baixas no colégio, Herminda decidiu ir à porta da escola e, com o intuito de correção, ridicularizou e humilhou a adolescente na frente de seus colegas, dizendo que Júlia era desleixada, que nunca conseguiria acesso à universidade, sendo uma vergonha para a família. Os pais de Júlia tomaram conhecimento do fato e ficaram revoltados. Decidiram, então, procurar você, como advogado(a), para que indicasse a orientação jurídica adequada para sancionar o ato praticado por Herminda. Nesse caso, de acordo com o ECA, assinale a afirmativa que apresenta, corretamente, sua orientação.",
    "alts": [
      "Herminda pode ser encaminhada a cursos ou programas de orientação, sendo que a aplicação dessa medida só pode ser feita pela autoridade judiciária.",
      "Herminda, em virtude de tal ato, pode receber sanções, como a advertência, a ser aplicada pelo Conselho Tutelar, sem prejuízo de outras providências legais.",
      "Herminda pode sofrer sanções, entre elas, a advertência. Para a aplicação da medida, é preciso representação do Ministério Público e decisão da autoridade judiciária.",
      "Herminda não tinha o direito de humilhar e ridicularizar Júlia, mesmo para fins corretivos, o que caberia aos pais por serem detentores do poder familiar, mas o ECA não prevê qualquer possibilidade de sanção à tia materna."
    ],
    "certa": 1,
    "porque": "Advertência é medida aplicável aos pais ou responsável (ECA, art. 129, VII), aplicada pelo Conselho Tutelar, sem prejuízo de outras providências pelo tratamento degradante à adolescente (ECA, art. 18-A).",
    "origem": "real",
    "fonte": "FGV · OAB 43º Exame · Questão 43"
  },
  {
    "id": "real-fgv-oab43-q44",
    "leiId": "eca",
    "numero": "42",
    "ref": "ECA · Art. 42",
    "area": "Infância",
    "q": "Carlos e Mário possuem união estável homoafetiva há mais de 15 anos. Ambos trabalham como médicos em prestigiado hospital e contam com vida estável e harmônica. O casal, em comum acordo, deseja adotar uma criança, e lhe fornecer todos os direitos que uma pessoa deve ter, tais como educação, saúde e lazer. Para concretizar esse sonho, Carlos e Mário procuram você, como advogado(a), para que lhes preste a assessoria jurídica adequada envolvendo o processo de adoção. Diante desse contexto, assinale a afirmativa correta.",
    "alts": [
      "Carlos e Mário não poderão realizar a adoção conjunta, sendo-lhes assegurado, entretanto, que adotem individualmente.",
      "Carlos e Mário podem adotar. Entretanto, não terão preferência na lista de adotantes, pois um casal com relacionamento heteroafetivo terá prioridade.",
      "Carlos e Mário podem adotar, mas precisam definir previamente sobre a guarda da criança e eventual regime de visitas para a hipótese eventual de término da união.",
      "Carlos e Mário podem realizar a adoção conjunta, pois, de acordo com o ECA, é indispensável que sejam casados civilmente ou mantenham união estável, comprovada a estabilidade da família."
    ],
    "certa": 3,
    "porque": "Para a adoção conjunta é indispensável que os adotantes sejam casados civilmente ou mantenham união estável, comprovada a estabilidade da família (ECA, art. 42, § 2º), inclusive casal homoafetivo.",
    "origem": "real",
    "fonte": "FGV · OAB 43º Exame · Questão 44"
  },
  {
    "id": "real-fgv-oab43-q45",
    "leiId": "cdc",
    "numero": "31",
    "ref": "CDC · Art. 31",
    "area": "Consumidor",
    "q": "A sociedade empresária Fábrica de Alimentos Épsilon Ltda. alterou a embalagem de seu principal biscoito, destinado ao público infantil. O produto foi comercializado com redução de peso sem a devida ostensividade da informação no rótulo do produto, sem diminuição proporcional no preço e inexistência de indicação acerca da quantidade de açúcar e de lactose. Uma associação de defesa do consumidor procurou você, como advogada(o), a respeito da conduta da sociedade empresária. A respeito do dever de informação previsto no Código de Defesa do Consumidor, assinale a afirmativa correta.",
    "alts": [
      "A informação acerca da redução quantitativa e dos ingredientes deve estar visível, sendo disponibilizada em mensagem clara e precisa.",
      "A falta e a deficiência material ou formal de informação só violam as normas de proteção do consumidor quando causam danos materiais ao consumidor.",
      "As informações a respeito da quantidade, da composição e do preço dos produtos podem constar em língua portuguesa ou estrangeira, desde que seja de fácil compreensão do consumidor.",
      "Caso o produto tenha na embalagem menção ao site da empresa, as informações a respeito da pesagem e dos ingredientes não precisam constar na embalagem, desde que estejam no endereço eletrônico."
    ],
    "certa": 0,
    "porque": "A oferta e apresentação de produtos devem assegurar informações corretas, claras e precisas sobre quantidade, composição e preço (CDC, art. 31), de forma ostensiva no rótulo.",
    "origem": "real",
    "fonte": "FGV · OAB 43º Exame · Questão 45"
  },
  {
    "id": "real-fgv-oab43-q46",
    "leiId": "cdc",
    "numero": "49",
    "ref": "CDC · Art. 49",
    "area": "Consumidor",
    "q": "Ângela Silva, com o propósito de celebrar os seus 20 anos de formada, adquiriu um pacote de viagens, na loja virtual de uma conhecida sociedade empresária de turismo. Ocorre que, seis dias após a aquisição, foi surpreendida por seus filhos com pacote de viagens semelhante. Em razão disso, contactou, imediatamente, a sociedade empresária, por meio dos canais de comunicação disponibilizados no sítio eletrônico, informando a sua desistência pela aquisição do serviço, pleiteando, portanto, o cancelamento da contratação. Após quatro dias da efetiva comunicação, Ângela recebeu resposta da agência de turismo, informando que o cancelamento era possível, porém seria cobrada uma taxa de 10% do valor total do pacote, pois, conforme a política da sociedade empresária, a desistência gratuita deve ser informada em até cinco dias da contratação. Diante do fato, você, consultado(a) como advogado(a), ofereceu, corretamente, a seguinte orientação.",
    "alts": [
      "A sociedade empresária não pode reter o percentual informado, pois Ângela tem justo e legítimo motivo para o cancelamento.",
      "A sociedade empresária pode reter o percentual informado, desde que comprove que teve custos operacionais com o serviço cancelado.",
      "A sociedade empresária pode reter o percentual informado, pois Ângela não exerceu o seu direito de arrependimento no prazo assegurado pelo CDC.",
      "A sociedade empresária não pode reter o percentual informado, pois Ângela desistiu da aquisição do serviço e informou dentro do prazo estabelecido pelo CDC."
    ],
    "certa": 3,
    "porque": "Nas contratações fora do estabelecimento comercial, o consumidor pode desistir em sete dias do recebimento do produto ou serviço, com devolução integral dos valores (CDC, art. 49).",
    "origem": "real",
    "fonte": "FGV · OAB 43º Exame · Questão 46"
  },
  {
    "id": "real-fgv-oab43-q47",
    "leiId": "sociedades-anonimas",
    "numero": "3",
    "ref": "Lei 6.404/1976 · Art. 3º",
    "area": "Empresarial",
    "q": "Bento de Abreu e Bernardino de Campos são os únicos sócios e fundadores da sociedade empresária Abreu & Campos Ltda. Os sócios deliberaram a transformação da sociedade de limitada para companhia e lhe pediram orientação sobre o nome empresarial. Considerando algumas das regras para a formação do nome empresarial do tipo que a sociedade adotará, assinale a afirmativa correta.",
    "alts": [
      "A companhia adotará denominação, na qual poderá constar o(s) nome(s) do(s) fundador(es), sendo facultada a designação do objeto social.",
      "A companhia adotará firma, sendo formada por nome de fantasia a partir da escolha dos sócios, seguido obrigatoriamente pela designação do objeto social.",
      "A companhia adotará denominação, formada apenas pelo nome dos sócios, seguida facultativamente pela expressão Sociedade Anônima ou Companhia, indicadas unicamente ao final.",
      "A companhia poderá adotar firma ou denominação, devendo ser mantido o nome antigo Abreu & Campos, substituindo-se o aditivo Ltda. pelo aditivo Companhia ou Cia."
    ],
    "certa": 0,
    "porque": "A sociedade anônima é designada por denominação acompanhada das expressões companhia ou sociedade anônima, por extenso ou abreviadamente (Lei 6.404/1976, art. 3º).",
    "origem": "real",
    "fonte": "FGV · OAB 43º Exame · Questão 47"
  },
  {
    "id": "real-fgv-oab43-q48",
    "leiId": "codigo-civil",
    "numero": "990",
    "ref": "CC · Art. 990",
    "area": "Empresarial",
    "q": "Lucélia, Marília e Natividade constituíram uma sociedade empresária sem levar o documento escrito de constituição a qualquer registro. Ficou estabelecido verbalmente entre as sócias que os atos sociais seriam praticados por Marília, no interesse comum. Inadimplida uma obrigação social, o credor, ciente da existência da sociedade, demandou a sociedade e todas as sócias, responsabilizando-as solidariamente e sem benefício de ordem pela obrigação assumida por Marília. Considerados tais fatos, assinale a afirmativa correta.",
    "alts": [
      "O credor não poderia demandar a sociedade em razão da ausência de personalidade jurídica, sendo, contudo, possível exigir de todas as sócias, solidariamente e sem benefício de ordem, a obrigação assumida por Marília.",
      "O credor agiu corretamente ao demandar a sociedade, ainda que diante da ausência de personalidade jurídica; contudo, mesmo havendo solidariedade entre as sócias, Lucélia e Natividade possuem benefício de ordem.",
      "O credor está autorizado a demandar a sociedade, diante da ausência de personalidade jurídica, como também poderá responsabilizar as sócias Lucélia e Natividade, solidariamente e sem benefício de ordem, pela obrigação assumida por Marília.",
      "O credor está totalmente equivocado, pois a sociedade não poderia ser demandada, em razão da ausência de personalidade jurídica, e deve ser respeitado o benefício de ordem das sócias Lucélia e Natividade, que não contrataram pela sociedade."
    ],
    "certa": 1,
    "porque": "Na sociedade em comum, todos os sócios respondem solidária e ilimitadamente, mas, excetuado o que contratou pela sociedade, têm benefício de ordem (CC, art. 990).",
    "origem": "real",
    "fonte": "FGV · OAB 43º Exame · Questão 48"
  },
  {
    "id": "real-fgv-oab43-q49",
    "leiId": "codigo-civil",
    "numero": "1033",
    "ref": "CC · Art. 1.033",
    "area": "Empresarial",
    "q": "Uma sociedade simples que adotou um dos tipos societários previstos no Código Civil, com sede em Guarapari/ES, foi constituída por prazo determinado, até 31 de dezembro de 2023. Sobre a situação da sociedade empresária a partir de 1º de janeiro de 2024, assinale a afirmativa correta.",
    "alts": [
      "Ela continuará em atividade normalmente até que algum sócio ou credor requeira sua dissolução judicial nos 30 (trinta) dias seguintes após o término do prazo de duração.",
      "Os administradores devem providenciar imediatamente a investidura do liquidante, mantendo os negócios sociais por até 180 dias (cento e oitenta dias); findo esse prazo, a continuidade da atividade implica na responsabilidade ilimitada e solidária deles.",
      "A dissolução judicial da sociedade pode ser requerida por qualquer sócio, devido ao exaurimento do fim social, cabendo ao Juiz a nomeação do liquidante.",
      "A sociedade reputa-se dissolvida em razão do vencimento do prazo de duração, salvo se, sem oposição de sócio, não entrar a sociedade em liquidação, caso em que se prorrogará por tempo indeterminado."
    ],
    "certa": 3,
    "porque": "Dissolve-se a sociedade pelo vencimento do prazo de duração, salvo se, sem oposição de sócio, não entrar em liquidação, prorrogando-se por tempo indeterminado (CC, art. 1.033, I).",
    "origem": "real",
    "fonte": "FGV · OAB 43º Exame · Questão 49"
  },
  {
    "id": "real-fgv-oab43-q50",
    "leiId": "codigo-civil",
    "numero": "1364",
    "ref": "CC · Art. 1.364",
    "area": "Empresarial",
    "q": "Itarana Avícola e Abatedouro S.A. celebrou contrato de alienação fiduciária de veículos automotores com o Banco Alegre S.A. O valor financiado deveria ser pago em 60 (sessenta) prestações mensais, mas, após o vencimento da 14ª (décima quarta) prestação, a fiduciante cessou o pagamento. Sobre a hipótese, assinale a opção que indica a providência assegurada por lei ao fiduciário.",
    "alts": [
      "Vender os bens alienados a terceiros, independentemente de leilão, hasta pública, avaliação prévia ou qualquer outra medida judicial ou extrajudicial, após a comprovação prévia da mora do fiduciante, salvo disposição expressa em contrário prevista no contrato.",
      "Requerer, independentemente de comprovação da mora, contra o fiduciante, a busca e apreensão dos bens alienados fiduciariamente, a qual será concedida liminarmente, podendo ser apreciada em plantão judiciário.",
      "Ajuizar ação de execução para a entrega de coisa certa, pleiteando nos mesmos autos a busca e apreensão, que será deferida liminarmente, salvo na hipótese de ter sido requerida recuperação judicial pelo fiduciante.",
      "Promover, alternativamente ao pedido de busca e apreensão dos bens, independentemente de comprovação da mora, a consolidação da propriedade perante o competente cartório de registro de títulos e documentos, desde que haja previsão expressa no contrato em cláusula em destaque."
    ],
    "certa": 0,
    "porque": "Vencida a dívida e não paga, o credor fiduciário pode vender a coisa a terceiros, independentemente de leilão, hasta pública ou avaliação prévia, salvo disposição contrária (CC, art. 1.364).",
    "origem": "real",
    "fonte": "FGV · OAB 43º Exame · Questão 50"
  },
  {
    "id": "real-fgv-oab43-q51",
    "leiId": "cpc",
    "numero": "113",
    "ref": "CPC · Art. 113",
    "area": "Processo",
    "q": "Rodrigo e Thaís, após o início do namoro, assistiam a um show em uma arena lotada, com cerca de dez mil pessoas, promovido pela Alegria Produções Artísticas. Em um determinado momento, eles perceberam que o teto montado especialmente para o evento estava desabando e, em consequência, duas mil pessoas ficaram feridas, entre elas, Rodrigo e Thaís. Após a negativa da Alegria Produções Artísticas em reparar os danos causados, Rodrigo e Thaís convenceram todas as pessoas feridas no show a proporem ação, em conjunto, em face da produtora. Sobre o caso concreto, assinale a afirmativa correta.",
    "alts": [
      "Duas ou mais pessoas não podem litigar no mesmo processo, haja vista que a ação judicial deverá ser proposta de forma individualizada.",
      "Duas ou mais pessoas podem litigar no mesmo processo, em conjunto, mas apenas no polo ativo, ficando vedado o litisconsórcio passivo.",
      "O Juiz poderá limitar o litisconsórcio facultativo quanto ao número de litigantes na fase de conhecimento, quando este comprometer a rápida solução do litígio ou dificultar a defesa ou o cumprimento de sentença.",
      "O Juiz não poderá limitar o litisconsórcio facultativo, por ausência de previsão legal, sendo direito de todos os envolvidos no acidente propor a ação em conjunto."
    ],
    "certa": 2,
    "porque": "O juiz pode limitar o litisconsórcio facultativo quanto ao número de litigantes quando comprometer a rápida solução do litígio ou dificultar a defesa ou o cumprimento da sentença (CPC, art. 113, § 1º).",
    "origem": "real",
    "fonte": "FGV · OAB 43º Exame · Questão 51"
  },
  {
    "id": "real-fgv-oab43-q52",
    "leiId": "juizados",
    "numero": "20",
    "ref": "Lei 9.099/1995 · Art. 20",
    "area": "Processo",
    "q": "Você, como advogado(a), foi procurado(a) por Joana e por Regina, cada uma pretendendo propor ação reparatória perante os Juizados Especiais Cíveis. Joana deseja ajuizar ação para cobrar o equivalente a 100 salários mínimos, ao passo que Regina pretende cobrar o correspondente a 30 salários mínimos. Sobre as ações pretendidas por Joana e Regina, assinale a afirmativa correta.",
    "alts": [
      "Regina poderá propor ação sem advogado, pois nas causas de até 30 salários mínimos não é obrigatória a assistência de advogado.",
      "Em nenhuma hipótese Joana poderá ingressar no Juizado Especial Cível, pois este não tem competência para processar causas cujo valor exceda a 40 salários mínimos, independentemente da matéria.",
      "Para o deferimento da gratuidade de justiça, Joana e Regina deverão comprovar ter renda inferior a 10 salários mínimos.",
      "Se nas ações propostas por Joana e Regina, o demandado não comparecer à sessão de conciliação ou à audiência de instrução e julgamento, reputar-se-ão verdadeiros os fatos alegados no pedido inicial, salvo se o contrário resultar da convicção motivada do Juiz."
    ],
    "certa": 3,
    "porque": "Não comparecendo o demandado à sessão de conciliação ou à audiência de instrução e julgamento do Juizado, reputam-se verdadeiros os fatos alegados no pedido inicial, salvo convicção contrária do juiz (Lei 9.099/1995, art. 20).",
    "origem": "real",
    "fonte": "FGV · OAB 43º Exame · Questão 52"
  },
  {
    "id": "real-fgv-oab43-q53",
    "leiId": "cpc",
    "numero": "496",
    "ref": "CPC · Art. 496",
    "area": "Processo",
    "q": "Maria ajuizou ação em face da União, com pedido de condenação desta à entrega de remédios, por ser portadora de grave doença cardíaca. Após o regular processamento, o Juízo da Vara Federal competente proferiu sentença de procedência condenando a União a entregar o medicamento solicitado. A Fazenda Pública foi vencida e, na hipótese, foi aplicado pelo Juiz o instituto da remessa necessária, com o envio do processo ao Tribunal Regional Federal, embora a União não tenha apelado da sentença. Acerca da remessa necessária, segundo o ordenamento jurídico brasileiro, assinale a afirmativa correta.",
    "alts": [
      "Aplica-se a remessa necessária quando a sentença estiver fundada em entendimento firmado em incidente de assunção de competência.",
      "Aplica-se a remessa necessária quando a condenação ou o proveito econômico obtido na causa for de valor certo e líquido inferior a mil salários mínimos para a União.",
      "Não se aplica a remessa necessária aos casos de competência de Juizados Especiais da Fazenda Pública, mas pode ser aplicada às sentenças de ações ajuizadas em Varas Federais.",
      "Como a União não interpôs o recurso de apelação no prazo legal, o Juiz não poderá ordenar a remessa do processo para o reexame necessário no Tribunal, independentemente do valor dos remédios."
    ],
    "certa": 2,
    "porque": "A remessa necessária não se aplica a sentenças de Juizados Especiais da Fazenda Pública, mas pode aplicar-se a sentenças de Varas Federais contra a União, conforme o valor (CPC, art. 496).",
    "origem": "real",
    "fonte": "FGV · OAB 43º Exame · Questão 53"
  },
  {
    "id": "real-fgv-oab43-q54",
    "leiId": "cpc",
    "numero": "1012",
    "ref": "CPC · Art. 1.012",
    "area": "Processo",
    "q": "Henrique propôs ação condenatória de alimentos em face de Juliano, seu pai. A sentença julgou procedente o pedido, condenando o réu ao pagamento de R$ 5.000 (cinco mil reais) por mês. Inconformado, Juliano interpôs recurso de apelação, buscando a reforma da sentença. Após a intimação para apresentação de contrarrazões, você, como advogado(a) contratado por Henrique, deseja requerer o cumprimento provisório da sentença, com o intuito de, desde logo, receber os alimentos vincendos. Tomando o caso acima como premissa, assinale a afirmativa correta.",
    "alts": [
      "Você poderá requerer o cumprimento provisório de sentença, com dispensa de caução para a execução da decisão.",
      "Eventual reforma parcial da sentença, em razão do recurso de apelação, levará à perda de eficácia total do cumprimento, em razão de sua provisoriedade.",
      "Não incidirão multa e honorários no cumprimento provisório de sentença, pois o executado, em razão da pendência do recurso, não é obrigado a cumprir a decisão até o seu trânsito em julgado.",
      "Iniciado o cumprimento provisório de sentença, caso Juliano deposite o valor exequendo para se exonerar da multa, seu recurso de apelação não será conhecido ante a preclusão lógica do direito de recorrer."
    ],
    "certa": 0,
    "porque": "A apelação contra sentença que condena a pagar alimentos não tem efeito suspensivo (CPC, art. 1.012, § 1º, II), permitindo cumprimento provisório com dispensa de caução.",
    "origem": "real",
    "fonte": "FGV · OAB 43º Exame · Questão 54"
  },
  {
    "id": "real-fgv-oab43-q55",
    "leiId": "cpc",
    "numero": "509",
    "ref": "CPC · Art. 509",
    "area": "Processo",
    "q": "Anacleto ajuizou ação de indenização contra a sociedade empresária de telefonia Alô, tendo sido proferida sentença de procedência do pedido, com a condenação da ré ao pagamento de indenização por danos morais e materiais, mas sem especificação dos valores. A sociedade Alô interpôs recurso de apelação, ainda pendente de julgamento, mas Anacleto deseja desde logo obter a definição do montante correspondente aos danos sofridos. Acerca da situação apresentada, assinale a afirmativa correta.",
    "alts": [
      "A liquidação da sentença antes do trânsito em julgado só é cabível caso o autor ofereça caução.",
      "É possível a liquidação de sentença mesmo antes do trânsito em julgado, independentemente dos efeitos em que foi recebido o recurso de apelação.",
      "Anacleto poderá promover a liquidação de sentença antes do trânsito em julgado, caso a apelação tenha sido recebida unicamente no efeito devolutivo.",
      "Anacleto não poderá promover a liquidação de sentença antes do trânsito em julgado, uma vez que a decisão ainda pode ser modificada quando do julgamento de recurso de apelação."
    ],
    "certa": 1,
    "porque": "A liquidação pode ser requerida na pendência de recurso, processando-se em autos apartados no juízo de origem (CPC, art. 509, § 1º).",
    "origem": "real",
    "fonte": "FGV · OAB 43º Exame · Questão 55"
  },
  {
    "id": "real-fgv-oab43-q56",
    "leiId": "cpc",
    "numero": "337",
    "ref": "CPC · Art. 337",
    "area": "Processo",
    "q": "João e Marina celebraram contrato de arrendamento com previsão de cláusula compromissória arbitral, na qual estipularam que qualquer disputa de natureza patrimonial decorrente do contrato seria submetida à arbitragem. Após desentendimentos acerca do cumprimento de uma das obrigações previstas em contrato, Marina resolveu ajuizar ação judicial contra João, na qual busca indenização pelos prejuízos que alega ter sofrido. Uma vez citado, João não apresentou contestação. Durante a fase instrutória, ao examinar o contrato celebrado entre as partes, o Magistrado do caso visualizou a existência de cláusula compromissória celebrada entre as partes. Considerando o caso narrado, assinale a afirmativa correta.",
    "alts": [
      "Caso João instaure procedimento arbitral contra Marina no curso da ação judicial ajuizada por ela, ambos terão seu caso julgado exclusivamente pelo Tribunal Arbitral.",
      "As partes terão seu caso julgado pela jurisdição estatal, tendo em vista que João não alegou convenção de arbitragem como preliminar de contestação, circunstância que representa renúncia à jurisdição arbitral.",
      "João deve arguir a existência de cláusula compromissória quando apresentar manifestação requerendo a produção de provas, por se tratar do momento apropriado para apontar a existência de cláusula compromissória no contrato celebrado entre as partes.",
      "João não precisa se manifestar nos autos acerca da existência de cláusula compromissória no contrato, pois cabe ao Magistrado conhecer de ofício a existência de tal cláusula e extinguir a ação sem resolução do mérito, uma vez que não tem competência para julgar o caso."
    ],
    "certa": 1,
    "porque": "A existência de convenção de arbitragem deve ser alegada pelo réu em preliminar de contestação, sob pena de renúncia à jurisdição arbitral; o juiz não a conhece de ofício (CPC, art. 337, X e §§ 5º e 6º).",
    "origem": "real",
    "fonte": "FGV · OAB 43º Exame · Questão 56"
  },
  {
    "id": "real-fgv-oab43-q57",
    "leiId": "codigo-penal",
    "numero": "163",
    "ref": "CP · Art. 163",
    "area": "Penal",
    "q": "Um grupo realizava uma manifestação social pacífica contra o aumento da tarifa de ônibus. A atividade era acompanhada por grande contingente de policiais militares. Rodrigo, um dos manifestantes, de forma exaltada, arremessou uma pedra em uma viatura da Polícia Militar estacionada na localidade, quebrando dolosamente o vidro do para-brisa dianteiro. A partir das informações acima trazidas, assinale a opção que indica o crime cometido por Rodrigo.",
    "alts": [
      "Terrorismo.",
      "Dano simples.",
      "Dano qualificado.",
      "Ilícito civil, pois a conduta descrita não configura crime."
    ],
    "certa": 2,
    "porque": "Destruir ou deteriorar coisa alheia com dano ao patrimônio do Estado configura dano qualificado (CP, art. 163, parágrafo único, III), como quebrar o para-brisa da viatura policial.",
    "origem": "real",
    "fonte": "FGV · OAB 43º Exame · Questão 57"
  },
  {
    "id": "real-fgv-oab43-q58",
    "leiId": "codigo-penal",
    "numero": "44",
    "ref": "CP · Art. 44",
    "area": "Penal",
    "q": "Oliver, que já fora condenado por crime culposo anteriormente e que terminara de cumprir sua pena há dois anos, cometeu o crime de lesão corporal de natureza grave, previsto no Art. 129, § 1º, do CP, cuja pena cominada é de um a cinco anos de reclusão. Ele foi condenado à pena de um ano e oito meses de reclusão, tendo sua condenação sido proferida três anos após o término do cumprimento da pena pelo crime culposo anterior. Tomando por base o delito praticado e a pena aplicada, sobre a possibilidade de Oliver ter sua pena privativa de liberdade substituída por duas penas restritivas de direitos, assinale a afirmativa correta.",
    "alts": [
      "A reincidência só impediria a substituição se o crime anterior também fosse doloso.",
      "A reincidência em crime culposo não impede a substituição e tampouco há óbice pelo fato de o crime ser cometido com violência à pessoa.",
      "Uma vez que Oliver é reincidente, a substituição é vedada, sendo indiferente o fato de o crime anterior ser culposo ou mesmo o fato de o novo crime ter sido cometido com violência à pessoa.",
      "Apesar de a reincidência em crime culposo não obstar a substituição, o fato de o crime ter sido cometido com violência à pessoa impede a substituição pela pena restritiva de direitos."
    ],
    "certa": 3,
    "porque": "A substituição por restritivas de direitos exige crime sem violência ou grave ameaça à pessoa (CP, art. 44, I); a reincidência em crime culposo, sozinha, não a impediria.",
    "origem": "real",
    "fonte": "FGV · OAB 43º Exame · Questão 58"
  },
  {
    "id": "real-fgv-oab43-q59",
    "leiId": "codigo-penal",
    "numero": "7",
    "ref": "CP · Art. 7º",
    "area": "Penal",
    "q": "Rodrigo, brasileiro, obteve bolsa de estudos para intercâmbio de seis meses em uma universidade nos Estados Unidos. Nesse período, Rodrigo começou a namorar Mary, uma jovem estadunidense. Após uma crise de ciúmes, Rodrigo matou Mary, por estrangulamento, no apartamento em que morava na Flórida. O feminicídio constitui infração penal nos Estados Unidos. No dia seguinte aos fatos, Rodrigo retornou ao Brasil. Como advogado da família da vítima, esclareça a viabilidade de aplicação da Lei Penal brasileira a Rodrigo, identificando o princípio penal correspondente.",
    "alts": [
      "O princípio da bandeira ou do pavilhão admite a responsabilidade penal de Rodrigo pelo fato ocorrido no estrangeiro.",
      "O princípio da personalidade passiva impede a responsabilidade penal de Rodrigo, pois a vítima era estadunidense.",
      "O princípio da personalidade ativa enseja a hipótese de extraterritorialidade condicionada, autorizando a aplicação da Lei Penal brasileira a Rodrigo.",
      "O princípio da defesa ou da proteção impede a aplicação da Lei brasileira a fatos ocorridos no exterior, especialmente quando o autor do fato for brasileiro nato."
    ],
    "certa": 2,
    "porque": "A lei brasileira aplica-se a crime cometido por brasileiro no estrangeiro, pelo princípio da nacionalidade ou personalidade ativa, cumpridas as condições legais (CP, art. 7º, II, b).",
    "origem": "real",
    "fonte": "FGV · OAB 43º Exame · Questão 59"
  },
  {
    "id": "real-fgv-oab43-q60",
    "leiId": "codigo-penal",
    "numero": "20",
    "ref": "CP · Art. 20",
    "area": "Penal",
    "q": "João mora em Ipanema e, há dois anos, faz aula de futevôlei na praia do Leblon, três vezes por semana. João sempre realiza tal trajeto em sua bicicleta elétrica, da marca Bike legal, cor preta com banco de couro marrom. No mês passado, ao final do treino, João pegou uma bicicleta elétrica idêntica à sua e voltou para casa. Dias depois, João foi intimado a comparecer à Delegacia de Polícia para prestar declarações sobre um possível crime de furto, uma vez que o circuito de câmeras permitiu identificar que João havia levado a bicicleta de uma moça de nome Fernanda. No caso narrado, é correto afirmar que João agiu diante de",
    "alts": [
      "erro de tipo essencial.",
      "erro de tipo acidental.",
      "estado de necessidade.",
      "erro de proibição direto."
    ],
    "certa": 0,
    "porque": "Pegar bicicleta idêntica à sua por engano é erro sobre elemento constitutivo do tipo, que exclui o dolo do furto (CP, art. 20).",
    "origem": "real",
    "fonte": "FGV · OAB 43º Exame · Questão 60"
  },
  {
    "id": "real-fgv-oab43-q61",
    "leiId": "codigo-penal",
    "numero": "29",
    "ref": "CP · Art. 29",
    "area": "Penal",
    "q": "Ateneu e Moisés combinaram a prática conjunta de um crime de furto. Moisés, exímio motorista, aguardou na rua com o carro já ligado e Ateneu, especialista em abertura de cofres, ingressou na residência de um famoso jogador de futebol que atuava no exterior. Ambos pensavam que a casa estava vazia, mas ao ingressar no imóvel, Ateneu se deparou com Izabel, empregada doméstica que trabalhava no local, tendo, então, sacado a arma de fogo que portava, sem a ciência de Moisés, e matado Izabel com um tiro na testa. Ateneu levou consigo joias e dinheiro. Ao tomar ciência da morte de Izabel, Moisés não quis ficar com nada. Diante de tal situação hipotética, assinale a afirmativa correta.",
    "alts": [
      "Moisés não praticou fato criminalmente punível.",
      "Ambos praticaram, em coautoria, os delitos de homicídio e roubo.",
      "Ateneu praticou o delito de furto qualificado pelo resultado morte.",
      "Moisés deve ser responsabilizado mediante aplicação da pena relativa ao crime de furto."
    ],
    "certa": 3,
    "porque": "Na cooperação dolosamente distinta, o partícipe que quis participar de crime menos grave responde só por este, salvo previsibilidade do resultado mais grave (CP, art. 29, § 2º); Moisés responde por furto, Ateneu por latrocínio.",
    "origem": "real",
    "fonte": "FGV · OAB 43º Exame · Questão 61"
  },
  {
    "id": "real-fgv-oab43-q62",
    "leiId": "codigo-penal",
    "numero": "13",
    "ref": "CP · Art. 13",
    "area": "Penal",
    "q": "Após ter seu pedido de aumento salarial negado, Sara, empregada doméstica, adicionou, com intenção de matar, veneno na feijoada que preparou para Raquel, sua patroa. Raquel sentiu-se mal, sendo socorrida por terceiros e levada ao hospital, onde contraiu uma infecção. Ela veio a falecer dois meses após ser internada, pois a infecção fora agravada pela ingestão de veneno. Sobre tal situação hipotética, assinale a opção que indica, corretamente, o delito praticado por Sara.",
    "alts": [
      "Homicídio doloso tentado.",
      "Homicídio culposo tentado.",
      "Homicídio doloso consumado.",
      "Lesão corporal seguida de morte."
    ],
    "certa": 2,
    "porque": "A superveniência de causa relativamente independente que, por si só, produziu o resultado exclui a imputação, mas os fatos anteriores são imputados a quem os praticou (CP, art. 13, § 1º); agravada a infecção pelo veneno, Sara responde por homicídio consumado.",
    "origem": "real",
    "fonte": "FGV · OAB 43º Exame · Questão 62"
  },
  {
    "id": "real-fgv-oab43-q63",
    "leiId": "execucao-penal",
    "numero": "118",
    "ref": "Lei 7.210/1984 · Art. 118",
    "area": "Penal",
    "q": "Gabriela se dirigiu a uma agência da Caixa Econômica Federal, empresa pública federal, a fim de tentar sacar benefício assistencial pago pela União a pessoas em situação de vulnerabilidade financeira, munida de documentos falsos, em nome de terceira pessoa. Gabriela foi presa em flagrante, sendo constatado que ela estava cumprindo pena em regime aberto domiciliar por condenação relativa a outro fato. Em relação à execução penal, assinale a afirmativa que define as consequências do evento narrado.",
    "alts": [
      "A responsabilização de Gabriela depende de representação da vítima, por se tratar de delito de estelionato.",
      "Ao tomar conhecimento do novo crime, o Juiz da execução pode reconhecer a falta grave e determinar a regressão de regime sem necessidade de contraditório.",
      "Em razão da prática de crime, em tese, no curso da execução, Gabriela perdeu em definitivo o direito de obter livramento condicional pela condenação em execução.",
      "A prática de novo crime cometido por Gabriela configura, em tese, falta disciplinar de natureza grave, autorizando, de forma fundamentada, a regressão de regime per saltum."
    ],
    "certa": 3,
    "porque": "Praticar fato definido como crime doloso é falta grave e autoriza a regressão de regime, inclusive per saltum, com decisão fundamentada (Lei 7.210/1984, arts. 52 e 118, I).",
    "origem": "real",
    "fonte": "FGV · OAB 43º Exame · Questão 63"
  },
  {
    "id": "real-fgv-oab43-q64",
    "leiId": "cpp",
    "numero": "397",
    "ref": "CPP · Art. 397",
    "area": "Penal",
    "q": "Marcos foi denunciado como incurso nas penas do delito de furto simples, que consiste em um a quatro anos de reclusão. Ao apresentar resposta à acusação, a defesa se resguardou o direito de se manifestar sobre o mérito em momento oportuno. Entretanto, antes da audiência de instrução e do julgamento, você foi nomeado(a), em substituição ao advogado anterior, e percebeu que, à época da citação, já havia sido concluída a prescrição da pretensão punitiva. Assinale a opção que apresenta, corretamente, sua conduta para o caso.",
    "alts": [
      "Somente pela via do habeas corpus perante o Tribunal será possível alegar, pela primeira vez, a tese de extinção da punibilidade.",
      "Não há que se falar em preclusão, porque o requerimento de extinção da punibilidade pode ser formulado a qualquer tempo.",
      "Há preclusão temporal para alegar a matéria, porque a alegação de extinção da punibilidade somente pode ser feita por ocasião da resposta à acusação.",
      "Aguardar o momento das alegações finais para postular a extinção da punibilidade, sendo certo que a viabilidade de debater o tema depende do reconhecimento de deficiência da defesa anteriormente constituída."
    ],
    "certa": 1,
    "porque": "Extinta a punibilidade, o juiz absolve sumariamente o acusado (CPP, art. 397, IV), e a extinção pode ser reconhecida a qualquer tempo, sem preclusão.",
    "origem": "real",
    "fonte": "FGV · OAB 43º Exame · Questão 64"
  },
  {
    "id": "real-fgv-oab43-q65",
    "leiId": "cpp",
    "numero": "593",
    "ref": "CPP · Art. 593",
    "area": "Penal",
    "q": "Fábio foi submetido a julgamento pelo Tribunal do Júri e, ao final, condenado a uma pena de 15 anos de reclusão, em regime inicial fechado. Você, como advogado(a) de Fábio, interpôs tempestivo e cabível recurso. Assinale a opção que indica o recurso correto interposto e/ou suas características.",
    "alts": [
      "O recurso cabível é de apelação e o efeito devolutivo é restrito aos fundamentos de interposição.",
      "A alegação de decisão manifestamente contrária à prova dos autos só pode ser repetida por, no máximo, três vezes.",
      "O recurso cabível é o recurso em sentido estrito e tem efeito regressivo que pode ser exercido pelos próprios jurados.",
      "O recurso cabível tem ampla devolutividade, podendo o Tribunal rever todos os aspectos da sentença penal condenatória, inclusive as teses atinentes à materialidade e à autoria."
    ],
    "certa": 0,
    "porque": "Das decisões do Tribunal do Júri cabe apelação, com efeito devolutivo restrito aos fundamentos de interposição (CPP, art. 593, III).",
    "origem": "real",
    "fonte": "FGV · OAB 43º Exame · Questão 65"
  },
  {
    "id": "real-fgv-oab43-q66",
    "leiId": "constituicao-federal",
    "numero": "5",
    "ref": "CF/88 · Art. 5º",
    "area": "Penal",
    "q": "Leda se candidatou a uma vaga de emprego na sociedade empresária X. Ao se apresentar, a sócia-administradora Vera afirmou que “pessoas de cor de pele escura não são compatíveis com o perfil da vaga”, impedindo, assim, que Leda prosseguisse no processo seletivo. Indignada, Leda procura você, como advogado(a), a fim de defender seus interesses. Atuando na seara criminal em defesa dos interesses de Leda, você pode",
    "alts": [
      "propor acordo de não persecução penal à sociedade empresária X.",
      "ajuizar queixa-crime em face de Vera pelo delito de ação penal privada em tese ocorrido.",
      "promover, diretamente, a ação penal privada subsidiária da pública, de competência da Justiça Federal.",
      "comunicar o fato à autoridade policial e/ou ao Ministério Público, por se tratar de fato sujeito à ação penal pública incondicionada."
    ],
    "certa": 3,
    "porque": "A prática do racismo constitui crime inafiançável e imprescritível, sujeito a reclusão (CF, art. 5º, XLII), apurado por ação penal pública incondicionada.",
    "origem": "real",
    "fonte": "FGV · OAB 43º Exame · Questão 66"
  },
  {
    "id": "real-fgv-oab43-q67",
    "leiId": "maria-da-penha",
    "numero": "5",
    "ref": "Lei 11.340/2006 · Art. 5º",
    "area": "Penal",
    "q": "Bernardo agrediu Carolina, sua ex-companheira, causando-lhe lesões corporais leves, em razão de a vítima ser mulher. O delito em questão é apenado com reclusão de dois a cinco anos. Na qualidade de advogado(a) de Carolina, cabe notar que,",
    "alts": [
      "apesar do término do relacionamento, as disposições da Lei de Violência Doméstica e Familiar contra a Mulher são aplicáveis; ademais, não é cabível o Acordo de Não Persecução Penal, não havendo medida processual consensual em favor de Bernardo.",
      "devido ao término do relacionamento, as disposições da Lei de Violência Doméstica e Familiar contra a Mulher não são aplicáveis, mas Bernardo não pode se beneficiar de sursis processual ante a quantidade de pena abstratamente cominada ao delito.",
      "apesar do término do relacionamento, as disposições da Lei de Violência Doméstica e Familiar contra a Mulher são aplicáveis, de forma a se admitir a retratação da representação de Carolina, antes do recebimento da denúncia, em audiência especialmente designada para tal fim.",
      "devido ao término do relacionamento, as disposições da Lei de Violência Doméstica e Familiar contra a Mulher não são aplicáveis, de modo que Bernardo pode se beneficiar de sursis processual."
    ],
    "certa": 0,
    "porque": "A Lei Maria da Penha aplica-se a qualquer relação íntima de afeto, ainda que o relacionamento tenha terminado (Lei 11.340/2006, art. 5º, III), e não cabe acordo de não persecução penal em violência doméstica contra a mulher.",
    "origem": "real",
    "fonte": "FGV · OAB 43º Exame · Questão 67"
  },
  {
    "id": "real-fgv-oab43-q68",
    "leiId": "cpp",
    "numero": "207",
    "ref": "CPP · Art. 207",
    "area": "Penal",
    "q": "Em uma audiência, o Ministério Público indicou como testemunha a psiquiatra do réu. Após a qualificação da testemunha, você, na condição de advogado(a) do réu, deve",
    "alts": [
      "solicitar exceção de suspeição da testemunha, em razão de sua profissão.",
      "oferecer contradita, alegando ser a testemunha proibida de depor por ter conhecimento dos fatos em razão de sua profissão.",
      "oferecer exceção de litispendência, já que a testemunha tem conhecimento dos fatos em razão de sua profissão.",
      "aguardar para alegar a nulidade apenas em eventual recurso extraordinário, momento previsto na legislação como o único adequado para esse tipo de arguição."
    ],
    "certa": 1,
    "porque": "São proibidas de depor as pessoas que, em razão de profissão, devam guardar segredo, salvo se desobrigadas pela parte interessada (CPP, art. 207); cabe contradita à psiquiatra do réu.",
    "origem": "real",
    "fonte": "FGV · OAB 43º Exame · Questão 68"
  },
  {
    "id": "real-fgv-oab43-q69",
    "leiId": "previdencia",
    "numero": "59",
    "ref": "Lei 8.213/1991 · Art. 59",
    "area": "Social",
    "q": "Maria, empregada doméstica desde julho de 1990, no deslocamento para seu local de trabalho, sofreu um acidente em virtude de uma queda na saída do ônibus. Maria não sabe se deve procurar o sistema previdenciário desde já e se tem direito a algum benefício. Por isso, procurou você, como advogado(a). Assinale a opção que apresenta, corretamente, sua orientação.",
    "alts": [
      "O direito ao benefício não é reconhecido, pois os empregados domésticos não são cobertos pela Previdência Social brasileira.",
      "Sobre o afastamento do trabalho, sendo superior a 15 dias consecutivos, haverá direito ao benefício previdenciário por incapacidade temporária.",
      "O benefício previdenciário deve ser requerido de imediato pelo sítio eletrônico do Instituto Nacional do Seguro Social (INSS) ou por central telefônica.",
      "Sobre o afastamento do trabalho, se a incapacidade for inferior a 30 dias de afastamento, não haverá qualquer direito subjetivo a benefício previdenciário."
    ],
    "certa": 1,
    "porque": "O auxílio por incapacidade temporária é devido ao segurado incapacitado para o trabalho por mais de quinze dias consecutivos (Lei 8.213/1991, art. 59), inclusive empregada doméstica.",
    "origem": "real",
    "fonte": "FGV · OAB 43º Exame · Questão 69"
  },
  {
    "id": "real-fgv-oab43-q70",
    "leiId": "previdencia",
    "numero": "80",
    "ref": "Lei 8.213/1991 · Art. 80",
    "area": "Social",
    "q": "Lucas, segurado obrigatório do Regime Geral de Previdência Social (RGPS), cometeu um crime e foi recolhido à prisão em regime fechado, em 1º/1/2023, tendo contribuído previamente por 24 meses. Sobre a hipótese narrada, assinale a afirmativa correta.",
    "alts": [
      "O auxílio-reclusão é destinado ao segurado que foi preso, para que ele não fique desamparado.",
      "Os dependentes de Lucas fazem jus ao auxílio-reclusão, mesmo que o segurado preso não seja de baixa renda.",
      "A cônjuge de Lucas não poderá acumular o auxílio por incapacidade temporária que hoje recebe com o auxílio-reclusão decorrente da prisão do marido, devendo optar pelo mais favorável.",
      "O exercício de atividade remunerada do segurado recluso, em cumprimento de pena em regime fechado, não acarreta a perda do direito ao recebimento do auxílio-reclusão para seus dependentes."
    ],
    "certa": 3,
    "porque": "O auxílio-reclusão é devido aos dependentes do segurado de baixa renda recolhido em regime fechado, cumprida a carência de 24 contribuições (Lei 8.213/1991, arts. 25, IV, e 80), e atividade remunerada do recluso não faz perder o direito.",
    "origem": "real",
    "fonte": "FGV · OAB 43º Exame · Questão 70"
  },
  {
    "id": "real-fgv-oab43-q71",
    "leiId": "clt",
    "numero": "10-A",
    "ref": "CLT · Art. 10-A",
    "area": "Trabalho",
    "q": "Rogéria, sócia de uma sociedade empresária especializada em festas infantis, saiu fraudulentamente da empresa em 2018, transferindo formalmente suas cotas sociais a um dos empregados da sociedade empresária que não tinha condições econômicas ou solvabilidade. Rogéria, mesmo após sua saída, permaneceu com uma procuração da sociedade empresária para movimentar as contas bancárias e fazia uso regular delas com transferências para sua conta, pagamentos de empregados, fornecedores e outros compromissos. Em 2022, um dos empregados ajuizou uma reclamação trabalhista que terminou em acordo no valor de R$ 30.000 (trinta mil reais), que não foram pagos na data acertada. Não havendo condições de executar a sociedade empresária, você, como advogado(a) do exequente, requereu o incidente de desconsideração da personalidade jurídica, incluindo os sócios atuais e Rogéria. Sobre a ação interposta, considerando o que dispõe a CLT, assinale a afirmativa correta.",
    "alts": [
      "Rogéria não poderá ser alcançada, porque desligou-se formalmente da sociedade empresária há mais de dois anos.",
      "A ex-sócia, em razão da fraude perpetrada, terá responsabilidade subsidiária em relação aos sócios atuais.",
      "Rogéria terá responsabilidade solidária para com os demais sócios, em virtude da fraude na alteração societária.",
      "Não existe responsabilidade dos sócios atuais, porque eles não agiram com fraude e, assim, Rogéria também não pode ser responsabilizada."
    ],
    "certa": 2,
    "porque": "Comprovada fraude na alteração societária, o sócio retirante responde solidariamente com os demais, ainda que a saída formal tenha mais de dois anos (CLT, art. 10-A, parágrafo único).",
    "origem": "real",
    "fonte": "FGV · OAB 43º Exame · Questão 71"
  },
  {
    "id": "real-fgv-oab43-q72",
    "leiId": "clt",
    "numero": "29",
    "ref": "CLT · Art. 29",
    "area": "Trabalho",
    "q": "Sérgio foi contratado, em 2022, por uma indústria mecânica para receber um salário mensal de R$ 3.000 (três mil reais). Ele pediu para não ter a CTPS assinada, porque estava recebendo o seguro-desemprego do emprego anterior. Também não queria ter contracheque formal para que a ex-esposa não soubesse do novo emprego, uma vez que estava devendo a pensão alimentícia e não queria que houvesse desconto judicial. A sociedade empresária cedeu aos seus argumentos e não assinou sua carteira profissional. Sobre a decisão da sociedade empresária, considerando o que dispõe a CLT, assinale a afirmativa correta.",
    "alts": [
      "Ela não precisa assinar a CTPS, desde que isso esteja previsto em norma coletiva.",
      "Ela agiu incorretamente, porque deveria anotar o contrato de trabalho na CTPS no prazo de cinco dias úteis.",
      "Ela está equivocada, pois a anotação da CTPS é direito irrenunciável e deve ser feita em 15 (quinze) dias corridos.",
      "Ela agiu corretamente, porque essa era a vontade livre manifestada pelo empregado e, atualmente, o negociado suplanta o legislado."
    ],
    "certa": 1,
    "porque": "O empregador tem cinco dias úteis para anotar o contrato de trabalho na CTPS (CLT, art. 29), ainda que o empregado peça para não assinar.",
    "origem": "real",
    "fonte": "FGV · OAB 43º Exame · Questão 72"
  },
  {
    "id": "real-fgv-oab43-q73",
    "leiId": "clt",
    "numero": "477-B",
    "ref": "CLT · Art. 477-B",
    "area": "Trabalho",
    "q": "As irmãs Margarida, Hortência e Rosa aderiram ao plano de demissão voluntária (PDV) oferecido pelos seus respectivos empregadores. No caso de Margarida, a previsão do PDV encontrava-se em acordo coletivo de trabalho; no caso de Hortência, estava previsto em convenção coletiva de trabalho; e, no caso de Rosa, em norma interna definida pelo empregador. Feitas as extinções dos contratos em 2024, sem ressalvas, as irmãs pretendem ajuizar reclamação trabalhista postulando direitos supostamente lesados ao longo do pacto laboral. Considerando a situação apresentada e os termos da CLT, assinale a afirmativa correta.",
    "alts": [
      "Margarida e Hortência deram quitação plena e irrevogável dos direitos decorrentes da relação empregatícia, não podendo postular diferenças.",
      "As três irmãs poderão ajuizar ação trabalhista com chance de sucesso, porque não houve homologação do PDV no sindicato de classe das empregadas.",
      "A quitação geral somente ocorrerá no caso de Hortência, porque foi elaborada em convenção coletiva de trabalho.",
      "Nenhuma das irmãs poderá ajuizar ação, porque elas se submeteram às regras do PDV e não fizeram constar ressalva."
    ],
    "certa": 0,
    "porque": "Plano de demissão voluntária previsto em convenção ou acordo coletivo enseja quitação plena e irrevogável dos direitos da relação empregatícia, salvo disposição em contrário (CLT, art. 477-B).",
    "origem": "real",
    "fonte": "FGV · OAB 43º Exame · Questão 73"
  },
  {
    "id": "real-fgv-oab43-q75",
    "leiId": "clt",
    "numero": "611-A",
    "ref": "CLT · Art. 611-A",
    "area": "Trabalho",
    "q": "Determinada sociedade empresária firmou acordo coletivo com o sindicato dos empregados dispondo sobre banco de horas e compensação de horas extras, assim como sobre redução de intervalo. A jornada inicial de oito horas diárias, de segunda a sexta-feira, e quatro horas no sábado, perfazendo um total de 44 horas foi alterada. Pelo acordo coletivo, foi estabelecido que os empregados trabalhariam 30 minutos a mais no final do dia de segunda a quinta-feira e teriam apenas 30 minutos de intervalo, o que aumentaria o total trabalhado para nove horas diárias. Na sexta-feira o trabalho seria normal, com oito horas de jornada e intervalo de uma hora, e não haveria mais trabalho aos sábados. As horas extras excedentes seriam compensadas em até três meses com folgas ou redução da jornada diária de acordo com o banco de horas. Alguns empregados ajuizaram reclamação trabalhista questionando a alteração, alegando prejuízo por trabalharem mais, com a redução do intervalo e uma maior jornada, afirmando que isso contrariava a CLT e a CRFB. Sobre a hipótese apresentada, assinale a afirmativa correta.",
    "alts": [
      "O acordo coletivo é válido, exceto quanto ao banco de horas.",
      "O acordo coletivo é inválido com relação ao acréscimo de jornada, pois o limite diário constitucional é de oito horas.",
      "O acordo coletivo é inválido apenas com relação à redução do intervalo, pois, para a jornada de oito horas, o intervalo mínimo é de uma hora.",
      "Em todas as hipóteses, não há violação à CLT ou à CRFB, pois admite-se a prevalência do negociado sobre o legislado, respeitados os limites mínimos previstos na Constituição."
    ],
    "certa": 3,
    "porque": "Convenção e acordo coletivo têm prevalência sobre a lei ao dispor sobre jornada, banco de horas e intervalo intrajornada respeitado o mínimo de trinta minutos (CLT, art. 611-A, I a III).",
    "origem": "real",
    "fonte": "FGV · OAB 43º Exame · Questão 75"
  },
  {
    "id": "real-fgv-oab43-q76",
    "leiId": "clt",
    "numero": "852-A",
    "ref": "CLT · Art. 852-A",
    "area": "Trabalho",
    "q": "Você, como advogado(a), foi procurado(a) por Orlando, ex-funcionário da sociedade empresária Limpeza Total Ltda., a qual prestava serviços para uma autarquia pública federal, aduzindo que foi dispensado sem receber as verbas rescisórias. Você deseja propor uma reclamação trabalhista em face da ex-empregadora, mas tem conhecimento de que esta não possui lastro financeiro algum, apesar do valor da causa da ação, que monta o equivalente a 30 salários mínimos. Orlando, como trabalhava no Departamento de Recursos Humanos, forneceu dados e provas de que a tomadora dos serviços nunca fiscalizou o contrato, nem conferiu o adimplemento de quaisquer dos direitos trabalhistas dos empregados terceirizados. Na melhor defesa de seu cliente, assinale a afirmativa que apresenta, corretamente, o que você deverá propor.",
    "alts": [
      "Uma ação apenas em face da ex-empregadora, pois não cabe responsabilidade subsidiária da autarquia pública federal.",
      "Uma ação exclusivamente em face da tomadora dos serviços, pelo rito sumaríssimo, pois já tem conhecimento do inadimplemento da ex-empregadora.",
      "Uma reclamação trabalhista em face da ex-empregadora e da tomadora dos serviços, que responderá subsidiariamente, sendo certo que a ação correrá pelo rito ordinário.",
      "Uma reclamação trabalhista em face da ex-empregadora e da tomadora dos serviços, que responderá subsidiariamente, sendo certo que a ação correrá pelo rito sumaríssimo."
    ],
    "certa": 2,
    "porque": "Estão excluídas do procedimento sumaríssimo as demandas em que é parte a Administração Pública direta, autárquica e fundacional (CLT, art. 852-A, parágrafo único); contra a autarquia tomadora, o rito é o ordinário, com responsabilidade subsidiária.",
    "origem": "real",
    "fonte": "FGV · OAB 43º Exame · Questão 76"
  },
  {
    "id": "real-fgv-oab43-q77",
    "leiId": "clt",
    "numero": "731",
    "ref": "CLT · Art. 731",
    "area": "Trabalho",
    "q": "José Luiz ajuizou reclamação trabalhista em face de Lojas Internacionais Ltda., pleiteando verbas resilitórias e horas extras. No dia da audiência, apesar de regularmente notificado, José Luiz injustificadamente não compareceu. Seu advogado, presente, requereu a dispensa de custas pela gratuidade de justiça, o que foi deferido pelo Juiz, com a concordância do réu e do respectivo advogado, também presentes na audiência. Ação idêntica foi ajuizada um mês após o fato, e, de novo, José Luiz injustificadamente não compareceu, sendo que, dessa vez, uma hora após a audiência, ele compareceu à sala de audiência e disse ao Juiz e ao secretário da audiência que dormira demais, perdendo a hora, e, por isso, atrasou-se e não chegou no horário. Foi juntada certidão do fato ao processo, no qual, novamente, foi acolhido o seu requerimento de gratuidade de justiça. As duas ações anteriormente ajuizadas foram extintas sem resolução do mérito. Agora, você foi procurado por José Luiz para, como advogado(a), ajuizar outra ação idêntica. Sobre as consequências das ausências de José Luiz para o ajuizamento de outra demanda, assinale a afirmativa correta.",
    "alts": [
      "Ocorrerá a confissão do autor.",
      "Não há penalidade, já que José Luiz, em ambas as situações, foi dispensado do pagamento das custas.",
      "José Luiz incorrerá na pena da perempção, perdendo, pelo prazo de seis meses, o direito de reclamar perante a Justiça do Trabalho.",
      "José Luiz poderá reclamar imediatamente, mas, independentemente, da prescrição parcial quinquenal, será descontado do prazo da sua reclamação o período de seis meses."
    ],
    "certa": 2,
    "porque": "O reclamante que der causa a dois arquivamentos seguidos por não comparecer à audiência perde, pelo prazo de seis meses, o direito de reclamar perante a Justiça do Trabalho (CLT, art. 731).",
    "origem": "real",
    "fonte": "FGV · OAB 43º Exame · Questão 77"
  },
  {
    "id": "real-fgv-oab43-q78",
    "leiId": "clt",
    "numero": "818",
    "ref": "CLT · Art. 818",
    "area": "Trabalho",
    "q": "Você, na qualidade de advogado(a) de Pedro, ajuizou reclamação trabalhista em face da indústria de calçados Guanabara. Pedro trabalhou para a sociedade empresária ré, entre os anos de 2018 e 2022, e afirma que não recebeu o 13º salário de 2021 e que trabalhava cerca de 10 horas por dia. Você ajuizou reclamação trabalhista, pretendendo o pagamento do 13º salário de 2021 e as horas extras. A ex-empregadora apresentou defesa, aduzindo que pagou o 13º salário, que, conforme cartões de ponto juntados, Pedro não realizava horas extras e sua jornada estava prevista em norma coletiva da categoria. Na qualidade de advogado(a) de Pedro, você impugnou os cartões de ponto argumentando que não refletiam o real horário laborado, sendo certo que os documentos mostram horários variados de início e fim da jornada. Acerca do ônus da prova que incumbirá ao seu cliente, de acordo com a CLT, e o entendimento jurisprudencial consolidado do TST, assinale a afirmativa correta.",
    "alts": [
      "O ônus da prova do pagamento do 13º salário caberá à ré e, o das horas extras, ao autor.",
      "A ré deverá provar o pagamento do 13º salário, assim como a inexistência das horas extras, uma vez que os controles de ponto foram impugnados.",
      "Em razão da variação de horários registrada nos cartões de ponto, o ônus da prova recairá sobre a ré para as horas extras, bem como para o 13º salário, já que o pagamento é fato extintivo da obrigação.",
      "Dada a variação de horários, há presunção absoluta da validade da jornada indicada nos cartões de ponto, tendo a ré se desincumbido do ônus. Cabe à ré a prova do pagamento do 13º salário, por ser fato extintivo da obrigação."
    ],
    "certa": 0,
    "porque": "Ao reclamante incumbe provar o fato constitutivo do seu direito (CLT, art. 818, I); impugnados cartões de ponto com horários variados, o ônus das horas extras segue com o empregado.",
    "origem": "real",
    "fonte": "FGV · OAB 43º Exame · Questão 78"
  },
  {
    "id": "real-fgv-oab43-q79",
    "leiId": "clt",
    "numero": "824",
    "ref": "CLT · Art. 824",
    "area": "Trabalho",
    "q": "Em sede de reclamação trabalhista, você é advogado(a) da parte autora, um ex-empregado de uma sociedade empresária. No curso da instrução, após ser ouvida uma testemunha da ré, o advogado da parte contrária requereu a oitiva da segunda testemunha, que estava sentada dentro da sala de audiência, tendo presenciado o curso da instrução até aquele momento. Apesar da sua manifestação em sentido contrário, o Juiz deferiu a produção da prova, prosseguindo com a instrução, sendo certo que permitiu que o advogado da parte ré interrogasse diretamente a testemunha, o que causava o risco de indução de respostas. A fim de assegurar o bom curso da instrução probatória, assinale a afirmativa que apresenta a ação que você, corretamente, assumiu na defesa do interesse de seu cliente.",
    "alts": [
      "Interpor reclamação correicional imediatamente, o que acarretará na suspensão da audiência.",
      "Interpor agravo de instrumento contra a decisão de prosseguimento na instrução, acarretando a suspensão do processo.",
      "Lavrar protesto quanto à presença da testemunha na sala de audiência durante a instrução, mas não há irregularidade quanto à forma de inquirição.",
      "Consignar protestos pela contaminação do depoimento da segunda testemunha da ré, bem como pela inquirição direta da testemunha, na primeira oportunidade de se manifestar em audiência."
    ],
    "certa": 3,
    "porque": "O juiz providenciará para que o depoimento de uma testemunha não seja ouvido pelas demais que tenham de depor (CLT, art. 824), e a inquirição é feita pelo juiz (CLT, art. 820); cabe protesto na primeira oportunidade.",
    "origem": "real",
    "fonte": "FGV · OAB 43º Exame · Questão 79"
  },
  {
    "id": "real-fgv-oab43-q80",
    "leiId": "clt",
    "numero": "884",
    "ref": "CLT · Art. 884",
    "area": "Trabalho",
    "q": "Em execução que tramita perante a 120ª Vara do Trabalho de Salvador, o executado é um ente público condenado de forma subsidiária em virtude de uma terceirização na qual foi comprovado que não houve fiscalização adequada. Contudo, o valor homologado pelo Juízo não obteve a concordância do executado, que entende estar majorado em relação à coisa julgada formada. Considerando a dinâmica da execução prevista na norma de regência, assinale a afirmativa correta.",
    "alts": [
      "É desnecessária a garantia do Juízo e o ente público terá 30 (trinta) dias para embargar.",
      "Caberá ao ente público garantir o Juízo e ajuizar embargos à execução no prazo de oito dias.",
      "É desnecessária a garantia do Juízo e o ente público terá oito dias para embargar.",
      "Caberá ao ente público garantir o Juízo e ajuizar embargos à execução no prazo de 16 dias."
    ],
    "certa": 0,
    "porque": "Nos embargos à execução trabalhista, o ente público é dispensado da garantia do juízo e tem trinta dias para embargar (CLT, art. 884).",
    "origem": "real",
    "fonte": "FGV · OAB 43º Exame · Questão 80"
  },
  {
    "id": "real-fgv-oab44-q11",
    "leiId": "constituicao-federal",
    "numero": "199",
    "ref": "CF/88 · Art. 199",
    "area": "Constitucional",
    "q": "Após diversos indicadores de qualidade da saúde evidenciarem que, entre todos os estados da Federação, o Estado Delta é aquele que oferta o pior serviço de saúde à sua população, o governador desse Estado prometeu elevado investimento público na área. Ele assegurou que iria trabalhar junto à Assembleia Legislativa no sentido de aumentar a dotação orçamentária dos hospitais públicos estaduais, como, também, auxiliar financeiramente os hospitais privados que comprovassem, por vias fidedignas, que sua margem de lucro estaria sendo insuficiente para investir em uma melhor qualidade no atendimento. Sobre o posicionamento do governador, segundo a perspectiva jurídico-constitucional, assinale a afirmativa correta.",
    "alts": [
      "Ele poderá cumprir sua promessa, contanto que não ultrapasse o percentual máximo de gastos constitucionalmente permitidos para os serviços de saúde.",
      "Ele poderá promover a política de saúde indicada, porque, como chefe do Poder Executivo de ente federativo autônomo, é ele quem determina as ações de governo.",
      "Ele não está autorizado a destinar recursos públicos para auxiliar hospitais privados que possuam a característica explicitada no caso narrado.",
      "Ele não poderá concretizar sua promessa, já que a matéria orçamentária em temas relacionados ao cuidado e à defesa da saúde é de competência exclusiva da União."
    ],
    "certa": 2,
    "porque": "É vedada a destinação de recursos públicos para auxílios ou subvenções a instituições privadas de saúde com fins lucrativos (CF, art. 199, § 2º).",
    "origem": "real",
    "fonte": "FGV · OAB 44º Exame · Questão 11"
  },
  {
    "id": "real-fgv-oab44-q12",
    "leiId": "constituicao-federal",
    "numero": "109",
    "ref": "CF/88 · Art. 109",
    "area": "Constitucional",
    "q": "Um consumidor, cliente de instituição financeira constituída sob a forma de sociedade de economia mista federal, teve seu nome negativado indevidamente em um cadastro de devedores. Por essa razão, procurou você, na qualidade de advogado(a), para saber se seria possível ingressar, de acordo com a Constituição da República, com uma ação de responsabilidade civil em face da referida instituição no âmbito da Justiça Federal. Com base na situação descrita e no sistema jurídico-constitucional brasileiro, assinale a opção que apresenta, corretamente, sua resposta.",
    "alts": [
      "A competência para apreciar a ação de responsabilidade civil a ser proposta é da Justiça Federal, pois a União, indiretamente, figura no polo passivo.",
      "A ação deve ser proposta perante a Justiça Estadual, não perante a Justiça Federal, isto se o referido foro tiver sido definido pela lei que autorizou a criação da instituição financeira.",
      "Por se tratar de sociedade de economia mista federal, a competência originária para a apreciação da ação de responsabilidade civil é do Tribunal Regional Federal da região do consumidor.",
      "A despeito de possuir a União como seu sócio majoritário, a ação de responsabilidade civil em face da instituição financeira deve ser proposta na Justiça Estadual."
    ],
    "certa": 3,
    "porque": "Sociedade de economia mista federal não figura no rol da competência da Justiça Federal, que alcança União, autarquia e empresa pública federais (CF, art. 109, I); a ação vai à Justiça Estadual.",
    "origem": "real",
    "fonte": "FGV · OAB 44º Exame · Questão 12"
  },
  {
    "id": "real-fgv-oab44-q13",
    "leiId": "constituicao-federal",
    "numero": "102",
    "ref": "CF/88 · Art. 102",
    "area": "Constitucional",
    "q": "No Estado Sigma foi promulgada a Lei Estadual nº X/2024, que aborda matéria de Direito Financeiro. Ocorre que os dispositivos desse diploma normativo entram em conflito com as normas do Ato das Disposições Constitucionais Transitórias (ADCT) que ainda produzem seus naturais efeitos. O Presidente do Partido Político Delta, o deputado federal João Silva, sem possuir conhecimentos jurídicos, resolve consultar você, como advogado(a), para saber se poderia questionar a constitucionalidade das normas da Lei Estadual nº X/2024, por afrontarem as normas do ADCT. Assinale a opção que indica a resposta correta à consulta formulada.",
    "alts": [
      "Embora federais, as normas do ADCT possuem hierarquia legal, razão pela qual não poderia haver controle de constitucionalidade, mas controle de legalidade da Lei Estadual nº X/2024.",
      "As normas do ADCT, por possuírem status supralegal, poderiam servir de parâmetro para aferir a validade da Lei Estadual nº X/2024, muito embora não pudessem ser consideradas normas paramétricas para o controle de constitucionalidade.",
      "Na medida em que as normas do ADCT têm estatura constitucional, pode ser proposta Ação Direta de Inconstitucionalidade para que seja reconhecida a inconstitucionalidade das normas da Lei Estadual nº X/2024.",
      "Como o ADCT possui natureza legal, uma possível antinomia entre suas normas e as da Lei Estadual nº X/2024 faria que as normas anteriores, as do ADCT, fossem tacitamente revogadas."
    ],
    "certa": 2,
    "porque": "As normas do ADCT têm estatura constitucional e servem de parâmetro para ação direta de inconstitucionalidade contra lei estadual perante o STF (CF, art. 102, I, a).",
    "origem": "real",
    "fonte": "FGV · OAB 44º Exame · Questão 13"
  },
  {
    "id": "real-fgv-oab44-q14",
    "leiId": "constituicao-federal",
    "numero": "63",
    "ref": "CF/88 · Art. 63",
    "area": "Constitucional",
    "q": "O Presidente da República apresentou projeto de lei para aumentar a remuneração dos cargos X e Y do Poder Executivo. Durante a tramitação na Câmara dos Deputados, foi aprovada uma emenda parlamentar que estendeu esse aumento também aos cargos W e X. Sobre a emenda parlamentar apresentada, considerando a sistemática estabelecida pela Constituição da República, assinale a afirmativa correta.",
    "alts": [
      "Deve ser considerada válida, pois o Congresso Nacional tem competência para modificar projetos de lei de iniciativa do Presidente da República.",
      "É constitucional, desde que seja aprovada pela maioria absoluta dos membros da Câmara dos Deputados e do Senado Federal.",
      "Deve ser considerada inválida, pois o aumento de remuneração só pode ser feito por medida provisória editada pelo Presidente da República.",
      "É inconstitucional, pois não se pode aumentar despesa prevista em projetos de lei de iniciativa exclusiva do Presidente da República."
    ],
    "certa": 3,
    "porque": "Não se admite emenda que aumente a despesa prevista em projeto de iniciativa exclusiva do Presidente da República (CF, art. 63, I).",
    "origem": "real",
    "fonte": "FGV · OAB 44º Exame · Questão 14"
  },
  {
    "id": "real-fgv-oab44-q16",
    "leiId": "constituicao-federal",
    "numero": "5",
    "ref": "CF/88 · Art. 5º",
    "area": "Constitucional",
    "q": "Durante uma forte tempestade que causou inundações e interrupções no fornecimento de energia na cidade Delta, o Prefeito Municipal, buscando evitar o agravamento da situação de iminente perigo público, requisitou um gerador de energia de propriedade da sociedade empresária Gama para manter em funcionamento o hospital municipal. O equipamento foi utilizado por dois dias, até que o fornecimento de energia fosse restabelecido, o que não causou qualquer dano ao bem requisitado. Diante dessa situação, o sócio-gerente de Gama compareceu à Prefeitura de Delta para exigir indenização pela requisição do bem. A esse respeito, assinale a afirmativa correta.",
    "alts": [
      "A sociedade empresária Gama tem direito à indenização, independentemente de ter havido dano ao bem.",
      "Como o bem não sofreu danos durante sua utilização, a sociedade empresária Gama não tem direito à indenização.",
      "A utilização de bem privado, em prol do interesse público, sendo-lhe causado dano, ou não, não gera direito à indenização.",
      "A sociedade empresária Gama só teria direito à indenização se a requisição tivesse sido realizada por autoridade federal, mas não pela autoridade citada no caso concreto."
    ],
    "certa": 1,
    "porque": "Na requisição por iminente perigo público, a indenização ulterior só é devida se houver dano ao bem requisitado (CF, art. 5º, XXV).",
    "origem": "real",
    "fonte": "FGV · OAB 44º Exame · Questão 16"
  },
  {
    "id": "real-fgv-oab44-q19",
    "leiId": "constituicao-federal",
    "numero": "14",
    "ref": "CF/88 · Art. 14",
    "area": "Constitucional",
    "q": "Maria e João foram eleitos, respectivamente, prefeita e vice-prefeito do Município Alfa, com poucos votos de vantagem sobre Ana e Antônio, que formavam a outra chapa que disputou a eleição. Dez dias após a diplomação dos eleitos, os integrantes da chapa derrotada obtiveram provas cabais de que os integrantes da chapa vencedora teriam praticado uma fraude, o que comprometera a normalidade e a legitimidade do pleito. Sobre o caso apresentado, como advogado(a) dos integrantes da chapa derrotada, assinale a medida judicial que deve ser ajuizada em face dos integrantes da chapa vencedora.",
    "alts": [
      "Investigação judicial eleitoral.",
      "Ação de captação ilícita de votos.",
      "Recurso contra expedição de diploma.",
      "Ação de impugnação de mandato eletivo."
    ],
    "certa": 3,
    "porque": "Fraude que compromete a normalidade e a legitimidade da eleição é impugnada por ação de impugnação de mandato eletivo, no prazo de quinze dias da diplomação (CF, art. 14, § 10).",
    "origem": "real",
    "fonte": "FGV · OAB 44º Exame · Questão 19"
  },
  {
    "id": "real-fgv-oab44-q21",
    "leiId": "lindb",
    "numero": "9",
    "ref": "LINDB · Art. 9º",
    "area": "Civil",
    "q": "João, brasileiro domiciliado no Japão, celebrou um contrato presencial no Japão com Adam, estrangeiro domiciliado no Brasil, com uma cláusula de eleição de foro, em que o Brasil foi escolhido como competente para resolver eventuais conflitos. A controvérsia sobre o contrato foi submetida à justiça brasileira. Assinale a opção que indica, conforme a Lei de Introdução às normas do Direito Brasileiro (LINDB), a lei que deve ser aplicada para a resolução da lide.",
    "alts": [
      "A do Brasil, devido à cláusula de eleição de foro.",
      "A do Japão, porque é o local em que João é domiciliado.",
      "A do Brasil, porque é o local em que Adam é domiciliado.",
      "A do Japão, porque é o local em que o contrato foi celebrado."
    ],
    "certa": 3,
    "porque": "Para qualificar e reger as obrigações, aplica-se a lei do país em que se constituírem; celebrado presencialmente no Japão, o contrato se rege pela lei japonesa (LINDB, art. 9º).",
    "origem": "real",
    "fonte": "FGV · OAB 44º Exame · Questão 21"
  },
  {
    "id": "real-fgv-oab44-q23",
    "leiId": "constituicao-federal",
    "numero": "165",
    "ref": "CF/88 · Art. 165",
    "area": "Constitucional",
    "q": "Em um determinado exercício financeiro, o Projeto de Lei Orçamentária Anual (PLOA) enviado pelo Governador do Estado Alfa à Assembleia Legislativa dispunha sobre matérias relacionadas ao direito financeiro, entre as quais: I. autorização para abertura de créditos adicionais suplementares; II. autorização para abertura de créditos adicionais especiais; III. autorização para contratação de operações de crédito; IV. autorização para contratação de operações de crédito por antecipação de receita. Diante desse cenário, à luz do texto da Constituição Federal de 1988, assinale a afirmativa correta.",
    "alts": [
      "A autorização para abertura de créditos adicionais suplementares não poderia constar neste PLOA.",
      "A autorização para abertura de créditos adicionais especiais foi indevidamente inserida neste PLOA.",
      "A autorização para contratação de operações de crédito não poderia ser prevista neste PLOA.",
      "A Constituição Federal expressamente proíbe que se insira no PLOA autorização para contratação de operações de crédito por antecipação de receita."
    ],
    "certa": 1,
    "porque": "A lei orçamentária anual só pode conter autorização para créditos suplementares e contratação de operações de crédito, inclusive por antecipação de receita (CF, art. 165, § 8º); créditos especiais ficam fora.",
    "origem": "real",
    "fonte": "FGV · OAB 44º Exame · Questão 23"
  },
  {
    "id": "real-fgv-oab44-q25",
    "leiId": "constituicao-federal",
    "numero": "155",
    "ref": "CF/88 · Art. 155",
    "area": "Tributário",
    "q": "Paulo, domiciliado em Ubatuba (SP), era proprietário de uma única embarcação automotora, que ficava ancorada em Paraty (RJ). Ele veio a falecer no início do ano de 2024, em Belo Horizonte (MG), durante visita à filha e única herdeira, Joana, domiciliada nesta mesma cidade. A filha, maior de idade e capaz, realizou o inventário extrajudicial de seu pai perante tabelião de Belo Horizonte (MG). De acordo com o texto da Constituição Federal de 1988, assinale a opção que indica, corretamente, o Estado em que o Imposto sobre Transmissão Causa Mortis e Doação (ITCMD) incidente sobre essa transmissão causa mortis é devido.",
    "alts": [
      "Minas Gerais, por ser o local onde se processou o inventário extrajudicial.",
      "Minas Gerais, por ser o local de domicílio da única herdeira.",
      "São Paulo, por ser o local de domicílio do falecido.",
      "Rio de Janeiro, por ser o local onde ancorada a embarcação automotora."
    ],
    "certa": 2,
    "porque": "Relativamente a bens móveis, o ITCMD compete ao Estado onde era domiciliado o de cujus (CF, art. 155, § 1º, II), no caso São Paulo.",
    "origem": "real",
    "fonte": "FGV · OAB 44º Exame · Questão 25"
  },
  {
    "id": "real-fgv-oab44-q26",
    "leiId": "constituicao-federal",
    "numero": "150",
    "ref": "CF/88 · Art. 150",
    "area": "Tributário",
    "q": "A entidade religiosa ABC requereu o reconhecimento da imunidade de IPTU do imóvel em que realizava seus cultos, bem como do edifício ao lado, que servia de moradia para seus ministros religiosos e suas famílias. O Município Alfa negou parcialmente tal reconhecimento, afirmando que, embora ambos os imóveis fossem registrados em nome da entidade religiosa ABC, possuíam matrículas distintas no Registro de Imóveis. Desta forma, reconheceu que apenas o imóvel em que realizava seus cultos seria contemplado com a imunidade tributária reconhecida pela Constituição Federal. Surpreendida, a entidade religiosa ABC procurou você, como advogado(a), para questionar essa decisão. Assinale a opção que apresenta, corretamente, sua orientação para o caso.",
    "alts": [
      "A entidade deve escolher sobre qual imóvel deve recair a imunidade do IPTU, uma vez que os imóveis têm matrículas distintas.",
      "O imóvel que tem como função precípua a realização dos cultos fará jus à imunidade do IPTU, já que os imóveis apresentam duplicidade de matrículas.",
      "A imunidade tributária religiosa do IPTU beneficia o imóvel em que se realiza o culto e todos os imóveis afetados à sua finalidade essencial, ainda que os imóveis tenham matrículas distintas.",
      "Para que os imóveis pudessem gozar da imunidade tributária religiosa do IPTU, seria necessário que suas matrículas fossem unificadas."
    ],
    "certa": 2,
    "porque": "A imunidade dos templos de qualquer culto alcança o patrimônio afetado às finalidades essenciais da entidade religiosa, ainda que os imóveis tenham matrículas distintas (CF, art. 150, VI, b).",
    "origem": "real",
    "fonte": "FGV · OAB 44º Exame · Questão 26"
  },
  {
    "id": "real-fgv-oab44-q27",
    "leiId": "constituicao-federal",
    "numero": "155",
    "ref": "CF/88 · Art. 155",
    "area": "Tributário",
    "q": "Uma sociedade empresária do setor petrolífero adquiriu uma Unidade Flutuante de Produção, Armazenamento e Transferência de Petróleo, a fim de produzir petróleo nas águas territoriais brasileiras. Esta Unidade tem capacidade de se locomover pelas águas por meio de motores próprios, razão pela qual o Estado Alfa, onde fica o domicílio da sociedade empresária, publicou, em 10/02/2024, lei estadual ordinária estabelecendo que a propriedade de tais Unidades configura fato gerador de IPVA. Diante desse cenário, assinale a afirmativa correta.",
    "alts": [
      "Embora se trate de veículo automotor, a Constituição Federal proíbe a incidência de IPVA sobre quaisquer veículos aquáticos.",
      "O IPVA não pode incidir sobre veículo que é utilizado nas águas territoriais brasileiras, mas apenas se fosse utilizado em terra.",
      "Somente por lei complementar se poderia delimitar a incidência de IPVA sobre este tipo de Unidade.",
      "Apesar de poder ser classificada como veículo automotor, o IPVA não incidirá por exceção constitucional."
    ],
    "certa": 3,
    "porque": "O IPVA não incide sobre embarcações, por exceção constitucional expressa, ainda que a unidade flutuante possa ser classificada como veículo automotor (CF, art. 155, § 6º, III).",
    "origem": "real",
    "fonte": "FGV · OAB 44º Exame · Questão 27"
  },
  {
    "id": "real-fgv-oab44-q28",
    "leiId": "ctn",
    "numero": "201",
    "ref": "CTN · Art. 201",
    "area": "Tributário",
    "q": "José recebeu notificação para pagar ou impugnar o lançamento referente a determinado crédito tributário estadual dentro do prazo de 30 dias corridos. No 20º dia do recebimento da notificação, quando pretendia protocolizar impugnação administrativa contra a cobrança, verificou, por meio da Internet, que seu nome já constava do cadastro da Dívida Ativa Estadual, em razão da dívida que lhe fora notificada. Diante desse cenário, assinale a afirmativa correta.",
    "alts": [
      "Como já ocorrera previamente o lançamento tributário, a inserção do nome de José no cadastro da Dívida Ativa Estadual era devida.",
      "Foi indevida a inserção do nome de José no cadastro da Dívida Ativa Estadual antes do vencimento do prazo para pagamento ou impugnação.",
      "É possível a inserção do nome de José no cadastro da Dívida Ativa Estadual, sob condição resolutiva vinculada ao prazo de 30 dias ofertado para que pagasse ou impugnasse o lançamento.",
      "O lançamento da dívida tributária se faz por meio do Termo de Inscrição em Dívida Ativa, razão pela qual não seria possível fazer o lançamento sem que o nome de José fosse inscrito em Dívida Ativa."
    ],
    "certa": 1,
    "porque": "Dívida ativa tributária é o crédito definitivamente constituído, depois de esgotado o prazo para pagamento ou impugnação (CTN, art. 201); a inscrição no 20º dia foi indevida.",
    "origem": "real",
    "fonte": "FGV · OAB 44º Exame · Questão 28"
  },
  {
    "id": "real-fgv-oab44-q29",
    "leiId": "constituicao-federal",
    "numero": "151",
    "ref": "CF/88 · Art. 151",
    "area": "Tributário",
    "q": "Tendo ocorrido uma situação de calamidade pública no Município Alfa, no final do ano de 2022, a União enviou vultosos recursos federais para enfrentar tal situação. De modo a também diminuir a carga tributária sobre a população municipal nesse período, a União, por lei federal, aprovou uma isenção de Imposto sobre a Propriedade Predial e Territorial Urbana (IPTU) no Município, por todo o ano de 2023. O Prefeito municipal estava de acordo e editou um decreto para regulamentar a forma como se daria o gozo dessa isenção. Diante desse cenário, assinale a afirmativa correta.",
    "alts": [
      "A referida isenção, para ser válida, deveria ter sido veiculada por lei municipal.",
      "A União, em situação de calamidade pública, excepcionalmente, fica autorizada por lei federal a conceder isenção de qualquer imposto municipal.",
      "A União, como ente central, pode condicionar a entrega de tais recursos ao Município à aceitação de que lei federal conceda isenção de imposto municipal.",
      "A edição de decreto por parte do Prefeito configura a concordância do ente municipal com a concessão de tal isenção, tornando-a válida por ratificação expressa do Município."
    ],
    "certa": 0,
    "porque": "É vedado à União instituir isenção de tributo da competência de Município, como o IPTU; a isenção válida teria de vir de lei municipal (CF, art. 151, III).",
    "origem": "real",
    "fonte": "FGV · OAB 44º Exame · Questão 29"
  },
  {
    "id": "real-fgv-oab44-q30",
    "leiId": "codigo-civil",
    "numero": "98",
    "ref": "CC · Art. 98",
    "area": "Administrativo",
    "q": "Juliana ajuizou duas ações indenizatórias que resultaram na condenação dos réus, obrigando-os a pagar vultosa quantia em dinheiro. A primeira foi ajuizada em face de uma autarquia e, a segunda, em face de uma sociedade de economia mista que realiza atividade econômica em regime concorrencial, cujos bens não estão afetados ao serviço público. Considerando que ambas as condenações transitaram em julgado e estão em fase de cumprimento de sentença, Juliana questionou você, como advogada(o), acerca da viabilidade de penhora dos bens das mencionadas entidades administrativas. Considerando a definição legal de bens públicos, assinale a opção que indica a informação correta que você prestou.",
    "alts": [
      "A penhora dos bens das referidas entidades administrativas integrantes da Administração Indireta é possível, considerando que os bens de ambas são privados.",
      "A penhora dos bens das citadas entidades administrativas não é admissível, na medida em que os bens de ambas são públicos.",
      "A penhora dos bens da autarquia é possível, na medida em que seus bens são privados, mas os da sociedade de economia mista não é viável, considerando que seus bens são públicos.",
      "A penhora dos bens da sociedade de economia mista é possível, porque seus bens são privados, mas os da autarquia não podem ser penhorados, uma vez que seus bens são públicos."
    ],
    "certa": 3,
    "porque": "São públicos os bens das pessoas jurídicas de direito público interno, como a autarquia, e por isso impenhoráveis; os da sociedade de economia mista em atividade econômica são particulares e penhoráveis (CC, art. 98).",
    "origem": "real",
    "fonte": "FGV · OAB 44º Exame · Questão 30"
  },
  {
    "id": "real-fgv-oab44-q31",
    "leiId": "constituicao-federal",
    "numero": "185",
    "ref": "CF/88 · Art. 185",
    "area": "Administrativo",
    "q": "Jaílson pretende adquirir uma propriedade rural, considerada média nos termos da lei, que será a única de sua titularidade, para realizar a plantação de alimentos orgânicos para subsistência, mas tem o receio de investir todas as suas economias em imóvel que seja passível de desapropriação para fins de reforma agrária pela União, mediante indenização em títulos da dívida agrária. Diante disso, Jaílson consultou você, como advogado(a), acerca dos bens que podem ser objeto dessa intervenção do Estado na propriedade. Assinale a opção que apresenta a informação que você, corretamente, prestou.",
    "alts": [
      "São insuscetíveis de desapropriação para fins de reforma agrária a pequena e a média propriedade rural, assim definidas em lei, desde que seu proprietário não possua outra.",
      "Qualquer propriedade é passível de desapropriação para fins de reforma agrária, independentemente de seu tamanho ou produtividade.",
      "O tamanho da propriedade não é relevante com relação à desapropriação para fins de reforma agrária, pois são insuscetíveis de tal medida apenas os imóveis produtivos.",
      "Somente os latifúndios são passíveis de desapropriação para fins de reforma agrária, ainda que sejam produtivos."
    ],
    "certa": 0,
    "porque": "A média propriedade rural é insuscetível de desapropriação para reforma agrária, desde que seu proprietário não possua outra (CF, art. 185, I).",
    "origem": "real",
    "fonte": "FGV · OAB 44º Exame · Questão 31"
  },
  {
    "id": "real-fgv-oab44-q32",
    "leiId": "licitacoes",
    "numero": "153",
    "ref": "Lei 14.133/2021 · Art. 153",
    "area": "Administrativo",
    "q": "A sociedade empresária Chique possui dois contratos administrativos distintos regularmente formalizados com o Município Gama, tendo por objeto a realização de serviços contínuos, com contratação de mão de obra para atividades de limpeza e manutenção predial. Registre-se que em apenas uma das contratações há cláusula expressa para a adoção de meios alternativos de solução de controvérsias. Durante a execução, o equilíbrio econômico-financeiro dos contratos foi fortemente afetado por áleas econômicas extraordinárias e imprevisíveis. Dessa forma, os representantes da sociedade empresária Chique procuram você, como advogado(a), sobre a viabilidade de usar instrumentos consensuais para restabelecer o equilíbrio econômico-financeiro do contrato ou outro meio extrajudicial para dirimir o conflito. À luz do disposto na Lei nº 14.133/2021, assinale a opção que, corretamente, materializa a essência da consultoria jurídica prestada por você à sociedade empresária Chique.",
    "alts": [
      "O contrato, que não prevê expressamente a utilização de meios alternativos de solução de controvérsias, pode ser aditado para admitir instrumentos consensuais para tal finalidade.",
      "O contrato, que possui previsão expressa, pode usar a arbitragem como meio alternativo de resolução das controvérsias, sendo que a escolha dos árbitros cabe à contratante, independentemente dos critérios isonômicos, técnicos e de transparência.",
      "A conciliação e a mediação não são admitidas como instrumentos consensuais para a resolução de conflitos com a Administração Pública, de modo que não é possível a utilização de tais meios alternativos, nem mesmo para a hipótese em que exista previsão contratual.",
      "Em razão da natureza do conflito, que versa sobre o equilíbrio econômico-financeiro de contrato administrativo, não é viável o uso de qualquer meio alternativo de resolução das controvérsias, de forma que eventual cláusula contratual nesse sentido, estipulada pelo Município Alfa e pela sociedade empresária Chique, é nula."
    ],
    "certa": 0,
    "porque": "Os contratos administrativos podem ser aditados para permitir meios alternativos de resolução de controvérsias, inclusive sobre o reequilíbrio econômico-financeiro (Lei 14.133/2021, arts. 151 e 153).",
    "origem": "real",
    "fonte": "FGV · OAB 44º Exame · Questão 32"
  },
  {
    "id": "real-fgv-oab44-q33",
    "leiId": "lindb",
    "numero": "23",
    "ref": "LINDB · Art. 23",
    "area": "Administrativo",
    "q": "A sociedade empresária Bemquerer obteve junto ao órgão municipal competente uma licença, que não tem cunho ambiental, versando sobre matéria administrativa, a qual é ato vinculado, mediante o preenchimento dos requisitos legais, de acordo com a orientação geral da Administração, vigente à época do deferimento, quanto a certo conceito jurídico indeterminado constante da respectiva norma local. Diante da relevância de tal licença para as suas atividades, os dirigentes da aludida sociedade consultaram você, na condição de advogado(a), em relação à viabilidade de modificação da situação jurídica deles, em decorrência de eventual mudança de entendimento atinente ao referido conceito jurídico indeterminado, notadamente se a nova orientação vier a impor um novo condicionamento para o Direito. À luz das normas sobre segurança jurídica e eficiência na interpretação e aplicação do Direito Público, introduzidas pela Lei nº 13.655/2018 no Decreto-Lei nº 4.657/1942 (Lei de Introdução às Normas do Direito Brasileiro), assinale a opção que, corretamente, apresenta seu esclarecimento.",
    "alts": [
      "Caso nova orientação geral venha a ser editada pela Administração, deve ser invalidada situação jurídica consolidada para a sociedade Bemquerer, mesmo que a licença ainda esteja em seu prazo de validade, considerando que a anulação deve operar efeitos retroativos.",
      "Eventual mudança de orientação geral em sede administrativa deve retroagir para alcançar a situação jurídica constituída para a sociedade Bemquerer, independentemente da orientação vigente à época do deferimento da licença, o que importaria necessariamente na revogação do ato deferido.",
      "O entendimento que permitiu o deferimento da licença para a sociedade Bemquerer apenas poderia prevalecer se fundado em jurisprudência firmada no âmbito do Poder Judiciário, considerando que as diretrizes estabelecidas em sede administrativa não podem ser consideradas orientações gerais.",
      "A decisão administrativa que venha a estabelecer nova orientação que preveja novo condicionamento do Direito, deverá prever regime de transição para que a sociedade Bemquerer possa cumprir tal condicionamento ulterior de modo proporcional, equânime e eficiente e sem prejuízo aos interesses gerais."
    ],
    "certa": 3,
    "porque": "Decisão que estabelece orientação nova sobre norma de conteúdo indeterminado, impondo novo condicionamento de direito, deve prever regime de transição proporcional, equânime e eficiente (LINDB, art. 23).",
    "origem": "real",
    "fonte": "FGV · OAB 44º Exame · Questão 33"
  },
  {
    "id": "real-fgv-oab44-q34",
    "leiId": "improbidade",
    "numero": "1",
    "ref": "Lei 8.429/1992 · Art. 1º",
    "area": "Administrativo",
    "q": "Em dezembro de 2024, Lucas, servidor público celetista no âmbito da empresa pública XYZ, permitiu, culposamente, que Matheus da Silva utilizasse veículos automotores da estatal para a execução de serviços particulares, sem qualquer relação com a empresa pública. Nesse contexto, após tomar ciência de que o Ministério Público deflagrou inquérito civil para apurar os fatos, Lucas procurou você para, na qualidade de advogado(a), lhe prestar a adequada orientação jurídica. Sobre a posição de Lucas, considerando a Lei nº 8.429/1992 (Lei de Improbidade Administrativa), assinale a afirmativa correta.",
    "alts": [
      "Ele responderá por ato de improbidade administrativa, desde que se comprove a perda patrimonial efetiva em detrimento da empresa pública XYZ.",
      "Ele não está sujeito aos regramentos da Lei de Improbidade Administrativa, por não se enquadrar como um servidor público estatutário.",
      "Ele não poderá ser responsabilizado por ato de improbidade administrativa, já que não agiu de forma dolosa.",
      "Ele será responsabilizado pela prática de ato de improbidade administrativa que importa enriquecimento ilícito."
    ],
    "certa": 2,
    "porque": "Atos de improbidade são apenas as condutas dolosas tipificadas na lei (Lei 8.429/1992, art. 1º, § 1º); a conduta culposa de Lucas não configura improbidade.",
    "origem": "real",
    "fonte": "FGV · OAB 44º Exame · Questão 34"
  },
  {
    "id": "real-fgv-oab44-q36",
    "leiId": "constituicao-federal",
    "numero": "225",
    "ref": "CF/88 · Art. 225",
    "area": "Constitucional",
    "q": "Por decisão de seus representantes legais, o exercício de determinada atividade empresarial da sociedade Aurora, em benefício próprio, ensejou a poluição de um determinado rio, de modo que a conduta praticada ocasionou severos danos ao meio ambiente e, ao mesmo tempo, caracteriza ilícito penal, civil e administrativo. Diante dessa situação hipotética e considerando as normas de responsabilização da pessoa jurídica em matéria ambiental, assinale a afirmativa correta.",
    "alts": [
      "A sociedade Aurora deve ser responsabilizada administrativa, civil e penalmente pela aludida conduta, nos termos da legislação de regência.",
      "Eventual responsabilização penal da sociedade Aurora afasta a possibilidade de que ela seja responsabilizada nas esferas civil e administrativa.",
      "Para que possa responder na esfera administrativa, é imprescindível a condenação penal da sociedade Aurora, o que não ocorre para fins de responsabilização civil.",
      "Por se tratar de pessoa jurídica, a sociedade Aurora não pode ser responsabilizada na esfera penal, de modo que a sua responsabilização fica restrita às esferas civil e administrativa."
    ],
    "certa": 0,
    "porque": "Condutas lesivas ao meio ambiente sujeitam os infratores, pessoas físicas ou jurídicas, a sanções penais e administrativas, independentemente da obrigação de reparar os danos (CF, art. 225, § 3º).",
    "origem": "real",
    "fonte": "FGV · OAB 44º Exame · Questão 36"
  },
  {
    "id": "real-fgv-oab44-q37",
    "leiId": "codigo-civil",
    "numero": "1729",
    "ref": "CC · Art. 1.729",
    "area": "Civil",
    "q": "Gabriel e Vitória, pais de Ana e de Clara, faleceram em um acidente aéreo. Os parentes mais próximos de Ana e Clara são os tios, Rafael – irmão de Gabriel –, com 42 anos de idade, e a tia, Júlia – irmã de Vitória –, com 38 anos de idade. Atualmente, Ana tem 9 anos de idade e, Clara, 7. Verificou-se que, em seus respectivos testamentos, Gabriel e Vitória nomearam, como tutor de Ana e Clara, Lucas, primo de Gabriel. Sobre o caso narrado, segundo o ordenamento jurídico brasileiro, assinale a afirmativa correta.",
    "alts": [
      "Júlia deverá exercer a tutela das meninas, por estar no mesmo grau de parentesco que Rafael, e por ser mais nova que ele, além de ser parente mais próxima que Lucas.",
      "Rafael deverá exercer a tutela das meninas, por estar no mesmo grau de parentesco que Júlia, e por ser mais velho que ela, além de ser parente mais próximo que Lucas.",
      "Lucas não poderá exercer a tutela, porque somente os colaterais até o terceiro grau podem ser tutores.",
      "Lucas deverá exercer a tutela, por ter sido nomeado pelos pais das meninas em testamento."
    ],
    "certa": 3,
    "porque": "O direito de nomear tutor compete aos pais, em conjunto, por testamento ou documento autêntico (CC, art. 1.729); nomeado Lucas, ele exerce a tutela.",
    "origem": "real",
    "fonte": "FGV · OAB 44º Exame · Questão 37"
  },
  {
    "id": "real-fgv-oab44-q39",
    "leiId": "codigo-civil",
    "numero": "167",
    "ref": "CC · Art. 167",
    "area": "Civil",
    "q": "Cláudia é devedora de valores elevados e foi executada em determinada demanda. Para evitar a penhora de seu carro, celebrou contrato de compra e venda do veículo com Eduardo, seu amigo fraterno, indicando data anterior às dívidas. Cláudia e Eduardo combinaram que o contrato não produziria qualquer efeito, de modo que não houve o pagamento do preço e tampouco a transferência da propriedade do carro. Sobre o contrato celebrado entre Cláudia e Eduardo, assinale a afirmativa correta.",
    "alts": [
      "É anulável.",
      "É válido, mas ineficaz.",
      "É nulo, sem possibilidade de aproveitamento.",
      "Pode ser convalidado, bastando que se desconsidere a data indicada e se considere a data em que ele efetivamente foi celebrado."
    ],
    "certa": 2,
    "porque": "É nulo o negócio jurídico simulado, como a compra e venda fictícia feita para aparentar transferência que as partes não quiseram (CC, art. 167).",
    "origem": "real",
    "fonte": "FGV · OAB 44º Exame · Questão 39"
  },
  {
    "id": "real-fgv-oab44-q40",
    "leiId": "codigo-civil",
    "numero": "1947",
    "ref": "CC · Art. 1.947",
    "area": "Civil",
    "q": "Do testamento deixado por Natália constou a seguinte cláusula acerca da parte disponível: “lego o apartamento X para meus filhos Henrique e Carolina, os quais serão individualmente substituídos, se não puderem aceitar, pelo meu filho Carlos.” Após o registro, abertura e determinação de seu cumprimento, Henrique renunciou à sucessão testamentária, satisfazendo-se com a legítima. Você, como advogado(a), foi consultado(a) acerca da transmissão causa mortis do apartamento X. Assinale a opção que apresenta, corretamente, sua orientação.",
    "alts": [
      "Caberá à Carolina e a Carlos, por força da substituição prevista.",
      "Ficará integralmente com Carolina, por conta do direito de acrescer.",
      "Será dividido entre Henrique e Carolina, pois a renúncia não pode ser parcial.",
      "Deverá ser integralmente entregue a Carlos, em razão da disposição conjuntiva."
    ],
    "certa": 0,
    "porque": "Na substituição vulgar, o substituto sucede ao legatário que não quer ou não pode aceitar o legado (CC, art. 1.947); renunciando Henrique, a parte dele passa a Carlos.",
    "origem": "real",
    "fonte": "FGV · OAB 44º Exame · Questão 40"
  },
  {
    "id": "real-fgv-oab44-q41",
    "leiId": "codigo-civil",
    "numero": "1597",
    "ref": "CC · Art. 1.597",
    "area": "Civil",
    "q": "Beatriz nasceu duzentos e cinquenta dias após a morte do pai, Bernardo, com quem sua mãe, Gabriela, era casada há 2 anos. Quando Gabriela foi registrar Beatriz, Leonardo, irmão de Bernardo, afirmou que não aceitaria que ela a registrasse como filha de Bernardo, a não ser que Gabriela provasse a paternidade, por meio de exame de DNA. Sobre a situação apresentada, assinale a afirmativa correta.",
    "alts": [
      "Gabriela precisa realizar o exame de DNA para que possa registrar Beatriz, uma vez que é direito da família do falecido questionar a paternidade a este atribuída após a sua morte.",
      "Gabriela precisa realizar o exame de DNA para que possa registrar Beatriz, uma vez que, nos termos do Código Civil, a paternidade não é presumida após a dissolução do vínculo conjugal.",
      "Gabriela não precisa realizar o exame de DNA para que possa registrar Beatriz, uma vez que a criança nasceu após a morte de Bernardo e o direito para contestação da paternidade é personalíssimo.",
      "Gabriela não precisa realizar o exame de DNA para que possa registrar Beatriz, uma vez que, nos termos do Código Civil, presumem-se concebidos na constância do casamento os filhos nascidos nos trezentos dias subsequentes à dissolução da sociedade conjugal por morte."
    ],
    "certa": 3,
    "porque": "Presumem-se concebidos na constância do casamento os filhos nascidos nos trezentos dias subsequentes à dissolução da sociedade conjugal por morte (CC, art. 1.597, II); Beatriz nasceu aos 250 dias.",
    "origem": "real",
    "fonte": "FGV · OAB 44º Exame · Questão 41"
  },
  {
    "id": "real-fgv-oab44-q42",
    "leiId": "codigo-civil",
    "numero": "1510-A",
    "ref": "CC · Art. 1.510-A",
    "area": "Civil",
    "q": "Carlos é titular de direito real de uma laje, referente à parte superior de uma edificação localizada em uma área urbana. Recentemente, ele tomou conhecimento de que uma empresa de internet está negociando diretamente com o proprietário da construção-base para instalar cabeamentos de fibra ótica e outros equipamentos de infraestrutura no subsolo dessa construção. A instalação não interfere no direito real de Carlos, bem como não afeta o uso do bem. Mesmo assim, Carlos tem dúvidas sobre a legalidade dessa instalação sem a sua expressa autorização, bem como sobre seu direito a eventual compensação. Diante disso, ele consultou você, como advogado(a), para orientá-lo sobre a questão. Assinale a opção que apresenta, corretamente, sua orientação.",
    "alts": [
      "Carlos tem o direito de impedir a instalação dos cabos de fibra ótica, pois a utilização do subsolo da construção-base requer sua autorização expressa como titular do direito real de laje.",
      "A empresa de internet pode instalar os cabos de fibra ótica no subsolo da construção-base sem a autorização de Carlos, pois a instalação não interfere em seu direito real de laje.",
      "Carlos deve ser compensado financeiramente pela empresa de internet antes da instalação dos cabos no subsolo da construção-base, devido à titularidade de seu direito real de laje.",
      "A instalação dos cabos de fibra ótica pela empresa de internet é ilegal e pode ser contestada por Carlos judicialmente, já que ele possui um direito real sobre a construção e não autorizou o uso do subsolo."
    ],
    "certa": 1,
    "porque": "O direito real de laje contempla o espaço aéreo ou o subsolo em projeção vertical como unidade autônoma, sem alcançar as demais áreas do proprietário da construção-base (CC, art. 1.510-A, § 1º).",
    "origem": "real",
    "fonte": "FGV · OAB 44º Exame · Questão 42"
  },
  {
    "id": "real-fgv-oab44-q43",
    "leiId": "eca",
    "numero": "198",
    "ref": "ECA · Art. 198",
    "area": "Infância",
    "q": "João, 17 anos, foi representado pelo Ministério Público pela prática de ato infracional análogo a roubo. Consta nos autos que o representado teria abordado dois transeuntes e, simulando estar armado, anunciou o roubo, tendo subtraído os celulares e as carteiras das vítimas. Ao final do procedimento, o Juízo da Infância considerou comprovadas a autoria e a materialidade, tendo julgado procedente o pedido e fixado a medida socioeducativa de internação. O(A) advogado(a) do adolescente deseja apresentar recurso de apelação. Sobre o recurso a ser interposto, com base no Estatuto da Criança e do Adolescente, assinale a afirmativa correta.",
    "alts": [
      "O sistema recursal adotado é o do Código de Processo Civil, sendo certo que o prazo será de 10 (dez) dias.",
      "O sistema recursal adotado é o do Código de Processo Penal, sendo certo que o prazo será de 10 (dez) dias.",
      "O sistema recursal adotado é o do Código de Processo Civil, sendo certo que o prazo será de 15 (quinze) dias.",
      "O sistema recursal adotado é o do Código de Processo Penal, sendo certo que o prazo será de 5 (cinco) dias e, após isso, haverá o prazo de 8 (oito) dias para oferecimento das razões."
    ],
    "certa": 0,
    "porque": "Nos procedimentos da Justiça da Infância e da Juventude adota-se o sistema recursal do CPC, com prazo de dez dias para a defesa recorrer (ECA, art. 198, II).",
    "origem": "real",
    "fonte": "FGV · OAB 44º Exame · Questão 43"
  },
  {
    "id": "real-fgv-oab44-q44",
    "leiId": "eca",
    "numero": "42",
    "ref": "ECA · Art. 42",
    "area": "Infância",
    "q": "Ricardo, 13 anos, filho de Vanda, não foi registrado pelo pai biológico. Desde tenra idade, o adolescente foi criado por João, de 50 anos, marido de Vanda. João e Ricardo se viam como pai e filho e assim eram reconhecidos na vizinhança. João procura você, como advogado(a), e diz que tem inequívoca vontade de adotar Ricardo. Após a juntada de toda a documentação necessária, e com anuência de Vanda e Ricardo, é ajuizada a ação de adoção, sendo certo que, no curso da ação, João reitera a inequívoca vontade de adotar Ricardo. Ocorre que, dois meses após a distribuição, João sofre um ataque cardíaco e vem a falecer. Vanda e Ricardo, desesperados, o(a) procuram, como advogado(a), para que você indique o caminho jurídico viável para o caso. De acordo com o ECA, assinale a afirmativa que apresenta, corretamente, sua orientação.",
    "alts": [
      "O processo de adoção deve prosseguir, mesmo com a morte de João. Nesse caso, se a sentença julgar procedente o pedido, seus efeitos retroagirão à data do óbito.",
      "A adoção é direito personalíssimo. Logo, falecendo o autor do pedido, o único caminho jurídico é a extinção do processo.",
      "A adoção só pode seguir se os herdeiros biológicos de João anuírem, já que possuem interesse direto na herança do finado.",
      "O processo de adoção pode seguir, mesmo com a morte de João. Nessa hipótese, caso julgado procedente o pedido, os efeitos se produzem a partir do trânsito em julgado da sentença constitutiva."
    ],
    "certa": 0,
    "porque": "A adoção pode ser deferida ao adotante que, no curso do procedimento, vier a falecer, desde que manifestada inequivocamente a vontade de adotar (ECA, art. 42, § 6º).",
    "origem": "real",
    "fonte": "FGV · OAB 44º Exame · Questão 44"
  },
  {
    "id": "real-fgv-oab44-q45",
    "leiId": "cdc",
    "numero": "104-A",
    "ref": "CDC · Art. 104-A",
    "area": "Consumidor",
    "q": "Joana, aposentada, contratou diversos empréstimos ao longo dos anos para fazer frente a necessidades inesperadas, em razão de um grave problema de saúde que enfrentou, além de assumir dívidas com cartões de crédito, lojas e empréstimos consignados. Com o tempo, Joana não conseguiu mais pagar todas as parcelas, que agora superam o valor de sua aposentadoria, comprometendo suas despesas básicas, como alimentação e saúde. Buscando uma solução, Joana o(a) procurou, como advogado(a), para que você a assessorasse no caso. Com base no Código de Defesa do Consumidor, assinale a opção que apresenta seu parecer.",
    "alts": [
      "Joana pode requerer judicialmente a renegociação das dívidas contraídas para consumo pessoal, mas não dos empréstimos financeiros.",
      "Joana pode requerer judicialmente a renegociação de suas dívidas, preservando o mínimo existencial, e buscar um plano de pagamento compatível com sua renda.",
      "O deferimento do pedido judicial de renegociação das dívidas dependerá de Joana provar que as obrigações foram contraídas em razão do seu grave problema de saúde.",
      "Joana é responsável por suas dívidas, inexistindo possibilidade de renegociação judicial, pois as obrigações contratuais devem ser cumpridas independentemente das dificuldades financeiras."
    ],
    "certa": 1,
    "porque": "O consumidor superendividado pessoa natural pode pedir a instauração de processo de repactuação de dívidas, com plano de pagamento de até cinco anos e preservação do mínimo existencial (CDC, art. 104-A).",
    "origem": "real",
    "fonte": "FGV · OAB 44º Exame · Questão 45"
  },
  {
    "id": "real-fgv-oab44-q46",
    "leiId": "cdc",
    "numero": "2",
    "ref": "CDC · Art. 2º",
    "area": "Consumidor",
    "q": "A sociedade empresária VittaBem Alimentos Ltda. lançou no mercado nacional uma nova linha de sucos naturais, supostamente livres de conservantes e aditivos químicos, amplamente divulgada em campanhas publicitárias nas principais redes de televisão e mídias digitais. Após quatro meses de intensa comercialização, o Ministério da Saúde, por meio de fiscalização e laudos laboratoriais, constatou que os produtos continham substâncias artificiais em níveis superiores aos permitidos pela Anvisa, representando risco potencial à saúde dos consumidores. Diante da repercussão nacional do caso, uma associação de defesa do consumidor ajuizou ação civil pública, pleiteando: a retirada imediata dos produtos do mercado; e a condenação da sociedade empresária ao pagamento de indenização por danos morais coletivos. A sociedade empresária contestou, sustentando, entre outros argumentos, a inaplicabilidade do Código de Defesa do Consumidor e a ausência de culpa e de dano individual comprovado. Sobre o caso apresentado, com base no ordenamento jurídico brasileiro, especialmente no Código de Defesa do Consumidor, assinale a afirmativa correta.",
    "alts": [
      "A coletividade de pessoas, ainda que indetermináveis, equipara-se a consumidor, podendo ser tutelada judicialmente por meio de Ação Civil Pública.",
      "A Ação Civil Pública é incabível, pois somente o consumidor individual e identificado possui legitimidade para pleitear indenização por danos oriundos da relação de consumo.",
      "O conceito de consumidor por equiparação exige que a coletividade seja determinada e tenha comprovadamente adquirido o produto para ser considerada consumidora.",
      "Apenas os consumidores que efetivamente adquiriram e consumiram o produto possuem legitimidade para buscar reparação por danos, ainda que representados por associação."
    ],
    "certa": 0,
    "porque": "Equipara-se a consumidor a coletividade de pessoas, ainda que indetermináveis, que haja intervindo nas relações de consumo (CDC, art. 2º, parágrafo único), tutelável por ação civil pública.",
    "origem": "real",
    "fonte": "FGV · OAB 44º Exame · Questão 46"
  },
  {
    "id": "real-fgv-oab44-q47",
    "leiId": "codigo-civil",
    "numero": "995",
    "ref": "CC · Art. 995",
    "area": "Empresarial",
    "q": "No contrato de sociedade em conta de participação firmado entre o sócio ostensivo e quatro sócios participantes não há cláusula dispondo sobre a admissão de novos sócios. Diante da omissão, assinale a afirmativa correta.",
    "alts": [
      "É defeso ao sócio ostensivo admitir novo sócio sem o consentimento expresso ou tácito dos demais sócios, sendo tácito o consentimento se eles não se opuserem nos trinta dias seguintes ao ingresso do novo sócio.",
      "O sócio ostensivo pode admitir novo sócio com ou sem o consentimento dos demais sócios em razão de sua responsabilidade ilimitada e pessoal pelo exercício da atividade constitutiva do objeto social.",
      "É defeso ao sócio ostensivo admitir novo sócio sem o consentimento expresso dos demais sócios.",
      "O sócio ostensivo pode admitir novo sócio com o consentimento da maioria dos demais sócios; havendo empate, cabe a ele o voto de qualidade."
    ],
    "certa": 2,
    "porque": "Na sociedade em conta de participação, salvo estipulação em contrário, o sócio ostensivo não pode admitir novo sócio sem o consentimento expresso dos demais (CC, art. 995).",
    "origem": "real",
    "fonte": "FGV · OAB 44º Exame · Questão 47"
  },
  {
    "id": "real-fgv-oab44-q48",
    "leiId": "falencias",
    "numero": "77",
    "ref": "Lei 11.101/2005 · Art. 77",
    "area": "Empresarial",
    "q": "Santa Aceguá, administradora e sócia da Mercearia Cerro Branco Ltda., para saber os efeitos que a falência de um dos seus devedores, o empresário Júlio Cidreira, terá em relação a seu crédito, consulta você como advogado(a). Assinale a opção que apresenta, corretamente, sua orientação.",
    "alts": [
      "A falência opera a novação dos créditos quirografários existentes na data da decretação, que serão pagos até o limite de 25% (vinte e cinco por cento) de seu valor, exceto se o ativo apurado for superior para garantir o pagamento integral a outras classes de credores.",
      "A falência produz o vencimento antecipado das dívidas do falido, com o abatimento proporcional dos juros, e converte todos os créditos em moeda estrangeira para a moeda do País, pelo câmbio do dia da decisão judicial.",
      "A falência determina a suspensão da prescrição a partir da data da decretação a falência, sendo retomado o curso do prazo a partir da data do trânsito em julgado da sentença de encerramento.",
      "A falência acarreta a suspensão das execuções pelo prazo de 180 (cento e oitenta) dias, contado da data da decretação, prorrogável uma única vez por igual prazo."
    ],
    "certa": 1,
    "porque": "A decretação da falência determina o vencimento antecipado das dívidas do devedor, com abatimento proporcional dos juros, e converte créditos em moeda estrangeira pelo câmbio do dia da decisão (Lei 11.101/2005, art. 77).",
    "origem": "real",
    "fonte": "FGV · OAB 44º Exame · Questão 48"
  },
  {
    "id": "real-fgv-oab44-q49",
    "leiId": "codigo-civil",
    "numero": "969",
    "ref": "CC · Art. 969",
    "area": "Empresarial",
    "q": "Francisco Morato tem domicílio em Cidade Ocidental/GO e pretende ser empresário individual em Brasília/DF. Se o negócio der certo, Francisco Morato pretende abrir duas filiais, uma em Unaí/MG e, outra, em Natividade/TO. Considerando-se as normas do Código Civil para a inscrição do empresário e da instituição de filiais, é correto afirmar que Francisco Morato deverá realizar sua inscrição como empresário na Junta Comercial do",
    "alts": [
      "Estado de Goiás, tendo como referência a cidade do seu domicílo, Cidade Ocidental, e, com relação às filiais, nas Juntas Comerciais dos Estados de Minas Gerais e do Tocantins, sem necessidade de averbação da constituição das filiais na Junta Comercial do Estado de Goiás.",
      "Distrito Federal, tendo como referência a sede da sociedade empresária, Brasília, e, com relação às filiais, nas Juntas Comerciais dos Estados de Minas Gerais e do Tocantins, com averbação da constituição das filiais na Junta Comercial do Distrito Federal.",
      "Estado de Goiás, tendo como referência a cidade do seu domicílo, Cidade Ocidental, e, com relação às filiais, na mesma Junta Comercial, por ser o lugar do seu domicílio.",
      "Distrito Federal, tendo como referência a sede da sociedade empresária, Brasília, e, com relação às filiais, na mesma Junta Comercial por ser o lugar da sede."
    ],
    "certa": 1,
    "porque": "O empresário se inscreve no registro da respectiva sede e, instituindo filial em outra jurisdição, também nela a inscreve, averbando a constituição do estabelecimento secundário no registro da sede (CC, arts. 967 e 969).",
    "origem": "real",
    "fonte": "FGV · OAB 44º Exame · Questão 49"
  },
  {
    "id": "real-fgv-oab44-q51",
    "leiId": "cpc",
    "numero": "1021",
    "ref": "CPC · Art. 1.021",
    "area": "Processo",
    "q": "Ricardo propôs a execução de um título executivo extrajudicial contra Isabela. Diante da propositura da execução por Ricardo, Isabela apresentou embargos à execução. O Magistrado julgou improcedentes os embargos à execução de Isabela que, irresignada, interpôs recurso de apelação contra a sentença de improcedência dos embargos à execução. Ao receber a apelação interposta por Isabela, o Desembargador relator, integrante de Câmara Cível, julgou o recurso monocraticamente, negando provimento à apelação. Assinale a opção que apresenta o recurso cabível a ser interposto por Isabela.",
    "alts": [
      "Recurso especial, para que seja analisada, pelo Superior Tribunal de Justiça, eventual violação de lei federal por ter sido negado provimento à apelação de forma monocrática pelo desembargador relator.",
      "Agravo interno, para que seja analisada, pelo Desembargador relator, eventual violação de lei federal decorrente de ter sido negado provimento à apelação de forma monocrática pelo próprio relator.",
      "Agravo interno, por se tratar de decisão proferida pelo Desembargador relator, a ser analisado pelo órgão colegiado da Câmara Cível.",
      "Recurso especial, por se tratar de decisão proferida pelo Desembargador relator, a ser analisado pelo órgão colegiado da Câmara Cível."
    ],
    "certa": 2,
    "porque": "Contra decisão proferida pelo relator cabe agravo interno para o respectivo órgão colegiado (CPC, art. 1.021).",
    "origem": "real",
    "fonte": "FGV · OAB 44º Exame · Questão 51"
  },
  {
    "id": "real-fgv-oab44-q52",
    "leiId": "cpc",
    "numero": "105",
    "ref": "CPC · Art. 105",
    "area": "Processo",
    "q": "João é advogado regularmente inscrito nos quadros da Ordem dos Advogados do Brasil. Em uma sexta-feira à noite, seu amigo Thiago o procurou e, bastante nervoso, indagou se João poderia ingressar com um requerimento de tutela antecipada antecedente perante o Plantão Judicial, porque sua irmã necessitava de uma cirurgia de emergência. João reuniu os documentos enviados por Thiago e protocolou o requerimento, porém deixou de fazer a juntada da procuração assinada pela irmã de Thiago, que também é advogada. A medida de urgência foi concedida e, ato contínuo, João foi intimado para efetuar a juntada da procuração, bem como para complementar a petição inicial, nos termos do Art. 303, § 1º, inciso I, do CPC. A irmã de Thiago outorgou procuração geral para o foro por meio de instrumento particular por ela assinado. Sobre o caso narrado, com base no ordenamento jurídico brasileiro, assinale a afirmativa correta.",
    "alts": [
      "A procuração deve ser exibida no prazo de 10 (dez) dias, prorrogável por igual período por despacho do Juiz.",
      "A irmã de Thiago, ainda que advogada, não poderá postular em causa própria, por expressa disposição do Código de Processo Civil.",
      "Não seria lícito a João, em nenhuma hipótese, postular em juízo sem procuração, motivo pelo qual o processo deverá ser extinto sem resolução do mérito.",
      "A procuração outorgada pela irmã de Thiago habilita João a praticar todos os atos do processo, exceto, entre outros poderes, receber citação, confessar e reconhecer a procedência do pedido."
    ],
    "certa": 3,
    "porque": "A procuração geral para o foro habilita o advogado a praticar todos os atos do processo, exceto, entre outros, receber citação, confessar e reconhecer a procedência do pedido (CPC, art. 105).",
    "origem": "real",
    "fonte": "FGV · OAB 44º Exame · Questão 52"
  },
  {
    "id": "real-fgv-oab44-q53",
    "leiId": "cpc",
    "numero": "854",
    "ref": "CPC · Art. 854",
    "area": "Processo",
    "q": "Em execução fundada em título extrajudicial, movida por Murilo, seu ex-sócio, Marília foi executada. Após regular citação, Marília não ofertou defesa, não nomeou bens à penhora, nem pagou o débito exequendo. Por essa razão, Murilo requereu a realização de penhora em contas correntes de titularidade de Marília, com o intuito de satisfazer seu crédito. A indisponibilidade do valor foi determinada pelo Juízo. Tomando o caso acima como premissa, assinale a afirmativa correta.",
    "alts": [
      "A indisponibilidade de ativos financeiros pode ser realizada sem ciência prévia de Marília, pois é hipótese que dispensa o contraditório prévio.",
      "Eventual impenhorabilidade das quantias tornadas indisponíveis poderá ser comprovada por Marília no prazo de 10 dias, contados da intimação da penhora.",
      "Marília poderá requerer a substituição da penhora do dinheiro por fiança bancária, em valor não inferior ao do débito constante da petição inicial, acrescido de vinte por cento.",
      "Caso Marília efetue o pagamento da dívida por outro meio, o Juiz determinará a notificação da instituição financeira para que, em até 48 horas, cancele a indisponibilidade."
    ],
    "certa": 0,
    "porque": "Para possibilitar a penhora de dinheiro em depósito ou aplicação financeira, o juiz determina às instituições financeiras que tornem indisponíveis os ativos do executado, até o valor da execução (CPC, art. 854).",
    "origem": "real",
    "fonte": "FGV · OAB 44º Exame · Questão 53"
  },
  {
    "id": "real-fgv-oab44-q54",
    "leiId": "cpc",
    "numero": "189",
    "ref": "CPC · Art. 189",
    "area": "Processo",
    "q": "Juliana e André foram casados por anos, tiveram um filho que atualmente está com 6 anos, mas, por adversidades conjugais, resolveram pôr fim ao casamento. Após a separação, o filho ficou residindo com a mãe em cidade distinta do pai. Considerando que não tem mais volta a relação conjugal, Juliana, por meio do seu advogado, deseja propor ação de divórcio e guarda. Sobre o caso, assinale a afirmativa correta.",
    "alts": [
      "A ação de divórcio e guarda deve tramitar em segredo de justiça.",
      "A ação de divórcio e guarda deve ser proposta no domicílio de André.",
      "Se André, após a citação, não comparecer em audiência nem apresentar contestação, ele não poderá mais intervir no processo.",
      "Ainda que André apresente resistência à ação de divórcio e guarda, sendo vencido na ação, ele não poderá ser condenado em honorários de sucumbência."
    ],
    "certa": 0,
    "porque": "Tramitam em segredo de justiça os processos que versem sobre divórcio e guarda de crianças e adolescentes (CPC, art. 189, II).",
    "origem": "real",
    "fonte": "FGV · OAB 44º Exame · Questão 54"
  },
  {
    "id": "real-fgv-oab44-q55",
    "leiId": "cpc",
    "numero": "535",
    "ref": "CPC · Art. 535",
    "area": "Processo",
    "q": "Débora, servidora pública aposentada do Município de Fortaleza, procurou você, como advogado(a), para ajuizar uma ação pelo procedimento comum em face do Município, pleiteando o pagamento de verbas em atraso a título de auxílio alimentação. Proferida sentença de procedência do pedido, foi interposto recurso de apelação pelo réu, não provido, assim como foi mantida a sentença em remessa necessária na mesma oportunidade. Transitada em julgado a sentença, Débora pretende receber os valores que lhe são devidos. Sobre o caso, assinale a afirmativa correta.",
    "alts": [
      "A Fazenda Pública Municipal, caso não pague o valor devido à Débora de forma espontânea, diferentemente do que ocorre com as Fazendas Estadual e Federal, sujeita-se à penhora de seus bens.",
      "Débora deverá instruir sua petição de cumprimento de sentença com o demonstrativo discriminado e atualizado do crédito, devendo o Município ser intimado para apresentar impugnação nos mesmos autos.",
      "Não impugnada a execução, os valores devidos deverão ser depositados diretamente na conta corrente da autora, por se tratar de servidora pública.",
      "Débora deverá indicar o valor atualizado do crédito em sua petição de cumprimento de sentença, devendo o Município ser citado para apresentar embargos em autos apartados."
    ],
    "certa": 1,
    "porque": "No cumprimento de sentença contra a Fazenda Pública, o exequente apresenta demonstrativo discriminado e atualizado do crédito e a Fazenda é intimada para impugnar nos próprios autos (CPC, arts. 534 e 535).",
    "origem": "real",
    "fonte": "FGV · OAB 44º Exame · Questão 55"
  },
  {
    "id": "real-fgv-oab44-q56",
    "leiId": "cpc",
    "numero": "546",
    "ref": "CPC · Art. 546",
    "area": "Processo",
    "q": "Pedro, locatário de um imóvel, ingressa com ação de consignação em pagamento após a locadora, Ana, recusar-se a receber o aluguel, o que foi comprovado pela juntada de documentos, nos quais Ana se recusa, expressamente, a receber a quantia. Atendendo a requerimento de Pedro, o Juiz determinou o depósito do valor em juízo, o que foi tempestivamente cumprido pelo autor. Ato contínuo, Ana é citada, mas não ofereceu contestação. Em tal hipótese, assinale a opção que apresenta, corretamente, a providência que o(a) advogado(a) deverá requerer ao Juízo.",
    "alts": [
      "A intimação das partes para que especifiquem as provas que pretendem produzir.",
      "A decretação da revelia de Ana e a fixação de multa pela prática de ato atentatório à dignidade da justiça.",
      "A determinação de devolução do montante depositado e a extinção do processo sem resolução do mérito em razão de se tratar de pedido incontroverso.",
      "O julgamento pela procedência do pedido da ação de consignação em pagamento, declarando extinta a obrigação e condenando Ana ao pagamento de custas e honorários advocatícios."
    ],
    "certa": 3,
    "porque": "Julgado procedente o pedido de consignação em pagamento, o juiz declara extinta a obrigação e condena o réu em custas e honorários (CPC, art. 546).",
    "origem": "real",
    "fonte": "FGV · OAB 44º Exame · Questão 56"
  },
  {
    "id": "real-fgv-oab44-q57",
    "leiId": "codigo-penal",
    "numero": "215-A",
    "ref": "CP · Art. 215-A",
    "area": "Penal",
    "q": "Matheus foi a uma festa de réveillon onde reencontrou sua ex-namorada, Laís, sendo ambos maiores e capazes. Assim que a viu, ele se aproximou dela e, a partir daí, iniciaram uma animada conversa sobre os “velhos tempos”. Em determinado momento, Matheus, sem a anuência de Laís, acariciou suas nádegas e tentou beijá-la, para satisfazer sua própria lascívia. Acerca da tipificação da conduta de Matheus, assinale a afirmativa correta.",
    "alts": [
      "É fato atípico.",
      "É crime de estupro.",
      "É crime de assédio sexual.",
      "É crime de importunação sexual."
    ],
    "certa": 3,
    "porque": "Praticar ato libidinoso contra alguém, sem sua anuência, para satisfazer a própria lascívia configura importunação sexual (CP, art. 215-A).",
    "origem": "real",
    "fonte": "FGV · OAB 44º Exame · Questão 57"
  },
  {
    "id": "real-fgv-oab44-q58",
    "leiId": "codigo-penal",
    "numero": "106",
    "ref": "CP · Art. 106",
    "area": "Penal",
    "q": "Saulo, em razão de seu posicionamento político, foi chamado de “burro” e “idiota” por João, Paulo e Sérgio, seus adversários políticos, que tinham a intenção de ofender sua dignidade e decoro. Inconformado, Saulo decidiu processar seus três ofensores. Após a propositura da queixa, Saulo reconciliou-se com Sérgio, sendo o perdão dado pela vítima aceito pelo ofensor, e comunicou o fato ao Juizado Especial em que tramitava a ação penal. Em relação ao caso narrado, assinale a opção que indica, corretamente, o crime cometido pelos três amigos e as implicações da reconciliação entre Saulo e Sérgio.",
    "alts": [
      "Injúria; o perdão concedido a Sérgio é de natureza personalíssima.",
      "Calúnia; o perdão concedido a Sérgio torna perempta a ação em relação a João e a Paulo.",
      "Difamação; o perdão concedido a Sérgio se aplica, obrigatoriamente, a João e a Paulo.",
      "Injúria; o perdão concedido a Sérgio se aplica, obrigatoriamente, a João e a Paulo."
    ],
    "certa": 3,
    "porque": "Chamar alguém de burro e idiota ofende a dignidade e configura injúria (CP, art. 140); o perdão concedido a um dos querelados a todos aproveita (CP, art. 106, I).",
    "origem": "real",
    "fonte": "FGV · OAB 44º Exame · Questão 58"
  },
  {
    "id": "real-fgv-oab44-q59",
    "leiId": "codigo-penal",
    "numero": "20",
    "ref": "CP · Art. 20",
    "area": "Penal",
    "q": "Thiago, 21 anos de idade, e Vinicius, 17 anos, se conheceram no interior de uma boate. Alterados em razão da ingestão de cerveja, decidiram praticar um crime de furto em um posto de gasolina, mas foram abordados por policiais logo após a prática delitiva. Apenas naquele momento, Thiago veio a tomar conhecimento da idade de Vinicius, e que ele já tinha sido apreendido uma vez pela suposta prática de ato infracional análogo ao crime de dano. O Ministério Público ofereceu denúncia em face de Thiago como incurso nas penas do Art. 155, § 4º, inciso IV, do CP (furto qualificado pelo concurso de agentes) e do Art. 244-B do ECA (corrupção de menores). Assinale a opção que indica a alegação que você, como advogado(a) de defesa de Thiago, deve apresentar para questionar a capitulação delitiva.",
    "alts": [
      "A conduta não configura crime de corrupção de menores, em razão do erro de tipo permissivo, podendo Thiago apenas ser condenado pelo crime de furto simples.",
      "A conduta não configura crime de corrupção de menores, em razão do erro de tipo essencial, podendo Thiago apenas ser condenado pelo crime de furto qualificado.",
      "O furto supostamente praticado seria simples e não qualificado, diante da inimputabilidade de Vinicius, apesar de possível a condenação pelo crime de corrupção de menores.",
      "O furto supostamente praticado seria simples, diante da inimputabilidade de Vinicius, bem como não seria possível a condenação pelo crime de corrupção de menores, diante da natureza material do delito e da apreensão anterior de Vinicius."
    ],
    "certa": 1,
    "porque": "O erro sobre elemento constitutivo do tipo exclui o dolo (CP, art. 20): desconhecendo a menoridade, Thiago não responde por corrupção de menores, mas o furto segue qualificado pelo concurso de agentes.",
    "origem": "real",
    "fonte": "FGV · OAB 44º Exame · Questão 59"
  },
  {
    "id": "real-fgv-oab44-q60",
    "leiId": "codigo-penal",
    "numero": "16",
    "ref": "CP · Art. 16",
    "area": "Penal",
    "q": "Marisa administrava os proventos de pensão recebidos por sua mãe, Sônia, que faleceu em dezembro de 2022. Com a intenção de continuar recebendo os proventos, Marisa deixou de comunicar à autarquia previdenciária o falecimento de Sônia e, assim, conseguiu efetuar os saques dos valores depositados nos meses de janeiro a março de 2023. Em abril, a autarquia recebeu notícia do falecimento e cessou os pagamentos. Ato contínuo, apurou o valor dos saques indevidos realizados por Marisa após o falecimento da segurada, acrescidos de multa e juros e a inscreveu em dívida ativa. Marisa, notificada, efetuou o pagamento integral do débito, de forma parcelada, entre os meses de outubro de 2023 e janeiro de 2024. A denúncia foi ajuizada em janeiro de 2024, e recebida em fevereiro de 2024. De acordo com a teoria do crime, assinale a opção que apresenta o que a defesa de Marisa deve, corretamente, alegar.",
    "alts": [
      "Desistência voluntária.",
      "Arrependimento eficaz.",
      "Arrependimento posterior.",
      "Exercício regular de um direito."
    ],
    "certa": 2,
    "porque": "Reparado o dano por ato voluntário até o recebimento da denúncia, em crime sem violência ou grave ameaça, configura-se arrependimento posterior, com redução da pena (CP, art. 16).",
    "origem": "real",
    "fonte": "FGV · OAB 44º Exame · Questão 60"
  },
  {
    "id": "real-fgv-oab44-q61",
    "leiId": "codigo-penal",
    "numero": "5",
    "ref": "CP · Art. 5º",
    "area": "Penal",
    "q": "Pierre, estrangeiro, nacional e residente no país Alfa, veio ao Brasil, onde praticou o crime de homicídio contra Bruna, cidadã brasileira. Em seguida, Pierre deixou o território nacional e retornou ao seu país de residência. Você, como advogado(a) de Pierre, deve analisar a aplicação da lei penal brasileira ao caso. Assinale a opção que apresenta seu parecer.",
    "alts": [
      "Somente a lei do país Alfa é aplicável, pois Pierre saiu do território nacional.",
      "A lei brasileira só é aplicável se o fato também for considerado crime no país Alfa.",
      "A lei brasileira é aplicável, de forma condicionada, diante do fato de a vítima ser brasileira.",
      "A lei brasileira é aplicável, independentemente de o fato ser crime no país de domicílio ou da nacionalidade de Pierre."
    ],
    "certa": 3,
    "porque": "Aplica-se a lei brasileira ao crime cometido no território nacional, ainda que o autor estrangeiro tenha deixado o país (CP, art. 5º).",
    "origem": "real",
    "fonte": "FGV · OAB 44º Exame · Questão 61"
  },
  {
    "id": "real-fgv-oab44-q62",
    "leiId": "codigo-penal",
    "numero": "15",
    "ref": "CP · Art. 15",
    "area": "Penal",
    "q": "Hermes, aposentado com 65 anos de idade, encontrou sua esposa, Diana, 40 anos mais jovem, em plena execução de ato sexual com seu primo, Aquiles, também sexagenário. Tomado pela fúria, Hermes sacou sua arma de fogo e disparou um tiro no pescoço de Aquiles. Hermes possuía 18 munições restantes no cartucho de sua arma, mas conseguiu controlar sua ira e, arrependido, levou Aquiles ao hospital. Apesar de ter sofrido ferimento que lhe gerou perigo à vida, devido ao rápido atendimento médico, Aquiles sobreviveu e, como ficou livre de sequelas, retomou suas ocupações habituais em uma semana. Atualmente, Hermes, Diana e Aquiles mantêm relação de amizade. Com base na situação hipotética narrada, assinale a opção que indica, corretamente, o delito praticado por Hermes.",
    "alts": [
      "Tentativa de homicídio.",
      "Crime de lesão corporal de natureza leve.",
      "Crime de lesão corporal de natureza grave.",
      "Crime de exercício arbitrário das próprias razões."
    ],
    "certa": 2,
    "porque": "Quem desiste de prosseguir na execução ou impede que o resultado se produza só responde pelos atos já praticados (CP, art. 15); Hermes responde pela lesão corporal grave, não por tentativa de homicídio.",
    "origem": "real",
    "fonte": "FGV · OAB 44º Exame · Questão 62"
  },
  {
    "id": "real-fgv-oab44-q63",
    "leiId": "juizados",
    "numero": "82",
    "ref": "Lei 9.099/1995 · Art. 82",
    "area": "Penal",
    "q": "No dia 10 de agosto de 2023, foi publicada a decisão de rejeição da queixa-crime relativa ao crime de injúria (pena: um a seis meses de detenção), que teria sido praticado por Maria Aparecida contra Augusto. Augusto, inconformado com a sentença, procurou você, como advogado(a), para se insurgir contra a decisão de rejeição de exordial acusatória. Assinale a opção que indica, corretamente, o recurso cabível para o caso.",
    "alts": [
      "Agravo.",
      "Apelação.",
      "Recurso Inominado.",
      "Recurso em Sentido Estrito."
    ],
    "certa": 1,
    "porque": "Da decisão de rejeição da denúncia ou queixa no Juizado Especial Criminal cabe apelação (Lei 9.099/1995, art. 82).",
    "origem": "real",
    "fonte": "FGV · OAB 44º Exame · Questão 63"
  },
  {
    "id": "real-fgv-oab44-q64",
    "leiId": "maria-da-penha",
    "numero": "14",
    "ref": "Lei 11.340/2006 · Art. 14",
    "area": "Penal",
    "q": "Cauã e Mayara são indígenas integrados e mantêm relação íntima de afeto, sendo residentes em comunidade tradicional. Certo dia, motivado por ciúmes, Cauã agrediu Mayara, atingindo-a no rosto, fato que ocasionou uma lesão corporal leve. Sobre a orientação assumida pelo(a) advogado(a) de defesa de Mayara, assinale a afirmativa correta.",
    "alts": [
      "A ação penal é pública e incondicionada, por se tratar de disputa sobre direito indígena, de competência da Vara Criminal da Justiça Estadual.",
      "A ação penal depende de representação da ofendida e seguirá o rito do Juizado Especial Criminal, perante a Justiça Federal, pelo fato de envolver indígenas como autor e vítima.",
      "A ação penal é pública e incondicionada, por se tratar de violência doméstica e familiar contra a mulher, e a competência para julgamento é da Justiça Federal, em razão de envolver indígenas.",
      "A ação penal é pública e incondicionada, e a competência para julgamento é do Juizado de Violência Doméstica e Familiar contra a Mulher, ante a relação íntima de afeto existente entre autor e vítima."
    ],
    "certa": 3,
    "porque": "Violência contra a mulher em relação íntima de afeto é violência doméstica e familiar, de ação pública incondicionada, julgada pelo Juizado de Violência Doméstica e Familiar contra a Mulher (Lei 11.340/2006, arts. 5º e 14).",
    "origem": "real",
    "fonte": "FGV · OAB 44º Exame · Questão 64"
  },
  {
    "id": "real-fgv-oab44-q66",
    "leiId": "cpp",
    "numero": "158",
    "ref": "CPP · Art. 158",
    "area": "Penal",
    "q": "André foi denunciado por ter subtraído a bolsa de Márcia, mediante rompimento de obstáculo. A subtração foi legitimamente comprovada no processo, porém, não obstante tenha o rompimento de obstáculo deixado vestígios, não foi realizada qualquer perícia, sem justificativa plausível. Finda a instrução, manifestou-se o Ministério Público pela condenação, conforme a denúncia, sem requerer qualquer diligência. Dada a palavra ao(à) advogado(a) de André, em alegações finais defensivas, este(a) deve requerer",
    "alts": [
      "a absolvição sumária de André, por não constituir o fato infração penal.",
      "o afastamento da qualificadora do furto, desclassificando a conduta para furto simples.",
      "a nulidade do processo desde o recebimento da denúncia, a fim de que seja realizada a prova pericial.",
      "a conversão do julgamento em diligência, a fim de que se realize prova pericial para comprovar a existência do rompimento de obstáculo."
    ],
    "certa": 1,
    "porque": "Quando a infração deixa vestígios, é indispensável o exame de corpo de delito (CPP, art. 158); sem perícia do rompimento de obstáculo, a qualificadora do furto não se sustenta.",
    "origem": "real",
    "fonte": "FGV · OAB 44º Exame · Questão 66"
  },
  {
    "id": "real-fgv-oab44-q67",
    "leiId": "cpp",
    "numero": "399",
    "ref": "CPP · Art. 399",
    "area": "Penal",
    "q": "Foi oferecida denúncia em face de Samuel, pelo delito de furto, que foi distribuída ao Juízo competente, tendo havido regular instrução processual. Os autos foram conclusos para sentença, porém, o Juiz titular, que presidiu a instrução, afastou-se por dois dias para participar de um curso oficial. Por isso, a Corregedoria do Tribunal designou Juiz substituto para atuar naquele Juízo. O Magistrado substituto prolatou a sentença, condenando Samuel, com base na prova oral colhida, ainda que nenhuma urgência houvesse nesse processo. Com base nas informações do enunciado, assinale a opção que indica a alegação que você, como advogado(a) de Samuel, deve apresentar.",
    "alts": [
      "Violação ao princípio da identidade física do Juiz, causa de nulidade relativa da sentença.",
      "Suspeição do Magistrado que prolatou a sentença, como preliminar de mérito na apelação.",
      "Impedimento do Magistrado que prolatou a sentença, causa de nulidade absoluta da decisão.",
      "Violação ao princípio do Juiz Natural, pois deveria ter havido sorteio entre os Juízes substitutos, e não, a designação por livre escolha da Corregedoria do Tribunal."
    ],
    "certa": 0,
    "porque": "O juiz que presidiu a instrução deverá proferir a sentença, pelo princípio da identidade física do juiz (CPP, art. 399, § 2º).",
    "origem": "real",
    "fonte": "FGV · OAB 44º Exame · Questão 67"
  },
  {
    "id": "real-fgv-oab44-q68",
    "leiId": "cpp",
    "numero": "402",
    "ref": "CPP · Art. 402",
    "area": "Penal",
    "q": "Flávio foi preso em flagrante junto com outros três indivíduos, todos acusados pela prática do crime de roubo, disposto no Art. 157 do CP. Flávio permaneceu preso preventivamente durante o processo. Na audiência de instrução e julgamento, uma das testemunhas arroladas pela defesa afirmou que, no dia dos fatos, Flávio estava trabalhando na loja de material de construção que funcionava na frente do local onde os autores do fato estavam praticando o crime, e acabou sendo preso junto com os outros acusados. A testemunha também mencionou que a loja possui sistema de monitoramento de segurança, e que o dono da loja guardou imagens desse dia, para fornecê-las em sede policial se isso fosse demandado. O interrogatório dos réus foi regularmente realizado. Diante do fato narrado, assinale a opção que indica, corretamente, a medida jurídica que você, como advogado(a) de Flávio, deve adotar.",
    "alts": [
      "Apresentar alegações finais por memoriais, requerendo as imagens da loja.",
      "Requerer diligências para oficiar à loja de material de construções para que forneça as imagens do dia dos fatos.",
      "Apresentar alegações finais orais em audiência, com pedido de absolvição sumária, diante do depoimento da testemunha.",
      "Requerer a nulidade da audiência de instrução e julgamento, pois as imagens da loja não foram apresentadas em sede policial."
    ],
    "certa": 1,
    "porque": "Produzidas as provas, as partes podem requerer diligências cuja necessidade se origine de circunstâncias apuradas na instrução (CPP, art. 402), como as imagens da loja.",
    "origem": "real",
    "fonte": "FGV · OAB 44º Exame · Questão 68"
  },
  {
    "id": "real-fgv-oab44-q69",
    "leiId": "previdencia",
    "numero": "89",
    "ref": "Lei 8.213/1991 · Art. 89",
    "area": "Social",
    "q": "Manoel, mecânico de manutenção, após acidente durante sua atividade remunerada, recebeu benefício por incapacidade temporária durante dois anos. Antes da alta previdenciária, foi encaminhado para a reabilitação profissional, na qual se identificou a necessidade de utilização de prótese e fisioterapia, sem necessidade de transfusão de sangue ou cirurgia, em local conveniado com o INSS. Nesse contexto hipotético, assinale a afirmativa correta.",
    "alts": [
      "No seu processo de reabilitação profissional está incluído o transporte, quando necessário.",
      "Manoel poderia se recusar a fazer a reabilitação profissional, pois a lei não a indica como etapa obrigatória a ser observada pelos segurados.",
      "A reabilitação profissional permitirá seu retorno à atividade remunerada, na qual contará com estabilidade provisória de 5 anos.",
      "A reabilitação profissional não compreende o fornecimento de aparelhos de prótese, de órtese e de instrumentos de auxílio para locomoção."
    ],
    "certa": 0,
    "porque": "A reabilitação profissional compreende prótese, órtese, instrumentos de auxílio para locomoção e o transporte do beneficiário, quando necessário (Lei 8.213/1991, art. 89, parágrafo único).",
    "origem": "real",
    "fonte": "FGV · OAB 44º Exame · Questão 69"
  },
  {
    "id": "real-fgv-oab44-q70",
    "leiId": "previdencia",
    "numero": "11",
    "ref": "Lei 8.213/1991 · Art. 11",
    "area": "Social",
    "q": "Humberto Alves, profissional liberal, desempenha a atividade de eletricista autônomo, prestando serviço a diversos clientes, todos pessoas físicas, mediante remuneração e sem relação de emprego. Sobre o enquadramento de Humberto Alves como trabalhador autônomo no RGPS, assinale a afirmativa correta.",
    "alts": [
      "Ele é segurado obrigatório do Regime Geral de Previdência Social.",
      "Ele não poderá obter aposentadoria por idade ou por incapacidade permanente.",
      "Ele, por não possuir relação de emprego, é dispensado de quaisquer recolhimentos previdenciários.",
      "Ele se qualifica como segurado trabalhador avulso do Regime Geral de Previdência Social."
    ],
    "certa": 0,
    "porque": "Quem exerce atividade econômica remunerada sem relação de emprego é segurado obrigatório como contribuinte individual (Lei 8.213/1991, art. 11, V).",
    "origem": "real",
    "fonte": "FGV · OAB 44º Exame · Questão 70"
  },
  {
    "id": "real-fgv-oab44-q71",
    "leiId": "clt",
    "numero": "134",
    "ref": "CLT · Art. 134",
    "area": "Trabalho",
    "q": "Guilherme, engenheiro responsável por obras de infraestrutura, trabalha para uma sociedade empresária há cinco anos. Ao longo dos últimos 4 anos sempre desfrutou de 30 dias de férias corridos. Em janeiro de 2024, ao verificar a incidência de numerosos feriados ao longo do ano, ele pretendeu fracionar suas férias. Assim sendo, procurou você, como advogado(a), para orientá-lo sobre a possibilidade de fracionar os 30 dias de férias a que tem direito. Acerca do interesse do seu cliente, assinale a opção que indica, corretamente, a orientação a ser dada.",
    "alts": [
      "Ele não pode fracionar as férias porque não usufruiu desse direito nos últimos quatro anos, mas tem o direito de converter 1/3 em pecúnia.",
      "Ele pode fracionar as férias em 3 períodos de 10 dias consecutivos cada, para fazer coincidir com os numerosos feriados observados ao longo do ano.",
      "Ele pode fracionar as férias em períodos inferiores a cinco dias, contados em dias úteis, de modo a coincidir, ou no início ou no término, com os feriados.",
      "Ele pode fracionar as férias em até 3 períodos, desde que um deles não seja inferior a 14 dias corridos e, os demais, não sejam inferiores a cinco dias corridos, cada um."
    ],
    "certa": 3,
    "porque": "Com concordância do empregado, as férias podem ser usufruídas em até três períodos, um deles não inferior a quatorze dias corridos e os demais não inferiores a cinco (CLT, art. 134, § 1º).",
    "origem": "real",
    "fonte": "FGV · OAB 44º Exame · Questão 71"
  },
  {
    "id": "real-fgv-oab44-q72",
    "leiId": "clt",
    "numero": "71",
    "ref": "CLT · Art. 71",
    "area": "Trabalho",
    "q": "Pedro é caixa em um banco comercial desde 2022, e sua jornada contratual é de 2ª a 6ª feira, das 10 às 16 horas, com intervalo de 15 minutos para refeição. Ocorre que, na prática, diante do grande volume de trabalho, Pedro trabalha de 2ª a 6ª feira, das 10 às 18 horas, com intervalo de 15 minutos. Sobre o intervalo, considerando os fatos e a previsão da CLT, assinale a afirmativa correta.",
    "alts": [
      "A jornada cumprida por Pedro não credencia qualquer intervalo.",
      "Pedro terá direito a um intervalo de 15 minutos diários, já aproveitado.",
      "Pedro receberá, a título indenizatório, 45 minutos diários com adicional de 50%.",
      "O empregado deverá receber 55 minutos de horas extras diárias acrescidas de 50%."
    ],
    "certa": 2,
    "porque": "Jornada superior a seis horas exige intervalo mínimo de uma hora; o período suprimido é pago com acréscimo de 50%, de natureza indenizatória (CLT, art. 71, caput e § 4º).",
    "origem": "real",
    "fonte": "FGV · OAB 44º Exame · Questão 72"
  },
  {
    "id": "real-fgv-oab44-q73",
    "leiId": "clt",
    "numero": "395",
    "ref": "CLT · Art. 395",
    "area": "Trabalho",
    "q": "Eduarda estava radiante porque ficou grávida de seu primeiro filho, um sonho que acalentou durante muitos anos. Ocorre que, em virtude de problemas de saúde, Eduarda sofreu um aborto espontâneo na 6ª semana da gravidez. Sobre a situação de Eduarda, nos termos da CLT, assinale a afirmativa correta.",
    "alts": [
      "Ela poderá se afastar do trabalho por um período de 30 dias.",
      "Ela terá direito a um repouso remunerado de duas semanas.",
      "Ela terá direito ao mesmo período da licença-paternidade, ou seja, 5 dias.",
      "Ela não terá direito a qualquer período de repouso, por faltar previsão legal."
    ],
    "certa": 1,
    "porque": "Em caso de aborto não criminoso comprovado por atestado médico oficial, a mulher tem repouso remunerado de duas semanas e direito de retornar à função (CLT, art. 395).",
    "origem": "real",
    "fonte": "FGV · OAB 44º Exame · Questão 73"
  },
  {
    "id": "real-fgv-oab44-q74",
    "leiId": "clt",
    "numero": "11",
    "ref": "CLT · Art. 11",
    "area": "Trabalho",
    "q": "Giovana encontra-se em auxílio temporário por incapacidade (auxílio-doença) há 6 anos, permanecendo, basicamente, em sua residência, realizando afazeres domésticos. Não há impossibilidade de Giovana realizar os atos da vida civil de maneira geral, mas está limitada em sua capacidade laborativa. Em 2024, Giovana lembrou que, no mês anterior ao início do seu benefício previdenciário, realizou várias horas extras, que pretende reivindicar judicialmente, e para tanto o(a) procura, como advogado(a), para obter uma orientação. Considerando esses fatos e o entendimento consolidado do TST, assinale a opção que apresenta, corretamente, sua orientação.",
    "alts": [
      "Desaconselhável a demanda, porque a prescrição que vier a ser suscitada impedirá a análise do suposto direito.",
      "Haverá prescrição extintiva bienal porque a ação não foi ajuizada nos 2 anos seguintes à concessão do benefício.",
      "A prescrição para quem está recebendo benefício previdenciário é trintenária, daí o pedido de horas extras ser viável.",
      "Não corre prescrição parcial porque o contrato se encontra suspenso e, por isso, a prescrição não flui contra Giovana."
    ],
    "certa": 0,
    "porque": "A pretensão por créditos trabalhistas prescreve em cinco anos (CLT, art. 11) e o recebimento de benefício por incapacidade não suspende esse prazo, segundo o TST.",
    "origem": "real",
    "fonte": "FGV · OAB 44º Exame · Questão 74"
  },
  {
    "id": "real-fgv-oab44-q75",
    "leiId": "clt",
    "numero": "373-A",
    "ref": "CLT · Art. 373-A",
    "area": "Trabalho",
    "q": "Você foi consultado, na qualidade de advogado(a), por quatro mulheres trabalhadoras (Ligia, Paula, Geórgia e Sílvia), acerca de situações específicas que ocorreram no mercado de trabalho. Ligia indagou sobre um anúncio de emprego para chefe de cozinha que continha expressa referência à preferência por homens. Paula teria sido preterida em promoção, porque estava grávida de 6 meses e entraria em licença-maternidade em pouco tempo. De Geórgia, na entrevista de emprego, foi exigido, como condicionante da contratação, o atestado de que não estaria grávida. Sílvia perguntou acerca de um anúncio de empregos exclusivos para homens, no qual havia a descrição dos serviços como sendo de transporte, armazenagem e movimentação de cargas de 30 kg, sem o auxílio de meios mecânicos. Acerca da sua resposta às quatro consultas, assinale a afirmativa correta.",
    "alts": [
      "Todas as exigências são legítimas, porque estão contidas no poder empregatício.",
      "Todas as exigências são ilegítimas, pois violam os direitos da mulher e demonstram discriminação no mercado de trabalho.",
      "As exigências nos casos de Ligia, Paula e Geórgia são ilegais, por violarem direitos das mulheres; em relação ao caso de Sílvia, a exigência é legítima.",
      "As exigências relacionadas a Paula e a Geórgia são ilícitas, pois ferem o direito à maternidade, sendo as demais justificáveis, com base nas naturais exigências do mercado de trabalho."
    ],
    "certa": 2,
    "porque": "É vedado anúncio de emprego com referência ao sexo e recusar promoção ou exigir atestado de não gravidez (CLT, art. 373-A); já o serviço com força muscular acima dos limites do art. 390 pode ser reservado a homens.",
    "origem": "real",
    "fonte": "FGV · OAB 44º Exame · Questão 75"
  },
  {
    "id": "real-fgv-oab44-q76",
    "leiId": "clt",
    "numero": "818",
    "ref": "CLT · Art. 818",
    "area": "Trabalho",
    "q": "Sandra trabalhou na sociedade empresária Sorvete Saboroso Ltda. por 3 anos, como atendente de loja. Após ser dispensada em 2024, Sandra ajuizou reclamação trabalhista contra a ex-empregadora requerendo equiparação salarial com a funcionária Maria, que exercia a mesma função, mas recebia salário superior. Apresentada a defesa, os pontos controvertidos definidos foram: diferença na perfeição técnica entre as empregadas e diferença superior a quatro anos no tempo de serviço para o empregador. Considerando a distribuição estática do ônus da prova e os termos da CLT, assinale a afirmativa correta.",
    "alts": [
      "À empresa caberá provar a diferença na perfeição técnica e a diferença superior a quatro anos no tempo de serviço entre as cotejadas.",
      "À empresa caberá provar a diferença superior a quatro anos no tempo de serviço e, à empregada, a diferença na perfeição técnica.",
      "À empregada caberá provar a diferença superior a quatro anos no tempo de serviço para o empregador e, à empresa, a diferença na perfeição técnica.",
      "À empregada caberá provar a diferença na perfeição técnica e a diferença superior a quatro anos no tempo de serviço entre as cotejadas."
    ],
    "certa": 0,
    "porque": "Ao reclamado incumbe provar fato impeditivo, modificativo ou extintivo do direito do reclamante (CLT, art. 818, II), como a diferença de perfeição técnica e de tempo de serviço na equiparação salarial.",
    "origem": "real",
    "fonte": "FGV · OAB 44º Exame · Questão 76"
  },
  {
    "id": "real-fgv-oab44-q77",
    "leiId": "constituicao-federal",
    "numero": "114",
    "ref": "CF/88 · Art. 114",
    "area": "Trabalho",
    "q": "Você é advogado(a) de uma sociedade empresária que figura como ré em quatro ações na Justiça do Trabalho. Uma ação versa sobre a dispensa de um empregado que aderiu a uma greve. Outra, sobre indenização por dano moral, em razão de suposto assédio moral praticado por um superior hierárquico de um empregado. A terceira versa sobre horas extras. E a quarta, versa exclusivamente sobre cobrança de contribuições previdenciárias supostamente não efetuadas pelo empregador ao longo de um contrato de trabalho de um outro empregado. Sobre a competência da Justiça do Trabalho nas quatro ações apresentadas, assinale a afirmativa correta.",
    "alts": [
      "A Justiça do Trabalho é competente para todos os pedidos formulados nas ações.",
      "A competência para o pedido de indenização por danos morais é da Justiça Comum.",
      "A Justiça do Trabalho não tem competência para os dissídios oriundos de direito de greve.",
      "A Justiça do Trabalho é incompetente para julgar o pedido de cobrança de contribuições previdenciárias supostamente não efetuadas pelo empregador."
    ],
    "certa": 3,
    "porque": "Compete à Justiça do Trabalho executar, de ofício, as contribuições previdenciárias decorrentes das sentenças que proferir, mas não julgar cobrança autônoma dessas contribuições (CF, art. 114, VIII).",
    "origem": "real",
    "fonte": "FGV · OAB 44º Exame · Questão 77"
  },
  {
    "id": "real-fgv-oab44-q78",
    "leiId": "cpc",
    "numero": "916",
    "ref": "CPC · Art. 916",
    "area": "Trabalho",
    "q": "No bojo de uma execução que tramita perante a 100ª Vara do Trabalho de Porto Velho/RO, o Juiz, após conceder vista ao executado, homologou o cálculo apresentado pelo exequente e fixou a dívida em R$ 20.000,00. O executado pretende se valer do parcelamento da dívida na forma do CPC, subsidiariamente aplicado ao Processo do Trabalho. Considerando esses fatos e de acordo com a legislação em vigor, sabendo-se que não há oposição do credor, assinale a afirmativa correta.",
    "alts": [
      "O executado poderá honrar a dívida em 5 parcelas iguais e sucessivas e, após garantido o Juízo, apresentar embargos à execução.",
      "O executado depositará 30% da execução acrescido de custas e honorários advocatícios, e o restante, em até seis parcelas mensais, acrescidas de correção monetária e de juros de 1% ao mês.",
      "A pretensão não terá sucesso porque o parcelamento somente é possível quando o valor homologado for o cálculo apresentado pelo executado.",
      "Caberá à sociedade empresária apresentar metade do valor juntamente com uma petição onde irá requerer o parcelamento, devendo pagar o restante em três parcelas iguais e sucessivas."
    ],
    "certa": 1,
    "porque": "Reconhecendo o crédito e depositando 30% do valor em execução, com custas e honorários, o executado pode pagar o restante em até seis parcelas mensais com correção e juros de 1% ao mês (CPC, art. 916).",
    "origem": "real",
    "fonte": "FGV · OAB 44º Exame · Questão 78"
  },
  {
    "id": "real-fgv-oab44-q79",
    "leiId": "cpc",
    "numero": "381",
    "ref": "CPC · Art. 381",
    "area": "Trabalho",
    "q": "Helena foi empregada de uma sociedade empresária de fevereiro de 2022 a janeiro de 2024, quando foi dispensada sob a alegação de justa causa. Ciente de que não fez absolutamente nada de errado, e considerando que sua única testemunha é uma outra ex-funcionária que se encontra enferma e terá pouco tempo de vida, Helena ajuizou, em março de 2024, uma ação para produção antecipada de provas, distribuída por sorteio para a 950ª Vara do Trabalho de São Paulo. Na referida ação foi colhido o depoimento da testemunha, que pouco depois veio a falecer. Arquivada a produção antecipada de provas, Helena pretende ajuizar reclamação trabalhista para anular a justa causa aplicada, valendo-se inclusive do testemunho da finada. Sobre o fato narrado, considerando o disposto na norma de regência, assinale a afirmativa correta.",
    "alts": [
      "A ação deverá ser distribuída ao Juízo da 950ª Vara do Trabalho de São Paulo, que é prevento para apreciar a lide.",
      "A reclamação trabalhista será livremente distribuída a uma das Varas do Trabalho de São Paulo.",
      "Qualquer Juízo do Trabalho poderá apreciar a demanda na localidade de São Paulo, exceto a 950ª Vara, que já realizou parte da instrução e formou juízo de valor.",
      "Far-se-á a distribuição por dependência à 950ª Vara do Trabalho de São Paulo, cabendo ao(à) advogado(a) do réu suscitar exceção de suspeição, caso o mesmo Magistrado que instruiu a produção antecipada da prova queira julgar a causa."
    ],
    "certa": 1,
    "porque": "A produção antecipada da prova não previne a competência do juízo para a ação principal (CPC, art. 381, § 3º); a reclamação é livremente distribuída.",
    "origem": "real",
    "fonte": "FGV · OAB 44º Exame · Questão 79"
  },
  {
    "id": "real-fgv-oab44-q80",
    "leiId": "clt",
    "numero": "10-A",
    "ref": "CLT · Art. 10-A",
    "area": "Trabalho",
    "q": "Soraya integrava o contrato social de uma sociedade empresária, mas se afastou dela em janeiro de 2019 e registrou sua saída perante a Junta Comercial em dezembro de 2021. Joana foi empregada da sociedade empresária em questão de abril de 2019 a setembro de 2022, tendo ajuizado reclamação trabalhista em outubro de 2023. Obteve vitória judicial e iniciou a execução em janeiro de 2025. Não tendo a sociedade empresária solvabilidade, requereu o direcionamento da execução contra os sócios atuais, sem êxito. Então, requereu que a execução fosse feita em relação à Soraya. Considerando esses fatos e o que prevê a CLT, assinale a afirmativa correta.",
    "alts": [
      "É possível a execução de Soraya porque, entre a averbação de sua saída e o ajuizamento da ação, transcorreu prazo inferior a 2 anos.",
      "Uma vez que entre o afastamento de Soraya e o início da execução transcorreu prazo superior a 2 anos, ela não poderá ser executada.",
      "Entre o afastamento de Soraya e o ajuizamento da ação transcorreu prazo superior a 2 anos, pelo que a ex-sócia não poderá ser executada.",
      "Tendo sido sócia à época da prestação dos serviços de Joana, e enriquecido com o seu labor, Soraya pode ser executada a qualquer tempo."
    ],
    "certa": 0,
    "porque": "O sócio retirante responde subsidiariamente pelas obrigações do período em que foi sócio, em ações ajuizadas até dois anos depois de averbada a saída (CLT, art. 10-A); entre dezembro de 2021 e outubro de 2023 passaram menos de dois anos.",
    "origem": "real",
    "fonte": "FGV · OAB 44º Exame · Questão 80"
  }
];

// Cebraspe · PGE/PI 2025, PGE/ES 2025 e PGE/RN 2024, Procurador do Estado, caderno e gabarito definitivo oficiais (URLs e SHA-256 em ATRIBUICOES.md).
// 117 questões; anuladas e sem artigo do pacote ficaram fora.
const QUESTOES_REAIS_CEBRASPE_PGE_2024_2025: Questao[] = [
  {
    "id": "real-cebraspe-pgepi25-q4",
    "leiId": "constituicao-federal",
    "numero": "24",
    "ref": "CF/88 · Art. 24",
    "area": "Constitucional",
    "q": "Lei estadual que determine a obrigatoriedade de as empresas do setor têxtil produzirem peças de vestuário que contenham etiquetas em braile ou qualquer outro meio acessível à compreensão das pessoas com deficiência visual é",
    "alts": [
      "constitucional, pois dispõe sobre assunto de competência comum da União, dos estados e do Distrito Federal.",
      "inconstitucional, pois dispõe sobre assunto de competência privativa da União.",
      "inconstitucional, pois dispõe sobre assunto de competência exclusiva da União.",
      "constitucional, pois dispõe sobre assunto de competência concorrente da União, dos estados e do Distrito Federal.",
      "constitucional, pois dispõe sobre assunto de competência concorrente da União, dos estados, do Distrito Federal e dos municípios."
    ],
    "certa": 3,
    "porque": "Proteger a pessoa com deficiência é matéria de competência legislativa concorrente da União, dos estados e do DF (CF, art. 24, XIV).",
    "origem": "real",
    "fonte": "Cebraspe · PGE/PI 2025 · Procurador do Estado Substituto · Questão 4"
  },
  {
    "id": "real-cebraspe-pgepi25-q5",
    "leiId": "constituicao-federal",
    "numero": "75",
    "ref": "CF/88 · Art. 75",
    "area": "Constitucional",
    "q": "Lei estadual que preveja como atribuição do tribunal de contas do estado o exame prévio da validade de contratos administrativos celebrados pelo poder público é",
    "alts": [
      "inconstitucional, independentemente do valor do contrato, por falta de previsão na Constituição Federal de 1988 (CF).",
      "constitucional, pois tal exame é legalmente previsto na fiscalização orçamentária.",
      "inconstitucional, a depender do valor contratado, por se tratar de fiscalização operacional.",
      "constitucional, pois tal exame é legalmente previsto na fiscalização contábil.",
      "constitucional, pois tal atribuição visa à economicidade da fiscalização contábil."
    ],
    "certa": 0,
    "porque": "Os tribunais de contas estaduais seguem o modelo da CF (art. 75), que não prevê exame prévio da validade de contratos administrativos.",
    "origem": "real",
    "fonte": "Cebraspe · PGE/PI 2025 · Procurador do Estado Substituto · Questão 5"
  },
  {
    "id": "real-cebraspe-pgepi25-q6",
    "leiId": "constituicao-federal",
    "numero": "105",
    "ref": "CF/88 · Art. 105",
    "area": "Constitucional",
    "q": "Considerando que a Constituição de determinado estado da Federação preveja o julgamento dos conselheiros do tribunal de contas do estado pela assembleia legislativa, nas hipóteses de crimes de responsabilidade, e o processamento e o julgamento do governador por crime comum pelo STJ mediante autorização prévia da assembleia legislativa, assinale a opção correta.",
    "alts": [
      "A previsão em relação ao julgamento dos conselheiros do tribunal de contas estadual é inconstitucional, ao passo que a previsão em relação ao processamento e julgamento do governador do estado é constitucional",
      "Ambas as previsões estão de acordo com o previsto na CF.",
      "Ambas as previsões são inconstitucionais, visto que estão em desacordo com o previsto na CF.",
      "A previsão em relação ao julgamento dos conselheiros do tribunal de contas estadual é constitucional, ao passo que a previsão em relação ao processamento e julgamento do governador do estado é inconstitucional.",
      "A previsão em relação ao julgamento dos conselheiros do tribunal de contas estadual é constitucional apenas no que se refere aos crimes comuns, ao passo que previsão em relação ao processamento e julgamento do governador do estado é inconstitucional."
    ],
    "certa": 2,
    "porque": "Governador é julgado pelo STJ por crime comum sem autorização prévia da assembleia (CF, art. 105, I, a); ambas as previsões estaduais contrariam a CF.",
    "origem": "real",
    "fonte": "Cebraspe · PGE/PI 2025 · Procurador do Estado Substituto · Questão 6"
  },
  {
    "id": "real-cebraspe-pgepi25-q9",
    "leiId": "constituicao-federal",
    "numero": "52",
    "ref": "CF/88 · Art. 52",
    "area": "Constitucional",
    "q": "É da competência privativa do Senado Federal",
    "alts": [
      "sustar os atos normativos do Poder Executivo que exorbitem do poder regulamentar ou dos limites de delegação legislativa.",
      "apreciar os atos de concessão e renovação de concessão de emissoras de rádio e televisão.",
      "aprovar, previamente, a alienação ou concessão de terras públicas com área superior a 2.500 hectares.",
      "estabelecer limites globais e condições para o montante da dívida mobiliária dos estados, do Distrito Federal e dos municípios.",
      "resolver definitivamente sobre tratados, acordos ou atos internacionais que acarretem encargos ou compromissos gravosos ao patrimônio nacional."
    ],
    "certa": 3,
    "porque": "Compete privativamente ao Senado fixar limites globais e condições para a dívida mobiliária dos entes federados (CF, art. 52, VII).",
    "origem": "real",
    "fonte": "Cebraspe · PGE/PI 2025 · Procurador do Estado Substituto · Questão 9"
  },
  {
    "id": "real-cebraspe-pgepi25-q11",
    "leiId": "constituicao-federal",
    "numero": "203",
    "ref": "CF/88 · Art. 203",
    "area": "Social",
    "q": "Residem no Brasil Pedro, brasileiro nato; Lucas, brasileiro naturalizado; Marcos, estrangeiro com processo de naturalização brasileira em curso; e João, estrangeiro. Lúcia, que é estrangeira, reside no exterior e está a passeio no Brasil. Nessa situação, fazem jus à assistência social prevista na CF",
    "alts": [
      "Pedro, Lucas e Marcos, somente.",
      "Pedro, Lucas e João, somente.",
      "Pedro, Lucas, Marcos, João e Lúcia.",
      "Pedro, Lucas, Marcos e João, somente.",
      "Pedro e Lucas, somente."
    ],
    "certa": 2,
    "porque": "A assistência social é prestada a quem dela necessitar, independentemente de contribuição (CF, art. 203), alcançando também estrangeiros residentes ou de passagem.",
    "origem": "real",
    "fonte": "Cebraspe · PGE/PI 2025 · Procurador do Estado Substituto · Questão 11"
  },
  {
    "id": "real-cebraspe-pgepi25-q12",
    "leiId": "constituicao-federal",
    "numero": "170",
    "ref": "CF/88 · Art. 170",
    "area": "Constitucional",
    "q": "Segundo dispõe a CF, a ordem econômica, fundada na valorização do trabalho humano e na livre iniciativa, tem por fim assegurar a todos existência digna, conforme os ditames da justiça social, observados, entre outros princípios, os da",
    "alts": [
      "busca do pleno emprego e propriedade privada.",
      "legalidade e defesa do consumidor.",
      "razoabilidade e defesa do meio ambiente.",
      "legalidade e função social da propriedade.",
      "razoabilidade e livre concorrência."
    ],
    "certa": 0,
    "porque": "Busca do pleno emprego e propriedade privada são princípios expressos da ordem econômica (CF, art. 170, II e VIII).",
    "origem": "real",
    "fonte": "Cebraspe · PGE/PI 2025 · Procurador do Estado Substituto · Questão 12"
  },
  {
    "id": "real-cebraspe-pgepi25-q15",
    "leiId": "constituicao-federal",
    "numero": "37",
    "ref": "CF/88 · Art. 37",
    "area": "Administrativo",
    "q": "A entidade integrante da administração indireta cuja instituição é autorizada por lei específica e cuja área de atuação é definida mediante lei complementar denomina-se",
    "alts": [
      "empresa pública.",
      "fundação pública.",
      "sociedade de economia mista.",
      "agência executiva.",
      "autarquia."
    ],
    "certa": 1,
    "porque": "Fundação pública é a entidade da administração indireta autorizada por lei específica, com área de atuação definida por lei complementar (CF, art. 37, XIX).",
    "origem": "real",
    "fonte": "Cebraspe · PGE/PI 2025 · Procurador do Estado Substituto · Questão 15"
  },
  {
    "id": "real-cebraspe-pgepi25-q17",
    "leiId": "processo-adm",
    "numero": "49-A",
    "ref": "Lei 9.784/1999 · Art. 49-A",
    "area": "Administrativo",
    "q": "A respeito do que a Lei n.º 9.784/1999 dispõe acerca da decisão coordenada, julgue os itens a seguir. I A referida decisão é aplicável aos processos administrativos de licitação e aos processos administrativos relacionados ao poder sancionador. II A decisão coordenada exclui a responsabilidade originária de cada órgão envolvido ou autoridade envolvida. III É admitida a decisão coordenada nas decisões administrativas que exijam a participação de três ou mais setores, órgãos ou entidades, sempre que for justificável pela relevância da matéria e houver discordância que prejudique a celeridade do processo administrativo decisório. IV Cada órgão ou entidade participante da decisão é responsável pela elaboração de documento específico sobre o tema atinente à respectiva competência, a fim de subsidiar os trabalhos e integrar o processo da decisão coordenada. Assinale a opção correta.",
    "alts": [
      "Apenas os itens I e II estão certos.",
      "Apenas os itens I e IV estão certos.",
      "Apenas os itens II e III estão certos.",
      "Apenas os itens III e IV estão certos.",
      "Todos os itens estão certos."
    ],
    "certa": 3,
    "porque": "A decisão coordenada cabe quando três ou mais órgãos participam e há discordância que prejudique a celeridade, sem excluir a responsabilidade de cada um (Lei 9.784/1999, arts. 49-A e 49-G).",
    "origem": "real",
    "fonte": "Cebraspe · PGE/PI 2025 · Procurador do Estado Substituto · Questão 17"
  },
  {
    "id": "real-cebraspe-pgepi25-q20",
    "leiId": "licitacoes",
    "numero": "75",
    "ref": "Lei 14.133/2021 · Art. 75",
    "area": "Administrativo",
    "q": "Nos termos da Lei n.º 14.133/2021, é dispensável a licitação para a",
    "alts": [
      "aquisição de objetos que devam ou possam ser contratados por meio de credenciamento.",
      "contratação de profissionais para compor a comissão de avaliação de critérios de técnica, quando se tratar de profissional técnico de notória especialização.",
      "contratação de serviços técnico-especializados para a elaboração de pareceres por profissionais ou empresas de notória especialização.",
      "aquisição ou locação de imóvel cujas características de instalações e de localização tornem necessária sua escolha.",
      "contratação de profissional do setor artístico, diretamente ou por meio de empresário exclusivo, desde que consagrado pela crítica especializada ou pela opinião pública."
    ],
    "certa": 1,
    "porque": "É dispensável a licitação para contratar profissional técnico de notória especialização para comissão de avaliação de critérios de técnica (Lei 14.133/2021, art. 75).",
    "origem": "real",
    "fonte": "Cebraspe · PGE/PI 2025 · Procurador do Estado Substituto · Questão 20"
  },
  {
    "id": "real-cebraspe-pgepi25-q24",
    "leiId": "improbidade",
    "numero": "23",
    "ref": "Lei 8.429/1992 · Art. 23",
    "area": "Administrativo",
    "q": "De acordo com a Lei n.º 8.429/1992, o prazo prescricional para o ajuizamento de ação para a aplicação de sanções ao responsável pela prática de atos de improbidade administrativa ― contado a partir da ocorrência do fato ou, no caso de infrações permanentes, do dia em que tiver cessado a permanência ― é de",
    "alts": [
      "2 anos.",
      "3 anos.",
      "5 anos.",
      "8 anos.",
      "10 anos."
    ],
    "certa": 3,
    "porque": "A ação de improbidade prescreve em 8 anos, contados da ocorrência do fato ou do fim da permanência (Lei 8.429/1992, art. 23).",
    "origem": "real",
    "fonte": "Cebraspe · PGE/PI 2025 · Procurador do Estado Substituto · Questão 24"
  },
  {
    "id": "real-cebraspe-pgepi25-q25",
    "leiId": "codigo-civil",
    "numero": "2004",
    "ref": "Código Civil · Art. 2.004",
    "area": "Civil",
    "q": "De acordo com o entendimento jurisprudencial do Superior Tribunal de Justiça (STJ), caso determinada sucessão tenha sido aberta durante a vigência do Código Civil de 2002 e antes da entrada em vigor do Código de Processo Civil de 2015, o valor do bem, certo ou estimado, a ser levado à colação deve corresponder àquele atribuído na data",
    "alts": [
      "da abertura do inventário, não estando o valor sujeito a correção monetária.",
      "do ato de liberalidade, devendo o valor ser corrigido monetariamente até a data da abertura da sucessão.",
      "do ato de liberalidade, não estando o valor sujeito a correção monetária.",
      "da abertura do inventário, devendo o valor ser corrigido monetariamente até a data da abertura da sucessão.",
      "da abertura da sucessão, não estando o valor sujeito a correção monetária."
    ],
    "certa": 1,
    "porque": "O valor de colação é o certo ou estimativo atribuído no ato de liberalidade (Código Civil, art. 2.004), corrigido até a abertura da sucessão.",
    "origem": "real",
    "fonte": "Cebraspe · PGE/PI 2025 · Procurador do Estado Substituto · Questão 25"
  },
  {
    "id": "real-cebraspe-pgepi25-q26",
    "leiId": "codigo-civil",
    "numero": "1806",
    "ref": "Código Civil · Art. 1.806",
    "area": "Civil",
    "q": "De acordo com o Código Civil e com o entendimento jurisprudencial do STJ, a renúncia à herança",
    "alts": [
      "é um ato solene, que deve ser realizado de forma expressa, por instrumento público ou por termo judicial, sob pena de nulidade.",
      "é um ato solene, que deve ser realizado de forma expressa, por instrumento público ou por escrito particular, exceto se feito por procurador, caso em que deve ocorrer por instrumento público.",
      "é um ato solene, que deve ser realizado de forma expressa, por instrumento público ou por termo judicial, sob pena de anulabilidade.",
      "não exige forma especial, desde que manifestada por pessoa capaz e com pleno discernimento.",
      "não exige forma especial e pode ser realizada tanto pelo sucessor do herdeiro quanto por terceiro que o represente."
    ],
    "certa": 0,
    "porque": "A renúncia à herança é ato solene: só vale por instrumento público ou termo judicial (Código Civil, art. 1.806).",
    "origem": "real",
    "fonte": "Cebraspe · PGE/PI 2025 · Procurador do Estado Substituto · Questão 26"
  },
  {
    "id": "real-cebraspe-pgepi25-q27",
    "leiId": "codigo-civil",
    "numero": "202",
    "ref": "Código Civil · Art. 202",
    "area": "Civil",
    "q": "De acordo com o Código Civil e com entendimento jurisprudencial do STJ, a prescrição pode ser interrompida",
    "alts": [
      "por despacho do juiz, ainda que incompetente, mesmo que a ação tenha sido proposta pelo interessado fora do prazo legal.",
      "por despacho do juiz, ainda que incompetente, que ordenar a citação, desde que a ação tenha sido proposta pelo credor e que ele o tenha feito dentro do prazo e na forma estabelecida pela lei processual.",
      "por despacho do juiz, mesmo que incompetente, que ordenar a citação, desde que a ação tenha sido proposta, seja pelo credor, seja pelo devedor, dentro do prazo e na forma estabelecida pela lei processual.",
      "somente se o juiz que proferiu o despacho for competente para a causa e a ação tiver sido proposta pelo credor, devendo este promovê-la dentro do prazo e na forma da lei processual.",
      "somente se o juiz que proferiu o despacho for competente e a ação tiver sido proposta pelo devedor, devendo este promove-la dentro do prazo e na forma da lei processual."
    ],
    "certa": 2,
    "porque": "O despacho do juiz, ainda que incompetente, que ordena a citação interrompe a prescrição (Código Civil, art. 202, I).",
    "origem": "real",
    "fonte": "Cebraspe · PGE/PI 2025 · Procurador do Estado Substituto · Questão 27"
  },
  {
    "id": "real-cebraspe-pgepi25-q28",
    "leiId": "codigo-civil",
    "numero": "50",
    "ref": "Código Civil · Art. 50",
    "area": "Civil",
    "q": "De acordo com o Código Civil e o entendimento jurisprudencial do STJ, admite-se a desconsideração da personalidade jurídica nos casos em que ocorra o uso abusivo da personalidade jurídica, caracterizado",
    "alts": [
      "pela prática de atos intencionais dos sócios voltados à fraude contra terceiros.",
      "pela mera demonstração de que a empresa se encontra em estado de insolvência.",
      "pela comprovação de que a personalidade jurídica esteja sendo utilizada como obstáculo ao ressarcimento dos prejuízos causados.",
      "pela simples inexistência de bens penhoráveis da empresa.",
      "pela demonstração do encerramento irregular das atividades da empresa sem a devida baixa do seu encerramento na junta comercial."
    ],
    "certa": 0,
    "porque": "A desconsideração exige abuso da personalidade jurídica, por desvio de finalidade ou confusão patrimonial (Código Civil, art. 50).",
    "origem": "real",
    "fonte": "Cebraspe · PGE/PI 2025 · Procurador do Estado Substituto · Questão 28"
  },
  {
    "id": "real-cebraspe-pgepi25-q29",
    "leiId": "codigo-civil",
    "numero": "932",
    "ref": "Código Civil · Art. 932",
    "area": "Civil",
    "q": "Segundo a legislação vigente e o entendimento do STJ, a responsabilidade civil dos pais por ato ilícito praticado por filhos menores sob sua autoridade e em sua companhia é",
    "alts": [
      "subjetiva, sendo exigida a vigilância constante ou a presença física contínua do genitor no momento da prática do ato danoso pelo filho menor.",
      "objetiva, sendo relevante a proximidade física do genitor no momento da prática do ato danoso pelo filho menor.",
      "subjetiva, sendo relevante a proximidade física do genitor no momento da prática do ato danoso pelo filho menor.",
      "subjetiva, sendo irrelevante a proximidade física do genitor no momento da prática do ato danoso pelo filho menor.",
      "objetiva, sendo irrelevante a proximidade física do genitor no momento da prática do ato danoso pelo filho menor."
    ],
    "certa": 4,
    "porque": "Os pais respondem pelos atos ilícitos dos filhos menores sob sua autoridade e companhia (Código Civil, art. 932, I), de forma objetiva (art. 933).",
    "origem": "real",
    "fonte": "Cebraspe · PGE/PI 2025 · Procurador do Estado Substituto · Questão 29"
  },
  {
    "id": "real-cebraspe-pgepi25-q30",
    "leiId": "codigo-civil",
    "numero": "942",
    "ref": "Código Civil · Art. 942",
    "area": "Civil",
    "q": "No que diz respeito à obrigação de indenizar na responsabilidade civil, o Código Civil estabelece que os bens do responsável pela ofensa ou violação do direito de outrem ficam sujeitos à reparação do dano causado; e, caso a ofensa tenha mais de um autor, todos responderão solidariamente pela reparação do dano. De acordo com o STJ, essa responsabilidade solidária é imposta",
    "alts": [
      "desde que os agentes causadores do dano tenham praticado separadamente a mesma conduta ilícita.",
      "pelo simples fato de as condutas dos agentes imputados terem concorrido para a produção do resultado.",
      "desde que os agentes causadores do dano tenham praticado, em conjunto, a mesma conduta ilícita.",
      "quando os agentes concorrerem para a produção do dano, desde que seus comportamentos não constituam ilícitos distintos.",
      "apenas quando, de forma independente, dois ou mais agentes praticarem, cada um, um ato ilícito diferente."
    ],
    "certa": 1,
    "porque": "Havendo mais de um autor da ofensa, todos respondem solidariamente pela reparação do dano (Código Civil, art. 942).",
    "origem": "real",
    "fonte": "Cebraspe · PGE/PI 2025 · Procurador do Estado Substituto · Questão 30"
  },
  {
    "id": "real-cebraspe-pgepi25-q31",
    "leiId": "codigo-civil",
    "numero": "977",
    "ref": "Código Civil · Art. 977",
    "area": "Empresarial",
    "q": "Em relação à atividade empresária e a seus atos constitutivos, assinale a opção correta.",
    "alts": [
      "A constituição de estabelecimento secundário em lugar sujeito à jurisdição de outro registro público dispensa sua averbação no registro da respectiva sede.",
      "É possível aos cônjuges contratar sociedade, entre si ou com terceiros, desde que não sejam casados no regime da comunhão universal de bens, ou no da separação obrigatória.",
      "Caso uma pessoa legalmente impedida de exercer atividade própria de empresário a exerça, ela não será responsabilizada pelas obrigações contraídas.",
      "É considerado empresário aquele que exerce, com concurso de auxiliares ou colaboradores, profissão de natureza científica, ainda que o exercício da profissão não constitua elemento de empresa.",
      "A inscrição do empresário no registro público da respectiva sede deve ser realizada em até trinta dias após o início de sua atividade."
    ],
    "certa": 1,
    "porque": "Cônjuges podem contratar sociedade entre si ou com terceiros, salvo na comunhão universal ou na separação obrigatória de bens (Código Civil, art. 977).",
    "origem": "real",
    "fonte": "Cebraspe · PGE/PI 2025 · Procurador do Estado Substituto · Questão 31"
  },
  {
    "id": "real-cebraspe-pgepi25-q32",
    "leiId": "propriedade-industrial",
    "numero": "126",
    "ref": "Lei 9.279/1996 · Art. 126",
    "area": "Empresarial",
    "q": "No tocante às espécies de marcas e ao seu registro, assinale a opção correta com base na Lei n.º 9.279/1996.",
    "alts": [
      "O registro de marca de certificação poderá ser requerido por pessoa com interesse comercial direto no produto ou serviço atestado.",
      "Marca de certificação é aquela usada para a identificação de produtos ou serviços provindos de membros de determinada entidade.",
      "É passível de registro como marca o termo técnico que, usado na indústria, tenha relação com o produto ou serviço a distinguir.",
      "Marca de alto renome é aquela notoriamente conhecida em seu ramo de atividade, mas que ainda não atingiu notoriedade em nível nacional.",
      "A marca notoriamente conhecida goza de proteção especial, independentemente de estar previamente depositada ou registrada no Brasil."
    ],
    "certa": 4,
    "porque": "A marca notoriamente conhecida tem proteção especial independentemente de depósito ou registro prévio no Brasil (Lei 9.279/1996, art. 126).",
    "origem": "real",
    "fonte": "Cebraspe · PGE/PI 2025 · Procurador do Estado Substituto · Questão 32"
  },
  {
    "id": "real-cebraspe-pgepi25-q33",
    "leiId": "propriedade-industrial",
    "numero": "7",
    "ref": "Lei 9.279/1996 · Art. 7º",
    "area": "Empresarial",
    "q": "Ainda com a base na Lei n.º 9.279/1996, assinale a opção correta a respeito das patentes.",
    "alts": [
      "A invenção e o modelo de utilidade são considerados novos quando compreendidos no estado da técnica.",
      "É patenteável como modelo de utilidade objeto que atenda aos requisitos de novidade, atividade inventiva e aplicação industrial.",
      "Programas de computador são considerados modelo de utilidade para fins de registro de patente.",
      "O requerente deve comprovar, quando da solicitação da patente de invenção ou modelo de utilidade, sua legitimidade para a obtenção do registro de patente.",
      "Em caso de dois ou mais autores haverem realizado a mesma invenção, de forma independente, será assegurado o direito de obter patente àquele que provar o depósito mais antigo."
    ],
    "certa": 4,
    "porque": "Entre inventores independentes da mesma invenção, a patente cabe a quem provar o depósito mais antigo (Lei 9.279/1996, art. 7º).",
    "origem": "real",
    "fonte": "Cebraspe · PGE/PI 2025 · Procurador do Estado Substituto · Questão 33"
  },
  {
    "id": "real-cebraspe-pgepi25-q40",
    "leiId": "cpc",
    "numero": "505",
    "ref": "CPC · Art. 505",
    "area": "Processo",
    "q": "Acerca da sentença, da coisa julgada e da remessa necessária, assinale a opção correta.",
    "alts": [
      "As decisões proferidas pelo STF em ação direta ou em sede de repercussão geral interrompem automaticamente os efeitos temporais das decisões transitadas em julgado que tenham adotado entendimento em sentido contrário àqueles precedentes, nas relações de trato continuado em matéria tributária, respeitadas a irretroatividade, a anterioridade anual e a noventena ou a anterioridade nonagesimal, conforme a natureza do tributo.",
      "As decisões do STF em controle incidental de constitucionalidade que tenham sido proferidas anteriormente à instituição do regime de repercussão geral impactarão automaticamente a coisa julgada que se tenha formado, quando se tratar das relações jurídicas tributárias de trato sucessivo.",
      "Havendo acórdão de julgamento originário no tribunal de justiça de determinado estado condenando o referido ente em valor superior a 500 salários mínimos em causa que verse sobre matéria inédita, a matéria deverá ser remetida ao STJ para julgamento de remessa necessária.",
      "A remessa necessária se verifica pela necessidade de reexame da sentença pelo tribunal, a fim de que esta possa produzir efeitos, podendo a análise do tribunal, inclusive, agravar a situação do ente público.",
      "Na hipótese de relação jurídica de trato sucessivo, ultrapassado o prazo para eventual ação rescisória, não há possibilidade de revisão do que tenha sido estatuído na sentença, mesmo na superveniência de modificação no estado de fato ou de direito."
    ],
    "certa": 0,
    "porque": "Nas relações jurídicas de trato continuado, decisão do STF em sentido contrário interrompe os efeitos temporais da coisa julgada (CPC, art. 505, I).",
    "origem": "real",
    "fonte": "Cebraspe · PGE/PI 2025 · Procurador do Estado Substituto · Questão 40"
  },
  {
    "id": "real-cebraspe-pgepi25-q41",
    "leiId": "cpc",
    "numero": "525",
    "ref": "CPC · Art. 525",
    "area": "Processo",
    "q": "No que concerne ao cumprimento de sentença e à ação rescisória, assinale a opção correta.",
    "alts": [
      "A interpretação diversa quanto a fatos e provas constitui erro de fato capaz de ensejar a propositura de ação rescisória.",
      "O interessado poderá apresentar a arguição de inexigibilidade do título executivo judicial amparado em norma jurídica ou interpretação jurisdicional considerada inconstitucional pelo STF, seja a decisão do STF anterior ou posterior ao trânsito em julgado da decisão exequenda, ressalvada a hipótese de preclusão.",
      "Uma vez que é procedimento próprio, a ação rescisória não possibilita a aplicação de improcedência liminar, ainda que o pedido contrarie acórdão proferido pelo STF ou pelo STJ em julgamento de recursos repetitivos.",
      "A demora na citação por informação equivocada do endereço do réu na ação rescisória não acarreta o reconhecimento de decadência, desde que a ação seja proposta dentro do prazo legal.",
      "O prazo decadencial para a propositura de ação rescisória contra título executivo judicial fundado em lei ou ato normativo considerado(a) inconstitucional pelo STF posteriormente à coisa julgada tem como termo inicial o trânsito em julgado da decisão do título rescindendo."
    ],
    "certa": 1,
    "porque": "É inexigível o título judicial fundado em norma ou interpretação declarada inconstitucional pelo STF, antes ou depois do trânsito em julgado, ressalvada a preclusão (CPC, art. 525, §§ 12 e 14).",
    "origem": "real",
    "fonte": "Cebraspe · PGE/PI 2025 · Procurador do Estado Substituto · Questão 41"
  },
  {
    "id": "real-cebraspe-pgepi25-q45",
    "leiId": "constituicao-federal",
    "numero": "60",
    "ref": "CF/88 · Art. 60",
    "area": "Constitucional",
    "q": "No que se refere às ações constitucionais, ao controle concentrado de constitucionalidade e à competência originária do STF, assinale a opção correta.",
    "alts": [
      "Na hipótese de norma regulamentadora inconstitucional, há possibilidade de impetração de mandado de injunção com o objetivo de suprir a omissão legislativa, diante da invalidade da norma.",
      "As liminares da ação direta de inconstitucionalidade têm eficácia erga omnes e efeito vinculante em relação aos demais órgãos do Poder Judiciário e à administração pública, sejam concessivas sejam denegatórias.",
      "O Poder Judiciário pode realizar controle preventivo de constitucionalidade por intermédio de mandado de segurança impetrado por parlamentar quando, no âmbito da tramitação de proposta de emenda constitucional, houver afronta a cláusula pétrea.",
      "A competência para julgar litígio que envolva colisão entre veículo da Polícia Federal e ambulância do Distrito Federal é do STF, pois se trata de causa entre União e Distrito Federal.",
      "O Conselho Federal da Ordem dos Advogados do Brasil (OAB) tem legitimidade para a propositura de arguição de descumprimento de preceito fundamental, porém deve demonstrar pertinência temática."
    ],
    "certa": 2,
    "porque": "Parlamentar pode impetrar mandado de segurança contra tramitação de PEC que afronte cláusula pétrea, vedada pelo art. 60, § 4º, da CF.",
    "origem": "real",
    "fonte": "Cebraspe · PGE/PI 2025 · Procurador do Estado Substituto · Questão 45"
  },
  {
    "id": "real-cebraspe-pgepi25-q46",
    "leiId": "juizados",
    "numero": "43",
    "ref": "Lei 9.099/1995 · Art. 43",
    "area": "Processo",
    "q": "No que concerne aos juizados especiais, assinale a opção correta.",
    "alts": [
      "O acórdão proferido pela turma recursal dos juizados especiais pode ser impugnado por recurso especial, caso viole lei federal, ou recurso extraordinário, caso viole a CF.",
      "No sistema dos juizados especiais, os embargos de declaração suspendem o prazo para a interposição dos demais recursos.",
      "A Procuradoria-Geral do Estado do Piauí goza de prazo em dobro para a interposição de recurso extraordinário contra decisão de turma recursal dos juizados especiais.",
      "Diante da ausência de comprovação do preparo de recurso nos juizados especiais, o recorrente deve ser intimado à realização do pagamento em dobro do valor.",
      "O recurso nos juizados especiais terá efeito suspensivo ope iudicis."
    ],
    "certa": 4,
    "porque": "Nos juizados especiais, o recurso tem, em regra, só efeito devolutivo; o juiz pode dar-lhe efeito suspensivo para evitar dano irreparável (Lei 9.099/1995, art. 43).",
    "origem": "real",
    "fonte": "Cebraspe · PGE/PI 2025 · Procurador do Estado Substituto · Questão 46"
  },
  {
    "id": "real-cebraspe-pgepi25-q55",
    "leiId": "constituicao-federal",
    "numero": "231",
    "ref": "CF/88 · Art. 231",
    "area": "Constitucional",
    "q": "Acerca do regime das terras tradicionalmente ocupadas por indígenas, julgue os seguintes itens. I De acordo com o art. 20 da CF, as terras indígenas demarcadas são bens da União e as demais são de propriedade dos estados federados. II As terras tradicionalmente ocupadas pelos povos indígenas destinam-se a sua posse permanente por meio de cessão administrativa, cabendo-lhes o direito de preferência em processos de concessão pública para a exploração das riquezas do solo, dos rios e dos lagos nelas existentes. III É vedada a remoção dos grupos indígenas de suas terras, salvo, ad referendum do Congresso Nacional, em caso de catástrofe ou epidemia que ponha em risco sua população, ou no interesse da soberania do país, após deliberação do Congresso Nacional, garantido, em qualquer hipótese, o retorno imediato às terras logo que cesse o risco. IV A homologação da demarcação de terras indígenas é realizada pela Fundação nacional do Índio (FUNAI) e decorre do estudo de identificação da área reivindicada por indígenas e da delimitação do território. Assinale a opção correta.",
    "alts": [
      "Nenhum item está certo.",
      "Apenas o item I está certo.",
      "Apenas o item II está certo.",
      "Apenas o item III está certo.",
      "Todos os itens estão certos."
    ],
    "certa": 3,
    "porque": "É vedada a remoção dos grupos indígenas de suas terras, salvo ad referendum do Congresso em caso de catástrofe ou epidemia (CF, art. 231, § 5º).",
    "origem": "real",
    "fonte": "Cebraspe · PGE/PI 2025 · Procurador do Estado Substituto · Questão 55"
  },
  {
    "id": "real-cebraspe-pgepi25-q57",
    "leiId": "clt",
    "numero": "73",
    "ref": "CLT · Art. 73",
    "area": "Trabalho",
    "q": "Salvo nos casos de revezamento semanal ou quinzenal, o trabalho noturno dos trabalhadores urbanos tem remuneração superior à do diurno e, para esse efeito, sua remuneração tem um acréscimo de, pelo menos,",
    "alts": [
      "50% sobre a remuneração da hora diurna, considerando-se noturno o trabalho executado entre as 20 horas de um dia e as 5 horas do dia seguinte.",
      "20% sobre a remuneração da hora diurna, considerando-se noturno o trabalho executado entre as 20 horas de um dia e as 5 horas do dia seguinte.",
      "20% sobre a remuneração da hora diurna, considerando-se noturno o trabalho executado entre as 22 horas de um dia e as 5 horas do dia seguinte.",
      "25% sobre a remuneração da hora diurna, considerando-se noturno o trabalho executado entre as 20 horas de um dia e as 5 horas do dia seguinte.",
      "25% sobre a remuneração da hora diurna, considerando-se noturno o trabalho executado entre as 22 horas de um dia e as 5 horas do dia seguinte."
    ],
    "certa": 2,
    "porque": "O trabalho noturno urbano, das 22h às 5h, tem acréscimo de pelo menos 20% sobre a hora diurna (CLT, art. 73).",
    "origem": "real",
    "fonte": "Cebraspe · PGE/PI 2025 · Procurador do Estado Substituto · Questão 57"
  },
  {
    "id": "real-cebraspe-pgepi25-q58",
    "leiId": "clt",
    "numero": "143",
    "ref": "CLT · Art. 143",
    "area": "Trabalho",
    "q": "De acordo com a CLT, é facultado ao empregado converter, no máximo,",
    "alts": [
      "1/3 do período de férias a que tiver direito em abono pecuniário, o qual deve ser requerido até 15 dias antes do término do período aquisitivo.",
      "1/3 do período de férias a que tiver direito em abono pecuniário, o qual deve ser requerido até 30 dias antes do término do período aquisitivo.",
      "2/3 do período de férias a que tiver direito em abono pecuniário, o qual deve ser requerido até 10 dias antes do término do período aquisitivo.",
      "2/3 do período de férias a que tiver direito em abono pecuniário, o qual deve ser requerido até 15 dias antes do término do período aquisitivo.",
      "2/3 do período de férias a que tiver direito em abono pecuniário, o qual deve ser requerido até 30 dias antes do término do período aquisitivo."
    ],
    "certa": 0,
    "porque": "O empregado pode converter até 1/3 das férias em abono pecuniário, requerido até 15 dias antes do fim do período aquisitivo (CLT, art. 143).",
    "origem": "real",
    "fonte": "Cebraspe · PGE/PI 2025 · Procurador do Estado Substituto · Questão 58"
  },
  {
    "id": "real-cebraspe-pgepi25-q59",
    "leiId": "clt",
    "numero": "477",
    "ref": "CLT · Art. 477",
    "area": "Trabalho",
    "q": "De acordo com o § 6.º do art. 477 da CLT, a entrega ao empregado de documentos que comprovem a comunicação da extinção contratual aos órgãos competentes e o pagamento dos valores constantes do instrumento de rescisão ou recibo de quitação deverão ser efetuados até dez dias contados a partir do término do contrato de trabalho. É correto afirmar, de acordo com as orientações jurisprudenciais do TST, que a pessoa jurídica de direito público que não observe o referido prazo para pagamento das verbas rescisórias em contrato de emprego",
    "alts": [
      "submete-se ao pagamento de multa em favor do empregado, correspondente ao valor fixado pelo juiz em sentença.",
      "não está sujeito ao pagamento de multa em favor do empregado, por expressa previsão na CLT.",
      "não está sujeito ao pagamento de multa em favor do empregado, diante das prerrogativas da fazenda pública consolidadas em entendimento sumulado do TST.",
      "submete-se ao pagamento de multa em favor do empregado, correspondente a 50% do salário do empregado.",
      "submete-se ao pagamento de multa em favor do empregado, correspondente a 100% do salário do empregado."
    ],
    "certa": 4,
    "porque": "As verbas rescisórias devem ser pagas em até 10 dias do fim do contrato; o atraso gera multa de um salário em favor do empregado (CLT, art. 477, §§ 6º e 8º).",
    "origem": "real",
    "fonte": "Cebraspe · PGE/PI 2025 · Procurador do Estado Substituto · Questão 59"
  },
  {
    "id": "real-cebraspe-pgepi25-q60",
    "leiId": "clt",
    "numero": "473",
    "ref": "CLT · Art. 473",
    "area": "Trabalho",
    "q": "No caso de falecimento de seu irmão, o empregado celetista",
    "alts": [
      "poderá deixar de comparecer ao serviço, sem prejuízo do salário, por até 5 dias consecutivos.",
      "poderá deixar de comparecer ao serviço, sem prejuízo do salário, por até 4 dias consecutivos.",
      "poderá deixar de comparecer ao serviço, sem prejuízo do salário, por até 2 dias consecutivos.",
      "não poderá deixar de prestar serviços e continuar a receber salário, por ausência de previsão legal.",
      "poderá deixar de comparecer ao serviço, sem prejuízo do salário, por até 3 dias consecutivos."
    ],
    "certa": 2,
    "porque": "Por falecimento de irmão, o empregado pode faltar até 2 dias consecutivos sem prejuízo do salário (CLT, art. 473, I).",
    "origem": "real",
    "fonte": "Cebraspe · PGE/PI 2025 · Procurador do Estado Substituto · Questão 60"
  },
  {
    "id": "real-cebraspe-pgepi25-q61",
    "leiId": "clt",
    "numero": "611-A",
    "ref": "CLT · Art. 611-A",
    "area": "Trabalho",
    "q": "No que se refere à negociação coletiva de trabalho, julgue os itens que se seguem. I No exame de convenção coletiva de trabalho, a justiça do trabalho analisará exclusivamente a conformidade dos elementos essenciais do negócio jurídico, balizando sua atuação pelo princípio da intervenção mínima na autonomia da vontade coletiva. II Quando dispuser sobre teletrabalho, a convenção coletiva de trabalho terá prevalência sobre a lei. III Constitui objeto lícito de convenção coletiva de trabalho a redução de adicional de insalubridade. Assinale a opção correta.",
    "alts": [
      "Apenas o item II está certo.",
      "Apenas o item III está certo.",
      "Apenas os itens I e II estão certos.",
      "Apenas os itens I e III estão certos.",
      "Todos os itens estão certos."
    ],
    "certa": 2,
    "porque": "A convenção coletiva prevalece sobre a lei nos temas do art. 611-A da CLT, como o teletrabalho; reduzir adicional de insalubridade é objeto ilícito (art. 611-B).",
    "origem": "real",
    "fonte": "Cebraspe · PGE/PI 2025 · Procurador do Estado Substituto · Questão 61"
  },
  {
    "id": "real-cebraspe-pgepi25-q62",
    "leiId": "clt",
    "numero": "825",
    "ref": "CLT · Art. 825",
    "area": "Trabalho",
    "q": "No procedimento ordinário do processo do trabalho, cada uma das partes somente poderá indicar até",
    "alts": [
      "cinco testemunhas para serem ouvidas e, terminada a instrução processual, poderão as partes aduzir razões finais em prazo não excedente a 10 minutos para cada uma.",
      "duas testemunhas para serem ouvidas e, terminada a instrução processual, poderão as partes aduzir razões finais em prazo não excedente a 5 minutos para cada uma.",
      "três testemunhas para serem ouvidas e, terminada a instrução processual, poderão as partes aduzir razões finais em prazo não excedente a 10 minutos para cada uma.",
      "cinco testemunhas para serem ouvidas e, terminada a instrução processual, poderão as partes aduzir razões finais em prazo não excedente a 5 minutos para cada uma.",
      "três testemunhas para serem ouvidas e, terminada a instrução processual, poderão as partes aduzir razões finais em prazo não excedente a 5 minutos para cada uma."
    ],
    "certa": 2,
    "porque": "No procedimento ordinário trabalhista, cada parte indica até três testemunhas (CLT, art. 825) e as razões finais são de até 10 minutos (art. 850).",
    "origem": "real",
    "fonte": "Cebraspe · PGE/PI 2025 · Procurador do Estado Substituto · Questão 62"
  },
  {
    "id": "real-cebraspe-pgepi25-q63",
    "leiId": "clt",
    "numero": "895",
    "ref": "CLT · Art. 895",
    "area": "Trabalho",
    "q": "Contra as decisões definitivas ou terminativas proferidas pelos tribunais regionais do trabalho (TRT) em dissídios coletivos em processos de sua competência originária",
    "alts": [
      "é cabível a interposição de recurso de revista, no prazo de 8 dias, para o TST.",
      "é cabível a interposição de agravo de instrumento, no prazo de 8 dias, para o TRT.",
      "é cabível a interposição de recurso ordinário, no prazo de 8 dias, para o TST.",
      "não é cabível a interposição de recurso, mas apenas a impetração de mandado de segurança.",
      "é cabível a interposição de agravo interno, no prazo de 8 dias, para o TRT."
    ],
    "certa": 2,
    "porque": "Das decisões dos TRT em dissídios coletivos de competência originária cabe recurso ordinário ao TST em 8 dias (CLT, art. 895, II).",
    "origem": "real",
    "fonte": "Cebraspe · PGE/PI 2025 · Procurador do Estado Substituto · Questão 63"
  },
  {
    "id": "real-cebraspe-pgepi25-q64",
    "leiId": "clt",
    "numero": "791-A",
    "ref": "CLT · Art. 791-A",
    "area": "Trabalho",
    "q": "Considerando-se o disposto na CLT e em súmula do TST, é correto afirmar que, no âmbito do processo trabalhista, ao advogado",
    "alts": [
      "serão devidos honorários de sucumbência fixados entre o mínimo de 5% e o máximo de 15% sobre o valor atualizado da causa ou sobre o valor que resultar da liquidação da sentença ou do proveito econômico obtido, aplicando-se os percentuais específicos de honorários advocatícios contemplados no CPC caso a ação seja contra a fazenda pública.",
      "serão devidos honorários de sucumbência fixados entre o mínimo de 5% e o máximo de 10% sobre o valor atualizado da causa, necessariamente, inclusive nas ações contra a fazenda pública.",
      "serão devidos honorários de sucumbência fixados entre o mínimo de 10% e o máximo de 20%, inclusive nas ações contra a fazenda pública, sobre o valor atualizado da causa ou sobre o valor que resultar da liquidação da sentença ou do proveito econômico obtido.",
      "não serão devidos honorários de sucumbência, por expressa previsão legal.",
      "serão devidos honorários de sucumbência, salvo nas ações contra a fazenda pública."
    ],
    "certa": 0,
    "porque": "Honorários de sucumbência na Justiça do Trabalho vão de 5% a 15% sobre o valor da causa, da liquidação ou do proveito econômico (CLT, art. 791-A).",
    "origem": "real",
    "fonte": "Cebraspe · PGE/PI 2025 · Procurador do Estado Substituto · Questão 64"
  },
  {
    "id": "real-cebraspe-pgepi25-q65",
    "leiId": "clt",
    "numero": "855-A",
    "ref": "CLT · Art. 855-A",
    "area": "Trabalho",
    "q": "A decisão que acolhe o incidente de desconsideração da personalidade jurídica, na fase de cognição do processo trabalhista, tem natureza",
    "alts": [
      "interlocutória, não sendo cabível recurso de imediato contra ela.",
      "definitiva, sendo cabível recurso ordinário contra ela.",
      "interlocutória, sendo cabível agravo de petição contra ela.",
      "interlocutória, sendo cabível recurso ordinário contra ela.",
      "definitiva, sendo cabível agravo interno contra ela."
    ],
    "certa": 0,
    "porque": "A decisão do incidente de desconsideração na fase de conhecimento trabalhista é interlocutória e irrecorrível de imediato (CLT, art. 855-A, § 1º, I).",
    "origem": "real",
    "fonte": "Cebraspe · PGE/PI 2025 · Procurador do Estado Substituto · Questão 65"
  },
  {
    "id": "real-cebraspe-pgepi25-q66",
    "leiId": "ctn",
    "numero": "135",
    "ref": "CTN · Art. 135",
    "area": "Tributário",
    "q": "Assinale a opção correta acerca da responsabilidade tributária.",
    "alts": [
      "A responsabilidade por infrações da legislação tributária depende da intenção do agente ou do responsável e da efetividade, natureza e extensão dos efeitos do ato, salvo disposição de lei em contrário.",
      "Uma empresa que deixe de funcionar no seu domicílio fiscal e de comunicar essa mudança aos órgãos competentes legitima o redirecionamento da execução fiscal para o sócio gerente, o que configura uma presunção juris tantum de dissolução irregular, à luz da jurisprudência do STJ.",
      "Os diretores, gerentes ou representantes de pessoas jurídicas de direito privado são pessoalmente responsáveis pelos créditos correspondentes a obrigações tributárias resultantes de atos intra vires por eles praticados.",
      "Segundo o CTN, são pessoalmente responsáveis pelos créditos correspondentes a obrigações tributárias resultantes de atos praticados dentro do escopo do contrato de trabalho, entre outros, os mandatários, prepostos e empregados.",
      "De acordo com o entendimento do STJ, o inadimplemento da obrigação tributária pela sociedade gera, por si só, a responsabilidade solidária do sócio-gerente."
    ],
    "certa": 1,
    "porque": "Deixar de funcionar no domicílio fiscal sem comunicar presume dissolução irregular e legitima redirecionar a execução ao sócio-gerente (CTN, art. 135, III).",
    "origem": "real",
    "fonte": "Cebraspe · PGE/PI 2025 · Procurador do Estado Substituto · Questão 66"
  },
  {
    "id": "real-cebraspe-pgepi25-q71",
    "leiId": "constituicao-federal",
    "numero": "155",
    "ref": "CF/88 · Art. 155",
    "area": "Tributário",
    "q": "Em relação ao ICMS, assinale a opção correta.",
    "alts": [
      "O ICMS não incide sobre o serviço dos provedores de acesso à Internet, conforme o entendimento do STJ.",
      "A lei complementar, em matéria de ICMS, é responsável tanto pela criação do referido tributo quanto pela fixação dos diversos aspectos de sua regra matriz de incidência.",
      "A majoração do ICMS ficará sempre a cargo de lei complementar.",
      "O STF entende ser inconstitucional a exigência, em convênio do CONFAZ, de expressa autorização para que haja concessão de isenção de ICMS na aquisição de veículos por pessoas com deficiência, tendo em vista que o tecido legislativo brasileiro deve, de forma ampla, garantir a igualdade de oportunidades, a acessibilidade e a não discriminação, inclusive com isenções fiscais e outros benefícios que visem compensar as dificuldades por elas enfrentadas.",
      "O diferencial de alíquotas do ICMS integra as bases de cálculo da contribuição para o PIS e a COFINS, de acordo com o entendimento jurisprudencial do STJ."
    ],
    "certa": 0,
    "porque": "O ICMS incide sobre serviços de comunicação (CF, art. 155, II), mas não sobre o serviço dos provedores de acesso à Internet, segundo o STJ.",
    "origem": "real",
    "fonte": "Cebraspe · PGE/PI 2025 · Procurador do Estado Substituto · Questão 71"
  },
  {
    "id": "real-cebraspe-pgepi25-q75",
    "leiId": "ctn",
    "numero": "130",
    "ref": "CTN · Art. 130",
    "area": "Tributário",
    "q": "Em relação à responsabilidade tributária quanto ao pagamento do IPTU, julgue os itens, de acordo com o CTN e a jurisprudência do STJ. I De acordo com a jurisprudência do STJ, os créditos tributários relativos a impostos cujo fato gerador seja a propriedade, o domínio útil ou a posse de bens imóveis sub-rogam-se na pessoa dos respectivos adquirentes, razão por que o arrematante de imóvel em leilão judicial deverá responder pelos débitos anteriores à arrematação. II De acordo com o entendimento do STJ, é válida a previsão, em edital de leilão, da responsabilidade do arrematante pelos débitos tributários que já incidiam sobre o imóvel na data de sua alienação, sendo incabível isentar o adquirente de responsabilidade pelos débitos preexistentes, especialmente porque o débito fiscal de IPTU possui natureza propter rem, isto é, a obrigação de pagar o imposto sobre a propriedade predial e territorial urbana acompanha o imóvel e não o seu proprietário. III No caso de arrematação em hasta pública, a sub-rogação ocorre sobre o respectivo preço, de modo que o comprador do imóvel em leilão judicial não é responsável por dívida tributária anterior ao arremate do bem. Assinale a opção correta.",
    "alts": [
      "Apenas o item I está certo.",
      "Apenas o item III está certo.",
      "Apenas os itens I e II estão certos.",
      "Apenas os itens II e III estão certos.",
      "Todos os itens estão certos."
    ],
    "certa": 1,
    "porque": "Créditos de impostos sobre a propriedade sub-rogam-se na pessoa do adquirente (CTN, art. 130), regra que o STJ afasta na arrematação em leilão judicial.",
    "origem": "real",
    "fonte": "Cebraspe · PGE/PI 2025 · Procurador do Estado Substituto · Questão 75"
  },
  {
    "id": "real-cebraspe-pgepi25-q85",
    "leiId": "previdencia",
    "numero": "28",
    "ref": "Lei 8.213/1991 · Art. 28",
    "area": "Previdenciário",
    "q": "A base de cálculo sobre a qual incidirá a contribuição previdenciária das diversas espécies de segurados do RGPS, normalmente formado por parcelas remuneratórias do trabalho, ou, no caso do segurado facultativo, o valor por ele declarado, observados os limites máximos e mínimos legais, corresponde à definição de",
    "alts": [
      "piso salarial da categoria.",
      "salário de benefício.",
      "renda mensal do benefício.",
      "salário-base.",
      "salário de contribuição."
    ],
    "certa": 4,
    "porque": "Salário de contribuição é a base sobre a qual incide a contribuição previdenciária, observados os limites legais (Lei 8.213/1991, art. 28).",
    "origem": "real",
    "fonte": "Cebraspe · PGE/PI 2025 · Procurador do Estado Substituto · Questão 85"
  },
  {
    "id": "real-cebraspe-pgepi25-q86",
    "leiId": "previdencia",
    "numero": "89",
    "ref": "Lei 8.213/1991 · Art. 89",
    "area": "Previdenciário",
    "q": "Julgue os seguintes itens, relativos aos planos de benefícios do RGPS. I A carência do salário-maternidade da segurada especial é de 10 contribuições mensais. II A reabilitação profissional é um serviço que poderá ser prestado tanto ao segurado quanto ao seu dependente. III O fator previdenciário incide no cálculo do salário de benefício de todos os benefícios previdenciários do RGPS. Assinale a opção correta.",
    "alts": [
      "Apenas o item II está certo.",
      "Apenas o item III está certo.",
      "Apenas os itens I e II estão certos.",
      "Apenas os itens I e III estão certos.",
      "Todos os itens estão certos."
    ],
    "certa": 0,
    "porque": "A reabilitação profissional é serviço prestado ao segurado e também ao seu dependente (Lei 8.213/1991, arts. 18, III, c, e 89).",
    "origem": "real",
    "fonte": "Cebraspe · PGE/PI 2025 · Procurador do Estado Substituto · Questão 86"
  },
  {
    "id": "real-cebraspe-pgepi25-q87",
    "leiId": "constituicao-federal",
    "numero": "40",
    "ref": "CF/88 · Art. 40",
    "area": "Previdenciário",
    "q": "Acerca das normas gerais sobre organização e funcionamento dos RPPS, assinale a opção correta.",
    "alts": [
      "Caso um aposentado pelo RPPS venha a exercer cargo temporário no mesmo ente da Federação no qual se aposentou, ele se filiará, obrigatoriamente, ao RGPS.",
      "O segurado de RPPS quando licenciado, conforme a lei do ente federativo, por mais de 12 meses, deixa de ser filiado ao regime próprio a que estava vinculado.",
      "É vedada a acumulação de mais de uma pensão por morte deixada por cônjuge ou companheiro, no âmbito do mesmo regime de previdência social, em decorrência do exercício de cargos acumuláveis previstos na CF.",
      "Os tabeliães, não remunerados pelos cofres públicos, são segurados obrigatórios do RPPS.",
      "O RPPS concederá os benefícios de aposentadoria, de pensão por morte, de salário-maternidade e por incapacidade temporária."
    ],
    "certa": 0,
    "porque": "Aposentado pelo RPPS que exerce cargo temporário no mesmo ente filia-se obrigatoriamente ao RGPS (CF, art. 40, § 13).",
    "origem": "real",
    "fonte": "Cebraspe · PGE/PI 2025 · Procurador do Estado Substituto · Questão 87"
  },
  {
    "id": "real-cebraspe-pgepi25-q89",
    "leiId": "previdencia",
    "numero": "57",
    "ref": "Lei 8.213/1991 · Art. 57",
    "area": "Previdenciário",
    "q": "Julgue os seguintes itens, no que se refere ao tempo de contribuição para fins previdenciários, conforme a legislação previdenciária e a jurisprudência do STJ. I O segurado que exerce atividades em condições especiais, quando em gozo de auxílio-doença, acidentário ou previdenciário, faz jus ao cômputo desse mesmo período como tempo de serviço especial. II O segurado que tenha provado o desempenho de serviço rurícola em período anterior à vigência da Lei n.º 8.213/1991 tem direito à expedição de certidão nesse sentido para averbação nos seus assentamentos e fará jus ao cômputo do aludido tempo rural, no respectivo órgão público empregador, para a contagem recíproca no regime estatutário com a respectiva certidão de tempo de serviço rural, independentemente do comprovante de pagamento das respectivas contribuições previdenciárias. III A sentença trabalhista homologatória de acordo, assim como a anotação na CTPS e demais documentos dela decorrentes, somente será considerada início de prova material válida quando houver nos autos elementos probatórios contemporâneos que comprovem os fatos alegados e sejam aptos a demonstrar o tempo de serviço no período que se pretende reconhecer na ação previdenciária, exceto na hipótese de caso fortuito ou força maior. Assinale a opção correta.",
    "alts": [
      "Apenas o item II está certo.",
      "Apenas o item III está certo.",
      "Apenas os itens I e II estão certos.",
      "Apenas os itens I e III estão certos.",
      "Todos os itens estão certos."
    ],
    "certa": 3,
    "porque": "O período em auxílio por incapacidade do segurado exposto a agentes nocivos conta como tempo especial (Lei 8.213/1991, art. 57).",
    "origem": "real",
    "fonte": "Cebraspe · PGE/PI 2025 · Procurador do Estado Substituto · Questão 89"
  },
  {
    "id": "real-cebraspe-pgepi25-q90",
    "leiId": "previdencia",
    "numero": "11",
    "ref": "Lei 8.213/1991 · Art. 11",
    "area": "Previdenciário",
    "q": "Com base na legislação que rege o acidente do trabalho, assinale a opção correta.",
    "alts": [
      "Os períodos destinados a refeição ou descanso estão excluídos do exercício do trabalho para fins de caracterização de acidente laboral.",
      "Em caso de morte em decorrência de acidente do trabalho, as prestações do respectivo benefício acidentário (pensão por morte acidentária) são imprescritíveis.",
      "O pescador artesanal, enquadrado como segurado especial, faz jus aos benefícios pagos por acidente de trabalho.",
      "O rol de doenças profissionais e do trabalho elaborado pelo Ministério do Trabalho e da Previdência Social para caracterizar acidente de trabalho é taxativo.",
      "Em caso de acidente laboral, o empregado doméstico e o segurado individual não prestador de serviços fazem jus à prestação acidentária."
    ],
    "certa": 2,
    "porque": "O pescador artesanal é segurado especial (Lei 8.213/1991, art. 11, VII) e faz jus aos benefícios por acidente de trabalho.",
    "origem": "real",
    "fonte": "Cebraspe · PGE/PI 2025 · Procurador do Estado Substituto · Questão 90"
  },
  {
    "id": "real-cebraspe-pgees25-q2",
    "leiId": "constituicao-federal",
    "numero": "25",
    "ref": "CF/88 · Art. 25",
    "area": "Constitucional",
    "q": "Assinale a opção correta em relação ao poder constituinte.",
    "alts": [
      "As limitações ao poder constituinte de reforma devem estar expressas no texto constitucional e podem ser procedimentais, circunstanciais ou materiais.",
      "O princípio da anterioridade tributária, em que pese seja considerado uma limitação do poder de tributar do Estado, não pode ser entendido como garantia individual, de sorte que não é considerado cláusula pétrea.",
      "De acordo com o posicionamento do STF, há possibilidade de declaração de inconstitucionalidade de norma oriunda do poder constituinte originário caso haja violação aos princípios constitucionais norteadores.",
      "Entre as limitações do poder constituinte derivado decorrente, está o princípio da simetria, de sorte que a irresponsabilidade penal relativa prevista na Constituição Federal de 1988 para o presidente da República deve ser estendida aos governadores de estado pelas constituições estaduais.",
      "De acordo com o posicionamento do STF, o poder constituinte estadual pode estabelecer a adoção de medida provisória por estado-membro."
    ],
    "certa": 4,
    "porque": "O poder constituinte estadual pode prever medida provisória do governador, por simetria com o modelo federal (CF, art. 25, § 2º).",
    "origem": "real",
    "fonte": "Cebraspe · PGE/ES 2025 · Procurador do Estado de 1ª Categoria · Questão 2"
  },
  {
    "id": "real-cebraspe-pgees25-q3",
    "leiId": "constituicao-federal",
    "numero": "225",
    "ref": "CF/88 · Art. 225",
    "area": "Constitucional",
    "q": "Considerando a jurisprudência do STF em relação à proibição do retrocesso (efeito cliquet) dos direitos fundamentais, assinale a opção correta.",
    "alts": [
      "Emenda constitucional estadual que dispensa a obrigatoriedade de plebiscito para eventual proposta de privatização de empresas estatais viola o princípio da proibição do retrocesso social.",
      "A exclusão da participação popular na composição dos órgãos ambientais frustra a opção constitucional pela presença da sociedade civil na formulação de políticas públicas ambientais, contrariando a vedação do retrocesso.",
      "A emenda constitucional que estabeleceu o piso progressivo para o investimento em ações e serviços públicos de saúde, determinando que o custeio com a parcela da União oriunda da participação no resultado ou na compensação financeira pela exploração de petróleo e gás natural seja computado para os fins do limite mínimo a ser investido na área, viola a proibição do retrocesso.",
      "As normas referentes ao trabalho intermitente são incompatíveis com as normas constitucionais, haja vista a violação de vedação ao retrocesso social.",
      "Norma estadual que deixa de exigir uso autorizado no país de origem para a admissão, no território estadual, da distribuição e da comercialização de produtos agrotóxicos e biocidas resultantes de importação é inconstitucional, haja vista o princípio da proibição do retrocesso."
    ],
    "certa": 1,
    "porque": "Excluir a participação popular dos órgãos ambientais viola a vedação do retrocesso e o dever de defender o meio ambiente (CF, art. 225).",
    "origem": "real",
    "fonte": "Cebraspe · PGE/ES 2025 · Procurador do Estado de 1ª Categoria · Questão 3"
  },
  {
    "id": "real-cebraspe-pgees25-q5",
    "leiId": "constituicao-federal",
    "numero": "12",
    "ref": "CF/88 · Art. 12",
    "area": "Constitucional",
    "q": "José nasceu em fevereiro de 2000, em Brasília, quando seus pais, ambos estrangeiros, estavam no Brasil a trabalho. O pai trabalhava em uma empresa multinacional e a mãe, em escola particular, como professora. Tendo morado no Chile entre 2016 e 2021, também em virtude do trabalho do pai, José requereu, em 2021, a nacionalidade chilena. Em 2023, retornou ao Brasil, onde vive até hoje. Nessa situação hipotética, no que se refere à sua elegibilidade no Brasil, José",
    "alts": [
      "tem idade para ser eleito governador de estado, cargo para o qual não se exige a condição de brasileiro nato.",
      "tem idade para ser eleito senador da República, mas não poderá exercer a Presidência do Senado Federal, pois não é brasileiro nato.",
      "tem idade para ser eleito deputado estadual, mas não poderá exercer a presidência da assembleia legislativa, pois não é brasileiro nato.",
      "tem idade para candidatar-se a deputado federal e, caso eleito, como é brasileiro nato, poderá exercer a Presidência da Câmara dos Deputados.",
      "não pode candidatar-se a nenhum cargo eletivo, uma vez que não é brasileiro nato, tampouco adquiriu a nacionalidade brasileira."
    ],
    "certa": 3,
    "porque": "Quem nasce no Brasil de pais estrangeiros não a serviço do país de origem é brasileiro nato (CF, art. 12, I, a) e pode presidir a Câmara.",
    "origem": "real",
    "fonte": "Cebraspe · PGE/ES 2025 · Procurador do Estado de 1ª Categoria · Questão 5"
  },
  {
    "id": "real-cebraspe-pgees25-q6",
    "leiId": "constituicao-federal",
    "numero": "27",
    "ref": "CF/88 · Art. 27",
    "area": "Constitucional",
    "q": "Assinale a opção correta em relação à organização político-administrativa da União, dos estados, do Distrito Federal e dos municípios.",
    "alts": [
      "Segundo o STF, é obrigatória a reprodução, na Constituição estadual, dos princípios constitucionais sensíveis.",
      "A Constituição estadual pode estabelecer eleição avulsa para o cargo de vice-governador, na hipótese de vacância apenas do cargo de governador ou de vice-governador.",
      "A Constituição do estado pode estabelecer ampliação do rol de autoridades sujeitas à fiscalização do Poder Legislativo, haja vista a auto-organização do estado.",
      "É compatível com o texto constitucional, ante a garantia do acesso à justiça, previsão legal que permita que estados e o Distrito Federal sejam demandados fora de seus respectivos limites territoriais.",
      "A previsão do número de deputados estaduais é considerada um princípio estabelecido, pois a própria Constituição Federal de 1988 estabelece o número de deputados estaduais com base no número de deputados federais."
    ],
    "certa": 4,
    "porque": "O número de deputados estaduais é fixado pela própria CF a partir do número de deputados federais (CF, art. 27).",
    "origem": "real",
    "fonte": "Cebraspe · PGE/ES 2025 · Procurador do Estado de 1ª Categoria · Questão 6"
  },
  {
    "id": "real-cebraspe-pgees25-q7",
    "leiId": "constituicao-federal",
    "numero": "37",
    "ref": "CF/88 · Art. 37",
    "area": "Previdenciário",
    "q": "À luz da Reforma da Previdência promovida pela Emenda Constitucional (EC) n.º 103/2019 e das disposições constitucionais relativas aos servidores públicos, assinale a opção correta.",
    "alts": [
      "É vedada a adoção de requisitos ou critérios diferenciados para a concessão de benefícios em regime próprio de previdência social, exceto para os ocupantes de cargo de professor, desde que comprovem tempo de efetivo exercício das funções de magistério na educação infantil e no ensino fundamental, médio ou superior.",
      "A aposentadoria concedida com a utilização de tempo de contribuição decorrente de emprego público, mesmo do Regime Geral de Previdência Social, acarretará o rompimento do vínculo que gerou o referido tempo de contribuição.",
      "O regime próprio de previdência social dos servidores titulares de cargos efetivos e dos detentores de cargo em comissão terá caráter contributivo e solidário, mediante contribuição do respectivo ente federativo, de servidores ativos, de aposentados e de pensionistas, observados critérios que preservem o equilíbrio financeiro e atuarial.",
      "Dada a possibilidade de haver mais de um regime de contratação dos servidores efetivos, é possível a existência de mais de um regime próprio de previdência social e de mais de um órgão ou entidade gestora desse regime em cada ente federativo.",
      "O servidor abrangido por regime próprio de previdência social somente poderá requerer aposentadoria no âmbito da União, dos estados, do Distrito Federal e dos municípios aos 62 anos de idade, se mulher, e aos 65 anos de idade, se homem, observado o tempo de contribuição, salvo regra de transição."
    ],
    "certa": 1,
    "porque": "A aposentadoria concedida com tempo de contribuição de emprego público rompe o vínculo que gerou esse tempo (CF, art. 37, § 14).",
    "origem": "real",
    "fonte": "Cebraspe · PGE/ES 2025 · Procurador do Estado de 1ª Categoria · Questão 7"
  },
  {
    "id": "real-cebraspe-pgees25-q9",
    "leiId": "constituicao-federal",
    "numero": "132",
    "ref": "CF/88 · Art. 132",
    "area": "Constitucional",
    "q": "Assinale a opção correta em relação à advocacia pública.",
    "alts": [
      "A atuação de órgãos da advocacia pública em prol de empresas públicas e sociedades de economia mista, além de descaracterizar o perfil constitucional atribuído às procuradorias dos estados, implicaria favorecimento indevido a entidades que não gozam do regime jurídico de fazenda pública, em afronta ao princípio constitucional da isonomia.",
      "O STF sedimentou o entendimento no sentido da inconstitucionalidade da percepção dos honorários sucumbenciais pelos membros da advocacia pública, os quais ostentam nítida natureza remuneratória pelos exitosos serviços prestados, razão por que é incompatível com a remuneração por intermédio de subsídio.",
      "O modelo constitucional da atividade de representação judicial e consultoria jurídica dos estados exige a unicidade orgânica da advocacia pública estadual, sendo possível, entretanto, a criação de órgãos jurídicos paralelos para o desempenho das mesmas atribuições no âmbito da administração pública direta ou indireta.",
      "À advocacia pública são asseguradas autonomia funcional e administrativa e a iniciativa de sua proposta orçamentária dentro dos limites estabelecidos na lei de diretrizes orçamentárias.",
      "Há posicionamento pacificado no âmbito do STF no sentido da não obrigatoriedade de o advogado público estar filiado à Ordem dos Advogados do Brasil."
    ],
    "certa": 0,
    "porque": "Aos procuradores dos estados cabe a representação judicial e a consultoria do ente federado (CF, art. 132), não de empresas estatais com regime diverso.",
    "origem": "real",
    "fonte": "Cebraspe · PGE/ES 2025 · Procurador do Estado de 1ª Categoria · Questão 9"
  },
  {
    "id": "real-cebraspe-pgees25-q10",
    "leiId": "constituicao-federal",
    "numero": "102",
    "ref": "CF/88 · Art. 102",
    "area": "Constitucional",
    "q": "Em conformidade com a jurisprudência do STF, é cabível ação direta de inconstitucionalidade para impugnar",
    "alts": [
      "previsão oriunda do poder constituinte originário que seja incompatível com cláusula pétrea e os princípios fundamentais.",
      "decreto autônomo editado pelo presidente da República.",
      "resolução do TSE que interpreta a lei eleitoral.",
      "lei revogada, desde que remanesçam efeitos concretos.",
      "a Lei n.º 5.260/1967 — Lei de Imprensa —, haja vista sua total incompatibilidade com as liberdades de manifestação do pensamento, de informação e de expressão previstas na Constituição Federal de 1988."
    ],
    "certa": 1,
    "porque": "Cabe ADI contra decreto autônomo do presidente da República, ato normativo primário (CF, arts. 84, VI, e 102, I, a).",
    "origem": "real",
    "fonte": "Cebraspe · PGE/ES 2025 · Procurador do Estado de 1ª Categoria · Questão 10"
  },
  {
    "id": "real-cebraspe-pgees25-q14",
    "leiId": "licitacoes",
    "numero": "86",
    "ref": "Lei 14.133/2021 · Art. 86",
    "area": "Administrativo",
    "q": "O estado X realizou procedimento licitatório por meio de sistema de registro de preços para contratação de prestação de serviços gráficos. Após as fases da licitação, que ocorreram regularmente, lavrou-se a ata de registro de preços, na qual constavam o objeto, os preços, os fornecedores, os órgãos participantes e as condições previstas. Durante a vigência da ata de registro de preços, o órgão gerenciador foi consultado por outro órgão, na condição de não participante, sobre a possibilidade de aderir à ata de registro de preços no quantitativo de 100% dos itens do instrumento convocatório. Ao verificar a solicitação, o estado X informou o órgão solicitante da impossibilidade da pretensão, com base na Lei n.º 14.133/2021. Nessa situação hipotética, a informação do estado X ao órgão solicitante fundamenta-se em dispositivo legal segundo o qual",
    "alts": [
      "órgão não participante da ata de registro de preços poderá aderir às aquisições ou contratações adicionais da ata desde que haja prévia consulta e aceitação do órgão gerenciador, sendo prescindível a aceitação do fornecedor.",
      "as aquisições ou contratações adicionais para órgão na condição de não participante não poderão exceder a 85% dos quantitativos dos itens do instrumento convocatório registrados na ata de registro de preços para o órgão gerenciador ou para os órgãos participantes.",
      "as aquisições ou contratações adicionais não poderão exceder, por órgão ou entidade na condição de não participante, a 50% dos quantitativos dos itens do instrumento convocatório registrados na ata de registro de preços para o órgão gerenciador e para os órgãos participantes.",
      "as aquisições ou contratações adicionais não poderão exceder, por órgão ou entidade na condição de não participante, a 75% dos quantitativos dos itens do instrumento convocatório registrados na ata de registro de preços para o órgão gerenciador e para os órgãos participantes.",
      "órgão não participante da ata de registro de preços está impedido de aderir às aquisições ou contratações adicionais da ata."
    ],
    "certa": 2,
    "porque": "O órgão não participante só pode aderir à ata de registro de preços até 50% dos quantitativos registrados (Lei 14.133/2021, art. 86, § 4º).",
    "origem": "real",
    "fonte": "Cebraspe · PGE/ES 2025 · Procurador do Estado de 1ª Categoria · Questão 14"
  },
  {
    "id": "real-cebraspe-pgees25-q15",
    "leiId": "processo-adm",
    "numero": "58",
    "ref": "Lei 9.784/1999 · Art. 58",
    "area": "Administrativo",
    "q": "De acordo com a Lei federal n.º 9.784/1999, no processo administrativo, os legitimados para interpor recurso incluem",
    "alts": [
      "partidos políticos com representação no Congresso Nacional ou deputados com mandato vigente.",
      "qualquer cidadão ou associação, independentemente dos direitos ou interesses envolvidos.",
      "qualquer cidadão ou associação, no que diz respeito a direitos ou interesses difusos.",
      "organizações ou associações representativas, no tocante a direitos e interesses individuais.",
      "aqueles cujos direitos ou interesses forem indiretamente afetados pela decisão recorrida, desde que parte do processo."
    ],
    "certa": 2,
    "porque": "Qualquer cidadão ou associação pode recorrer no processo administrativo em defesa de direitos ou interesses difusos (Lei 9.784/1999, art. 58, IV).",
    "origem": "real",
    "fonte": "Cebraspe · PGE/ES 2025 · Procurador do Estado de 1ª Categoria · Questão 15"
  },
  {
    "id": "real-cebraspe-pgees25-q16",
    "leiId": "licitacoes",
    "numero": "74",
    "ref": "Lei 14.133/2021 · Art. 74",
    "area": "Administrativo",
    "q": "O estado Y anunciou a realização do maior evento de ano novo que já ocorreu na capital, tendo prometido a presença de artistas de renome, o que gerou grande expectativa na população. Assim, internamente, a secretaria de estado responsável iniciou o procedimento de contratação. Durante os estudos, verificou que a Banda XYZ, além de conhecida por todos da cidade, recebera o reconhecimento da crítica especializada, que lhe concedera prêmio em festival internacional, motivo por que decidiu contratar seu empresário exclusivo por meio de contratação direta por inexigibilidade de licitação. Entretanto, quando da solicitação dos documentos para a efetivação da contratação, verificou-se que o contrato do empresário exclusivo com a Banda XYZ era para representação restrita ao evento de ano novo. Ao ser consultada sobre a questão, a assessoria jurídica manifestou-se pela impossibilidade da celebração do contrato. Nessa situação hipotética, a conduta da assessoria jurídica é considerada",
    "alts": [
      "incorreta, pois o contrato com representação restrita a evento não afasta a possibilidade de contratação direta por inexigibilidade de licitação em caso de profissional do setor artístico consagrado pela crítica especializada ou pela opinião pública.",
      "correta, pois a contratação direta de profissional de setor artístico deve ser realizada diretamente com a pessoa física ou jurídica, não havendo possibilidade de ser intermediada por empresário.",
      "correta, pois o contrato com representação restrita a evento ou local específico afasta a possibilidade de contratação direta por inexigibilidade de licitação, independentemente da consagração do profissional do setor artístico pela crítica especializada ou pela opinião pública.",
      "incorreta, pois apenas a restrição de cidade específica afasta a possibilidade de contratação direta por inexigibilidade de contratação em caso de profissional do setor artístico consagrado pela crítica especializada ou pela opinião pública.",
      "incorreta, pois, para a contratação direta de profissional de setor artístico por inexigibilidade de licitação, basta a comprovação da consagração artística pela crítica especializada e pela opinião pública, conforme prevê a Lei n.º 14.133/2021."
    ],
    "certa": 2,
    "porque": "A inexigibilidade para artista consagrado exige empresário exclusivo com representação permanente, não restrita a evento ou local (Lei 14.133/2021, art. 74, II).",
    "origem": "real",
    "fonte": "Cebraspe · PGE/ES 2025 · Procurador do Estado de 1ª Categoria · Questão 16"
  },
  {
    "id": "real-cebraspe-pgees25-q22",
    "leiId": "improbidade",
    "numero": "9",
    "ref": "Lei 8.429/1992 · Art. 9º",
    "area": "Administrativo",
    "q": "Considera-se ato de improbidade administrativa",
    "alts": [
      "causar lesão ao erário em decorrência de qualquer ação ou omissão, dolosa ou culposa, que enseje perda patrimonial, desvio, apropriação, malbaratamento ou dilapidação dos bens ou haveres da administração pública direta e indireta.",
      "receber vantagem patrimonial indevida em razão do exercício de cargo, de mandato, de função, de emprego ou de atividade, independentemente de culpa ou dolo.",
      "perceber vantagem econômica para intermediar a liberação ou aplicação de verba pública de qualquer natureza, salvo mediante a prática de ato culposo.",
      "negar publicidade aos atos oficiais em razão de sua prescindibilidade para a segurança da sociedade e do Estado ou de outras hipóteses instituídas em lei.",
      "atentar contra os princípios da administração pública em virtude de ação ou omissão, dolosa ou culposa, que viole os deveres de honestidade, imparcialidade, legalidade e lealdade às instituições."
    ],
    "certa": 2,
    "porque": "Perceber vantagem econômica para intermediar liberação de verba pública é improbidade por enriquecimento ilícito, que exige dolo (Lei 8.429/1992, art. 9º).",
    "origem": "real",
    "fonte": "Cebraspe · PGE/ES 2025 · Procurador do Estado de 1ª Categoria · Questão 22"
  },
  {
    "id": "real-cebraspe-pgees25-q25",
    "leiId": "ctn",
    "numero": "198",
    "ref": "CTN · Art. 198",
    "area": "Tributário",
    "q": "A respeito da fiscalização tributária, assinale a opção correta.",
    "alts": [
      "É permitido à fazenda pública divulgar informações relativas a representações fiscais para fins penais dos contribuintes.",
      "É vedado o compartilhamento da íntegra do procedimento de fiscalização da Receita Federal do Brasil com o Ministério Público, sem autorização judicial.",
      "O CTN dispensa a autoridade administrativa de realizar a lavratura de termo no início do procedimento fiscal.",
      "A imunidade ou isenção impede as pessoas físicas ou jurídicas de serem fiscalizadas em relação aos tributos abrangidos por tais condições.",
      "É vedado o fornecimento, pelos bancos, sem autorização judicial, de informações sobre a movimentação financeira do contribuinte ao fisco."
    ],
    "certa": 0,
    "porque": "O sigilo fiscal não impede divulgar representações fiscais para fins penais (CTN, art. 198, § 3º, I).",
    "origem": "real",
    "fonte": "Cebraspe · PGE/ES 2025 · Procurador do Estado de 1ª Categoria · Questão 25"
  },
  {
    "id": "real-cebraspe-pgees25-q28",
    "leiId": "ctn",
    "numero": "138",
    "ref": "CTN · Art. 138",
    "area": "Tributário",
    "q": "Assinale a opção correta no que se refere à denúncia espontânea.",
    "alts": [
      "O depósito judicial do valor integral do tributo devido com os respectivos juros caracteriza denúncia espontânea.",
      "O benefício da denúncia espontânea não se aplica aos tributos sujeitos a lançamento por homologação declarados, mas recolhidos em atraso.",
      "A denúncia espontânea exclui a multa e os juros de mora incidentes sobre o tributo em atraso.",
      "A confissão e o pagamento do tributo e consectários legais, ainda que efetuados após o início do procedimento de fiscalização, configuram denúncia espontânea.",
      "O parcelamento do tributo equivale à denúncia espontânea, pois constitui confissão de dívida que será seguida de seu pagamento."
    ],
    "certa": 1,
    "porque": "A denúncia espontânea exclui a responsabilidade por infração (CTN, art. 138), mas não vale para tributo declarado e pago em atraso.",
    "origem": "real",
    "fonte": "Cebraspe · PGE/ES 2025 · Procurador do Estado de 1ª Categoria · Questão 28"
  },
  {
    "id": "real-cebraspe-pgees25-q32",
    "leiId": "ctn",
    "numero": "156",
    "ref": "CTN · Art. 156",
    "area": "Tributário",
    "q": "No que diz respeito às hipóteses de suspensão da exigibilidade, extinção e exclusão do crédito tributário, assinale a opção correta.",
    "alts": [
      "A fiança bancária equipara-se ao depósito integral para fins de suspensão da exigibilidade do crédito tributário.",
      "A remissão é hipótese de extinção do crédito tributário.",
      "A anistia é hipótese de suspensão da exigibilidade do crédito tributário.",
      "A dação em pagamento de bens móveis é hipótese de extinção do crédito tributário.",
      "A moratória é hipótese de extinção do crédito tributário."
    ],
    "certa": 1,
    "porque": "A remissão é hipótese de extinção do crédito tributário (CTN, art. 156, IV).",
    "origem": "real",
    "fonte": "Cebraspe · PGE/ES 2025 · Procurador do Estado de 1ª Categoria · Questão 32"
  },
  {
    "id": "real-cebraspe-pgees25-q36",
    "leiId": "constituicao-federal",
    "numero": "165",
    "ref": "CF/88 · Art. 165",
    "area": "Constitucional",
    "q": "De acordo com a Constituição Federal de 1988, o plano plurianual (PPA) deve estabelecer, entre outras disposições,",
    "alts": [
      "o orçamento de investimento das empresas em que a União, direta ou indiretamente, detenha a maioria do capital social com direito a voto.",
      "demonstrativo regionalizado do efeito, sobre as receitas e despesas, decorrente de isenções, anistias, remissões, subsídios e benefícios de natureza financeira, tributária e creditícia.",
      "as alterações na legislação tributária.",
      "a política de aplicação das agências financeiras oficiais de fomento.",
      "as diretrizes, os objetivos e as metas da administração pública federal para as despesas de capital e outras delas decorrentes."
    ],
    "certa": 4,
    "porque": "O PPA estabelece diretrizes, objetivos e metas para despesas de capital e outras delas decorrentes (CF, art. 165, § 1º).",
    "origem": "real",
    "fonte": "Cebraspe · PGE/ES 2025 · Procurador do Estado de 1ª Categoria · Questão 36"
  },
  {
    "id": "real-cebraspe-pgees25-q41",
    "leiId": "constituicao-federal",
    "numero": "166",
    "ref": "CF/88 · Art. 166",
    "area": "Constitucional",
    "q": "Assinale a opção correta, considerando as disposições constitucionais referentes às emendas individuais ao projeto de lei orçamentária.",
    "alts": [
      "As referidas emendas serão aprovadas de acordo com o limite percentual constitucionalmente previsto incidente sobre a receita corrente líquida do exercício a que se refere a lei orçamentária.",
      "A metade do limite percentual de aprovação dessas emendas deverá ser destinada a ações e serviços públicos de educação e saúde.",
      "Observados os limites constitucionais, é obrigatória a execução orçamentária e financeira das programações oriundas dessas emendas.",
      "A aprovação das emendas propostas por senadores e deputados respeitará limite igual e equânime da receita corrente líquida do exercício anterior ao do encaminhamento do projeto.",
      "A transferência obrigatória da União para a execução de sua programação orçamentária dependerá da adimplência do respectivo ente federativo destinatário."
    ],
    "certa": 2,
    "porque": "Observados os limites constitucionais, é obrigatória a execução das emendas individuais ao orçamento (CF, art. 166, § 11).",
    "origem": "real",
    "fonte": "Cebraspe · PGE/ES 2025 · Procurador do Estado de 1ª Categoria · Questão 41"
  },
  {
    "id": "real-cebraspe-pgees25-q47",
    "leiId": "previdencia",
    "numero": "28",
    "ref": "Lei 8.213/1991 · Art. 28",
    "area": "Previdenciário",
    "q": "A contribuição do segurado empregado destinada ao custeio da previdência social incidirá",
    "alts": [
      "sobre todas as parcelas remuneratórias, incluindo-se FGTS, abono de férias e licença-prêmio indenizada.",
      "apenas sobre o salário, as férias, o décimo terceiro salário, o aviso prévio e os adicionais de periculosidade e insalubridade.",
      "sobre o salário e outras parcelas remuneratórias, como horas extras, décimo terceiro salário e adicionais de periculosidade e insalubridade.",
      "apenas sobre as parcelas indenizatórias.",
      "apenas sobre o salário recebido do empregador."
    ],
    "certa": 2,
    "porque": "A contribuição do empregado incide sobre o salário de contribuição, que inclui horas extras, 13º e adicionais (Lei 8.213/1991, art. 28, I).",
    "origem": "real",
    "fonte": "Cebraspe · PGE/ES 2025 · Procurador do Estado de 1ª Categoria · Questão 47"
  },
  {
    "id": "real-cebraspe-pgees25-q48",
    "leiId": "previdencia",
    "numero": "108",
    "ref": "Lei 8.213/1991 · Art. 108",
    "area": "Previdenciário",
    "q": "Roberto, segurado empregado, faleceu, e seu pai, dada a ausência de outros dependentes preferenciais, formalizou pedido de justificação administrativa ao INSS com o objetivo de produzir prova testemunhal e documental de sua dependência econômica em relação a Roberto. Nessa situação hipotética, o pedido de justificação administrativa",
    "alts": [
      "é admissível apenas para a produção da prova documental, devendo a testemunhal ser produzida por justificação judicial.",
      "é admissível, visto que constitui procedimento com o objetivo de suprir a falta ou a insuficiência de documento ou para produzir prova de fato ou circunstância de interesse dos beneficiários perante a previdência social, admitindo-se que nele se produza tanto prova testemunhal quanto documental.",
      "é inadmissível, pois a dependência econômica somente poderá ser reconhecida e declarada mediante processo judicial, assegurado o direito ao contraditório e à ampla defesa ao INSS.",
      "é inadmissível, visto que consiste em procedimento previsto exclusivamente para a defesa de direitos do próprio segurado.",
      "é inadmissível, visto que se destina exclusivamente à comprovação do tempo de contribuição do segurado."
    ],
    "certa": 1,
    "porque": "A justificação administrativa supre falta de documento e produz prova de fato de interesse do beneficiário (Lei 8.213/1991, art. 108).",
    "origem": "real",
    "fonte": "Cebraspe · PGE/ES 2025 · Procurador do Estado de 1ª Categoria · Questão 48"
  },
  {
    "id": "real-cebraspe-pgees25-q49",
    "leiId": "previdencia",
    "numero": "77",
    "ref": "Lei 8.213/1991 · Art. 77",
    "area": "Previdenciário",
    "q": "Manoel, viúvo, aposentado pelo INSS, faleceu, recentemente, aos 75 anos de idade. À época de seu falecimento, vivia, havia 2 anos, em união estável, com Glória, de 25 anos de idade, e com o filho de ambos, Pedro, que atualmente está com um ano de idade. Manoel deixou órfã também uma filha, Roberta, hoje com vinte anos de idade, fruto de outro relacionamento. Com base nesse caso hipotético, assinale a opção correta no que se refere à pensão decorrente da morte de Manoel.",
    "alts": [
      "Apenas Pedro e Roberta têm direito ao benefício e irão recebê-lo até completarem 21 anos de idade, com valor correspondente a 100% do valor da aposentadoria recebida em vida por Manoel, a ser rateado entre os dois, em partes iguais.",
      "Têm direito ao benefício Pedro e Roberta, que irão recebê-lo até os 21 anos de idade, e também Glória, que irá recebê-lo de forma vitalícia; o valor do benefício corresponderá a 100% do valor da aposentadoria recebida em vida por Manoel e será rateado entre os três em partes iguais.",
      "Têm direito ao benefício Pedro e Roberta, que irão recebê-lo até os 21 anos de idade, e também Glória, que irá recebê-lo por um período de seis anos; o valor do benefício corresponderá a 80% do valor da aposentadoria recebida em vida por Manoel e será rateado entre os três, em partes iguais.",
      "Têm direito ao benefício Pedro e Roberta, que irão recebê-lo até os 21 anos de idade, e também Glória, que irá recebê-lo de forma vitalícia; o valor do benefício corresponderá a 100% do valor da aposentadoria recebida por Manoel, e será rateado entre os três dependentes, sendo 50% para Glória, e os outros 50% rateados entre Pedro e Roberta, em partes iguais.",
      "Apenas Pedro tem direito ao benefício e irá recebê-lo até os 21 anos de idade, com valor correspondente a 100% do valor da aposentadoria recebida em vida por Manoel."
    ],
    "certa": 2,
    "porque": "A pensão por morte é rateada entre dependentes e, para cônjuge ou companheiro, dura conforme a idade na data do óbito (Lei 8.213/1991, art. 77, § 2º, V).",
    "origem": "real",
    "fonte": "Cebraspe · PGE/ES 2025 · Procurador do Estado de 1ª Categoria · Questão 49"
  },
  {
    "id": "real-cebraspe-pgees25-q50",
    "leiId": "previdencia",
    "numero": "26",
    "ref": "Lei 8.213/1991 · Art. 26",
    "area": "Previdenciário",
    "q": "Raimundo, que nunca havia contribuído para o RGPS, assinou seu primeiro contrato de trabalho com uma empresa que atua na área de prestação de serviços elétricos de alta tensão. No décimo dia de trabalho, quando se deslocava em sua motocicleta entre a sede de sua empregadora e o local onde executaria as suas tarefas, Raimundo sofreu um grave acidente, que provocou a sua incapacidade para o trabalho. Considerando a situação hipotética apresentada e o que dispõe o Regulamento da Previdência Social, assinale a opção correta.",
    "alts": [
      "Raimundo terá direito apenas ao benefício do auxílio acidente, que independe de tempo de carência.",
      "Se a perícia constatar que a incapacidade de Raimundo para o trabalho é permanente, ele terá direito ao benefício da aposentadoria por incapacidade permanente; entretanto, se comprovada sua incapacidade temporária, Raimundo não terá direito ao auxílio por incapacidade temporária, pois não cumpriu o tempo de carência exigido para esse tipo de benefício.",
      "Em razão do acidente, Raimundo terá direito ao benefício do auxílio por incapacidade temporária ou da aposentadoria por incapacidade permanente, conforme o caso, e ambos os benefícios independem do cumprimento de tempo de carência.",
      "Se a perícia constatar que a incapacidade de Raimundo para o trabalho é temporária, ele terá direito ao benefício do auxílio por incapacidade temporária; entretanto, se comprovada sua incapacidade permanente, Raimundo não terá direito à aposentadoria por incapacidade permanente, pois não cumpriu o tempo de carência exigido para esse tipo de benefício.",
      "É indevida a concessão de qualquer benefício previdenciário a Raimundo, visto que ele não cumpriu o tempo de carência exigido para a concessão de qualquer benefício."
    ],
    "certa": 2,
    "porque": "Auxílio por incapacidade temporária e aposentadoria por incapacidade permanente por acidente de qualquer natureza independem de carência (Lei 8.213/1991, art. 26, II).",
    "origem": "real",
    "fonte": "Cebraspe · PGE/ES 2025 · Procurador do Estado de 1ª Categoria · Questão 50"
  },
  {
    "id": "real-cebraspe-pgees25-q51",
    "leiId": "constituicao-federal",
    "numero": "201",
    "ref": "CF/88 · Art. 201",
    "area": "Previdenciário",
    "q": "Pedro atuou como empresário por um período de 20 anos e, durante todo esse tempo, manteve um plano de previdência privada. No ano de 2012, Pedro ingressou no serviço público como titular de cargo efetivo, momento em que passou a contribuir apenas para o RPPS. Recentemente Pedro completou 65 anos de idade e pretende aposentar-se. Nessa situação hipotética, a contagem recíproca do tempo de contribuição ao plano de previdência privada e ao RPPS",
    "alts": [
      "é, em regra, inadmissível, podendo, porém, ocorrer desde que a responsabilidade pela concessão e pelo pagamento do benefício recaia sobre o plano de previdência que recebeu por mais tempo a contribuição do segurado, garantida a compensação financeira entre ambos.",
      "é inadmissível, de acordo com dispositivo constitucional.",
      "é admissível, sendo os benefícios de ambos os planos concedidos na proporção do tempo de contribuição firmado pelo segurado para cada um deles.",
      "é admissível, sendo do RPPS a responsabilidade pelo pagamento do benefício, mas os valores devidos a título de benefício serão arrecadados entre os dois planos, na proporção do tempo de contribuição firmado pelo segurado para cada um deles.",
      "é admissível desde que haja reciprocidade entre os respectivos planos e possibilidade de compensação financeira entre eles."
    ],
    "certa": 1,
    "porque": "A contagem recíproca vale entre RGPS e RPPS, não para tempo de previdência privada (CF, art. 201, § 9º).",
    "origem": "real",
    "fonte": "Cebraspe · PGE/ES 2025 · Procurador do Estado de 1ª Categoria · Questão 51"
  },
  {
    "id": "real-cebraspe-pgees25-q58",
    "leiId": "codigo-civil",
    "numero": "1699",
    "ref": "Código Civil · Art. 1.699",
    "area": "Civil",
    "q": "Marcos é filho de Gustavo e deste recebe pensão alimentícia desde os 10 anos idade, quando seus pais se separaram. A obrigação de pagar e o valor da pensão foram definidos em ação judicial própria. Em janeiro de 2025, Marcos completou 18 anos de idade e, desde então, não estuda nem trabalha e vive do valor da pensão alimentícia paga pelo pai. Considerando a situação hipotética apresentada, assinale a opção correta à luz da legislação civil e do entendimento sumulado do STJ.",
    "alts": [
      "O cancelamento da pensão alimentícia em razão da maioridade do alimentando depende de decisão judicial, com observância do contraditório, ainda que nos próprios autos da ação em que foi fixada.",
      "Se Gustavo deixar de pagar pensão alimentícia a Marcos, ele não poderá ser submetido à prisão civil, conforme recente alteração do Código Civil.",
      "No momento em que o alimentado atingiu a maioridade, bastaria ao alimentante ter comprovado tal fato em juízo para que o magistrado extinguisse a obrigação de pagar, independentemente de prévia oitiva da parte contrária.",
      "Ao atingir a maioridade, Marcos perdeu automaticamente o direito à pensão alimentícia, devendo restituir os valores recebidos após os 18 anos de idade.",
      "Se Marcos estivesse matriculado em curso de nível superior, a pensão alimentícia deveria ser prorrogada, por regra, até que completasse 25 anos de idade, conforme disposto no Código Civil."
    ],
    "certa": 0,
    "porque": "O cancelamento de alimentos pela maioridade exige decisão judicial com contraditório (Código Civil, art. 1.699; Súmula 358 do STJ).",
    "origem": "real",
    "fonte": "Cebraspe · PGE/ES 2025 · Procurador do Estado de 1ª Categoria · Questão 58"
  },
  {
    "id": "real-cebraspe-pgees25-q60",
    "leiId": "codigo-civil",
    "numero": "932",
    "ref": "Código Civil · Art. 932",
    "area": "Civil",
    "q": "Um jovem de 17 anos de idade, emancipado voluntariamente pelos pais para que pudesse administrar um pequeno negócio, causou danos a terceiros em razão de acidente de trânsito. Tendo essa situação hipotética como referência, assinale a opção correta com base na jurisprudência do STF acerca da emancipação voluntária e da responsabilidade civil.",
    "alts": [
      "A emancipação voluntária afasta a responsabilidade civil dos pais se houver expressa renúncia de ambos no instrumento público que a concedeu.",
      "A emancipação voluntária transfere integralmente a responsabilidade civil ao tutor do menor emancipado, o que exime os pais de responsabilidade.",
      "A emancipação voluntária não exclui a responsabilidade civil dos pais, que continuam responsáveis pelos atos ilícitos praticados pelo filho menor.",
      "A emancipação, seja ela voluntária ou legal, extingue a responsabilidade dos pais, cabendo ao menor emancipado responder integralmente pelos prejuízos que causar.",
      "A emancipação voluntária afasta a menoridade civil, tornando o menor exclusivamente responsável pelos danos causados, de modo que os pais não responderão pelo ato."
    ],
    "certa": 2,
    "porque": "A emancipação voluntária não exclui a responsabilidade dos pais pelos atos ilícitos do filho menor (Código Civil, art. 932, I).",
    "origem": "real",
    "fonte": "Cebraspe · PGE/ES 2025 · Procurador do Estado de 1ª Categoria · Questão 60"
  },
  {
    "id": "real-cebraspe-pgees25-q61",
    "leiId": "estatuto-idoso",
    "numero": "71",
    "ref": "Lei 10.741/2003 · Art. 71",
    "area": "Social",
    "q": "Assinale a opção correta no que se refere ao direito da pessoa idosa ao acesso à justiça, conforme previsto no Estatuto da Pessoa Idosa.",
    "alts": [
      "A prioridade processual conferida à pessoa idosa não cessará com a morte do beneficiado, estendendo-se em favor do cônjuge supérstite, companheiro ou companheira em união estável, independentemente de sua idade.",
      "É garantida prioridade na tramitação processual às pessoas com idade igual ou superior a 60 anos.",
      "É assegurada prioridade na tramitação processual em ações cíveis e criminais em que a pessoa idosa figure como parte autora, excetuando-se os recursos ou procedimentos administrativos.",
      "Entre os processos de pessoas idosas, será dada prioridade especial aos que se refiram aos indivíduos maiores de 75 anos de idade.",
      "Desde 2005, é obrigatória a criação, pelo poder público, de varas especializadas e exclusivas da pessoa idosa."
    ],
    "certa": 1,
    "porque": "É garantida prioridade na tramitação processual às pessoas com 60 anos ou mais (Lei 10.741/2003, art. 71).",
    "origem": "real",
    "fonte": "Cebraspe · PGE/ES 2025 · Procurador do Estado de 1ª Categoria · Questão 61"
  },
  {
    "id": "real-cebraspe-pgees25-q62",
    "leiId": "inclusao",
    "numero": "2",
    "ref": "Lei 13.146/2015 · Art. 2º",
    "area": "Social",
    "q": "Determinado estado da Federação publicou lei que previa prioridade de matrícula a pessoas com deficiência em escola pública próxima à residência. A referida lei estabelecia que os seus beneficiários seriam as pessoas com “deficiência física, mental ou sensorial” e “deficiências decorrentes de problemas visuais, auditivos, mentais, motores, ou malformação congênita”; previa, ainda, que a verificação da deficiência deveria ser realizada exclusivamente por laudo médico-hospitalar e que as instituições de ensino que se considerassem sem condições físicas de receber os estudantes com deficiência estariam desobrigadas de fazê-lo. Em relação à lei hipotética mencionada nessa situação, assinale a opção correta com base no entendimento do STF.",
    "alts": [
      "A lei estadual não pode desconsiderar a avaliação biopsicossocial por equipe multiprofissional e interdisciplinar, prevista em lei federal, para a aferição da deficiência.",
      "É constitucional o afastamento da obrigatoriedade de adaptação física de unidades escolares quando o custo da obra inviabilizar a política pública de ensino.",
      "A definição de pessoa com deficiência é matéria de competência legislativa concorrente, podendo os estados editar normas gerais mesmo que reduzam o alcance do conceito estabelecido em lei federal.",
      "A lei estadual pode excepcionar a proteção conferida pelo Estatuto da Pessoa com Deficiência, quando houver conflito com normas administrativas locais, desde que preserve o núcleo mínimo de proteção.",
      "É constitucional lei estadual que estabeleça conceito próprio de pessoa com deficiência, ainda que mais restritivo que o previsto na legislação federal, desde que não exclua expressamente a avaliação biopsicossocial."
    ],
    "certa": 0,
    "porque": "A deficiência é avaliada por equipe multiprofissional e interdisciplinar, em avaliação biopsicossocial (Lei 13.146/2015, art. 2º, § 1º); lei estadual não pode substituí-la por laudo médico.",
    "origem": "real",
    "fonte": "Cebraspe · PGE/ES 2025 · Procurador do Estado de 1ª Categoria · Questão 62"
  },
  {
    "id": "real-cebraspe-pgees25-q63",
    "leiId": "codigo-civil",
    "numero": "157",
    "ref": "Código Civil · Art. 157",
    "area": "Civil",
    "q": "À luz das disposições do Código Civil referentes à lesão e ao estado de perigo, assinale a opção correta.",
    "alts": [
      "Para a configuração do estado de perigo, exige-se a premente necessidade de salvar a própria pessoa ou alguém da família do declarante, não se configurando o defeito quando a pessoa a ser salva não pertença a seu núcleo familiar.",
      "O estado de perigo não admite convalidação do negócio jurídico, por configurar vício de ordem pública, ao passo que a lesão pode ser sanada pelo decurso do prazo decadencial de quatro anos.",
      "Configura-se lesão quando alguém, sob premente necessidade ou por inexperiência, obriga-se a prestação manifestamente desproporcional ao valor da contraprestação, admitindo a lei a anulação do negócio ou a revisão equitativa.",
      "Tanto a lesão quanto o estado de perigo pressupõem que a prestação assumida seja impossível de ser executada, sob pena de não configuração do defeito.",
      "Na lesão, é indispensável prova de dolo da parte favorecida para que o negócio possa ser anulado."
    ],
    "certa": 2,
    "porque": "Há lesão quando, sob premente necessidade ou inexperiência, alguém assume prestação manifestamente desproporcional (Código Civil, art. 157).",
    "origem": "real",
    "fonte": "Cebraspe · PGE/ES 2025 · Procurador do Estado de 1ª Categoria · Questão 63"
  },
  {
    "id": "real-cebraspe-pgees25-q65",
    "leiId": "direitos-autorais",
    "numero": "68",
    "ref": "Lei 9.610/1998 · Art. 68",
    "area": "Empresarial",
    "q": "Acerca da cobrança de direitos autorais pelo Escritório Central de Arrecadação e Distribuição (ECAD) em hotéis e estabelecimentos similares, assinale a opção correta à luz do entendimento do STJ.",
    "alts": [
      "A permissão de cobrança de direitos autorais conferida ao ECAD aplica-se apenas a hotéis de grande porte, não alcançando motéis, pousadas ou pequenos estabelecimentos de hospedagem, em observância ao princípio da proteção do pequeno empreendedor.",
      "O pagamento de direitos autorais ao ECAD é facultado aos hotéis e motéis que disponibilizem equipamentos para a reprodução de obras musicais e audiovisuais em seus quartos.",
      "A disponibilização de aparelhos de rádio ou de televisão em quartos de hotel ou motel para a reprodução de obras musicais ou audiovisuais não gera obrigação de pagamento de direitos autorais, mas os dispostos nos espaços coletivos, como hall, área de piscina e restaurante, sim.",
      "A cobrança de direitos autorais pelo ECAD é devida mesmo quando os estabelecimentos contratam serviços de TV por assinatura, pois os fatos geradores das cobranças são distintos, inexistindo bis in idem.",
      "O pagamento de direitos autorais ao ECAD só é exigível se o hotel ou motel cobrar valor adicional dos hóspedes pelo uso dos aparelhos, não sendo devido quando o serviço está incluído na diária."
    ],
    "certa": 3,
    "porque": "A execução pública de obras em hotéis depende de autorização e pagamento de direitos autorais (Lei 9.610/1998, art. 68), mesmo com TV por assinatura.",
    "origem": "real",
    "fonte": "Cebraspe · PGE/ES 2025 · Procurador do Estado de 1ª Categoria · Questão 65"
  },
  {
    "id": "real-cebraspe-pgees25-q68",
    "leiId": "cpc",
    "numero": "489",
    "ref": "CPC · Art. 489",
    "area": "Processo",
    "q": "Conforme entendimento do STJ, a técnica da fundamentação por referência",
    "alts": [
      "não é admitida, por ausência de previsão legal no CPC.",
      "é admitida em relação às preliminares, sendo vedada sua utilização nas questões de mérito da controvérsia.",
      "não é admitida, por configurar ofensa ao dever de fundamentação das decisões judiciais.",
      "é admitida desde que o julgador, ao reproduzir trechos de decisão anterior, enfrente, de forma percuciente, as questões relevantes para o julgamento do processo, sendo imprescindível a análise pormenorizada de todas as alegações esgrimidas pelas partes e de cada prova anexada aos autos.",
      "é admitida desde que o julgador, ao reproduzir trechos de decisão anterior, enfrente, ainda que de forma sucinta, as novas questões relevantes para o julgamento do processo, dispensada a análise pormenorizada de cada alegação ou prova."
    ],
    "certa": 4,
    "porque": "A fundamentação por referência é admitida se o julgador enfrentar as questões novas relevantes do caso (CPC, art. 489, § 1º).",
    "origem": "real",
    "fonte": "Cebraspe · PGE/ES 2025 · Procurador do Estado de 1ª Categoria · Questão 68"
  },
  {
    "id": "real-cebraspe-pgees25-q71",
    "leiId": "cpc",
    "numero": "240",
    "ref": "CPC · Art. 240",
    "area": "Processo",
    "q": "Conforme entendimento do STJ, quando houver determinação de emenda à petição inicial para a retificação do valor da causa, o despacho que ordena a citação do réu",
    "alts": [
      "interrompe a prescrição, com efeitos retroativos à data de propositura da ação.",
      "interrompe a prescrição, com efeitos retroativos à data do protocolo da emenda à inicial.",
      "interrompe a prescrição a partir da data da juntada do mandado de citação devidamente cumprido.",
      "interrompe a prescrição, com efeitos retroativos à data em que a petição inicial foi despachada.",
      "interrompe a prescrição, com efeitos retroativos à data em que foi despachada a emenda à inicial."
    ],
    "certa": 0,
    "porque": "O despacho que ordena a citação interrompe a prescrição com efeito retroativo à propositura da ação (CPC, art. 240, § 1º).",
    "origem": "real",
    "fonte": "Cebraspe · PGE/ES 2025 · Procurador do Estado de 1ª Categoria · Questão 71"
  },
  {
    "id": "real-cebraspe-pgees25-q73",
    "leiId": "cpc",
    "numero": "876",
    "ref": "CPC · Art. 876",
    "area": "Processo",
    "q": "O juízo de primeiro grau deferiu a adjudicação de imóvel em copropriedade entre exequente e executado, sem a prévia penhora do bem. Em situações como essa, o STJ entende que",
    "alts": [
      "a penhora constitui ato processual prévio e indispensável à adjudicação de bens no processo de execução, sendo sua ausência causa de nulidade absoluta da decisão judicial.",
      "a penhora constitui ato processual prévio e indispensável à adjudicação de bens no processo de execução, sendo sua ausência causa de anulabilidade da decisão judicial.",
      "a exigência de penhora prévia como pressuposto para a adjudicação representa mera formalidade processual, configurando hipótese de ineficácia da decisão judicial.",
      "o exequente pode adjudicar o imóvel penhorado, oferecendo o preço mínimo fixado pelo juiz e constante do edital, desde que não seja inferior a 50% do valor de avaliação do bem.",
      "a exigência de penhora prévia como pressuposto para a adjudicação representa mera formalidade processual, não configurando vício a macular a decisão judicial."
    ],
    "certa": 0,
    "porque": "A adjudicação recai sobre bens penhorados (CPC, art. 876); sem penhora prévia, a decisão é nula.",
    "origem": "real",
    "fonte": "Cebraspe · PGE/ES 2025 · Procurador do Estado de 1ª Categoria · Questão 73"
  },
  {
    "id": "real-cebraspe-pgees25-q79",
    "leiId": "clt",
    "numero": "392",
    "ref": "CLT · Art. 392",
    "area": "Trabalho",
    "q": "Julgue os itens seguintes, relativos à proteção ao trabalho da mulher. I No trabalho noturno das mulheres, o salário será acrescido de percentual adicional de, no mínimo, 25%. II Sem prejuízo do salário e demais direitos, é garantida à empregada, durante a gravidez, dispensa do horário de trabalho pelo tempo necessário para a realização de, no mínimo, 6 consultas médicas. III A empregada gestante tem direito à licença-maternidade de 120 dias e, em caso de parto antecipado, a licença será de 90 dias. Assinale a opção correta.",
    "alts": [
      "Apenas o item I está certo.",
      "Apenas o item II está certo.",
      "Apenas os itens I e III estão certos.",
      "Apenas os itens II e III estão certos.",
      "Todos os itens estão certos."
    ],
    "certa": 1,
    "porque": "Durante a gravidez, a empregada pode se ausentar para pelo menos 6 consultas médicas, sem prejuízo do salário (CLT, art. 392, § 4º, II).",
    "origem": "real",
    "fonte": "Cebraspe · PGE/ES 2025 · Procurador do Estado de 1ª Categoria · Questão 79"
  },
  {
    "id": "real-cebraspe-pgees25-q80",
    "leiId": "clt",
    "numero": "402",
    "ref": "CLT · Art. 402",
    "area": "Trabalho",
    "q": "Para os efeitos da CLT, considera-se menor o trabalhador de",
    "alts": [
      "quatorze anos de idade até dezoito anos de idade, sendo-lhe vedado o trabalho noturno, ou seja, o executado no período compreendido entre as 22 horas e as 5 horas.",
      "dezesseis anos de idade até dezoito anos de idade, sendo-lhe vedado o trabalho noturno, ou seja, o executado no período compreendido entre as 20 horas e as 6 horas.",
      "dezesseis anos de idade até dezoito anos de idade, sendo-lhe vedado o trabalho noturno, ou seja, o executado no período compreendido entre as 20 horas e as 5 horas.",
      "dezesseis anos de idade até dezoito anos de idade, sendo-lhe vedado o trabalho noturno, ou seja, o executado no período compreendido entre as 22 horas e as 6 horas.",
      "quatorze anos de idade até dezoito anos de idade, sendo-lhe vedado o trabalho noturno, ou seja, o executado no período compreendido entre as 21 horas e as 5 horas."
    ],
    "certa": 0,
    "porque": "Menor é o trabalhador de 14 a 18 anos (CLT, art. 402), vedado o trabalho noturno, das 22h às 5h (art. 404).",
    "origem": "real",
    "fonte": "Cebraspe · PGE/ES 2025 · Procurador do Estado de 1ª Categoria · Questão 80"
  },
  {
    "id": "real-cebraspe-pgees25-q81",
    "leiId": "clt",
    "numero": "611-A",
    "ref": "CLT · Art. 611-A",
    "area": "Trabalho",
    "q": "Julgue os itens a seguir, referentes a salário e remuneração. I Convenção coletiva que dispuser sobre remuneração por produtividade tem prevalência sobre a lei. II Veículo fornecido pelo empregador ao empregado, quando indispensável para a realização do trabalho, não tem natureza salarial, ainda que ele seja utilizado pelo empregado também em atividades particulares. III Considera-se salário a utilidade concedida pelo empregador a título de previdência privada. Assinale a opção correta.",
    "alts": [
      "Apenas o item I está certo.",
      "Apenas o item III está certo.",
      "Apenas os itens I e II estão certos.",
      "Apenas os itens II e III estão certos.",
      "Todos os itens estão certos."
    ],
    "certa": 2,
    "porque": "Remuneração por produtividade negociada prevalece sobre a lei (CLT, art. 611-A, IX) e veículo indispensável ao trabalho não é salário (art. 458, § 2º).",
    "origem": "real",
    "fonte": "Cebraspe · PGE/ES 2025 · Procurador do Estado de 1ª Categoria · Questão 81"
  },
  {
    "id": "real-cebraspe-pgees25-q82",
    "leiId": "clt",
    "numero": "71",
    "ref": "CLT · Art. 71",
    "area": "Trabalho",
    "q": "Em qualquer trabalho contínuo, cuja duração exceda de seis horas, é obrigatória a concessão de um intervalo durante a jornada de trabalho para repouso ou alimentação, chamado de intervalo",
    "alts": [
      "intrajornada, o qual será de, no mínimo, uma hora, podendo ser estendido por mais de duas horas mediante ato do Ministro do Trabalho e Emprego.",
      "interjornada, o qual será de, no mínimo, uma hora e, salvo convenção coletiva em contrário, não poderá exceder de duas horas.",
      "interjornada, o qual será de, no mínimo, uma hora, podendo ser estendido por mais de duas horas mediante ato do Ministro do Trabalho e Emprego.",
      "intrajornada, o qual será de, no mínimo, uma hora, podendo ser reduzido até o limite mínimo de trinta minutos por meio de convenção coletiva de trabalho.",
      "interjornada, o qual será de, no mínimo, uma hora, podendo ser reduzido até o limite mínimo de trinta minutos por ato do Ministro do Trabalho e Emprego."
    ],
    "certa": 3,
    "porque": "Em jornada contínua acima de 6 horas, o intervalo intrajornada é de no mínimo 1 hora, redutível a 30 minutos por convenção coletiva (CLT, art. 71).",
    "origem": "real",
    "fonte": "Cebraspe · PGE/ES 2025 · Procurador do Estado de 1ª Categoria · Questão 82"
  },
  {
    "id": "real-cebraspe-pgees25-q84",
    "leiId": "clt",
    "numero": "484-A",
    "ref": "CLT · Art. 484-A",
    "area": "Trabalho",
    "q": "Caso não haja mais interesse recíproco na manutenção da relação de emprego, e empregado e empregador resolvam, por comum acordo, extinguir o contrato de trabalho, o empregado",
    "alts": [
      "deve receber apenas 50% do saldo salarial.",
      "deve receber o valor integral do aviso prévio indenizado.",
      "tem direito de receber o valor da multa de 40% sobre o montante dos depósitos realizados na conta vinculada do FGTS.",
      "tem direito de sacar o saldo da conta vinculada no FGTS, limitado a 80% do valor dos depósitos.",
      "tem direito ao recebimento do seguro-desemprego."
    ],
    "certa": 3,
    "porque": "Na extinção por acordo, o empregado saca até 80% do FGTS e recebe metade do aviso prévio e da indenização (CLT, art. 484-A).",
    "origem": "real",
    "fonte": "Cebraspe · PGE/ES 2025 · Procurador do Estado de 1ª Categoria · Questão 84"
  },
  {
    "id": "real-cebraspe-pgees25-q88",
    "leiId": "clt",
    "numero": "790-B",
    "ref": "CLT · Art. 790-B",
    "area": "Trabalho",
    "q": "Gabriel, empregado beneficiário da justiça gratuita, ajuizou reclamação trabalhista contra a empresa Máquinas Tecnológicas Ltda., pleiteando o pagamento de adicional de insalubridade. A empresa contestou o pedido, alegando que o ambiente de trabalho era salubre. O juiz, então, determinou a realização de perícia técnica. O perito apresentou o laudo e concluiu pela inexistência de insalubridade. O juiz julgou o pedido de adicional improcedente. Considerando a legislação e a jurisprudência sobre o tema, assinale a opção correta a respeito do pagamento dos honorários periciais na situação hipotética apresentada.",
    "alts": [
      "Os honorários periciais devem ser rateados entre Gabriel e a empresa, pois ambos sucumbiram parcialmente no processo.",
      "O perito não deve receber honorários, pois o processo foi julgado improcedente e a concessão do benefício de justiça gratuita isenta Gabriel de qualquer pagamento.",
      "A responsabilidade pelo pagamento dos honorários periciais deverá recair sobre a empresa, pois foi ela quem contestou a alegação de insalubridade.",
      "Os honorários periciais deverão ser custeados pela União, uma vez que Gabriel é beneficiário da justiça gratuita e foi sucumbente na pretensão objeto da perícia.",
      "Ainda que seja beneficiário da justiça gratuita, Gabriel deve arcar com os honorários periciais, pois a sucumbência no objeto da perícia obriga a parte vencida a pagar os custos, conforme a reforma trabalhista."
    ],
    "certa": 3,
    "porque": "Beneficiário da justiça gratuita sucumbente na perícia não paga os honorários periciais, custeados pela União (CLT, art. 790-B, § 4º).",
    "origem": "real",
    "fonte": "Cebraspe · PGE/ES 2025 · Procurador do Estado de 1ª Categoria · Questão 88"
  },
  {
    "id": "real-cebraspe-pgees25-q93",
    "leiId": "constituicao-federal",
    "numero": "24",
    "ref": "CF/88 · Art. 24",
    "area": "Constitucional",
    "q": "A competência para legislar em matéria de responsabilidade por dano ambiental é de natureza",
    "alts": [
      "concorrente entre os estados e municípios.",
      "comum a todos os entes federativos.",
      "privativa da União.",
      "concorrente entre a União, os estados e o Distrito Federal.",
      "privativa dos estados."
    ],
    "certa": 3,
    "porque": "Responsabilidade por dano ambiental é matéria de competência legislativa concorrente (CF, art. 24, VIII).",
    "origem": "real",
    "fonte": "Cebraspe · PGE/ES 2025 · Procurador do Estado de 1ª Categoria · Questão 93"
  },
  {
    "id": "real-cebraspe-pgees25-q95",
    "leiId": "constituicao-federal",
    "numero": "216",
    "ref": "CF/88 · Art. 216",
    "area": "Constitucional",
    "q": "O direito brasileiro admite uma compreensão multidimensional para o meio ambiente, contemplando elementos naturais e culturais. Considerando esse entendimento, assinale a opção em que são citados, respectivamente, um bem e um direito cultural protegidos constitucionalmente.",
    "alts": [
      "patente científica e apoio às produções estrangeiras",
      "liberdade de expressão e incentivo à produção cultural",
      "diversidade étnica e apoio às manifestações afro-brasileiras",
      "sítio paleontológico e valorização do patrimônio cultural",
      "difusão de bens culturais e acesso à Internet"
    ],
    "certa": 3,
    "porque": "Sítio paleontológico integra o patrimônio cultural brasileiro protegido pela CF (art. 216, V).",
    "origem": "real",
    "fonte": "Cebraspe · PGE/ES 2025 · Procurador do Estado de 1ª Categoria · Questão 95"
  },
  {
    "id": "real-cebraspe-pgees25-q96",
    "leiId": "constituicao-federal",
    "numero": "225",
    "ref": "CF/88 · Art. 225",
    "area": "Constitucional",
    "q": "O combate aos efeitos adversos da crise climática bem como a promoção de medidas de mitigação e adaptação são ações alinhadas ao mandamento constitucional de garantir um meio ambiente ecologicamente equilibrado para as presentes e futuras gerações. Tal disposição reflete o princípio ambiental de",
    "alts": [
      "vedação ao retrocesso.",
      "precaução.",
      "cooperação.",
      "equidade intergeracional.",
      "prevenção."
    ],
    "certa": 3,
    "porque": "Garantir meio ambiente equilibrado para presentes e futuras gerações expressa a equidade intergeracional (CF, art. 225).",
    "origem": "real",
    "fonte": "Cebraspe · PGE/ES 2025 · Procurador do Estado de 1ª Categoria · Questão 96"
  },
  {
    "id": "real-cebraspe-pgern24-q1",
    "leiId": "constituicao-federal",
    "numero": "22",
    "ref": "CF/88 · Art. 22",
    "area": "Constitucional",
    "q": "Lei estadual que crie a obrigatoriedade de equipar ônibus utilizados no serviço público de transporte coletivo com redutores de estresse para motoristas e cobradores será",
    "alts": [
      "constitucional, pois o tema é da competência concorrente dos entes da Federação.",
      "constitucional, pois o tema é da competência comum dos entes federados.",
      "inconstitucional, pois o tema deve ser regulado por lei complementar de competência exclusiva da União.",
      "constitucional, pois o tema é da competência dos estados.",
      "inconstitucional, pois o tema é da competência privativa da União."
    ],
    "certa": 4,
    "porque": "Trânsito e transporte são de competência privativa da União (CF, art. 22, XI); lei estadual que equipa ônibus invade essa competência.",
    "origem": "real",
    "fonte": "Cebraspe · PGE/RN 2024 · Procurador do Estado de 3ª Classe · Questão 1"
  },
  {
    "id": "real-cebraspe-pgern24-q2",
    "leiId": "constituicao-federal",
    "numero": "49",
    "ref": "CF/88 · Art. 49",
    "area": "Constitucional",
    "q": "A escolha de dois terços dos membros do Tribunal de Contas da União (TCU) é competência",
    "alts": [
      "exclusiva da Câmara dos Deputados.",
      "privativa do Senado Federal.",
      "exclusiva do Congresso Nacional.",
      "exclusiva do Senado Federal.",
      "privativa da Câmara dos Deputados."
    ],
    "certa": 2,
    "porque": "Compete exclusivamente ao Congresso Nacional escolher dois terços dos membros do TCU (CF, art. 49, XIII).",
    "origem": "real",
    "fonte": "Cebraspe · PGE/RN 2024 · Procurador do Estado de 3ª Classe · Questão 2"
  },
  {
    "id": "real-cebraspe-pgern24-q4",
    "leiId": "constituicao-federal",
    "numero": "35",
    "ref": "CF/88 · Art. 35",
    "area": "Constitucional",
    "q": "O município X sofreu intervenção estadual por ter deixado de pagar, sem motivo de força maior, por dois anos consecutivos, em diferentes gestões, a dívida fundada. Entretanto, a Constituição estadual apenas autoriza a intervenção nos casos em que o inadimplemento não esteja vinculado à gestão anterior. Nessa situação hipotética, a intervenção estadual é",
    "alts": [
      "constitucional, pois é possível a intervenção estadual no município por qualquer dívida.",
      "inconstitucional, cabendo ao constituinte estadual restringir a intervenção no município.",
      "inconstitucional, pois é indevida a intervenção estadual em município por falta de pagamento de dívida fundada.",
      "inconstitucional, pois é indevida a intervenção estadual em município por falta de pagamento de qualquer dívida.",
      "constitucional, não cabendo ao constituinte estadual restringir a intervenção no município."
    ],
    "certa": 4,
    "porque": "A intervenção estadual no município por falta de pagamento da dívida fundada por dois anos segue a CF (art. 35, I), sem restrição pela constituição estadual.",
    "origem": "real",
    "fonte": "Cebraspe · PGE/RN 2024 · Procurador do Estado de 3ª Classe · Questão 4"
  },
  {
    "id": "real-cebraspe-pgern24-q5",
    "leiId": "constituicao-federal",
    "numero": "200",
    "ref": "CF/88 · Art. 200",
    "area": "Social",
    "q": "Entre as competências constitucionais do Sistema Único de Saúde, está a de",
    "alts": [
      "colaborar na proteção do meio ambiente, nele compreendido o do trabalho.",
      "tratar a incapacidade temporária para o trabalho, para o retorno às atividades laborais.",
      "reabilitar as pessoas com deficiência para o exercício das atividades profissionais.",
      "proteger a maternidade, especialmente a gestante, em toda a fase da gestação.",
      "proteger a família, a infância e a velhice, independentemente da idade do idoso."
    ],
    "certa": 0,
    "porque": "Ao SUS compete colaborar na proteção do meio ambiente, nele compreendido o do trabalho (CF, art. 200, VIII).",
    "origem": "real",
    "fonte": "Cebraspe · PGE/RN 2024 · Procurador do Estado de 3ª Classe · Questão 5"
  },
  {
    "id": "real-cebraspe-pgern24-q6",
    "leiId": "constituicao-federal",
    "numero": "211",
    "ref": "CF/88 · Art. 211",
    "area": "Social",
    "q": "Os estados da Federação atuarão prioritariamente no ensino",
    "alts": [
      "médio, somente.",
      "superior, somente.",
      "fundamental, somente.",
      "fundamental e no médio.",
      "médio e no superior."
    ],
    "certa": 3,
    "porque": "Os estados atuam prioritariamente no ensino fundamental e no médio (CF, art. 211, § 3º).",
    "origem": "real",
    "fonte": "Cebraspe · PGE/RN 2024 · Procurador do Estado de 3ª Classe · Questão 6"
  },
  {
    "id": "real-cebraspe-pgern24-q10",
    "leiId": "constituicao-federal",
    "numero": "105",
    "ref": "CF/88 · Art. 105",
    "area": "Constitucional",
    "q": "No recurso especial, o recorrente deve demonstrar a relevância das questões de direito federal infraconstitucional discutidas no caso, nos termos da lei, a fim de que a admissão do recurso seja examinada pelo tribunal, o qual somente pode dele não conhecer com base nesse motivo pela manifestação de dois terços dos membros do órgão competente para o julgamento. Nos termos da Constituição Federal de 1988, haverá essa relevância nos casos de ação",
    "alts": [
      "de improbidade administrativa, a depender do valor.",
      "tributária, a depender do valor.",
      "possessória, independentemente do valor.",
      "penal.",
      "de família, independentemente do valor."
    ],
    "certa": 3,
    "porque": "Há relevância presumida no recurso especial, entre outros casos, nas ações penais (CF, art. 105, § 3º, I).",
    "origem": "real",
    "fonte": "Cebraspe · PGE/RN 2024 · Procurador do Estado de 3ª Classe · Questão 10"
  },
  {
    "id": "real-cebraspe-pgern24-q19",
    "leiId": "sus",
    "numero": "6",
    "ref": "Lei 8.080/1990 · Art. 6º",
    "area": "Social",
    "q": "Considerando o disposto na Lei n.º 8.080/1990 (Lei Orgânica da Saúde), julgue os itens a seguir. I A vigilância sanitária é uma das formas de prevenir e atenuar agravos à saúde decorrentes de problemas ambientais. II A citada lei define como dever exclusivo do poder público a ação de prover a saúde dos cidadãos brasileiros, inclusive por ações tendentes a reduzir doenças e outros agravos à saúde. III Nos atendimentos no Sistema Único de Saúde (SUS), as mulheres têm o direito de se fazer acompanhar por qualquer pessoa de sua escolha, mediante notificação prévia. IV Sem prejuízo da competência dos três níveis da Federação para ações de saúde, a União pode realizar ações de vigilância epidemiológica e sanitária em casos especiais, se houver risco de disseminação nacional. Assinale a opção correta.",
    "alts": [
      "Apenas os itens I e II estão certos.",
      "Apenas os itens I e IV estão certos.",
      "Apenas os itens II e III estão certos.",
      "Apenas os itens III e IV estão certos.",
      "Todos os itens estão certos."
    ],
    "certa": 1,
    "porque": "A vigilância sanitária está no campo de atuação do SUS (Lei 8.080/1990, art. 6º, I, a) e a mulher tem direito a acompanhante nos atendimentos (art. 19-J).",
    "origem": "real",
    "fonte": "Cebraspe · PGE/RN 2024 · Procurador do Estado de 3ª Classe · Questão 19"
  },
  {
    "id": "real-cebraspe-pgern24-q21",
    "leiId": "lindb",
    "numero": "1",
    "ref": "LINDB · Art. 1º",
    "area": "Civil",
    "q": "De acordo com as disposições da Lei de Introdução às Normas do Direito Brasileiro (LINDB), assinale a opção correta.",
    "alts": [
      "Aquele que não tiver acompanhado o processo legislativo da lei que vier a alterar o Código Civil poderá se escusar de cumpri-la, sob o argumento de que não a conhece.",
      "As correções do texto de lei já em vigor devem ser consideradas como lei nova.",
      "A revogação de dispositivo do Código Civil atual restaura automaticamente norma contida no anterior.",
      "A lei que vier a revogar parcialmente o Código Civil, em regra, passará a vigorar em todo o país imediatamente após a sua publicação.",
      "Se, antes da entrada em vigor da lei que vier a alterar o Código Civil, ocorrer nova publicação de seu texto, destinada à sua correção, o prazo para o início de vigência da lei não sofrerá alteração."
    ],
    "certa": 1,
    "porque": "Correções ao texto de lei já em vigor consideram-se lei nova (LINDB, art. 1º, § 4º).",
    "origem": "real",
    "fonte": "Cebraspe · PGE/RN 2024 · Procurador do Estado de 3ª Classe · Questão 21"
  },
  {
    "id": "real-cebraspe-pgern24-q22",
    "leiId": "codigo-civil",
    "numero": "4",
    "ref": "Código Civil · Art. 4º",
    "area": "Civil",
    "q": "À luz do disposto no Código Civil, assinale a opção correta acerca da capacidade civil.",
    "alts": [
      "A legislação civil permite ao menor de idade emancipar-se caso ele ingresse em curso de ensino superior.",
      "São absolutamente incapazes os viciados em tóxicos.",
      "Os pais podem, voluntariamente, emancipar filho(a) que tenha 16 anos de idade incompletos.",
      "Os pródigos são considerados relativamente incapazes.",
      "Aquele que, por causa permanente, não consegue exprimir sua vontade é considerado absolutamente incapaz."
    ],
    "certa": 3,
    "porque": "Os pródigos são relativamente incapazes para certos atos da vida civil (Código Civil, art. 4º, IV).",
    "origem": "real",
    "fonte": "Cebraspe · PGE/RN 2024 · Procurador do Estado de 3ª Classe · Questão 22"
  },
  {
    "id": "real-cebraspe-pgern24-q24",
    "leiId": "codigo-civil",
    "numero": "94",
    "ref": "Código Civil · Art. 94",
    "area": "Civil",
    "q": "Pedro comprou um carro usado de seu vizinho, com a intenção de presentear seu filho João, que completara a maioridade civil. Pedro ficou satisfeito com o veículo, inclusive porque verificou que a ele havia sido acoplado um rastreador móvel, o qual seria relevante, na opinião de Pedro, para a segurança de João. Foi celebrado o contrato de compra e venda do automóvel, contudo, ao receber o bem, Pedro verificou que o rastreador fora retirado do veículo. Ao questionar o vendedor sobre a retirada do equipamento, Pedro foi informado de que a aquisição do equipamento não havia sido convencionada. Tendo como referência essa situação hipotética, assinale a opção correta com base no entendimento do STJ.",
    "alts": [
      "O rastreador constitui parte integrante do veículo e deve acompanhá-lo na negociação da venda.",
      "Por ser o rastreador considerado um bem naturalmente divisível, não se presume a sua inclusão na negociação do veículo.",
      "O rastreador é um bem acessório e deve acompanhar o veículo, bem principal, independentemente de previsão contratual nesse sentido.",
      "O rastreador é considerado uma benfeitoria necessária e, por essa razão, presume-se a sua inclusão na negociação do veículo.",
      "Por ser o rastreador considerado pertença, não se presume a sua inclusão na negociação do veículo."
    ],
    "certa": 4,
    "porque": "Pertenças não se presumem incluídas no negócio jurídico sobre o bem principal (Código Civil, art. 94).",
    "origem": "real",
    "fonte": "Cebraspe · PGE/RN 2024 · Procurador do Estado de 3ª Classe · Questão 24"
  },
  {
    "id": "real-cebraspe-pgern24-q25",
    "leiId": "codigo-civil",
    "numero": "189",
    "ref": "Código Civil · Art. 189",
    "area": "Civil",
    "q": "João propôs ação declaratória de inexigibilidade de débito, já prescrito, contra Beta Recuperação de Créditos Ltda., sob a alegação de que a dívida existente com a requerida fora adimplida por meio de cessão de crédito, não tendo havido, contudo, anuência de sua parte, o que ensejaria a invalidade do ato de cessão. Argumentou também que, mesmo prescrito, o débito continuava sendo cobrado extrajudicialmente pela requerida, mediante mensagens enviadas. Considerando a situação hipotética apresentada, o disposto no Código Civil e o entendimento jurisprudencial do STJ, assinale a opção correta.",
    "alts": [
      "Em decorrência da prescrição, houve a perda do direito de Beta Recuperação de Créditos Ltda.",
      "É ineficaz, em relação a terceiros, a transmissão de crédito se esta não for celebrada mediante instrumento público, sendo vedada a transmissão do crédito via instrumento particular.",
      "A perda da pretensão de exigir o cumprimento da prestação por Beta Recuperação de Créditos Ltda. implica a impossibilidade de o débito ser exigido tanto judicialmente quanto extrajudicialmente.",
      "Para que a cessão de créditos seja válida, é indispensável a anuência de João.",
      "A prescrição torna a pretensão inexigível judicialmente, no entanto permanece a possibilidade de cobrança extrajudicial do débito."
    ],
    "certa": 2,
    "porque": "Prescrita a pretensão (Código Civil, art. 189), o débito não pode ser exigido nem judicial nem extrajudicialmente.",
    "origem": "real",
    "fonte": "Cebraspe · PGE/RN 2024 · Procurador do Estado de 3ª Classe · Questão 25"
  },
  {
    "id": "real-cebraspe-pgern24-q28",
    "leiId": "codigo-civil",
    "numero": "237",
    "ref": "Código Civil · Art. 237",
    "area": "Civil",
    "q": "José, proprietário de uma vaca, vendeu-a a Joaquim. O contrato de compra e venda foi celebrado em 2023 e José deveria receber de Joaquim a quantia de R$ 3.000,00 no momento da entrega do semovente, convencionada para dois meses após a celebração do contrato. No intervalo de tempo entre a celebração do contrato e a entrega do semovente, para surpresa de Joaquim, a vaca pariu dois bezerros. Nessa situação hipotética, de acordo com o Código Civil,",
    "alts": [
      "o contrato será considerado nulo.",
      "os bezerros pertencem a José.",
      "deverá ser feito um sorteio para definir quem ficará com os bezerros.",
      "os bezerros pertencem a Joaquim.",
      "um bezerro pertence a José e o outro, a Joaquim."
    ],
    "certa": 1,
    "porque": "Até a tradição, a coisa e seus frutos pendentes pertencem ao devedor-vendedor (Código Civil, art. 237).",
    "origem": "real",
    "fonte": "Cebraspe · PGE/RN 2024 · Procurador do Estado de 3ª Classe · Questão 28"
  },
  {
    "id": "real-cebraspe-pgern24-q29",
    "leiId": "codigo-civil",
    "numero": "188",
    "ref": "Código Civil · Art. 188",
    "area": "Civil",
    "q": "Ana conduzia seu veículo em uma via de mão dupla quando foi surpreendida por um outro carro, que trafegava, em alta velocidade, na contramão da direção da via. Pela necessidade das circunstâncias e por não haver meio de evitar colisão frontal, Ana realizou uma manobra em decorrência da qual o veículo veio a atingir Pedro, que estava na calçada. Pedro sofreu lesões corporais de natureza leve. Nessa situação hipotética, de acordo com as disposições do Código Civil, Ana",
    "alts": [
      "agiu em estado de necessidade e praticou ato lícito, porém deverá indenizar Pedro.",
      "praticou o ato no exercício regular de um direito.",
      "praticou ato ilícito e deverá indenizar Pedro.",
      "agiu em estado de necessidade e não deverá indenizar Pedro, pois o ato praticado é lícito.",
      "agiu em legítima defesa e não deverá indenizar Pedro."
    ],
    "certa": 0,
    "porque": "Age em estado de necessidade quem destrói ou deteriora coisa alheia para remover perigo iminente (Código Civil, art. 188, II), mas indeniza o terceiro inocente (art. 929).",
    "origem": "real",
    "fonte": "Cebraspe · PGE/RN 2024 · Procurador do Estado de 3ª Classe · Questão 29"
  },
  {
    "id": "real-cebraspe-pgern24-q30",
    "leiId": "codigo-civil",
    "numero": "935",
    "ref": "Código Civil · Art. 935",
    "area": "Civil",
    "q": "André está sendo acusado, no juízo criminal, de conduzir veículo sob o efeito de bebida alcoólica e, em razão disso, ter causado lesões corporais em Maria. A respeito da obrigação de André de indenizar Maria na esfera cível, de acordo com as disposições do Código Civil, assinale a opção correta.",
    "alts": [
      "Vigora no ordenamento jurídico a regra de dependência entre as instâncias cível e criminal.",
      "Eventual condenação de André no juízo criminal prescindirá da necessidade de quantificação do dano no procedimento cível, em razão do efeito automático da sentença criminal no juízo cível.",
      "Eventual absolvição de André no juízo criminal constituirá óbice a sua condenação no juízo cível se a sentença for fundada na inexistência do fato ou na negativa de sua autoria.",
      "Caso André seja absolvido por insuficiência de provas no juízo criminal, ele ficará isento de qualquer responsabilidade civil.",
      "Caso André seja condenado na esfera criminal e a respectiva sentença seja fundada em excludente de ilicitude, tal sentença criminal vinculará o juízo cível, inviabilizando-se qualquer pretensão indenizatória de Maria no âmbito cível."
    ],
    "certa": 2,
    "porque": "A responsabilidade civil independe da criminal, salvo absolvição por inexistência do fato ou negativa de autoria (Código Civil, art. 935).",
    "origem": "real",
    "fonte": "Cebraspe · PGE/RN 2024 · Procurador do Estado de 3ª Classe · Questão 30"
  },
  {
    "id": "real-cebraspe-pgern24-q35",
    "leiId": "cpc",
    "numero": "966",
    "ref": "CPC · Art. 966",
    "area": "Processo",
    "q": "À luz do disposto no CPC e da jurisprudência dos tribunais superiores a respeito da ação rescisória e da coisa julgada, assinale a opção correta.",
    "alts": [
      "Os honorários advocatícios sucumbenciais devem ser arbitrados sobre a base de cálculo extraída da ação que originou a decisão que se pretenda rescindir.",
      "Considera-se documento novo apto a aparelhar a ação rescisória aquele que, embora já existente à época da decisão rescindenda, era ignorado pelo autor ou do qual não pôde fazer uso, capaz de assegurar, por si só, a procedência do pedido.",
      "A decisão de mérito transitada em julgado é rescindível quando for fundada em erro de fato que represente ponto controvertido sobre o qual o juiz deveria ter-se pronunciado.",
      "Como efeito ope legis, a propositura da ação rescisória, em regra, suspende eventual cumprimento da sentença rescindenda.",
      "A ausência de intimação da decisão que implicou o provimento parcial do recurso interposto pela parte contrária não é suficiente para o manejo de ação rescisória."
    ],
    "certa": 1,
    "porque": "Cabe ação rescisória por documento novo, existente mas ignorado ou inutilizável, capaz de assegurar a procedência do pedido (CPC, art. 966, VII).",
    "origem": "real",
    "fonte": "Cebraspe · PGE/RN 2024 · Procurador do Estado de 3ª Classe · Questão 35"
  },
  {
    "id": "real-cebraspe-pgern24-q38",
    "leiId": "constituicao-federal",
    "numero": "100",
    "ref": "CF/88 · Art. 100",
    "area": "Constitucional",
    "q": "Assinale a opção correta a respeito da execução, do cumprimento de sentença e dos precatórios.",
    "alts": [
      "É prescindível a intimação do réu revel na fase de cumprimento de sentença.",
      "Na impugnação parcial ao cumprimento de sentença, é direito da parte exequente prosseguir com os atos executórios sobre a parte incontroversa da dívida, salvo nos atos constritivos, como a realização de penhora.",
      "No cumprimento de sentença em procedimento comum, admite-se a determinação judicial à fazenda pública da execução invertida.",
      "Na execução de dívida de natureza não alimentar, não se admite a penhora de salário, ainda que este exceda o montante de 50 salários mínimos.",
      "O rol dos débitos de natureza alimentar elencados no texto constitucional não é taxativo, pois a definição da natureza do débito se vincula à destinação precípua de subsistência do credor e de sua família."
    ],
    "certa": 4,
    "porque": "O rol de débitos alimentares do art. 100, § 1º, da CF é exemplificativo: vale a destinação à subsistência do credor e da família.",
    "origem": "real",
    "fonte": "Cebraspe · PGE/RN 2024 · Procurador do Estado de 3ª Classe · Questão 38"
  },
  {
    "id": "real-cebraspe-pgern24-q52",
    "leiId": "clt",
    "numero": "611-B",
    "ref": "CLT · Art. 611-B",
    "area": "Trabalho",
    "q": "A respeito das características e alterações do contrato individual de trabalho, da responsabilidade solidária do grupo econômico, das atividades insalubres ou perigosas e das convenções e acordos coletivos de trabalho, assinale a opção correta.",
    "alts": [
      "A supressão ou redução de direitos relativos ao valor nominal do décimo terceiro salário, à remuneração do trabalho noturno superior à do diurno e ao repouso semanal remunerado constituem objeto ilícito de convenção coletiva ou de acordo coletivo de trabalho.",
      "É considerado intermitente o contrato de trabalho no qual se estabelece a execução do trabalho com alternância de períodos de prestação de serviços e de inatividade e inexiste relação de subordinação entre empregado e empregador, sendo esse tipo de contrato inaplicável a aeronautas e empregados domésticos.",
      "A empresa que estiver sob a direção de uma ou mais empresas será responsável subsidiariamente pelas obrigações decorrentes das relações de emprego estabelecidas entre empregado e empregador dessas empresas, por aplicação da teoria do empregador único.",
      "A prestação de serviços na modalidade de teletrabalho pode decorrer tacitamente da relação individual de trabalho, sendo juridicamente possível a realização de alteração entre regime presencial e de teletrabalho independentemente de aditivo contratual, respeitado o prazo mínimo de transição de 30 dias entre um e outro regime.",
      "Considera-se atividade ou operação perigosa aquela que, por sua natureza ou método de trabalho, implique risco acentuado em virtude de exposição eventual ou permanente do trabalhador de qualquer atividade profissional a colisões, atropelamentos ou outras espécies de acidentes ou violências."
    ],
    "certa": 0,
    "porque": "Suprimir ou reduzir 13º, adicional noturno e repouso semanal é objeto ilícito de negociação coletiva (CLT, art. 611-B).",
    "origem": "real",
    "fonte": "Cebraspe · PGE/RN 2024 · Procurador do Estado de 3ª Classe · Questão 52"
  },
  {
    "id": "real-cebraspe-pgern24-q54",
    "leiId": "clt",
    "numero": "145",
    "ref": "CLT · Art. 145",
    "area": "Trabalho",
    "q": "A respeito do abono de férias e do pagamento das férias fora do prazo previsto na legislação trabalhista, julgue os itens seguintes, à luz do entendimento do STF e dos dispositivos da CLT. I É devido o pagamento em dobro da remuneração de férias, incluído o terço constitucional, quando, ainda que gozadas em época própria, o empregador tenha descumprido o prazo do pagamento das férias do empregado. II A CLT prevê a cominação de multa pelo não pagamento das férias e, se for o caso, do abono de férias no prazo de até 2 dias antes do início do respectivo período. III O abono de férias deverá ser requerido até 15 dias antes do término do período aquisitivo. Assinale a opção correta.",
    "alts": [
      "Apenas o item I está certo.",
      "Apenas o item II está certo.",
      "Apenas os itens I e III estão certos.",
      "Apenas os itens II e III estão certos.",
      "Todos os itens estão certos."
    ],
    "certa": 3,
    "porque": "O abono de férias deve ser requerido até 15 dias antes do término do período aquisitivo (CLT, art. 143, § 1º).",
    "origem": "real",
    "fonte": "Cebraspe · PGE/RN 2024 · Procurador do Estado de 3ª Classe · Questão 54"
  },
  {
    "id": "real-cebraspe-pgern24-q59",
    "leiId": "clt",
    "numero": "896",
    "ref": "CLT · Art. 896",
    "area": "Trabalho",
    "q": "O recurso de revista possibilita ao TST exercer seu papel de uniformizar a jurisprudência nacional no âmbito trabalhista, bem como de restabelecer a norma nacional violada. Tal via recursal não se presta a reapreciar o conjunto fático-probatório, uma vez que a análise de fatos e provas se exaure em sede ordinária. Acerca do recurso de revista, assinale a opção correta.",
    "alts": [
      "Cabe recurso de revista de decisões proferidas em grau de recurso ordinário, em dissídio individual, pelos tribunais regionais do trabalho (TRT), quando derem ao mesmo dispositivo de lei federal interpretação diversa da que lhe houver dado outro TRT, em seu pleno ou turma.",
      "Não cabe recurso de revista de decisão que tenha sido proferida em grau de recurso ordinário, em dissídio individual, por tribunal regional do trabalho (TRT) e que dê interpretação divergente de outro TRT, em seu pleno ou turma, a regulamento empresarial de observância obrigatória em área territorial que exceda a jurisdição do tribunal regional prolator da decisão recorrida.",
      "Cabe recurso de revista, perante o Pleno do TST, das decisões proferidas em grau de recurso ordinário, em dissídio individual ou coletivo, pelos tribunais regionais do trabalho.",
      "Cabe recurso de revista, perante o Pleno do TST, de decisões proferidas em grau de recurso ordinário, em dissídio individual, pelos tribunais regionais do trabalho, somente quando derem ao mesmo dispositivo de lei federal interpretação diversa da que lhe houver dado a Seção de Dissídios Individuais do TST, ou contrariarem súmula de jurisprudência uniforme dessa corte.",
      "Não cabe recurso de revista de decisão que tenha sido proferida em grau de recurso ordinário, em dissídio individual, por tribunal regional do trabalho e que contrarie súmula vinculante do STF."
    ],
    "certa": 0,
    "porque": "Cabe recurso de revista quando TRT der a dispositivo de lei federal interpretação diversa da de outro TRT (CLT, art. 896, a).",
    "origem": "real",
    "fonte": "Cebraspe · PGE/RN 2024 · Procurador do Estado de 3ª Classe · Questão 59"
  },
  {
    "id": "real-cebraspe-pgern24-q61",
    "leiId": "codigo-penal",
    "numero": "16",
    "ref": "Código Penal · Art. 16",
    "area": "Penal",
    "q": "Marcos subtraiu para si, mediante grave ameaça, bens pertencentes a João. Depois de oferecida a denúncia e antes do seu recebimento, Marcos procurou a vítima e, de forma voluntária, restituiu-lhe os pertences subtraídos. Nesse caso hipotético, de acordo com o Código Penal (CP),",
    "alts": [
      "incide causa de diminuição de pena, haja vista o arrependimento eficaz do agente.",
      "a conduta de Marcos deverá ser considerada atípica, haja vista a devolução dos bens à vítima.",
      "não incide nenhuma causa de diminuição de pena, haja vista a natureza do delito praticado.",
      "incide causa de diminuição de pena, haja vista a desistência voluntária do agente.",
      "incide causa de diminuição de pena, haja vista o arrependimento posterior do agente."
    ],
    "certa": 2,
    "porque": "O arrependimento posterior só diminui a pena em crime sem violência ou grave ameaça à pessoa (Código Penal, art. 16); não cabe no roubo.",
    "origem": "real",
    "fonte": "Cebraspe · PGE/RN 2024 · Procurador do Estado de 3ª Classe · Questão 61"
  },
  {
    "id": "real-cebraspe-pgern24-q62",
    "leiId": "codigo-penal",
    "numero": "92",
    "ref": "Código Penal · Art. 92",
    "area": "Penal",
    "q": "Considerando-se os efeitos da condenação no direito penal, é correto afirmar que a perda do cargo público em razão de condenação criminal",
    "alts": [
      "exige motivação declarada na sentença, e a mudança de cargo durante a ação penal é relevante, uma vez que a penalidade não pode recair sobre o cargo ocupado pelo réu no momento da decisão, salvo se o novo cargo guardar correlação com o cargo anterior.",
      "é efeito automático da condenação, e a mudança de cargo durante a ação penal é irrelevante, uma vez que a penalidade pode recair sobre o cargo ocupado pelo réu no momento da decisão.",
      "não exige motivação declarada na sentença, e a mudança de cargo durante a ação penal é irrelevante, uma vez que a penalidade pode recair sobre o cargo ocupado pelo réu no momento da decisão.",
      "exige motivação declarada na sentença, e a mudança de cargo durante a ação penal é irrelevante, uma vez que a penalidade, em nenhuma hipótese, pode recair sobre o cargo ocupado pelo réu no momento da decisão.",
      "é efeito automático da condenação, e a mudança de cargo durante a ação penal é relevante, uma vez que a penalidade não pode recair sobre o cargo ocupado pelo réu no momento da decisão."
    ],
    "certa": 0,
    "porque": "A perda de cargo público é efeito específico da condenação e deve ser motivada na sentença (Código Penal, art. 92, I).",
    "origem": "real",
    "fonte": "Cebraspe · PGE/RN 2024 · Procurador do Estado de 3ª Classe · Questão 62"
  },
  {
    "id": "real-cebraspe-pgern24-q63",
    "leiId": "codigo-penal",
    "numero": "115",
    "ref": "Código Penal · Art. 115",
    "area": "Penal",
    "q": "Antônio foi denunciado e condenado à pena de 1 ano e 6 meses de detenção pela prática de um único delito, não sujeito ao regime da imprescritibilidade. Na data do fato delituoso, Antônio tinha 20 anos de idade e era réu primário. A condenação transitou em julgado para a acusação em 9/12/2021 e, para ambas as partes (acusação e defesa), em 24/1/2023. Nessa situação hipotética, de acordo com o CP e a atual jurisprudência do STF, a prescrição da pretensão executória",
    "alts": [
      "consumou-se em 8/12/2023.",
      "será consumada em 8/12/2025.",
      "será consumada em 23/1/2027.",
      "será consumada em 23/1/2025.",
      "será consumada em 23/7/2024."
    ],
    "certa": 3,
    "porque": "A prescrição é reduzida de metade para quem tinha menos de 21 anos na data do fato (Código Penal, art. 115).",
    "origem": "real",
    "fonte": "Cebraspe · PGE/RN 2024 · Procurador do Estado de 3ª Classe · Questão 63"
  },
  {
    "id": "real-cebraspe-pgern24-q64",
    "leiId": "codigo-penal",
    "numero": "159",
    "ref": "Código Penal · Art. 159",
    "area": "Penal",
    "q": "Marcos e três comparsas sequestraram uma pessoa de 55 anos de idade, com a finalidade de obterem vantagem como condição ou preço do resgate. Após três dias do cometimento do crime, Marcos se arrependeu e indicou a localização do cativeiro à polícia, permitindo que a vítima fosse libertada com vida. Considerando o crime praticado na situação hipotética apresentada, assinale a opção correta.",
    "alts": [
      "Marcos não tem direito à redução da pena pela colaboração efetiva com a polícia, pois ela foi feita após 24 horas do cometimento do crime.",
      "Eventual deficiência da vítima seria um fator que qualificaria o crime.",
      "Eventual lesão corporal de natureza leve causada à vítima seria um fato que qualificaria o crime.",
      "A adequação típica da conduta independe do prazo de duração do sequestro.",
      "A idade da vítima, no caso, não é fator que qualifica o crime."
    ],
    "certa": 4,
    "porque": "Na extorsão mediante sequestro, a qualificadora por idade vale para vítima maior de 60 anos (Código Penal, art. 159, § 1º), não aos 55.",
    "origem": "real",
    "fonte": "Cebraspe · PGE/RN 2024 · Procurador do Estado de 3ª Classe · Questão 64"
  },
  {
    "id": "real-cebraspe-pgern24-q66",
    "leiId": "codigo-penal",
    "numero": "327",
    "ref": "Código Penal · Art. 327",
    "area": "Penal",
    "q": "Em relação aos crimes contra a administração pública, assinale a opção correta à luz da jurisprudência dos tribunais superiores.",
    "alts": [
      "Comete o crime de corrupção passiva médico do SUS que cobra de paciente pela utilização de máquina particular em procedimento custeado pelo SUS.",
      "Comete o crime de peculato servidor público que recebe a remuneração pelo cargo que ocupa sem que tenha executado, como contraprestação, o serviço inerente ao cargo, em razão do abandono de suas funções.",
      "Funcionário público que exige tributo indevido comete o delito de excesso de exação, punível em sua forma dolosa ou culposa.",
      "A causa de aumento de pena prevista para os crimes contra a administração pública praticados por ocupantes de cargos em comissão não se aplica aos dirigentes de autarquias.",
      "Não é admitida a aplicação do princípio da insignificância no caso de contrabando de cigarros."
    ],
    "certa": 3,
    "porque": "O aumento de pena para ocupante de cargo em comissão não se aplica a dirigentes de autarquias (Código Penal, art. 327, § 2º).",
    "origem": "real",
    "fonte": "Cebraspe · PGE/RN 2024 · Procurador do Estado de 3ª Classe · Questão 66"
  },
  {
    "id": "real-cebraspe-pgern24-q69",
    "leiId": "cpp",
    "numero": "28",
    "ref": "CPP · Art. 28",
    "area": "Penal",
    "q": "Com base no Código de Processo Penal (CPP), assinale a opção correta em relação ao inquérito policial e à ação penal.",
    "alts": [
      "Não se admite a oferta de acordo de não persecução penal ao investigado reincidente, ainda que insignificante a infração penal pretérita.",
      "Em razão da natureza inquisitória do procedimento investigatório criminal, o ofendido não poderá requerer a realização de diligências durante o inquérito.",
      "Depois de ordenado o arquivamento do inquérito policial pela autoridade judiciária por falta de base para a denúncia, a autoridade policial não poderá proceder a novas pesquisas se de outras provas tiver notícia.",
      "Ordenado o arquivamento do inquérito policial, o Ministério Público comunicará esse fato à vítima e encaminhará os autos à instância de revisão ministerial, para homologação.",
      "A representação do ofendido, como condição para oferecimento da denúncia, é retratável até o recebimento desta."
    ],
    "certa": 3,
    "porque": "Ordenado o arquivamento do inquérito, o MP comunica a vítima e remete os autos à revisão ministerial para homologação (CPP, art. 28).",
    "origem": "real",
    "fonte": "Cebraspe · PGE/RN 2024 · Procurador do Estado de 3ª Classe · Questão 69"
  },
  {
    "id": "real-cebraspe-pgern24-q76",
    "leiId": "constituicao-federal",
    "numero": "100",
    "ref": "CF/88 · Art. 100",
    "area": "Constitucional",
    "q": "A respeito de precatórios, julgue os itens seguintes com base na Constituição Federal de 1988 e no entendimento jurisprudencial do STF. I É exemplificativo o rol de hipóteses previstas no texto constitucional que autoriza o sequestro de verbas públicas para pagamento de precatório. II A cessão de precatório de natureza alimentar altera a natureza deste último em desfavor do cessionário, que, por sua vez, passará a constar na categoria não preferencial de pagamento dos precatórios. III Em caso de colapso financeiro de estado, a União poderá, em juízo exclusivamente discricionário e conforme disciplina legal, assumir o pagamento dos precatórios daquele estado, refinanciando diretamente seus débitos. IV Incidem juros de mora no período compreendido entre a data da realização dos cálculos e a da expedição do precatório. Assinale a opção correta.",
    "alts": [
      "Apenas os itens I e II estão certos.",
      "Apenas os itens I e IV estão certos.",
      "Apenas os itens II e III estão certos.",
      "Apenas os itens III e IV estão certos.",
      "Todos os itens estão certos."
    ],
    "certa": 3,
    "porque": "Em colapso financeiro estadual, a União pode assumir e refinanciar precatórios do estado, e incidem juros de mora entre os cálculos e a expedição do precatório (CF, art. 100).",
    "origem": "real",
    "fonte": "Cebraspe · PGE/RN 2024 · Procurador do Estado de 3ª Classe · Questão 76"
  },
  {
    "id": "real-cebraspe-pgern24-q79",
    "leiId": "constituicao-federal",
    "numero": "165",
    "ref": "CF/88 · Art. 165",
    "area": "Constitucional",
    "q": "Considerando o disposto na Constituição Federal de 1988 e na LRF, assinale a opção correta a respeito das leis orçamentárias.",
    "alts": [
      "O refinanciamento da dívida pública constará separadamente na lei de diretrizes orçamentárias (LDO).",
      "A lei de diretrizes orçamentárias (LDO) compreenderá o orçamento fiscal e o orçamento de investimento das empresas em que os entes federados, direta ou indiretamente, detenham a maioria do capital social com direito a voto.",
      "A lei de diretrizes orçamentárias (LDO) deve dispor acerca de normas relativas ao controle de custos e à avaliação dos resultados dos programas financiados com recursos dos orçamentos.",
      "A lei orçamentária anual (LOA) não poderá conter crédito com finalidade imprecisa ou com dotação ilimitada nem previsões de despesas para exercícios seguintes.",
      "A lei que instituir o plano plurianual (PPA) deverá ser acompanhada de demonstrativo regionalizado do efeito sobre as receitas e despesas decorrente de isenções, anistias, remissões, subsídios e benefícios de natureza financeira, tributária e creditícia."
    ],
    "certa": 2,
    "porque": "A LDO dispõe sobre controle de custos e avaliação dos resultados dos programas financiados pelos orçamentos (CF, art. 165, § 2º).",
    "origem": "real",
    "fonte": "Cebraspe · PGE/RN 2024 · Procurador do Estado de 3ª Classe · Questão 79"
  },
  {
    "id": "real-cebraspe-pgern24-q80",
    "leiId": "constituicao-federal",
    "numero": "146",
    "ref": "CF/88 · Art. 146",
    "area": "Tributário",
    "q": "No que diz respeito ao Sistema Tributário Nacional, assinale a opção correta de acordo com a Constituição Federal de 1988 (CF) e o entendimento jurisprudencial do STF.",
    "alts": [
      "Lei complementar não pode definir tratamento tributário diferenciado e favorecido para microempresas e empresas de pequeno porte, sob pena de violar o princípio da livre concorrência e da igualdade tributária, conforme entendimento consolidado no âmbito do STF.",
      "A União, os estados, o Distrito Federal e os municípios poderão instituir taxas em razão do exercício do poder de polícia ou pela utilização efetiva ou potencial de serviços públicos específicos e divisíveis, todavia, de acordo com o entendimento do STF, taxa cobrada exclusivamente em razão dos serviços públicos de coleta, remoção e tratamento ou destinação de lixo ou resíduos provenientes de imóveis viola a CF.",
      "Sempre que possível, os impostos terão caráter pessoal e serão graduados segundo a capacidade econômica do contribuinte, facultado à administração tributária, especificamente para conferir efetividade a esses objetivos, identificar, respeitados os direitos individuais, e nos termos da lei, o patrimônio, os rendimentos e as atividades econômicas do contribuinte; desse modo, de acordo com o entendimento do STF, é constitucional lei que estabeleça alíquotas progressivas para o imposto de transmissão inter vivos de bens imóveis (ITBI) com base no valor venal do imóvel.",
      "Cabe a lei complementar estabelecer normas gerais em matéria de legislação tributária, especialmente sobre obrigação, lançamento, crédito, prescrição e decadência tributários.",
      "O STF decidiu ser constitucional a adoção, no cálculo do valor de taxa, de um ou mais elementos da base de cálculo própria de determinado imposto, ainda que haja integral identidade entre uma base e outra."
    ],
    "certa": 3,
    "porque": "Cabe a lei complementar estabelecer normas gerais sobre obrigação, lançamento, crédito, prescrição e decadência tributários (CF, art. 146, III, b).",
    "origem": "real",
    "fonte": "Cebraspe · PGE/RN 2024 · Procurador do Estado de 3ª Classe · Questão 80"
  },
  {
    "id": "real-cebraspe-pgern24-q81",
    "leiId": "constituicao-federal",
    "numero": "150",
    "ref": "CF/88 · Art. 150",
    "area": "Tributário",
    "q": "Uma sociedade de economia mista de determinado estado, prestadora de serviços com fins lucrativos, ajuizou ação declaratória de imunidade tributária perante a justiça estadual, requerendo o reconhecimento judicial da mutação constitucional quanto à aplicação da alínea “a” do inciso VI do art. 150 da CF, que versa acerca da imunidade recíproca entre os entes da Federação, ao vedar a instituição de “impostos sobre patrimônio, renda ou serviços uns dos outros”. A referida sociedade de economia mista sustentou que é prestadora de serviço público essencial e que efetua cobrança de tarifas de seus usuários, mas que isso não impede o reconhecimento da imunidade, uma vez que, embora reparta esporadicamente lucros entre seus acionistas, sua atividade é exercida em regime de monopólio estatal, de modo que entendia fazer jus ao reconhecimento da imunidade recíproca. Nessa situação hipotética, conforme o entendimento jurisprudencial do STF, a sociedade de economia mista em questão",
    "alts": [
      "não faz jus à imunidade recíproca, porque, embora o intuito lucrativo e a cobrança de tarifa do usuário não sejam fatores impeditivos ao reconhecimento da imunidade, a política de distribuição de lucros entre acionistas privados, mesmo que em caráter esporádico, lhe retira a imunidade tributária.",
      "faz jus ao reconhecimento da imunidade recíproca, uma vez que exerce sua atividade em regime de monopólio, o que, por si só, assegura o reconhecimento da imunidade no caso.",
      "faz jus à imunidade recíproca, uma vez que a cobrança de tarifas dos usuários não é fator impeditivo ao reconhecimento da imunidade, mesmo que a sociedade tenha fins lucrativos e haja repartição esporádica de lucros entre seus acionistas privados.",
      "não faz jus à imunidade recíproca, por exigir tarifa de seus usuários e por ter fins lucrativos, o que viola a CF, não podendo haver conflito interno entre normas constitucionais.",
      "não faz jus à imunidade recíproca, por não estar abrangida pelas exceções estabelecidas expressamente na CF, as quais incluem, por exemplo, as autarquias e fundações instituídas e mantidas pelo poder público."
    ],
    "certa": 0,
    "porque": "Sociedade de economia mista que distribui lucros a acionistas privados não goza da imunidade recíproca (CF, art. 150, VI, a).",
    "origem": "real",
    "fonte": "Cebraspe · PGE/RN 2024 · Procurador do Estado de 3ª Classe · Questão 81"
  },
  {
    "id": "real-cebraspe-pgern24-q88",
    "leiId": "ctn",
    "numero": "116",
    "ref": "CTN · Art. 116",
    "area": "Tributário",
    "q": "De acordo com o art. 116, parágrafo único, do CTN (chamada de norma de combate à evasão fiscal), a autoridade administrativa poderá desconsiderar atos ou negócios jurídicos praticados com a finalidade de dissimular a ocorrência do fato gerador do tributo ou a natureza dos elementos constitutivos da obrigação tributária, observados os procedimentos a serem estabelecidos em lei ordinária. Com relação a tal norma, assinale a opção correta à luz do entendimento do STF.",
    "alts": [
      "A norma de combate à evasão fiscal não representa ofensa aos princípios da legalidade, da legalidade estrita em direito tributário e da separação dos Poderes, sendo, todavia, viável ao contribuinte optar pelo caminho da elisão fiscal, em que há diminuição lícita dos valores tributários devidos, pois o contribuinte evita relação jurídica que faria originar obrigação tributária, o que não ocorre na evasão fiscal, em que o contribuinte atua de forma a ocultar fato gerador materializado para omitir-se do pagamento da obrigação tributária devida.",
      "A norma de combate à evasão fiscal foi considerada inconstitucional pelo STF, por violar o princípio da separação dos Poderes, considerando-se que o ordenamento jurídico brasileiro adota o sistema inglês, de jurisdição una ou do controle judicial, de maneira que todos os litígios, seja administrativos, seja de interesses exclusivamente privados, devem ser resolvidos pelo Poder Judiciário, que é o único capaz de produzir decisões definitivas com força de coisa julgada.",
      "A norma de combate à evasão fiscal permite à autoridade fiscal tributar fato gerador não ocorrido e previsto em lei, além de autorizar o agente fiscal a preencher eventuais lacunas legais com a interpretação analógica, permitida pelo CTN.",
      "A norma de combate à evasão fiscal autoriza a tributação com base na intenção do que poderia estar sendo supostamente encoberto por uma forma jurídica, totalmente legal, mas que estaria ensejando pagamento de imposto menor, tributando mesmo que não haja lei para caracterizar tal fato gerador.",
      "A norma de combate à evasão fiscal proíbe o contribuinte de buscar, por vias legítimas e comportamentos coerentes com a ordem jurídica, economia fiscal, realizando suas atividades de forma menos onerosa e, assim, deixando de pagar tributos quando não configurado fato gerador cuja ocorrência tenha sido licitamente evitada."
    ],
    "certa": 0,
    "porque": "A autoridade pode desconsiderar atos que dissimulem o fato gerador (CTN, art. 116, parágrafo único), sem impedir a elisão fiscal lícita.",
    "origem": "real",
    "fonte": "Cebraspe · PGE/RN 2024 · Procurador do Estado de 3ª Classe · Questão 88"
  },
  {
    "id": "real-cebraspe-pgern24-q92",
    "leiId": "constituicao-federal",
    "numero": "201",
    "ref": "CF/88 · Art. 201",
    "area": "Previdenciário",
    "q": "Considerando o disposto na CF, assinale a opção correta acerca das regras do regime geral de previdência social (RGPS).",
    "alts": [
      "A Constituição Federal assegura a contagem de tempo de contribuição fictício para efeito de concessão dos benefícios previdenciários, desde que enquadrados nos casos expressamente nela previstos.",
      "É vedada a filiação ao RGPS, na qualidade de segurado facultativo, de pessoa participante de regime próprio de previdência.",
      "O RGPS é um sistema de capitalização, de caráter contributivo e facultativo, observados critérios que preservem o equilíbrio financeiro e atuarial.",
      "As regras do RGPS aplicam-se exclusivamente aos trabalhadores da iniciativa privada, não sendo cabível a observância no regime próprio de previdência social (RPPS), ainda que de forma subsidiária, de requisitos e critérios fixados para o RGPS.",
      "O desemprego involuntário é objeto de proteção e cobertura pelo RGPS."
    ],
    "certa": 1,
    "porque": "É vedada a filiação ao RGPS como segurado facultativo de participante de regime próprio (CF, art. 201, § 5º).",
    "origem": "real",
    "fonte": "Cebraspe · PGE/RN 2024 · Procurador do Estado de 3ª Classe · Questão 92"
  },
  {
    "id": "real-cebraspe-pgern24-q93",
    "leiId": "previdencia",
    "numero": "16",
    "ref": "Lei 8.213/1991 · Art. 16",
    "area": "Previdenciário",
    "q": "Em relação aos beneficiários do RGPS, assinale a opção correta.",
    "alts": [
      "É permitida a inscrição post mortem de segurado contribuinte individual e de segurado facultativo, desde que haja o pagamento das contribuições em atraso acrescido de pagamento de juros e correção monetária, nos termos da lei.",
      "Os beneficiários do RGPS classificam-se como segurados, dependentes e designados.",
      "Não se admite, em qualquer hipótese, que a prova de união estável e de dependência econômica seja feita exclusivamente por prova testemunhal.",
      "A inscrição do dependente é feita por indicação do segurado quando da filiação ao RGPS.",
      "Exclui-se definitivamente da condição de dependente aquele que for condenado criminalmente por sentença transitada em julgado pela prática de homicídio doloso contra o segurado do qual era dependente."
    ],
    "certa": 4,
    "porque": "Perde definitivamente a condição de dependente quem for condenado por homicídio doloso contra o segurado (Lei 8.213/1991, art. 16, § 7º).",
    "origem": "real",
    "fonte": "Cebraspe · PGE/RN 2024 · Procurador do Estado de 3ª Classe · Questão 93"
  },
  {
    "id": "real-cebraspe-pgern24-q94",
    "leiId": "previdencia",
    "numero": "103-A",
    "ref": "Lei 8.213/1991 · Art. 103-A",
    "area": "Previdenciário",
    "q": "Acerca das regras de prescrição e decadência no âmbito do RGPS, julgue os itens seguintes. I É de 5 anos o prazo de decadência do direito ou da ação do segurado ou beneficiário para a revisão do ato de concessão, indeferimento, cancelamento ou cessação de benefício e do ato de deferimento, indeferimento ou não concessão de revisão de benefício. II O direito da previdência social de anular os atos administrativos de que decorram efeitos favoráveis para os seus beneficiários decai em 10 anos, contados da data em que os atos foram praticados, salvo em caso de comprovada má-fé. III O prazo de decadência do direito ou da ação do segurado ou beneficiário para a revisão do ato de concessão de benefício é contado a partir data do deferimento do pedido na via administrativa. Assinale a opção correta.",
    "alts": [
      "Nenhum item está certo.",
      "Apenas o item I está certo.",
      "Apenas o item II está certo.",
      "Apenas o item III está certo.",
      "Todos os itens estão certos."
    ],
    "certa": 2,
    "porque": "Decai em 10 anos o direito da Previdência de anular ato favorável ao beneficiário, salvo má-fé (Lei 8.213/1991, art. 103-A).",
    "origem": "real",
    "fonte": "Cebraspe · PGE/RN 2024 · Procurador do Estado de 3ª Classe · Questão 94"
  },
  {
    "id": "real-cebraspe-pgern24-q95",
    "leiId": "previdencia",
    "numero": "58",
    "ref": "Lei 8.213/1991 · Art. 58",
    "area": "Previdenciário",
    "q": "No que se refere às disposições gerais acerca dos benefícios do RGPS, julgue os itens que se seguem. I Não se poderá conceder aposentadoria por invalidez ou auxílio por incapacidade temporária ao segurado que, no momento de filiação ao RGPS, já era portador de doença preexistente, ainda que a incapacidade sobrevenha por motivo de progressão ou agravamento da doença. II A comprovação da efetiva exposição do segurado a agentes nocivos será feita mediante formulário, na forma estabelecida pelo Instituto Nacional do Seguro Social (INSS), emitido pela empresa ou seu preposto, com base em laudo técnico de condições ambientais do trabalho, expedido por médico do trabalho ou engenheiro de segurança do trabalho, nos termos da legislação trabalhista. III O salário-maternidade é devido à segurada da previdência social, durante 120 dias, com início no período entre 28 dias antes do parto e a data de ocorrência deste, não sendo possível a concessão para as hipóteses de guarda judicial. IV Para a concessão de pensão previdenciária por morte, aplica-se a lei vigente na data do óbito do segurado. Assinale a opção correta.",
    "alts": [
      "Apenas os itens I e II estão certos.",
      "Apenas os itens I e III estão certos.",
      "Apenas os itens II e IV estão certos.",
      "Apenas os itens III e IV estão certos.",
      "Todos os itens estão certos."
    ],
    "certa": 2,
    "porque": "A exposição a agentes nocivos se comprova por formulário da empresa com base em laudo técnico (Lei 8.213/1991, art. 58, § 1º).",
    "origem": "real",
    "fonte": "Cebraspe · PGE/RN 2024 · Procurador do Estado de 3ª Classe · Questão 95"
  },
  {
    "id": "real-cebraspe-pgern24-q96",
    "leiId": "constituicao-federal",
    "numero": "40",
    "ref": "CF/88 · Art. 40",
    "area": "Previdenciário",
    "q": "Considerando a Emenda Constitucional (EC) n.º 103/2019, assinale a opção correta, no que se refere ao regime próprio de previdência social (RPPS).",
    "alts": [
      "É permitida a existência de mais de um RPPS e de mais de um órgão ou entidade gestora desse regime em cada ente federativo, para contemplar os membros do Poder Judiciário, do Ministério Público e das Defensorias Públicas.",
      "Ao agente público ocupante exclusivamente de cargo em comissão declarado em lei de livre nomeação e exoneração, de outro cargo temporário ou de emprego público, aplica-se o RGPS, ressalvado o ocupante de mandato eletivo.",
      "O RPPS dos servidores titulares de cargos efetivos terá caráter contributivo e solidário, mediante contribuição do respectivo ente federativo e de servidores ativos e aposentados, sendo facultada a contribuição de pensionistas, observados critérios que preservem o equilíbrio financeiro e atuarial.",
      "Um ente federativo pode, de acordo com critérios estabelecidos em lei, conceder abono de permanência para o servidor titular de cargo efetivo que tenha completado as exigências para a aposentadoria voluntária e opte por permanecer em atividade até completar a idade para aposentadoria compulsória.",
      "As regras para cálculo de proventos de aposentadoria no âmbito dos estados, do Distrito Federal e dos municípios, assim como o reajustamento dos benefícios previdenciários, serão disciplinados de acordo com as regras estabelecidas no RGPS."
    ],
    "certa": 3,
    "porque": "O ente pode conceder abono de permanência ao servidor que completou os requisitos da aposentadoria voluntária e segue em atividade (CF, art. 40, § 19).",
    "origem": "real",
    "fonte": "Cebraspe · PGE/RN 2024 · Procurador do Estado de 3ª Classe · Questão 96"
  },
  {
    "id": "real-cebraspe-pgern24-q97",
    "leiId": "constituicao-federal",
    "numero": "40",
    "ref": "CF/88 · Art. 40",
    "area": "Previdenciário",
    "q": "Em relação à previdência complementar, assinale a opção correta.",
    "alts": [
      "O regime de previdência complementar oferecerá plano de benefícios em diversas modalidades de contribuição, conforme critérios a serem definidos pela lei instituidora do respectivo ente federativo.",
      "A instituição do regime de previdência complementar em determinado estado resulta na filiação obrigatória dos servidores públicos ocupantes de cargo efetivo nesse estado.",
      "A CF atribuiu à União, aos estados, ao Distrito Federal e aos municípios a competência para instituir, por lei de iniciativa do respectivo Poder Executivo, regime de previdência complementar para servidores públicos ocupantes de cargo efetivo.",
      "A efetivação do regime de previdência complementar no âmbito da União, dos estados e do Distrito Federal ocorrerá exclusivamente por intermédio de entidade fechada de previdência complementar, ao passo que, nos municípios, a efetivação também poderá ocorrer por meio de entidade aberta de previdência complementar.",
      "A EC n.º 103/2019 facultou aos estados, ao Distrito Federal e aos municípios a instituição do regime de previdência complementar."
    ],
    "certa": 2,
    "porque": "União, estados, DF e municípios instituem previdência complementar dos servidores por lei de iniciativa do Executivo (CF, art. 40, § 14).",
    "origem": "real",
    "fonte": "Cebraspe · PGE/RN 2024 · Procurador do Estado de 3ª Classe · Questão 97"
  },
  {
    "id": "real-cebraspe-pgern24-q98",
    "leiId": "previdencia",
    "numero": "96",
    "ref": "Lei 8.213/1991 · Art. 96",
    "area": "Previdenciário",
    "q": "De acordo com a Lei n.º 8.213/1991, assinale a opção correta acerca da contagem recíproca do tempo de contribuição.",
    "alts": [
      "É permitida a desaverbação de tempo em RPPS para fins de contagem recíproca perante o RGPS quando o tempo averbado tiver gerado a concessão de vantagens remuneratórias ao servidor público em atividade.",
      "É permitida a contagem recíproca de tempo de serviço público e de atividade privada, quando concomitantes, mas o tempo de serviço utilizado não será contado por um sistema para concessão de aposentadoria pelo outro.",
      "É vedada a contagem recíproca de tempo de contribuição do RGPS por RPPS sem a emissão da Certidão de Tempo de Contribuição (CTC) correspondente, ainda que o tempo de contribuição referente ao RGPS tenha sido prestado pelo servidor público ao próprio ente instituidor.",
      "A Certidão de Tempo de Contribuição (CTC) poderá ser emitida por RPPS ao servidor ocupante de cargo efetivo em exercício.",
      "É vedada a emissão de Certidão de Tempo de Contribuição (CTC) com o registro exclusivo de tempo de serviço, sem a comprovação de contribuição efetiva, exceto para o segurado empregado, empregado doméstico e segurado especial que tenham exercido atividade rural de subsistência em regime de economia familiar."
    ],
    "certa": 2,
    "porque": "A contagem recíproca exige a Certidão de Tempo de Contribuição correspondente (Lei 8.213/1991, art. 96).",
    "origem": "real",
    "fonte": "Cebraspe · PGE/RN 2024 · Procurador do Estado de 3ª Classe · Questão 98"
  }
];

// Instituto AOCP · TRF2 2024 (Analista Judiciário AJ/Adm e Técnico Adm, Tipo 1), caderno e gabarito definitivo oficiais (URLs e SHA-256 em ATRIBUICOES.md). FCC/Vunesp ficaram fora: sem caderno+gabarito definitivo públicos baixáveis.
// 62 questões; anuladas e sem artigo do pacote ficaram fora.
const QUESTOES_REAIS_AOCP_TRF2_2024: Questao[] = [
  {
    "id": "real-aocp-trf2ajaj24-q14",
    "leiId": "constituicao-federal",
    "numero": "5",
    "ref": "CF/88 · Art. 5º",
    "area": "Constitucional",
    "q": "Em relação aos direitos humanos e aos direitos fundamentais, analise as assertivas e assinale a alternativa que aponta a(s) correta(s). I. A imposição legal de manutenção de exemplares de Bíblias em escolas e bibliotecas públicas estaduais configura contrariedade à laicidade estatal e à liberdade religiosa consagrada pela Constituição da República de 1988. II. A plena proteção constitucional à liberdade de imprensa é consagrada pelo binômio liberdade com responsabilidade, vedada qualquer espécie de censura prévia. Admite-se a possibilidade posterior de análise e responsabilização, inclusive com remoção de conteúdo, por informações comprovadamente injuriosas, difamantes, caluniosas, mentirosas, e em relação a eventuais danos materiais e morais. Isso porque os direitos à honra, intimidade, vida privada e à própria imagem formam a proteção constitucional à dignidade da pessoa humana, salvaguardando um espaço íntimo intransponível por intromissões ilícitas externas. III. A entrada forçada em domicílio sem mandado judicial só é lícita, mesmo em período noturno, quando amparada em fundadas razões, devidamente justificadas “a posteriori”, que indiquem que dentro da casa ocorre situação de flagrante delito, sob pena de responsabilidade disciplinar, civil e penal do agente ou da autoridade, e de nulidade dos atos praticados. IV. Considere que determinado tratado internacional de direitos humanos foi aprovado pelo Congresso Nacional, mediante rito ordinário. Nesse caso, é correto afirmar que tal tratado será incorporado ao ordenamento jurídico pátrio com status de emenda constitucional.",
    "alts": [
      "Apenas III.",
      "Apenas II e III.",
      "Apenas I e IV.",
      "Apenas I, II e III.",
      "Apenas I, II e IV."
    ],
    "certa": 3,
    "porque": "Laicidade e liberdade religiosa, liberdade de imprensa sem censura prévia e inviolabilidade do domicílio estão no art. 5º; tratado de direitos humanos só vira emenda pelo rito do § 3º, não pelo rito ordinário.",
    "origem": "real",
    "fonte": "Instituto AOCP · TRF2 2024 · Analista Judiciário – Área Judiciária · Questão 14"
  },
  {
    "id": "real-aocp-trf2ajaj24-q15",
    "leiId": "inclusao",
    "numero": "6",
    "ref": "Lei 13.146/2015 · Art. 6º",
    "area": "Social",
    "q": "Segundo o disposto no Estatuto da Pessoa com Deficiência (Lei nº 13.146/2015), assinale a alternativa INCORRETA.",
    "alts": [
      "A avaliação da deficiência, quando necessária, será biopsicossocial, realizada por equipe multiprofissional e interdisciplinar e considerará, entre outros critérios, os fatores socioambientais, psicológicos e pessoais.",
      "A utilização do símbolo nacional de identificação de pessoas com deficiências ocultas não dispensa a apresentação de documento comprobatório da deficiência, caso seja solicitado pelo atendente ou pela autoridade competente.",
      "A deficiência não afeta a plena capacidade civil da pessoa, salvo para exercer o direito à guarda e à adoção, como adotante.",
      "A habilitação profissional pode ocorrer em empresas por meio de prévia formalização do contrato de emprego da pessoa com deficiência, que será considerada para o cumprimento da reserva de vagas prevista em lei, desde que por tempo determinado e concomitante com a inclusão profissional na empresa, observado o disposto em regulamento.",
      "Quanto à acessibilidade, o desenho universal será sempre tomado como regra de caráter geral."
    ],
    "certa": 2,
    "porque": "A alternativa incorreta é a que restringe a capacidade: a deficiência não afeta a plena capacidade civil, inclusive para guarda e adoção (Lei 13.146/2015, art. 6º).",
    "origem": "real",
    "fonte": "Instituto AOCP · TRF2 2024 · Analista Judiciário – Área Judiciária · Questão 15"
  },
  {
    "id": "real-aocp-trf2ajaj24-q17",
    "leiId": "processo-adm",
    "numero": "49-E",
    "ref": "Lei 9.784/1999 · Art. 49-E",
    "area": "Administrativo",
    "q": "Nos termos da Lei nº 9.784/1999, que regula o processo administrativo no âmbito da Administração Pública Federal, assinale a alternativa correta.",
    "alts": [
      "A decisão coordenada se aplica aos processos administrativos de licitação.",
      "Cada órgão ou entidade participante é responsável pela elaboração de documento específico sobre o tema atinente à respectiva competência, a fim de subsidiar os trabalhos e integrar o processo da decisão coordenada.",
      "É parte ilegítima para interpor recurso administrativo o cidadão, quanto a direitos ou interesses difusos.",
      "Os processos administrativos de que resultem sanções poderão ser revistos, no prazo de até cinco anos, a pedido ou de ofício, quando surgirem fatos novos ou circunstâncias relevantes suscetíveis de justificar a inadequação da sanção aplicada.",
      "O interessado não poderá desistir, ainda que parcialmente, do pedido formulado, mas poderá renunciar a direitos disponíveis."
    ],
    "certa": 1,
    "porque": "Na decisão coordenada, cada órgão ou entidade participante elabora documento específico sobre sua competência (Lei 9.784/1999, art. 49-E).",
    "origem": "real",
    "fonte": "Instituto AOCP · TRF2 2024 · Analista Judiciário – Área Judiciária · Questão 17"
  },
  {
    "id": "real-aocp-trf2ajaj24-q19",
    "leiId": "constituicao-federal",
    "numero": "37",
    "ref": "CF/88 · Art. 37",
    "area": "Administrativo",
    "q": "Tizio é servidor público federal e, ao conversar com seu colega de trabalho sobre as dificuldades que a saúde pública enfrenta diuturnamente, pergunta-lhe sobre a possibilidade de esse serviço ser prestado por fundação pública. Diante da dúvida de Tizio, é correto afirmar que",
    "alts": [
      "somente uma autarquia poderia se dedicar à prestação de serviços públicos de saúde.",
      "caso a prestação de serviços públicos de saúde seja realizada por fundação pública de direito privado, a relação jurídica mantida com seus funcionários será estatutária.",
      "ainda que a Constituição da República Federativa do Brasil possibilite que a iniciativa privada participe de forma complementar do Sistema Único de Saúde, no âmbito da Administração Pública, a prestação de tal serviço somente é possível de forma direta, não se admitindo a descentralização.",
      "a fundação pública de direito privado pode se dedicar à prestação de serviços públicos de saúde.",
      "não é possível a instituição de fundação pública de direito privado pelo poder público, motivo pelo qual somente uma fundação pública de direito público poderia se dedicar à prestação de serviços públicos de saúde."
    ],
    "certa": 3,
    "porque": "A Constituição admite fundação pública (art. 37, XIX); fundação pública de direito privado pode prestar serviço público de saúde.",
    "origem": "real",
    "fonte": "Instituto AOCP · TRF2 2024 · Analista Judiciário – Área Judiciária · Questão 19"
  },
  {
    "id": "real-aocp-trf2ajaj24-q22",
    "leiId": "constituicao-federal",
    "numero": "97",
    "ref": "CF/88 · Art. 97",
    "area": "Constitucional",
    "q": "Considerando a temática controle de constitucionalidade, assinale a alternativa correta.",
    "alts": [
      "O Ato das Disposições Constitucionais Transitórias (ADCT), por ser mera regra de transição do regime constitucional, não pode servir como parâmetro ou paradigma de confronto para a análise de constitucionalidade de lei ou ato normativo em sede de controle concentrado.",
      "Havendo violação ao exercício de direito fundamental, o Supremo Tribunal Federal entende ser possível o controle concentrado ou difuso de constitucionalidade de normas produzidas pelo poder constituinte originário.",
      "O preâmbulo da Constituição da República Federativa do Brasil constitui norma central, ou seja, trata-se de norma de reprodução obrigatória na constituição estadual, tendo força normativa. Assim, pode servir como parâmetro ou paradigma de confronto para a análise de constitucionalidade.",
      "Não se admite, no sistema brasileiro, o controle jurisdicional de constitucionalidade material de projetos de lei (controle preventivo de normas em curso de formação).",
      "Para que o tribunal possa declarar constitucionalidade ou inconstitucionalidade de lei ou ato normativo do poder público, ou afastar sua incidência, no todo ou em parte, deve observar a cláusula de reserva de plenário."
    ],
    "certa": 3,
    "porque": "Declarar inconstitucionalidade exige maioria absoluta do tribunal ou do órgão especial: é a cláusula de reserva de plenário (CF, art. 97).",
    "origem": "real",
    "fonte": "Instituto AOCP · TRF2 2024 · Analista Judiciário – Área Judiciária · Questão 22"
  },
  {
    "id": "real-aocp-trf2ajaj24-q23",
    "leiId": "constituicao-federal",
    "numero": "109",
    "ref": "CF/88 · Art. 109",
    "area": "Constitucional",
    "q": "Em razão de ineficiência do aparato estatal para solucionar demanda que tramitava na Justiça Estadual envolvendo grave violação de direitos humanos e com a finalidade de assegurar o cumprimento de obrigações decorrentes de tratado internacional de direitos humanos do qual o Brasil é parte, foi suscitado, pela autoridade competente, o Incidente de Deslocamento de Competência (IDC) para a Justiça Federal. Como se sabe, tal instituto (IDC) foi inserido na Constituição da República Federativa do Brasil por meio da Emenda Constitucional nº 45/2004. Em relação ao tema, assinale a alternativa correta.",
    "alts": [
      "A expressão “grave violação dos direitos humanos”, embora não remeta a um rol taxativo e restritivo, é plenamente identificável, na medida em que o rol de direitos deve ser definido com fundamento nas normas consuetudinárias internacionais ou nos tratados e instrumentos normativos internacionais dos quais o Brasil seja signatário.",
      "A criação do IDC agride o princípio do juiz natural sob a vertente de proibição de criação de juízo ex post facto ou direcionado a caso específico.",
      "Caso se trate de processo de competência do tribunal do júri, é vedado suscitar o IDC para a Justiça Federal.",
      "O IDC deve ser suscitado pelo Procurador-Geral da República perante o presidente do Tribunal Regional Federal competente que, acolhendo o pedido, designará o juiz federal para processar e julgar o caso.",
      "As investigações e os processos sobre delitos cometidos anteriormente à edição da Emenda Constitucional nº 45/2004 podem ser objeto do IDC, não havendo violação à cláusula do juiz natural."
    ],
    "certa": 0,
    "porque": "O IDC do art. 109, § 5º, é suscitado pelo Procurador-Geral da República perante o STJ; delitos anteriores à EC 45/2004 também podem ser deslocados, sem ofensa ao juiz natural.",
    "origem": "real",
    "fonte": "Instituto AOCP · TRF2 2024 · Analista Judiciário – Área Judiciária · Questão 23"
  },
  {
    "id": "real-aocp-trf2ajaj24-q24",
    "leiId": "codigo-civil",
    "numero": "71",
    "ref": "CC · Art. 71",
    "area": "Civil",
    "q": "Joaquim reside no município de Niterói e, durante a semana, desloca-se todos os dias à cidade do Rio de Janeiro, pois é servidor público deste último município. Aos finais de semana, dirige-se para a cidade de Petrópolis, pois possui uma loja de produtos artesanais na região, sendo conhecido como um exímio comerciante. Diante da situação apresentada, é correto afirmar que pode(m) ser considerado(s) domicílio(s) de Joaquim",
    "alts": [
      "Niterói, Rio de Janeiro e Petrópolis.",
      "Rio de Janeiro e Petrópolis, apenas.",
      "Niterói e Rio de Janeiro, apenas.",
      "Niterói, apenas.",
      "Rio de Janeiro, apenas."
    ],
    "certa": 0,
    "porque": "Quem tem diversas residências onde alternadamente vive tem domicílio em qualquer delas (CC, art. 71); somam-se ainda os domicílios profissional e de exercício de atividade.",
    "origem": "real",
    "fonte": "Instituto AOCP · TRF2 2024 · Analista Judiciário – Área Judiciária · Questão 24"
  },
  {
    "id": "real-aocp-trf2ajaj24-q25",
    "leiId": "codigo-civil",
    "numero": "12",
    "ref": "CC · Art. 12",
    "area": "Civil",
    "q": "De acordo com o Código Civil e o entendimento dos Tribunais Superiores, assinale a alternativa correta.",
    "alts": [
      "Far-se-á averbação em registro público da sentença declaratória de ausência e de morte presumida.",
      "Depende de prova do prejuízo a indenização pela publicação não autorizada de imagem de pessoa com fins econômicos ou comerciais.",
      "A pretensão de reconhecimento de ofensa a direito da personalidade é imprescritível.",
      "No âmbito do abuso da personalidade jurídica, entende-se por desvio de finalidade a ausência de separação de fato entre os patrimônios da sociedade e do sócio/administrador.",
      "A prescrição pode ser interrompida por qualquer interessado, sendo que a interrupção produzida contra o principal devedor não prejudica o fiador."
    ],
    "certa": 2,
    "porque": "Direitos da personalidade são protegidos pelo art. 12 do CC e a pretensão de reconhecimento da ofensa é imprescritível.",
    "origem": "real",
    "fonte": "Instituto AOCP · TRF2 2024 · Analista Judiciário – Área Judiciária · Questão 25"
  },
  {
    "id": "real-aocp-trf2ajaj24-q26",
    "leiId": "codigo-civil",
    "numero": "121",
    "ref": "CC · Art. 121",
    "area": "Civil",
    "q": "Em relação ao disposto no Código Civil, informe se é verdadeiro (V) ou falso (F) o que se afirma a seguir e assinale a alternativa com a sequência correta. ( ) Considera-se condição a cláusula que, derivando exclusivamente da vontade das partes, subordina o efeito do negócio jurídico a evento futuro e incerto. ( ) O encargo não suspende a aquisição nem o exercício do direito, salvo quando expressamente imposto no negócio jurídico, pelo disponente, como condição suspensiva. ( ) É anulável o negócio jurídico simulado, mas subsistirá o que se dissimulou, se válido for na substância e na forma. ( ) O estado de perigo resta configurado quando uma pessoa, sob premente necessidade, se obriga a prestação manifestamente desproporcional ao valor da prestação oposta.",
    "alts": [
      "V – F – V – F.",
      "V – V – F – F.",
      "V – F – F – V.",
      "F – F – V – V.",
      "F – V – F – F."
    ],
    "certa": 1,
    "porque": "Condição é cláusula que subordina o efeito do negócio a evento futuro e incerto (CC, art. 121) e o encargo, em regra, não suspende aquisição nem exercício do direito.",
    "origem": "real",
    "fonte": "Instituto AOCP · TRF2 2024 · Analista Judiciário – Área Judiciária · Questão 26"
  },
  {
    "id": "real-aocp-trf2ajaj24-q27",
    "leiId": "estatuto-idoso",
    "numero": "77",
    "ref": "Estatuto da Pessoa Idosa · Art. 77",
    "area": "Social",
    "q": "Nos termos do disposto no Estatuto da Pessoa Idosa (Lei nº 10.741/2003), assinale a alternativa INCORRETA.",
    "alts": [
      "Entre as pessoas idosas, é assegurada prioridade especial aos maiores de 80 (oitenta) anos, atendendo-se suas necessidades sempre preferencialmente em relação às demais pessoas idosas.",
      "O envelhecimento é um direito personalíssimo e a sua proteção um direito social, nos termos da referida lei e da legislação vigente.",
      "Incumbe ao poder público fornecer às pessoas idosas, gratuitamente, medicamentos, especialmente os de uso continuado, assim como próteses, órteses e outros recursos relativos ao tratamento, habilitação ou reabilitação.",
      "Nos processos e procedimentos em que não for parte, atuará obrigatoriamente o Ministério Público na defesa dos direitos e interesses de que cuida a referida lei, hipóteses em que terá vista dos autos depois das partes, podendo juntar documentos, requerer diligências e produção de outras provas, usando os recursos cabíveis.",
      "A intimação do Ministério Público, em qualquer caso, será feita pessoalmente, sendo que a falta de intervenção do órgão ministerial não acarreta a nulidade do feito."
    ],
    "certa": 4,
    "porque": "A alternativa incorreta nega a nulidade: a falta de intervenção do Ministério Público acarreta a nulidade do feito (Estatuto da Pessoa Idosa, art. 77).",
    "origem": "real",
    "fonte": "Instituto AOCP · TRF2 2024 · Analista Judiciário – Área Judiciária · Questão 27"
  },
  {
    "id": "real-aocp-trf2ajaj24-q28",
    "leiId": "cpc",
    "numero": "48",
    "ref": "CPC · Art. 48",
    "area": "Processo",
    "q": "Nos termos do Código de Processo Civil (Lei nº 13.105/2015), assinale a alternativa correta.",
    "alts": [
      "A ação fundada em direito pessoal ou em direito real sobre bens imóveis será proposta, em regra, no foro de domicílio do réu.",
      "Havendo domicílio certo, o foro de domicílio do autor da herança, no Brasil, é o competente para o inventário, a partilha, a arrecadação, o cumprimento de disposições de última vontade, a impugnação ou anulação de partilha extrajudicial e para todas as ações em que o espólio for réu, ainda que o óbito tenha ocorrido no estrangeiro.",
      "A ação possessória imobiliária será proposta no foro de domicílio do réu, cujo juízo tem competência absoluta.",
      "Determina-se a competência pelo despacho que ordena a citação, ainda que proferido por juízo incompetente, sendo irrelevantes as modificações do estado de fato ou de direito ocorridas posteriormente, salvo quando suprimirem órgão judiciário ou alterarem a competência absoluta.",
      "É competente o foro de domicílio do autor para as causas em que seja parte a União."
    ],
    "certa": 1,
    "porque": "Inventário, partilha e ações em que o espólio é réu correm no foro de domicílio do autor da herança (CPC, art. 48).",
    "origem": "real",
    "fonte": "Instituto AOCP · TRF2 2024 · Analista Judiciário – Área Judiciária · Questão 28"
  },
  {
    "id": "real-aocp-trf2ajaj24-q29",
    "leiId": "cpc",
    "numero": "195",
    "ref": "CPC · Art. 195",
    "area": "Processo",
    "q": "Gilberto, analista judiciário na Justiça Federal, recém assumiu o cargo e pretende praticar os atos processuais de sua competência de acordo com a regra aplicável; além disso, deve certificar aqueles praticados em desconformidade. Considerando a intenção de Gilberto, assinale a alternativa que apresenta a prática de ato processual que está de acordo com o disposto no Código de Processo Civil (Lei nº 13.105/2015).",
    "alts": [
      "À parte, ao procurador, ao membro do Ministério Público, ao defensor público e aos auxiliares da justiça é vedado rubricar as folhas correspondentes aos atos em que intervierem.",
      "Os atos e os termos do processo serão assinados pelas pessoas que neles intervierem, e, quando essas não puderem ou não quiserem firmá-los, o escrivão ou o chefe de secretaria suprirá a assinatura por meio de ato ordinatório.",
      "Quando se tratar de processo total ou parcialmente documentado em autos eletrônicos, os atos processuais praticados na presença do juiz poderão ser produzidos e armazenados de modo integralmente digital em arquivo eletrônico inviolável, na forma da lei, mediante registro em termo, que será assinado exclusivamente pelo juiz, dispensada a assinatura pelos advogados das partes.",
      "Não se admitem nos atos e termos processuais espaços em branco, inclusive os que forem inutilizados, assim como entrelinhas, emendas ou rasuras.",
      "O registro de ato processual eletrônico deverá ser feito em padrões abertos, que atenderão aos requisitos de autenticidade, integridade, temporalidade, não repúdio, conservação e, nos casos que tramitem em segredo de justiça, confidencialidade, observada a infraestrutura de chaves públicas unificada nacionalmente, nos termos da lei."
    ],
    "certa": 4,
    "porque": "O registro de ato processual eletrônico é feito em padrões abertos, com autenticidade, integridade e confidencialidade no segredo de justiça (CPC, art. 195).",
    "origem": "real",
    "fonte": "Instituto AOCP · TRF2 2024 · Analista Judiciário – Área Judiciária · Questão 29"
  },
  {
    "id": "real-aocp-trf2ajaj24-q30",
    "leiId": "cpc",
    "numero": "942",
    "ref": "CPC · Art. 942",
    "area": "Processo",
    "q": "Nos termos do Código de Processo Civil (Lei nº 13.105/2015), é correto afirmar que a técnica de ampliação de julgamento ou de ampliação do colegiado se aplica ao julgamento não unânime proferido",
    "alts": [
      "no incidente de assunção de competência.",
      "no agravo de instrumento, quando houver reforma da decisão que julgar parcialmente o mérito.",
      "no incidente de resolução de demandas repetitivas.",
      "na remessa necessária.",
      "pelo plenário ou pela corte especial, nos tribunais."
    ],
    "certa": 1,
    "porque": "A ampliação do colegiado do art. 942 do CPC também se aplica ao agravo de instrumento que reforma decisão de julgamento parcial de mérito.",
    "origem": "real",
    "fonte": "Instituto AOCP · TRF2 2024 · Analista Judiciário – Área Judiciária · Questão 30"
  },
  {
    "id": "real-aocp-trf2ajaj24-q31",
    "leiId": "cpc",
    "numero": "998",
    "ref": "CPC · Art. 998",
    "area": "Processo",
    "q": "De acordo com o Código de Processo Civil (Lei nº 13.105/2015), assinale a alternativa correta.",
    "alts": [
      "O recorrente poderá, a qualquer tempo, sem a anuência do recorrido ou dos litisconsortes, desistir do recurso. Mas a desistência do recurso não impede a análise de questão cuja repercussão geral já tenha sido reconhecida e daquela objeto de julgamento de recursos extraordinários ou especiais repetitivos.",
      "Para aferição da tempestividade do recurso remetido pelo correio, será considerada como data de interposição a data do recebimento pela secretaria do juízo ou do tribunal.",
      "Certificado o trânsito em julgado, com menção expressa da data de sua ocorrência, o escrivão ou o chefe de secretaria, independentemente de despacho, providenciará a baixa dos autos ao juízo de origem, no prazo de quinze dias.",
      "Quando o pedido ou a defesa tiver mais de um fundamento e o juiz acolher apenas um deles, a apelação somente devolverá ao tribunal o conhecimento da matéria impugnada.",
      "Quando manifestamente protelatórios os embargos de declaração, o juiz ou o tribunal, em decisão fundamentada, condenará o embargante a pagar ao embargado multa não excedente a cinco por cento sobre o valor atualizado da causa."
    ],
    "certa": 0,
    "porque": "O recorrente pode desistir do recurso a qualquer tempo, sem anuência do recorrido; a desistência não impede a análise de repercussão geral ou repetitivos (CPC, art. 998).",
    "origem": "real",
    "fonte": "Instituto AOCP · TRF2 2024 · Analista Judiciário – Área Judiciária · Questão 31"
  },
  {
    "id": "real-aocp-trf2ajaj24-q32",
    "leiId": "codigo-penal",
    "numero": "14",
    "ref": "CP · Art. 14",
    "area": "Penal",
    "q": "Acerca da teoria do crime, informe se é verdadeiro (V) ou falso (F) o que se afirma a seguir e assinale a alternativa com a sequência correta. ( ) Através dos ensinamentos da doutrina moderna, a tipicidade penal engloba a tipicidade formal e a tipicidade material, passando a permitir, por exemplo, o reconhecimento da insignificância como hipótese de atipicidade material. ( ) Quando, para configurar o delito, houver necessidade de uma norma de extensão, pode-se afirmar que se está diante de uma tipicidade mediata ou indireta. ( ) A teoria da tipicidade conglobante tem como consequência a transferência do estrito cumprimento de um dever legal e do exercício regular do direito da tipicidade para a ilicitude. ( ) A conduta de tentar matar alguém somente é punível graças ao disposto no Art. 14, II, do Código Penal. Assim, pode-se afirmar que a figura da tentativa é considerada uma norma de extensão temporal.",
    "alts": [
      "V – V – F – F.",
      "F – V – F – F.",
      "V – V – F – V.",
      "F – V – V – F.",
      "V – F – V – V."
    ],
    "certa": 2,
    "porque": "A tentativa do art. 14, II, do CP é norma de extensão temporal: punir o tentar matar depende dessa previsão, e a tipicidade engloba a dimensão material.",
    "origem": "real",
    "fonte": "Instituto AOCP · TRF2 2024 · Analista Judiciário – Área Judiciária · Questão 32"
  },
  {
    "id": "real-aocp-trf2ajaj24-q34",
    "leiId": "codigo-penal",
    "numero": "316",
    "ref": "CP · Art. 316",
    "area": "Penal",
    "q": "Na qualidade de policial civil e em razão do exercício da função, João, de forma abusiva, exigiu para si vantagem indevida de determinado cidadão. Diante desse fato, assinale a alternativa correta.",
    "alts": [
      "O crime praticado por João admite a celebração da transação penal e a suspensão do processo.",
      "Em razão da natureza do crime cometido, não há possibilidade de celebração do acordo de não persecução penal.",
      "O fato não configura ilícito penal, considerando que João não se utilizou de grave ameaça na solicitação da vantagem indevida.",
      "Considerando que o crime praticado por João admite o fracionamento do iter criminis, é possível a tentativa, bem como admitida a modalidade culposa.",
      "Para o Supremo Tribunal Federal (STF), embora a condição de funcionário público integre o tipo penal praticado por João, não configura bis in idem a elevação da pena na primeira fase da dosimetria, tendo por base essa mesma função exercida por João."
    ],
    "certa": 4,
    "porque": "Exigir vantagem indevida em razão da função é concussão (CP, art. 316); usar a própria função outra vez na dosimetria não é bis in idem, segundo o STF.",
    "origem": "real",
    "fonte": "Instituto AOCP · TRF2 2024 · Analista Judiciário – Área Judiciária · Questão 34"
  },
  {
    "id": "real-aocp-trf2ajaj24-q35",
    "leiId": "codigo-penal",
    "numero": "2",
    "ref": "CP · Art. 2º",
    "area": "Penal",
    "q": "Sobre a aplicação da lei penal, assinale a alternativa correta.",
    "alts": [
      "É pacífica a doutrina em admitir a retroatividade de precedente judicial quando este for favorável ao acusado, equiparando-se, nesse caso, à retroatividade da lei penal mais benéfica.",
      "Para o Superior Tribunal Federal (STF), a complementação de norma penal em branco por ato normativo estadual, distrital ou municipal viola a competência privativa da União para legislar sobre direito penal, nos casos do delito previsto no Art. 268 do Código Penal.",
      "Quando, posteriormente à prática da conduta, o complemento de uma norma penal em branco for modificado, se for mais benéfico ao réu, deve retroagir, ainda que diante de uma situação de excepcionalidade.",
      "Se for mais favorável ao réu, admite-se a aplicação da lei penal intermediária, considerando possuir, simultaneamente, as características de retroatividade e ultratividade.",
      "Configura interpretação endofórica quando o intérprete visa elucidar o alcance e o significado da expressão “veneno” valendo-se de termos que não estão presentes no ordenamento jurídico."
    ],
    "certa": 3,
    "porque": "A lei penal mais benéfica retroage e a mais severa não (CP, art. 2º); admite-se até a lei intermediária mais favorável, por retroatividade e ultratividade.",
    "origem": "real",
    "fonte": "Instituto AOCP · TRF2 2024 · Analista Judiciário – Área Judiciária · Questão 35"
  },
  {
    "id": "real-aocp-trf2ajaj24-q36",
    "leiId": "execucao-penal",
    "numero": "37",
    "ref": "Lei 7.210/1984 · Art. 37",
    "area": "Penal",
    "q": "A respeito da Lei nº 7.210/1984, denominada Lei de Execução Penal, assinale a alternativa correta.",
    "alts": [
      "O trabalho do preso será remunerado, mediante prévia tabela, não podendo ser inferior a 1/2 (metade) do salário-mínimo.",
      "As tarefas executadas pelo preso como prestação de serviço à comunidade devem ser remuneradas.",
      "Ao preso provisório, o trabalho não é obrigatório, contudo, se realizado, poderá ser executado no interior ou exterior do estabelecimento.",
      "A prestação de trabalho à entidade privada independe do consentimento expresso do preso.",
      "O trabalho externo será admissível para os presos em regime fechado somente em serviço ou obras públicas realizadas por órgãos da Administração Direta ou Indireta, ou entidades privadas, desde que tomadas as cautelas contra a fuga e em favor da disciplina."
    ],
    "certa": 4,
    "porque": "Trabalho externo de preso em regime fechado só em serviço ou obras públicas, com cautelas contra fuga e em favor da disciplina (Lei 7.210/1984, art. 37).",
    "origem": "real",
    "fonte": "Instituto AOCP · TRF2 2024 · Analista Judiciário – Área Judiciária · Questão 36"
  },
  {
    "id": "real-aocp-trf2ajaj24-q37",
    "leiId": "juizados",
    "numero": "60",
    "ref": "Lei 9.099/1995 · Art. 60",
    "area": "Processo",
    "q": "Acerca dos ritos processuais ordinário, sumário e sumaríssimo, assinale a alternativa INCORRETA.",
    "alts": [
      "A homologação da transação penal não faz coisa julgada material, autorizando ao Ministério Público, caso haja descumprimento de seus termos, dar continuidade à persecução penal.",
      "Compete ao Juizado Especial Federal Criminal processar e julgar os feitos de competência da Justiça Federal relativos às infrações de menor potencial ofensivo, respeitadas as regras de conexão e continência.",
      "Os institutos da transação penal e da composição dos danos civis não devem ser observados quando houver reunião de processos, perante o juízo comum ou o tribunal do júri, decorrentes da aplicação das regras de conexão e continência.",
      "A recusa do Ministério Público em propor a suspensão condicional do processo, quando presentes todos os pressupostos legais, autoriza o juiz a remeter a questão ao Procurador-Geral, em analogia ao disposto no Art. 28 do Código de Processo Penal.",
      "Nos crimes de competência dos juizados especiais criminais, a possibilidade de celebração da composição dos danos civis é cabível em qualquer ação penal."
    ],
    "certa": 2,
    "porque": "Reunidos os processos por conexão ou continência no juízo comum ou no júri, observam-se transação penal e composição dos danos civis (Lei 9.099/1995, art. 60).",
    "origem": "real",
    "fonte": "Instituto AOCP · TRF2 2024 · Analista Judiciário – Área Judiciária · Questão 37"
  },
  {
    "id": "real-aocp-trf2ajaj24-q38",
    "leiId": "cpp",
    "numero": "28-A",
    "ref": "CPP · Art. 28-A",
    "area": "Processo",
    "q": "Considere que João, na qualidade de servidor público federal, apropriou-se de um aparelho celular de propriedade da União, do qual tinha a posse em razão do exercício do cargo público. Quanto à possibilidade de celebração do acordo de não persecução penal nesse caso, assinale a alternativa correta.",
    "alts": [
      "A doutrina entende que, para possibilitar a celebração do acordo de não persecução penal, João deve proceder à confissão ampla do crime, não bastando a confissão meramente formal.",
      "Pela natureza do crime praticado por João, não se admite a celebração do acordo de não persecução penal.",
      "O fato de João eventualmente ter realizado transação penal nos cinco anos anteriores ao cometimento da infração não impossibilita a celebração do acordo de não persecução penal.",
      "Se João aceitar o acordo de não persecução penal e, posteriormente, o juiz recusar a homologação do acordo, admite-se a interposição de recurso em sentido estrito.",
      "Se o crime praticado por João for passível de transação penal, ele poderá optar pela celebração desta ou do acordo de não persecução penal."
    ],
    "certa": 3,
    "porque": "Do acordo de não persecução penal do art. 28-A do CPP, a recusa de homologação admite recurso em sentido estrito.",
    "origem": "real",
    "fonte": "Instituto AOCP · TRF2 2024 · Analista Judiciário – Área Judiciária · Questão 38"
  },
  {
    "id": "real-aocp-trf2ajaj24-q39",
    "leiId": "cpp",
    "numero": "302",
    "ref": "CPP · Art. 302",
    "area": "Processo",
    "q": "Acerca da prisão em flagrante, informe se é verdadeiro (V) ou falso (F) o que se afirma a seguir e assinale a alternativa com a sequência correta. ( ) A doutrina cita que o flagrante cataléptico é aquele que foi paralisado e posteriormente retomado, em razão de solicitação de troca ou vantagem indevida não atendida. ( ) Dependendo da natureza do crime e da repercussão social do fato, admite-se, excepcionalmente, a realização do flagrante denominado forjado. ( ) A doutrina reconhece que a apresentação espontânea do autor do fato é incompatível com a prisão em flagrante, todavia nada obsta a decretação da prisão preventiva ou temporária. ( ) O denominado flagrante fracionado foi estabelecido pela doutrina no âmbito dos crimes permanentes.",
    "alts": [
      "V – F – F – V.",
      "V – F – V – F.",
      "F – V – F – F.",
      "F – F – V – V.",
      "F – V – F – V."
    ],
    "certa": 1,
    "porque": "Flagrante é o das hipóteses do art. 302 do CPP; apresentação espontânea é incompatível com prisão em flagrante, sem impedir preventiva ou temporária.",
    "origem": "real",
    "fonte": "Instituto AOCP · TRF2 2024 · Analista Judiciário – Área Judiciária · Questão 39"
  },
  {
    "id": "real-aocp-trf2ajaj24-q41",
    "leiId": "ctn",
    "numero": "125",
    "ref": "CTN · Art. 125",
    "area": "Tributário",
    "q": "Assinale a alternativa correta acerca da disciplina da solidariedade, nos termos do Código Tributário Nacional (CTN), Lei nº 5.172/1966, e da jurisprudência do Superior Tribunal de Justiça (STJ).",
    "alts": [
      "O CTN dispõe que a isenção ou remissão de crédito exonera todos os obrigados, inclusive quando outorgada pessoalmente a um deles.",
      "É omisso o CTN quanto à previsão da solidariedade natural ou de fato.",
      "No caso de imóvel em que a propriedade seja constituída de 70% para o devedor A e 30% para o devedor B, este poderá requerer o benefício de ordem para que aquele seja primeiro demandado quanto ao pagamento de Imposto sobre a Propriedade Predial e Territorial Urbana (IPTU).",
      "A interrupção da prescrição, em favor ou contra um dos obrigados, favorece ou prejudica os demais.",
      "Para o STJ, configura espécie de solidariedade passiva a declaração conjunta do imposto de renda realizada pelos cônjuges, mesmo que não haja participação ativa na produção do fato gerador da percepção dos rendimentos tributáveis."
    ],
    "certa": 3,
    "porque": "Na solidariedade tributária, a interrupção da prescrição em favor ou contra um obrigado favorece ou prejudica os demais (CTN, art. 125).",
    "origem": "real",
    "fonte": "Instituto AOCP · TRF2 2024 · Analista Judiciário – Área Judiciária · Questão 41"
  },
  {
    "id": "real-aocp-trf2ajaj24-q42",
    "leiId": "ctn",
    "numero": "174",
    "ref": "CTN · Art. 174",
    "area": "Tributário",
    "q": "Sobre a prescrição intercorrente no âmbito da execução fiscal, assinale a alternativa correta de acordo com a jurisprudência do Superior Tribunal de Justiça (STJ).",
    "alts": [
      "A manifestação nos autos da execução fiscal, visando à penhora de ativos financeiros ou outros bens, é suficiente para interrupção do curso da prescrição intercorrente.",
      "A ausência de intimação da Fazenda Pública, quanto ao despacho que determina a suspenção da execução fiscal, gera a presunção de prejuízo, podendo ser alegada a qualquer momento nos autos.",
      "A efetiva constrição patrimonial e a citação do executado, salvo se realizada por edital, são causas de interrupção da prescrição intercorrente.",
      "Para o STJ, a sentença que reconhecer a prescrição intercorrente na execução fiscal pode ser proferida sem a obrigatoriedade de delimitação dos marcos de suspensão e arquivamento.",
      "Findo o prazo de um ano de suspensão do processo de execução fiscal, o prazo prescricional inicia-se automaticamente, ainda que não haja manifestação da Fazenda Pública ou pronunciamento judicial nesse sentido."
    ],
    "certa": 4,
    "porque": "A cobrança do crédito tributário prescreve em cinco anos (CTN, art. 174); findo o ano de suspensão da execução fiscal, a prescrição intercorrente recomeça automaticamente.",
    "origem": "real",
    "fonte": "Instituto AOCP · TRF2 2024 · Analista Judiciário – Área Judiciária · Questão 42"
  },
  {
    "id": "real-aocp-trf2ajaj24-q43",
    "leiId": "constituicao-federal",
    "numero": "150",
    "ref": "CF/88 · Art. 150",
    "area": "Tributário",
    "q": "Em relação ao Sistema Tributário Nacional, de acordo com o disposto na Constituição da República Federativa do Brasil, é INCORRETO afirmar que",
    "alts": [
      "o Sistema Tributário Nacional deve observar os princípios da simplicidade, da transparência, da justiça tributária, da cooperação e da defesa do meio ambiente.",
      "caberá à lei complementar o estabelecimento de critérios especiais de tributação, visando à prevenção de desequilíbrios da concorrência, no entanto, poderá a União, por meio de lei, estabelecer normas de igual objetivo.",
      "a imunidade tributária deve ser interpretada de forma restritiva, não se estendendo em favor das organizações assistenciais e beneficentes vinculadas às entidades religiosas.",
      "a vedação de instituição de impostos sobre patrimônio, renda ou serviços dos partidos políticos e suas fundações, das entidades sindicais dos trabalhadores, das instituições de educação e de assistência social, sem fins lucrativos, compreende somente o patrimônio, a renda e os serviços relacionados com as finalidades essenciais dessas entidades.",
      "compete à lei complementar estabelecer normas gerais em matéria tributária, especialmente sobre o adequado tratamento ao ato cooperado praticado pelas sociedades cooperativas."
    ],
    "certa": 2,
    "porque": "A alternativa incorreta restringe a imunidade: a vedação do art. 150, VI, alcança também organizações assistenciais e beneficentes vinculadas a entidades religiosas.",
    "origem": "real",
    "fonte": "Instituto AOCP · TRF2 2024 · Analista Judiciário – Área Judiciária · Questão 43"
  },
  {
    "id": "real-aocp-trf2ajaj24-q44",
    "leiId": "constituicao-federal",
    "numero": "201",
    "ref": "CF/88 · Art. 201",
    "area": "Constitucional",
    "q": "Considerando as disposições constitucionais acerca da Previdência Social, informe se é verdadeiro (V) ou falso (F) o que se afirma a seguir e assinale a alternativa com a sequência correta. ( ) Todos os salários de contribuição considerados para o cálculo de benefício serão devidamente atualizados, na forma da lei. ( ) É admitida a filiação ao regime geral de Previdência Social, na qualidade de segurado facultativo, de pessoa participante de regime próprio de previdência. ( ) O regime de previdência privada, de caráter complementar e organizado de forma autônoma em relação ao regime geral de Previdência Social, será facultativo, baseado na constituição de reservas que garantam o benefício contratado e regulado por lei complementar. ( ) É vedado o aporte de recursos à entidade de previdência privada pela União, Estados, Distrito Federal e Municípios, suas autarquias, fundações, empresas públicas, sociedades de economia mista e outras entidades públicas, salvo na qualidade de patrocinador, situação na qual sua contribuição normal poderá exceder a do segurado.",
    "alts": [
      "F – V – V – F.",
      "F – F – V – V.",
      "V – V – F – F.",
      "V – F – F – V.",
      "V – F – V – F."
    ],
    "certa": 4,
    "porque": "Salários de contribuição são atualizados e a previdência complementar é facultativa (CF, arts. 201 e 202); participante de regime próprio não pode ser segurado facultativo do RGPS.",
    "origem": "real",
    "fonte": "Instituto AOCP · TRF2 2024 · Analista Judiciário – Área Judiciária · Questão 44"
  },
  {
    "id": "real-aocp-trf2ajaj24-q47",
    "leiId": "previdencia",
    "numero": "25",
    "ref": "Lei 8.213/1991 · Art. 25",
    "area": "Social",
    "q": "De acordo com a Lei nº 8.213/1991, que dispõe sobre os Planos de Benefícios da Previdência Social, é correto afirmar que o auxílio-reclusão",
    "alts": [
      "não exige período de carência.",
      "exige período de carência de doze contribuições mensais.",
      "exige período de carência de vinte e quatro contribuições mensais.",
      "exige período de carência de trinta e seis contribuições mensais.",
      "exige período de carência de sessenta contribuições mensais."
    ],
    "certa": 2,
    "porque": "Auxílio-reclusão exige carência de 24 contribuições mensais (Lei 8.213/1991, art. 25).",
    "origem": "real",
    "fonte": "Instituto AOCP · TRF2 2024 · Analista Judiciário – Área Judiciária · Questão 47"
  },
  {
    "id": "real-aocp-trf2ajaj24-q48",
    "leiId": "constituicao-federal",
    "numero": "225",
    "ref": "CF/88 · Art. 225",
    "area": "Constitucional",
    "q": "Considere que a empresa Biocomb Importações tenha adquirido, mediante importação, o produto metanol. Durante o transporte, cuja contratação estava ao encargo da vendedora, chegando ao porto no Rio de Janeiro, o navio que transportava o metanol explodiu. Em virtude da contaminação ambiental provocada pelo acidente, a autoridade competente determinou a proibição temporária da pesca pelo prazo de dois meses. Maria, pescadora na área afetada, propôs ação indenizatória em face da empresa Biocomb Importações, pedindo compensação por danos morais decorrentes da proibição temporária da pesca. Nesse caso, é correto afirmar que",
    "alts": [
      "a responsabilidade por dano ambiental é objetiva e lastreada pela teoria do risco administrativo.",
      "inexiste nexo de causalidade entre os danos ambientais (e morais a eles correlatos) resultantes da explosão do navio e a conduta da empresa adquirente da carga transportada pela referida embarcação.",
      "a responsabilidade por dano ambiental é subjetiva.",
      "a responsabilidade por dano ambiental é solidária, pouco importando quem era o responsável pela contratação do transporte do metanol.",
      "a responsabilidade por dano ambiental é objetiva e lastreada pela teoria do risco administrativo, sendo admitida a excludente de responsabilidade por culpa de terceiro."
    ],
    "certa": 1,
    "porque": "Reparar dano ambiental (CF, art. 225, § 3º) exige nexo causal; sem ele entre a explosão do navio e a conduta da adquirente da carga, não há responsabilidade dela.",
    "origem": "real",
    "fonte": "Instituto AOCP · TRF2 2024 · Analista Judiciário – Área Judiciária · Questão 48"
  },
  {
    "id": "real-aocp-trf2adm24-q9",
    "leiId": "constituicao-federal",
    "numero": "225",
    "ref": "CF/88 · Art. 225",
    "area": "Constitucional",
    "q": "Para reduzir a utilização de combustíveis fósseis, a União pretende instalar no território de determinado Estado-Membro duas usinas nucleares, as quais, segundo estudos técnicos realizados pelo órgão competente, fornecerão energia elétrica de baixo custo para as duas principais cidades daquele Estado. Nesse contexto, de acordo com a Constituição Federal, é correto afirmar que as usinas que operem com reator nuclear, para que sejam instaladas, devem ter sua localização definida em",
    "alts": [
      "regulamento do Ministério do Meio Ambiente e Mudança do Clima.",
      "ato normativo do Ministério de Minas e Energia.",
      "lei federal.",
      "resolução do Congresso Nacional.",
      "lei complementar estadual."
    ],
    "certa": 2,
    "porque": "Usina com reator nuclear só pode ser instalada com localização definida em lei federal (CF, art. 225, § 6º).",
    "origem": "real",
    "fonte": "Instituto AOCP · TRF2 2024 · Analista Judiciário – Área Administrativa · Questão 9"
  },
  {
    "id": "real-aocp-trf2adm24-q20",
    "leiId": "constituicao-federal",
    "numero": "5",
    "ref": "CF/88 · Art. 5º",
    "area": "Constitucional",
    "q": "Segundo o disposto na Constituição da República, para que sejam equivalentes às emendas constitucionais, os tratados e convenções internacionais sobre direitos humanos devem ser aprovados",
    "alts": [
      "pela maioria absoluta dos membros do Conselho Nacional de Justiça, em único turno.",
      "por dois terços dos membros do Supremo Tribunal Federal, em dois turnos.",
      "por dois terços dos membros do Senado Federal, em dois turnos.",
      "pela maioria absoluta dos membros da Câmara dos Deputados, em único turno.",
      "em cada Casa do Congresso Nacional, em dois turnos, por três quintos dos votos dos respectivos membros."
    ],
    "certa": 4,
    "porque": "Tratado de direitos humanos equivale a emenda se aprovado em cada Casa do Congresso, em dois turnos, por três quintos dos votos (CF, art. 5º, § 3º).",
    "origem": "real",
    "fonte": "Instituto AOCP · TRF2 2024 · Analista Judiciário – Área Administrativa · Questão 20"
  },
  {
    "id": "real-aocp-trf2adm24-q24",
    "leiId": "processo-adm",
    "numero": "54",
    "ref": "Lei 9.784/1999 · Art. 54",
    "area": "Administrativo",
    "q": "Assinale a alternativa correta de acordo com a Lei nº 9.784/1999, a qual regula o processo administrativo no âmbito da Administração Pública Federal.",
    "alts": [
      "O processo administrativo não pode se iniciar de ofício, somente a pedido de interessado.",
      "A referida lei, especialmente no que diz respeito ao prazo decadencial para a revisão de atos administrativos no âmbito da Administração Pública Federal, pode ser aplicada, de forma subsidiária, aos estados e municípios, se inexistente norma local e específica que regule a matéria.",
      "Pode ser objeto de delegação a edição de atos de caráter normativo.",
      "O indeferimento de alegação de suspeição poderá ser objeto de recurso, com efeito suspensivo.",
      "O ato de delegação é irrevogável."
    ],
    "certa": 1,
    "porque": "O prazo decadencial de cinco anos para anular atos favoráveis (Lei 9.784/1999, art. 54) aplica-se subsidiariamente a estados e municípios sem norma local.",
    "origem": "real",
    "fonte": "Instituto AOCP · TRF2 2024 · Analista Judiciário – Área Administrativa · Questão 24"
  },
  {
    "id": "real-aocp-trf2adm24-q25",
    "leiId": "licitacoes",
    "numero": "136",
    "ref": "Lei 14.133/2021 · Art. 136",
    "area": "Administrativo",
    "q": "De acordo com o disposto na Lei nº 14.133/2021 (Lei de Licitações e Contratos Administrativos), é obrigatória a celebração de termo aditivo para alteração do contrato administrativo na hipótese de",
    "alts": [
      "variação do valor contratual para fazer face ao reajuste ou à repactuação de preços previstos no próprio contrato.",
      "atualizações, compensações ou penalizações financeiras decorrentes das condições de pagamento previstas no contrato.",
      "alterações na razão ou na denominação social do contratado.",
      "empenho de dotações orçamentárias.",
      "alteração unilateral do contrato que aumente ou diminua os encargos do contratado, caso em que a Administração deverá restabelecer o equilíbrio econômico-financeiro inicial."
    ],
    "certa": 4,
    "porque": "Reajuste, repactuação e mudança de razão social são simples apostila (Lei 14.133/2021, art. 136); alteração unilateral que muda encargos exige termo aditivo e reequilíbrio.",
    "origem": "real",
    "fonte": "Instituto AOCP · TRF2 2024 · Analista Judiciário – Área Administrativa · Questão 25"
  },
  {
    "id": "real-aocp-trf2adm24-q26",
    "leiId": "constituicao-federal",
    "numero": "12",
    "ref": "CF/88 · Art. 12",
    "area": "Constitucional",
    "q": "Sobre a nacionalidade, assinale a alternativa correta.",
    "alts": [
      "Para determinação da nacionalidade, a Constituição da República Federativa do Brasil adotou o critério exclusivamente territorial (jus soli).",
      "A renúncia da nacionalidade, que ocorre quando o brasileiro faz pedido expresso de perda da nacionalidade brasileira perante autoridade brasileira competente, impedirá o interessado de readquirir sua nacionalidade brasileira originária.",
      "É possível que os estrangeiros e os apátridas (heimatlos) sejam naturalizados brasileiros.",
      "O Ministro de Estado da Justiça tem competência para rever ato de naturalização.",
      "Para determinação da nacionalidade, a Constituição da República Federativa do Brasil adotou o critério exclusivamente sanguíneo (jus sanguinis)."
    ],
    "certa": 2,
    "porque": "A nacionalidade do art. 12 da CF combina jus soli e jus sanguinis, e estrangeiros e apátridas podem ser naturalizados brasileiros.",
    "origem": "real",
    "fonte": "Instituto AOCP · TRF2 2024 · Analista Judiciário – Área Administrativa · Questão 26"
  },
  {
    "id": "real-aocp-trf2adm24-q27",
    "leiId": "constituicao-federal",
    "numero": "5",
    "ref": "CF/88 · Art. 5º",
    "area": "Constitucional",
    "q": "Referente aos direitos e garantias fundamentais, assinale a alternativa correta nos termos da Constituição da República Federativa do Brasil e do entendimento do Supremo Tribunal Federal.",
    "alts": [
      "É constitucional o condicionamento da desfiliação de associado à quitação do débito referente a benefício obtido por intermédio da associação ou ao pagamento de multa.",
      "É admissível o rompimento em massa do vínculo de emprego sem a devida atenção à negociação coletiva.",
      "O exercício do direito de reunião pacífica deve ser precedido de aviso expresso à autoridade competente.",
      "É necessária a autorização expressa dos associados, a relação nominal destes, bem como a comprovação de filiação prévia, para a cobrança de valores pretéritos de título judicial decorrente de mandado de segurança coletivo impetrado por entidade associativa de caráter civil.",
      "Ante conflito entre a liberdade de expressão de agente político, na defesa da coisa pública, e honra de terceiro, há de prevalecer o interesse coletivo, da sociedade, não cabendo potencializar o individual."
    ],
    "certa": 4,
    "porque": "Liberdade de expressão e honra são direitos do art. 5º; na fala de agente político em defesa da coisa pública, prevalece o interesse coletivo.",
    "origem": "real",
    "fonte": "Instituto AOCP · TRF2 2024 · Analista Judiciário – Área Administrativa · Questão 27"
  },
  {
    "id": "real-aocp-trf2adm24-q28",
    "leiId": "constituicao-federal",
    "numero": "52",
    "ref": "CF/88 · Art. 52",
    "area": "Constitucional",
    "q": "Samuel pretende se candidatar para cargo eletivo no Congresso Nacional, mas não sabe como é o funcionamento e a competência da Câmara dos Deputados e do Senado Federal. De forma a auxiliar Samuel, analise as seguintes alternativas e assinale a correta nos termos da Constituição da República Federativa do Brasil.",
    "alts": [
      "Cada sessão legislativa do Congresso Nacional terá a duração de quatro anos.",
      "A Câmara dos Deputados Federais é composta de representantes do povo, eleitos, pelo sistema majoritário, em cada Estado, em cada Território e no Distrito Federal.",
      "Compete privativamente à Câmara dos Deputados processar e julgar os Ministros do Supremo Tribunal Federal, os membros do Conselho Nacional de Justiça e do Conselho Nacional do Ministério Público, o Procurador-Geral da República e o Advogado-Geral da União nos crimes de responsabilidade.",
      "Cada Senador será eleito com três suplentes.",
      "Compete privativamente ao Senado Federal dispor sobre limites globais e condições para as operações de crédito externo e interno da União, dos Estados, do Distrito Federal e dos Municípios, de suas autarquias e demais entidades controladas pelo Poder Público Federal."
    ],
    "certa": 4,
    "porque": "Compete privativamente ao Senado dispor sobre limites globais e condições de operações de crédito dos entes federados (CF, art. 52).",
    "origem": "real",
    "fonte": "Instituto AOCP · TRF2 2024 · Analista Judiciário – Área Administrativa · Questão 28"
  },
  {
    "id": "real-aocp-trf2adm24-q29",
    "leiId": "constituicao-federal",
    "numero": "109",
    "ref": "CF/88 · Art. 109",
    "area": "Constitucional",
    "q": "De acordo com o disposto na Constituição da República Federativa do Brasil e entendimento dos tribunais superiores, é de competência dos juízes federais processar e julgar",
    "alts": [
      "as causas em que a União, entidade autárquica ou empresa pública federal forem interessadas na condição de autoras, rés, assistentes ou oponentes, inclusive as de falência.",
      "as causas entre Estado estrangeiro ou organismo internacional e Município ou pessoa domiciliada ou residente no País.",
      "os crimes políticos, as contravenções e as infrações penais praticadas em detrimento de bens, serviços ou interesse da União ou de suas entidades autárquicas ou empresas públicas.",
      "os crimes cometidos a bordo de balões de ar quente tripulados, pois se enquadram no conceito de aeronave.",
      "as causas em que a União, entidade autárquica ou empresa pública federal forem interessadas na condição de autoras, rés, assistentes ou oponentes, inclusive as de insolvência civil."
    ],
    "certa": 1,
    "porque": "Juízes federais julgam causas entre Estado estrangeiro ou organismo internacional e Município ou pessoa domiciliada no País (CF, art. 109).",
    "origem": "real",
    "fonte": "Instituto AOCP · TRF2 2024 · Analista Judiciário – Área Administrativa · Questão 29"
  },
  {
    "id": "real-aocp-trf2adm24-q30",
    "leiId": "constituicao-federal",
    "numero": "103-B",
    "ref": "CF/88 · Art. 103-B",
    "area": "Constitucional",
    "q": "Preencha as lacunas e assinale a alternativa correta. Conforme previsto na Constituição da República Federativa do Brasil, o Conselho Nacional de Justiça compõe-se de __________ membros com mandato de ___________ anos, _______________ recondução.",
    "alts": [
      "onze / cinco / vedada a",
      "nove / três / admitida uma",
      "treze / quatro / vedada a",
      "quinze / dois / admitida uma",
      "sete / seis / vedada a"
    ],
    "certa": 3,
    "porque": "O CNJ compõe-se de 15 membros com mandato de 2 anos, admitida uma recondução (CF, art. 103-B).",
    "origem": "real",
    "fonte": "Instituto AOCP · TRF2 2024 · Analista Judiciário – Área Administrativa · Questão 30"
  },
  {
    "id": "real-aocp-trf2adm24-q31",
    "leiId": "codigo-penal",
    "numero": "29",
    "ref": "CP · Art. 29",
    "area": "Penal",
    "q": "Sobre o concurso de pessoas, assinale a alternativa correta.",
    "alts": [
      "Considera-se autor mediato aquele que, sem realizar diretamente a conduta descrita no tipo penal, se vale de outra pessoa para cometer o fato típico, não detendo, por isso, o domínio do fato.",
      "O partícipe e o autor mediato são figuras que se confundem.",
      "Na autoria mediata, o autor mediato se vale, como seu instrumento, de pessoal culpável.",
      "De modo geral, prevalece o entendimento de que a autoria mediata é compatível com os crimes de mão própria.",
      "Há possibilidade de autoria mediata nos crimes próprios, que são aqueles em que o tipo penal demanda uma situação fática ou jurídica específica por parte do sujeito ativo."
    ],
    "certa": 4,
    "porque": "No concurso de pessoas do art. 29 do CP, admite-se autoria mediata até em crimes próprios, usando terceiro como instrumento.",
    "origem": "real",
    "fonte": "Instituto AOCP · TRF2 2024 · Analista Judiciário – Área Administrativa · Questão 31"
  },
  {
    "id": "real-aocp-trf2adm24-q32",
    "leiId": "codigo-penal",
    "numero": "107",
    "ref": "CP · Art. 107",
    "area": "Penal",
    "q": "No tocante à extinção da punibilidade, informe se é verdadeiro (V) ou falso (F) o que se afirma a seguir e assinale a alternativa com a sequência correta. ( ) A graça atinge a pretensão executória e punitiva. ( ) A perempção não é causa de extinção de punibilidade, configurando mero abandono processual. ( ) A anistia atinge a pretensão executória e punitiva, a depender do momento de sua incidência. ( ) O perdão aceito, nos crimes de ação privada ou pública condicionada, extingue a punibilidade.",
    "alts": [
      "V – F – V – F.",
      "F – F – V – F.",
      "F – F – F – V.",
      "V – V – F – F.",
      "V – F – V – V."
    ],
    "certa": 1,
    "porque": "Anistia, graça, indulto, perempção e perdão aceito estão entre as causas de extinção da punibilidade do art. 107 do CP, cada uma com seu alcance.",
    "origem": "real",
    "fonte": "Instituto AOCP · TRF2 2024 · Analista Judiciário – Área Administrativa · Questão 32"
  },
  {
    "id": "real-aocp-trf2adm24-q35",
    "leiId": "codigo-penal",
    "numero": "316",
    "ref": "CP · Art. 316",
    "area": "Penal",
    "q": "João, servidor público da área fiscal de determinado município, ao ser procurado pelo contribuinte Mário, que visava levantar suas pendências de IPTU e realizar o pagamento do que era devido, acabou, conscientemente, gerando uma guia para pagamento do tributo na agência bancária mais distante da residência de Mário, ocasionando-lhe maiores despesas financeiras. Diante disso, é correto afirmar que João cometeu o crime de",
    "alts": [
      "abuso de poder.",
      "abuso de autoridade.",
      "excesso de exação.",
      "peculato.",
      "exercício arbitrário das próprias razões."
    ],
    "certa": 2,
    "porque": "Exigir tributo ou contribuição social que sabe ou deveria saber indevido, ou cobrá-lo por meio vexatório, é excesso de exação (CP, art. 316, § 1º).",
    "origem": "real",
    "fonte": "Instituto AOCP · TRF2 2024 · Analista Judiciário – Área Administrativa · Questão 35"
  },
  {
    "id": "real-aocp-trf2adm24-q37",
    "leiId": "clt",
    "numero": "2",
    "ref": "CLT · Art. 2º",
    "area": "Trabalho",
    "q": "De acordo com a Consolidação das Leis do Trabalho, assinale a alternativa correta.",
    "alts": [
      "Considera-se empregado toda pessoa física que prestar serviços de natureza eventual a empregador, sob a dependência deste e mediante salário.",
      "Na contagem de tempo de serviço, para efeito de indenização e estabilidade, não serão computados os períodos em que o empregado estiver afastado do trabalho prestando serviço militar e por motivo de acidente do trabalho.",
      "Sempre que uma ou mais empresas, tendo, embora, cada uma delas, personalidade jurídica própria, estiverem sob a direção, controle ou administração de outra, ou ainda quando, mesmo guardando cada uma sua autonomia, integrem grupo econômico, serão responsáveis solidariamente pelas obrigações decorrentes da relação de emprego.",
      "O sócio retirante responderá subsidiariamente pelas obrigações trabalhistas da sociedade quando ficar comprovada fraude na alteração societária decorrente da modificação do contrato.",
      "O tempo despendido pelo empregado desde a sua residência até a efetiva ocupação do posto de trabalho e para o seu retorno, caminhando ou por qualquer meio de transporte, salvo o fornecido pelo empregador, não será computado na jornada de trabalho, por não ser tempo à disposição do empregador."
    ],
    "certa": 2,
    "porque": "Empresas sob direção, controle ou administração comum, ou em grupo econômico, respondem solidariamente pelas obrigações da relação de emprego (CLT, art. 2º).",
    "origem": "real",
    "fonte": "Instituto AOCP · TRF2 2024 · Analista Judiciário – Área Administrativa · Questão 37"
  },
  {
    "id": "real-aocp-trf2adm24-q38",
    "leiId": "clt",
    "numero": "71",
    "ref": "CLT · Art. 71",
    "area": "Trabalho",
    "q": "Sobre o Direito do Trabalho, analise as assertivas e assinale a alternativa que aponta as corretas. I. Não excedendo de seis horas o trabalho, será obrigatório um intervalo de trinta minutos para repouso ou alimentação quando a duração ultrapassar quatro horas. II. Para o empregado urbano, entende-se por trabalho noturno aquele realizado entre as 22 horas de um dia e as 5 horas do dia seguinte. III. Para o empregado rural, considera-se trabalho noturno o executado entre as 21 horas de um dia e as 5 do dia seguinte, na lavoura, e entre 20 horas de um dia e 4 horas do dia seguinte, na atividade pecuária. IV. Ao menor de 18 anos é vedado o trabalho noturno.",
    "alts": [
      "Apenas I e II.",
      "Apenas III e IV.",
      "Apenas I, II e IV.",
      "Apenas II, III e IV.",
      "I, II, III e IV."
    ],
    "certa": 3,
    "porque": "Intervalo de quem trabalha mais de 4 até 6 horas é de 15 minutos (CLT, art. 71); trabalho noturno urbano vai das 22h às 5h e ao menor de 18 é vedado.",
    "origem": "real",
    "fonte": "Instituto AOCP · TRF2 2024 · Analista Judiciário – Área Administrativa · Questão 38"
  },
  {
    "id": "real-aocp-trf2adm24-q39",
    "leiId": "clt",
    "numero": "59",
    "ref": "CLT · Art. 59",
    "area": "Trabalho",
    "q": "Em relação à duração do trabalho, assinale a alternativa correta.",
    "alts": [
      "Não serão descontadas nem computadas como jornada extraordinária as variações de horário no registro de ponto não excedentes de dez minutos, observado o limite máximo de vinte minutos diários.",
      "É facultado às partes, mediante convenção coletiva ou acordo coletivo de trabalho, vedado o acordo individual, estabelecer horário de trabalho de doze horas seguidas por trinta e seis horas ininterruptas de descanso, observados ou indenizados os intervalos para repouso e alimentação.",
      "É lícito o regime de compensação de jornada estabelecido por acordo individual, tácito ou escrito, para a compensação no mesmo mês.",
      "A prestação de horas extras habituais descaracteriza o acordo de compensação de jornada e o banco de horas.",
      "Entre duas jornadas de trabalho haverá um período mínimo de catorze horas consecutivas para descanso, salvo se realizadas horas extras."
    ],
    "certa": 2,
    "porque": "Compensação de jornada por acordo individual, tácito ou escrito, é lícita para compensação no mesmo mês (CLT, art. 59).",
    "origem": "real",
    "fonte": "Instituto AOCP · TRF2 2024 · Analista Judiciário – Área Administrativa · Questão 39"
  },
  {
    "id": "real-aocp-trf2adm24-q40",
    "leiId": "clt",
    "numero": "129",
    "ref": "CLT · Art. 129",
    "area": "Trabalho",
    "q": "Nos termos da Consolidação das Leis do Trabalho, assinale a alternativa INCORRETA acerca das férias.",
    "alts": [
      "A época da concessão das férias será a que melhor consulte os interesses do empregador.",
      "É lícito descontar, do período de férias, as faltas do empregado ao serviço.",
      "É vedado o início das férias no período de dois dias que antecede feriado ou dia de repouso semanal remunerado.",
      "O período das férias será computado, para todos os efeitos, como tempo de serviço.",
      "Os adicionais por trabalho extraordinário, noturno, insalubre ou perigoso serão computados no salário que servirá de base ao cálculo da remuneração das férias."
    ],
    "certa": 1,
    "porque": "Todo empregado tem férias anuais sem prejuízo da remuneração (CLT, art. 129); é incorreto dizer que faltas podem ser descontadas do período de férias.",
    "origem": "real",
    "fonte": "Instituto AOCP · TRF2 2024 · Analista Judiciário – Área Administrativa · Questão 40"
  },
  {
    "id": "real-aocp-trf2tec24-q5",
    "leiId": "constituicao-federal",
    "numero": "225",
    "ref": "CF/88 · Art. 225",
    "area": "Constitucional",
    "q": "Nos termos da Constituição Federal, assinale a alternativa correta acerca do meio ambiente.",
    "alts": [
      "Todos têm direito ao meio ambiente ecologicamente equilibrado, bem de uso especial e essencial à sadia qualidade de vida, impondo-se ao Poder Público e à coletividade o dever de defendê-lo e preservá-lo para as presentes e futuras gerações.",
      "Para assegurar a efetividade do direito ao meio ambiente ecologicamente equilibrado, incumbe à coletividade prover o manejo ecológico das espécies e ecossistemas.",
      "As condutas e atividades consideradas lesivas ao meio ambiente sujeitarão os infratores, pessoas físicas ou jurídicas, a sanções penais e administrativas, independentemente da obrigação de reparar os danos causados.",
      "São disponíveis as terras devolutas ou arrecadadas pelos Estados, por ações discriminatórias, necessárias à proteção dos ecossistemas naturais.",
      "Compete ao Poder Público preservar a homogeneidade e a integridade do patrimônio genético do País, bem como fiscalizar as entidades dedicadas à pesquisa e manipulação de material genético."
    ],
    "certa": 2,
    "porque": "Condutas lesivas ao meio ambiente sujeitam infratores a sanções penais e administrativas, independentemente de reparar os danos (CF, art. 225, § 3º).",
    "origem": "real",
    "fonte": "Instituto AOCP · TRF2 2024 · Técnico Judiciário – Área Administrativa · Questão 5"
  },
  {
    "id": "real-aocp-trf2tec24-q9",
    "leiId": "inclusao",
    "numero": "84",
    "ref": "Lei 13.146/2015 · Art. 84",
    "area": "Social",
    "q": "O Estatuto da Pessoa com Deficiência (Lei nº 13.146/2015) destina-se a assegurar e a promover, em condições de igualdade, o exercício dos direitos e das liberdades fundamentais por pessoa com deficiência, visando à sua inclusão social e cidadania. Nesse contexto, acerca de tal diploma normativo, assinale a alternativa correta.",
    "alts": [
      "A definição de curatela de pessoa com deficiência constitui medida protetiva extraordinária, proporcional às necessidades e às circunstâncias de cada caso, e durará o menor tempo possível.",
      "Quando necessário, a pessoa com deficiência será submetida à curatela, a qual afeta os atos relacionados aos direitos de natureza patrimonial e matrimonial, bem como o direito à privacidade do curatelado.",
      "Os serviços notariais e de registro não podem negar ou criar óbices ou condições diferenciadas à prestação de seus serviços em razão de deficiência do solicitante, devendo reconhecer sua capacidade legal limitada, mas garantindo a plena acessibilidade.",
      "O consentimento prévio, livre e esclarecido da pessoa com deficiência é prescindível para a realização de tratamento, procedimento e hospitalização.",
      "À pessoa com deficiência internada ou em observação é assegurado o direito a acompanhante ou a atendente pessoal, devendo o órgão ou a instituição de saúde proporcionar condições adequadas para sua permanência ao menos durante o repouso noturno."
    ],
    "certa": 0,
    "porque": "Curatela de pessoa com deficiência é medida protetiva extraordinária, proporcional e pelo menor tempo possível (Lei 13.146/2015, art. 84).",
    "origem": "real",
    "fonte": "Instituto AOCP · TRF2 2024 · Técnico Judiciário – Área Administrativa · Questão 9"
  },
  {
    "id": "real-aocp-trf2tec24-q10",
    "leiId": "inclusao",
    "numero": "40",
    "ref": "Lei 13.146/2015 · Art. 40",
    "area": "Social",
    "q": "Sobre o Estatuto da Pessoa com Deficiência (Lei nº 13.146/2015), assinale a alternativa correta.",
    "alts": [
      "Considera-se pessoa com deficiência aquela que tem impedimento de curto ou longo prazo de natureza física, mental, intelectual ou sensorial, o qual, em interação com uma ou mais barreiras, pode obstruir sua participação plena e efetiva na sociedade em igualdade de condições com as demais pessoas.",
      "Nos serviços de emergência públicos e privados, a prioridade conferida pela Lei nº 13.146/2015 não se condiciona aos protocolos de atendimento médico.",
      "É assegurado à pessoa com deficiência que não possua meios para prover sua subsistência nem de tê-la provida por sua família o benefício mensal de um salário-mínimo, nos termos da Lei Orgânica da Assistência Social.",
      "Nos teatros, cinemas, auditórios e similares, como contrapartida aos gastos realizados com acessibilidade, é permitido que o valor do ingresso da pessoa com deficiência seja superior ao valor cobrado das demais pessoas.",
      "Para emissão de documentos oficiais, será exigida a situação de curatela da pessoa com deficiência."
    ],
    "certa": 2,
    "porque": "Pessoa com deficiência sem meios de subsistência tem benefício mensal de um salário-mínimo, nos termos da LOAS (Lei 13.146/2015, art. 40).",
    "origem": "real",
    "fonte": "Instituto AOCP · TRF2 2024 · Técnico Judiciário – Área Administrativa · Questão 10"
  },
  {
    "id": "real-aocp-trf2tec24-q11",
    "leiId": "constituicao-federal",
    "numero": "12",
    "ref": "CF/88 · Art. 12",
    "area": "Constitucional",
    "q": "Chico é brasileiro naturalizado e pretende ocupar cargo público no alto escalão da Administração Pública, mas sabe que existem cargos que somente podem ser ocupados por brasileiros natos. De acordo com o disposto na Constituição da República Federativa do Brasil, é privativo de brasileiro nato o cargo de",
    "alts": [
      "Governador do Distrito Federal.",
      "Deputado Federal.",
      "Senador da República.",
      "Ministro do Supremo Tribunal Federal.",
      "Advogado-Geral da União."
    ],
    "certa": 3,
    "porque": "Ministro do STF é cargo privativo de brasileiro nato (CF, art. 12, § 3º).",
    "origem": "real",
    "fonte": "Instituto AOCP · TRF2 2024 · Técnico Judiciário – Área Administrativa · Questão 11"
  },
  {
    "id": "real-aocp-trf2tec24-q12",
    "leiId": "constituicao-federal",
    "numero": "25",
    "ref": "CF/88 · Art. 25",
    "area": "Constitucional",
    "q": "De acordo com a Constituição da República Federativa do Brasil, compete aos Estados",
    "alts": [
      "elaborar e executar planos nacionais e regionais de ordenação do território e de desenvolvimento econômico e social.",
      "explorar, diretamente ou mediante autorização, concessão ou permissão, os serviços de transporte rodoviário interestadual e internacional de passageiros.",
      "organizar e manter o Poder Judiciário, o Ministério Público do Distrito Federal e dos Territórios e a Defensoria Pública dos Territórios.",
      "instituir diretrizes para o desenvolvimento urbano, inclusive habitação, saneamento básico e transportes urbanos.",
      "explorar diretamente, ou mediante concessão, os serviços locais de gás canalizado, na forma da lei, vedada a edição de medida provisória para a sua regulamentação."
    ],
    "certa": 4,
    "porque": "Compete aos Estados explorar diretamente, ou mediante concessão, os serviços locais de gás canalizado (CF, art. 25, § 2º).",
    "origem": "real",
    "fonte": "Instituto AOCP · TRF2 2024 · Técnico Judiciário – Área Administrativa · Questão 12"
  },
  {
    "id": "real-aocp-trf2tec24-q13",
    "leiId": "constituicao-federal",
    "numero": "40",
    "ref": "CF/88 · Art. 40",
    "area": "Constitucional",
    "q": "De acordo com o disposto na Constituição da República Federativa do Brasil a respeito do servidor público, assinale a alternativa correta.",
    "alts": [
      "Aplica-se ao agente público ocupante, exclusivamente, de cargo em comissão declarado em lei de livre nomeação e exoneração, de outro cargo temporário, inclusive mandato eletivo, ou de emprego público, o Regime Geral de Previdência Social.",
      "Como condição para a aquisição da estabilidade, é dispensada a avaliação especial de desempenho por comissão instituída para essa finalidade.",
      "O servidor abrangido por regime próprio de previdência social será aposentado compulsoriamente, com proventos integrais, aos 60 anos de idade, ou aos 65 anos de idade, na forma de lei complementar.",
      "A União, os Estados e o Distrito Federal manterão escolas de governo para a formação e o aperfeiçoamento dos servidores públicos, constituindo-se a participação nos cursos um dos requisitos para a promoção na carreira, vedada, para isso, a celebração de convênios ou contratos entre os entes federados.",
      "É autorizada a incorporação de vantagens de caráter temporário ou vinculadas ao exercício de função de confiança ou de cargo em comissão à remuneração do cargo efetivo."
    ],
    "certa": 0,
    "porque": "Quem ocupa só cargo em comissão, cargo temporário ou emprego público está no Regime Geral de Previdência Social (CF, art. 40).",
    "origem": "real",
    "fonte": "Instituto AOCP · TRF2 2024 · Técnico Judiciário – Área Administrativa · Questão 13"
  },
  {
    "id": "real-aocp-trf2tec24-q14",
    "leiId": "constituicao-federal",
    "numero": "7",
    "ref": "CF/88 · Art. 7º",
    "area": "Constitucional",
    "q": "De acordo com o disposto na Constituição da República Federativa do Brasil e o entendimento dos tribunais superiores, assinale a alternativa correta.",
    "alts": [
      "A trabalhadora gestante tem direito ao gozo de licença-maternidade e à estabilidade provisória, independentemente do regime jurídico aplicável, se contratual ou administrativo, ainda que ocupe cargo em comissão ou seja contratada por tempo determinado.",
      "A enfermidade ou doença mental, ainda que tenha sido estabelecida a curatela, configura, por si, elemento suficiente para determinar que a pessoa com deficiência não tem discernimento para os atos da vida civil.",
      "O adicional de 1/3 (um terço) constitucional não incide sobre a remuneração relativa a todo período de férias.",
      "Observada a independência das esferas, são admissíveis em processos administrativos, de qualquer espécie, as provas consideradas ilícitas pelo Poder Judiciário.",
      "É defeso o pagamento de remuneração em valor inferior ao salário mínimo ao servidor público, exceto se laborar em jornada reduzida de trabalho."
    ],
    "certa": 0,
    "porque": "Licença-maternidade e estabilidade provisória da gestante valem independentemente do regime jurídico, inclusive cargo em comissão ou contrato temporário (CF, art. 7º).",
    "origem": "real",
    "fonte": "Instituto AOCP · TRF2 2024 · Técnico Judiciário – Área Administrativa · Questão 14"
  },
  {
    "id": "real-aocp-trf2tec24-q15",
    "leiId": "constituicao-federal",
    "numero": "109",
    "ref": "CF/88 · Art. 109",
    "area": "Constitucional",
    "q": "De acordo com o disposto na Constituição da República Federativa do Brasil e o entendimento dos tribunais superiores, assinale a alternativa INCORRETA.",
    "alts": [
      "É inconstitucional a exigência de inscrição do Defensor Público nos quadros da Ordem dos Advogados do Brasil.",
      "Afronta o princípio da separação dos poderes a anulação judicial de cláusula de contrato de concessão firmado por Agência Reguladora e prestadora de serviço de telefonia que, em observância aos marcos regulatórios estabelecidos pelo Legislador, autoriza a incidência de reajuste de alguns itens tarifários em percentual superior ao do índice inflacionário fixado, quando este não é superado pela média ponderada de todos os itens.",
      "Compete à Justiça Federal processar e julgar feitos em que se discuta controvérsia relativa à expedição de diploma de conclusão de curso superior realizado em instituição privada de ensino que integre o Sistema Federal de Ensino, exceto quando a pretensão se limitar ao pagamento de indenização.",
      "Em respeito ao princípio da separação dos poderes, quando não caracterizado o desrespeito às normas constitucionais, é defeso ao Poder Judiciário exercer o controle jurisdicional em relação à interpretação do sentido e do alcance de normas meramente regimentais das Casas Legislativas, por se tratar de matéria interna corporis.",
      "Compete à Justiça comum processar e julgar demandas em que se discute o recolhimento e o repasse de contribuição sindical de servidores públicos regidos pelo regime estatutário."
    ],
    "certa": 2,
    "porque": "A alternativa incorreta atribui à Justiça Federal controvérsia sobre diploma de instituição privada; a competência dos juízes federais é a do art. 109 da CF.",
    "origem": "real",
    "fonte": "Instituto AOCP · TRF2 2024 · Técnico Judiciário – Área Administrativa · Questão 15"
  },
  {
    "id": "real-aocp-trf2tec24-q19",
    "leiId": "improbidade",
    "numero": "11",
    "ref": "Lei 8.429/1992 · Art. 11",
    "area": "Administrativo",
    "q": "A prática do nepotismo é conduta há muito combatida pela doutrina e pela jurisprudência, e, de acordo com a Lei de Improbidade Administrativa (Lei nº 8.429/1992), tal conduta",
    "alts": [
      "é ato de improbidade administrativa que causa prejuízo ao erário.",
      "não constitui ato de improbidade administrativa.",
      "é ato de improbidade administrativa que importa enriquecimento ilícito.",
      "é ato de improbidade administrativa decorrente de permitir ou facilitar para que terceiro se enriqueça ilicitamente.",
      "é ato de improbidade administrativa que atenta contra os princípios da Administração Pública."
    ],
    "certa": 4,
    "porque": "Nepotismo atenta contra os princípios da Administração Pública, ato de improbidade do art. 11 da Lei 8.429/1992.",
    "origem": "real",
    "fonte": "Instituto AOCP · TRF2 2024 · Técnico Judiciário – Área Administrativa · Questão 19"
  },
  {
    "id": "real-aocp-trf2tec24-q22",
    "leiId": "juizados",
    "numero": "3",
    "ref": "Lei 9.099/1995 · Art. 3º",
    "area": "Processo",
    "q": "Fernando, médico, pretende propor ação em face de Tuane, nutricionista, para a cobrança de obrigação não paga no prazo fixado. O valor da dívida é de R$ 1.000 (mil reais), conforme indicado na nota promissória. Com base nessas informações, Fernando poderá propor ação no",
    "alts": [
      "Juizado Especial Cível.",
      "Juizado Especial Federal Cível.",
      "Juizado Especial da Fazenda Pública.",
      "Tribunal Regional Federal.",
      "Tribunal Regional do Trabalho."
    ],
    "certa": 0,
    "porque": "Causa cível de menor complexidade, até 40 salários-mínimos, pode ir ao Juizado Especial Cível (Lei 9.099/1995, art. 3º).",
    "origem": "real",
    "fonte": "Instituto AOCP · TRF2 2024 · Técnico Judiciário – Área Administrativa · Questão 22"
  },
  {
    "id": "real-aocp-trf2tec24-q23",
    "leiId": "cpc",
    "numero": "98",
    "ref": "CPC · Art. 98",
    "area": "Processo",
    "q": "Nos termos do Código de Processo Civil, é correto afirmar que o deferimento/concessão da gratuidade da justiça ao beneficiário compreende, EXCETO",
    "alts": [
      "os selos postais.",
      "as despesas com a realização de exame de código genético – DNA e de outros exames considerados essenciais.",
      "os honorários do advogado e do perito e a remuneração do intérprete ou do tradutor nomeado para apresentação de versão em português de documento redigido em língua estrangeira.",
      "o custo com a elaboração de memória de cálculo, quando exigida para instauração da execução.",
      "o dever de pagar, ao final, as multas processuais que lhe sejam impostas."
    ],
    "certa": 4,
    "porque": "A gratuidade da justiça do art. 98 do CPC cobre custas e despesas, mas não afasta o dever de pagar multas processuais impostas.",
    "origem": "real",
    "fonte": "Instituto AOCP · TRF2 2024 · Técnico Judiciário – Área Administrativa · Questão 23"
  },
  {
    "id": "real-aocp-trf2tec24-q24",
    "leiId": "cpc",
    "numero": "17",
    "ref": "CPC · Art. 17",
    "area": "Processo",
    "q": "Conforme prevê o Código de Processo Civil, para postular em juízo (propor ação), é necessário ter",
    "alts": [
      "legitimidade e recursos financeiros.",
      "interesse e legitimidade.",
      "capacidade civil e possibilidade jurídica do pedido.",
      "interesse e direito.",
      "liberdade e advogado."
    ],
    "certa": 1,
    "porque": "Para postular em juízo é necessário ter interesse e legitimidade (CPC, art. 17).",
    "origem": "real",
    "fonte": "Instituto AOCP · TRF2 2024 · Técnico Judiciário – Área Administrativa · Questão 24"
  },
  {
    "id": "real-aocp-trf2tec24-q26",
    "leiId": "codigo-penal",
    "numero": "29",
    "ref": "CP · Art. 29",
    "area": "Penal",
    "q": "Em relação ao concurso de pessoas, assinale a alternativa correta.",
    "alts": [
      "A teoria do concurso de pessoas só interessa aos delitos unissubjetivos, considerando que, nos delitos plurissubjetivos, a reunião de pessoas é da essência do próprio tipo penal.",
      "Resta configurado o concurso de pessoas quando dois ou mais indivíduos concorrem para a prática de um mesmo crime, sendo irrelevante que tenham identidade de propósitos.",
      "As circunstâncias objetivas se comunicam mesmo que o coautor não tenha conhecimento delas.",
      "O Código Penal não distingue a autoria da participação, e a doutrina reconhece unicamente a participação em sua forma material.",
      "As circunstâncias e condições pessoais sempre se comunicam, considerando que os agentes atuam objetivando a prática de um mesmo evento criminoso."
    ],
    "certa": 0,
    "porque": "Concurso de pessoas do art. 29 do CP só interessa aos delitos unissubjetivos; nos plurissubjetivos, a reunião de pessoas já é essência do tipo.",
    "origem": "real",
    "fonte": "Instituto AOCP · TRF2 2024 · Técnico Judiciário – Área Administrativa · Questão 26"
  },
  {
    "id": "real-aocp-trf2tec24-q27",
    "leiId": "codigo-penal",
    "numero": "329",
    "ref": "CP · Art. 329",
    "area": "Penal",
    "q": "São crimes contra a Administração da Justiça as seguintes condutas, EXCETO",
    "alts": [
      "reingressar no território nacional o estrangeiro que dele foi expulso.",
      "auxiliar a subtrair-se à ação de autoridade pública autor de crime a que é cominada pena de reclusão.",
      "amotinarem-se presos, perturbando a ordem ou disciplina da prisão.",
      "opor-se à execução de ato legal, mediante violência ou ameaça a funcionário competente para executá-lo ou a quem lhe esteja prestando auxílio.",
      "acusar-se, perante a autoridade, de crime inexistente ou praticado por outrem."
    ],
    "certa": 3,
    "porque": "Opor-se a ato legal com violência ou ameaça é resistência (CP, art. 329), crime contra a Administração em geral, não contra a Administração da Justiça.",
    "origem": "real",
    "fonte": "Instituto AOCP · TRF2 2024 · Técnico Judiciário – Área Administrativa · Questão 27"
  },
  {
    "id": "real-aocp-trf2tec24-q28",
    "leiId": "codigo-penal",
    "numero": "327",
    "ref": "CP · Art. 327",
    "area": "Penal",
    "q": "Determinado município brasileiro contratou a empresa Vênus para a realização de serviços de reprografia. Um dos funcionários da contratada, aproveitando-se da facilidade por exercer suas atividades no Paço Municipal, apropriou-se de um scaner de propriedade do município, aparelho que detinha para exercer suas funções em prol do município. Nessa situação, considerando a definição de funcionário público (art. 327 do Código Penal), é correto afirmar que",
    "alts": [
      "houve a prática do crime de peculato apropriação.",
      "a situação possibilita a aplicação da figura do funcionário público por equiparação, mas o crime cometido não se enquadra nos crimes contra a Administração Pública.",
      "o funcionário da empresa contratada não pode ser equiparado a funcionário público.",
      "cometeu-se o crime de peculato furto.",
      "a situação narrada possibilita apenas as sanções administrativas inerentes à contratação da empresa."
    ],
    "certa": 2,
    "porque": "Funcionário público por equiparação é quem exerce cargo, emprego ou função em entidade paraestatal ou prestadora de serviço típico (CP, art. 327); reprografia não equipara.",
    "origem": "real",
    "fonte": "Instituto AOCP · TRF2 2024 · Técnico Judiciário – Área Administrativa · Questão 28"
  },
  {
    "id": "real-aocp-trf2tec24-q29",
    "leiId": "codigo-penal",
    "numero": "97",
    "ref": "CP · Art. 97",
    "area": "Penal",
    "q": "Acerca das medidas de segurança de acordo com o Código Penal, assinale a alternativa correta.",
    "alts": [
      "A internação em hospital de custódia será por tempo indeterminado, perdurando até que seja constatada pelo juiz, mediante todas as provas admitidas, a cessação da periculosidade.",
      "Extinta a punibilidade, não é possível a imposição de medida de segurança, no entanto subsiste a medida de segurança imposta anteriormente à extinção da punibilidade.",
      "Em qualquer fase do tratamento ambulatorial, poderá o juiz determinar a internação, se essa providência for necessária para fins curativos.",
      "Reconhecendo que o sujeito é inimputável, o juiz determinará sua internação e, se o caso for punível com pena de detenção, deverá submetê-lo a tratamento psiquiátrico em hospital de custódia.",
      "O Código Penal não admite mais como espécie de medida de segurança o tratamento ambulatorial."
    ],
    "certa": 2,
    "porque": "Em qualquer fase do tratamento ambulatorial, o juiz pode determinar a internação se necessária para fins curativos (CP, art. 97).",
    "origem": "real",
    "fonte": "Instituto AOCP · TRF2 2024 · Técnico Judiciário – Área Administrativa · Questão 29"
  },
  {
    "id": "real-aocp-trf2tec24-q30",
    "leiId": "codigo-penal",
    "numero": "26",
    "ref": "CP · Art. 26",
    "area": "Penal",
    "q": "De acordo com o Código Penal, a respeito da imputabilidade penal, assinale a alternativa correta.",
    "alts": [
      "O agente que se embriagou voluntariamente, tornando-se, ao tempo da ação, inteiramente incapaz de entender o caráter ilícito do fato, é isento de pena.",
      "Há exclusão da imputabilidade quando o agente pratica o crime imbuído de uma violenta emoção.",
      "A inimputabilidade em razão da idade é definida pelo Código Penal através do critério psicológico.",
      "Na embriaguez preordenada, admite-se a redução de pena.",
      "Nos casos de inimputabilidade em razão de anomalia psíquica, o Código Penal adota o critério biopsicológico."
    ],
    "certa": 4,
    "porque": "Na inimputabilidade por anomalia psíquica, o CP adota o critério biopsicológico (art. 26): doença mental mais incapacidade de entender ou de se determinar.",
    "origem": "real",
    "fonte": "Instituto AOCP · TRF2 2024 · Técnico Judiciário – Área Administrativa · Questão 30"
  },
  {
    "id": "real-aocp-trf2tec24-q37",
    "leiId": "constituicao-federal",
    "numero": "165",
    "ref": "CF/88 · Art. 165",
    "area": "Constitucional",
    "q": "Conforme previsto no art. 165, § 8º, da Constituição Federal, “A lei orçamentária anual não conterá dispositivo estranho à previsão da receita e à fixação da despesa [...]”. Nesse contexto, de acordo com a doutrina, tal dispositivo constitucional consagra o princípio orçamentário da",
    "alts": [
      "legalidade.",
      "exclusividade.",
      "especialização.",
      "unidade.",
      "programação."
    ],
    "certa": 1,
    "porque": "A lei orçamentária anual não conterá dispositivo estranho à receita e à despesa: é o princípio da exclusividade (CF, art. 165, § 8º).",
    "origem": "real",
    "fonte": "Instituto AOCP · TRF2 2024 · Técnico Judiciário – Área Administrativa · Questão 37"
  },
  {
    "id": "real-aocp-trf2tec24-q38",
    "leiId": "constituicao-federal",
    "numero": "165",
    "ref": "CF/88 · Art. 165",
    "area": "Constitucional",
    "q": "A lei orçamentária anual pode ser considerada a mais importante das leis orçamentárias, pois é ela quem detalha as projeções de despesas e receitas para o ano subsequente. Nesse sentido, à luz da Constituição Federal, no âmbito da União, é correto afirmar que a lei orçamentária anual",
    "alts": [
      "é de iniciativa privativa do Presidente da República.",
      "é de iniciativa privativa do Senado Federal.",
      "é de iniciativa privativa do Supremo Tribunal Federal.",
      "é de iniciativa privativa da Mesa do Congresso Nacional.",
      "admite iniciativa de qualquer membro ou Comissão da Câmara dos Deputados, do Senado Federal ou do Congresso Nacional, bem como do Presidente da República e do Supremo Tribunal Federal."
    ],
    "certa": 0,
    "porque": "Leis orçamentárias são de iniciativa do Poder Executivo (CF, art. 165); na União, a LOA é de iniciativa privativa do Presidente da República.",
    "origem": "real",
    "fonte": "Instituto AOCP · TRF2 2024 · Técnico Judiciário – Área Administrativa · Questão 38"
  }
];

export const QUESTOES_REAIS: Questao[] = [
  ...QUESTOES_REAIS_CEBRASPE_PGE_PR_2024,
  ...QUESTOES_REAIS_FGV_OAB,
  ...QUESTOES_REAIS_CEBRASPE_PGE_2024_2025,
  ...QUESTOES_REAIS_AOCP_TRF2_2024,
];
