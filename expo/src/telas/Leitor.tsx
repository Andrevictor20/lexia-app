import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  FlatList, Modal, Pressable, ScrollView, StyleSheet, Text, View,
  type ViewToken,
} from "react-native";
import { cores, espacos, fontes, raios } from "../tema/tokens";
import type { Artigo, Lei } from "../dados/tipos";
import { fatiarDestaque } from "../logica/busca";
import { Prova } from "../componentes/comuns";
import { Icone } from "../componentes/Icones";

// Leitor contínuo: artigos em sequência, sumário, prova de atualização no
// topo, texto da lei em Source Serif 4 e o resto em Inter.
export function Leitor({
  lei,
  indiceAlvo,
  termos,
  estaSalvo,
  alternarSalvo,
  registrarLeitura,
  voltar,
}: {
  lei: Lei;
  indiceAlvo?: number;
  termos: string[];
  estaSalvo: (leiId: string, indice: number) => boolean;
  alternarSalvo: (leiId: string, indice: number) => void;
  registrarLeitura: (leiId: string, indice: number) => void;
  voltar: () => void;
}) {
  const lista = useRef<FlatList<Artigo>>(null);
  const [sumarioAberto, setSumarioAberto] = useState(false);
  const alvo = indiceAlvo != null && lei.artigos[indiceAlvo] ? indiceAlvo : -1;

  useEffect(() => {
    if (alvo >= 0) {
      registrarLeitura(lei.id, alvo);
      // Espera a lista montar antes de pousar no artigo exato.
      const t = setTimeout(() => {
        lista.current?.scrollToIndex({ index: alvo, animated: false, viewPosition: 0.05 });
      }, 60);
      return () => clearTimeout(t);
    }
  }, [lei, alvo]); // eslint-disable-line react-hooks/exhaustive-deps

  const aoVer = useRef(({ viewableItems }: { viewableItems: ViewToken[] }) => {
    const primeiro = viewableItems[0];
    if (primeiro && primeiro.index != null) registrarLeitura(lei.id, primeiro.index);
  }).current;

  const grupos = useMemo(() => {
    const saida: { capitulo: string; artigos: { art: Artigo; indice: number }[] }[] = [];
    lei.artigos.forEach((a, indice) => {
      const cap = a.capitulo || "Artigos";
      const ultimo = saida[saida.length - 1];
      if (!ultimo || ultimo.capitulo !== cap) saida.push({ capitulo: cap, artigos: [{ art: a, indice }] });
      else ultimo.artigos.push({ art: a, indice });
    });
    return saida;
  }, [lei]);

  const irParaArtigo = (indice: number) => {
    setSumarioAberto(false);
    lista.current?.scrollToIndex({ index: indice, animated: true, viewPosition: 0.05 });
  };

  return (
    <View style={estilos.tela}>
      <FlatList
        ref={lista}
        data={lei.artigos}
        keyExtractor={(_, indice) => String(indice)}
        contentContainerStyle={estilos.rolagem}
        onViewableItemsChanged={aoVer}
        viewabilityConfig={{ itemVisiblePercentThreshold: 40 }}
        onScrollToIndexFailed={({ index }) => {
          setTimeout(() => lista.current?.scrollToIndex({ index, animated: false }), 120);
        }}
        ListHeaderComponent={
          <View>
            <View style={estilos.topo}>
              <Pressable onPress={voltar} style={estilos.botaoIcone} accessibilityRole="button" accessibilityLabel="Voltar">
                <Icone nome="voltar" cor={cores.tinta} />
              </Pressable>
              <Text style={estilos.onde}>{lei.apelido || "Lei"}</Text>
              <View style={{ flex: 1 }} />
              <Pressable
                onPress={() => setSumarioAberto(true)}
                style={estilos.botaoIcone}
                accessibilityRole="button"
                accessibilityLabel="Sumário da lei"
              >
                <Icone nome="lista" cor={cores.tinta} />
              </Pressable>
            </View>
            <Text style={estilos.tituloLei}>{lei.titulo}</Text>
            <Prova lei={lei} />
          </View>
        }
        renderItem={({ item: art, index: indice }) => {
          const salvo = estaSalvo(lei.id, indice);
          const ehAlvo = indice === alvo;
          return (
            <View style={[estilos.artigo, ehAlvo && estilos.artigoAlvo]}>
              <View style={estilos.cabeca}>
                <View style={{ flex: 1 }}>
                  <Text style={estilos.numero}>{art.rotulo || `Art. ${art.numero}`}</Text>
                  {!!art.capitulo && <Text style={estilos.capitulo}>{art.capitulo}</Text>}
                </View>
                <Pressable
                  onPress={() => alternarSalvo(lei.id, indice)}
                  style={estilos.salvar}
                  accessibilityRole="button"
                  accessibilityState={{ selected: salvo }}
                  accessibilityLabel={salvo ? "Remover dos salvos" : "Salvar artigo"}
                >
                  <Icone nome="salvos" tamanho={21} cor={salvo ? cores.dourado : cores.tinta3} preenchido={salvo} />
                </Pressable>
              </View>
              <Text style={estilos.textoLei}>
                {fatiarDestaque(art.texto, termos).map((p, i) => (
                  <Text key={i} style={p.destaque ? estilos.destaque : undefined}>{p.texto}</Text>
                ))}
              </Text>
            </View>
          );
        }}
      />

      <Modal visible={sumarioAberto} transparent animationType="slide" onRequestClose={() => setSumarioAberto(false)}>
        <Pressable style={estilos.veu} onPress={() => setSumarioAberto(false)} />
        <View style={estilos.folha}>
          <View style={estilos.alca} />
          <Text style={estilos.contexto}>Sumário</Text>
          <Text style={estilos.folhaTitulo}>{lei.apelido || lei.titulo}</Text>
          <ScrollView>
            {grupos.map((g) => (
              <View key={g.capitulo}>
                <Text style={estilos.sumarioCapitulo}>{g.capitulo}</Text>
                <View style={estilos.sumarioGrade}>
                  {g.artigos.map(({ art: a, indice }) => (
                    <Pressable
                      key={indice}
                      style={estilos.sumarioItem}
                      onPress={() => irParaArtigo(indice)}
                      accessibilityRole="button"
                    >
                      <Text style={estilos.sumarioTexto}>{a.rotulo || `Art. ${a.numero}`}</Text>
                    </Pressable>
                  ))}
                </View>
              </View>
            ))}
          </ScrollView>
        </View>
      </Modal>
    </View>
  );
}

