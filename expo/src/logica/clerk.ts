// Conta pelo Clerk (decisão do Andre, 2027-01-01): login com Google
// pronto nas credenciais do Clerk, sem ele operar no Google Cloud, e
// código por e-mail. A chave publicável é pública por desenho (vai no
// app); quem protege os dados é o RLS do Supabase, que aceita o token
// do Clerk como autenticação de terceiros. Sem chave, o app segue
// local-first e nada finge conta.
export function chaveClerk(
  env?: Record<string, string | undefined>,
): string | null {
  // Referência estática: é assim que o Expo embute EXPO_PUBLIC_*.
  const valor = env
    ? env.EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY
    : process.env.EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY;
  return valor && /^pk_(test|live)_/.test(valor) ? valor : null;
}

// O domínio da instância vem codificado na própria chave publicável
// (base64 de "dominio$"); serve para conferir a configuração e para a
// prova de que o endpoint do Clerk responde.
export function dominioClerk(chave: string): string | null {
  try {
    const bruto = chave.replace(/^pk_(test|live)_/, "");
    const texto = atob(bruto.replace(/-/g, "+").replace(/_/g, "/"));
    const dominio = texto.replace(/\$$/, "");
    return /^[a-z0-9.-]+\.[a-z]{2,}$/i.test(dominio) ? dominio : null;
  } catch {
    return null;
  }
}
