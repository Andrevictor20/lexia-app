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
  loginEmAndamento = false,
}: {
  clerkLigado: boolean;
  sessaoCarregada: boolean;
  logado: boolean;
  esperaEsgotada: boolean;
  // Retorno do Google: a pessoa acabou de entrar — a espera de 1,2s
  // não pode derrubar no login antes de a sessão confirmar (flash
  // de login entre duas entradas, medido na prova 2027-01-02).
  loginEmAndamento?: boolean;
}): TelaEntrada {
  if (logado) return "app";
  if (clerkLigado && !sessaoCarregada && (loginEmAndamento || !esperaEsgotada)) {
    return "carregando";
  }
  return "login";
}

// Transição de entrada (Andre, 2027-01-02): depois do login a
// abertura da marca NÃO repete. Quem acabou de entrar vê uma
// entrada própria só visual, sem texto, com continuidade para o
// Início (selo § + marca-texto + ponto dourado voando ao topo);
// a abertura (§ + Lexia) é só do arranque a frio, antes do login
// ou com sessão já existente. Login pelo Google pode reiniciar o
// app ao voltar do navegador: a marca "login em andamento" guardada
// no aparelho faz esse retorno cair nela, não na
// abertura de novo.
export const CHAVE_LOGIN_EM_ANDAMENTO = "login-em-andamento";

export type TransicaoEntrada = "abertura" | "boas-vindas" | "nenhuma";

export function decidirTransicao({
  anterior,
  atual,
  loginEmAndamento,
}: {
  anterior: TelaEntrada | null;
  atual: TelaEntrada;
  loginEmAndamento: boolean;
}): TransicaoEntrada {
  if (atual !== "app") return "nenhuma";
  // Acabou de sair da tela de login: entrada visual, nunca abertura.
  if (anterior === "login") return "boas-vindas";
  // Retorno do Google com app reiniciado: idem (a primeira tela
  // observada costuma ser "carregando" enquanto o Clerk confirma).
  if (loginEmAndamento && (anterior === null || anterior === "carregando")) {
    return "boas-vindas";
  }
  // Arranque a frio com sessão existente: abertura curta da marca.
  if (anterior === null || anterior === "carregando") return "abertura";
  return "nenhuma";
}
