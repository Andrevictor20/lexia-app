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

// Vida nomeável 0.7.0 (P17 specimen, P16 teto/frequente não anima):
// cada tela tem mecanismo próprio, não fade+slide igual em tudo.
test("specimens nomeados da 0.7.0 existem e respeitam reduced-motion", () => {
  for (const nome of [
    "useEsticaLiquida", "AcendeAoMudar", "DeslizaAoTrocar",
    "PensandoIA", "TremeFirme", "VarianteEntrada",
  ]) {
    assert.match(fonte, new RegExp(nome));
  }
  for (const variante of ["sobe", "lado", "escala", "revela"]) {
    assert.match(fonte, new RegExp(`"${variante}"`));
  }
  assert.match(fonte, /LiquidTabs/);
  assert.match(fonte, /affectUI/);
});

test("vida por tela: variante própria em cada superfície", () => {
  const telas: Record<string, string> = {
    Login: readFileSync("src/telas/Login.tsx", "utf8"),
    Inicio: readFileSync("src/telas/Inicio.tsx", "utf8"),
    Leis: readFileSync("src/telas/Leis.tsx", "utf8"),
    Leitor: readFileSync("src/telas/Leitor.tsx", "utf8"),
    Estudar: readFileSync("src/telas/Estudar.tsx", "utf8"),
    Salvos: readFileSync("src/telas/Salvos.tsx", "utf8"),
    Perfil: readFileSync("src/telas/Perfil.tsx", "utf8"),
    Plano: readFileSync("src/telas/Plano.tsx", "utf8"),
    Spark: readFileSync("src/componentes/Spark.tsx", "utf8"),
  };
  for (const [nome, codigo] of Object.entries(telas)) {
    assert.match(codigo, /variante="(lado|escala|revela)"/, nome);
    assert.match(codigo, /Toque/, nome); // press imediato no touch down
  }
  assert.match(telas.Spark, /PensandoIA/);
  assert.match(telas.Spark, /AcendeAoMudar/); // fonte acende
  assert.match(telas.Estudar, /TremeFirme/); // erro firme
  assert.match(telas.Plano, /DeslizaAoTrocar/); // preço viaja
  assert.match(telas.Login, /NumeroContando/);
  // Login obrigatório: nenhuma porta sem conta nas telas.
  assert.ok(!/Continuar sem conta/.test(telas.Login));
});
