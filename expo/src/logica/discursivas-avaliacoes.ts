// Avaliações variadas da correção discursiva (2027-01-02, reforço
// do Andre): respostas fora dos casos dourados — paráfrase boa,
// parcial, tese errada com palavras-chave, negação da tese, lista
// de termos, sem fundamento, fora do tema — rotuladas ponto a
// ponto por leitura humana da rubrica. A medição compara a linha
// de base antiga (termo solto = ponto cheio) com a correção atual
// (grupos + negação + trava de lista): precisão, revocação, F1 do
// ponto cheio e erro médio da nota. Número medido, não alegado:
// rode `node --test src/logica/discursivas.test.ts` ou o script de
// medição citado no relatório.
import { DISCURSIVAS } from "../dados/discursivas.ts";
import {
  corrigirDiscursivaBase, corrigirDiscursivaLocal,
} from "./discursivas.ts";

export interface CasoAvaliacao {
  questaoId: string;
  tipo: string;
  resposta: string;
  // Pontos que um corretor humano marcaria como presentes (cheios).
  presentesEsperados: string[];
  notaEsperada: number;
}

export const CASOS_AVALIACAO: CasoAvaliacao[] = [
  // --- OAB 47 Q1 (novação) ---
  {
    questaoId: "oab47-civil-q1", tipo: "parafrase-boa",
    resposta:
      "A) O débito original foi extinto por novação, pois as partes criaram obrigação nova substituindo a antiga, art. 360, I, do CC. B) No cumprimento, a executada apresenta impugnação ao cumprimento de sentença alegando a extinção da obrigação por fato superveniente à sentença, a novação.",
    presentesEsperados: ["novacao", "novacao-fundamento", "impugnacao", "superveniente"],
    notaEsperada: 1.25,
  },
  {
    questaoId: "oab47-civil-q1", tipo: "parcial",
    resposta: "A) Houve novação entre as partes. B) Cabe impugnação ao cumprimento de sentença.",
    presentesEsperados: ["novacao", "impugnacao"],
    notaEsperada: 0.7,
  },
  {
    questaoId: "oab47-civil-q1", tipo: "negacao-da-tese",
    resposta:
      "A) Não houve novação, foi simples prorrogação do prazo de pagamento da mesma dívida. B) Não cabe impugnação, o caminho é pagar e depois discutir em ação própria.",
    presentesEsperados: [],
    notaEsperada: 0,
  },
  {
    questaoId: "oab47-civil-q1", tipo: "lista-de-termos",
    resposta:
      "novação, extinguir, substituir, art. 360, impugnação ao cumprimento, superveniente, extinção da obrigação, confissão de dívida, sentença, cumprimento definitivo, executada, credora, devedora, contrato, fornecimento, prestações, débito, obrigação, processo, defesa, tese, meio processual, justifique, valor, item",
    presentesEsperados: [],
    notaEsperada: 0.2,
  },
  // --- OAB 47 Q2 (socioafetiva) ---
  {
    questaoId: "oab47-civil-q2", tipo: "parafrase-boa",
    resposta:
      "A) Sim, a filiação socioafetiva registrada pode coexistir com a biológica, multiparentalidade reconhecida no Tema 622 do STF. B) Não: o direito é indisponível, a revelia não produz presunção de veracidade, e o ônus de provar os fatos constitutivos continua do autor.",
    presentesEsperados: ["concomitante", "tema622", "revelia", "onus-autor"],
    notaEsperada: 1.25,
  },
  {
    questaoId: "oab47-civil-q2", tipo: "tese-errada-palavras-chave",
    resposta:
      "A) A paternidade socioafetiva impede qualquer outra: registro é um só, sem concomitante nem simultânea. B) A revelia faz presumir verdadeiros os fatos, mesmo em direito indisponível, e o ônus passa ao réu.",
    presentesEsperados: [],
    notaEsperada: 0,
  },
  {
    questaoId: "oab47-civil-q2", tipo: "parcial-sem-fundamento",
    resposta: "A) Sim, os dois vínculos podem existir ao mesmo tempo. B) A revelia não resolve sozinha a prova.",
    presentesEsperados: [],
    notaEsperada: 0.3,
  },
  // --- OAB 47 Q3 (LGPD saúde) ---
  {
    questaoId: "oab47-civil-q3", tipo: "parafrase-boa",
    resposta:
      "A) É ilícito: compartilhar dados de saúde entre controladores mediante remuneração é vedado, vantagem econômica proibida, e usar para seleção de riscos na contratação também. B) Cabe tutela inibitória para cessar o compartilhamento; é irrelevante provar dano ou culpa, basta a conduta contrária ao direito.",
    presentesEsperados: ["vedado-compartilhar", "selecao-riscos", "inibitoria", "sem-dano"],
    notaEsperada: 1.25,
  },
  {
    questaoId: "oab47-civil-q3", tipo: "parcial",
    resposta:
      "A) O compartilhamento de dados de saúde sem consentimento é ilícito. B) Ela pode pedir uma tutela para impedir a continuidade.",
    presentesEsperados: ["vedado-compartilhar"],
    notaEsperada: 0.55,
  },
  {
    questaoId: "oab47-civil-q3", tipo: "fora-do-tema",
    resposta:
      "A) Plano de saúde deve cobrir o tratamento da doença autoimune conforme o rol da ANS. B) Se negar cobertura, cabe liminar e dano moral pelo sofrimento.",
    presentesEsperados: [],
    notaEsperada: 0,
  },
  // --- OAB 47 Q4 (Súmula 385) ---
  {
    questaoId: "oab47-civil-q4", tipo: "parafrase-boa",
    resposta:
      "A) Não cabe dano moral: havia anotação legítima preexistente, Súmula 385 do STJ, ressalvado o cancelamento da anotação irregular. B) A redistribuição na sentença é inválida, pois exige decisão fundamentada em tempo hábil para a parte se desincumbir do encargo.",
    presentesEsperados: ["sumula385", "cancelamento", "redistribuicao-invalida", "tempo-habil"],
    notaEsperada: 1.25,
  },
  {
    questaoId: "oab47-civil-q4", tipo: "tese-errada",
    resposta:
      "A) Dano moral presumido pela negativação indevida, mesmo com outra anotação anterior. B) O juiz pode redistribuir o ônus na sentença, é poder dele até o fim.",
    presentesEsperados: [],
    notaEsperada: 0,
  },
  {
    questaoId: "oab47-civil-q4", tipo: "parcial",
    resposta: "A) Pela Súmula 385, com inscrição legítima preexistente não há dano moral. B) A redistribuição foi surpresa para a ré.",
    presentesEsperados: ["sumula385"],
    notaEsperada: 0.55,
  },
  // --- Peça OAB 47 ---
  {
    questaoId: "oab47-civil-peca", tipo: "parafrase-boa",
    resposta:
      "Petição inicial de ação indenizatória à Vara Cível do Rio de Janeiro. Autor Napoleão contra a fabricante Botus Automóveis. Consumidor por finalista mitigada, hipossuficiência técnica, inversão do ônus da prova. Responsabilidade objetiva pelo fato do produto, defeito de fabricação. Danos: R$ 2.000 do reparo, R$ 24.000 de desvalorização e lucros cessantes de R$ 30.000. Pedidos de R$ 56.000, custas e honorários. Valor da causa R$ 56.000, audiência de conciliação, protesto por provas.",
    presentesEsperados: [
      "enderecamento", "partes", "consumidor", "inversao", "responsabilidade",
      "reparo", "desvalorizacao", "lucros", "pedidos", "fechamento",
    ],
    notaEsperada: 5,
  },
  {
    questaoId: "oab47-civil-peca", tipo: "fraca-generica",
    resposta:
      "A empresa deve indenizar o cliente pelo defeito do carro e pelo transtorno, com dano moral e material a apurar. Requer a procedência.",
    presentesEsperados: [],
    notaEsperada: 0.3,
  },
  {
    questaoId: "oab47-civil-peca", tipo: "parcial-sem-quantificar",
    resposta:
      "Ação indenizatória de Napoleão contra a fabricante. Responsabilidade objetiva pelo defeito do produto. Pede danos materiais e lucros cessantes, custas e honorários.",
    presentesEsperados: ["partes", "responsabilidade"],
    notaEsperada: 1.6,
  },
  // --- Autorais ---
  {
    questaoId: "autoral-cdc42", tipo: "parafrase-boa",
    resposta:
      "A) Tem direito à repetição do indébito em dobro do excesso pago, com correção monetária e juros legais. B) Engano justificável precisa ser comprovado pela operadora; erro de sistema não basta, e a cobrança não pode gerar constrangimento.",
    presentesEsperados: ["dobro", "correcao-juros", "engano", "constrangimento"],
    notaEsperada: 1.25,
  },
  {
    questaoId: "autoral-cdc42", tipo: "negacao",
    resposta: "A) Não há dobro, só devolução simples. B) Engano de sistema sempre afasta qualquer penalidade.",
    presentesEsperados: [],
    notaEsperada: 0,
  },
  {
    questaoId: "autoral-clt71", tipo: "parafrase-boa",
    resposta:
      "A) Jornada acima de 6 horas exige intervalo mínimo de 1 hora; 20 minutos violam a lei. B) Pagamento indenizatório apenas do período suprimido, 40 minutos, com acréscimo de 50%, natureza indenizatória.",
    presentesEsperados: ["intervalo-minimo", "violacao", "indenizacao-periodo", "natureza"],
    notaEsperada: 1.25,
  },
  {
    questaoId: "autoral-clt71", tipo: "tese-antiga",
    resposta:
      "A) O intervalo mínimo é de 1 hora e foi descumprido. B) Deve pagar a hora integral como extra com reflexos salariais, natureza salarial.",
    presentesEsperados: ["intervalo-minimo", "violacao"],
    notaEsperada: 0.6,
  },
  {
    questaoId: "autoral-cf37", tipo: "parafrase-boa",
    resposta:
      "A) Responsabilidade objetiva do Estado pelo dano causado por agente em serviço; independe de culpa, bastando dano e nexo causal. B) Cabe regresso contra o agente em caso de dolo ou culpa.",
    presentesEsperados: ["objetiva-estado", "sem-culpa", "regresso", "dolo-culpa-agente"],
    notaEsperada: 1.25,
  },
  {
    questaoId: "autoral-cf37", tipo: "parcial",
    resposta: "A) O Estado responde pelo acidente da viatura. B) Depois pode cobrar do motorista.",
    presentesEsperados: [],
    notaEsperada: 0.3,
  },
  {
    questaoId: "autoral-lgpd42", tipo: "parafrase-boa",
    resposta:
      "A) O controlador deve reparar o dano patrimonial e moral causado em violação à LGPD. B) O juiz pode inverter o ônus da prova a favor da titular hipossuficiente, ressalvadas as hipóteses de exclusão do art. 43.",
    presentesEsperados: ["controlador-repara", "dano-tipos", "inversao-lgpd", "exclusao"],
    notaEsperada: 1.25,
  },
  {
    questaoId: "autoral-lgpd42", tipo: "fora-do-tema",
    resposta:
      "A) Beatriz deve trocar as senhas e registrar boletim de ocorrência. B) A loja deve melhorar a segurança do site.",
    presentesEsperados: [],
    notaEsperada: 0,
  },
  {
    questaoId: "autoral-lgpd42", tipo: "lista-de-termos",
    resposta:
      "controlador, operador, reparar, dano, patrimonial, moral, individual, coletivo, inverter o ônus, ônus da prova, titular, hipossuficiente, exclusão, art. 43, vazamento, dados pessoais, segurança, loja, cliente, prejuízo, fraude, compras, nome, histórico, falha, sistema, responsabilidade, indenização, processo",
    presentesEsperados: [],
    notaEsperada: 0.2,
  },
  // --- Casos acrescentados depois do ajuste (não usados p/ calibrar) ---
  {
    questaoId: "oab47-civil-q1", tipo: "holdout-boa-outras-palavras",
    resposta:
      "A) As partes trocaram a obrigação antiga por outra nova, extinguindo a primeira: é a novação do art. 360, I, do Código Civil. B) A defesa no cumprimento é a impugnação, pois a extinção da obrigação ocorreu depois, fato superveniente à sentença.",
    presentesEsperados: ["novacao", "novacao-fundamento", "impugnacao", "superveniente"],
    notaEsperada: 1.25,
  },
  {
    questaoId: "oab47-civil-q3", tipo: "holdout-so-item-b",
    resposta:
      "A) Não sei dizer se é lícito. B) Ela pode pedir tutela inibitória, e não precisa demonstrar dano nem culpa para impedir a continuidade.",
    presentesEsperados: ["inibitoria", "sem-dano"],
    notaEsperada: 0.6,
  },
  {
    questaoId: "autoral-clt71", tipo: "holdout-negacao",
    resposta:
      "A) Não há intervalo mínimo garantido para jornada de 8 horas, a empresa decide. B) Logo, nada é devido pelo período.",
    presentesEsperados: [],
    notaEsperada: 0,
  },
  {
    questaoId: "autoral-cf37", tipo: "holdout-regresso-so",
    resposta:
      "A) Paulo deve processar o motorista diretamente, não o órgão. B) Se o Estado pagar, tem regresso contra o agente que agiu com culpa.",
    presentesEsperados: ["regresso", "dolo-culpa-agente"],
    notaEsperada: 0.6,
  },
  {
    questaoId: "oab47-civil-peca", tipo: "holdout-so-danos",
    resposta:
      "Peço a condenação da fabricante ao pagamento de R$ 2.000,00 do conserto, R$ 24.000,00 pela desvalorização e lucros cessantes de R$ 30.000,00, totalizando R$ 56.000,00, com custas e honorários.",
    presentesEsperados: ["reparo", "desvalorizacao", "lucros", "pedidos"],
    notaEsperada: 2.0,
  },
  {
    questaoId: "autoral-lgpd42", tipo: "holdout-vazia",
    resposta: "Não sei.",
    presentesEsperados: [],
    notaEsperada: 0,
  },
];

