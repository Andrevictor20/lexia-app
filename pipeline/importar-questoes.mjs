#!/usr/bin/env node
// Dispara a importação de questões (zero intervenção): um POST
// sem corpo na Edge Function importar-questoes, que busca o lote
// publicado no repo lexia-app e grava no Supabase. Depois confere
// total e maior versão com um GET. Sem token, sem segredo: quem
// dispara não escolhe o conteúdo (fonte fixa na função).
//
// Uso: node pipeline/importar-questoes.mjs
const BASE = "https://gnfmfydyrtmhgxmvafim.supabase.co/functions/v1/importar-questoes";

const r = await fetch(BASE, { method: "POST" });
const corpo = await r.json().catch(() => null);
console.log(`POST ${r.status}`, JSON.stringify(corpo));
if (!r.ok) process.exit(1);

const g = await fetch(BASE);
const totais = await g.json().catch(() => null);
console.log(`GET ${g.status}`, JSON.stringify(totais));
if (!g.ok) process.exit(1);
console.log(
  `conferência final: total=${totais.total} maxVersao=${totais.maxVersao}`,
);
