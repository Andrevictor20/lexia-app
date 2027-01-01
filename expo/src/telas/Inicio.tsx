import React, { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { cores, fontes, raios } from "../tema/tokens";
import { artigoGuardado, leiPorId, leisLista, pacote } from "../dados/pacote";
import type { ItemGuardado } from "../dados/tipos";
import { analisarConsulta, buscar, fatiarDestaque, trecho } from "../logica/busca";
import type { AbrirArtigo } from "../logica/navegacao";
import { CartaoLei, EstadoVazio, Prova, Titulo, estilosComuns } from "../componentes/comuns";
import { Icone } from "../componentes/Icones";

export function Inicio({
  ultima,
  abrirArtigo,
}: {
  ultima: ItemGuardado | null;
  abrirArtigo: AbrirArtigo;
}) {
  const [consulta, setConsulta] = useState("");
  const [buscada, setBuscada] = useState<string | null>(null);
  const resultados = buscada ? buscar(pacote, buscada) : [];
  const termos = buscada ? analisarConsulta(buscada).termos : [];
  const leiUltima = ultima ? leiPorId(ultima.leiId) : undefined;
  const artigoUltimo = ultima ? artigoGuardado(leiUltima, ultima) : undefined;

  return (
    <ScrollView style={estilosComuns.tela} contentContainerStyle={estilosComuns.rolagem}>
      <Titulo antes="A lei, " marca="direto" depois=" no artigo." />
      <Text style={estilosComuns.subtitulo}>Legislação principal offline, conferida na fonte oficial.</Text>

      <View style={estilos.busca}>
        <Icone nome="busca" tamanho={20} cor={cores.tinta3} />
        <TextInput
          style={estilos.campo}
          value={consulta}
          onChangeText={setConsulta}
          onSubmitEditing={() => consulta.trim() && setBuscada(consulta.trim())}
          placeholder="Buscar na lei: dignidade, art. 5…"
          placeholderTextColor={cores.tinta3}
          returnKeyType="search"
          accessibilityLabel="Buscar nas leis"
        />
        <Pressable
          style={estilos.botaoBuscar}
          onPress={() => consulta.trim() && setBuscada(consulta.trim())}
          accessibilityRole="button"
        >
          <Text style={estilos.botaoBuscarTexto}>Buscar</Text>
        </Pressable>
      </View>
      <Text style={estilos.dica}>Sem acento também funciona. Ex.: “constituicao”, “art 6”.</Text>

      {buscada !== null ? (
        <>
          <Text style={estilosComuns.secao}>
            {resultados.length} {resultados.length === 1 ? "artigo encontrado" : "artigos encontrados"}
          </Text>
          {resultados.length === 0 ? (
            <EstadoVazio titulo="Nada encontrado" texto="Tente outra palavra, sem acento, ou o número: “art 5”." />
          ) : (
            resultados.map((r) => (
              <Pressable
                key={`${r.leiId}:${r.indice}`}
                style={estilos.resultado}
                onPress={() => abrirArtigo(r.leiId, r.indice, termos)}
                accessibilityRole="button"
              >
                <Text style={estilos.onde}>{r.leiApelido} · {r.rotulo || `Art. ${r.numero}`}</Text>
                {!!r.capitulo && <Text style={estilos.capitulo}>{r.capitulo}</Text>}
                <Text style={estilos.trecho}>
                  {fatiarDestaque(r.trecho, termos).map((p, i) => (
                    <Text key={i} style={p.destaque ? estilos.destaque : undefined}>{p.texto}</Text>
                  ))}
                </Text>
              </Pressable>
            ))
          )}
        </>
      ) : (
        <>
          {leiUltima && artigoUltimo && ultima && (
            <>
              <Text style={estilosComuns.secao}>Continue de onde parou</Text>
              <Pressable
                style={estilos.continuar}
                onPress={() => abrirArtigo(ultima.leiId, ultima.indice)}
                accessibilityRole="button"
              >
                <Text style={estilos.onde}>{leiUltima.apelido || leiUltima.titulo}</Text>
                <Text style={estilos.continuarNome}>{artigoUltimo.rotulo || `Art. ${artigoUltimo.numero}`}</Text>
                <Text style={estilos.continuarMeta}>{trecho(artigoUltimo.texto, [], 70)}</Text>
              </Pressable>
            </>
          )}
          <Text style={estilosComuns.secao}>Leis do pacote</Text>
          <View style={estilosComuns.grade}>
            {leisLista.map((lei) => (
              <CartaoLei key={lei.id} lei={lei} aoTocar={() => abrirArtigo(lei.id)} />
            ))}
          </View>
          <Prova lei={leisLista[0]} />
        </>
      )}
    </ScrollView>
  );
}

const estilos = StyleSheet.create({
  busca: {
    flexDirection: "row", alignItems: "center", gap: 10, height: 56, marginTop: 22,
    backgroundColor: cores.superficie, borderWidth: 1, borderColor: cores.linha,
    borderRadius: raios.pilula, paddingLeft: 18, paddingRight: 8,
  },
  campo: { flex: 1, fontFamily: fontes.interface, fontSize: 16, color: cores.tinta },
  botaoBuscar: { backgroundColor: cores.tinta, borderRadius: raios.pilula, height: 42, paddingHorizontal: 18, justifyContent: "center" },
  botaoBuscarTexto: { fontFamily: fontes.interfaceMedia, fontSize: 14, color: "#fff" },
  dica: { fontFamily: fontes.interface, fontSize: 13, color: cores.tinta3, marginTop: 10 },
  onde: {
    fontFamily: fontes.interfaceMedia, fontSize: 12, letterSpacing: 0.8,
    textTransform: "uppercase", color: cores.acao,
  },
  resultado: {
    backgroundColor: cores.superficie, borderWidth: 1, borderColor: cores.linha,
    borderRadius: raios.cartao, padding: 16, marginBottom: 10,
  },
  capitulo: { fontFamily: fontes.interface, fontSize: 12, color: cores.tinta3, marginTop: 2 },
  trecho: { fontFamily: fontes.lei, fontSize: 15.5, color: cores.tinta, marginTop: 6 },
  destaque: { backgroundColor: cores.marcaSuave },
  continuar: {
    backgroundColor: cores.superficie, borderWidth: 1, borderColor: cores.linha,
    borderRadius: raios.cartao, padding: 18,
  },
  continuarNome: { fontFamily: fontes.interfaceMedia, fontSize: 18, color: cores.tinta, marginTop: 4 },
  continuarMeta: { fontFamily: fontes.interface, fontSize: 13, color: cores.tinta2, marginTop: 6 },
});
