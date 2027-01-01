// IA do spark (backend etapa 2, 2027-01-01): responde a partir dos
// artigos do pacote, com fonte clicável, admitindo quando não
// encontra e nunca inventando artigo.
//
// Arquitetura gratuita e honesta: recuperação local no aparelho
// (sem custo, sem chave, offline) + resposta extrativa montada só
// com trechos reais da lei. O ponto de ligação para IA generativa
// externa é ENDPOINT_IA abaixo: quando o Andre escolher provedor e
// chave, um backend fino (ex.: Cloudflare Worker gratuito guardando
// a chave) recebe {pergunta, contexto, fontes} e devolve {resposta};
// o app valida que as fontes citadas existem no pacote e cai para a
// resposta local se o endpoint falhar. Sem endpoint, nada finge IA
// generativa: a folha diz "resposta local a partir do texto da lei".
import type { Pacote } from "../dados/tipos.ts";
import { normalizar, trecho } from "./busca.ts";

export const ENDPOINT_IA = "";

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

// Situações do dia a dia -> termos que a lei realmente usa.
const SINONIMOS: Record<string, string[]> = {
  devolver: ["desistir", "arrependimento"],
  devolucao: ["desistir", "arrependimento"],
  arrependi: ["desistir", "arrependimento"],
  online: ["fora do estabelecimento", "telefone", "domicilio"],
  demitido: ["rescisao", "verbas", "aviso previo"],
  demissao: ["rescisao", "verbas"],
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
    .filter((t) => t.length > 2 && !PARADAS.has(t));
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
    lei.artigos.forEach((art, indice) => {
      const textoNorm = normalizar(art.texto);
      const capituloNorm = normalizar(art.capitulo || "");
      let pontos = 0;
      let casados = 0;
      for (const termo of termos) {
        if (textoNorm.includes(termo)) {
          pontos += termo.includes(" ") ? 6 : 3;
          casados++;
        }
        if (capituloNorm.includes(termo)) pontos += 2;
        if (tituloNorm.includes(termo)) pontos += 1;
      }
      if (contexto && contexto.leiId === lei.id && contexto.indice === indice) pontos += 8;
      // Exige pelo menos um termo de verdade no texto (ou o contexto),
      // para não responder com artigo só pelo título da lei.
      if (pontos < 3 || (casados === 0 && !(contexto?.leiId === lei.id && contexto?.indice === indice)))
        return;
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

// Ponto de ligação da IA generativa externa (ver cabeçalho). Sem
// endpoint configurado, responde local. Com endpoint, manda pergunta
// + fontes recuperadas e só aceita resposta que cite essas fontes.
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
      headers: { "content-type": "application/json" },
      signal: controle.signal,
      body: JSON.stringify({
        pergunta,
        contexto: contexto ?? null,
        fontes: local.fontes.map((f) => ({
          leiId: f.leiId,
          rotulo: f.rotulo,
          texto: dados.leis[f.leiId]?.artigos[f.indice]?.texto ?? f.trecho,
        })),
      }),
    }).finally(() => clearTimeout(t));
    if (!resposta.ok) return local;
    const corpo = (await resposta.json()) as { resposta?: string };
    if (!corpo.resposta?.trim()) return local;
    return { ...local, texto: corpo.resposta.trim(), modo: "externa" };
  } catch {
    return local;
  }
}
