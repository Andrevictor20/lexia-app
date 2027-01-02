import React from "react";
import { Animated, StyleSheet, Text, View, type ViewStyle } from "react-native";
import { Entrada, PopAoMudar, Toque, animarMola, molas, useEsticaLiquida, useMovimentoReduzido } from "./motion";
import { espacos, fontes, raios, sombraCartao } from "../tema/tokens";
import type { Paleta } from "../tema/tokens";
import { useTema, useTemaEstilos } from "../tema/Tema";
import { dataBR, ehExemplo, pacote } from "../dados/pacote";
import type { Lei } from "../dados/tipos";
import { Icone } from "./Icones";
import { BotaoAffect } from "./affect";

// Componentes fiéis ao protótipo aprovado: appbar de vidro claro (blur só
// no flutuante), marca-texto atrás da palavra-chave (P8), sec-head com
// meta na mesma linha de base (auditoria regra 1/8), grupo de vidro com
// linhas finas, chip só para estado real (P5).

export const pressionado = { transform: [{ scale: 0.97 }] } as const;

export function Fundo() {
  const { cores } = useTemaEstilos(criarEstilos);
  // Fundo chapado do fallback opaco do protótipo: os halos sólidos
  // desenhavam arco duro no topo no aparelho (prints 31/12/2026).
  return <View pointerEvents="none" style={[StyleSheet.absoluteFill, { backgroundColor: cores.fundo }]} />;
}

export function Cabecalho({
  nome,
  marca,
  aoAbrirPerfil,
  perfilRotulo = "Entrar",
}: {
  nome?: string;
  marca?: boolean;
  aoAbrirPerfil?: () => void;
  perfilRotulo?: string;
}) {
  const { estilos } = useTemaEstilos(criarEstilos);
  return (
    <View style={estilos.appbar}>
      {marca ? (
        <Text style={estilos.wordmark}>
          Lex<Text style={estilos.wordmarkIa}>ia</Text>
        </Text>
      ) : (
        <Text style={estilos.nomeTela}>{nome}</Text>
      )}
      {aoAbrirPerfil && (
        // Uma porta só para a conta (0.6.0): o perfil. Sem selo no
        // cabeçalho e sem segunda porta para o plano aqui —
        // o plano mora dentro do perfil e no Estudar.
        <Toque
          onPress={aoAbrirPerfil}
          accessibilityRole="button"
          accessibilityLabel={perfilRotulo === "Conta" ? "Abrir seu perfil" : "Entrar e ver seu perfil"}
          style={estilos.perfilTag}
        >
          <PopAoMudar chave={perfilRotulo}>
          <View style={estilos.perfilAvatar}>
            <Text style={estilos.perfilAvatarTexto}>§</Text>
          </View>
          </PopAoMudar>
          <Text style={estilos.perfilTagTexto}>{perfilRotulo}</Text>
        </Toque>
      )}
    </View>
  );
}

// Herói de tela (P8): título forte + linha de contexto curta, o mesmo
// ritmo em Leis/Estudar/Salvos/Perfil — fim da hierarquia inconsistente.
export function TituloTela({ titulo, contexto }: { titulo: string; contexto?: string }) {
  const { estilos } = useTemaEstilos(criarEstilos);
  return (
    <Entrada indice={0}>
      <Text style={estilos.tituloTela}>{titulo}</Text>
      {!!contexto && <Text style={estilos.tituloContexto}>{contexto}</Text>}
    </Entrada>
  );
}

