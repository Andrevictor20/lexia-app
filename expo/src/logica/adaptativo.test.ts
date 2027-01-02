import assert from "node:assert/strict";
import { test } from "node:test";
import {
  ASSUNTOS, BANCAS, CONFIG_PADRAO, OBJETIVOS, TIPOS_QUESTAO,
  assuntoDaQuestao, estatisticas, filtrarPorAssuntos, montarSessao,
  nivelAtual, paraCertoErrado, planoDoDia, rotuloHonestoBanca,
  validarConfig,
} from "./adaptativo.ts";
import type { ConfigEstudo } from "./adaptativo.ts";
import type { RespostaHistorico } from "./estudo.ts";
import { QUESTOES } from "../dados/questoes.ts";

function config(parcial: Partial<ConfigEstudo> = {}): ConfigEstudo {
  return { ...CONFIG_PADRAO, assuntos: [], assuntosProprios: [], ...parcial };
}

function resposta(parcial: Partial<RespostaHistorico> = {}): RespostaHistorico {
  return {
    questaoId: "cf-5",
    area: "Constitucional",
    ref: "CF/88 · Art. 5º",
    acertou: true,
    quando: "2027-01-10",
    ...parcial,
  };
}

test("constantes da API: padrão, objetivos, bancas, tipos e assuntos", () => {
  assert.deepEqual(CONFIG_PADRAO, {
    objetivo: "oab1",
    assuntos: [],
    assuntosProprios: [],
    banca: "cebraspe",
    tipo: "multipla",
    diagnosticoFeito: false,
  });
  assert.deepEqual(
    OBJETIVOS.map((o) => o.rotulo),
    ["OAB · 1ª fase", "OAB · 2ª fase", "Concurso", "Prova da faculdade", "Outro objetivo"],
  );
  assert.deepEqual(
    BANCAS.map((b) => b.rotulo),
    ["Cebraspe", "FGV", "FCC", "Vunesp", "Outra banca"],
  );
  assert.ok(BANCAS.every((b) => b.estilo.length > 10));
  assert.deepEqual(
    TIPOS_QUESTAO.map((t) => t.rotulo),
    ["Múltipla escolha", "Certo ou errado", "Discursiva"],
  );
  assert.deepEqual(
    ASSUNTOS.map((a) => a.id),
    [
      "constitucional", "civil", "penal", "processo-civil", "processo-penal",
      "trabalho", "consumidor", "tributario", "administrativo", "empresarial",
      "previdenciario", "infancia", "social",
    ],
  );
  const porId = new Map(ASSUNTOS.map((a) => [a.id, a]));
  assert.deepEqual(porId.get("constitucional")?.areasBanco, ["Constitucional"]);
  assert.deepEqual(porId.get("processo-civil")?.areasBanco, ["Processo"]);
  assert.deepEqual(porId.get("processo-penal")?.areasBanco, ["Processo"]);
  assert.deepEqual(porId.get("tributario")?.areasBanco, ["Tributário"]);
  assert.deepEqual(porId.get("administrativo")?.areasBanco, ["Administrativo"]);
  assert.deepEqual(porId.get("previdenciario")?.areasBanco, ["Previdenciário"]);
  // Assuntos sugeridos de cada objetivo são ids válidos.
  for (const o of OBJETIVOS) {
    for (const id of o.assuntosSugeridos) assert.ok(porId.has(id), `${o.id}:${id}`);
  }
});

test("assuntoDaQuestao: área direta resolve, Processo é ambíguo (null)", () => {
  assert.equal(assuntoDaQuestao("Constitucional"), "constitucional");
  assert.equal(assuntoDaQuestao("Tributário"), "tributario");
  assert.equal(assuntoDaQuestao("Infância"), "infancia");
  // "Processo" mistura CPC e CPP no banco: não chuta civil nem penal.
  assert.equal(assuntoDaQuestao("Processo"), null);
  assert.equal(assuntoDaQuestao("Área que não existe"), null);
});

