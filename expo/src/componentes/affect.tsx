// Componentes adaptados para React Native a partir de itens gratuitos
// do affectUI, licença MIT (https://www.affectui.com): Button,
// Text Field e Reaction Bar. O código web original exige React 19/DOM;
// aqui ficam os princípios e a anatomia, nos tokens e springs da
// Lexia: botão com estado ocupado legível, campo com limpar e anel de
// foco, reação em pílula com pop ao alternar. Nada de item Pro.
import React from "react";
import {
  ActivityIndicator, StyleSheet, Text, TextInput, View, type TextInputProps, type ViewStyle,
} from "react-native";
import { AnelFoco, DeslizaAoTrocar, PopAoMudar, Toque } from "./motion";
import { Icone } from "./Icones";
import { cores, fontes } from "../tema/tokens";

export function BotaoAffect({
  rotulo,
  aoTocar,
  variante = "principal",
  ocupado = false,
  style,
}: {
  rotulo: string;
  aoTocar: () => void;
  variante?: "principal" | "contorno" | "fantasma";
  ocupado?: boolean;
  style?: ViewStyle;
}) {
  return (
    <Toque
      escala={0.97}
      disabled={ocupado}
      onPress={aoTocar}
      accessibilityRole="button"
      accessibilityState={{ disabled: ocupado, busy: ocupado }}
      style={[
        estilos.botao,
        variante === "contorno" && estilos.botaoContorno,
        variante === "fantasma" && estilos.botaoFantasma,
        style,
      ]}
    >
      {ocupado ? (
        <ActivityIndicator size="small" color={variante === "principal" ? "#f2f5fb" : cores.marinho} />
      ) : null}
      <DeslizaAoTrocar chave={ocupado ? "ocupado" : "pronto"}>
        <Text
          style={[
            estilos.botaoTexto,
            variante !== "principal" && estilos.botaoTextoEscuro,
          ]}
        >
          {rotulo}
        </Text>
      </DeslizaAoTrocar>
    </Toque>
  );
}

export function CampoTextoAffect({
  rotuloAcessivel,
  aoLimpar,
  ...props
}: TextInputProps & { rotuloAcessivel: string; aoLimpar?: () => void }) {
  const [focado, setFocado] = React.useState(false);
  const temTexto = typeof props.value === "string" && props.value.length > 0;
  return (
    <View style={estilos.campoCaixa}>
      <Icone nome="busca" tamanho={18} cor={cores.tinta3} />
      <TextInput
        {...props}
        onFocus={(e) => { setFocado(true); props.onFocus?.(e); }}
        onBlur={(e) => { setFocado(false); props.onBlur?.(e); }}
        placeholderTextColor={cores.tinta3}
        underlineColorAndroid="transparent"
        cursorColor={cores.marinho}
        selectionColor="rgba(11,36,71,0.25)"
        accessibilityLabel={rotuloAcessivel}
        style={estilos.campo}
      />
      {temTexto && aoLimpar ? (
        <Toque
          escala={0.9}
          onPress={aoLimpar}
          accessibilityRole="button"
          accessibilityLabel={`Limpar ${rotuloAcessivel.toLowerCase()}`}
          style={estilos.limpar}
        >
          <PopAoMudar chave={temTexto}>
            <Text style={estilos.limparTexto}>×</Text>
          </PopAoMudar>
        </Toque>
      ) : null}
      <AnelFoco focado={focado} raio={14} />
    </View>
  );
}

export function BarraReacaoAffect({
  itens,
}: {
  itens: {
    id: string;
    rotulo: string;
    ativo?: boolean;
    aoTocar: () => void;
  }[];
}) {
  return (
    <View style={estilos.reacao}>
      {itens.map((item) => (
        <Toque
          key={item.id}
          escala={0.94}
          onPress={item.aoTocar}
          accessibilityRole="button"
          accessibilityState={{ selected: !!item.ativo }}
          accessibilityLabel={item.rotulo}
          style={[estilos.reacaoItem, item.ativo && estilos.reacaoItemAtivo]}
        >
          <PopAoMudar chave={!!item.ativo}>
            <Text style={[estilos.reacaoTexto, item.ativo && estilos.reacaoTextoAtivo]}>
              {item.rotulo}
            </Text>
          </PopAoMudar>
        </Toque>
      ))}
    </View>
  );
}

const estilos = StyleSheet.create({
  botao: {
    minHeight: 52, paddingHorizontal: 20, borderRadius: 14, flexDirection: "row", gap: 10,
    alignItems: "center", justifyContent: "center",
    backgroundColor: cores.marinho,
  },
  botaoContorno: {
    backgroundColor: "transparent", borderWidth: 1, borderColor: cores.tinta,
  },
  botaoFantasma: { backgroundColor: cores.superficie2 },
  botaoTexto: { fontFamily: fontes.interfaceNegrito, fontSize: 15, color: "#f2f5fb" },
  botaoTextoEscuro: { color: cores.tinta },
  campoCaixa: {
    position: "relative", minHeight: 56, flexDirection: "row", gap: 10,
    alignItems: "center", paddingHorizontal: 16, borderRadius: 14,
    backgroundColor: cores.superficie, borderWidth: 1, borderColor: cores.linha,
  },
  campo: {
    flex: 1, minHeight: 54, fontFamily: fontes.interface, fontSize: 15,
    color: cores.tinta,
  },
  limpar: {
    width: 48, height: 48, alignItems: "center", justifyContent: "center",
  },
  limparTexto: { fontFamily: fontes.interfaceForte, fontSize: 18, color: cores.tinta2 },
  // Reação sem caixa-pílula (anti-slop): texto com sublinhado no
  // ativo, alvo de toque de 48 mantido.
  reacao: { flexDirection: "row", gap: 20, flexWrap: "wrap" },
  reacaoItem: {
    minHeight: 48, justifyContent: "center", paddingHorizontal: 2,
    borderBottomWidth: 2, borderBottomColor: "transparent",
  },
  reacaoItemAtivo: { borderBottomColor: cores.ia },
  reacaoTexto: { fontFamily: fontes.interfaceNegrito, fontSize: 13, color: cores.tinta2 },
  reacaoTextoAtivo: { color: cores.ia },
});
