// Conta e sincronização via Supabase (etapa 6, decisão do Andre:
// mais rápido de ligar). Sem SDK novo: Auth + PostgREST por fetch.
// Configuração vem de variáveis públicas do Expo (URL do projeto e
// chave pública anon — ela é pública por desenho; quem protege os
// dados é o RLS de supabase/schema.sql). Sem configuração, o app
// segue local-first e nada finge conta.
import type { PacoteSync } from "./conta.ts";
import { mesclar } from "./conta.ts";

export interface ConfigSupabase { url: string; chavePublica: string }

export function configSupabase(
  env?: Record<string, string | undefined>,
): ConfigSupabase | null {
  // Referência estática: é assim que o Expo embute EXPO_PUBLIC_*.
  const fonte = env ?? {
    EXPO_PUBLIC_SUPABASE_URL: process.env.EXPO_PUBLIC_SUPABASE_URL,
    EXPO_PUBLIC_SUPABASE_ANON_KEY: process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY,
  };
  const url = fonte.EXPO_PUBLIC_SUPABASE_URL?.replace(/\/$/, "");
  const chavePublica = fonte.EXPO_PUBLIC_SUPABASE_ANON_KEY;
  return url && chavePublica ? { url, chavePublica } : null;
}

function cabecalhos(cfg: ConfigSupabase, token?: string) {
  return { apikey: cfg.chavePublica, "content-type": "application/json",
           ...(token ? { authorization: `Bearer ${token}` } : {}) };
}

// Código por e-mail: pede o código, depois confirma e recebe a sessão.
export async function pedirCodigoEmail(cfg: ConfigSupabase, email: string): Promise<boolean> {
  const r = await fetch(`${cfg.url}/auth/v1/otp`, { method: "POST",
    headers: cabecalhos(cfg), body: JSON.stringify({ email, create_user: true }) });
  return r.ok;
}

export async function confirmarCodigoEmail(
  cfg: ConfigSupabase, email: string, codigo: string,
): Promise<{ token: string; usuarioId: string } | null> {
  const r = await fetch(`${cfg.url}/auth/v1/verify`, { method: "POST",
    headers: cabecalhos(cfg),
    body: JSON.stringify({ type: "email", email, token: codigo }) });
  if (!r.ok) return null;
  const corpo = await r.json().catch(() => null);
  return corpo?.access_token && corpo?.user?.id
    ? { token: corpo.access_token, usuarioId: corpo.user.id } : null;
}

// Login Google: URL de autorização (abre no navegador do aparelho e
// volta pelo redirect configurado no painel do Supabase).
export function urlLoginGoogle(cfg: ConfigSupabase, redirect: string): string {
  return `${cfg.url}/auth/v1/authorize?provider=google&redirect_to=${encodeURIComponent(redirect)}`;
}

// Sincroniza o pacote: baixa o remoto, mescla sem apagar o local e
// sobe o mesclado. Devolve o pacote final ou null em qualquer falha.
export async function sincronizar(
  cfg: ConfigSupabase, token: string, usuarioId: string, local: PacoteSync,
): Promise<PacoteSync | null> {
  try {
    const busca = await fetch(
      `${cfg.url}/rest/v1/sincronizacao?usuario_id=eq.${usuarioId}&select=pacote`,
      { headers: cabecalhos(cfg, token) });
    if (!busca.ok) return null;
    const linhas = await busca.json().catch(() => []);
    const remoto = Array.isArray(linhas) ? linhas[0]?.pacote : null;
    const final = remoto?.schema === 1 ? mesclar(local, remoto) : local;
    const sobe = await fetch(`${cfg.url}/rest/v1/sincronizacao`, { method: "POST",
      headers: { ...cabecalhos(cfg, token),
                 prefer: "resolution=merge-duplicates" },
      body: JSON.stringify({ usuario_id: usuarioId, pacote: final,
                             atualizado_em: new Date().toISOString() }) });
    return sobe.ok ? final : null;
  } catch { return null; }
}
