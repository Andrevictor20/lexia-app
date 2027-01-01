// Tokens Lexia — mesmos do app web (app/styles.css).
// Padrões da skill aprendizagem_design_motion: base clara, marinho como
// tinta, cores semânticas, vidro claro só em flutuante, sem gradiente/glow.
export const cores = {
  fundo: "#fbfbfa",
  superficie: "#ffffff",
  superficie2: "#f4f4f1",
  tinta: "#16233f", // marinho
  tinta2: "#4a5872",
  tinta3: "#7c8699",
  linha: "#e5e5df",
  acao: "#1d4fb8",
  ia: "#6d4fc2", // violeta só IA
  dourado: "#9a7414", // Plus / marcador
  verde: "#1e7d4f", // vigente / sucesso
  ambar: "#9a6a00", // mudou / atenção
  vermelho: "#b3261e",
  marca: "#ffe45e", // marca-texto atrás da palavra
  marcaSuave: "#fff3b0",
  vidro: "rgba(255,255,255,0.78)",
  vidroBorda: "rgba(22,35,63,0.10)",
} as const;

export const fontes = {
  // Inter em tudo; Source Serif 4 só no texto oficial da lei.
  interface: "Inter_400Regular",
  interfaceMedia: "Inter_600SemiBold",
  interfaceForte: "Inter_800ExtraBold",
  lei: "SourceSerif4_400Regular",
} as const;

export const espacos = { margem: 20, grade: 12, secao: 28 } as const;
export const raios = { cartao: 18, pequeno: 12, pilula: 999 } as const;
// Motion curto e interrompível (P1); respeitar reduced-motion no aparelho.
export const motion = { rapido: 180, folha: 280 } as const;
