import React, { useEffect, useMemo, useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { DeslizaAoTrocar, Entrada, NumeroContando, PopAoMudar, Toque } from "../componentes/motion";
import { cores, fontes } from "../tema/tokens";
import { leisLista, pacote } from "../dados/pacote";
import type { AbrirArtigo } from "../logica/navegacao";
import {
  Cabecalho, EstadoVazio, Fundo, Grupo, LinhaLei, Prova, SecHead,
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

export function Leis({ abrirArtigo, aoMudarArea }: {
  abrirArtigo: AbrirArtigo;
  // Área selecionada alimenta o contexto do spark nesta tela.
  aoMudarArea?: (area: string) => void;
}) {
  const [area, setArea] = useState("Todas");
  useEffect(() => { aoMudarArea?.(area); }, [area, aoMudarArea]);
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
              {"\n"}Ler e buscar até sem internet.
            </Text>
          </View>
          <Text style={estilos.armazenamentoNota}>
            {areasNoPacote >= AREAS.length - 1
              ? `Todas as ${AREAS.length - 1} áreas já no pacote · ${leisLista.length} leis.`
              : `${areasNoPacote} de ${AREAS.length - 1} áreas já no pacote · ${leisLista.length} ${leisLista.length === 1 ? "lei" : "leis"}; as outras chegam em atualizações.`}
          </Text>
        </View>
        </Entrada>

        <SecHead titulo="Áreas" />
        <View style={estilos.areas}>
          {AREAS.map((a) => {
            const ativa = a === area;
            const total = a === "Todas" ? leisLista.length
              : leisLista.filter((l) => metaLei(l).area === a).length;
            return (
              <Entrada key={a} indice={AREAS.indexOf(a)} variante="lado" distancia={12} >
              <Toque escala={0.97}
                onPress={() => setArea(a)}
                accessibilityRole="button"
                accessibilityState={{ selected: ativa }}
                accessibilityLabel={`Filtrar por ${a}, ${total} ${total === 1 ? "lei" : "leis"}`}
                style={[estilos.areaLinha, ativa && estilos.areaLinhaAtiva]}>
                <Text style={[estilos.areaNome, ativa && estilos.areaNomeAtivo]} numberOfLines={1}>{a}</Text>
                <Text style={[estilos.areaMeta, ativa && estilos.areaMetaAtiva]}>
                  {total > 0 ? `${total} ${total === 1 ? "lei" : "leis"}` : "em atualização"}
                </Text>
                {ativa && (
                  <PopAoMudar chave={ativa}>
                    <Text style={estilos.areaCheckTexto}>✓</Text>
                  </PopAoMudar>
                )}
              </Toque>
              </Entrada>
            );
          })}
        </View>

        <SecHead
          titulo={area === "Todas" ? "Todas as leis" : area}
          meta={`${lista.length} ${lista.length === 1 ? "lei" : "leis"} · data = última conferência`}
        />
        <DeslizaAoTrocar chave={area}>
        {lista.length === 0 ? (
          <EstadoVazio
            titulo={`${area} ainda não entrou no pacote.`}
            texto={`Hoje o aparelho guarda ${leisLista.length} ${leisLista.length === 1 ? "lei" : "leis"} (${areasPresentes.join(", ")}), conferidas na fonte oficial. Esta área ainda vai chegar — sem fingir que já está aqui.`}
            acao="Ver as leis que já tem"
            aoAgir={() => setArea("Todas")}
          />
        ) : (
          <Grupo style={estilos.grupoPlano}>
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
  grupoPlano: { borderRadius: 16, shadowOpacity: 0, elevation: 0 },
  armazenamento: {
    marginTop: 16, paddingVertical: 14,
    borderTopWidth: 1, borderTopColor: cores.linha,
    borderBottomWidth: 1, borderBottomColor: cores.linha,
  },
  armazenamentoLinha: { flexDirection: "row", alignItems: "flex-end", gap: 12 },
  armazenamentoNumeroLinha: { flexDirection: "row", alignItems: "baseline", minWidth: 118 },
  armazenamentoNumero: {
    fontFamily: fontes.interfaceForte, fontSize: 34, letterSpacing: -1,
    color: cores.tinta, fontVariant: ["tabular-nums"],
  },
  armazenamentoUnidade: { fontFamily: fontes.interfaceNegrito, fontSize: 17, color: cores.tinta2 },
  armazenamentoRotulo: { fontFamily: fontes.interface, fontSize: 13, lineHeight: 20, color: cores.tinta2, flex: 1 },
  armazenamentoForte: { fontFamily: fontes.interfaceNegrito, color: cores.tinta },
  armazenamentoNota: { fontFamily: fontes.interface, fontSize: 12, lineHeight: 18, color: cores.tinta2, marginTop: 8 },
  areas: {},
  areaLinha: {
    flexDirection: "row", alignItems: "center", gap: 12,
    minHeight: 56, paddingVertical: 10, paddingHorizontal: 12,
    borderBottomWidth: 1, borderBottomColor: cores.linha,
    borderLeftWidth: 3, borderLeftColor: "transparent",
  },
  areaLinhaAtiva: { borderLeftColor: cores.dourado, backgroundColor: cores.superficie },
  areaNome: { flex: 1, fontFamily: fontes.interfaceNegrito, fontSize: 16, color: cores.tinta },
  areaNomeAtivo: { color: cores.tinta },
  areaMeta: {
    fontFamily: fontes.interfaceMedia, fontSize: 13, color: cores.tinta2,
    fontVariant: ["tabular-nums"],
  },
  areaMetaAtiva: { color: cores.douradoTinta, fontFamily: fontes.interfaceNegrito },
  areaCheckTexto: { fontFamily: fontes.interfaceForte, fontSize: 15, color: cores.douradoTinta },
});
