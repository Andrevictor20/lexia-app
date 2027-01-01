// Regressão do motion premium (0.1.4): springs nomeados, reduced-motion
// e a Folha reagindo ao fechamento externo do pai (defeito pego pelo
// verificador independente em 2027-01-01).
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const fonte = readFileSync("src/componentes/motion.tsx", "utf8");

test("springs nomeados da d3-motion-replica existem", () => {
  for (const nome of ["press", "snappy", "suave", "gesto", "pop"]) {
    assert.match(fonte, new RegExp(`${nome}: \\{ stiffness:`));
  }
});

test("reduced-motion e driver nativo em tudo", () => {
  assert.match(fonte, /isReduceMotionEnabled/);
  assert.match(fonte, /reduceMotionChanged/);
  assert.ok(!/useNativeDriver: false/.test(fonte));
});

test("folha fecha quando o pai fecha por fora", () => {
  assert.match(fonte, /else if \(montada && !fechando\.current\)/);
});

test("sem blur pesado nem elevation em translúcido", () => {
  assert.ok(!/BlurView/.test(fonte));
  assert.ok(!/elevation: [1-9]/.test(fonte));
});
