// Lexia — TypeScript + React Native + Expo (decisão do Andre, 2026-12-31,
// substituindo Flutter). Entrada única App.tsx sem expo-router: navegação
// por abas é estado simples, menos dependência para o MVP.
import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { BackHandler, Platform, Pressable, StyleSheet, Text, View } from "react-native";
import { ClerkProvider, useAuth } from "@clerk/expo";
import * as SecureStore from "expo-secure-store";
import * as WebBrowser from "expo-web-browser";
import { chaveClerk } from "./src/logica/clerk";
import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useFonts } from "expo-font";
import { TelaAnimada } from "./src/componentes/comuns";
import { Entrada } from "./src/componentes/motion";
import { cores } from "./src/tema/tokens";
import { leiPorId, pacote } from "./src/dados/pacote";
import { carregarAtualizacaoSalva, conferirAtualizacao } from "./src/dados/atualizacaoApp";
import type { RegistroAtualizacao } from "./src/logica/atualizacao.ts";
import type { ItemGuardado, Lei } from "./src/dados/tipos";
import {
  abrirLeitor as navAbrirLeitor, abrirPerfil as navAbrirPerfil, abrirPlano as navAbrirPlano,
  abrirSpark as navAbrirSpark, entrarNoApp, fecharItem, navInicial, sairParaLogin, temNaPilha,
  trocarAba, voltar as navVoltar, type Aba, type EstadoNav,
} from "./src/logica/navegacao";
import { fecharFolhaDoTopo } from "./src/componentes/motion";
import { BarraAbas } from "./src/componentes/BarraAbas";
import { Spark, type ContextoSpark } from "./src/componentes/Spark";
import { Inicio } from "./src/telas/Inicio";
import { Leis } from "./src/telas/Leis";
import { Estudar } from "./src/telas/Estudar";
import { Salvos } from "./src/telas/Salvos";
import { Leitor } from "./src/telas/Leitor";
import { Plano } from "./src/telas/Plano";
import { Login } from "./src/telas/Login";
import { Perfil } from "./src/telas/Perfil";
import type { PacoteSync } from "./src/logica/conta";
import { decidirEntrada } from "./src/logica/entrada";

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

// Proteção de inicialização: se algo quebrar ao abrir, o Andre vê uma
// mensagem e um botão para tentar de novo, nunca uma tela branca vazia.
class ProtecaoInicio extends React.Component<
  { children: React.ReactNode },
  { erro: Error | null }
> {
  state = { erro: null as Error | null };
  static getDerivedStateFromError(erro: Error) {
    return { erro };
  }
  render() {
    if (this.state.erro) {
      return (
        <View style={estilos.erroTela}>
          <Text style={estilos.erroTitulo}>A Lexia tropeçou ao abrir</Text>
          <Text style={estilos.erroTexto}>
            Algo falhou na inicialização. Toque para tentar de novo; se
            continuar, mande um print desta tela.
          </Text>
          <Text style={estilos.erroDetalhe}>{String(this.state.erro.message || this.state.erro)}</Text>
          <Pressable style={estilos.erroBotao} onPress={() => this.setState({ erro: null })}>
            <Text style={estilos.erroBotaoTexto}>Tentar de novo</Text>
          </Pressable>
        </View>
      );
    }
    return this.props.children;
  }
}

// Fecha a volta do login OAuth (Google) no navegador do aparelho.
WebBrowser.maybeCompleteAuthSession();

// Sessão do Clerk persistida: cofre do aparelho no nativo; na prova
// web, o próprio Clerk guarda no navegador.
const cacheToken = Platform.OS === "web" ? undefined : {
  getToken: (chave: string) => SecureStore.getItemAsync(chave).catch(() => null),
  saveToken: (chave: string, valor: string) =>
    SecureStore.setItemAsync(chave, valor).catch(() => {}),
};

export default function App() {
  const chave = chaveClerk();
  // Sem chave do Clerk, fica o login honesto: login é obrigatório
  // (Andre, 2027-01-01), sem entrada sem sessão.
  return chave ? (
    <ClerkProvider publishableKey={chave} tokenCache={cacheToken}>
      <ProtecaoInicio>
        <ComSessaoClerk />
      </ProtecaoInicio>
    </ClerkProvider>
  ) : (
    <ProtecaoInicio>
      <LexiaApp sessao={null} />
    </ProtecaoInicio>
  );
}

