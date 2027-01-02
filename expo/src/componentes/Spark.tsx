import React, { useEffect, useRef, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useAuth } from "@clerk/expo";
import { fontes, sombraFlutuante } from "../tema/tokens";
import type { Paleta } from "../tema/tokens";
import { useTemaEstilos } from "../tema/Tema";
import { Icone } from "./Icones";
import { AcendeAoMudar, AnelFoco, Entrada, Folha, PensandoIA, PopAoMudar, Toque, useMovimentoReduzido } from "./motion";
import { pacote } from "../dados/pacote";
import { BarraReacaoAffect } from "./affect";
import { ENDPOINT_IA } from "../logica/ia.ts";
import { classificarPergunta, responder, responderLocal, type RespostaIA } from "../logica/ia.ts";
import type { ContextoTelaIA } from "../logica/contexto-tela.ts";
import type { AbrirArtigo } from "../logica/navegacao";
import {
  gravarConsentimento, lerConsentimento, precisaPedirConsentimento,
  type ConsentimentoIA,
} from "../logica/consentimento";

// Contexto inteiro da tela (logica/contexto-tela.ts) + sugestões:
// o enviar passa este objeto à IA, não só leiId/índice do leitor —
// era esse descarte que fazia pergunta ambígua fora do Leitor não
// ter referente (2027-01-02).
export interface ContextoSpark extends ContextoTelaIA {
  sugestoes: string[];
}

