import assert from "node:assert/strict";
import { test } from "node:test";
import { exportarCodigo, lerCodigo, mesclar, type PacoteSync } from "./conta.ts";

const base = (parcial: Partial<PacoteSync>): PacoteSync => ({
  schema: 1, perfil: "Andre", exportadoEm: "2027-01-01T00:00:00.000Z",
  salvos: [], lidos: [], revisados: {}, historico: [], cartoes: [], ...parcial,
});
const item = (leiId: string, indice: number) => ({ leiId, indice, numero: String(indice), em: 1767225600000 });

test("código exporta e volta igual, com acento", () => {
  const pacote = base({ perfil: "André Victor", salvos: [item("cdc", 48)] });
  const codigo = exportarCodigo(pacote);
  assert.ok(codigo.startsWith("LEXIA1."));
  assert.deepEqual(lerCodigo(codigo), pacote);
});

test("código inválido é recusado", () => {
  assert.throws(() => lerCodigo("qualquer coisa"));
  assert.throws(() => lerCodigo("LEXIA1.aGVsbG8="));
});

test("mesclagem une sem apagar local e sem duplicar", () => {
  const local = base({
    salvos: [item("cdc", 48)], lidos: [item("cdc", 41)],
    revisados: { "2027-01-01": ["cdc:48"] },
    historico: [{ questaoId: "cdc-49", area: "Consumidor", ref: "CDC · Art. 49", acertou: true, quando: "2027-01-01" }],
    cartoes: [{ chave: "cdc:48", intervaloDias: 1, facilidade: 2.5, repeticoes: 1, venceEm: "2027-01-02" }],
  });
  const importado = base({
    perfil: "Outro",
    salvos: [item("cdc", 48), item("clt", 57)], lidos: [item("clt", 128)],
    revisados: { "2027-01-01": ["clt:57"] },
    historico: [
      { questaoId: "cdc-49", area: "Consumidor", ref: "CDC · Art. 49", acertou: true, quando: "2027-01-01" },
      { questaoId: "cp-155", area: "Penal", ref: "CP · Art. 155", acertou: false, quando: "2027-01-01" },
    ],
    cartoes: [{ chave: "cdc:48", intervaloDias: 8, facilidade: 2.6, repeticoes: 3, venceEm: "2027-01-10" }],
  });
  const m = mesclar(local, importado);
  assert.equal(m.perfil, "Andre");
  assert.equal(m.salvos.length, 2);
  assert.equal(m.lidos.length, 2);
  assert.deepEqual(m.revisados["2027-01-01"].sort(), ["cdc:48", "clt:57"]);
  assert.equal(m.historico.length, 2);
  assert.equal(m.cartoes[0].venceEm, "2027-01-10");
});