function ComSessaoClerk() {
  const { isLoaded, isSignedIn } = useAuth();
  return <LexiaApp sessao={{ carregada: isLoaded, logado: !!isSignedIn }} />;
}

function LexiaApp({ sessao }: {
  sessao: { carregada: boolean; logado: boolean } | null;
}) {
  // Fonte nunca segura a tela: se falhar ou demorar mais de 2,5s, a
  // interface abre com a fonte do sistema (o Android faz esse fallback
  // sozinho quando a família nomeada ainda não carregou). Antes, o erro
  // do useFonts era ignorado e `fontesProntas` ficava falso para sempre,
  // deixando o app numa tela branca vazia no aparelho.
  // Só os 5 pesos usados, importados direto: importar o pacote inteiro
  // embutia 25 fontes no APK (medido na 0.1.1).
  const [fontesProntas, erroFonte] = useFonts({
    Inter_400Regular: require("@expo-google-fonts/inter/Inter_400Regular.ttf"),
    Inter_600SemiBold: require("@expo-google-fonts/inter/Inter_600SemiBold.ttf"),
    Inter_700Bold: require("@expo-google-fonts/inter/Inter_700Bold.ttf"),
    Inter_800ExtraBold: require("@expo-google-fonts/inter/Inter_800ExtraBold.ttf"),
    SourceSerif4_400Regular: require("@expo-google-fonts/source-serif-4/SourceSerif4_400Regular.ttf"),
  });
  const [tempoEsgotado, setTempoEsgotado] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setTempoEsgotado(true), 2500);
    return () => clearTimeout(t);
  }, []);
  const podeRenderizar = fontesProntas || !!erroFonte || tempoEsgotado;
  // Pilha explícita (0.5.0): aba, leitor/plano/login-folha/spark são
  // itens de uma pilha pura testável (logica/navegacao.ts), não
  // booleanos soltos — era por isso que o voltar saía do app.
  const [nav, setNav] = useState<EstadoNav>(navInicial);
  const navRef = useRef(nav);
  navRef.current = nav;
  const aba = nav.aba;
  const itemLeitor = nav.pilha.find((i) => i.tipo === "leitor");
  const leiAberta: Lei | null = itemLeitor?.tipo === "leitor" ? leiPorId(itemLeitor.leiId) ?? null : null;
  const [indiceAlvo, setIndiceAlvo] = useState<number | undefined>(undefined);
  const [termos, setTermos] = useState<string[]>([]);
  const [salvos, setSalvos] = useState<ItemGuardado[]>([]);
  const [lidos, setLidos] = useState<ItemGuardado[]>([]);
  const [ultima, setUltima] = useState<ItemGuardado | null>(null);
  const [revisados, setRevisados] = useState<Record<string, string[]>>({});
  const planoAberto = temNaPilha(nav, "plano");
  const perfilAberto = temNaPilha(nav, "perfil");
  const [esperaSessaoEsgotada, setEsperaSessaoEsgotada] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setEsperaSessaoEsgotada(true), 2500);
    return () => clearTimeout(t);
  }, []);
  const telaEntrada = decidirEntrada({
    clerkLigado: sessao !== null,
    sessaoCarregada: sessao?.carregada ?? false,
    logado: sessao?.logado ?? false,
    esperaEsgotada: esperaSessaoEsgotada,
  });
  const mostrarLogin = telaEntrada === "login";
  const sparkAberto = temNaPilha(nav, "spark");
  // Raiz da pilha acompanha a decisão de entrada: login de entrada é
  // raiz (voltar sai, nativo); dentro do app, a raiz é o Início.
  useEffect(() => {
    if (telaEntrada === "app") setNav((n) => (n.raiz === "app" ? n : entrarNoApp(n)));
    // Sair/excluir: sessão cai, pilha zera e o login vira raiz —
    // voltar nativo ali sai do app, não reentra sem conta.
    if (telaEntrada === "login") setNav((n) => (n.raiz === "login" && n.pilha.length === 0 ? n : sairParaLogin(n)));
  }, [telaEntrada]);
  // Voltar do Android (botão e gesto do sistema): folha interna do
  // topo > spark/tela empilhada > aba anterior/Início > sair na raiz
  // (retorna false, sem confirmação inventada). Predictive back com
  // animação exige SDK novo; aqui o gesto fecha na ordem certa.
  useEffect(() => {
    const sub = BackHandler.addEventListener("hardwareBackPress", () => {
      if (fecharFolhaDoTopo()) return true;
      const r = navVoltar(navRef.current);
      if (r.consumiu) setNav(r.estado);
      return r.consumiu;
    });
    return () => sub.remove();
  }, []);
  const [sparkRotulo, setSparkRotulo] = useState<string | null>(null);
  const [registroAtualizacao, setRegistroAtualizacao] = useState<RegistroAtualizacao | null>(null);
  const [, setPacoteVersao] = useState(pacote.manifest.versao);
  const hoje = useMemo(() => new Date().toISOString().slice(0, 10), []);

  useEffect(() => {
    (async () => {
      setSalvos(await ler("salvos", []));
      setLidos(await ler("lidos", []));
      setUltima(await ler("ultima", null));
      setRevisados(await ler("revisados", {}));
      // Atualização do pacote: aplica a já baixada e confere o remoto
      // sem bloquear a abertura. Sem rede/erro, segue offline com o
      // pacote atual, sem tela de erro (0.2.1).
      const salva = await carregarAtualizacaoSalva();
      if (salva) {
        setRegistroAtualizacao(salva);
        setPacoteVersao(pacote.manifest.versao);
      }
      try {
        const nova = await conferirAtualizacao();
        if (nova) {
          setRegistroAtualizacao(nova);
          setPacoteVersao(pacote.manifest.versao);
        }
      } catch {
        // offline ou pacote remoto inválido: pacote atual continua valendo
      }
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
    setIndiceAlvo(indice);
    setTermos(termosBusca);
    setNav((n) => navAbrirLeitor(n, leiId, indice));
  }, []);
  // Continuidade espacial: a tela nova entra do lado da aba de destino
  // em relação à atual; detalhe (leitor/plano) avança em profundidade.
  const ORDEM: Aba[] = ["inicio", "leis", "estudar", "salvos"];
  const [direcao, setDirecao] = useState<-1 | 0 | 1>(0);
  const abaRef = useRef<Aba>("inicio");
  useEffect(() => { abaRef.current = aba; }, [aba]);
  const irPara = useCallback((destino: Aba) => {
    const de = ORDEM.indexOf(abaRef.current);
    const para = ORDEM.indexOf(destino);
    setDirecao(para === de ? 0 : para > de ? 1 : -1);
    abaRef.current = destino;
    setNav((n) => trocarAba(n, destino));
  }, []);
  const abrirPlano = useCallback(() => setNav((n) => navAbrirPlano(n)), []);
  const abrirPerfil = useCallback(() => setNav((n) => navAbrirPerfil(n)), []);
  const voltarUma = useCallback(() => {
    const r = navVoltar(navRef.current);
    if (r.consumiu) setNav(r.estado);
  }, []);
  const pacoteAtual = useCallback(async (): Promise<PacoteSync> => {
    const [hist, cart, perfil] = await AsyncStorage.multiGet([
      "lexia:estudo-historico", "lexia:estudo-cartoes", "lexia:perfil",
    ]);
    return {
      schema: 1, perfil: perfil[1] ?? "", exportadoEm: new Date().toISOString(),
      salvos, lidos, revisados,
      historico: hist[1] ? JSON.parse(hist[1]) : [],
      cartoes: cart[1] ? JSON.parse(cart[1]) : [],
    };
  }, [salvos, lidos, revisados]);
  const aplicarSync = useCallback((m: PacoteSync) => {
    setSalvos(m.salvos); gravar("salvos", m.salvos);
    setLidos(m.lidos); gravar("lidos", m.lidos);
    setRevisados(m.revisados); gravar("revisados", m.revisados);
    gravar("estudo-historico", m.historico);
    gravar("estudo-cartoes", m.cartoes);
    if (m.perfil) AsyncStorage.setItem("lexia:perfil", m.perfil).catch(() => {});
  }, []);
  const perguntarIA = useCallback((rotulo: string) => {
    setSparkRotulo(rotulo);
    setNav((n) => navAbrirSpark(n));
  }, []);

  const revisoesPendentes = useMemo(() => {
    const vistos = new Set<string>();
    return [...salvos, ...lidos].filter((item) => {
      const chave = `${item.leiId}:${item.indice}`;
      if (vistos.has(chave) || (revisados[hoje] ?? []).includes(chave)) return false;
      vistos.add(chave);
      return true;
    }).length;
  }, [salvos, lidos, revisados, hoje]);

  const contextoSpark = useMemo<ContextoSpark>(() => {
    if (sparkRotulo) {
      return {
        rotulo: sparkRotulo,
        detalhe: "A IA explica este artigo em linguagem simples, mostra onde ele se aplica e cita a fonte oficial.",
        sugestoes: ["Explica em linguagem simples", "Onde isso se aplica?", "Isso cai em prova?"],
      };
    }
    if (perfilAberto) {
      return {
        rotulo: "Perfil",
        detalhe: "Sua conta, sua biblioteca neste aparelho e o plano, num lugar só.",
        sugestoes: ["O que sincroniza com a conta?", "Como funciona o Plus?"],
      };
    }
    if (planoAberto) {
      return {
        rotulo: "Plano Plus",
        detalhe: "O Plus ainda não está à venda; nada é cobrado e a lei segue completa no grátis.",
        sugestoes: ["O que o Plus acrescenta?", "Como vai funcionar a compra do Plus?"],
      };
    }
    if (leiAberta) {
      const art = indiceAlvo != null ? leiAberta.artigos[indiceAlvo] : leiAberta.artigos[0];
      return {
        rotulo: `${leiAberta.apelido || leiAberta.titulo}${art ? ` · ${art.rotulo || `Art. ${art.numero}`}` : ""}`,
        leiId: leiAberta.id,
        indice: indiceAlvo ?? 0,
        detalhe: "A IA responde a partir do texto que você está lendo, com fonte clicável — sem inventar lei.",
        sugestoes: ["Explica em linguagem simples", "Me dá um exemplo", "Isso cai em prova?"],
      };
    }
    switch (aba) {
      case "estudar":
        return { rotulo: "Estudar · OAB 1ª fase", detalhe: "A IA monta sua fila do dia, corrige questões ligadas ao artigo e vira tutor do erro.", sugestoes: ["O que reviso hoje?", "Onde estou fraco?"] };
      case "salvos":
        return { rotulo: "Salvos", detalhe: "A IA resume e relaciona os artigos que você salvou, sempre com a fonte.", sugestoes: ["Resume meus salvos", "O que cai em prova daqui?"] };
      case "leis":
        return { rotulo: "Leis", detalhe: "A IA ajuda a encontrar a lei certa para a sua situação e pousa no artigo exato.", sugestoes: ["Qual lei vale para cobrança indevida?", "Onde fala de arrependimento?"] };
      default:
        return { rotulo: "Início", detalhe: "A IA responde a partir das leis do pacote, citando o artigo exato e a fonte oficial.", sugestoes: ["Comprei online, posso devolver?", "Cobrança indevida devolve em dobro?"] };
    }
  }, [sparkRotulo, perfilAberto, planoAberto, leiAberta, indiceAlvo, aba]);

  if (!podeRenderizar) {
    return (
      <View style={estilos.carregando}>
        <Text style={estilos.carregandoTexto}>Lexia</Text>
      </View>
    );
  }

  if (telaEntrada === "carregando") {
    return (
      <View style={estilos.abertura} accessibilityLiveRegion="polite">
        <Entrada variante="escala">
          <Text style={estilos.aberturaParagrafo}>§</Text>
          <Text style={estilos.aberturaMarca}>
            Lex<Text style={estilos.aberturaMarcaIa}>ia</Text>
          </Text>
        </Entrada>
      </View>
    );
  }

  return (
    <SafeAreaProvider>
      <SafeAreaView style={estilos.tela} edges={["top"]}>
        <StatusBar style="dark" />
        <TelaAnimada chave={mostrarLogin ? "login" : planoAberto ? "plano" : perfilAberto ? "perfil" : leiAberta ? `lei-${leiAberta.id}` : aba} direcao={direcao} profundidade={!!leiAberta || planoAberto || perfilAberto || mostrarLogin}>
        {mostrarLogin ? (
          <Login
            aoEntrar={() => setNav((n) => entrarNoApp(n))}
            pacoteAtual={pacoteAtual}
            aplicarSync={aplicarSync}
          />
        ) : planoAberto ? (
          <Plano voltar={voltarUma} />
        ) : perfilAberto ? (
          <Perfil
            voltar={voltarUma}
            salvos={salvos}
            lidos={lidos}
            revisados={revisados}
            revisoesPendentes={revisoesPendentes}
            aplicarSync={aplicarSync}
            abrirPlano={abrirPlano}
            irPara={irPara}
            aoSair={() => setNav((n) => sairParaLogin(n))}
          />
        ) : leiAberta ? (
          <Leitor
            lei={leiAberta}
            indiceAlvo={indiceAlvo}
            termos={termos}
            estaSalvo={estaSalvo}
            alternarSalvo={alternarSalvo}
            registrarLeitura={registrarLeitura}
            voltar={voltarUma}
            aoPerguntarIA={perguntarIA}
          />
        ) : aba === "inicio" ? (
          <Inicio
            ultima={ultima}
            salvos={salvos}
            revisoesPendentes={revisoesPendentes}
            abrirArtigo={abrirArtigo}
            irPara={irPara}
            abrirPerfil={abrirPerfil}
            logado={!!sessao?.logado}
            registroAtualizacao={registroAtualizacao}
          />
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
            abrirPlano={abrirPlano}
          />
        ) : (
          <Salvos salvos={salvos} alternarSalvo={alternarSalvo} abrirArtigo={abrirArtigo} irPara={irPara} />
        )}
        </TelaAnimada>
        {!mostrarLogin && (<Spark
          contexto={contextoSpark}
          aberta={sparkAberto}
          aoAbrir={() => {
            setSparkRotulo(null);
            setNav((n) => navAbrirSpark(n));
          }}
          aoFechar={() => setNav((n) => fecharItem(n, "spark"))}
          sobreOverlay={!!leiAberta || planoAberto || perfilAberto}
          abrirArtigo={abrirArtigo}
        />)}
        {!leiAberta && !planoAberto && !perfilAberto && !mostrarLogin && (
          <BarraAbas ativa={aba} aoTrocar={irPara} revisoesPendentes={revisoesPendentes} />
        )}
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const estilos = StyleSheet.create({
  tela: { flex: 1, backgroundColor: cores.fundo },
  carregando: {
    flex: 1, backgroundColor: cores.fundo,
    alignItems: "center", justifyContent: "center",
  },
  carregandoTexto: { fontSize: 28, fontWeight: "800", color: cores.tinta },
  abertura: {
    flex: 1, backgroundColor: cores.marinhoFundo,
    alignItems: "center", justifyContent: "center",
  },
  aberturaParagrafo: {
    fontFamily: "SourceSerif4_400Regular", fontSize: 118, lineHeight: 124,
    color: "#f7f2e6",
  },
  aberturaMarca: {
    fontSize: 30, fontWeight: "800", letterSpacing: -0.8, color: "#f7f2e6",
    marginTop: -12,
  },
  aberturaMarcaIa: { color: cores.marca },
  erroTela: {
    flex: 1, backgroundColor: cores.fundo, padding: 28,
    alignItems: "flex-start", justifyContent: "center",
  },
  erroTitulo: { fontSize: 24, fontWeight: "800", color: cores.tinta },
  erroTexto: { fontSize: 16, lineHeight: 23, color: cores.tinta2, marginTop: 12 },
  erroDetalhe: { fontSize: 13, lineHeight: 18, color: cores.tinta3, marginTop: 16 },
  erroBotao: {
    marginTop: 24, backgroundColor: cores.tinta, borderRadius: 999,
    paddingHorizontal: 22, paddingVertical: 12,
  },
  erroBotaoTexto: { color: "#fff", fontSize: 16, fontWeight: "600" },
});