// Palavra com marca-texto amarelo atrás (faixa centrada na altura-x no
// protótipo; em RN o fundo do texto inline aproxima o efeito).
export function Marca({ children, tamanho = 34, cor }: { children: string; tamanho?: number; cor?: string }) {
  const { estilos } = useTemaEstilos(criarEstilos);
  // Faixa baixa atrás da palavra (0,72em do protótipo), não bloco cheio.
  // O marca-texto "passa" da esquerda para a direita ao entrar (P8: o
  // efeito forte da tela), com spring.suave e origem na esquerda.
  const reduzido = useMovimentoReduzido();
  const progresso = React.useRef(new Animated.Value(0)).current;
  React.useEffect(() => {
    const t = setTimeout(
      () => animarMola(progresso, 1, molas.suave, reduzido).start(),
      reduzido ? 0 : 120,
    );
    return () => clearTimeout(t);
  }, [progresso, reduzido]);
  return (
    <View style={estilos.marcaCaixa}>
      <Animated.View
        style={[
          estilos.marcaFaixa,
          {
            // Faixa ancorada na base da palavra (não desloca com
            // lineHeight/fontes): cobre a altura-x, termina acima
            // do descendente — o deslocamento visto no login.
            bottom: Math.round(tamanho * 0.04),
            height: Math.round(tamanho * 0.82),
            opacity: progresso.interpolate({ inputRange: [0, 0.25, 1], outputRange: [0, 1, 1] }),
            transform: [
              { scaleX: progresso.interpolate({ inputRange: [0, 1], outputRange: [0.05, 1] }) },
            ],
          },
        ]}
      />
      <Text style={[estilos.marcaPalavra, { fontSize: tamanho, lineHeight: Math.round(tamanho * 1.15) }, cor ? { color: cor } : null]}>{children}</Text>
    </View>
  );
}

export function SecHead({ titulo, meta }: { titulo: string; meta?: string }) {
  const { estilos } = useTemaEstilos(criarEstilos);
  return (
    <View style={estilos.secHead}>
      <Text style={estilos.secTitulo}>{titulo}</Text>
      {!!meta && <Text style={estilos.secMeta}>{meta}</Text>}
    </View>
  );
}

export function Grupo({ children, style }: { children: React.ReactNode; style?: ViewStyle }) {
  const { estilos } = useTemaEstilos(criarEstilos);
  return <View style={[estilos.grupo, style]}>{children}</View>;
}

export function Medidor({
  pct,
  cor,
  trilha,
}: {
  pct: number;
  cor?: string;
  trilha?: string;
}) {
  const { cores, estilos } = useTemaEstilos(criarEstilos);
  const corPreenchimento = cor ?? cores.marinho;
  // Preenchimento cresce com spring.suave via scaleX (driver nativo),
  // origem na esquerda; muda de valor retomando da posição atual (P1).
  const reduzido = useMovimentoReduzido();
  const progresso = React.useRef(new Animated.Value(0)).current;
  const [largura, setLargura] = React.useState(0);
  const alvo = Math.max(0, Math.min(100, pct)) / 100;
  React.useEffect(() => {
    // Progresso retoma da posição atual se o valor mudar no meio
    // (responder outra questão, leitura avançando): spring real,
    // sem reiniciar do zero nem esperar terminar (P1/P16).
    const anim = animarMola(progresso, alvo, molas.suave, reduzido);
    anim.start();
    return () => anim.stop();
  }, [alvo, progresso, reduzido]);
  return (
    <View
      style={[estilos.medidor, trilha ? { backgroundColor: trilha } : null]}
      onLayout={(e) => setLargura(e.nativeEvent.layout.width)}
      accessibilityRole="progressbar"
      accessibilityValue={{ min: 0, max: 100, now: Math.round(alvo * 100) }}
    >
      <Animated.View
        style={[
          estilos.medidorPreenchimento,
          { backgroundColor: corPreenchimento, transform: [{ scaleX: progresso }] },
        ]}
      />
      {largura > 0 && alvo > 0 ? (
        // Ponta acesa: ponto na cabeça do progresso viaja com a mola
        // e ensina onde a leitura/estudo parou, sem número novo.
        <Animated.View
          pointerEvents="none"
          style={{
            position: "absolute", top: -2, left: -4, width: 9, height: 9,
            borderRadius: 5, backgroundColor: corPreenchimento,
            borderWidth: 1.5, borderColor: cores.superficie,
            transform: [{
              translateX: progresso.interpolate({
                inputRange: [0, 1], outputRange: [0, largura],
              }),
            }],
          }}
        />
      ) : null}
    </View>
  );
}

