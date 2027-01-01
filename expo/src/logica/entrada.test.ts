import assert from "node:assert/strict";
import test from "node:test";
import { decidirEntrada } from "./entrada.ts";

const base = {
  clerkLigado: true,
  sessaoCarregada: true,
  logado: false,
  escolheuSemConta: false,
  esperaEsgotada: false,
};

test("sem sessão, a primeira tela é login", () => {
  assert.equal(decidirEntrada(base), "login");
});

test("sessão existente entra direto, sem passar pelo login", () => {
  assert.equal(decidirEntrada({ ...base, logado: true }), "app");
});

test("continuar sem conta entra com tudo liberado", () => {
  assert.equal(decidirEntrada({ ...base, escolheuSemConta: true }), "app");
});

test("confirmando sessão não pisca login; demorando, login com saída", () => {
  assert.equal(
    decidirEntrada({ ...base, sessaoCarregada: false }),
    "carregando",
  );
  assert.equal(
    decidirEntrada({ ...base, sessaoCarregada: false, esperaEsgotada: true }),
    "login",
  );
});

test("sem Clerk configurado, login honesto com saída sem conta", () => {
  assert.equal(
    decidirEntrada({ ...base, clerkLigado: false, sessaoCarregada: false }),
    "login",
  );
});
