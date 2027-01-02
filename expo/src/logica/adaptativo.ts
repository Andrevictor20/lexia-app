// Quiz adaptativo e estatísticas (0.8.0): objetivo, assuntos marcados,
// banca/tipo de referência, sessão focada no ponto fraco medido e
// números só do histórico real. Funções puras e determinísticas
// (sem Math.random): a mesma entrada gera a mesma sessão, e a
// explicação diz o porquê. Questão do banco é sempre AUTORAL —
// "no estilo da banca" nunca vira "questão da banca".
import { hojeISO, vencidos } from "./estudo.ts";
import type { CartaoRevisao, RespostaHistorico } from "./estudo.ts";

export type ObjetivoId = "oab1" | "oab2" | "concurso" | "prova" | "outro";
export type BancaId = "cebraspe" | "fgv" | "fcc" | "vunesp" | "outra";
export type TipoQuestao = "multipla" | "certo-errado" | "discursiva";

export interface ConfigEstudo {
  objetivo: ObjetivoId;
  assuntos: string[];
  assuntosProprios: string[];
  banca: BancaId;
  tipo: TipoQuestao;
  diagnosticoFeito: boolean;
}

export const CONFIG_PADRAO: ConfigEstudo = {
  objetivo: "oab1",
  assuntos: [],
  assuntosProprios: [],
  banca: "cebraspe",
  tipo: "multipla",
  diagnosticoFeito: false,
};

export const OBJETIVOS: {
  id: ObjetivoId;
  rotulo: string;
  descricao: string;
  assuntosSugeridos: string[];
}[] = [
  {
    id: "oab1",
    rotulo: "OAB · 1ª fase",
    descricao: "Questões objetivas das matérias clássicas do Exame de Ordem.",
    assuntosSugeridos: [
      "constitucional", "civil", "penal", "processo-civil", "processo-penal",
      "trabalho", "consumidor", "tributario", "administrativo",
    ],
  },
  {
    id: "oab2",
    rotulo: "OAB · 2ª fase",
    descricao: "Peça prático-profissional e questões discursivas da área escolhida.",
    assuntosSugeridos: [
      "civil", "penal", "trabalho", "constitucional",
      "processo-civil", "processo-penal", "tributario", "administrativo",
    ],
  },
  {
    id: "concurso",
    rotulo: "Concurso",
    descricao: "Você marca os assuntos do edital e a banca de referência.",
    assuntosSugeridos: [
      "constitucional", "administrativo", "civil", "penal",
      "processo-civil", "processo-penal", "trabalho", "tributario", "previdenciario",
    ],
  },
  {
    id: "prova",
    rotulo: "Prova da faculdade",
    descricao: "Você marca as matérias da sua prova; nada vem pré-marcado.",
    assuntosSugeridos: [],
  },
  {
    id: "outro",
    rotulo: "Outro objetivo",
    descricao: "Estudo livre: marque os assuntos que quiser treinar.",
    assuntosSugeridos: [],
  },
];

export const BANCAS: { id: BancaId; rotulo: string; estilo: string }[] = [
  {
    id: "cebraspe",
    rotulo: "Cebraspe",
    estilo: "Costuma cobrar itens de certo ou errado, um a um; em muitos editais, um erro anula um acerto.",
  },
  {
    id: "fgv",
    rotulo: "FGV",
    estilo: "Costuma cobrar múltipla escolha com enunciados longos e situações práticas (é a banca do Exame da OAB).",
  },
  {
    id: "fcc",
    rotulo: "FCC",
    estilo: "Costuma cobrar múltipla escolha mais direta, colada na letra da lei e na jurisprudência.",
  },
  {
    id: "vunesp",
    rotulo: "Vunesp",
    estilo: "Costuma cobrar múltipla escolha com enunciados objetivos e foco na literalidade da lei.",
  },
  {
    id: "outra",
    rotulo: "Outra banca",
    estilo: "O formato varia conforme o edital; confira o edital da sua prova.",
  },
];

export const TIPOS_QUESTAO: { id: TipoQuestao; rotulo: string }[] = [
  { id: "multipla", rotulo: "Múltipla escolha" },
  { id: "certo-errado", rotulo: "Certo ou errado" },
  { id: "discursiva", rotulo: "Discursiva" },
];

export interface AssuntoDireito {
  id: string;
  rotulo: string;
  areasBanco: string[];
}

