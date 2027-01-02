#!/usr/bin/env node
// Gera supabase/seed-questoes.sql a partir do banco embutido atual
// (expo/src/dados/questoes.ts = autorais + reais), para migrar as
// questões para a tabela public.questoes (supabase/schema-questoes.sql).
//
// Uso:
//   node pipeline/gerar-seed-questoes.mjs [--versao=N] [--saida=caminho]
//
// Lote futuro: depois de acrescentar questões ao banco embutido (ou
// corrigir alguma), rode de novo com --versao maior que a publicada
// e rode o seed gerado no SQL Editor do painel. O upsert é por id e
// nunca rebaixa uma linha que já está numa versão maior no servidor;
// o app baixa só o que tem versao maior que a do cache dele, então
// questão nova/corrigida chega sem novo APK. Correção sem subir a
// versão atualiza o servidor, mas quem já baixou não a recebe na
// atualização incremental (só num download completo da área) — por
// isso lote novo pede --versao nova.
//
// Questão sem origem/fonte no banco embutido (as autorais originais)
// entra rotulada 'autoral' com fonte 'Autoral Lexia': é o que ela é,
// e a tela nunca mostra autoral como se fosse de banca.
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
const versao = Number(args.versao ?? 1);
const saida = args.saida ?? join(raiz, "supabase", "seed-questoes.sql");
if (!Number.isInteger(versao) || versao < 1) {
  console.error("--versao precisa ser inteiro >= 1");
  process.exit(1);
}

const texto = (v) => `'${String(v).replaceAll("'", "''")}'`;
const textoOuNulo = (v) => (v == null || v === "" ? "null" : texto(v));

const ids = new Set();
for (const q of QUESTOES) {
  if (ids.has(q.id)) throw new Error(`id duplicado no banco embutido: ${q.id}`);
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
}

const linha = (q) => {
  const origem = q.origem ?? "autoral";
  const fonte = q.fonte ?? (origem === "autoral" ? "Autoral Lexia" : null);
  return `(${[
    texto(q.id), texto(q.leiId), texto(q.numero), texto(q.ref),
    texto(q.area), texto(q.q), `${texto(JSON.stringify(q.alts))}::jsonb`,
    q.certa, texto(q.porque), texto(origem), textoOuNulo(fonte), versao,
  ].join(", ")})`;
};

const COLUNAS =
  "(id, lei_id, numero, ref, area, enunciado, alternativas, certa, porque, origem, fonte, versao)";
const LOTE = 50;
const porArea = {};
for (const q of QUESTOES) porArea[q.area] = (porArea[q.area] ?? 0) + 1;

const partes = [
  `-- Lexia — seed do banco de questões: ${QUESTOES.length} questões, versão ${versao}.`,
  "-- GERADO por pipeline/gerar-seed-questoes.mjs a partir de",
  "-- expo/src/dados/questoes.ts. Não editar à mão: corrija o banco",
  "-- embutido, gere de novo com --versao maior e rode este arquivo",
  "-- inteiro no SQL Editor do painel DEPOIS de schema-questoes.sql.",
  "-- Upsert por id; linha já publicada em versão maior não rebaixa.",
  `-- Áreas: ${Object.entries(porArea).sort().map(([a, n]) => `${a} ${n}`).join(" · ")}`,
  "",
];
for (let i = 0; i < QUESTOES.length; i += LOTE) {
  const lote = QUESTOES.slice(i, i + LOTE);
  partes.push(
    `insert into public.questoes ${COLUNAS} values`,
    lote.map((q, j) => `  ${linha(q)}${j < lote.length - 1 ? "," : ""}`).join("\n"),
    "on conflict (id) do update set",
    "  lei_id = excluded.lei_id, numero = excluded.numero,",
    "  ref = excluded.ref, area = excluded.area,",
    "  enunciado = excluded.enunciado, alternativas = excluded.alternativas,",
    "  certa = excluded.certa, porque = excluded.porque,",
    "  origem = excluded.origem, fonte = excluded.fonte,",
    "  versao = excluded.versao, atualizado_em = now()",
    "where excluded.versao >= public.questoes.versao;",
    "",
  );
}
partes.push(
  "-- Conferência esperada após rodar:",
  `--   select count(*), max(versao) from public.questoes;  -- ${QUESTOES.length} | ${versao}`,
  "",
);

const sql = partes.join("\n");
writeFileSync(saida, sql);
console.log(
  `seed: ${QUESTOES.length} questões, versão ${versao}, ` +
  `${Buffer.byteLength(sql)} bytes -> ${saida}`,
);
console.log("áreas:", porArea);
