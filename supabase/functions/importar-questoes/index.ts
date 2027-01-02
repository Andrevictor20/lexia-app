// Importação de questões da Lexia com zero intervenção (2027-01-02,
// pedido do Andre: "quero intervir o menos possível").
//
// Como funciona: um POST sem corpo nesta função faz ela buscar o
// lote no PRÓPRIO repositório público lexia-app (fonte fixa abaixo,
// nada vem de quem chama), validar tudo e gravar em
// public.questoes com a chave de serviço que já existe no ambiente
// da função (SUPABASE_SERVICE_ROLE_KEY). Nenhum segredo novo para
// criar, nada para colar no painel: lote novo = publicar
// data/questoes.json + data/questoes-manifest.json no repo
// (pipeline/gerar-lote-questoes.mjs) e disparar o POST.
//
// Proteção contra abuso, sem token: quem chama não escolhe o que
// entra — a fonte é fixa e o conteúdo é o que já está público no
// repo. Disparar de novo é idempotente (upsert por id) e barato:
// a função lê primeiro o manifesto pequeno e, se o banco já tem
// aquela versão com o total esperado, não baixa o lote nem grava
// nada. Importação de verdade tem trava de intervalo por instância.
// Verify JWT do Supabase fica desligado (config.toml) porque quem
// dispara não é um usuário logado; a escrita usa service role só
// aqui dentro, nunca no app, no repo ou no chat.
//
// Contrato:
//   GET  -> { total, maxVersao }            (conferência)
//   POST -> { importado, versao, total, gravadas? , motivo? }
// Lote com qualquer questão inválida é recusado inteiro, sem
// gravar metade. Versão menor que a publicada é recusada
// (rebaixaria o banco). Hash do lote confere com o manifesto.

export interface AmbienteImportacao {
  SUPABASE_URL?: string;
  SUPABASE_SERVICE_ROLE_KEY?: string;
}

type FetchFn = typeof fetch;

// Fonte fixa: só daqui a função importa. Mudar a fonte é mudar
// código e republicar a função — quem chama não tem essa escolha.
export const URL_MANIFESTO =
  "https://raw.githubusercontent.com/Andrevictor20/lexia-app/main/data/questoes-manifest.json";
export const URL_LOTE =
  "https://raw.githubusercontent.com/Andrevictor20/lexia-app/main/data/questoes.json";
export const URL_BASE_DADOS =
  "https://raw.githubusercontent.com/Andrevictor20/lexia-app/main/data/";

export const MAX_QUESTOES_POR_LOTE = 20000;
const TAMANHO_UPSERT = 100;
const MAX_LOTE_CHARS = 32_000_000;
// Trava anti-abuso por instância: importação que grava no máximo
// uma a cada minuto; disparo repetido cai no caminho "já atual"
// (sem gravar) ou recebe 429 com retry-after.
export const INTERVALO_MINIMO_MS = 60_000;
let ultimaImportacao = 0;

