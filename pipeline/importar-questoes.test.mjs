// Testes do script de importação sem rede: fatiamento, argumentos
// e o fluxo de lotes com fetch falso.
// Rodar: node --test pipeline/importar-questoes.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import {
  analisarArgs, fatiarEmLotes, importarQuestoes, URL_PADRAO,
} from "./importar-questoes.mjs";
import { QUESTOES } from "../expo/src/dados/questoes.ts";
import { validarLote } from "../supabase/functions/importar-questoes/index.ts";

const TOKEN = "token-de-teste-bem-longo-123456";
const questoesFalsas = (n) =>
  Array.from({ length: n }, (_, i) => ({ id: `q-${i}` }));

test("fatiarEmLotes: 123 em lotes de 50 -> 50/50/23, ordem preservada", () => {
  const lotes = fatiarEmLotes(questoesFalsas(123), 50);
  assert.deepEqual(lotes.map((l) => l.length), [50, 50, 23]);
  assert.equal(lotes[0][0].id, "q-0");
  assert.equal(lotes[2][22].id, "q-122");
  assert.deepEqual(fatiarEmLotes([], 50), []);
  assert.throws(() => fatiarEmLotes([1], 0));
  assert.throws(() => fatiarEmLotes([1], 101));
});

test("analisarArgs: padrões e validações", () => {
  const padrao = analisarArgs([]);
  assert.equal(padrao.versao, 1);
  assert.equal(padrao.lote, 50);
  assert.equal(padrao.url, URL_PADRAO);
  assert.match(padrao.url, /gnfmfydyrtmhgxmvafim\.supabase\.co\/functions\/v1\/importar-questoes$/);
  const cheio = analisarArgs(["--versao=2", "--lote=25", "--dry-run", "--forcar"]);
  assert.deepEqual(
    [cheio.versao, cheio.lote, cheio.dryRun, cheio.forcar], [2, 25, true, true],
  );
  assert.throws(() => analisarArgs(["--versao=0"]));
  assert.throws(() => analisarArgs(["--lote=101"]));
  assert.throws(() => analisarArgs(["--token=nao-pode"]));
});

// Função falsa: GET devolve total/maxVersao configuráveis, POST
// confirma gravadas = recebidas. Registra tamanhos e cabeçalhos.
function funcaoFalsa({ maxVersao = null, falharPrimeiroPost = false, statusPost = 200 } = {}) {
  const posts = [];
  let total = 0;
  let jaFalhou = false;
  const fetchFn = async (url, init = {}) => {
    assert.equal(init.headers["x-import-token"], TOKEN);
    if (init.method === "GET") {
      return Response.json({ total, maxVersao });
    }
    const corpo = JSON.parse(init.body);
    posts.push(corpo.questoes.length);
    if (falharPrimeiroPost && !jaFalhou) {
      jaFalhou = true;
      return Response.json({ erro: "instável" }, { status: 500 });
    }
    if (statusPost !== 200) {
      return Response.json({ erro: "não autorizado" }, { status: statusPost });
    }
    total += corpo.questoes.length;
    return Response.json({
      recebidas: corpo.questoes.length, gravadas: corpo.questoes.length,
      versao: corpo.versao, total,
    });
  };
  return { posts, fetchFn };
}

test("fluxo completo: GET antes, lotes de 50, conferência final", async () => {
  const { posts, fetchFn } = funcaoFalsa();
  const logs = [];
  const r = await importarQuestoes({
    questoes: questoesFalsas(123), token: TOKEN, versao: 1,
    fetchFn, log: (l) => logs.push(l), esperar: async () => {},
  });
  assert.deepEqual(posts, [50, 50, 23]);
  assert.deepEqual([r.lotes, r.gravadas, r.total], [3, 123, 123]);
  assert.ok(logs.some((l) => l.includes("lote 1/3")));
  assert.ok(logs.some((l) => l.includes("conferência final: total=123")));
  assert.ok(!logs.join("\n").includes(TOKEN), "token nunca vai para o log");
});

test("retry em 500 transitório, sem duplicar lote", async () => {
  const { posts, fetchFn } = funcaoFalsa({ falharPrimeiroPost: true });
  const r = await importarQuestoes({
    questoes: questoesFalsas(10), token: TOKEN,
    fetchFn, log: () => {}, esperar: async () => {},
  });
  assert.equal(r.gravadas, 10);
  assert.deepEqual(posts, [10, 10]); // 1ª tentativa falhou, 2ª gravou
});

test("401 não tem retry: para na hora", async () => {
  const { posts, fetchFn } = funcaoFalsa({ statusPost: 401 });
  await assert.rejects(
    importarQuestoes({
      questoes: questoesFalsas(10), token: TOKEN,
      fetchFn, log: () => {}, esperar: async () => {},
    }),
    /401/,
  );
  assert.equal(posts.length, 1);
});

test("versão menor que a publicada barra antes de gravar; --forcar libera", async () => {
  const { posts, fetchFn } = funcaoFalsa({ maxVersao: 5 });
  await assert.rejects(
    importarQuestoes({
      questoes: questoesFalsas(10), token: TOKEN, versao: 1,
      fetchFn, log: () => {}, esperar: async () => {},
    }),
    /rebaixaria/,
  );
  assert.equal(posts.length, 0);
  const r = await importarQuestoes({
    questoes: questoesFalsas(10), token: TOKEN, versao: 1, forcar: true,
    fetchFn, log: () => {}, esperar: async () => {},
  });
  assert.equal(r.gravadas, 10);
});

test("banco embutido inteiro passa na validação da função, lote a lote", () => {
  // Guarda permanente: se uma questão nova entrar fora do formato,
  // este teste quebra aqui — não no meio da importação real.
  const ids = new Set(QUESTOES.map((q) => q.id));
  assert.equal(ids.size, QUESTOES.length, "ids únicos no banco embutido");
  for (const lote of fatiarEmLotes(QUESTOES, 50)) {
    const r = validarLote({ versao: 1, questoes: lote });
    assert.ok("linhas" in r, JSON.stringify(r.erros?.slice(0, 3)));
    assert.equal(r.linhas.length, lote.length);
  }
});
