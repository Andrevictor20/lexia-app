// Primitivas de motion premium da Lexia (0.1.4).
// Skills aprendizagem_design_motion + d3-motion-replica, padrões:
// P1 interrompível é o nº 1 (retoma da posição/velocidade atuais),
// P2 spring real com nome e função, P3 sem glow decorativo,
// P5 chip só para estado real, P8 um efeito forte por tela.
// Premium aqui é física consistente + interrupção suave + 60fps:
// só transform/opacity no driver nativo, nenhuma dependência nova
// (APK continua enxuto) e reduced-motion sempre respeitado.
import React, { useEffect, useRef, useState } from "react";
import {
  AccessibilityInfo, Animated, Modal, PanResponder, Pressable, StyleSheet, View,
  type PressableProps, type StyleProp, type ViewStyle,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { cores, raios, sombraFlutuante } from "../tema/tokens";

// Springs nomeados da d3-motion-replica (valores de partida, calibragem
// fina é no aparelho): press imediato, snappy decisivo, suave viagem
// macia, gesto herda a velocidade do dedo, pop alegria contida.
export const molas = {
  press: { stiffness: 500, damping: 32, mass: 0.8 },
  snappy: { stiffness: 400, damping: 30, mass: 1 },
  suave: { stiffness: 260, damping: 28, mass: 1 },
  gesto: { stiffness: 320, damping: 30, mass: 1 },
  pop: { stiffness: 380, damping: 18, mass: 0.9 },
} as const;
export type Mola = (typeof molas)[keyof typeof molas];

// Reduced-motion lido uma vez e ouvido por mudança: consultar a
// AccessibilityInfo a cada animação atrasava o primeiro frame.
let reduzidoCache: boolean | null = null;
const ouvintes = new Set<(v: boolean) => void>();
AccessibilityInfo.isReduceMotionEnabled().then((v) => {
  reduzidoCache = v;
  ouvintes.forEach((f) => f(v));
}).catch(() => {});
AccessibilityInfo.addEventListener("reduceMotionChanged", (v) => {
  reduzidoCache = v;
  ouvintes.forEach((f) => f(v));
});

export function useMovimentoReduzido(): boolean {
  const [reduzido, setReduzido] = useState(reduzidoCache ?? false);
  useEffect(() => {
    if (reduzidoCache != null) setReduzido(reduzidoCache);
    ouvintes.add(setReduzido);
    return () => { ouvintes.delete(setReduzido); };
  }, []);
  return reduzido;
}

// Mola interrompível: trocar o alvo no meio retoma da posição e da
// velocidade atuais (o Animated.spring preserva a velocidade corrente).
export function animarMola(
  valor: Animated.Value,
  para: number,
  mola: Mola,
  reduzido: boolean,
  velocidade?: number,
) {
  if (reduzido) {
    return Animated.timing(valor, { toValue: para, duration: 120, useNativeDriver: true });
  }
  return Animated.spring(valor, {
    toValue: para, ...mola, velocity: velocidade, useNativeDriver: true,
  });
}

const PressableAnimado = Animated.createAnimatedComponent(Pressable);

// Toque premium: resposta imediata no touch down (escala sutil com
// spring.press) e assentamento macio ao soltar, interrompível a
// qualquer instante. Substitui a escala instantânea de `pressionado`.
export function Toque({
  escala = 0.97,
  opacidade = 1,
  style,
  onPressIn,
  onPressOut,
  children,
  ...resto
}: Omit<PressableProps, "style"> & {
  escala?: number;
  opacidade?: number;
  style?: StyleProp<ViewStyle>;
}) {
  const reduzido = useMovimentoReduzido();
  const progresso = useRef(new Animated.Value(0)).current;
  const ir = (para: number) =>
    animarMola(progresso, para, molas.press, reduzido).start();
  return (
    <PressableAnimado
      {...resto}
      onPressIn={(e) => { ir(1); onPressIn?.(e); }}
      onPressOut={(e) => { ir(0); onPressOut?.(e); }}
      style={[
        style,
        {
          opacity: progresso.interpolate({ inputRange: [0, 1], outputRange: [1, opacidade] }),
          transform: [
            { scale: progresso.interpolate({ inputRange: [0, 1], outputRange: [1, escala] }) },
          ],
        },
      ]}
    >
      {children}
    </PressableAnimado>
  );
}

// Entrada de conteúdo com stagger contido: micro-cascata de 28ms por
// item, teto de ~170ms, viagem curta de baixo + fade com spring.suave.
// Interrompível por troca de tela; reduced-motion vira fade curto.
export function Entrada({
  indice = 0,
  distancia = 12,
  style,
  children,
}: {
  indice?: number;
  distancia?: number;
  style?: StyleProp<ViewStyle>;
  children: React.ReactNode;
}) {
  const reduzido = useMovimentoReduzido();
  const progresso = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    const atraso = reduzido ? 0 : Math.min(indice, 6) * 28;
    const anim = Animated.sequence([
      Animated.delay(atraso),
      animarMola(progresso, 1, molas.suave, reduzido),
    ]);
    anim.start();
    return () => anim.stop();
  }, [indice, progresso, reduzido]);
  return (
    <Animated.View
      style={[
        style,
        {
          opacity: progresso,
          transform: [
            { translateY: progresso.interpolate({ inputRange: [0, 1], outputRange: [reduzido ? 0 : distancia, 0] }) },
          ],
        },
      ]}
    >
      {children}
    </Animated.View>
  );
}

