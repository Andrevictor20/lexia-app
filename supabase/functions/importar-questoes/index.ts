// Importação de questões da Lexia em lotes pequenos (2027-01-02).
// Substitui colar o seed-questoes.sql inteiro (centenas de KB) no
// painel: o script pipeline/importar-questoes.mjs manda lotes JSON
// de até 100 questões para esta função, que valida e faz upsert em
// public.questoes com a service role (só existe aqui dentro, no
// ambiente da função — nunca no app, no repo ou no chat).
//
// Proteção: Verify JWT do Supabase fica DESLIGADO (ver config.toml)
// porque quem chama é um script, não um usuário logado. No lugar,
// a função exige o cabeçalho `x-import-token` igual ao segredo
// IMPORT_TOKEN (Edge Functions > Secrets), comparado em tempo
// constante sobre o hash dos dois lados. Sem token certo: 401 e
// nada é lido nem gravado. O token nunca é logado nem devolvido.
//
// Contrato:
//   GET  (x-import-token) -> { total, maxVersao }
//   POST (x-import-token) { versao?, questoes: [Questao do app] }
//        -> { recebidas, gravadas, versao, total }
// Questao do app = formato de expo/src/dados/questoes.ts
// ({id, leiId, numero, ref, area, q, alts, certa, porque,
//   origem?, fonte?}); o mapeamento para as colunas da tabela
// acontece aqui, num lugar só. Lote com qualquer questão inválida
// é recusado inteiro (400 com detalhes), sem gravar metade.

export interface AmbienteImportacao {
  IMPORT_TOKEN?: string;
  SUPABASE_URL?: string;
  SUPABASE_SERVICE_ROLE_KEY?: string;
}

type FetchFn = typeof fetch;

export const MAX_QUESTOES_POR_LOTE = 100;
const MAX_CORPO_CHARS = 1_000_000;
const MIN_TOKEN_CHARS = 16;

function json(corpo: unknown, status = 200): Response {
  return Response.json(corpo, { status });
}

// Comparação em tempo constante: hasheia os dois lados (tamanho
// fixo, sem vazar comprimento) e compara byte a byte sem sair
// cedo na primeira diferença.
export async function tokensIguais(a: string, b: string): Promise<boolean> {
  const cod = new TextEncoder();
  const [ha, hb] = await Promise.all([
    crypto.subtle.digest("SHA-256", cod.encode(a)),
    crypto.subtle.digest("SHA-256", cod.encode(b)),
  ]);
  const va = new Uint8Array(ha);
  const vb = new Uint8Array(hb);
  let dif = 0;
  for (let i = 0; i < va.length; i++) dif |= va[i] ^ vb[i];
  return dif === 0;
}

export interface LinhaQuestao {
  id: string;
  lei_id: string;
  numero: string;
  ref: string;
  area: string;
  enunciado: string;
  alternativas: string[];
  certa: number;
  porque: string;
  origem: "autoral" | "real";
  fonte: string | null;
  versao: number;
}

export interface ErroValidacao {
  indice: number;
  id?: string;
  campo: string;
  motivo: string;
}

function texto(
  v: unknown, campo: string, max: number,
  indice: number, id: string | undefined, erros: ErroValidacao[],
): string | null {
  if (typeof v !== "string" || !v.trim()) {
    erros.push({ indice, id, campo, motivo: "texto obrigatório vazio" });
    return null;
  }
  if (v.length > max) {
    erros.push({ indice, id, campo, motivo: `passa de ${max} caracteres` });
    return null;
  }
  return v.trim();
}