function json(corpo: unknown, status = 200): Response {
  return Response.json(corpo, { status });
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


// Valida o lote inteiro vindo do repo (versão, cada questão, ids
// repetidos — upsert com id duplicado no mesmo payload quebra no
// Postgres, então barra aqui com mensagem clara).
export function validarLote(
  corpo: unknown,
): { linhas: LinhaQuestao[]; versao: number } | { erros: ErroValidacao[] } {
  if (!corpo || typeof corpo !== "object" || Array.isArray(corpo)) {
    return { erros: [{ indice: -1, campo: "corpo", motivo: "esperado { versao, questoes: [...] }" }] };
  }
  const { versao, questoes } = corpo as Record<string, unknown>;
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

async function sha256Hex(texto: string): Promise<string> {
  const hash = await crypto.subtle.digest(
    "SHA-256", new TextEncoder().encode(texto));
  return [...new Uint8Array(hash)]
    .map((b) => b.toString(16).padStart(2, "0")).join("");
}

export interface OpcoesTratar {
  agora?: () => number;
  // Só para teste: zera a trava de intervalo entre casos.
  reiniciarTrava?: boolean;
}

export async function tratar(
  req: Request, env: AmbienteImportacao, fetchFn: FetchFn = fetch,
  opcoes: OpcoesTratar = {},
): Promise<Response> {
  if (req.method !== "GET" && req.method !== "POST") {
    return json({ erro: "método não permitido" }, 405);
  }
  const base = (env.SUPABASE_URL ?? "").replace(/\/+$/, "");
  const chaveServico = env.SUPABASE_SERVICE_ROLE_KEY ?? "";
  if (!base || !chaveServico) {
    return json({ erro: "importação não configurada", codigo: "sem_banco" }, 503);
  }
  if (opcoes.reiniciarTrava) ultimaImportacao = 0;
  const agora = opcoes.agora ?? Date.now;

  if (req.method === "GET") {
    try {
      return json(await consultarTotais(fetchFn, base, chaveServico));
    } catch {
      return json({ erro: "falha ao consultar o banco", codigo: "banco" }, 502);
    }
  }

  // POST: o corpo de quem chama é ignorado por desenho — o lote
  // vem só da fonte fixa. Primeiro o manifesto pequeno.
  const rManifesto = await fetchFn(URL_MANIFESTO).catch(() => null);
  if (!rManifesto || !rManifesto.ok) {
    return json({ erro: "falha ao buscar o manifesto no repo", codigo: "fonte" }, 502);
  }
  const manifesto = await rManifesto.json().catch(() => null) as
    { versao?: unknown; total?: unknown; sha256?: unknown;
      partes?: unknown } | null;
  if (!manifesto || !Number.isInteger(manifesto.versao) ||
      !Number.isInteger(manifesto.total) ||
      typeof manifesto.sha256 !== "string") {
    return json({ erro: "manifesto inválido no repo", codigo: "fonte" }, 502);
  }
  const versaoLote = manifesto.versao as number;
  const totalLote = manifesto.total as number;

  let antes: { total: number; maxVersao: number | null };
  try {
    antes = await consultarTotais(fetchFn, base, chaveServico);
  } catch {
    return json({ erro: "falha ao consultar o banco", codigo: "banco" }, 502);
  }
  if (antes.maxVersao !== null && versaoLote < antes.maxVersao) {
    return json({
      importado: false, motivo: "lote mais velho que o publicado",
      versao: versaoLote, total: antes.total, maxVersao: antes.maxVersao,
    }, 409);
  }
  // Já atual: idempotente e barato, nem baixa o lote.
  if (antes.maxVersao !== null && antes.maxVersao >= versaoLote &&
      antes.total >= totalLote) {
    return json({
      importado: false, motivo: "banco já está nesta versão",
      versao: versaoLote, total: antes.total, maxVersao: antes.maxVersao,
    });
  }
  const espera = INTERVALO_MINIMO_MS - (agora() - ultimaImportacao);
  if (ultimaImportacao > 0 && espera > 0) {
    const r = json(
      { erro: "importação recente, tente mais tarde", codigo: "limite" }, 429);
    r.headers.set("retry-after", String(Math.ceil(espera / 1000)));
    return r;
  }

  // Lote fatiado em partes (manifesto.partes) quando o arquivo
  // único passa do limite de push do repo; sem partes, arquivo único.
  let corpo: unknown;
  if (Array.isArray(manifesto.partes) && manifesto.partes.length > 0) {
    const questoes: unknown[] = [];
    for (const parte of manifesto.partes as Record<string, unknown>[]) {
      if (typeof parte?.arquivo !== "string" ||
          !/^questoes-parte-\d+\.json$/.test(parte.arquivo) ||
          typeof parte?.sha256 !== "string") {
        return json({ erro: "manifesto de partes inválido", codigo: "fonte" }, 502);
      }
      const rParte = await fetchFn(URL_BASE_DADOS + parte.arquivo).catch(() => null);
      if (!rParte || !rParte.ok) {
        return json({ erro: "falha ao buscar parte do lote", codigo: "fonte" }, 502);
      }
      const brutoParte = await rParte.text();
      if (brutoParte.length > MAX_LOTE_CHARS ||
          (await sha256Hex(brutoParte)) !== parte.sha256) {
        return json({ erro: "hash da parte não confere", codigo: "fonte" }, 502);
      }
      try {
        const parsed = JSON.parse(brutoParte) as { versao?: unknown; questoes?: unknown };
        if (parsed.versao !== versaoLote || !Array.isArray(parsed.questoes)) {
          return json({ erro: "parte não confere com o manifesto", codigo: "fonte" }, 502);
        }
        questoes.push(...parsed.questoes);
      } catch {
        return json({ erro: "parte não é JSON válido", codigo: "fonte" }, 502);
      }
    }
    corpo = { versao: versaoLote, questoes };
  } else {
    const rLote = await fetchFn(URL_LOTE).catch(() => null);
    if (!rLote || !rLote.ok) {
      return json({ erro: "falha ao buscar o lote no repo", codigo: "fonte" }, 502);
    }
    const bruto = await rLote.text();
    if (bruto.length > MAX_LOTE_CHARS) {
      return json({ erro: "lote grande demais", codigo: "corpo_grande" }, 413);
    }
    if ((await sha256Hex(bruto)) !== manifesto.sha256) {
      return json({ erro: "hash do lote não confere com o manifesto", codigo: "fonte" }, 502);
    }
    try {
      corpo = JSON.parse(bruto);
    } catch {
      return json({ erro: "lote não é JSON válido", codigo: "fonte" }, 502);
    }
  }
  const lote = validarLote(corpo);
  if ("erros" in lote) {
    return json({ erro: "lote inválido", detalhes: lote.erros }, 400);
  }
  if (lote.versao !== versaoLote || lote.linhas.length !== totalLote) {
    return json({ erro: "lote não confere com o manifesto", codigo: "fonte" }, 502);
  }

  ultimaImportacao = agora();
  let gravadas = 0;
  for (let i = 0; i < lote.linhas.length; i += TAMANHO_UPSERT) {
    const fatia = lote.linhas.slice(i, i + TAMANHO_UPSERT);
    const r = await fetchFn(`${base}/rest/v1/questoes?on_conflict=id&select=id`, {
      method: "POST",
      headers: {
        ...cabecalhosBanco(chaveServico),
        prefer: "resolution=merge-duplicates,return=representation",
      },
      body: JSON.stringify(fatia),
    }).catch(() => null);
    if (!r || !r.ok) {
      // Sem repassar o corpo do banco. Upsert é idempotente:
      // disparar de novo completa o que faltou, sem duplicar.
      return json(
        { erro: "falha ao gravar no banco", codigo: "banco",
          statusBanco: r?.status ?? null, gravadas },
        502,
      );
    }
    const volta = await r.json().catch(() => null);
    gravadas += Array.isArray(volta) ? volta.length : fatia.length;
  }
  const depois = await consultarTotais(fetchFn, base, chaveServico)
    .catch(() => null);
  return json({
    importado: true, versao: lote.versao, gravadas,
    total: depois?.total ?? null, maxVersao: depois?.maxVersao ?? null,
  });
}

// Entrada no runtime do Supabase (Deno). Fora dele (testes em
// Node), este bloco não roda e só o núcleo `tratar` é exercitado.
// A chave de serviço vem do ambiente da função; nenhum segredo
// novo precisa ser criado.
declare const Deno: {
  env: { get(nome: string): string | undefined };
  serve(handler: (req: Request) => Promise<Response>): void;
} | undefined;

if (typeof Deno !== "undefined") {
  Deno.serve((req) =>
    tratar(req, {
      SUPABASE_URL: Deno.env.get("SUPABASE_URL"),
      SUPABASE_SERVICE_ROLE_KEY: Deno.env.get("SUPABASE_SERVICE_ROLE_KEY"),
    }));
}
