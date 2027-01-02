import { test } from "node:test";
import assert from "node:assert/strict";
import { termosDoArtigo } from "./glossario.ts";

test("detecta termo difícil e explica em linguagem simples", () => {
  const r = termosDoArtigo("A prescrição ocorre em cinco anos, salvo disposição em contrário.");
  assert.equal(r.length, 1);
  assert.equal(r[0].termo, "prescrição");
  assert.match(r[0].simples, /Prazo/);
});

test("sem termo difícil, nada aparece", () => {
  assert.deepEqual(termosDoArtigo("Todos são iguais perante a lei."), []);
});

test("no máximo três termos, para não poluir a leitura", () => {
  const r = termosDoArtigo(
    "Revogado o caput, a sanção e a prescrição e a decadência e o recurso seguem a competência.",
  );
  assert.equal(r.length, 3);
});
