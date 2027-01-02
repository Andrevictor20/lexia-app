// Correção de discursiva (2027-01-02): rubrica por questão com
// pontos nomeados, correção local no aparelho, correção externa
// opcional com consentimento citando artigo do pacote, histórico
// e revisão espaçada.
//
// LIMITE, nomeado aqui e na tela: a correção automática NÃO é a
// banca. A local confere presença dos pontos da rubrica por
// termos/teses — não julga qualidade da argumentação, coesão,
// português nem tese equivalente com palavras fora da rubrica, e
// pode ser enganada por texto que repete os termos sem raciocinar
// (há trava contra lista de termos, não é infalível). A externa
// (IA generativa) lê o texto, mas também erra e só é aceita se
// citar artigo do pacote enviado; a nota é estimativa de estudo,
// nunca nota oficial da FGV/OAB.
import type { PontoRubrica, QuestaoDiscursiva } from "../dados/discursivas.ts";
import { normalizar } from "./busca.ts";
import {
  ENDPOINT_IA, redigirSegredos, verificarRespostaExterna,
  type FonteIA,
} from "./ia.ts";

export const LIMITE_CORRECAO_AUTOMATICA =
  "Correção automática não é a banca: ela confere os pontos da rubrica e o fundamento citado, mas não julga argumentação, coesão nem português, e pode errar para mais ou para menos. A nota é estimativa de estudo, não nota oficial.";

// --- Editor: contagem ----------------------------------------------
// Linha estimada do caderno de respostas: ~80 caracteres por linha
// pautada. É estimativa nomeada na tela, não a folha oficial.
export const CARACTERES_POR_LINHA = 80;

export interface ContagemTexto {
  caracteres: number;
  palavras: number;
  linhasEscritas: number;
  linhasEstimadas: number;
}

export function contarTexto(texto: string): ContagemTexto {
  const limpo = texto ?? "";
  const linhas = limpo.length ? limpo.split("\n") : [];
  return {
    caracteres: limpo.length,
    palavras: limpo.split(/\s+/).filter(Boolean).length,
    linhasEscritas: linhas.length,
    linhasEstimadas: linhas.reduce(
      (soma, linha) => soma + Math.max(1, Math.ceil(linha.length / CARACTERES_POR_LINHA)),
      0,
    ),
  };
}

// --- Correção local por rubrica -------------------------------------

export interface ItemCorrigido {
  id: string;
  rotulo: string;
  valor: number;
  obtido: number;
  estado: "presente" | "parcial" | "faltante";
  fundamento?: { leiId: string; numero: string; rotulo: string };
  citouFundamento: boolean;
}

export interface CorrecaoDiscursiva {
  nota: number;
  valor: number;
  itens: ItemCorrigido[];
  presentes: string[];
  faltantes: string[];
  contagem: ContagemTexto;
  listaDeTermos: boolean;
  modo: "local";
}

const NEGADORES = new Set(["nao", "nunca", "jamais", "nem", "sem"]);

// Ocorrência negada ("não houve novação") não conta como tese.
// Negador que faz parte do próprio termo ("não impede", "não é
// válida") é a tese, não negação dela.
function ocorrenciaValida(textoNorm: string, termoNorm: string): boolean {
  let de = 0;
  for (;;) {
    const pos = textoNorm.indexOf(termoNorm, de);
    if (pos < 0) return false;
    // Só a oração corrente e as 2 palavras anteriores: "Não: o
    // direito é indisponível" não nega "indisponível".
    const antes = textoNorm.slice(Math.max(0, pos - 40), pos).split(/[.!?;:]/).pop() ?? "";
    const palavrasAntes = antes.split(/[^a-z0-9]+/).filter(Boolean).slice(-2);
    const termoComecaNegado = NEGADORES.has(termoNorm.split(" ")[0]);
    if (termoComecaNegado || !palavrasAntes.some((p) => NEGADORES.has(p))) return true;
    de = pos + termoNorm.length;
  }
}