// areasBanco liga o assunto à `area` das questões autorais
// (src/dados/questoes.ts). Administrativo e Previdenciário ainda não
// têm questão autoral: areasBanco vazio e a sessão diz isso, sem
// inventar questão. Processo Civil e Penal dividem a área "Processo"
// do banco (há CPC e CPP nela), então marcar um dos dois traz as
// questões de processo que existirem.
export const ASSUNTOS: AssuntoDireito[] = [
  { id: "constitucional", rotulo: "Direito Constitucional", areasBanco: ["Constitucional"] },
  { id: "civil", rotulo: "Direito Civil", areasBanco: ["Civil"] },
  { id: "penal", rotulo: "Direito Penal", areasBanco: ["Penal"] },
  { id: "processo-civil", rotulo: "Direito Processual Civil", areasBanco: ["Processo"] },
  { id: "processo-penal", rotulo: "Direito Processual Penal", areasBanco: ["Processo"] },
  { id: "trabalho", rotulo: "Direito do Trabalho", areasBanco: ["Trabalho"] },
  { id: "consumidor", rotulo: "Direito do Consumidor", areasBanco: ["Consumidor"] },
  { id: "tributario", rotulo: "Direito Tributário", areasBanco: ["Tributário"] },
  { id: "administrativo", rotulo: "Direito Administrativo", areasBanco: ["Administrativo"] },
  { id: "empresarial", rotulo: "Direito Empresarial", areasBanco: ["Empresarial"] },
  { id: "previdenciario", rotulo: "Direito Previdenciário", areasBanco: ["Previdenciário"] },
  { id: "infancia", rotulo: "Direito da Criança e do Adolescente", areasBanco: ["Infância"] },
  { id: "social", rotulo: "Direitos Sociais e Proteção à Mulher", areasBanco: ["Social"] },
];

function assuntoPorId(id: string): AssuntoDireito | undefined {
  return ASSUNTOS.find((a) => a.id === id);
}

function rotuloAssunto(id: string): string {
  return assuntoPorId(id)?.rotulo ?? id;
}

// Assunto principal de uma área do banco. "Processo" mistura CPC e
// CPP, então é ambíguo e retorna null (quem registra a resposta pode
// gravar o assunto exato em RespostaHistorico.assunto). Área
// desconhecida também retorna null.
export function assuntoDaQuestao(area: string): string | null {
  const candidatos = ASSUNTOS.filter((a) => a.areasBanco.includes(area));
  return candidatos.length === 1 ? candidatos[0].id : null;
}

// Assuntos vazios = sem filtro. Assunto sem areasBanco (ou id
// desconhecido) não casa questão nenhuma — honesto, sem substituto.
export function filtrarPorAssuntos<T extends { area: string }>(
  questoes: T[],
  assuntos: string[],
): T[] {
  if (assuntos.length === 0) return [...questoes];
  const areas = new Set<string>();
  for (const id of assuntos) {
    for (const area of assuntoPorId(id)?.areasBanco ?? []) areas.add(area);
  }
  return questoes.filter((q) => areas.has(q.area));
}

// Rotulagem honesta por questão: real diz a fonte oficial; autoral
// é no máximo "no estilo" da banca de referência.
export function rotuloOrigemQuestao(
  questao: { origem?: string; fonte?: string },
  banca: BancaId,
  tipo: TipoQuestao,
): string {
  if (questao.origem === "real")
    return `Questão real · ${questao.fonte ?? "prova oficial pública"} · gabarito definitivo`;
  return rotuloHonestoBanca(banca, tipo);
}

// Nunca afirma questão oficial/real da banca para questão autoral.
export function rotuloHonestoBanca(banca: BancaId, tipo: TipoQuestao): string {
  if (banca === "outra") {
    return tipo === "discursiva"
      ? "Tema discursivo autoral da Lexia — não é questão real de banca nenhuma."
      : "Questão autoral da Lexia — não é questão real de banca nenhuma.";
  }
  const rotulo = BANCAS.find((b) => b.id === banca)?.rotulo ?? banca;
  return tipo === "discursiva"
    ? `Tema discursivo autoral no estilo da banca ${rotulo} — não é questão real da banca.`
    : `Questão autoral no estilo da banca ${rotulo} — não é questão real da banca.`;
}

