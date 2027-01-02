import assert from "node:assert/strict";
import { test } from "node:test";
import {
  TEMAS_DISCURSIVA, corrigirDiscursiva, embaralharAlternativas, pontosFracos, questoesDoSimulado, resumoSimulado,
  revisarCartao, vencidos,
} from "./estudo.ts";
import { QUESTOES, QUESTOES_AUTORAIS, QUESTOES_REAIS } from "../dados/questoes.ts";

test("banco: autorais + reais de prova oficial, ligadas a artigo", () => {
  assert.ok(QUESTOES_AUTORAIS.length >= 144, `autorais ${QUESTOES_AUTORAIS.length}`);
  assert.ok(QUESTOES_REAIS.length >= 329, `reais ${QUESTOES_REAIS.length}`);
  assert.equal(QUESTOES.length, QUESTOES_AUTORAIS.length + QUESTOES_REAIS.length);
  for (const q of QUESTOES_AUTORAIS) {
    assert.ok(q.leiId && q.numero && (q.alts.length === 4 || q.alts.length === 5) && q.certa >= 0 && q.certa < q.alts.length, q.id);
  }
  for (const q of QUESTOES_REAIS) {
    assert.equal(q.origem, "real", q.id);
    assert.match(q.fonte ?? "", /Cebraspe|FGV|Instituto AOCP/, q.id);
    assert.ok(q.leiId && q.numero && (q.alts.length === 4 || q.alts.length === 5) && q.certa >= 0 && q.certa < q.alts.length, q.id);
    assert.ok(q.q.length > 20 && q.alts.every((a) => a.length > 2), q.id);
  }
  assert.equal(new Set(QUESTOES.map((q) => q.id)).size, QUESTOES.length);
});

test("SM-2 lite: acertos espaçam, erro volta para amanhã", () => {
  let c = revisarCartao(undefined, "cdc:48", 2, "2027-01-01");
  assert.equal(c.venceEm, "2027-01-02");
  c = revisarCartao(c, "cdc:48", 2, "2027-01-02");
  assert.equal(c.venceEm, "2027-01-05");
  c = revisarCartao(c, "cdc:48", 2, "2027-01-05");
  assert.ok(c.intervaloDias >= 7);
  const erro = revisarCartao(c, "cdc:48", 0, "2027-01-12");
  assert.equal(erro.venceEm, "2027-01-13");
  assert.equal(erro.repeticoes, 0);
});

test("vencidos só traz o que venceu", () => {
  const cartoes = [
    revisarCartao(undefined, "a:1", 2, "2027-01-01"),
    revisarCartao(undefined, "b:2", 2, "2027-01-10"),
  ];
  assert.deepEqual(vencidos(cartoes, "2027-01-02").map((c) => c.chave), ["a:1"]);
});

test("pontos fracos agrupa erro por área e artigo", () => {
  const pf = pontosFracos([
    { questaoId: "1", area: "Consumidor", ref: "CDC · Art. 49", acertou: false, quando: "2027-01-01" },
    { questaoId: "2", area: "Consumidor", ref: "CDC · Art. 42", acertou: true, quando: "2027-01-01" },
    { questaoId: "3", area: "Penal", ref: "CP · Art. 155", acertou: false, quando: "2027-01-01" },
  ]);
  assert.equal(pf.areas.length, 2);
  assert.equal(pf.artigos[0].erros, 1);
});

test("simulado sorteia 10 sem repetir e gira por dia", () => {
  const a = questoesDoSimulado(QUESTOES, "2027-01-01");
  const b = questoesDoSimulado(QUESTOES, "2027-01-02");
  assert.equal(a.length, 10);
  assert.equal(new Set(a.map((q) => q.id)).size, 10);
  assert.notDeepEqual(a.map((q) => q.id), b.map((q) => q.id));
});

