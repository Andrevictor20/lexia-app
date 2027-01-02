// IA do spark (backend etapa 2, 2027-01-01): responde a partir dos
// artigos do pacote, com fonte clicável, admitindo quando não
// encontra e nunca inventando artigo.
//
// Arquitetura gratuita e honesta: recuperação local no aparelho
// (sem custo, sem chave, offline) + resposta extrativa montada só
// com trechos reais da lei. O ponto de ligação para IA generativa
// externa é ENDPOINT_IA abaixo: a Edge Function `ia` do Supabase
// (supabase/functions/ia, decisão do Andre em 2027-01-01: Supabase
// mesmo, sem Cloudflare) guarda a chave do freeai.com como segredo,
// recebe {pergunta, contexto, fontes} e devolve {resposta};
// o app valida que as fontes citadas existem no pacote e cai para a
// resposta local se o endpoint falhar. Sem endpoint, nada finge IA
// generativa: a folha diz "resposta local a partir do texto da lei".
//
// Boas práticas adaptadas do Vito (etapa 11, 2027-01-01; estudo em
// docs-ia-vito-lexia.md, adaptação limpa de princípios, sem código
// copiado): intenção/esforço por pergunta, fastpath local sem chamada
// externa quando a resposta extrativa basta, orçamento de fontes e
// contexto com teto duro, cooldown do provedor após falha, erro
// classificado sem vazar detalhe, telemetria sanitizada sem pergunta
// nem dado pessoal, verificador da resposta externa além da citação
// e política de escrita só com toque/confirmação do usuário. Lei e
// rotina não viram agente: quem decide é regra determinística local.
import type { Pacote } from "../dados/tipos.ts";
import { normalizar, trecho } from "./busca.ts";
import {
  ehPerguntaAmbigua, type ContextoTelaIA,
} from "./contexto-tela.ts";

export type { ContextoTelaIA, TelaSpark } from "./contexto-tela.ts";

// Endereço da Edge Function publicada
// (https://<projeto>.supabase.co/functions/v1/ia), quando existir:
// variável pública do Expo, sem chave. Só entra depois da função
// publicada e do segredo cadastrado. Vazio = só local.
// Referência estática obrigatória: o Expo só embute EXPO_PUBLIC_*
// quando lê process.env.NOME direto; acesso opcional dinâmico sai
// vazio no bundle (provado na 0.3.2, endpoint gravado e ausente).
export const ENDPOINT_IA = process.env.EXPO_PUBLIC_ENDPOINT_IA || "";

// Chave publicável do Supabase, pública por desenho: a função a exige
// no cabeçalho apikey. Referência estática, como o Expo embute.
const CHAVE_PUBLICA_SUPABASE =
  process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY || "";

export interface FonteIA {
  leiId: string;
  apelido: string;
  sigla?: string;
  indice: number;
  rotulo: string;
  trecho: string;
}

export interface RespostaIA {
  encontrou: boolean;
  texto: string;
  // Versão resumida extrativa do mesmo texto (2027-01-02, pedido do
  // Andre): a folha mostra a resumida primeiro e o botão pequeno
  // Resumida/Completa alterna para o integral. Só existe quando é
  // de fato menor que o texto — resposta curta não ganha alternador.
  resumo?: string;
  fontes: FonteIA[];
  modo: "local" | "externa";
  // Contexto da tela que a resposta de fato usou (2027-01-02):
  // rótulo visível na folha ("Contexto usado: Leis · área
  // Trabalho"). Só entra quando o contexto influenciou a resposta —
  // pergunta ambígua resolvida pela tela ou fonte dentro do escopo
  // dela; nunca como enfeite em resposta que veio de fora.
  contextoUsado?: string;
  // Observabilidade sanitizada (etapa 11): nunca traz pergunta, texto
  // da resposta nem dado pessoal. Opcional para não quebrar a folha.
  telemetria?: TelemetriaIA;
}

// --- Intenção, esforço e orçamento (etapa 11) -----------------------

export type IntencaoIA =
  | "saudacao"
  | "sem_fonte"
  | "situacao_simples"
  | "analise"
  | "estudo"
  | "comparacao"
  | "escrita";

export type EsforcoIA = "nenhum" | "baixo" | "medio" | "alto";

export interface ClassificacaoIA {
  intencao: IntencaoIA;
  esforco: EsforcoIA;
  // Externa só quando análise/estudo/comparação justificam: saudação,
  // sem fonte, situação simples e pedido de escrita são fastpath
  // local, com zero chamada externa (e zero custo de provedor).
  precisaExterna: boolean;
}

export interface OrcamentoIA {
  maxFontes: number;
  maxCharsContexto: number;
  maxCharsPergunta: number;
  timeoutMs: number;
}

// Teto duro: nenhum esforço, nem pedido adulterado, passa daqui. A
// Edge Function aplica o mesmo teto do lado dela (defesa em camadas).
export const TETO_DURO_IA = {
  maxFontes: 6,
  maxCharsContexto: 7000,
  maxCharsPergunta: 600,
} as const;

export const ORCAMENTOS_IA: Record<EsforcoIA, OrcamentoIA> = {
  nenhum: { maxFontes: 0, maxCharsContexto: 0, maxCharsPergunta: 600, timeoutMs: 0 },
  baixo: { maxFontes: 2, maxCharsContexto: 1800, maxCharsPergunta: 600, timeoutMs: 13000 },
  medio: { maxFontes: 4, maxCharsContexto: 4500, maxCharsPergunta: 600, timeoutMs: 20000 },
  alto: { maxFontes: 6, maxCharsContexto: 7000, maxCharsPergunta: 600, timeoutMs: 28000 },
};

export function orcamentoPara(esforco: EsforcoIA): OrcamentoIA {
  const base = ORCAMENTOS_IA[esforco] ?? ORCAMENTOS_IA.medio;
  return {
    maxFontes: Math.min(base.maxFontes, TETO_DURO_IA.maxFontes),
    maxCharsContexto: Math.min(base.maxCharsContexto, TETO_DURO_IA.maxCharsContexto),
    maxCharsPergunta: Math.min(base.maxCharsPergunta, TETO_DURO_IA.maxCharsPergunta),
    timeoutMs: base.timeoutMs,
  };
}

// Política de escrita (etapa 11): a IA da Lexia lê e explica; ela não
// salva, apaga, agenda, envia nem altera nada por conta própria.
// Qualquer escrita só acontece pelo toque/confirmação do usuário na
// tela própria da ação — nunca porque o modelo disse que fez.
export const POLITICA_ESCRITA_IA =
  "A IA não executa escrita na Lexia sem toque ou confirmação explícita do usuário na tela da ação.";

export function podeExecutarEscritaIA(confirmadoPeloUsuario: boolean): boolean {
  return confirmadoPeloUsuario === true;
}

const PARADAS = new Set(
  "a o e de da do das dos em no na nos nas um uma uns umas que qual quais como quando onde quem por pelo pela para com sem se ao aos à às é são foi ser ter tem meu minha seu sua isso esse essa este esta posso pode devo deve quero saber sobre artigo art lei tenho duas vezes mesma mas fui funciona melhor afinal recebi direito".split(" "),
);

// Conversa sem conteúdo jurídico (defeito do aparelho, 2027-01-01:
// "Ola" casou dentro de "agrícola" e citou CF Art. 187). Saudação e
// pedido vago não viram termo de busca nem ganham artigo aleatório.
const CONVERSA = new Set(
  "ola oi opa eai bom boa dia tarde noite obrigado obrigada valeu ajuda ajudame coisa coisas preciso precisava queria gostaria favor porfavor tudo bem voce vc ai aqui agora hoje".split(" "),
);

const SAUDACAO = /^(ola|oi|opa|eai|bom dia|boa tarde|boa noite|tudo bem)\b/;

export function ehSaudacao(pergunta: string): boolean {
  const limpa = normalizar(pergunta).replace(/[^a-z0-9 ]/g, " ").replace(/\s+/g, " ").trim();
  return SAUDACAO.test(limpa) && limpa.split(" ").length <= 4;
}

function textoLimpo(pergunta: string): string {
  return normalizar(pergunta).replace(/[^a-z0-9 ]/g, " ").replace(/\s+/g, " ").trim();
}

// Pedido de ação imperativa ("salva isso", "apaga esse item", "quero
// que você envie...") é escrita; pergunta jurídica sobre o mesmo verbo
// ("Pode excluir meu nome do cadastro de inadimplentes?", "Marca de
// produto foi copiada, posso processar?", "Cria um contrato de
// aluguel, o que a lei exige?") é situação jurídica e responde com
// fonte — verbo solto não decide, quem decide é o objeto: escrita é
// ação sobre dado do app (salvos, lembrete, esse artigo, isso), não
// sobre cadastro de inadimplentes, marca de produto ou contrato.
const ESCRITA_IMPERATIVA =
  /^(salva|salve|apaga|apague|exclui|exclua|cria|crie|agenda|agende|envia|envie|publica|publique|altera|altere|marca|marque|adiciona|adicione|remove|remova|compartilha|compartilhe|guarda|guarde|atualiza|atualize)\b/;
