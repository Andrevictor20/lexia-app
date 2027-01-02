#!/usr/bin/env node
// Gera o lote JSON de questões que a Edge Function
// importar-questoes busca sozinha no repositório público
// (zero intervenção, 2027-01-02): data/questoes.json com todas as
// questões do banco embutido + data/questoes-manifest.json pequeno
// {versao, total, sha256} para a função conferir antes de baixar
// o lote inteiro e pular a importação quando já está atual.
//
// Uso: node pipeline/gerar-lote-questoes.mjs --versao=N
// Lote novo/correção: rode com --versao maior que a publicada,
// publique os dois arquivos no lexia-app e dispare a função
// (POST sem corpo). Nada de colar seed no painel.
import { createHash } from "node:crypto";
import { writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { QUESTOES } from "../expo/src/dados/questoes.ts";

const raiz = join(dirname(fileURLToPath(import.meta.url)), "..");
const args = Object.fromEntries(
  process.argv.slice(2).map((a) => {
    const [chave, valor] = a.replace(/^--/, "").split("=");
    return [chave, valor ?? "true"];
  }),
);
const versao = Number(args.versao ?? 0);
if (!Number.isInteger(versao) || versao < 1) {
  console.error("--versao precisa ser inteiro >= 1");
  process.exit(1);
}

const ids = new Set();
for (const q of QUESTOES) {
  if (ids.has(q.id)) throw new Error(`id duplicado: ${q.id}`);
  ids.add(q.id);
  if (!Array.isArray(q.alts) || q.alts.length < 4 || q.alts.length > 5) {
    throw new Error(`${q.id}: alternativas fora de 4-5`);
  }
  if (!(q.certa >= 0 && q.certa < q.alts.length)) {
    throw new Error(`${q.id}: gabarito fora das alternativas`);
  }
  for (const campo of ["leiId", "numero", "ref", "area", "q", "porque"]) {
    if (!String(q[campo] ?? "").trim()) throw new Error(`${q.id}: ${campo} vazio`);
  }
  if (q.origem === "real" && !String(q.fonte ?? "").trim()) {
    throw new Error(`${q.id}: questão real sem fonte`);
  }
}

const lote = JSON.stringify({ versao, questoes: QUESTOES });
const sha256 = createHash("sha256").update(lote).digest("hex");
writeFileSync(join(raiz, "data", "questoes.json"), lote);
// Partes de até ~2 MB: o push pelo conector GitHub recusa corpo
// grande (413 com lote de 4,9 MB no lote 14), então o lote também
// sai fatiado e a função importar-questoes busca as partes.
const partes = [];
let atual = [];
let bytesAtual = 0;
for (const q of QUESTOES) {
  const b = Buffer.byteLength(JSON.stringify(q)) + 1;
  if (atual.length && bytesAtual + b > 2_000_000) {
    partes.push(atual); atual = []; bytesAtual = 0;
  }
  atual.push(q); bytesAtual += b;
}
if (atual.length) partes.push(atual);
const manifestoPartes = partes.map((qs, i) => {
  const texto = JSON.stringify({ versao, questoes: qs });
  const arquivo = `questoes-parte-${i + 1}.json`;
  writeFileSync(join(raiz, "data", arquivo), texto);
  return { arquivo, total: qs.length,
    sha256: createHash("sha256").update(texto).digest("hex") };
});
writeFileSync(
  join(raiz, "data", "questoes-manifest.json"),
  JSON.stringify({ versao, total: QUESTOES.length, sha256, partes: manifestoPartes }, null, 2) + "\n",
);
console.log(
  `lote gerado: versao=${versao} total=${QUESTOES.length} ` +
  `bytes=${Buffer.byteLength(lote)} sha256=${sha256.slice(0, 12)}…`,
);