export function Selo({
  texto,
  tom,
}: {
  texto: string;
  tom: "ambar" | "verde" | "dourado" | "vermelho";
}) {
  const { cores, estilos } = useTemaEstilos(criarEstilos);
  const mapa = {
    ambar: [cores.ambarFundo, cores.ambar],
    verde: [cores.verdeFundo, cores.verde],
    dourado: [cores.marcaSuave, cores.douradoTinta],
    vermelho: [cores.vermelhoFundo, cores.vermelho],
  } as const;
  const [fundo, cor] = mapa[tom];
  return (
    <View style={[estilos.selo, { backgroundColor: fundo }]}>
      <Text style={[estilos.seloTexto, { color: cor }]}>{texto}</Text>
    </View>
  );
}

// Segmentos: anatomia do Segmented Control gratuito do affectUI
// (MIT, pílula que desliza entre opções) adaptada ao RN; o fundo ativo
// DESLIZA com spring.snappy da posição atual (P1/P2), toque com press.
export function Segmentos<T extends string>({
  opcoes,
  valor,
  aoTrocar,
}: {
  opcoes: { id: T; nome: string; detalhe?: string }[];
  valor: T;
  aoTrocar: (v: T) => void;
}) {
  const { estilos } = useTemaEstilos(criarEstilos);
  const reduzido = useMovimentoReduzido();
  const [largura, setLargura] = React.useState(0);
  const indice = Math.max(0, opcoes.findIndex((o) => o.id === valor));
  const posicao = React.useRef(new Animated.Value(indice)).current;
  React.useEffect(() => {
    animarMola(posicao, indice, molas.snappy, reduzido).start();
  }, [indice, posicao, reduzido]);
  const estica = useEsticaLiquida(indice);
  const larguraItem = largura > 0 ? (largura - 8 - (opcoes.length - 1) * 4) / opcoes.length : 0;
  return (
    <View
      style={estilos.segmentos}
      onLayout={(e) => setLargura(e.nativeEvent.layout.width)}
    >
      {larguraItem > 0 && (
        <Animated.View
          pointerEvents="none"
          style={[
            estilos.segmentoIndicador,
            {
              width: larguraItem,
              transform: [
                { translateX: Animated.multiply(posicao, larguraItem + 4) },
                { scaleX: estica },
              ],
            },
          ]}
        />
      )}
      {opcoes.map((o) => {
        const ativo = o.id === valor;
        return (
          <Toque
            key={o.id}
            escala={0.98}
            onPress={() => aoTrocar(o.id)}
            accessibilityRole="tab"
            accessibilityState={{ selected: ativo }}
            style={estilos.segmento}
          >
            <Text style={[estilos.segmentoTexto, ativo && estilos.segmentoTextoAtivo]}>{o.nome}</Text>
            {!!o.detalhe && (
              <Text style={[estilos.segmentoDetalhe, ativo && estilos.segmentoDetalheAtivo]}>{o.detalhe}</Text>
            )}
          </Toque>
        );
      })}
    </View>
  );
}

export function Prova({ lei }: { lei?: Lei }) {
  const { cores, estilos } = useTemaEstilos(criarEstilos);
  return (
    <View style={estilos.prova}>
      <Icone nome="selo" tamanho={20} cor={cores.verde} />
      <View style={{ flex: 1 }}>
        <Text style={estilos.provaTitulo}>
          {ehExemplo ? "Conteúdo de exemplo" : "Fonte oficial · Planalto"}
        </Text>
        <Text style={estilos.provaTexto}>
          {ehExemplo
            ? "As leis reais ainda não foram geradas."
            : `Conferido em ${dataBR(lei?.conferido_em ?? "")} · leitura sem internet.`}
        </Text>
      </View>
    </View>
  );
}

// Áreas do app, na ordem da grade da tela Leis (3×4 com "Todas").
export const AREAS_LEI = [
  "Constitucional", "Consumidor", "Trabalho", "Civil", "Penal", "Processo",
  "Tributário", "Infância", "Administrativo", "Empresarial", "Social",
] as const;

