// Contexto por tela do spark (2027-01-02, esclarecimento do Andre:
// variar a IA entre telas era para ver se ela pega o contexto da
// tela onde está). Antes, só o Leitor passava artigo (leiId/índice)
// e as outras telas passavam só um rótulo estático que o enviar do
// Spark descartava — pergunta ambígua ("explica isso", "e o prazo?",
// "o que reviso?") fora do Leitor não tinha a que se referir.
//
// Este módulo é a fonte única do contexto: cada tela monta o seu a
// partir do estado real que está mostrando (área selecionada,
// objetivo/assuntos marcados, itens salvos, conta/progresso,
// situação digitada, artigo aberto) e a lógica da IA
// (logica/ia.ts) responde a pergunta ambígua a partir dele,
// devolvendo `contextoUsado` para a folha mostrar o rótulo.
// Nada aqui inventa dado: campo ausente na tela fica ausente no
// contexto e a resposta admite a ausência.

export type TelaSpark =
  | "inicio"
  | "leis"
  | "leitor"
  | "estudar"
  | "salvos"
  | "perfil"
  | "plano";

export interface ArtigoRef {
  leiId: string;
  indice: number;
}

export interface ContextoTelaIA {
  tela: TelaSpark;
  // Rótulo visível do contexto ("Leis · área Trabalho"): aparece no
  // cabeçalho da folha e volta em RespostaIA.contextoUsado quando a
  // resposta de fato usou este contexto.
  rotulo: string;
  detalhe: string;
  // Leitor: artigo aberto/visível.
  leiId?: string;
  indice?: number;
  // Leis: área selecionada e leis dela que estão no pacote.
  // Estudar: categorias de lei dos assuntos marcados.
  area?: string;
  leisIds?: string[];
  areasLei?: string[];
  // Estudar: objetivo e assuntos marcados (rótulos, como na tela).
  objetivo?: string;
  assuntos?: string[];
  // Salvos: itens guardados, na ordem da tela (mais recente antes).
  artigos?: ArtigoRef[];
  // Início: situação digitada na busca.
  situacao?: string;
  // Perfil: estado da conta e progresso real do aparelho. Sem nome
  // nem e-mail: contexto de IA não carrega identidade.
  contaLogada?: boolean;
  progresso?: { salvos: number; lidos: number; revisoesPendentes: number };
}

const corta = (texto: string, max: number) =>
  texto.length > max ? `${texto.slice(0, max - 1).trimEnd()}…` : texto;

export function contextoLeitor(args: {
  leiId: string;
  indice: number;
  apelido: string;
  rotuloArtigo: string;
}): ContextoTelaIA {
  return {
    tela: "leitor",
    rotulo: `Leitor · ${args.apelido} · ${args.rotuloArtigo}`,
    detalhe: "A IA responde a partir do artigo aberto, com fonte clicável — sem inventar lei.",
    leiId: args.leiId,
    indice: args.indice,
  };
}

export function contextoLeis(args: {
  area: string;
  leisDaArea: { id: string; apelido: string }[];
}): ContextoTelaIA {
  const todas = args.area === "Todas";
  return {
    tela: "leis",
    rotulo: todas ? "Leis · todas as áreas" : `Leis · área ${args.area}`,
    detalhe: todas
      ? "Nenhuma área filtrada: a IA procura em todas as leis do pacote."
      : `A IA usa a área ${args.area} selecionada (${args.leisDaArea.length} ${args.leisDaArea.length === 1 ? "lei" : "leis"} no pacote).`,
    area: args.area,
    leisIds: args.leisDaArea.map((l) => l.id),
  };
}

// Assunto marcado no Estudar -> categoria de lei do pacote, para a
// pergunta ambígua procurar prazo/artigo só nas leis daquele
// assunto. Assunto próprio (texto livre) não mapeia: fica de fora
// em vez de chutar categoria.
export const ASSUNTO_PARA_CATEGORIA: Record<string, string> = {
  constitucional: "Constitucional",
  civil: "Civil",
  penal: "Penal",
  "processo-civil": "Processo",
  "processo-penal": "Processo",
  trabalho: "Trabalho",
  consumidor: "Consumidor",
  tributario: "Tributário",
  administrativo: "Administrativo",
  empresarial: "Empresarial",
  infancia: "Infância",
  social: "Social",
  // previdenciario: a lei de benefícios está na categoria Social do
  // pacote; mapear para Social traria ECA/LDB junto — não mapeia.
};

export function contextoEstudar(args: {
  objetivoRotulo: string;
  assuntosRotulos: string[];
  assuntosIds?: string[];
}): ContextoTelaIA {
  const assuntos = args.assuntosRotulos.filter(Boolean);
  const areasLei = [
    ...new Set(
      (args.assuntosIds ?? [])
        .map((id) => ASSUNTO_PARA_CATEGORIA[id])
        .filter((c): c is string => Boolean(c)),
    ),
  ];
  return {
    tela: "estudar",
    rotulo: assuntos.length
      ? `Estudar · ${args.objetivoRotulo} · ${corta(assuntos.join(", "), 60)}`
      : `Estudar · ${args.objetivoRotulo} · nenhum assunto marcado`,
    detalhe: assuntos.length
      ? "A IA usa seu objetivo e os assuntos marcados nesta tela."
      : "Nenhum assunto marcado nesta tela: a IA não inventa ponto fraco.",
    objetivo: args.objetivoRotulo,
    assuntos,
    areasLei,
  };
}