// Apagar/salvar/agendar no imperativo seco continua política de
// confirmação mesmo sem objeto nomeado ("Apaga meu nome").
const ESCRITA_IMPERATIVA_CORE =
  /^(salva|salve|apaga|apague|exclui|exclua|agenda|agende|remove|remova)\b/;
const ESCRITA_PEDIDA =
  /\b(quero que voce|preciso que voce|quero|preciso|pode|consegue|faz|faca)\s+(salvar|salve|apagar|apague|excluir|exclua|criar|crie|agendar|agende|enviar|envie|publicar|publique|alterar|altere|marcar|marque|adicionar|adicione|remover|remova|compartilhar|compartilhe|guardar|guarde|atualizar|atualize)\b/;
// Contêiner/objeto do app: é sobre isso que a escrita proibida agiria.
const CONTAINER_APP =
  /\b(meus salvos|meus favoritos|favoritos|lembrete|anotacao|anotacoes|colecao|como lido|como favorito|como salvo|minha agenda|meu perfil|grifo|marcador)\b|\b(na|da|no|do) (lexia|app)\b/;
const OBJETO_APP =
  /\b(isso|esse artigo|essa lei|esse item|esse texto|essa nota|reuniao|compromisso)\b|\bnota\b(?!\s+fiscal)|\blista\b|\bminha conta\b(?!\s+de\s+(luz|agua|telefone|internet))/;
// Domínio jurídico nomeado: a ação é no mundo (cadastro, contrato,
// marca), não no app — pergunta sobre ela responde com fonte.
const DOMINIO_JURIDICO =
  /\b(cadastro de inadimplentes|inadimplentes|marca de produto|produto copiad\w*|contrato de aluguel|contrato de locacao|processar|o que a lei|lei exige|tenho direito)\b/;
const MARCA_JURIDICA =
  /\b(posso|pode|devo|tenho direito|o que a lei|lei exige|qual lei|processar)\b/;

function ehPedidoEscrita(pergunta: string, limpa: string): boolean {
  const imperativo = ESCRITA_IMPERATIVA.test(limpa);
  const pedida = ESCRITA_PEDIDA.test(limpa) || /\bfaz isso por mim\b/.test(limpa);
  if (!imperativo && !pedida) return false;
  const container = CONTAINER_APP.test(limpa);
  const objetoApp = container || OBJETO_APP.test(limpa);
  // Domínio jurídico sem contêiner do app nunca é ordem de escrita,
  // nem no imperativo ("Remove meu nome do cadastro de
  // inadimplentes" pede explicação da lei, não ação da IA).
  if (DOMINIO_JURIDICO.test(limpa) && !container) return false;
  const juridica =
    (pergunta.includes("?") && MARCA_JURIDICA.test(limpa)) ||
    /\b(o que a lei|lei exige)\b/.test(limpa);
  if (juridica && !objetoApp) {
    // "Pode apagar?" seco, sem objeto jurídico, é pedido ao app.
    return /^(pode|consegue) (salvar|apagar|excluir|agendar|remover)( isso| esse| essa| amanha| hoje| depois)?$/.test(limpa);
  }
  if (objetoApp) return true;
  // Ordem explícita ao assistente ("quero que você apague...").
  if (/^(quero que voce|preciso que voce)\b/.test(limpa) && pedida) return true;
  if (imperativo && ESCRITA_IMPERATIVA_CORE.test(limpa)) return true;
  if (imperativo && /\b(por mim|pra mim|para mim|por e mail|por email|no whatsapp)\b/.test(limpa))
    return true;
  return false;
}

const MARCA_ESTUDO =
  /\b(estud\w*|prova|oab|concurso|simulado|questao|questoes|discursiva|flashcard\w*|revisao|como cai|corrija minha|corrige minha|gabarito)\b/;
const MARCA_COMPARACAO =
  /\b(compar\w*|diferenca entre|versus|vantagens e desvantagens|qual vale mais|melhor entre)\b|\bvs\b/;
// "Explique" é com qu, não com c: expli\w* cobre explique/explica/
// explicação ("Explique a cobrança indevida" é análise, não situação
// simples).
const MARCA_ANALISE =
  /\b(analis\w*|expli\w*|por que|porque|como funciona|quais (sao )?(os )?(riscos|direitos|consequencias|requisitos|prazos)|o que acontece se|e se|passo a passo|detalh\w*|interpret\w*|resum\w*|quais sao)\b/;

// Classificação determinística local (sem modelo, sem custo): decide
// esforço e se vale chamar o provedor. `encontrou` entra quando a
// recuperação já rodou: sem fonte no pacote, não há o que analisar
// fora — fastpath honesto em vez de chamada externa para inventar.
export function classificarPergunta(
  pergunta: string,
  opcoes: { encontrou?: boolean } = {},
): ClassificacaoIA {
  const limpa = textoLimpo(pergunta);
  if (ehSaudacao(pergunta)) return { intencao: "saudacao", esforco: "nenhum", precisaExterna: false };
  if (ehPedidoEscrita(pergunta, limpa))
    return { intencao: "escrita", esforco: "nenhum", precisaExterna: false };
  if (opcoes.encontrou === false)
    return { intencao: "sem_fonte", esforco: "nenhum", precisaExterna: false };
  const longa = limpa.length > 180 || (pergunta.match(/\?/g)?.length ?? 0) >= 2;
  if (MARCA_COMPARACAO.test(limpa))
    return { intencao: "comparacao", esforco: "alto", precisaExterna: true };
  if (MARCA_ESTUDO.test(limpa))
    return { intencao: "estudo", esforco: "alto", precisaExterna: true };
  if (MARCA_ANALISE.test(limpa) || longa)
    return { intencao: "analise", esforco: longa ? "alto" : "medio", precisaExterna: true };
  // Situação simples com fonte: o trecho extrativo responde; chamar
  // provedor aqui só gastaria cota para reescrever a lei.
  return { intencao: "situacao_simples", esforco: "baixo", precisaExterna: false };
}

// Situações do dia a dia -> termos que a lei realmente usa.
const SINONIMOS: Record<string, string[]> = {
  devolver: ["desistir", "arrependimento"],
  devolucao: ["desistir", "arrependimento"],
  arrependi: ["desistir", "arrependimento"],
  online: ["fora do estabelecimento", "telefone", "domicilio"],
  internet: ["fora do estabelecimento", "telefone", "domicilio"],
  demissao: ["rescisao", "verbas rescisorias"],
  verbas: ["verbas rescisorias", "rescisao"],
  cobranca: ["cobranca", "indevida"],
  indevida: ["indevida", "repeticao"],
  voo: ["transporte", "atraso"],
  salario: ["remuneracao", "salario"],
  ferias: ["ferias"],
  aluguel: ["locacao", "aluguel"],
  multa: ["multa", "penalidade"],
  preso: ["prisao", "pena"],
  crime: ["pena", "crime"],
  imposto: ["tributo", "imposto"],
  crianca: ["crianca", "adolescente"],
  idoso: ["idoso"],
  saude: ["saude"],
  educacao: ["educacao"],
  trabalho: ["trabalho", "empregado"],
  consumidor: ["consumidor"],
  contrato: ["contrato"],
  dano: ["dano", "indenizacao"],
  prejuizo: ["dano", "indenizacao"],
  indenizacao: ["dano", "reparar"],
  vazou: ["dados pessoais"],
  cobrou: ["cobranca", "indevida", "repeticao do indebito"],
  fatura: ["cobranca", "indevida"],
  inadimplente: ["cadastros", "dados pessoais", "consumidor"],
  sujo: ["cadastro", "inadimplentes"],
  bicicleta: ["subtrair", "furto"],
  pegaram: ["subtrair", "furto"],
  roubaram: ["subtrair", "furto", "roubo"],
  preventiva: ["prisao preventiva"],
  recorrer: ["recurso", "defesa previa"],
  transito: ["transito", "multa"],
  demitido: ["rescindir", "antecedencia", "aviso previo"],
  // Fora do CDC (2027-01-02, teste nas diversas telas): situação do
  // dia a dia -> termo que o artigo certo realmente usa. Sem isto,
  // cinto caía em capacete de moto, ameaça em lesão corporal e
  // aposentadoria por idade no salário-de-benefício.
  cinto: ["cinto de seguranca"],
  ameacou: ["ameacar"],
  ameaca: ["ameacar"],
  atrasou: ["pagamento do salario", "quinto dia util"],
  patrao: ["empregador"],
  aposentar: ["aposentadoria por idade"],
  aposentadoria: ["aposentadoria por idade"],
  doente: ["incapacitado", "carencia"],
  cobrar: ["prescreve", "pretensao"],
  morreu: ["forcas da heranca", "herdeiro nao responde"],
  heranca: ["forcas da heranca"],
  fisco: ["tributario", "fiscal"],
  defender: ["ampla defesa", "processo administrativo"],
  imovel: ["locacao"],
  aluguei: ["locacao"],
  criar: ["somente a lei pode", "instituicao de tributos"],
  // Lei do Inquilinato entrou no pacote (2027-01-02): "aumentar o
  // aluguel" é reajuste/revisão, não obrigação do locatário.
  aumentar: ["reajuste", "clausula de reajuste", "novo valor para o aluguel"],
  reajuste: ["reajuste", "clausula de reajuste"],
};

