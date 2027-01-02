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
  Cabecalho, EstadoVazio, Fundo, Grupo, TituloTela, estilosComuns, metaLei,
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
            ? "Artigos, questões e respostas guardados neste aparelho, sem internet."
            : `${salvos.length} ${salvos.length === 1 ? "artigo guardado" : "artigos guardados"} neste aparelho, sem internet.`}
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

        <View style={estilos.segmentos}>
          {([["artigos", "Artigos"], ["questoes", "Questões"], ["respostas", "Respostas IA"]] as const).map(([id, nome]) => (
            <Toque
              key={id}
              escala={0.98}
              onPress={() => setSegmento(id)}
              accessibilityRole="tab"
              accessibilityState={{ selected: segmento === id }}
              style={[estilos.segmento, segmento === id && estilos.segmentoAtivo]}
            >
              <Text style={[estilos.segmentoTexto, segmento === id && estilos.segmentoTextoAtivo]}>{nome}</Text>
            </Toque>
          ))}
        </View>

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
              texto="Sua biblioteca começa no leitor — três toques e o artigo fica aqui, sem internet."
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
            <Grupo style={estilos.grupoPlano}>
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
                      <Text style={estilos.titulo}>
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
                    <Text style={estilos.proximoBotaoTexto}>Revisar no Estudar</Text>
                  </Toque>
                  <Toque escala={0.97} onPress={() => irPara("inicio")}
                    accessibilityRole="button" style={estilos.proximoBotaoClaro}>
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
  grupoPlano: { borderRadius: 16, shadowOpacity: 0, elevation: 0 },
  segmentos: { flexDirection: "row", gap: 24, marginTop: 4, borderBottomWidth: 1, borderBottomColor: cores.linha },
  segmento: {
    minHeight: 52, justifyContent: "center", paddingHorizontal: 2,
    borderBottomWidth: 3, borderBottomColor: "transparent", marginBottom: -1,
  },
  segmentoAtivo: { borderBottomColor: cores.marinho },
  segmentoTexto: { fontFamily: fontes.interfaceNegrito, fontSize: 14, color: cores.tinta2 },
  segmentoTextoAtivo: { color: cores.tinta },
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
  trecho: { fontFamily: fontes.lei, fontSize: 14, lineHeight: 21, color: cores.tinta2, marginTop: 4 },
  remover: { minHeight: 48, minWidth: 64, alignItems: "flex-end", justifyContent: "center", marginRight: -8, paddingHorizontal: 8 },
  removerTexto: { fontFamily: fontes.interfaceNegrito, fontSize: 13, color: cores.vermelho },
  proximo: {
    marginTop: 24, paddingVertical: 16, paddingLeft: 16,
    borderLeftWidth: 3, borderLeftColor: cores.dourado,
    borderTopWidth: 1, borderTopColor: cores.linha,
    borderBottomWidth: 1, borderBottomColor: cores.linha,
  },
  proximoTitulo: {
    fontFamily: fontes.lei, fontSize: 21, lineHeight: 27, color: cores.tinta,
  },
  proximoTexto: {
    fontFamily: fontes.interface, fontSize: 14, lineHeight: 20,
    color: cores.tinta2, marginTop: 6,
  },
  proximoAcoes: { flexDirection: "row", flexWrap: "wrap", alignItems: "center", gap: 20, marginTop: 14 },
  proximoBotao: {
    minHeight: 52, justifyContent: "center",
    paddingHorizontal: 18, borderRadius: 14, backgroundColor: cores.marinho,
  },
  proximoBotaoTexto: { fontFamily: fontes.interfaceNegrito, fontSize: 14, color: "#f2f5fb" },
  proximoBotaoClaro: { minHeight: 52, justifyContent: "center", paddingHorizontal: 2 },
  proximoBotaoClaroTexto: {
    fontFamily: fontes.interfaceNegrito, fontSize: 14, color: cores.marinho,
    textDecorationLine: "underline",
  },
});