test("filtro por assuntos: vazio não filtra, sem questão não casa nada", () => {
  assert.equal(filtrarPorAssuntos(QUESTOES, []).length, QUESTOES.length);
  const constitucional = filtrarPorAssuntos(QUESTOES, ["constitucional"]);
  assert.equal(constitucional.length, QUESTOES.filter((q) => q.area === "Constitucional").length);
  assert.ok(constitucional.length >= 67);
  assert.ok(constitucional.every((q) => q.area === "Constitucional"));
  assert.equal(filtrarPorAssuntos(QUESTOES, ["civil", "penal"]).length,
    QUESTOES.filter((q) => q.area === "Civil" || q.area === "Penal").length);
  assert.equal(filtrarPorAssuntos(QUESTOES, ["processo-civil"]).length,
    QUESTOES.filter((q) => q.area === "Processo").length);
  // Coleta ampla 2027-01-02: Administrativo e Previdenciário ganharam banco real.
  assert.ok(filtrarPorAssuntos(QUESTOES, ["administrativo"]).length >= 22);
  assert.ok(filtrarPorAssuntos(QUESTOES, ["previdenciario"]).length >= 18);
  assert.deepEqual(filtrarPorAssuntos(QUESTOES, ["id-invalido"]), []);
});

test("rotulagem honesta: nunca afirma questão real da banca", () => {
  for (const banca of BANCAS) {
    for (const tipo of TIPOS_QUESTAO) {
      const rotulo = rotuloHonestoBanca(banca.id, tipo.id);
      assert.ok(rotulo.includes("não é questão real"), rotulo);
      assert.ok(rotulo.includes("autoral"), rotulo);
    }
  }
  assert.ok(
    rotuloHonestoBanca("cebraspe", "certo-errado").includes(
      "estilo da banca Cebraspe",
    ),
  );
  assert.ok(rotuloHonestoBanca("fgv", "discursiva").includes("discursivo autoral"));
  assert.ok(rotuloHonestoBanca("outra", "multipla").includes("banca nenhuma"));
});

test("certo/errado determinístico, com os dois casos e explicação", () => {
  const questao = QUESTOES[0];
  const resultados = Array.from({ length: 100 }, (_, i) =>
    paraCertoErrado(questao, `semente-${i}`),
  );
  const certas = resultados.filter((r) => r.correta);
  const erradas = resultados.filter((r) => !r.correta);
  assert.ok(certas.length > 30 && certas.length < 70, `metade/metade: ${certas.length}`);
  assert.ok(erradas.length > 0);
  for (const r of certas) assert.equal(r.afirmacao, questao.alts[questao.certa]);
  for (const r of erradas) {
    assert.ok(questao.alts.includes(r.afirmacao));
    assert.notEqual(r.afirmacao, questao.alts[questao.certa]);
  }
  assert.ok(resultados.every((r) => r.explicacao === questao.porque));
  // Mesma semente, mesmo resultado.
  assert.deepEqual(
    paraCertoErrado(questao, "fixa"),
    paraCertoErrado(questao, "fixa"),
  );
});

test("nível sobe com desempenho e desce quando a taxa recente cai", () => {
  assert.equal(nivelAtual([]), 1);
  const tresDeCinco = [true, true, true, false, false].map((acertou) =>
    resposta({ acertou }),
  );
  assert.equal(nivelAtual(tresDeCinco), 2);
  const oitoDeDez = Array.from({ length: 10 }, (_, i) =>
    resposta({ acertou: i < 8 }),
  );
  assert.equal(nivelAtual(oitoDeDez), 3);
  // Começou bem (10 acertos = nível 3) e caiu: últimas 10 com 4 acertos.
  const caiu = [
    ...Array.from({ length: 9 }, () => resposta({ acertou: true })),
    ...Array.from({ length: 6 }, () => resposta({ acertou: false })),
  ];
  assert.equal(nivelAtual(caiu.slice(0, 10)), 3);
  assert.equal(nivelAtual(caiu), 1);
});

test("sessão prioriza o ponto fraco medido e explica o porquê", () => {
  const historico: RespostaHistorico[] = [
    resposta({ questaoId: "cf-5", acertou: false }),
    resposta({ questaoId: "cf-6", acertou: false }),
    resposta({ questaoId: "cf-1", acertou: false }),
    resposta({ questaoId: "cf-5", acertou: true }),
    resposta({ questaoId: "cf-6", acertou: true }),
    resposta({ questaoId: "cdc-49", area: "Consumidor", ref: "CDC · Art. 49", acertou: true }),
    resposta({ questaoId: "cdc-42", area: "Consumidor", ref: "CDC · Art. 42", acertou: true }),
  ];
  const sessao = montarSessao({
    questoes: QUESTOES,
    historico,
    config: config({ assuntos: ["constitucional", "consumidor"] }),
    hoje: "2027-01-10",
  });
  assert.equal(sessao.questoes.length, 5);
  // As 4 de Constitucional vêm antes; a nunca respondida (cf-37) abre.
  assert.ok(sessao.questoes.slice(0, 4).every((q) => q.area === "Constitucional"));
  assert.equal(sessao.focoAssunto, "constitucional");
  assert.ok(sessao.explicacao.includes("Direito Constitucional"), sessao.explicacao);
  assert.ok(sessao.explicacao.includes("mais erra (3 de 5)"), sessao.explicacao);
  // Determinística: mesma entrada, mesma sessão.
  const deNovo = montarSessao({
    questoes: QUESTOES,
    historico,
    config: config({ assuntos: ["constitucional", "consumidor"] }),
    hoje: "2027-01-10",
  });
  assert.deepEqual(
    deNovo.questoes.map((q) => q.id),
    sessao.questoes.map((q) => q.id),
  );
});

