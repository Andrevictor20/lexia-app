// Prova do banco de questões offline: baixar autenticado em lotes
// com progresso -> usar sem rede (fetch proibido) -> atualizar só
// por versao maior -> apagar e voltar ao embutido. Fetch e storage
// simulados; o servidor falso fala PostgREST (select/area/versao/
// limit/offset) como o Supabase de verdade.
import { test } from "node:test";
import assert from "node:assert/strict";
import type { Questao } from "../dados/questoes.ts";
import {
  apagarDownload, baixarQuestoes, carregarBancoQuestoes,
  consultarCatalogo, estadoDownload, formatarTamanho,
  lerQuestoesCache, mesclarBanco, type Armazenamento,
} from "./questoes-offline.ts";

const cfg = { url: "https://exemplo.supabase.co", chavePublica: "sb_publishable_x" };

function linha(id: string, area: string, versao = 1, enunciado?: string) {
  return {
    id, lei_id: "cdc", numero: "49", ref: "CDC · Art. 49", area,
    enunciado: enunciado ?? `Enunciado de ${id} com tamanho suficiente.`,
    alternativas: ["A certa", "B", "C", "D"], certa: 0,
    porque: `Porque ${id} é assim, com fundamento no artigo.`,
    origem: "autoral", fonte: "Autoral Lexia", versao,
  };
}

const SERVIDOR = [
  linha("q1", "Consumidor"), linha("q2", "Consumidor"),
  linha("q3", "Civil"), linha("q4", "Civil"), linha("q5", "Penal"),
];

// Servidor falso: exige Bearer (sem token, 401 como o RLS faria) e
// aplica os filtros que a lógica manda.
function servidorFalso(linhas: ReturnType<typeof linha>[], opcoes: { falharNaPagina?: number } = {}) {
  const chamadas: string[] = [];
  let paginasQuestoes = 0;
  const buscar = (async (url: string, init?: RequestInit) => {
    chamadas.push(url);
    const headers = (init?.headers ?? {}) as Record<string, string>;
    if (headers.authorization !== "Bearer token-clerk" || !headers.apikey) {
      return { ok: false, status: 401, json: async () => ({}) };
    }
    const u = new URL(url);
    let resultado = [...linhas];
    const area = u.searchParams.get("area");
    if (area?.startsWith("in.(")) {
      const nomes = area.slice(4, -1).split(",").map((n) => n.replaceAll('"', ""));
      resultado = resultado.filter((l) => nomes.includes(l.area));
    }
    const versao = u.searchParams.get("versao");
    if (versao?.startsWith("gt.")) {
      resultado = resultado.filter((l) => l.versao > Number(versao.slice(3)));
    }
    resultado.sort((a, b) => a.id.localeCompare(b.id));
    const select = u.searchParams.get("select") ?? "";
    if (select !== "area,versao") {
      paginasQuestoes += 1;
      if (opcoes.falharNaPagina === paginasQuestoes) {
        return { ok: false, status: 500, json: async () => ({}) };
      }
    }
    const offset = Number(u.searchParams.get("offset") ?? 0);
    const limit = Number(u.searchParams.get("limit") ?? 1000);
    const pagina = resultado.slice(offset, offset + limit).map((l) =>
      select === "area,versao" ? { area: l.area, versao: l.versao } : l,
    );
    return { ok: true, status: 200, json: async () => pagina };
  }) as unknown as typeof fetch;
  return { buscar, chamadas };
}

function storageFalso(): Armazenamento & { mapa: Map<string, string> } {
  const mapa = new Map<string, string>();
  return {
    mapa,
    getItem: async (c) => mapa.get(c) ?? null,
    setItem: async (c, v) => { mapa.set(c, v); },
    removeItem: async (c) => { mapa.delete(c); },
  };
}

const EMBUTIDO: Questao[] = [{
  id: "q1", leiId: "cdc", numero: "49", ref: "CDC · Art. 49",
  area: "Consumidor", q: "Versão embutida antiga da q1, longa o bastante.",
  alts: ["A", "B", "C", "D"], certa: 0, porque: "Explicação embutida da q1.",
}];

test("catálogo: total, áreas, versão e tamanho estimado", async () => {
  const { buscar } = servidorFalso(SERVIDOR);
  const catalogo = await consultarCatalogo(cfg, "token-clerk", buscar);
  assert.equal(catalogo.total, 5);
  assert.equal(catalogo.versaoMaxima, 1);
  assert.deepEqual(
    catalogo.areas.map((a) => [a.area, a.quantidade]),
    [["Civil", 2], ["Consumidor", 2], ["Penal", 1]],
  );
  assert.ok(catalogo.bytesEstimados > 0);
});

