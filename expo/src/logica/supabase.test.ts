import { test } from "node:test";
import assert from "node:assert/strict";
import { apagarSincronizacao, configSupabase, excluirContaESincronizacao } from "./supabase.ts";
import * as fs from "node:fs";

test("sem configuração, Supabase fica desligado e honesto", () => {
  assert.equal(configSupabase({}), null);
  assert.equal(configSupabase({ EXPO_PUBLIC_SUPABASE_URL: "https://x.supabase.co" }), null);
});

test("com configuração pública, monta cliente do Supabase", () => {
  const cfg = configSupabase({ EXPO_PUBLIC_SUPABASE_URL: "https://x.supabase.co/",
    EXPO_PUBLIC_SUPABASE_ANON_KEY: "chave-publica" });
  assert.equal(cfg?.url, "https://x.supabase.co");
});

test("configuração pública versionada é consistente (.env.example = eas.json)", () => {
  const env = Object.fromEntries(fs.readFileSync(".env.example", "utf8")
    .split("\n").filter((l) => l.includes("=")).map((l) => l.split(/=(.*)/s).slice(0, 2)));
  assert.match(env.EXPO_PUBLIC_SUPABASE_URL, /^https:\/\/[a-z]+\.supabase\.co$/);
  assert.match(env.EXPO_PUBLIC_SUPABASE_ANON_KEY, /^sb_publishable_/);
  assert.equal(
    env.EXPO_PUBLIC_ENDPOINT_IA,
    `${env.EXPO_PUBLIC_SUPABASE_URL}/functions/v1/ia`,
  );
  const eas = JSON.parse(fs.readFileSync("eas.json", "utf8"));
  for (const perfil of Object.values<any>(eas.build)) {
    assert.equal(perfil.env.EXPO_PUBLIC_SUPABASE_URL, env.EXPO_PUBLIC_SUPABASE_URL);
    assert.equal(perfil.env.EXPO_PUBLIC_SUPABASE_ANON_KEY, env.EXPO_PUBLIC_SUPABASE_ANON_KEY);
    assert.equal(perfil.env.EXPO_PUBLIC_ENDPOINT_IA, env.EXPO_PUBLIC_ENDPOINT_IA);
  }
});

// Regressão 0.5.1: excluir conta apaga a linha de sincronização
// antes do user.delete() do Clerk; falha na sincronização não exclui
// a conta nem finge sucesso.
const cfgTeste = { url: "https://x.supabase.co", chavePublica: "chave-publica" };

function resposta(ok: boolean, corpo: unknown) {
  return { ok, json: async () => corpo } as Response;
}

test("apaga a linha existente e confirma a linha devolvida", async () => {
  const chamadas: { url: string; metodo?: string; prefer?: string }[] = [];
  const buscar = (async (url: string, init?: RequestInit) => {
    chamadas.push({ url, metodo: init?.method,
      prefer: (init?.headers as Record<string, string>)?.prefer });
    return chamadas.length === 1
      ? resposta(true, [{ usuario_id: "user_1" }])
      : resposta(true, [{ usuario_id: "user_1" }]);
  }) as typeof fetch;
  assert.equal(await apagarSincronizacao(cfgTeste, "tok", "user_1", buscar), true);
  assert.match(chamadas[0].url, /usuario_id=eq\.user_1/);
  assert.equal(chamadas[1].metodo, "DELETE");
  assert.equal(chamadas[1].prefer, "return=representation");
});

test("sem linha sincronizada, já está limpo e não chama DELETE", async () => {
  let chamadas = 0;
  const buscar = (async () => { chamadas++; return resposta(true, []); }) as typeof fetch;
  assert.equal(await apagarSincronizacao(cfgTeste, "tok", "user_1", buscar), true);
  assert.equal(chamadas, 1);
});

test("DELETE que apaga 0 linhas (policy não aplicada) é falha, não sucesso", async () => {
  let n = 0;
  const buscar = (async () => {
    n++;
    return n === 1 ? resposta(true, [{ usuario_id: "user_1" }]) : resposta(true, []);
  }) as typeof fetch;
  assert.equal(await apagarSincronizacao(cfgTeste, "tok", "user_1", buscar), false);
});

test("erro HTTP ou de rede na sincronização é falha", async () => {
  const http = (async () => resposta(false, {})) as typeof fetch;
  assert.equal(await apagarSincronizacao(cfgTeste, "tok", "user_1", http), false);
  const rede = (async () => { throw new Error("sem rede"); }) as typeof fetch;
  assert.equal(await apagarSincronizacao(cfgTeste, "tok", "user_1", rede), false);
});

test("ordem: sincronização antes da conta; falha no sync não exclui a conta", async () => {
  const ordem: string[] = [];
  const ok = await excluirContaESincronizacao({
    apagarSincronizacao: async () => { ordem.push("sync"); return true; },
    apagarConta: async () => { ordem.push("conta"); },
  });
  assert.equal(ok, "excluida");
  assert.deepEqual(ordem, ["sync", "conta"]);

  let contaChamada = false;
  const falhou = await excluirContaESincronizacao({
    apagarSincronizacao: async () => false,
    apagarConta: async () => { contaChamada = true; },
  });
  assert.equal(falhou, "sync-falhou");
  assert.equal(contaChamada, false);
});

test("conta que falha depois do sync é nomeada, não vira sucesso", async () => {
  const r = await excluirContaESincronizacao({
    apagarSincronizacao: async () => true,
    apagarConta: async () => { throw new Error("clerk"); },
  });
  assert.equal(r, "conta-falhou");
});

test("schema tem policy e grant DELETE só da própria linha", () => {
  const schema = fs.readFileSync("../supabase/schema.sql", "utf8");
  assert.match(schema, /create policy "propria linha delete" on public\.sincronizacao\s+for delete using \(\(auth\.jwt\(\) ->> 'sub'\) = usuario_id\)/);
  assert.match(schema, /grant select, insert, update, delete on public\.sincronizacao to authenticated;/);
});
