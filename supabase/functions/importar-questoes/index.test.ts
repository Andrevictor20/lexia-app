// Testes do núcleo da Edge Function importar-questoes, em Node
// com fetch falso: nenhuma rede, nenhum segredo de verdade.
// Rodar: node --test supabase/functions/importar-questoes/index.test.ts
import { test } from "node:test";
import assert from "node:assert/strict";
import { tratar, tokensIguais, validarLote } from "./index.ts";

const TOKEN = "token-de-teste-bem-longo-123456";
const ENV = {
  IMPORT_TOKEN: TOKEN,
  SUPABASE_URL: "https://exemplo.supabase.co",
  SUPABASE_SERVICE_ROLE_KEY: "chave-servico-falsa",
};

const QUESTAO = {
  id: "cdc-49", leiId: "cdc", numero: "49", ref: "CDC · Art. 49",
  area: "Consumidor", q: "Comprou online e arrependeu. Ela:",
  alts: ["Não pode.", "Pode em 7 dias.", "Pode em 30 dias.", "Só com acordo."],
  certa: 1, porque: "Arrependimento em 7 dias.",
};

// Banco falso: registra chamadas e responde como o PostgREST.
function bancoFalso({ total = 1, maxVersao = 1, falharUpsert = false } = {}) {
  const chamadas: { url: string; init: RequestInit }[] = [];
  const fetchFn = async (url: unknown, init: RequestInit = {}) => {
    chamadas.push({ url: String(url), init });
    const u = String(url);
    if (init.method === "POST") {
      if (falharUpsert) return new Response("detalhe interno", { status: 500 });
      const linhas = JSON.parse(String(init.body));
      return Response.json(linhas.map((l: { id: string }) => ({ id: l.id })));
    }
    if (u.includes("order=versao.desc")) {
      return Response.json(maxVersao === null ? [] : [{ versao: maxVersao }]);
    }
    return new Response("[]", {
      headers: { "content-range": total === 0 ? "*/0" : `0-0/${total}` },
    });
  };
  return { chamadas, fetchFn: fetchFn as typeof fetch };
}

function pedido(metodo: string, corpo?: unknown, token: string | null = TOKEN) {
  return new Request("https://exemplo.supabase.co/functions/v1/importar-questoes", {
    method: metodo,
    headers: {
      "content-type": "application/json",
      ...(token === null ? {} : { "x-import-token": token }),
    },
    body: corpo === undefined ? undefined : JSON.stringify(corpo),
  });
}

test("tokensIguais: igual, diferente e tamanhos diferentes", async () => {
  assert.equal(await tokensIguais("abc", "abc"), true);
  assert.equal(await tokensIguais("abc", "abd"), false);
  assert.equal(await tokensIguais("abc", "abcd"), false);
  assert.equal(await tokensIguais("", ""), true);
});

test("sem token ou token errado: 401 e banco nem é chamado", async () => {
  const { chamadas, fetchFn } = bancoFalso();
  for (const token of [null, "errado-errado-errado"]) {
    const r = await tratar(pedido("POST", { questoes: [QUESTAO] }, token), ENV, fetchFn);
    assert.equal(r.status, 401);
    const g = await tratar(pedido("GET", undefined, token), ENV, fetchFn);
    assert.equal(g.status, 401);
  }
  assert.equal(chamadas.length, 0);
});

test("sem IMPORT_TOKEN (ou curto demais): 503 honesto", async () => {
  const { fetchFn } = bancoFalso();
  assert.equal((await tratar(pedido("GET"), {}, fetchFn)).status, 503);
  assert.equal(
    (await tratar(pedido("GET"), { ...ENV, IMPORT_TOKEN: "curto" }, fetchFn)).status,
    503,
  );
});

test("método fora de GET/POST: 405", async () => {
  const { fetchFn } = bancoFalso();
  assert.equal((await tratar(pedido("PUT", {}), ENV, fetchFn)).status, 405);
});

test("GET com token devolve total e maxVersao", async () => {
  const { fetchFn } = bancoFalso({ total: 649, maxVersao: 2 });
  const r = await tratar(pedido("GET"), ENV, fetchFn);
  assert.equal(r.status, 200);
  assert.deepEqual(await r.json(), { total: 649, maxVersao: 2 });
});

test("GET em banco vazio: total 0, maxVersao null", async () => {
  const { fetchFn } = bancoFalso({ total: 0, maxVersao: null });
  const r = await tratar(pedido("GET"), ENV, fetchFn);
  assert.deepEqual(await r.json(), { total: 0, maxVersao: null });
});

