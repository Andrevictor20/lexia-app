import React, { useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useAuth } from "@clerk/expo";
import { cores, fontes, raios, sombraFlutuante } from "../tema/tokens";
import { Icone } from "./Icones";
import { AcendeAoMudar, AnelFoco, Entrada, Folha, PensandoIA, PopAoMudar, Toque } from "./motion";
import { pacote } from "../dados/pacote";
import { BarraReacaoAffect } from "./affect";
import { ENDPOINT_IA } from "../logica/ia.ts";
import { classificarPergunta, responder, responderLocal, type RespostaIA } from "../logica/ia.ts";
import type { AbrirArtigo } from "../logica/navegacao";
import {
  gravarConsentimento, lerConsentimento, precisaPedirConsentimento,
  type ConsentimentoIA,
} from "../logica/consentimento";

export interface ContextoSpark {
  rotulo: string;
  detalhe: string;
  sugestoes: string[];
  leiId?: string;
  indice?: number;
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
  const insets = useSafeAreaInsets();
  const { getToken } = useAuth();
  const [focado, setFocado] = useState(false);
  const [pergunta, setPergunta] = useState("");
  const [enviadas, setEnviadas] = useState<{ pergunta: string; resposta: RespostaIA | null; aguardandoExterna?: boolean }[]>([]);
  // Consentimento de IA externa (Apple 5.1.2(i) / Play User Data):
  // nada vai a provedor terceiro antes da permissão explícita.
  const [consentimento, setConsentimento] = useState<ConsentimentoIA | null>(null);
  const [pedindoConsentimento, setPedindoConsentimento] = useState<string | null>(null);
  const [reacoes, setReacoes] = useState<Record<number, string>>({});
  const [fonteAcesa, setFonteAcesa] = useState<string | null>(null);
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
    const ctx = contexto.leiId != null && contexto.indice != null
      ? { leiId: contexto.leiId, indice: contexto.indice }
      : null;
    const local = responderLocal(pacote, texto, ctx);
    const vaiExterna = !!ENDPOINT_IA && consentiuAgora !== "local" &&
      (consentimento as string) !== "so-aparelho" && local.encontrou &&
      classificarPergunta(texto, { encontrou: true }).precisaExterna;
    setEnviadas((antes) => [...antes, { pergunta: texto, resposta: local, aguardandoExterna: vaiExterna }]);
    setPergunta("");
    if (!vaiExterna) return;
    getToken().catch(() => null).then((token) => responder(
      pacote,
      texto,
      contexto.leiId != null && contexto.indice != null
        ? { leiId: contexto.leiId, indice: contexto.indice }
        : null,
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

      <Folha aberta={aberta} aoFechar={aoFechar} alturaMaxima={enviadas.length ? "97%" : "88%"} alturaMinima={enviadas.length ? "92%" : undefined}>
        {(fechar) => (
        <>
          <Toque
            onPress={fechar}
            accessibilityRole="button"
            accessibilityLabel="Fechar folha da IA"
            style={estilos.fechar}
          >
            <Icone nome="fechar" tamanho={18} cor={cores.tinta2} espessura={2.4} />
          </Toque>

          <ScrollView showsVerticalScrollIndicator={false}>
            <View style={estilos.cabeca}>
              <PopAoMudar chave={aberta}>
              <View style={estilos.iconeCabeca}>
                <Icone nome="spark" tamanho={19} cor="#fff" />
              </View>
              </PopAoMudar>
              <Text style={estilos.titulo}>Perguntar à IA</Text>
            </View>

            <Entrada variante="revela" distancia={8}>
            <View style={estilos.contexto}>
              <Text style={estilos.contextoRotulo}>Você está em</Text>
              <Text style={estilos.contextoNome}>{contexto.rotulo}</Text>
              {enviadas.length === 0 && <Text style={estilos.contextoDetalhe}>{contexto.detalhe}</Text>}
            </View>
            </Entrada>

            {enviadas.length === 0 && (
              <View style={estilos.sugestoes}>
                {contexto.sugestoes.map((s) => (
                  <Entrada key={s} indice={contexto.sugestoes.indexOf(s)} variante="lado" distancia={14}>
                  <Toque
                    onPress={() => enviar(s)}
                    accessibilityRole="button"
                    style={estilos.sugestao}
                  >
                    <Text style={estilos.sugestaoTexto}>{s}</Text>
                  </Toque>
                  </Entrada>
                ))}
              </View>
            )}

            {enviadas.map((mensagem, i) => (
              <Entrada key={i} variante="escala" style={{ marginTop: 16, gap: 10 }}>
                <View style={estilos.msgUsuario}>
                  <Text style={estilos.msgUsuarioTexto}>{mensagem.pergunta}</Text>
                </View>
                {mensagem.resposta === null ? (
                  <View style={estilos.msgResposta}>
                    <PensandoIA rotulo="Procurando na lei" />
                    <Text style={estilos.msgRespostaTexto}>Procurando na lei…</Text>
                  </View>
                ) : (
                  <View style={estilos.msgResposta}>
                    <Text style={estilos.msgRespostaCabeca}>
                      {mensagem.resposta.telemetria?.intencao === "saudacao"
                        ? "Olá"
                        : mensagem.resposta.encontrou
                          ? mensagem.resposta.modo === "externa"
                            ? "Fonte na lei"
                            : "Da lei, no aparelho"
                          : "Não encontrei na lei"}
                    </Text>
                    <Text style={estilos.msgRespostaTexto}>{mensagem.resposta.texto}</Text>
                    {mensagem.aguardandoExterna && (
                      <Text style={estilos.aguardando}>Refinando com a IA externa…</Text>
                    )}
                    {mensagem.resposta.fontes.length > 0 && (
                      <View style={estilos.fontes}>
                        {mensagem.resposta.fontes.map((fonte) => (
                          <AcendeAoMudar
                            key={`${fonte.leiId}:${fonte.indice}`}
                            chave={fonteAcesa === `${fonte.leiId}:${fonte.indice}` ? fonteAcesa : ""}
                            cor={cores.iaFundo}
                            raio={raios.pilula}
                          >
                          <Toque
                            key={`${fonte.leiId}:${fonte.indice}`}
                            escala={0.97}
                            accessibilityRole="button"
                            accessibilityLabel={`Abrir fonte ${fonte.apelido} ${fonte.rotulo}`}
                            onPress={() => {
                              // Cited Answer: a fonte acende antes de abrir,
                              // para o olho ligar resposta e artigo exato.
                              setFonteAcesa(`${fonte.leiId}:${fonte.indice}`);
                              setTimeout(() => {
                                aoFechar();
                                abrirArtigo?.(fonte.leiId, fonte.indice);
                              }, 380);
                            }}
                            style={[estilos.fonteChip,
                              fonteAcesa === `${fonte.leiId}:${fonte.indice}` && estilos.fonteChipAcesa]}
                          >
                            <Text style={estilos.fonteChipTexto}>
                              {fonte.sigla || fonte.apelido} · {fonte.rotulo}
                            </Text>
                          </Toque>
                          </AcendeAoMudar>
                        ))}
                      </View>
                    )}
                    <View style={{ marginTop: 12 }}>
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
                          Denúncia registrada neste aparelho para revisão da resposta. A fonte
                          oficial continua sendo o texto da lei citado acima.
                        </Text>
                      )}
                    </View>
                  </View>
                )}
              </Entrada>
            ))}

            {pedindoConsentimento !== null && (
              <Entrada variante="revela" distancia={10}>
              <View style={estilos.consentimento} accessibilityLiveRegion="polite">
                <Text style={estilos.consentimentoTitulo}>Antes de perguntar à IA externa</Text>
                <Text style={estilos.consentimentoTexto}>
                  Análise pode ir a um provedor de IA terceiro, só com a pergunta minimizada
                  e trechos de lei pública. Sem permissão, responde só no aparelho. Revogável no Perfil.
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
                  <Text style={estilos.consentimentoClaroTexto}>Responder só no aparelho</Text>
                </Toque>
              </View>
              </Entrada>
            )}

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
            selectionColor="rgba(11,36,71,0.25)"
                returnKeyType="send"
                accessibilityLabel="Perguntar à IA"
              />
              <AnelFoco focado={focado} cor={cores.ia} />
              </View>
              <Toque
                escala={0.9}
                onPress={() => enviar()}
                accessibilityRole="button"
                accessibilityLabel="Enviar pergunta"
                style={[estilos.enviar, !pergunta.trim() && { opacity: 0.4 }]}
              >
                <PopAoMudar chave={!!pergunta.trim()}>
                  <Icone nome="enviar" tamanho={20} cor="#fff" espessura={2.4} />
                </PopAoMudar>
              </Toque>
            </View>

            <Text style={estilos.cota}>
              Estudo, não aconselhamento jurídico.
            </Text>
          </ScrollView>
        </>
        )}
      </Folha>
    </>
  );
}