function grupoCasou(textoNorm: string, grupo: string[]): boolean {
  return grupo.some((termo) => ocorrenciaValida(textoNorm, normalizar(termo)));
}

function citouArtigo(textoNorm: string, ponto: PontoRubrica): boolean {
  if (!ponto.fundamento) return false;
  const numero = ponto.fundamento.numero.replace(/^0+/, "");
  return new RegExp(`\\b(art\\.?|artigo)\\s*${numero}\\b`).test(textoNorm);
}

// Lista de termos sem frase (keyword stuffing): muitas palavras,
// quase nenhuma frase terminada e vírgula atrás de vírgula. Teto
// de 40% da nota — repetir a rubrica não é responder.
export function pareceListaDeTermos(texto: string): boolean {
  const palavras = texto.split(/\s+/).filter(Boolean).length;
  if (palavras < 25) return false;
  const frases = texto.replace(/\bart\./gi, "art").split(/[.!?]+/)
    .filter((f) => f.trim().length > 0).length;
  const virgulas = (texto.match(/,/g) ?? []).length;
  return frases <= 1 && virgulas >= 5;
}

export function corrigirDiscursivaLocal(
  questao: QuestaoDiscursiva,
  resposta: string,
): CorrecaoDiscursiva {
  const textoNorm = normalizar(resposta ?? "");
  const listaDeTermos = pareceListaDeTermos(resposta ?? "");
  const itens: ItemCorrigido[] = questao.rubrica.map((ponto) => {
    const casados = ponto.grupos.filter((g) => grupoCasou(textoNorm, g)).length;
    const fracao = ponto.grupos.length ? casados / ponto.grupos.length : 0;
    const obtido = Math.round(ponto.valor * fracao * 100) / 100;
    return {
      id: ponto.id,
      rotulo: ponto.rotulo,
      valor: ponto.valor,
      obtido,
      estado: fracao >= 1 ? "presente" : fracao > 0 ? "parcial" : "faltante",
      fundamento: ponto.fundamento,
      citouFundamento: citouArtigo(textoNorm, ponto),
    };
  });
  if (listaDeTermos) {
    for (const item of itens) {
      item.obtido = Math.round(item.obtido * 0.4 * 100) / 100;
      if (item.estado === "presente") item.estado = "parcial";
    }
  }
  let nota = itens.reduce((s, i) => s + i.obtido, 0);
  nota = Math.round(nota * 100) / 100;
  return {
    nota,
    valor: questao.valor,
    itens,
    presentes: itens.filter((i) => i.estado === "presente").map((i) => i.rotulo),
    faltantes: itens.filter((i) => i.estado !== "presente").map((i) => i.rotulo),
    contagem: contarTexto(resposta ?? ""),
    listaDeTermos,
    modo: "local",
  };
}

// Linha de base "antes" (correção antiga de estudo.ts): qualquer
// termo solto da rubrica = ponto cheio, sem grupos, sem negação,
// sem trava de lista. Existe só para a medição antes/depois das
// avaliações (discursivas-avaliacoes.ts) — a tela não usa.
export function corrigirDiscursivaBase(
  questao: QuestaoDiscursiva,
  resposta: string,
): { nota: number; presentes: string[] } {
  const textoNorm = normalizar(resposta ?? "");
  const presentes: string[] = [];
  let nota = 0;
  for (const ponto of questao.rubrica) {
    const termos = ponto.grupos.flat();
    if (termos.some((t) => textoNorm.includes(normalizar(t)))) {
      presentes.push(ponto.id);
      nota += ponto.valor;
    }
  }
  return { nota: Math.round(nota * 100) / 100, presentes };
}

// --- Histórico e revisão espaçada -----------------------------------

export const CHAVE_HISTORICO_DISCURSIVAS = "lexia:discursivas-historico";
export const CHAVE_RASCUNHOS_DISCURSIVAS = "lexia:discursivas-rascunhos";

