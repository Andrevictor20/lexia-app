import React, { useEffect, useRef, useState } from "react";
import { Animated, StyleSheet, Text, View } from "react-native";
import { PopAoMudar, Toque, animarMola, molas, useEsticaLiquida, useMovimentoReduzido } from "./motion";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { fontes, raios, sombraFlutuante } from "../tema/tokens";
import type { Paleta } from "../tema/tokens";
import { useTemaEstilos } from "../tema/Tema";
import type { Aba } from "../logica/navegacao";
import { Icone } from "./Icones";

const ABAS: { id: Aba; nome: string }[] = [
  { id: "inicio", nome: "Início" },
  { id: "leis", nome: "Leis" },
  { id: "estudar", nome: "Estudar" },
  { id: "salvos", nome: "Salvos" },
];

// Tab pílula flutuante: superfície opaca clara (blur do Android custava
// fluidez e sujava o acabamento), indicador marinho deslizando com
// spring.snappy da posição atual (interrompível, P1/P2 da biblioteca).
export function BarraAbas({
  ativa,
  aoTrocar,
  revisoesPendentes = 0,
}: {
  ativa: Aba;
  aoTrocar: (a: Aba) => void;
  revisoesPendentes?: number;
}) {
  const { cores, estilos } = useTemaEstilos(criarEstilos);
  const insets = useSafeAreaInsets();
  const [largura, setLargura] = useState(0);
  const indice = Math.max(0, ABAS.findIndex((a) => a.id === ativa));
  const posicao = useRef(new Animated.Value(indice)).current;

  const reduzido = useMovimentoReduzido();
  const estica = useEsticaLiquida(indice);
  useEffect(() => {
    // Indicador viaja com spring.snappy da posição atual: tocar outra
    // aba no meio redireciona sem pulo nem reinício (P1).
    const anim = animarMola(posicao, indice, molas.snappy, reduzido);
    anim.start();
    return () => anim.stop();
  }, [indice, posicao, reduzido]);

  const larguraAba = largura > 0 ? (largura - 12) / ABAS.length : 0;

  return (
    <View style={[estilos.envelope, { bottom: insets.bottom + 12 }]}>
      <View
        style={estilos.barra}
        onLayout={(e) => setLargura(e.nativeEvent.layout.width)}
      >
        {larguraAba > 0 && (
          <Animated.View
            pointerEvents="none"
            style={[
              estilos.indicador,
              {
                width: larguraAba,
                transform: [
                  { translateX: Animated.multiply(posicao, larguraAba) },
                  // LiquidTabs: estica 8% na viagem e assenta (P17).
                  { scaleX: estica },
                ],
              },
            ]}
          />
        )}
        {ABAS.map((aba) => {
          const selecionada = ativa === aba.id;
          return (
            <Toque
              key={aba.id}
              escala={0.94}
              onPress={() => aoTrocar(aba.id)}
              accessibilityRole="tab"
              accessibilityState={{ selected: selecionada }}
              accessibilityLabel={aba.nome}
              style={estilos.aba}
            >
              <PopAoMudar chave={selecionada}>
              <View>
                <Icone nome={aba.id} tamanho={21} cor={selecionada ? cores.marinho : cores.tinta3} />
                {aba.id === "estudar" && revisoesPendentes > 0 && (
                  <View style={estilos.contador}>
                    <PopAoMudar chave={revisoesPendentes}>
                      <Text style={estilos.contadorTexto}>{revisoesPendentes}</Text>
                    </PopAoMudar>
                  </View>
                )}
              </View>
              </PopAoMudar>
              <Text style={[estilos.nome, selecionada && estilos.nomeAtivo]}>{aba.nome}</Text>
            </Toque>
          );
        })}
      </View>
    </View>
  );
}

const criarEstilos = (cores: Paleta) => StyleSheet.create({
  envelope: { position: "absolute", left: 12, right: 12 },
  barra: {
    flexDirection: "row", padding: 6, borderRadius: raios.pilula,
    backgroundColor: cores.superficie, borderWidth: 1, borderColor: cores.vidroBorda, borderTopColor: cores.vidroLuz,
    ...sombraFlutuante,
  },
  indicador: {
    // Wash marinho claro deslizando (0.6.0): a pílula marinho cheia
    // pesava e competia com o spark; ativa se lê por tinta + wash.
    position: "absolute", top: 6, bottom: 6, left: 6,
    borderRadius: raios.pilula, backgroundColor: cores.superficie2,
    borderWidth: 1, borderColor: cores.linha,
  },
  aba: {
    flex: 1, minHeight: 54, alignItems: "center", justifyContent: "center", gap: 2,
    paddingVertical: 8, paddingHorizontal: 2, borderRadius: raios.pilula,
  },
  nome: { fontFamily: fontes.interfaceMedia, fontSize: 12, color: cores.tinta3 },
  nomeAtivo: { fontFamily: fontes.interfaceForte, color: cores.marinho },
  contador: {
    position: "absolute", top: -5, right: -11, minWidth: 16, height: 16, paddingHorizontal: 4,
    borderRadius: 99, backgroundColor: cores.ambarForte, alignItems: "center", justifyContent: "center",
    borderWidth: 1.5, borderColor: cores.superficie,
  },
  contadorTexto: { fontFamily: fontes.interfaceForte, fontSize: 10, color: "#fff" },
});