// Hash determinístico (FNV-1a) para desempates e sorteios estáveis.
function hash(semente: string): number {
  let h = 2166136261;
  for (const c of semente) {
    h ^= c.charCodeAt(0);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

// Transforma a múltipla escolha em item certo/errado: pela semente,
// metade das vezes a afirmação é a alternativa certa (correta=true),
// metade é uma das erradas (correta=false, escolhida pela semente).
// A afirmação é a própria alternativa — nas questões do banco ela já
// é frase completa — sem costurar enunciado e quebrar a gramática.
export function paraCertoErrado<
  T extends { q: string; alts: string[]; certa: number; porque: string },
>(
  questao: T,
  semente: string,
): { afirmacao: string; correta: boolean; explicacao: string } {
  const h = hash(semente);
  const erradas = questao.alts
    .map((_, i) => i)
    .filter((i) => i !== questao.certa);
  if (erradas.length === 0 || h % 2 === 0) {
    return {
      afirmacao: questao.alts[questao.certa] ?? "",
      correta: true,
      explicacao: questao.porque,
    };
  }
  const escolhida = erradas[(h >>> 1) % erradas.length];
  return {
    afirmacao: questao.alts[escolhida],
    correta: false,
    explicacao: questao.porque,
  };
}

// Dificuldade pelo desempenho recente: sobe com acerto consistente,
// desce quando a taxa recente cai. Histórico curto fica no nível 1.
export function nivelAtual(historico: RespostaHistorico[]): 1 | 2 | 3 {
  const total = historico.length;
  if (total < 5) return 1;
  const recentes = historico.slice(-10);
  const taxaRecente =
    recentes.filter((r) => r.acertou).length / recentes.length;
  if (total >= 10 && taxaRecente >= 0.8) return 3;
  if (taxaRecente >= 0.55) return 2;
  return 1;
}

export interface SessaoAdaptativa<T> {
  questoes: T[];
  explicacao: string;
  focoAssunto: string | null;
  nivel: 1 | 2 | 3;
}

interface MedidaArea {
  erros: number;
  total: number;
}

function medirPorArea(historico: RespostaHistorico[]): Map<string, MedidaArea> {
  const porArea = new Map<string, MedidaArea>();
  for (const r of historico) {
    const m = porArea.get(r.area) ?? { erros: 0, total: 0 };
    m.total += 1;
    if (!r.acertou) m.erros += 1;
    porArea.set(r.area, m);
  }
  return porArea;
}

// Sessão do dia: filtra pelos assuntos marcados, prioriza a área com
// mais erros medidos (ponto fraco), depois questões nunca/menos
// respondidas; desempate determinístico por id+hoje, para a sessão
// girar entre dias sem aleatoriedade. A explicação nomeia o motivo.
export function montarSessao<T extends { id: string; area: string; ref: string }>(
  args: {
    questoes: T[];
    historico: RespostaHistorico[];
    config: ConfigEstudo;
    quantas?: number;
    hoje?: string;
  },
): SessaoAdaptativa<T> {
  const { historico, config } = args;
  const hoje = args.hoje ?? hojeISO();
  const quantas = args.quantas ?? 5;
  const nivel = nivelAtual(historico);

  if (quantas <= 0) {
    return {
      questoes: [],
      explicacao: "Sessão sem questões pedidas.",
      focoAssunto: null,
      nivel,
    };
  }

  const filtradas = filtrarPorAssuntos(args.questoes, config.assuntos);
  if (filtradas.length === 0) {
    const marcados = config.assuntos.map(rotuloAssunto).join(", ");
    return {
      questoes: [],
      explicacao: marcados
        ? `Você marcou ${marcados}, mas ainda não há questão desse assunto no banco da Lexia — sessão vazia por enquanto, sem inventar questão. Marque outro assunto para treinar hoje.`
        : "Ainda não há questão autoral no banco da Lexia para montar a sessão.",
      focoAssunto: null,
      nivel,
    };
  }

  const medida = medirPorArea(historico);
  const vezesRespondida = new Map<string, number>();
  for (const r of historico) {
    vezesRespondida.set(r.questaoId, (vezesRespondida.get(r.questaoId) ?? 0) + 1);
  }

  const ordenadas = [...filtradas].sort((a, b) => {
    const ma = medida.get(a.area) ?? { erros: 0, total: 0 };
    const mb = medida.get(b.area) ?? { erros: 0, total: 0 };
    if (mb.erros !== ma.erros) return mb.erros - ma.erros;
    const taxaA = ma.total > 0 ? ma.erros / ma.total : 0;
    const taxaB = mb.total > 0 ? mb.erros / mb.total : 0;
    if (taxaB !== taxaA) return taxaB - taxaA;
    const va = vezesRespondida.get(a.id) ?? 0;
    const vb = vezesRespondida.get(b.id) ?? 0;
    if (va !== vb) return va - vb;
    const ha = hash(`${a.id}:${hoje}`);
    const hb = hash(`${b.id}:${hoje}`);
    if (ha !== hb) return ha - hb;
    return a.id.localeCompare(b.id);
  });

  const escolhidas = ordenadas.slice(0, quantas);
  const foco = escolhidas[0];
  // Área ambígua ("Processo"): o foco é o assunto de processo que a
  // pessoa marcou, se marcou algum; senão fica null e a explicação
  // nomeia a área.
  const focoAssunto =
    assuntoDaQuestao(foco.area) ??
    config.assuntos.find((id) =>
      assuntoPorId(id)?.areasBanco.includes(foco.area),
    ) ??
    null;
  const rotuloFoco = focoAssunto ? rotuloAssunto(focoAssunto) : foco.area;
  const medidaFoco = medida.get(foco.area) ?? { erros: 0, total: 0 };
  const nosAssuntos =
    config.assuntos.length > 0 &&
    (focoAssunto !== null
      ? config.assuntos.includes(focoAssunto)
      : config.assuntos.some((id) =>
          assuntoPorId(id)?.areasBanco.includes(foco.area),
        ));

  let explicacao: string;
  if (historico.length === 0) {
    explicacao = config.diagnosticoFeito
      ? `Começo por ${rotuloFoco}: sessão inicial para medir onde você está${nosAssuntos ? ", dentro dos assuntos que você marcou" : ""}.`
      : `Diagnóstico: sessão inicial em ${rotuloFoco} para a Lexia medir seu ponto de partida${nosAssuntos ? ", dentro dos assuntos que você marcou" : ""} — depois ela foca onde você mais errar.`;
  } else if (medidaFoco.erros > 0) {
    explicacao =
      config.assuntos.length > 0
        ? `Hoje: ${rotuloFoco} porque, nos assuntos que você marcou, é onde você mais erra (${medidaFoco.erros} de ${medidaFoco.total}).`
        : `Hoje: ${rotuloFoco} porque é onde você mais erra (${medidaFoco.erros} de ${medidaFoco.total}).`;
  } else if ((vezesRespondida.get(foco.id) ?? 0) === 0) {
    explicacao = `Hoje: ${rotuloFoco} para avançar em questões que você ainda não respondeu${nosAssuntos ? ", dentro dos assuntos que você marcou" : ""}.`;
  } else {
    explicacao = `Hoje: ${rotuloFoco} para revisar e manter o ritmo — você vem acertando o que já respondeu.`;
  }
  explicacao += ` Dificuldade no nível ${nivel} de 3, pelo seu desempenho recente.`;

  return { questoes: escolhidas, explicacao, focoAssunto, nivel };
}

// Plano do dia em passos curtos, só com o que existe de verdade:
// revisão vencida, sessão focada, discursiva quando o objetivo/tipo
// pede e assuntos próprios para ler na lei. Sem data de prova
// inventada.
export function planoDoDia(args: {
  historico: RespostaHistorico[];
  config: ConfigEstudo;
  revisoesVencidas: number;
}): { titulo: string; explicacao: string; passos: string[] } {
  const { historico, config, revisoesVencidas } = args;
  const objetivo = OBJETIVOS.find((o) => o.id === config.objetivo);
  const rotuloObjetivo = objetivo?.rotulo ?? "Estudo";
  const passos: string[] = [];

  if (revisoesVencidas > 0) {
    passos.push(
      revisoesVencidas === 1
        ? "Revisar 1 cartão vencido da revisão espaçada."
        : `Revisar ${revisoesVencidas} cartões vencidos da revisão espaçada.`,
    );
  }

  // Ponto fraco dentro dos assuntos marcados (se houver marcação).
  const areasMarcadas = new Set<string>();
  for (const id of config.assuntos) {
    for (const area of assuntoPorId(id)?.areasBanco ?? []) areasMarcadas.add(area);
  }
  const medida = medirPorArea(historico);
  let areaFraca: string | null = null;
  let pior: MedidaArea = { erros: 0, total: 0 };
  for (const [area, m] of medida) {
    if (areasMarcadas.size > 0 && !areasMarcadas.has(area)) continue;
    if (
      m.erros > pior.erros ||
      (m.erros === pior.erros && m.erros > 0 && m.total > pior.total)
    ) {
      areaFraca = area;
      pior = m;
    }
  }

  const semQuestao = config.assuntos.filter(
    (id) => (assuntoPorId(id)?.areasBanco.length ?? 0) === 0,
  );

  if (historico.length === 0 && !config.diagnosticoFeito) {
    passos.push(
      "Fazer a sessão de diagnóstico (5 questões) para a Lexia medir seu ponto de partida.",
    );
  } else if (areaFraca !== null && pior.erros > 0) {
    const assuntoFraco =
      assuntoDaQuestao(areaFraca) ??
      config.assuntos.find((id) =>
        assuntoPorId(id)?.areasBanco.includes(areaFraca as string),
      );
    const rotulo = assuntoFraco ? rotuloAssunto(assuntoFraco) : areaFraca;
    passos.push(
      `Sessão de 5 questões focada em ${rotulo}, onde você mais erra (${pior.erros} de ${pior.total}).`,
    );
  } else if (config.assuntos.length > 0 && areasMarcadas.size === 0) {
    passos.push(
      `Marcar um assunto com questão no banco para treinar hoje — ${semQuestao.map(rotuloAssunto).join(", ")} ainda não tem questão na Lexia.`,
    );
  } else {
    passos.push(
      config.assuntos.length > 0
        ? "Sessão de 5 questões dos assuntos que você marcou, começando pelas que você ainda não respondeu."
        : "Sessão de 5 questões para avançar no banco, começando pelas que você ainda não respondeu.",
    );
  }

  if (config.tipo === "discursiva" || config.objetivo === "oab2") {
    passos.push(
      config.objetivo === "oab2"
        ? "Treinar uma questão discursiva com correção por rubrica, no caminho da peça da 2ª fase."
        : "Treinar uma questão discursiva com correção por rubrica.",
    );
  }

  if (config.assuntosProprios.length > 0) {
    passos.push(
      `Ler na lei os seus assuntos próprios: ${config.assuntosProprios.join(", ")}.`,
    );
  }

  const explicacao =
    historico.length === 0
      ? `Plano para ${rotuloObjetivo}: primeiro medir onde você está, sem inventar desempenho.`
      : areaFraca !== null && pior.erros > 0
        ? `Plano para ${rotuloObjetivo}, montado do seu histórico real: o foco vai para onde você mais erra.`
        : `Plano para ${rotuloObjetivo}, montado do seu histórico real: avançar sem repetir o que você já domina.`;

  return { titulo: `Plano de hoje · ${rotuloObjetivo}`, explicacao, passos };
}

export interface Estatisticas {
  vazio: boolean;
  total: number;
  acertos: number;
  taxa: number;
  porAssunto: {
    assunto: string;
    rotulo: string;
    total: number;
    acertos: number;
    taxa: number;
  }[];
  porArea: { area: string; total: number; acertos: number; taxa: number }[];
  porBanca: { banca: string; total: number; acertos: number; taxa: number }[];
  porTipo: { tipo: string; total: number; acertos: number; taxa: number }[];
  porDia: { dia: string; total: number; acertos: number }[];
  sequenciaDias: number;
  revisoesVencidas: number;
}

function somarDiasISO(iso: string, dias: number): string {
  const [ano, mes, dia] = iso.split("-").map(Number);
  const d = new Date(Date.UTC(ano, mes - 1, dia + dias));
  return d.toISOString().slice(0, 10);
}

function agrupar(
  historico: RespostaHistorico[],
  chaveDe: (r: RespostaHistorico) => string | null,
): { chave: string; total: number; acertos: number; taxa: number }[] {
  const grupos = new Map<string, { total: number; acertos: number }>();
  for (const r of historico) {
    const chave = chaveDe(r);
    if (chave === null || chave === "") continue;
    const g = grupos.get(chave) ?? { total: 0, acertos: 0 };
    g.total += 1;
    if (r.acertou) g.acertos += 1;
    grupos.set(chave, g);
  }
  return [...grupos.entries()]
    .map(([chave, g]) => ({
      chave,
      total: g.total,
      acertos: g.acertos,
      taxa: g.total > 0 ? g.acertos / g.total : 0,
    }))
    .sort((a, b) => b.total - a.total || a.chave.localeCompare(b.chave));
}

// Estatísticas só do histórico real. Banca/tipo só entram de
// registros que têm o campo — histórico antigo não ganha banca
// inventada. porDia traz os últimos 7 dias corridos, com zeros.
export function estatisticas(
  historico: RespostaHistorico[],
  cartoes: CartaoRevisao[],
  hoje: string = hojeISO(),
): Estatisticas {
  const total = historico.length;
  const acertos = historico.filter((r) => r.acertou).length;

  const porAssunto = agrupar(
    historico,
    (r) => r.assunto ?? assuntoDaQuestao(r.area) ?? r.area,
  ).map((g) => ({
    assunto: g.chave,
    rotulo: rotuloAssunto(g.chave),
    total: g.total,
    acertos: g.acertos,
    taxa: g.taxa,
  }));
  const porArea = agrupar(historico, (r) => r.area).map((g) => ({
    area: g.chave,
    total: g.total,
    acertos: g.acertos,
    taxa: g.taxa,
  }));
  const porBanca = agrupar(historico, (r) => r.banca ?? null).map((g) => ({
    banca: g.chave,
    total: g.total,
    acertos: g.acertos,
    taxa: g.taxa,
  }));
  const porTipo = agrupar(historico, (r) => r.tipo ?? null).map((g) => ({
    tipo: g.chave,
    total: g.total,
    acertos: g.acertos,
    taxa: g.taxa,
  }));

  const diaDe = (r: RespostaHistorico) => r.quando.slice(0, 10);
  const porDia: Estatisticas["porDia"] = [];
  for (let i = 6; i >= 0; i -= 1) {
    const dia = somarDiasISO(hoje, -i);
    const doDia = historico.filter((r) => diaDe(r) === dia);
    porDia.push({
      dia,
      total: doDia.length,
      acertos: doDia.filter((r) => r.acertou).length,
    });
  }

  // Sequência: dias consecutivos com resposta terminando hoje — ou
  // ontem, para não quebrar antes de a pessoa responder hoje.
  const diasComResposta = new Set(historico.map(diaDe));
  let sequenciaDias = 0;
  let cursor = diasComResposta.has(hoje) ? hoje : somarDiasISO(hoje, -1);
  while (diasComResposta.has(cursor)) {
    sequenciaDias += 1;
    cursor = somarDiasISO(cursor, -1);
  }

  return {
    vazio: total === 0,
    total,
    acertos,
    taxa: total > 0 ? acertos / total : 0,
    porAssunto,
    porArea,
    porBanca,
    porTipo,
    porDia,
    sequenciaDias,
    revisoesVencidas: vencidos(cartoes, hoje).length,
  };
}

// Parse defensivo do que veio do AsyncStorage: qualquer lixo vira o
// padrão, ids inválidos são filtrados e assuntos próprios são
// strings não vazias (no máximo 20, até 80 caracteres cada).
export function validarConfig(bruto: unknown): ConfigEstudo {
  const padrao = (): ConfigEstudo => ({
    ...CONFIG_PADRAO,
    assuntos: [...CONFIG_PADRAO.assuntos],
    assuntosProprios: [...CONFIG_PADRAO.assuntosProprios],
  });
  if (typeof bruto !== "object" || bruto === null || Array.isArray(bruto)) {
    return padrao();
  }
  const obj = bruto as Record<string, unknown>;

  const objetivo = OBJETIVOS.some((o) => o.id === obj.objetivo)
    ? (obj.objetivo as ObjetivoId)
    : CONFIG_PADRAO.objetivo;
  const banca = BANCAS.some((b) => b.id === obj.banca)
    ? (obj.banca as BancaId)
    : CONFIG_PADRAO.banca;
  const tipo = TIPOS_QUESTAO.some((t) => t.id === obj.tipo)
    ? (obj.tipo as TipoQuestao)
    : CONFIG_PADRAO.tipo;

  const assuntos: string[] = [];
  if (Array.isArray(obj.assuntos)) {
    for (const item of obj.assuntos) {
      if (
        typeof item === "string" &&
        assuntoPorId(item) &&
        !assuntos.includes(item)
      ) {
        assuntos.push(item);
      }
    }
  }

  const assuntosProprios: string[] = [];
  if (Array.isArray(obj.assuntosProprios)) {
    for (const item of obj.assuntosProprios) {
      if (typeof item !== "string") continue;
      const limpo = item.trim().slice(0, 80);
      if (limpo && !assuntosProprios.includes(limpo)) {
        assuntosProprios.push(limpo);
      }
      if (assuntosProprios.length >= 20) break;
    }
  }

  return {
    objetivo,
    assuntos,
    assuntosProprios,
    banca,
    tipo,
    diagnosticoFeito: obj.diagnosticoFeito === true,
  };
}
