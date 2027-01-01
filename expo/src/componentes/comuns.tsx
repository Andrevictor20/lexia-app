import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { cores, espacos, fontes, raios } from "../tema/tokens";
import { dataBR, ehExemplo, pacote } from "../dados/pacote";
import type { Lei } from "../dados/tipos";
import { Icone } from "./Icones";

// Título forte com palavra em marca-texto atrás (efeito único da tela, P8).
export function Titulo({ antes, marca, depois = "" }: { antes: string; marca: string; depois?: string }) {
  return (
    <Text style={estilos.titulo}>
      {antes}
      <Text style={estilos.marca}>{marca}</Text>
      {depois}
    </Text>
  );
}

export function Prova({ lei }: { lei?: Lei }) {
  return (
    <View style={estilos.prova}>
      <Icone nome="selo" tamanho={17} cor={cores.verde} />
      <Text style={estilos.provaTexto}>
        {ehExemplo
          ? "Conteúdo de exemplo. O pacote real de leis ainda não foi gerado."
          : `Fonte oficial: ${lei?.fonte_url ?? ""}. Conferido em ${dataBR(lei?.conferido_em ?? "")}. ` +
            `Pacote versão ${pacote.manifest.versao}, gerado em ${dataBR(pacote.manifest.gerado_em)}. Funciona offline.`}
      </Text>
    </View>
  );
}

export function CartaoLei({ lei, aoTocar }: { lei: Lei; aoTocar: () => void }) {
  return (
    <Pressable
      onPress={aoTocar}
      style={({ pressed }) => [estilos.cartao, pressed && estilos.pressionado]}
      accessibilityRole="button"
    >
      <Text style={estilos.rotulo}>{lei.apelido || "Lei"}</Text>
      <Text style={estilos.nome}>{lei.titulo}</Text>
      <Text style={estilos.meta}>
        {lei.artigos.length} {lei.artigos.length === 1 ? "artigo" : "artigos"}
        {lei.conferido_em ? ` · conferido em ${dataBR(lei.conferido_em)}` : ""}
      </Text>
    </Pressable>
  );
}

export function EstadoVazio({
  titulo,
  texto,
  acao,
  aoAgir,
}: {
  titulo: string;
  texto: string;
  acao?: string;
  aoAgir?: () => void;
}) {
  return (
    <View style={estilos.vazio}>
      <Text style={estilos.vazioTitulo}>{titulo}</Text>
      <Text style={estilos.vazioTexto}>{texto}</Text>
      {acao && aoAgir && (
        <Pressable onPress={aoAgir} style={estilos.botaoEscuro} accessibilityRole="button">
          <Text style={estilos.botaoEscuroTexto}>{acao}</Text>
        </Pressable>
      )}
    </View>
  );
}

export const estilosComuns = StyleSheet.create({
  tela: { flex: 1, backgroundColor: cores.fundo },
  rolagem: { paddingHorizontal: espacos.margem, paddingTop: 20, paddingBottom: 140 },
  subtitulo: { fontFamily: fontes.interface, fontSize: 15, color: cores.tinta2, marginTop: 8 },
  secao: {
    fontFamily: fontes.interfaceMedia, fontSize: 13, letterSpacing: 1,
    textTransform: "uppercase", color: cores.tinta3, marginTop: espacos.secao, marginBottom: 12,
  },
  grade: { flexDirection: "row", flexWrap: "wrap", gap: espacos.grade },
});

const estilos = StyleSheet.create({
  titulo: {
    fontFamily: fontes.interfaceForte, fontSize: 32, lineHeight: 36,
    letterSpacing: -0.6, color: cores.tinta,
  },
  marca: { backgroundColor: cores.marca },
  prova: {
    flexDirection: "row", gap: 8, backgroundColor: cores.superficie2,
    borderRadius: raios.pequeno, padding: 12, marginTop: 16,
  },
  provaTexto: { flex: 1, fontFamily: fontes.interface, fontSize: 13, color: cores.tinta2 },
  cartao: {
    flexBasis: "47%", flexGrow: 1, minHeight: 132, backgroundColor: cores.superficie,
    borderWidth: 1, borderColor: cores.linha, borderRadius: raios.cartao, padding: 16,
  },
  pressionado: { transform: [{ scale: 0.97 }] },
  rotulo: {
    fontFamily: fontes.interfaceMedia, fontSize: 12, letterSpacing: 0.8,
    textTransform: "uppercase", color: cores.acao,
  },
  nome: { fontFamily: fontes.interfaceMedia, fontSize: 16, color: cores.tinta, marginTop: 4 },
  meta: { fontFamily: fontes.interface, fontSize: 13, color: cores.tinta2, marginTop: "auto", paddingTop: 12 },
  vazio: { alignItems: "center", paddingVertical: 48, paddingHorizontal: 24 },
  vazioTitulo: { fontFamily: fontes.interfaceMedia, fontSize: 18, color: cores.tinta, marginBottom: 6 },
  vazioTexto: { fontFamily: fontes.interface, fontSize: 15, color: cores.tinta2, textAlign: "center" },
  botaoEscuro: {
    marginTop: 18, backgroundColor: cores.tinta, borderRadius: raios.pilula,
    paddingVertical: 12, paddingHorizontal: 22,
  },
  botaoEscuroTexto: { fontFamily: fontes.interfaceMedia, color: "#fff", fontSize: 15 },
});
