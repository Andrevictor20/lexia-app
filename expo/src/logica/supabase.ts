// Sincronização via Supabase (etapa 6/8). Quem faz o login é o Clerk
// (Google pronto + código por e-mail, decisão do Andre em 2027-01-01,
// sem operar no Google Cloud); o Supabase aceita o token do Clerk como
// autenticação de terceiros e o RLS de supabase/schema.sql garante que
// cada usuário só enxerga a própria linha (usuario_id = sub do token,
// texto no formato user_...). Sem SDK: PostgREST por fetch, chave
// publishable pública no cabeçalho apikey e token do Clerk no
// Authorization. Sem configuração, o app segue local-first.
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

// Sincroniza o pacote: baixa o remoto, mescla sem apagar o local e
// sobe o mesclado. Devolve o pacote final ou null em qualquer falha.
export async function sincronizar(
  cfg: ConfigSupabase, token: string, usuarioId: string, local: PacoteSync,
): Promise<PacoteSync | null> {
  try {
    const busca = await fetch(
      `${cfg.url}/rest/v1/sincronizacao?usuario_id=eq.${encodeURIComponent(usuarioId)}&select=pacote`,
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

// Exclusão de conta (0.5.1): a linha de sincronização precisa sair
// ANTES de user.delete() no Clerk — depois da exclusão o token some
// e a linha ficaria órfã no Supabase, com salvos/lidos/estudo do
// usuário. A policy/grant DELETE da própria linha está em
// supabase/schema.sql (aplicar no painel do Supabase, SQL Editor;
// sem painel/chave de serviço aqui, o app não aplica schema).
// Conferência em duas chamadas de propósito: primeiro lê se a linha
// existe; se existe, o DELETE precisa devolver a linha apagada
// (return=representation). Sem a policy aplicada, o RLS apagaria 0
// linhas com HTTP de sucesso — e isso aqui conta como falha, nunca
// como exclusão feita. Sem linha (nunca sincronizou), já está limpo.
export async function apagarSincronizacao(
  cfg: ConfigSupabase, token: string, usuarioId: string,
  buscar: typeof fetch = fetch,
): Promise<boolean> {
  const filtro =
    `usuario_id=eq.${encodeURIComponent(usuarioId)}`;
  try {
    const busca = await buscar(
      `${cfg.url}/rest/v1/sincronizacao?${filtro}&select=usuario_id`,
      { headers: cabecalhos(cfg, token) });
    if (!busca.ok) return false;
    const linhas = await busca.json().catch(() => null);
    if (!Array.isArray(linhas)) return false;
    if (linhas.length === 0) return true;
    const apaga = await buscar(
      `${cfg.url}/rest/v1/sincronizacao?${filtro}`,
      { method: "DELETE",
        headers: { ...cabecalhos(cfg, token),
                   prefer: "return=representation" } });
    if (!apaga.ok) return false;
    const apagadas = await apaga.json().catch(() => null);
    return Array.isArray(apagadas) && apagadas.length >= 1;
  } catch { return false; }
}

export type ResultadoExclusaoConta =
  | "excluida" | "sync-falhou" | "conta-falhou";

// Ordem garantida e testável: sincronização primeiro; se ela falhar,
// a conta NÃO é excluída (o texto na tela diz isso). Se a conta
// falhar depois, o resultado nomeia que os dados sincronizados já
// saíram e falta concluir a exclusão da conta.
export async function excluirContaESincronizacao(acoes: {
  apagarSincronizacao: () => Promise<boolean>;
  apagarConta: () => Promise<void>;
}): Promise<ResultadoExclusaoConta> {
  let syncOk = false;
  try { syncOk = await acoes.apagarSincronizacao(); } catch { syncOk = false; }
  if (!syncOk) return "sync-falhou";
  try {
    await acoes.apagarConta();
    return "excluida";
  } catch {
    return "conta-falhou";
  }
}
