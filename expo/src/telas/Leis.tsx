import React, { useMemo, useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { DeslizaAoTrocar, Entrada, NumeroContando, PopAoMudar, Toque } from "../componentes/motion";
import { cores, fontes, raios, sombraCartao } from "../tema/tokens";
import { leisLista, pacote } from "../dados/pacote";
import type { AbrirArtigo } from "../logica/navegacao";
import {
  Cabecalho, EstadoVazio, Fundo, Grupo, LinhaLei, Medidor, Prova, SecHead,
  TituloTela, estilosComuns, metaLei,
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
        <TituloTela
          titulo="A lei inteira, no bolso"
          contexto={`${leisLista.length} leis conferidas no Planalto, para ler e buscar sem internet.`}
        />
        <Entrada indice={1} variante="escala">
        <View style={estilos.armazenamento}>
          <View style={estilos.armazenamentoLinha}>
            <View style={estilos.armazenamentoNumeroLinha}>
              <NumeroContando
                valor={mb}
                formatar={(n) => n.toFixed(1).replace(".", ",")}
                style={estilos.armazenamentoNumero}
              />
              <Text style={estilos.armazenamentoUnidade}> MB</Text>
            </View>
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
        <View style={estilos.areas}>
          {AREAS.map((a) => {
            const ativa = a === area;
            const total = a === "Todas" ? leisLista.length
              : leisLista.filter((l) => metaLei(l).area === a).length;
            return (
              <Entrada key={a} indice={AREAS.indexOf(a)} variante="lado" distancia={12} style={estilos.areaCaixa}>
              <Toque escala={0.97}
                onPress={() => setArea(a)}
                accessibilityRole="button"
                accessibilityState={{ selected: ativa }}
                accessibilityLabel={`Filtrar por ${a}, ${total} ${total === 1 ? "lei" : "leis"}`}
                style={[estilos.areaTile, ativa && estilos.areaTileAtiva]}>
                <View style={estilos.areaTopo}>
                  <Text style={[estilos.areaTotal, ativa && estilos.areaTotalAtivo]}>
                    {total > 0 ? total : "—"}
                  </Text>
                  {ativa && (
                    <PopAoMudar chave={ativa}>
                      <View style={estilos.areaCheck}>
                        <Text style={estilos.areaCheckTexto}>✓</Text>
                      </View>
                    </PopAoMudar>
                  )}
                </View>
                <Text style={[estilos.areaNome, ativa && estilos.areaNomeAtivo]} numberOfLines={1}>{a}</Text>
                <Text style={estilos.areaMeta}>
                  {total > 0 ? (total === 1 ? "lei no pacote" : "leis no pacote") : "chega em atualização"}
                </Text>
              </Toque>
              </Entrada>
            );
          })}
        </View>

        <SecHead
          titulo={area === "Todas" ? "No pacote" : area}
          meta={`${lista.length} ${lista.length === 1 ? "lei" : "leis"} · data = última conferência`}
        />
        <DeslizaAoTrocar chave={area}>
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
        </DeslizaAoTrocar>

        <Prova lei={leisLista[0]} />
      </ScrollView>
    </View>
  );
}

const estilos = StyleSheet.create({
  armazenamento: {
    marginTop: 16, padding: 16, borderRadius: raios.cartao,
    backgroundColor: cores.superficie, borderWidth: 1, borderColor: cores.linha, ...sombraCartao,
  },
  armazenamentoLinha: { flexDirection: "row", alignItems: "flex-end", gap: 12 },
  armazenamentoNumeroLinha: { flexDirection: "row", alignItems: "baseline", minWidth: 118 },
  armazenamentoNumero: {
    fontFamily: fontes.interfaceForte, fontSize: 34, letterSpacing: -1,
    color: cores.tinta,
  },
  armazenamentoUnidade: { fontFamily: fontes.interfaceNegrito, fontSize: 17, color: cores.tinta2 },
  armazenamentoRotulo: { fontFamily: fontes.interface, fontSize: 13, lineHeight: 20, color: cores.tinta2, flex: 1 },
  armazenamentoForte: { fontFamily: fontes.interfaceNegrito, color: cores.tinta },
  armazenamentoNota: { fontFamily: fontes.interface, fontSize: 12, lineHeight: 18, color: cores.tinta2, marginTop: 10 },
  areas: { flexDirection: "row", flexWrap: "wrap", gap: 10 },
  areaCaixa: { flexBasis: "48%", flexGrow: 1 },
  areaTile: {
    minHeight: 92, padding: 14,
    borderRadius: raios.cartao, backgroundColor: cores.superficie,
    borderWidth: 1, borderColor: cores.linha, ...sombraCartao,
  },
  areaTileAtiva: { backgroundColor: cores.superficie2, borderColor: cores.marinho },
  areaTopo: { flexDirection: "row", alignItems: "flex-start", justifyContent: "space-between", minHeight: 32 },
  areaTotal: {
    fontFamily: fontes.interfaceForte, fontSize: 24, letterSpacing: -0.6,
    color: cores.tinta3, fontVariant: ["tabular-nums"],
  },
  areaTotalAtivo: { color: cores.marinho },
  areaCheck: {
    width: 24, height: 24, borderRadius: 12, alignItems: "center", justifyContent: "center",
    backgroundColor: cores.marinho,
  },
  areaCheckTexto: { fontFamily: fontes.interfaceForte, fontSize: 13, color: "#fff" },
  areaNome: { fontFamily: fontes.interfaceNegrito, fontSize: 15, color: cores.tinta2, marginTop: 2 },
  areaNomeAtivo: { color: cores.tinta },
  areaMeta: { fontFamily: fontes.interface, fontSize: 12, color: cores.tinta3, marginTop: 2 },
});
