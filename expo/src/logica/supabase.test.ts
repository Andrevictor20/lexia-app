import { test } from "node:test";
import assert from "node:assert/strict";
import { configSupabase } from "./supabase.ts";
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
