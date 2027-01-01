// Serviço de atualização automática (0.2.1): confere o manifest
// remoto ao abrir, baixa só as leis alteradas, valida e aplica.
// Sem rede ou com qualquer erro, o app segue offline com o pacote
// atual — nada aqui bloqueia a abertura nem apaga salvos.
//
// URL configurável: rota padrão decidida com o Andre em 2027-01-01 —
// GitHub agora, no próprio repo público lexia-app (já existe, grátis,
// versionado, pipeline pode rodar agendado lá); Cloudflare como
// evolução quando houver domínio e público. O pacote ainda NÃO foi
// caminho estável: data/manifest.json + data/leis/<id>.json.
// publicado: até lá o app tenta, recebe 404 e segue offline com o
// pacote do bundle, sem erro visível. Na prova web local, o parâmetro
// ?pacote=<url> sobrescreve, para exercitar sem publicar.
import AsyncStorage from "@react-native-async-storage/async-storage";
import { aplicarPacoteEmMemoria, pacote } from "./pacote";
import type { Lei } from "./tipos";
import {
  aplicarAtualizacao,
  leisParaBaixar,
  type Manifest,
  type RegistroAtualizacao,
} from "../logica/atualizacao.ts";

export const URL_PACOTE_REMOTO =
  "https://raw.githubusercontent.com/Andrevictor20/lexia-app/main/data";

const CHAVE = "lexia:pacote-remoto";

interface Salvo {
  manifest: Manifest;
  // Só as leis baixadas (diferença vs. bundle), não o pacote inteiro.
  leis: Record<string, Lei>;
  registro: RegistroAtualizacao;
}

export function urlPacoteRemoto(): string {
  try {
    const busca = (globalThis as { location?: { search?: string } }).location?.search;
    if (busca) {
      const param = new URLSearchParams(busca).get("pacote");
      if (param) return param.replace(/\/$/, "");
    }
  } catch {
    // sem location (Android): vale a constante
  }
  return URL_PACOTE_REMOTO.replace(/\/$/, "");
}

async function buscarJson<T>(url: string): Promise<T> {
  const controle = new AbortController();
  const t = setTimeout(() => controle.abort(), 8000);
  try {
    const resposta = await fetch(url, { signal: controle.signal });
    if (!resposta.ok) throw new Error(`HTTP ${resposta.status} em ${url}`);
    return (await resposta.json()) as T;
  } finally {
    clearTimeout(t);
  }
}

// Aplica a atualização já baixada numa abertura anterior, se ela for
// mais nova que o pacote do bundle. Retorna o registro para o Diário.
export async function carregarAtualizacaoSalva(): Promise<RegistroAtualizacao | null> {
  try {
    const bruto = await AsyncStorage.getItem(CHAVE);
    if (!bruto) return null;
    const salvo = JSON.parse(bruto) as Salvo;
    if (!salvo.manifest || salvo.manifest.versao <= pacote.manifest.versao) return null;
    const { pacote: novo } = aplicarAtualizacao(pacote, salvo.manifest, salvo.leis);
    aplicarPacoteEmMemoria(novo);
    return salvo.registro ?? null;
  } catch {
    return null; // salvo corrompido: segue com o pacote do bundle
  }
}

// Confere o remoto e aplica se houver pacote novo. Retorna o registro
// da atualização aplicada, ou null (já atualizado/sem URL). Erros de
// rede/validação sobem para quem chamou decidir — o App ignora e
// segue offline, sem tela de erro.
export async function conferirAtualizacao(): Promise<RegistroAtualizacao | null> {
  const base = urlPacoteRemoto();
  if (!base) return null;
  const remoto = await buscarJson<Manifest>(`${base}/manifest.json`);
  if (!remoto?.versao || !Array.isArray(remoto.leis)) throw new Error("manifest remoto inválido");
  if (remoto.versao <= pacote.manifest.versao) return null;

  const paraBaixar = leisParaBaixar(pacote.manifest, remoto);
  const baixadas: Record<string, Lei> = {};
  for (const item of paraBaixar) {
    baixadas[item.id] = await buscarJson<Lei>(`${base}/${item.arquivo || `leis/${item.id}.json`}`);
  }
  // Valida tudo e monta o pacote novo antes de tocar no vigente.
  const { pacote: novo, registro } = aplicarAtualizacao(pacote, remoto, baixadas);

  // Persiste só a diferença acumulada vs. bundle para a próxima abertura.
  let anteriores: Record<string, Lei> = {};
  try {
    const bruto = await AsyncStorage.getItem(CHAVE);
    if (bruto) anteriores = (JSON.parse(bruto) as Salvo).leis ?? {};
  } catch {
    anteriores = {};
  }
  const leisSalvas = { ...anteriores, ...baixadas };
  for (const id of Object.keys(leisSalvas)) {
    if (!remoto.leis.some((l) => l.id === id)) delete leisSalvas[id];
  }
  await AsyncStorage.setItem(
    CHAVE,
    JSON.stringify({ manifest: remoto, leis: leisSalvas, registro } satisfies Salvo),
  );
  aplicarPacoteEmMemoria(novo);
  return registro;
}
