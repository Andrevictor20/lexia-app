// Testes do núcleo da Edge Function importar-questoes (zero
// intervenção): fetch falso simula repo público + PostgREST.
// Nenhuma rede, nenhum segredo de verdade.
// Rodar: node --test supabase/functions/importar-questoes/index.test.ts
import { test } from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { tratar, validarLote, URL_LOTE, URL_MANIFESTO } from "./index.ts";

const ENV = {
  SUPABASE_URL: "https://exemplo.supabase.co",
  SUPABASE_SERVICE_ROLE_KEY: "chave-servico-falsa",
};

const QUESTAO = {
  id: "cdc-49", leiId: "cdc", numero: "49", ref: "CDC · Art. 49",
  area: "Consumidor", q: "Comprou online e arrependeu. Ela:",
  alts: ["Não pode.", "Pode em 7 dias.", "Pode em 30 dias.", "Só com acordo."],
  certa: 1, porque: "Arrependimento em 7 dias.",
};

function loteTexto(versao, questoes) {
  return JSON.stringify({ versao, questoes });
}
function manifestoDe(texto, versao, total) {
  return { versao, total, sha256: createHash("sha256").update(texto).digest("hex") };
}

function mundoFalso({
  versaoLote = 2, questoes = [QUESTAO], totalBanco = 1,
  maxVersaoBanco = 1, falharUpsert = false, hashErrado = false,
} = {}) {
  const texto = loteTexto(versaoLote, questoes);
  const manifesto = manifestoDe(texto, versaoLote, questoes.length);
  if (hashErrado) manifesto.sha256 = "0".repeat(64);
  let total = totalBanco;
  let maxVersao = maxVersaoBanco;
  const chamadas = [];
  const upserts = [];
  const fetchFn = async (url, init = {}) => {
    const u = String(url);
    chamadas.push(u);
    if (u === URL_MANIFESTO) return Response.json(manifesto);
    if (u === URL_LOTE) return new Response(texto);
    if (init.method === "POST") {
      if (falharUpsert) return new Response("detalhe interno", { status: 500 });
      const linhas = JSON.parse(String(init.body));
      upserts.push(linhas);
      total = Math.max(total, questoes.length);
      maxVersao = Math.max(maxVersao ?? 0, linhas[0].versao);
      return Response.json(linhas.map((l) => ({ id: l.id })));
    }
    if (u.includes("order=versao.desc")) {
      return Response.json(maxVersao === null ? [] : [{ versao: maxVersao }]);
    }
    return new Response("[]", {
      headers: { "content-range": total === 0 ? "*/0" : `0-0/${total}` },
    });
  };
  return { chamadas, upserts, fetchFn };
}

function pedido(metodo) {
  return new Request(
    "https://exemplo.supabase.co/functions/v1/importar-questoes",
    { method: metodo },
  );
}

test("método fora de GET/POST: 405; sem banco configurado: 503", async () => {
  const { fetchFn } = mundoFalso();
  assert.equal((await tratar(pedido("DELETE"), ENV, fetchFn)).status, 405);
  assert.equal((await tratar(pedido("GET"), {}, fetchFn)).status, 503);
});

test("GET devolve total e maxVersao sem token nenhum", async () => {
  const { fetchFn } = mundoFalso({ totalBanco: 649, maxVersaoBanco: 1 });
  const r = await tratar(pedido("GET"), ENV, fetchFn);
  assert.equal(r.status, 200);
  assert.deepEqual(await r.json(), { total: 649, maxVersao: 1 });
});

test("POST importa da fonte fixa e confere a contagem", async () => {
  const { chamadas, upserts, fetchFn } = mundoFalso();
  const r = await tratar(pedido("POST"), ENV, fetchFn, { reiniciarTrava: true });
  assert.equal(r.status, 200);
  const corpo = await r.json();
  assert.equal(corpo.importado, true);
  assert.equal(corpo.versao, 2);
  assert.equal(corpo.gravadas, 1);
  assert.equal(corpo.total, 1);
  assert.equal(corpo.maxVersao, 2);
  assert.ok(chamadas.includes(URL_MANIFESTO));
  assert.ok(chamadas.includes(URL_LOTE));
  const linha = upserts[0][0];
  assert.equal(linha.enunciado, QUESTAO.q);
  assert.equal(linha.origem, "autoral");
  assert.equal(linha.fonte, "Autoral Lexia");
});

test("banco já na versão: não baixa o lote nem grava (idempotente)", async () => {
  const { chamadas, upserts, fetchFn } = mundoFalso({
    versaoLote: 2, totalBanco: 925, maxVersaoBanco: 2, questoes: [QUESTAO],
  });
  const r = await tratar(pedido("POST"), ENV, fetchFn, { reiniciarTrava: true });
  const corpo = await r.json();
  assert.equal(corpo.importado, false);
  assert.equal(upserts.length, 0);
  assert.ok(!chamadas.includes(URL_LOTE));
});

test("lote mais velho que o publicado: 409 sem gravar", async () => {
  const { upserts, fetchFn } = mundoFalso({
    versaoLote: 1, totalBanco: 925, maxVersaoBanco: 2,
  });
  const r = await tratar(pedido("POST"), ENV, fetchFn, { reiniciarTrava: true });
  assert.equal(r.status, 409);
  assert.equal(upserts.length, 0);
});

test("hash do lote divergente do manifesto: 502 sem gravar", async () => {
  const { upserts, fetchFn } = mundoFalso({ hashErrado: true });
  const r = await tratar(pedido("POST"), ENV, fetchFn, { reiniciarTrava: true });
  assert.equal(r.status, 502);
  assert.equal(upserts.length, 0);
});

test("questão inválida no lote: recusa inteiro, sem gravar metade", async () => {
  const ruim = { ...QUESTAO, id: "x-1", certa: 9 };
  const { upserts, fetchFn } = mundoFalso({ questoes: [QUESTAO, ruim] });
  const r = await tratar(pedido("POST"), ENV, fetchFn, { reiniciarTrava: true });
  assert.equal(r.status, 400);
  assert.equal(upserts.length, 0);
});

test("trava de intervalo: segunda importação seguida recebe 429", async () => {
  let relogio = 1000000;
  const a = mundoFalso();
  const r1 = await tratar(pedido("POST"), ENV, a.fetchFn,
    { reiniciarTrava: true, agora: () => relogio });
  assert.equal(r1.status, 200);
  relogio += 5000;
  const b = mundoFalso({ versaoLote: 3, totalBanco: 1, maxVersaoBanco: 2 });
  const r = await tratar(pedido("POST"), ENV, b.fetchFn, { agora: () => relogio });
  assert.equal(r.status, 429);
  assert.ok(Number(r.headers.get("retry-after")) > 0);
});

test("banco falhando no upsert: 502 sem repassar detalhe interno", async () => {
  const { fetchFn } = mundoFalso({ falharUpsert: true });
  const r = await tratar(pedido("POST"), ENV, fetchFn, { reiniciarTrava: true });
  assert.equal(r.status, 502);
  assert.ok(!(await r.text()).includes("detalhe interno"));
});

test("validarLote: real sem fonte e id repetido são recusados", () => {
  const real = { ...QUESTAO, id: "r-1", origem: "real" };
  assert.ok("erros" in validarLote({ versao: 2, questoes: [real] }));
  assert.ok("erros" in validarLote({ versao: 2, questoes: [QUESTAO, QUESTAO] }));
  assert.ok("linhas" in validarLote({ versao: 2, questoes: [QUESTAO] }));
});