// Spark violeta flutuante contextual em todas as telas (violeta só IA):
// folha "Perguntar à IA" com contexto, sugestões e compositor. Fase de
// sem trava de plano — o aviso discreto fica só aqui (e no plano). Backend etapa 2: responde a partir
// dos artigos do pacote com fonte clicável (resposta local extrativa,
// sem custo/chave); IA generativa externa entra pelo ENDPOINT_IA de
// logica/ia.ts quando o Andre escolher provedor.
export function Spark({
  contexto,
  aberta,
  aoAbrir,
  aoFechar,
  sobreOverlay,
  abrirArtigo,
}: {
  contexto: ContextoSpark;
  aberta: boolean;
  aoAbrir: () => void;
  aoFechar: () => void;
  sobreOverlay?: boolean;
  abrirArtigo?: AbrirArtigo;
}) {
  const { cores, estilos } = useTemaEstilos(criarEstilos);
  const insets = useSafeAreaInsets();
  const reduzido = useMovimentoReduzido();
  const { getToken } = useAuth();
  const [focado, setFocado] = useState(false);
  const [pergunta, setPergunta] = useState("");
  const [enviadas, setEnviadas] = useState<{ pergunta: string; resposta: RespostaIA | null; aguardandoExterna?: boolean }[]>([]);
  // Consentimento de IA externa (Apple 5.1.2(i) / Play User Data):
  // nada vai a provedor terceiro antes da permissão explícita.
  const [consentimento, setConsentimento] = useState<ConsentimentoIA | null>(null);
  const [pedindoConsentimento, setPedindoConsentimento] = useState<string | null>(null);
  const [reacoes, setReacoes] = useState<Record<number, string>>({});
  // Resumida primeiro, completa a um toque (2027-01-02, pedido do
  // Andre): modo por mensagem, padrão resumida quando há resumo.
  // Alternar não mexe na rolagem nem esconde fonte/reação.
  const [modosTexto, setModosTexto] = useState<Record<number, "resumida" | "completa">>({});
  const [fonteAcesa, setFonteAcesa] = useState<string | null>(null);
  // Rolagem própria da folha (2027-01-02): cabeçalho e compositor
  // fixos, conversa rola no meio até o fim da resposta integral.
  // Ao enviar, pousa no começo da pergunta nova — nunca no meio do
  // texto nem escondendo o fim atrás do compositor.
  const rolagemRef = useRef<ScrollView>(null);
  const posicoesRef = useRef<number[]>([]);
  useEffect(() => {
    if (!enviadas.length) return;
    const t = setTimeout(() => {
      const y = posicoesRef.current[enviadas.length - 1];
      if (y != null) rolagemRef.current?.scrollTo({ y: Math.max(0, y - 12), animated: true });
    }, 60);
    return () => clearTimeout(t);
  }, [enviadas.length]);
  // Relê a decisão toda vez que a folha abre (0.5.1): revogar ou
  // permitir em Plano/Privacidade vale já nesta abertura, sem
  // reiniciar o app. Enquanto relê, volta a "sem decisão" para
  // nenhuma pergunta sair com a permissão antiga revogada.
  useEffect(() => {
    if (!aberta) return;
    setConsentimento(null);
    let vivo = true;
    lerConsentimento(AsyncStorage).then((v) => {
      if (!vivo) return;
      setConsentimento(v);
      if (v === "permitiu") setPedindoConsentimento(null);
    });
    return () => { vivo = false; };
  }, [aberta]);
  const enviar = (textoBruto?: string, consentiuAgora?: boolean | "local") => {
    const texto = (textoBruto ?? pergunta).trim();
    if (!texto) return;
    if (precisaPedirConsentimento(consentimento, !!ENDPOINT_IA) && !consentiuAgora) {
      setPedindoConsentimento(texto);
      return;
    }
    setPedindoConsentimento(null);
    const posicao = enviadas.length;
    // Resposta local instantânea visível já (2027-01-02, cobrança do
    // Andre: responder mais rápido, sem espera morta). Se a pergunta
    // pede análise externa, ela substitui quando chegar, com o
    // progresso honesto no cabeçalho da resposta.
    const local = responderLocal(pacote, texto, contexto);
    const vaiExterna = !!ENDPOINT_IA && consentiuAgora !== "local" &&
      (consentimento as string) !== "so-aparelho" && local.encontrou &&
      classificarPergunta(texto, { encontrou: true }).precisaExterna;
    setEnviadas((antes) => [...antes, { pergunta: texto, resposta: local, aguardandoExterna: vaiExterna }]);
    setPergunta("");
    if (!vaiExterna) return;
    getToken().catch(() => null).then((token) => responder(
      pacote,
      texto,
      contexto,
      undefined,
      { token },
    )).then((resposta) =>
      setEnviadas((antes) =>
        antes.map((m, i) => (i === posicao ? { ...m, resposta, aguardandoExterna: false } : m)),
      ),
    );
  };

  return (
    <>
      {!aberta && (
      <Toque
        escala={0.9}
        onPress={aoAbrir}
        accessibilityRole="button"
        accessibilityLabel="Perguntar à IA sobre esta tela"
        style={[estilos.botao, { bottom: insets.bottom + (sobreOverlay ? 20 : 96) }]}
      >
        <PopAoMudar chave={aberta}>
          <Icone nome="spark" tamanho={25} cor="#fff" />
        </PopAoMudar>
      </Toque>
      )}

      {/* Folha maior com resposta (96%) e rolagem própria: o texto
          integral rola dentro dela, compositor fixo embaixo nunca
          cobre o fim da resposta. Anti-slop: sem caixa dentro de
          caixa, sem pílula de sugestão/fonte, sem bolha de chat —
          pergunta como título, artigo em serifada com fio violeta
          à esquerda (violeta só IA), fonte como linha clicável. */}
      <Folha aberta={aberta} aoFechar={aoFechar} alturaMaxima={enviadas.length ? "96%" : "88%"} altura={enviadas.length ? "96%" : undefined}>
        {(fechar) => (
        <View style={estilos.folhaCorpo}>
          <View style={estilos.cabeca}>
            <View style={{ flex: 1, minWidth: 0 }}>
              <View style={estilos.cabecaLinha}>
                <Icone nome="spark" tamanho={18} cor={cores.ia} />
                <Text style={estilos.titulo}>Perguntar à IA</Text>
              </View>
              <Text style={estilos.contextoNome}>{contexto.rotulo}</Text>
            </View>
            <Toque
              onPress={fechar}
              accessibilityRole="button"
              accessibilityLabel="Fechar folha da IA"
              style={estilos.fechar}
            >
              <Icone nome="fechar" tamanho={20} cor={cores.tinta2} espessura={2.4} />
            </Toque>
          </View>

          <ScrollView
            ref={rolagemRef}
            style={estilos.rolagem}
            contentContainerStyle={estilos.rolagemConteudo}
            showsVerticalScrollIndicator
            nestedScrollEnabled
            keyboardShouldPersistTaps="handled"
          >
            {enviadas.length === 0 && (
              <View>
                {contexto.sugestoes.map((sugestao, i) => (
                  <Entrada key={sugestao} indice={i} variante="lado" distancia={14}>
                  <Toque
                    onPress={() => enviar(sugestao)}
                    accessibilityRole="button"
                    style={[estilos.sugestao, i > 0 && estilos.divisorTopo]}
                  >
                    <Text style={estilos.sugestaoTexto}>{sugestao}</Text>
                    <Icone nome="seta" tamanho={16} cor={cores.ia} espessura={2.4} />
                  </Toque>
                  </Entrada>
                ))}
              </View>
            )}

            {enviadas.map((mensagem, i) => (
              <View
                key={i}
                onLayout={(e) => { posicoesRef.current[i] = e.nativeEvent.layout.y; }}
              >
              <Entrada variante="escala" style={{ marginTop: i === 0 ? 4 : 28 }}>
                <Text style={estilos.msgUsuario}>{mensagem.pergunta}</Text>
                {mensagem.resposta === null ? (
                  <View style={estilos.msgResposta}>
                    <PensandoIA rotulo="Procurando na lei" />
                    <Text style={estilos.msgRespostaTexto}>Procurando na lei…</Text>
                  </View>
                ) : (
                  <View style={estilos.msgResposta}>
                    {(() => {
                      const temResumo = !!mensagem.resposta.resumo;
                      const modoTexto = temResumo
                        ? (modosTexto[i] ?? "resumida")
                        : "completa";
                      return (
                        <>
                    <View style={estilos.respostaTopo}>
                      <Text style={[estilos.msgRespostaCabeca, { flex: 1 }]}>
                        {mensagem.resposta.telemetria?.intencao === "saudacao"
                          ? "Olá"
                          : mensagem.resposta.fontes.length === 0 && mensagem.resposta.contextoUsado
                            ? "A partir desta tela"
                            : mensagem.resposta.encontrou
                              ? mensagem.resposta.modo === "externa"
                                ? modoTexto === "resumida"
                                  ? "Resumo com fonte"
                                  : "Resposta com fonte"
                                : modoTexto === "resumida"
                                  ? "Resumo do artigo"
                                  : "Artigo completo"
                              : "Não encontrei na lei"}
                      </Text>
                      {temResumo && (
                        <View style={estilos.alternador} accessibilityRole="tablist">
                          {(["resumida", "completa"] as const).map((opcao) => (
                            <Toque
                              key={opcao}
                              escala={0.96}
                              accessibilityRole="tab"
                              accessibilityState={{ selected: modoTexto === opcao }}
                              accessibilityLabel={`Mostrar resposta ${opcao}`}
                              onPress={() =>
                                setModosTexto((m) => ({ ...m, [i]: opcao }))}
                              style={[
                                estilos.alternadorOpcao,
                                modoTexto === opcao && estilos.alternadorOpcaoAtiva,
                              ]}
                            >
                              <Text style={[
                                estilos.alternadorTexto,
                                modoTexto === opcao && estilos.alternadorTextoAtivo,
                              ]}>
                                {opcao === "resumida" ? "Resumida" : "Completa"}
                              </Text>
                            </Toque>
                          ))}
                        </View>
                      )}
                    </View>
                    {!!mensagem.resposta.contextoUsado && (
                      <Text style={estilos.contextoUsado} accessibilityLiveRegion="polite">
                        Contexto: {mensagem.resposta.contextoUsado}
                      </Text>
                    )}
                    <Text
                      style={[
                        estilos.msgRespostaTexto,
                        mensagem.resposta.encontrou && mensagem.resposta.fontes.length > 0 &&
                          mensagem.resposta.modo !== "externa" &&
                          estilos.msgRespostaLei,
                      ]}
                      selectable
                    >
                      {modoTexto === "resumida"
                        ? mensagem.resposta.resumo
                        : mensagem.resposta.texto}
                    </Text>
                        </>
                      );
                    })()}
                    {mensagem.aguardandoExterna && (
                      <Text style={estilos.aguardando}>Consultando a IA externa…</Text>
                    )}
                    {mensagem.resposta.fontes.length > 0 && (
                      <View style={estilos.fontes}>
                        {mensagem.resposta.fontes.map((fonte) => (
                          <AcendeAoMudar
                            key={`${fonte.leiId}:${fonte.indice}`}
                            chave={fonteAcesa === `${fonte.leiId}:${fonte.indice}` ? fonteAcesa : ""}
                            cor={cores.marcaSuave}
                            raio={8}
                          >
                          <Toque
                            escala={0.99}
                            accessibilityRole="button"
                            accessibilityLabel={`Abrir fonte ${fonte.apelido} ${fonte.rotulo}`}
                            onPress={() => {
                              // Cited Answer: a fonte acende e abre
                              // logo em seguida (180ms, teto P16) —
                              // o olho liga resposta e artigo sem a
                              // espera virar atraso para quem é leigo.
                              // Reduced-motion: abre na hora.
                              setFonteAcesa(`${fonte.leiId}:${fonte.indice}`);
                              setTimeout(() => {
                                aoFechar();
                                abrirArtigo?.(fonte.leiId, fonte.indice);
                              }, reduzido ? 0 : 180);
                            }}
                            style={[estilos.fonteLinha,
                              fonteAcesa === `${fonte.leiId}:${fonte.indice}` && estilos.fonteLinhaAcesa]}
                          >
                            <Text style={estilos.fonteRotulo}>Fonte</Text>
                            <Text style={estilos.fonteTexto}>
                              {fonte.apelido} · {fonte.rotulo}
                            </Text>
                            <PopAoMudar
                              chave={fonteAcesa === `${fonte.leiId}:${fonte.indice}`}
                              intensidade={1.18}
                            >
                              <Icone nome="seta" tamanho={16} cor={cores.ia} espessura={2.4} />
                            </PopAoMudar>
                          </Toque>
                          </AcendeAoMudar>
                        ))}
                      </View>
                    )}
                    <View style={{ marginTop: 14 }}>
                      <BarraReacaoAffect itens={[
                        { id: "util", rotulo: "Útil", ativo: reacoes[i] === "util",
                          aoTocar: () => setReacoes((r) => ({ ...r, [i]: "util" })) },
                        { id: "nao-ajudou", rotulo: "Não ajudou", ativo: reacoes[i] === "nao-ajudou",
                          aoTocar: () => setReacoes((r) => ({ ...r, [i]: "nao-ajudou" })) },
                        { id: "denunciar", rotulo: reacoes[i] === "denunciar" ? "Denunciada" : "Denunciar",
                          ativo: reacoes[i] === "denunciar",
                          aoTocar: () => {
                            setReacoes((r) => ({ ...r, [i]: "denunciar" }));
                            AsyncStorage.getItem("lexia:denuncias-ia").then((v) => {
                              const lista = v ? JSON.parse(v) : [];
                              lista.push({ pergunta: mensagem.pergunta, quando: new Date().toISOString() });
                              return AsyncStorage.setItem("lexia:denuncias-ia", JSON.stringify(lista.slice(-50)));
                            }).catch(() => {});
                          } },
                      ]} />
                      {reacoes[i] === "denunciar" && (
                        <Text style={estilos.denunciaNota} accessibilityLiveRegion="polite">
                          Denúncia registrada. Vale o texto da lei citado acima.
                        </Text>
                      )}
                    </View>
                  </View>
                )}
              </Entrada>
              </View>
            ))}

            {pedindoConsentimento !== null && (
              <Entrada variante="revela" distancia={10}>
              <View style={estilos.consentimento} accessibilityLiveRegion="polite">
                <Text style={estilos.consentimentoTitulo}>Usar IA externa?</Text>
                <Text style={estilos.consentimentoTexto}>
                  Sua pergunta resumida e trechos da lei vão a um provedor de IA.
                  Sem permissão, respondo só aqui. Mude no Perfil.
                </Text>
                <Toque escala={0.97} accessibilityRole="button" style={estilos.consentimentoBotao}
                  onPress={() => {
                    setConsentimento("permitiu");
                    gravarConsentimento(AsyncStorage, "permitiu");
                    enviar(pedindoConsentimento, true);
                  }}>
                  <Text style={estilos.consentimentoBotaoTexto}>Permitir e perguntar</Text>
                </Toque>
                <Toque escala={0.97} accessibilityRole="button" style={estilos.consentimentoClaro}
                  onPress={() => {
                    setConsentimento("so-aparelho");
                    gravarConsentimento(AsyncStorage, "so-aparelho");
                    enviar(pedindoConsentimento, "local");
                  }}>
                  <Text style={estilos.consentimentoClaroTexto}>Só neste aparelho</Text>
                </Toque>
              </View>
              </Entrada>
            )}
          </ScrollView>

          <View style={estilos.rodape}>
            <View style={estilos.compositor}>
              <View style={estilos.campoCaixa}>
              <TextInput
                style={estilos.campo}
                onFocus={() => setFocado(true)}
                onBlur={() => setFocado(false)}
                value={pergunta}
                onChangeText={setPergunta}
                onSubmitEditing={() => enviar()}
                placeholder="Pergunte sobre esta tela…"
                placeholderTextColor={cores.tinta3}
                underlineColorAndroid="transparent"
                cursorColor={cores.marinho}
                selectionColor={cores.selecao}
                returnKeyType="send"
                accessibilityLabel="Perguntar à IA"
              />
              <AnelFoco focado={focado} cor={cores.ia} raio={14} />
              </View>
              <Toque
                escala={0.9}
                disabled={!pergunta.trim()}
                onPress={() => enviar()}
                accessibilityRole="button"
                accessibilityLabel="Enviar pergunta"
                accessibilityState={{ disabled: !pergunta.trim() }}
                style={[estilos.enviar, !pergunta.trim() && { opacity: 0.4 }]}
              >
                <PopAoMudar chave={!!pergunta.trim()}>
                  <Icone nome="enviar" tamanho={20} cor="#fff" espessura={2.4} />
                </PopAoMudar>
              </Toque>
            </View>
            <Text style={estilos.cota}>Estudo, não aconselhamento jurídico.</Text>
          </View>
        </View>
        )}
      </Folha>
    </>
  );
}

