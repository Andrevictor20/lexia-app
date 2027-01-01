// Lexia — TypeScript + React Native + Expo (decisão do Andre, 2026-12-31,
// substituindo Flutter). Entrada única App.tsx sem expo-router: navegação
// por abas é estado simples, menos dependência para o MVP.
import React, { useCallback, useEffect, useMemo, useState } from "react";
import { StyleSheet, View } from "react-native";
import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useFonts, Inter_400Regular, Inter_600SemiBold, Inter_800ExtraBold } from "@expo-google-fonts/inter";
import { SourceSerif4_400Regular } from "@expo-google-fonts/source-serif-4";
import { cores } from "./src/tema/tokens";
import { leiPorId } from "./src/dados/pacote";
import type { ItemGuardado, Lei } from "./src/dados/tipos";
import type { Aba } from "./src/logica/navegacao";
import { BarraAbas } from "./src/componentes/BarraAbas";
import { Spark } from "./src/componentes/Spark";
import { Inicio } from "./src/telas/Inicio";
import { Leis } from "./src/telas/Leis";
import { Estudar } from "./src/telas/Estudar";
import { Salvos } from "./src/telas/Salvos";
import { Leitor } from "./src/telas/Leitor";

async function ler<T>(chave: string, padrao: T): Promise<T> {
  try {
    const v = await AsyncStorage.getItem(`lexia:${chave}`);
    return v ? (JSON.parse(v) as T) : padrao;
  } catch {
    return padrao;
  }
}
function gravar(chave: string, valor: unknown) {
  AsyncStorage.setItem(`lexia:${chave}`, JSON.stringify(valor)).catch(() => {});
}

export default function App() {
  const [fontesProntas] = useFonts({
    Inter_400Regular, Inter_600SemiBold, Inter_800ExtraBold, SourceSerif4_400Regular,
  });
  const [aba, setAba] = useState<Aba>("inicio");
  const [leiAberta, setLeiAberta] = useState<Lei | null>(null);
  const [indiceAlvo, setIndiceAlvo] = useState<number | undefined>(undefined);
  const [termos, setTermos] = useState<string[]>([]);
  const [salvos, setSalvos] = useState<ItemGuardado[]>([]);
  const [lidos, setLidos] = useState<ItemGuardado[]>([]);
  const [ultima, setUltima] = useState<ItemGuardado | null>(null);
  const [revisados, setRevisados] = useState<Record<string, string[]>>({});
  const hoje = useMemo(() => new Date().toISOString().slice(0, 10), []);

  useEffect(() => {
    (async () => {
      setSalvos(await ler("salvos", []));
      setLidos(await ler("lidos", []));
      setUltima(await ler("ultima", null));
      setRevisados(await ler("revisados", {}));
    })();
  }, []);

  const estaSalvo = useCallback(
    (leiId: string, indice: number) =>
      salvos.some((s) => s.leiId === leiId && s.indice === indice),
    [salvos],
  );
  const alternarSalvo = useCallback((leiId: string, indice: number) => {
    const art = leiPorId(leiId)?.artigos[indice];
    setSalvos((antes) => {
      const novos = antes.some((s) => s.leiId === leiId && s.indice === indice)
        ? antes.filter((s) => !(s.leiId === leiId && s.indice === indice))
        : art
          ? [{ leiId, numero: String(art.numero), indice, em: Date.now() }, ...antes]
          : antes;
      gravar("salvos", novos);
      return novos;
    });
  }, []);
  const registrarLeitura = useCallback((leiId: string, indice: number) => {
    const art = leiPorId(leiId)?.artigos[indice];
    if (!art) return;
    const item = { leiId, numero: String(art.numero), indice, em: Date.now() };
    setUltima(item);
    gravar("ultima", item);
    setLidos((antes) => {
      const novos = [item, ...antes.filter(
        (l) => !(l.leiId === leiId && l.indice === indice),
      )].slice(0, 200);
      gravar("lidos", novos);
      return novos;
    });
  }, []);
  const alternarRevisado = useCallback(
    (chave: string) => {
      setRevisados((antes) => {
        const lista = antes[hoje] ?? [];
        const novos = {
          ...antes,
          [hoje]: lista.includes(chave) ? lista.filter((c) => c !== chave) : [...lista, chave],
        };
        gravar("revisados", novos);
        return novos;
      });
    },
    [hoje],
  );

  const abrirArtigo = useCallback((leiId: string, indice?: number, termosBusca: string[] = []) => {
    const lei = leiPorId(leiId);
    if (!lei) return;
    setLeiAberta(lei);
    setIndiceAlvo(indice);
    setTermos(termosBusca);
  }, []);
  const irPara = useCallback((destino: Aba) => {
    setLeiAberta(null);
    setAba(destino);
  }, []);

  const contextoSpark = useMemo(() => {
    if (leiAberta) {
      const art = indiceAlvo != null ? leiAberta.artigos[indiceAlvo] : leiAberta.artigos[0];
      return {
        rotulo: `${leiAberta.apelido || leiAberta.titulo}${art ? ` · ${art.rotulo || `Art. ${art.numero}`}` : ""}`,
        texto:
          "Aqui a IA vai explicar este artigo em linguagem simples, mostrar onde ele se aplica e citar a fonte oficial — sempre a partir do texto que você está lendo, sem inventar lei.",
      };
    }
    switch (aba) {
      case "estudar":
        return { rotulo: "Estudar", texto: "Aqui a IA vai montar sua fila do dia e corrigir questões ligadas ao artigo, no modo estudo OAB/concurso." };
      case "salvos":
        return { rotulo: "Salvos", texto: "Aqui a IA vai resumir e relacionar os artigos que você salvou." };
      case "leis":
        return { rotulo: "Leis", texto: "Aqui a IA vai ajudar a encontrar a lei certa para a sua situação e pousar no artigo exato." };
      default:
        return { rotulo: "Início", texto: "Aqui a IA vai responder a partir das leis do pacote, citando o artigo exato e a fonte oficial." };
    }
  }, [leiAberta, indiceAlvo, aba]);

  if (!fontesProntas) return <View style={estilos.tela} />;

  return (
    <SafeAreaProvider>
      <SafeAreaView style={estilos.tela} edges={["top"]}>
        <StatusBar style="dark" />
        {leiAberta ? (
          <Leitor
            lei={leiAberta}
            indiceAlvo={indiceAlvo}
            termos={termos}
            estaSalvo={estaSalvo}
            alternarSalvo={alternarSalvo}
            registrarLeitura={registrarLeitura}
            voltar={() => irPara("leis")}
          />
        ) : aba === "inicio" ? (
          <Inicio ultima={ultima} abrirArtigo={abrirArtigo} />
        ) : aba === "leis" ? (
          <Leis abrirArtigo={abrirArtigo} />
        ) : aba === "estudar" ? (
          <Estudar
            salvos={salvos}
            lidos={lidos}
            revisadosHoje={revisados[hoje] ?? []}
            alternarRevisado={alternarRevisado}
            abrirArtigo={abrirArtigo}
            irPara={irPara}
          />
        ) : (
          <Salvos salvos={salvos} alternarSalvo={alternarSalvo} abrirArtigo={abrirArtigo} irPara={irPara} />
        )}
        <Spark rotulo={contextoSpark.rotulo} texto={contextoSpark.texto} />
        <BarraAbas ativa={leiAberta ? "leis" : aba} aoTrocar={irPara} />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const estilos = StyleSheet.create({
  tela: { flex: 1, backgroundColor: cores.fundo },
});
