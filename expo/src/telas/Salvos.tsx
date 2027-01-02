import React, { useMemo, useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { DeslizaAoTrocar, Entrada, PopAoMudar, Toque } from "../componentes/motion";
import { CampoTextoAffect } from "../componentes/affect";
import { cores, fontes, raios, sombraCartao } from "../tema/tokens";
import { artigoGuardado, leiPorId } from "../dados/pacote";
import type { ItemGuardado } from "../dados/tipos";
import { normalizar, trecho } from "../logica/busca";
import type { Aba, AbrirArtigo } from "../logica/navegacao";
import {
  Cabecalho, EstadoVazio, Fundo, Grupo, Segmentos, TituloTela, estilosComuns, metaLei,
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
        <TituloTela
          titulo="Sua biblioteca"
          contexto={salvos.length === 0
            ? "Artigos, questões e respostas guardados neste aparelho, offline."
            : `${salvos.length} ${salvos.length === 1 ? "artigo guardado" : "artigos guardados"} neste aparelho, offline.`}
        />
        <Entrada indice={1} variante="revela" distancia={10}>
        <View style={{ marginTop: 14 }}>
          <CampoTextoAffect
            rotuloAcessivel="Buscar nos salvos"
            value={consulta}
            onChangeText={setConsulta}
            aoLimpar={() => setConsulta("")}
            placeholder="Buscar nos seus salvos…"
            returnKeyType="search"
          />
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

        <DeslizaAoTrocar chave={segmento} style={{ marginTop: 16 }}>
          {segmento === "questoes" ? (
            <EstadoVazio
              icone="estudar"
              titulo="Nenhuma questão salva."
              texto="Questões do modo estudo que você salvar — inclusive as que errar — ficam aqui para refazer focado."
              acao="Ir para Estudar"
              aoAgir={() => irPara("estudar")}
            />
          ) : segmento === "respostas" ? (
            <EstadoVazio
              icone="spark"
              titulo="Nenhuma resposta salva."
              texto="Pergunte pelo spark de IA e toque em “Salvar resposta”. Respostas com fonte ficam guardadas neste aparelho."
            />
          ) : salvos.length === 0 ? (
            <EstadoVazio
              titulo="Nenhum artigo salvo ainda."
              texto="Sua biblioteca começa no leitor — três toques e o artigo fica aqui, offline."
              passos={[
                "Abra uma lei e pouse no artigo",
                "Toque em Salvar, logo abaixo do texto",
                "Ele aparece aqui e entra na revisão do Estudar",
              ]}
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
            <>
            <Grupo>
              {filtrados.map((s, i) => {
                const lei = leiPorId(s.leiId);
                const art = artigoGuardado(lei, s);
                if (!lei || !art) return null;
                const { sigla } = metaLei(lei);
                return (
                  <Entrada key={`${s.leiId}:${s.indice}`} indice={i} variante="lado" distancia={12}>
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
                      <PopAoMudar chave={filtrados.length}>
                        <Text style={estilos.removerTexto}>Remover</Text>
                      </PopAoMudar>
                    </Toque>
                  </View>
                  </Entrada>
                );
              })}
            </Grupo>
            {/* Próximo passo vivo: com poucos salvos a tela não morre
                em metade vazia — o artigo guardado vira revisão e a
                busca por situação continua a um toque (componente
                animado de fácil assimilação: a ação se explica). */}
            <Entrada indice={2} variante="escala" distancia={10}>
              <View style={estilos.proximo}>
                <Text style={estilos.proximoRotulo}>PRÓXIMO PASSO</Text>
                <Text style={estilos.proximoTitulo}>
                  {filtrados.length === 1
                    ? "Um artigo guardado já vira revisão."
                    : `${filtrados.length} artigos prontos para revisar.`}
                </Text>
                <Text style={estilos.proximoTexto}>
                  Eles entram na fila do Estudar e voltam no dia certo,
                  com o trecho da lei do lado.
                </Text>
                <View style={estilos.proximoAcoes}>
                  <Toque escala={0.97} onPress={() => irPara("estudar")}
                    accessibilityRole="button" style={estilos.proximoBotao}>
                    <Icone nome="estudar" tamanho={17} cor="#0b1e3a" espessura={2.2} />
                    <Text style={estilos.proximoBotaoTexto}>Revisar no Estudar</Text>
                  </Toque>
                  <Toque escala={0.97} onPress={() => irPara("inicio")}
                    accessibilityRole="button" style={estilos.proximoBotaoClaro}>
                    <Icone nome="busca" tamanho={16} cor={cores.sobreMarinho} espessura={2.2} />
                    <Text style={estilos.proximoBotaoClaroTexto}>Buscar outra situação</Text>
                  </Toque>
                </View>
              </View>
            </Entrada>
            </>
          )}
        </DeslizaAoTrocar>
      </ScrollView>
    </View>
  );
}

const estilos = StyleSheet.create({
  resumo: { fontFamily: fontes.interface, fontSize: 15, lineHeight: 22, color: cores.tinta2, marginTop: 18 },
  busca: {
    position: "relative", flexDirection: "row", alignItems: "center", gap: 8, marginTop: 16,
    backgroundColor: cores.superficie, borderWidth: 1, borderColor: cores.linha,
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
  remover: { minHeight: 48, minWidth: 64, alignItems: "flex-end", justifyContent: "center", marginRight: -8, paddingHorizontal: 8 },
  removerTexto: { fontFamily: fontes.interfaceNegrito, fontSize: 13, color: cores.vermelho },
  proximo: {
    marginTop: 16, padding: 20, borderRadius: raios.grande,
    backgroundColor: cores.marinhoFundo, overflow: "hidden",
  },
  proximoRotulo: {
    fontFamily: fontes.interfaceNegrito, fontSize: 11, letterSpacing: 1.1,
    color: cores.marca,
  },
  proximoTitulo: {
    fontFamily: fontes.interfaceForte, fontSize: 21, lineHeight: 26,
    letterSpacing: -0.5, color: "#f7f2e6", marginTop: 8,
  },
  proximoTexto: {
    fontFamily: fontes.interface, fontSize: 14, lineHeight: 20,
    color: cores.sobreMarinho, marginTop: 6,
  },
  proximoAcoes: { flexDirection: "row", flexWrap: "wrap", gap: 10, marginTop: 16 },
  proximoBotao: {
    flexDirection: "row", alignItems: "center", gap: 8, minHeight: 48,
    paddingHorizontal: 16, borderRadius: raios.pilula, backgroundColor: cores.marca,
  },
  proximoBotaoTexto: { fontFamily: fontes.interfaceNegrito, fontSize: 14, color: "#0b1e3a" },
  proximoBotaoClaro: {
    flexDirection: "row", alignItems: "center", gap: 8, minHeight: 48,
    paddingHorizontal: 16, borderRadius: raios.pilula,
    borderWidth: 1, borderColor: "rgba(238,241,247,0.35)",
  },
  proximoBotaoClaroTexto: { fontFamily: fontes.interfaceNegrito, fontSize: 14, color: cores.sobreMarinho },
});
