import React, { useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { AcendeAoMudar, DeslizaAoTrocar, Entrada, Folha, PopAoMudar, Toque } from "../componentes/motion";
import { cores, fontes, raios, sombraCartao, tabular } from "../tema/tokens";
import { Fundo, Marca, SecHead, Segmentos, estilosComuns } from "../componentes/comuns";
import { Icone } from "../componentes/Icones";

// Plano Plus como vitrine honesta: ainda não está à venda, nada é
// cobrado e nenhum recurso está trancado atrás dele hoje. Conta,
// sincronização e privacidade moram no Perfil (porta única); aqui
// fica só o que o Plus acrescenta quando existir.
const PERIODOS = [
  { id: "1", nome: "1 mês", detalhe: "R$ 14,90", valor: "R$ 14,90", por: "por mês" },
  { id: "3", nome: "3 meses", detalhe: "R$ 39,90", valor: "R$ 39,90", por: "por 3 meses · R$ 13,30/mês" },
  { id: "6", nome: "6 meses", detalhe: "R$ 69,90", valor: "R$ 69,90", por: "por 6 meses · R$ 11,65/mês" },
] as const;

const COMPARACAO: { recurso: string; free: string; plus: string }[] = [
  { recurso: "Legislação offline", free: "Completa", plus: "Completa" },
  { recurso: "Busca, sumário, grifo, nota e salvar", free: "Sem limite", plus: "Sem limite" },
  { recurso: "Linguagem simples e prova de atualização", free: "Incluídas", plus: "Incluídas" },
  {
    recurso: "IA — spark contextual, com fonte",
    free: "Spark em todas as telas e IA no artigo · 20/dia",
    plus: "Spark no estudo, tutor do erro e discursiva · 1.000/mês",
  },
  {
    recurso: "Modo estudo OAB/concurso",
    free: "—",
    plus: "Fila do dia, trilha, questões, revisão espaçada, simulado",
  },
  { recurso: "Lei que mudou", free: "Aviso na lei", plus: "Vira estudo: antes/depois + questão nova" },
  { recurso: "Conta e anúncios", free: "Conta gratuita, sem anúncio", plus: "Sem anúncio" },
];

export function Plano({ voltar }: { voltar: () => void }) {
  const [periodo, setPeriodo] = useState<(typeof PERIODOS)[number]["id"]>("1");
  const [aviso, setAviso] = useState<null | "compra" | "cancelar">(null);
  const atual = PERIODOS.find((p) => p.id === periodo) ?? PERIODOS[0];

  return (
    <View style={estilosComuns.tela}>
      <Fundo />
      <View style={estilos.topbar}>
        <Toque escala={0.97} onPress={voltar} accessibilityRole="button"
          accessibilityLabel="Voltar" style={estilos.voltar}>
          <Icone nome="voltar" tamanho={18} cor={cores.tinta} espessura={2.4} />
        </Toque>
        <Text style={estilos.migalha}>Plano Plus</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={estilosComuns.rolagemOverlay}>
        <Entrada indice={0}>
          <Text style={estilos.titulo}>O grátis é a lei.</Text>
          <View style={estilos.tituloLinha}>
            <Text style={estilos.titulo}>O Plus é a </Text>
            <Marca tamanho={32}>aprovação.</Marca>
          </View>
          <Text style={estilos.subtitulo}>
            Fila do dia, trilha pelo edital, simulado e IA de estudo — por cima da lei
            completa e gratuita, nunca no lugar dela.
          </Text>
        </Entrada>

        <Entrada indice={1} variante="escala">
          <AcendeAoMudar chave={atual.id} cor="rgba(255,228,92,0.20)" raio={raios.grande}>
          <View style={estilos.precoCartao}>
            <Text style={estilos.precoParagrafo}>§</Text>
            <Text style={estilos.precoRotulo}>LEXIA PLUS · VALORES PREVISTOS</Text>
            <DeslizaAoTrocar chave={atual.id}>
            <View style={estilos.precoLinha}>
              <PopAoMudar chave={atual.id}>
                <Text style={estilos.preco}>{atual.valor}</Text>
              </PopAoMudar>
              <Text style={estilos.precoPor}>{atual.por}</Text>
            </View>
            </DeslizaAoTrocar>
            <Segmentos
              valor={periodo}
              aoTrocar={setPeriodo}
              opcoes={PERIODOS.map((p) => ({ id: p.id, nome: p.nome, detalhe: p.detalhe }))}
            />
            <Toque escala={0.97} onPress={() => setAviso("compra")} accessibilityRole="button"
              style={estilos.comprar}>
              <Text style={estilos.comprarTexto}>Plus ainda não está à venda</Text>
            </Toque>
            <Text style={estilos.fino}>
              Nada é cobrado hoje e nenhum recurso está trancado. Quando o Plus existir, a
              compra de bem digital dentro da loja usa o sistema da própria loja,{" "}
              <Text style={estilos.finoForte}>sem renovação automática</Text> escondida.
            </Text>
          </View>
          </AcendeAoMudar>
        </Entrada>

        <SecHead titulo="Free × Plus" meta="como fica quando o Plus existir" />
        <View style={estilos.comparacao}>
          <View style={[estilos.comparacaoLinha, estilos.comparacaoCabeca]}>
            <Text style={[estilos.comparacaoColuna, estilos.comparacaoCabecaTexto]}>Free</Text>
            <Text style={[estilos.comparacaoColuna, estilos.comparacaoCabecaTexto, { color: cores.douradoTinta }]}>
              Plus
            </Text>
          </View>
          {COMPARACAO.map((linha, i) => (
            <Entrada key={linha.recurso} indice={i} variante="lado" distancia={12}>
              <View style={[estilos.comparacaoItem, i < COMPARACAO.length - 1 && estilos.divisor]}>
                <Text style={estilos.comparacaoRecurso}>{linha.recurso}</Text>
                <View style={estilos.comparacaoLinha}>
                  <Text style={estilos.comparacaoColuna}>{linha.free}</Text>
                  <Text style={estilos.comparacaoColuna}>{linha.plus}</Text>
                </View>
              </View>
            </Entrada>
          ))}
        </View>

        <Entrada variante="revela" distancia={10}>
        <View style={estilos.cota}>
          <View style={estilos.cotaLinha}>
            <Text style={estilos.cotaRotulo}>IA hoje</Text>
            <Text style={estilos.cotaValor}>Sem limite de plano</Text>
          </View>
          <View style={estilos.cotaLinha}>
            <Text style={estilos.cotaRotulo}>Quando a cota ligar</Text>
            <Text style={estilos.cotaValor}>Free 20/dia · Plus 1.000/mês</Text>
          </View>
          <Text style={estilos.cotaNota}>
            Só consome ao gerar resposta com fonte — ler, buscar e abrir a fonte não consomem.
            O saldo aparece só aqui e na folha da IA.
          </Text>
        </View>
        </Entrada>

        <Entrada variante="lado" distancia={12}>
        <View style={estilos.cancelar}>
          <Text style={estilos.cancelarTitulo}>Cancelar em 2 toques</Text>
          <Text style={estilos.cancelarTexto}>
            Quando houver Plus ativo, o cancelamento fica aqui, sem letra miúda e sem
            prender seus salvos: a lei e a biblioteca continuam suas no Free.
          </Text>
          <Toque escala={0.97} onPress={() => setAviso("cancelar")} accessibilityRole="button"
            style={estilos.botaoPerigo}>
            <Text style={estilos.botaoPerigoTexto}>Cancelar o Plus</Text>
          </Toque>
        </View>
        </Entrada>
      </ScrollView>

      <Folha aberta={aviso !== null} aoFechar={() => setAviso(null)}>
        <Entrada variante="revela" distancia={8}>
        <Text style={estilos.folhaTitulo}>
          {aviso === "compra" ? "Plus ainda não está à venda" : "Nada para cancelar"}
        </Text>
        <Text style={estilos.folhaTexto}>
          {aviso === "compra"
            ? "Hoje nenhum valor é cobrado e nenhum recurso está trancado atrás do Plus. Quando ele existir, bem digital vendido dentro da App Store ou da Play Store usa a compra da própria loja — a Lexia não vende por fora dentro do app. Valores previstos, sujeitos a mudança."
            : "Não há Plus ativo nem cobrança: não há nada para cancelar. Quando o Plus existir, o cancelamento fica aqui, em 2 toques, sem letra miúda."}
        </Text>
        <Toque escala={0.97} onPress={() => setAviso(null)} accessibilityRole="button"
          style={estilos.botaoMarinho}>
          <Text style={estilos.botaoMarinhoTexto}>Entendi</Text>
        </Toque>
        </Entrada>
      </Folha>
    </View>
  );
}

const estilos = StyleSheet.create({
  topbar: {
    flexDirection: "row", alignItems: "center", gap: 12, minHeight: 64,
    paddingHorizontal: 20, paddingVertical: 8,
    backgroundColor: cores.superficie,
    borderBottomWidth: 1, borderBottomColor: cores.linha,
  },
  voltar: {
    width: 48, height: 48, borderRadius: 24, alignItems: "center", justifyContent: "center",
    borderWidth: 1, borderColor: cores.linha, backgroundColor: cores.superficie,
  },
  migalha: { fontFamily: fontes.interfaceNegrito, fontSize: 15, color: cores.tinta, flex: 1 },
  titulo: {
    fontFamily: fontes.interfaceForte, fontSize: 32, lineHeight: 37,
    letterSpacing: -1, color: cores.tinta, marginTop: 20,
  },
  tituloLinha: { flexDirection: "row", alignItems: "flex-end", flexWrap: "wrap", marginTop: -16 },
  subtitulo: { fontFamily: fontes.interface, fontSize: 15, lineHeight: 23, color: cores.tinta2, marginTop: 12 },
  precoCartao: {
    marginTop: 20, padding: 20, borderRadius: raios.grande, overflow: "hidden",
    backgroundColor: cores.marinho, ...sombraCartao,
  },
  precoParagrafo: {
    position: "absolute", right: -18, top: -52,
    fontFamily: fontes.lei, fontSize: 170, lineHeight: 170,
    color: "rgba(247,242,230,0.10)",
  },
  precoRotulo: {
    fontFamily: fontes.interfaceForte, fontSize: 11, letterSpacing: 1,
    color: cores.douradoClaro,
  },
  precoLinha: { flexDirection: "row", alignItems: "baseline", gap: 10, marginTop: 10 },
  preco: {
    fontFamily: fontes.interfaceForte, fontSize: 44, letterSpacing: -1.4,
    color: "#f7f2e6", ...tabular,
  },
  precoPor: { fontFamily: fontes.interface, fontSize: 14, color: cores.sobreMarinho2 },
  comprar: {
    minHeight: 56, marginTop: 16, borderRadius: raios.medio,
    alignItems: "center", justifyContent: "center", backgroundColor: cores.dourado,
  },
  comprarTexto: { fontFamily: fontes.interfaceForte, fontSize: 15, color: "#241a05" },
  fino: {
    fontFamily: fontes.interface, fontSize: 13, lineHeight: 20,
    color: cores.sobreMarinho2, marginTop: 14,
  },
  finoForte: { fontFamily: fontes.interfaceNegrito, color: cores.sobreMarinho },
  comparacao: {
    backgroundColor: cores.superficie, borderWidth: 1, borderColor: cores.linha,
    borderRadius: raios.cartao, paddingHorizontal: 16, paddingVertical: 4, ...sombraCartao,
  },
  comparacaoCabeca: { borderBottomWidth: 1, borderBottomColor: cores.linha, paddingVertical: 12 },
  comparacaoCabecaTexto: { fontFamily: fontes.interfaceForte, fontSize: 15, color: cores.tinta },
  comparacaoItem: { paddingVertical: 12 },
  divisor: { borderBottomWidth: 1, borderBottomColor: cores.linha },
  comparacaoRecurso: { fontFamily: fontes.interfaceNegrito, fontSize: 13, lineHeight: 19, color: cores.tinta },
  comparacaoLinha: { flexDirection: "row", gap: 16, marginTop: 2 },
  comparacaoColuna: {
    flex: 1, fontFamily: fontes.interface, fontSize: 13, lineHeight: 20, color: cores.tinta2,
  },
  cota: { marginTop: 20, paddingTop: 16, borderTopWidth: 1, borderTopColor: cores.linha },
  cotaLinha: { flexDirection: "row", justifyContent: "space-between", gap: 12, paddingVertical: 4 },
  cotaRotulo: { fontFamily: fontes.interface, fontSize: 13, lineHeight: 20, color: cores.tinta2, flex: 1 },
  cotaValor: { fontFamily: fontes.interfaceNegrito, fontSize: 13, color: cores.tinta, ...tabular },
  cotaNota: { fontFamily: fontes.interface, fontSize: 13, lineHeight: 20, color: cores.tinta2, marginTop: 8 },
  cancelar: { marginTop: 28, paddingTop: 20, borderTopWidth: 1, borderTopColor: cores.linha },
  cancelarTitulo: { fontFamily: fontes.interfaceForte, fontSize: 19, letterSpacing: -0.4, color: cores.tinta },
  cancelarTexto: { fontFamily: fontes.interface, fontSize: 14, lineHeight: 21, color: cores.tinta2, marginTop: 6 },
  botaoPerigo: {
    alignSelf: "flex-start", minHeight: 52, justifyContent: "center", marginTop: 16,
    paddingHorizontal: 20, borderRadius: raios.medio,
    borderWidth: 1, borderColor: "rgba(179,55,47,0.55)", backgroundColor: cores.vermelhoFundo,
  },
  botaoPerigoTexto: { fontFamily: fontes.interfaceNegrito, fontSize: 14, color: cores.vermelho },
  folhaTitulo: { fontFamily: fontes.interfaceForte, fontSize: 20, letterSpacing: -0.4, color: cores.tinta },
  folhaTexto: { fontFamily: fontes.interface, fontSize: 14, lineHeight: 23, color: cores.tinta2, marginTop: 10 },
  botaoMarinho: {
    minHeight: 52, justifyContent: "center", alignItems: "center", marginTop: 20,
    borderRadius: raios.medio, backgroundColor: cores.marinho,
  },
  botaoMarinhoTexto: { fontFamily: fontes.interfaceForte, fontSize: 15, color: "#f2f5fb" },
});