export function termosDaPergunta(pergunta: string): string[] {
  const base = normalizar(minimizarPergunta(pergunta).replace(/\[[^\]]*removido\]/g, " "))
    .replace(/[^a-z0-9 ]/g, " ")
    .split(/\s+/)
    .filter((t) => t.length > 2 && !PARADAS.has(t) && !CONVERSA.has(t));
  const termos = new Set<string>(base);
  for (const t of base) {
    for (const [chave, extras] of Object.entries(SINONIMOS)) {
      if (t.startsWith(chave)) extras.forEach((e) => termos.add(normalizar(e)));
    }
  }
  return [...termos];
}

export interface ContextoArtigo {
  leiId: string;
  indice: number;
}

// Contexto aceito pela IA: o artigo solto (compatibilidade) ou o
// contexto inteiro da tela (logica/contexto-tela.ts), que é o que o
// spark passa hoje em todas as telas.
export type ContextoIA = ContextoArtigo | ContextoTelaIA;

function ehContextoTela(contexto?: ContextoIA | null): contexto is ContextoTelaIA {
  return !!contexto && "tela" in contexto;
}

function artigoDoContexto(contexto?: ContextoIA | null): ContextoArtigo | null {
  return contexto && contexto.leiId != null && contexto.indice != null
    ? { leiId: contexto.leiId, indice: contexto.indice }
    : null;
}

// Palavras inteiras do texto normalizado. Casamento é por palavra
// (ou radical longo), nunca por pedaço: "ola" dentro de "agricola"
// não é relevância (defeito do aparelho, 2027-01-01).
function palavras(textoNorm: string): Set<string> {
  return new Set(textoNorm.replace(/[^a-z0-9 ]/g, " ").split(/\s+/).filter(Boolean));
}

function casaTermo(palavrasTexto: Set<string>, textoNorm: string, termo: string): boolean {
  if (termo.includes(" ")) return textoNorm.includes(termo);
  if (palavrasTexto.has(termo)) return true;
  // Radical só para termo longo: "desistir" casa "desistencia",
  // "cobranca" casa "cobrancas"; termo curto exige palavra exata.
  if (termo.length < 6) return false;
  for (const p of palavrasTexto) if (p.startsWith(termo)) return true;
  return false;
}

// Limiar de relevância: abaixo dele, nenhum artigo é citado. Um
// termo exato longo basta ("educacao", "ferias"); termo curto ou
// casamento fraco precisa de companhia (capítulo/título/outro termo).
export const LIMIAR_RELEVANCIA = 5;

// Recuperação por relevância: termo no texto, frase, capítulo e
// título da lei pontuam; artigo do contexto (leitor) ganha impulso.
// Índice normalizado em cache por pacote (2027-01-02): antes cada
// pergunta normalizava 9.324 artigos de novo (~380ms medidos).
// Agora normaliza uma vez e pesa termo raro (IDF): "inadimplentes"
// vale mais que "receita"; sem casamento forte, admite não achar.
interface ArtigoIndexado {
  lei: Pacote["leis"][string];
  indice: number;
  textoNorm: string;
  palavrasTexto: Set<string>;
  palavrasCapitulo: Set<string>;
  palavrasTitulo: Set<string>;
}
const cacheIndice = new WeakMap<Pacote, { artigos: ArtigoIndexado[]; df: Map<string, number>; postagens: Map<string, number[]> }>();

function indiceDoPacote(dados: Pacote) {
  const pronto = cacheIndice.get(dados);
  if (pronto && pronto.artigos.length) return pronto;
  const artigos: ArtigoIndexado[] = [];
  const df = new Map<string, number>();
  const postagens = new Map<string, number[]>();
  for (const lei of Object.values(dados.leis)) {
    const palavrasTitulo = palavras(normalizar(`${lei.titulo} ${lei.apelido ?? ""} ${lei.sigla ?? ""} ${lei.categoria ?? ""}`));
    lei.artigos.forEach((art, indice) => {
      const textoNorm = normalizar(art.texto);
      const palavrasTexto = palavras(textoNorm);
      const posicao = artigos.length;
      for (const w of palavrasTexto) {
        df.set(w, (df.get(w) ?? 0) + 1);
        const lista = postagens.get(w);
        if (lista) lista.push(posicao); else postagens.set(w, [posicao]);
      }
      artigos.push({
        lei, indice, textoNorm, palavrasTexto, palavrasTitulo,
        palavrasCapitulo: palavras(normalizar(art.capitulo || "")),
      });
    });
  }
  const entrada = { artigos, df, postagens };
  if (artigos.length) cacheIndice.set(dados, entrada);
  return entrada;
}

export function recuperar(
  dados: Pacote,
  pergunta: string,
  contexto?: ContextoIA | null,
  limite = 3,
): (FonteIA & { pontos: number })[] {
  const artigoCtx = artigoDoContexto(contexto);
  const telaCtx = ehContextoTela(contexto) ? contexto : null;
  const termos = termosDaPergunta(pergunta);
  if (!termos.length && !artigoCtx) return [];
  const { artigos, df, postagens } = indiceDoPacote(dados);
  const total = Math.max(artigos.length, 1);
  const idf = (termo: string) => {
    const base = termo.split(" ")[0];
    const freq = df.get(base) ?? total / 20;
    return Math.log(1 + total / Math.max(freq, 1));
  };
  const originais = termos.filter((t) => !t.includes(" "));
  // Duas palavras de conteúdo que não existem em nenhuma lei do
  // pacote = pergunta fora da lei (bolo de cenoura, futebol):
  // admitir, sem citar artigo que só casou palavra solta.
  const ausentes = originais.filter((t) => t.length > 3 && !df.has(t));
  const temSinonimo = originais.some((t) => Object.keys(SINONIMOS).some((k) => t.startsWith(k)));
  if (!artigoCtx && ausentes.length >= 2 && !temSinonimo) return [];
  // Candidatos pelo índice invertido: só artigos com algum termo
  // (ou radical dele), não os 9.324 a cada pergunta.
  const candidatos = new Set<number>();
  for (const termo of termos) {
    const base = termo.split(" ")[0];
    for (const pos of postagens.get(base) ?? []) candidatos.add(pos);
    if (base.length >= 6) {
      for (const [palavra, lista] of postagens) {
        if (palavra.startsWith(base)) for (const pos of lista) candidatos.add(pos);
      }
    }
  }
  if (artigoCtx) {
    const pos = artigos.findIndex((a) => a.lei.id === artigoCtx.leiId && a.indice === artigoCtx.indice);
    if (pos >= 0) candidatos.add(pos);
  }
  const resultados: (FonteIA & { pontos: number })[] = [];
  for (const pos of candidatos) {
    const item = artigos[pos];
    const { lei, indice } = item;
    const art = lei.artigos[indice];
    let pontos = 0;
    let casados = 0;
    let forte = false;
    let casadosOriginais = 0;
    for (const termo of termos) {
      const peso = idf(termo);
      if (casaTermo(item.palavrasTexto, item.textoNorm, termo)) {
        const ocorrencias = Math.min(item.textoNorm.split(termo).length - 1, 3);
        pontos += (termo.includes(" ") ? 2.2 : 1) * peso * (1 + 0.25 * Math.max(ocorrencias - 1, 0));
        // Definição no início do artigo ("Tributo é toda...") é a
        // resposta direta para "o que é X".
        if (item.textoNorm.startsWith(`${termo} e `)) pontos += 10;
        casados++;
        if (originais.includes(termo)) casadosOriginais++;
        if (peso >= 4.5 || (total < 100 && peso >= 1.5)) forte = true;
      }
      if (casaTermo(item.palavrasCapitulo, [...item.palavrasCapitulo].join(" "), termo)) pontos += 0.35 * peso;
      if (casaTermo(item.palavrasTitulo, [...item.palavrasTitulo].join(" "), termo)) pontos += 0.2 * peso;
    }
    const ehContexto = artigoCtx?.leiId === lei.id && artigoCtx?.indice === indice;
    if (ehContexto) pontos += 12;
    // Escopo da tela impulsiona sem sequestrar: lei da área
    // selecionada (Leis), artigo salvo (Salvos) e lei do assunto
    // marcado (Estudar) sobem na fila da pergunta explícita.
    if (telaCtx?.leisIds?.includes(lei.id)) pontos += 6;
    if (telaCtx?.artigos?.some((a) => a.leiId === lei.id && a.indice === indice)) pontos += 12;
    if (lei.categoria && telaCtx?.areasLei?.includes(lei.categoria)) pontos += 6;
    if (casados === 0 && !ehContexto) continue;
    // Um termo comum sozinho ("receita", "brasileiro") não é fonte:
    // exige dois casamentos ou um termo raro de verdade.
    if (!ehContexto && casados < 2 && !forte) continue;
    if (!ehContexto && pontos < 6 && !forte) continue;
    // Cobertura: artigo que casa só uma palavra solta de pergunta
    // sem relação com a lei (receita de bolo, futebol) não é fonte.
    // Termo raro forte com 3+ casamentos escapa: os sinônimos
    // inflam o denominador e derrubavam o artigo exato curto
    // (Inquilinato art. 18, reajuste, em pergunta longa).
    if (!ehContexto && originais.length >= 3 && !(forte && casados >= 3) &&
        (casadosOriginais === 0 || casados / originais.length < 0.34)) continue;
    resultados.push({
      leiId: lei.id,
      apelido: lei.apelido || lei.titulo,
      sigla: lei.sigla,
      indice,
      rotulo: art.rotulo || `Art. ${art.numero}`,
      trecho: trecho(art.texto, termos, 110),
      pontos,
    });
  }
  return resultados.sort((a, b) => b.pontos - a.pontos).slice(0, limite);
}

