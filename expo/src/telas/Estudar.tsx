import React from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { cores, fontes, raios } from "../tema/tokens";
import { artigoGuardado, leiPorId } from "../dados/pacote";
import type { ItemGuardado } from "../dados/tipos";
import { trecho } from "../logica/busca";
import type { Aba, AbrirArtigo } from "../logica/navegacao";
import { EstadoVazio, Titulo, estilosComuns } from "../componentes/comuns";
import { Icone } from "../componentes/Icones";

// Fila do dia simples e honesta: revisão dos salvos/lidos. Sem prometer IA
// nem modo estudo completo (chega em sprint futura).
export function Estudar({
  salvos,
  lidos,
  revisadosHoje,
  alternarRevisado,
  abrirArtigo,
  irPara,
}: {
  salvos: ItemGuardado[];
  lidos: ItemGuardado[];
  revisadosHoje: string[];
  alternarRevisado: (chave: string) => void;
  abrirArtigo: AbrirArtigo;
  irPara: (a: Aba) => void;
}) {
  const vistos = new Set<string>();
  const fila = [...salvos, ...lidos]
    .filter((item) => {
      const chave = `${item.leiId}:${item.indice}`;
      if (vistos.has(chave) || !leiPorId(item.leiId)) return false;
      vistos.add(chave);
      return true;
    })
    .slice(0, 20);
  const feitos = fila.filter((f) => revisadosHoje.includes(`${f.leiId}:${f.indice}`)).length;

  return (
    <ScrollView style={estilosComuns.tela} contentContainerStyle={estilosComuns.rolagem}>
      <Titulo antes="Fila do " marca="dia" />
      <Text style={estilosComuns.subtitulo}>
        Revisão dos artigos que você salvou e leu. O modo estudo completo (trilha, questões, simulado) chega em sprint futura.
      </Text>
      {fila.length === 0 ? (
        <EstadoVazio
          titulo="Nada para revisar ainda"
          texto="Salve um artigo no leitor e ele entra na sua fila de revisão."
          acao="Ver as leis"
          aoAgir={() => irPara("leis")}
        />
      ) : (
        <>
          <Text style={estilosComuns.secao}>Revisar hoje · {feitos} de {fila.length}</Text>
          {fila.map((item) => {
            const lei = leiPorId(item.leiId)!;
            const art = artigoGuardado(lei, item);
            if (!art) return null;
            const chave = `${item.leiId}:${item.indice}`;
            const feito = revisadosHoje.includes(chave);
            return (
              <View key={chave} style={estilos.linha}>
                <Pressable
                  onPress={() => alternarRevisado(chave)}
                  accessibilityRole="checkbox"
                  accessibilityState={{ checked: feito }}
                  accessibilityLabel="Marcar como revisado"
                  style={[estilos.caixa, feito && estilos.caixaFeita]}
                >
                  {feito && <Icone nome="check" tamanho={14} cor="#fff" />}
                </Pressable>
                <Pressable style={estilos.corpo} onPress={() => abrirArtigo(item.leiId, item.indice)} accessibilityRole="button">
                  <Text style={[estilos.nome, feito && estilos.nomeFeito]}>
                    {lei.apelido || lei.titulo} · {art.rotulo || `Art. ${art.numero}`}
                  </Text>
                  <Text style={estilos.meta} numberOfLines={1}>{trecho(art.texto, [], 60)}</Text>
                </Pressable>
              </View>
            );
          })}
        </>
      )}
    </ScrollView>
  );
}

const estilos = StyleSheet.create({
  linha: {
    flexDirection: "row", alignItems: "center", gap: 12, backgroundColor: cores.superficie,
    borderWidth: 1, borderColor: cores.linha, borderRadius: raios.cartao,
    padding: 14, marginBottom: 10,
  },
  caixa: {
    width: 26, height: 26, borderRadius: raios.pilula, borderWidth: 2,
    borderColor: cores.linha, alignItems: "center", justifyContent: "center",
  },
  caixaFeita: { backgroundColor: cores.verde, borderColor: cores.verde },
  corpo: { flex: 1 },
  nome: { fontFamily: fontes.interfaceMedia, fontSize: 15, color: cores.tinta },
  nomeFeito: { color: cores.tinta3, textDecorationLine: "line-through" },
  meta: { fontFamily: fontes.interface, fontSize: 13, color: cores.tinta2 },
});