// Valida uma questão no formato do app e mapeia para a linha da
// tabela. Origem ausente = autoral (mesma regra do seed antigo);
// questão real sem fonte é recusada: real nunca entra sem rótulo.
export function validarQuestao(
  bruta: unknown, indice: number, versao: number,
): { linha: LinhaQuestao } | { erros: ErroValidacao[] } {
  const erros: ErroValidacao[] = [];
  if (!bruta || typeof bruta !== "object" || Array.isArray(bruta)) {
    return { erros: [{ indice, campo: "questao", motivo: "não é um objeto" }] };
  }
  const q = bruta as Record<string, unknown>;
  const idBruto = typeof q.id === "string" ? q.id.trim() : undefined;
  const id = texto(q.id, "id", 120, indice, idBruto, erros);
  if (id && !/^[A-Za-z0-9][A-Za-z0-9._-]*$/.test(id)) {
    erros.push({ indice, id, campo: "id", motivo: "caracteres fora de [A-Za-z0-9._-]" });
  }
  const leiId = texto(q.leiId, "leiId", 80, indice, idBruto, erros);
  const numero = texto(q.numero, "numero", 20, indice, idBruto, erros);
  const ref = texto(q.ref, "ref", 120, indice, idBruto, erros);
  const area = texto(q.area, "area", 60, indice, idBruto, erros);
  const enunciado = texto(q.q, "q", 8000, indice, idBruto, erros);
  const porque = texto(q.porque, "porque", 4000, indice, idBruto, erros);

  let alternativas: string[] | null = null;
  if (!Array.isArray(q.alts) || q.alts.length < 4 || q.alts.length > 5) {
    erros.push({ indice, id: idBruto, campo: "alts", motivo: "precisa de 4 ou 5 alternativas" });
  } else {
    const limpas: string[] = [];
    let ok = true;
    for (const alt of q.alts) {
      const t = texto(alt, "alts", 6000, indice, idBruto, erros);
      if (t === null) ok = false; else limpas.push(t);
    }
    if (ok && new Set(limpas).size !== limpas.length) {
      erros.push({ indice, id: idBruto, campo: "alts", motivo: "alternativa repetida" });
      ok = false;
    }
    if (ok) alternativas = limpas;
  }

  let certa: number | null = null;
  if (!Number.isInteger(q.certa) || (q.certa as number) < 0 ||
      (alternativas !== null && (q.certa as number) >= alternativas.length) ||
      (alternativas === null && (q.certa as number) > 4)) {
    erros.push({ indice, id: idBruto, campo: "certa", motivo: "gabarito fora das alternativas" });
  } else {
    certa = q.certa as number;
  }

  let origem: "autoral" | "real" = "autoral";
  if (q.origem !== undefined && q.origem !== null && q.origem !== "") {
    if (q.origem === "autoral" || q.origem === "real") origem = q.origem;
    else erros.push({ indice, id: idBruto, campo: "origem", motivo: "só 'autoral' ou 'real'" });
  }
  let fonte: string | null = null;
  if (q.fonte !== undefined && q.fonte !== null && q.fonte !== "") {
    fonte = texto(q.fonte, "fonte", 300, indice, idBruto, erros);
  }
  if (origem === "real" && !fonte) {
    erros.push({ indice, id: idBruto, campo: "fonte", motivo: "questão real exige fonte" });
  }
  if (origem === "autoral" && !fonte) fonte = "Autoral Lexia";

  if (erros.length > 0) return { erros };
  return {
    linha: {
      id: id!, lei_id: leiId!, numero: numero!, ref: ref!, area: area!,
      enunciado: enunciado!, alternativas: alternativas!, certa: certa!,
      porque: porque!, origem, fonte, versao,
    },
  };
}

// Valida o lote inteiro (tamanho, versão, cada questão, ids
// repetidos dentro do lote — upsert com id duplicado no mesmo
// payload quebra no Postgres, então barra aqui com mensagem clara).
export function validarLote(
  corpo: unknown,
): { linhas: LinhaQuestao[]; versao: number } | { erros: ErroValidacao[] } {
  if (!corpo || typeof corpo !== "object" || Array.isArray(corpo)) {
    return { erros: [{ indice: -1, campo: "corpo", motivo: "esperado { versao?, questoes: [...] }" }] };
  }
  const { versao: versaoBruta, questoes } = corpo as Record<string, unknown>;
  const versao = versaoBruta === undefined ? 1 : versaoBruta;
  if (!Number.isInteger(versao) || (versao as number) < 1 || (versao as number) > 100000) {
    return { erros: [{ indice: -1, campo: "versao", motivo: "inteiro >= 1" }] };
  }
  if (!Array.isArray(questoes) || questoes.length === 0) {
    return { erros: [{ indice: -1, campo: "questoes", motivo: "lista vazia ou ausente" }] };
  }
  if (questoes.length > MAX_QUESTOES_POR_LOTE) {
    return {
      erros: [{
        indice: -1, campo: "questoes",
        motivo: `máximo ${MAX_QUESTOES_POR_LOTE} por lote (vieram ${questoes.length})`,
      }],
    };
  }
  const linhas: LinhaQuestao[] = [];
  const erros: ErroValidacao[] = [];
  const ids = new Set<string>();
  questoes.forEach((bruta, indice) => {
    const r = validarQuestao(bruta, indice, versao as number);
    if ("erros" in r) { erros.push(...r.erros); return; }
    if (ids.has(r.linha.id)) {
      erros.push({ indice, id: r.linha.id, campo: "id", motivo: "id repetido dentro do lote" });
      return;
    }
    ids.add(r.linha.id);
    linhas.push(r.linha);
  });
  if (erros.length > 0) return { erros: erros.slice(0, 20) };
  return { linhas, versao: versao as number };
}

function cabecalhosBanco(chaveServico: string): Record<string, string> {
  return {
    apikey: chaveServico,
    authorization: `Bearer ${chaveServico}`,
    "content-type": "application/json",
  };
}

