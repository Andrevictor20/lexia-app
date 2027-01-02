// Integridade do banco de questões (coleta ampla 2027-01-02):
// toda questão, real ou autoral, liga a artigo existente do pacote,
// gabarito dentro das alternativas e origem rotulada sem fingir.
import { test } from "node:test";
import assert from "node:assert/strict";
import { QUESTOES, QUESTOES_AUTORAIS, QUESTOES_REAIS } from "./questoes.ts";
// leis.json direto: pacote.ts nasce vazio e só carrega após o
// primeiro quadro (login rápido), não serve para o teste.
import leisJson from "./leis.json" with { type: "json" };
const pacote = leisJson as unknown as {
  leis: Record<string, { artigos: { numero: string }[] }>;
};

test("banco: contagem e origem rotulada", () => {
  assert.ok(QUESTOES_REAIS.length >= 329, `reais: ${QUESTOES_REAIS.length}`);
  assert.ok(QUESTOES_AUTORAIS.length >= 144, `autorais: ${QUESTOES_AUTORAIS.length}`);
  assert.equal(QUESTOES.length, QUESTOES_REAIS.length + QUESTOES_AUTORAIS.length);
  for (const q of QUESTOES_REAIS) {
    assert.equal(q.origem, "real", q.id);
    assert.match(q.fonte ?? "", /Cebraspe|FGV|Instituto AOCP/, q.id);
  }
  for (const q of QUESTOES_AUTORAIS) {
    if (q.fonte) assert.match(q.fonte, /Autoral Lexia/, q.id);
  }
});

test("banco: artigo existe, gabarito válido, sem duplicata", () => {
  const ids = new Set<string>();
  for (const q of QUESTOES) {
    assert.ok(!ids.has(q.id), `id duplicado ${q.id}`);
    ids.add(q.id);
    const lei = pacote.leis[q.leiId];
    assert.ok(lei, `${q.id}: lei ${q.leiId} fora do pacote`);
    assert.ok(
      lei.artigos.some((a) => String(a.numero) === String(q.numero)),
      `${q.id}: artigo ${q.numero} não existe em ${q.leiId}`,
    );
    assert.ok(q.alts.length === 4 || q.alts.length === 5, `${q.id}: alternativas`);
    assert.ok(q.certa >= 0 && q.certa < q.alts.length, `${q.id}: gabarito`);
    assert.equal(new Set(q.alts.map((a) => a.trim())).size, q.alts.length, `${q.id}: alternativa repetida`);
    assert.ok(q.q.trim().length >= 30 && q.porque.trim().length >= 20, `${q.id}: texto curto`);
  }
});