// Pop contido quando um estado muda (salvar, selecionar, ícone ativo):
// escala 1 → 1,14 → 1 com spring.pop, sem bounce de desenho animado.
export function PopAoMudar({
  chave,
  children,
}: {
  chave: string | number | boolean;
  children: React.ReactNode;
}) {
  const reduzido = useMovimentoReduzido();
  const escala = useRef(new Animated.Value(1)).current;
  const primeira = useRef(true);
  useEffect(() => {
    if (primeira.current) { primeira.current = false; return; }
    if (reduzido) return;
    Animated.sequence([
      animarMola(escala, 1.12, molas.pop, reduzido),
      animarMola(escala, 1, molas.pop, reduzido),
    ]).start();
  }, [chave, escala, reduzido]);
  return <Animated.View style={{ transform: [{ scale: escala }] }}>{children}</Animated.View>;
}

// Anel de foco da busca: borda marinho que acende com mola ao focar e
// apaga ao sair, sem mexer no layout (overlay absoluto, sem elevation
// sobre translúcido — defeito da 0.1.1 não volta).
export function AnelFoco({ focado, cor = cores.marinho, raio = raios.pilula }: { focado: boolean; cor?: string; raio?: number }) {
  const reduzido = useMovimentoReduzido();
  const progresso = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    animarMola(progresso, focado ? 1 : 0, molas.snappy, reduzido).start();
  }, [focado, progresso, reduzido]);
  return (
    <Animated.View
      pointerEvents="none"
      style={{
        position: "absolute", top: 0, left: 0, right: 0, bottom: 0,
        borderRadius: raio, borderWidth: 1.5, borderColor: cor,
        opacity: progresso,
        transform: [
          { scale: progresso.interpolate({ inputRange: [0, 1], outputRange: [0.995, 1] }) },
        ],
      }}
    />
  );
}

// Folha premium reutilizável (spark, sumário, Aa, discursiva, plano):
// sobe da base com spring.suave, véu acompanha, arrastar segue o dedo
// 1:1 com rubber band para cima, soltar decide por posição E
// velocidade (flick fecha mesmo curto; lento e curto volta com mola
// herdando a velocidade). Fechar pelo véu/X acelera a saída (65–75%
// da entrada). Conteúdo entra em stagger curto após o pouso.
// Registro das folhas abertas (0.5.0): o BackHandler do App consulta
// o topo antes de desempilhar a navegação, então o voltar do Android
// fecha a folha interna (sumário, Aa, discursiva, aviso, spark)
// antes da tela. O Modal também chama onRequestClose no back; o
// registro é a garantia quando o evento chega ao JS primeiro.
const folhasAbertas: { id: string; fechar: () => void }[] = [];
export function fecharFolhaDoTopo(): boolean {
  const topo = folhasAbertas[folhasAbertas.length - 1];
  if (!topo) return false;
  topo.fechar();
  return true;
}
export function registrarFolha(id: string, fechar: () => void) {
  const entrada = { id, fechar };
  folhasAbertas.push(entrada);
  return () => {
    const i = folhasAbertas.indexOf(entrada);
    if (i >= 0) folhasAbertas.splice(i, 1);
  };
}

