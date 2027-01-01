// Tela de login de verdade (teste no aparelho, 2027-01-01: "faltou a
// tela de login pra eu testar o login"). Entrada em 1 toque pelo
// botão Entrar do cabeçalho do Início; Google pelo Clerk (credenciais
// prontas, sem Google Cloud) e código por e-mail, reusando ContaClerk.
// Conta é opcional nesta fase: sem ela, tudo segue liberado no aparelho.
import React from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import type { PacoteSync } from "../logica/conta";
import { chaveClerk } from "../logica/clerk";
import { ContaClerk } from "./ContaClerk";
import { Entrada, Toque } from "../componentes/motion";
import { cores, fontes, raios, sombraCartao } from "../tema/tokens";
import { Fundo, Marca, estilosComuns } from "../componentes/comuns";
import { Icone } from "../componentes/Icones";

export function Login({ voltar, pacoteAtual, aplicarSync }: {
  voltar: () => void;
  pacoteAtual: () => Promise<PacoteSync>;
  aplicarSync: (m: PacoteSync) => void;
}) {
  const clerkLigado = chaveClerk() !== null;
  return (
    <View style={estilosComuns.tela}>
      <Fundo />
      <View style={estilos.topbar}>
        <Toque escala={0.97} onPress={voltar} accessibilityRole="button"
          accessibilityLabel="Voltar" style={estilos.voltar}>
          <Icone nome="voltar" tamanho={18} cor={cores.tinta} espessura={2.4} />
        </Toque>
        <Text style={estilos.migalha}>Conta</Text>
      </View>
      <ScrollView showsVerticalScrollIndicator={false}
        contentContainerStyle={estilosComuns.rolagemOverlay}
        keyboardShouldPersistTaps="handled">
        <Entrada indice={0}>
          <Text style={estilos.marca}>
            Lex<Text style={estilos.marcaIa}>ia</Text>
          </Text>
          <View style={estilos.tituloLinha}>
            <Text style={estilos.titulo}>Entrar na </Text>
            <Marca tamanho={32}>conta</Marca>
          </View>
          <Text style={estilos.subtitulo}>
            Com conta, salvos, revisões e estudo sincronizam entre aparelhos.
            Sem conta, tudo continua liberado neste aparelho — nesta fase de
            teste nada é cobrado.
          </Text>
        </Entrada>
        <Entrada indice={1}>
          <View style={estilos.cartao}>
            {clerkLigado ? (
              <ContaClerk pacoteAtual={pacoteAtual} aplicarSync={aplicarSync} />
            ) : (
              <Text style={estilos.aviso}>
                Login ainda não configurado neste aparelho. Seus dados seguem
                salvos aqui, sem conta.
              </Text>
            )}
          </View>
        </Entrada>
        <Entrada indice={2}>
          <Toque escala={0.97} onPress={voltar} accessibilityRole="button"
            style={estilos.semConta}>
            <Text style={estilos.semContaTexto}>Continuar sem conta</Text>
          </Toque>
          <Text style={estilos.fino}>
            A sincronização mescla sem apagar nada deste aparelho.
          </Text>
        </Entrada>
      </ScrollView>
    </View>
  );
}

const estilos = StyleSheet.create({
  topbar: {
    flexDirection: "row", alignItems: "center", gap: 12, minHeight: 65,
    paddingHorizontal: 16, paddingVertical: 8,
    backgroundColor: cores.vidro,
    borderBottomWidth: 1, borderBottomColor: cores.vidroBorda,
  },
  voltar: {
    width: 44, height: 44, borderRadius: 22, alignItems: "center", justifyContent: "center",
    borderWidth: 1, borderColor: cores.vidroBorda, backgroundColor: cores.vidroForte,
  },
  migalha: { fontFamily: fontes.interfaceNegrito, fontSize: 15, color: cores.tinta, flex: 1 },
  marca: {
    fontFamily: fontes.interfaceForte, fontSize: 24, letterSpacing: -0.7,
    color: cores.tinta, marginTop: 16,
  },
  marcaIa: { color: cores.douradoTinta },
  tituloLinha: { flexDirection: "row", alignItems: "flex-end", flexWrap: "wrap", marginTop: 8 },
  titulo: {
    fontFamily: fontes.interfaceForte, fontSize: 32, lineHeight: 36,
    letterSpacing: -1, color: cores.tinta,
  },
  subtitulo: {
    fontFamily: fontes.interface, fontSize: 15, lineHeight: 24,
    color: cores.tinta2, marginTop: 12,
  },
  cartao: {
    marginTop: 20, padding: 16, borderRadius: raios.cartao,
    backgroundColor: cores.vidro, borderWidth: 1, borderColor: cores.vidroBorda,
    borderTopColor: cores.vidroLuz, ...sombraCartao,
  },
  aviso: { fontFamily: fontes.interface, fontSize: 13, lineHeight: 20, color: cores.tinta2 },
  semConta: {
    marginTop: 16, minHeight: 52, alignItems: "center", justifyContent: "center",
    borderRadius: raios.medio, borderWidth: 1, borderColor: cores.vidroBorda,
    backgroundColor: cores.vidroForte,
  },
  semContaTexto: { fontFamily: fontes.interfaceNegrito, fontSize: 14, color: cores.tinta },
  fino: {
    fontFamily: fontes.interface, fontSize: 13, lineHeight: 20,
    color: cores.tinta2, textAlign: "center", marginTop: 12,
  },
});