export function contextoSalvos(artigos: ArtigoRef[]): ContextoTelaIA {
  return {
    tela: "salvos",
    rotulo: artigos.length
      ? `Salvos · ${artigos.length} ${artigos.length === 1 ? "artigo guardado" : "artigos guardados"}`
      : "Salvos · nenhum artigo guardado",
    detalhe: artigos.length
      ? "A IA responde a partir dos artigos que você salvou, sempre com a fonte."
      : "Nada salvo ainda: salve um artigo no leitor para a IA usar aqui.",
    artigos: [...artigos],
  };
}

export function contextoPerfil(args: {
  contaLogada: boolean;
  salvos: number;
  lidos: number;
  revisoesPendentes: number;
}): ContextoTelaIA {
  return {
    tela: "perfil",
    rotulo: `Perfil · conta ${args.contaLogada ? "ligada" : "não ligada"} · ${args.salvos} salvos · ${args.revisoesPendentes} revisões pendentes`,
    detalhe: "A IA usa o estado da conta e seu progresso neste aparelho, sem inventar desempenho.",
    contaLogada: args.contaLogada,
    progresso: {
      salvos: args.salvos,
      lidos: args.lidos,
      revisoesPendentes: args.revisoesPendentes,
    },
  };
}

export function contextoInicio(situacaoDigitada: string): ContextoTelaIA {
  const situacao = situacaoDigitada.trim();
  return {
    tela: "inicio",
    rotulo: situacao
      ? `Início · situação digitada: “${corta(situacao, 60)}”`
      : "Início · nenhuma situação digitada",
    detalhe: situacao
      ? "A IA usa a situação que você digitou na busca do Início."
      : "Digite uma situação na busca do Início e a IA responde a partir dela.",
    situacao,
  };
}

export function contextoPlano(): ContextoTelaIA {
  return {
    tela: "plano",
    rotulo: "Plano Plus",
    detalhe: "O Plus ainda não está à venda; nada é cobrado e a lei segue completa no grátis.",
  };
}

// --- Pergunta ambígua -------------------------------------------------
// Pergunta que só faz sentido com a tela ("explica isso", "e o
// prazo?", "o que reviso?"): dêitico, intenção sem objeto ou
// substantivo solto. Pergunta com conteúdo jurídico próprio
// ("qual é o prazo para cobrar uma dívida de contrato?", "explica a
// cobrança indevida") NÃO é ambígua e segue a busca normal — o
// contexto só impulsiona, não sequestra a pergunta.

const PARADAS_AMBIGUA = new Set(
  "a o e de da do das dos em no na um uma que qual quais como quando onde quem por para com sem se ao aos e sao foi ser ter meu minha seu sua eu voce vc me mim pra por favor favor agora depois entao ai aqui la".split(" "),
);
const INTENCAO_AMBIGUA = new Set(
  "explica explique explicacao resume resuma resumir reviso revisar estudo estudar faco fazer vejo ver leio ler comeco comecar continuo continuar aplica aplicar exemplo prova cai resumo detalha detalhe mostra mostre conta fale fala diz diga ajuda ajude linguagem simples".split(" "),
);
const DEITICO = new Set(
  "isso esse essa este esta nisso disso dele dela deles delas aqui nesta neste nessa nesse".split(" "),
);
const SOLTO_AMBIGUO = new Set(["prazo", "valor", "multa", "pena", "exemplo", "resumo"]);

function palavrasLimpas(pergunta: string): string[] {
  return pergunta
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9 ]/g, " ")
    .split(/\s+/)
    .filter(Boolean);
}

export function ehPerguntaAmbigua(pergunta: string): boolean {
  const palavras = palavrasLimpas(pergunta);
  if (!palavras.length) return false;
  const limpa = palavras.join(" ");
  // Formas fechadas de revisão/próximo passo, mesmo com um
  // complemento curto ("o que reviso de penal?").
  if (/^(o que|que) (eu )?(reviso|estudo|faco|vejo|leio)\b/.test(limpa)) return true;
  if (/^por onde (eu )?(comeco|continuo)\b/.test(limpa)) return true;
  if (/^(e )?(agora|depois)\b/.test(limpa) && palavras.length <= 3) return true;

  const conteudo = palavras.filter(
    (p) => p.length > 2 && !PARADAS_AMBIGUA.has(p) && !INTENCAO_AMBIGUA.has(p) && !DEITICO.has(p),
  );
  const temDeitico = palavras.some((p) => DEITICO.has(p));
  const temIntencao = palavras.some((p) => INTENCAO_AMBIGUA.has(p));
  // "explica isso", "isso cai em prova?", "onde isso se aplica?":
  // dêitico com no máximo duas palavras de conteúdo ao redor.
  if (temDeitico && conteudo.length <= 2 && palavras.length <= 6) return true;
  // "explica", "resume pra mim", "me dá um exemplo": intenção sem
  // objeto jurídico nomeado.
  if (temIntencao && conteudo.length === 0) return true;
  if (temIntencao && conteudo.length === 1 && SOLTO_AMBIGUO.has(conteudo[0])) return true;
  // "e o prazo?", "qual o valor?": substantivo solto.
  if (conteudo.length === 1 && SOLTO_AMBIGUO.has(conteudo[0]) && palavras.length <= 4) return true;
  return false;
}
