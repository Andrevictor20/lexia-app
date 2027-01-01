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
import type { Pacote } from "../dados/tipos.ts";
import { normalizar, trecho } from "./busca.ts";

// Endereço da Edge Function publicada
// (https://<projeto>.supabase.co/functions/v1/ia), quando existir:
// variável pública do Expo, sem chave. Só entra depois da função
// publicada e do segredo cadastrado. Vazio = só local.
export const ENDPOINT_IA =
  (typeof process !== "undefined" && process.env?.EXPO_PUBLIC_ENDPOINT_IA) || "";

// Chave publicável do Supabase, pública por desenho: a função a exige
// no cabeçalho apikey. Referência estática, como o Expo embute.
const CHAVE_PUBLICA_SUPABASE =
  (typeof process !== "undefined" && process.env?.EXPO_PUBLIC_SUPABASE_ANON_KEY) || "";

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
  fontes: FonteIA[];
  modo: "local" | "externa";
}

const PARADAS = new Set(
  "a o e de da do das dos em no na nos nas um uma uns umas que qual quais como quando onde quem por pelo pela para com sem se ao aos à às é são foi ser ter tem meu minha seu sua isso esse essa este esta posso pode devo deve quero saber sobre artigo art lei".split(" "),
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

// Situações do dia a dia -> termos que a lei realmente usa.
const SINONIMOS: Record<string, string[]> = {
  devolver: ["desistir", "arrependimento"],
  devolucao: ["desistir", "arrependimento"],
  arrependi: ["desistir", "arrependimento"],
  online: ["fora do estabelecimento", "telefone", "domicilio"],
  demitido: ["rescisao", "verbas rescisorias", "aviso previo"],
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
};

export function termosDaPergunta(pergunta: string): string[] {
  const base = normalizar(pergunta)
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
export function recuperar(
  dados: Pacote,
  pergunta: string,
  contexto?: ContextoArtigo | null,
  limite = 3,
): (FonteIA & { pontos: number })[] {
  const termos = termosDaPergunta(pergunta);
  if (!termos.length && !contexto) return [];
  const resultados: (FonteIA & { pontos: number })[] = [];
  for (const lei of Object.values(dados.leis)) {
    const tituloNorm = normalizar(`${lei.titulo} ${lei.apelido ?? ""} ${lei.sigla ?? ""} ${lei.categoria ?? ""}`);
    const palavrasTitulo = palavras(tituloNorm);
    lei.artigos.forEach((art, indice) => {
      const textoNorm = normalizar(art.texto);
      const palavrasTexto = palavras(textoNorm);
      const capituloNorm = normalizar(art.capitulo || "");
      const palavrasCapitulo = palavras(capituloNorm);
      let pontos = 0;
      let casados = 0;
      for (const termo of termos) {
        if (casaTermo(palavrasTexto, textoNorm, termo)) {
          pontos += termo.includes(" ") ? 6 : termo.length >= 5 ? 5 : 3;
          casados++;
        }
        if (casaTermo(palavrasCapitulo, capituloNorm, termo)) pontos += 2;
        if (casaTermo(palavrasTitulo, tituloNorm, termo)) pontos += 1;
      }
      const ehContexto = contexto?.leiId === lei.id && contexto?.indice === indice;
      if (ehContexto) pontos += 8;
      // Sem casamento de verdade no texto, ou abaixo do limiar, o
      // artigo não entra: melhor admitir que não achou do que citar
      // artigo aleatório com cara de resposta.
      if (casados === 0 && !ehContexto) return;
      if (pontos < LIMIAR_RELEVANCIA && !ehContexto) return;
      resultados.push({
        leiId: lei.id,
        apelido: lei.apelido || lei.titulo,
        sigla: lei.sigla,
        indice,
        rotulo: art.rotulo || `Art. ${art.numero}`,
        trecho: trecho(art.texto, termos, 110),
        pontos,
      });
    });
  }
  return resultados.sort((a, b) => b.pontos - a.pontos).slice(0, limite);
}

function primeirasFrases(texto: string, max = 320): string {
  const limpo = texto.replace(/\s+/g, " ").trim();
  if (limpo.length <= max) return limpo;
  const corte = limpo.slice(0, max);
  const fim = Math.max(corte.lastIndexOf(". "), corte.lastIndexOf("; "));
  return (fim > 120 ? corte.slice(0, fim + 1) : corte) + "…";
}

// Resposta local extrativa: só afirma o que está no trecho citado.
export function responderLocal(
  dados: Pacote,
  pergunta: string,
  contexto?: ContextoArtigo | null,
): RespostaIA {
  if (ehSaudacao(pergunta) && !contexto) {
    return {
      encontrou: false,
      texto:
        "Olá! Eu respondo a partir das leis do pacote, citando o artigo exato. Pergunte uma situação — por exemplo: “comprei online, posso devolver?” ou “cobrança indevida devolve em dobro?”.",
      fontes: [],
      modo: "local",
    };
  }
  const fontes = recuperar(dados, pergunta, contexto);
  if (!fontes.length) {
    return {
      encontrou: false,
      texto:
        "Não encontrei isso nas leis do pacote. Tente dizer a situação com outras palavras ou o nome da lei — eu só respondo com artigo que existe no aparelho, sem inventar.",
      fontes: [],
      modo: "local",
    };
  }
  const [principal, ...resto] = fontes;
  // Fonte secundária fraca polui: só entra se for comparável à principal.
  const outras = resto.filter((f) => f.pontos >= principal.pontos * 0.6);
  const lei = dados.leis[principal.leiId];
  const artigo = lei?.artigos[principal.indice];
  let texto = `Pelo ${principal.apelido}, ${principal.rotulo}: ${primeirasFrases(artigo?.texto ?? principal.trecho)}`;
  if (outras.length) {
    texto += `\n\nTambém vale olhar: ${outras
      .map((f) => `${f.apelido}, ${f.rotulo}`)
      .join("; ")}. Toque numa fonte abaixo para abrir o artigo exato.`;
  }
  return { encontrou: true, texto, fontes: [principal, ...outras], modo: "local" };
}

// Privacidade (etapa 6, freeai.com de teste): ao provedor externo vai
// só lei pública + pergunta minimizada. Remove e-mail, CPF, telefone
// e sequências longas de dígitos antes de enviar.
export function minimizarPergunta(pergunta: string): string {
  return pergunta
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

// Ponto de ligação da IA generativa externa (ver cabeçalho). Sem
// endpoint configurado, responde local. Com endpoint (Edge Function
// do Supabase guardando a chave — nunca a chave no app), manda
// pergunta minimizada + fontes e só aceita resposta com citação
// validada; qualquer falha cai para o local.
export async function responder(
  dados: Pacote,
  pergunta: string,
  contexto?: ContextoArtigo | null,
  endpoint: string = ENDPOINT_IA,
): Promise<RespostaIA> {
  const local = responderLocal(dados, pergunta, contexto);
  if (!endpoint || !local.encontrou) return local;
  try {
    const controle = new AbortController();
    const t = setTimeout(() => controle.abort(), 15000);
    const resposta = await fetch(endpoint, {
      method: "POST",
      headers: { "content-type": "application/json",
                 ...(CHAVE_PUBLICA_SUPABASE ? { apikey: CHAVE_PUBLICA_SUPABASE } : {}) },
      signal: controle.signal,
      body: JSON.stringify({
        pergunta: minimizarPergunta(pergunta),
        contexto: contexto ?? null,
        fontes: local.fontes.map((f) => ({
          leiId: f.leiId,
          apelido: f.sigla ?? f.apelido,
          rotulo: f.rotulo,
          texto: dados.leis[f.leiId]?.artigos[f.indice]?.texto ?? f.trecho,
        })),
      }),
    }).finally(() => clearTimeout(t));
    if (!resposta.ok) return local;
    const corpo = (await resposta.json()) as { resposta?: string };
    if (!corpo.resposta?.trim()) return local;
    if (!validarCitacoes(corpo.resposta, local.fontes)) return local;
    return { ...local, texto: corpo.resposta.trim(), modo: "externa" };
  } catch {
    return local;
  }
}
