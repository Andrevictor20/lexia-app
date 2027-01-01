// Decisão da primeira tela (Andre, 2027-01-01): login primeiro, mas
// sessão existente entra direto e continuar sem conta nunca prende.
// Enquanto o Clerk confirma a sessão, uma abertura curta da marca
// evita piscar o login para quem já está logado; se demorar, o login
// aparece com a saída sem conta visível.
export type TelaEntrada = "carregando" | "login" | "app";

export function decidirEntrada({
  clerkLigado,
  sessaoCarregada,
  logado,
  escolheuSemConta,
  esperaEsgotada,
}: {
  clerkLigado: boolean;
  sessaoCarregada: boolean;
  logado: boolean;
  escolheuSemConta: boolean;
  esperaEsgotada: boolean;
}): TelaEntrada {
  if (logado || escolheuSemConta) return "app";
  if (clerkLigado && !sessaoCarregada && !esperaEsgotada) return "carregando";
  return "login";
}
