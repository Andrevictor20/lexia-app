// Tema claro/escuro: escolha (sistema por padrão), persistência
// validada, resolução do leitor e contraste WCAG dos pares reais
// nos dois temas. Se um token mudar e quebrar leitura, quebra aqui.
import { test } from "node:test";
import assert from "node:assert/strict";
import { paletaClara, paletaEscura } from "./tokens.ts";
import {
  ESCOLHA_PADRAO, PARES_CONTRASTE, TEMAS_LEITURA, contraste,
  paletaDoEsquema, resolverEsquema, resolverTemaLeitura,
  validarEscolha, validarEscolhaLeitura,
} from "./tema.ts";

test("padrão é seguir o sistema", () => {
  assert.equal(ESCOLHA_PADRAO, "sistema");
  assert.equal(resolverEsquema("sistema", "dark"), "escuro");
  assert.equal(resolverEsquema("sistema", "light"), "claro");
  assert.equal(resolverEsquema("sistema", null), "claro");
  assert.equal(resolverEsquema("sistema", undefined), "claro");
});

test("escolha manual vence o sistema", () => {
  assert.equal(resolverEsquema("escuro", "light"), "escuro");
  assert.equal(resolverEsquema("claro", "dark"), "claro");
});

test("valor guardado inválido volta ao sistema", () => {
  assert.equal(validarEscolha("escuro"), "escuro");
  assert.equal(validarEscolha("claro"), "claro");
  assert.equal(validarEscolha("sistema"), "sistema");
  assert.equal(validarEscolha(null), "sistema");
  assert.equal(validarEscolha("dark"), "sistema");
  assert.equal(validarEscolha(42), "sistema");
});

test("paletas têm exatamente as mesmas chaves", () => {
  assert.deepEqual(
    Object.keys(paletaEscura).sort(),
    Object.keys(paletaClara).sort(),
  );
  assert.equal(paletaDoEsquema("claro"), paletaClara);
  assert.equal(paletaDoEsquema("escuro"), paletaEscura);
});

test("contraste mínimo 4,5:1 nos pares reais, claro e escuro", () => {
  for (const [nome, paleta] of [["claro", paletaClara], ["escuro", paletaEscura]] as const) {
    for (const [texto, fundo] of PARES_CONTRASTE) {
      const razao = contraste(paleta[texto], paleta[fundo]);
      assert.ok(
        razao >= 4.5,
        `${nome}: ${texto} sobre ${fundo} = ${razao.toFixed(2)}:1 (< 4,5)`,
      );
    }
    // Branco sobre preenchimento forte (letra certa/errada,
    // contador, botão de perigo) e tinta escura sobre dourado.
    for (const forte of ["verdeForte", "ambarForte", "vermelhoForte"] as const) {
      assert.ok(contraste("#ffffff", paleta[forte]) >= 4.5, `${nome}: branco sobre ${forte}`);
    }
    assert.ok(contraste("#241a05", paleta.dourado) >= 4.5, `${nome}: texto sobre dourado`);
  }
});

test("escuro é carvão quente (não marinho nem preto frio), sem branco puro", () => {
  // Correções do Andre (2027-01-02): black/cinza sem marinho e
  // depois carvão QUENTE tipo Muse: vermelho >= verde >= azul em
  // toda superfície, spread pequeno (<= 12) para não virar marrom;
  // marinho profundo tinha o azul ~26 acima do vermelho.
  const spread = (hex: string) => {
    const canais = [0, 2, 4].map((i) => parseInt(hex.slice(1 + i, 3 + i), 16));
    return Math.max(...canais) - Math.min(...canais);
  };
  for (const chave of [
    "fundo", "fundoTopo", "superficie", "superficie2", "marinhoFundo",
    "heroi", "linha", "vidro", "vidroForte", "vidroTrilha",
  ] as const) {
    assert.ok(spread(paletaEscura[chave]) <= 12, `${chave} tingida demais: ${paletaEscura[chave]}`);
    const [r, g, b] = [0, 2, 4].map((i) => parseInt(paletaEscura[chave].slice(1 + i, 3 + i), 16));
    assert.ok(r >= g && g >= b, `${chave} fria (não carvão quente): ${paletaEscura[chave]}`);
  }
  // Fundo preto de verdade (quase #000) e tinta suave p/ leitura longa.
  assert.ok(contraste(paletaEscura.fundo, "#000000") <= 1.2);
  assert.notEqual(paletaEscura.tinta, "#ffffff");
  // Superfície um degrau acima do fundo, separada sem glow.
  assert.notEqual(paletaEscura.superficie, paletaEscura.fundo);
  assert.ok(contraste(paletaEscura.tinta, paletaEscura.fundo) >= 7);
  // Leitor escuro no mesmo papel carvão quente.
  assert.ok(spread(TEMAS_LEITURA.escuro.papel) <= 12);
});

test("leitor segue o app no automático e respeita o fixado", () => {
  assert.equal(resolverTemaLeitura("automatico", "escuro"), "escuro");
  assert.equal(resolverTemaLeitura("automatico", "claro"), "claro");
  assert.equal(resolverTemaLeitura("sepia", "escuro"), "sepia");
  assert.equal(resolverTemaLeitura("claro", "escuro"), "claro");
  assert.equal(validarEscolhaLeitura("sepia"), "sepia");
  assert.equal(validarEscolhaLeitura("lixo"), "automatico");
  assert.equal(validarEscolhaLeitura(null), "automatico");
});

test("leitura longa: contraste do papel nos três temas do leitor", () => {
  for (const [nome, p] of Object.entries(TEMAS_LEITURA)) {
    assert.ok(contraste(p.tinta, p.papel) >= 7, `${nome}: tinta/papel`);
    assert.ok(contraste(p.tinta2, p.papel) >= 4.5, `${nome}: tinta2/papel`);
    assert.ok(contraste(p.dourado, p.papel) >= 4.5, `${nome}: dourado/papel`);
    assert.ok(contraste(p.ia, p.papel) >= 4.5, `${nome}: ia/papel`);
    assert.ok(contraste(p.tinta, p.grifo) >= 4.5, `${nome}: tinta/grifo`);
    assert.ok(contraste(p.tinta, p.destaque) >= 4.5, `${nome}: tinta/destaque`);
  }
  // Leitor escuro e tema escuro do app são o mesmo papel.
  assert.equal(TEMAS_LEITURA.escuro.papel, paletaEscura.fundo);
});