test("baixar -> offline -> apagar, com progresso por lote", async () => {
  const storage = storageFalso();
  const { buscar } = servidorFalso(SERVIDOR);
  const progressos: { baixadas: number; total: number }[] = [];
  const estado = await baixarQuestoes(
    { cfg, token: "token-clerk", storage, buscar },
    { tamanhoLote: 2, aoProgresso: (p) => progressos.push({ ...p }) },
  );
  assert.equal(estado.total, 5);
  assert.equal(estado.versaoMaxima, 1);
  assert.ok(estado.bytes > 0);
  assert.deepEqual(progressos, [
    { baixadas: 2, total: 5 }, { baixadas: 4, total: 5 }, { baixadas: 5, total: 5 },
  ]);

  // Sem rede: leitura do cache e montagem do banco não chamam fetch
  // (aqui nem existe fetch para chamar) e o cache manda por id.
  const cache = await lerQuestoesCache(storage);
  assert.equal(cache.length, 5);
  const banco = await carregarBancoQuestoes(storage, EMBUTIDO);
  assert.equal(banco.doCache, 5);
  assert.equal(banco.questoes.length, 5);
  assert.match(banco.questoes.find((q) => q.id === "q1")!.q, /Enunciado de q1/);

  // Apagar devolve o app ao banco embutido.
  const depois = await apagarDownload(storage);
  assert.equal(depois.total, 0);
  assert.equal(storage.mapa.size, 0);
  const semCache = await carregarBancoQuestoes(storage, EMBUTIDO);
  assert.equal(semCache.doCache, 0);
  assert.deepEqual(semCache.questoes, EMBUTIDO);
});

test("baixar por área preserva as outras e apagar uma área só tira ela", async () => {
  const storage = storageFalso();
  const { buscar } = servidorFalso(SERVIDOR);
  await baixarQuestoes({ cfg, token: "token-clerk", storage, buscar }, { areas: ["Civil"] });
  let estado = await estadoDownload(storage);
  assert.deepEqual(estado.areas.map((a) => a.area), ["Civil"]);
  await baixarQuestoes({ cfg, token: "token-clerk", storage, buscar }, { areas: ["Penal"] });
  estado = await estadoDownload(storage);
  assert.equal(estado.total, 3);
  estado = await apagarDownload(storage, ["Civil"]);
  assert.deepEqual(estado.areas.map((a) => a.area), ["Penal"]);
  assert.equal((await lerQuestoesCache(storage)).length, 1);
});

test("atualização por versao: só baixa o lote novo e mescla por id", async () => {
  const storage = storageFalso();
  await baixarQuestoes(
    { cfg, token: "token-clerk", storage, buscar: servidorFalso(SERVIDOR).buscar },
    {},
  );
  // Lote futuro: q2 corrigida e q6 nova, ambas versão 2.
  const servidorNovo = [
    ...SERVIDOR.filter((l) => l.id !== "q2"),
    linha("q2", "Consumidor", 2, "Enunciado corrigido da q2, versão nova."),
    linha("q6", "Penal", 2),
  ];
  const { buscar, chamadas } = servidorFalso(servidorNovo);
  const estado = await baixarQuestoes(
    { cfg, token: "token-clerk", storage, buscar },
    { somenteAtualizacoes: true, tamanhoLote: 100 },
  );
  assert.equal(estado.total, 6);
  assert.equal(estado.versaoMaxima, 2);
  const cache = await lerQuestoesCache(storage);
  assert.match(cache.find((q) => q.id === "q2")!.q, /corrigido/);
  assert.ok(cache.some((q) => q.id === "q6"));
  // A consulta de questões pediu só versao maior que a do cache.
  assert.ok(chamadas.some((u) => u.includes("versao=gt.1")));
});

test("sem token não tenta baixar (login obrigatório)", async () => {
  const storage = storageFalso();
  const { buscar, chamadas } = servidorFalso(SERVIDOR);
  await assert.rejects(
    baixarQuestoes({ cfg, token: null, storage, buscar }, {}),
    /Entre na sua conta/,
  );
  assert.equal(chamadas.length, 0);
});

test("falha no meio do download preserva o cache anterior", async () => {
  const storage = storageFalso();
  await baixarQuestoes(
    { cfg, token: "token-clerk", storage, buscar: servidorFalso(SERVIDOR).buscar },
    { areas: ["Civil"] },
  );
  const { buscar } = servidorFalso(SERVIDOR, { falharNaPagina: 2 });
  await assert.rejects(
    baixarQuestoes({ cfg, token: "token-clerk", storage, buscar }, { tamanhoLote: 2 }),
    /respondeu 500/,
  );
  const estado = await estadoDownload(storage);
  assert.deepEqual(estado.areas.map((a) => a.area), ["Civil"]);
  assert.equal((await lerQuestoesCache(storage)).length, 2);
});

test("mesclarBanco e formatarTamanho", () => {
  assert.deepEqual(mesclarBanco(EMBUTIDO, []), EMBUTIDO);
  assert.equal(formatarTamanho(0), "0 KB");
  assert.equal(formatarTamanho(598_470), "584 KB");
  assert.equal(formatarTamanho(1_572_864), "1,5 MB");
});