const criarEstilos = (cores: Paleta) => StyleSheet.create({
  botao: {
    position: "absolute", right: 16, width: 52, height: 52, borderRadius: 26,
    backgroundColor: cores.iaForte, alignItems: "center", justifyContent: "center",
    borderWidth: 1, borderColor: "rgba(255,255,255,0.4)", ...sombraFlutuante,
  },
  folhaCorpo: { flex: 1, minHeight: 0 },
  cabeca: {
    flexDirection: "row", alignItems: "flex-start", gap: 12,
    paddingBottom: 12, borderBottomWidth: 1, borderBottomColor: cores.linha,
  },
  cabecaLinha: { flexDirection: "row", alignItems: "center", gap: 8 },
  titulo: { fontFamily: fontes.interfaceForte, fontSize: 20, letterSpacing: -0.4, color: cores.tinta },
  fechar: {
    width: 48, height: 48, marginTop: -8, marginRight: -12,
    alignItems: "center", justifyContent: "center",
  },
  contextoNome: { fontFamily: fontes.interfaceNegrito, fontSize: 13, lineHeight: 18, color: cores.ia, marginTop: 4 },
  rolagem: { flex: 1, minHeight: 0 },
  rolagemConteudo: { paddingTop: 16, paddingBottom: 24 },
  divisorTopo: { borderTopWidth: 1, borderTopColor: cores.linha },
  sugestao: {
    flexDirection: "row", alignItems: "center", gap: 12,
    minHeight: 56, paddingVertical: 10,
  },
  sugestaoTexto: { flex: 1, fontFamily: fontes.interfaceMedia, fontSize: 15, lineHeight: 21, color: cores.tinta },
  msgUsuario: {
    fontFamily: fontes.interfaceForte, fontSize: 17, lineHeight: 23,
    letterSpacing: -0.3, color: cores.tinta,
  },
  msgResposta: {
    marginTop: 12, paddingLeft: 14,
    borderLeftWidth: 2, borderLeftColor: cores.ia,
  },
  msgRespostaCabeca: {
    fontFamily: fontes.interfaceForte, fontSize: 11, letterSpacing: 0.7,
    textTransform: "uppercase", color: cores.ia,
  },
  msgRespostaTexto: { fontFamily: fontes.interface, fontSize: 15, lineHeight: 23, color: cores.tinta, marginTop: 8 },
  // Rótulo do contexto da tela que a resposta usou: linha de texto
  // violeta (só IA), sem pílula/caixa (anti-slop).
  contextoUsado: {
    fontFamily: fontes.interfaceNegrito, fontSize: 12, lineHeight: 17,
    color: cores.ia, marginTop: 6,
  },
  // Alternador pequeno Resumida/Completa: texto sublinhado, sem
  // pílula (anti-slop), alvo de toque confortável.
  respostaTopo: { flexDirection: "row", alignItems: "center", gap: 12 },
  alternador: { flexDirection: "row", gap: 14 },
  alternadorOpcao: {
    minHeight: 36, justifyContent: "center", paddingHorizontal: 2,
    borderBottomWidth: 2, borderBottomColor: "transparent",
  },
  alternadorOpcaoAtiva: { borderBottomColor: cores.ia },
  alternadorTexto: { fontFamily: fontes.interfaceMedia, fontSize: 13, color: cores.tinta3 },
  alternadorTextoAtivo: { fontFamily: fontes.interfaceForte, color: cores.ia },
  // Artigo integral é texto da lei: serifada, como no leitor.
  msgRespostaLei: { fontFamily: fontes.lei, fontSize: 16, lineHeight: 26 },
  fontes: { marginTop: 16, borderTopWidth: 1, borderTopColor: cores.linha },
  fonteLinha: {
    flexDirection: "row", alignItems: "center", gap: 10, minHeight: 56,
    paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: cores.linha,
  },
  fonteLinhaAcesa: { backgroundColor: cores.marcaSuave },
  fonteRotulo: {
    fontFamily: fontes.interfaceForte, fontSize: 11, letterSpacing: 0.7,
    textTransform: "uppercase", color: cores.tinta3,
  },
  fonteTexto: { flex: 1, fontFamily: fontes.interfaceNegrito, fontSize: 14, lineHeight: 19, color: cores.tinta },
  rodape: { borderTopWidth: 1, borderTopColor: cores.linha, paddingTop: 12 },
  compositor: { flexDirection: "row", alignItems: "center", gap: 8 },
  campoCaixa: { flex: 1, minWidth: 0, position: "relative" },
  campo: {
    minHeight: 52, includeFontPadding: false, borderRadius: 14, paddingHorizontal: 14,
    borderWidth: 1.5, borderColor: cores.linha, backgroundColor: cores.superficie,
    fontFamily: fontes.interface, fontSize: 16, color: cores.tinta,
  },
  enviar: {
    width: 52, height: 52, borderRadius: 14, backgroundColor: cores.iaForte,
    alignItems: "center", justifyContent: "center",
  },
  denunciaNota: { fontFamily: fontes.interface, fontSize: 12, lineHeight: 18, color: cores.tinta2, marginTop: 8 },
  consentimento: {
    marginTop: 16, paddingLeft: 14,
    borderLeftWidth: 2, borderLeftColor: cores.ambar,
  },
  consentimentoTitulo: { fontFamily: fontes.interfaceForte, fontSize: 15, color: cores.tinta },
  consentimentoTexto: { fontFamily: fontes.interface, fontSize: 13, lineHeight: 20, color: cores.tinta2, marginTop: 6 },
  consentimentoBotao: {
    minHeight: 52, alignItems: "center", justifyContent: "center", marginTop: 14,
    borderRadius: 14, backgroundColor: cores.iaForte,
  },
  consentimentoBotaoTexto: { fontFamily: fontes.interfaceForte, fontSize: 14, color: "#fff" },
  consentimentoClaro: {
    minHeight: 52, alignItems: "center", justifyContent: "center", marginTop: 8,
    borderRadius: 14, borderWidth: 1, borderColor: cores.linha,
  },
  consentimentoClaroTexto: { fontFamily: fontes.interfaceNegrito, fontSize: 14, color: cores.tinta },
  cota: { fontFamily: fontes.interface, fontSize: 12, lineHeight: 18, color: cores.tinta2, marginTop: 8 },
  aguardando: { fontFamily: fontes.interfaceNegrito, fontSize: 12, color: cores.ia, marginTop: 8 },
});
