import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  Animated, FlatList, StyleSheet, Text, TextInput, View,
  type ViewToken,
} from "react-native";
import { AcendeAoMudar, AnelFoco, DeslizaAoTrocar, Entrada, Folha, PopAoMudar, PulsoAlvo, TremeFirme, Toque } from "../componentes/motion";
import { fontes, raios } from "../tema/tokens";
import type { Paleta } from "../tema/tokens";
import { useTemaEstilos } from "../tema/Tema";
import {
  CHAVE_TEMA_LEITURA, TEMAS_LEITURA, resolverTemaLeitura,
  validarEscolhaLeitura, type EscolhaLeitura,
} from "../tema/tema";
import type { Artigo, Lei } from "../dados/tipos";
import { analisarConsulta, fatiarDestaque, normalizar } from "../logica/busca";
import { Prova, Selo, metaLei } from "../componentes/comuns";
import { Icone } from "../componentes/Icones";
import { PalavraDificil } from "../componentes/refs";
import { termosDoArtigo } from "../logica/glossario";
import AsyncStorage from "@react-native-async-storage/async-storage";

// Leitor contínuo (protótipo): topbar, barra de capítulo com Sumário e
// Aa, cabeçalho da lei com prova de atualização, artigos em sequência
// com texto oficial em Source Serif 4 (Inter no resto), ações Salvar /
// Perguntar à IA e camadas 01–03. Busca no texto pousa no artigo.
// Papel da leitura vem de tema/tema.ts: segue o tema do app por
// padrão (automático) e o Aa pode fixar claro/sépia/escuro.

