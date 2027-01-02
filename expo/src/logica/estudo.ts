// Backend do estudo (etapa 3): revisão espaçada SM-2 lite, fila do
// dia, pontos fracos e correção de discursiva por rubrica local.
// Tudo no aparelho (AsyncStorage via tela), sem custo. Correção
// generativa da discursiva usa o mesmo ENDPOINT_IA da etapa 2.
import { normalizar } from "./busca.ts";

export interface CartaoRevisao {
  chave: string; // leiId:indice
  intervaloDias: number;
  facilidade: number; // 1.3..2.8
  repeticoes: number;
  venceEm: string; // yyyy-mm-dd
}

export function hojeISO(data = new Date()): string {
  return data.toISOString().slice(0, 10);
}

function somarDias(iso: string, dias: number): string {
  const d = new Date(`${iso}T12:00:00`);
  d.setDate(d.getDate() + dias);
  return hojeISO(d);
}

// qualidade: 0 errou/esqueceu, 1 lembrou com esforço, 2 lembrou fácil
export function revisarCartao(
  atual: CartaoRevisao | undefined,
  chave: string,
  qualidade: 0 | 1 | 2,
  hoje = hojeISO(),
): CartaoRevisao {
  const base: CartaoRevisao = atual ?? {
    chave, intervaloDias: 0, facilidade: 2.5, repeticoes: 0, venceEm: hoje,
  };
  if (qualidade === 0) {
    return { ...base, repeticoes: 0, intervaloDias: 1, facilidade: Math.max(1.3, base.facilidade - 0.2), venceEm: somarDias(hoje, 1) };
  }
  const repeticoes = base.repeticoes + 1;
  const facilidade = Math.min(2.8, Math.max(1.3, base.facilidade + (qualidade === 2 ? 0.1 : -0.05)));
  const intervaloDias =
    repeticoes === 1 ? 1 : repeticoes === 2 ? 3 : Math.round(base.intervaloDias * facilidade);
  return { chave, intervaloDias, facilidade, repeticoes, venceEm: somarDias(hoje, intervaloDias) };
}

export function vencidos(cartoes: CartaoRevisao[], hoje = hojeISO()): CartaoRevisao[] {
  return cartoes.filter((c) => c.venceEm <= hoje).sort((a, b) => a.venceEm.localeCompare(b.venceEm));
}

export interface RespostaHistorico {
  questaoId: string;
  area: string;
  ref: string;
  acertou: boolean;
  quando: string;
  // Campos da 0.8.0 (quiz adaptativo), opcionais para o histórico
  // antigo continuar válido: assunto = id de ASSUNTOS (adaptativo.ts)
  // ou assunto próprio; banca/tipo = ids de BancaId/TipoQuestao.
  assunto?: string;
  banca?: string;
  tipo?: string;
}

export function pontosFracos(historico: RespostaHistorico[]) {
  const porArea = new Map<string, { area: string; erros: number; total: number }>();
  const porRef = new Map<string, { ref: string; area: string; erros: number; total: number }>();
  for (const r of historico) {
    const a = porArea.get(r.area) ?? { area: r.area, erros: 0, total: 0 };
    a.total += 1; if (!r.acertou) a.erros += 1;
    porArea.set(r.area, a);
    const q = porRef.get(r.ref) ?? { ref: r.ref, area: r.area, erros: 0, total: 0 };
    q.total += 1; if (!r.acertou) q.erros += 1;
    porRef.set(r.ref, q);
  }
  return {
    areas: [...porArea.values()].filter((a) => a.erros > 0).sort((x, y) => y.erros - x.erros),
    artigos: [...porRef.values()].filter((a) => a.erros > 0).sort((x, y) => y.erros - x.erros),
  };
}

// Simulado: 10 questões girando pelo banco conforme o dia, sem repetir.
export function questoesDoSimulado<T>(banco: T[], dia = hojeISO(), quantas = 10): T[] {
  if (banco.length <= quantas) return [...banco];
  const semente = [...dia].reduce((s, c) => s + c.charCodeAt(0), 0);
  const copia = [...banco];
  for (let i = copia.length - 1; i > 0; i -= 1) {
    const j = (semente * (i + 7)) % (i + 1);
    [copia[i], copia[j]] = [copia[j], copia[i]];
  }
  return copia.slice(0, quantas);
}

// Encerramento do simulado (M16, fila refs-lexia): tela final de
// conquista com resumo REAL — placar, tempo, ritmo, resultado por
// área e próximo passo concreto (rever o artigo do primeiro erro).
// Princípio do encerramento com resumo (Pico-Fim); visual e texto
// próprios, nenhum dado inventado: só respostas e cronômetro reais.
export interface ResumoSimulado {
  acertos: number;
  total: number;
  erros: number;
  pct: number; // 0..100
  tempo: string; // mm:ss
  segundosPorQuestao: number;
  porArea: { area: string; acertos: number; total: number }[];
  // Primeiro erro, para o botão "rever artigo"; null se gabaritou.
  rever: { ref: string; leiId: string; numero: string; area: string } | null;
}

