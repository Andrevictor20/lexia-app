import React, { useState } from "react";
import { Modal, Pressable, StyleSheet, Text, View } from "react-native";
import { BlurView } from "expo-blur";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { cores, fontes, raios } from "../tema/tokens";
import { Icone } from "./Icones";

// Spark flutuante contextual em todas as telas: folha explicando o que a IA
// fará, cota discreta ilustrativa e aviso honesto — sem chat, sem fingir IA.
export function Spark({ rotulo, texto }: { rotulo: string; texto: string }) {
  const [aberta, setAberta] = useState(false);
  const insets = useSafeAreaInsets();
  return (
    <>
      <Pressable
        onPress={() => setAberta(true)}
        accessibilityRole="button"
        accessibilityLabel="Assistente contextual da Lexia"
        style={[estilos.botao, { bottom: insets.bottom + 96 }]}
      >
        <BlurView intensity={40} tint="light" experimentalBlurMethod="dimezisBlurView" style={estilos.vidro}>
          <Icone nome="spark" tamanho={26} cor={cores.ia} />
        </BlurView>
      </Pressable>
      <Modal visible={aberta} transparent animationType="slide" onRequestClose={() => setAberta(false)}>
        <Pressable style={estilos.veu} onPress={() => setAberta(false)} />
        <View style={[estilos.folha, { paddingBottom: insets.bottom + 26 }]}>
          <View style={estilos.alca} />
          <Text style={estilos.contexto}>{rotulo}</Text>
          <Text style={estilos.titulo}>Assistente da Lexia</Text>
          <Text style={estilos.texto}>{texto}</Text>
          <Text style={estilos.texto}>
            <Text style={estilos.forte}>Honestidade: </Text>
            a IA ainda não está ligada — entra em sprint futura. Nada aqui finge resposta.
          </Text>
          <Text style={estilos.cota}>
            Cota ilustrativa do plano gratuito: 20 perguntas por dia. O saldo aparece só aqui, sem poluir as telas.
          </Text>
          <View style={estilos.acaoFutura}>
            <Text style={estilos.acaoFuturaTexto}>Perguntar — em breve</Text>
          </View>
        </View>
      </Modal>
    </>
  );
}

const estilos = StyleSheet.create({
  botao: { position: "absolute", right: 18, width: 56, height: 56, borderRadius: raios.pilula },
  vidro: {
    flex: 1, borderRadius: raios.pilula, overflow: "hidden", alignItems: "center",
    justifyContent: "center", backgroundColor: cores.vidro,
    borderWidth: 1, borderColor: cores.vidroBorda,
    shadowColor: cores.tinta, shadowOpacity: 0.16, shadowRadius: 16, shadowOffset: { width: 0, height: 8 },
    elevation: 6,
  },
  veu: { flex: 1, backgroundColor: "rgba(22,35,63,0.32)" },
  folha: {
    backgroundColor: cores.superficie, borderTopLeftRadius: 26, borderTopRightRadius: 26,
    paddingHorizontal: 22, paddingTop: 12,
  },
  alca: { width: 40, height: 5, borderRadius: raios.pilula, backgroundColor: cores.linha, alignSelf: "center", marginBottom: 16 },
  contexto: {
    fontFamily: fontes.interfaceMedia, fontSize: 13, letterSpacing: 0.8,
    textTransform: "uppercase", color: cores.ia,
  },
  titulo: { fontFamily: fontes.interfaceForte, fontSize: 20, color: cores.tinta, marginTop: 4 },
  texto: { fontFamily: fontes.interface, fontSize: 15, color: cores.tinta2, marginTop: 10 },
  forte: { fontFamily: fontes.interfaceMedia, color: cores.tinta },
  cota: { fontFamily: fontes.interface, fontSize: 13, color: cores.tinta3, marginTop: 16 },
  acaoFutura: {
    marginTop: 18, backgroundColor: cores.superficie2, borderRadius: raios.pilula,
    paddingVertical: 14, alignItems: "center",
  },
  acaoFuturaTexto: { fontFamily: fontes.interfaceMedia, color: cores.tinta3, fontSize: 15 },
});
