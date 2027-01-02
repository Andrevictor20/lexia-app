// Navegação da Lexia como pilha explícita e pura (0.5.0).
//
// Correção do defeito relatado pelo Andre na 0.4.0: o voltar do
// Android saía do app de qualquer tela, porque não havia BackHandler
// nem pilha — cada tela era um booleano solto. O comportamento segue
// o padrão Material/Android pesquisado: o back é gesto do sistema;
// fecha primeiro a folha do topo, depois desempilha a tela empilhada
// (leitor/plano/login-folha), depois volta à aba anterior/Início e
// só na raiz (Início ou login de entrada, sem folha) retorna
// `consumiu: false` para o sistema sair — sem confirmação inventada,
// porque sair na raiz é o comportamento nativo.
//
// Limite nomeado: Expo 52 / RN 0.76 não expõe predictive back
// (predictiveBackGestureEnabled é opt-in de SDKs novos) e o
// BackHandler do RN 0.76 depende do onBackPressed clássico; ligar
// enableOnBackInvokedCallback no manifest arriscaria o gesto não
// chegar ao JS. O gesto de voltar funciona e fecha na ordem certa;
// a animação preditiva (espiar a tela anterior durante o arrasto)
// só vem com upgrade de SDK. Só o aparelho prova o gesto.
export type Aba = "inicio" | "leis" | "estudar" | "salvos";
// indice = posição do artigo na lei (número repete, ex.: ADCT da Constituição)
export type AbrirArtigo = (leiId: string, indice?: number, termos?: string[]) => void;

export type ItemPilha =
  | { tipo: "leitor"; leiId: string; indice?: number; origem: Aba }
  | { tipo: "plano"; origem: Aba }
  | { tipo: "perfil"; origem: Aba }
  | { tipo: "login-folha"; origem: Aba }
  | { tipo: "spark" }
  | { tipo: "folha"; id: string };

export interface EstadoNav {
  // "login" = login como tela de entrada (raiz); "app" = abas.
  raiz: "login" | "app";
  aba: Aba;
  historicoAbas: Aba[];
  pilha: ItemPilha[];
}

export const navInicial: EstadoNav = {
  raiz: "login",
  aba: "inicio",
  historicoAbas: [],
  pilha: [],
};

export function entrarNoApp(estado: EstadoNav): EstadoNav {
  return { ...estado, raiz: "app", pilha: estado.pilha.filter((i) => i.tipo !== "login-folha") };
}

// Sair/excluir conta (Andre, 2027-01-01): volta ao login como raiz,
// pilha vazia — voltar nativo ali sai do app, nunca reentra sem sessão.
export function sairParaLogin(_estado: EstadoNav): EstadoNav {
  return { ...navInicial };
}

export function trocarAba(estado: EstadoNav, destino: Aba): EstadoNav {
  if (destino === estado.aba && estado.pilha.length === 0) return estado;
  const historico = destino === estado.aba
    ? estado.historicoAbas
    : [...estado.historicoAbas.filter((a) => a !== destino), estado.aba];
  // Trocar de aba pela barra fecha o que estava empilhado (leitor,
  // plano, login-folha, spark): a barra é a raiz, não um atalho que
  // deixa tela órfã por baixo.
  return { raiz: "app", aba: destino, historicoAbas: historico, pilha: [] };
}

function empilhar(estado: EstadoNav, item: ItemPilha): EstadoNav {
  const topo = estado.pilha[estado.pilha.length - 1];
  if (topo && topo.tipo === item.tipo && item.tipo !== "leitor" && item.tipo !== "folha") {
    return estado; // já aberto: não empilha duplicado
  }
  if (item.tipo === "folha" && estado.pilha.some((i) => i.tipo === "folha" && i.id === item.id)) {
    return estado;
  }
  return { ...estado, pilha: [...estado.pilha, item] };
}

export function abrirLeitor(estado: EstadoNav, leiId: string, indice?: number): EstadoNav {
  // Abrir artigo de dentro do spark/fonte: o spark sai e o leitor
  // entra no lugar, mantendo a origem de onde a pessoa veio.
  const semSpark = { ...estado, pilha: estado.pilha.filter((i) => i.tipo !== "spark") };
  const topo = semSpark.pilha[semSpark.pilha.length - 1];
  if (topo?.tipo === "leitor") {
    // Leitor sobre leitor (fonte citada): substitui o alvo, origem fica.
    return {
      ...semSpark,
      pilha: [...semSpark.pilha.slice(0, -1), { tipo: "leitor", leiId, indice, origem: topo.origem }],
    };
  }
  return empilhar(semSpark, { tipo: "leitor", leiId, indice, origem: estado.aba });
}

export function abrirPlano(estado: EstadoNav): EstadoNav {
  return empilhar(estado, { tipo: "plano", origem: estado.aba });
}

// Perfil é a porta da conta (0.6.0, bug relatado pelo Andre): tocar
// em Conta abre a página de perfil empilhada sobre a aba de origem —
// nunca a tela de login. Perfil só existe logado (login obrigatório);
// voltar desempilha para a origem.
export function abrirPerfil(estado: EstadoNav): EstadoNav {
  return empilhar(estado, { tipo: "perfil", origem: estado.aba });
}

export function abrirLoginFolha(estado: EstadoNav): EstadoNav {
  return empilhar(estado, { tipo: "login-folha", origem: estado.aba });
}

export function abrirSpark(estado: EstadoNav): EstadoNav {
  return empilhar(estado, { tipo: "spark" });
}

export function abrirFolha(estado: EstadoNav, id: string): EstadoNav {
  return empilhar(estado, { tipo: "folha", id });
}

export function fecharItem(estado: EstadoNav, tipo: ItemPilha["tipo"], id?: string): EstadoNav {
  return {
    ...estado,
    pilha: estado.pilha.filter((i) => !(i.tipo === tipo && (id === undefined || (i.tipo === "folha" && i.id === id)))),
  };
}

export interface ResultadoVoltar {
  estado: EstadoNav;
  consumiu: boolean; // false = raiz: o sistema sai do app
  fechou?: ItemPilha["tipo"] | "aba";
}

// O coração do voltar nativo: folha do topo > tela empilhada >
// aba anterior/Início > sair (false). Leitor/plano/login-folha
// devolvem a pessoa à aba de origem, não a uma aba fixa.
export function voltar(estado: EstadoNav): ResultadoVoltar {
  const topo = estado.pilha[estado.pilha.length - 1];
  if (topo) {
    const pilha = estado.pilha.slice(0, -1);
    const aba = "origem" in topo ? topo.origem : estado.aba;
    return { estado: { ...estado, aba, pilha }, consumiu: true, fechou: topo.tipo };
  }
  if (estado.raiz === "app" && estado.aba !== "inicio") {
    const historico = [...estado.historicoAbas];
    let destino: Aba = "inicio";
    while (historico.length > 0) {
      const candidato = historico.pop()!;
      if (candidato !== estado.aba) { destino = candidato; break; }
    }
    return {
      estado: { ...estado, aba: destino, historicoAbas: historico },
      consumiu: true,
      fechou: "aba",
    };
  }
  return { estado, consumiu: false };
}

export function topoPilha(estado: EstadoNav): ItemPilha | null {
  return estado.pilha[estado.pilha.length - 1] ?? null;
}
export function temNaPilha(estado: EstadoNav, tipo: ItemPilha["tipo"]): boolean {
  return estado.pilha.some((i) => i.tipo === tipo);
}