export function Leitor({
  lei,
  indiceAlvo,
  termos,
  estaSalvo,
  alternarSalvo,
  registrarLeitura,
  voltar,
  aoPerguntarIA,
  aoMudarArtigoVisivel,
}: {
  lei: Lei;
  indiceAlvo?: number;
  termos: string[];
  estaSalvo: (leiId: string, indice: number) => boolean;
  alternarSalvo: (leiId: string, indice: number) => void;
  registrarLeitura: (leiId: string, indice: number) => void;
  voltar: () => void;
  // Lei + índice do artigo: só o rótulo perdia o referente e a IA
  // respondia sem o artigo (2027-01-02).
  aoPerguntarIA: (leiId: string, indice: number) => void;
  // Artigo visível na rolagem: contexto do spark flutuante.
  aoMudarArtigoVisivel?: (leiId: string, indice: number) => void;
}) {
  const { cores, estilos, esquema } = useTemaEstilos(criarEstilos);
  const lista = useRef<FlatList<Artigo>>(null);
  const [sumarioAberto, setSumarioAberto] = useState(false);
  const [aaAberto, setAaAberto] = useState(false);
  const [buscaAberta, setBuscaAberta] = useState(false);
  const [consulta, setConsulta] = useState("");
  const [semResultado, setSemResultado] = useState(false);
  const [termosLocais, setTermosLocais] = useState<string[]>(termos);
  const [capituloAtual, setCapituloAtual] = useState(lei.artigos[indiceAlvo ?? 0]?.capitulo ?? "");
  const [camadaAberta, setCamadaAberta] = useState<string | null>(null);
  const [tamanho, setTamanho] = useState(18);
  const [escolhaTema, setEscolhaTema] = useState<EscolhaLeitura>("automatico");
  const tema = resolverTemaLeitura(escolhaTema, esquema);
  const definirTema = (e: EscolhaLeitura) => {
    setEscolhaTema(e);
    AsyncStorage.setItem(CHAVE_TEMA_LEITURA, e).catch(() => {});
  };
  const [serifada, setSerifada] = useState(true);
  const [focado, setFocado] = useState(false);
  // Grifo e nota por artigo, locais neste aparelho (qualidade 0.4.0):
  // grifo marca o artigo inteiro; nota é texto livre salvo ao digitar.
  const [grifos, setGrifos] = useState<Record<string, boolean>>({});
  const [notas, setNotas] = useState<Record<string, string>>({});
  const [notaAberta, setNotaAberta] = useState<string | null>(null);
  useEffect(() => {
    AsyncStorage.multiGet(["lexia:grifos", "lexia:notas", CHAVE_TEMA_LEITURA]).then((pares) => {
      try { setGrifos(JSON.parse(pares[0][1] ?? "{}")); } catch {}
      try { setNotas(JSON.parse(pares[1][1] ?? "{}")); } catch {}
      setEscolhaTema(validarEscolhaLeitura(pares[2][1]));
    }).catch(() => {});
  }, []);
  const alternarGrifo = (chave: string) => {
    setGrifos((atual) => {
      const novos = { ...atual, [chave]: !atual[chave] };
      AsyncStorage.setItem("lexia:grifos", JSON.stringify(novos)).catch(() => {});
      return novos;
    });
  };
  const gravarNota = (chave: string, texto: string) => {
    setNotas((atual) => {
      const novas = { ...atual, [chave]: texto };
      AsyncStorage.setItem("lexia:notas", JSON.stringify(novas)).catch(() => {});
      return novas;
    });
  };
  // Cabeçalho reage à rolagem no driver nativo: progresso de leitura e
  // sombra/divisor que acendem ao sair do topo, sem trabalho na thread JS.
  const rolagemY = useRef(new Animated.Value(0)).current;
  const [alturaConteudo, setAlturaConteudo] = useState(1);
  const [alturaVisivel, setAlturaVisivel] = useState(1);
  const alvo = indiceAlvo != null && lei.artigos[indiceAlvo] ? indiceAlvo : -1;
  // Janela de leitura: lei grande (CLT 1.027, CC 2.083) não pousa no
  // alvo com scrollToIndex distante. A lista nasce ao redor do alvo e
  // expande rolando nos dois sentidos.
  const [janela, setJanela] = useState(() => {
    const centro = alvo >= 0 ? alvo : 0;
    return {
      inicio: centro,
      fim: Math.min(lei.artigos.length, centro + 60),
    };
  });
  const janelaRef = useRef(janela);
  const usuarioRolou = useRef(false);
  janelaRef.current = janela;
  const paleta = TEMAS_LEITURA[tema];
  const { sigla } = metaLei(lei);

  useEffect(() => {
    setTermosLocais(termos);
  }, [termos, lei]);

  useEffect(() => {
    if (alvo >= 0) {
      registrarLeitura(lei.id, alvo);
      if (alvo === janelaRef.current.inicio) return;
      const t = setTimeout(() => {
        lista.current?.scrollToIndex({
          index: alvo - janelaRef.current.inicio,
          animated: false,
          viewPosition: 0.02,
        });
      }, 60);
      return () => clearTimeout(t);
    }
  }, [lei, alvo]); // eslint-disable-line react-hooks/exhaustive-deps

  const aoMudarVisivelRef = useRef(aoMudarArtigoVisivel);
  aoMudarVisivelRef.current = aoMudarArtigoVisivel;
  const aoVer = useRef(({ viewableItems }: { viewableItems: ViewToken[] }) => {
    const primeiro = viewableItems[0];
    if (primeiro && primeiro.index != null) {
      const real = primeiro.index + janelaRef.current.inicio;
      registrarLeitura(lei.id, real);
      aoMudarVisivelRef.current?.(lei.id, real);
      const cap = lei.artigos[real]?.capitulo;
      if (cap) setCapituloAtual(cap);
    }
  }).current;

  const irParaArtigo = (indice: number) => {
    setSumarioAberto(false);
    const j = janelaRef.current;
    if (indice >= j.inicio && indice < j.fim) {
      lista.current?.scrollToIndex({ index: indice - j.inicio, animated: true, viewPosition: 0.02 });
    } else {
      setJanela({
        inicio: indice,
        fim: Math.min(lei.artigos.length, indice + 60),
      });
      setTimeout(() => {
        lista.current?.scrollToIndex({
          index: 0,
          animated: false,
          viewPosition: 0.02,
        });
      }, 80);
    }
  };

  const buscarNoTexto = () => {
    const { numero, termos: ts } = analisarConsulta(consulta);
    if (!numero && !ts.length) return;
    const indice = lei.artigos.findIndex((a) => {
      if (numero && String(a.numero).replace(/\D/g, "") !== numero) return false;
      if (!ts.length) return true;
      const texto = normalizar(a.texto);
      return ts.every((t) => texto.includes(t));
    });
    if (indice < 0) {
      setSemResultado(true);
      return;
    }
    setSemResultado(false);
    setTermosLocais(ts);
    irParaArtigo(indice);
  };

  const camadas = useMemo(
    () => [
      {
        id: "simples", n: "01", titulo: "Linguagem simples",
        corpo: "A explicação em linguagem simples, gerada a partir do texto oficial com fonte, entra com a IA contextual. Enquanto isso, o texto oficial acima é a referência — e o spark responde a partir dele.",
      },
      {
        id: "exemplo", n: "02", titulo: "Exemplo",
        corpo: "Exemplo prático de aplicação deste artigo, ligado ao trecho exato, entra junto da linguagem simples.",
      },
      {
        id: "questoes", n: "03", titulo: "Questões deste artigo",
        corpo: "Questões ligadas a este artigo, com correção pelo trecho exato, ficam no modo estudo, na aba Estudar.",
      },
    ],
    [],
  );

  return (
    <View style={[estilos.tela, { backgroundColor: paleta.papel }]}>
      <View style={[estilos.topbar, { backgroundColor: paleta.barra, borderBottomColor: paleta.linha }]}>
        <Toque escala={0.97}
          onPress={voltar}
          accessibilityRole="button"
          accessibilityLabel="Voltar"
          style={[estilos.botaoCirculo]}     >
          <Icone nome="voltar" tamanho={18} cor={paleta.tinta} espessura={2.4} />
        </Toque>
        <Text style={[estilos.migalha, { color: paleta.tinta }]} numberOfLines={1}>
          {lei.apelido || lei.titulo}
        </Text>
        <Toque escala={0.97}
          onPress={() => setBuscaAberta((v) => !v)}
          accessibilityRole="button"
          accessibilityLabel="Buscar no texto desta lei"
          style={[estilos.botaoCirculo]}     >
          <Icone nome="busca" tamanho={19} cor={paleta.tinta} />
        </Toque>
      </View>

      <View style={[estilos.barraCapitulo, { backgroundColor: paleta.barra, borderBottomColor: paleta.linha }]}>
        <Animated.Text
          style={[
            estilos.capituloAtual,
            {
              color: paleta.tinta2,
              opacity: rolagemY.interpolate({ inputRange: [0, 24, 80], outputRange: [0.55, 1, 1], extrapolate: "clamp" }),
              transform: [{ translateY: rolagemY.interpolate({ inputRange: [0, 80], outputRange: [3, 0], extrapolate: "clamp" }) }],
            },
          ]}
          numberOfLines={1}
        >
          {capituloAtual}
        </Animated.Text>
        <Toque escala={0.97}
          onPress={() => setSumarioAberto(true)}
          accessibilityRole="button"
          style={[estilos.pilulaBarra]}     >
          <Text style={[estilos.pilulaBarraTexto, { color: paleta.tinta }]}>Sumário</Text>
        </Toque>
        <Toque escala={0.97}
          onPress={() => setAaAberto(true)}
          accessibilityRole="button"
          accessibilityLabel="Aparência de leitura"
          style={[estilos.pilulaBarra]}     >
          <Text style={[estilos.pilulaBarraTexto, { color: paleta.tinta }]}>Aa</Text>
        </Toque>
        <Animated.View
          pointerEvents="none"
          style={[
            estilos.progressoLeitura,
            {
              opacity: rolagemY.interpolate({ inputRange: [0, 40], outputRange: [0, 1], extrapolate: "clamp" }),
              transform: [{
                scaleX: rolagemY.interpolate({
                  inputRange: [0, Math.max(1, alturaConteudo - alturaVisivel)],
                  outputRange: [0, 1], extrapolate: "clamp",
                }),
              }],
            },
          ]}
        />
      </View>

      {buscaAberta && (
        <Entrada distancia={10} variante="revela">
        <View style={[estilos.buscaTexto, { borderBottomColor: paleta.linha }]}>
          <View style={estilos.buscaCaixa}>
            <Icone nome="busca" tamanho={19} cor={cores.tinta2} />
            <TextInput
              style={estilos.buscaCampo}
              onFocus={() => setFocado(true)}
              onBlur={() => setFocado(false)}
              value={consulta}
              onChangeText={(v) => {
                setConsulta(v);
                setSemResultado(false);
              }}
              onSubmitEditing={buscarNoTexto}
              placeholder="Buscar nesta lei: palavra ou “art. 49”"
              placeholderTextColor={cores.tinta3}
            underlineColorAndroid="transparent"
            cursorColor={cores.marinho}
            selectionColor={cores.selecao}
              returnKeyType="search"
              accessibilityLabel="Buscar no texto"
              autoFocus
            />
            <Toque escala={0.97}
              onPress={buscarNoTexto}
              accessibilityRole="button"
              style={[estilos.botaoBuscar]}         >
              <Text style={estilos.botaoBuscarTexto}>Buscar</Text>
            </Toque>
            <AnelFoco focado={focado} />
          </View>
          {semResultado && (
            <TremeFirme chave={consulta}>
            <Text style={estilos.semResultado}>
              Nada nesta lei para “{consulta.trim()}”. Tente outra palavra ou o número do artigo.
            </Text>
            </TremeFirme>
          )}
        </View>
        </Entrada>
      )}

      <Animated.FlatList
        ref={lista}
        data={lei.artigos.slice(janela.inicio, janela.fim)}
        keyExtractor={(_, indice) => String(indice + janela.inicio)}
        maintainVisibleContentPosition={{ minIndexForVisible: 0 }}
        onEndReachedThreshold={0.6}
        onEndReached={() =>
          setJanela((j) =>
            j.fim >= lei.artigos.length
              ? j
              : { ...j, fim: Math.min(lei.artigos.length, j.fim + 80) },
          )
        }
        onStartReachedThreshold={0.6}
        onScrollBeginDrag={() => {
          usuarioRolou.current = true;
        }}
        onStartReached={() => {
          if (!usuarioRolou.current) return;
          setJanela((j) =>
            j.inicio <= 0 ? j : { ...j, inicio: Math.max(0, j.inicio - 80) },
          );
        }}
        contentContainerStyle={estilos.rolagem}
        initialNumToRender={6}
        maxToRenderPerBatch={6}
        windowSize={7}
        updateCellsBatchingPeriod={50}
        removeClippedSubviews
        scrollEventThrottle={16}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { y: rolagemY } } }],
          { useNativeDriver: true },
        )}
        onContentSizeChange={(_, h) => setAlturaConteudo(h)}
        onLayout={(e) => setAlturaVisivel(e.nativeEvent.layout.height)}
        onViewableItemsChanged={aoVer}
        viewabilityConfig={{ itemVisiblePercentThreshold: 40 }}
        onScrollToIndexFailed={({ index, averageItemLength }) => {
          // Lei grande (CLT/CC): sem getItemLayout o salto direto falha.
          // Pula para a vizinhança estimada e tenta de novo já medido.
          lista.current?.scrollToOffset({
            offset: Math.max(0, index * averageItemLength),
            animated: false,
          });
          setTimeout(() => lista.current?.scrollToIndex({ index, animated: false, viewPosition: 0.02 }), 350);
        }}
        ListHeaderComponent={
          janela.inicio === 0 ? (
            <Entrada variante="escala">
            <View style={estilos.cabecaLei}>
              <Text style={estilos.sigla}>{sigla === "CF" ? "CF/88" : sigla}</Text>
              <Text style={[estilos.tituloLei, { color: paleta.tinta }]}>{lei.titulo}</Text>
              <Prova lei={lei} />
            </View>
            </Entrada>
          ) : (
            <Text style={[estilos.fim, { color: paleta.tinta2 }]}>
              Role para cima para os artigos anteriores · {lei.artigos.length.toLocaleString("pt-BR")} no app
            </Text>
          )
        }
        ListFooterComponent={
          janela.fim >= lei.artigos.length ? (
            <Text style={[estilos.fim, { color: paleta.tinta2 }]}>
              Fim desta lei · {lei.artigos.length.toLocaleString("pt-BR")} artigos, sem internet.
            </Text>
          ) : null
        }
        renderItem={({ item: art, index: indiceRelativo }) => {
          const indice = indiceRelativo + janela.inicio;
          const salvo = estaSalvo(lei.id, indice);
          const ehAlvo = indice === alvo;
          const rotulo = art.rotulo || `Art. ${art.numero}`;
          return (
            <View
              style={[
                estilos.artigo,
                { borderBottomColor: paleta.linha },
                ehAlvo && [estilos.artigoAlvo, { backgroundColor: paleta.alvo }],
              ]}
            >
              {ehAlvo && <PulsoAlvo />}
              <View style={estilos.artRef}>
                <Text style={[estilos.ref, { color: paleta.dourado }]}>
                  {sigla === "CF" ? "CF/88" : sigla} · {rotulo}
                </Text>
                <Selo texto="Vigente" tom="verde" />
              </View>
              {!!art.capitulo && (
                <Text style={[estilos.capitulo, { color: paleta.tinta2 }]}>{art.capitulo}</Text>
              )}
              <Text style={[estilos.rotuloOficial, { color: paleta.tinta2 }]}>Texto oficial</Text>
              <Text
                style={[
                  estilos.textoLei,
                  {
                    color: paleta.tinta,
                    fontSize: tamanho,
                    lineHeight: Math.round(tamanho * 1.65),
                    fontFamily: serifada ? fontes.lei : fontes.interface,
                    backgroundColor: grifos[`${lei.id}:${indice}`] ? paleta.grifo : undefined,
                  },
                ]}
              >
                {fatiarDestaque(art.texto, termosLocais).map((p, i) => (
                  <Text key={i} style={p.destaque ? [estilos.destaque, { backgroundColor: paleta.destaque }] : undefined}>{p.texto}</Text>
                ))}
              </Text>

              <PalavraDificil termos={termosDoArtigo(art.texto)} />

              <View style={estilos.acoes}>
                {/* Salvar: pop contido no marcador + wash dourado que
                    acende e apaga + rótulo viajando Salvar→Salvo.
                    Confirma sem toast e sem atrasar a leitura. */}
                <AcendeAoMudar chave={salvo} cor={paleta.grifo} raio={999}>
                <Toque escala={0.97}
                  onPress={() => alternarSalvo(lei.id, indice)}
                  accessibilityRole="button"
                  accessibilityState={{ selected: salvo }}
                  accessibilityLabel={salvo ? "Remover este artigo dos salvos" : "Salvar este artigo"}
                  style={[estilos.acao,
                    salvo && estilos.acaoSalva]}             >
                  <PopAoMudar chave={salvo} intensidade={1.16}>
                  <Icone
                    nome="salvos"
                    tamanho={16}
                    cor={salvo ? paleta.dourado : paleta.tinta}
                    preenchido={salvo}
                  />
                  </PopAoMudar>
                  <DeslizaAoTrocar chave={salvo ? "salvo" : "salvar"}>
                    <Text style={[estilos.acaoTexto, { color: salvo ? paleta.dourado : paleta.tinta }]}>
                      {salvo ? "Salvo" : "Salvar"}
                    </Text>
                  </DeslizaAoTrocar>
                </Toque>
                </AcendeAoMudar>
                <Toque escala={0.97}
                  onPress={() => aoPerguntarIA(lei.id, indice)}
                  accessibilityRole="button"
                  style={[estilos.acao, estilos.acaoIa]}             >
                  <Icone nome="spark" tamanho={15} cor={paleta.ia} />
                  <Text style={[estilos.acaoTexto, { color: paleta.ia }]}>Perguntar à IA</Text>
                </Toque>
                <Toque escala={0.97}
                  onPress={() => alternarGrifo(`${lei.id}:${indice}`)}
                  accessibilityRole="button"
                  accessibilityState={{ selected: !!grifos[`${lei.id}:${indice}`] }}
                  accessibilityLabel={grifos[`${lei.id}:${indice}`] ? "Remover grifo deste artigo" : "Grifar este artigo"}
                  style={[estilos.acao, grifos[`${lei.id}:${indice}`] && estilos.acaoGrifo]}>
                  <PopAoMudar chave={!!grifos[`${lei.id}:${indice}`]}>
                  <Text style={[estilos.acaoTexto, { color: paleta.tinta }]}>
                    {grifos[`${lei.id}:${indice}`] ? "Grifado" : "Grifar"}
                  </Text>
                  </PopAoMudar>
                </Toque>
                <Toque escala={0.97}
                  onPress={() => setNotaAberta(notaAberta === `${lei.id}:${indice}` ? null : `${lei.id}:${indice}`)}
                  accessibilityRole="button"
                  accessibilityState={{ expanded: notaAberta === `${lei.id}:${indice}` }}
                  accessibilityLabel="Nota neste artigo"
                  style={[estilos.acao]}>
                  <Text style={[estilos.acaoTexto, { color: paleta.tinta }]}>
                    {notas[`${lei.id}:${indice}`] ? "Nota ✓" : "Nota"}
                  </Text>
                </Toque>
              </View>
              {notaAberta === `${lei.id}:${indice}` && (
                <Entrada variante="revela" distancia={8}>
                <TextInput
                  value={notas[`${lei.id}:${indice}`] ?? ""}
                  onChangeText={(t) => gravarNota(`${lei.id}:${indice}`, t)}
                  placeholder="Sua nota neste artigo…"
                  placeholderTextColor={paleta.tinta2}
                  multiline
                  accessibilityLabel={`Nota no ${rotulo}`}
                  style={[estilos.notaCampo, { color: paleta.tinta, borderColor: paleta.linha }]}
                />
                </Entrada>
              )}

              <View style={[estilos.camadas, { borderTopColor: paleta.linha }]}>
                {camadas.map((camada) => {
                  const chave = `${indice}:${camada.id}`;
                  const aberta = camadaAberta === chave;
                  return (
                    <View key={camada.id} style={[estilos.camada, { borderBottomColor: paleta.linha }]}>
                      <Toque escala={0.99} opacidade={0.82}
                        onPress={() => setCamadaAberta(aberta ? null : chave)}
                        accessibilityRole="button"
                        accessibilityState={{ expanded: aberta }}
                        style={[estilos.camadaCabeca]}                   >
                        <Text style={[estilos.camadaNumero, { color: paleta.dourado }]}>{camada.n}</Text>
                        <Text style={[estilos.camadaTitulo, { color: paleta.tinta }]}>{camada.titulo}</Text>
                        <PopAoMudar chave={aberta}>
                        <View style={{ transform: [{ rotate: aberta ? "270deg" : "90deg" }] }}>
                          <Icone nome="chevron" tamanho={16} cor={cores.tinta3} espessura={2.2} />
                        </View>
                        </PopAoMudar>
                      </Toque>
                      {aberta && (
                        <Entrada distancia={8} variante="revela">
                        <View style={estilos.camadaCorpo}>
                          <Text style={[estilos.camadaTexto, { color: paleta.tinta }]}>{camada.corpo}</Text>
                        </View>
                        </Entrada>
                      )}
                    </View>
                  );
                })}
              </View>
            </View>
          );
        }}
      />

      <Folha aberta={sumarioAberto} aoFechar={() => setSumarioAberto(false)}>
          <Text style={estilos.folhaTitulo}>Sumário</Text>
          <Text style={estilos.folhaSub}>{lei.apelido || lei.titulo} · {lei.artigos.length} artigos</Text>
          <FlatList
            data={lei.artigos}
            keyExtractor={(_, indice) => String(indice)}
            initialNumToRender={16}
            maxToRenderPerBatch={12}
            windowSize={9}
            removeClippedSubviews
            renderItem={({ item: art, index: indice }) => (
              <Entrada indice={Math.min(indice, 6)} variante="lado" distancia={10}>
              <AcendeAoMudar chave={art.capitulo && art.capitulo === capituloAtual ? capituloAtual : ""} cor={paleta.grifo}>
              <Toque escala={0.99} opacidade={0.82}
                onPress={() => irParaArtigo(indice)}
                accessibilityRole="button"
                style={[estilos.sumarioLinha]}           >
                <Text style={estilos.sumarioRef}>{art.rotulo || `Art. ${art.numero}`}</Text>
                <Text style={estilos.sumarioTitulo} numberOfLines={1}>
                  {art.capitulo || art.texto.slice(0, 60)}
                </Text>
              </Toque>
              </AcendeAoMudar>
              </Entrada>
            )}
          />
      </Folha>

      <Folha aberta={aaAberto} aoFechar={() => setAaAberto(false)}>
          <Text style={estilos.folhaTitulo}>Aparência de leitura</Text>

          <View style={estilos.aaLinha}>
            <View style={{ flex: 1 }}>
              <Text style={estilos.aaRotulo}>Tamanho do texto</Text>
              <Text style={estilos.aaMeta}>Texto oficial da lei</Text>
            </View>
            <View style={estilos.aaControles}>
              {[16, 18, 20].map((t) => (
                <Toque escala={0.97}
                  key={t}
                  onPress={() => setTamanho(t)}
                  accessibilityRole="button"
                  accessibilityState={{ selected: tamanho === t }}
                  style={[estilos.aaBotao, tamanho === t && estilos.aaBotaoAtivo]}
                >
                  <Text style={[estilos.aaBotaoTexto, tamanho === t && estilos.aaBotaoTextoAtivo]}>
                    {t === 16 ? "A−" : t === 18 ? "A" : "A+"}
                  </Text>
                </Toque>
              ))}
            </View>
          </View>

          <View style={[estilos.aaLinha, estilos.aaLinhaColuna]}>
            <View>
              <Text style={estilos.aaRotulo}>Tema</Text>
              <Text style={estilos.aaMeta}>Automático segue o tema do app</Text>
            </View>
            <View style={estilos.aaControles}>
              {([
                ["automatico", "Auto"], ["claro", "Claro"],
                ["sepia", "Sépia"], ["escuro", "Escuro"],
              ] as [EscolhaLeitura, string][]).map(([t, rotulo]) => (
                <Toque escala={0.97}
                  key={t}
                  onPress={() => definirTema(t)}
                  accessibilityRole="button"
                  accessibilityLabel={t === "automatico" ? "Automático, segue o tema do app" : `Tema de leitura ${rotulo.toLowerCase()}`}
                  accessibilityState={{ selected: escolhaTema === t }}
                  style={[estilos.aaBotao, escolhaTema === t && estilos.aaBotaoAtivo]}
                >
                  <Text style={[estilos.aaBotaoTexto, escolhaTema === t && estilos.aaBotaoTextoAtivo]}>
                    {rotulo}
                  </Text>
                </Toque>
              ))}
            </View>
          </View>

          <View style={estilos.aaLinha}>
            <View style={{ flex: 1 }}>
              <Text style={estilos.aaRotulo}>Fonte do texto oficial</Text>
              <Text style={estilos.aaMeta}>Serifada é o padrão da lei</Text>
            </View>
            <View style={estilos.aaControles}>
              <Toque escala={0.97}
                onPress={() => setSerifada(true)}
                accessibilityRole="button"
                accessibilityState={{ selected: serifada }}
                style={[estilos.aaBotao, serifada && estilos.aaBotaoAtivo]}
              >
                <Text style={[estilos.aaBotaoTexto, serifada && estilos.aaBotaoTextoAtivo]}>Serifada</Text>
              </Toque>
              <Toque escala={0.97}
                onPress={() => setSerifada(false)}
                accessibilityRole="button"
                accessibilityState={{ selected: !serifada }}
                style={[estilos.aaBotao, !serifada && estilos.aaBotaoAtivo]}
              >
                <Text style={[estilos.aaBotaoTexto, !serifada && estilos.aaBotaoTextoAtivo]}>Sem serifa</Text>
              </Toque>
            </View>
          </View>

          <DeslizaAoTrocar chave={`${tamanho}:${tema}:${serifada}`}>
          <Text
            style={[
              estilos.aaPrevia,
              {
                fontSize: tamanho,
                lineHeight: Math.round(tamanho * 1.6),
                fontFamily: serifada ? fontes.lei : fontes.interface,
              },
            ]}
          >
            Todos são iguais perante a lei, sem distinção de qualquer natureza.
          </Text>
          </DeslizaAoTrocar>
      </Folha>
    </View>
  );
}

