// Primeira tela da Lexia (Andre, 2027-01-01): login primeiro e mais
// bonito que o da 0.3.1, refeito a cobrança do Andre no nível das
// referências: folha de autenticação sobreposta ao painel (referência
// de boas-vindas da biblioteca, item Outclass) + fluxo que muda de
// passo na mesma folha (affectUI mobile pago, só princípio M8/M10) +
// OTP Input gratuito do affectUI adaptado em OtpCodigo.tsx (MIT).
// Skills aprendizagem_design_motion + design_from_reference_library +
// d3-motion-replica. P1/P2 springs interrompíveis,
// P3 sem glow/gradiente decorativo, P5 estado real, P8 um efeito forte
// (marca-texto). Conta continua opcional: continuar sem conta visível
// e tudo liberado depois; sessão existente nem passa por aqui.
import React from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import type { PacoteSync } from "../logica/conta";
import { chaveClerk } from "../logica/clerk";
import { leisLista } from "../dados/pacote";
import { ContaClerk } from "./ContaClerk";
import { Entrada, Toque } from "../componentes/motion";
import { cores, fontes, raios, sombraCartao } from "../tema/tokens";
import { Fundo, Marca, estilosComuns } from "../componentes/comuns";
import { Icone } from "../componentes/Icones";
import { BotaoPrivacidade } from "../componentes/Conformidade";

export function Login({
  voltar,
  continuarSemConta,
  aoEntrar,
  pacoteAtual,
  aplicarSync,
}: {
  voltar?: () => void;
  continuarSemConta: () => void;
  aoEntrar: () => void;
  pacoteAtual: () => Promise<PacoteSync>;
  aplicarSync: (m: PacoteSync) => void;
}) {
  const clerkLigado = chaveClerk() !== null;
  const totalArtigos = leisLista.reduce((n, lei) => n + lei.artigos.length, 0);
  return (
    <View style={estilosComuns.tela}>
      <Fundo />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={estilos.rolagem}
        keyboardShouldPersistTaps="handled"
      >
        <Entrada indice={0} distancia={8}>
          <View style={estilos.topo}>
            {voltar ? (
              <Toque escala={0.97} onPress={voltar} accessibilityRole="button"
                accessibilityLabel="Voltar" style={estilos.voltar}>
                <Icone nome="voltar" tamanho={18} cor={cores.tinta} espessura={2.4} />
              </Toque>
            ) : null}
            <Text style={estilos.marca}>
              Lex<Text style={estilos.marcaIa}>ia</Text>
            </Text>
            {!voltar && (
              <View style={estilos.selo}>
                <Text style={estilos.seloTexto}>TESTE · TUDO LIBERADO</Text>
              </View>
            )}
          </View>
        </Entrada>

        <Entrada indice={1} distancia={16}>
          <View style={estilos.hero}>
            <Text style={estilos.heroParagrafo}>§</Text>
            <View style={estilos.heroPonto} pointerEvents="none" />
            <Text style={estilos.heroRotulo}>LEIS BRASILEIRAS · FONTE OFICIAL</Text>
            <Text style={estilos.heroTitulo}>A lei certa,</Text>
            <View style={estilos.heroTituloLinha}>
              <Text style={estilos.heroTitulo}>sem </Text>
              <Marca tamanho={39}>labirinto.</Marca>
            </View>
            <Text style={estilos.heroTexto}>
              Busque pela situação, pouse no artigo exato e estude com a
              fonte sempre à vista.
            </Text>
            <View style={estilos.prova}>
              <View style={estilos.provaTopo}>
                <Text style={estilos.provaSigla}>CDC · Art. 49</Text>
                <Text style={estilos.provaFonte}>Planalto</Text>
              </View>
              <Text style={estilos.provaTexto} numberOfLines={3}>
                O consumidor pode desistir do contrato, no prazo de 7 dias,
                quando a contratação ocorrer fora do estabelecimento comercial.
              </Text>
            </View>
            <View style={estilos.heroNumeros}>
              <View style={estilos.heroNumero}>
                <Text style={estilos.heroNumeroValor}>{leisLista.length}</Text>
                <Text style={estilos.heroNumeroRotulo}>leis no pacote</Text>
              </View>
              <View style={estilos.heroDivisor} />
              <View style={estilos.heroNumero}>
                <Text style={estilos.heroNumeroValor}>
                  {totalArtigos.toLocaleString("pt-BR")}
                </Text>
                <Text style={estilos.heroNumeroRotulo}>artigos offline</Text>
              </View>
              <View style={estilos.heroDivisor} />
              <View style={estilos.heroNumero}>
                <Text style={estilos.heroNumeroValor}>Planalto</Text>
                <Text style={estilos.heroNumeroRotulo}>texto oficial</Text>
              </View>
            </View>
          </View>
        </Entrada>

        <Entrada indice={2}>
          <View style={estilos.folha}>
          <View style={estilos.folhaAlca} />
          <Text style={estilos.titulo}>Entre para sincronizar</Text>
          <Text style={estilos.subtitulo}>
            Salvos, revisões e estudo acompanham você entre aparelhos.
          </Text>
          <View>
            {clerkLigado ? (
              <ContaClerk
                variante="entrada"
                aoEntrar={aoEntrar}
                pacoteAtual={pacoteAtual}
                aplicarSync={aplicarSync}
              />
            ) : (
              <Text style={estilos.aviso}>
                Login ainda não configurado neste aparelho. Seus dados seguem
                salvos aqui, sem conta.
              </Text>
            )}
          </View>
          </View>
        </Entrada>

        <Entrada indice={3}>
          <Toque escala={0.97} onPress={continuarSemConta} accessibilityRole="button"
            accessibilityLabel="Continuar sem conta, tudo liberado"
            style={estilos.semConta}>
            <Text style={estilos.semContaTexto}>Continuar sem conta</Text>
            <Icone nome="seta" tamanho={18} cor={cores.tinta} espessura={2.3} />
          </Toque>
          <Text style={estilos.fino}>
            Nesta fase nada é cobrado. A sincronização mescla sem apagar
            nada deste aparelho. A Lexia mostra a lei oficial para estudo;
            não é aconselhamento jurídico.
          </Text>
          <BotaoPrivacidade />
        </Entrada>
      </ScrollView>
    </View>
  );
}