// Texto integral do artigo, sem corte de caracteres (2027-01-02,
// cobrança do Andre): a folha da IA rola por dentro e mostra a
// resposta até o fim. Antes, primeirasFrases cortava em 240
// caracteres com "…" escondido — o parágrafo único do CDC art. 42
// (devolução em dobro) nunca aparecia.
function textoIntegral(texto: string): string {
  return texto.replace(/\s+/g, " ").trim();
}

// Resumo extrativo honesto: começo do próprio texto, cortado numa
// fronteira de frase/cláusula com "…" explícito — nunca frase nova
// inventada nem corte escondido. O integral continua a um toque no
// alternador Resumida/Completa da folha. Devolve undefined quando o
// texto já é curto: aí não há o que alternar.
export const LIMITE_RESUMO_IA = 300;
export function resumirTexto(texto: string, limite = LIMITE_RESUMO_IA): string | undefined {
  const limpo = texto.trim();
  if (limpo.length <= limite) return undefined;
  // Primeiro parágrafo inteiro, se ele sozinho já resume bem.
  const primeiroParagrafo = limpo.split(/\n\s*\n/)[0].replace(/\s+/g, " ").trim();
  if (primeiroParagrafo.length >= 80 && primeiroParagrafo.length <= limite) {
    return `${primeiroParagrafo} …`;
  }
  const janela = limpo.slice(0, limite).replace(/\s+/g, " ");
  // Última fronteira de frase/cláusula depois de 55% do limite.
  let corte = -1;
  for (const marca of [". ", "; ", ": ", ", "]) {
    const pos = janela.lastIndexOf(marca);
    if (pos > limite * 0.55 && pos > corte) corte = pos;
  }
  const base = (corte > 0 ? janela.slice(0, corte) : janela).replace(/[\s,;:]+$/, "");
  return `${base}…`;
}

// --- Pergunta ambígua resolvida pelo contexto da tela ---------------
// "Explica isso", "e o prazo?", "o que reviso?" só têm referente na
// tela onde o spark está (2027-01-02). A resposta usa só o que a
// tela mostra e o que está no pacote, mostra o rótulo do contexto
// usado e admite a ausência quando a tela não tem o dado (nenhum
// salvo, nenhum assunto marcado, nenhuma situação digitada) —
// nunca inventa artigo, prazo, ponto fraco ou progresso.

function fonteDe(dados: Pacote, leiId: string, indice: number): FonteIA | null {
  const lei = dados.leis[leiId];
  const art = lei?.artigos[indice];
  if (!lei || !art) return null;
  return {
    leiId, apelido: lei.apelido || lei.titulo, sigla: lei.sigla, indice,
    rotulo: art.rotulo || `Art. ${art.numero}`,
    trecho: trecho(art.texto, [], 110),
  };
}

function respostaDoContexto(
  contexto: ContextoTelaIA,
  texto: string,
  fontes: FonteIA[] = [],
  encontrou = true,
): RespostaIA {
  return {
    encontrou, texto, resumo: resumirTexto(texto), fontes,
    modo: "local", contextoUsado: contexto.rotulo,
  };
}

// Busca de termo solto ("prazo") só dentro do escopo da tela: a
// recuperação geral descarta termo comum sozinho, mas aqui o
// escopo é o referente — prazo dentro da área/salvos/assunto.
function buscarTermoNoEscopo(
  dados: Pacote,
  termo: string,
  escopo: { leisIds?: string[]; artigos?: { leiId: string; indice: number }[]; areasLei?: string[] },
  limite = 3,
): FonteIA[] {
  const { artigos } = indiceDoPacote(dados);
  const salvosSet = escopo.artigos
    ? new Set(escopo.artigos.map((a) => `${a.leiId}:${a.indice}`))
    : null;
  const achados: { fonte: FonteIA; pontos: number }[] = [];
  for (const item of artigos) {
    if (escopo.leisIds && !escopo.leisIds.includes(item.lei.id)) continue;
    if (salvosSet && !salvosSet.has(`${item.lei.id}:${item.indice}`)) continue;
    if (escopo.areasLei && !(item.lei.categoria && escopo.areasLei.includes(item.lei.categoria))) continue;
    if (!item.palavrasTexto.has(termo)) continue;
    const ocorrencias = item.textoNorm.split(termo).length - 1;
    // "prazo de 7 dias" é a forma que responde "e o prazo?".
    const comNumero = new RegExp(`${termo} de \\d+`).test(item.textoNorm) ? 5 : 0;
    const fonte = fonteDe(dados, item.lei.id, item.indice);
    if (fonte) achados.push({ fonte, pontos: ocorrencias + comNumero });
  }
  return achados.sort((a, b) => b.pontos - a.pontos).slice(0, limite).map((a) => a.fonte);
}

function textoDoArtigo(dados: Pacote, fonte: FonteIA, notaAntes?: string): string {
  const artigo = dados.leis[fonte.leiId]?.artigos[fonte.indice];
  const corpo = `Pelo ${fonte.apelido}, ${fonte.rotulo}: ${textoIntegral(artigo?.texto ?? fonte.trecho)}`;
  return notaAntes ? `${notaAntes}\n\n${corpo}` : corpo;
}

