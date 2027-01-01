import { test } from "node:test";
import assert from "node:assert/strict";
import { configSupabase, urlLoginGoogle } from "./supabase.ts";

test("sem configuração, Supabase fica desligado e honesto", () => {
  assert.equal(configSupabase({}), null);
  assert.equal(configSupabase({ EXPO_PUBLIC_SUPABASE_URL: "https://x.supabase.co" }), null);
});

test("com configuração pública, monta cliente e URL do Google", () => {
  const cfg = configSupabase({ EXPO_PUBLIC_SUPABASE_URL: "https://x.supabase.co/",
    EXPO_PUBLIC_SUPABASE_ANON_KEY: "chave-publica" });
  assert.equal(cfg?.url, "https://x.supabase.co");
  assert.match(urlLoginGoogle(cfg!, "lexia://auth"), /provider=google/);
});
