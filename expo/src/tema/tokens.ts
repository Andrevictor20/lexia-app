// Tokens Lexia — fiéis ao protótipo aprovado (lexia-prototipo/index.html).
// Skill aprendizagem_design_motion: base clara, marinho como tinta, cores
// semânticas (violeta só IA, dourado Plus/marcador, verde vigente, âmbar
// mudou/atenção, vermelho erro), vidro claro só em componente/flutuante,
// sem glow/gradiente decorativo (P3), um efeito forte por tela (P8:
// marca-texto atrás da palavra-chave).
//
// Tema claro/escuro (2027-01-02): duas paletas com as MESMAS chaves
// semânticas; quem consome é o hook useTema/useTemaEstilos
// (src/tema/Tema.tsx), nunca a paleta fixa. O escuro não é inversão
// automática nem dark decorativo. Correção do Andre (2027-01-02):
// mais black/cinza escuro NEUTRO, não marinho profundo — fundo
// preto chapado, superfícies cinza um degrau acima separadas por
// borda fina (sem glow), marca-texto/dourado só como acento, tinta
// suave para leitura longa e cada par texto/fundo conferido por
// contraste WCAG em src/tema/tema.test.ts (mínimo 4,5:1; o teste
// também cobra a neutralidade das superfícies escuras).
//
// Papéis que não podem ser confundidos:
// - marinho: texto/ícone/borda de destaque sobre fundo/superfície
//   (no escuro vira branco neutro — destaque sem tingir de azul).
// - acao + sobreAcao: botão principal (no escuro inverte: fundo
//   branco, texto preto — continua óbvio sem brilhar).
// - heroi + sobreMarinho: cartão de destaque (identidade do Perfil,
//   preço do Plus); marinho no claro, cinza elevado no escuro.
// - ia: texto/ícone de IA; iaForte + sobreIa: botão/FAB de IA.
// - verde/ambar/vermelho: texto semântico; *Forte: preenchimento com
//   texto/ícone branco por cima (letra certa, contador, perigo).
export const paletaClara = {
  fundo: "#f4f6fa", // --paper
  fundoTopo: "#f7f9fd",
  superficie: "#ffffff",
  superficie2: "#e9eef7", // --wash
  tinta: "#0b1e3a", // --ink
  marinho: "#0b2447", // --navy
  marinhoFundo: "#071831", // --navy-deep
  heroi: "#0b2447",
  tinta2: "#46576f", // --muted
  tinta3: "#5f7089", // --faint
  linha: "#e1e7f1",
  acao: "#0b2447",
  sobreAcao: "#f2f5fb",
  ia: "#7047e8", // --violet, só IA
  iaFundo: "#efeaff",
  iaForte: "#7047e8",
  sobreIa: "#ffffff",
  dourado: "#b8912f", // --gold, Plus/marcador
  douradoClaro: "#e7d3a8",
  douradoTinta: "#7a5c1d",
  // Verde/âmbar um tom mais fechados que o protótipo (2027-01-02):
  // o selo pequeno ficava em 4,25–4,49:1; agora passa de 4,5:1.
  verde: "#1c7349", // vigente/sucesso
  verdeFundo: "#e7f3ec",
  verdeForte: "#1e7d4f",
  ambar: "#8a5f0c", // mudou/atenção
  ambarFundo: "#f8efdb",
  ambarForte: "#96690f",
  vermelho: "#b3372f",
  vermelhoFundo: "#f9e9e6",
  vermelhoForte: "#b3372f",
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
  // Bordas semânticas suaves (wash, não linha cheia): no escuro a
  // cor semântica clareia para texto e a borda cheia viraria neon.
  verdeBorda: "rgba(30,125,79,0.28)",
  ambarBorda: "rgba(150,105,15,0.55)",
  vermelhoBorda: "rgba(179,55,47,0.35)",
  iaBorda: "rgba(112,71,232,0.34)",
  selecao: "rgba(11,36,71,0.25)", // seleção de texto nos campos
  veu: "rgba(7,19,38,0.42)", // véu atrás de folha/modal
  alca: "rgba(11,36,71,0.26)", // alça de arrastar da folha
} as const;

export type Paleta = { readonly [K in keyof typeof paletaClara]: string };

// Escuro igualado ao Muse (correções do Andre, 2027-01-02; cores
// amostradas da captura dele: fundo #181818, painel/superfície
// #1f1f1f, cartão #2b2b2b, campo elevado #323232, texto ~#ededed/
// #cacaca, tudo cinza NEUTRO R=G=B — a versão quente anterior
// (#161311/#221f1b) era marrom visível e não era o tom do Muse):
// fundo carvão neutro (o mesmo papel do leitor escuro), superfícies
// um tom acima com bordas suaves, texto branco suave, tinta que não é
// branco puro (leitura longa sem vibração/halação). Sem marinho,
// sem preto frio, sem glow/gradiente/neon: cor semântica clareia
// só o suficiente para o contraste e marca-texto/dourado aparecem
// só como acento pontual.
export const paletaEscura: Paleta = {
  fundo: "#181818",
  fundoTopo: "#1c1c1c",
  superficie: "#1f1f1f",
  superficie2: "#2b2b2b",
  tinta: "#ededed",
  marinho: "#f5f5f5",
  marinhoFundo: "#141414",
  heroi: "#2b2b2b",
  tinta2: "#b5b5b5",
  tinta3: "#969696",
  linha: "#333333",
  acao: "#f0f0f0",
  sobreAcao: "#181818",
  ia: "#c9b8ff",
  iaFundo: "#241e2b",
  iaForte: "#6d45e0",
  sobreIa: "#ffffff",
  dourado: "#c9a13b",
  douradoClaro: "#e7d3a8",
  douradoTinta: "#e8c97a",
  verde: "#5fce8f",
  verdeFundo: "#152219",
  verdeForte: "#1e7d4f",
  ambar: "#e8b84b",
  ambarFundo: "#2b2213",
  ambarForte: "#96690f",
  vermelho: "#ff9d94",
  vermelhoFundo: "#2d1b17",
  vermelhoForte: "#b3372f",
  // Marca-texto no escuro vira âmbar fechado: a tinta clara continua
  // legível por cima (4,9:1) sem faixa amarela acesa na tela.
  marca: "#7a5f10",
  marcaSuave: "#3a3013",
  vidro: "#232323",
  vidroForte: "#2b2b2b",
  vidroBorda: "rgba(240,240,240,0.12)",
  vidroLuz: "rgba(240,240,240,0.08)",
  vidroTrilha: "#323232",
  sobreMarinho: "#f0f0f0",
  sobreMarinho2: "#b5b5b5",
  verdeBorda: "rgba(95,206,143,0.35)",
  ambarBorda: "rgba(232,184,75,0.45)",
  vermelhoBorda: "rgba(255,157,148,0.40)",
  iaBorda: "rgba(201,184,255,0.40)",
  selecao: "rgba(240,240,240,0.30)",
  veu: "rgba(8,8,8,0.66)",
  alca: "rgba(240,240,240,0.34)",
};

// Compatibilidade: paleta clara fixa. Componente NÃO usa isto —
// usa useTema()/useTemaEstilos, senão o escuro não chega na tela.
export const cores = paletaClara;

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