// Sigla e área vêm da própria lei no pacote 0.2.0+ (sigla/categoria no
// JSON ou no manifest). Fallback para as 2 leis do pacote antigo e,
// por último, sigla derivada do apelido — nunca inventa área: sem
// categoria conhecida, a lei cai em "Outras" (só aparece em "Todas").
const CATEGORIA_NORMALIZADA: Record<string, string> = {
  constitucional: "Constitucional",
  consumidor: "Consumidor", consumerista: "Consumidor",
  trabalho: "Trabalho", trabalhista: "Trabalho",
  civil: "Civil",
  penal: "Penal", criminal: "Penal",
  processo: "Processo", processual: "Processo",
  tributario: "Tributário", "tributário": "Tributário", fiscal: "Tributário",
  infancia: "Infância", "infância": "Infância", "infancia e juventude": "Infância",
  "infância e juventude": "Infância",
  administrativo: "Administrativo", administrativa: "Administrativo",
  empresarial: "Empresarial", comercial: "Empresarial",
  social: "Social", previdenciario: "Social", "previdenciário": "Social",
  seguridade: "Social",
};

export function metaLei(lei: Lei): { sigla: string; area: string } {
  const doManifest = pacote.manifest.leis.find((m) => m.id === lei.id);
  const siglaBruta = (lei.sigla || doManifest?.sigla || "").trim();
  const categoriaBruta = (lei.categoria || doManifest?.categoria || "").trim();
  const area = CATEGORIA_NORMALIZADA[categoriaBruta.toLowerCase()] || categoriaBruta;
  if (siglaBruta || categoriaBruta) {
    return {
      sigla: siglaBruta || (lei.apelido || lei.titulo).slice(0, 3).toUpperCase(),
      area: area || "Outras",
    };
  }
  if (lei.id === "constituicao-federal") return { sigla: "CF", area: "Constitucional" };
  if (lei.id === "cdc") return { sigla: "CDC", area: "Consumidor" };
  return { sigla: (lei.apelido || lei.titulo).slice(0, 3).toUpperCase(), area: "Outras" };
}

export function LinhaLei({ lei, aoTocar, ultima }: { lei: Lei; aoTocar: () => void; ultima?: boolean }) {
  const { estilos } = useTemaEstilos(criarEstilos);
  const { sigla } = metaLei(lei);
  return (
    <Toque
      escala={0.99}
      opacidade={0.82}
      onPress={aoTocar}
      accessibilityRole="button"
      accessibilityLabel={`Abrir ${lei.apelido || lei.titulo}`}
      style={[estilos.linhaLei, !ultima && estilos.linhaDivisor]}
    >
      <View style={estilos.siglaTile}>
        <Text style={[estilos.siglaTexto, sigla.length > 3 && { fontSize: 11.5 }]}>{sigla}</Text>
      </View>
      <View style={{ flex: 1, minWidth: 0 }}>
        <Text style={estilos.linhaLeiNome} numberOfLines={2}>{lei.apelido || lei.titulo}</Text>
        <Text style={estilos.linhaLeiMeta}>
          <Text style={estilos.vigente}>Vigente</Text>
          {` · ${lei.artigos.length} artigos`}
        </Text>
      </View>
      <View style={estilos.linhaLeiEstado}>
        <Text style={estilos.linhaLeiData}>{dataBR(lei.conferido_em).slice(0, 5)}</Text>
      </View>
    </Toque>
  );
}

