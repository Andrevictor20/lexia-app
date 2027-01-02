import { QUESTOES_REAIS as QUESTOES_REAIS_LOTE1 } from "./questoes-reais.ts";
import { QUESTOES_REAIS_LOTE2 } from "./questoes-reais-lote2.ts";
import { QUESTOES_AUTORAIS_NOVAS } from "./questoes-autorais.ts";
import { QUESTOES_REAIS_LOTE3 } from "./questoes-reais-lote3.ts";
import { QUESTOES_AUTORAIS_LOTE3 } from "./questoes-autorais-lote3.ts";
import { QUESTOES_REAIS_LOTE4 } from "./questoes-reais-lote4.ts";
import { QUESTOES_AUTORAIS_LOTE4 } from "./questoes-autorais-lote4.ts";
import { QUESTOES_REAIS_LOTE5_OAB34 } from "./questoes-reais-lote5-oab34.ts";
import { QUESTOES_REAIS_LOTE5_OAB35 } from "./questoes-reais-lote5-oab35.ts";
import { QUESTOES_REAIS_LOTE5_OAB36 } from "./questoes-reais-lote5-oab36.ts";
import { QUESTOES_AUTORAIS_LOTE5 } from "./questoes-autorais-lote5.ts";
import { QUESTOES_REAIS_LOTE6_OAB31 } from "./questoes-reais-lote6-oab31.ts";
import { QUESTOES_REAIS_LOTE6_OAB32 } from "./questoes-reais-lote6-oab32.ts";
import { QUESTOES_REAIS_LOTE6_OAB33 } from "./questoes-reais-lote6-oab33.ts";
import { QUESTOES_AUTORAIS_LOTE6 } from "./questoes-autorais-lote6.ts";
import { QUESTOES_REAIS_LOTE7_OAB28 } from "./questoes-reais-lote7-oab28.ts";
import { QUESTOES_REAIS_LOTE7_OAB29 } from "./questoes-reais-lote7-oab29.ts";
import { QUESTOES_REAIS_LOTE7_OAB30 } from "./questoes-reais-lote7-oab30.ts";
import { QUESTOES_AUTORAIS_LOTE7 } from "./questoes-autorais-lote7.ts";
import { QUESTOES_REAIS_LOTE8_OAB25 } from "./questoes-reais-lote8-oab25.ts";
import { QUESTOES_REAIS_LOTE8_OAB26 } from "./questoes-reais-lote8-oab26.ts";
import { QUESTOES_REAIS_LOTE8_OAB27 } from "./questoes-reais-lote8-oab27.ts";
import { QUESTOES_AUTORAIS_LOTE8 } from "./questoes-autorais-lote8.ts";
import { QUESTOES_REAIS_LOTE9_OAB22 } from "./questoes-reais-lote9-oab22.ts";
import { QUESTOES_REAIS_LOTE9_OAB23 } from "./questoes-reais-lote9-oab23.ts";
import { QUESTOES_REAIS_LOTE9_OAB24 } from "./questoes-reais-lote9-oab24.ts";
import { QUESTOES_AUTORAIS_LOTE9 } from "./questoes-autorais-lote9.ts";
import { QUESTOES_REAIS_LOTE10_OAB19 } from "./questoes-reais-lote10-oab19.ts";
import { QUESTOES_REAIS_LOTE10_OAB20 } from "./questoes-reais-lote10-oab20.ts";
import { QUESTOES_REAIS_LOTE10_OAB21 } from "./questoes-reais-lote10-oab21.ts";
import { QUESTOES_AUTORAIS_LOTE10 } from "./questoes-autorais-lote10.ts";
import { QUESTOES_REAIS_LOTE11_OAB16 } from "./questoes-reais-lote11-oab16.ts";
import { QUESTOES_REAIS_LOTE11_OAB17 } from "./questoes-reais-lote11-oab17.ts";
import { QUESTOES_REAIS_LOTE11_OAB18 } from "./questoes-reais-lote11-oab18.ts";
import { QUESTOES_AUTORAIS_LOTE11 } from "./questoes-autorais-lote11.ts";
import { QUESTOES_REAIS_LOTE12_OAB13 } from "./questoes-reais-lote12-oab13.ts";
import { QUESTOES_REAIS_LOTE12_OAB14 } from "./questoes-reais-lote12-oab14.ts";
import { QUESTOES_REAIS_LOTE12_OAB15 } from "./questoes-reais-lote12-oab15.ts";
import { QUESTOES_AUTORAIS_LOTE12 } from "./questoes-autorais-lote12.ts";
import { QUESTOES_REAIS_LOTE13_OAB10 } from "./questoes-reais-lote13-oab10.ts";
import { QUESTOES_REAIS_LOTE13_OAB11 } from "./questoes-reais-lote13-oab11.ts";
import { QUESTOES_REAIS_LOTE13_OAB12 } from "./questoes-reais-lote13-oab12.ts";
import { QUESTOES_AUTORAIS_LOTE13 } from "./questoes-autorais-lote13.ts";
import { QUESTOES_REAIS_LOTE14_OAB7 } from "./questoes-reais-lote14-oab7.ts";
import { QUESTOES_REAIS_LOTE14_OAB8 } from "./questoes-reais-lote14-oab8.ts";
import { QUESTOES_REAIS_LOTE14_OAB9 } from "./questoes-reais-lote14-oab9.ts";
import { QUESTOES_AUTORAIS_LOTE14 } from "./questoes-autorais-lote14.ts";
// Banco de questões da Lexia: AUTORAIS (escritas para o app, em
// questoes-autorais.ts) + 701 REAIS de prova oficial pública
// (questoes-reais.ts: Cebraspe PGE/PR 2024, PGE/PI 2025, PGE/ES
// 2025, PGE/RN 2024; FGV OAB 43º/44º; Instituto AOCP TRF2 2024 —
// fonte citada em cada uma). Origem sempre rotulada
// na tela; nunca fingir que autoral é de banca nem o contrário.
// O feedback mostra o trecho real do artigo do pacote.
export interface Questao {
  id: string;
  leiId: string;
  numero: string;
  ref: string;
  area: string;
  q: string;
  alts: string[];
  certa: number;
  porque: string;
  origem?: "autoral" | "real";
  fonte?: string;
}