function responderAmbigua(
  dados: Pacote,
  pergunta: string,
  contexto: ContextoTelaIA,
): RespostaIA {
  const limpa = normalizar(pergunta);
  const pedePrazo = /\bprazo\b/.test(limpa);
  const pedeRevisao = /\b(reviso|revisar|estudo|estudar|comeco|continuo)\b/.test(limpa);

  switch (contexto.tela) {
    case "leitor": {
      const fonte = contexto.leiId != null && contexto.indice != null
        ? fonteDe(dados, contexto.leiId, contexto.indice)
        : null;
      if (!fonte) {
        return respostaDoContexto(contexto,
          "Não há artigo aberto para eu explicar. Abra um artigo no leitor e pergunte de novo.",
          [], false);
      }
      const textoArtigo = normalizar(dados.leis[fonte.leiId].artigos[fonte.indice].texto);
      const nota = pedePrazo && !/\bprazo\b/.test(textoArtigo)
        ? `Neste artigo aberto não aparece prazo. O texto dele é este:`
        : /\b(exemplo|prova)\b/.test(limpa)
          ? "Não invento exemplo nem incidência em prova fora do texto. O artigo aberto diz:"
          : undefined;
      return respostaDoContexto(contexto, textoDoArtigo(dados, fonte, nota), [fonte]);
    }
    case "leis": {
      const leis = (contexto.leisIds ?? [])
        .map((id) => dados.leis[id])
        .filter(Boolean);
      if (!leis.length) {
        return respostaDoContexto(contexto,
          `A área ${contexto.area ?? "selecionada"} ainda não entrou no pacote, então não há lei dela para eu citar. Escolha outra área ou pergunte uma situação.`,
          [], false);
      }
      if (pedePrazo) {
        const fontes = buscarTermoNoEscopo(dados, "prazo", { leisIds: contexto.leisIds });
        if (!fontes.length) {
          return respostaDoContexto(contexto,
            `Não encontrei prazo nas leis da área ${contexto.area} que estão no pacote (${leis.map((l) => l.apelido || l.titulo).join(", ")}). Diga a situação para eu pousar no artigo exato.`,
            [], false);
        }
        return respostaDoContexto(contexto,
          textoDoArtigo(dados, fontes[0],
            `Prazo dentro da área ${contexto.area} selecionada — o artigo que mais trata dele nas leis dessa área:`),
          fontes);
      }
      const lista = leis
        .map((l) => `${l.apelido || l.titulo} (${l.artigos.length} artigos)`)
        .join("; ");
      return respostaDoContexto(contexto,
        contexto.area === "Todas"
          ? `Você está em Leis sem área filtrada. No pacote estão ${leis.length} leis: ${lista}. Selecione uma área ou diga a situação que eu pouso no artigo exato.`
          : `Você selecionou a área ${contexto.area}. No pacote, ela tem: ${lista}. Pergunte uma situação dessa área que eu pouso no artigo exato.`);
    }
    case "estudar": {
      const objetivo = contexto.objetivo ?? "seu objetivo";
      const assuntos = contexto.assuntos ?? [];
      if (pedePrazo && contexto.areasLei?.length) {
        const fontes = buscarTermoNoEscopo(dados, "prazo", { areasLei: contexto.areasLei });
        if (fontes.length) {
          return respostaDoContexto(contexto,
            textoDoArtigo(dados, fontes[0],
              `Prazo nas leis dos assuntos marcados para ${objetivo} (${assuntos.join(", ")}):`),
            fontes);
        }
      }
      if (!assuntos.length) {
        return respostaDoContexto(contexto,
          `Para ${objetivo}, nenhum assunto está marcado nesta tela — então não há o que revisar primeiro e eu não invento ponto fraco. Marque os assuntos em “Seu objetivo” que a revisão mira neles.`,
          [], false);
      }
      return respostaDoContexto(contexto,
        pedeRevisao
          ? `Para ${objetivo}, revise os assuntos que você marcou nesta tela: ${assuntos.join(", ")}. Comece por ${assuntos[0]}, o primeiro marcado — esta tela não me mostra desempenho por assunto, então não afirmo qual é seu ponto fraco.`
          : `Você está estudando para ${objetivo}, com estes assuntos marcados: ${assuntos.join(", ")}. Pergunte uma situação de um deles que eu respondo com o artigo exato.`);
    }
    case "salvos": {
      const fontes = (contexto.artigos ?? [])
        .map((a) => fonteDe(dados, a.leiId, a.indice))
        .filter((f): f is FonteIA => f !== null);
      if (!fontes.length) {
        return respostaDoContexto(contexto,
          "Você ainda não salvou nenhum artigo, então não há salvo para eu explicar ou revisar. Salve um artigo no leitor e pergunte de novo aqui.",
          [], false);
      }
      if (pedePrazo) {
        const comPrazo = buscarTermoNoEscopo(dados, "prazo", { artigos: contexto.artigos });
        if (!comPrazo.length) {
          return respostaDoContexto(contexto,
            `Nenhum dos seus ${fontes.length} artigos salvos menciona prazo. Seus salvos são: ${fontes.map((f) => `${f.apelido} · ${f.rotulo}`).join("; ")}.`,
            fontes.slice(0, 5), false);
        }
        return respostaDoContexto(contexto,
          textoDoArtigo(dados, comPrazo[0], "Dos seus artigos salvos, o que trata de prazo é este:"),
          comPrazo);
      }
      return respostaDoContexto(contexto,
        pedeRevisao
          ? `Revise seus artigos salvos, do mais recente para o mais antigo: ${fontes.map((f) => `${f.apelido} · ${f.rotulo}`).join("; ")}. Toque numa fonte abaixo para abrir o artigo.`
          : `Seus artigos salvos são: ${fontes.map((f) => `${f.apelido} · ${f.rotulo}`).join("; ")}. Pergunte sobre um deles que eu explico com o texto da lei.`,
        fontes.slice(0, 5));
    }
    case "perfil": {
      const p = contexto.progresso ?? { salvos: 0, lidos: 0, revisoesPendentes: 0 };
      const conta = contexto.contaLogada
        ? "Sua conta está ligada neste aparelho"
        : "Sua conta não está ligada neste aparelho";
      return respostaDoContexto(contexto,
        pedeRevisao
          ? p.revisoesPendentes > 0
            ? `${conta}. Você tem ${p.revisoesPendentes} ${p.revisoesPendentes === 1 ? "revisão pendente" : "revisões pendentes"} hoje, ${p.salvos} artigos salvos e ${p.lidos} lidos neste aparelho. A fila de revisão fica na tela Estudar.`
            : `${conta}. Nenhuma revisão pendente hoje: ${p.salvos} artigos salvos e ${p.lidos} lidos neste aparelho.`
          : `${conta}. Seu progresso neste aparelho: ${p.salvos} artigos salvos, ${p.lidos} lidos e ${p.revisoesPendentes} revisões pendentes hoje. Não afirmo desempenho além desses números.`);
    }
    case "inicio": {
      const situacao = (contexto.situacao ?? "").trim();
      if (!situacao) {
        return respostaDoContexto(contexto,
          "Você ainda não digitou uma situação no Início, então não há “isso” para eu explicar. Digite a situação na busca (ex.: “comprei online e quero devolver”) ou pergunte a situação aqui.",
          [], false);
      }
      const fontes = recuperar(dados, `${situacao} ${pergunta}`, null, 3);
      if (!fontes.length) {
        return respostaDoContexto(contexto,
          `Não encontrei nas leis do pacote para a situação que você digitou: “${situacao}”. Diga com outras palavras ou o nome da lei.`,
          [], false);
      }
      return respostaDoContexto(contexto,
        textoDoArtigo(dados, fontes[0],
          `Para a situação que você digitou no Início (“${situacao}”):`),
        fontes);
    }
    default:
      return respostaDoContexto(contexto,
        "Nesta tela não há um item aberto para eu explicar. Pergunte uma situação que eu respondo com o artigo exato.",
        [], false);
  }
}

// A fonte principal está dentro do escopo da tela? Só então o
// rótulo de contexto acompanha a resposta explícita.
function fonteNoEscopo(fonte: FonteIA, contexto: ContextoTelaIA, dados: Pacote): boolean {
  if (contexto.leiId != null && contexto.indice != null)
    return fonte.leiId === contexto.leiId && fonte.indice === contexto.indice;
  if (contexto.leisIds?.length) return contexto.leisIds.includes(fonte.leiId);
  if (contexto.artigos?.length)
    return contexto.artigos.some((a) => a.leiId === fonte.leiId && a.indice === fonte.indice);
  if (contexto.areasLei?.length) {
    const categoria = dados.leis[fonte.leiId]?.categoria;
    return !!categoria && contexto.areasLei.includes(categoria);
  }
  return false;
}

// Resposta local extrativa: só afirma o que está no trecho citado.
export function responderLocal(
  dados: Pacote,
  pergunta: string,
  contexto?: ContextoIA | null,
): RespostaIA {
  const telaCtx = ehContextoTela(contexto) ? contexto : null;
  if (ehSaudacao(pergunta)) {
    return {
      encontrou: false,
      texto: "Olá! Pergunte uma situação e eu respondo com o artigo exato. Ex.: “comprei online, posso devolver?”",
      fontes: [],
      modo: "local",
      ...(telaCtx ? { contextoUsado: telaCtx.rotulo } : {}),
    };
  }
  if (classificarPergunta(pergunta).intencao === "escrita") {
    return {
      encontrou: false,
      texto: "Não executo ações por você: salvar ou apagar só pelo seu toque, com confirmação. Pergunte a situação que eu mostro o artigo.",
      fontes: [],
      modo: "local",
      ...(telaCtx ? { contextoUsado: telaCtx.rotulo } : {}),
    };
  }
  // Pergunta ambígua: o referente é a tela. Sem contexto de tela
  // (chamada antiga só com artigo), o artigo aberto é o referente.
  if (ehPerguntaAmbigua(pergunta)) {
    if (telaCtx) return responderAmbigua(dados, pergunta, telaCtx);
    const artigoCtx = artigoDoContexto(contexto);
    if (artigoCtx) {
      const fonte = fonteDe(dados, artigoCtx.leiId, artigoCtx.indice);
      if (fonte) {
        return {
          encontrou: true,
          texto: textoDoArtigo(dados, fonte),
          resumo: resumirTexto(textoDoArtigo(dados, fonte)),
          fontes: [fonte],
          modo: "local",
          contextoUsado: `Leitor · ${fonte.apelido} · ${fonte.rotulo}`,
        };
      }
    }
  }
  const orcamento = orcamentoPara(classificarPergunta(pergunta).esforco);
  const fontes = recuperar(dados, pergunta, contexto, Math.max(orcamento.maxFontes, 1));
  if (!fontes.length) {
    return {
      encontrou: false,
      texto: "Não encontrei nas leis do pacote. Diga a situação com outras palavras ou o nome da lei.",
      fontes: [],
      modo: "local",
      ...(telaCtx ? { contextoUsado: telaCtx.rotulo } : {}),
    };
  }
  const [principal, ...resto] = fontes;
  // Fonte secundária fraca polui: só entra se for comparável à
  // principal. No leitor, o artigo aberto manda sozinho.
  const outras = resto.filter(
    (f) => f.pontos >= principal.pontos * (artigoDoContexto(contexto) ? 1 : 0.75),
  );
  let texto = textoDoArtigo(dados, principal);
  if (outras.length) {
    texto += `\n\nVeja também: ${outras.map((f) => `${f.apelido}, ${f.rotulo}`).join("; ")}.`;
  }
  return {
    encontrou: true, texto, resumo: resumirTexto(texto),
    fontes: [principal, ...outras], modo: "local",
    ...(telaCtx && fonteNoEscopo(principal, telaCtx, dados)
      ? { contextoUsado: telaCtx.rotulo }
      : {}),
  };
}

