// Decisão da primeira tela (Andre, 2027-01-01, parte 3): login
// obrigatório. Sem sessão, só login — não há continuar sem conta nem
// entrada sem sessão. Sessão existente entra direto. Sair ou excluir
// a conta volta ao login e não deixa usar o app. Enquanto o Clerk
// confirma a sessão, abertura curta da marca evita piscar o login
// para quem já está logado; se demorar, o login aparece.
export type TelaEntrada = "carregando" | "login" | "app";

export function decidirEntrada({
  clerkLigado,
  sessaoCarregada,
  logado,
  esperaEsgotada,
}: {
  clerkLigado: boolean;
  sessaoCarregada: boolean;
  logado: boolean;
  esperaEsgotada: boolean;
}): TelaEntrada {
  if (logado) return "app";
  if (clerkLigado && !sessaoCarregada && !esperaEsgotada) return "carregando";
  return "login";
}
