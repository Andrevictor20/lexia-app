// Banco de questões no Supabase + cache offline no aparelho
// (pedido do Andre, 2027-01-02). O banco vive na tabela
// public.questoes (supabase/schema-questoes.sql): leitura só com
// token do Clerk (login obrigatório; RLS nega anônimo e qualquer
// escrita pelo app), lote novo entra com versao maior e chega aqui
// sem novo APK.
//
// O que fica no aparelho: só o que a pessoa baixar — as questões
// (enunciado, alternativas, gabarito, explicação, origem/fonte)
// guardadas por área no AsyncStorage, mais um registro pequeno com
// quantidade, versão, tamanho e data do download. Nada disso vai
// para a sincronização da conta. Sem download (ou depois de apagar),
// o Estudar usa o banco embutido no app; com download, o cache
// manda por id e questão nova do servidor entra na fila. Sem rede,
// ler o cache não chama fetch nenhum — é o uso offline provado nos
// testes (baixar -> offline -> apagar, atualização por versao).
import type { Questao } from "../dados/questoes.ts";
import type { ConfigSupabase } from "./supabase.ts";

// Subconjunto do AsyncStorage que a lógica usa (testável com Map).
export interface Armazenamento {
  getItem(chave: string): Promise<string | null>;
  setItem(chave: string, valor: string): Promise<void>;
  removeItem(chave: string): Promise<void>;
}

const PREFIXO = "lexia:questoes-offline:v1";
export const CHAVE_META_QUESTOES = `${PREFIXO}:meta`;
const chaveArea = (area: string) => `${PREFIXO}:area:${area}`;

// Tamanho médio medido no banco atual (473 questões, ~598 KB em
// JSON): estimativa honesta para mostrar antes de baixar, rotulada
// com "~" na tela. O tamanho real do cache é medido depois.
export const BYTES_MEDIOS_POR_QUESTAO = 1265;

export function formatarTamanho(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return "0 KB";
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1).replace(".", ",")} MB`;
}

export function estimarBytes(quantidade: number): number {
  return Math.max(0, Math.round(quantidade)) * BYTES_MEDIOS_POR_QUESTAO;
}

// Comprimento UTF-8 sem depender de TextEncoder (Hermes/web/teste).
export function tamanhoUtf8(texto: string): number {
  let bytes = 0;
  for (let i = 0; i < texto.length; i++) {
    const c = texto.charCodeAt(i);
    if (c < 0x80) bytes += 1;
    else if (c < 0x800) bytes += 2;
    else if (c >= 0xd800 && c <= 0xdbff) { bytes += 4; i++; }
    else bytes += 3;
  }
  return bytes;
}

export interface AreaCatalogo {
  area: string;
  quantidade: number;
  versaoMaxima: number;
  bytesEstimados: number;
}

export interface CatalogoQuestoes {
  total: number;
  versaoMaxima: number;
  bytesEstimados: number;
  areas: AreaCatalogo[];
}

export interface AreaBaixada {
  area: string;
  quantidade: number;
  versaoMaxima: number;
  bytes: number;
  baixadoEm: string;
}

export interface EstadoDownload {
  total: number;
  versaoMaxima: number;
  bytes: number;
  atualizadoEm: string | null;
  areas: AreaBaixada[];
}

interface MetaCache {
  schema: 1;
  atualizadoEm: string;
  areas: Record<string, AreaBaixada>;
}

export interface ProgressoDownload {
  baixadas: number;
  total: number;
}

export class ErroQuestoesOffline extends Error {
  status?: number;
  constructor(mensagem: string, status?: number) {
    super(mensagem);
    this.name = "ErroQuestoesOffline";
    this.status = status;
  }
}

const COLUNAS =
  "id,lei_id,numero,ref,area,enunciado,alternativas,certa,porque,origem,fonte,versao";

function exigirToken(token: string | null | undefined): string {
  // Login obrigatório também aqui: sem token do Clerk nem tenta —
  // a leitura anônima é negada pelo RLS de propósito.
  if (!token) {
    throw new ErroQuestoesOffline(
      "Entre na sua conta para baixar o banco de questões.",
    );
  }
  return token;
}

async function buscarPagina(
  cfg: ConfigSupabase,
  token: string,
  buscar: typeof fetch,
  parametros: Record<string, string>,
): Promise<unknown[]> {
  const busca = new URLSearchParams(parametros);
  let resposta: Response;
  try {
    resposta = await buscar(`${cfg.url}/rest/v1/questoes?${busca}`, {
      headers: {
        apikey: cfg.chavePublica,
        authorization: `Bearer ${token}`,
        accept: "application/json",
      },
    });
  } catch {
    throw new ErroQuestoesOffline(
      "Sem conexão com o servidor de questões. O banco deste aparelho continua valendo.",
    );
  }
  if (!resposta.ok) {
    throw new ErroQuestoesOffline(
      resposta.status === 401 || resposta.status === 403
        ? "Sua sessão não foi aceita para ler as questões. Entre de novo e tente outra vez."
        : resposta.status === 404
          ? "O banco de questões ainda não foi liberado no servidor."
          : `O servidor de questões respondeu ${resposta.status}. Tente de novo.`,
      resposta.status,
    );
  }
  const linhas = await resposta.json().catch(() => null);
  if (!Array.isArray(linhas)) {
    throw new ErroQuestoesOffline("Resposta inesperada do servidor de questões.");
  }
  return linhas;
}

// Filtro PostgREST de áreas: area=in.("Civil","Tributário") — aspas
// porque área tem acento/espaço; URLSearchParams codifica o resto.
function filtroAreas(areas: string[] | null): Record<string, string> {
  if (!areas || areas.length === 0) return {};
  const lista = areas.map((a) => `"${a.replaceAll('"', "")}"`).join(",");
  return { area: `in.(${lista})` };
}

