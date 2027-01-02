// Logo Lexia redesenhada (correção do Andre, 2027-01-02: "a logo
// podia ser melhor e menos genérica"). A anterior era o glyph § de
// uma fonte serifada + faixa amarela + ponto solto — qualquer app de
// leis poderia usar. A nova é geometria própria, "margem L§":
// - a haste com braço superior é ao mesmo tempo o L de Lexia e a
//   margem/colchete que marca um trecho de artigo;
// - a curva do § é desenhada (não é glyph de fonte), gancho
//   superior menor e inferior maior, encaixada na margem;
// - o pé do L é o marca-texto estrutural (não faixa decorativa
//   atravessando a letra): é onde a leitura pousa;
// - o terminal superior dourado substitui o ponto solto — o ouro
//   vira o fim da curva, não enfeite ao lado.
// Skill aprendizagem_design_motion: P6/P10 tese antes do desenho,
// P3 sem glow/gradiente decorativo (fundo chapado), P5 cada forma
// significa algo, P8 um efeito forte (o marca-texto é esse efeito),
// P18 referência com motivo (margem de artigo + marca-texto do
// próprio produto). Mesma geometria no app (este componente), no
// ícone/splash (scripts/gerar-icone.py) e nos dois temas: tile
// marinho no claro, cinza neutro #2b2b2b no escuro (tom do Muse,
// sem marrom), símbolo creme + amarelo + dourado nos dois.
import React from "react";
import { StyleSheet, Text, View } from "react-native";
import Svg, { Path, Rect } from "react-native-svg";
import { fontes } from "../tema/tokens";
import { useTema } from "../tema/Tema";

// Curva do § desenhada em viewBox 100×100 (bbox útil ~23–79 × 19–83).
// gerar-icone.py usa exatamente estas coordenadas.
const CURVA_PARAGRAFO =
  "M70 31 C67 22 56 19.5 49 24.5 C42 29.5 43 37 51 41 " +
  "C60 45 69 48 68.5 57 C68 66 57 70 48.5 65.5 C43 62.5 42 56 46 52";
// Trecho inicial da curva em dourado (o terminal, não um ponto solto).
const TERMINAL_DOURADO = "M70 31 C69.6 29 69 27.6 68.2 26.4";

export const CORES_LOGO = {
  creme: "#f7f2e6",
  marcaTexto: "#ffe45c",
  dourado: "#c9a13b",
  tileClaro: "#0b2447",
  tileEscuro: "#2b2b2b",
} as const;

// Só o símbolo (sem tile), para fundo marinho/cinza já existente
// (abertura, avatar, marca d'água do card vivo).
export function SimboloLexia({ tamanho = 40 }: { tamanho?: number }) {
  return (
    <Svg
      width={tamanho}
      height={tamanho}
      viewBox="0 0 100 100"
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
    >
      {/* Pé do L = marca-texto estrutural. */}
      <Rect x={23} y={73.5} width={56} height={9.5} rx={3.5} fill={CORES_LOGO.marcaTexto} />
      {/* Braço superior da margem. */}
      <Rect x={23} y={19} width={22} height={9.5} rx={3} fill={CORES_LOGO.creme} />
      {/* Haste do L / margem do artigo (cobre a junção com o pé). */}
      <Rect x={23} y={19} width={10} height={64} rx={3.5} fill={CORES_LOGO.creme} />
      {/* Curva do § desenhada. */}
      <Path
        d={CURVA_PARAGRAFO}
        fill="none"
        stroke={CORES_LOGO.creme}
        strokeWidth={9.5}
        strokeLinecap="round"
      />
      <Path
        d={TERMINAL_DOURADO}
        fill="none"
        stroke={CORES_LOGO.dourado}
        strokeWidth={9.5}
        strokeLinecap="round"
      />
    </Svg>
  );
}

// Tile da logo no tema vigente (marinho no claro, cinza neutro no
// escuro), com borda fina para não sumir no fundo escuro.
export function TileLexia({ tamanho = 44 }: { tamanho?: number }) {
  const { cores, esquema } = useTema();
  return (
    <View
      style={{
        width: tamanho,
        height: tamanho,
        borderRadius: Math.round(tamanho * 0.3),
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: esquema === "escuro" ? CORES_LOGO.tileEscuro : CORES_LOGO.tileClaro,
        borderWidth: 1,
        borderColor: esquema === "escuro" ? cores.linha : "rgba(11,36,71,0.18)",
        overflow: "hidden",
      }}
    >
      {/* Símbolo maior que o tile: a bbox útil é ~56×64% do
          viewBox, então 1,15× preenche sem encostar na borda. */}
      <SimboloLexia tamanho={Math.round(tamanho * 1.15)} />
    </View>
  );
}

// Assinatura completa: tile + wordmark. O "ia" dourado continua (é
// a IA dentro do nome), com lineHeight explícito para o Android não
// cortar acento/descendente do texto da marca.
export function LogoLexia({
  tile = 44,
  fonte = 27,
}: {
  tile?: number;
  fonte?: number;
}) {
  const { cores } = useTema();
  return (
    <View style={estilos.linha} accessibilityLabel="Lexia">
      <TileLexia tamanho={tile} />
      <Text
        style={[
          estilos.nome,
          {
            fontSize: fonte,
            lineHeight: Math.round(fonte * 1.22),
            color: cores.tinta,
          },
        ]}
      >
        Lex<Text style={{ color: cores.douradoTinta }}>ia</Text>
      </Text>
    </View>
  );
}

const estilos = StyleSheet.create({
  linha: { flexDirection: "row", alignItems: "center", gap: 11 },
  nome: {
    fontFamily: fontes.interfaceForte,
    letterSpacing: -0.8,
    includeFontPadding: false,
  },
});