const QUESTOES_AUTORAIS_ORIGINAIS: Questao[] = [
  { id: "cdc-49", leiId: "cdc", numero: "49", ref: "CDC · Art. 49", area: "Consumidor",
    q: "Consumidora comprou um celular em loja virtual e o recebeu em 10 de março. Em 16 de março, arrependida, quer devolver o aparelho sem defeito. Segundo o CDC, ela:",
    alts: ["Não pode devolver, porque o produto não tem defeito.", "Pode desistir em até 7 dias do recebimento, sem precisar justificar.", "Pode desistir em até 30 dias, desde que pague o frete de retorno.", "Só pode desistir se a loja concordar por escrito."],
    certa: 1, porque: "Compra fora do estabelecimento comercial: direito de arrependimento em 7 dias do recebimento, sem justificativa." },
  { id: "cdc-42", leiId: "cdc", numero: "42", ref: "CDC · Art. 42", area: "Consumidor",
    q: "Consumidor pagou cobrança indevida de R$ 200. Sem engano justificável do fornecedor, ele tem direito a:",
    alts: ["Devolução simples dos R$ 200.", "Repetição do indébito em dobro: R$ 400, com correção e juros.", "Crédito futuro de R$ 200 na loja.", "Nada, se pagou voluntariamente."],
    certa: 1, porque: "Cobrado em quantia indevida, o consumidor tem direito à repetição do indébito por valor igual ao dobro do excesso." },
  { id: "cdc-14", leiId: "cdc", numero: "14", ref: "CDC · Art. 14", area: "Consumidor",
    q: "Fornecedor de serviços causa dano ao consumidor por defeito na prestação. A responsabilidade dele é:",
    alts: ["Subjetiva: só responde se houver culpa provada.", "Objetiva: responde independentemente de culpa.", "Inexistente se o contrato tinha cláusula de isenção.", "Só do funcionário que prestou o serviço."],
    certa: 1, porque: "O fornecedor de serviços responde independentemente da existência de culpa pelos danos de defeitos na prestação." },
  { id: "cdc-26", leiId: "cdc", numero: "26", ref: "CDC · Art. 26", area: "Consumidor",
    q: "Produto durável apresenta vício aparente. O prazo para reclamar, contado da entrega, é de:",
    alts: ["30 dias.", "90 dias.", "7 dias.", "1 ano."],
    certa: 1, porque: "Vício aparente ou de fácil constatação: 30 dias para serviço/produto não durável e 90 dias para durável." },
  { id: "cdc-39", leiId: "cdc", numero: "39", ref: "CDC · Art. 39", area: "Consumidor",
    q: "Loja condiciona a venda de um celular à contratação de um seguro que o cliente não quer. Essa prática é:",
    alts: ["Permitida, se o seguro for barato.", "Venda casada, prática abusiva vedada.", "Permitida com desconto no aparelho.", "Só abusiva se o cliente for idoso."],
    certa: 1, porque: "Condicionar o fornecimento de produto ou serviço a outro é prática abusiva vedada ao fornecedor." },
  { id: "cdc-6", leiId: "cdc", numero: "6", ref: "CDC · Art. 6º", area: "Consumidor",
    q: "É direito básico do consumidor, segundo o CDC:",
    alts: ["Informação adequada e clara sobre produtos e serviços.", "Troca de qualquer produto em 90 dias sem motivo.", "Preço igual ao do concorrente.", "Frete grátis em compra online."],
    certa: 0, porque: "Informação adequada e clara, com especificação de quantidade, características, preço e riscos, é direito básico." },
  { id: "cf-5", leiId: "constituicao-federal", numero: "5", ref: "CF/88 · Art. 5º", area: "Constitucional",
    q: "O caput do art. 5º da Constituição garante a inviolabilidade do direito à:",
    alts: ["Vida, liberdade, igualdade, segurança e propriedade.", "Vida, saúde, educação, moradia e transporte.", "Liberdade, propriedade, herança, voto e sigilo.", "Igualdade, segurança, previdência, lazer e cultura."],
    certa: 0, porque: "São os cinco direitos do caput; saúde e educação são direitos sociais do art. 6º." },
  { id: "cf-6", leiId: "constituicao-federal", numero: "6", ref: "CF/88 · Art. 6º", area: "Constitucional",
    q: "São direitos sociais expressos no art. 6º da Constituição:",
    alts: ["Educação, saúde, alimentação, trabalho e moradia.", "Propriedade, herança, voto e sigilo.", "Liberdade de expressão e de religião.", "Devido processo legal e ampla defesa."],
    certa: 0, porque: "O art. 6º lista educação, saúde, alimentação, trabalho, moradia, transporte, lazer, segurança, previdência, proteção à maternidade e à infância e assistência aos desamparados." },
  { id: "cf-1", leiId: "constituicao-federal", numero: "1", ref: "CF/88 · Art. 1º", area: "Constitucional",
    q: "É fundamento da República Federativa do Brasil:",
    alts: ["A dignidade da pessoa humana.", "A livre iniciativa sem limites.", "A soberania dos estados-membros.", "O pluripartidarismo obrigatório."],
    certa: 0, porque: "Fundamentos do art. 1º: soberania, cidadania, dignidade da pessoa humana, valores sociais do trabalho e da livre iniciativa e pluralismo político." },
  { id: "cf-37", leiId: "constituicao-federal", numero: "37", ref: "CF/88 · Art. 37", area: "Constitucional",
    q: "A administração pública direta e indireta obedecerá aos princípios de:",
    alts: ["Legalidade, impessoalidade, moralidade, publicidade e eficiência.", "Legalidade, oportunidade, conveniência e sigilo.", "Moralidade, discricionariedade e autotutela apenas.", "Publicidade, eficiência e supremacia do governante."],
    certa: 0, porque: "É o LIMPE: legalidade, impessoalidade, moralidade, publicidade e eficiência." },
  { id: "clt-58", leiId: "clt", numero: "58", ref: "CLT · Art. 58", area: "Trabalho",
    q: "A duração normal do trabalho, para empregados em atividade privada, não excederá:",
    alts: ["8 horas diárias, salvo limite expresso diverso.", "10 horas diárias.", "6 horas diárias para todos.", "12 horas, com folga no dia seguinte."],
    certa: 0, porque: "A CLT fixa o teto normal em 8 horas diárias, salvo outro limite expressamente fixado." },
  { id: "clt-129", leiId: "clt", numero: "129", ref: "CLT · Art. 129", area: "Trabalho",
    q: "Todo empregado terá direito, anualmente, a:",
    alts: ["Férias, sem prejuízo da remuneração.", "Férias apenas após 2 anos de casa.", "Licença-prêmio de 30 dias.", "Folga no aniversário, remunerada."],
    certa: 0, porque: "Férias anuais são direito de todo empregado, sem prejuízo da remuneração." },
  { id: "clt-477", leiId: "clt", numero: "477", ref: "CLT · Art. 477", area: "Trabalho",
    q: "Na extinção do contrato de trabalho, o empregador deverá:",
    alts: ["Proceder à anotação na Carteira de Trabalho e comunicar a dispensa aos órgãos competentes.", "Pagar as verbas em até 90 dias.", "Reter a carteira até o empregado assinar a quitação.", "Nada, se a dispensa foi por justa causa."],
    certa: 0, porque: "Extinto o contrato, o empregador anota a CTPS, comunica a dispensa e paga as verbas no prazo legal." },
  { id: "cc-186", leiId: "codigo-civil", numero: "186", ref: "CC · Art. 186", area: "Civil",
    q: "Comete ato ilícito quem, por ação ou omissão voluntária, negligência ou imprudência:",
    alts: ["Violar direito e causar dano a outrem, ainda que exclusivamente moral.", "Causar dano apenas patrimonial e intencional.", "Descumprir contrato sem causar dano.", "Exercer direito próprio de forma regular."],
    certa: 0, porque: "Ato ilícito é violar direito e causar dano, ainda que exclusivamente moral." },
  { id: "cc-927", leiId: "codigo-civil", numero: "927", ref: "CC · Art. 927", area: "Civil",
    q: "Aquele que, por ato ilícito, causar dano a outrem fica obrigado a:",
    alts: ["Repará-lo.", "Pedir desculpas formais.", "Pagar multa ao Estado.", "Nada, se não houve intenção."],
    certa: 0, porque: "Quem causa dano por ato ilícito fica obrigado a repará-lo." },
  { id: "cc-421", leiId: "codigo-civil", numero: "421", ref: "CC · Art. 421", area: "Civil",
    q: "A liberdade contratual será exercida:",
    alts: ["Nos limites da função social do contrato.", "Sem qualquer limite entre capazes.", "Apenas em contratos escritos.", "Somente com autorização judicial."],
    certa: 0, porque: "A liberdade de contratar encontra limite na função social do contrato." },
  { id: "cp-121", leiId: "codigo-penal", numero: "121", ref: "CP · Art. 121", area: "Penal",
    q: "Matar alguém (homicídio simples) tem pena de:",
    alts: ["Reclusão, de 6 a 20 anos.", "Detenção, de 1 a 3 anos.", "Reclusão, de 12 a 30 anos.", "Multa apenas, se primário."],
    certa: 0, porque: "Homicídio simples: reclusão de seis a vinte anos; as qualificadoras elevam a faixa." },
  { id: "cp-155", leiId: "codigo-penal", numero: "155", ref: "CP · Art. 155", area: "Penal",
    q: "Subtrair, para si ou para outrem, coisa alheia móvel configura:",
    alts: ["Furto.", "Roubo.", "Apropriação indébita.", "Estelionato."],
    certa: 0, porque: "Sem violência ou grave ameaça, subtrair coisa alheia móvel é furto; com violência, vira roubo." },
  { id: "cp-157", leiId: "codigo-penal", numero: "157", ref: "CP · Art. 157", area: "Penal",
    q: "Subtrair coisa móvel alheia mediante grave ameaça à pessoa configura:",
    alts: ["Roubo.", "Furto qualificado.", "Extorsão simples.", "Dano qualificado."],
    certa: 0, porque: "Violência ou grave ameaça na subtração é o elemento que transforma furto em roubo." },
  { id: "cpc-300", leiId: "cpc", numero: "300", ref: "CPC · Art. 300", area: "Processo",
    q: "A tutela de urgência será concedida quando houver elementos que evidenciem:",
    alts: ["Probabilidade do direito e perigo de dano ou risco ao resultado útil do processo.", "Certeza absoluta do direito.", "Apenas urgência alegada pela parte.", "Concordância da parte contrária."],
    certa: 0, porque: "São os dois requisitos clássicos: probabilidade do direito (fumus) e perigo de dano (periculum)." },
  { id: "cpp-312", leiId: "cpp", numero: "312", ref: "CPP · Art. 312", area: "Processo",
    q: "A prisão preventiva poderá ser decretada, entre outras hipóteses:",
    alts: ["Como garantia da ordem pública ou econômica e por conveniência da instrução criminal.", "Automaticamente em todo crime doloso.", "A pedido da vítima, sem decisão judicial.", "Para antecipar o cumprimento da pena."],
    certa: 0, porque: "Preventiva exige fundamento legal, como garantia da ordem pública/econômica ou conveniência da instrução, mais prova do crime e indício de autoria." },
  { id: "ctn-3", leiId: "ctn", numero: "3", ref: "CTN · Art. 3º", area: "Tributário",
    q: "Tributo é toda prestação pecuniária compulsória que:",
    alts: ["Não constitua sanção de ato ilícito, instituída em lei e cobrada mediante atividade administrativa plenamente vinculada.", "Pune infração do contribuinte.", "Pode ser criada por decreto do prefeito.", "É paga voluntariamente pelo contribuinte."],
    certa: 0, porque: "Tributo não é multa: é prestação compulsória, em moeda, sem ser sanção de ato ilícito." },
  { id: "eca-4", leiId: "eca", numero: "4", ref: "ECA · Art. 4º", area: "Infância",
    q: "Assegurar os direitos da criança e do adolescente, com absoluta prioridade, é dever:",
    alts: ["Da família, da comunidade, da sociedade em geral e do poder público.", "Apenas dos pais.", "Apenas do Estado.", "Apenas do Conselho Tutelar."],
    certa: 0, porque: "O dever é compartilhado: família, comunidade, sociedade e poder público, com absoluta prioridade." },
  { id: "mp-5", leiId: "maria-da-penha", numero: "5", ref: "Maria da Penha · Art. 5º", area: "Social",
    q: "Configura violência doméstica e familiar contra a mulher qualquer ação ou omissão baseada:",
    alts: ["No gênero, que cause morte, lesão, sofrimento físico, sexual ou psicológico e dano moral ou patrimonial.", "Em desentendimento conjugal qualquer.", "Apenas em agressão física comprovada por laudo.", "Somente dentro da residência do casal."],
    certa: 0, porque: "A lei alcança violência baseada no gênero, inclusive psicológica, moral e patrimonial, não só física." },
];