export function EstadoVazio({
  titulo,
  texto,
  acao,
  aoAgir,
  icone = "salvos",
  passos,
}: {
  titulo: string;
  texto?: string;
  acao?: string;
  aoAgir?: () => void;
  icone?: string;
  passos?: string[];
}) {
  const { cores, estilos } = useTemaEstilos(criarEstilos);
  return (
    <Entrada variante="escala">
    <View style={estilos.vazio}>
      <PopAoMudar chave={titulo}>
      <View style={estilos.vazioIcone}>
        <Icone nome={icone} tamanho={22} cor={cores.marinho} />
      </View>
      </PopAoMudar>
      <Text style={estilos.vazioTitulo}>{titulo}</Text>
      {!!texto && <Text style={estilos.vazioTexto}>{texto}</Text>}
      {!!passos?.length && (
        <View style={estilos.vazioPassos}>
          {passos.map((passo, i) => (
            <Entrada key={passo} indice={i + 1} variante="lado" distancia={10}>
            <View style={estilos.vazioPasso}>
              <View style={estilos.vazioPassoNumero}>
                <Text style={estilos.vazioPassoNumeroTexto}>{i + 1}</Text>
              </View>
              <Text style={estilos.vazioPassoTexto}>{passo}</Text>
            </View>
            </Entrada>
          ))}
        </View>
      )}
      {acao && aoAgir && (
        <BotaoAffect rotulo={acao} aoTocar={aoAgir} style={{ alignSelf: "flex-start", marginTop: 16 }} />
      )}
    </View>
    </Entrada>
  );
}

const criarEstilosComuns = (cores: Paleta) => StyleSheet.create({
  tela: { flex: 1, backgroundColor: cores.fundo },
  // Respiro final maior que barra de abas + spark somados: o último
  // item rola para cima dos flutuantes, nunca fica coberto (0.5.0).
  rolagem: { paddingHorizontal: espacos.margem, paddingBottom: 232 },
  rolagemOverlay: { paddingHorizontal: espacos.margem, paddingBottom: 148 },
});

// Tela/rolagem comuns já no tema vigente (claro/escuro).
export function useEstilosComuns() {
  const { cores } = useTema();
  return React.useMemo(() => criarEstilosComuns(cores), [cores]);
}