// Privacidade (etapa 6, freeai.com de teste): ao provedor externo vai
// só lei pública + pergunta minimizada. Remove segredo (Bearer,
// token/chave/api_key=), e-mail, CPF, telefone e sequências longas de
// dígitos antes de enviar — segredo colado na pergunta nunca sai do
// aparelho.
export function minimizarPergunta(pergunta: string): string {
  return redigirSegredos(pergunta)
    .replace(/[\w.+-]+@[\w-]+\.[\w.]+/g, "[e-mail removido]")
    .replace(/\b\d{3}\.?\d{3}\.?\d{3}-?\d{2}\b/g, "[documento removido]")
    .replace(/\(?\b\d{2}\)?\s?9?\d{4}[- ]?\d{4}\b/g, "[telefone removido]")
    .replace(/\b\d{7,}\b/g, "[número removido]")
    .slice(0, 600);
}

// Validação de citações (etapa 6): resposta externa só é aceita se
// citar ao menos uma fonte enviada e não citar artigo fora das fontes.
// Citação esperada no formato [CDC · Art. 49] ou menção "Art. 49".
export function validarCitacoes(texto: string, fontes: FonteIA[]): boolean {
  // Citação válida casa lei + rótulo de uma fonte enviada, ex.:
  // [CDC · Art. 49]. Colchete sem isso, lei trocada ou artigo
  // inventado (49-A fora das fontes) recusam a resposta inteira.
  const validas = new Set(fontes.flatMap((f) => [
    normalizar(`${f.apelido} · ${f.rotulo}`),
    ...(f.sigla ? [normalizar(`${f.sigla} · ${f.rotulo}`)] : []),
  ]));
  const citacoes = [...texto.matchAll(/\[([^\]]+)\]/g)].map((m) => normalizar(m[1].trim()));
  if (!citacoes.length) return false;
  return citacoes.every((c) => validas.has(c));
}

// --- Verificador da resposta externa (etapa 11) ---------------------

export interface VerificacaoIA {
  ok: boolean;
  motivos: string[];
}

// Alegação de ação executada: o modelo não escreve na Lexia, então
// "salvei/apaguei/agendei..." na resposta é sempre falso e recusa —
// inclusive na passiva/terceira pessoa ("foi agendado", "Guardei nos
// seus salvos", "Seus salvos foram atualizados"), que afirma o mesmo
// fato sem dizer "eu".
const ACAO_EXECUTADA = new RegExp(
  [
    // Primeira pessoa: salvei, guardei, atualizei...
    "\\b(salvei|apaguei|exclui|criei|agendei|enviei|publiquei|alterei|marquei|adicionei|removi|compartilhei|guardei|atualizei|registrei|anotei)\\b",
    // Passiva/terceira pessoa: foi agendado, foram atualizados,
    // está salvo, ficou guardado...
    "\\b(foi|foram|esta|estao|ficou|ficaram|ja foi|ja esta|ja estao)\\s+" +
      "(salv|apagad|excluid|criad|agendad|enviad|publicad|alterad|marcad|adicionad|removid|compartilhad|atualizad|guardad|registrad)(o|a|os|as)\\b",
    // Contêiner do usuário dado como alterado.
    "\\b(seus|meus)\\s+(salvos|favoritos)\\b[^.]{0,30}\\b(atualizad|salv|guardad|removid|apagad)(o|a|os|as)?\\b",
  ].join("|"),
);
// Sem \b antes de api_key: "FREEAI_API_KEY=..." também é segredo
// (o _ antes de API é caractere de palavra e furava a fronteira).
const PADRAO_SEGREDO =
  /(\bBearer\s+\S+|\bsk-[A-Za-z0-9_-]{8,}|(?:api[_-]?key|apikey|access[_-]?token|token|secret)\s*[:=]\s*\S+)/i;

export function redigirSegredos(texto: string): string {
  return texto
    .replace(/\bBearer\s+\S+/gi, "Bearer [redigido]")
    .replace(/\bsk-[A-Za-z0-9_-]{8,}/g, "[redigido]")
    .replace(/((?:api[_-]?key|apikey|access[_-]?token|token|secret|senha|chave)\s*[:=]\s*)\S+/gi, "$1[redigido]")
    .replace(/\b(token|chave|senha)\s+(?:é|eh)\s+\S+/gi, "$1 [redigido]")
    .replace(/\b(token|chave)\s+(?=[A-Za-z0-9_-]*\d)[A-Za-z0-9_-]{8,}/gi, "$1 [redigido]");
}

// Leis conhecidas para detectar lei trocada no artigo solto ("art.
// 49 da CLT" quando a fonte enviada é CDC Art. 49): frase/sigla ->
// grupo canônico, e a fonte casa se sigla ou apelido é do grupo.
const GRUPOS_LEI: Record<string, string[]> = {
  cdc: ["cdc", "codigo de defesa do consumidor"],
  clt: ["clt", "consolidacao das leis do trabalho"],
  cf: ["cf", "constituicao federal", "constituicao"],
  cc: ["cc", "codigo civil"],
  cp: ["cp", "codigo penal"],
  cpc: ["cpc", "codigo de processo civil"],
  cpp: ["cpp", "codigo de processo penal"],
  ctn: ["ctn", "codigo tributario nacional"],
  eca: ["eca", "estatuto da crianca e do adolescente"],
  lgpd: ["lgpd", "lei geral de protecao de dados"],
  ctb: ["ctb", "codigo de transito brasileiro"],
  ldb: ["ldb", "lei de diretrizes e bases"],
  lpi: ["lpi", "lei de propriedade industrial", "propriedade industrial"],
  locacoes: ["lei do inquilinato", "lei de locacoes", "inquilinato", "locacoes"],
};
const FRASE_LEI =
  "(codigo de defesa do consumidor|consolidacao das leis do trabalho|codigo de processo civil|codigo de processo penal|codigo tributario nacional|estatuto da crianca e do adolescente|lei geral de protecao de dados|codigo de transito brasileiro|lei de diretrizes e bases|lei de propriedade industrial|codigo civil|codigo penal|constituicao federal|lei do inquilinato|lei de locacoes|constituicao|cdc|clt|cpc|cpp|ctn|eca|lgpd|ctb|ldb|lpi|cf|cc|cp)";

function fonteCasaLei(fonte: FonteIA, frase: string): boolean {
  const sigla = normalizar(fonte.sigla ?? "");
  const apelido = normalizar(fonte.apelido);
  if (sigla && sigla === frase) return true;
  if (apelido === frase || apelido.includes(frase)) return true;
  const grupo = Object.values(GRUPOS_LEI).find((aliases) => aliases.includes(frase));
  if (!grupo) return false;
  return grupo.some((alias) => sigla === alias || apelido === alias || apelido.includes(alias));
}