// Catálogo leve (só área + versão) para a tela mostrar quantidade e
// tamanho estimado por área antes de baixar qualquer questão.
export async function consultarCatalogo(
  cfg: ConfigSupabase,
  token: string | null | undefined,
  buscar: typeof fetch = fetch,
): Promise<CatalogoQuestoes> {
  const t = exigirToken(token);
  const porArea = new Map<string, AreaCatalogo>();
  const LOTE = 1000;
  for (let offset = 0; ; offset += LOTE) {
    const linhas = await buscarPagina(cfg, t, buscar, {
      select: "area,versao",
      order: "area.asc",
      limit: String(LOTE),
      offset: String(offset),
    });
    for (const linha of linhas as { area?: unknown; versao?: unknown }[]) {
      if (typeof linha.area !== "string") continue;
      const atual = porArea.get(linha.area) ?? {
        area: linha.area, quantidade: 0, versaoMaxima: 0, bytesEstimados: 0,
      };
      atual.quantidade += 1;
      atual.versaoMaxima = Math.max(
        atual.versaoMaxima,
        typeof linha.versao === "number" ? linha.versao : 0,
      );
      porArea.set(linha.area, atual);
    }
    if (linhas.length < LOTE) break;
  }
  const areas = [...porArea.values()].sort((a, b) =>
    a.area.localeCompare(b.area, "pt-BR"),
  );
  for (const a of areas) a.bytesEstimados = estimarBytes(a.quantidade);
  const total = areas.reduce((s, a) => s + a.quantidade, 0);
  return {
    total,
    versaoMaxima: areas.reduce((m, a) => Math.max(m, a.versaoMaxima), 0),
    bytesEstimados: estimarBytes(total),
    areas,
  };
}

interface LinhaQuestao {
  id: string;
  lei_id: string;
  numero: string;
  ref: string;
  area: string;
  enunciado: string;
  alternativas: unknown;
  certa: number;
  porque: string;
  origem: string | null;
  fonte: string | null;
  versao: number;
}

// Linha do servidor -> Questao do app, validada: linha torta é
// descartada em vez de quebrar o quiz offline depois.
export function questaoDaLinha(linha: unknown): (Questao & { versao: number }) | null {
  const l = linha as Partial<LinhaQuestao> | null;
  if (!l || typeof l !== "object") return null;
  const alts = Array.isArray(l.alternativas)
    ? l.alternativas.filter((a): a is string => typeof a === "string")
    : [];
  if (
    typeof l.id !== "string" || typeof l.lei_id !== "string" ||
    typeof l.numero !== "string" || typeof l.ref !== "string" ||
    typeof l.area !== "string" || typeof l.enunciado !== "string" ||
    typeof l.porque !== "string" || typeof l.certa !== "number" ||
    alts.length < 4 || alts.length > 5 ||
    l.certa < 0 || l.certa >= alts.length
  ) return null;
  return {
    id: l.id,
    leiId: l.lei_id,
    numero: l.numero,
    ref: l.ref,
    area: l.area,
    q: l.enunciado,
    alts,
    certa: l.certa,
    porque: l.porque,
    ...(l.origem === "autoral" || l.origem === "real" ? { origem: l.origem } : {}),
    ...(typeof l.fonte === "string" && l.fonte ? { fonte: l.fonte } : {}),
    versao: typeof l.versao === "number" ? l.versao : 1,
  };
}