const criarEstilos = (cores: Paleta) => StyleSheet.create({
  halo: { position: "absolute", width: 340, height: 340, borderRadius: 170, opacity: 0.5 },
  haloDourado: { top: -190, right: -120, backgroundColor: "rgba(184,145,47,0.14)" },
  haloMarinho: { top: -210, left: -150, backgroundColor: "rgba(11,36,71,0.10)" },
  appbar: {
    minHeight: 64, flexDirection: "row", alignItems: "center", justifyContent: "space-between",
    gap: 12, paddingHorizontal: espacos.margem, paddingVertical: 8,
    backgroundColor: cores.superficie,
    borderBottomWidth: 1, borderBottomColor: cores.linha,
  },
  wordmark: { fontFamily: fontes.interfaceForte, fontSize: 24, letterSpacing: -0.7, color: cores.tinta },
  wordmarkIa: { color: cores.douradoTinta },
  nomeTela: { fontFamily: fontes.interfaceForte, fontSize: 22, letterSpacing: -0.5, color: cores.tinta },
  perfilTag: {
    minHeight: 48, flexDirection: "row", alignItems: "center", gap: 8,
    paddingLeft: 6, paddingRight: 16, borderRadius: raios.pilula,
    backgroundColor: cores.superficie2, borderWidth: 1, borderColor: cores.linha,
  },
  perfilAvatar: {
    width: 36, height: 36, borderRadius: 18, alignItems: "center", justifyContent: "center",
    backgroundColor: cores.heroi,
  },
  perfilAvatarTexto: { fontFamily: fontes.lei, fontSize: 18, color: cores.douradoClaro },
  perfilTagTexto: { fontFamily: fontes.interfaceNegrito, fontSize: 14, color: cores.tinta },
  tituloTela: {
    fontFamily: fontes.interfaceForte, fontSize: 30, lineHeight: 35,
    letterSpacing: -0.9, color: cores.tinta, marginTop: 20,
  },
  tituloContexto: {
    fontFamily: fontes.interface, fontSize: 14, lineHeight: 21,
    color: cores.tinta2, marginTop: 6,
  },
  marcaCaixa: { position: "relative", paddingHorizontal: 3, marginHorizontal: -3 },
  marcaFaixa: { position: "absolute", left: 0, right: 0, backgroundColor: cores.marca, borderRadius: 3, transformOrigin: "left center" },
  marcaPalavra: { fontFamily: fontes.interfaceForte, fontSize: 34, lineHeight: 38, letterSpacing: -1.1, color: cores.tinta, position: "relative", zIndex: 1 },
  secHead: {
    flexDirection: "row", alignItems: "baseline", justifyContent: "space-between",
    gap: 12, marginTop: espacos.secao, marginBottom: 12,
  },
  secTitulo: { fontFamily: fontes.interfaceForte, fontSize: 17, letterSpacing: -0.3, color: cores.tinta },
  secMeta: { fontFamily: fontes.interfaceMedia, fontSize: 12, color: cores.tinta2, textAlign: "right", flexShrink: 1 },
  grupo: {
    backgroundColor: cores.superficie, borderWidth: 1, borderColor: cores.linha,
    borderRadius: raios.cartao, paddingHorizontal: 16, ...sombraCartao,
  },
  medidor: { height: 5, borderRadius: 99, backgroundColor: cores.vidroTrilha },
  medidorPreenchimento: { height: "100%", width: "100%", borderRadius: 99, transformOrigin: "left center" },
  selo: { alignSelf: "flex-start", paddingHorizontal: 8, paddingVertical: 3, borderRadius: raios.pilula, borderWidth: 1, borderColor: cores.vidroBorda },
  seloTexto: { fontFamily: fontes.interfaceForte, fontSize: 11 },
  segmentos: {
    flexDirection: "row", gap: 4, padding: 4, marginTop: 12,
    backgroundColor: cores.vidroTrilha, borderWidth: 1, borderColor: cores.vidroBorda,
    borderRadius: 24,
  },
  segmento: { flex: 1, minHeight: 48, alignItems: "center", justifyContent: "center", borderRadius: 20, paddingVertical: 6, paddingHorizontal: 4 },
  segmentoIndicador: {
    position: "absolute", top: 4, bottom: 4, left: 4, borderRadius: 20,
    backgroundColor: cores.superficie, borderWidth: 1, borderColor: cores.linha,
  },
  segmentoTexto: { fontFamily: fontes.interfaceNegrito, fontSize: 13, color: cores.tinta2, textAlign: "center" },
  segmentoTextoAtivo: { color: cores.tinta },
  segmentoDetalhe: { fontFamily: fontes.interfaceMedia, fontSize: 12, color: cores.tinta3, marginTop: 2 },
  segmentoDetalheAtivo: { color: cores.douradoTinta },
  prova: {
    flexDirection: "row", gap: 12, padding: 14, marginTop: 16, borderRadius: raios.medio,
    backgroundColor: cores.verdeFundo, borderWidth: 1, borderColor: cores.verdeBorda,
  },
  provaTitulo: { fontFamily: fontes.interfaceNegrito, fontSize: 13, color: cores.tinta },
  provaTexto: { fontFamily: fontes.interface, fontSize: 13, lineHeight: 20, color: cores.tinta2, marginTop: 2 },
  linhaLei: { flexDirection: "row", gap: 12, alignItems: "center", paddingVertical: 12, minHeight: 64 },
  linhaDivisor: { borderBottomWidth: 1, borderBottomColor: cores.linha },
  siglaTile: {
    width: 44, height: 44, borderRadius: 14, alignItems: "center", justifyContent: "center",
    backgroundColor: cores.superficie2, borderWidth: 1, borderColor: cores.linha,
  },
  siglaTexto: { fontFamily: fontes.interfaceForte, fontSize: 13, letterSpacing: 0.2, color: cores.marinho },
  linhaLeiNome: { fontFamily: fontes.interfaceNegrito, fontSize: 15, lineHeight: 20, color: cores.tinta },
  linhaLeiMeta: { fontFamily: fontes.interface, fontSize: 13, color: cores.tinta2, marginTop: 2 },
  vigente: { fontFamily: fontes.interfaceNegrito, color: cores.verde },
  linhaLeiEstado: { minWidth: 76, alignItems: "flex-end", gap: 2 },
  linhaLeiData: { fontFamily: fontes.interfaceMedia, fontSize: 12, color: cores.tinta2 },
  vazio: {
    paddingVertical: 20, paddingHorizontal: 20, borderRadius: raios.cartao,
    backgroundColor: cores.superficie, borderWidth: 1, borderColor: cores.linha,
    ...sombraCartao,
  },
  vazioIcone: {
    width: 48, height: 48, borderRadius: 24, alignItems: "center", justifyContent: "center",
    backgroundColor: cores.superficie2, marginBottom: 14,
  },
  vazioTitulo: { fontFamily: fontes.interfaceForte, fontSize: 17, letterSpacing: -0.3, color: cores.tinta, marginBottom: 4 },
  vazioTexto: { fontFamily: fontes.interface, fontSize: 14, lineHeight: 21, color: cores.tinta2 },
  vazioPassos: { marginTop: 16, gap: 10 },
  vazioPasso: { flexDirection: "row", alignItems: "center", gap: 10, minHeight: 28 },
  vazioPassoNumero: {
    width: 24, height: 24, borderRadius: 12, alignItems: "center", justifyContent: "center",
    backgroundColor: cores.marcaSuave, borderWidth: 1, borderColor: cores.douradoClaro,
  },
  vazioPassoNumeroTexto: { fontFamily: fontes.interfaceForte, fontSize: 12, color: cores.douradoTinta },
  vazioPassoTexto: { flex: 1, fontFamily: fontes.interfaceMedia, fontSize: 13, lineHeight: 18, color: cores.tinta },
  botaoMarinho: {
    alignSelf: "flex-start", minHeight: 44, justifyContent: "center", marginTop: 12,
    paddingHorizontal: 16, borderRadius: raios.pilula, backgroundColor: cores.acao,
  },
  botaoMarinhoTexto: { fontFamily: fontes.interfaceNegrito, fontSize: 13, color: cores.sobreAcao },
});

