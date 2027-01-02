// Questões AUTORAIS lote 5 (2027-01-02): 80 criadas para as áreas
// fracas do banco — 16 por grupo: Consumidor (CDC), Infância
// (ECA), Empresarial (Falências, Sociedades Anônimas, Propriedade
// Industrial e Direitos Autorais, 4 por lei), Social (Maria da
// Penha 4, Estatuto da Pessoa Idosa, Inclusão, LDB e SUS, 3 por
// lei) e Previdenciário (Lei de Benefícios) — no estilo FGV (caso
// curto + 4 alternativas). Critério: artigo vigente do pacote
// (data/leis/*.json) lido antes da redação, ainda não usado pelas
// autorais existentes, gabarito sustentado literalmente pelo texto
// do artigo, distrator por troca de prazo/sujeito/exceção, certa
// distribuída entre as 4 posições (4 por posição em cada grupo de
// 16). Rotuladas "Autoral Lexia · no estilo FGV": nunca fingir
// questão de banca. Coordenador integra em questoes.ts (este
// arquivo não é importado ainda de propósito).
import type { Questao } from "./questoes.ts";

export const QUESTOES_AUTORAIS_LOTE5: Questao[] = [
  {
    "id": "autoral-cdc-1-l51",
    "leiId": "cdc",
    "numero": "1",
    "ref": "CDC · Art. 1º",
    "area": "Consumidor",
    "q": "Fornecedor sustenta que as normas do CDC são meras recomendações dispositivas, afastáveis por contrato. Segundo o CDC, o código estabelece normas de proteção e defesa do consumidor:",
    "alts": [
      "De ordem pública e interesse social, nos termos dos arts. 5º, XXXII, e 170, V, da Constituição e do art. 48 de suas Disposições Transitórias.",
      "De ordem privada, livremente afastáveis pela vontade das partes.",
      "Apenas de interesse social, sem caráter de ordem pública.",
      "De ordem pública somente nas relações com o Estado."
    ],
    "certa": 0,
    "porque": "O art. 1º qualifica as normas do CDC como de ordem pública e interesse social.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-cdc-4-l52",
    "leiId": "cdc",
    "numero": "4",
    "ref": "CDC · Art. 4º",
    "area": "Consumidor",
    "q": "Na Política Nacional das Relações de Consumo, o CDC parte do reconhecimento de que o consumidor está em posição desigual no mercado. Trata-se do princípio do:",
    "alts": [
      "Reconhecimento da vulnerabilidade do fornecedor no mercado de consumo.",
      "Reconhecimento da vulnerabilidade do consumidor no mercado de consumo, ao lado de objetivos como dignidade, saúde, segurança, transparência e harmonia das relações de consumo.",
      "Equilíbrio presumido, sem qualquer vulnerabilidade do consumidor.",
      "Reconhecimento da hipossuficiência apenas do consumidor pessoa jurídica."
    ],
    "certa": 1,
    "porque": "O art. 4º, I, elenca como princípio o reconhecimento da vulnerabilidade do consumidor.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-cdc-5-l53",
    "leiId": "cdc",
    "numero": "5",
    "ref": "CDC · Art. 5º",
    "area": "Consumidor",
    "q": "Para executar a Política Nacional das Relações de Consumo, o poder público contará, entre outros, com os seguintes instrumentos previstos no CDC:",
    "alts": [
      "Apenas assistência jurídica paga, sem promotorias especializadas.",
      "Somente delegacias comuns, vedados juizados especializados.",
      "Assistência jurídica integral e gratuita ao consumidor carente, Promotorias de Justiça de Defesa do Consumidor, delegacias especializadas, Juizados e Varas Especializadas e mecanismos de prevenção e tratamento do superendividamento.",
      "Exclusivamente núcleos de conciliação, sem assistência jurídica gratuita."
    ],
    "certa": 2,
    "porque": "O art. 5º lista os instrumentos, incluindo assistência gratuita e mecanismos contra o superendividamento (incisos VI e VII).",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-cdc-19-l54",
    "leiId": "cdc",
    "numero": "19",
    "ref": "CDC · Art. 19",
    "area": "Consumidor",
    "q": "Embalagem indica 1 kg, mas o conteúdo líquido é de 800 g, fora das variações da natureza do produto. Pelos vícios de quantidade, os fornecedores respondem solidariamente e o consumidor pode exigir, à sua escolha:",
    "alts": [
      "Apenas o abatimento proporcional do preço, sem outras opções.",
      "Somente a complementação do peso, vedada a restituição.",
      "A substituição apenas por produto de marca diversa e preço maior.",
      "Abatimento proporcional do preço, complementação do peso ou medida, substituição do produto por outro da mesma espécie, marca ou modelo sem os vícios, ou restituição imediata da quantia paga atualizada, sem prejuízo de perdas e danos."
    ],
    "certa": 3,
    "porque": "O art. 19 prevê responsabilidade solidária e as quatro alternativas à escolha do consumidor.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-cdc-23-l55",
    "leiId": "cdc",
    "numero": "23",
    "ref": "CDC · Art. 23",
    "area": "Consumidor",
    "q": "Fornecedor alega desconhecer por completo o vício de qualidade por inadequação do serviço prestado e pede isenção de responsabilidade. Segundo o CDC:",
    "alts": [
      "A ignorância do fornecedor sobre os vícios de qualidade por inadequação dos produtos e serviços não o exime de responsabilidade.",
      "A ignorância comprovada exime o fornecedor de responsabilidade.",
      "Só responde quem conhecia o vício antes da venda.",
      "A ignorância reduz a responsabilidade à metade."
    ],
    "certa": 0,
    "porque": "O art. 23 declara que a ignorância sobre o vício não exime o fornecedor.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-cdc-25-l56",
    "leiId": "cdc",
    "numero": "25",
    "ref": "CDC · Art. 25",
    "area": "Consumidor",
    "q": "Contrato de consumo contém cláusula que atenua a obrigação de indenizar do fornecedor, e o dano foi causado por peça incorporada ao produto. Segundo o CDC:",
    "alts": [
      "A cláusula atenuante é válida se destacada no contrato.",
      "É vedada cláusula que impossibilite, exonere ou atenue a obrigação de indenizar; havendo mais de um responsável, todos respondem solidariamente, inclusive o fabricante da peça e quem realizou a incorporação.",
      "Só quem incorporou a peça responde, nunca seu fabricante.",
      "A responsabilidade dos vários causadores é apenas subsidiária."
    ],
    "certa": 1,
    "porque": "O art. 25 veda a cláusula exoneratória/atenuante e impõe solidariedade, inclusive do fabricante do componente.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-cdc-29-l57",
    "leiId": "cdc",
    "numero": "29",
    "ref": "CDC · Art. 29",
    "area": "Consumidor",
    "q": "Pessoa que nunca comprou é exposta a prática comercial abusiva prevista no capítulo das práticas comerciais. Para os fins desse capítulo e do seguinte, o CDC dispõe que:",
    "alts": [
      "Só se equipara quem comprou e pagou pelo produto.",
      "A equiparação exige pessoas determinadas e identificadas.",
      "Equiparam-se aos consumidores todas as pessoas determináveis ou não, expostas às práticas nele previstas.",
      "Quem apenas foi exposto à prática não é equiparado."
    ],
    "certa": 2,
    "porque": "O art. 29 equipara aos consumidores todas as pessoas, determináveis ou não, expostas às práticas.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-cdc-33-l58",
    "leiId": "cdc",
    "numero": "33",
    "ref": "CDC · Art. 33",
    "area": "Consumidor",
    "q": "Empresa vende por telefone, sem identificar o fabricante nas embalagens e impressos, e ainda faz publicidade por ligação paga pelo consumidor que a origina. Segundo o CDC:",
    "alts": [
      "O nome do fabricante é facultativo na venda por telefone.",
      "A publicidade por telefone onerosa ao consumidor é permitida.",
      "Basta o endereço constar apenas na nota fiscal.",
      "Na oferta ou venda por telefone ou reembolso postal, deve constar o nome do fabricante e endereço na embalagem, publicidade e impressos, sendo proibida a publicidade por telefone quando a chamada for onerosa ao consumidor que a origina."
    ],
    "certa": 3,
    "porque": "O art. 33 exige nome e endereço do fabricante e o parágrafo único proíbe publicidade telefônica onerosa ao consumidor.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-cdc-40-l59",
    "leiId": "cdc",
    "numero": "40",
    "ref": "CDC · Art. 40",
    "area": "Consumidor",
    "q": "Oficina apresenta orçamento prévio de serviço e, doze dias depois, cobra valor maior alegando vencimento, além de repassar custo de terceiro não previsto. Segundo o CDC:",
    "alts": [
      "O fornecedor deve entregar orçamento prévio discriminando mão de obra, materiais, condições de pagamento e datas; salvo estipulação em contrário, o valor orçado vale por dez dias do recebimento, aprovado obriga os contraentes e o consumidor não responde por ônus de terceiros não previstos.",
      "O orçamento vale por trinta dias, salvo estipulação em contrário.",
      "Aprovado o orçamento, o fornecedor pode alterá-lo sozinho.",
      "O consumidor responde por terceiros não previstos no orçamento."
    ],
    "certa": 0,
    "porque": "O art. 40 fixa validade de dez dias, vinculação após aprovação e não responsabilidade por terceiros não previstos.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-cdc-41-l510",
    "leiId": "cdc",
    "numero": "41",
    "ref": "CDC · Art. 41",
    "area": "Consumidor",
    "q": "Produto sujeito a tabelamento de preços é vendido acima do limite oficial. Segundo o CDC, os fornecedores devem respeitar os limites oficiais sob pena de:",
    "alts": [
      "Pagarem apenas multa administrativa, sem restituir o excesso.",
      "Responderem pela restituição da quantia recebida em excesso, monetariamente atualizada, podendo o consumidor exigir, à sua escolha, o desfazimento do negócio, sem prejuízo de outras sanções cabíveis.",
      "Restituírem o excesso sem atualização monetária.",
      "Manterem o negócio, vedado o desfazimento pelo consumidor."
    ],
    "certa": 1,
    "porque": "O art. 41 impõe restituição atualizada do excesso ou, à escolha do consumidor, o desfazimento do negócio.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-cdc-47-l511",
    "leiId": "cdc",
    "numero": "47",
    "ref": "CDC · Art. 47",
    "area": "Consumidor",
    "q": "Cláusula de contrato de consumo admite duas interpretações razoáveis, uma favorável ao fornecedor e outra ao consumidor. Segundo o CDC:",
    "alts": [
      "Prevalece a interpretação mais favorável ao fornecedor.",
      "A dúvida resolve-se pela interpretação literal mais restrita ao consumidor.",
      "As cláusulas contratuais serão interpretadas de maneira mais favorável ao consumidor.",
      "A interpretação favorável só vale em contrato de adesão."
    ],
    "certa": 2,
    "porque": "O art. 47 manda interpretar as cláusulas de maneira mais favorável ao consumidor.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-cdc-48-l512",
    "leiId": "cdc",
    "numero": "48",
    "ref": "CDC · Art. 48",
    "area": "Consumidor",
    "q": "Fornecedor assina pré-contrato e recibo prometendo entregar produto em data certa, mas depois nega qualquer vinculação. Segundo o CDC:",
    "alts": [
      "Recibos e pré-contratos não vinculam o fornecedor.",
      "Só o contrato definitivo assinado vincula o fornecedor.",
      "A vinculação existe, mas nunca admite execução específica.",
      "As declarações de vontade constantes de escritos particulares, recibos e pré-contratos relativos às relações de consumo vinculam o fornecedor, ensejando inclusive execução específica."
    ],
    "certa": 3,
    "porque": "O art. 48 vincula o fornecedor às declarações em escritos particulares, recibos e pré-contratos, com execução específica.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-cdc-50-l513",
    "leiId": "cdc",
    "numero": "50",
    "ref": "CDC · Art. 50",
    "area": "Consumidor",
    "q": "Loja oferece garantia contratual e afirma que ela substitui a garantia legal, sem entregar termo algum ao consumidor. Segundo o CDC:",
    "alts": [
      "A garantia contratual é complementar à legal e será conferida mediante termo escrito, padronizado e esclarecedor quanto a forma, prazo, lugar e ônus, entregue preenchido no ato do fornecimento com manual em linguagem didática.",
      "A garantia contratual substitui integralmente a legal.",
      "O termo escrito de garantia é dispensável.",
      "O manual de instrução é facultativo na entrega do termo."
    ],
    "certa": 0,
    "porque": "O art. 50 declara a garantia contratual complementar à legal, mediante termo escrito entregue no fornecimento.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-cdc-53-l514",
    "leiId": "cdc",
    "numero": "53",
    "ref": "CDC · Art. 53",
    "area": "Consumidor",
    "q": "Contrato de compra e venda em prestações prevê que, no inadimplemento com resolução e retomada do bem, o credor fica com todas as prestações pagas. Segundo o CDC:",
    "alts": [
      "A cláusula de perda total é válida se o consumidor assinou.",
      "Consideram-se nulas de pleno direito as cláusulas que estabeleçam a perda total das prestações pagas em benefício do credor que pleitear a resolução do contrato e a retomada do produto alienado.",
      "A nulidade depende de decisão judicial prévia para existir.",
      "A regra não alcança alienação fiduciária em garantia."
    ],
    "certa": 1,
    "porque": "O art. 53 declara nulas de pleno direito as cláusulas de perda total das prestações pagas.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-cdc-58-l515",
    "leiId": "cdc",
    "numero": "58",
    "ref": "CDC · Art. 58",
    "area": "Consumidor",
    "q": "Constatados vícios de qualidade por insegurança de produto, a administração pretende apreendê-lo e proibir sua fabricação sem ouvir a empresa. Segundo o CDC:",
    "alts": [
      "As penas podem ser aplicadas sem procedimento nem defesa.",
      "A ampla defesa só é assegurada na cassação de alvará.",
      "Penas como apreensão, inutilização, proibição de fabricação, suspensão do fornecimento e cassação do registro serão aplicadas mediante procedimento administrativo, assegurada ampla defesa, quando constatados vícios de quantidade ou de qualidade por inadequação ou insegurança.",
      "Vícios de quantidade não autorizam apreensão do produto."
    ],
    "certa": 2,
    "porque": "O art. 58 exige procedimento administrativo com ampla defesa para essas penas.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-cdc-60-l516",
    "leiId": "cdc",
    "numero": "60",
    "ref": "CDC · Art. 60",
    "area": "Consumidor",
    "q": "Empresa veicula publicidade enganosa e o órgão de defesa do consumidor impõe contrapropaganda em veículo diverso, em horário de menor audiência, cobrando o custo do Estado. Segundo o CDC:",
    "alts": [
      "A contrapropaganda corre às expensas do poder público.",
      "Basta divulgar uma única vez, em qualquer veículo e horário.",
      "A contrapropaganda só cabe na publicidade abusiva, não na enganosa.",
      "A contrapropaganda será cominada na publicidade enganosa ou abusiva, sempre às expensas do infrator, divulgada da mesma forma, frequência e dimensão e, preferencialmente, no mesmo veículo, local, espaço e horário, capaz de desfazer o malefício."
    ],
    "certa": 3,
    "porque": "O art. 60 impõe contrapropaganda às expensas do infrator, na mesma forma, frequência e dimensão.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-eca-3-l51",
    "leiId": "eca",
    "numero": "3",
    "ref": "ECA · Art. 3º",
    "area": "Infância",
    "q": "Sobre os direitos da criança e do adolescente, o ECA assegura que eles gozam de todos os direitos fundamentais inerentes à pessoa humana, e os direitos da lei aplicam-se:",
    "alts": [
      "A todas as crianças e adolescentes, sem discriminação de nascimento, situação familiar, idade, sexo, raça, etnia ou cor, religião ou crença, deficiência, condição econômica, ambiente social, região e local de moradia ou outra condição.",
      "Apenas a crianças e adolescentes em situação de rua.",
      "Com discriminação permitida por condição econômica da família.",
      "Somente a quem tiver registro civil de nascimento."
    ],
    "certa": 0,
    "porque": "O art. 3º e seu parágrafo único garantem os direitos sem qualquer discriminação.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-eca-7-l52",
    "leiId": "eca",
    "numero": "7",
    "ref": "ECA · Art. 7º",
    "area": "Infância",
    "q": "Município se omite em políticas de saúde infantil e alega que vida e saúde de crianças são assunto apenas das famílias. Segundo o ECA:",
    "alts": [
      "A proteção à vida e à saúde depende só da família.",
      "A criança e o adolescente têm direito a proteção à vida e à saúde, mediante a efetivação de políticas sociais públicas que permitam o nascimento e o desenvolvimento sadio e harmonioso, em condições dignas de existência.",
      "Políticas sociais públicas são facultativas nessa área.",
      "O direito alcança só o nascimento, não o desenvolvimento."
    ],
    "certa": 1,
    "porque": "O art. 7º garante proteção à vida e à saúde por políticas sociais públicas.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-eca-8-l53",
    "leiId": "eca",
    "numero": "8",
    "ref": "ECA · Art. 8º",
    "area": "Infância",
    "q": "Gestante é atendida no SUS sem nutrição adequada nem acompanhamento pré-natal integral, e o serviço alega que isso é benefício opcional. Segundo o ECA:",
    "alts": [
      "O atendimento integral vale só no pré-natal, não no pós-natal.",
      "A atenção humanizada ao parto não é assegurada pela lei.",
      "É assegurado a todas as mulheres o acesso aos programas e políticas de saúde da mulher e planejamento reprodutivo e, às gestantes, nutrição adequada, atenção humanizada à gravidez, ao parto e ao puerpério e atendimento pré-natal, perinatal e pós-natal integral no SUS.",
      "O acesso aos programas de saúde da mulher é só para gestantes."
    ],
    "certa": 2,
    "porque": "O art. 8º assegura saúde da mulher e, às gestantes, atenção integral no SUS.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-eca-10-l54",
    "leiId": "eca",
    "numero": "10",
    "ref": "ECA · Art. 10",
    "area": "Infância",
    "q": "Hospital particular mantém prontuários de gestantes por apenas dois anos e separa o recém-nascido da mãe sem motivo. Segundo o ECA, hospitais e estabelecimentos de atenção à saúde de gestantes, públicos e particulares, são obrigados a:",
    "alts": [
      "Manter prontuários por cinco anos, apenas nos hospitais públicos.",
      "Identificar o recém-nascido somente pelo nome da mãe.",
      "Manter alojamento conjunto apenas se a mãe pagar à parte.",
      "Manter prontuários individuais por dezoito anos, identificar o recém-nascido por impressão plantar e digital e digital da mãe, fazer exames de anormalidades do metabolismo, fornecer declaração de nascimento e manter alojamento conjunto."
    ],
    "certa": 3,
    "porque": "O art. 10 lista as obrigações, incluindo prontuários por dezoito anos e alojamento conjunto.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-eca-11-l55",
    "leiId": "eca",
    "numero": "11",
    "ref": "ECA · Art. 11",
    "area": "Infância",
    "q": "Criança com deficiência é segregada no atendimento de saúde e a família precisa comprar medicamentos de que ela necessita. Segundo o ECA:",
    "alts": [
      "É assegurado acesso integral às linhas de cuidado da saúde da criança e do adolescente pelo SUS, com equidade; a criança e o adolescente com deficiência serão atendidos sem discriminação ou segregação e o poder público fornecerá gratuitamente medicamentos, órteses, próteses e tecnologias assistivas a quem necessitar.",
      "O acesso às linhas de cuidado é parcial e sem equidade.",
      "A segregação por deficiência é admitida no atendimento.",
      "Medicamentos e órteses são sempre pagos pela família."
    ],
    "certa": 0,
    "porque": "O art. 11 garante acesso integral com equidade, sem segregação, e fornecimento gratuito do necessário.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-eca-12-l56",
    "leiId": "eca",
    "numero": "12",
    "ref": "ECA · Art. 12",
    "area": "Infância",
    "q": "Adolescente internado em unidade de terapia intensiva tem a permanência da mãe limitada a uma hora de visita por dia. Segundo o ECA:",
    "alts": [
      "A permanência integral vale só em enfermaria comum.",
      "Os estabelecimentos de atendimento à saúde, inclusive unidades neonatais, de terapia intensiva e de cuidados intermediários, deverão proporcionar condições para a permanência em tempo integral de um dos pais ou responsável na internação de criança ou adolescente.",
      "Unidades de terapia intensiva estão fora dessa obrigação.",
      "A permanência é limitada ao horário de visitas."
    ],
    "certa": 1,
    "porque": "O art. 12 impõe condições para permanência em tempo integral de pai ou responsável, inclusive em UTI.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-eca-14-l57",
    "leiId": "eca",
    "numero": "14",
    "ref": "ECA · Art. 14",
    "area": "Infância",
    "q": "Pais recusam vacina recomendada pelas autoridades sanitárias para a criança, alegando que vacinação é sempre facultativa. Segundo o ECA:",
    "alts": [
      "A vacinação de crianças é facultativa em qualquer caso.",
      "A obrigatoriedade vale só para vacinas pagas.",
      "O SUS promoverá programas de assistência médica e odontológica e campanhas de educação sanitária, sendo obrigatória a vacinação das crianças nos casos recomendados pelas autoridades sanitárias.",
      "Campanhas de educação sanitária não cabem ao SUS."
    ],
    "certa": 2,
    "porque": "O art. 14, § 1º, torna obrigatória a vacinação nos casos recomendados pelas autoridades sanitárias.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-eca-17-l58",
    "leiId": "eca",
    "numero": "17",
    "ref": "ECA · Art. 17",
    "area": "Infância",
    "q": "Escola divulga imagem e expõe objetos pessoais de adolescente sem autorização, alegando que respeito é só não agredir fisicamente. Segundo o ECA, o direito ao respeito consiste:",
    "alts": [
      "Apenas na inviolabilidade da integridade física.",
      "Na preservação da imagem, mas não da autonomia nem das crenças.",
      "Somente na proteção dos objetos pessoais de valor econômico.",
      "Na inviolabilidade da integridade física, psíquica e moral da criança e do adolescente, abrangendo a preservação da imagem, da identidade, da autonomia, dos valores, ideias e crenças, dos espaços e objetos pessoais."
    ],
    "certa": 3,
    "porque": "O art. 17 define o respeito abrangendo integridade física, psíquica e moral, imagem, identidade e autonomia.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-eca-20-l59",
    "leiId": "eca",
    "numero": "20",
    "ref": "ECA · Art. 20",
    "area": "Infância",
    "q": "Cartório e escola tratam filho havido fora do casamento com designação discriminatória e direitos menores que os do filho do casamento. Segundo o ECA:",
    "alts": [
      "Os filhos, havidos ou não da relação do casamento, ou por adoção, terão os mesmos direitos e qualificações, proibidas quaisquer designações discriminatórias relativas à filiação.",
      "Filhos adotivos têm direitos sucessórios menores.",
      "Designações discriminatórias são permitidas em documentos internos.",
      "Filhos fora do casamento têm qualificação diversa na lei."
    ],
    "certa": 0,
    "porque": "O art. 20 iguala direitos e qualificações dos filhos e proíbe designações discriminatórias.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-eca-21-l510",
    "leiId": "eca",
    "numero": "21",
    "ref": "ECA · Art. 21",
    "area": "Infância",
    "q": "Pai e mãe discordam sobre decisão relevante do filho e o pai alega prevalecer sempre a vontade paterna. Segundo o ECA:",
    "alts": [
      "O poder familiar é exercido só pelo pai, ouvido a mãe.",
      "O poder familiar será exercido, em igualdade de condições, pelo pai e pela mãe, na forma da legislação civil, assegurado a qualquer deles recorrer à autoridade judiciária competente para solucionar a divergência.",
      "Na discordância, prevalece quem tiver maior renda.",
      "Nenhum dos pais pode recorrer ao Judiciário pela divergência."
    ],
    "certa": 1,
    "porque": "O art. 21 prevê exercício igualitário do poder familiar e recurso ao Judiciário na discordância.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-eca-25-l511",
    "leiId": "eca",
    "numero": "25",
    "ref": "ECA · Art. 25",
    "area": "Infância",
    "q": "Criança convive com avós e tios próximos, com vínculos de afinidade e afetividade, e surge dúvida sobre o conceito legal dessa família. Segundo o ECA:",
    "alts": [
      "Família extensa é apenas a formada pelos pais e descendentes.",
      "Parentes próximos sem convivência formam família extensa.",
      "Família natural é a comunidade formada pelos pais ou qualquer deles e seus descendentes; família extensa ou ampliada é a que se estende para além da unidade pais e filhos ou do casal, formada por parentes próximos com quem a criança convive e mantém vínculos de afinidade e afetividade.",
      "Família natural exige necessariamente pai e mãe juntos."
    ],
    "certa": 2,
    "porque": "O art. 25 e o parágrafo único definem família natural e família extensa ou ampliada.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-eca-27-l512",
    "leiId": "eca",
    "numero": "27",
    "ref": "ECA · Art. 27",
    "area": "Infância",
    "q": "Adulto quer reconhecer seu estado de filiação contra os herdeiros do pai falecido, e alegam que o direito prescreveu e é renunciável. Segundo o ECA:",
    "alts": [
      "O direito prescreve em dez anos da maioridade.",
      "É direito disponível e renunciável por acordo.",
      "Não pode ser exercitado contra herdeiros dos pais.",
      "O reconhecimento do estado de filiação é direito personalíssimo, indisponível e imprescritível, podendo ser exercitado contra os pais ou seus herdeiros, sem qualquer restrição, observado o segredo de Justiça."
    ],
    "certa": 3,
    "porque": "O art. 27 qualifica o reconhecimento da filiação como personalíssimo, indisponível e imprescritível.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-eca-29-l513",
    "leiId": "eca",
    "numero": "29",
    "ref": "ECA · Art. 29",
    "area": "Infância",
    "q": "Pessoa incompatível com a natureza da medida e sem ambiente familiar adequado pede colocação de criança em família substituta. Segundo o ECA:",
    "alts": [
      "Não se deferirá colocação em família substituta a pessoa que revele, por qualquer modo, incompatibilidade com a natureza da medida ou não ofereça ambiente familiar adequado.",
      "A colocação é deferida mesmo com ambiente inadequado.",
      "A incompatibilidade só importa na adoção internacional.",
      "Basta a vontade do interessado para deferir a colocação."
    ],
    "certa": 0,
    "porque": "O art. 29 veda o deferimento a quem for incompatível ou não oferecer ambiente familiar adequado.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-eca-30-l514",
    "leiId": "eca",
    "numero": "30",
    "ref": "ECA · Art. 30",
    "area": "Infância",
    "q": "Família substituta transfere a criança a terceiros e a uma entidade não governamental sem falar com o juiz. Segundo o ECA:",
    "alts": [
      "A transferência a terceiros é livre após a colocação.",
      "A colocação em família substituta não admitirá transferência da criança ou adolescente a terceiros ou a entidades governamentais ou não governamentais, sem autorização judicial.",
      "Só a transferência a entidade governamental exige autorização.",
      "A autorização pode ser dada pelo Conselho Tutelar, sem juiz."
    ],
    "certa": 1,
    "porque": "O art. 30 exige autorização judicial para qualquer transferência a terceiros ou entidades.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-eca-31-l515",
    "leiId": "eca",
    "numero": "31",
    "ref": "ECA · Art. 31",
    "area": "Infância",
    "q": "Casal estrangeiro pede a guarda de criança brasileira como forma comum de colocação em família substituta. Segundo o ECA:",
    "alts": [
      "É medida comum, admissível em guarda, tutela ou adoção.",
      "É excepcional, mas admissível também na tutela.",
      "A colocação em família substituta estrangeira constitui medida excepcional, somente admissível na modalidade de adoção.",
      "É proibida em qualquer modalidade, inclusive adoção."
    ],
    "certa": 2,
    "porque": "O art. 31 torna a colocação estrangeira excepcional e só na adoção.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-eca-35-l516",
    "leiId": "eca",
    "numero": "35",
    "ref": "ECA · Art. 35",
    "area": "Infância",
    "q": "Guarda de criança precisa ser revogada diante de fatos novos, e alegam que guarda é irrevogável. Segundo o ECA:",
    "alts": [
      "A guarda é irrevogável após seis meses de exercício.",
      "A revogação dispensa fundamentação e oitiva do Ministério Público.",
      "Só o guardião pode pedir a revogação da guarda.",
      "A guarda poderá ser revogada a qualquer tempo, mediante ato judicial fundamentado, ouvido o Ministério Público."
    ],
    "certa": 3,
    "porque": "O art. 35 admite revogação a qualquer tempo, por ato judicial fundamentado, ouvido o Ministério Público.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-falencias-1-l51",
    "leiId": "falencias",
    "numero": "1",
    "ref": "LRF · Art. 1º",
    "area": "Empresarial",
    "q": "Empresário individual em crise pergunta o que a Lei de Recuperação e Falência disciplina e quem ela chama de devedor. Segundo a LRF:",
    "alts": [
      "A lei disciplina a recuperação judicial, a recuperação extrajudicial e a falência do empresário e da sociedade empresária, doravante referidos simplesmente como devedor.",
      "Disciplina apenas a falência de sociedades anônimas.",
      "Disciplina só a recuperação judicial, sem a extrajudicial.",
      "Chama de devedor apenas a sociedade empresária, não o empresário."
    ],
    "certa": 0,
    "porque": "O art. 1º da LRF define o objeto da lei e o termo devedor.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-falencias-3-l52",
    "leiId": "falencias",
    "numero": "3",
    "ref": "LRF · Art. 3º",
    "area": "Empresarial",
    "q": "Empresa com principal estabelecimento em uma cidade e sede formal em outra pede recuperação judicial no juízo da sede. Segundo a LRF, é competente:",
    "alts": [
      "Sempre o juízo da sede formal, ainda que outro seja o principal estabelecimento.",
      "O juízo do local do principal estabelecimento do devedor ou da filial de empresa que tenha sede fora do Brasil, para homologar plano extrajudicial, deferir recuperação judicial ou decretar falência.",
      "O juízo do domicílio do maior credor.",
      "Qualquer juízo escolhido livremente pelo devedor."
    ],
    "certa": 1,
    "porque": "O art. 3º fixa a competência no local do principal estabelecimento do devedor.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-falencias-6-l53",
    "leiId": "falencias",
    "numero": "6",
    "ref": "LRF · Art. 6º",
    "area": "Empresarial",
    "q": "Deferido o processamento da recuperação judicial, credor penhora bem da empresa e outro cobra obrigação sujeita ao regime ignorando a prescrição. Segundo a LRF, o deferimento implica:",
    "alts": [
      "Apenas suspensão das execuções, sem efeito sobre a prescrição.",
      "Proibição de constrição só após a aprovação do plano.",
      "Suspensão do curso da prescrição das obrigações sujeitas ao regime, suspensão das execuções contra o devedor relativas a créditos sujeitos e proibição de retenção, arresto, penhora, sequestro, busca e apreensão e constrição sobre os bens do devedor por essas demandas.",
      "Nenhum efeito sobre execuções de credores particulares do sócio solidário."
    ],
    "certa": 2,
    "porque": "O art. 6º lista os efeitos: suspensão da prescrição e das execuções e proibição de constrição.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-falencias-7-l54",
    "leiId": "falencias",
    "numero": "7",
    "ref": "LRF · Art. 7º",
    "area": "Empresarial",
    "q": "Na recuperação judicial, credor quer saber quem verifica os créditos e em quanto tempo apresenta habilitação ou divergência. Segundo a LRF:",
    "alts": [
      "A verificação cabe ao juiz, sem administrador judicial.",
      "Os credores têm trinta dias para habilitações ou divergências.",
      "A relação de credores é publicada em quinze dias do edital.",
      "A verificação é feita pelo administrador judicial com base nos livros e documentos do devedor e dos credores; publicado o edital, os credores têm quinze dias para habilitações ou divergências e o administrador publica a relação de credores em quarenta e cinco dias do fim desse prazo."
    ],
    "certa": 3,
    "porque": "O art. 7º atribui a verificação ao administrador judicial, com prazos de 15 e 45 dias.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-sociedades-anonimas-2-l51",
    "leiId": "sociedades-anonimas",
    "numero": "2",
    "ref": "LSA · Art. 2º",
    "area": "Empresarial",
    "q": "Companhia pretende ter por objeto atividade contrária à lei e participar de outras sociedades sem previsão no estatuto. Segundo a LSA:",
    "alts": [
      "Pode ser objeto qualquer empresa de fim lucrativo, não contrário à lei, à ordem pública e aos bons costumes; qualquer que seja o objeto, a companhia é mercantil, o estatuto o definirá de modo preciso e completo e a participação em outras sociedades é facultada, ainda que não prevista, como meio de realizar o objeto ou beneficiar-se de incentivos fiscais.",
      "O objeto pode ser contrário aos bons costumes se for lucrativo.",
      "Companhia com objeto civil não é mercantil.",
      "Participar de outras sociedades exige sempre previsão expressa no estatuto."
    ],
    "certa": 0,
    "porque": "O art. 2º define o objeto lícito e lucrativo, a natureza mercantil e a participação em outras sociedades.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-sociedades-anonimas-3-l52",
    "leiId": "sociedades-anonimas",
    "numero": "3",
    "ref": "LSA · Art. 3º",
    "area": "Empresarial",
    "q": "Fundadores querem denominar a sociedade terminando com a palavra 'companhia' e incluir o nome do fundador. Segundo a LSA:",
    "alts": [
      "'Companhia' pode ser usada ao final da denominação.",
      "A sociedade será designada por denominação acompanhada das expressões 'companhia' ou 'sociedade anônima', por extenso ou abreviadamente, vedada a utilização da primeira ao final, podendo figurar na denominação o nome do fundador, acionista ou de quem concorreu para o êxito da empresa.",
      "O nome do fundador nunca pode figurar na denominação.",
      "A denominação dispensa as expressões 'companhia' ou 'sociedade anônima'."
    ],
    "certa": 1,
    "porque": "O art. 3º regula a denominação, veda 'companhia' ao final e permite o nome do fundador.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-sociedades-anonimas-7-l53",
    "leiId": "sociedades-anonimas",
    "numero": "7",
    "ref": "LSA · Art. 7º",
    "area": "Empresarial",
    "q": "Subscritor quer integralizar sua parte no capital social com um imóvel avaliável em dinheiro, e outro alega que só dinheiro é aceito. Segundo a LSA:",
    "alts": [
      "O capital só pode ser formado com dinheiro em espécie.",
      "Bens imóveis não podem formar o capital social.",
      "O capital social poderá ser formado com contribuições em dinheiro ou em qualquer espécie de bens suscetíveis de avaliação em dinheiro.",
      "Bens só entram se não forem avaliáveis em dinheiro."
    ],
    "certa": 2,
    "porque": "O art. 7º admite dinheiro ou qualquer bem suscetível de avaliação em dinheiro.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-sociedades-anonimas-10-l54",
    "leiId": "sociedades-anonimas",
    "numero": "10",
    "ref": "LSA · Art. 10",
    "area": "Empresarial",
    "q": "Acionista integraliza capital com um bem com vício e outro com um crédito contra devedor insolvente. Segundo a LSA:",
    "alts": [
      "Quem contribui com bens não responde por vícios deles.",
      "Na entrada em crédito, não há responsabilidade pela solvência.",
      "A responsabilidade é idêntica à do comprador, não à do vendedor.",
      "A responsabilidade civil dos subscritores ou acionistas que contribuírem com bens para a formação do capital social será idêntica à do vendedor e, consistindo a entrada em crédito, responderão pela solvência do devedor."
    ],
    "certa": 3,
    "porque": "O art. 10 equipara a responsabilidade à do vendedor e impõe responder pela solvência no crédito.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-propriedade-industrial-2-l51",
    "leiId": "propriedade-industrial",
    "numero": "2",
    "ref": "LPI · Art. 2º",
    "area": "Empresarial",
    "q": "Empresa quer proteger invenção, desenho, marca e combater concorrência desleal, e pergunta como a LPI efetua essa proteção. Segundo a LPI, considerado o interesse social e o desenvolvimento tecnológico e econômico do País, a proteção efetua-se mediante:",
    "alts": [
      "Concessão de patentes de invenção e de modelo de utilidade, registro de desenho industrial, registro de marca, repressão às falsas indicações geográficas e à concorrência desleal, além do registro para jogos eletrônicos.",
      "Apenas concessão de patentes, sem registro de marca.",
      "Registro de marca e desenho, sem repressão à concorrência desleal.",
      "Somente repressão às falsas indicações geográficas."
    ],
    "certa": 0,
    "porque": "O art. 2º lista os meios de proteção dos direitos de propriedade industrial.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-propriedade-industrial-5-l52",
    "leiId": "propriedade-industrial",
    "numero": "5",
    "ref": "LPI · Art. 5º",
    "area": "Empresarial",
    "q": "Titular de patente quer saber a natureza jurídica do seu direito para fins de transferência. Segundo a LPI:",
    "alts": [
      "São bens imóveis, por se ligarem a registro público.",
      "Consideram-se bens móveis, para os efeitos legais, os direitos de propriedade industrial.",
      "São direitos sem natureza patrimonial.",
      "São bens móveis apenas as marcas registradas."
    ],
    "certa": 1,
    "porque": "O art. 5º considera bens móveis os direitos de propriedade industrial.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-propriedade-industrial-7-l53",
    "leiId": "propriedade-industrial",
    "numero": "7",
    "ref": "LPI · Art. 7º",
    "area": "Empresarial",
    "q": "Dois autores realizam a mesma invenção de forma independente; um inventou antes, o outro depositou antes. Segundo a LPI:",
    "alts": [
      "Prevalece quem provar a data de invenção mais antiga.",
      "Ambos obtêm patente conjunta automaticamente.",
      "O direito de obter patente será assegurado àquele que provar o depósito mais antigo, independentemente das datas de invenção ou criação, e a retirada de depósito anterior sem produção de qualquer efeito dará prioridade ao depósito imediatamente posterior.",
      "A retirada do depósito anterior mantém sua prioridade para sempre."
    ],
    "certa": 2,
    "porque": "O art. 7º assegura a patente ao depósito mais antigo, independentemente da data de invenção.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-propriedade-industrial-10-l54",
    "leiId": "propriedade-industrial",
    "numero": "10",
    "ref": "LPI · Art. 10",
    "area": "Empresarial",
    "q": "Requerente pede patente de teoria científica, método matemático, programa de computador em si e regras de jogo. Segundo a LPI, não se considera invenção nem modelo de utilidade:",
    "alts": [
      "Programas de computador em si, que são sempre patenteáveis.",
      "Teorias científicas, se tiverem aplicação comercial.",
      "Regras de jogo, desde que sejam novas.",
      "Descobertas, teorias científicas e métodos matemáticos, concepções puramente abstratas, esquemas e métodos comerciais, obras literárias e artísticas, programas de computador em si, apresentação de informações e regras de jogo, entre outros."
    ],
    "certa": 3,
    "porque": "O art. 10 lista o que não se considera invenção nem modelo de utilidade.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-direitos-autorais-1-l51",
    "leiId": "direitos-autorais",
    "numero": "1",
    "ref": "LDA · Art. 1º",
    "area": "Empresarial",
    "q": "Artista intérprete pergunta se a Lei de Direitos Autorais protege só o autor da obra ou também direitos conexos. Segundo a LDA:",
    "alts": [
      "A lei regula os direitos autorais, entendendo-se sob essa denominação os direitos de autor e os que lhes são conexos.",
      "Regula apenas os direitos de autor, sem os conexos.",
      "Regula só os direitos conexos de intérpretes.",
      "Direitos autorais abrangem apenas obras literárias."
    ],
    "certa": 0,
    "porque": "O art. 1º inclui na denominação direitos autorais os de autor e os conexos.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-direitos-autorais-3-l52",
    "leiId": "direitos-autorais",
    "numero": "3",
    "ref": "LDA · Art. 3º",
    "area": "Empresarial",
    "q": "Autor quer saber a natureza jurídica dos direitos autorais para fins legais de transferência. Segundo a LDA:",
    "alts": [
      "Reputam-se bens imóveis para os efeitos legais.",
      "Os direitos autorais reputam-se, para os efeitos legais, bens móveis.",
      "São direitos personalíssimos sem valor patrimonial.",
      "Só os direitos conexos são bens móveis."
    ],
    "certa": 1,
    "porque": "O art. 3º reputa os direitos autorais bens móveis.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-direitos-autorais-4-l53",
    "leiId": "direitos-autorais",
    "numero": "4",
    "ref": "LDA · Art. 4º",
    "area": "Empresarial",
    "q": "Contrato de cessão de obra é ambíguo e o cessionário quer interpretá-lo de forma ampla, abrangendo usos não mencionados. Segundo a LDA:",
    "alts": [
      "Interpretam-se extensivamente os negócios sobre direitos autorais.",
      "A dúvida favorece sempre o cessionário.",
      "Interpretam-se restritivamente os negócios jurídicos sobre os direitos autorais.",
      "Negócios verbais têm interpretação ampla e irrestrita."
    ],
    "certa": 2,
    "porque": "O art. 4º manda interpretar restritivamente os negócios jurídicos sobre direitos autorais.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-direitos-autorais-7-l54",
    "leiId": "direitos-autorais",
    "numero": "7",
    "ref": "LDA · Art. 7º",
    "area": "Empresarial",
    "q": "Criador fixa obra em suporte digital ainda novo e pergunta se só obras em suporte tangível conhecido são protegidas. Segundo a LDA:",
    "alts": [
      "Só são protegidas obras fixadas em suporte tangível conhecido.",
      "Criações em suporte intangível não são protegidas.",
      "Composições musicais sem letra estão fora da proteção.",
      "São obras intelectuais protegidas as criações do espírito, expressas por qualquer meio ou fixadas em qualquer suporte, tangível ou intangível, conhecido ou que se invente no futuro, como textos, conferências, obras dramáticas, composições musicais, obras audiovisuais e fotográficas."
    ],
    "certa": 3,
    "porque": "O art. 7º protege criações do espírito em qualquer meio ou suporte, conhecido ou futuro.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-maria-da-penha-2-l51",
    "leiId": "maria-da-penha",
    "numero": "2",
    "ref": "LMP · Art. 2º",
    "area": "Social",
    "q": "Mulher de baixa renda e pouca escolaridade ouve que a Lei Maria da Penha protegeria apenas mulheres com certo perfil. Segundo a lei:",
    "alts": [
      "Toda mulher, independentemente de classe, raça, etnia, orientação sexual, renda, cultura, nível educacional, idade e religião, goza dos direitos fundamentais inerentes à pessoa humana, asseguradas as oportunidades para viver sem violência e preservar saúde e aperfeiçoamento moral, intelectual e social.",
      "A proteção depende da renda e do nível educacional.",
      "Só mulheres de determinada religião são alcançadas.",
      "Idade e orientação sexual limitam o gozo dos direitos."
    ],
    "certa": 0,
    "porque": "O art. 2º garante os direitos a toda mulher, independentemente de classe, renda, idade ou religião.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-maria-da-penha-4-l52",
    "leiId": "maria-da-penha",
    "numero": "4",
    "ref": "LMP · Art. 4º",
    "area": "Social",
    "q": "Ao interpretar a Lei Maria da Penha em caso concreto, juiz desconsidera a situação peculiar da mulher em violência doméstica. Segundo a lei:",
    "alts": [
      "A interpretação deve ser apenas literal, sem fins sociais.",
      "Na interpretação da lei, serão considerados os fins sociais a que ela se destina e, especialmente, as condições peculiares das mulheres em situação de violência doméstica e familiar.",
      "As condições peculiares da mulher são irrelevantes.",
      "Os fins sociais só contam em favor do agressor."
    ],
    "certa": 1,
    "porque": "O art. 4º manda considerar os fins sociais e as condições peculiares das mulheres em situação de violência.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-maria-da-penha-10-l53",
    "leiId": "maria-da-penha",
    "numero": "10",
    "ref": "LMP · Art. 10",
    "area": "Social",
    "q": "Autoridade policial toma conhecimento de violência doméstica iminente e de descumprimento de medida protetiva, mas decide aguardar. Segundo a Lei Maria da Penha:",
    "alts": [
      "As providências só cabem após a prática consumada, nunca na iminência.",
      "O descumprimento de medida protetiva está fora dessa regra.",
      "Na hipótese da iminência ou da prática de violência doméstica e familiar contra a mulher, a autoridade policial que tomar conhecimento da ocorrência adotará, de imediato, as providências legais cabíveis, o que também se aplica ao descumprimento de medida protetiva de urgência deferida.",
      "A autoridade policial pode aguardar o pedido formal da ofendida."
    ],
    "certa": 2,
    "porque": "O art. 10 impõe providências imediatas na iminência ou prática e no descumprimento de medida protetiva.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-maria-da-penha-12-l54",
    "leiId": "maria-da-penha",
    "numero": "12",
    "ref": "LMP · Art. 12",
    "area": "Social",
    "q": "Feito o registro de ocorrência de violência doméstica, delegado quer saber os procedimentos imediatos e o prazo para pedir medidas protetivas ao juiz. Segundo a Lei Maria da Penha, a autoridade policial deverá, de imediato:",
    "alts": [
      "Remeter o expediente ao juiz em cinco dias úteis.",
      "Ouvir apenas o agressor, dispensando a ofendida.",
      "Dispensar o exame de corpo de delito em todos os casos.",
      "Ouvir a ofendida e lavrar o boletim, colher as provas, remeter em quarenta e oito horas expediente apartado ao juiz com o pedido de medidas protetivas de urgência, determinar exame de corpo de delito e requisitar outros exames, ouvir agressor e testemunhas e ordenar a identificação do agressor com sua folha de antecedentes."
    ],
    "certa": 3,
    "porque": "O art. 12 lista os procedimentos imediatos e o prazo de 48 horas para remeter o pedido ao juiz.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-estatuto-idoso-4-l51",
    "leiId": "estatuto-idoso",
    "numero": "4",
    "ref": "EI · Art. 4º",
    "area": "Social",
    "q": "Pessoa idosa sofre negligência e discriminação, e vizinhos dizem que prevenir isso não é dever de ninguém. Segundo o Estatuto da Pessoa Idosa:",
    "alts": [
      "Nenhuma pessoa idosa será objeto de qualquer tipo de negligência, discriminação, violência, crueldade ou opressão, todo atentado aos seus direitos, por ação ou omissão, será punido na forma da lei e é dever de todos prevenir a ameaça ou violação aos seus direitos.",
      "Só a violência física contra a pessoa idosa é punida.",
      "A omissão nunca configura atentado punível.",
      "Prevenir ameaça aos direitos da pessoa idosa é dever só da família."
    ],
    "certa": 0,
    "porque": "O art. 4º veda negligência e discriminação, pune atentado por ação ou omissão e impõe dever de prevenção a todos.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-estatuto-idoso-6-l52",
    "leiId": "estatuto-idoso",
    "numero": "6",
    "ref": "EI · Art. 6º",
    "area": "Social",
    "q": "Cidadão presencia violação ao Estatuto da Pessoa Idosa e pergunta se tem algum dever de comunicar. Segundo o estatuto:",
    "alts": [
      "A comunicação é facultativa para quem apenas testemunhou.",
      "Todo cidadão tem o dever de comunicar à autoridade competente qualquer forma de violação à lei que tenha testemunhado ou de que tenha conhecimento.",
      "Só familiares têm dever de comunicar a violação.",
      "O dever existe apenas para servidores públicos."
    ],
    "certa": 1,
    "porque": "O art. 6º impõe a todo cidadão o dever de comunicar violações testemunhadas ou conhecidas.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-estatuto-idoso-9-l53",
    "leiId": "estatuto-idoso",
    "numero": "9",
    "ref": "EI · Art. 9º",
    "area": "Social",
    "q": "Estado se omite em políticas de saúde para pessoas idosas, alegando que envelhecimento digno é responsabilidade privada. Segundo o Estatuto da Pessoa Idosa:",
    "alts": [
      "A proteção à vida e à saúde é só da família.",
      "Políticas sociais públicas são dispensáveis nessa área.",
      "É obrigação do Estado garantir à pessoa idosa a proteção à vida e à saúde, mediante efetivação de políticas sociais públicas que permitam um envelhecimento saudável e em condições de dignidade.",
      "O Estado garante apenas a vida, não a saúde da pessoa idosa."
    ],
    "certa": 2,
    "porque": "O art. 9º obriga o Estado a proteger vida e saúde por políticas sociais públicas.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-inclusao-4-l51",
    "leiId": "inclusao",
    "numero": "4",
    "ref": "LBI · Art. 4º",
    "area": "Social",
    "q": "Empresa recusa adaptação razoável a trabalhador com deficiência e alega não haver discriminação sem intenção de prejudicar. Segundo a Lei Brasileira de Inclusão:",
    "alts": [
      "Sem intenção de prejudicar, nunca há discriminação.",
      "A recusa de adaptações razoáveis não é discriminação.",
      "A pessoa com deficiência é obrigada a fruir benefícios de ação afirmativa.",
      "Toda pessoa com deficiência tem direito à igualdade de oportunidades e não sofrerá nenhuma espécie de discriminação, considerada discriminação toda distinção, restrição ou exclusão, por ação ou omissão, com propósito ou efeito de prejudicar o exercício de direitos, incluindo a recusa de adaptações razoáveis e de tecnologias assistivas; e ela não está obrigada à fruição de benefícios de ação afirmativa."
    ],
    "certa": 3,
    "porque": "O art. 4º define discriminação pelo propósito ou efeito, incluindo recusa de adaptações razoáveis.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-inclusao-5-l52",
    "leiId": "inclusao",
    "numero": "5",
    "ref": "LBI · Art. 5º",
    "area": "Social",
    "q": "Criança com deficiência sofre exploração e tratamento degradante, e alegam que a lei só protege adultos com deficiência. Segundo a LBI:",
    "alts": [
      "A pessoa com deficiência será protegida de toda forma de negligência, discriminação, exploração, violência, tortura, crueldade, opressão e tratamento desumano ou degradante, sendo especialmente vulneráveis a criança, o adolescente, a mulher e o idoso com deficiência.",
      "A proteção alcança só adultos com deficiência.",
      "Exploração e tortura estão fora dessa proteção.",
      "Criança e idoso com deficiência não são especialmente vulneráveis."
    ],
    "certa": 0,
    "porque": "O art. 5º protege contra negligência, exploração e tratamento degradante, com vulnerabilidade especial de criança, adolescente, mulher e idoso.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-inclusao-10-l53",
    "leiId": "inclusao",
    "numero": "10",
    "ref": "LBI · Art. 10",
    "area": "Social",
    "q": "Em situação de calamidade pública, poder público deixa pessoa com deficiência sem medidas de proteção, alegando igualdade formal. Segundo a LBI:",
    "alts": [
      "Em calamidade, nenhuma medida especial é devida.",
      "Compete ao poder público garantir a dignidade da pessoa com deficiência ao longo de toda a vida e, em situações de risco, emergência ou calamidade pública, ela será considerada vulnerável, devendo o poder público adotar medidas para sua proteção e segurança.",
      "A dignidade é garantida só na infância e na velhice.",
      "A vulnerabilidade em emergência é apenas presumida para idosos."
    ],
    "certa": 1,
    "porque": "O art. 10 garante dignidade ao longo da vida e proteção especial em risco, emergência ou calamidade.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-ldb-1-l51",
    "leiId": "ldb",
    "numero": "1",
    "ref": "LDB · Art. 1º",
    "area": "Social",
    "q": "Sobre o alcance da educação e da LDB, é correto afirmar, segundo a lei, que:",
    "alts": [
      "A educação se limita ao ensino em instituições escolares.",
      "A LDB disciplina toda a educação, inclusive a familiar.",
      "A educação abrange os processos formativos na vida familiar, convivência humana, trabalho, instituições de ensino e pesquisa, movimentos sociais e manifestações culturais; a LDB disciplina a educação escolar, desenvolvida predominantemente pelo ensino em instituições próprias, devendo vincular-se ao mundo do trabalho e à prática social.",
      "A educação escolar não deve vincular-se ao trabalho nem à prática social."
    ],
    "certa": 2,
    "porque": "O art. 1º define educação amplamente e limita a LDB à educação escolar vinculada ao trabalho e à prática social.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-ldb-2-l52",
    "leiId": "ldb",
    "numero": "2",
    "ref": "LDB · Art. 2º",
    "area": "Social",
    "q": "Escola afirma que educação é dever exclusivo do Estado e serve apenas para qualificar para o trabalho. Segundo a LDB:",
    "alts": [
      "É dever exclusivo do Estado, sem participação da família.",
      "Sua única finalidade é a qualificação para o trabalho.",
      "Não se inspira em liberdade nem em solidariedade humana.",
      "A educação, dever da família e do Estado, inspirada nos princípios de liberdade e nos ideais de solidariedade humana, tem por finalidade o pleno desenvolvimento do educando, seu preparo para o exercício da cidadania e sua qualificação para o trabalho."
    ],
    "certa": 3,
    "porque": "O art. 2º define educação como dever da família e do Estado, com três finalidades.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-ldb-6-l53",
    "leiId": "ldb",
    "numero": "6",
    "ref": "LDB · Art. 6º",
    "area": "Social",
    "q": "Pais de criança de quatro anos não a matriculam na educação básica, alegando que a matrícula só é dever a partir dos seis anos. Segundo a LDB:",
    "alts": [
      "É dever dos pais ou responsáveis efetuar a matrícula das crianças na educação básica a partir dos quatro anos de idade.",
      "A matrícula é dever só a partir dos seis anos.",
      "Matricular é faculdade dos pais em qualquer idade.",
      "O dever é do Estado, nunca dos pais ou responsáveis."
    ],
    "certa": 0,
    "porque": "O art. 6º impõe aos pais ou responsáveis matricular a partir dos 4 anos.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-sus-3-l51",
    "leiId": "sus",
    "numero": "3",
    "ref": "SUS · Art. 3º",
    "area": "Social",
    "q": "Gestor afirma que saúde se resume a ausência de doença e nada tem a ver com moradia, renda ou saneamento. Segundo a Lei do SUS:",
    "alts": [
      "Saúde é apenas ausência de doença, sem determinantes sociais.",
      "Os níveis de saúde expressam a organização social e econômica do País, tendo a saúde como determinantes e condicionantes, entre outros, alimentação, moradia, saneamento básico, meio ambiente, trabalho, renda, educação, transporte, lazer e acesso a bens e serviços essenciais, dizendo respeito também à saúde as ações de bem-estar físico, mental e social.",
      "Moradia e saneamento não condicionam a saúde.",
      "Bem-estar mental e social não diz respeito à saúde."
    ],
    "certa": 1,
    "porque": "O art. 3º elenca os determinantes e condicionantes da saúde e o bem-estar físico, mental e social.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-sus-8-l52",
    "leiId": "sus",
    "numero": "8",
    "ref": "SUS · Art. 8º",
    "area": "Social",
    "q": "Rede de saúde organiza serviços sem regionalização nem hierarquia, misturando níveis de complexidade. Segundo a Lei do SUS:",
    "alts": [
      "A organização é centralizada e sem hierarquia de complexidade.",
      "A iniciativa privada nunca pode participar complementarmente.",
      "As ações e serviços de saúde executados pelo SUS, diretamente ou mediante participação complementar da iniciativa privada, serão organizados de forma regionalizada e hierarquizada em níveis de complexidade crescente.",
      "Regionalização é vedada na organização do SUS."
    ],
    "certa": 2,
    "porque": "O art. 8º impõe organização regionalizada e hierarquizada em complexidade crescente.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-sus-9-l53",
    "leiId": "sus",
    "numero": "9",
    "ref": "SUS · Art. 9º",
    "area": "Social",
    "q": "Município cria direção paralela do SUS e pergunta quem exerce a direção em cada esfera de governo. Segundo a Lei do SUS:",
    "alts": [
      "Cada município pode ter várias direções do SUS.",
      "Na União, a direção cabe às secretarias municipais.",
      "Nos Estados, a direção é do Ministério da Saúde.",
      "A direção do SUS é única, exercida na União pelo Ministério da Saúde, nos Estados e no Distrito Federal pela respectiva Secretaria de Saúde ou órgão equivalente e nos Municípios pela respectiva Secretaria de Saúde ou órgão equivalente."
    ],
    "certa": 3,
    "porque": "O art. 9º estabelece direção única e quem a exerce em cada esfera.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-previdencia-1-l51",
    "leiId": "previdencia",
    "numero": "1",
    "ref": "LBPS · Art. 1º",
    "area": "Previdenciário",
    "q": "Segurado pergunta para que serve a Previdência Social e se ela independe de contribuição. Segundo a Lei de Benefícios:",
    "alts": [
      "A Previdência Social, mediante contribuição, tem por fim assegurar aos beneficiários meios indispensáveis de manutenção por incapacidade, desemprego involuntário, idade avançada, tempo de serviço, encargos familiares e prisão ou morte daqueles de quem dependiam economicamente.",
      "Independe de contribuição, por ser assistência universal.",
      "Assegura manutenção apenas por idade avançada.",
      "Não cobre prisão ou morte de quem o beneficiário dependia."
    ],
    "certa": 0,
    "porque": "O art. 1º define a finalidade da Previdência Social, mediante contribuição.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-previdencia-9-l52",
    "leiId": "previdencia",
    "numero": "9",
    "ref": "LBPS · Art. 9º",
    "area": "Previdenciário",
    "q": "Sobre a estrutura da Previdência Social, a Lei de Benefícios dispõe que ela compreende:",
    "alts": [
      "Apenas o Regime Geral, sem regime complementar.",
      "O Regime Geral de Previdência Social e o Regime Facultativo Complementar, garantindo o RGPS a cobertura das situações do art. 1º, exceto o desemprego involuntário, objeto de lei específica, e a aposentadoria por tempo de contribuição do trabalhador de que trata o § 2º do art. 21 da Lei nº 8.212/1991.",
      "O RGPS cobre também o desemprego involuntário como benefício próprio.",
      "O Regime Facultativo Complementar é regulado nesta mesma lei em detalhe."
    ],
    "certa": 1,
    "porque": "O art. 9º prevê RGPS e Regime Facultativo Complementar, com as exceções do § 1º.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-previdencia-10-l53",
    "leiId": "previdencia",
    "numero": "10",
    "ref": "LBPS · Art. 10",
    "area": "Previdenciário",
    "q": "No Regime Geral de Previdência Social, os beneficiários classificam-se, segundo a Lei de Benefícios, como:",
    "alts": [
      "Apenas segurados, sem dependentes.",
      "Segurados, dependentes e contribuintes facultativos como classe autônoma.",
      "Segurados e dependentes, nos termos das seções próprias do capítulo.",
      "Somente dependentes de segurados falecidos."
    ],
    "certa": 2,
    "porque": "O art. 10 classifica os beneficiários do RGPS em segurados e dependentes.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-previdencia-12-l54",
    "leiId": "previdencia",
    "numero": "12",
    "ref": "LBPS · Art. 12",
    "area": "Previdenciário",
    "q": "Servidor civil efetivo amparado por regime próprio também exerce atividade abrangida pelo RGPS e pergunta sua situação. Segundo a Lei de Benefícios:",
    "alts": [
      "Ele é segurado obrigatório do RGPS mesmo sem outra atividade.",
      "A atividade concomitante não gera filiação ao RGPS.",
      "A exclusão vale só para militares, não para servidores civis.",
      "O servidor civil efetivo ou militar amparado por regime próprio é excluído do RGPS, mas, exercendo concomitantemente atividade abrangida pelo Regime Geral, torna-se segurado obrigatório em relação a essa atividade."
    ],
    "certa": 3,
    "porque": "O art. 12 exclui quem tem regime próprio e o § 1º impõe filiação pela atividade concomitante.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-previdencia-20-l55",
    "leiId": "previdencia",
    "numero": "20",
    "ref": "LBPS · Art. 20",
    "area": "Previdenciário",
    "q": "Segurado desenvolve doença degenerativa inerente ao seu grupo etário, sem relação com condições especiais de trabalho, e pede reconhecimento como doença do trabalho. Segundo a Lei de Benefícios:",
    "alts": [
      "Consideram-se acidente do trabalho a doença profissional e a doença do trabalho constantes da relação oficial, mas não são doença do trabalho a degenerativa, a inerente a grupo etário, a que não produza incapacidade laborativa e a endêmica da região, salvo comprovação de exposição ou contato direto determinante.",
      "Doença degenerativa é sempre doença do trabalho.",
      "Doença inerente a grupo etário é equiparada a acidente.",
      "Doença sem incapacidade laborativa é doença do trabalho."
    ],
    "certa": 0,
    "porque": "O art. 20 define doença profissional e do trabalho e lista as exclusões do § 1º.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-previdencia-23-l56",
    "leiId": "previdencia",
    "numero": "23",
    "ref": "LBPS · Art. 23",
    "area": "Previdenciário",
    "q": "Em doença profissional, o diagnóstico sai depois do início da incapacidade e da segregação compulsória. Segundo a Lei de Benefícios, considera-se dia do acidente:",
    "alts": [
      "Sempre a data do diagnóstico, ainda que posterior.",
      "A data do início da incapacidade laborativa para a atividade habitual, ou o dia da segregação compulsória, ou o dia do diagnóstico, valendo o que ocorrer primeiro.",
      "A data mais tardia entre incapacidade, segregação e diagnóstico.",
      "A data do requerimento do benefício ao INSS."
    ],
    "certa": 1,
    "porque": "O art. 23 fixa o dia do acidente pelo primeiro dos três marcos.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-previdencia-24-l57",
    "leiId": "previdencia",
    "numero": "24",
    "ref": "LBPS · Art. 24",
    "area": "Previdenciário",
    "q": "Segurado quer saber o que é período de carência na Lei de Benefícios. Segundo a lei:",
    "alts": [
      "É o tempo mínimo de idade para pedir o benefício.",
      "Conta-se apenas do dia do pagamento de cada contribuição.",
      "Período de carência é o número mínimo de contribuições mensais indispensáveis para que o beneficiário faça jus ao benefício, consideradas a partir do transcurso do primeiro dia dos meses de suas competências.",
      "É o prazo de espera após o requerimento do benefício."
    ],
    "certa": 2,
    "porque": "O art. 24 define carência como número mínimo de contribuições mensais indispensáveis.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-previdencia-28-l58",
    "leiId": "previdencia",
    "numero": "28",
    "ref": "LBPS · Art. 28",
    "area": "Previdenciário",
    "q": "Beneficiário pergunta qual a base de cálculo do benefício de prestação continuada e se salário-família e salário-maternidade seguem a mesma regra. Segundo a Lei de Benefícios:",
    "alts": [
      "Todos os benefícios, sem exceção, usam o salário-de-benefício.",
      "O benefício acidentário está fora dessa base de cálculo.",
      "Salário-família e salário-maternidade são calculados pelo salário-de-benefício.",
      "O valor do benefício de prestação continuada, inclusive o regido por norma especial e o decorrente de acidente do trabalho, exceto o salário-família e o salário-maternidade, será calculado com base no salário-de-benefício."
    ],
    "certa": 3,
    "porque": "O art. 28 manda calcular pelo salário-de-benefício, exceto salário-família e salário-maternidade.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-previdencia-35-l59",
    "leiId": "previdencia",
    "numero": "35",
    "ref": "LBPS · Art. 35",
    "area": "Previdenciário",
    "q": "Empregado cumpriu todas as condições do benefício, mas não comprova o valor dos salários de contribuição no período básico de cálculo. Segundo a Lei de Benefícios:",
    "alts": [
      "Será concedido o benefício de valor mínimo ao segurado empregado, inclusive doméstico, e ao trabalhador avulso nessa situação, devendo a renda ser recalculada quando da apresentação de prova dos salários de contribuição.",
      "O benefício será negado até a comprovação dos salários.",
      "Concede-se o valor máximo presumido, sem recálculo.",
      "O valor mínimo é definitivo e nunca recalculado."
    ],
    "certa": 0,
    "porque": "O art. 35 concede valor mínimo e manda recalcular com a prova dos salários.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-previdencia-39-l510",
    "leiId": "previdencia",
    "numero": "39",
    "ref": "LBPS · Art. 39",
    "area": "Previdenciário",
    "q": "Segurada especial comprova atividade rural descontínua no período imediatamente anterior ao requerimento, igual aos meses da carência. Segundo a Lei de Benefícios, a ela fica garantida a concessão de:",
    "alts": [
      "Benefícios sempre acima de um salário mínimo, sem contribuir.",
      "Aposentadoria por idade ou invalidez, auxílio-doença, auxílio-reclusão ou pensão no valor de um salário mínimo, e auxílio-acidente conforme a lei, ou dos demais benefícios se contribuir facultativamente para a Previdência Social.",
      "Apenas pensão, vedada aposentadoria por idade.",
      "Benefícios sem comprovação de atividade rural alguma."
    ],
    "certa": 1,
    "porque": "O art. 39 garante ao segurado especial benefícios de um salário mínimo com a comprovação rural, ou os demais contribuindo facultativamente.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-previdencia-44-l511",
    "leiId": "previdencia",
    "numero": "44",
    "ref": "LBPS · Art. 44",
    "area": "Previdenciário",
    "q": "Segurado aposentado por invalidez, inclusive decorrente de acidente do trabalho, pergunta o percentual da renda mensal. Segundo a Lei de Benefícios:",
    "alts": [
      "Corresponderá a setenta por cento do salário-de-benefício.",
      "Será de noventa e um por cento do salário-de-benefício.",
      "A aposentadoria por invalidez consistirá numa renda mensal correspondente a cem por cento do salário-de-benefício, observado o disposto na seção própria, especialmente o art. 33.",
      "Na invalidez acidentária, o percentual é menor que na comum."
    ],
    "certa": 2,
    "porque": "O art. 44 fixa a aposentadoria por invalidez em 100% do salário-de-benefício.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-previdencia-45-l512",
    "leiId": "previdencia",
    "numero": "45",
    "ref": "LBPS · Art. 45",
    "area": "Previdenciário",
    "q": "Aposentado por invalidez necessita da assistência permanente de outra pessoa e já recebe o limite máximo legal. Segundo a Lei de Benefícios:",
    "alts": [
      "O acréscimo é de cinquenta por cento do benefício.",
      "Não é devido se o benefício já atinge o limite máximo.",
      "O acréscimo incorpora-se ao valor da pensão por morte.",
      "O valor da aposentadoria será acrescido de vinte e cinco por cento, devido ainda que atinja o limite máximo legal, recalculado quando o benefício for reajustado e cessando com a morte do aposentado, sem incorporação à pensão."
    ],
    "certa": 3,
    "porque": "O art. 45 prevê acréscimo de 25% pela assistência permanente, mesmo no teto, sem incorporação à pensão.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-previdencia-46-l513",
    "leiId": "previdencia",
    "numero": "46",
    "ref": "LBPS · Art. 46",
    "area": "Previdenciário",
    "q": "Aposentado por invalidez retorna voluntariamente à atividade remunerada sem comunicar o INSS. Segundo a Lei de Benefícios:",
    "alts": [
      "O aposentado por invalidez que retornar voluntariamente à atividade terá sua aposentadoria automaticamente cancelada, a partir da data do retorno.",
      "A aposentadoria é apenas suspensa por seis meses.",
      "O cancelamento depende de processo administrativo prévio.",
      "Ele pode acumular aposentadoria por invalidez e atividade livremente."
    ],
    "certa": 0,
    "porque": "O art. 46 cancela automaticamente a aposentadoria no retorno voluntário à atividade.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-previdencia-65-l514",
    "leiId": "previdencia",
    "numero": "65",
    "ref": "LBPS · Art. 65",
    "area": "Previdenciário",
    "q": "Empregado doméstico e trabalhador avulso com filhos perguntam a quem é devido o salário-família e em que proporção. Segundo a Lei de Benefícios:",
    "alts": [
      "É devido também ao contribuinte individual em qualquer caso.",
      "O salário-família será devido mensalmente ao segurado empregado, inclusive o doméstico, e ao trabalhador avulso, na proporção do número de filhos ou equiparados, tendo também direito o aposentado por invalidez ou por idade e os demais aposentados com sessenta e cinco anos ou mais, se homem, ou sessenta ou mais, se mulher, pago com a aposentadoria.",
      "O valor independe do número de filhos ou equiparados.",
      "Aposentados nunca têm direito ao salário-família."
    ],
    "certa": 1,
    "porque": "O art. 65 define os destinatários e a proporção por filhos ou equiparados.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-previdencia-70-l515",
    "leiId": "previdencia",
    "numero": "70",
    "ref": "LBPS · Art. 70",
    "area": "Previdenciário",
    "q": "Empresa pretende incorporar a cota do salário-família ao salário do empregado para todos os efeitos. Segundo a Lei de Benefícios:",
    "alts": [
      "Incorpora-se ao salário, mas não ao benefício.",
      "Incorpora-se apenas para cálculo de férias e décimo terceiro.",
      "A cota do salário-família não será incorporada, para qualquer efeito, ao salário ou ao benefício.",
      "Após doze meses, incorpora-se definitivamente."
    ],
    "certa": 2,
    "porque": "O art. 70 veda a incorporação da cota ao salário ou ao benefício para qualquer efeito.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-previdencia-77-l516",
    "leiId": "previdencia",
    "numero": "77",
    "ref": "LBPS · Art. 77",
    "area": "Previdenciário",
    "q": "Pensão por morte é devida a três pensionistas e um deles, filho, completa vinte e um anos sem invalidez nem deficiência. Segundo a Lei de Benefícios:",
    "alts": [
      "O rateio é proporcional à idade de cada pensionista.",
      "A parte cessada não reverte aos demais pensionistas.",
      "A cota do filho vai sempre até os vinte e quatro anos.",
      "Havendo mais de um pensionista, a pensão será rateada entre todos em partes iguais, revertendo em favor dos demais a parte de quem cessar o direito, e a cota do filho cessa ao completar vinte e um anos, salvo se inválido ou com deficiência intelectual, mental ou grave."
    ],
    "certa": 3,
    "porque": "O art. 77 prevê rateio em partes iguais, reversão e cessação da cota do filho aos 21 anos com as exceções legais.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  }
];