async function lerMeta(storage: Armazenamento): Promise<MetaCache | null> {
  try {
    const bruto = await storage.getItem(CHAVE_META_QUESTOES);
    if (!bruto) return null;
    const meta = JSON.parse(bruto) as MetaCache;
    return meta?.schema === 1 && meta.areas ? meta : null;
  } catch {
    return null;
  }
}

async function lerAreaCache(
  storage: Armazenamento,
  area: string,
): Promise<(Questao & { versao: number })[]> {
  try {
    const bruto = await storage.getItem(chaveArea(area));
    if (!bruto) return [];
    const lista = JSON.parse(bruto) as unknown;
    if (!Array.isArray(lista)) return [];
    return lista.filter(
      (q): q is Questao & { versao: number } =>
        !!q && typeof q === "object" &&
        typeof (q as Questao).id === "string" &&
        Array.isArray((q as Questao).alts),
    );
  } catch {
    return [];
  }
}

export async function estadoDownload(
  storage: Armazenamento,
): Promise<EstadoDownload> {
  const meta = await lerMeta(storage);
  const areas = meta
    ? Object.values(meta.areas).sort((a, b) => a.area.localeCompare(b.area, "pt-BR"))
    : [];
  return {
    total: areas.reduce((s, a) => s + a.quantidade, 0),
    versaoMaxima: areas.reduce((m, a) => Math.max(m, a.versaoMaxima), 0),
    bytes: areas.reduce((s, a) => s + a.bytes, 0),
    atualizadoEm: meta?.atualizadoEm ?? null,
    areas,
  };
}

// Leitura offline pura: nenhum fetch, só AsyncStorage.
export async function lerQuestoesCache(
  storage: Armazenamento,
): Promise<Questao[]> {
  const meta = await lerMeta(storage);
  if (!meta) return [];
  const todas: Questao[] = [];
  for (const area of Object.keys(meta.areas)) {
    for (const q of await lerAreaCache(storage, area)) {
      const { versao: _versao, ...questao } = q;
      todas.push(questao);
    }
  }
  return todas;
}

// Cache manda por id (versão baixada é a vigente); questão que só
// existe no servidor entra; o resto do embutido continua como
// reserva. Sem cache, devolve o embutido como está.
export function mesclarBanco(embutido: Questao[], cache: Questao[]): Questao[] {
  if (cache.length === 0) return embutido;
  const porId = new Map(cache.map((q) => [q.id, q]));
  const mesclado = embutido.map((q) => porId.get(q.id) ?? q);
  const idsEmbutidos = new Set(embutido.map((q) => q.id));
  for (const q of cache) if (!idsEmbutidos.has(q.id)) mesclado.push(q);
  return mesclado;
}

export async function carregarBancoQuestoes(
  storage: Armazenamento,
  embutido: Questao[],
): Promise<{ questoes: Questao[]; doCache: number }> {
  const cache = await lerQuestoesCache(storage).catch(() => []);
  return { questoes: mesclarBanco(embutido, cache), doCache: cache.length };
}

export interface OpcoesDownload {
  // null/omitido = todas as áreas; lista = só essas áreas.
  areas?: string[] | null;
  // true = só versao maior que a já baixada (atualização sem APK);
  // false/omitido = download completo das áreas escolhidas, que
  // substitui o cache dessas áreas (exclusão no servidor propaga).
  somenteAtualizacoes?: boolean;
  tamanhoLote?: number;
  aoProgresso?: (p: ProgressoDownload) => void;
}