// Transição de tela com continuidade espacial (P1/P2): aba vizinha
// entra do lado para onde o dedo foi (direcao -1/1), tela de detalhe
// (leitor/plano) avança em profundidade (sobe, escala 0,99→1), voltar
// recua. Spring.suave interrompível por troca rápida; reduced-motion
// vira fade de 120ms. Só transform/opacity no driver nativo.
export function TelaAnimada({
  chave,
  direcao = 0,
  profundidade = false,
  children,
}: {
  chave: string;
  direcao?: -1 | 0 | 1;
  profundidade?: boolean;
  children: React.ReactNode;
}) {
  const reduzido = useMovimentoReduzido();
  const progresso = React.useRef(new Animated.Value(0)).current;
  const atual = React.useRef(0);
  React.useEffect(() => {
    const id = progresso.addListener(({ value }) => { atual.current = value; });
    return () => progresso.removeListener(id);
  }, [progresso]);
  React.useEffect(() => {
    // Troca rápida não reinicia do zero: retoma de onde a transição
    // anterior estava (teto de 0,45 para a entrada continuar legível).
    progresso.setValue(Math.min(atual.current, 0.45));
    const anim = animarMola(progresso, 1, molas.suave, reduzido);
    anim.start();
    return () => anim.stop();
  }, [chave, progresso, reduzido]);
  const entradaX = profundidade ? 26 : direcao * 22;
  const entradaY = profundidade ? 10 : 8;
  return (
    <Animated.View
      style={{
        flex: 1,
        opacity: progresso.interpolate({ inputRange: [0, 0.55, 1], outputRange: [0, 1, 1] }),
        // Reduced-motion: só fade curto, nenhuma viagem/escala.
        transform: reduzido
          ? []
          : [
              { translateX: progresso.interpolate({ inputRange: [0, 1], outputRange: [entradaX, 0] }) },
              { translateY: progresso.interpolate({ inputRange: [0, 1], outputRange: [entradaY, 0] }) },
              {
                scale: progresso.interpolate({
                  inputRange: [0, 1],
                  outputRange: [profundidade ? 0.99 : 0.997, 1],
                }),
              },
            ],
      }}
    >
      {children}
    </Animated.View>
  );
}