test("POST feliz: upsert on_conflict=id, mapeia colunas, rotula autoral", async () => {
  const { chamadas, fetchFn } = bancoFalso({ total: 649 });
  const r = await tratar(
    pedido("POST", { versao: 1, questoes: [QUESTAO] }), ENV, fetchFn,
  );
  assert.equal(r.status, 200);
  const corpo = await r.json();
  assert.deepEqual(corpo, { recebidas: 1, gravadas: 1, versao: 1, total: 649 });
  const upsert = chamadas.find((c) => c.init.method === "POST")!;
  assert.match(upsert.url, /\/rest\/v1\/questoes\?on_conflict=id/);
  const cab = upsert.init.headers as Record<string, string>;
  assert.equal(cab.authorization, "Bearer chave-servico-falsa");
  assert.match(cab.prefer, /resolution=merge-duplicates/);
  const [linha] = JSON.parse(String(upsert.init.body));
  assert.equal(linha.lei_id, "cdc");
  assert.equal(linha.enunciado, QUESTAO.q);
  assert.deepEqual(linha.alternativas, QUESTAO.alts);
  assert.equal(linha.origem, "autoral");
  assert.equal(linha.fonte, "Autoral Lexia");
  assert.equal(linha.versao, 1);
  // Nada de segredo na resposta.
  const textoResposta = JSON.stringify(corpo);
  assert.ok(!textoResposta.includes(TOKEN));
  assert.ok(!textoResposta.includes("chave-servico-falsa"));
});

test("questão real com fonte mantém origem e fonte", () => {
  const r = validarLote({
    versao: 3,
    questoes: [{ ...QUESTAO, id: "real-x-q1", origem: "real", fonte: "FGV OAB 44º" }],
  });
  assert.ok("linhas" in r);
  if ("linhas" in r) {
    assert.equal(r.linhas[0].origem, "real");
    assert.equal(r.linhas[0].fonte, "FGV OAB 44º");
    assert.equal(r.linhas[0].versao, 3);
  }
});

test("validação recusa lote inteiro: alternativas, certa, origem, fonte, vazio, duplicado", async () => {
  const casos: [string, unknown][] = [
    ["3 alternativas", { ...QUESTAO, alts: QUESTAO.alts.slice(0, 3) }],
    ["6 alternativas", { ...QUESTAO, alts: [...QUESTAO.alts, "e", "f"] }],
    ["alternativa repetida", { ...QUESTAO, alts: ["a", "a", "b", "c"] }],
    ["alternativa vazia", { ...QUESTAO, alts: ["a", " ", "b", "c"] }],
    ["certa fora", { ...QUESTAO, certa: 4 }],
    ["certa negativa", { ...QUESTAO, certa: -1 }],
    ["certa não inteira", { ...QUESTAO, certa: 1.5 }],
    ["origem inválida", { ...QUESTAO, origem: "banca" }],
    ["real sem fonte", { ...QUESTAO, origem: "real" }],
    ["enunciado vazio", { ...QUESTAO, q: "  " }],
    ["sem porque", { ...QUESTAO, porque: "" }],
    ["id com espaço", { ...QUESTAO, id: "cdc 49" }],
  ];
  for (const [nome, questao] of casos) {
    const { chamadas, fetchFn } = bancoFalso();
    const r = await tratar(pedido("POST", { questoes: [questao] }), ENV, fetchFn);
    assert.equal(r.status, 400, nome);
    assert.equal(chamadas.length, 0, `${nome}: nada gravado`);
  }
  const dup = validarLote({ questoes: [QUESTAO, QUESTAO] });
  assert.ok("erros" in dup);
});

test("lote vazio, lote >100, versão inválida e JSON quebrado: 400", async () => {
  const { chamadas, fetchFn } = bancoFalso();
  assert.equal((await tratar(pedido("POST", { questoes: [] }), ENV, fetchFn)).status, 400);
  const grande = Array.from({ length: 101 }, (_, i) => ({ ...QUESTAO, id: `q-${i}` }));
  assert.equal((await tratar(pedido("POST", { questoes: grande }), ENV, fetchFn)).status, 400);
  assert.equal(
    (await tratar(pedido("POST", { versao: 0, questoes: [QUESTAO] }), ENV, fetchFn)).status,
    400,
  );
  const quebrado = new Request("https://exemplo.supabase.co/functions/v1/importar-questoes", {
    method: "POST",
    headers: { "x-import-token": TOKEN, "content-type": "application/json" },
    body: "{não é json",
  });
  assert.equal((await tratar(quebrado, ENV, fetchFn)).status, 400);
  assert.equal(chamadas.length, 0);
});

test("banco falhando no upsert: 502 sem repassar detalhe interno", async () => {
  const { fetchFn } = bancoFalso({ falharUpsert: true });
  const r = await tratar(pedido("POST", { questoes: [QUESTAO] }), ENV, fetchFn);
  assert.equal(r.status, 502);
  const corpo = await r.json();
  assert.equal(corpo.statusBanco, 500);
  assert.ok(!JSON.stringify(corpo).includes("detalhe interno"));
});