// Além da citação em colchetes: artigo citado solto no texto também
// precisa estar nas fontes enviadas, a resposta não pode alegar ação
// executada nem vazar segredo, e tamanho absurdo é recusado.
export function verificarRespostaExterna(texto: string, fontes: FonteIA[]): VerificacaoIA {
  const motivos: string[] = [];
  const limpo = (texto ?? "").trim();
  if (!limpo) motivos.push("resposta_vazia");
  if (limpo.length > 4000) motivos.push("resposta_longa_demais");
  if (limpo && !validarCitacoes(limpo, fontes)) motivos.push("citacao_fora_das_fontes");
  const numeroDaFonte = (f: FonteIA) =>
    normalizar(f.rotulo).replace(/[^0-9a-z-]/g, "").replace(/^artigo/, "").replace(/^art/, "");
  const numerosFontes = new Set(fontes.map(numeroDaFonte));
  const norm = normalizar(limpo);
  // Artigo citado solto em qualquer forma — "artigo 999", "art. nº
  // 999", "art. 999" — também precisa estar nas fontes enviadas.
  const MENCAO_ARTIGO = "(?:artigo|art)\\.?\\s*(?:n[ºo°.]?|numero|num\\.)?\\s*(\\d+(?:-[a-z])?)\\s*[ºo°]?";
  for (const m of norm.matchAll(new RegExp(`\\b${MENCAO_ARTIGO}\\b`, "g"))) {
    if (!numerosFontes.has(m[1])) motivos.push("artigo_fora_das_fontes");
  }
  // Lei trocada no artigo solto: número certo com lei errada ("art.
  // 49 da CLT", "CLT, art. 49", "artigo 49 do Código Civil" com fonte
  // CDC) recusa igual — a atribuição precisa casar lei E número de
  // uma fonte enviada.
  const atribuicoes: { frase: string; numero: string }[] = [];
  for (const m of norm.matchAll(
    new RegExp(
      `\\b${MENCAO_ARTIGO}(?:\\s*,\\s*(?:da|do|de)?\\s*|\\s+(?:da|do|de|na|no|das|dos)\\s+|\\s+)${FRASE_LEI}\\b`,
      "g",
    ),
  )) atribuicoes.push({ numero: m[1], frase: m[2] });
  for (const m of norm.matchAll(
    new RegExp(`\\b${FRASE_LEI}\\b[\\s,·:\\-]{0,4}(?:o\\s+|a\\s+)?${MENCAO_ARTIGO}`, "g"),
  )) atribuicoes.push({ frase: m[1], numero: m[2] });
  // Sigla genérica em caixa alta atribuída ao artigo ("art. 49 da
  // XYZ", "XYZ art. 49") também precisa ser a lei da fonte.
  for (const m of limpo.matchAll(
    /\b(?:[Aa]rtigo|[Aa]rt)\.?\s*(?:n[ºo°.]?)?\s*(\d+(?:-[A-Za-z])?)\s*[ºo°]?\s*(?:da|do|de|na|no)\s+([A-Z]{2,6})\b/g,
  )) atribuicoes.push({ numero: normalizar(m[1]), frase: normalizar(m[2]) });
  for (const m of limpo.matchAll(
    /\b([A-Z]{2,6})[\s,·:-]{1,4}(?:o\s+|a\s+)?(?:[Aa]rtigo|[Aa]rt)\.?\s*(?:n[ºo°.]?)?\s*(\d+(?:-[A-Za-z])?)/g,
  )) atribuicoes.push({ frase: normalizar(m[1]), numero: normalizar(m[2]) });
  for (const a of atribuicoes) {
    const casa = fontes.some(
      (f) => numeroDaFonte(f) === a.numero && fonteCasaLei(f, a.frase),
    );
    if (!casa) motivos.push("lei_trocada_no_artigo");
  }
  if (ACAO_EXECUTADA.test(normalizar(limpo))) motivos.push("alegacao_de_escrita_executada");
  if (PADRAO_SEGREDO.test(limpo)) motivos.push("possivel_segredo_na_resposta");
  return { ok: motivos.length === 0, motivos: [...new Set(motivos)] };
}

// --- Erro classificado, sem vazar detalhe (etapa 11) ----------------

export type CodigoErroIA =
  | "timeout"
  | "rede"
  | "limite_provedor"
  | "provedor_indisponivel"
  | "sem_configuracao"
  | "resposta_invalida"
  | "cooldown"
  | "desconhecido";

export interface ErroClassificadoIA {
  codigo: CodigoErroIA;
  // Mensagem segura para tela/log: nunca carrega mensagem original,
  // corpo do provedor, chave ou dado da pergunta.
  mensagemSegura: string;
}

const MENSAGENS_ERRO: Record<CodigoErroIA, string> = {
  timeout: "O provedor demorou demais; resposta local usada.",
  rede: "Sem conexão com o provedor; resposta local usada.",
  limite_provedor: "Limite do provedor atingido; resposta local usada.",
  provedor_indisponivel: "Provedor indisponível; resposta local usada.",
  sem_configuracao: "IA externa não configurada; resposta local usada.",
  resposta_invalida: "Resposta externa recusada na verificação; resposta local usada.",
  cooldown: "Provedor em pausa após falha recente; resposta local usada.",
  desconhecido: "Falha na IA externa; resposta local usada.",
};

export function classificarErroIA(entrada: unknown): ErroClassificadoIA {
  let codigo: CodigoErroIA = "desconhecido";
  if (typeof entrada === "number") {
    if (entrada === 429) codigo = "limite_provedor";
    else if (entrada === 401 || entrada === 403 || entrada === 503) codigo = "sem_configuracao";
    else if (entrada >= 500) codigo = "provedor_indisponivel";
    else if (entrada >= 400) codigo = "resposta_invalida";
  } else if (entrada && typeof entrada === "object") {
    const nome = String((entrada as { name?: unknown }).name ?? "");
    if (nome === "AbortError" || nome === "TimeoutError") codigo = "timeout";
    else if (entrada instanceof TypeError) codigo = "rede";
  } else if (typeof entrada === "string" && entrada in MENSAGENS_ERRO) {
    codigo = entrada as CodigoErroIA;
  }
  return { codigo, mensagemSegura: MENSAGENS_ERRO[codigo] };
}

// --- Telemetria sanitizada (etapa 11) -------------------------------

export interface TelemetriaIA {
  intencao: IntencaoIA;
  esforco: EsforcoIA;
  modo: "local" | "externa" | "local_fallback";
  latenciaMs: number;
  fallback: boolean;
  motivoFallback?: CodigoErroIA;
  fontes: number;
  // Tokens/custo só quando o provedor devolve; desconhecido é null,
  // nunca zero inventado (zero afirmaria "foi grátis" sem prova).
  tokensEntrada: number | null;
  tokensSaida: number | null;
  custo: number | null;
  modelo?: string;
  promptVersao?: string;
}

const INTENCOES: IntencaoIA[] = ["saudacao", "sem_fonte", "situacao_simples", "analise", "estudo", "comparacao", "escrita"];
const ESFORCOS: EsforcoIA[] = ["nenhum", "baixo", "medio", "alto"];

function numeroOuNulo(v: unknown): number | null {
  return typeof v === "number" && Number.isFinite(v) && v >= 0 ? v : null;
}

// Lista branca: qualquer campo fora do contrato (pergunta, texto,
// e-mail, nome...) é descartado, não mascarado — o que não entra,
// não vaza.
export function sanitizarTelemetria(bruta: Record<string, unknown>): TelemetriaIA {
  const intencao = INTENCOES.includes(bruta.intencao as IntencaoIA)
    ? (bruta.intencao as IntencaoIA) : "situacao_simples";
  const esforco = ESFORCOS.includes(bruta.esforco as EsforcoIA)
    ? (bruta.esforco as EsforcoIA) : "baixo";
  const modo = bruta.modo === "externa" || bruta.modo === "local_fallback" ? bruta.modo : "local";
  const motivo = typeof bruta.motivoFallback === "string" && bruta.motivoFallback in MENSAGENS_ERRO
    ? (bruta.motivoFallback as CodigoErroIA) : undefined;
  const modelo = typeof bruta.modelo === "string" && /^[\w./:-]{1,80}$/.test(bruta.modelo)
    ? bruta.modelo : undefined;
  const promptVersao = typeof bruta.promptVersao === "string" && /^[\w.-]{1,60}$/.test(bruta.promptVersao)
    ? bruta.promptVersao : undefined;
  return {
    intencao,
    esforco,
    modo,
    latenciaMs: Math.max(0, Math.round(numeroOuNulo(bruta.latenciaMs) ?? 0)),
    fallback: bruta.fallback === true,
    ...(motivo ? { motivoFallback: motivo } : {}),
    fontes: Math.min(TETO_DURO_IA.maxFontes, Math.floor(numeroOuNulo(bruta.fontes) ?? 0)),
    tokensEntrada: numeroOuNulo(bruta.tokensEntrada),
    tokensSaida: numeroOuNulo(bruta.tokensSaida),
    custo: numeroOuNulo(bruta.custo),
    ...(modelo ? { modelo } : {}),
    ...(promptVersao ? { promptVersao } : {}),
  };
}

// --- Cooldown do provedor (etapa 11) --------------------------------
// Após falha externa, pausa de 2 minutos sem nova chamada (o mesmo
// respiro que o Vito usa no pool): o spark segue local e honesto em
// vez de martelar provedor fora do ar a cada pergunta.
export const COOLDOWN_PROVEDOR_MS = 2 * 60 * 1000;
let cooldownAteMs = 0;

export function registrarFalhaProvedorIA(agoraMs: number = Date.now()): void {
  cooldownAteMs = agoraMs + COOLDOWN_PROVEDOR_MS;
}

export function provedorEmCooldownIA(agoraMs: number = Date.now()): boolean {
  return agoraMs < cooldownAteMs;
}

export function reiniciarCooldownIA(): void {
  cooldownAteMs = 0;
}