// total (count exato via Content-Range) e maior versão publicada.
async function consultarTotais(
  fetchFn: FetchFn, base: string, chaveServico: string,
): Promise<{ total: number; maxVersao: number | null }> {
  const cab = cabecalhosBanco(chaveServico);
  const [rTotal, rVersao] = await Promise.all([
    fetchFn(`${base}/rest/v1/questoes?select=id`, {
      headers: { ...cab, prefer: "count=exact", range: "0-0", "range-unit": "items" },
    }),
    fetchFn(`${base}/rest/v1/questoes?select=versao&order=versao.desc&limit=1`, {
      headers: cab,
    }),
  ]);
  if (!rTotal.ok || !rVersao.ok) throw new Error("banco");
  const faixa = rTotal.headers.get("content-range") ?? "";
  const total = Number(faixa.split("/")[1]);
  if (!Number.isInteger(total) || total < 0) throw new Error("banco");
  const linhas = await rVersao.json().catch(() => null);
  const maxVersao = Array.isArray(linhas) && linhas.length > 0 &&
      Number.isInteger(linhas[0]?.versao)
    ? linhas[0].versao as number
    : null;
  return { total, maxVersao };
}

export async function tratar(
  req: Request, env: AmbienteImportacao, fetchFn: FetchFn = fetch,
): Promise<Response> {
  if (req.method !== "GET" && req.method !== "POST") {
    return json({ erro: "método não permitido" }, 405);
  }
  const esperado = env.IMPORT_TOKEN ?? "";
  if (esperado.length < MIN_TOKEN_CHARS) {
    return json({ erro: "importação não configurada", codigo: "sem_token" }, 503);
  }
  const recebido = req.headers.get("x-import-token") ?? "";
  if (!recebido || !(await tokensIguais(recebido, esperado))) {
    return json({ erro: "não autorizado" }, 401);
  }
  const base = (env.SUPABASE_URL ?? "").replace(/\/+$/, "");
  const chaveServico = env.SUPABASE_SERVICE_ROLE_KEY ?? "";
  if (!base || !chaveServico) {
    return json({ erro: "importação não configurada", codigo: "sem_banco" }, 503);
  }

  if (req.method === "GET") {
    try {
      return json(await consultarTotais(fetchFn, base, chaveServico));
    } catch {
      return json({ erro: "falha ao consultar o banco", codigo: "banco" }, 502);
    }
  }

  const bruto = await req.text();
  if (bruto.length > MAX_CORPO_CHARS) {
    return json({ erro: "lote grande demais", codigo: "corpo_grande" }, 413);
  }
  let corpo: unknown;
  try {
    corpo = JSON.parse(bruto);
  } catch {
    return json({ erro: "JSON inválido" }, 400);
  }
  const lote = validarLote(corpo);
  if ("erros" in lote) {
    return json({ erro: "lote inválido", detalhes: lote.erros }, 400);
  }

  const r = await fetchFn(`${base}/rest/v1/questoes?on_conflict=id&select=id`, {
    method: "POST",
    headers: {
      ...cabecalhosBanco(chaveServico),
      prefer: "resolution=merge-duplicates,return=representation",
    },
    body: JSON.stringify(lote.linhas),
  }).catch(() => null);
  if (!r || !r.ok) {
    // Sem repassar o corpo do banco: status basta para diagnosticar
    // e nada interno vaza para quem chamou.
    return json(
      { erro: "falha ao gravar no banco", codigo: "banco", statusBanco: r?.status ?? null },
      502,
    );
  }
  const gravadasBruto = await r.json().catch(() => null);
  const gravadas = Array.isArray(gravadasBruto)
    ? gravadasBruto.length
    : lote.linhas.length;
  // Total pós-lote é conferência, não condição: se a contagem
  // falhar, o lote já gravado continua válido e total vai null.
  const total = await consultarTotais(fetchFn, base, chaveServico)
    .then((t) => t.total)
    .catch(() => null);
  return json({
    recebidas: lote.linhas.length, gravadas, versao: lote.versao, total,
  });
}

// Entrada no runtime do Supabase (Deno). Fora dele (testes em
// Node), este bloco não roda e só o núcleo `tratar` é exercitado.
// Nenhum log aqui: nem token, nem corpo, nem questão.
declare const Deno: {
  env: { get(nome: string): string | undefined };
  serve(handler: (req: Request) => Promise<Response>): void;
} | undefined;

if (typeof Deno !== "undefined") {
  Deno.serve((req) =>
    tratar(req, {
      IMPORT_TOKEN: Deno.env.get("IMPORT_TOKEN"),
      SUPABASE_URL: Deno.env.get("SUPABASE_URL"),
      SUPABASE_SERVICE_ROLE_KEY: Deno.env.get("SUPABASE_SERVICE_ROLE_KEY"),
    }));
}
