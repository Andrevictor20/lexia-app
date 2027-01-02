// Lexia — TypeScript + React Native + Expo (decisão do Andre, 2026-12-31,
// substituindo Flutter). Entrada única App.tsx sem expo-router: navegação
// por abas é estado simples, menos dependência para o MVP.
import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Animated, BackHandler, Platform, StyleSheet, Text, View } from "react-native";
import { ClerkProvider, useAuth } from "@clerk/expo";
import * as SecureStore from "expo-secure-store";
import * as WebBrowser from "expo-web-browser";
import { chaveClerk } from "./src/logica/clerk";
import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useFonts } from "expo-font";
import { TelaAnimada } from "./src/componentes/comuns";
import { Toque, animarMola, molas, useMovimentoReduzido } from "./src/componentes/motion";
import { Abertura } from "./src/componentes/Abertura";
import { EntradaPosLogin } from "./src/componentes/EntradaPosLogin";
import type { Paleta } from "./src/tema/tokens";
import { ProvedorTema, useTemaEstilos } from "./src/tema/Tema";
import { carregarPacoteLocal, leiPorId, leisLista, pacote } from "./src/dados/pacote";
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
import { metaLei } from "./src/componentes/comuns";
import {
  contextoEstudar, contextoInicio, contextoLeis, contextoLeitor,
  contextoPerfil, contextoPlano, contextoSalvos,
} from "./src/logica/contexto-tela";
import {
  ASSUNTOS, CONFIG_PADRAO, OBJETIVOS, validarConfig, type ConfigEstudo,
} from "./src/logica/adaptativo";
import { Inicio } from "./src/telas/Inicio";
import { Leis } from "./src/telas/Leis";
import { Estudar } from "./src/telas/Estudar";
import { Salvos } from "./src/telas/Salvos";
import { Leitor } from "./src/telas/Leitor";
import { Plano } from "./src/telas/Plano";
import { Login } from "./src/telas/Login";
import { Perfil } from "./src/telas/Perfil";
import type { PacoteSync } from "./src/logica/conta";
import {
  CHAVE_LOGIN_EM_ANDAMENTO, decidirEntrada, decidirTransicao,
  type TelaEntrada,
} from "./src/logica/entrada";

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
        <TelaErroInicio
          erro={this.state.erro}
          aoTentar={() => this.setState({ erro: null })}
        />
      );
    }
    return this.props.children;
  }
}

// Tela do erro de abertura já no tema vigente (claro/escuro).
function TelaErroInicio({ erro, aoTentar }: { erro: Error; aoTentar: () => void }) {
  const { estilos } = useTemaEstilos(criarEstilos);
  return (
    <View style={estilos.erroTela}>
      <Text style={estilos.erroTitulo}>A Lexia tropeçou ao abrir</Text>
      <Text style={estilos.erroTexto}>
        Algo falhou na inicialização. Toque para tentar de novo; se
        continuar, mande um print desta tela.
      </Text>
      <Text style={estilos.erroDetalhe}>{String(erro.message || erro)}</Text>
      <Toque escala={0.97} style={estilos.erroBotao} onPress={aoTentar}>
        <Text style={estilos.erroBotaoTexto}>Tentar de novo</Text>
      </Toque>
    </View>
  );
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
  // Tema na raiz: segue o sistema por padrão, escolha do Perfil
  // guardada no aparelho vale desde a abertura/login.
  return (
    <ProvedorTema>
      {chave ? (
        <ClerkProvider publishableKey={chave} tokenCache={cacheToken}>
          <ProtecaoInicio>
            <ComSessaoClerk />
          </ProtecaoInicio>
        </ClerkProvider>
      ) : (
        <ProtecaoInicio>
          <LexiaApp sessao={null} />
        </ProtecaoInicio>
      )}
    </ProvedorTema>
  );
}

function ComSessaoClerk() {
  const { isLoaded, isSignedIn } = useAuth();
  return <LexiaApp sessao={{ carregada: isLoaded, logado: !!isSignedIn }} />;
}

