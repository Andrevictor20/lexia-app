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
import { Icone } from "../componentes/Icones";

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

// Identidade por área: ícone em traço + tinta semântica própria.
// Tile deixa de ser caixa plana igual às outras — a cor é do tema
// (P5 estado/tema real), não enfeite; ativa vira marinho cheio.
const IDENTIDADE: Record<string, { icone: string; cor: string; fundo: string }> = {
  Todas: { icone: "lista", cor: "#0b2447", fundo: "#e9eef7" },
  Constitucional: { icone: "selo", cor: "#7a5c1d", fundo: "#f8efdb" },
  Consumidor: { icone: "salvos", cor: "#1e7d4f", fundo: "#e7f3ec" },
  Trabalho: { icone: "estudar", cor: "#96690f", fundo: "#f8efdb" },
  Civil: { icone: "leis", cor: "#0b2447", fundo: "#e9eef7" },
  Penal: { icone: "fechar", cor: "#b3372f", fundo: "#f9e9e6" },
  Processo: { icone: "lista", cor: "#46576f", fundo: "#e9eef7" },
  "Tributário": { icone: "pix", cor: "#1e7d4f", fundo: "#e7f3ec" },
  "Infância": { icone: "inicio", cor: "#7047e8", fundo: "#efeaff" },
  Administrativo: { icone: "selo", cor: "#46576f", fundo: "#e9eef7" },
  Empresarial: { icone: "seta", cor: "#7a5c1d", fundo: "#f8efdb" },
  Social: { icone: "check", cor: "#1e7d4f", fundo: "#e7f3ec" },
};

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
                  <View style={[estilos.areaIcone, { backgroundColor: ativa ? "rgba(247,242,230,0.16)" : IDENTIDADE[a].fundo }]}>
                    <Icone nome={IDENTIDADE[a].icone} tamanho={18}
                      cor={ativa ? cores.marca : IDENTIDADE[a].cor} espessura={2.2} />
                  </View>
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
                <Text style={[estilos.areaMeta, ativa && { color: cores.sobreMarinho2 }]}>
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
  areaTileAtiva: { backgroundColor: cores.marinhoFundo, borderColor: cores.marinhoFundo },
  areaTopo: { flexDirection: "row", alignItems: "flex-start", justifyContent: "space-between", minHeight: 38 },
  areaIcone: {
    width: 36, height: 36, borderRadius: 12, alignItems: "center", justifyContent: "center",
  },
  areaTotal: {
    fontFamily: fontes.interfaceForte, fontSize: 24, letterSpacing: -0.6,
    color: cores.tinta3, fontVariant: ["tabular-nums"],
  },
  areaTotalAtivo: { color: "#f7f2e6" },
  areaCheck: {
    width: 24, height: 24, borderRadius: 12, alignItems: "center", justifyContent: "center",
    backgroundColor: cores.marca,
  },
  areaCheckTexto: { fontFamily: fontes.interfaceForte, fontSize: 13, color: "#0b1e3a" },
  areaNome: { fontFamily: fontes.interfaceNegrito, fontSize: 15, color: cores.tinta2, marginTop: 2 },
  areaNomeAtivo: { color: "#f7f2e6" },
  areaMeta: { fontFamily: fontes.interface, fontSize: 12, color: cores.tinta3, marginTop: 2 },
});
