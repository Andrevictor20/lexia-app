import React, { useMemo, useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { Entrada, PopAoMudar, Toque } from "../componentes/motion";
import { cores, fontes, raios, sombraCartao } from "../tema/tokens";
import { leisLista, pacote } from "../dados/pacote";
import type { AbrirArtigo } from "../logica/navegacao";
import {
  Cabecalho, EstadoVazio, Fundo, Grupo, LinhaLei, Medidor, Prova, SecHead,
  estilosComuns, metaLei,
} from "../componentes/comuns";

// Leis (protótipo): cartão de armazenamento offline, categorias em grade
// 3×4 simétrica e lista das leis reais do pacote com prova de
// atualização. Áreas ainda fora do pacote têm estado honesto, com os
// números vindos do pacote (nada fixo em 2 leis).
const AREAS = [
  "Todas", "Constitucional", "Consumidor",
  "Trabalho", "Civil", "Penal",
  "Processo", "Tributário", "Infância",
  "Administrativo", "Empresarial", "Social",
];

export function Leis({ abrirArtigo }: { abrirArtigo: AbrirArtigo }) {
  const [area, setArea] = useState("Todas");
  const lista = leisLista.filter((l) => area === "Todas" || metaLei(l).area === area);
  const mb = useMemo(() => JSON.stringify(pacote).length / 1_000_000, []);
  const areasPresentes = AREAS.slice(1).filter((a) =>
    leisLista.some((l) => metaLei(l).area === a),
  );
  const areasNoPacote = areasPresentes.length;

  return (
    <View style={estilosComuns.tela}>
      <Fundo />
      <Cabecalho nome="Leis" />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={estilosComuns.rolagem}>
        <Entrada indice={0}>
        <View style={estilos.armazenamento}>
          <View style={estilos.armazenamentoLinha}>
            <Text style={estilos.armazenamentoNumero}>
              {mb.toFixed(1).replace(".", ",")}
              <Text style={estilos.armazenamentoUnidade}> MB</Text>
            </Text>
            <Text style={estilos.armazenamentoRotulo}>
              <Text style={estilos.armazenamentoForte}>no aparelho.</Text>
              {"\n"}Leitura e busca offline.
            </Text>
          </View>
          <View style={{ marginTop: 12 }}>
            <Medidor pct={(areasNoPacote / (AREAS.length - 1)) * 100} cor={cores.verde} />
          </View>
          <Text style={estilos.armazenamentoNota}>
            {areasNoPacote >= AREAS.length - 1
              ? `Todas as ${AREAS.length - 1} áreas já no pacote · ${leisLista.length} leis.`
              : `${areasNoPacote} de ${AREAS.length - 1} áreas já no pacote · ${leisLista.length} ${leisLista.length === 1 ? "lei" : "leis"}; as outras chegam em atualizações.`}
          </Text>
        </View>
        </Entrada>

        <SecHead titulo="Áreas" meta="toque para filtrar" />
        <Grupo>
          {AREAS.map((a, i) => {
            const ativa = a === area;
            const total = a === "Todas" ? leisLista.length
              : leisLista.filter((l) => metaLei(l).area === a).length;
            return (
              <Toque key={a} escala={0.99} opacidade={0.82}
                onPress={() => setArea(a)}
                accessibilityRole="button"
                accessibilityState={{ selected: ativa }}
                accessibilityLabel={`Filtrar por ${a}, ${total} ${total === 1 ? "lei" : "leis"}`}
                style={[estilos.areaLinha, i < AREAS.length - 1 && estilos.areaDivisor]}>
                <View style={[estilos.areaMarca, ativa && estilos.areaMarcaAtiva]}>
                  {ativa ? <Text style={estilos.areaCheck}>✓</Text> : null}
                </View>
                <Text style={[estilos.areaNome, ativa && estilos.areaNomeAtivo]}>{a}</Text>
                <Text style={estilos.areaTotal}>
                  {total > 0 ? `${total} ${total === 1 ? "lei" : "leis"}` : "chega em atualização"}
                </Text>
              </Toque>
            );
          })}
        </Grupo>

        <SecHead
          titulo={area === "Todas" ? "No pacote" : area}
          meta={`${lista.length} ${lista.length === 1 ? "lei" : "leis"} · data = última conferência`}
        />
        {lista.length === 0 ? (
          <EstadoVazio
            titulo={`${area} ainda não entrou no pacote.`}
            texto={`Hoje o aparelho guarda ${leisLista.length} ${leisLista.length === 1 ? "lei" : "leis"} (${areasPresentes.join(", ")}), conferidas no Planalto. Esta área chega numa atualização do pacote — sem fingir que já está aqui.`}
            acao="Ver as leis do pacote"
            aoAgir={() => setArea("Todas")}
          />
        ) : (
          <Grupo>
            {lista.map((lei, i) => (
              <LinhaLei
                key={lei.id}
                lei={lei}
                ultima={i === lista.length - 1}
                aoTocar={() => abrirArtigo(lei.id, 0)}
              />
            ))}
          </Grupo>
        )}

        <Prova lei={leisLista[0]} />
      </ScrollView>
    </View>
  );
}

const estilos = StyleSheet.create({
  armazenamento: {
    marginTop: 20, padding: 16, borderRadius: raios.cartao,
    backgroundColor: cores.superficie, borderWidth: 1, borderColor: cores.linha, ...sombraCartao,
  },
  armazenamentoLinha: { flexDirection: "row", alignItems: "flex-end", gap: 12 },
  armazenamentoNumero: {
    fontFamily: fontes.interfaceForte, fontSize: 34, letterSpacing: -1,
    color: cores.tinta, minWidth: 104,
  },
  armazenamentoUnidade: { fontFamily: fontes.interfaceNegrito, fontSize: 17, color: cores.tinta2 },
  armazenamentoRotulo: { fontFamily: fontes.interface, fontSize: 13, lineHeight: 20, color: cores.tinta2, flex: 1 },
  armazenamentoForte: { fontFamily: fontes.interfaceNegrito, color: cores.tinta },
  armazenamentoNota: { fontFamily: fontes.interface, fontSize: 12, lineHeight: 18, color: cores.tinta2, marginTop: 10 },
  categorias: { flexDirection: "row", flexWrap: "wrap", gap: 8, marginTop: 16 },
  categoriaCaixa: { flexBasis: "31%", flexGrow: 1 },
  categoria: {
    // Altura fixa: grade 3×4 simétrica mesmo com nomes longos
    // (Constitucional, Administrativo) em largura de celular.
    flex: 1, minHeight: 52, alignItems: "center", justifyContent: "center",
    paddingHorizontal: 4, paddingVertical: 8, borderRadius: raios.pilula,
    backgroundColor: cores.superficie, borderWidth: 1, borderColor: cores.linha, ...sombraCartao,
  },
  categoriaAtiva: { backgroundColor: cores.marinho, borderColor: "rgba(255,255,255,0.24)" },
  categoriaTexto: {
    fontFamily: fontes.interfaceNegrito, fontSize: 12.5, lineHeight: 16,
    letterSpacing: -0.2, color: cores.tinta2, textAlign: "center",
  },
  categoriaTextoAtivo: { color: "#f2f5fb" },
  areaLinha: { flexDirection: "row", alignItems: "center", gap: 12, minHeight: 52, paddingVertical: 8 },
  areaDivisor: { borderBottomWidth: 1, borderBottomColor: cores.linha },
  areaMarca: {
    width: 24, height: 24, borderRadius: 12, alignItems: "center", justifyContent: "center",
    borderWidth: 1.5, borderColor: cores.linha, backgroundColor: cores.superficie,
  },
  areaMarcaAtiva: { backgroundColor: cores.marinho, borderColor: cores.marinho },
  areaCheck: { fontFamily: fontes.interfaceForte, fontSize: 13, color: "#fff" },
  areaNome: { flex: 1, fontFamily: fontes.interfaceMedia, fontSize: 15, color: cores.tinta2 },
  areaNomeAtivo: { fontFamily: fontes.interfaceNegrito, color: cores.tinta },
  areaTotal: { fontFamily: fontes.interface, fontSize: 13, color: cores.tinta3 },
});
