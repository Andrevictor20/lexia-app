// Card vivo de onboarding do login (0.7.1; 0.8.0: 4 cenas pedidas
// pelo Andre): o hero marinho é um card com cenas que giram
// sozinhas, cada uma com prova do produto dentro do card (mini-UI
// real, não ilustração): (1) busca pela situação pousando no artigo
// exato, (2) estudo com o trecho da lei à vista, (3) spark
// respondendo com fonte citada, (4) salvos/sincronização entre
// aparelhos + números reais do pacote. Padrões da skill
// aprendizagem_design_motion: M17 abertura como micro-história (o
// card conta o produto em vez de logo parado), P1 interrompível
// nº 1 (toque/arrasto/segmento param o giro e respondem da
// posição/velocidade atuais), P2 spring real (mola gesto, native
// driver), P16 quando não animar (reduced-motion sem giro, troca só
// por toque, sem spring exagerado), P8 um efeito forte por tela (um
// marca-texto só, na cena 1), P3 sem glow/gradiente decorativo, P5
// chip só estado real (fonte citada, sincronizado). Altura estável:
// as cenas vivem numa trilha horizontal, a altura é a da cena mais
// alta e não muda ao girar — os botões de login abaixo nunca pulam.
// Lógica pura em logica/onboarding.ts (testada); aqui gesto/desenho.
import React, { useEffect, useRef, useState } from "react";
import {
  Animated, PanResponder, Pressable, StyleSheet, Text, View, useWindowDimensions,
} from "react-native";
import {
  DURACAO_CENA_MS, RESPIRO_APOS_TOQUE_MS, TOTAL_CENAS,
  avancarAutomatico, comecarArrasto, deveGirar, estadoInicialCenas,
  retomarGiro, soltarArrasto, tocarCard, tocarSegmento,
  type EstadoCenas,
} from "../logica/onboarding";
import { leisLista } from "../dados/pacote";
import { Entrada, NumeroContando, animarMola, molas, useMovimentoReduzido } from "./motion";
import { Marca } from "./comuns";
import { Icone } from "./Icones";
import { fontes } from "../tema/tokens";
import type { Paleta } from "../tema/tokens";
import { useTemaEstilos } from "../tema/Tema";

const ROTULOS = [
  "1 · COMECE PELA SITUAÇÃO",
  "2 · ESTUDE COM A FONTE À VISTA",
  "3 · SEM FONTE, É ACHISMO",
  "4 · SEUS SALVOS, EM TODO LUGAR",
];

