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

test("retorno do Google: espera esgotada não pisca o login", () => {
  assert.equal(
    decidirEntrada({
      ...base, sessaoCarregada: false, esperaEsgotada: true,
      loginEmAndamento: true,
    }),
    "carregando",
  );
  // Sessão confirmada sem login (cancelou no Google): login normal.
  assert.equal(
    decidirEntrada({ ...base, sessaoCarregada: true, loginEmAndamento: true }),
    "login",
  );
});

test("sem Clerk configurado, login honesto sem saída sem conta", () => {
  assert.equal(
    decidirEntrada({ ...base, clerkLigado: false, sessaoCarregada: false }),
    "login",
  );
});

import { decidirTransicao } from "./entrada.ts";

test("depois do login não repete a abertura: boas-vindas", () => {
  assert.equal(
    decidirTransicao({ anterior: "login", atual: "app", loginEmAndamento: false }),
    "boas-vindas",
  );
});

test("retorno do Google com app reiniciado: boas-vindas, sem abertura", () => {
  assert.equal(
    decidirTransicao({ anterior: null, atual: "app", loginEmAndamento: true }),
    "boas-vindas",
  );
  assert.equal(
    decidirTransicao({ anterior: "carregando", atual: "app", loginEmAndamento: true }),
    "boas-vindas",
  );
});

test("arranque a frio com sessão existente: abertura da marca", () => {
  assert.equal(
    decidirTransicao({ anterior: null, atual: "app", loginEmAndamento: false }),
    "abertura",
  );
  assert.equal(
    decidirTransicao({ anterior: "carregando", atual: "app", loginEmAndamento: false }),
    "abertura",
  );
});

test("sair para o login e ficar no app não disparam transição", () => {
  assert.equal(
    decidirTransicao({ anterior: "app", atual: "login", loginEmAndamento: false }),
    "nenhuma",
  );
  assert.equal(
    decidirTransicao({ anterior: "app", atual: "app", loginEmAndamento: false }),
    "nenhuma",
  );
});