const criarEstilos = (cores: Paleta) => StyleSheet.create({
  tela: { flex: 1 },
  topbar: {
    flexDirection: "row", alignItems: "center", gap: 12, minHeight: 65,
    paddingHorizontal: 16, paddingVertical: 8, borderBottomWidth: 1,
  },
  botaoCirculo: {
    width: 48, height: 48, borderRadius: 24, alignItems: "center", justifyContent: "center",
    borderWidth: 1, borderColor: cores.vidroBorda, backgroundColor: cores.vidroForte,
  },
  migalha: { fontFamily: fontes.interfaceNegrito, fontSize: 15, flex: 1 },
  barraCapitulo: {
    position: "relative", flexDirection: "row", alignItems: "center", gap: 8,
    paddingHorizontal: 16, paddingVertical: 8, borderBottomWidth: 1,
  },
  capituloAtual: { flex: 1, minWidth: 0, fontFamily: fontes.interfaceNegrito, fontSize: 13 },
  progressoLeitura: {
    position: "absolute", left: 0, right: 0, bottom: -1, height: 2,
    backgroundColor: cores.dourado, transformOrigin: "left center",
  },
  pilulaBarra: {
    minHeight: 48, justifyContent: "center", paddingHorizontal: 16, borderRadius: 14,
    borderWidth: 1, borderColor: cores.linha, backgroundColor: cores.superficie,
  },
  pilulaBarraTexto: { fontFamily: fontes.interfaceNegrito, fontSize: 13 },
  buscaTexto: { paddingHorizontal: 16, paddingVertical: 12, borderBottomWidth: 1 },
  buscaCaixa: {
    position: "relative", flexDirection: "row", alignItems: "center", gap: 8,
    backgroundColor: cores.vidro, borderWidth: 1, borderColor: cores.vidroBorda,
    borderRadius: 14, padding: 4, paddingLeft: 14,
  },
  buscaCampo: { flex: 1, minWidth: 0, minHeight: 48, fontFamily: fontes.interface, fontSize: 16, color: cores.tinta },
  botaoBuscar: {
    height: 48, paddingHorizontal: 18, borderRadius: 10, backgroundColor: cores.acao,
    alignItems: "center", justifyContent: "center",
  },
  botaoBuscarTexto: { fontFamily: fontes.interfaceNegrito, fontSize: 14, color: cores.sobreAcao },
  semResultado: { fontFamily: fontes.interface, fontSize: 13, lineHeight: 19, color: cores.vermelho, marginTop: 10 },
  rolagem: { paddingHorizontal: 16, paddingBottom: 152 },
  cabecaLei: { paddingTop: 20, paddingBottom: 4 },
  sigla: {
    fontFamily: fontes.interfaceForte, fontSize: 12, letterSpacing: 0.8,
    textTransform: "uppercase", color: cores.douradoTinta,
  },
  tituloLei: {
    fontFamily: fontes.interfaceForte, fontSize: 24, lineHeight: 28,
    letterSpacing: -0.6, marginTop: 6,
  },
  artigo: { position: "relative", paddingVertical: 24, paddingBottom: 8, borderBottomWidth: 1 },
  artigoAlvo: { backgroundColor: "rgba(255,228,92,0.14)", paddingHorizontal: 12, marginHorizontal: -12, borderRadius: raios.medio, borderLeftWidth: 3, borderLeftColor: cores.dourado },
  artRef: { flexDirection: "row", alignItems: "center", gap: 8, flexWrap: "wrap" },
  ref: {
    fontFamily: fontes.interfaceForte, fontSize: 12, letterSpacing: 0.7,
    textTransform: "uppercase", color: cores.douradoTinta,
  },
  capitulo: { fontFamily: fontes.interfaceMedia, fontSize: 13, lineHeight: 19, marginTop: 8 },
  rotuloOficial: {
    fontFamily: fontes.interfaceForte, fontSize: 11, letterSpacing: 0.8,
    textTransform: "uppercase", marginTop: 12, marginBottom: 8,
  },
  textoLei: { fontFamily: fontes.lei },
  destaque: { backgroundColor: cores.marca },
  acoes: { flexDirection: "row", gap: 8, flexWrap: "wrap", marginTop: 16 },
  acao: {
    flexDirection: "row", alignItems: "center", gap: 7, minHeight: 48,
    paddingHorizontal: 16, borderRadius: 14,
    borderWidth: 1, borderColor: cores.linha, backgroundColor: cores.superficie,
  },
  acaoSalva: { borderColor: "rgba(184,145,47,0.6)", backgroundColor: "rgba(184,145,47,0.14)" },
  acaoGrifo: { backgroundColor: cores.marcaSuave, borderColor: cores.douradoClaro },
  notaCampo: {
    marginTop: 12, minHeight: 64, padding: 14, borderRadius: 16,
    borderWidth: 1, fontFamily: fontes.interface, fontSize: 14, lineHeight: 20,
    textAlignVertical: "top",
  },
  acaoIa: { borderColor: cores.linha, backgroundColor: cores.iaFundo },
  acaoTexto: { fontFamily: fontes.interfaceNegrito, fontSize: 13 },
  camadas: { marginTop: 18, borderTopWidth: 1 },
  camada: { borderBottomWidth: 1 },
  camadaCabeca: { flexDirection: "row", alignItems: "center", gap: 12, minHeight: 56, paddingVertical: 12 },
  camadaNumero: { width: 20, fontFamily: fontes.interfaceForte, fontSize: 11, color: cores.douradoTinta },
  camadaTitulo: { flex: 1, fontFamily: fontes.interfaceNegrito, fontSize: 15 },
  camadaCorpo: { paddingBottom: 20 },
  camadaTexto: { fontFamily: fontes.interface, fontSize: 15, lineHeight: 25 },
  fim: { fontFamily: fontes.interface, fontSize: 13, lineHeight: 20, textAlign: "center", paddingVertical: 28 },
  folhaTitulo: { fontFamily: fontes.interfaceForte, fontSize: 20, letterSpacing: -0.4, color: cores.tinta },
  folhaSub: { fontFamily: fontes.interface, fontSize: 13, color: cores.tinta2, marginTop: 4, marginBottom: 8 },
  sumarioLinha: {
    flexDirection: "row", gap: 12, alignItems: "baseline", minHeight: 56,
    paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: cores.linha,
  },
  sumarioRef: {
    width: 104, fontFamily: fontes.interfaceForte, fontSize: 12, letterSpacing: 0.6,
    textTransform: "uppercase", color: cores.douradoTinta,
  },
  sumarioTitulo: { flex: 1, fontFamily: fontes.interfaceNegrito, fontSize: 15, lineHeight: 21, color: cores.tinta },
  aaLinha: {
    flexDirection: "row", alignItems: "center", gap: 12, flexWrap: "wrap",
    paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: cores.linha,
  },
  aaLinhaColuna: { flexDirection: "column", alignItems: "flex-start", gap: 10 },
  aaRotulo: { fontFamily: fontes.interfaceNegrito, fontSize: 15, color: cores.tinta },
  aaMeta: { fontFamily: fontes.interface, fontSize: 13, lineHeight: 19, color: cores.tinta2, marginTop: 2 },
  aaControles: { flexDirection: "row", gap: 8 },
  aaBotao: {
    minHeight: 44, justifyContent: "center", paddingHorizontal: 16, borderRadius: raios.pequeno,
    borderWidth: 1, borderColor: cores.linha, backgroundColor: cores.vidro,
  },
  aaBotaoAtivo: { backgroundColor: cores.acao, borderColor: cores.linha },
  aaBotaoTexto: { fontFamily: fontes.interfaceForte, fontSize: 14, color: cores.tinta },
  aaBotaoTextoAtivo: { color: cores.sobreAcao },
  aaPrevia: { color: cores.tinta, marginTop: 16, marginBottom: 4 },
});