export interface MedicaoCorrecao {
  casos: number;
  pontos: number;
  antes: { precisao: number; revocacao: number; f1: number; erroMedioNota: number };
  depois: { precisao: number; revocacao: number; f1: number; erroMedioNota: number };
}

function metricas(
  previsto: (caso: CasoAvaliacao) => { presentes: string[]; nota: number },
): MedicaoCorrecao["antes"] {
  let vp = 0, fp = 0, fn = 0, erro = 0;
  for (const caso of CASOS_AVALIACAO) {
    const questao = DISCURSIVAS.find((q) => q.id === caso.questaoId)!;
    const r = previsto(caso);
    const esperados = new Set(caso.presentesEsperados);
    const obtidos = new Set(r.presentes);
    for (const id of obtidos) (esperados.has(id) ? vp++ : fp++);
    for (const id of esperados) if (!obtidos.has(id)) fn++;
    erro += Math.abs(r.nota - caso.notaEsperada) / questao.valor;
  }
  const precisao = vp + fp ? vp / (vp + fp) : 1;
  const revocacao = vp + fn ? vp / (vp + fn) : 1;
  return {
    precisao: Math.round(precisao * 1000) / 1000,
    revocacao: Math.round(revocacao * 1000) / 1000,
    f1: Math.round((2 * precisao * revocacao) / (precisao + revocacao || 1) * 1000) / 1000,
    erroMedioNota: Math.round((erro / CASOS_AVALIACAO.length) * 1000) / 1000,
  };
}

export function medirCorrecaoDiscursiva(): MedicaoCorrecao {
  const questaoDe = (caso: CasoAvaliacao) =>
    DISCURSIVAS.find((q) => q.id === caso.questaoId)!;
  return {
    casos: CASOS_AVALIACAO.length,
    pontos: CASOS_AVALIACAO.reduce((s, c) => s + questaoDe(c).rubrica.length, 0),
    antes: metricas((caso) => corrigirDiscursivaBase(questaoDe(caso), caso.resposta)),
    depois: metricas((caso) => {
      const r = corrigirDiscursivaLocal(questaoDe(caso), caso.resposta);
      return {
        presentes: r.itens.filter((i) => i.estado === "presente").map((i) => i.id),
        nota: r.nota,
      };
    }),
  };
}
