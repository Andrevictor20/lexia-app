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

export const QUESTOES_REAIS: Questao[] = [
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