export interface TentativaDiscursiva {
  questaoId: string;
  titulo: string;
  quando: string; // ISO datetime
  nota: number;
  valor: number;
  presentes: string[];
  faltantes: string[];
  modo: "local" | "externa";
  linhasEstimadas: number;
  caracteres: number;
  revisaoEm: string; // yyyy-mm-dd
}

// Nota baixa volta amanhã; nota cheia espaça. Repetição da mesma
// questão alonga o intervalo (1/3/7/15/30), como o SM-2 lite do
// estudo objetivo, mas pela faixa da nota discursiva.
export function diasParaRevisao(nota: number, valor: number, repeticoes = 0): number {
  const fracao = valor > 0 ? nota / valor : 0;
  if (fracao < 0.5) return 1;
  if (fracao < 0.7) return 3;
  const escada = [7, 15, 30, 45];
  return escada[Math.min(repeticoes, escada.length - 1)];
}

export function dataRevisao(quandoISO: string, dias: number): string {
  const d = new Date(quandoISO);
  d.setDate(d.getDate() + dias);
  return d.toISOString().slice(0, 10);
}

export function registrarTentativa(
  historico: TentativaDiscursiva[],
  tentativa: Omit<TentativaDiscursiva, "revisaoEm">,
): TentativaDiscursiva[] {
  const repeticoes = historico.filter((t) => t.questaoId === tentativa.questaoId).length;
  const completa: TentativaDiscursiva = {
    ...tentativa,
    revisaoEm: dataRevisao(
      tentativa.quando,
      diasParaRevisao(tentativa.nota, tentativa.valor, repeticoes),
    ),
  };
  return [...historico, completa].slice(-200);
}

// Revisões vencidas: última tentativa de cada questão com
// revisaoEm até hoje, mais antiga primeiro.
export function revisoesDiscursivasVencidas(
  historico: TentativaDiscursiva[],
  hoje = new Date().toISOString().slice(0, 10),
): TentativaDiscursiva[] {
  const ultima = new Map<string, TentativaDiscursiva>();
  for (const t of historico) ultima.set(t.questaoId, t);
  return [...ultima.values()]
    .filter((t) => t.revisaoEm <= hoje)
    .sort((a, b) => a.revisaoEm.localeCompare(b.revisaoEm));
}

// --- Correção externa com consentimento -----------------------------
// O texto da resposta do aluno SAI do aparelho nesta correção —
// por isso consentimento específico na tela (além do consentimento
// geral de IA), minimização de segredo/documento/contato e teto de
// tamanho. A resposta externa só é aceita citando artigo do pacote
// enviado como fonte e nomeando pontos presentes e faltantes;
// fora disso, recusa e a correção local continua valendo.

export const TETO_RESPOSTA_ALUNO = 8000;

export function redigirRespostaAluno(texto: string): string {
  return redigirSegredos(texto ?? "")
    .replace(/[\w.+-]+@[\w-]+\.[\w.]+/g, "[e-mail removido]")
    .replace(/\b\d{3}\.?\d{3}\.?\d{3}-?\d{2}\b/g, "[documento removido]")
    .replace(/\(?\b\d{2}\)?\s?9?\d{4}[- ]?\d{4}\b/g, "[telefone removido]")
    .slice(0, TETO_RESPOSTA_ALUNO);
}

export function rubricaTexto(questao: QuestaoDiscursiva): string {
  return questao.rubrica
    .map((p) => `- (${p.valor.toFixed(2)}) ${p.rotulo}`)
    .join("\n")
    .slice(0, 2000);
}

export interface PedidoCorrecaoExterna {
  modo: "discursiva";
  intencao: "estudo";
  esforco: "alto";
  pergunta: string;
  discursiva: {
    enunciado: string;
    rubrica: string;
    respostaAluno: string;
    valor: number;
  };
  fontes: { leiId: string; apelido: string; rotulo: string; texto: string }[];
}

