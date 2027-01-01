// Atualização automática do pacote de leis (0.2.1): lógica pura.
// O app confere o manifest remoto, baixa só as leis cujo hash mudou,
// valida hash por artigo e da lei e só então aplica — tudo de uma
// vez (atômico): qualquer falha mantém o pacote atual intacto.
import type { Artigo, Lei, LeiManifest, Pacote } from "../dados/tipos.ts";
import { hashConjunto, hashTexto } from "./sha256.ts";

export type Manifest = Pacote["manifest"];

export interface MudancaArtigo {
  leiId: string;
  apelido: string;
  sigla?: string;
  tipo: "alterado" | "incluido" | "removido";
  antes: Artigo | null;
  depois: Artigo | null;
}

export interface RegistroAtualizacao {
  versaoAntes: string;
  versaoDepois: string;
  fonte: string;
  conferidoEm: string;
  aplicadoEm: number;
  mudancas: MudancaArtigo[];
}

// Leis a baixar: hash diferente do atual ou lei nova no manifest.
export function leisParaBaixar(atual: Manifest, remoto: Manifest): LeiManifest[] {
  const hashes = new Map(atual.leis.map((l) => [l.id, l.hash]));
  return remoto.leis.filter((l) => hashes.get(l.id) !== l.hash);
}

export function validarLei(lei: Lei, item: LeiManifest): string | null {
  if (!lei || lei.id !== item.id) return "lei baixada não é a esperada";
  if (!Array.isArray(lei.artigos) || lei.artigos.length !== item.artigos)
    return `contagem de artigos não confere (${lei.artigos?.length} ≠ ${item.artigos})`;
  for (const artigo of lei.artigos) {
    if (!artigo.texto || artigo.hash !== hashTexto(artigo.texto))
      return `hash do ${artigo.rotulo || artigo.numero} não confere`;
  }
  if (hashConjunto(lei.artigos) !== item.hash) return "hash da lei não confere";
  return null;
}

// Identidade estável: capítulo + número + ocorrência (ADCT repete número).
function chaves(artigos: Artigo[]): string[] {
  const contagem = new Map<string, number>();
  return artigos.map((a) => {
    const base = `${a.capitulo || ""}|${a.numero}`;
    const n = (contagem.get(base) ?? 0) + 1;
    contagem.set(base, n);
    return `${base}|${n}`;
  });
}

export function diffLei(antes: Lei | undefined, depois: Lei | undefined): MudancaArtigo[] {
  const meta = depois ?? antes;
  if (!meta) return [];
  const artsAntes = antes?.artigos ?? [];
  const artsDepois = depois?.artigos ?? [];
  const mapaAntes = new Map(chaves(artsAntes).map((c, i) => [c, artsAntes[i]]));
  const mapaDepois = new Map(chaves(artsDepois).map((c, i) => [c, artsDepois[i]]));
  const mudancas: MudancaArtigo[] = [];
  const base = { leiId: meta.id, apelido: meta.apelido, sigla: meta.sigla };
  for (const [chave, novo] of mapaDepois) {
    const velho = mapaAntes.get(chave);
    if (!velho) mudancas.push({ ...base, tipo: "incluido", antes: null, depois: novo });
    else if (velho.hash !== novo.hash)
      mudancas.push({ ...base, tipo: "alterado", antes: velho, depois: novo });
  }
  for (const [chave, velho] of mapaAntes) {
    if (!mapaDepois.has(chave))
      mudancas.push({ ...base, tipo: "removido", antes: velho, depois: null });
  }
  return mudancas;
}

// Aplica o pacote remoto sobre o atual. Valida TODAS as leis baixadas
// antes de montar o resultado: se uma falhar, lança e nada muda.
// Leis removidas do manifest remoto saem do pacote (salvos do usuário
// não são tocados aqui — quem guarda é o App, em outra chave).
export function aplicarAtualizacao(
  atual: Pacote,
  remoto: Manifest,
  baixadas: Record<string, Lei>,
  agora: number = Date.now(),
): { pacote: Pacote; registro: RegistroAtualizacao } {
  for (const item of leisParaBaixar(atual.manifest, remoto)) {
    const lei = baixadas[item.id];
    if (!lei) throw new Error(`lei ${item.id} não foi baixada`);
    const problema = validarLei(lei, item);
    if (problema) throw new Error(`${item.apelido}: ${problema}`);
  }
  const leis: Record<string, Lei> = {};
  const mudancas: MudancaArtigo[] = [];
  for (const item of remoto.leis) {
    const nova = baixadas[item.id] ?? atual.leis[item.id];
    if (!nova) throw new Error(`lei ${item.id} ausente no pacote atual e no download`);
    leis[item.id] = nova;
    mudancas.push(...diffLei(atual.leis[item.id], nova));
  }
  for (const id of Object.keys(atual.leis)) {
    if (!leis[id]) mudancas.push(...diffLei(atual.leis[id], undefined));
  }
  const conferidoEm =
    remoto.leis.map((l) => l.conferido_em).sort().slice(-1)[0] ?? "";
  return {
    pacote: { manifest: remoto, leis },
    registro: {
      versaoAntes: atual.manifest.versao,
      versaoDepois: remoto.versao,
      fonte: remoto.fonte,
      conferidoEm,
      aplicadoEm: agora,
      mudancas,
    },
  };
}
