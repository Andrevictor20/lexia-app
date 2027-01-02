// Entrada pós-login (Andre, 2027-01-02): SEM texto, só visual com
// continuidade — e sem repetir a abertura da marca. O selo § pousa
// no centro sobre o fundo claro do Início, o marca-texto passa
// embaixo dele (P8, um efeito forte), o ponto dourado cai e assenta
// no canto do selo; então o conjunto viaja encolhendo até o avatar
// § da pílula Conta no topo do Início (P2, elemento viaja entre
// estados) enquanto a camada dissolve revelando o Início já montado
// atrás. Curta (~0,9s), pulável ao toque (P1), reduced-motion =
// selo parado e fade curto. Quem decide quando mostrar é o App
// (logica/entrada.ts decidirTransicao).
import React, { useEffect, useRef, useState } from "react";
import {
  Animated, Pressable, StyleSheet, Text, View, useWindowDimensions,
} from "react-native";
import { animarMola, molas, useMovimentoReduzido } from "./motion";
import { fontes } from "../tema/tokens";
import type { Paleta } from "../tema/tokens";
import { useTemaEstilos } from "../tema/Tema";

export function EntradaPosLogin({
  aoTerminar,
  aguardando = false,
}: {
  aoTerminar: () => void;
  // Retorno do Google com app reiniciado: a entrada já aparece no
  // lugar da abertura enquanto a sessão confirma, e só voa para o
  // Início quando ele está pronto (aguardando=false).
  aguardando?: boolean;
}) {
  const { estilos } = useTemaEstilos(criarEstilos);
  const reduzido = useMovimentoReduzido();
  const { width, height } = useWindowDimensions();
  const selo = useRef(new Animated.Value(0)).current;
  const faixa = useRef(new Animated.Value(0)).current;
  const ponto = useRef(new Animated.Value(0)).current;
  const saida = useRef(new Animated.Value(0)).current;
  const terminou = useRef(false);
  const [pronta, setPronta] = useState(false);
  const terminar = () => {
    if (terminou.current) return;
    terminou.current = true;
    aoTerminar();
  };

  // 1) Selo pousa; marca-texto passa e ponto cai logo atrás.
  useEffect(() => {
    if (reduzido) {
      selo.setValue(1);
      faixa.setValue(1);
      ponto.setValue(1);
      setPronta(true);
      return;
    }
    const entrada = Animated.parallel([
      animarMola(selo, 1, molas.pop, reduzido),
      Animated.sequence([
        Animated.delay(90),
        animarMola(faixa, 1, molas.suave, reduzido),
      ]),
      Animated.sequence([
        Animated.delay(160),
        animarMola(ponto, 1, molas.pop, reduzido),
      ]),
    ]);
    entrada.start(({ finished }) => { if (finished) setPronta(true); });
    return () => entrada.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduzido]);

  // 2) O conjunto voa para o avatar Conta e a camada dissolve —
  // só quando o Início está pronto (retorno do Google aguarda aqui,
  // sem a abertura marinho piscar antes).
  useEffect(() => {
    if (!pronta || aguardando) return;
    const seq = Animated.sequence([
      Animated.delay(reduzido ? 450 : 170),
      reduzido
        ? Animated.timing(saida, {
            toValue: 1, duration: 160, useNativeDriver: true,
          })
        : animarMola(saida, 1, molas.suave, reduzido),
    ]);
    seq.start(({ finished }) => { if (finished) terminar(); });
    return () => seq.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pronta, aguardando, reduzido]);

  // Destino do voo: avatar § da pílula Conta (topo direito do Início).
  const destinoX = Math.max(0, width / 2 - 104);
  const destinoY = -Math.max(0, height / 2 - 44);
  return (
    <Animated.View
      style={[
        estilos.camada,
        {
          opacity: saida.interpolate({
            inputRange: [0, 0.45, 1], outputRange: [1, 1, 0],
          }),
        },
      ]}
      pointerEvents="auto"
    >
      <Pressable
        style={estilos.toque}
        onPress={terminar}
        accessibilityRole="button"
        accessibilityLabel="Entrando na Lexia. Toque para continuar"
      >
        <Animated.View
          style={[
            estilos.conjunto,
            {
              opacity: saida.interpolate({
                inputRange: [0, 0.8, 1], outputRange: [1, 1, 0],
              }),
              transform: reduzido
                ? []
                : [
                    {
                      translateX: saida.interpolate({
                        inputRange: [0, 1], outputRange: [0, destinoX],
                      }),
                    },
                    {
                      translateY: Animated.add(
                        selo.interpolate({
                          inputRange: [0, 1], outputRange: [30, 0],
                        }),
                        saida.interpolate({
                          inputRange: [0, 1], outputRange: [0, destinoY],
                        }),
                      ),
                    },
                    {
                      scale: Animated.multiply(
                        selo.interpolate({
                          inputRange: [0, 1], outputRange: [0.72, 1],
                        }),
                        saida.interpolate({
                          inputRange: [0, 1], outputRange: [1, 0.42],
                        }),
                      ),
                    },
                    {
                      rotate: selo.interpolate({
                        inputRange: [0, 1], outputRange: ["-7deg", "0deg"],
                      }),
                    },
                  ],
            },
          ]}
        >
          {/* Marca-texto passando embaixo do selo, da esquerda. */}
          <Animated.View
            pointerEvents="none"
            style={[
              estilos.faixa,
              {
                opacity: faixa.interpolate({
                  inputRange: [0, 0.25, 1], outputRange: [0, 1, 1],
                }),
                transform: [
                  { rotate: "-2deg" },
                  {
                    scaleX: faixa.interpolate({
                      inputRange: [0, 1], outputRange: [0.05, 1],
                    }),
                  },
                ],
              },
            ]}
          />
          <View style={[estilos.selo, { opacity: selo }]}>
            <Text style={estilos.seloTexto}>§</Text>
          </View>
          {/* Ponto dourado caindo e assentando no canto do selo. */}
          <Animated.View
            pointerEvents="none"
            style={[
              estilos.ponto,
              {
                opacity: ponto,
                transform: reduzido
                  ? []
                  : [
                      {
                        translateY: ponto.interpolate({
                          inputRange: [0, 1], outputRange: [-38, 0],
                        }),
                      },
                      {
                        scale: ponto.interpolate({
                          inputRange: [0, 1], outputRange: [0.4, 1],
                        }),
                      },
                    ],
              },
            ]}
          />
        </Animated.View>
      </Pressable>
    </Animated.View>
  );
}

const criarEstilos = (cores: Paleta) => StyleSheet.create({
  camada: {
    position: "absolute", top: 0, left: 0, right: 0, bottom: 0,
    zIndex: 40, backgroundColor: cores.fundo,
  },
  toque: { flex: 1, alignItems: "center", justifyContent: "center" },
  conjunto: {
    width: 128, height: 104,
    alignItems: "center", justifyContent: "center",
  },
  selo: {
    width: 72, height: 72, borderRadius: 22,
    backgroundColor: cores.heroi,
    alignItems: "center", justifyContent: "center",
  },
  seloTexto: {
    fontFamily: fontes.lei, fontSize: 42, lineHeight: 48, color: cores.douradoClaro,
  },
  faixa: {
    position: "absolute", left: 6, bottom: 8,
    width: 116, height: 15, borderRadius: 3,
    backgroundColor: cores.marca, transformOrigin: "left center",
  },
  ponto: {
    position: "absolute", right: 14, top: 6,
    width: 15, height: 15, borderRadius: 8,
    backgroundColor: cores.dourado,
    borderWidth: 2, borderColor: cores.fundo,
  },
});
