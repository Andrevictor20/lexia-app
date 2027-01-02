// Provedor do tema claro/escuro: segue o sistema por padrão, a
// escolha no Perfil (Sistema/Claro/Escuro) fica guardada no aparelho
// e vale na próxima abertura. Componente consome useTema() para
// cores soltas e useTemaEstilos(criarEstilos) para a folha de
// estilos — a folha é função da paleta, então trocar o tema
// redesenha tudo sem remontar a tela (rolagem/estado ficam).
import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { useColorScheme } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import type { Paleta } from "./tokens";
import {
  CHAVE_TEMA, ESCOLHA_PADRAO, paletaDoEsquema, resolverEsquema,
  validarEscolha, type EscolhaTema, type EsquemaTema,
} from "./tema";

interface Tema {
  escolha: EscolhaTema;
  esquema: EsquemaTema;
  cores: Paleta;
  definirEscolha: (e: EscolhaTema) => void;
}

const ContextoTema = createContext<Tema | null>(null);

export function ProvedorTema({ children }: { children: React.ReactNode }) {
  const sistema = useColorScheme();
  const [escolha, setEscolha] = useState<EscolhaTema>(ESCOLHA_PADRAO);
  // Escolha guardada entra assim que lê do aparelho. Não segura a
  // primeira tela: a abertura cobre esse instante e a caixa de
  // login não espera o tema (medição de login rápido, 2027-01-01).
  useEffect(() => {
    AsyncStorage.getItem(CHAVE_TEMA)
      .then((v) => setEscolha(validarEscolha(v)))
      .catch(() => {});
  }, []);
  const definirEscolha = useCallback((e: EscolhaTema) => {
    setEscolha(e);
    AsyncStorage.setItem(CHAVE_TEMA, e).catch(() => {});
  }, []);
  const esquema = resolverEsquema(escolha, sistema);
  const valor = useMemo<Tema>(
    () => ({ escolha, esquema, cores: paletaDoEsquema(esquema), definirEscolha }),
    [escolha, esquema, definirEscolha],
  );
  return <ContextoTema.Provider value={valor}>{children}</ContextoTema.Provider>;
}

export function useTema(): Tema {
  const tema = useContext(ContextoTema);
  if (!tema) throw new Error("useTema fora do ProvedorTema");
  return tema;
}

// Folha de estilos como função da paleta, memorizada por tema:
// `const { cores, estilos } = useTemaEstilos(criarEstilos);`
export function useTemaEstilos<E>(criar: (cores: Paleta) => E): Tema & { estilos: E } {
  const tema = useTema();
  const estilos = useMemo(() => criar(tema.cores), [criar, tema.cores]);
  return { ...tema, estilos };
}
