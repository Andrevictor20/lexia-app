import React, { useMemo, useState } from "react";
import { ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { AnelFoco, Entrada, Toque } from "../componentes/motion";
import { cores, fontes, raios, sombraCartao } from "../tema/tokens";
import { artigoGuardado, leiPorId } from "../dados/pacote";
import type { ItemGuardado } from "../dados/tipos";
import { normalizar, trecho } from "../logica/busca";
import type { Aba, AbrirArtigo } from "../logica/navegacao";
import {
  Cabecalho, EstadoVazio, Fundo, Grupo, Segmentos, estilosComuns, metaLei,
} from "../componentes/comuns";
import { Icone } from "../componentes/Icones";

// Salvos (protótipo): busca nos salvos, segmentos Artigos · Questões ·
// Respostas IA, lista real de artigos e estados vazios honestos.
type Segmento = "artigos" | "questoes" | "respostas";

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
  const [consulta, setConsulta] = useState("");
  const [segmento, setSegmento] = useState<Segmento>("artigos");
  const [focado, setFocado] = useState(false);

  const filtrados = useMemo(() => {
    const q = normalizar(consulta).trim();
    if (!q) return salvos;
    return salvos.filter((s) => {
      const lei = leiPorId(s.leiId);
      const art = artigoGuardado(lei, s);
      if (!lei || !art) return false;
      return normalizar(`${lei.apelido} ${art.rotulo} ${art.capitulo} ${art.texto}`).includes(q);
    });
  }, [salvos, consulta]);

  return (
    <View style={estilosComuns.tela}>
      <Fundo />
      <Cabecalho nome="Salvos" />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={estilosComuns.rolagem} keyboardShouldPersistTaps="handled" removeClippedSubviews>
        <Entrada indice={0}>
        <View style={estilos.busca}>
          <Icone nome="busca" tamanho={19} cor={focado ? cores.marinho : cores.tinta2} />
          <TextInput
            style={estilos.campo}
            onFocus={() => setFocado(true)}
            onBlur={() => setFocado(false)}
            value={consulta}
            onChangeText={setConsulta}
            placeholder="Buscar nos seus salvos…"
            placeholderTextColor={cores.tinta3}
            underlineColorAndroid="transparent"
            cursorColor={cores.marinho}
            selectionColor="rgba(11,36,71,0.25)"
            returnKeyType="search"
            accessibilityLabel="Buscar nos salvos"
          />
          <AnelFoco focado={focado} />
        </View>
        </Entrada>

        <Segmentos
          valor={segmento}
          aoTrocar={setSegmento}
          opcoes={[
            { id: "artigos", nome: "Artigos" },
            { id: "questoes", nome: "Questões" },
            { id: "respostas", nome: "Respostas IA" },
          ]}
        />

        <View style={{ marginTop: 16 }}>
          {segmento === "questoes" ? (
            <EstadoVazio
              titulo="Nenhuma questão salva."
              texto="Questões do modo estudo que você salvar — inclusive as que errar — ficam aqui para refazer focado."
              acao="Ir para Estudar"
              aoAgir={() => irPara("estudar")}
            />
          ) : segmento === "respostas" ? (
            <EstadoVazio
              titulo="Nenhuma resposta salva."
              texto="Pergunte pelo spark de IA e toque em “Salvar resposta”. A IA ainda não está ligada, então nada é inventado aqui."
            />
          ) : salvos.length === 0 ? (
            <EstadoVazio
              titulo="Nenhum artigo salvo."
              texto="No leitor, toque em “Salvar” num artigo e ele fica guardado neste aparelho, disponível offline."
              acao="Ver as leis"
              aoAgir={() => irPara("leis")}
            />
          ) : filtrados.length === 0 ? (
            <EstadoVazio
              titulo={`Nada nos salvos para “${consulta.trim()}”.`}
              texto="Tente outra palavra, sem acento, ou limpe a busca."
              acao="Limpar busca"
              aoAgir={() => setConsulta("")}
            />
          ) : (
            <Grupo>
              {filtrados.map((s, i) => {
                const lei = leiPorId(s.leiId);
                const art = artigoGuardado(lei, s);
                if (!lei || !art) return null;
                const { sigla } = metaLei(lei);
                return (
                  <Entrada key={`${s.leiId}:${s.indice}`} indice={i} distancia={8}>
                  <View
                    style={[estilos.linha, i < filtrados.length - 1 && estilos.divisor]}
                  >
                    <Toque escala={0.97}
                      style={{ flex: 1, minWidth: 0, minHeight: 48 }}
                      onPress={() => abrirArtigo(s.leiId, s.indice)}
                      accessibilityRole="button"
                    >
                      <Text style={estilos.ref}>
                        {sigla === "CF" ? "CF/88" : sigla} · {art.rotulo || `Art. ${art.numero}`}
                      </Text>
                      <Text style={estilos.titulo} numberOfLines={1}>
                        {art.capitulo || lei.apelido}
                      </Text>
                      <Text style={estilos.trecho} numberOfLines={2}>
                        {trecho(art.texto, [], 90)}
                      </Text>
                    </Toque>
                    <Toque escala={0.99} opacidade={0.82}
                      onPress={() => alternarSalvo(s.leiId, s.indice)}
                      accessibilityRole="button"
                      accessibilityLabel="Remover dos salvos"
                      style={[estilos.remover]}                 >
                      <Text style={estilos.removerTexto}>Remover</Text>
                    </Toque>
                  </View>
                  </Entrada>
                );
              })}
            </Grupo>
          )}
        </View>
      </ScrollView>
    </View>
  );
}

const estilos = StyleSheet.create({
  busca: {
    position: "relative", flexDirection: "row", alignItems: "center", gap: 8, marginTop: 16,
    backgroundColor: cores.vidro, borderWidth: 1, borderColor: cores.vidroBorda,
    borderRadius: raios.pilula, paddingHorizontal: 14, ...sombraCartao,
  },
  campo: { flex: 1, minWidth: 0, minHeight: 52, paddingLeft: 6, paddingRight: 8, includeFontPadding: false, fontFamily: fontes.interface, fontSize: 16, color: cores.tinta, backgroundColor: "transparent" },
  divisor: { borderBottomWidth: 1, borderBottomColor: cores.linha },
  linha: { flexDirection: "row", gap: 12, alignItems: "flex-start", paddingVertical: 16, minHeight: 64 },
  ref: {
    fontFamily: fontes.interfaceForte, fontSize: 12, letterSpacing: 0.7,
    textTransform: "uppercase", color: cores.douradoTinta,
  },
  titulo: { fontFamily: fontes.interfaceNegrito, fontSize: 15, lineHeight: 20, color: cores.tinta, marginTop: 3 },
  trecho: { fontFamily: fontes.interface, fontSize: 13, lineHeight: 20, color: cores.tinta2, marginTop: 4 },
  remover: { minHeight: 44, minWidth: 64, alignItems: "flex-end", justifyContent: "center", marginRight: -8, paddingHorizontal: 8 },
  removerTexto: { fontFamily: fontes.interfaceNegrito, fontSize: 13, color: cores.vermelho },
});
