#!/usr/bin/env node
// Importa o banco de questões embutido (expo/src/dados/questoes.ts)
// para public.questoes no Supabase, em lotes pequenos via Edge
// Function importar-questoes — sem colar seed SQL gigante no
// painel (ver supabase/README-importar-questoes.md).
//
// Uso:
//   LEXIA_IMPORT_TOKEN=<segredo> node pipeline/importar-questoes.mjs [--versao=N]
//   node pipeline/importar-questoes.mjs --dry-run   (só confere, sem rede)
//
// O token vem SÓ da variável de ambiente LEXIA_IMPORT_TOKEN (o
// mesmo valor do segredo IMPORT_TOKEN da função): nunca de arquivo,
// argumento ou chat, e nunca é impresso. Rodar de novo é seguro:
// upsert por id, sem duplicar. Lote novo de questões pede --versao
// maior que a publicada (o app baixa o que tem versão maior que a
// do cache); o script barra rebaixar a versão sem --forcar.
import { pathToFileURL } from "node:url";
import { QUESTOES } from "../expo/src/dados/questoes.ts";

export const URL_PADRAO =
  "https://gnfmfydyrtmhgxmvafim.supabase.co/functions/v1/importar-questoes";
export const TAMANHO_LOTE_PADRAO = 50;
const MAX_LOTE = 100; // teto da função; lote maior é recusado lá
const TENTATIVAS = 3;

export function fatiarEmLotes(itens, tamanho) {
  if (!Number.isInteger(tamanho) || tamanho < 1 || tamanho > MAX_LOTE) {
    throw new Error(`tamanho de lote precisa ser inteiro entre 1 e ${MAX_LOTE}`);
  }
  const lotes = [];
  for (let i = 0; i < itens.length; i += tamanho) {
    lotes.push(itens.slice(i, i + tamanho));
  }
  return lotes;
}

export function analisarArgs(argv) {
  const args = {
    versao: 1, lote: TAMANHO_LOTE_PADRAO, url: URL_PADRAO,
    dryRun: false, forcar: false,
  };
  for (const a of argv) {
    if (a === "--dry-run") args.dryRun = true;
    else if (a === "--forcar") args.forcar = true;
    else if (a.startsWith("--versao=")) args.versao = Number(a.slice(9));
    else if (a.startsWith("--lote=")) args.lote = Number(a.slice(7));
    else if (a.startsWith("--url=")) args.url = a.slice(6);
    else throw new Error(`argumento desconhecido: ${a}`);
  }
  if (!Number.isInteger(args.versao) || args.versao < 1) {
    throw new Error("--versao precisa ser inteiro >= 1");
  }
  if (!Number.isInteger(args.lote) || args.lote < 1 || args.lote > MAX_LOTE) {
    throw new Error(`--lote precisa ser inteiro entre 1 e ${MAX_LOTE}`);
  }
  if (!/^https?:\/\//.test(args.url)) throw new Error("--url inválida");
  return args;
}

const dormir = (ms) => new Promise((r) => setTimeout(r, ms));

// Uma chamada com retry simples: repete só falha de rede ou 5xx
// (transitório); 4xx é erro nosso (token, validação) e para na
// hora, com a mensagem da função — que nunca contém o token.
async function chamar(fetchFn, url, token, init, esperar) {
  let ultimoErro;
  for (let tentativa = 1; tentativa <= TENTATIVAS; tentativa++) {
    try {
      const r = await fetchFn(url, {
        ...init,
        headers: { "x-import-token": token, ...(init.headers ?? {}) },
        signal: AbortSignal.timeout(30_000),
      });
      const corpo = await r.json().catch(() => null);
      if (r.ok) return corpo;
      const erro = new Error(
        `função respondeu ${r.status}: ${corpo?.erro ?? "sem detalhe"}` +
        (corpo?.detalhes ? ` ${JSON.stringify(corpo.detalhes)}` : ""),
      );
      erro.status = r.status;
      if (r.status < 500) throw erro;
      ultimoErro = erro;
    } catch (e) {
      if (e.status && e.status < 500) throw e;
      ultimoErro = e;
    }
    if (tentativa < TENTATIVAS) await esperar(tentativa * 1500);
  }
  throw ultimoErro;
}

export async function importarQuestoes({
  questoes, token, url = URL_PADRAO, versao = 1,
  tamanhoLote = TAMANHO_LOTE_PADRAO, forcar = false,
  fetchFn = fetch, log = console.log, esperar = dormir,
}) {
  const lotes = fatiarEmLotes(questoes, tamanhoLote);
  const antes = await chamar(fetchFn, url, token, { method: "GET" }, esperar);
  log(`banco antes: total=${antes.total} maxVersao=${antes.maxVersao ?? "—"}`);
  if (antes.maxVersao !== null && antes.maxVersao > versao && !forcar) {
    throw new Error(
      `banco já está na versão ${antes.maxVersao} e você pediu ${versao}: ` +
      "importar rebaixaria as questões. Use --versao maior (ou --forcar se for de propósito).",
    );
  }
  let gravadas = 0;
  for (let i = 0; i < lotes.length; i++) {
    const r = await chamar(fetchFn, url, token, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ versao, questoes: lotes[i] }),
    }, esperar);
    gravadas += r.gravadas;
    log(
      `lote ${i + 1}/${lotes.length}: ${lotes[i].length} questões -> ` +
      `gravadas ${r.gravadas} (total no banco: ${r.total ?? "?"})`,
    );
    if (r.gravadas !== lotes[i].length) {
      throw new Error(`lote ${i + 1}: gravadas ${r.gravadas} != enviadas ${lotes[i].length}`);
    }
  }
  const depois = await chamar(fetchFn, url, token, { method: "GET" }, esperar);
  log(`conferência final: total=${depois.total} maxVersao=${depois.maxVersao ?? "—"}`);
  if (depois.total < questoes.length) {
    throw new Error(
      `total final ${depois.total} menor que as ${questoes.length} questões do banco embutido`,
    );
  }
  return { lotes: lotes.length, gravadas, total: depois.total, maxVersao: depois.maxVersao };
}

async function main() {
  const args = analisarArgs(process.argv.slice(2));
  const lotes = fatiarEmLotes(QUESTOES, args.lote);
  console.log(
    `${QUESTOES.length} questões em ${lotes.length} lotes de até ${args.lote}, ` +
    `versão ${args.versao} -> ${args.url}`,
  );
  if (args.dryRun) {
    console.log("dry-run: nada enviado (sem rede, sem token).");
    return;
  }
  const token = process.env.LEXIA_IMPORT_TOKEN ?? "";
  if (!token) {
    console.error(
      "Falta LEXIA_IMPORT_TOKEN no ambiente (o mesmo valor do segredo " +
      "IMPORT_TOKEN da função). Ele não vai em arquivo nem no chat: " +
      "exporte na sessão do terminal e rode de novo. Ver " +
      "supabase/README-importar-questoes.md.",
    );
    process.exit(2);
  }
  const r = await importarQuestoes({
    questoes: QUESTOES, token, url: args.url, versao: args.versao,
    tamanhoLote: args.lote, forcar: args.forcar,
  });
  console.log(
    `pronto: ${r.gravadas} gravadas em ${r.lotes} lotes; ` +
    `banco com ${r.total} questões, versão máxima ${r.maxVersao}.`,
  );
}

const executadoDireto =
  process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href;
if (executadoDireto) {
  main().catch((e) => {
    console.error(`importação falhou: ${e.message}`);
    process.exit(1);
  });
}
