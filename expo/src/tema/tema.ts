// Lógica pura do tema claro/escuro (sem React Native, testável no
// node): escolha da pessoa, resolução contra o sistema e contraste
// WCAG dos pares que a interface realmente usa.
import { paletaClara, paletaEscura, type Paleta } from "./tokens.ts";

// Escolha guardada no aparelho. Padrão: seguir o sistema.
export type EscolhaTema = "sistema" | "claro" | "escuro";
export type EsquemaTema = "claro" | "escuro";

export const CHAVE_TEMA = "lexia:tema";
export const ESCOLHA_PADRAO: EscolhaTema = "sistema";

export const OPCOES_TEMA: { id: EscolhaTema; nome: string; detalhe: string }[] = [
  { id: "sistema", nome: "Sistema", detalhe: "segue o aparelho" },
  { id: "claro", nome: "Claro", detalhe: "papel claro" },
  { id: "escuro", nome: "Escuro", detalhe: "para ler à noite" },
];

// Valor guardado pode vir de versão antiga ou estar corrompido:
// qualquer coisa fora das três escolhas volta ao padrão (sistema).
export function validarEscolha(bruto: unknown): EscolhaTema {
  return bruto === "claro" || bruto === "escuro" || bruto === "sistema"
    ? bruto
    : ESCOLHA_PADRAO;
}

// useColorScheme devolve "light" | "dark" | null/undefined.
export function resolverEsquema(
  escolha: EscolhaTema,
  sistema: string | null | undefined,
): EsquemaTema {
  if (escolha === "claro" || escolha === "escuro") return escolha;
  return sistema === "dark" ? "escuro" : "claro";
}

export function paletaDoEsquema(esquema: EsquemaTema): Paleta {
  return esquema === "escuro" ? paletaEscura : paletaClara;
}

// Contraste WCAG 2.x entre duas cores hex (#rgb ou #rrggbb).
function luminancia(hex: string): number {
  const limpo = hex.replace("#", "");
  const cheio = limpo.length === 3
    ? limpo.split("").map((c) => c + c).join("")
    : limpo;
  const canal = (i: number) => {
    const v = parseInt(cheio.slice(i, i + 2), 16) / 255;
    return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * canal(0) + 0.7152 * canal(2) + 0.0722 * canal(4);
}

export function contraste(a: string, b: string): number {
  const la = luminancia(a);
  const lb = luminancia(b);
  const [maior, menor] = la >= lb ? [la, lb] : [lb, la];
  return (maior + 0.05) / (menor + 0.05);
}

// Pares texto/fundo que aparecem de verdade nas telas (corpo, meta,
// selo, botão, marca-texto, herói). Todos precisam de 4,5:1 nos
// dois temas — é o que tema.test.ts cobra.
export const PARES_CONTRASTE: [keyof Paleta, keyof Paleta][] = [
  ["tinta", "fundo"], ["tinta", "superficie"], ["tinta", "superficie2"],
  ["tinta", "vidro"], ["tinta", "marca"], ["tinta", "marcaSuave"],
  ["tinta2", "fundo"], ["tinta2", "superficie"], ["tinta2", "superficie2"],
  ["tinta2", "vidro"],
  ["tinta3", "fundo"], ["tinta3", "superficie"], ["tinta3", "vidro"],
  ["marinho", "fundo"], ["marinho", "superficie"], ["marinho", "superficie2"],
  ["sobreAcao", "acao"],
  ["ia", "fundo"], ["ia", "superficie"], ["ia", "iaFundo"],
  ["sobreIa", "iaForte"],
  ["douradoTinta", "fundo"], ["douradoTinta", "superficie"],
  ["douradoTinta", "marcaSuave"],
  ["verde", "verdeFundo"], ["verde", "fundo"], ["verde", "superficie"],
  ["ambar", "ambarFundo"], ["ambar", "fundo"],
  ["vermelho", "vermelhoFundo"], ["vermelho", "fundo"],
  ["sobreMarinho", "heroi"], ["sobreMarinho2", "heroi"],
  ["douradoClaro", "heroi"],
];

// Leitura longa: o leitor segue o tema do app por padrão
// ("automatico") e a pessoa pode fixar claro/sépia/escuro no Aa.
// Sépia existe só aqui — é papel de leitura, não tema do app.
export type EscolhaLeitura = "automatico" | "claro" | "sepia" | "escuro";
export type TemaLeitura = "claro" | "sepia" | "escuro";
export const CHAVE_TEMA_LEITURA = "lexia:leitura-tema";

export function validarEscolhaLeitura(bruto: unknown): EscolhaLeitura {
  return bruto === "claro" || bruto === "sepia" || bruto === "escuro" ||
    bruto === "automatico"
    ? bruto
    : "automatico";
}

export function resolverTemaLeitura(
  escolha: EscolhaLeitura,
  esquemaApp: EsquemaTema,
): TemaLeitura {
  return escolha === "automatico" ? esquemaApp : escolha;
}

export interface PaletaLeitura {
  papel: string; tinta: string; tinta2: string; linha: string;
  barra: string; grifo: string; destaque: string; alvo: string; dourado: string; ia: string;
}

// Papel/tinta de cada tema de leitura. O escuro usa o mesmo papel
// do tema escuro do app e tinta que não é branco puro: leitura
// longa à noite sem vibração. Contraste cobrado em tema.test.ts.
export const TEMAS_LEITURA: Record<TemaLeitura, PaletaLeitura> = {
  claro: {
    papel: "#fcfdff", tinta: "#0b1e3a", tinta2: "#46576f", linha: "#e1e7f1",
    barra: "rgba(255,255,255,0.72)", grifo: "#fff3b0", destaque: "#ffe45c", alvo: "rgba(255,228,92,0.14)",
    dourado: "#7a5c1d", ia: "#7047e8",
  },
  sepia: {
    papel: "#f6efdd", tinta: "#2c2416", tinta2: "#6f6249", linha: "#e3d7ba",
    barra: "rgba(255,250,240,0.8)", grifo: "#f0dfae", destaque: "#e8cf7e", alvo: "rgba(184,145,47,0.16)",
    dourado: "#7a5c1d", ia: "#7047e8",
  },
  escuro: {
    // Mesmo papel carvão quente do tema escuro do app (não marinho):
    // tinta suave, grifo/destaque âmbar só como acento de leitura.
    papel: "#161311", tinta: "#f2ede6", tinta2: "#b3aa9d", linha: "#38332c",
    barra: "rgba(28,25,22,0.88)", grifo: "#332a10", destaque: "#7a5f10", alvo: "rgba(255,255,255,0.05)",
    dourado: "#e8c97a", ia: "#c9b8ff",
  },
};