export function Folha({
  aberta,
  aoFechar,
  alturaMaxima = "88%",
  children,
}: {
  aberta: boolean;
  aoFechar: () => void;
  alturaMaxima?: string;
  children: React.ReactNode | ((fechar: () => void) => React.ReactNode);
}) {
  const insets = useSafeAreaInsets();
  const reduzido = useMovimentoReduzido();
  const [montada, setMontada] = useState(false);
  const progresso = useRef(new Animated.Value(0)).current;
  const arrasto = useRef(new Animated.Value(0)).current;
  const fechando = useRef(false);

  useEffect(() => {
    if (aberta) {
      fechando.current = false;
      setMontada(true);
      arrasto.setValue(0);
      animarMola(progresso, 1, molas.suave, reduzido).start();
    } else if (montada && !fechando.current) {
      // Pai fechou por fora (tocar artigo no sumário, "Entendi", ir ao
      // Plano): a folha sai animada igual, nunca fica presa na tela.
      fechando.current = true;
      Animated.timing(progresso, {
        toValue: 0, duration: reduzido ? 110 : 190, useNativeDriver: true,
      }).start(({ finished }) => {
        if (finished) { setMontada(false); arrasto.setValue(0); }
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [aberta, progresso, arrasto, reduzido]);

  const concluirFecho = () => {
    setMontada(false);
    progresso.setValue(0);
    arrasto.setValue(0);
    aoFechar();
  };

  const fecharAnimado = () => {
    if (fechando.current) return;
    fechando.current = true;
    Animated.timing(progresso, {
      toValue: 0, duration: reduzido ? 110 : 190, useNativeDriver: true,
    }).start(({ finished }) => { if (finished) concluirFecho(); });
  };

  const idFolha = React.useId();
  const fecharRef = useRef<() => void>(() => {});
  fecharRef.current = () => fecharAnimado();
  useEffect(() => {
    if (!aberta) return;
    return registrarFolha(idFolha, () => fecharRef.current());
  }, [aberta, idFolha]);

  const gesto = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: (_, g) =>
        Math.abs(g.dy) > 6 && Math.abs(g.dy) > Math.abs(g.dx),
      onPanResponderMove: (_, g) => {
        // 1:1 para baixo; para cima, resistência elástica (rubber band).
        arrasto.setValue(g.dy >= 0 ? g.dy : g.dy * 0.18);
      },
      onPanResponderRelease: (_, g) => {
        if (g.dy > 110 || g.vy > 0.65) {
          fechando.current = true;
          // Saída herda a velocidade do dedo: flick sai rápido.
          Animated.spring(arrasto, {
            toValue: 640, stiffness: 300, damping: 34, mass: 1,
            velocity: Math.max(g.vy, 0.4), useNativeDriver: true,
          }).start(({ finished }) => { if (finished) concluirFecho(); });
        } else {
          Animated.spring(arrasto, {
            toValue: 0, ...molas.gesto, velocity: g.vy, useNativeDriver: true,
          }).start();
        }
      },
      onPanResponderTerminate: () => {
        Animated.spring(arrasto, { toValue: 0, ...molas.gesto, useNativeDriver: true }).start();
      },
    }),
  ).current;

  if (!montada) return null;
  const deslocamento = Animated.add(
    progresso.interpolate({ inputRange: [0, 1], outputRange: [640, 0] }),
    arrasto,
  );
  const opacidadeVeu = Animated.multiply(
    progresso,
    arrasto.interpolate({ inputRange: [0, 320], outputRange: [1, 0.25], extrapolate: "clamp" }),
  );
  return (
    <Modal visible transparent animationType="none" onRequestClose={fecharAnimado}>
      <Animated.View style={[estilos.veu, { opacity: opacidadeVeu }]}>
        <Pressable style={{ flex: 1 }} onPress={fecharAnimado} accessibilityLabel="Fechar" />
      </Animated.View>
      <Animated.View
        style={[
          estilos.folha,
          {
            maxHeight: alturaMaxima as ViewStyle["maxHeight"],
            paddingBottom: insets.bottom + 24,
            transform: [{ translateY: deslocamento }],
          },
        ]}
      >
        <View style={estilos.zonaArrasto} {...gesto.panHandlers}>
          <View style={estilos.alca} />
        </View>
        {typeof children === "function" ? children(fecharAnimado) : children}
      </Animated.View>
    </Modal>
  );
}

const estilos = StyleSheet.create({
  veu: { flex: 1, backgroundColor: "rgba(7,19,38,0.42)" },
  folha: {
    backgroundColor: cores.superficie,
    borderTopLeftRadius: raios.folha, borderTopRightRadius: raios.folha,
    borderTopWidth: 1, borderTopColor: cores.vidroLuz,
    paddingHorizontal: 20, paddingTop: 12, ...sombraFlutuante,
  },
  zonaArrasto: { paddingVertical: 8, marginTop: -8, marginHorizontal: -20 },
  alca: {
    width: 44, height: 5, borderRadius: 99, alignSelf: "center", marginBottom: 12,
    backgroundColor: "rgba(11,36,71,0.26)",
  },
});

// Número-herói que conta uma vez ao montar (600ms, spring.suave via
// valor animado): ensina "isto é a sua contagem real" sem texto.
// P16: não repete a cada visita nem anima em troca frequente; valor
// novo depois da montagem entra direto. Reduced-motion: valor final.
export function NumeroContando({
  valor,
  formatar = (n: number) => String(Math.round(n)),
  style,
}: {
  valor: number;
  formatar?: (n: number) => string;
  style?: StyleProp<import("react-native").TextStyle>;
}) {
  const reduzido = useMovimentoReduzido();
  const [mostrado, setMostrado] = useState(reduzido ? valor : 0);
  const montou = useRef(false);
  useEffect(() => {
    if (montou.current || reduzido) { setMostrado(valor); return; }
    montou.current = true;
    // rAF com desaceleração: texto não anima no driver nativo e a
    // regra da casa proíbe Animated em JS para transform/opacity.
    let quadro = 0;
    const inicio = Date.now();
    const passo = () => {
      const t = Math.min(1, (Date.now() - inicio) / 600);
      setMostrado(valor * (1 - Math.pow(1 - t, 3)));
      if (t < 1) quadro = requestAnimationFrame(passo);
    };
    quadro = requestAnimationFrame(passo);
    return () => cancelAnimationFrame(quadro);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [valor, reduzido]);
  return (
    <Animated.Text style={[{ fontVariant: ["tabular-nums"] }, style]}>
      {formatar(mostrado)}
    </Animated.Text>
  );
}

// Destaque guiado do artigo-alvo no leitor: anel marca-texto que
// pulsa duas vezes ao pousar e some, ensinando onde a busca pousou
// sem seta nem texto. Reduced-motion: anel parado e discreto.
export function PulsoAlvo() {
  const reduzido = useMovimentoReduzido();
  const progresso = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    if (reduzido) return;
    const anim = Animated.sequence([
      Animated.timing(progresso, { toValue: 1, duration: 420, useNativeDriver: true }),
      Animated.timing(progresso, { toValue: 0.25, duration: 320, useNativeDriver: true }),
      Animated.timing(progresso, { toValue: 1, duration: 420, useNativeDriver: true }),
      Animated.timing(progresso, { toValue: 0, duration: 520, useNativeDriver: true }),
    ]);
    anim.start();
    return () => anim.stop();
  }, [progresso, reduzido]);
  return (
    <Animated.View
      pointerEvents="none"
      style={{
        position: "absolute", top: 6, left: 0, right: 0, bottom: 6,
        borderRadius: raios.medio, borderWidth: 2, borderColor: cores.dourado,
        opacity: reduzido ? 0.35 : progresso,
        transform: [{
          scale: progresso.interpolate({ inputRange: [0, 1], outputRange: [0.995, 1] }),
        }],
      }}
    />
  );
}