// Fontes do envio externo dentro do orçamento: contagem e total de
// caracteres com teto duro, fatia igual por fonte para nenhuma fonte
// citada ir sem texto. O teto inclui o cabeçalho [apelido · rótulo]
// e o separador entre fontes: apelido/rótulo longos comem fatia do
// texto, não estouram o contexto por fora da conta.
export interface FonteEnvioIA {
  leiId: string;
  apelido: string;
  rotulo: string;
  texto: string;
}

export function montarFontesEnvio(
  dados: Pacote,
  fontes: FonteIA[],
  orcamento: OrcamentoIA,
): FonteEnvioIA[] {
  const limite = Math.min(orcamento.maxFontes, TETO_DURO_IA.maxFontes);
  const tetoChars = Math.min(orcamento.maxCharsContexto, TETO_DURO_IA.maxCharsContexto);
  const escolhidas = fontes.slice(0, Math.max(0, limite));
  if (!escolhidas.length || tetoChars <= 0) return [];
  const fatia = Math.floor(tetoChars / escolhidas.length);
  return escolhidas.map((f) => {
    // Cabeçalho no formato que a função monta: "[apelido · rotulo] "
    // (+ separador "\n\n" entre fontes) sai da mesma fatia.
    const apelido = (f.sigla ?? f.apelido).slice(0, Math.min(60, Math.max(0, fatia - 8)));
    const rotulo = f.rotulo.slice(
      0,
      Math.min(40, Math.max(0, fatia - 8 - apelido.length)),
    );
    const cabecalho = apelido.length + rotulo.length + 6; // "[ · ] "
    const texto = (dados.leis[f.leiId]?.artigos[f.indice]?.texto ?? f.trecho).slice(
      0,
      Math.max(0, fatia - cabecalho - 2),
    );
    return { leiId: f.leiId, apelido, rotulo, texto };
  });
}

// Ponto de ligação da IA generativa externa (ver cabeçalho). Sem
// endpoint, ou no fastpath (saudação, sem fonte, situação simples,
// escrita), responde local sem chamada externa. Com endpoint e
// intenção que justifica (análise/estudo/comparação), manda pergunta
// minimizada + fontes dentro do orçamento e só aceita resposta que
// passe no verificador; qualquer falha classifica o erro, arma o
// cooldown e cai para o local. Telemetria sanitizada acompanha a
// resposta e o callback opcional — sem pergunta nem dado pessoal.
export interface OpcoesResponderIA {
  // JWT da sessão Clerk: a função exige login (2027-01-02). Sem
  // token, nem chama — cai no local honesto.
  token?: string | null;
  agora?: () => number;
  buscar?: typeof fetch;
  aoTelemetria?: (telemetria: TelemetriaIA) => void;
}

interface CorpoExternoIA {
  resposta?: string;
  meta?: {
    modelo?: string;
    promptVersao?: string;
    uso?: { tokensEntrada?: number | null; tokensSaida?: number | null; custo?: number | null };
  };
}

// Contexto da tela que pode sair do aparelho: só estrutura e
// rótulos minimizados (situação digitada passa pela mesma
// minimização da pergunta), sem identidade nem texto livre longo.
export function sanitizarContextoEnvio(contexto?: ContextoIA | null): unknown {
  if (!contexto) return null;
  if (!ehContextoTela(contexto)) return contexto;
  return {
    tela: contexto.tela,
    rotulo: minimizarPergunta(contexto.rotulo).slice(0, 160),
    ...(contexto.leiId != null && contexto.indice != null
      ? { leiId: contexto.leiId, indice: contexto.indice }
      : {}),
    ...(contexto.area ? { area: contexto.area.slice(0, 60) } : {}),
    ...(contexto.leisIds?.length ? { leisIds: contexto.leisIds.slice(0, 30) } : {}),
    ...(contexto.objetivo ? { objetivo: contexto.objetivo.slice(0, 60) } : {}),
    ...(contexto.assuntos?.length
      ? { assuntos: contexto.assuntos.slice(0, 20).map((a) => minimizarPergunta(a).slice(0, 80)) }
      : {}),
    ...(contexto.artigos?.length ? { artigos: contexto.artigos.slice(0, 50) } : {}),
    ...(contexto.contaLogada != null ? { contaLogada: contexto.contaLogada } : {}),
    ...(contexto.progresso ? { progresso: contexto.progresso } : {}),
  };
}

export async function responder(
  dados: Pacote,
  pergunta: string,
  contexto?: ContextoIA | null,
  endpoint: string = ENDPOINT_IA,
  opcoes: OpcoesResponderIA = {},
): Promise<RespostaIA> {
  const agora = opcoes.agora ?? Date.now;
  const inicio = agora();
  const local = responderLocal(dados, pergunta, contexto);
  const classificacao = classificarPergunta(pergunta, { encontrou: local.encontrou });
  const fechar = (
    resposta: RespostaIA,
    extra: Partial<TelemetriaIA> = {},
  ): RespostaIA => {
    const telemetria = sanitizarTelemetria({
      intencao: classificacao.intencao,
      esforco: classificacao.esforco,
      modo: resposta.modo,
      latenciaMs: agora() - inicio,
      fallback: false,
      fontes: resposta.fontes.length,
      tokensEntrada: null,
      tokensSaida: null,
      custo: null,
      ...extra,
    });
    opcoes.aoTelemetria?.(telemetria);
    return { ...resposta, telemetria };
  };
  const cairParaLocal = (codigo: CodigoErroIA): RespostaIA => {
    registrarFalhaProvedorIA(agora());
    return fechar(local, { modo: "local_fallback", fallback: true, motivoFallback: codigo });
  };

  if (!endpoint || !opcoes.token || !local.encontrou || !classificacao.precisaExterna) return fechar(local);
  if (provedorEmCooldownIA(agora()))
    return fechar(local, { modo: "local_fallback", fallback: true, motivoFallback: "cooldown" });

  const orcamento = orcamentoPara(classificacao.esforco);
  // Pergunta ambígua: as fontes são as que o contexto da tela
  // resolveu localmente; recuperar pela pergunta solta traria
  // artigo sem referente. Sem fonte local (Estudar/Perfil/Leis
  // respondendo do estado da tela), nada vai ao provedor.
  const ambigua = ehPerguntaAmbigua(pergunta);
  const recuperadas = ambigua ? [] : recuperar(dados, pergunta, contexto, orcamento.maxFontes);
  const fontesBase = recuperadas.length ? recuperadas : local.fontes;
  const fontesEnvio = montarFontesEnvio(dados, fontesBase, orcamento);
  if (!fontesEnvio.length) return fechar(local);
  const fontesVerificacao: FonteIA[] = fontesBase.slice(0, fontesEnvio.length);

  try {
    const controle = new AbortController();
    const t = setTimeout(() => controle.abort(), orcamento.timeoutMs || 15000);
    const buscar = opcoes.buscar ?? fetch;
    const resposta = await buscar(endpoint, {
      method: "POST",
      headers: { "content-type": "application/json",
                 authorization: `Bearer ${opcoes.token}`,
                 ...(CHAVE_PUBLICA_SUPABASE ? { apikey: CHAVE_PUBLICA_SUPABASE } : {}) },
      signal: controle.signal,
      body: JSON.stringify({
        // Ambígua vai expandida com o referente da tela, senão o
        // provedor recebe "explica isso" sem o "isso".
        pergunta: minimizarPergunta(
          ambigua && ehContextoTela(contexto)
            ? `Contexto da tela: ${contexto.rotulo}. Pergunta: ${pergunta}`
            : pergunta,
        ).slice(0, orcamento.maxCharsPergunta),
        contexto: sanitizarContextoEnvio(contexto),
        intencao: classificacao.intencao,
        esforco: classificacao.esforco,
        fontes: fontesEnvio,
      }),
    }).finally(() => clearTimeout(t));
    if (!resposta.ok) return cairParaLocal(classificarErroIA(resposta.status).codigo);
    const corpo = (await resposta.json().catch(() => null)) as CorpoExternoIA | null;
    const texto = corpo?.resposta?.trim();
    if (!texto) return cairParaLocal("resposta_invalida");
    if (!verificarRespostaExterna(texto, fontesVerificacao).ok)
      return cairParaLocal("resposta_invalida");
    reiniciarCooldownIA();
    return fechar(
      // Resumo recalculado do texto externo: o do local resumiria
      // outro texto e mentiria na folha.
      { ...local, texto, resumo: resumirTexto(texto), fontes: fontesVerificacao, modo: "externa" },
      {
        fontes: fontesEnvio.length,
        tokensEntrada: corpo?.meta?.uso?.tokensEntrada ?? null,
        tokensSaida: corpo?.meta?.uso?.tokensSaida ?? null,
        custo: corpo?.meta?.uso?.custo ?? null,
        modelo: corpo?.meta?.modelo,
        promptVersao: corpo?.meta?.promptVersao,
      },
    );
  } catch (erro) {
    return cairParaLocal(classificarErroIA(erro).codigo);
  }
}