function LexiaApp({ sessao }: {
  sessao: { carregada: boolean; logado: boolean } | null;
}) {
  const { cores, estilos, esquema } = useTemaEstilos(criarEstilos);
  // Fonte nunca segura a tela: se falhar ou demorar mais de 2,5s, a
  // interface abre com a fonte do sistema (o Android faz esse fallback
  // sozinho quando a família nomeada ainda não carregou). Antes, o erro
  // do useFonts era ignorado e `fontesProntas` ficava falso para sempre,
  // deixando o app numa tela branca vazia no aparelho.
  // Só os 5 pesos usados, importados direto: importar o pacote inteiro
  // embutia 25 fontes no APK (medido na 0.1.1).
  // Medição 2027-01-01 (cobrança do Andre: caixa Google/e-mail
  // demorava): a fonte NÃO segura mais o primeiro quadro. Antes,
  // podeRenderizar esperava fonte/erro/timeout de 2,5s com tela
  // marinho vazia; agora a interface abre já com fallback do
  // sistema e a Inter troca quando chega, sem salto de layout
  // relevante (mesmas métricas de linha nos tokens).
  useFonts({
    Inter_400Regular: require("@expo-google-fonts/inter/Inter_400Regular.ttf"),
    Inter_600SemiBold: require("@expo-google-fonts/inter/Inter_600SemiBold.ttf"),
    Inter_700Bold: require("@expo-google-fonts/inter/Inter_700Bold.ttf"),
    Inter_800ExtraBold: require("@expo-google-fonts/inter/Inter_800ExtraBold.ttf"),
    SourceSerif4_400Regular: require("@expo-google-fonts/source-serif-4/SourceSerif4_400Regular.ttf"),
  });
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
  // Marca "login em andamento" (retorno do Google): lida cedo porque
  // decide a primeira tela — entrada visual segurando, sem abertura
  // repetida nem flash de login. null = ainda lendo no aparelho.
  const [loginEmAndamento, setLoginEmAndamento] = useState<boolean | null>(null);
  useEffect(() => {
    AsyncStorage.getItem(`lexia:${CHAVE_LOGIN_EM_ANDAMENTO}`)
      .then((v) => setLoginEmAndamento(!!v))
      .catch(() => setLoginEmAndamento(false));
  }, []);
  useEffect(() => {
    // Trava de segurança: se a sessão nunca confirmar, a marca cai
    // em 10s e o login aparece, em vez de segurar a entrada para sempre.
    if (loginEmAndamento !== true) return;
    const t = setTimeout(() => {
      setLoginEmAndamento(false);
      AsyncStorage.removeItem(`lexia:${CHAVE_LOGIN_EM_ANDAMENTO}`).catch(() => {});
    }, 10000);
    return () => clearTimeout(t);
  }, [loginEmAndamento]);
  const [esperaSessaoEsgotada, setEsperaSessaoEsgotada] = useState(false);
  useEffect(() => {
    // 1,2s: alinhado à abertura mínima. Antes eram 2,5s de tela
    // marinho vazia atrás da abertura antes de o login sequer
    // montar (medido: login só aos 4,6s, caixa aos 10,9s).
    const t = setTimeout(() => setEsperaSessaoEsgotada(true), 1200);
    return () => clearTimeout(t);
  }, []);
  const telaEntrada = decidirEntrada({
    clerkLigado: sessao !== null,
    sessaoCarregada: sessao?.carregada ?? false,
    logado: sessao?.logado ?? false,
    esperaEsgotada: esperaSessaoEsgotada,
    loginEmAndamento: loginEmAndamento === true,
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
  // Contexto por tela do spark (2027-01-02): estado real de cada
  // tela, reportado por ela ou já presente aqui (salvos/perfil).
  const [sparkArtigo, setSparkArtigo] = useState<{ leiId: string; indice: number } | null>(null);
  const [artigoVisivel, setArtigoVisivel] = useState<{ leiId: string; indice: number } | null>(null);
  const [situacaoInicio, setSituacaoInicio] = useState("");
  const [areaLeis, setAreaLeis] = useState("Todas");
  const [configEstudo, setConfigEstudo] = useState<ConfigEstudo>(CONFIG_PADRAO);
  const [registroAtualizacao, setRegistroAtualizacao] = useState<RegistroAtualizacao | null>(null);
  const [pacoteVersao, setPacoteVersao] = useState(pacote.manifest.versao);
  const hoje = useMemo(() => new Date().toISOString().slice(0, 10), []);

  useEffect(() => {
    (async () => {
      setSalvos(await ler("salvos", []));
      setLidos(await ler("lidos", []));
      setUltima(await ler("ultima", null));
      setRevisados(await ler("revisados", {}));
      // Pacote de leis (7,8 MB) fora do primeiro quadro: a caixa
      // de login já montou; carrega agora e redesenha com as leis.
      if (carregarPacoteLocal()) setPacoteVersao(pacote.manifest.versao);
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
  const [abaAnterior, setAbaAnterior] = useState<Aba | null>(null);
  const irPara = useCallback((destino: Aba) => {
    const de = ORDEM.indexOf(abaRef.current);
    const para = ORDEM.indexOf(destino);
    setDirecao(para === de ? 0 : para > de ? 1 : -1);
    if (destino !== abaRef.current) setAbaAnterior(abaRef.current);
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
  const perguntarIA = useCallback((leiId: string, indice: number) => {
    setSparkArtigo({ leiId, indice });
    setNav((n) => navAbrirSpark(n));
  }, []);
  const aoMudarArtigoVisivel = useCallback((leiId: string, indice: number) => {
    setArtigoVisivel((antes) =>
      antes?.leiId === leiId && antes?.indice === indice ? antes : { leiId, indice });
  }, []);
  // Objetivo/assuntos do Estudar vivem na config salva pela própria
  // tela a cada mudança; relê ao abrir o spark/aba para o contexto
  // nunca ficar com a config de ontem.
  useEffect(() => {
    if (!sparkAberto && aba !== "estudar") return;
    AsyncStorage.getItem("lexia:estudo-config").then((v) => {
      if (v) { try { setConfigEstudo(validarConfig(JSON.parse(v))); } catch {} }
    }).catch(() => {});
  }, [sparkAberto, aba]);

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
    // Artigo do botão "Perguntar à IA" ou artigo visível no leitor:
    // referente exato, nunca só o rótulo.
    const artigoSpark = sparkArtigo
      ?? (leiAberta && artigoVisivel?.leiId === leiAberta.id ? artigoVisivel : null)
      ?? (leiAberta ? { leiId: leiAberta.id, indice: indiceAlvo ?? 0 } : null);
    if (artigoSpark && (sparkArtigo || leiAberta)) {
      const lei = leiPorId(artigoSpark.leiId);
      const art = lei?.artigos[artigoSpark.indice];
      if (lei && art) {
        return {
          ...contextoLeitor({
            leiId: lei.id, indice: artigoSpark.indice,
            apelido: lei.apelido || lei.titulo,
            rotuloArtigo: art.rotulo || `Art. ${art.numero}`,
          }),
          sugestoes: ["Explica isso", "E o prazo?", "Isso cai em prova?"],
        };
      }
    }
    if (perfilAberto) {
      return {
        ...contextoPerfil({
          contaLogada: !!sessao?.logado,
          salvos: salvos.length, lidos: lidos.length, revisoesPendentes,
        }),
        sugestoes: ["O que reviso?", "Explica isso", "A polícia pode entrar na minha casa sem mandado?"],
      };
    }
    if (planoAberto) {
      return {
        ...contextoPlano(),
        sugestoes: ["Qual é a idade mínima para a mulher se aposentar por idade?", "Como fica a guarda compartilhada dos filhos?"],
      };
    }
    switch (aba) {
      case "estudar": {
        const objetivo = OBJETIVOS.find((o) => o.id === configEstudo.objetivo);
        return {
          ...contextoEstudar({
            objetivoRotulo: objetivo?.rotulo ?? configEstudo.objetivo,
            assuntosRotulos: [
              ...configEstudo.assuntos.map(
                (id) => ASSUNTOS.find((a) => a.id === id)?.rotulo ?? id),
              ...configEstudo.assuntosProprios,
            ],
            assuntosIds: configEstudo.assuntos,
          }),
          sugestoes: ["O que reviso?", "Explica isso", "Qual é o prazo para cobrar uma dívida de contrato?"],
        };
      }
      case "salvos":
        return {
          ...contextoSalvos(salvos.map((s) => ({ leiId: s.leiId, indice: s.indice }))),
          sugestoes: ["O que reviso?", "E o prazo?", "Dirigi sem cinto de segurança. Qual é a infração?"],
        };
      case "leis":
        return {
          ...contextoLeis({
            area: areaLeis,
            leisDaArea: leisLista
              .filter((l) => areaLeis === "Todas" || metaLei(l).area === areaLeis)
              .map((l) => ({ id: l.id, apelido: l.apelido || l.titulo })),
          }),
          sugestoes: ["Explica isso", "E o prazo?", "Quem pode criar um imposto novo no Brasil?"],
        };
      default:
        return {
          ...contextoInicio(situacaoInicio),
          sugestoes: ["Explica isso", "E o prazo?", "Meu vizinho me ameaçou de morte. Isso é crime?"],
        };
    }
  }, [sparkArtigo, artigoVisivel, leiAberta, indiceAlvo, perfilAberto, planoAberto,
      aba, configEstudo, salvos, lidos, revisoesPendentes, sessao?.logado,
      areaLeis, situacaoInicio, pacoteVersao]);

  // Abertura criativa (0.7.1): § + Lexia + marca-texto + ponto
  // dourado sobre a tela já montada atrás; sai com continuidade
  // espacial quando a sessão resolve e a sequência mínima termina,
  // ou na hora em que a pessoa toca (pulável, não atrasa o uso).
  const [abertura, setAbertura] = useState<"mostrando" | "saindo" | "fora">("mostrando");
  const [aberturaMinima, setAberturaMinima] = useState(false);
  const [pulouAbertura, setPulouAbertura] = useState(false);
  // Entrada pós-login (Andre, 2027-01-02): depois de entrar, a
  // abertura não repete — transição só visual, sem texto, com
  // continuidade para o Início. Login pelo Google pode reiniciar
  // o app: a marca guardada faz o retorno cair nela.
  const [boasVindas, setBoasVindas] = useState(false);
  const telaAnteriorRef = useRef<TelaEntrada | null>(null);
  useEffect(() => {
    if (loginEmAndamento === null) return;
    const anterior = telaAnteriorRef.current;
    if (anterior === telaEntrada) return;
    telaAnteriorRef.current = telaEntrada;
    const transicao = decidirTransicao({
      anterior, atual: telaEntrada, loginEmAndamento,
    });
    if (transicao === "boas-vindas") {
      setAbertura("fora");
      setBoasVindas(true);
      setLoginEmAndamento(false);
      AsyncStorage.removeItem(`lexia:${CHAVE_LOGIN_EM_ANDAMENTO}`).catch(() => {});
    }
  }, [telaEntrada, loginEmAndamento]);
  useEffect(() => {
    const t = setTimeout(() => setAberturaMinima(true), 950);
    return () => clearTimeout(t);
  }, []);
  useEffect(() => {
    if (abertura === "mostrando" && telaEntrada !== "carregando" && (aberturaMinima || pulouAbertura)) {
      setAbertura("saindo");
    }
  }, [abertura, telaEntrada, aberturaMinima, pulouAbertura]);

  const overlayAberto = planoAberto || perfilAberto || !!leiAberta;
  // Retorno do Google com app reiniciado: enquanto a sessão confirma,
  // quem cobre a tela é a entrada visual (segurando), nunca a
  // abertura marinho de novo.
  const retornoGoogle = loginEmAndamento === true && telaEntrada === "carregando";
  return (
    <SafeAreaProvider>
      <SafeAreaView style={estilos.tela} edges={["top"]}>
        <StatusBar
          style={
            (abertura !== "fora" && loginEmAndamento === false) || esquema === "escuro"
              ? "light"
              : "dark"
          }
        />
        {telaEntrada !== "app" ? (
          // Login monta desde o primeiro quadro, atrás da abertura
          // opaca enquanto a sessão confirma: a caixa Google/e-mail
          // já está lá (conectando) quando a abertura sai, sem
          // remontar nem piscar para quem já está logado (a abertura
          // cobre até a sessão resolver ou a espera de 1,2s acabar).

          <TelaAnimada chave="login" profundidade>
            <Login
              aoEntrar={() => setNav((n) => entrarNoApp(n))}
              pacoteAtual={pacoteAtual}
              aplicarSync={aplicarSync}
            />
          </TelaAnimada>
        ) : (
          <View style={{ flex: 1 }}>
            {/* As 4 abas ficam MONTADAS (0.7.1, cobrança do Andre:
                trocar de página parecia reiniciar o app). A causa era
                renderizar só a aba ativa: cada troca desmontava a
                anterior e remontava a nova do zero, repetindo toda a
                cascata de Entrada e perdendo rolagem/estado. Agora a
                aba nova desliza sobre a anterior (continuidade
                espacial), estado e rolagem preservados, Entrada só
                na primeira montagem. */}
            <AbaMontada ativa={aba === "inicio"} anterior={abaAnterior === "inicio"} direcao={direcao}>
              <Inicio
                ultima={ultima}
                salvos={salvos}
                revisoesPendentes={revisoesPendentes}
                abrirArtigo={abrirArtigo}
                irPara={irPara}
                abrirPerfil={abrirPerfil}
                logado={!!sessao?.logado}
                registroAtualizacao={registroAtualizacao}
                aoMudarSituacao={setSituacaoInicio}
              />
            </AbaMontada>
            <AbaMontada ativa={aba === "leis"} anterior={abaAnterior === "leis"} direcao={direcao}>
              <Leis abrirArtigo={abrirArtigo} aoMudarArea={setAreaLeis} />
            </AbaMontada>
            <AbaMontada ativa={aba === "estudar"} anterior={abaAnterior === "estudar"} direcao={direcao}>
              <Estudar
                salvos={salvos}
                lidos={lidos}
                revisadosHoje={revisados[hoje] ?? []}
                alternarRevisado={alternarRevisado}
                abrirArtigo={abrirArtigo}
                irPara={irPara}
                abrirPlano={abrirPlano}
              />
            </AbaMontada>
            <AbaMontada ativa={aba === "salvos"} anterior={abaAnterior === "salvos"} direcao={direcao}>
              <Salvos salvos={salvos} alternarSalvo={alternarSalvo} abrirArtigo={abrirArtigo} irPara={irPara} />
            </AbaMontada>
            {overlayAberto && (
              <View style={estilos.overlay}>
                <TelaAnimada
                  chave={planoAberto ? "plano" : perfilAberto ? "perfil" : `lei-${leiAberta?.id}`}
                  profundidade
                >
                  {planoAberto ? (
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
                      aoMudarArtigoVisivel={aoMudarArtigoVisivel}
                    />
                  ) : null}
                </TelaAnimada>
              </View>
            )}
          </View>
        )}
        {!mostrarLogin && telaEntrada === "app" && (<Spark
          contexto={contextoSpark}
          aberta={sparkAberto}
          aoAbrir={() => {
            setSparkArtigo(null);
            setNav((n) => navAbrirSpark(n));
          }}
          aoFechar={() => setNav((n) => fecharItem(n, "spark"))}
          sobreOverlay={overlayAberto}
          abrirArtigo={abrirArtigo}
        />)}
        {!overlayAberto && !mostrarLogin && telaEntrada === "app" && (
          <BarraAbas ativa={aba} aoTrocar={irPara} revisoesPendentes={revisoesPendentes} />
        )}
        {((boasVindas && telaEntrada === "app") || retornoGoogle) && (
          <EntradaPosLogin
            aguardando={retornoGoogle && !boasVindas}
            aoTerminar={() => setBoasVindas(false)}
          />
        )}
        {loginEmAndamento === null && abertura !== "fora" && (
          // Lendo a marca de login no aparelho (instante): fundo claro
          // cobre o login até saber se é abertura ou entrada visual.
          <View
            pointerEvents="none"
            style={{
              position: "absolute", top: 0, left: 0, right: 0, bottom: 0,
              zIndex: 49, backgroundColor: cores.fundo,
            }}
          />
        )}
        {abertura !== "fora" && !boasVindas && loginEmAndamento === false && (
          <Abertura
            saindo={abertura === "saindo"}
            aoTocar={() => setPulouAbertura(true)}
            aoTerminarSaida={() => setAbertura("fora")}
          />
        )}
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

// Aba montada e preservada: inativa fica invisível e intocável, mas
// viva (estado/rolagem intactos); ao ativar, desliza curto do lado
// de onde veio sobre a aba anterior, sem fade de reinício (P1/P2,
// spring.snappy interrompível, reduced-motion sem deslize).
function AbaMontada({
  ativa,
  anterior,
  direcao,
  children,
}: {
  ativa: boolean;
  anterior: boolean;
  direcao: -1 | 0 | 1;
  children: React.ReactNode;
}) {
  const { cores } = useTemaEstilos(criarEstilos);
  const reduzido = useMovimentoReduzido();
  const progresso = useRef(new Animated.Value(1)).current;
  const atual = useRef(1);
  const primeira = useRef(true);
  useEffect(() => {
    const id = progresso.addListener(({ value }) => { atual.current = value; });
    return () => progresso.removeListener(id);
  }, [progresso]);
  useEffect(() => {
    if (!ativa) return;
    if (primeira.current) { primeira.current = false; return; }
    // Trocar de aba rápido redireciona da posição atual (teto 0,45),
    // sem teleportar para o início da viagem (P1).
    progresso.setValue(Math.min(atual.current, 0.45));
    const anim = animarMola(progresso, 1, molas.snappy, reduzido);
    anim.start();
    return () => anim.stop();
  }, [ativa, progresso, reduzido]);
  return (
    <Animated.View
      pointerEvents={ativa ? "auto" : "none"}
      accessibilityElementsHidden={!ativa}
      importantForAccessibility={ativa ? "auto" : "no-hide-descendants"}
      style={{
        position: "absolute", top: 0, left: 0, right: 0, bottom: 0,
        zIndex: ativa ? 2 : anterior ? 1 : 0,
        opacity: ativa || anterior ? 1 : 0,
        backgroundColor: cores.fundo,
        transform: reduzido || !ativa
          ? []
          : [{
              translateX: progresso.interpolate({
                inputRange: [0, 1], outputRange: [direcao * 22, 0],
              }),
            }],
      }}
    >
      {children}
    </Animated.View>
  );
}

const criarEstilos = (cores: Paleta) => StyleSheet.create({
  tela: { flex: 1, backgroundColor: cores.fundo },
  overlay: {
    position: "absolute", top: 0, left: 0, right: 0, bottom: 0,
    zIndex: 3, backgroundColor: cores.fundo,
  },
  carregando: {
    flex: 1, backgroundColor: cores.marinhoFundo,
    alignItems: "center", justifyContent: "center",
  },
  carregandoTexto: { fontSize: 28, fontWeight: "800", color: cores.tinta },
  erroTela: {
    flex: 1, backgroundColor: cores.fundo, padding: 28,
    alignItems: "flex-start", justifyContent: "center",
  },
  erroTitulo: { fontSize: 24, fontWeight: "800", color: cores.tinta },
  erroTexto: { fontSize: 16, lineHeight: 23, color: cores.tinta2, marginTop: 12 },
  erroDetalhe: { fontSize: 13, lineHeight: 18, color: cores.tinta3, marginTop: 16 },
  erroBotao: {
    marginTop: 24, backgroundColor: cores.acao, borderRadius: 999,
    paddingHorizontal: 22, paddingVertical: 12,
  },
  erroBotaoTexto: { color: cores.sobreAcao, fontSize: 16, fontWeight: "600" },
});