export function resumoSimulado(
  questoes: { area: string; ref: string; leiId: string; numero: string }[],
  respostas: boolean[],
  segundos: number,
): ResumoSimulado {
  const total = questoes.length;
  const acertos = respostas.slice(0, total).filter(Boolean).length;
  const seg = Math.max(0, Math.floor(segundos));
  const areas = new Map<string, { area: string; acertos: number; total: number }>();
  questoes.forEach((q, i) => {
    const a = areas.get(q.area) ?? { area: q.area, acertos: 0, total: 0 };
    a.total += 1;
    if (respostas[i]) a.acertos += 1;
    areas.set(q.area, a);
  });
  // Área com mais erro primeiro (é onde o próximo passo mira);
  // empate: mais questões, depois ordem alfabética estável.
  const porArea = [...areas.values()].sort((x, y) =>
    (y.total - y.acertos) - (x.total - x.acertos) ||
    y.total - x.total ||
    x.area.localeCompare(y.area));
  const iErro = questoes.findIndex((_, i) => !respostas[i]);
  return {
    acertos,
    total,
    erros: total - acertos,
    pct: total ? Math.round((acertos / total) * 100) : 0,
    tempo: `${String(Math.floor(seg / 60)).padStart(2, "0")}:${String(seg % 60).padStart(2, "0")}`,
    segundosPorQuestao: total ? Math.round(seg / total) : 0,
    porArea,
    rever: iErro >= 0
      ? { ref: questoes[iErro].ref, leiId: questoes[iErro].leiId, numero: questoes[iErro].numero, area: questoes[iErro].area }
      : null,
  };
}

export interface TemaDiscursiva {
  id: string;
  enunciado: string;
  ref: string;
  leiId: string;
  numero: string;
  pontosRubrica: { rotulo: string; termos: string[] }[];
}

export const TEMAS_DISCURSIVA: TemaDiscursiva[] = [
  {
    id: "arrependimento",
    enunciado: "Consumidora comprou produto pela internet e, 5 dias após o recebimento, quer devolver sem defeito. A loja recusou. Discorra sobre o direito dela, com fundamento legal.",
    ref: "CDC · Art. 49", leiId: "cdc", numero: "49",
    pontosRubrica: [
      { rotulo: "Direito de arrependimento/desistência", termos: ["arrependimento", "desistir", "desistencia"] },
      { rotulo: "Prazo de 7 dias", termos: ["7 dias", "sete dias"] },
      { rotulo: "Fora do estabelecimento comercial", termos: ["fora do estabelecimento", "internet", "online", "telefone", "domicilio"] },
      { rotulo: "Sem justificativa e com devolução dos valores", termos: ["sem justificativa", "sem motivo", "devolucao dos valores", "reembolso", "restituicao"] },
      { rotulo: "Fundamento no art. 49 do CDC", termos: ["art. 49", "artigo 49", "49 do cdc", "codigo de defesa do consumidor"] },
    ],
  },
  {
    id: "responsabilidade",
    enunciado: "Empresa de transporte danificou a bagagem de passageiro sem culpa do motorista. Discorra sobre a responsabilidade do fornecedor de serviços.",
    ref: "CDC · Art. 14", leiId: "cdc", numero: "14",
    pontosRubrica: [
      { rotulo: "Responsabilidade objetiva", termos: ["objetiva", "independentemente de culpa", "sem culpa"] },
      { rotulo: "Defeito na prestação do serviço", termos: ["defeito", "falha na prestacao", "ma prestacao"] },
      { rotulo: "Dano e nexo causal", termos: ["dano", "nexo"] },
      { rotulo: "Excludentes (culpa exclusiva etc.)", termos: ["culpa exclusiva", "excludente", "caso fortuito"] },
      { rotulo: "Fundamento no art. 14 do CDC", termos: ["art. 14", "artigo 14", "codigo de defesa do consumidor"] },
    ],
  },
];

export function corrigirDiscursiva(tema: TemaDiscursiva, resposta: string) {
  const texto = normalizar(resposta);
  const palavras = texto.split(/\s+/).filter(Boolean).length;
  const itens = tema.pontosRubrica.map((p) => ({
    rotulo: p.rotulo,
    presente: p.termos.some((t) => texto.includes(normalizar(t))),
  }));
  const pontosConteudo = itens.filter((i) => i.presente).length;
  const estrutura = palavras >= 80 ? 2 : palavras >= 40 ? 1 : 0;
  const nota = Math.min(10, pontosConteudo * 1.6 + estrutura);
  return { itens, palavras, nota: Math.round(nota * 10) / 10 };
}

// Alternativas embaralhadas (qualidade 0.4.0): o banco autoral tinha
// viés de gabarito (A/B concentrados). A ordem exibida gira por
// questão+dia de forma determinística, a certa acompanha o texto e a
// distribuição das letras fica equilibrada ao longo dos dias.
export function embaralharAlternativas<T extends { alts: string[]; certa: number }>(
  questao: T,
  semente: string,
): { alts: string[]; certa: number } {
  let h = 2166136261;
  for (const c of semente) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); }
  const ordem = questao.alts.map((_, i) => i);
  for (let i = ordem.length - 1; i > 0; i -= 1) {
    h = Math.imul(h ^ (h >>> 13), 16777619);
    const j = Math.abs(h) % (i + 1);
    [ordem[i], ordem[j]] = [ordem[j], ordem[i]];
  }
  return {
    alts: ordem.map((i) => questao.alts[i]),
    certa: ordem.indexOf(questao.certa),
  };
}
