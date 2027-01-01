#!/usr/bin/env node
// Copia o pacote do pipeline (../../data/) para o bundle do Expo
// (src/dados/leis.json), para o app funcionar offline.
// Uso: npm run atualizar-dados
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const aqui = dirname(fileURLToPath(import.meta.url));
const dadosDir = join(aqui, "..", "..", "data");
const manifestPath = join(dadosDir, "manifest.json");
if (!existsSync(manifestPath)) {
  console.error(`Pacote não encontrado em ${manifestPath}. Gere o pacote no pipeline primeiro.`);
  process.exit(1);
}
const manifest = JSON.parse(readFileSync(manifestPath, "utf8"));
const leis = {};
for (const item of manifest.leis) {
  const arquivo = join(dadosDir, item.arquivo || `leis/${item.id}.json`);
  leis[item.id] = JSON.parse(readFileSync(arquivo, "utf8"));
}
const destino = join(aqui, "..", "src", "dados", "leis.json");
writeFileSync(destino, JSON.stringify({ manifest, leis }));
const total = Object.values(leis).reduce((s, l) => s + l.artigos.length, 0);
console.log(`OK: ${manifest.leis.length} leis, ${total} artigos, pacote ${manifest.versao} -> src/dados/leis.json`);