export function montarPedidoCorrecaoExterna(
  questao: QuestaoDiscursiva,
  resposta: string,
  fontes: PedidoCorrecaoExterna["fontes"],
): PedidoCorrecaoExterna {
  return {
    modo: "discursiva",
    intencao: "estudo",
    esforco: "alto",
    pergunta:
      "Corrija a resposta discursiva pela rubrica, citando o artigo da lei fornecido.",
    discursiva: {
      enunciado: questao.enunciado.slice(0, 3000),
      rubrica: rubricaTexto(questao),
      respostaAluno: redigirRespostaAluno(resposta),
      valor: questao.valor,
    },
    fontes: fontes.slice(0, 6),
  };
}

// Aceitação dura: sem citação válida de artigo do pacote e sem
// presentes/faltantes nomeados, a correção externa é recusada.
export function aceitarCorrecaoExterna(
  texto: string,
  fontes: FonteIA[],
): { ok: boolean; motivos: string[] } {
  const motivos: string[] = [];
  const verificacao = verificarRespostaExterna(texto ?? "", fontes);
  if (!verificacao.ok) motivos.push(...verificacao.motivos);
  const norm = normalizar(texto ?? "");
  if (!/\bpresente/.test(norm)) motivos.push("sem_pontos_presentes");
  if (!/\bfalt/.test(norm)) motivos.push("sem_pontos_faltantes");
  return { ok: motivos.length === 0, motivos: [...new Set(motivos)] };
}

export interface ResultadoCorrecaoExterna {
  ok: boolean;
  texto?: string;
  motivo?: string;
}

export async function chamarCorrecaoExterna(opcoes: {
  questao: QuestaoDiscursiva;
  resposta: string;
  fontes: PedidoCorrecaoExterna["fontes"];
  fontesVerificacao: FonteIA[];
  consentiu: boolean;
  token?: string | null;
  endpoint?: string;
  buscar?: typeof fetch;
}): Promise<ResultadoCorrecaoExterna> {
  const endpoint = opcoes.endpoint ?? ENDPOINT_IA;
  if (!opcoes.consentiu)
    return { ok: false, motivo: "Sem seu consentimento, nada sai do aparelho. Correção local valendo." };
  if (!endpoint)
    return { ok: false, motivo: "IA externa não configurada neste aparelho. Correção local valendo." };
  if (!opcoes.token)
    return { ok: false, motivo: "Entre na sua conta para a correção externa. Correção local valendo." };
  if (!opcoes.fontes.length)
    return { ok: false, motivo: "Sem artigo do pacote para fundamentar. Correção local valendo." };
  try {
    const buscar = opcoes.buscar ?? fetch;
    const controle = new AbortController();
    const t = setTimeout(() => controle.abort(), 28000);
    const r = await buscar(endpoint, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        authorization: `Bearer ${opcoes.token}`,
        ...(process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY
          ? { apikey: process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY }
          : {}),
      },
      signal: controle.signal,
      body: JSON.stringify(
        montarPedidoCorrecaoExterna(opcoes.questao, opcoes.resposta, opcoes.fontes),
      ),
    }).finally(() => clearTimeout(t));
    if (!r.ok)
      return { ok: false, motivo: "A IA externa não respondeu agora. Correção local valendo." };
    const corpo = (await r.json().catch(() => null)) as { resposta?: string } | null;
    const texto = corpo?.resposta?.trim();
    if (!texto)
      return { ok: false, motivo: "A IA externa devolveu resposta vazia. Correção local valendo." };
    const aceita = aceitarCorrecaoExterna(texto, opcoes.fontesVerificacao);
    if (!aceita.ok)
      return {
        ok: false,
        motivo: "Correção externa recusada: ela não citou o artigo do pacote ou não nomeou presentes/faltantes. Correção local valendo.",
      };
    return { ok: true, texto };
  } catch {
    return { ok: false, motivo: "Sem conexão com a IA externa. Correção local valendo." };
  }
}
