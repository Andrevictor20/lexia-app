import pacoteJson from "./leis.json";
import type { Lei, Pacote } from "./tipos";

// JSON local do bundle: funciona offline. Para atualizar com pacote novo
// do pipeline, rode `npm run atualizar-dados` (scripts/atualizar-dados.mjs),
// que copia ../data/manifest.json + ../data/leis/<id>.json para leis.json.
export const pacote = pacoteJson as unknown as Pacote;
export const ehExemplo = pacote.manifest.fonte === "exemplo";
export const leisLista: Lei[] = pacote.manifest.leis
  .map((m) => pacote.leis[m.id])
  .filter((l): l is Lei => Boolean(l));
export const leiPorId = (id: string): Lei | undefined => pacote.leis[id];
export const artigoPorNumero = (lei: Lei, numero: string) =>
  lei.artigos.find((a) => String(a.numero) === String(numero));
export const artigoGuardado = (lei: Lei | undefined, item: { numero: string; indice?: number }) =>
  lei ? (item.indice != null ? lei.artigos[item.indice] : artigoPorNumero(lei, item.numero)) : undefined;
export const dataBR = (iso: string): string => {
  const p = (iso || "").slice(0, 10).split("-");
  return p.length === 3 ? `${p[2]}/${p[1]}/${p[0]}` : iso || "—";
};