export function CardVivoLogin() {
  const { estilos } = useTemaEstilos(criarEstilos);
  const reduzido = useMovimentoReduzido();
  const [estado, setEstado] = useState<EstadoCenas>(() => estadoInicialCenas(reduzido));
  const estadoRef = useRef(estado);
  estadoRef.current = estado;
  const [largura, setLargura] = useState(0);
  const larguraRef = useRef(0);
  // Posição contínua do card em cenas (0..3 e 4 = clone da cena 0
  // para o loop do giro não voltar varrendo as cenas ao contrário).
  const posicao = useRef(new Animated.Value(0)).current;
  const posicaoAtual = useRef(0);
  const progresso = useRef(new Animated.Value(0)).current;
  const relogio = useRef<ReturnType<typeof setTimeout> | null>(null);
  const respiro = useRef<ReturnType<typeof setTimeout> | null>(null);
  const animProgresso = useRef<Animated.CompositeAnimation | null>(null);

  useEffect(() => {
    const id = posicao.addListener(({ value }) => { posicaoAtual.current = value; });
    return () => posicao.removeListener(id);
  }, [posicao]);
  useEffect(() => {
    setEstado((e) => (e.reduzido === reduzido ? e : { ...e, reduzido }));
  }, [reduzido]);

  const pararRelogio = () => {
    if (relogio.current) clearTimeout(relogio.current);
    relogio.current = null;
    animProgresso.current?.stop();
  };
  const agendarRespiro = () => {
    if (respiro.current) clearTimeout(respiro.current);
    respiro.current = setTimeout(
      () => setEstado((e) => retomarGiro(e)),
      RESPIRO_APOS_TOQUE_MS,
    );
  };
  // Interromper é imediato (P1): para relógio e progresso onde estão;
  // a mola do card retoma da posição atual, nunca do zero.
  const interromper = () => { pararRelogio(); agendarRespiro(); };

  const irPara = (cena: number, velocidade = 0) => {
    const anim = animarMola(posicao, cena, molas.gesto, reduzido, velocidade);
    anim.start(({ finished }) => {
      // Loop do giro: pousou no clone (TOTAL_CENAS), volta ao 0 sem varrer.
      if (finished && cena === TOTAL_CENAS) posicao.setValue(0);
    });
  };

  // Relógio do giro + preenchimento do segmento ativo, juntos: o
  // segmento enche no mesmo tempo em que a cena fica (estado real).
  useEffect(() => {
    if (!deveGirar(estado)) return;
    progresso.setValue(0);
    animProgresso.current = Animated.timing(progresso, {
      toValue: 1, duration: DURACAO_CENA_MS, useNativeDriver: true,
    });
    animProgresso.current.start();
    relogio.current = setTimeout(() => {
      const proximo = avancarAutomatico(estadoRef.current);
      if (proximo === estadoRef.current) return;
      irPara(estadoRef.current.cena === TOTAL_CENAS - 1 ? TOTAL_CENAS : proximo.cena);
      setEstado(proximo);
    }, DURACAO_CENA_MS);
    return pararRelogio;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [estado]);

  const tocarSegmentoAgora = (destino: number) => {
    interromper();
    progresso.setValue(0);
    const novo = tocarSegmento(estadoRef.current, destino);
    setEstado(novo);
    irPara(novo.cena);
  };

  const gesto = useRef(
    PanResponder.create({
      // Só rouba o gesto quando o arrasto é horizontal de verdade:
      // rolar a tela (vertical) continua da ScrollView do login.
      onMoveShouldSetPanResponder: (_, g) =>
        Math.abs(g.dx) > 8 && Math.abs(g.dx) > Math.abs(g.dy) * 1.4,
      onPanResponderGrant: () => {
        posicao.stopAnimation();
        interromper();
        setEstado((e) => comecarArrasto(e));
        gestoInicio.current = posicaoAtual.current;
      },
      onPanResponderMove: (_, g) => {
        const l = larguraRef.current || 1;
        const bruto = gestoInicio.current - g.dx / l;
        // Rubber band nas pontas: arrastar além da primeira/última
        // cena resiste, ensinando o limite sem texto.
        const comResistencia = bruto < 0
          ? bruto * 0.32
          : bruto > TOTAL_CENAS - 1
            ? TOTAL_CENAS - 1 + (bruto - (TOTAL_CENAS - 1)) * 0.32
            : bruto;
        posicao.setValue(comResistencia);
      },
      onPanResponderRelease: (_, g) => {
        if (Math.abs(g.dx) > 8) ultimoArrasto.current = Date.now();
        const l = larguraRef.current || 1;
        // Velocidade do dedo em cenas/segundo (positivo = avançando).
        const velocidade = (-g.vx * 1000) / l;
        const novo = soltarArrasto(estadoRef.current, posicaoAtual.current, velocidade);
        setEstado(novo);
        progresso.setValue(0);
        irPara(novo.cena, velocidade);
      },
      onPanResponderTerminate: () => {
        irPara(estadoRef.current.cena);
      },
    }),
  ).current;
  const gestoInicio = useRef(0);
  const ultimoArrasto = useRef(0);

  const totalArtigos = leisLista.reduce((n, lei) => n + lei.artigos.length, 0);
  const cenaAtiva = estado.cena;

  return (
    <View
      style={estilos.card}
      onLayout={(e) => {
        setLargura(e.nativeEvent.layout.width);
        larguraRef.current = e.nativeEvent.layout.width;
      }}
      accessibilityLabel={`Conheça a Lexia: cena ${cenaAtiva + 1} de ${TOTAL_CENAS}. ${ROTULOS[cenaAtiva]}`}
    >
      {/* Sem marca d'água: o § gigante de fonte saiu com a logo
          antiga e o símbolo novo em marca d'água virava placa na
          borda do card (prova 2027-01-02). P5/P8: o card já tem
          seu efeito forte; a logo mora no topo do login. */}
      <View style={estilos.progressoLinha}>
        {ROTULOS.map((rotulo, i) => (
          <Pressable
            key={rotulo}
            onPress={() => tocarSegmentoAgora(i)}
            accessibilityRole="button"
            accessibilityLabel={`Ver cena ${i + 1}: ${rotulo.slice(4).toLowerCase()}`}
            accessibilityState={{ selected: i === cenaAtiva }}
            style={estilos.segmentoToque}
          >
            <View style={estilos.segmentoTrilha}>
              <Animated.View
                style={[
                  estilos.segmentoPreenchimento,
                  {
                    transform: [{
                      scaleX: i < cenaAtiva
                        ? 1
                        : i > cenaAtiva
                          ? 0
                          : reduzido || estado.interagindo
                            ? 1
                            : progresso,
                    }],
                  },
                ]}
              />
            </View>
          </Pressable>
        ))}
      </View>

      <View {...gesto.panHandlers}>
        <Pressable
          onPress={() => {
            // Clique que sobrou do fim de um arrasto não avança de novo.
            if (Date.now() - ultimoArrasto.current < 350) return;
            interromper();
            progresso.setValue(0);
            const novo = tocarCard(estadoRef.current);
            setEstado(novo);
            irPara(estadoRef.current.cena === TOTAL_CENAS - 1 ? TOTAL_CENAS : novo.cena);
          }}
          accessibilityRole="button"
          accessibilityLabel="Avançar para a próxima cena"
        >
          <Animated.View
            style={[
              estilos.trilha,
              {
                width: largura > 0 ? largura * (TOTAL_CENAS + 1) : undefined,
                transform: [{
                  translateX: largura > 0
                    ? Animated.multiply(posicao, -largura)
                    : 0,
                }],
              },
            ]}
          >
            {[0, 1, 2, 3, 0].map((cena, i) => (
              <View key={i} style={[estilos.cena, largura > 0 && { width: largura }]}>
                <Cena indice={cena} ativa={cena === cenaAtiva} totalArtigos={totalArtigos} />
              </View>
            ))}
          </Animated.View>
        </Pressable>
      </View>
    </View>
  );
}

// Cada cena: título forte + mini-UI real do produto. A mini-UI entra
// em cascata curta quando a cena fica ativa (a prova "acontece" na
// frente da pessoa); nas cenas vizinhas fica parada, sem custo.
function Cena({ indice, ativa, totalArtigos }: {
  indice: number;
  ativa: boolean;
  totalArtigos: number;
}) {
  const { cores, estilos } = useTemaEstilos(criarEstilos);
  const { width: larguraTela } = useWindowDimensions();
  // Celular estreito (<360): título um degrau menor para a frase
  // não quebrar feio nem estourar o card (sem corte em largura
  // nenhuma; o texto continua podendo quebrar se a fonte crescer).
  const tituloEstilo = larguraTela < 360
    ? [estilos.titulo, { fontSize: 28, lineHeight: 33 }]
    : estilos.titulo;
  const marcaTamanho = larguraTela < 360 ? 28 : 33;
  const chave = ativa ? "ativa" : "parada";
  if (indice === 0) {
    return (
      <View>
        <Text style={estilos.rotulo}>{ROTULOS[0]}</Text>
        <Text style={tituloEstilo}>A lei certa,</Text>
        <View style={estilos.tituloLinha}>
          <Text style={tituloEstilo}>sem</Text>
          {/* O único marca-texto da tela (P8). */}
          <Marca tamanho={marcaTamanho} cor={cores.tinta}>labirinto.</Marca>
        </View>
        <View key={chave}>
          <Entrada indice={0} distancia={10}>
            <View style={estilos.buscaMini}>
              <Icone nome="busca" tamanho={17} cor={cores.tinta3} />
              <Text style={estilos.buscaMiniTexto} numberOfLines={1}>
                comprei online e quero devolver
              </Text>
            </View>
          </Entrada>
          <Entrada indice={2} distancia={14} variante="revela">
            <View style={estilos.prova}>
              <View style={estilos.provaTopo}>
                <Text style={estilos.provaSigla}>CDC · Art. 49</Text>
                <Text style={estilos.provaFonte}>Planalto · fonte oficial</Text>
              </View>
              <Text style={estilos.provaTexto} numberOfLines={3}>
                O consumidor pode desistir do contrato, no prazo de 7 dias,
                quando a contratação ocorrer fora do estabelecimento comercial.
              </Text>
            </View>
          </Entrada>
        </View>
      </View>
    );
  }
  if (indice === 1) {
    return (
      <View>
        <Text style={estilos.rotulo}>{ROTULOS[1]}</Text>
        <Text style={tituloEstilo}>Ler hoje,</Text>
        <Text style={tituloEstilo}>lembrar na prova.</Text>
        <View key={chave}>
          <Entrada indice={0} distancia={10}>
            <View style={estilos.revisaoMini}>
              <View style={estilos.provaTopo}>
                <Text style={estilos.revisaoRotulo}>REVISÃO DE HOJE</Text>
                <Text style={estilos.provaFonte}>3 artigos</Text>
              </View>
              <Text style={estilos.revisaoPergunta}>
                Qual o prazo para desistir de uma compra online?
              </Text>
              <View style={estilos.revisaoOpcoes}>
                <View style={[estilos.revisaoOpcao, estilos.revisaoOpcaoCerta]}>
                  <Icone nome="check" tamanho={14} cor={cores.verde} espessura={2.6} />
                  <Text style={estilos.revisaoOpcaoTexto}>7 dias · CDC, Art. 49</Text>
                </View>
                <View style={estilos.revisaoOpcao}>
                  <Text style={[estilos.revisaoOpcaoTexto, estilos.revisaoOpcaoApagada]}>30 dias</Text>
                </View>
              </View>
              {/* O trecho da lei fica à vista na questão: conferir na
                  fonte faz parte do estudo, não é enfeite. */}
              <Text style={estilos.trechoLei} numberOfLines={2}>
                “O consumidor pode desistir do contrato, no prazo de 7 dias…”
              </Text>
              <Text style={estilos.trechoFonte}>CDC · Art. 49 · texto do Planalto</Text>
              <View style={estilos.medidorTrilha}>
                <View style={estilos.medidorPreenchimento} />
              </View>
            </View>
          </Entrada>
        </View>
      </View>
    );
  }
  if (indice === 2) {
    return (
      <View>
        <Text style={estilos.rotulo}>{ROTULOS[2]}</Text>
        <Text style={tituloEstilo}>Resposta sem fonte</Text>
        <Text style={tituloEstilo}>não vale nada.</Text>
        <View key={chave}>
          <Entrada indice={0} distancia={10} variante="lado">
            <View style={estilos.perguntaMini}>
              <Icone nome="spark" tamanho={16} cor={cores.ia} />
              <Text style={estilos.perguntaMiniTexto}>Posso devolver em 7 dias?</Text>
            </View>
          </Entrada>
          <Entrada indice={2} distancia={14} variante="revela">
            <View style={estilos.respostaMini}>
              <Text style={estilos.respostaMiniTexto}>
                Pode. Comprando fora da loja, você tem 7 dias para desistir,
                sem precisar justificar.
              </Text>
              {/* Chip só de estado real (P5): a fonte citada da resposta. */}
              <View style={estilos.fonteChip}>
                <Icone nome="selo" tamanho={13} cor={cores.verde} />
                <Text style={estilos.fonteChipTexto}>CDC · Art. 49 · Planalto</Text>
              </View>
            </View>
          </Entrada>
        </View>
      </View>
    );
  }
  return (
    <View>
      <Text style={estilos.rotulo}>{ROTULOS[3]}</Text>
      <Text style={tituloEstilo}>Salvou aqui,</Text>
      <Text style={tituloEstilo}>está lá também.</Text>
      <View key={chave}>
        <Entrada indice={0} distancia={10}>
          <View style={estilos.salvosMini}>
            <View style={estilos.salvoLinha}>
              <View style={estilos.salvoIcone}>
                <Icone nome="salvos" tamanho={17} cor={cores.douradoTinta} espessura={2.2} />
              </View>
              <View style={estilos.salvoTextos}>
                <Text style={estilos.salvoTitulo} numberOfLines={1}>
                  CDC · Art. 49 — direito de arrependimento
                </Text>
                <Text style={estilos.salvoSub}>Salvo neste aparelho</Text>
              </View>
            </View>
            <View style={estilos.salvoDivisor} />
            <View style={estilos.salvoLinha}>
              <View style={[estilos.salvoIcone, estilos.salvoIconeVerde]}>
                <Icone nome="check" tamanho={15} cor={cores.verde} espessura={2.6} />
              </View>
              <View style={estilos.salvoTextos}>
                <Text style={estilos.salvoTitulo} numberOfLines={1}>
                  Guardado na sua conta
                </Text>
              </View>
            </View>
          </View>
        </Entrada>
      </View>
      {/* Números reais do pacote instalado (contados dos dados, não
          texto fixo): fecham a micro-história com a prova de escala. */}
      <View style={estilos.numeros}>
        <View style={estilos.numero}>
          <NumeroContando valor={leisLista.length} style={estilos.numeroValor} />
          <Text style={estilos.numeroRotulo}>leis</Text>
        </View>
        <View style={estilos.divisor} />
        <View style={estilos.numero}>
          <NumeroContando
            valor={totalArtigos}
            formatar={(n) => Math.round(n).toLocaleString("pt-BR")}
            style={estilos.numeroValor}
          />
          <Text style={estilos.numeroRotulo}>artigos</Text>
        </View>
        <View style={estilos.divisor} />
        <View style={estilos.numero}>
          <Text style={estilos.numeroValor}>Planalto</Text>
          <Text style={estilos.numeroRotulo}>texto oficial</Text>
        </View>
      </View>
    </View>
  );
}

const criarEstilos = (cores: Paleta) => StyleSheet.create({
  card: {
    marginTop: 14, minHeight: 432, overflow: "hidden",
    paddingTop: 16, paddingBottom: 48,
    // Borda fina: no escuro o card é cinza sobre preto (não marinho)
    // e precisa da borda para não sumir no fundo.
    borderRadius: 34, backgroundColor: cores.heroi,
    borderWidth: 1, borderColor: cores.vidroBorda,
  },
  progressoLinha: {
    flexDirection: "row", gap: 6, paddingHorizontal: 24,
  },
  segmentoToque: { flex: 1, minHeight: 24, justifyContent: "center" },
  segmentoTrilha: {
    height: 4, borderRadius: 2, overflow: "hidden",
    backgroundColor: "rgba(238,241,247,0.22)",
  },
  segmentoPreenchimento: {
    height: "100%", width: "100%", borderRadius: 2,
    backgroundColor: cores.dourado, transformOrigin: "left center",
  },
  trilha: { flexDirection: "row" },
  cena: { paddingHorizontal: 24, paddingTop: 10 },
  rotulo: {
    fontFamily: fontes.interfaceNegrito, fontSize: 11, lineHeight: 15, letterSpacing: 1.1,
    color: cores.sobreMarinho2, includeFontPadding: false,
  },
  titulo: {
    fontFamily: fontes.interfaceForte, fontSize: 33, lineHeight: 38,
    letterSpacing: -1.1, color: "#f7f2e6", marginTop: 8, includeFontPadding: false,
  },
  tituloLinha: { flexDirection: "row", alignItems: "baseline", flexWrap: "wrap", gap: 10 },
  buscaMini: {
    marginTop: 16, minHeight: 46, flexDirection: "row", alignItems: "center", gap: 10,
    paddingHorizontal: 16, borderRadius: 999, backgroundColor: cores.superficie,
  },
  buscaMiniTexto: {
    flex: 1, fontFamily: fontes.interfaceMedia, fontSize: 14, lineHeight: 19,
    color: cores.tinta, includeFontPadding: false,
  },
  prova: {
    marginTop: 12, padding: 16, borderRadius: 20,
    backgroundColor: "rgba(247,242,230,0.08)",
    borderWidth: 1, borderColor: "rgba(247,242,230,0.16)",
  },
  provaTopo: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", gap: 10 },
  provaSigla: {
    fontFamily: fontes.interfaceNegrito, fontSize: 11, lineHeight: 15, letterSpacing: 0.8,
    color: cores.douradoClaro, flexShrink: 1, includeFontPadding: false,
  },
  provaFonte: {
    fontFamily: fontes.interfaceMedia, fontSize: 11, lineHeight: 15,
    color: cores.sobreMarinho2, flexShrink: 1, textAlign: "right", includeFontPadding: false,
  },
  provaTexto: {
    fontFamily: fontes.lei, fontSize: 15, lineHeight: 22,
    color: "#f7f2e6", marginTop: 8,
  },
  perguntaMini: {
    marginTop: 16, alignSelf: "flex-start", maxWidth: "100%", flexDirection: "row", alignItems: "center", gap: 8,
    paddingHorizontal: 14, paddingVertical: 11, borderRadius: 999,
    backgroundColor: cores.iaFundo,
  },
  perguntaMiniTexto: {
    fontFamily: fontes.interfaceNegrito, fontSize: 14, lineHeight: 19,
    color: cores.tinta, flexShrink: 1, includeFontPadding: false,
  },
  respostaMini: {
    marginTop: 12, padding: 16, borderRadius: 20, backgroundColor: cores.superficie,
  },
  respostaMiniTexto: {
    fontFamily: fontes.interface, fontSize: 14.5, lineHeight: 21, color: cores.tinta,
  },
  fonteChip: {
    marginTop: 12, alignSelf: "flex-start", flexDirection: "row", alignItems: "center", gap: 6,
    paddingHorizontal: 10, paddingVertical: 5, borderRadius: 999,
    backgroundColor: cores.verdeFundo, borderWidth: 1, borderColor: cores.verdeBorda,
  },
  fonteChipTexto: {
    fontFamily: fontes.interfaceNegrito, fontSize: 11.5, lineHeight: 16,
    color: cores.verde, flexShrink: 1, includeFontPadding: false,
  },
  revisaoMini: {
    marginTop: 16, padding: 14, borderRadius: 20, backgroundColor: cores.superficie,
  },
  revisaoRotulo: {
    fontFamily: fontes.interfaceNegrito, fontSize: 11, lineHeight: 15, letterSpacing: 0.8,
    color: cores.tinta3, flexShrink: 1, includeFontPadding: false,
  },
  revisaoPergunta: {
    fontFamily: fontes.interfaceNegrito, fontSize: 15, lineHeight: 21,
    color: cores.tinta, marginTop: 8,
  },
  revisaoOpcoes: { flexDirection: "row", flexWrap: "wrap", gap: 8, marginTop: 12 },
  revisaoOpcao: {
    flexDirection: "row", alignItems: "center", gap: 6,
    paddingHorizontal: 12, paddingVertical: 9, borderRadius: 999,
    borderWidth: 1, borderColor: cores.linha, backgroundColor: cores.fundo,
  },
  revisaoOpcaoCerta: { borderColor: cores.verdeBorda, backgroundColor: cores.verdeFundo },
  revisaoOpcaoTexto: {
    fontFamily: fontes.interfaceNegrito, fontSize: 12.5, lineHeight: 17,
    color: cores.tinta, flexShrink: 1, includeFontPadding: false,
  },
  revisaoOpcaoApagada: { color: cores.tinta3 },
  medidorTrilha: {
    marginTop: 14, height: 5, borderRadius: 99, backgroundColor: cores.vidroTrilha,
    overflow: "hidden",
  },
  medidorPreenchimento: {
    height: "100%", width: "62%", borderRadius: 99, backgroundColor: cores.verdeForte,
  },
  trechoLei: {
    fontFamily: fontes.lei, fontSize: 13.5, lineHeight: 19,
    color: cores.tinta2, marginTop: 12,
  },
  trechoFonte: {
    fontFamily: fontes.interfaceMedia, fontSize: 11, lineHeight: 15,
    color: cores.tinta3, marginTop: 3, includeFontPadding: false,
  },
  salvosMini: {
    marginTop: 16, padding: 14, borderRadius: 20, backgroundColor: cores.superficie,
  },
  salvoLinha: { flexDirection: "row", alignItems: "center", gap: 12 },
  salvoIcone: {
    width: 38, height: 38, borderRadius: 13, alignItems: "center", justifyContent: "center",
    backgroundColor: cores.ambarFundo,
  },
  salvoIconeVerde: { backgroundColor: cores.verdeFundo },
  salvoTextos: { flex: 1 },
  salvoTitulo: {
    fontFamily: fontes.interfaceNegrito, fontSize: 14, lineHeight: 19, color: cores.tinta,
  },
  salvoSub: {
    fontFamily: fontes.interface, fontSize: 12, lineHeight: 16, color: cores.tinta3, marginTop: 1,
  },
  salvoDivisor: { height: 1, backgroundColor: cores.linha, marginVertical: 12 },
  numeros: {
    flexDirection: "row", alignItems: "stretch", gap: 14,
    marginTop: 18, paddingTop: 16,
    borderTopWidth: 1, borderTopColor: "rgba(238,241,247,0.16)",
  },
  numero: { flex: 1 },
  numeroValor: {
    fontFamily: fontes.interfaceForte, fontSize: 17, lineHeight: 22, color: "#f7f2e6",
    fontVariant: ["tabular-nums"], includeFontPadding: false,
  },
  numeroRotulo: {
    fontFamily: fontes.interface, fontSize: 11, lineHeight: 15,
    color: cores.sobreMarinho2, marginTop: 2,
  },
  divisor: { width: 1, backgroundColor: "rgba(238,241,247,0.16)" },
});
