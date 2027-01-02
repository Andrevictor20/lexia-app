import assert from "node:assert/strict";
import test from "node:test";
import { decidirEntrada } from "./entrada.ts";
import { entrarNoApp, navInicial, sairParaLogin, voltar } from "./navegacao.ts";

const base = {
  clerkLigado: true,
  sessaoCarregada: true,
  logado: false,
  esperaEsgotada: false,
};

test("sem sessão, só login: não há entrada sem conta", () => {
  assert.equal(decidirEntrada(base), "login");
  assert.equal(decidirEntrada({ ...base, esperaEsgotada: true }), "login");
});

test("sessão existente entra direto, sem passar pelo login", () => {
  assert.equal(decidirEntrada({ ...base, logado: true }), "app");
});

test("sair da conta volta ao login e não deixa usar", () => {
  // Logado no app, sai: sessão cai e a decisão volta a ser login.
  assert.equal(decidirEntrada({ ...base, logado: false }), "login");
  const noApp = entrarNoApp(navInicial);
  const saiu = sairParaLogin(noApp);
  assert.equal(saiu.raiz, "login");
  assert.deepEqual(saiu.pilha, []);
});

test("voltar nativo no login não entra no app: raiz sai do app", () => {
  const r = voltar(sairParaLogin(entrarNoApp(navInicial)));
  assert.equal(r.consumiu, false);
  assert.equal(r.estado.raiz, "login");
});

test("confirmando sessão não pisca login; demorando, login", () => {
  assert.equal(decidirEntrada({ ...base, sessaoCarregada: false }), "carregando");
  assert.equal(
    decidirEntrada({ ...base, sessaoCarregada: false, esperaEsgotada: true }),
    "login",
  );
});

test("sem Clerk configurado, login honesto sem saída sem conta", () => {
  assert.equal(
    decidirEntrada({ ...base, clerkLigado: false, sessaoCarregada: false }),
    "login",
  );
});
