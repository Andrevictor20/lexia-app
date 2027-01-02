// Pacote de leis local (offline), carregado FORA do primeiro
// quadro (2027-01-01, cobrança do Andre: caixa Google/e-mail
// demorava). Antes, `import leis.json` (7,8 MB, 9.324 artigos)
// era avaliado junto com o bundle antes de qualquer tela: no
// aparelho isso segurava a abertura e a caixa de login. Agora o
// pacote nasce vazio, a tela de login monta já, e
// carregarPacoteLocal() faz o require pesado logo depois do
// primeiro quadro, mutando as mesmas referências (pacote,
// leisLista) que as telas importam. Atualização automática
// (0.2.1) continua trocando em memória via aplicarPacoteEmMemoria.
import type { Lei, Pacote } from "./tipos";

export const pacote: Pacote = {
  manifest: { versao: "", gerado_em: "", fonte: "planalto", leis: [] },
  leis: {},
};
export const ehExemplo = pacote.manifest.fonte === "exemplo";
export const leisLista: Lei[] = [];
export const leiPorId = (id: string): Lei | undefined => pacote.leis[id];
export const artigoPorNumero = (lei: Lei, numero: string) =>
  lei.artigos.find((a) => String(a.numero) === String(numero));
export const artigoGuardado = (lei: Lei | undefined, item: { numero: string; indice?: number }) =>
  lei ? (item.indice != null ? lei.artigos[item.indice] : artigoPorNumero(lei, item.numero)) : undefined;
export const dataBR = (iso: string): string => {
  const p = (iso || "").slice(0, 10).split("-");
  return p.length === 3 ? `${p[2]}/${p[1]}/${p[0]}` : iso || "—";
};

let carregado = false;
// Require tardio do JSON de 7,8 MB: só depois do primeiro quadro
// (App chama no efeito de abertura). Idempotente; retorna se
// carregou agora, para quem chamou forçar o redesenho.
export function carregarPacoteLocal(): boolean {
  if (carregado) return false;
  carregado = true;
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const pacoteJson = require("./leis.json") as Pacote;
  aplicarPacoteEmMemoria(pacoteJson);
  return true;
}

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
