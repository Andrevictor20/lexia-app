// Abertura criativa e curta da Lexia (0.7.1, pedido do Andre: nome
// Lexia e depois o ícone, com animação mais criativa): o § pousa com
// spring.pop girando até assentar, as letras de Lexia sobem em
// cascata, o marca-texto passa atrás do "ia" (P8, um efeito forte) e
// o ponto dourado cai e assenta — a mesma assinatura do ícone do
// app e do card vivo do login. Saída com continuidade espacial: o
// bloco inteiro viaja para cima encolhendo em direção ao topo/card
// enquanto o fundo marinho dissolve revelando o login (ou o app)
// já montado atrás. Pulável ao toque, não atrasa o uso (quem decide
// a hora é o App: sessão resolvida + sequência mínima), P1/P2
// springs interrompíveis, P3 sem glow/gradiente, reduced-motion =
// marca parada e saída em fade curto.
import React, { useEffect, useRef } from "react";
import { Animated, Pressable, StyleSheet, Text, View } from "react-native";
import { animarMola, molas, useMovimentoReduzido } from "./motion";
import { fontes } from "../tema/tokens";
import type { Paleta } from "../tema/tokens";
import { useTemaEstilos } from "../tema/Tema";

const LETRAS = ["L", "e", "x", "i", "a"];

export function Abertura({
  saindo,
  aoTocar,
  aoTerminarSaida,
}: {
  saindo: boolean;
  aoTocar: () => void;
  aoTerminarSaida: () => void;
}) {
  const { cores, estilos } = useTemaEstilos(criarEstilos);
  const reduzido = useMovimentoReduzido();
  const icone = useRef(new Animated.Value(0)).current;
  const letras = useRef(LETRAS.map(() => new Animated.Value(0))).current;
  const marcaTexto = useRef(new Animated.Value(0)).current;
  const ponto = useRef(new Animated.Value(0)).current;
  const rotulo = useRef(new Animated.Value(0)).current;
  const saida = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (reduzido) {
      icone.setValue(1);
      letras.forEach((l) => l.setValue(1));
      marcaTexto.setValue(1);
      ponto.setValue(1);
      rotulo.setValue(1);
      return;
    }
    const seq = Animated.sequence([
      // 1) O ícone § pousa primeiro, girando até assentar (pop contido).
      animarMola(icone, 1, molas.pop, reduzido),
      // 2) O nome sobe letra a letra, cascata curta de 45ms.
      Animated.stagger(
        45,
        letras.map((l) => animarMola(l, 1, molas.snappy, reduzido)),
      ),
      // 3) Marca-texto passa atrás do "ia" e o ponto dourado cai.
      Animated.parallel([
        animarMola(marcaTexto, 1, molas.suave, reduzido),
        animarMola(ponto, 1, molas.pop, reduzido),
        animarMola(rotulo, 1, molas.suave, reduzido),
      ]),
    ]);
    seq.start();
    return () => seq.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduzido]);

  useEffect(() => {
    if (!saindo) return;
    const anim = reduzido
      ? Animated.timing(saida, { toValue: 1, duration: 140, useNativeDriver: true })
      : animarMola(saida, 1, molas.suave, reduzido);
    anim.start(({ finished }) => { if (finished) aoTerminarSaida(); });
    return () => anim.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [saindo, reduzido]);

  return (
    <Animated.View
      style={[
        estilos.camada,
        {
          opacity: saida.interpolate({ inputRange: [0, 0.55, 1], outputRange: [1, 1, 0] }),
          backgroundColor: cores.marinhoFundo,
        },
      ]}
      pointerEvents={saindo ? "none" : "auto"}
    >
      <Pressable
        style={estilos.toque}
        onPress={aoTocar}
        accessibilityRole="button"
        accessibilityLabel="Lexia. Toque para pular a abertura"
      >
        <Animated.View
          style={{
            alignItems: "center",
            opacity: saida.interpolate({ inputRange: [0, 0.7, 1], outputRange: [1, 0.9, 0] }),
            transform: reduzido
              ? []
              : [
                  // Continuidade espacial: o bloco viaja para o topo
                  // encolhendo, na direção do card vivo do login.
                  { translateY: saida.interpolate({ inputRange: [0, 1], outputRange: [0, -300] }) },
                  { scale: saida.interpolate({ inputRange: [0, 1], outputRange: [1, 0.52] }) },
                ],
          }}
        >
          <Animated.Text
            style={[
              estilos.paragrafo,
              {
                opacity: icone,
                transform: reduzido
                  ? []
                  : [
                      { scale: icone.interpolate({ inputRange: [0, 1], outputRange: [0.72, 1] }) },
                      { rotate: icone.interpolate({ inputRange: [0, 1], outputRange: ["-7deg", "0deg"] }) },
                      { translateY: icone.interpolate({ inputRange: [0, 1], outputRange: [26, 0] }) },
                    ],
              },
            ]}
          >
            §
          </Animated.Text>
          <View style={estilos.nomeLinha}>
            {LETRAS.map((letra, i) => (
              <Animated.Text
                key={i}
                style={[
                  estilos.nome,
                  i >= 3 && estilos.nomeIa,
                  {
                    opacity: letras[i],
                    transform: reduzido
                      ? []
                      : [{
                          translateY: letras[i].interpolate({
                            inputRange: [0, 1], outputRange: [18, 0],
                          }),
                        }],
                  },
                ]}
              >
                {letra}
              </Animated.Text>
            ))}
            {/* Marca-texto atrás do "ia", passando da esquerda. */}
            <Animated.View
              pointerEvents="none"
              style={[
                estilos.marcaFaixa,
                {
                  opacity: marcaTexto.interpolate({
                    inputRange: [0, 0.25, 1], outputRange: [0, 1, 1],
                  }),
                  transform: [{
                    scaleX: marcaTexto.interpolate({
                      inputRange: [0, 1], outputRange: [0.05, 1],
                    }),
                  }],
                },
              ]}
            />
            {/* Ponto dourado do ícone, caindo e assentando. */}
            <Animated.View
              pointerEvents="none"
              style={[
                estilos.ponto,
                {
                  opacity: ponto,
                  transform: reduzido
                    ? []
                    : [
                        { translateY: ponto.interpolate({ inputRange: [0, 1], outputRange: [-34, 0] }) },
                        { scale: ponto.interpolate({ inputRange: [0, 1], outputRange: [0.4, 1] }) },
                      ],
                },
              ]}
            />
          </View>
          <Animated.Text style={[estilos.rotulo, { opacity: rotulo }]}>
            LEIS BRASILEIRAS · FONTE OFICIAL
          </Animated.Text>
        </Animated.View>
      </Pressable>
    </Animated.View>
  );
}

