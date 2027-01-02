// Tokens Lexia — fiéis ao protótipo aprovado (lexia-prototipo/index.html).
// Skill aprendizagem_design_motion: base clara, marinho como tinta, cores
// semânticas (violeta só IA, dourado Plus/marcador, verde vigente, âmbar
// mudou/atenção, vermelho erro), vidro claro só em componente/flutuante,
// sem glow/gradiente decorativo (P3), um efeito forte por tela (P8:
// marca-texto atrás da palavra-chave).
export const cores = {
  fundo: "#f4f6fa", // --paper
  fundoTopo: "#f7f9fd",
  superficie: "#ffffff",
  superficie2: "#e9eef7", // --wash
  tinta: "#0b1e3a", // --ink
  marinho: "#0b2447", // --navy
  marinhoFundo: "#071831", // --navy-deep
  tinta2: "#46576f", // --muted
  tinta3: "#5f7089", // --faint
  linha: "#e1e7f1",
  acao: "#0b2447",
  ia: "#7047e8", // --violet, só IA
  iaFundo: "#efeaff",
  dourado: "#b8912f", // --gold, Plus/marcador
  douradoClaro: "#e7d3a8",
  douradoTinta: "#7a5c1d",
  verde: "#1e7d4f", // vigente/sucesso
  verdeFundo: "#e7f3ec",
  ambar: "#96690f", // mudou/atenção
  ambarFundo: "#f8efdb",
  vermelho: "#b3372f",
  vermelhoFundo: "#f9e9e6",
  marca: "#ffe45c", // --hl, marca-texto atrás da palavra
  marcaSuave: "#fff3b0",
  // Superfície opaca única (0.5.0, ataque do verificador da 0.4.0):
  // a translucidez simulada deixava o texto de trás vazar na folha do
  // spark, na busca e nos cartões sobre o fundo. Calma tipo Things 3:
  // branco opaco, borda fina, sombra contida, sem glow (P3) e sem
  // elevation sobre translúcido (retângulo branco da 0.1.1).
  vidro: "#ffffff",
  vidroForte: "#ffffff",
  vidroBorda: "rgba(11,30,58,0.10)",
  vidroLuz: "rgba(255,255,255,0.85)", // borda de luz no topo do vidro
  vidroTrilha: "#e8edf5",
  sobreMarinho: "#eef1f7",
  sobreMarinho2: "#a9bcd9",
} as const;

export const fontes = {
  // Inter em tudo; Source Serif 4 só no texto oficial da lei.
  interface: "Inter_400Regular",
  interfaceMedia: "Inter_600SemiBold",
  interfaceNegrito: "Inter_700Bold",
  interfaceForte: "Inter_800ExtraBold",
  lei: "SourceSerif4_400Regular",
} as const;

// Grade 4pt do protótipo: margem única 16, seções 32.
export const espacos = { margem: 20, grade: 12, secao: 28 } as const;
// Raios macios do protótipo, um degrau acima (0.1.3, pedido do Andre:
// aspecto mais arredondado e consistente). Padding proporcional ao raio.
export const raios = { pequeno: 12, medio: 16, cartao: 22, grande: 26, folha: 28, pilula: 999 } as const;
// Motion curto e interrompível (P1/P2); press escala .97 em ~180ms.
export const motion = { rapido: 180, folha: 280 } as const;
// Sombra de cartão do protótipo (aproximação RN, sem glow).
export const sombraCartao = {
  // Sem elevation: no Android, elevation sobre superfície translúcida
  // desenhava uma caixa branca interna menor que o cartão (prints
  // 31/12/2026). Cartão é superfície opaca única, borda fina e sombra
  // suave só onde a plataforma desenha sem artefato.
  shadowColor: "#0b2447",
  shadowOpacity: 0.07,
  shadowRadius: 14,
  shadowOffset: { width: 0, height: 6 },
  elevation: 0,
} as const;
export const sombraFlutuante = {
  shadowColor: "#071831",
  shadowOpacity: 0.18,
  shadowRadius: 22,
  shadowOffset: { width: 0, height: 12 },
  // elevation 0 também no flutuante: vidro translúcido + elevation =
  // retângulo branco interno no Android (defeito da 0.1.1). A separação
  // vem da borda de luz e da sombra suave onde a plataforma desenha.
  elevation: 0,
} as const;

// Escala tipográfica única (0.6.0): um herói por tela (P8), título de
// seção, corpo e meta — tracking fecha conforme o tamanho cresce e
// números que contam usam algarismos tabulares (não pulam de largura).
export const tipos = {
  heroi: { fontFamily: fontes.interfaceForte, fontSize: 32, lineHeight: 37, letterSpacing: -1 },
  titulo: { fontFamily: fontes.interfaceForte, fontSize: 22, lineHeight: 27, letterSpacing: -0.5 },
  secao: { fontFamily: fontes.interfaceForte, fontSize: 17, lineHeight: 22, letterSpacing: -0.3 },
  corpo: { fontFamily: fontes.interface, fontSize: 15, lineHeight: 22 },
  corpoForte: { fontFamily: fontes.interfaceNegrito, fontSize: 15, lineHeight: 21 },
  meta: { fontFamily: fontes.interface, fontSize: 13, lineHeight: 19 },
  rotulo: { fontFamily: fontes.interfaceForte, fontSize: 11, lineHeight: 15, letterSpacing: 0.8 },
} as const;
export const tabular: { fontVariant: ("tabular-nums")[] } = { fontVariant: ["tabular-nums"] };
