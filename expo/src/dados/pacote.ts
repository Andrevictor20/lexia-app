import pacoteJson from "./leis.json";
import type { Lei, Pacote } from "./tipos";

// JSON local do bundle: funciona offline. Para atualizar com pacote novo
// do pipeline, rode `npm run atualizar-dados` (scripts/atualizar-dados.mjs),
// que copia ../data/manifest.json + ../data/leis/<id>.json para leis.json.
// Em tempo de execução, a atualização automática (0.2.1) troca o pacote
// em memória via aplicarPacoteEmMemoria, sem perder o offline.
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

// Troca o pacote vigente mantendo as mesmas referências importadas
// pelas telas (pacote, leisLista): muta no lugar e quem chamou força
// o redesenho. Salvos/lidos vivem em outra chave e não são tocados.
export function aplicarPacoteEmMemoria(novo: Pacote): void {
  pacote.manifest = novo.manifest;
  for (const id of Object.keys(pacote.leis)) delete pacote.leis[id];
  Object.assign(pacote.leis, novo.leis);
  leisLista.splice(
    0,
    leisLista.length,
    ...novo.manifest.leis
      .map((m) => novo.leis[m.id])
      .filter((l): l is Lei => Boolean(l)),
  );
}