const criarEstilos = (cores: Paleta) => StyleSheet.create({
  camada: {
    position: "absolute", top: 0, left: 0, right: 0, bottom: 0, zIndex: 50,
  },
  toque: { flex: 1, alignItems: "center", justifyContent: "center" },
  paragrafo: {
    fontFamily: fontes.lei, fontSize: 132, lineHeight: 138, color: "#f7f2e6",
  },
  nomeLinha: {
    flexDirection: "row", alignItems: "flex-end", marginTop: -16,
    position: "relative", paddingHorizontal: 6,
  },
  nome: {
    fontFamily: fontes.interfaceForte, fontSize: 46, lineHeight: 52,
    letterSpacing: -1.4, color: "#f7f2e6", zIndex: 1,
  },
  nomeIa: { color: cores.tinta },
  marcaFaixa: {
    position: "absolute", right: 4, bottom: 6, width: 40, height: 19,
    backgroundColor: cores.marca, transformOrigin: "left center", zIndex: 0,
  },
  ponto: {
    position: "absolute", right: -16, top: 14, width: 13, height: 13,
    borderRadius: 7, backgroundColor: cores.dourado,
  },
  rotulo: {
    fontFamily: fontes.interfaceNegrito, fontSize: 11, letterSpacing: 1.6,
    color: cores.sobreMarinho2, marginTop: 16,
  },
});
