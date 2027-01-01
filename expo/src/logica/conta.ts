// Contas e sincronização (backend etapa 4), local-first:
// - Perfil e dados vivem no aparelho, sem conta obrigatória.
// - Trocar de aparelho hoje: código de sincronização (JSON compacto
//   em base64) exportado/importado pela tela Conta, com mesclagem
//   que nunca apaga o que já existe localmente.
// - Ponto de ligação para conta de verdade: ENDPOINT_SYNC. Quando o
//   Andre escolher o serviço (recomendado: Neon + Cloudflare, mesma
//   direção do Baú, plano gratuito), o backend fino recebe o mesmo
//   pacote abaixo por usuário autenticado (login Google ou código
//   por e-mail) e devolve o mesclado. Nenhuma senha é guardada no app.
import type { ItemGuardado } from "../dados/tipos";
import type { CartaoRevisao, RespostaHistorico } from "./estudo";

export const ENDPOINT_SYNC = "";

export interface PacoteSync {
  schema: 1;
  perfil: string;
  exportadoEm: string;
  salvos: ItemGuardado[];
  lidos: ItemGuardado[];
  revisados: Record<string, string[]>;
  historico: RespostaHistorico[];
  cartoes: CartaoRevisao[];
}

function paraBase64(texto: string): string {
  const bytes = new TextEncoder().encode(texto);
  let bin = "";
  bytes.forEach((b) => { bin += String.fromCharCode(b); });
  return btoa(bin);
}

function deBase64(codigo: string): string {
  const bin = atob(codigo.trim());
  const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
  return new TextDecoder().decode(bytes);
}

export function exportarCodigo(pacote: PacoteSync): string {
  return `LEXIA1.${paraBase64(JSON.stringify(pacote))}`;
}

export function lerCodigo(codigo: string): PacoteSync {
  if (!codigo.trim().startsWith("LEXIA1.")) throw new Error("Código não é da Lexia.");
  const pacote = JSON.parse(deBase64(codigo.trim().slice("LEXIA1.".length)));
  if (pacote?.schema !== 1 || !Array.isArray(pacote.salvos) || !Array.isArray(pacote.lidos)) {
    throw new Error("Código incompleto ou de outra versão.");
  }
  return {
    schema: 1,
    perfil: String(pacote.perfil ?? ""),
    exportadoEm: String(pacote.exportadoEm ?? ""),
    salvos: pacote.salvos,
    lidos: pacote.lidos,
    revisados: pacote.revisados ?? {},
    historico: Array.isArray(pacote.historico) ? pacote.historico : [],
    cartoes: Array.isArray(pacote.cartoes) ? pacote.cartoes : [],
  };
}

function unirItens(a: ItemGuardado[], b: ItemGuardado[]): ItemGuardado[] {
  const vistos = new Set<string>();
  return [...a, ...b].filter((i) => {
    const chave = `${i.leiId}:${i.indice}`;
    if (vistos.has(chave)) return false;
    vistos.add(chave);
    return true;
  });
}

// Mesclagem segura: união de tudo; cartão de revisão fica com o de
// vencimento mais distante (progresso mais avançado), histórico une
// sem duplicar a mesma resposta.
export function mesclar(local: PacoteSync, importado: PacoteSync): PacoteSync {
  const revisados: Record<string, string[]> = { ...local.revisados };
  for (const [dia, chaves] of Object.entries(importado.revisados)) {
    revisados[dia] = [...new Set([...(revisados[dia] ?? []), ...chaves])];
  }
  const histVistos = new Set<string>();
  const historico = [...local.historico, ...importado.historico].filter((h) => {
    const chave = `${h.questaoId}:${h.quando}:${h.acertou}`;
    if (histVistos.has(chave)) return false;
    histVistos.add(chave);
    return true;
  });
  const cartoes = new Map<string, CartaoRevisao>();
  for (const c of [...local.cartoes, ...importado.cartoes]) {
    const atual = cartoes.get(c.chave);
    if (!atual || c.venceEm > atual.venceEm) cartoes.set(c.chave, c);
  }
  return {
    schema: 1,
    perfil: local.perfil || importado.perfil,
    exportadoEm: new Date().toISOString(),
    salvos: unirItens(local.salvos, importado.salvos),
    lidos: unirItens(local.lidos, importado.lidos),
    revisados,
    historico,
    cartoes: [...cartoes.values()],
  };
}
