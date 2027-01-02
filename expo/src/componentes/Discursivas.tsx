import React, { useEffect, useMemo, useRef, useState } from "react";
import { Modal, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Entrada, Toque } from "./motion";
import { Fundo, Grupo, Medidor, SecHead, TelaAnimada, useEstilosComuns } from "./comuns";
import { Icone } from "./Icones";
import { fontes, raios, sombraCartao } from "../tema/tokens";
import type { Paleta } from "../tema/tokens";
import { useTemaEstilos } from "../tema/Tema";
import { leiPorId, pacote } from "../dados/pacote";
import { DISCURSIVAS, type QuestaoDiscursiva } from "../dados/discursivas";
import {
  CHAVE_HISTORICO_DISCURSIVAS, CHAVE_RASCUNHOS_DISCURSIVAS,
  LIMITE_CORRECAO_AUTOMATICA, chamarCorrecaoExterna, contarTexto,
  corrigirDiscursivaLocal, registrarTentativa, revisoesDiscursivasVencidas,
  type CorrecaoDiscursiva, type TentativaDiscursiva,
} from "../logica/discursivas";
import { lerConsentimento } from "../logica/consentimento";
import { ENDPOINT_IA, type FonteIA } from "../logica/ia";
import type { AbrirArtigo } from "../logica/navegacao";

// Discursivas (2027-01-02): reais oficiais da 2ª fase OAB/FGV +
// autorais rotuladas, editor com contagem de linhas/caracteres,
// rubrica por pontos, correção local e externa com consentimento
// citando artigo do pacote, exemplos boa/fraca depois de corrigir,
// histórico e revisão espaçada. Limite da correção automática
// nomeado na tela (LIMITE_CORRECAO_AUTOMATICA), sem fingir banca.

function indiceDoNumero(leiId: string, numero: string): number {
  const lei = leiPorId(leiId);
  if (!lei) return 0;
  const i = lei.artigos.findIndex((a) =>
    String(a.numero) === numero &&
    !/^(Fica aprovada|O presente decreto-lei entrará em vigor)/.test(a.texto));
  return i >= 0 ? i : 0;
}

function fontesDaQuestao(questao: QuestaoDiscursiva) {
  const vistos = new Set<string>();
  const fontes: { leiId: string; apelido: string; rotulo: string; texto: string }[] = [];
  const verificacao: FonteIA[] = [];
  for (const ponto of questao.rubrica) {
    const f = ponto.fundamento;
    if (!f || vistos.has(`${f.leiId}:${f.numero}`)) continue;
    vistos.add(`${f.leiId}:${f.numero}`);
    const lei = leiPorId(f.leiId);
    const indice = indiceDoNumero(f.leiId, f.numero);
    const artigo = lei?.artigos[indice];
    if (!lei || !artigo) continue;
    const sigla = f.rotulo.split(" · ")[0];
    fontes.push({
      leiId: f.leiId, apelido: sigla, rotulo: artigo.rotulo || `Art. ${artigo.numero}`,
      texto: artigo.texto.slice(0, 1200),
    });
    verificacao.push({
      leiId: f.leiId, apelido: lei.apelido || lei.titulo, sigla,
      indice, rotulo: artigo.rotulo || `Art. ${artigo.numero}`,
      trecho: artigo.texto.slice(0, 110),
    });
  }
  return { fontes, verificacao };
}

function notaBR(n: number): string {
  return n.toFixed(2).replace(".", ",").replace(/,?0+$/, "");
}