const estilos = StyleSheet.create({
  botao: {
    position: "absolute", right: 16, width: 52, height: 52, borderRadius: 26,
    backgroundColor: cores.ia, alignItems: "center", justifyContent: "center",
    borderWidth: 1, borderColor: "rgba(255,255,255,0.4)", ...sombraFlutuante,
  },
  fechar: {
    position: "absolute", top: 12, right: 12, zIndex: 2, width: 48, height: 48, borderRadius: 24,
    borderWidth: 1, borderColor: cores.vidroBorda, backgroundColor: cores.superficie,
    alignItems: "center", justifyContent: "center",
  },
  cabeca: { flexDirection: "row", alignItems: "center", gap: 10, paddingRight: 52 },
  iconeCabeca: {
    width: 36, height: 36, borderRadius: 18, backgroundColor: cores.ia,
    alignItems: "center", justifyContent: "center",
  },
  titulo: { fontFamily: fontes.interfaceForte, fontSize: 20, letterSpacing: -0.4, color: cores.tinta },
  contexto: {
    marginTop: 16, borderRadius: raios.medio, paddingVertical: 12, paddingHorizontal: 16,
    backgroundColor: cores.superficie2, borderWidth: 1, borderColor: cores.linha,
  },
  contextoRotulo: {
    fontFamily: fontes.interfaceForte, fontSize: 11, letterSpacing: 0.7,
    textTransform: "uppercase", color: cores.ia,
  },
  contextoNome: { fontFamily: fontes.interfaceNegrito, fontSize: 15, lineHeight: 21, color: cores.tinta, marginTop: 2 },
  contextoDetalhe: { fontFamily: fontes.interface, fontSize: 13, lineHeight: 20, color: cores.tinta2, marginTop: 2 },
  sugestoes: { flexDirection: "row", flexWrap: "wrap", gap: 8, marginTop: 16 },
  sugestao: {
    minHeight: 48, justifyContent: "center", paddingHorizontal: 14, paddingVertical: 8,
    borderRadius: raios.pilula, backgroundColor: cores.superficie,
    borderWidth: 1, borderColor: cores.linha,
  },
  sugestaoTexto: { fontFamily: fontes.interfaceNegrito, fontSize: 13, lineHeight: 18, color: cores.tinta },
  msgUsuario: {
    alignSelf: "flex-end", maxWidth: "88%", backgroundColor: cores.marinho,
    borderRadius: raios.medio, borderBottomRightRadius: 6, paddingVertical: 10, paddingHorizontal: 14,
  },
  msgUsuarioTexto: { fontFamily: fontes.interface, fontSize: 14, lineHeight: 22, color: "#f2f5fb" },
  msgResposta: {
    borderRadius: raios.medio, padding: 16,
    backgroundColor: cores.superficie, borderWidth: 1, borderColor: cores.linha,
  },
  msgRespostaCabeca: { fontFamily: fontes.interfaceForte, fontSize: 12, letterSpacing: 0.4, textTransform: "uppercase", color: cores.ia },
  msgRespostaTexto: { fontFamily: fontes.interface, fontSize: 14, lineHeight: 22, color: cores.tinta, marginTop: 6 },
  fontes: { flexDirection: "row", flexWrap: "wrap", gap: 8, marginTop: 12 },
  fonteChip: { minHeight: 48, justifyContent: "center", paddingHorizontal: 14, borderRadius: raios.pilula, backgroundColor: cores.iaFundo, borderWidth: 1, borderColor: cores.linha },
  fonteChipTexto: { fontFamily: fontes.interfaceNegrito, fontSize: 13, color: cores.ia },
  compositor: { flexDirection: "row", alignItems: "center", gap: 8, marginTop: 16 },
  campoCaixa: { flex: 1, minWidth: 0, position: "relative" },
  campo: {
    minHeight: 52, includeFontPadding: false, borderRadius: raios.pilula, paddingHorizontal: 16,
    borderWidth: 1.5, borderColor: cores.linha, backgroundColor: cores.superficie,
    fontFamily: fontes.interface, fontSize: 16, color: cores.tinta,
  },
  enviar: {
    width: 52, height: 52, borderRadius: 26, backgroundColor: cores.ia,
    alignItems: "center", justifyContent: "center",
    borderWidth: 1, borderColor: "rgba(255,255,255,0.4)",
  },
  fonteChipAcesa: { backgroundColor: cores.marca, borderColor: cores.dourado },
  denunciaNota: { fontFamily: fontes.interface, fontSize: 12, lineHeight: 18, color: cores.tinta2, marginTop: 8 },
  consentimento: {
    marginTop: 16, padding: 16, borderRadius: raios.medio,
    backgroundColor: cores.superficie, borderWidth: 1, borderColor: cores.linha,
  },
  consentimentoTitulo: { fontFamily: fontes.interfaceForte, fontSize: 15, color: cores.tinta },
  consentimentoTexto: { fontFamily: fontes.interface, fontSize: 13, lineHeight: 20, color: cores.tinta2, marginTop: 6 },
  consentimentoBotao: {
    minHeight: 52, alignItems: "center", justifyContent: "center", marginTop: 14,
    borderRadius: raios.medio, backgroundColor: cores.ia,
  },
  consentimentoBotaoTexto: { fontFamily: fontes.interfaceForte, fontSize: 14, color: "#fff" },
  consentimentoClaro: {
    minHeight: 52, alignItems: "center", justifyContent: "center", marginTop: 8,
    borderRadius: raios.medio, borderWidth: 1, borderColor: cores.linha,
  },
  consentimentoClaroTexto: { fontFamily: fontes.interfaceNegrito, fontSize: 14, color: cores.tinta },
  cota: { fontFamily: fontes.interface, fontSize: 12, lineHeight: 18, color: cores.tinta2, marginTop: 10, marginHorizontal: 2 },
  aguardando: { fontFamily: fontes.interfaceNegrito, fontSize: 12, color: cores.ia, marginTop: 8 },
});
