import React, { useState } from "react";
import { ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { cores, fontes, raios, sombraFlutuante } from "../tema/tokens";
import { Icone } from "./Icones";
import { AnelFoco, Entrada, Folha, PopAoMudar, Toque } from "./motion";

export interface ContextoSpark {
  rotulo: string;
  detalhe: string;
  sugestoes: string[];
}

// Spark violeta flutuante contextual em todas as telas (violeta só IA):
// folha "Perguntar à IA" com contexto, sugestões e compositor. Fase de
// teste (2027-01-01): sem limite e sem trava de plano — o aviso discreto
// fica só aqui (e na tela do plano). Sem chat solto e sem fingir IA:
// enviar mostra o estado honesto de que a IA ainda não está ligada.
export function Spark({
  contexto,
  aberta,
  aoAbrir,
  aoFechar,
  sobreOverlay,
}: {
  contexto: ContextoSpark;
  aberta: boolean;
  aoAbrir: () => void;
  aoFechar: () => void;
  sobreOverlay?: boolean;
}) {
  const insets = useSafeAreaInsets();
  const [focado, setFocado] = useState(false);
  const [pergunta, setPergunta] = useState("");
  const [enviadas, setEnviadas] = useState<string[]>([]);
  const enviar = () => {
    const texto = pergunta.trim();
    if (!texto) return;
    setEnviadas((antes) => [...antes, texto]);
    setPergunta("");
  };

  return (
    <>
      {!aberta && (
      <Toque
        escala={0.9}
        onPress={aoAbrir}
        accessibilityRole="button"
        accessibilityLabel="Perguntar à IA sobre esta tela"
        style={[estilos.botao, { bottom: insets.bottom + (sobreOverlay ? 20 : 94) }]}
      >
        <Icone nome="spark" tamanho={25} cor="#fff" />
      </Toque>
      )}

      <Folha aberta={aberta} aoFechar={aoFechar}>
        {(fechar) => (
        <>
          <Toque
            onPress={fechar}
            accessibilityRole="button"
            accessibilityLabel="Fechar folha da IA"
            style={estilos.fechar}
          >
            <Icone nome="fechar" tamanho={18} cor={cores.tinta2} espessura={2.4} />
          </Toque>

          <ScrollView showsVerticalScrollIndicator={false}>
            <View style={estilos.cabeca}>
              <View style={estilos.iconeCabeca}>
                <Icone nome="spark" tamanho={19} cor="#fff" />
              </View>
              <Text style={estilos.titulo}>Perguntar à IA</Text>
            </View>

            <View style={estilos.contexto}>
              <Text style={estilos.contextoRotulo}>Você está em</Text>
              <Text style={estilos.contextoNome}>{contexto.rotulo}</Text>
              <Text style={estilos.contextoDetalhe}>{contexto.detalhe}</Text>
            </View>

            {enviadas.length === 0 && (
              <View style={estilos.sugestoes}>
                {contexto.sugestoes.map((s) => (
                  <Entrada key={s} indice={contexto.sugestoes.indexOf(s)}>
                  <Toque
                    onPress={() => setPergunta(s)}
                    accessibilityRole="button"
                    style={estilos.sugestao}
                  >
                    <Text style={estilos.sugestaoTexto}>{s}</Text>
                  </Toque>
                  </Entrada>
                ))}
              </View>
            )}

            {enviadas.map((texto, i) => (
              <Entrada key={i} style={{ marginTop: 16, gap: 10 }}>
                <View style={estilos.msgUsuario}>
                  <Text style={estilos.msgUsuarioTexto}>{texto}</Text>
                </View>
                <View style={estilos.msgHonesta}>
                  <Text style={estilos.msgHonestaCabeca}>IA ainda não ligada</Text>
                  <Text style={estilos.msgHonestaTexto}>
                    A resposta com fonte clicável entra quando a IA for ligada — nada aqui finge
                    resposta. Nesta fase de teste não há limite nem trava de plano. Enquanto isso,
                    a busca pousa no artigo exato.
                  </Text>
                </View>
              </Entrada>
            ))}

            <View style={estilos.compositor}>
              <View style={estilos.campoCaixa}>
              <TextInput
                style={estilos.campo}
                onFocus={() => setFocado(true)}
                onBlur={() => setFocado(false)}
                value={pergunta}
                onChangeText={setPergunta}
                onSubmitEditing={enviar}
                placeholder="Pergunte sobre esta tela…"
                placeholderTextColor={cores.tinta3}
            underlineColorAndroid="transparent"
            cursorColor={cores.marinho}
            selectionColor="rgba(11,36,71,0.25)"
                returnKeyType="send"
                accessibilityLabel="Perguntar à IA"
              />
              <AnelFoco focado={focado} cor={cores.ia} />
              </View>
              <Toque
                escala={0.9}
                onPress={enviar}
                accessibilityRole="button"
                accessibilityLabel="Enviar pergunta"
                style={[estilos.enviar, !pergunta.trim() && { opacity: 0.4 }]}
              >
                <PopAoMudar chave={!!pergunta.trim()}>
                  <Icone nome="enviar" tamanho={20} cor="#fff" espessura={2.4} />
                </PopAoMudar>
              </Toque>
            </View>

            <Text style={estilos.cota}>
              Fase de teste: sem limite de perguntas e sem trava de plano. A IA ainda não está
              ligada.
            </Text>
          </ScrollView>
        </>
        )}
      </Folha>
    </>
  );
}

const estilos = StyleSheet.create({
  botao: {
    position: "absolute", right: 16, width: 52, height: 52, borderRadius: 26,
    backgroundColor: cores.ia, alignItems: "center", justifyContent: "center",
    borderWidth: 1, borderColor: "rgba(255,255,255,0.4)", ...sombraFlutuante,
  },
  fechar: {
    position: "absolute", top: 12, right: 12, zIndex: 2, width: 44, height: 44, borderRadius: 22,
    borderWidth: 1, borderColor: cores.vidroBorda, backgroundColor: cores.vidroForte,
    alignItems: "center", justifyContent: "center",
  },
  cabeca: { flexDirection: "row", alignItems: "center", gap: 10, paddingRight: 52 },
  iconeCabeca: {
    width: 36, height: 36, borderRadius: 18, backgroundColor: cores.ia,
    alignItems: "center", justifyContent: "center",
  },
  titulo: { fontFamily: fontes.interfaceForte, fontSize: 20, letterSpacing: -0.4, color: cores.tinta },
  contexto: {
    marginTop: 16, borderRadius: raios.medio, paddingVertical: 12, paddingHorizontal: 16,
    backgroundColor: "rgba(112,71,232,0.10)", borderWidth: 1, borderColor: "rgba(112,71,232,0.24)",
  },
  contextoRotulo: {
    fontFamily: fontes.interfaceForte, fontSize: 11, letterSpacing: 0.7,
    textTransform: "uppercase", color: cores.ia,
  },
  contextoNome: { fontFamily: fontes.interfaceNegrito, fontSize: 15, lineHeight: 21, color: cores.tinta, marginTop: 2 },
  contextoDetalhe: { fontFamily: fontes.interface, fontSize: 13, lineHeight: 20, color: cores.tinta2, marginTop: 2 },
  sugestoes: { flexDirection: "row", flexWrap: "wrap", gap: 8, marginTop: 16 },
  sugestao: {
    minHeight: 44, justifyContent: "center", paddingHorizontal: 14, paddingVertical: 8,
    borderRadius: raios.pilula, backgroundColor: cores.vidroForte,
    borderWidth: 1, borderColor: "rgba(112,71,232,0.55)",
  },
  sugestaoTexto: { fontFamily: fontes.interfaceNegrito, fontSize: 13, lineHeight: 18, color: cores.ia },
  msgUsuario: {
    alignSelf: "flex-end", maxWidth: "88%", backgroundColor: cores.marinho,
    borderRadius: raios.medio, borderBottomRightRadius: 6, paddingVertical: 10, paddingHorizontal: 14,
  },
  msgUsuarioTexto: { fontFamily: fontes.interface, fontSize: 14, lineHeight: 22, color: "#f2f5fb" },
  msgHonesta: {
    borderRadius: raios.medio, padding: 16,
    backgroundColor: "rgba(150,105,15,0.12)", borderWidth: 1, borderColor: "rgba(150,105,15,0.32)",
  },
  msgHonestaCabeca: { fontFamily: fontes.interfaceForte, fontSize: 13, color: cores.ambar },
  msgHonestaTexto: { fontFamily: fontes.interface, fontSize: 14, lineHeight: 22, color: cores.tinta2, marginTop: 6 },
  compositor: { flexDirection: "row", alignItems: "center", gap: 8, marginTop: 16 },
  campoCaixa: { flex: 1, minWidth: 0, position: "relative" },
  campo: {
    minHeight: 52, includeFontPadding: false, borderRadius: raios.pilula, paddingHorizontal: 16,
    borderWidth: 1.5, borderColor: cores.linha, backgroundColor: cores.vidro,
    fontFamily: fontes.interface, fontSize: 16, color: cores.tinta,
  },
  enviar: {
    width: 52, height: 52, borderRadius: 26, backgroundColor: cores.ia,
    alignItems: "center", justifyContent: "center",
    borderWidth: 1, borderColor: "rgba(255,255,255,0.4)",
  },
  cota: { fontFamily: fontes.interface, fontSize: 12, lineHeight: 18, color: cores.tinta2, marginTop: 10, marginHorizontal: 2 },
});