const estilos = StyleSheet.create({
  rolagem: { paddingHorizontal: 20, paddingTop: 14, paddingBottom: 36 },
  topo: { flexDirection: "row", alignItems: "center", gap: 12, minHeight: 48 },
  voltar: {
    width: 48, height: 48, borderRadius: 21, alignItems: "center", justifyContent: "center",
    borderWidth: 1, borderColor: cores.linha, backgroundColor: cores.superficie,
  },
  marca: {
    flex: 1, fontFamily: fontes.interfaceForte, fontSize: 27,
    letterSpacing: -0.8, color: cores.tinta,
  },
  marcaIa: { color: cores.douradoTinta },
  selo: {
    paddingHorizontal: 11, paddingVertical: 7, borderRadius: raios.pilula,
    backgroundColor: cores.marcaSuave,
  },
  seloTexto: {
    fontFamily: fontes.interfaceNegrito, fontSize: 10,
    letterSpacing: 0.4, color: cores.douradoTinta,
  },
  hero: {
    marginTop: 14, minHeight: 392, overflow: "hidden",
    paddingHorizontal: 24, paddingTop: 26, paddingBottom: 52,
    borderRadius: 34, backgroundColor: cores.marinhoFundo,
  },
  // § do ícone como marca d'água estrutural, opaco e sem glow: é a
  // identidade, não ornamento genérico. Serifada só aqui como símbolo
  // da marca e no texto da lei, nunca na interface.
  heroParagrafo: {
    position: "absolute", right: -26, top: -58,
    fontFamily: fontes.lei, fontSize: 238, lineHeight: 238,
    color: "rgba(247,242,230,0.10)",
  },
  heroPonto: {
    position: "absolute", right: 38, top: 198, width: 15, height: 15,
    borderRadius: 8, backgroundColor: cores.dourado,
  },
  heroRotulo: {
    fontFamily: fontes.interfaceNegrito, fontSize: 11, letterSpacing: 1.1,
    color: cores.sobreMarinho2,
  },
  heroTitulo: {
    fontFamily: fontes.interfaceForte, fontSize: 39, lineHeight: 44,
    letterSpacing: -1.2, color: "#f7f2e6", marginTop: 14,
  },
  heroTituloLinha: { flexDirection: "row", alignItems: "flex-end", flexWrap: "wrap" },
  heroTexto: {
    maxWidth: 268, fontFamily: fontes.interface, fontSize: 15, lineHeight: 23,
    color: cores.sobreMarinho, marginTop: 16,
  },
  heroNumeros: {
    flexDirection: "row", alignItems: "stretch", gap: 14,
    marginTop: 24, paddingTop: 18,
    borderTopWidth: 1, borderTopColor: "rgba(238,241,247,0.16)",
  },
  heroNumero: { flex: 1 },
  heroNumeroValor: {
    fontFamily: fontes.interfaceForte, fontSize: 18, color: "#f7f2e6",
  },
  heroNumeroRotulo: {
    fontFamily: fontes.interface, fontSize: 11, lineHeight: 15,
    color: cores.sobreMarinho2, marginTop: 2,
  },
  heroDivisor: { width: 1, backgroundColor: "rgba(238,241,247,0.16)" },
  prova: {
    marginTop: 20, padding: 16, borderRadius: 20,
    backgroundColor: "rgba(247,242,230,0.08)",
    borderWidth: 1, borderColor: "rgba(247,242,230,0.16)",
  },
  provaTopo: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  provaSigla: {
    fontFamily: fontes.interfaceNegrito, fontSize: 11, letterSpacing: 0.8,
    color: cores.marca,
  },
  provaFonte: { fontFamily: fontes.interfaceMedia, fontSize: 11, color: cores.sobreMarinho2 },
  provaTexto: {
    fontFamily: fontes.lei, fontSize: 15, lineHeight: 22,
    color: "#f7f2e6", marginTop: 8,
  },
  folha: {
    marginTop: -34, marginHorizontal: 4, paddingHorizontal: 20,
    paddingTop: 14, paddingBottom: 20, borderRadius: 30,
    backgroundColor: cores.superficie, borderWidth: 1, borderColor: cores.linha,
    ...sombraCartao,
  },
  folhaAlca: {
    alignSelf: "center", width: 42, height: 5, borderRadius: 3,
    backgroundColor: cores.linha, marginBottom: 16,
  },
  titulo: {
    fontFamily: fontes.interfaceForte, fontSize: 25, letterSpacing: -0.6,
    color: cores.tinta,
  },
  subtitulo: {
    fontFamily: fontes.interface, fontSize: 14, lineHeight: 21,
    color: cores.tinta2, marginTop: 5,
  },
  aviso: { fontFamily: fontes.interface, fontSize: 14, lineHeight: 21, color: cores.tinta2 },
  semConta: {
    marginTop: 16, minHeight: 58, flexDirection: "row", gap: 10,
    alignItems: "center", justifyContent: "center",
    borderRadius: raios.medio, borderWidth: 1, borderColor: cores.tinta,
    backgroundColor: "transparent",
  },
  semContaTexto: { fontFamily: fontes.interfaceNegrito, fontSize: 15, color: cores.tinta },
  fino: {
    fontFamily: fontes.interface, fontSize: 12, lineHeight: 18,
    color: cores.tinta3, textAlign: "center", marginTop: 12, paddingHorizontal: 12,
  },
});