// Baixa em lotes com progresso e só grava no fim: falha no meio não
// apaga nem corrompe o cache anterior.
export async function baixarQuestoes(
  deps: {
    cfg: ConfigSupabase;
    token: string | null | undefined;
    storage: Armazenamento;
    buscar?: typeof fetch;
  },
  opcoes: OpcoesDownload = {},
): Promise<EstadoDownload> {
  const token = exigirToken(deps.token);
  const buscar = deps.buscar ?? fetch;
  const lote = Math.max(1, opcoes.tamanhoLote ?? 100);
  const metaAnterior = await lerMeta(deps.storage);
  const versaoCache = metaAnterior
    ? Object.values(metaAnterior.areas).reduce((m, a) => Math.max(m, a.versaoMaxima), 0)
    : 0;
  const incremental = !!opcoes.somenteAtualizacoes && versaoCache > 0;

  // Total esperado para o progresso honesto (catálogo leve).
  // Atualização incremental fica nas áreas já baixadas: trazer só
  // as questões novas de uma área nunca baixada deixaria um pedaço
  // dela no aparelho fingindo ser a área inteira.
  const areasEfetivas = opcoes.areas?.length
    ? opcoes.areas
    : incremental
      ? Object.keys(metaAnterior!.areas)
      : null;
  const catalogo = await consultarCatalogo(deps.cfg, token, buscar);
  const areasAlvo = areasEfetivas
    ? catalogo.areas.filter((a) => areasEfetivas.includes(a.area))
    : catalogo.areas;
  if (areasAlvo.length === 0) {
    throw new ErroQuestoesOffline("Nenhuma área escolhida existe no banco do servidor.");
  }
  const totalEsperado = incremental
    ? null // só se sabe ao baixar; progresso mostra baixadas até aqui
    : areasAlvo.reduce((s, a) => s + a.quantidade, 0);

  const baixadas: (Questao & { versao: number })[] = [];
  for (let offset = 0; ; offset += lote) {
    const linhas = await buscarPagina(deps.cfg, token, buscar, {
      select: COLUNAS,
      order: "id.asc",
      limit: String(lote),
      offset: String(offset),
      ...filtroAreas(areasEfetivas),
      ...(incremental ? { versao: `gt.${versaoCache}` } : {}),
    });
    for (const linha of linhas) {
      const q = questaoDaLinha(linha);
      if (q) baixadas.push(q);
    }
    opcoes.aoProgresso?.({
      baixadas: baixadas.length,
      total: totalEsperado ?? baixadas.length,
    });
    if (linhas.length < lote) break;
  }

  const agora = new Date().toISOString();
  const meta: MetaCache = {
    schema: 1,
    atualizadoEm: agora,
    areas: { ...(metaAnterior?.areas ?? {}) },
  };

  if (incremental) {
    // Mescla por id dentro de cada área afetada, sem tocar nas
    // áreas que não receberam questão nova.
    const porArea = new Map<string, (Questao & { versao: number })[]>();
    for (const q of baixadas) {
      porArea.set(q.area, [...(porArea.get(q.area) ?? []), q]);
    }
    for (const [area, novas] of porArea) {
      const atuais = await lerAreaCache(deps.storage, area);
      const porId = new Map(atuais.map((q) => [q.id, q]));
      for (const q of novas) porId.set(q.id, q);
      const lista = [...porId.values()];
      const bruto = JSON.stringify(lista);
      await deps.storage.setItem(chaveArea(area), bruto);
      meta.areas[area] = {
        area,
        quantidade: lista.length,
        versaoMaxima: lista.reduce((m, q) => Math.max(m, q.versao), 0),
        bytes: tamanhoUtf8(bruto),
        baixadoEm: agora,
      };
    }
  } else {
    // Download completo substitui as áreas alvo; área que sumiu do
    // servidor sai do cache também.
    const porArea = new Map<string, (Questao & { versao: number })[]>();
    for (const q of baixadas) {
      porArea.set(q.area, [...(porArea.get(q.area) ?? []), q]);
    }
    for (const alvo of areasAlvo) {
      const lista = porArea.get(alvo.area) ?? [];
      if (lista.length === 0) {
        await deps.storage.removeItem(chaveArea(alvo.area));
        delete meta.areas[alvo.area];
        continue;
      }
      const bruto = JSON.stringify(lista);
      await deps.storage.setItem(chaveArea(alvo.area), bruto);
      meta.areas[alvo.area] = {
        area: alvo.area,
        quantidade: lista.length,
        versaoMaxima: lista.reduce((m, q) => Math.max(m, q.versao), 0),
        bytes: tamanhoUtf8(bruto),
        baixadoEm: agora,
      };
    }
  }

  await deps.storage.setItem(CHAVE_META_QUESTOES, JSON.stringify(meta));
  return estadoDownload(deps.storage);
}

// Apagar o download: todas as áreas ou só as nomeadas. O banco
// embutido volta a ser a fonte no próximo carregamento.
export async function apagarDownload(
  storage: Armazenamento,
  areas?: string[] | null,
): Promise<EstadoDownload> {
  const meta = await lerMeta(storage);
  if (!meta) return estadoDownload(storage);
  const alvo = areas?.length ? areas : Object.keys(meta.areas);
  for (const area of alvo) {
    await storage.removeItem(chaveArea(area));
    delete meta.areas[area];
  }
  if (Object.keys(meta.areas).length === 0) {
    await storage.removeItem(CHAVE_META_QUESTOES);
  } else {
    meta.atualizadoEm = new Date().toISOString();
    await storage.setItem(CHAVE_META_QUESTOES, JSON.stringify(meta));
  }
  return estadoDownload(storage);
}