export function Discursivas({
  aberto, fechar, abrirArtigo, obterToken,
}: {
  aberto: boolean;
  fechar: () => void;
  abrirArtigo: AbrirArtigo;
  obterToken?: () => Promise<string | null>;
}) {
  const { cores, estilos } = useTemaEstilos(criarEstilos);
  const estilosComuns = useEstilosComuns();
  const [questao, setQuestao] = useState<QuestaoDiscursiva | null>(null);
  const [resposta, setResposta] = useState("");
  const [correcao, setCorrecao] = useState<CorrecaoDiscursiva | null>(null);
  const [externa, setExterna] = useState<{ texto?: string; motivo?: string; aguardando?: boolean }>({});
  const [consentiuEnvio, setConsentiuEnvio] = useState(false);
  const [verExemplos, setVerExemplos] = useState(false);
  const [historico, setHistorico] = useState<TentativaDiscursiva[]>([]);
  const historicoRef = useRef<TentativaDiscursiva[]>([]);
  const ultimaRegistrada = useRef("");

  useEffect(() => {
    if (!aberto) return;
    AsyncStorage.getItem(CHAVE_HISTORICO_DISCURSIVAS).then((v) => {
      try {
        const lido = v ? (JSON.parse(v) as TentativaDiscursiva[]) : [];
        historicoRef.current = lido;
        setHistorico(lido);
      } catch {}
    }).catch(() => {});
  }, [aberto]);

  const vencidas = useMemo(
    () => new Set(revisoesDiscursivasVencidas(historico).map((t) => t.questaoId)),
    [historico],
  );
  const ultimaNota = useMemo(() => {
    const mapa = new Map<string, TentativaDiscursiva>();
    for (const t of historico) mapa.set(t.questaoId, t);
    return mapa;
  }, [historico]);

  const abrirQuestao = (q: QuestaoDiscursiva) => {
    setQuestao(q);
    setCorrecao(null);
    setExterna({});
    setConsentiuEnvio(false);
    setVerExemplos(false);
    setResposta("");
    AsyncStorage.getItem(CHAVE_RASCUNHOS_DISCURSIVAS).then((v) => {
      try {
        const rascunhos = v ? (JSON.parse(v) as Record<string, string>) : {};
        if (rascunhos[q.id]) setResposta(rascunhos[q.id]);
      } catch {}
    }).catch(() => {});
  };

  const mudarResposta = (texto: string) => {
    setResposta(texto);
    if (!questao) return;
    AsyncStorage.getItem(CHAVE_RASCUNHOS_DISCURSIVAS).then((v) => {
      let rascunhos: Record<string, string> = {};
      try { rascunhos = v ? JSON.parse(v) : {}; } catch {}
      rascunhos[questao.id] = texto;
      return AsyncStorage.setItem(CHAVE_RASCUNHOS_DISCURSIVAS, JSON.stringify(rascunhos));
    }).catch(() => {});
  };

  const corrigir = () => {
    if (!questao) return;
    const resultado = corrigirDiscursivaLocal(questao, resposta);
    setCorrecao(resultado);
    const marca = `${questao.id}:${resposta.length}:${resultado.nota}`;
    if (ultimaRegistrada.current === marca) return;
    ultimaRegistrada.current = marca;
    const novo = registrarTentativa(historicoRef.current, {
      questaoId: questao.id,
      titulo: questao.titulo,
      quando: new Date().toISOString(),
      nota: resultado.nota,
      valor: questao.valor,
      presentes: resultado.presentes,
      faltantes: resultado.faltantes,
      modo: "local",
      linhasEstimadas: resultado.contagem.linhasEstimadas,
      caracteres: resultado.contagem.caracteres,
    });
    historicoRef.current = novo;
    setHistorico(novo);
    AsyncStorage.setItem(CHAVE_HISTORICO_DISCURSIVAS, JSON.stringify(novo)).catch(() => {});
  };

  const corrigirExterna = async () => {
    if (!questao || externa.aguardando) return;
    setExterna({ aguardando: true });
    const consentimentoGeral = await lerConsentimento(AsyncStorage);
    if (consentimentoGeral === "so-aparelho") {
      setExterna({
        motivo: "Você revogou a IA externa em Privacidade: nada sai do aparelho. Correção local valendo.",
      });
      return;
    }
    const { fontes, verificacao } = fontesDaQuestao(questao);
    const token = obterToken ? await obterToken().catch(() => null) : null;
    const resultado = await chamarCorrecaoExterna({
      questao, resposta, fontes, fontesVerificacao: verificacao,
      consentiu: consentiuEnvio, token,
    });
    setExterna(resultado.ok ? { texto: resultado.texto } : { motivo: resultado.motivo });
  };

  const contagem = contarTexto(resposta);
  const acimaDoLimite = questao !== null && contagem.linhasEstimadas > questao.limiteLinhas;
  const reais = DISCURSIVAS.filter((q) => q.origem === "real");
  const autorais = DISCURSIVAS.filter((q) => q.origem === "autoral");
  const versaoPacote = pacote.manifest.versao || "pacote local";

  const linhaQuestao = (q: QuestaoDiscursiva, i: number, total: number) => {
    const ultima = ultimaNota.get(q.id);
    return (
      <Toque key={q.id} escala={0.99} opacidade={0.85}
        onPress={() => abrirQuestao(q)}
        accessibilityRole="button"
        accessibilityLabel={`Abrir discursiva ${q.titulo}`}
        style={[estilos.linha, i < total - 1 && estilos.divisor]}>
        <View style={{ flex: 1, minWidth: 0 }}>
          <Text style={estilos.linhaTitulo}>{q.titulo}</Text>
          <Text style={estilos.linhaMeta}>
            {q.area} · valor {notaBR(q.valor)} · até {q.limiteLinhas} linhas
            {ultima ? ` · última nota ${notaBR(ultima.nota)}` : ""}
            {vencidas.has(q.id) ? " · revisar hoje" : ""}
          </Text>
        </View>
        <Text style={[estilos.linhaTag, vencidas.has(q.id) && { color: cores.ambar }]}>
          {vencidas.has(q.id) ? "revisar" : q.origem === "real" ? "real" : "autoral"}
        </Text>
        <Icone nome="chevron" tamanho={16} cor={cores.tinta3} espessura={2.2} />
      </Toque>
    );
  };

  return (
    <Modal visible={aberto} transparent={false} animationType="none" onRequestClose={fechar}>
      <TelaAnimada chave={aberto ? "discursivas" : "fechado"} profundidade>
        <View style={estilosComuns.tela}>
          <Fundo />
          <View style={estilos.topbar}>
            <Toque escala={0.97}
              onPress={() => (questao ? setQuestao(null) : fechar())}
              accessibilityRole="button"
              accessibilityLabel={questao ? "Voltar para a lista de discursivas" : "Sair das discursivas"}
              style={[estilos.voltar]}>
              <Icone nome={questao ? "voltar" : "fechar"} tamanho={18} cor={cores.tinta} espessura={2.4} />
            </Toque>
            <Text style={estilos.migalha}>
              {questao ? "Discursiva" : "Questões discursivas"}
            </Text>
          </View>
          <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={estilosComuns.rolagemOverlay}>
            {!questao ? (
              <View>
                <Text style={estilos.tituloPagina}>Escrever, corrigir,{`\n`}ver o que faltou.</Text>
                <Text style={estilos.subtitulo}>
                  {reais.length} reais oficiais da 2ª fase OAB/FGV e {autorais.length} autorais
                  da Lexia, todas com rubrica por pontos e artigo do pacote.
                </Text>
                <Text style={estilos.limite}>{LIMITE_CORRECAO_AUTOMATICA}</Text>

                <SecHead titulo="Reais · 2ª fase OAB/FGV" meta={`${reais.length} questões`} />
                <Grupo style={estilos.grupo}>
                  {reais.map((q, i) => linhaQuestao(q, i, reais.length))}
                </Grupo>
                <Text style={estilos.fonteNota}>
                  Fonte: padrão de resposta oficial público (s.oab.org.br), com hash conferível
                  em cada questão. A rubrica por pontos é derivada pela Lexia do gabarito
                  comentado oficial; os valores por item são os oficiais.
                </Text>

                <SecHead titulo="Autorais da Lexia" meta="no formato da 2ª fase" />
                <Grupo style={estilos.grupo}>
                  {autorais.map((q, i) => linhaQuestao(q, i, autorais.length))}
                </Grupo>
                <Text style={estilos.fonteNota}>
                  Autoral não é prova real: caso e rubrica escritos pela Lexia, ligados ao
                  artigo vigente do pacote ({versaoPacote}).
                </Text>

                <SecHead titulo="Seu histórico" meta={historico.length ? `${historico.length} tentativa(s)` : undefined} />
                {historico.length === 0 ? (
                  <Text style={estilos.fonteNota}>
                    Nenhuma discursiva corrigida ainda. A nota, os pontos faltantes e a
                    data de revisão ficam guardados neste aparelho.
                  </Text>
                ) : (
                  <Grupo style={estilos.grupo}>
                    {[...historico].reverse().slice(0, 8).map((t, i, arr) => (
                      <View key={`${t.quando}-${i}`} style={[estilos.linha, i < arr.length - 1 && estilos.divisor]}>
                        <View style={{ flex: 1, minWidth: 0 }}>
                          <Text style={estilos.linhaTitulo} numberOfLines={1}>{t.titulo}</Text>
                          <Text style={estilos.linhaMeta}>
                            {t.quando.slice(0, 10).split("-").reverse().join("/")} · revisão em{" "}
                            {t.revisaoEm.split("-").reverse().join("/")}
                          </Text>
                        </View>
                        <Text style={estilos.notaHistorico}>{notaBR(t.nota)}/{notaBR(t.valor)}</Text>
                      </View>
                    ))}
                  </Grupo>
                )}
              </View>
            ) : (
              <View>
                <Text style={estilos.rotuloOrigem}>
                  {questao.origem === "real"
                    ? `Questão real · ${questao.fonte}`
                    : "Questão autoral da Lexia · não é prova real"}
                </Text>
                <Text style={estilos.tituloQuestao}>{questao.titulo}</Text>
                <Text style={estilos.enunciado}>{questao.enunciado}</Text>
                {questao.fonteHash && (
                  <Text style={estilos.fonteNota}>
                    PDF oficial SHA-256 {questao.fonteHash.slice(0, 16)}… · rubrica derivada
                    do gabarito comentado oficial, valores por item oficiais.
                  </Text>
                )}

                <SecHead titulo="Rubrica da correção" meta={`valor ${notaBR(questao.valor)}`} />
                <Grupo style={estilos.grupo}>
                  {questao.rubrica.map((p, i) => (
                    <View key={p.id} style={[estilos.linha, i < questao.rubrica.length - 1 && estilos.divisor]}>
                      <Text style={[estilos.linhaTitulo, { flex: 1 }]}>{p.rotulo}</Text>
                      <Text style={estilos.pontoValor}>{notaBR(p.valor)}</Text>
                    </View>
                  ))}
                </Grupo>

                <SecHead titulo="Sua resposta" meta={`até ${questao.limiteLinhas} linhas`} />
                <TextInput
                  style={estilos.editor}
                  value={resposta}
                  onChangeText={mudarResposta}
                  placeholder="Escreva fundamentando cada ponto no artigo…"
                  placeholderTextColor={cores.tinta3}
                  underlineColorAndroid="transparent"
                  cursorColor={cores.marinho}
                  selectionColor={cores.selecao}
                  multiline
                  textAlignVertical="top"
                  accessibilityLabel="Resposta discursiva"
                />
                <View style={estilos.contagemLinha}>
                  <Text style={[estilos.contagem, acimaDoLimite && { color: cores.vermelho }]}>
                    {contagem.linhasEstimadas} de {questao.limiteLinhas} linhas estimadas ·{" "}
                    {contagem.caracteres} caracteres · {contagem.palavras} palavras
                  </Text>
                </View>
                <Medidor
                  pct={Math.min(100, (contagem.linhasEstimadas / questao.limiteLinhas) * 100)}
                  cor={acimaDoLimite ? cores.vermelho : cores.marinho}
                />
                <Text style={estilos.fonteNota}>
                  Linha estimada: ~80 caracteres, como o caderno de respostas. Rascunho
                  guardado neste aparelho enquanto você escreve.
                </Text>

                <Toque escala={0.97}
                  onPress={corrigir}
                  accessibilityRole="button"
                  style={[estilos.botaoMarinho]}>
                  <Text style={estilos.botaoMarinhoTexto}>Corrigir pela rubrica</Text>
                </Toque>
                <Text style={estilos.limite}>{LIMITE_CORRECAO_AUTOMATICA}</Text>

                {correcao && (
                  <Entrada variante="escala">
                    <View style={estilos.resultado} accessibilityLiveRegion="polite">
                      <Text style={estilos.notaTitulo}>
                        Nota estimada: {notaBR(correcao.nota)} de {notaBR(correcao.valor)}
                      </Text>
                      {correcao.listaDeTermos && (
                        <Text style={estilos.avisoLista}>
                          Seu texto parece lista de termos, sem frases: a nota foi limitada.
                          Escreva a tese em frases fundamentadas.
                        </Text>
                      )}
                      {correcao.itens.map((item) => (
                        <View key={item.id} style={estilos.itemCorrecao}>
                          <Text style={[
                            estilos.itemEstado,
                            item.estado === "presente" && { color: cores.verde },
                            item.estado === "parcial" && { color: cores.ambar },
                            item.estado === "faltante" && { color: cores.vermelho },
                          ]}>
                            {item.estado === "presente" ? "✓ presente" : item.estado === "parcial" ? "◐ parcial" : "✕ faltou"}
                            {` · ${notaBR(item.obtido)}/${notaBR(item.valor)}`}
                          </Text>
                          <Text style={estilos.itemRotulo}>{item.rotulo}</Text>
                          {item.fundamento && (
                            <Toque escala={0.97}
                              onPress={() => abrirArtigo(
                                item.fundamento!.leiId,
                                indiceDoNumero(item.fundamento!.leiId, item.fundamento!.numero),
                              )}
                              accessibilityRole="button"
                              style={[estilos.fundamentoBotao]}>
                              <Text style={estilos.fundamentoTexto}>
                                Artigo vigente no pacote ({versaoPacote}): {item.fundamento.rotulo}
                                {item.citouFundamento ? " · você citou" : " · você não citou"}
                              </Text>
                            </Toque>
                          )}
                        </View>
                      ))}
                      <Text style={estilos.fonteNota}>
                        Guardado no histórico; revisão espaçada agendada pela nota.
                      </Text>
                    </View>
                  </Entrada>
                )}

                {correcao && (
                  <View style={estilos.iaCaixa}>
                    <View style={estilos.iaCabecalho}>
                      <Icone nome="spark" tamanho={16} cor={cores.ia} />
                      <Text style={estilos.iaTitulo}>Correção com IA externa</Text>
                    </View>
                    <Text style={estilos.iaTexto}>
                      Opcional: sua resposta, o enunciado e a rubrica saem do aparelho para a
                      IA externa, com os artigos do pacote como única lei citável. Sem
                      citação do artigo, a correção externa é recusada e vale a local.
                      {!ENDPOINT_IA ? " Neste aparelho a IA externa não está configurada." : ""}
                    </Text>
                    <Toque escala={0.99} opacidade={0.85}
                      onPress={() => setConsentiuEnvio((c) => !c)}
                      accessibilityRole="checkbox"
                      accessibilityState={{ checked: consentiuEnvio }}
                      accessibilityLabel="Consentir enviar minha resposta para a IA externa"
                      style={[estilos.consentimento]}>
                      <View style={[estilos.marcaCaixa, consentiuEnvio && estilos.marcaCaixaAtiva]}>
                        {consentiuEnvio && <Icone nome="check" tamanho={14} cor="#fff" espessura={2.8} />}
                      </View>
                      <Text style={[estilos.consentimentoTexto, { flex: 1 }]}>
                        Consinto enviar esta resposta para a IA externa corrigir
                      </Text>
                    </Toque>
                    <Toque escala={0.97}
                      onPress={corrigirExterna}
                      disabled={!consentiuEnvio || externa.aguardando}
                      accessibilityRole="button"
                      accessibilityState={{ disabled: !consentiuEnvio || externa.aguardando }}
                      style={[estilos.botaoIa, (!consentiuEnvio || externa.aguardando) && { opacity: 0.45 }]}>
                      <Text style={estilos.botaoIaTexto}>
                        {externa.aguardando ? "Corrigindo…" : "Corrigir com IA externa"}
                      </Text>
                    </Toque>
                    {!!externa.motivo && <Text style={estilos.iaTexto}>{externa.motivo}</Text>}
                    {!!externa.texto && (
                      <Text style={estilos.iaResposta} accessibilityLiveRegion="polite">
                        {externa.texto}
                      </Text>
                    )}
                  </View>
                )}

                {correcao && (
                  <View>
                    <Toque escala={0.97}
                      onPress={() => setVerExemplos((v) => !v)}
                      accessibilityRole="button"
                      accessibilityState={{ expanded: verExemplos }}
                      style={[estilos.botaoSecundario]}>
                      <Text style={estilos.botaoSecundarioTexto}>
                        {verExemplos ? "Esconder exemplos" : "Ver exemplo bom e fraco"}
                      </Text>
                    </Toque>
                    {verExemplos && (
                      <Entrada distancia={8} variante="revela">
                        <View>
                          <Text style={estilos.exemploTitulo}>Exemplo bom (síntese da Lexia)</Text>
                          <Text style={estilos.exemploTexto}>{questao.exemploBom}</Text>
                          <Text style={estilos.exemploTitulo}>Exemplo fraco (autoral)</Text>
                          <Text style={estilos.exemploTexto}>{questao.exemploFraco}</Text>
                          <Text style={estilos.fonteNota}>Por que é fraco: {questao.porqueFraco}</Text>
                        </View>
                      </Entrada>
                    )}
                  </View>
                )}
              </View>
            )}
          </ScrollView>
        </View>
      </TelaAnimada>
    </Modal>
  );
}

