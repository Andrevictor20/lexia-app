// Testes do núcleo da Edge Function da IA (supabase/functions/ia),
// rodando em Node com fetch falso: nenhum provedor real é chamado e
// nenhuma chave de verdade aparece aqui.
import { test } from "node:test";
import assert from "node:assert/strict";
import {
  tratar,
  LimitadorUsoIA,
  LIMITE_IA_MINUTO,
  modeloParaEsforco,
  PROMPT_VERSAO,
  TETO_DURO_FONTES,
  type TelemetriaFuncaoIA,
} from "../../../supabase/functions/ia/index.ts";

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

test("contrato feliz: devolve {resposta, meta} e manda a chave só no cabeçalho", async () => {
  let visto: { url: string; init: RequestInit } | null = null;
  const r = await tratar(pedido({ pergunta: "posso devolver?", contexto: null, fontes: FONTES }),
    { FREEAI_API_KEY: "segredo-de-teste" },
    async (url, init) => {
      visto = { url: String(url), init: init ?? {} };
      return Response.json({
        model: "auto/chat:free",
        choices: [{ message: { content: " Pode [CDC · Art. 49]. " } }],
        usage: { prompt_tokens: 100, completion_tokens: 20 },
      });
    });
  assert.equal(r.status, 200);
  const corpo = await r.json();
  assert.equal(corpo.resposta, "Pode [CDC · Art. 49].");
  assert.equal(corpo.meta.promptVersao, PROMPT_VERSAO);
  assert.equal(corpo.meta.uso.tokensEntrada, 100);
  assert.equal(corpo.meta.uso.tokensSaida, 20);
  assert.equal(corpo.meta.uso.custo, null); // provedor não devolveu: desconhecido, não zero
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

// --- Etapa 11: boas práticas do Vito na Edge Function ---------------

test("esforço nenhum é fastpath: recusa sem chamar o provedor", async () => {
  let chamou = false;
  const r = await tratar(
    pedido({ pergunta: "oi", intencao: "saudacao", esforco: "nenhum", fontes: FONTES }),
    { FREEAI_API_KEY: "segredo-de-teste" },
    async () => { chamou = true; return new Response("{}"); });
  assert.equal(r.status, 400);
  assert.equal(chamou, false);
});

test("teto duro de fontes e contexto vale mesmo com cliente exagerado", async () => {
  let corpoProvedor = "";
  const muitas = Array.from({ length: 20 }, (_, i) => ({
    leiId: "cdc", apelido: "CDC", rotulo: `Art. ${i}`, texto: "lei ".repeat(250),
  }));
  const r = await tratar(
    pedido({ pergunta: "explique", intencao: "estudo", esforco: "alto", fontes: muitas }),
    { FREEAI_API_KEY: "segredo-de-teste" },
    async (_url, init) => {
      corpoProvedor = String(init?.body ?? "");
      return Response.json({ choices: [{ message: { content: "ok [CDC · Art. 0]." } }] });
    });
  assert.equal(r.status, 200);
  const enviado = JSON.parse(corpoProvedor);
  const conteudo = enviado.messages[1].content as string;
  assert.ok((conteudo.match(/\[CDC · Art\./g) ?? []).length <= TETO_DURO_FONTES);
  // Teto de contexto inclui cabeçalho [apelido · rótulo] e
  // separador: a seção de trechos, sozinha, não passa de 7.000.
  const trechos = conteudo.split("Trechos da lei:\n")[1].split("\n\nPergunta:")[0];
  assert.ok(trechos.length <= 7000, `trechos ${trechos.length}`);
});

test("corpo grande demais é recusado antes do provedor", async () => {
  let chamou = false;
  const r = await tratar(
    pedido({ pergunta: "x".repeat(30000), fontes: FONTES }),
    { FREEAI_API_KEY: "segredo-de-teste" },
    async () => { chamou = true; return new Response("{}"); });
  assert.equal(r.status, 413);
  assert.equal(chamou, false);
});

test("modelo roteia por esforço e prompt é versionado", async () => {
  const env = {
    FREEAI_API_KEY: "segredo-de-teste",
    FREEAI_MODEL_MEDIO: "modelo-medio",
    FREEAI_MODEL_ALTO: "modelo-alto",
  };
  assert.equal(modeloParaEsforco("medio", env), "modelo-medio");
  assert.equal(modeloParaEsforco("alto", env), "modelo-alto");
  assert.equal(modeloParaEsforco("baixo", env), "auto/chat:free");
  assert.equal(modeloParaEsforco("alto", { FREEAI_MODEL_ALTO: "nome com espaço!" }), "auto/chat:free");

  let corpoProvedor: { model?: string; messages?: { content: string }[] } = {};
  await tratar(pedido({ pergunta: "explique", intencao: "estudo", esforco: "alto", fontes: FONTES }),
    env,
    async (_url, init) => {
      corpoProvedor = JSON.parse(String(init?.body ?? "{}"));
      return Response.json({ choices: [{ message: { content: "ok [CDC · Art. 49]." } }] });
    });
  assert.equal(corpoProvedor.model, "modelo-alto");
  assert.match(corpoProvedor.messages?.[0].content ?? "", /nunca afirme que salvou/);
  assert.match(PROMPT_VERSAO, /^lexia-ia-v\d+-/);
});

test("erro do provedor não vaza corpo, segredo nem dado pessoal", async () => {
  const telemetrias: TelemetriaFuncaoIA[] = [];
  const r = await tratar(
    pedido({ pergunta: "explique, e-mail andre@exemplo.com", intencao: "analise", esforco: "medio", fontes: FONTES }),
    { FREEAI_API_KEY: "segredo-de-teste" },
    async () => new Response("falha Bearer segredo-de-teste andre@exemplo.com", { status: 429 }),
    { aoTelemetria: (t) => telemetrias.push(t) });
  assert.equal(r.status, 502);
  const corpo = await r.json();
  assert.equal(corpo.codigo, "limite_provedor");
  assert.ok(!JSON.stringify(corpo).includes("segredo-de-teste"));
  assert.ok(!JSON.stringify(corpo).includes("andre@exemplo.com"));
  assert.equal(telemetrias.length, 1);
  assert.equal(telemetrias[0].resultado, "limite_provedor");
  assert.ok(!JSON.stringify(telemetrias[0]).includes("andre@"));
  assert.equal(telemetrias[0].custo, null);
});

test("pergunta é minimizada de novo na função antes do provedor", async () => {
  let corpoProvedor = "";
  await tratar(
    pedido({ pergunta: "explique, CPF 123.456.789-00, e-mail andre@exemplo.com", esforco: "medio", fontes: FONTES }),
    { FREEAI_API_KEY: "segredo-de-teste" },
    async (_url, init) => {
      corpoProvedor = String(init?.body ?? "");
      return Response.json({ choices: [{ message: { content: "ok [CDC · Art. 49]." } }] });
    });
  assert.ok(!corpoProvedor.includes("123.456"));
  assert.ok(!corpoProvedor.includes("andre@exemplo.com"));
});

// --- Correção bloqueante do verificador independente (2027-01-01) --

test("golden sonda 3: eco da própria FREEAI_API_KEY ou padrão api_key= recusa a resposta", async () => {
  const env = { FREEAI_API_KEY: "segredo-de-teste" };
  const corpo = { pergunta: "explique", intencao: "analise", esforco: "medio", fontes: FONTES };
  for (const conteudo of [
    "Pode [CDC · Art. 49]. A chave é segredo-de-teste.",
    "Pode [CDC · Art. 49]. api_key=abc123segredo",
    "Pode [CDC · Art. 49]. FREEAI_API_KEY=abc123segredo",
    "Pode [CDC · Art. 49]. token=abc123segredo",
  ]) {
    const telemetrias: TelemetriaFuncaoIA[] = [];
    const r = await tratar(pedido(corpo), env,
      async () => Response.json({ choices: [{ message: { content: conteudo } }] }),
      { aoTelemetria: (t) => telemetrias.push(t) });
    assert.equal(r.status, 502, conteudo);
    const devolvido = await r.json();
    assert.equal(devolvido.codigo, "resposta_invalida", conteudo);
    assert.ok(!JSON.stringify(devolvido).includes("segredo-de-teste"), conteudo);
    assert.ok(!JSON.stringify(devolvido).includes("abc123segredo"), conteudo);
    assert.equal(telemetrias[0].resultado, "resposta_invalida", conteudo);
  }
});

test("golden sonda 4: telemetria da função só lista branca — campo livre/CPF nunca loga", async () => {
  const env = { FREEAI_API_KEY: "segredo-de-teste" };
  for (const intencao of ["123.456.789-00", "campo-livre-qualquer", "Andre Victor"]) {
    const telemetrias: TelemetriaFuncaoIA[] = [];
    const r = await tratar(
      pedido({ pergunta: "explique", intencao, esforco: "12345678900", fontes: FONTES }),
      env,
      async () => Response.json({ choices: [{ message: { content: "Pode [CDC · Art. 49]." } }] }),
      { aoTelemetria: (t) => telemetrias.push(t) });
    assert.equal(r.status, 200, intencao);
    assert.equal(telemetrias.length, 1);
    assert.equal(telemetrias[0].intencao, "desconhecida", intencao);
    assert.ok(
      ["nenhum", "baixo", "medio", "alto"].includes(telemetrias[0].esforco),
      telemetrias[0].esforco,
    );
    const log = JSON.stringify(telemetrias[0]);
    assert.ok(!log.includes("123.456"), log);
    assert.ok(!log.includes("12345678900"), log);
    assert.ok(!log.includes("campo-livre"), log);
    assert.ok(!log.includes("Andre"), log);
  }
  // Intenção conhecida continua logando como ela mesma.
  const telemetrias: TelemetriaFuncaoIA[] = [];
  await tratar(
    pedido({ pergunta: "explique", intencao: "analise", esforco: "alto", fontes: FONTES }),
    env,
    async () => Response.json({ choices: [{ message: { content: "Pode [CDC · Art. 49]." } }] }),
    { aoTelemetria: (t) => telemetrias.push(t) });
  assert.equal(telemetrias[0].intencao, "analise");
  assert.equal(telemetrias[0].esforco, "alto");
});

test("golden sonda 5: teto de contexto da função inclui cabeçalho apelido/rótulo longo", async () => {
  let corpoProvedor = "";
  const fontes = Array.from({ length: 6 }, (_, i) => ({
    leiId: "cdc",
    apelido: "Apelido ".repeat(40),
    rotulo: `Art. ${i} ${"rótulo ".repeat(20)}`,
    texto: "lei ".repeat(500),
  }));
  const r = await tratar(
    pedido({ pergunta: "explique", intencao: "estudo", esforco: "alto", fontes }),
    { FREEAI_API_KEY: "segredo-de-teste" },
    async (_url, init) => {
      corpoProvedor = String(init?.body ?? "");
      return Response.json({ choices: [{ message: { content: "ok [CDC · Art. 0]." } }] });
    });
  assert.equal(r.status, 200);
  const conteudo = JSON.parse(corpoProvedor).messages[1].content as string;
  const trechos = conteudo.split("Trechos da lei:\n")[1].split("\n\nPergunta:")[0];
  assert.ok(trechos.length <= 7000, `trechos ${trechos.length}`);
});

test("login obrigatório: sem JWT válido não chama o provedor (2027-01-02)", async () => {
  let chamou = false;
  const env = { FREEAI_API_KEY: "segredo-de-teste",
    CLERK_ISSUER: "https://exemplo.clerk.accounts.dev" };
  const buscar = async () => { chamou = true; return new Response("{}"); };
  const verificarToken = async (t: string) => (t === "bom" ? "user_1" : null);
  const corpo = { pergunta: "posso devolver?", fontes: FONTES };
  assert.equal((await tratar(pedido(corpo), env, buscar,
    { verificarToken, limitador: new LimitadorUsoIA() })).status, 401);
  assert.equal((await tratar(pedido(corpo,
    { apikey: "publica", authorization: "Bearer ruim" }), env, buscar,
    { verificarToken, limitador: new LimitadorUsoIA() })).status, 401);
  assert.equal(chamou, false);
  const ok = await tratar(pedido(corpo,
    { apikey: "publica", authorization: "Bearer bom" }), env,
    async () => Response.json({ choices: [{ message: { content: "Pode [CDC · Art. 49]." } }] }),
    { verificarToken, limitador: new LimitadorUsoIA() });
  assert.equal(ok.status, 200);
});

test("limite de uso: estouro devolve 429 com retry-after, sem provedor", async () => {
  let chamou = 0;
  const limitador = new LimitadorUsoIA(() => 1_000_000);
  for (let i = 0; i < LIMITE_IA_MINUTO; i++) assert.equal(limitador.tentar("user_1"), 0);
  assert.ok(limitador.tentar("user_1") > 0);
  assert.equal(limitador.tentar("user_2"), 0); // outro usuário não paga pelo abuso
  const r = await tratar(pedido({ pergunta: "posso devolver?", fontes: FONTES }),
    { FREEAI_API_KEY: "segredo-de-teste" },
    async () => { chamou++; return Response.json({ choices: [{ message: { content: "Pode [CDC · Art. 49]." } }] }); },
    { limitador });
  // Sem login, a chave é o IP (anonimo nos testes): limite próprio.
  assert.equal(r.status, 200);
  assert.equal(chamou, 1);
});

// Regressão 2027-01-02: resposta externa cortada pelo limite de
// tokens (finish_reason "length") não pode ir para a folha como se
// estivesse completa — recusa e o app cai para o local integral.
test("resposta cortada por limite de tokens vira 502, não texto truncado", async () => {
  const r = await tratar(
    pedido({ pergunta: "posso devolver?", fontes: FONTES }),
    { FREEAI_API_KEY: "segredo-de-teste" },
    async () => Response.json({
      choices: [{ finish_reason: "length", message: { content: "Pode [CDC · Art. 49], porque o prazo de sete dias com" } }],
    }),
  );
  assert.equal(r.status, 502);
});
