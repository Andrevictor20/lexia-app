// Campo de código adaptado para React Native a partir do OTP Input
// gratuito do affectUI (https://www.affectui.com/components/otp-input),
// licença MIT. Mantém os princípios do original: um único TextInput
// real por baixo das caixas (colar, autofill e leitor de tela ouvem um
// campo só), anel de foco que desliza entre caixas, dígito que entra
// com pop, erro com shake calmo e sucesso que morfa para pílula.
// O código web original não roda em RN; esta é a adaptação aos tokens
// e springs da Lexia, sem asset pago.
import React from "react";
import {
  Animated, Pressable, StyleSheet, Text, TextInput, View,
} from "react-native";
import { CheckPop, PopAoMudar, animarMola, molas, useMovimentoReduzido } from "./motion";
import { fontes } from "../tema/tokens";
import type { Paleta } from "../tema/tokens";
import { useTemaEstilos } from "../tema/Tema";

export type StatusOtp = "idle" | "verifying" | "error" | "success";

export function OtpCodigo({
  valor,
  aoMudar,
  aoCompletar,
  status = "idle",
  comprimento = 6,
}: {
  valor: string;
  aoMudar: (codigo: string) => void;
  aoCompletar?: (codigo: string) => void;
  status?: StatusOtp;
  comprimento?: number;
}) {
  const { estilos } = useTemaEstilos(criarEstilos);
  const reduzido = useMovimentoReduzido();
  const entrada = React.useRef<TextInput>(null);
  const [focado, setFocado] = React.useState(false);
  const [largura, setLargura] = React.useState(0);
  const deslize = React.useRef(new Animated.Value(0)).current;
  const tremor = React.useRef(new Animated.Value(0)).current;
  const sucesso = React.useRef(new Animated.Value(0)).current;
  const codigo = valor.replace(/[^0-9]/g, "").slice(0, comprimento);
  const ativo = Math.min(codigo.length, comprimento - 1);
  const vao = 8;
  const caixa = largura > 0 ? (largura - vao * (comprimento - 1)) / comprimento : 0;

  React.useEffect(() => {
    animarMola(deslize, ativo * (caixa + vao), molas.snappy, reduzido).start();
  }, [ativo, caixa, deslize, reduzido]);

  React.useEffect(() => {
    if (status === "error" && !reduzido) {
      // Shake contido e decaindo, igual ao TremeFirme da casa.
      Animated.sequence(
        [-4, 3, -1.5, 0].map((x) =>
          Animated.timing(tremor, { toValue: x, duration: 55, useNativeDriver: true }),
        ),
      ).start();
    }
    animarMola(sucesso, status === "success" ? 1 : 0, molas.suave, reduzido).start();
  }, [status, reduzido, sucesso, tremor]);

  const mudar = (texto: string) => {
    const limpo = texto.replace(/[^0-9]/g, "").slice(0, comprimento);
    aoMudar(limpo);
    if (limpo.length === comprimento && limpo !== codigo) aoCompletar?.(limpo);
  };

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`Código de verificação, ${comprimento} dígitos`}
      onPress={() => entrada.current?.focus()}
      style={estilos.raiz}
    >
      <Animated.View
        onLayout={(e) => setLargura(e.nativeEvent.layout.width)}
        style={[estilos.caixas, { transform: [{ translateX: tremor }] }]}
      >
        {Array.from({ length: comprimento }, (_, i) => (
          <View
            key={i}
            style={[
              estilos.caixa,
              { width: caixa || undefined, flex: caixa ? undefined : 1 },
              codigo[i] && estilos.caixaCheia,
              status === "error" && estilos.caixaErro,
            ]}
          >
            <PopAoMudar chave={codigo[i] ?? ""} intensidade={1.14}>
              <Text style={estilos.digito}>{codigo[i] ?? ""}</Text>
            </PopAoMudar>
            {focado && i === ativo && !codigo[i] && status === "idle" ? (
              <View style={estilos.cursor} />
            ) : null}
          </View>
        ))}
        {caixa > 0 && status !== "success" ? (
          <Animated.View
            pointerEvents="none"
            style={[
              estilos.anel,
              {
                width: caixa,
                opacity: focado || codigo.length > 0 ? 1 : 0,
                transform: [{ translateX: deslize }],
              },
            ]}
          />
        ) : null}
        <Animated.View
          pointerEvents="none"
          style={[
            estilos.pilulaSucesso,
            {
              opacity: sucesso,
              transform: [
                { scale: sucesso.interpolate({ inputRange: [0, 1], outputRange: [0.96, 1] }) },
              ],
            },
          ]}
        >
          {status === "success" && <CheckPop tamanho={24} />}
          <Text style={estilos.pilulaTexto}>Verificado</Text>
        </Animated.View>
      </Animated.View>
      <TextInput
        ref={entrada}
        value={codigo}
        onChangeText={mudar}
        onFocus={() => setFocado(true)}
        onBlur={() => setFocado(false)}
        keyboardType="number-pad"
        autoComplete="one-time-code"
        textContentType="oneTimeCode"
        maxLength={comprimento}
        caretHidden
        accessibilityLabel={`Código recebido por e-mail, ${comprimento} dígitos`}
        style={estilos.entradaOculta}
      />
    </Pressable>
  );
}

const criarEstilos = (cores: Paleta) => StyleSheet.create({
  raiz: { marginTop: 14 },
  caixas: { flexDirection: "row", gap: 8, height: 58 },
  caixa: {
    height: 58, borderRadius: 16, alignItems: "center", justifyContent: "center",
    backgroundColor: cores.fundo, borderWidth: 1, borderColor: cores.linha,
  },
  caixaCheia: { backgroundColor: cores.superficie, borderColor: cores.tinta3 },
  caixaErro: { borderColor: cores.vermelho },
  digito: {
    fontFamily: fontes.interfaceForte, fontSize: 22, color: cores.tinta,
  },
  cursor: {
    position: "absolute", width: 2, height: 24, borderRadius: 1,
    backgroundColor: cores.acao,
  },
  anel: {
    position: "absolute", left: 0, top: 0, height: 58, borderRadius: 16,
    borderWidth: 1.8, borderColor: cores.marinho,
  },
  pilulaSucesso: {
    position: "absolute", left: 0, right: 0, top: 0, height: 58,
    borderRadius: 29, alignItems: "center", justifyContent: "center",
    backgroundColor: cores.verdeFundo,
    flexDirection: "row", gap: 8,
  },
  pilulaTexto: {
    fontFamily: fontes.interfaceNegrito, fontSize: 15, color: cores.verde,
  },
  entradaOculta: {
    position: "absolute", left: 0, right: 0, top: 0, height: 58,
    opacity: 0, color: "transparent",
  },
});
