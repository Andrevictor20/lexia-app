import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { BlurView } from "expo-blur";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { cores, fontes, raios } from "../tema/tokens";
import type { Aba } from "../logica/navegacao";
import { Icone } from "./Icones";

const ABAS: { id: Aba; nome: string }[] = [
  { id: "inicio", nome: "Início" },
  { id: "leis", nome: "Leis" },
  { id: "estudar", nome: "Estudar" },
  { id: "salvos", nome: "Salvos" },
];

// Tab pílula flutuante de vidro claro (blur só no flutuante).
export function BarraAbas({ ativa, aoTrocar }: { ativa: Aba; aoTrocar: (a: Aba) => void }) {
  const insets = useSafeAreaInsets();
  return (
    <View style={[estilos.envelope, { bottom: insets.bottom + 14 }]}>
      <BlurView intensity={40} tint="light" experimentalBlurMethod="dimezisBlurView" style={estilos.barra}>
        {ABAS.map((aba) => {
          const selecionada = ativa === aba.id;
          return (
            <Pressable
              key={aba.id}
              onPress={() => aoTrocar(aba.id)}
              accessibilityRole="tab"
              accessibilityState={{ selected: selecionada }}
              style={[estilos.aba, selecionada && estilos.abaAtiva]}
            >
              <Icone nome={aba.id} cor={selecionada ? "#fff" : cores.tinta2} />
              <Text style={[estilos.nome, selecionada && estilos.nomeAtivo]}>{aba.nome}</Text>
            </Pressable>
          );
        })}
      </BlurView>
    </View>
  );
}

const estilos = StyleSheet.create({
  envelope: { position: "absolute", left: 0, right: 0, alignItems: "center" },
  barra: {
    flexDirection: "row", gap: 2, padding: 6, borderRadius: raios.pilula, overflow: "hidden",
    backgroundColor: cores.vidro, borderWidth: 1, borderColor: cores.vidroBorda,
    shadowColor: cores.tinta, shadowOpacity: 0.14, shadowRadius: 18, shadowOffset: { width: 0, height: 8 },
    elevation: 6,
  },
  aba: {
    minWidth: 72, alignItems: "center", gap: 2, paddingVertical: 8,
    paddingHorizontal: 10, borderRadius: raios.pilula,
  },
  abaAtiva: { backgroundColor: cores.tinta },
  nome: { fontFamily: fontes.interfaceMedia, fontSize: 11.5, color: cores.tinta2 },
  nomeAtivo: { color: "#fff" },
});