test("sessão sem histórico é diagnóstico; assunto sem questão é vazio honesto", () => {
  const diagnostico = montarSessao({
    questoes: QUESTOES,
    historico: [],
    config: config({ assuntos: ["civil"] }),
    hoje: "2027-01-10",
  });
  assert.equal(diagnostico.questoes.length, 5);
  assert.ok(diagnostico.questoes.every((q) => q.area === "Civil"));
  assert.ok(diagnostico.explicacao.includes("Diagnóstico"), diagnostico.explicacao);
  assert.equal(diagnostico.nivel, 1);

  const vazia = montarSessao({
    questoes: QUESTOES,
    historico: [],
    config: config({ assuntos: ["etica-profissional"] }),
    hoje: "2027-01-10",
  });
  assert.deepEqual(vazia.questoes, []);
  assert.equal(vazia.focoAssunto, null);
  assert.ok(vazia.explicacao.includes("etica-profissional"), vazia.explicacao);
  assert.ok(
    vazia.explicacao.includes("ainda não há questão"),
    vazia.explicacao,
  );
});

test("plano do dia: revisão vencida, foco no ponto fraco e discursiva", () => {
  const historico = [
    resposta({ acertou: false }),
    resposta({ acertou: false }),
    resposta({ acertou: true }),
  ];
  const plano = planoDoDia({
    historico,
    config: config({ objetivo: "oab2", assuntos: ["constitucional"] }),
    revisoesVencidas: 2,
  });
  assert.ok(plano.titulo.includes("OAB · 2ª fase"), plano.titulo);
  assert.ok(plano.passos.some((p) => p.includes("2 cartões vencidos")), plano.passos.join(" | "));
  assert.ok(
    plano.passos.some((p) => p.includes("Direito Constitucional") && p.includes("2 de 3")),
    plano.passos.join(" | "),
  );
  assert.ok(plano.passos.some((p) => p.includes("discursiva")), plano.passos.join(" | "));

  const comeco = planoDoDia({
    historico: [],
    config: config({ assuntosProprios: ["Ética profissional"] }),
    revisoesVencidas: 0,
  });
  assert.ok(comeco.passos.some((p) => p.includes("diagnóstico")), comeco.passos.join(" | "));
  assert.ok(
    comeco.passos.some((p) => p.includes("Ética profissional")),
    comeco.passos.join(" | "),
  );

  const semQuestao = planoDoDia({
    historico: [resposta({ area: "Civil", questaoId: "cc-186" })],
    config: config({ assuntos: ["etica-profissional"], diagnosticoFeito: true }),
    revisoesVencidas: 0,
  });
  assert.ok(
    semQuestao.passos.some((p) => p.includes("ainda não tem questão")),
    semQuestao.passos.join(" | "),
  );
});

test("estatísticas vazias: estado honesto, 7 dias zerados, revisão vencida", () => {
  const stats = estatisticas(
    [],
    [
      { chave: "cdc:49", intervaloDias: 1, facilidade: 2.5, repeticoes: 1, venceEm: "2027-01-09" },
      { chave: "cdc:42", intervaloDias: 3, facilidade: 2.5, repeticoes: 2, venceEm: "2027-01-20" },
    ],
    "2027-01-10",
  );
  assert.equal(stats.vazio, true);
  assert.equal(stats.total, 0);
  assert.equal(stats.taxa, 0);
  assert.deepEqual(stats.porAssunto, []);
  assert.deepEqual(stats.porBanca, []);
  assert.equal(stats.porDia.length, 7);
  assert.equal(stats.porDia[0].dia, "2027-01-04");
  assert.equal(stats.porDia[6].dia, "2027-01-10");
  assert.ok(stats.porDia.every((d) => d.total === 0 && d.acertos === 0));
  assert.equal(stats.sequenciaDias, 0);
  assert.equal(stats.revisoesVencidas, 1);
});

