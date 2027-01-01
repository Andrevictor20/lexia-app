import { test } from "node:test";
import assert from "node:assert/strict";
import { chaveClerk, dominioClerk } from "./clerk.ts";
import * as fs from "node:fs";

test("sem chave válida, Clerk fica desligado e honesto", () => {
  assert.equal(chaveClerk({}), null);
  assert.equal(chaveClerk({ EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY: "nada" }), null);
});

test("chave publicável versionada é consistente (.env.example = eas.json) e aponta para a instância", () => {
  const env = Object.fromEntries(fs.readFileSync(".env.example", "utf8")
    .split("\n").filter((l) => l.includes("=")).map((l) => l.split(/=(.*)/s).slice(0, 2)));
  const chave = chaveClerk(env);
  assert.ok(chave, "chave do Clerk presente no .env.example");
  assert.equal(dominioClerk(chave!), "eminent-gnat-7273.clerk.accounts.dev");
  const eas = JSON.parse(fs.readFileSync("eas.json", "utf8"));
  for (const perfil of Object.values<any>(eas.build)) {
    assert.equal(perfil.env.EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY, chave);
  }
});