const criarEstilos = (cores: Paleta) => StyleSheet.create({
  topbar: {
    flexDirection: "row", alignItems: "center", gap: 12,
    paddingHorizontal: 20, paddingTop: 14, paddingBottom: 6,
  },
  voltar: {
    width: 38, height: 38, borderRadius: raios.pilula,
    backgroundColor: cores.superficie, borderWidth: 1, borderColor: cores.linha,
    alignItems: "center", justifyContent: "center",
  },
  migalha: { fontFamily: fontes.interfaceMedia, fontSize: 14, color: cores.tinta2 },
  tituloPagina: {
    fontFamily: fontes.interfaceForte, fontSize: 30, lineHeight: 35,
    letterSpacing: -0.8, color: cores.marinho, marginTop: 8,
  },
  subtitulo: {
    fontFamily: fontes.interface, fontSize: 15, lineHeight: 22,
    color: cores.tinta2, marginTop: 10,
  },
  limite: {
    fontFamily: fontes.interface, fontSize: 13, lineHeight: 19,
    color: cores.ambar, backgroundColor: cores.ambarFundo,
    borderRadius: raios.medio, padding: 12, marginTop: 14, overflow: "hidden",
  },
  grupo: { marginTop: 4 },
  linha: {
    flexDirection: "row", alignItems: "center", gap: 10, paddingVertical: 13,
  },
  divisor: { borderBottomWidth: 1, borderBottomColor: cores.linha },
  linhaTitulo: {
    fontFamily: fontes.interfaceMedia, fontSize: 15, lineHeight: 20, color: cores.tinta,
  },
  linhaMeta: {
    fontFamily: fontes.interface, fontSize: 13, lineHeight: 18, color: cores.tinta2, marginTop: 2,
  },
  linhaTag: { fontFamily: fontes.interfaceForte, fontSize: 12, color: cores.tinta3 },
  fonteNota: {
    fontFamily: fontes.interface, fontSize: 13, lineHeight: 19,
    color: cores.tinta2, marginTop: 10,
  },
  notaHistorico: {
    fontFamily: fontes.interfaceForte, fontSize: 15, color: cores.marinho,
    fontVariant: ["tabular-nums"],
  },
  rotuloOrigem: {
    fontFamily: fontes.interfaceForte, fontSize: 12, lineHeight: 16,
    color: cores.tinta2, marginTop: 8,
  },
  tituloQuestao: {
    fontFamily: fontes.interfaceForte, fontSize: 22, lineHeight: 27,
    letterSpacing: -0.5, color: cores.marinho, marginTop: 6,
  },
  enunciado: {
    fontFamily: fontes.lei, fontSize: 16, lineHeight: 24, color: cores.tinta, marginTop: 12,
  },
  pontoValor: {
    fontFamily: fontes.interfaceForte, fontSize: 14, color: cores.marinho,
    fontVariant: ["tabular-nums"],
  },
  editor: {
    minHeight: 220, backgroundColor: cores.superficie, borderWidth: 1,
    borderColor: cores.linha, borderRadius: raios.cartao, padding: 16,
    fontFamily: fontes.interface, fontSize: 16, lineHeight: 24, color: cores.tinta,
    ...sombraCartao,
  },
  contagemLinha: { marginTop: 10, marginBottom: 6 },
  contagem: {
    fontFamily: fontes.interfaceMedia, fontSize: 13, color: cores.tinta2,
    fontVariant: ["tabular-nums"],
  },
  botaoMarinho: {
    backgroundColor: cores.acao, borderRadius: raios.pilula,
    paddingVertical: 15, alignItems: "center", marginTop: 18,
  },
  botaoMarinhoTexto: { fontFamily: fontes.interfaceForte, fontSize: 16, color: cores.sobreAcao },
  resultado: {
    backgroundColor: cores.superficie, borderWidth: 1, borderColor: cores.linha,
    borderRadius: raios.cartao, padding: 16, marginTop: 18, ...sombraCartao,
  },
  notaTitulo: {
    fontFamily: fontes.interfaceForte, fontSize: 20, lineHeight: 25, color: cores.marinho,
  },
  avisoLista: {
    fontFamily: fontes.interface, fontSize: 14, lineHeight: 20,
    color: cores.vermelho, marginTop: 8,
  },
  itemCorrecao: { marginTop: 14 },
  itemEstado: { fontFamily: fontes.interfaceForte, fontSize: 13 },
  itemRotulo: {
    fontFamily: fontes.interface, fontSize: 15, lineHeight: 21, color: cores.tinta, marginTop: 2,
  },
  fundamentoBotao: { marginTop: 4 },
  fundamentoTexto: {
    fontFamily: fontes.interfaceMedia, fontSize: 13, lineHeight: 18, color: cores.marinho,
  },
  iaCaixa: {
    backgroundColor: cores.iaFundo, borderRadius: raios.cartao, padding: 16, marginTop: 18,
  },
  iaCabecalho: { flexDirection: "row", alignItems: "center", gap: 8 },
  iaTitulo: { fontFamily: fontes.interfaceForte, fontSize: 16, color: cores.tinta },
  iaTexto: {
    fontFamily: fontes.interface, fontSize: 14, lineHeight: 20, color: cores.tinta2, marginTop: 8,
  },
  consentimento: { flexDirection: "row", alignItems: "center", gap: 10, marginTop: 14 },
  marcaCaixa: {
    width: 24, height: 24, borderRadius: 7, borderWidth: 1.5,
    borderColor: cores.linha, backgroundColor: cores.superficie,
    alignItems: "center", justifyContent: "center",
  },
  marcaCaixaAtiva: { backgroundColor: cores.iaForte, borderColor: cores.iaForte },
  consentimentoTexto: {
    fontFamily: fontes.interfaceMedia, fontSize: 14, lineHeight: 19, color: cores.tinta,
  },
  botaoIa: {
    backgroundColor: cores.iaForte, borderRadius: raios.pilula,
    paddingVertical: 14, alignItems: "center", marginTop: 14,
  },
  botaoIaTexto: { fontFamily: fontes.interfaceForte, fontSize: 15, color: "#fff" },
  iaResposta: {
    fontFamily: fontes.interface, fontSize: 15, lineHeight: 22, color: cores.tinta, marginTop: 12,
  },
  botaoSecundario: {
    borderWidth: 1, borderColor: cores.linha, backgroundColor: cores.superficie,
    borderRadius: raios.pilula, paddingVertical: 13, alignItems: "center", marginTop: 18,
  },
  botaoSecundarioTexto: {
    fontFamily: fontes.interfaceForte, fontSize: 15, color: cores.marinho,
  },
  exemploTitulo: {
    fontFamily: fontes.interfaceForte, fontSize: 15, color: cores.marinho, marginTop: 16,
  },
  exemploTexto: {
    fontFamily: fontes.lei, fontSize: 15, lineHeight: 22, color: cores.tinta, marginTop: 6,
  },
});