test("estatísticas reais por assunto, área, banca, tipo, dia e sequência", () => {
  const historico: RespostaHistorico[] = [
    // Histórico antigo, sem assunto/banca/tipo: não inventa banca.
    resposta({ quando: "2027-01-06", acertou: false }),
    resposta({ quando: "2027-01-08", acertou: true, banca: "cebraspe", tipo: "certo-errado" }),
    resposta({ quando: "2027-01-09", acertou: false, banca: "cebraspe", tipo: "certo-errado" }),
    resposta({
      questaoId: "cpp-312", area: "Processo", ref: "CPP · Art. 312",
      quando: "2027-01-10", acertou: true,
      assunto: "processo-penal", banca: "fgv", tipo: "multipla",
    }),
    resposta({
      questaoId: "cpc-300", area: "Processo", ref: "CPC · Art. 300",
      quando: "2027-01-10", acertou: false,
    }),
  ];
  const stats = estatisticas(historico, [], "2027-01-10");
  assert.equal(stats.vazio, false);
  assert.equal(stats.total, 5);
  assert.equal(stats.acertos, 2);
  assert.equal(stats.taxa, 0.4);

  const constitucional = stats.porAssunto.find((a) => a.assunto === "constitucional");
  assert.equal(constitucional?.rotulo, "Direito Constitucional");
  assert.equal(constitucional?.total, 3);
  assert.equal(constitucional?.acertos, 1);
  // Processo sem assunto gravado fica "Processo"; com assunto, resolve.
  assert.equal(stats.porAssunto.find((a) => a.assunto === "processo-penal")?.total, 1);
  assert.equal(stats.porAssunto.find((a) => a.assunto === "Processo")?.total, 1);
  assert.equal(stats.porArea.find((a) => a.area === "Processo")?.total, 2);

  // Banca/tipo só dos registros que têm o campo (3 de 5).
  assert.equal(stats.porBanca.reduce((s, b) => s + b.total, 0), 3);
  assert.equal(stats.porBanca.find((b) => b.banca === "cebraspe")?.total, 2);
  assert.equal(stats.porTipo.find((t) => t.tipo === "certo-errado")?.acertos, 1);
  assert.equal(stats.porTipo.find((t) => t.tipo === "multipla")?.total, 1);

  assert.equal(stats.porDia.length, 7);
  assert.deepEqual(
    stats.porDia.find((d) => d.dia === "2027-01-07"),
    { dia: "2027-01-07", total: 0, acertos: 0 },
  );
  assert.deepEqual(
    stats.porDia.find((d) => d.dia === "2027-01-10"),
    { dia: "2027-01-10", total: 2, acertos: 1 },
  );
  // Respondeu 08, 09 e 10: sequência de 3 (o dia 06 ficou isolado).
  assert.equal(stats.sequenciaDias, 3);

  // Hoje ainda sem resposta: a sequência conta até ontem, sem quebrar.
  const ateOntem = estatisticas(historico.slice(0, 3), [], "2027-01-10");
  assert.equal(ateOntem.sequenciaDias, 2);
});

test("validarConfig: lixo vira padrão, ids inválidos são filtrados", () => {
  for (const lixo of [null, undefined, "lixo", 42, true, [], ["civil"]]) {
    assert.deepEqual(validarConfig(lixo), CONFIG_PADRAO);
  }
  assert.notEqual(validarConfig(null), CONFIG_PADRAO);
  assert.deepEqual(
    validarConfig({
      objetivo: "nao-existe",
      banca: 123,
      tipo: null,
      assuntos: "civil",
      assuntosProprios: "Ética",
      diagnosticoFeito: "sim",
    }),
    CONFIG_PADRAO,
  );

  const valida = validarConfig({
    objetivo: "concurso",
    banca: "fgv",
    tipo: "certo-errado",
    assuntos: ["civil", "invalido", "civil", 123, "penal"],
    assuntosProprios: ["  Ética profissional  ", "", "   ", 5, "Ética profissional"],
    diagnosticoFeito: true,
  });
  assert.deepEqual(valida, {
    objetivo: "concurso",
    assuntos: ["civil", "penal"],
    assuntosProprios: ["Ética profissional"],
    banca: "fgv",
    tipo: "certo-errado",
    diagnosticoFeito: true,
  });

  const muitos = validarConfig({
    assuntosProprios: Array.from({ length: 30 }, (_, i) => `Assunto ${i}`),
  });
  assert.equal(muitos.assuntosProprios.length, 20);
});
