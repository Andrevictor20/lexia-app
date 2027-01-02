// Regressão do voltar nativo (0.5.0): cada caminho que na 0.4.0
// saía do app agora fecha na ordem folha > pilha > aba > sair.
import { test } from "node:test";
import assert from "node:assert/strict";
import {
  abrirFolha, abrirLeitor, abrirLoginFolha, abrirPerfil, abrirPlano, abrirSpark,
  entrarNoApp, navInicial, trocarAba, voltar, type EstadoNav,
} from "./navegacao.ts";

const noApp = (): EstadoNav => entrarNoApp(navInicial);

test("login raiz sem folha: voltar não consome, sistema sai", () => {
  const r = voltar(navInicial);
  assert.equal(r.consumiu, false);
  assert.equal(r.estado.raiz, "login");
});

test("Início raiz sem folha: voltar não consome, sistema sai", () => {
  const r = voltar(noApp());
  assert.equal(r.consumiu, false);
  assert.equal(r.estado.aba, "inicio");
});

test("aba não-raiz volta ao histórico/Início e consome", () => {
  let e = trocarAba(noApp(), "leis");
  e = trocarAba(e, "estudar");
  let r = voltar(e);
  assert.equal(r.consumiu, true);
  assert.equal(r.estado.aba, "leis");
  r = voltar(r.estado);
  assert.equal(r.estado.aba, "inicio");
  r = voltar(r.estado);
  assert.equal(r.consumiu, false);
});

test("leitor volta à aba de origem, não a Leis fixa", () => {
  for (const origem of ["inicio", "leis", "estudar", "salvos"] as const) {
    const e = abrirLeitor(trocarAba(noApp(), origem), "cdc", 48);
    const r = voltar(e);
    assert.equal(r.consumiu, true, origem);
    assert.equal(r.fechou, "leitor");
    assert.equal(r.estado.aba, origem);
    assert.equal(r.estado.pilha.length, 0);
  }
});

test("spark sobre leitor: voltar fecha só o spark, leitor fica", () => {
  let e = abrirLeitor(trocarAba(noApp(), "salvos"), "cdc", 48);
  e = abrirSpark(e);
  let r = voltar(e);
  assert.equal(r.fechou, "spark");
  assert.equal(r.estado.pilha.length, 1);
  r = voltar(r.estado);
  assert.equal(r.fechou, "leitor");
  assert.equal(r.estado.aba, "salvos");
});

test("folha interna fecha antes da tela empilhada", () => {
  let e = abrirLeitor(noApp(), "cdc", 0);
  e = abrirFolha(e, "sumario");
  const r = voltar(e);
  assert.equal(r.fechou, "folha");
  assert.equal(r.estado.pilha.length, 1);
});

test("plano e login-folha desempilham para a origem", () => {
  let r = voltar(abrirPlano(trocarAba(noApp(), "estudar")));
  assert.equal(r.fechou, "plano");
  assert.equal(r.estado.aba, "estudar");
  r = voltar(abrirLoginFolha(noApp()));
  assert.equal(r.fechou, "login-folha");
  assert.equal(r.estado.aba, "inicio");
});

test("abrir artigo pela fonte do spark troca spark por leitor", () => {
  let e = abrirSpark(trocarAba(noApp(), "leis"));
  e = abrirLeitor(e, "cdc", 48);
  assert.deepEqual(e.pilha.map((i) => i.tipo), ["leitor"]);
  const r = voltar(e);
  assert.equal(r.estado.aba, "leis");
});

test("trocar de aba pela barra limpa a pilha sem órfã", () => {
  let e = abrirSpark(abrirLeitor(noApp(), "cdc", 0));
  e = trocarAba(e, "salvos");
  assert.equal(e.pilha.length, 0);
  assert.equal(e.aba, "salvos");
});

test("não empilha spark/plano duplicado", () => {
  const e = abrirSpark(abrirSpark(abrirPlano(abrirPlano(noApp()))));
  assert.deepEqual(e.pilha.map((i) => i.tipo), ["plano", "spark"]);
});

// Regressão 0.6.0 (bug do Andre na 0.5.1): tocar em Conta voltava
// para o login, porque o botão "Conta" chamava abrirLoginFolha e a
// tela de login substituía o app mesmo logado. Conta agora empilha
// o perfil sobre a aba; login de entrada continua sendo só a raiz.
test("Conta abre perfil sobre a aba, sem login-folha nem trocar a raiz", () => {
  const e = abrirPerfil(noApp());
  assert.deepEqual(e.pilha.map((i) => i.tipo), ["perfil"]);
  assert.equal(e.raiz, "app");
  assert.equal(e.aba, "inicio");
});

test("voltar do perfil desempilha para a aba de origem", () => {
  for (const origem of ["inicio", "leis", "estudar", "salvos"] as const) {
    const r = voltar(abrirPerfil(trocarAba(noApp(), origem)));
    assert.equal(r.consumiu, true, origem);
    assert.equal(r.fechou, "perfil");
    assert.equal(r.estado.aba, origem);
    assert.equal(r.estado.pilha.length, 0);
    assert.equal(r.estado.raiz, "app");
  }
});

test("perfil não empilha duplicado e plano abre a partir dele", () => {
  const e = abrirPlano(abrirPerfil(abrirPerfil(noApp())));
  assert.deepEqual(e.pilha.map((i) => i.tipo), ["perfil", "plano"]);
  const r = voltar(e);
  assert.equal(r.fechou, "plano");
  assert.deepEqual(r.estado.pilha.map((i) => i.tipo), ["perfil"]);
});