// Lote 2 (2027-01-02): FGV OAB 45º/46º/47º, +176 reais. Coleta
// continua em lotes rumo a 5-20 mil; teto e APIs em
// PESQUISA-APIS-QUESTOES.md.
// Lote 3 (2027-01-02): +196 reais FGV OAB 40º/41º/42º e +80
// autorais das leis novas (EAOAB/LGPD/Inquilinato/Eleitoral).
// Banco: 925 questões (701 reais + 224 autorais). Coleta continua
// Lote 4 (2027-01-02): +192 reais FGV OAB 37º/38º/39º e +80
// autorais áreas fracas. Banco: 1.197 (893 reais + 304 autorais).
// Lote 5 (2027-01-02): +189 reais FGV OAB 34º/35º/36º (69+58+62)
// e +80 autorais áreas fracas. Banco: 1.466 (1.082 reais + 384
// autorais).
// Lote 6 (2027-01-02): +189 reais FGV OAB 31º/32º/33º (65+58+66)
// e +80 autorais áreas fracas. Banco: 1.735 (1.271 reais + 464
// autorais), em lotes rumo a 5-20 mil, sem QAPI: só oficial e autoral.
// Lote 7 (2027-01-02): +175 reais FGV OAB 28º/29º/30º (60+58+57;
// gabarito preliminar mantido, sem definitivo separado localizado)
// e +80 autorais áreas fracas. Banco: 1.990 (1.446 reais + 544
// autorais).
// Lote 8 (2027-01-02): +178 reais FGV OAB 25º/26º/27º (60+59+59;
// gabarito preliminar mantido, sem definitivo separado localizado)
// e +80 autorais áreas fracas. Banco: 2.248 (1.624 reais + 624
// autorais).
// Lote 9 (2027-01-02): +181 reais FGV OAB 22º/23º/24º (58+60+63;
// gabarito preliminar mantido, sem definitivo separado localizado)
// e +80 autorais áreas fracas. Banco: 2.509 (1.805 reais + 704
// autorais).
// Lote 10 (2027-01-02): +171 reais FGV OAB 19º/20º/21º (54+65+52;
// gabarito preliminar mantido, sem definitivo separado localizado)
// e +80 autorais áreas fracas. Banco: 2.760 (1.976 reais + 784
// autorais).
// Lote 11 (2027-01-02): +164 reais FGV OAB 16º/17º/18º (52+54+58)
// e +80 autorais áreas fracas. Banco: 3.004 (2.140 reais + 864
// autorais).
// Lote 12 (2027-01-02): +161 reais FGV OAB 13º/14º/15º (53+51+57;
// 13º/14º gabarito preliminar mantido, sem definitivo separado
// localizado; 15º gabarito definitivo, anuladas 33 e 78 fora)
// e +80 autorais áreas fracas. Banco: 3.245 (2.301 reais + 944
// autorais).
// Lote 13 (2027-01-02): +162 reais FGV OAB 10º/11º/12º (55+54+53;
// gabarito preliminar mantido pelos comunicados, sem definitivo
// separado localizado; anulada 11º q31 fora) e +80 autorais áreas
// fracas. Banco: 3.487 (2.463 reais + 1.024 autorais).
// Lote 14 (2027-01-02): +148 reais FGV OAB 7º/8º/9º (51+52+45;
// gabarito preliminar oficial, sem definitivo separado localizado;
// anuladas 7º q27/29/53/65 e 9º q3/26/27 fora, 8º sem anulação)
// e +80 autorais áreas fracas. Banco: 3.715 (2.611 reais + 1.104
// autorais).
export const QUESTOES_REAIS: Questao[] = [...QUESTOES_REAIS_LOTE1, ...QUESTOES_REAIS_LOTE2, ...QUESTOES_REAIS_LOTE3, ...QUESTOES_REAIS_LOTE4, ...QUESTOES_REAIS_LOTE5_OAB34, ...QUESTOES_REAIS_LOTE5_OAB35, ...QUESTOES_REAIS_LOTE5_OAB36, ...QUESTOES_REAIS_LOTE6_OAB31, ...QUESTOES_REAIS_LOTE6_OAB32, ...QUESTOES_REAIS_LOTE6_OAB33, ...QUESTOES_REAIS_LOTE7_OAB28, ...QUESTOES_REAIS_LOTE7_OAB29, ...QUESTOES_REAIS_LOTE7_OAB30, ...QUESTOES_REAIS_LOTE8_OAB25, ...QUESTOES_REAIS_LOTE8_OAB26, ...QUESTOES_REAIS_LOTE8_OAB27, ...QUESTOES_REAIS_LOTE9_OAB22, ...QUESTOES_REAIS_LOTE9_OAB23, ...QUESTOES_REAIS_LOTE9_OAB24, ...QUESTOES_REAIS_LOTE10_OAB19, ...QUESTOES_REAIS_LOTE10_OAB20, ...QUESTOES_REAIS_LOTE10_OAB21, ...QUESTOES_REAIS_LOTE11_OAB16, ...QUESTOES_REAIS_LOTE11_OAB17, ...QUESTOES_REAIS_LOTE11_OAB18, ...QUESTOES_REAIS_LOTE12_OAB13, ...QUESTOES_REAIS_LOTE12_OAB14, ...QUESTOES_REAIS_LOTE12_OAB15, ...QUESTOES_REAIS_LOTE13_OAB10, ...QUESTOES_REAIS_LOTE13_OAB11, ...QUESTOES_REAIS_LOTE13_OAB12, ...QUESTOES_REAIS_LOTE14_OAB7, ...QUESTOES_REAIS_LOTE14_OAB8, ...QUESTOES_REAIS_LOTE14_OAB9];
export const QUESTOES_AUTORAIS: Questao[] = [
  ...QUESTOES_AUTORAIS_ORIGINAIS,
  ...QUESTOES_AUTORAIS_NOVAS,
  ...QUESTOES_AUTORAIS_LOTE3,
  ...QUESTOES_AUTORAIS_LOTE4,
  ...QUESTOES_AUTORAIS_LOTE5,
  ...QUESTOES_AUTORAIS_LOTE6,
  ...QUESTOES_AUTORAIS_LOTE7,
  ...QUESTOES_AUTORAIS_LOTE8,
  ...QUESTOES_AUTORAIS_LOTE9,
  ...QUESTOES_AUTORAIS_LOTE10,
  ...QUESTOES_AUTORAIS_LOTE11,
  ...QUESTOES_AUTORAIS_LOTE12,
  ...QUESTOES_AUTORAIS_LOTE13,
  ...QUESTOES_AUTORAIS_LOTE14,
];
export const QUESTOES: Questao[] = [...QUESTOES_AUTORAIS, ...QUESTOES_REAIS];
