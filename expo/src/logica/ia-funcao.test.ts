// Testes do núcleo da Edge Function da IA (supabase/functions/ia),
// rodando em Node com fetch falso: nenhum provedor real é chamado e
// nenhuma chave de verdade aparece aqui.
import { test } from "node:test";
import assert from "node:assert/strict";
import { tratar } from "../../../supabase/functions/ia/index.ts";

const FONTES = [{ leiId: "cdc", apelido: "CDC", rotulo: "Art. 49", texto: "sete dias" }];

function pedido(corpo: unknown, cabecalhos: Record<string, string> = { apikey: "publica" }) {
  return new Request("https://exemplo.supabase.co/functions/v1/ia", {
    method: "POST",
    headers: { "content-type": "application/json", ...cabecalhos },
    body: JSON.stringify(corpo),
  });
}

test("sem apikey, recusa antes de chamar o provedor", async () => {
  let chamou = false;
  const r = await tratar(pedido({ pergunta: "posso devolver?", fontes: FONTES }, {}),
    { FREEAI_API_KEY: "segredo-de-teste" },
    async () => { chamou = true; return new Response("{}"); });
  assert.equal(r.status, 401);
  assert.equal(chamou, false);
});

test("sem segredo configurado, responde 503 honesto", async () => {
  const r = await tratar(pedido({ pergunta: "posso devolver?", fontes: FONTES }), {});
  assert.equal(r.status, 503);
});

test("sem pergunta ou sem fontes, responde 400", async () => {
  const env = { FREEAI_API_KEY: "segredo-de-teste" };
  assert.equal((await tratar(pedido({ fontes: FONTES }), env)).status, 400);
  assert.equal((await tratar(pedido({ pergunta: "oi", fontes: [] }), env)).status, 400);
});

test("contrato feliz: devolve {resposta} e manda a chave só no cabeçalho", async () => {
  let visto: { url: string; init: RequestInit } | null = null;
  const r = await tratar(pedido({ pergunta: "posso devolver?", contexto: null, fontes: FONTES }),
    { FREEAI_API_KEY: "segredo-de-teste" },
    async (url, init) => {
      visto = { url: String(url), init: init ?? {} };
      return Response.json({ choices: [{ message: { content: " Pode [CDC · Art. 49]. " } }] });
    });
  assert.equal(r.status, 200);
  assert.deepEqual(await r.json(), { resposta: "Pode [CDC · Art. 49]." });
  assert.match(visto!.url, /freeai\.com\/api\/v1\/chat\/completions$/);
  const cab = visto!.init.headers as Record<string, string>;
  assert.equal(cab.authorization, "Bearer segredo-de-teste");
  assert.doesNotMatch(String(visto!.init.body), /segredo-de-teste/);
});

test("provedor fora do ar ou resposta vazia vira 502, app cai pro local", async () => {
  const env = { FREEAI_API_KEY: "segredo-de-teste" };
  const corpo = { pergunta: "posso devolver?", fontes: FONTES };
  assert.equal((await tratar(pedido(corpo), env,
    async () => new Response("erro", { status: 500 }))).status, 502);
  assert.equal((await tratar(pedido(corpo), env,
    async () => Response.json({ choices: [] }))).status, 502);
  assert.equal((await tratar(pedido(corpo), env,
    async () => { throw new Error("rede"); })).status, 502);
});

test("fonte nula não derruba a função nem perde o CORS", async () => {
  const r = await tratar(pedido({ pergunta: "oi?", fontes: [null] }),
    { FREEAI_API_KEY: "segredo-de-teste" },
    async () => Response.json({ choices: [{ message: { content: "não encontrei" } }] }));
  assert.equal(r.status, 200);
  assert.equal(r.headers.get("access-control-allow-origin"), "*");
});

test("OPTIONS responde CORS com apikey liberado", async () => {
  const r = await tratar(new Request("https://exemplo.supabase.co/functions/v1/ia",
    { method: "OPTIONS" }), {});
  assert.equal(r.status, 200);
  assert.match(r.headers.get("access-control-allow-headers") ?? "", /apikey/);
});
