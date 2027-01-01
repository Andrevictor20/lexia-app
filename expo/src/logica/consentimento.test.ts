// Regressão 0.5.1: consentimento de IA revogável/permitível em
// Plano/Privacidade e relido pelo spark ao abrir. Revogar precisa
// valer de verdade (nada sai do aparelho) e não virar pedido novo a
// cada pergunta; permitir de novo precisa liberar sem novo prompt.
import { test } from "node:test";
import assert from "node:assert/strict";
import {
  CHAVE_CONSENTIMENTO_IA,
  gravarConsentimento,
  interpretarConsentimento,
  lerConsentimento,
  podeEnviarExterna,
  precisaPedirConsentimento,
  rotuloConsentimento,
} from "./consentimento.ts";

function armazenamentoFalso(inicial: Record<string, string> = {}) {
  const dados = { ...inicial };
  return {
    dados,
    async getItem(chave: string) { return dados[chave] ?? null; },
    async setItem(chave: string, valor: string) { dados[chave] = valor; },
  };
}

test("só os dois valores gravados contam como decisão", () => {
  assert.equal(interpretarConsentimento("permitiu"), "permitiu");
  assert.equal(interpretarConsentimento("so-aparelho"), "so-aparelho");
  assert.equal(interpretarConsentimento(null), null);
  assert.equal(interpretarConsentimento(""), null);
  assert.equal(interpretarConsentimento("sim"), null);
});

test("revogar bloqueia envio externo e não pede permissão de novo", async () => {
  const arm = armazenamentoFalso({ [CHAVE_CONSENTIMENTO_IA]: "permitiu" });
  assert.equal(podeEnviarExterna(await lerConsentimento(arm)), true);
  // Controle em Plano/Privacidade: revogar grava "so-aparelho".
  assert.equal(await gravarConsentimento(arm, "so-aparelho"), true);
  // Spark relê ao abrir: enxerga a revogação sem reiniciar o app.
  const relido = await lerConsentimento(arm);
  assert.equal(relido, "so-aparelho");
  assert.equal(podeEnviarExterna(relido), false);
  assert.equal(precisaPedirConsentimento(relido, true), false);
  assert.match(rotuloConsentimento(relido), /Revogado/);
});

test("permitir de novo libera o envio e dispensa novo prompt", async () => {
  const arm = armazenamentoFalso({ [CHAVE_CONSENTIMENTO_IA]: "so-aparelho" });
  assert.equal(await gravarConsentimento(arm, "permitiu"), true);
  const relido = await lerConsentimento(arm);
  assert.equal(podeEnviarExterna(relido), true);
  assert.equal(precisaPedirConsentimento(relido, true), false);
  assert.match(rotuloConsentimento(relido), /Permitido/);
});

test("sem decisão, spark pede permissão só se há endpoint externo", () => {
  assert.equal(precisaPedirConsentimento(null, true), true);
  assert.equal(precisaPedirConsentimento(null, false), false);
  assert.equal(podeEnviarExterna(null), false);
  assert.match(rotuloConsentimento(null), /Ainda não decidido/);
});

test("falha de armazenamento não inventa permissão", async () => {
  const quebrado = {
    async getItem(): Promise<string | null> { throw new Error("x"); },
    async setItem(): Promise<void> { throw new Error("x"); },
  };
  assert.equal(await lerConsentimento(quebrado), null);
  assert.equal(await gravarConsentimento(quebrado, "permitiu"), false);
});