test("discursiva por rubrica marca presença e ausência", () => {
  const tema = TEMAS_DISCURSIVA[0];
  const boa = corrigirDiscursiva(
    tema,
    "A consumidora tem direito de arrependimento pelo art. 49 do CDC: comprou fora do estabelecimento, pela internet, e está dentro do prazo de 7 dias do recebimento, podendo desistir sem justificativa, com devolução dos valores pagos. " +
      "A recusa da loja é indevida porque o direito não depende de defeito do produto nem de concordância do fornecedor, bastando a manifestação no prazo legal.",
  );
  assert.ok(boa.itens.every((i) => i.presente));
  assert.ok(boa.nota >= 8);
  const fraca = corrigirDiscursiva(tema, "Acho que ela pode devolver porque sim.");
  assert.ok(fraca.nota < 4);
  assert.ok(fraca.itens.some((i) => !i.presente));
});

test("alternativas embaralhadas corrigem o viés de gabarito", () => {
  const letras = [0, 0, 0, 0, 0];
  for (let dia = 1; dia <= 28; dia += 1) {
    for (const q of QUESTOES) {
      const e = embaralharAlternativas(q, `${q.id}:2027-01-${String(dia).padStart(2, "0")}`);
      assert.equal(e.alts[e.certa], q.alts[q.certa]);
      assert.deepEqual([...e.alts].sort(), [...q.alts].sort());
      letras[e.certa] += 1;
    }
  }
  const total = letras.reduce((a, b) => a + b, 0);
  // Banco misto 4/5 alternativas (lote 2 OAB é 4): a letra E só
  // existe nas de 5, então o equilíbrio é contra o esperado de cada
  // letra, não 20% fixo.
  for (let letra = 0; letra < 5; letra += 1) {
    const esperado = QUESTOES.filter((q) => q.alts.length > letra)
      .reduce((soma, q) => soma + 28 / q.alts.length, 0) / total;
    const obtido = letras[letra] / total;
    assert.ok(Math.abs(obtido - esperado) < 0.03,
      `letra ${letra} fora do equilíbrio: obtido ${obtido.toFixed(3)} esperado ${esperado.toFixed(3)} (${letras})`);
  }
});

test("resumo do simulado (M16): placar, tempo, área e próximo passo reais", () => {
  const qs = [
    { area: "Consumidor", ref: "CDC · Art. 49", leiId: "cdc", numero: "49" },
    { area: "Penal", ref: "CP · Art. 155", leiId: "cp", numero: "155" },
    { area: "Consumidor", ref: "CDC · Art. 42", leiId: "cdc", numero: "42" },
    { area: "Penal", ref: "CP · Art. 157", leiId: "cp", numero: "157" },
  ];
  const r = resumoSimulado(qs, [true, false, false, true], 222);
  assert.equal(r.acertos, 2); assert.equal(r.total, 4); assert.equal(r.erros, 2);
  assert.equal(r.pct, 50); assert.equal(r.tempo, "03:42");
  assert.equal(r.segundosPorQuestao, 56); // 222/4 arredondado
  // empate de erros (1x1): ordem alfabética estável
  assert.deepEqual(r.porArea, [
    { area: "Consumidor", acertos: 1, total: 2 },
    { area: "Penal", acertos: 1, total: 2 },
  ]);
  // próximo passo = primeiro erro, com artigo real para rever
  assert.deepEqual(r.rever, { ref: "CP · Art. 155", leiId: "cp", numero: "155", area: "Penal" });
  // gabarito: sem próximo passo de revisão; área pior vem primeiro
  const g = resumoSimulado(qs, [true, true, true, true], 60);
  assert.equal(g.pct, 100); assert.equal(g.rever, null); assert.equal(g.tempo, "01:00");
  const pior = resumoSimulado(qs, [true, false, true, false], 0);
  assert.equal(pior.porArea[0].area, "Penal"); // 2 erros antes de 0
  assert.equal(pior.tempo, "00:00");
  // vazio não inventa número
  const v = resumoSimulado([], [], 90);
  assert.deepEqual([v.acertos, v.total, v.pct, v.segundosPorQuestao, v.rever], [0, 0, 0, 0, null]);
});
