// Entrada pós-login (Andre, 2027-01-02): depois de entrar, a
// abertura da marca NÃO repete. No lugar, uma boas-vindas curta com
// continuidade para o Início: painel claro sobe sobre o login
// marinho (a mesma direção da folha de entrada), § pequeno com
// marca-texto em "entrou", e o painel dissolve revelando o Início
// já montado atrás. Linguagem simples, sem cascata de letras, sem
// tela marinho de novo. Pulável ao toque, ~1s, reduced-motion =
// fade curto. Quem decide quando mostrar é o App
// (logica/entrada.ts decidirTransicao).
import React, { useEffect, useRef } from "react";
import { Animated, Pressable, StyleSheet, Text, View } from "react-native";
import { animarMola, molas, useMovimentoReduzido } from "./motion";
import { cores, fontes } from "../tema/tokens";

export function EntradaPosLogin({
  primeiroNome,
  aoTerminar,
}: {
  primeiroNome?: string | null;
  aoTerminar: () => void;
}) {
  const reduzido = useMovimentoReduzido();
  const entrada = useRef(new Animated.Value(0)).current;
  const saida = useRef(new Animated.Value(0)).current;
  const terminou = useRef(false);
  const terminar = () => {
    if (terminou.current) return;
    terminou.current = true;
    aoTerminar();
  };

  useEffect(() => {
    if (reduzido) {
      entrada.setValue(1);
      const t = setTimeout(() => {
        Animated.timing(saida, {
          toValue: 1, duration: 160, useNativeDriver: true,
        }).start(({ finished }) => { if (finished) terminar(); });
      }, 650);
      return () => clearTimeout(t);
    }
    const seq = Animated.sequence([
      animarMola(entrada, 1, molas.suave, reduzido),
      Animated.delay(520),
      animarMola(saida, 1, molas.suave, reduzido),
    ]);
    seq.start(({ finished }) => { if (finished) terminar(); });
    return () => seq.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduzido]);

  const saudacao = primeiroNome
    ? `Pronto, ${primeiroNome}. Você entrou.`
    : "Pronto, você entrou.";
  return (
    <Animated.View
      style={[
        estilos.camada,
        {
          opacity: saida.interpolate({
            inputRange: [0, 1], outputRange: [1, 0],
          }),
        },
      ]}
      pointerEvents="auto"
    >
      <Pressable
        style={estilos.toque}
        onPress={terminar}
        accessibilityRole="button"
        accessibilityLabel="Você entrou na Lexia. Toque para continuar"
      >
        <Animated.View
          style={{
            alignItems: "center",
            paddingHorizontal: 32,
            opacity: entrada,
            transform: reduzido
              ? []
              : [
                  {
                    translateY: Animated.add(
                      entrada.interpolate({
                        inputRange: [0, 1], outputRange: [36, 0],
                      }),
                      saida.interpolate({
                        inputRange: [0, 1], outputRange: [0, -28],
                      }),
                    ),
                  },
                ],
          }}
        >
          <View style={estilos.selo}>
            <Text style={estilos.seloTexto}>§</Text>
          </View>
          <Text style={estilos.titulo}>{saudacao}</Text>
          <Text style={estilos.texto}>
            Suas leis, salvos e estudos estão aqui, prontos para usar
            até sem internet.
          </Text>
        </Animated.View>
      </Pressable>
    </Animated.View>
  );
}

const estilos = StyleSheet.create({
  camada: {
    position: "absolute", top: 0, left: 0, right: 0, bottom: 0,
    zIndex: 40, backgroundColor: cores.fundo,
  },
  toque: { flex: 1, alignItems: "center", justifyContent: "center" },
  selo: {
    width: 56, height: 56, borderRadius: 18,
    backgroundColor: cores.marinho,
    alignItems: "center", justifyContent: "center",
  },
  seloTexto: {
    fontFamily: fontes.lei, fontSize: 30, color: cores.marca,
  },
  titulo: {
    marginTop: 20, fontFamily: fontes.interfaceForte,
    fontSize: 26, lineHeight: 32, color: cores.tinta,
    textAlign: "center",
  },
  texto: {
    marginTop: 10, fontFamily: fontes.interface,
    fontSize: 16, lineHeight: 23, color: cores.tinta2,
    textAlign: "center", maxWidth: 320,
  },
});
