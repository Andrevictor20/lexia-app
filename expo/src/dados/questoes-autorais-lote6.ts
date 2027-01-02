// Questões AUTORAIS lote 6 (2027-01-02): 80 criadas para as áreas
// fracas do banco — 16 por grupo: Consumidor (CDC), Infância
// (ECA), Empresarial (Falências, Sociedades Anônimas, Propriedade
// Industrial e Direitos Autorais, 4 por lei), Social (Maria da
// Penha 4, Estatuto da Pessoa Idosa, Inclusão, LDB e SUS, 3 por
// lei) e Previdenciário (Lei de Benefícios) — no estilo
// FGV/Cebraspe (caso curto + 4 alternativas). Critério: artigo
// vigente do pacote (expo/src/dados/leis.json) lido antes da
// redação, ainda não usado pelas autorais existentes, gabarito
// sustentado literalmente pelo texto do artigo, distrator por
// troca de prazo/sujeito/exceção, certa distribuída entre as 4
// posições (4 por posição em cada grupo de 16). Rotuladas
// "Autoral Lexia · no estilo FGV/Cebraspe": nunca fingir questão
// de banca. Coordenador integra em questoes.ts (este arquivo não
// é importado ainda de propósito).
import type { Questao } from "./questoes.ts";

export const QUESTOES_AUTORAIS_LOTE6: Questao[] = [
  {
    "id": "autoral-cdc-55-l61",
    "leiId": "cdc",
    "numero": "55",
    "ref": "CDC · Art. 55",
    "area": "Consumidor",
    "q": "Município pretende fiscalizar publicidade e mercado de consumo, e fornecedor alega que só a União pode baixar normas e fiscalizar. Segundo o CDC:",
    "alts": [
      "União, Estados e Distrito Federal, em caráter concorrente e nas respectivas áreas, baixarão normas sobre produção, industrialização, distribuição e consumo; União, Estados, Distrito Federal e Municípios fiscalizarão e controlarão produção, distribuição, publicidade e mercado de consumo, podendo órgãos oficiais notificar fornecedores, resguardado o segredo industrial.",
      "Somente a União baixa normas e fiscaliza o mercado de consumo.",
      "Municípios não podem fiscalizar publicidade nem mercado de consumo.",
      "A notificação a fornecedor dispensa resguardar segredo industrial."
    ],
    "certa": 0,
    "porque": "O art. 55 prevê competência concorrente para normas e fiscalização inclusive municipal.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-cdc-57-l62",
    "leiId": "cdc",
    "numero": "57",
    "ref": "CDC · Art. 57",
    "area": "Consumidor",
    "q": "Órgão de defesa do consumidor aplica multa a fornecedor sem procedimento administrativo e sem considerar gravidade, vantagem ou condição econômica. Segundo o CDC:",
    "alts": [
      "A multa independe de procedimento administrativo.",
      "A multa, graduada conforme a gravidade da infração, a vantagem auferida e a condição econômica do fornecedor, será aplicada mediante procedimento administrativo, revertendo aos fundos de proteção ao consumidor cabíveis.",
      "Gravidade e vantagem auferida não influenciam a graduação.",
      "O valor reverte sempre ao fornecedor autuado."
    ],
    "certa": 1,
    "porque": "O art. 57 exige procedimento administrativo e graduação por gravidade, vantagem e condição econômica.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-cdc-59-l63",
    "leiId": "cdc",
    "numero": "59",
    "ref": "CDC · Art. 59",
    "area": "Consumidor",
    "q": "Fornecedor reincide em infração de maior gravidade e a administração cogita interdição e intervenção administrativa. Segundo o CDC:",
    "alts": [
      "Essas penas dispensam procedimento administrativo e ampla defesa.",
      "A intervenção administrativa é proibida em qualquer hipótese.",
      "Cassação de alvará, interdição, suspensão temporária da atividade e intervenção administrativa serão aplicadas mediante procedimento administrativo, assegurada ampla defesa, quando o fornecedor reincidir nas infrações de maior gravidade; a intervenção cabe quando as circunstâncias desaconselharem cassação, interdição ou suspensão.",
      "A reincidência é irrelevante para essas penas."
    ],
    "certa": 2,
    "porque": "O art. 59 condiciona as penas a procedimento com ampla defesa e reincidência em infração grave.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-cdc-63-l64",
    "leiId": "cdc",
    "numero": "63",
    "ref": "CDC · Art. 63",
    "area": "Consumidor",
    "q": "Fabricante omite na embalagem e na publicidade sinais ostensivos sobre a periculosidade do produto. Segundo o CDC, essa conduta:",
    "alts": [
      "É mera infração administrativa, sem pena criminal.",
      "Tem pena de detenção de um a seis meses, ainda que dolosa.",
      "Não alcança a falta de alerta sobre periculosidade de serviço.",
      "Constitui crime punido com detenção de seis meses a dois anos e multa, incorrendo nas mesmas penas quem deixar de alertar, por recomendações escritas ostensivas, sobre a periculosidade do serviço a ser prestado."
    ],
    "certa": 3,
    "porque": "O art. 63 tipifica omitir dizeres ou sinais ostensivos sobre nocividade ou periculosidade.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-cdc-66-l65",
    "leiId": "cdc",
    "numero": "66",
    "ref": "CDC · Art. 66",
    "area": "Consumidor",
    "q": "Vendedor faz afirmação enganosa sobre a durabilidade e a garantia do produto, e terceiro patrocina a oferta. Segundo o CDC:",
    "alts": [
      "Fazer afirmação falsa ou enganosa, ou omitir informação relevante sobre natureza, característica, qualidade, quantidade, segurança, desempenho, durabilidade, preço ou garantia é crime com detenção de três meses a um ano e multa, incorrendo nas mesmas penas quem patrocinar a oferta.",
      "Patrocinar a oferta nunca gera a mesma pena.",
      "A omissão de informação relevante não é tipificada.",
      "A pena dolosa é de detenção de seis meses a dois anos."
    ],
    "certa": 0,
    "porque": "O art. 66 tipifica a afirmação falsa ou enganosa e equipara quem patrocina a oferta.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-cdc-68-l66",
    "leiId": "cdc",
    "numero": "68",
    "ref": "CDC · Art. 68",
    "area": "Consumidor",
    "q": "Agência promove publicidade que sabe ser capaz de induzir o consumidor a comportamento perigoso à saúde. Segundo o CDC:",
    "alts": [
      "Só há crime se o consumidor efetivamente se ferir.",
      "Fazer ou promover publicidade que sabe ou deveria saber ser capaz de induzir o consumidor a se comportar de forma prejudicial ou perigosa à sua saúde ou segurança é crime com detenção de seis meses a dois anos e multa.",
      "A pena é de detenção de um a seis meses ou multa.",
      "Publicidade perigosa à segurança está fora do tipo penal."
    ],
    "certa": 1,
    "porque": "O art. 68 tipifica a publicidade capaz de induzir comportamento prejudicial ou perigoso.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-cdc-72-l67",
    "leiId": "cdc",
    "numero": "72",
    "ref": "CDC · Art. 72",
    "area": "Consumidor",
    "q": "Empresa de cadastro impede consumidor de acessar informações que sobre ele constam em seu banco de dados. Segundo o CDC:",
    "alts": [
      "Dificultar o acesso é permitido se houver taxa.",
      "A conduta só é crime em fichas, não em banco de dados.",
      "Impedir ou dificultar o acesso do consumidor às informações que sobre ele constem em cadastros, banco de dados, fichas e registros é crime com detenção de seis meses a um ano ou multa.",
      "A pena é de detenção de três meses a um ano e multa."
    ],
    "certa": 2,
    "porque": "O art. 72 tipifica impedir ou dificultar o acesso do consumidor às suas informações.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-cdc-74-l68",
    "leiId": "cdc",
    "numero": "74",
    "ref": "CDC · Art. 74",
    "area": "Consumidor",
    "q": "Loja entrega produto sem o termo de garantia adequadamente preenchido e sem especificação clara de seu conteúdo. Segundo o CDC:",
    "alts": [
      "O termo de garantia pode ser entregue em branco.",
      "A conduta é apenas infração administrativa.",
      "A pena é de detenção de seis meses a dois anos e multa.",
      "Deixar de entregar ao consumidor o termo de garantia adequadamente preenchido e com especificação clara de seu conteúdo é crime com detenção de um a seis meses ou multa."
    ],
    "certa": 3,
    "porque": "O art. 74 tipifica a não entrega do termo de garantia preenchido e claro.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-cdc-76-l69",
    "leiId": "cdc",
    "numero": "76",
    "ref": "CDC · Art. 76",
    "area": "Consumidor",
    "q": "Crime de consumo é cometido em calamidade, com grave dano coletivo e em operação com medicamentos essenciais. Segundo o CDC:",
    "alts": [
      "São circunstâncias agravantes, entre outras, serem cometidos em grave crise econômica ou calamidade, ocasionarem grave dano individual ou coletivo, dissimular-se a natureza ilícita e serem praticados em operações com alimentos, medicamentos ou produtos ou serviços essenciais.",
      "Calamidade é circunstância atenuante dos crimes de consumo.",
      "Grave dano coletivo não agrava o crime.",
      "Operações com medicamentos essenciais não agravam a pena."
    ],
    "certa": 0,
    "porque": "O art. 76 lista as circunstâncias agravantes dos crimes do CDC.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-cdc-78-l610",
    "leiId": "cdc",
    "numero": "78",
    "ref": "CDC · Art. 78",
    "area": "Consumidor",
    "q": "Condenado por crime de consumo, além de prisão e multa, cogita-se publicar a condenação às suas expensas. Segundo o CDC:",
    "alts": [
      "A publicação da condenação é vedada pelo CDC.",
      "Além das penas privativas de liberdade e de multa, podem ser impostas, cumulativa ou alternadamente, interdição temporária de direitos, publicação em órgãos de grande circulação ou audiência, às expensas do condenado, de notícia sobre fatos e condenação, e prestação de serviços à comunidade.",
      "Essas penas só podem ser impostas cumulativamente, nunca alternadamente.",
      "Prestação de serviços à comunidade não está prevista."
    ],
    "certa": 1,
    "porque": "O art. 78 prevê penas adicionais cumulativas ou alternadas, inclusive publicação às expensas do condenado.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-cdc-82-l611",
    "leiId": "cdc",
    "numero": "82",
    "ref": "CDC · Art. 82",
    "area": "Consumidor",
    "q": "Associação constituída há oito meses, com fim institucional de defesa do consumidor, quer propor ação coletiva prevista no CDC. Segundo o CDC:",
    "alts": [
      "Associação com menos de um ano nunca pode ser legitimada, sem exceção.",
      "É sempre exigida autorização assemblear da associação.",
      "São legitimados concorrentemente Ministério Público, União, Estados, Municípios e Distrito Federal, entidades e órgãos da Administração destinados à defesa do consumidor e associações legalmente constituídas há pelo menos um ano com esse fim institucional, dispensada autorização assemblear, podendo o juiz dispensar a pré-constituição em manifesto interesse social nas ações dos arts. 91 e seguintes.",
      "Municípios não são legitimados para a ação coletiva."
    ],
    "certa": 2,
    "porque": "O art. 82 lista os legitimados concorrentes e admite dispensar a pré-constituição em manifesto interesse social.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-cdc-83-l612",
    "leiId": "cdc",
    "numero": "83",
    "ref": "CDC · Art. 83",
    "area": "Consumidor",
    "q": "Para defender direito protegido pelo CDC, consumidor ou legitimado cogita espécie de ação não prevista expressamente no código. Segundo o CDC:",
    "alts": [
      "Só são admissíveis as ações expressamente nomeadas no CDC.",
      "Ações capazes de tutela efetiva são vedadas se atípicas.",
      "A defesa coletiva admite apenas ação civil pública.",
      "Para a defesa dos direitos e interesses protegidos pelo CDC são admissíveis todas as espécies de ações capazes de propiciar sua adequada e efetiva tutela."
    ],
    "certa": 3,
    "porque": "O art. 83 admite todas as espécies de ações capazes de tutela adequada e efetiva.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-cdc-84-l613",
    "leiId": "cdc",
    "numero": "84",
    "ref": "CDC · Art. 84",
    "area": "Consumidor",
    "q": "Em ação de obrigação de fazer, fornecedor pede converter tudo em perdas e danos, embora a tutela específica seja possível e o autor não tenha optado pela conversão. Segundo o CDC:",
    "alts": [
      "O juiz concederá a tutela específica ou providências que assegurem resultado prático equivalente; a conversão em perdas e danos só é admissível se por elas optar o autor ou se impossível a tutela específica ou o resultado correspondente, podendo impor multa diária e medidas como busca e apreensão e impedimento de atividade nociva.",
      "A conversão em perdas e danos é sempre a primeira opção do juiz.",
      "Multa diária depende necessariamente de pedido do autor.",
      "Busca e apreensão não pode ser determinada para a tutela específica."
    ],
    "certa": 0,
    "porque": "O art. 84 privilegia a tutela específica e só admite conversão por opção do autor ou impossibilidade.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-cdc-87-l614",
    "leiId": "cdc",
    "numero": "87",
    "ref": "CDC · Art. 87",
    "area": "Consumidor",
    "q": "Associação propõe ação coletiva de consumo e é cobrada a adiantar custas e honorários periciais, sem má-fé comprovada. Segundo o CDC:",
    "alts": [
      "A associação sempre adianta custas e honorários periciais.",
      "Nas ações coletivas do CDC não haverá adiantamento de custas, emolumentos, honorários periciais e outras despesas, nem condenação da associação autora, salvo comprovada má-fé, em honorários, custas e despesas; na litigância de má-fé, associação e diretores responsáveis respondem solidariamente e ao décuplo das custas.",
      "Mesmo sem má-fé, a associação autora é condenada em custas.",
      "Na má-fé, só a associação responde, nunca seus diretores."
    ],
    "certa": 1,
    "porque": "O art. 87 dispensa adiantamento e condenação da associação, salvo má-fé comprovada.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-cdc-93-l615",
    "leiId": "cdc",
    "numero": "93",
    "ref": "CDC · Art. 93",
    "area": "Consumidor",
    "q": "Dano de consumo de âmbito nacional é levado a juízo, ressalvada a competência da Justiça Federal. Segundo o CDC, é competente a justiça local:",
    "alts": [
      "Sempre no foro do domicílio do fornecedor, qualquer que seja o âmbito.",
      "Para dano nacional, apenas no foro do lugar do dano local.",
      "No foro do lugar onde ocorreu ou deva ocorrer o dano, quando de âmbito local, e no foro da Capital do Estado ou do Distrito Federal, para danos de âmbito nacional ou regional.",
      "A Capital do Estado nunca é competente para dano regional."
    ],
    "certa": 2,
    "porque": "O art. 93 fixa o foro pelo âmbito local, nacional ou regional do dano.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-cdc-102-l616",
    "leiId": "cdc",
    "numero": "102",
    "ref": "CDC · Art. 102",
    "area": "Consumidor",
    "q": "Produto de uso regular revela-se nocivo à saúde pública e legitimado quer compelir o Poder Público a proibir sua venda em todo o país. Segundo o CDC:",
    "alts": [
      "A proibição só pode alcançar o município da ação.",
      "Alteração de fórmula ou acondicionamento não pode ser pedida.",
      "Produto nocivo em uso regular não autoriza essa ação.",
      "Os legitimados poderão propor ação visando compelir o Poder Público competente a proibir, em todo o território nacional, a produção, divulgação, distribuição ou venda, ou a determinar alteração na composição, estrutura, fórmula ou acondicionamento de produto cujo uso ou consumo regular se revele nocivo ou perigoso à saúde pública e à incolumidade pessoal."
    ],
    "certa": 3,
    "porque": "O art. 102 autoriza ação para proibir ou alterar produto nocivo ou perigoso em uso regular.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-eca-24-l61",
    "leiId": "eca",
    "numero": "24",
    "ref": "ECA · Art. 24",
    "area": "Infância",
    "q": "Pai descumpre injustificadamente deveres do poder familiar e cogita-se sua suspensão sem contraditório. Segundo o ECA:",
    "alts": [
      "A perda e a suspensão do poder familiar serão decretadas judicialmente, em procedimento contraditório, nos casos previstos na legislação civil e na hipótese de descumprimento injustificado dos deveres e obrigações do art. 22.",
      "A suspensão pode ser decretada administrativamente, sem contraditório.",
      "Descumprimento injustificado dos deveres do art. 22 é irrelevante.",
      "Perda do poder familiar dispensa decisão judicial."
    ],
    "certa": 0,
    "porque": "O art. 24 exige decreto judicial em procedimento contraditório.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-eca-26-l62",
    "leiId": "eca",
    "numero": "26",
    "ref": "ECA · Art. 26",
    "area": "Infância",
    "q": "Pais querem reconhecer filho havido fora do casamento antes do nascimento, por testamento. Segundo o ECA:",
    "alts": [
      "O reconhecimento só pode ocorrer no termo de nascimento.",
      "Os filhos havidos fora do casamento poderão ser reconhecidos pelos pais, conjunta ou separadamente, no próprio termo de nascimento, por testamento, mediante escritura ou outro documento público, qualquer que seja a origem da filiação, podendo o reconhecimento preceder o nascimento ou suceder ao falecimento se deixar descendentes.",
      "Reconhecimento por testamento é vedado.",
      "O reconhecimento nunca pode preceder o nascimento."
    ],
    "certa": 1,
    "porque": "O art. 26 admite reconhecimento conjunto ou separado, inclusive antes do nascimento.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-eca-32-l63",
    "leiId": "eca",
    "numero": "32",
    "ref": "ECA · Art. 32",
    "area": "Infância",
    "q": "Pessoa assume a guarda de criança e recusa prestar compromisso formal. Segundo o ECA:",
    "alts": [
      "O compromisso só é exigido na tutela, não na guarda.",
      "O compromisso é oral e fora dos autos.",
      "Ao assumir a guarda ou a tutela, o responsável prestará compromisso de bem e fielmente desempenhar o encargo, mediante termo nos autos.",
      "Assumir guarda dispensa qualquer compromisso."
    ],
    "certa": 2,
    "porque": "O art. 32 exige compromisso mediante termo nos autos ao assumir guarda ou tutela.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-eca-34-l64",
    "leiId": "eca",
    "numero": "34",
    "ref": "ECA · Art. 34",
    "area": "Infância",
    "q": "Criança afastada do convívio familiar pode ir para acolhimento familiar ou institucional. Segundo o ECA:",
    "alts": [
      "O acolhimento institucional tem preferência sobre o familiar.",
      "O acolhimento familiar é medida definitiva e ordinária.",
      "Incentivos fiscais e subsídios são vedados nessa política.",
      "O poder público estimulará, por assistência jurídica, incentivos fiscais e subsídios, o acolhimento sob guarda de criança ou adolescente afastado do convívio familiar, e a inclusão em acolhimento familiar terá preferência ao acolhimento institucional, observado o caráter temporário e excepcional da medida."
    ],
    "certa": 3,
    "porque": "O art. 34 dá preferência ao acolhimento familiar, temporário e excepcional.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-eca-37-l65",
    "leiId": "eca",
    "numero": "37",
    "ref": "ECA · Art. 37",
    "area": "Infância",
    "q": "Tutor nomeado por testamento quer assumir a tutela sem controle judicial. Segundo o ECA:",
    "alts": [
      "O tutor nomeado por testamento ou documento autêntico deverá, em trinta dias após a abertura da sucessão, ingressar com pedido de controle judicial do ato, e a tutela só será deferida à pessoa indicada se comprovado ser vantajosa ao tutelando e não existir outra em melhores condições.",
      "O prazo para o controle judicial é de noventa dias.",
      "A indicação testamentária dispensa comprovar vantagem ao tutelando.",
      "Existindo pessoa em melhores condições, prevalece sempre o indicado."
    ],
    "certa": 0,
    "porque": "O art. 37 impõe controle judicial em 30 dias e vantagem ao tutelando.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-eca-38-l66",
    "leiId": "eca",
    "numero": "38",
    "ref": "ECA · Art. 38",
    "area": "Infância",
    "q": "Diante de fatos graves, cogita-se destituir a tutela de adolescente. Segundo o ECA:",
    "alts": [
      "A destituição da tutela é ato administrativo sem contraditório.",
      "Aplica-se à destituição da tutela o disposto no art. 24, ou seja, decreto judicial em procedimento contraditório nos casos legais.",
      "O art. 24 não se aplica à destituição da tutela.",
      "A destituição dispensa decisão judicial."
    ],
    "certa": 1,
    "porque": "O art. 38 remete a destituição da tutela ao art. 24.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-eca-40-l67",
    "leiId": "eca",
    "numero": "40",
    "ref": "ECA · Art. 40",
    "area": "Infância",
    "q": "Jovem de dezenove anos, nunca sob guarda ou tutela dos pretendentes, é indicado para adoção. Segundo o ECA:",
    "alts": [
      "O limite é de vinte e um anos à data do pedido.",
      "Estar sob guarda dos adotantes não excepciona o limite.",
      "O adotando deve contar com, no máximo, dezoito anos à data do pedido, salvo se já estiver sob a guarda ou tutela dos adotantes.",
      "Não há idade máxima para o adotando."
    ],
    "certa": 2,
    "porque": "O art. 40 fixa máximo de dezoito anos, salvo guarda ou tutela dos adotantes.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-eca-41-l68",
    "leiId": "eca",
    "numero": "41",
    "ref": "ECA · Art. 41",
    "area": "Infância",
    "q": "Após adoção, discute-se se o adotado mantém vínculos e direitos sucessórios com a família de origem. Segundo o ECA:",
    "alts": [
      "O adotado mantém todos os vínculos com pais e parentes de origem.",
      "Direitos sucessórios do adotado são menores que os do filho.",
      "Os impedimentos matrimoniais são afastados pela adoção.",
      "A adoção atribui a condição de filho ao adotado, com os mesmos direitos e deveres, inclusive sucessórios, desligando-o de qualquer vínculo com pais e parentes, salvo os impedimentos matrimoniais, sendo recíproco o direito sucessório com o adotante e seus parentes até o quarto grau, observada a vocação hereditária."
    ],
    "certa": 3,
    "porque": "O art. 41 atribui condição de filho e desliga vínculos, salvo impedimentos matrimoniais.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-eca-43-l69",
    "leiId": "eca",
    "numero": "43",
    "ref": "ECA · Art. 43",
    "area": "Infância",
    "q": "Pretendentes pedem adoção sem demonstrar vantagem ao adotando nem motivos legítimos. Segundo o ECA:",
    "alts": [
      "A adoção será deferida quando apresentar reais vantagens para o adotando e fundar-se em motivos legítimos.",
      "Basta a vontade dos pretendentes para deferir a adoção.",
      "Reais vantagens ao adotando são dispensáveis.",
      "Motivos legítimos não são requisito do deferimento."
    ],
    "certa": 0,
    "porque": "O art. 43 exige reais vantagens ao adotando e motivos legítimos.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-eca-44-l610",
    "leiId": "eca",
    "numero": "44",
    "ref": "ECA · Art. 44",
    "area": "Infância",
    "q": "Tutor que ainda não prestou contas de sua administração quer adotar o pupilo. Segundo o ECA:",
    "alts": [
      "O tutor pode adotar mesmo sem prestar contas.",
      "Enquanto não der conta de sua administração e saldar o seu alcance, não pode o tutor ou o curador adotar o pupilo ou o curatelado.",
      "A vedação alcança só o curador, não o tutor.",
      "Saldar o alcance é dispensável para adotar."
    ],
    "certa": 1,
    "porque": "O art. 44 veda a adoção pelo tutor ou curador antes de contas e saldo do alcance.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-eca-45-l611",
    "leiId": "eca",
    "numero": "45",
    "ref": "ECA · Art. 45",
    "area": "Infância",
    "q": "Adolescente de treze anos será adotado, os pais são conhecidos e não destituídos, mas ninguém colhe consentimentos. Segundo o ECA:",
    "alts": [
      "Consentimento dos pais conhecidos é sempre dispensável.",
      "Adotando maior de doze anos não precisa consentir.",
      "A adoção depende do consentimento dos pais ou do representante legal do adotando, dispensado se os pais forem desconhecidos ou destituídos do poder familiar, e, tratando-se de adotando maior de doze anos, será também necessário o seu consentimento.",
      "Pais destituídos do poder familiar ainda devem consentir."
    ],
    "certa": 2,
    "porque": "O art. 45 exige consentimento dos pais ou representante e do adotando maior de doze anos.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-eca-46-l612",
    "leiId": "eca",
    "numero": "46",
    "ref": "ECA · Art. 46",
    "area": "Infância",
    "q": "Adoção nacional é proposta sem estágio de convivência, embora o adotando esteja apenas sob guarda de fato. Segundo o ECA:",
    "alts": [
      "O estágio máximo é de trinta dias, sem prorrogação.",
      "A simples guarda de fato autoriza dispensar o estágio.",
      "Estágio de convivência nunca pode ser dispensado.",
      "A adoção será precedida de estágio de convivência pelo prazo máximo de noventa dias, prorrogável por até igual período por decisão fundamentada, podendo ser dispensado se o adotando já estiver sob tutela ou guarda legal do adotante por tempo suficiente, não bastando a simples guarda de fato."
    ],
    "certa": 3,
    "porque": "O art. 46 fixa estágio máximo de 90 dias e não admite dispensa pela guarda de fato.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-eca-48-l613",
    "leiId": "eca",
    "numero": "48",
    "ref": "ECA · Art. 48",
    "area": "Infância",
    "q": "Adotado de dezessete anos pede conhecer sua origem biológica e acessar o processo de adoção. Segundo o ECA:",
    "alts": [
      "O adotado tem direito de conhecer sua origem biológica e de obter acesso irrestrito ao processo após completar dezoito anos, podendo o acesso ser também deferido ao menor de dezoito anos, a seu pedido, assegurada orientação e assistência jurídica e psicológica.",
      "Menor de dezoito anos nunca pode acessar o processo.",
      "Após os dezoito anos, o acesso continua restrito e parcial.",
      "Conhecer a origem biológica é vedado ao adotado."
    ],
    "certa": 0,
    "porque": "O art. 48 garante origem e acesso irrestrito aos 18 anos, com acesso assistido antes.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-eca-49-l614",
    "leiId": "eca",
    "numero": "49",
    "ref": "ECA · Art. 49",
    "area": "Infância",
    "q": "Adotantes falecem e pais naturais alegam restabelecimento automático do poder familiar. Segundo o ECA:",
    "alts": [
      "A morte dos adotantes restabelece o poder familiar natural.",
      "A morte dos adotantes não restabelece o poder familiar dos pais naturais.",
      "O restabelecimento ocorre após um ano da morte.",
      "Só a morte de um adotante restabelece o poder familiar."
    ],
    "certa": 1,
    "porque": "O art. 49 declara que a morte dos adotantes não restabelece o poder familiar natural.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-eca-50-l615",
    "leiId": "eca",
    "numero": "50",
    "ref": "ECA · Art. 50",
    "area": "Infância",
    "q": "Interessado em adotar quer inscrição imediata, sem consulta técnica, sem ouvir o Ministério Público e sem preparação. Segundo o ECA:",
    "alts": [
      "A inscrição dispensa consulta técnica e Ministério Público.",
      "Preparação psicossocial e jurídica é proibida antes da inscrição.",
      "A autoridade judiciária manterá registro de crianças e adolescentes adotáveis e de interessados; o deferimento da inscrição dar-se-á após prévia consulta aos órgãos técnicos do juizado, ouvido o Ministério Público, não sendo deferida a quem não satisfizer requisitos legais, e será precedida de preparação psicossocial e jurídica.",
      "Não há registro de interessados em adoção por comarca."
    ],
    "certa": 2,
    "porque": "O art. 50 prevê registros, consulta técnica, oitiva do Ministério Público e preparação prévia.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-eca-51-l616",
    "leiId": "eca",
    "numero": "51",
    "ref": "ECA · Art. 51",
    "area": "Infância",
    "q": "Casal residente no exterior quer adotar criança brasileira sem esgotar possibilidades de família adotiva no Brasil. Segundo o ECA:",
    "alts": [
      "Não é preciso esgotar possibilidades de família brasileira.",
      "Adolescente não precisa ser consultado na adoção internacional.",
      "Brasileiros residentes no exterior não têm preferência sobre estrangeiros.",
      "A adoção internacional de criança ou adolescente brasileiro ou domiciliado no Brasil só terá lugar se comprovado que a colocação em família adotiva é a solução adequada, que foram esgotadas as possibilidades de colocação em família adotiva brasileira sem adotantes habilitados residentes no Brasil com perfil compatível e, tratando-se de adolescente, que ele foi consultado e está preparado, com parecer de equipe interprofissional."
    ],
    "certa": 3,
    "porque": "O art. 51 exige solução adequada, esgotamento nacional e consulta ao adolescente.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-falencias-8-l61",
    "leiId": "falencias",
    "numero": "8",
    "ref": "LRF · Art. 8º",
    "area": "Empresarial",
    "q": "Publicada a relação de credores, credor constata ausência de seu crédito e quer impugnar. Segundo a LRF:",
    "alts": [
      "Em dez dias da publicação da relação de credores, o Comitê, qualquer credor, o devedor ou seus sócios ou o Ministério Público podem apresentar impugnação apontando ausência de crédito ou contra legitimidade, importância ou classificação de crédito relacionado.",
      "O prazo de impugnação é de quinze dias da publicação.",
      "Só o devedor pode impugnar a relação de credores.",
      "Classificação do crédito não pode ser impugnada."
    ],
    "certa": 0,
    "porque": "O art. 8º da LRF fixa dez dias e legitima Comitê, credor, devedor, sócios e Ministério Público.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-falencias-9-l62",
    "leiId": "falencias",
    "numero": "9",
    "ref": "LRF · Art. 9º",
    "area": "Empresarial",
    "q": "Credor apresenta habilitação sem valor atualizado, origem, classificação nem documentos comprobatórios. Segundo a LRF, a habilitação deverá conter:",
    "alts": [
      "Apenas o nome do credor, dispensados documentos.",
      "Nome, endereço do credor e endereço para comunicações, valor atualizado até a decretação da falência ou o pedido de recuperação, origem e classificação, documentos comprobatórios e indicação de outras provas, garantia prestada e seu instrumento e especificação do objeto da garantia em posse do credor.",
      "Valor sem atualização e sem classificação basta.",
      "Garantia prestada nunca precisa ser indicada."
    ],
    "certa": 1,
    "porque": "O art. 9º da LRF lista o conteúdo obrigatório da habilitação de crédito.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-falencias-10-l63",
    "leiId": "falencias",
    "numero": "10",
    "ref": "LRF · Art. 10",
    "area": "Empresarial",
    "q": "Credor perde o prazo de habilitação e apresenta crédito retardatário na recuperação judicial. Segundo a LRF:",
    "alts": [
      "Crédito retardatário vota normalmente na recuperação, sem exceção.",
      "Créditos trabalhistas retardatários perdem o voto como os demais.",
      "Não observado o prazo legal, as habilitações serão recebidas como retardatárias e, na recuperação judicial, seus titulares, excetuados os de créditos derivados da relação de trabalho, não terão direito a voto nas deliberações da assembleia-geral de credores.",
      "Habilitação fora do prazo é sempre rejeitada de plano."
    ],
    "certa": 2,
    "porque": "O art. 10 da LRF recebe habilitações retardatárias e retira o voto, exceto créditos trabalhistas.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-falencias-11-l64",
    "leiId": "falencias",
    "numero": "11",
    "ref": "LRF · Art. 11",
    "area": "Empresarial",
    "q": "Crédito de credor é impugnado e ele quer saber prazo e forma de contestar. Segundo a LRF:",
    "alts": [
      "O prazo de contestação é de dez dias.",
      "Não é permitido juntar documentos na contestação.",
      "Credor impugnado não é intimado a contestar.",
      "Os credores cujos créditos forem impugnados serão intimados para contestar a impugnação em cinco dias, juntando os documentos que tiverem e indicando outras provas que reputem necessárias."
    ],
    "certa": 3,
    "porque": "O art. 11 da LRF fixa cinco dias para contestar a impugnação, com documentos e provas.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-sociedades-anonimas-5-l65",
    "leiId": "sociedades-anonimas",
    "numero": "5",
    "ref": "LSA · Art. 5º",
    "area": "Empresarial",
    "q": "Fundadores querem fixar o capital social em moeda estrangeira no estatuto. Segundo a LSA:",
    "alts": [
      "O estatuto da companhia fixará o valor do capital social, expresso em moeda nacional, sendo a expressão monetária do capital realizado corrigida anualmente.",
      "O capital pode ser expresso livremente em moeda estrangeira.",
      "O estatuto não precisa fixar o valor do capital social.",
      "A correção da expressão monetária é mensal e facultativa."
    ],
    "certa": 0,
    "porque": "O art. 5º da LSA exige capital em moeda nacional fixado no estatuto.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-sociedades-anonimas-6-l66",
    "leiId": "sociedades-anonimas",
    "numero": "6",
    "ref": "LSA · Art. 6º",
    "area": "Empresarial",
    "q": "Diretoria quer modificar o capital social por decisão própria, sem observar lei nem estatuto. Segundo a LSA:",
    "alts": [
      "A diretoria pode modificar o capital livremente.",
      "O capital social somente poderá ser modificado com observância dos preceitos da LSA e do estatuto social.",
      "O estatuto social é irrelevante para modificar o capital.",
      "Basta acordo verbal dos acionistas majoritários."
    ],
    "certa": 1,
    "porque": "O art. 6º da LSA condiciona a modificação do capital à lei e ao estatuto.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-sociedades-anonimas-8-l67",
    "leiId": "sociedades-anonimas",
    "numero": "8",
    "ref": "LSA · Art. 8º",
    "area": "Empresarial",
    "q": "Subscritor integraliza capital com imóvel e a assembleia avalia o bem acima do valor que ele lhe atribuiu. Segundo a LSA:",
    "alts": [
      "Um único perito escolhido pelo subscritor basta sempre.",
      "O bem pode entrar por valor acima do atribuído pelo subscritor.",
      "A avaliação dos bens será feita por três peritos ou empresa especializada nomeados em assembleia-geral dos subscritores, com laudo fundamentado, e os bens não poderão ser incorporados ao patrimônio da companhia por valor acima do que lhes tiver dado o subscritor.",
      "Laudo fundamentado é dispensável na avaliação."
    ],
    "certa": 2,
    "porque": "O art. 8º da LSA exige três peritos ou empresa especializada e veda valor acima do do subscritor.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-sociedades-anonimas-9-l68",
    "leiId": "sociedades-anonimas",
    "numero": "9",
    "ref": "LSA · Art. 9º",
    "area": "Empresarial",
    "q": "Subscritor transfere bem à companhia sem declaração expressa sobre a que título o faz. Segundo a LSA:",
    "alts": [
      "Sem declaração, presume-se transferência a título de uso.",
      "Presume-se que o bem continua do subscritor.",
      "A transferência é nula sem declaração de título.",
      "Na falta de declaração expressa em contrário, os bens transferem-se à companhia a título de propriedade."
    ],
    "certa": 3,
    "porque": "O art. 9º da LSA presume transferência a título de propriedade.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-propriedade-industrial-3-l69",
    "leiId": "propriedade-industrial",
    "numero": "3",
    "ref": "LPI · Art. 3º",
    "area": "Empresarial",
    "q": "Pedido de patente vem do exterior, de quem tem proteção por tratado em vigor no Brasil, e nacional de país com reciprocidade também invoca a LPI. Segundo a LPI:",
    "alts": [
      "A lei aplica-se também ao pedido de patente ou registro proveniente do exterior depositado no País por quem tenha proteção assegurada por tratado ou convenção em vigor no Brasil e aos nacionais ou domiciliados em país que assegure reciprocidade de direitos iguais ou equivalentes aos brasileiros ou domiciliados no Brasil.",
      "Pedido proveniente do exterior nunca se submete à LPI.",
      "Reciprocidade de direitos é irrelevante para aplicar a lei.",
      "Só brasileiros natos podem invocar a LPI."
    ],
    "certa": 0,
    "porque": "O art. 3º da LPI estende a lei a pedidos do exterior protegidos por tratado e à reciprocidade.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-propriedade-industrial-4-l610",
    "leiId": "propriedade-industrial",
    "numero": "4",
    "ref": "LPI · Art. 4º",
    "area": "Empresarial",
    "q": "Empresa domiciliada no Brasil invoca tratado de propriedade industrial em vigor no país. Segundo a LPI:",
    "alts": [
      "Tratados em vigor só valem para estrangeiros domiciliados fora.",
      "As disposições dos tratados em vigor no Brasil são aplicáveis, em igualdade de condições, às pessoas físicas e jurídicas nacionais ou domiciliadas no País.",
      "Pessoas jurídicas nacionais não podem invocar tratados da LPI.",
      "A aplicação dos tratados é sempre em condições desiguais."
    ],
    "certa": 1,
    "porque": "O art. 4º da LPI aplica tratados em igualdade a nacionais ou domiciliados no País.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-propriedade-industrial-6-l611",
    "leiId": "propriedade-industrial",
    "numero": "6",
    "ref": "LPI · Art. 6º",
    "area": "Empresarial",
    "q": "Inventor quer saber quem pode requerer a patente e se o requerente se presume legitimado. Segundo a LPI:",
    "alts": [
      "O requerente presume-se ilegítimo até prova plena em contrário.",
      "Herdeiros e cessionário não podem requerer a patente.",
      "Ao autor de invenção ou modelo de utilidade assegura-se o direito de obter patente que lhe garanta a propriedade; salvo prova em contrário, presume-se o requerente legitimado, podendo a patente ser requerida em nome próprio, por herdeiros ou sucessores, cessionário ou por quem a lei ou o contrato determinar pertencer a titularidade.",
      "Contrato de trabalho nunca determina a titularidade."
    ],
    "certa": 2,
    "porque": "O art. 6º da LPI assegura a patente ao autor e presume legitimado o requerente.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-propriedade-industrial-9-l612",
    "leiId": "propriedade-industrial",
    "numero": "9",
    "ref": "LPI · Art. 9º",
    "area": "Empresarial",
    "q": "Objeto de uso prático ganha nova forma com ato inventivo e melhoria funcional no uso. Segundo a LPI:",
    "alts": [
      "Modelo de utilidade dispensa aplicação industrial.",
      "Nova forma sem melhoria funcional basta para o modelo.",
      "Ato inventivo é dispensável no modelo de utilidade.",
      "É patenteável como modelo de utilidade o objeto de uso prático, ou parte dele, suscetível de aplicação industrial, que apresente nova forma ou disposição, envolvendo ato inventivo, que resulte em melhoria funcional no uso ou na fabricação."
    ],
    "certa": 3,
    "porque": "O art. 9º da LPI define o modelo de utilidade patenteável.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-direitos-autorais-2-l613",
    "leiId": "direitos-autorais",
    "numero": "2",
    "ref": "LDA · Art. 2º",
    "area": "Empresarial",
    "q": "Estrangeiro domiciliado no exterior e nacional de país com reciprocidade invocam proteção autoral no Brasil. Segundo a LDA:",
    "alts": [
      "Os estrangeiros domiciliados no exterior gozarão da proteção assegurada nos acordos, convenções e tratados em vigor no Brasil, aplicando-se a lei aos nacionais ou domiciliados em país que assegure reciprocidade na proteção aos direitos autorais ou equivalentes aos brasileiros ou domiciliados no Brasil.",
      "Estrangeiro domiciliado no exterior nunca tem proteção no Brasil.",
      "Reciprocidade não atrai a aplicação da LDA.",
      "Tratados em vigor são irrelevantes para estrangeiros."
    ],
    "certa": 0,
    "porque": "O art. 2º da LDA protege estrangeiros por tratados e pela reciprocidade.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-direitos-autorais-5-l614",
    "leiId": "direitos-autorais",
    "numero": "5",
    "ref": "LDA · Art. 5º",
    "area": "Empresarial",
    "q": "Editor reproduz obra sem autorização e discute os conceitos de reprodução e contrafação. Segundo a LDA:",
    "alts": [
      "Contrafação é a reprodução autorizada pelo autor.",
      "Reprodução é a cópia de um ou vários exemplares de obra ou fonograma, de qualquer forma tangível, incluindo armazenamento permanente ou temporário por meios eletrônicos, e contrafação é a reprodução não autorizada; publicação é o oferecimento da obra ao público com consentimento do autor ou titular.",
      "Armazenamento eletrônico temporário nunca é reprodução.",
      "Publicação dispensa consentimento do autor ou titular."
    ],
    "certa": 1,
    "porque": "O art. 5º da LDA define reprodução, contrafação e publicação.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-direitos-autorais-6-l615",
    "leiId": "direitos-autorais",
    "numero": "6",
    "ref": "LDA · Art. 6º",
    "area": "Empresarial",
    "q": "Município apenas subvencionou obra e alega que ela passou ao seu domínio. Segundo a LDA:",
    "alts": [
      "Obra simplesmente subvencionada passa ao domínio do ente.",
      "Só obras subvencionadas pela União escapam ao domínio público estatal.",
      "Não serão de domínio da União, dos Estados, do Distrito Federal ou dos Municípios as obras por eles simplesmente subvencionadas.",
      "Subvenção transfere automaticamente os direitos autorais."
    ],
    "certa": 2,
    "porque": "O art. 6º da LDA nega domínio estatal sobre obras simplesmente subvencionadas.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-direitos-autorais-9-l616",
    "leiId": "direitos-autorais",
    "numero": "9",
    "ref": "LDA · Art. 9º",
    "area": "Empresarial",
    "q": "Pintor faz, ele próprio, cópia de sua obra de arte plástica e pergunta pela proteção dessa cópia. Segundo a LDA:",
    "alts": [
      "Cópia feita pelo próprio autor não tem proteção alguma.",
      "A cópia do autor tem proteção menor que a do original.",
      "Só cópias feitas por terceiros são protegidas.",
      "À cópia de obra de arte plástica feita pelo próprio autor é assegurada a mesma proteção de que goza o original."
    ],
    "certa": 3,
    "porque": "O art. 9º da LDA assegura à cópia do próprio autor a mesma proteção do original.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-maria-da-penha-1-l61",
    "leiId": "maria-da-penha",
    "numero": "1",
    "ref": "LMP · Art. 1º",
    "area": "Social",
    "q": "Sobre o objeto da Lei Maria da Penha, é correto afirmar que ela:",
    "alts": [
      "Cria mecanismos para coibir e prevenir a violência doméstica e familiar contra a mulher, dispõe sobre a criação dos Juizados de Violência Doméstica e Familiar contra a Mulher e estabelece medidas de assistência e proteção às mulheres em situação de violência doméstica e familiar.",
      "Trata apenas de punição penal, sem medidas de assistência.",
      "Não prevê Juizados especializados na matéria.",
      "Limita-se a violência contra a mulher fora do âmbito familiar."
    ],
    "certa": 0,
    "porque": "O art. 1º da LMP define mecanismos de prevenção, Juizados e medidas de assistência e proteção.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-maria-da-penha-3-l62",
    "leiId": "maria-da-penha",
    "numero": "3",
    "ref": "LMP · Art. 3º",
    "area": "Social",
    "q": "Mulher em situação de violência doméstica busca assegurar direitos à vida, saúde, moradia e acesso à justiça. Segundo a Lei Maria da Penha:",
    "alts": [
      "Moradia e acesso à justiça estão fora dos direitos assegurados.",
      "Serão asseguradas às mulheres condições para o exercício efetivo dos direitos à vida, segurança, saúde, alimentação, educação, cultura, moradia, acesso à justiça, esporte, lazer, trabalho, cidadania, liberdade, dignidade, respeito e convivência familiar e comunitária, cabendo à família, à sociedade e ao poder público criar essas condições.",
      "Só o poder público, nunca família e sociedade, cria essas condições.",
      "O poder público não desenvolve políticas contra negligência e opressão no âmbito doméstico."
    ],
    "certa": 1,
    "porque": "O art. 3º da LMP assegura o exercício efetivo desses direitos, com dever de família, sociedade e poder público.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-maria-da-penha-8-l63",
    "leiId": "maria-da-penha",
    "numero": "8",
    "ref": "LMP · Art. 8º",
    "area": "Social",
    "q": "Política pública de enfrentamento à violência doméstica é desenhada apenas por um ente, sem integração com saúde, educação ou assistência. Segundo a Lei Maria da Penha:",
    "alts": [
      "A política é exclusiva da União, sem ações não governamentais.",
      "Integração com saúde e educação não é diretriz da lei.",
      "A política pública far-se-á por conjunto articulado de ações da União, Estados, Distrito Federal e Municípios e de ações não governamentais, com diretrizes como integração operacional de Judiciário, Ministério Público e Defensoria com segurança, assistência social, saúde, educação, trabalho e habitação e atendimento policial especializado, em particular nas Delegacias da Mulher.",
      "Atendimento policial especializado é vedado pela lei."
    ],
    "certa": 2,
    "porque": "O art. 8º da LMP impõe conjunto articulado de ações e integração operacional.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-maria-da-penha-11-l64",
    "leiId": "maria-da-penha",
    "numero": "11",
    "ref": "LMP · Art. 11",
    "area": "Social",
    "q": "No atendimento a mulher em violência doméstica com risco de vida, autoridade policial recusa transporte a abrigo e informação sobre direitos. Segundo a Lei Maria da Penha, a autoridade policial deverá, entre outras providências:",
    "alts": [
      "Transporte a abrigo é proibido mesmo com risco de vida.",
      "Informar direitos e serviços disponíveis é dispensável.",
      "Encaminhamento ao Instituto Médico Legal é vedado.",
      "Garantir proteção policial quando necessário, comunicando Ministério Público e Judiciário, encaminhar a ofendida a hospital ou posto de saúde e ao Instituto Médico Legal, fornecer transporte para ela e dependentes a abrigo ou local seguro se houver risco de vida, acompanhá-la para retirar pertences se necessário e informá-la dos direitos e serviços disponíveis."
    ],
    "certa": 3,
    "porque": "O art. 11 da LMP lista as providências policiais no atendimento à ofendida.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-estatuto-idoso-2-l65",
    "leiId": "estatuto-idoso",
    "numero": "2",
    "ref": "EI · Art. 2º",
    "area": "Social",
    "q": "Pessoa idosa tem negadas facilidades para preservação da saúde e aperfeiçoamento social. Segundo o Estatuto da Pessoa Idosa:",
    "alts": [
      "A pessoa idosa goza de todos os direitos fundamentais inerentes à pessoa humana, sem prejuízo da proteção integral da lei, assegurando-se-lhe todas as oportunidades e facilidades para preservação da saúde física e mental e aperfeiçoamento moral, intelectual, espiritual e social, em condições de liberdade e dignidade.",
      "A proteção integral afasta os direitos fundamentais da pessoa idosa.",
      "Saúde mental e aperfeiçoamento social estão fora da garantia.",
      "Liberdade e dignidade não condicionam essas facilidades."
    ],
    "certa": 0,
    "porque": "O art. 2º do EI garante direitos fundamentais e proteção integral em liberdade e dignidade.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-estatuto-idoso-5-l66",
    "leiId": "estatuto-idoso",
    "numero": "5",
    "ref": "EI · Art. 5º",
    "area": "Social",
    "q": "Empresa descumpre normas de prevenção relativas à pessoa idosa e alega ausência de responsabilidade. Segundo o Estatuto da Pessoa Idosa:",
    "alts": [
      "Só pessoa física responde pela inobservância.",
      "A inobservância das normas de prevenção importará em responsabilidade à pessoa física ou jurídica nos termos da lei.",
      "Normas de prevenção são meras recomendações sem responsabilidade.",
      "Pessoa jurídica está isenta dessa responsabilidade."
    ],
    "certa": 1,
    "porque": "O art. 5º do EI impõe responsabilidade a pessoa física ou jurídica.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-estatuto-idoso-7-l67",
    "leiId": "estatuto-idoso",
    "numero": "7",
    "ref": "EI · Art. 7º",
    "area": "Social",
    "q": "Conselhos da Pessoa Idosa são questionados quanto à sua função de fiscalização de direitos. Segundo o Estatuto da Pessoa Idosa:",
    "alts": [
      "Só o Conselho Nacional zela por esses direitos.",
      "Conselhos municipais não têm essa atribuição.",
      "Os Conselhos Nacional, Estaduais, do Distrito Federal e Municipais da Pessoa Idosa zelarão pelo cumprimento dos direitos da pessoa idosa definidos na lei.",
      "Zelar pelo cumprimento dos direitos não é função dos conselhos."
    ],
    "certa": 2,
    "porque": "O art. 7º do EI atribui aos conselhos zelar pelo cumprimento dos direitos.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-inclusao-1-l68",
    "leiId": "inclusao",
    "numero": "1",
    "ref": "LBI · Art. 1º",
    "area": "Social",
    "q": "Sobre a finalidade da Lei Brasileira de Inclusão, é correto afirmar que ela é destinada a:",
    "alts": [
      "Promover direitos da pessoa com deficiência em condições desiguais.",
      "Tratar apenas de acessibilidade arquitetônica, sem cidadania.",
      "Afastar a Convenção sobre os Direitos das Pessoas com Deficiência.",
      "Assegurar e promover, em condições de igualdade, o exercício dos direitos e das liberdades fundamentais por pessoa com deficiência, visando à sua inclusão social e cidadania, tendo como base a Convenção sobre os Direitos das Pessoas com Deficiência e seu Protocolo Facultativo."
    ],
    "certa": 3,
    "porque": "O art. 1º da LBI define sua finalidade e sua base convencional.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-inclusao-3-l69",
    "leiId": "inclusao",
    "numero": "3",
    "ref": "LBI · Art. 3º",
    "area": "Social",
    "q": "Projeto de produto para todas as pessoas, sem adaptação específica, e recurso que promove funcionalidade e autonomia são discutidos. Segundo a LBI:",
    "alts": [
      "Desenho universal é a concepção de produtos, ambientes, programas e serviços a serem usados por todas as pessoas, sem necessidade de adaptação ou projeto específico, incluindo recursos de tecnologia assistiva; tecnologia assistiva são produtos, equipamentos, dispositivos, recursos, metodologias, estratégias, práticas e serviços que promovem funcionalidade, autonomia, independência, qualidade de vida e inclusão social.",
      "Desenho universal exige projeto específico para cada deficiência.",
      "Tecnologia assistiva limita-se a equipamentos médicos.",
      "Acessibilidade dispensa segurança e autonomia no uso."
    ],
    "certa": 0,
    "porque": "O art. 3º da LBI define desenho universal e tecnologia assistiva.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-inclusao-7-l610",
    "leiId": "inclusao",
    "numero": "7",
    "ref": "LBI · Art. 7º",
    "area": "Social",
    "q": "Cidadão presencia ameaça a direitos de pessoa com deficiência e juiz toma conhecimento de violação no exercício de suas funções. Segundo a LBI:",
    "alts": [
      "Comunicar ameaça a esses direitos é dever só de servidores.",
      "É dever de todos comunicar à autoridade competente qualquer forma de ameaça ou violação aos direitos da pessoa com deficiência, e juízes e tribunais que tiverem conhecimento de violações devem remeter peças ao Ministério Público para as providências cabíveis.",
      "Juízes não devem remeter peças ao Ministério Público.",
      "Ameaça sem violação consumada não precisa ser comunicada."
    ],
    "certa": 1,
    "porque": "O art. 7º da LBI impõe dever de comunicação a todos e remessa judicial ao Ministério Público.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-ldb-5-l611",
    "leiId": "ldb",
    "numero": "5",
    "ref": "LDB · Art. 5º",
    "area": "Social",
    "q": "Criança sem vaga na educação básica obrigatória e associação comunitária quer acionar o poder público. Segundo a LDB:",
    "alts": [
      "Só o Ministério Público pode acionar o poder público por esse acesso.",
      "Associação comunitária não tem legitimidade para exigi-lo.",
      "O acesso à educação básica obrigatória é direito público subjetivo, podendo qualquer cidadão, grupo de cidadãos, associação comunitária, organização sindical, entidade de classe ou outra legalmente constituída e o Ministério Público acionar o poder público para exigi-lo, devendo este recensear anualmente, fazer chamada pública e zelar pela frequência.",
      "O acesso à educação básica obrigatória não é direito público subjetivo."
    ],
    "certa": 2,
    "porque": "O art. 5º da LDB qualifica o acesso como direito público subjetivo exigível por vários legitimados.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-ldb-7-l612",
    "leiId": "ldb",
    "numero": "7",
    "ref": "LDB · Art. 7º",
    "area": "Social",
    "q": "Escola privada quer funcionar sem autorização nem avaliação de qualidade pelo Poder Público. Segundo a LDB:",
    "alts": [
      "Ensino privado dispensa autorização de funcionamento.",
      "Avaliação de qualidade pelo Poder Público é proibida.",
      "Capacidade de autofinanciamento é irrelevante, sem ressalvas.",
      "O ensino é livre à iniciativa privada, atendidas as condições de cumprimento das normas gerais da educação nacional e do respectivo sistema de ensino, autorização de funcionamento e avaliação de qualidade pelo Poder Público e capacidade de autofinanciamento, ressalvado o art. 213 da Constituição."
    ],
    "certa": 3,
    "porque": "O art. 7º da LDB condiciona o ensino privado a normas, autorização, avaliação e autofinanciamento.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-ldb-9-l613",
    "leiId": "ldb",
    "numero": "9",
    "ref": "LDB · Art. 9º",
    "area": "Social",
    "q": "União é chamada a elaborar o Plano Nacional de Educação e prestar assistência a Estados e Municípios. Segundo a LDB, a União incumbir-se-á de:",
    "alts": [
      "Elaborar o Plano Nacional de Educação em colaboração com Estados, Distrito Federal e Municípios, organizar e desenvolver o sistema federal de ensino, prestar assistência técnica e financeira para desenvolvimento dos sistemas e atendimento prioritário à escolaridade obrigatória, em função redistributiva e supletiva, e estabelecer competências e diretrizes para a educação básica.",
      "Elaborar o Plano Nacional de Educação sozinha, sem colaboração federativa.",
      "Não prestar assistência técnica ou financeira a Estados e Municípios.",
      "Afastar-se das diretrizes para educação infantil e ensinos fundamental e médio."
    ],
    "certa": 0,
    "porque": "O art. 9º da LDB lista as incumbências da União na educação.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-sus-1-l614",
    "leiId": "sus",
    "numero": "1",
    "ref": "SUS · Art. 1º",
    "area": "Social",
    "q": "Clínica privada alega que a lei do SUS só regula ações e serviços públicos de saúde. Segundo a lei:",
    "alts": [
      "Regula só serviços de pessoas jurídicas de direito público.",
      "Ela regula, em todo o território nacional, as ações e serviços de saúde executados isolada ou conjuntamente, em caráter permanente ou eventual, por pessoas naturais ou jurídicas de direito público ou privado.",
      "Ações eventuais de saúde estão fora da regulação.",
      "Serviços privados de saúde não são regulados pela lei."
    ],
    "certa": 1,
    "porque": "O art. 1º da lei do SUS regula ações e serviços públicos e privados em todo o território.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-sus-5-l615",
    "leiId": "sus",
    "numero": "5",
    "ref": "SUS · Art. 5º",
    "area": "Social",
    "q": "Gestor questiona os objetivos do SUS quanto a fatores determinantes da saúde e assistência às pessoas. Segundo a lei, são objetivos do SUS:",
    "alts": [
      "Ocultar fatores condicionantes e determinantes da saúde.",
      "Assistência sem ações preventivas integradas.",
      "Identificação e divulgação dos fatores condicionantes e determinantes da saúde, formulação de política de saúde que promova sua observância nos campos econômico e social e assistência às pessoas por ações de promoção, proteção e recuperação da saúde, com integração assistencial e preventiva e estímulo ao autocuidado responsável.",
      "Política de saúde alheia aos campos econômico e social."
    ],
    "certa": 2,
    "porque": "O art. 5º da lei do SUS lista seus objetivos.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-sus-6-l616",
    "leiId": "sus",
    "numero": "6",
    "ref": "SUS · Art. 6º",
    "area": "Social",
    "q": "Município nega que vigilância sanitária, saúde do trabalhador e assistência farmacêutica estejam no campo do SUS. Segundo a lei, estão incluídas nesse campo:",
    "alts": [
      "Vigilância epidemiológica está fora do campo do SUS.",
      "Assistência farmacêutica não integra a assistência terapêutica.",
      "Saneamento básico não admite participação do SUS.",
      "Execução de ações de vigilância sanitária e epidemiológica, saúde do trabalhador, assistência terapêutica integral, inclusive farmacêutica, e saúde bucal, além de participação na política e execução de saneamento básico, ordenação da formação de recursos humanos e vigilância nutricional."
    ],
    "certa": 3,
    "porque": "O art. 6º da lei do SUS inclui essas ações em seu campo de atuação.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-previdencia-3-l61",
    "leiId": "previdencia",
    "numero": "3",
    "ref": "LBPS · Art. 3º",
    "area": "Previdenciário",
    "q": "Sobre a composição do Conselho Nacional de Previdência Social, segundo a Lei de Benefícios:",
    "alts": [
      "O CNPS, órgão superior de deliberação colegiada, terá seis representantes do Governo Federal e nove da sociedade civil, sendo três aposentados e pensionistas, três trabalhadores em atividade e três empregadores, nomeados pelo Presidente da República, com mandato de dois anos dos titulares da sociedade civil, admitida uma recondução imediata.",
      "São nove representantes do Governo e seis da sociedade civil.",
      "Aposentados e pensionistas não têm representação no CNPS.",
      "O mandato da sociedade civil é de quatro anos, sem recondução."
    ],
    "certa": 0,
    "porque": "O art. 3º da LBPS define composição e mandato do CNPS.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-previdencia-4-l62",
    "leiId": "previdencia",
    "numero": "4",
    "ref": "LBPS · Art. 4º",
    "area": "Previdenciário",
    "q": "CNPS é chamado a aprovar planos, propostas orçamentárias e prestação de contas da Previdência Social. Segundo a Lei de Benefícios, compete ao CNPS:",
    "alts": [
      "Aprovar propostas orçamentárias só depois da consolidação na Seguridade.",
      "Estabelecer diretrizes gerais e apreciar decisões de políticas previdenciárias, participar e avaliar a gestão, apreciar e aprovar planos e programas e propostas orçamentárias antes da consolidação na Seguridade Social, acompanhar execução e legislação, apreciar a prestação de contas anual ao Tribunal de Contas da União e elaborar seu regimento interno, publicando decisões no Diário Oficial.",
      "Não apreciar a prestação de contas anual da Previdência.",
      "Manter suas decisões sem publicação no Diário Oficial."
    ],
    "certa": 1,
    "porque": "O art. 4º da LBPS lista as competências do CNPS.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-previdencia-5-l63",
    "leiId": "previdencia",
    "numero": "5",
    "ref": "LBPS · Art. 5º",
    "area": "Previdenciário",
    "q": "Órgão governamental recusa informações ao CNPS e atrasa a proposta orçamentária previdenciária. Segundo a Lei de Benefícios, compete aos órgãos governamentais:",
    "alts": [
      "Encaminhar a proposta orçamentária sem antecedência ao CNPS.",
      "Negar estudos técnicos necessários ao CNPS.",
      "Prestar toda e qualquer informação necessária ao adequado cumprimento das competências do CNPS, fornecendo inclusive estudos técnicos, e encaminhar-lhe, com antecedência mínima de dois meses do envio ao Congresso Nacional, a proposta orçamentária da Previdência Social devidamente detalhada.",
      "Enviar a proposta detalhada apenas ao Congresso, nunca ao CNPS."
    ],
    "certa": 2,
    "porque": "O art. 5º da LBPS impõe informação e antecedência de dois meses ao CNPS.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-previdencia-6-l64",
    "leiId": "previdencia",
    "numero": "6",
    "ref": "LBPS · Art. 6º",
    "area": "Previdenciário",
    "q": "Segurado procura canal de ouvidoria no âmbito da Previdência Social. Segundo a Lei de Benefícios:",
    "alts": [
      "A Ouvidoria-Geral é vedada no âmbito previdenciário.",
      "Suas atribuições são definidas apenas por portaria interna de cada agência, sem regulamento.",
      "A ouvidoria existe só no âmbito da saúde suplementar.",
      "Haverá, no âmbito da Previdência Social, uma Ouvidoria-Geral, cujas atribuições serão definidas em regulamento."
    ],
    "certa": 3,
    "porque": "O art. 6º da LBPS prevê Ouvidoria-Geral com atribuições em regulamento.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-previdencia-11-l65",
    "leiId": "previdencia",
    "numero": "11",
    "ref": "LBPS · Art. 11",
    "area": "Previdenciário",
    "q": "Trabalhador presta serviço não eventual, subordinado e remunerado a empresa, inclusive como diretor empregado. Segundo a Lei de Benefícios:",
    "alts": [
      "É segurado obrigatório como empregado quem presta serviço de natureza urbana ou rural à empresa, em caráter não eventual, sob sua subordinação e mediante remuneração, inclusive como diretor empregado.",
      "Diretor empregado nunca é segurado obrigatório como empregado.",
      "Serviço rural subordinado e remunerado está fora dessa categoria.",
      "Eventualidade e ausência de subordinação caracterizam o empregado."
    ],
    "certa": 0,
    "porque": "O art. 11, I, a, da LBPS define o segurado empregado.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-previdencia-14-l66",
    "leiId": "previdencia",
    "numero": "14",
    "ref": "LBPS · Art. 14",
    "area": "Previdenciário",
    "q": "Família admite empregado doméstico sem finalidade lucrativa e cooperativa é equiparada a empresa para fins previdenciários. Segundo a Lei de Benefícios:",
    "alts": [
      "Empregador doméstico exige finalidade lucrativa.",
      "Empresa é a firma individual ou sociedade que assume o risco de atividade econômica urbana ou rural, com fins lucrativos ou não, bem como órgãos e entidades da administração pública; empregador doméstico é a pessoa ou família que admite empregado doméstico sem finalidade lucrativa, equiparando-se a empresa, entre outros, contribuinte individual, dono de obra, cooperativa, associação e missão diplomática estrangeira.",
      "Cooperativa nunca se equipara a empresa na LBPS.",
      "Órgãos da administração pública não são empresa para a lei."
    ],
    "certa": 1,
    "porque": "O art. 14 da LBPS define empresa e empregador doméstico e suas equiparações.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-previdencia-17-l67",
    "leiId": "previdencia",
    "numero": "17",
    "ref": "LBPS · Art. 17",
    "area": "Previdenciário",
    "q": "Dependente requer benefício sem inscrição prévia e família pede inscrição post mortem de contribuinte individual falecido. Segundo a Lei de Benefícios:",
    "alts": [
      "Inscrição post mortem de facultativo é sempre admitida.",
      "Dependente não pode promover a própria inscrição ao requerer benefício.",
      "O regulamento disciplinará a inscrição de segurado e dependentes; incumbe ao dependente promover sua inscrição quando do requerimento do benefício a que estiver habilitado, e não será admitida inscrição post mortem de segurado contribuinte individual e de segurado facultativo.",
      "Inscrição de segurado especial dispensa vínculo ao grupo familiar."
    ],
    "certa": 2,
    "porque": "O art. 17 da LBPS regula inscrição e veda a post mortem de contribuinte individual e facultativo.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-previdencia-21-l68",
    "leiId": "previdencia",
    "numero": "21",
    "ref": "LBPS · Art. 21",
    "area": "Previdenciário",
    "q": "Segurado sofre acidente fora do local e horário de trabalho, em viagem a serviço da empresa. Segundo a Lei de Benefícios:",
    "alts": [
      "Acidente em viagem a serviço nunca se equipara ao do trabalho.",
      "Acidente que só contribuiu para a incapacidade não se equipara.",
      "Desabamento no local e horário de trabalho está fora da equiparação.",
      "Equipara-se ao acidente do trabalho, entre outros, o acidente ligado ao trabalho que contribuiu diretamente para morte, redução ou perda da capacidade ou lesão que exija atenção médica, o sofrido no local e horário por agressão, desabamento ou força maior e o sofrido fora do local e horário na execução de ordem, em serviço sob autoridade da empresa ou em viagem a serviço dela."
    ],
    "certa": 3,
    "porque": "O art. 21 da LBPS lista hipóteses equiparadas ao acidente do trabalho.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-previdencia-27-l69",
    "leiId": "previdencia",
    "numero": "27",
    "ref": "LBPS · Art. 27",
    "area": "Previdenciário",
    "q": "Contribuinte individual recolhe com atraso competências anteriores à primeira contribuição sem atraso e quer contá-las para carência. Segundo a Lei de Benefícios:",
    "alts": [
      "Para o cômputo da carência, consideram-se, para empregado, doméstico e avulso, contribuições a partir da filiação ao RGPS e, para contribuinte individual, especial e facultativo, as realizadas a contar do efetivo pagamento da primeira contribuição sem atraso, não se considerando recolhidas com atraso referentes a competências anteriores.",
      "Contribuições atrasadas anteriores contam normalmente para carência do facultativo.",
      "Para empregado, a carência só conta do primeiro recolhimento sem atraso.",
      "Contribuinte individual tem a mesma regra de contagem do empregado."
    ],
    "certa": 0,
    "porque": "O art. 27 da LBPS diferencia o cômputo da carência por categoria.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-previdencia-31-l610",
    "leiId": "previdencia",
    "numero": "31",
    "ref": "LBPS · Art. 31",
    "area": "Previdenciário",
    "q": "Aposentadoria de segurado que recebe auxílio-acidente é calculada sem considerar esse valor. Segundo a Lei de Benefícios:",
    "alts": [
      "Auxílio-acidente nunca integra o salário-de-contribuição.",
      "O valor mensal do auxílio-acidente integra o salário-de-contribuição, para fins de cálculo do salário-de-benefício de qualquer aposentadoria.",
      "Integra apenas para aposentadoria por invalidez.",
      "Integra o salário-de-benefício, mas não o de contribuição."
    ],
    "certa": 1,
    "porque": "O art. 31 da LBPS manda integrar o auxílio-acidente ao salário-de-contribuição.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-previdencia-32-l611",
    "leiId": "previdencia",
    "numero": "32",
    "ref": "LBPS · Art. 32",
    "area": "Previdenciário",
    "q": "Segurado contribui por duas atividades concomitantes e pede salário-de-benefício pela soma. Segundo a Lei de Benefícios:",
    "alts": [
      "Atividades concomitantes nunca são somadas no cálculo.",
      "A soma vale mesmo se contribuiu por uma só atividade pelo teto.",
      "O salário-de-benefício de quem contribuir por atividades concomitantes será calculado com base na soma dos salários-de-contribuição das atividades exercidas na data do requerimento ou do óbito, ou no período básico de cálculo, não se aplicando a quem, pelo limite máximo, contribuiu apenas por uma das atividades.",
      "A data do óbito é irrelevante para essa soma."
    ],
    "certa": 2,
    "porque": "O art. 32 da LBPS manda somar salários-de-contribuição de atividades concomitantes, com ressalva do teto.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-previdencia-34-l612",
    "leiId": "previdencia",
    "numero": "34",
    "ref": "LBPS · Art. 34",
    "area": "Previdenciário",
    "q": "Empresa não recolhe contribuições devidas de empregado e INSS quer excluir esses meses da renda mensal. Segundo a Lei de Benefícios:",
    "alts": [
      "Contribuição devida e não recolhida nunca conta para empregado.",
      "Para os demais segurados, contam meses não recolhidos como para empregados.",
      "A cobrança da empresa é afastada pelo cômputo em favor do empregado.",
      "No cálculo da renda mensal, inclusive de acidente do trabalho, computam-se para empregado, doméstico e avulso os salários-de-contribuição dos meses de contribuições devidas, ainda que não recolhidas pela empresa ou empregador doméstico, sem prejuízo de cobrança e penalidades, e para os demais segurados os dos meses efetivamente recolhidos."
    ],
    "certa": 3,
    "porque": "O art. 34 da LBPS computa contribuições devidas para empregado, doméstico e avulso.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-previdencia-36-l613",
    "leiId": "previdencia",
    "numero": "36",
    "ref": "LBPS · Art. 36",
    "area": "Previdenciário",
    "q": "Empregada doméstica cumpre as condições do benefício, mas não comprova recolhimento das contribuições devidas. Segundo a Lei de Benefícios:",
    "alts": [
      "Será concedido benefício de valor mínimo, devendo sua renda ser recalculada quando da apresentação da prova do recolhimento das contribuições.",
      "O benefício é negado até a prova do recolhimento.",
      "Concede-se o valor máximo presumido, sem recálculo.",
      "A renda nunca é recalculada após a prova do recolhimento."
    ],
    "certa": 0,
    "porque": "O art. 36 da LBPS concede valor mínimo e recalcula com a prova do recolhimento.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-previdencia-37-l614",
    "leiId": "previdencia",
    "numero": "37",
    "ref": "LBPS · Art. 37",
    "area": "Previdenciário",
    "q": "Renda mensal inicial é recalculada em revisão e discute-se reajuste e substituição da renda anterior. Segundo a Lei de Benefícios:",
    "alts": [
      "A renda recalculada não recebe reajuste algum.",
      "A renda mensal inicial recalculada deve ser reajustada como a dos benefícios correspondentes com igual data de início e substituirá, a partir do requerimento de revisão, a renda mensal que prevalecia até então.",
      "A substituição retroage sempre à data de início do benefício.",
      "Benefícios com igual data de início têm reajuste diverso por regra."
    ],
    "certa": 1,
    "porque": "O art. 37 da LBPS trata do reajuste e da substituição da renda recalculada.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-previdencia-38-l615",
    "leiId": "previdencia",
    "numero": "38",
    "ref": "LBPS · Art. 38",
    "area": "Previdenciário",
    "q": "Previdência Social é questionada por não manter cadastro com informes para cálculo da renda mensal. Segundo a Lei de Benefícios:",
    "alts": [
      "Manter cadastro de segurados é vedado à Previdência.",
      "O cadastro dispensa informes para cálculo da renda mensal.",
      "Cabe à Previdência Social manter cadastro dos segurados com todos os informes necessários para o cálculo da renda mensal dos benefícios.",
      "Só empregadores mantêm esse cadastro, nunca a Previdência."
    ],
    "certa": 2,
    "porque": "O art. 38 da LBPS impõe à Previdência manter cadastro dos segurados.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-previdencia-47-l616",
    "leiId": "previdencia",
    "numero": "47",
    "ref": "LBPS · Art. 47",
    "area": "Previdenciário",
    "q": "Aposentado por invalidez recupera a capacidade dentro de cinco anos e tem direito a retornar à função na empresa. Segundo a Lei de Benefícios:",
    "alts": [
      "A recuperação em cinco anos mantém o benefício por mais cinco.",
      "Empregado com retorno garantido recebe meses adicionais como os demais.",
      "O certificado de capacidade não vale para o retorno à função.",
      "Verificada a recuperação dentro de cinco anos do início da aposentadoria por invalidez ou do auxílio-doença anterior sem interrupção, o benefício cessará de imediato para o empregado com direito a retornar à função, valendo o certificado de capacidade, e após tantos meses quantos os anos de duração do auxílio ou da aposentadoria para os demais segurados."
    ],
    "certa": 3,
    "porque": "O art. 47 da LBPS regula a cessação após recuperação da capacidade.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  }
];
