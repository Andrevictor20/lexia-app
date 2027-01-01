import React from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { cores, fontes, raios } from "../tema/tokens";
import { artigoGuardado, leiPorId } from "../dados/pacote";
import type { ItemGuardado } from "../dados/tipos";
import { trecho } from "../logica/busca";
import type { Aba, AbrirArtigo } from "../logica/navegacao";
import { EstadoVazio, Titulo, estilosComuns } from "../componentes/comuns";
import { Icone } from "../componentes/Icones";

export function Salvos({
  salvos,
  alternarSalvo,
  abrirArtigo,
  irPara,
}: {
  salvos: ItemGuardado[];
  alternarSalvo: (leiId: string, indice: number) => void;
  abrirArtigo: AbrirArtigo;
  irPara: (a: Aba) => void;
}) {
  return (
    <ScrollView style={estilosComuns.tela} contentContainerStyle={estilosComuns.rolagem}>
      <Titulo antes="Artigos " marca="salvos" />
      <Text style={estilosComuns.subtitulo}>Guardados neste aparelho, disponíveis offline.</Text>
      {salvos.length === 0 ? (
        <EstadoVazio
          titulo="Nenhum artigo salvo"
          texto="No leitor, toque no marcador de um artigo para guardá-lo aqui."
          acao="Ver as leis"
          aoAgir={() => irPara("leis")}
        />
      ) : (
        <>
          <Text style={estilosComuns.secao}>
            {salvos.length} {salvos.length === 1 ? "artigo" : "artigos"}
          </Text>
          {salvos.map((s) => {
            const lei = leiPorId(s.leiId);
            const art = artigoGuardado(lei, s);
            if (!lei || !art) return null;
            return (
              <View key={`${s.leiId}:${s.indice}`} style={estilos.linha}>
                <Pressable style={estilos.corpo} onPress={() => abrirArtigo(s.leiId, s.indice)} accessibilityRole="button">
                  <Text style={estilos.nome}>
                    {lei.apelido || lei.titulo} · {art.rotulo || `Art. ${art.numero}`}
                  </Text>
                  <Text style={estilos.meta} numberOfLines={1}>{trecho(art.texto, [], 60)}</Text>
                </Pressable>
                <Pressable
                  onPress={() => alternarSalvo(s.leiId, s.indice)}
                  accessibilityRole="button"
                  accessibilityLabel="Remover dos salvos"
                  style={estilos.remover}
                >
                  <Icone nome="remover" tamanho={19} cor={cores.tinta3} />
                </Pressable>
              </View>
            );
          })}
        </>
      )}
    </ScrollView>
  );
}

const estilos = StyleSheet.create({
  linha: {
    flexDirection: "row", alignItems: "center", gap: 12, backgroundColor: cores.superficie,
    borderWidth: 1, borderColor: cores.linha, borderRadius: raios.cartao,
    padding: 14, marginBottom: 10,
  },
  corpo: { flex: 1 },
  nome: { fontFamily: fontes.interfaceMedia, fontSize: 15, color: cores.tinta },
  meta: { fontFamily: fontes.interface, fontSize: 13, color: cores.tinta2 },
  remover: { width: 40, height: 40, alignItems: "center", justifyContent: "center" },
});
