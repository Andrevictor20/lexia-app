import React from "react";
import { ScrollView, Text, View } from "react-native";
import { leisLista } from "../dados/pacote";
import type { AbrirArtigo } from "../logica/navegacao";
import { CartaoLei, Prova, Titulo, estilosComuns } from "../componentes/comuns";

export function Leis({ abrirArtigo }: { abrirArtigo: AbrirArtigo }) {
  return (
    <ScrollView style={estilosComuns.tela} contentContainerStyle={estilosComuns.rolagem}>
      <Titulo antes="Leis do " marca="pacote" />
      <Text style={estilosComuns.subtitulo}>
        {leisLista.length} {leisLista.length === 1 ? "lei" : "leis"}, texto oficial completo, sem precisar de internet.
      </Text>
      <Text style={estilosComuns.secao}>Todas</Text>
      <View style={estilosComuns.grade}>
        {leisLista.map((lei) => (
          <CartaoLei key={lei.id} lei={lei} aoTocar={() => abrirArtigo(lei.id)} />
        ))}
      </View>
      <Prova lei={leisLista[0]} />
    </ScrollView>
  );
}