const estilos = StyleSheet.create({
  tela: { flex: 1, backgroundColor: cores.fundo },
  rolagem: { paddingHorizontal: espacos.margem, paddingTop: 20, paddingBottom: 140 },
  topo: { flexDirection: "row", alignItems: "center", gap: 6, marginBottom: 14 },
  botaoIcone: { width: 44, height: 44, borderRadius: raios.pilula, alignItems: "center", justifyContent: "center" },
  onde: {
    fontFamily: fontes.interfaceMedia, fontSize: 13, letterSpacing: 0.8,
    textTransform: "uppercase", color: cores.tinta3,
  },
  tituloLei: { fontFamily: fontes.interfaceForte, fontSize: 26, lineHeight: 32, color: cores.tinta },
  artigo: { paddingVertical: 22, borderBottomWidth: 1, borderBottomColor: cores.linha, borderRadius: 8 },
  artigoAlvo: { backgroundColor: cores.marcaSuave, paddingHorizontal: 10, marginHorizontal: -10 },
  cabeca: { flexDirection: "row", alignItems: "flex-start", gap: 12 },
  numero: { fontFamily: fontes.interfaceForte, fontSize: 14, letterSpacing: 0.5, color: cores.tinta },
  capitulo: { fontFamily: fontes.interface, fontSize: 12, color: cores.tinta3, marginTop: 2 },
  salvar: { width: 44, height: 44, borderRadius: raios.pilula, alignItems: "center", justifyContent: "center" },
  textoLei: { fontFamily: fontes.lei, fontSize: 18, lineHeight: 30, color: cores.tinta, marginTop: 10 },
  destaque: { backgroundColor: cores.marcaSuave },
  veu: { flex: 1, backgroundColor: "rgba(22,35,63,0.32)" },
  folha: {
    maxHeight: "82%", backgroundColor: cores.superficie, borderTopLeftRadius: 26,
    borderTopRightRadius: 26, paddingHorizontal: 22, paddingTop: 12, paddingBottom: 26,
  },
  alca: { width: 40, height: 5, borderRadius: raios.pilula, backgroundColor: cores.linha, alignSelf: "center", marginBottom: 16 },
  contexto: {
    fontFamily: fontes.interfaceMedia, fontSize: 13, letterSpacing: 0.8,
    textTransform: "uppercase", color: cores.ia,
  },
  folhaTitulo: { fontFamily: fontes.interfaceForte, fontSize: 20, color: cores.tinta, marginTop: 4 },
  sumarioCapitulo: {
    fontFamily: fontes.interfaceMedia, fontSize: 12, letterSpacing: 0.8,
    textTransform: "uppercase", color: cores.tinta3, marginTop: 18, marginBottom: 8,
  },
  sumarioGrade: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  sumarioItem: {
    minWidth: 64, minHeight: 44, alignItems: "center", justifyContent: "center",
    backgroundColor: cores.superficie, borderWidth: 1, borderColor: cores.linha,
    borderRadius: raios.pequeno, paddingHorizontal: 8,
  },
  sumarioTexto: { fontFamily: fontes.interfaceMedia, fontSize: 13, color: cores.tinta },
});
