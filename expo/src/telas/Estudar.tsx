import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  Modal, ScrollView, StyleSheet, Text, TextInput, View,
} from "react-native";
import { AcendeAoMudar, CheckPop, DeslizaAoTrocar, Entrada, NumeroContando, PopAoMudar, TremeFirme, Toque } from "../componentes/motion";
import { fontes, raios } from "../tema/tokens";
import type { Paleta } from "../tema/tokens";
import { useTemaEstilos } from "../tema/Tema";
import { artigoGuardado, leiPorId, leisLista } from "../dados/pacote";
import type { ItemGuardado } from "../dados/tipos";
import { normalizar, trecho } from "../logica/busca";
import type { Aba, AbrirArtigo } from "../logica/navegacao";
import {
  Cabecalho, EstadoVazio, Fundo, Grupo, Medidor, SecHead, TelaAnimada, useEstilosComuns, metaLei,
} from "../componentes/comuns";
import { Icone } from "../componentes/Icones";
import { Discursivas } from "../componentes/Discursivas";
import { useAuth } from "@clerk/expo";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { QUESTOES, type Questao } from "../dados/questoes";
import { carregarBancoQuestoes } from "../logica/questoes-offline";
import {
  TEMAS_DISCURSIVA, corrigirDiscursiva, embaralharAlternativas, hojeISO, pontosFracos,
  questoesDoSimulado, resumoSimulado, revisarCartao, vencidos,
  type CartaoRevisao, type RespostaHistorico, type TemaDiscursiva,
} from "../logica/estudo";
import {
  ASSUNTOS, BANCAS, CONFIG_PADRAO, OBJETIVOS, TIPOS_QUESTAO,
  assuntoDaQuestao, estatisticas, filtrarPorAssuntos, montarSessao, nivelAtual,
  paraCertoErrado, planoDoDia, rotuloHonestoBanca, validarConfig,
  type BancaId, type ConfigEstudo, type ObjetivoId, type TipoQuestao,
} from "../logica/adaptativo";

// Estudar 0.8.0 — quiz bonito e plano adaptativo por objetivo/assuntos/
// banca/tipo (skill aprendizagem_design_motion: M3 uma pergunta por tela
// com opções grandes, M15 feedback imediato por decisão, M13 progresso
// visível no componente, M16 tela final de conquista, M4 número-herói +
// barras em onda nas estatísticas, unslopping nas superfícies). Preserva
// fila de revisão espaçada, mapa livre, questão ligada a artigo,
// discursiva com rubrica, simulado, pontos fracos e cartão Plus.
// Nada de número inventado: desempenho vem só do histórico real;
// questão de concurso é autoral no estilo da banca, rotulada como tal.
const CHAVE_CONFIG = "lexia:estudo-config";

function indiceDoNumero(leiId: string, numero: string): number {
  const lei = leiPorId(leiId);
  if (!lei) return 0;
  // CLT: os dois primeiros "artigos" são o decreto de aprovação
  // (numero 1 e 2 repetidos); o art. 1º/2º da Consolidação vem
  // depois. Na CF, duplicata é corpo × ADCT e a primeira é a certa.
  const i = lei.artigos.findIndex((a) =>
    String(a.numero) === numero &&
    !/^(Fica aprovada|O presente decreto-lei entrará em vigor)/.test(a.texto));
  return i >= 0 ? i : 0;
}

function trechoDoArtigo(leiId: string, numero: string): string {
  return trecho(leiPorId(leiId)?.artigos[indiceDoNumero(leiId, numero)]?.texto ?? "", [], 180);
}

// taxa pode vir como fração (0..1) ou percentual (0..100) da lógica.
function pctDe(taxa: number): number {
  if (!Number.isFinite(taxa)) return 0;
  return Math.round(taxa <= 1 ? taxa * 100 : taxa);
}

function rotuloObjetivo(id: ObjetivoId): string {
  return OBJETIVOS.find((o) => o.id === id)?.rotulo ?? id;
}
function rotuloBanca(id: BancaId): string {
  return BANCAS.find((b) => b.id === id)?.rotulo ?? id;
}
function rotuloTipo(id: TipoQuestao): string {
  return TIPOS_QUESTAO.find((t) => t.id === id)?.rotulo ?? id;
}
function rotuloAssunto(id: string): string {
  return ASSUNTOS.find((a) => a.id === id)?.rotulo ?? id;
}

// Item mínimo para registrar histórico/cartão (questão ou tema discursivo).
interface ItemRespondido {
  id: string;
  area: string;
  ref: string;
  leiId: string;
  numero: string;
}

// Ajuda da Lexia no erro: explicação local/extrativa gerada dos dados
// reais (ponto fraco + porque + trecho exato do artigo do pacote),
// nomeada como ajuda no aparelho — sem enviar nada, sem inventar fonte.
function AjudaLocal({
  area, refArtigo, porque, leiId, numero, abrirArtigo,
}: {
  area: string;
  refArtigo: string;
  porque: string;
  leiId: string;
  numero: string;
  abrirArtigo: AbrirArtigo;
}) {
  const { cores, estilos } = useTemaEstilos(criarEstilos);
  const [aberta, setAberta] = useState(false);
  if (!aberta) {
    return (
      <Toque escala={0.97}
        onPress={() => setAberta(true)}
        accessibilityRole="button"
        accessibilityLabel="Pedir ajuda da Lexia sobre este erro"
        style={[estilos.ajudaBotao]}>
        <Icone nome="spark" tamanho={16} cor={cores.ia} />
        <Text style={estilos.ajudaBotaoTexto}>Pedir ajuda da Lexia</Text>
      </Toque>
    );
  }
  return (
    <Entrada distancia={8} variante="revela">
      <View style={estilos.ajudaCaixa} accessibilityLiveRegion="polite">
        <View style={estilos.ajudaCabecalho}>
          <Icone nome="spark" tamanho={16} cor={cores.ia} />
          <Text style={estilos.ajudaTitulo}>Ajuda da Lexia</Text>
        </View>
        <Text style={estilos.ajudaTexto}>
          Seu ponto a reforçar aqui é {area} ({refArtigo}). {porque}
        </Text>
        <Text style={estilos.feedbackTrecho}>“{trechoDoArtigo(leiId, numero)}” — {refArtigo}</Text>
        <Text style={estilos.ajudaFonte}>
          Gerado no aparelho, sem enviar nada. Artigo na sua fila de revisão.
        </Text>
        <Toque escala={0.97}
          onPress={() => abrirArtigo(leiId, indiceDoNumero(leiId, numero))}
          accessibilityRole="button"
          style={[estilos.feedbackBotao]}>
          <Text style={estilos.feedbackBotaoTexto}>Abrir o artigo e reler</Text>
        </Toque>
      </View>
    </Entrada>
  );
}

function FeedbackQuestao({
  acertou, porque, questao, abrirArtigo,
}: {
  acertou: boolean;
  porque: string;
  questao: Questao;
  abrirArtigo: AbrirArtigo;
}) {
  const { cores, estilos } = useTemaEstilos(criarEstilos);
  return (
    <Entrada distancia={10} variante={acertou ? "escala" : "revela"}>
      <AcendeAoMudar chave={acertou ? "certo" : "errado"} cor={acertou ? cores.verdeFundo : cores.vermelhoFundo}>
        <View style={[estilos.feedback, acertou ? estilos.feedbackOk : estilos.feedbackErro]} accessibilityLiveRegion="polite">
          <View style={estilos.feedbackCabeca}>
            {acertou
              ? <CheckPop tamanho={24} />
              : (
                <PopAoMudar chave="erro" intensidade={1.06}>
                  <View style={estilos.feedbackErroSelo}>
                    <Text style={estilos.feedbackErroSeloTexto}>×</Text>
                  </View>
                </PopAoMudar>
              )}
            <Text style={estilos.feedbackTitulo}>{acertou ? "Certo." : "Não foi dessa vez."}</Text>
          </View>
          <Text style={estilos.feedbackTexto}>{porque}</Text>
          <Text style={estilos.feedbackTrecho}>“{trechoDoArtigo(questao.leiId, questao.numero)}” — {questao.ref}</Text>
          <Toque escala={0.97}
            onPress={() => abrirArtigo(questao.leiId, indiceDoNumero(questao.leiId, questao.numero))}
            accessibilityRole="button"
            style={[estilos.feedbackBotao]}>
            <Text style={estilos.feedbackBotaoTexto}>Abrir o artigo</Text>
          </Toque>
          {!acertou && (
            <AjudaLocal
              area={questao.area}
              refArtigo={questao.ref}
              porque={questao.porque}
              leiId={questao.leiId}
              numero={questao.numero}
              abrirArtigo={abrirArtigo}
            />
          )}
        </View>
      </AcendeAoMudar>
    </Entrada>
  );
}

// Cartão de questão: múltipla (alternativas embaralhadas) ou certo/errado
// (afirmação derivada da questão autoral). Feedback imediato M15 com
// porque + trecho exato + abrir artigo; rotulagem honesta de banca
// visível quando é concurso.
function CartaoQuestao({
  questao,
  abrirArtigo,
  aoResponder,
  modo = "multipla",
  rotuloHonesto,
}: {
  questao: Questao;
  abrirArtigo: AbrirArtigo;
  aoResponder?: (acertou: boolean) => void;
  modo?: "multipla" | "certo-errado";
  rotuloHonesto?: string;
}) {
  const { cores, estilos } = useTemaEstilos(criarEstilos);
  const [escolha, setEscolha] = useState<number | null>(null);
  const [julgamento, setJulgamento] = useState<boolean | null>(null);
  const exibida = useMemo(
    () => embaralharAlternativas(questao, `${questao.id}:${hojeISO()}`),
    [questao],
  );
  const certoErrado = useMemo(
    () => (modo === "certo-errado" ? paraCertoErrado(questao, `${questao.id}:${hojeISO()}`) : null),
    [questao, modo],
  );
  const acertouMultipla = escolha !== null && escolha === exibida.certa;
  const acertouCE = julgamento !== null && certoErrado !== null && julgamento === certoErrado.correta;

  return (
    <View>
      <Text style={estilos.questaoRef}>{questao.ref}</Text>
      {(questao.origem === "real" || questao.fonte || rotuloHonesto) && (
        <Text style={estilos.rotuloHonesto}>
          {questao.origem === "real"
            ? `Questão real · ${questao.fonte ?? "prova oficial pública"} · gabarito definitivo`
            : questao.fonte
              ? `Questão autoral · ${questao.fonte}`
              : rotuloHonesto}
        </Text>
      )}
      {modo === "certo-errado" && certoErrado ? (
        <>
          <Text style={estilos.questaoTexto}>{certoErrado.afirmacao}</Text>
          <View style={estilos.ceLinha}>
            {([true, false] as const).map((valor) => {
              const estado = julgamento === null ? "" : valor === certoErrado.correta ? "certa" : valor === julgamento ? "errada" : "";
              return (
                <TremeFirme key={String(valor)} style={{ flex: 1 }} chave={estado === "errada" ? `erro-ce-${valor}` : ""}>
                  <Toque escala={0.98} opacidade={0.85}
                    disabled={julgamento !== null}
                    onPress={() => {
                      setJulgamento(valor);
                      aoResponder?.(valor === certoErrado.correta);
                    }}
                    accessibilityRole="button"
                    accessibilityLabel={valor ? "Julgar a afirmação como certa" : "Julgar a afirmação como errada"}
                    accessibilityState={{ disabled: julgamento !== null, selected: julgamento === valor }}
                    style={[
                      estilos.ceBotao,
                      estado === "certa" && estilos.ceCerta,
                      estado === "errada" && estilos.ceErrada,
                    ]}>
                    <PopAoMudar chave={estado} intensidade={1.06}>
                      <Text style={[
                        estilos.ceTexto,
                        estado === "certa" && { color: cores.verde },
                        estado === "errada" && { color: cores.vermelho },
                      ]}>
                        {valor ? "Certo" : "Errado"}
                      </Text>
                    </PopAoMudar>
                  </Toque>
                </TremeFirme>
              );
            })}
          </View>
          {julgamento !== null && (
            <FeedbackQuestao
              acertou={acertouCE}
              porque={certoErrado.explicacao}
              questao={questao}
              abrirArtigo={abrirArtigo}
            />
          )}
        </>
      ) : (
        <>
          <Text style={estilos.questaoTexto}>{questao.q}</Text>
          {exibida.alts.map((alt, i) => {
            const estado =
              escolha === null ? "" : i === exibida.certa ? "certa" : i === escolha ? "errada" : "";
            return (
              <TremeFirme key={i} chave={estado === "errada" ? `erro-${i}` : ""}>
              <AcendeAoMudar
                chave={estado}
                cor={estado === "certa" ? cores.verdeFundo : cores.vermelhoFundo}
                raio={16}
              >
                <Toque escala={0.99} opacidade={0.82}
                  disabled={escolha !== null}
                  onPress={() => {
                    setEscolha(i);
                    aoResponder?.(i === exibida.certa);
                  }}
                  accessibilityRole="button"
                  accessibilityLabel={`Alternativa ${"ABCDE"[i]}: ${alt}`}
                  accessibilityState={{ disabled: escolha !== null, selected: escolha === i }}
                  style={[estilos.alternativa]}>
                  <PopAoMudar chave={estado}>
                    <View
                      style={[
                        estilos.letra,
                        estado === "certa" && estilos.letraCerta,
                        estado === "errada" && estilos.letraErrada,
                      ]}>
                      <Text
                        style={[
                          estilos.letraTexto,
                          (estado === "certa" || estado === "errada") && { color: "#fff" },
                        ]}>
                        {"ABCDE"[i]}
                      </Text>
                    </View>
                  </PopAoMudar>
                  <Text
                    style={[
                      estilos.alternativaTexto,
                      estado === "certa" && { color: cores.verde, fontFamily: fontes.interfaceMedia },
                      estado === "errada" && { color: cores.vermelho },
                    ]}>
                    {alt}
                  </Text>
                </Toque>
              </AcendeAoMudar>
              </TremeFirme>
            );
          })}
          {escolha !== null && (
            <FeedbackQuestao
              acertou={acertouMultipla}
              porque={questao.porque}
              questao={questao}
              abrirArtigo={abrirArtigo}
            />
          )}
        </>
      )}
    </View>
  );
}

// Linha de escolha grande tocável (M3): objetivo, banca, assunto.
function OpcaoLinha({
  titulo, sub, ativo, aoTocar, ultima,
}: {
  titulo: string;
  sub?: string;
  ativo: boolean;
  aoTocar: () => void;
  ultima?: boolean;
}) {
  const { cores, estilos } = useTemaEstilos(criarEstilos);
  return (
    <Toque escala={0.99} opacidade={0.85}
      onPress={aoTocar}
      accessibilityRole="checkbox"
      accessibilityState={{ checked: ativo }}
      accessibilityLabel={titulo}
      style={[estilos.opcaoLinha, !ultima && estilos.divisor]}>
      <View style={[estilos.marcaCaixa, ativo && estilos.marcaCaixaAtiva]}>
        {ativo && (
          <PopAoMudar chave={ativo}>
            <Icone nome="check" tamanho={14} cor={cores.sobreAcao} espessura={2.8} />
          </PopAoMudar>
        )}
      </View>
      <View style={{ flex: 1, minWidth: 0 }}>
        <Text style={[estilos.opcaoTitulo, ativo && { color: cores.marinho }]}>{titulo}</Text>
        {!!sub && <Text style={estilos.opcaoSub}>{sub}</Text>}
      </View>
    </Toque>
  );
}

// Barra horizontal de acerto (estatísticas, unslopping: cor só semântica).
function BarraAcerto({ rotulo, total, acertos, taxa }: { rotulo: string; total: number; acertos: number; taxa: number }) {
  const { cores, estilos } = useTemaEstilos(criarEstilos);
  const pct = pctDe(taxa);
  const cor = pct >= 70 ? cores.verde : pct >= 40 ? cores.ambar : cores.vermelho;
  return (
    <View style={estilos.barraAcerto}>
      <View style={estilos.barraAcertoTopo}>
        <Text style={estilos.barraAcertoRotulo} numberOfLines={1}>{rotulo}</Text>
        <Text style={estilos.barraAcertoValor}>{acertos}/{total} · {pct}%</Text>
      </View>
      <Medidor pct={pct} cor={cor} />
    </View>
  );
}

// Discursiva com rubrica: critérios nomeados antes de escrever, limite
// de linhas quando concurso, correção local existente, trecho da lei e
// ajuda no aparelho quando a nota fica abaixo de 6.
function CartaoDiscursiva({
  tema, config, abrirArtigo, aoCorrigir,
}: {
  tema: TemaDiscursiva;
  config: ConfigEstudo;
  abrirArtigo: AbrirArtigo;
  aoCorrigir?: (acertou: boolean) => void;
}) {
  const { cores, estilos } = useTemaEstilos(criarEstilos);
  const [resposta, setResposta] = useState("");
  const [correcao, setCorrecao] = useState<ReturnType<typeof corrigirDiscursiva> | null>(null);
  const area = leiPorId(tema.leiId) ? metaLei(leiPorId(tema.leiId)!).area : "";
  return (
    <View>
      <Text style={estilos.questaoRef}>{tema.ref}</Text>
      {config.objetivo === "concurso" && (
        <Text style={estilos.rotuloHonesto}>{rotuloHonestoBanca(config.banca, "discursiva")}</Text>
      )}
      <Text style={estilos.questaoTexto}>{tema.enunciado}</Text>
      <Text style={estilos.criteriosTitulo}>
        Critérios da correção{config.objetivo === "concurso" ? " · até 30 linhas" : ""}
      </Text>
      {tema.pontosRubrica.map((p) => (
        <Text key={p.rotulo} style={estilos.criterioItem}>· {p.rotulo}</Text>
      ))}
      <TextInput
        style={estilos.areaTexto}
        value={resposta}
        onChangeText={setResposta}
        placeholder="Sua resposta, com fundamento no artigo…"
        placeholderTextColor={cores.tinta3}
        underlineColorAndroid="transparent"
        cursorColor={cores.marinho}
        selectionColor={cores.selecao}
        multiline
        accessibilityLabel="Resposta discursiva"
      />
      {correcao && (
        <Entrada variante="escala">
          <View
            style={[estilos.feedback, correcao.nota >= 6 ? estilos.feedbackOk : estilos.feedbackErro]}
            accessibilityLiveRegion="polite">
            <View style={estilos.feedbackCabeca}>
              {correcao.nota >= 6 && <CheckPop tamanho={24} />}
              <Text style={estilos.feedbackTitulo}>
                Nota pela rubrica: {correcao.nota.toFixed(1)}/10 · {correcao.palavras} palavras
              </Text>
            </View>
            {correcao.itens.map((item) => (
              <Text key={item.rotulo} style={estilos.feedbackTexto}>
                {item.presente ? "✓" : "Faltou:"} {item.rotulo}
              </Text>
            ))}
            <Text style={estilos.feedbackTrecho}>“{trechoDoArtigo(tema.leiId, tema.numero)}” — {tema.ref}</Text>
            <Toque escala={0.97}
              onPress={() => abrirArtigo(tema.leiId, indiceDoNumero(tema.leiId, tema.numero))}
              accessibilityRole="button"
              style={[estilos.feedbackBotao]}>
              <Text style={estilos.feedbackBotaoTexto}>Ver fundamento · {tema.ref}</Text>
            </Toque>
            {correcao.nota < 6 && (
              <AjudaLocal
                area={area}
                refArtigo={tema.ref}
                porque={`Releia os critérios que faltaram e fundamente cada um no texto do artigo: ${correcao.itens.filter((i) => !i.presente).map((i) => i.rotulo).join("; ") || "estrutura da resposta"}.`}
                leiId={tema.leiId}
                numero={tema.numero}
                abrirArtigo={abrirArtigo}
              />
            )}
          </View>
        </Entrada>
      )}
      <Toque escala={0.97}
        onPress={() => {
          const resultado = corrigirDiscursiva(tema, resposta);
          const primeira = correcao === null;
          setCorrecao(resultado);
          if (primeira) aoCorrigir?.(resultado.nota >= 6);
        }}
        accessibilityRole="button"
        style={[estilos.botaoVioleta]}>
        <Text style={estilos.botaoVioletaTexto}>Corrigir pela rubrica</Text>
      </Toque>
      <Text style={estilos.notaHonesta}>
        Confere os pontos da banca e o fundamento no artigo.
      </Text>
    </View>
  );
}

interface SessaoQuiz {
  questoes: Questao[];
  explicacao: string;
  focoAssunto: string | null;
  nivel: number;
}

interface RespostaSessao {
  assuntoRotulo: string;
  acertou: boolean;
}

// Quiz da sessão adaptativa/diagnóstico (M3+M13+M15+M16): uma pergunta
// por tela, progresso "X de N" + segmentos, feedback imediato, tela
// final de conquista com resultado por assunto e próximo passo.
function QuizSessao({
  aberto, fechar, titulo, sessao, config, diagnostico, abrirArtigo, aoResponder, aoConcluir, aoAjustarAssuntos,
}: {
  aberto: boolean;
  fechar: () => void;
  titulo: string;
  sessao: SessaoQuiz | null;
  config: ConfigEstudo;
  diagnostico: boolean;
  abrirArtigo: AbrirArtigo;
  aoResponder: (item: ItemRespondido, acertou: boolean) => void;
  aoConcluir: (respostas: RespostaSessao[]) => void;
  aoAjustarAssuntos: () => void;
}) {
  const { cores, estilos } = useTemaEstilos(criarEstilos);
  const estilosComuns = useEstilosComuns();
  const [indice, setIndice] = useState(0);
  const [respostas, setRespostas] = useState<RespostaSessao[]>([]);
  const [respondida, setRespondida] = useState(false);

  const temas = useMemo(() => {
    if (config.tipo !== "discursiva") return [];
    if (!config.assuntos.length) return TEMAS_DISCURSIVA;
    return TEMAS_DISCURSIVA.filter((tema) => {
      const lei = leiPorId(tema.leiId);
      const assunto = lei ? assuntoDaQuestao(metaLei(lei).area) : null;
      return assunto !== null && config.assuntos.includes(assunto);
    });
  }, [config.tipo, config.assuntos]);

  const total = config.tipo === "discursiva" ? temas.length : (sessao?.questoes.length ?? 0);
  const terminou = total > 0 && indice >= total;
  const acertos = respostas.filter((r) => r.acertou).length;

  useEffect(() => {
    if (!aberto) return;
    setIndice(0);
    setRespostas([]);
    setRespondida(false);
  }, [aberto, sessao]);

  const registrar = (item: ItemRespondido, acertou: boolean) => {
    aoResponder(item, acertou);
    const assunto = assuntoDaQuestao(item.area);
    setRespostas((r) => [...r, { assuntoRotulo: assunto ? rotuloAssunto(assunto) : item.area, acertou }]);
    setRespondida(true);
  };

  const avancar = () => {
    const proximo = indice + 1;
    setRespondida(false);
    setIndice(proximo);
    if (proximo >= total) aoConcluir(respostas);
  };

  const porAssuntoFinal = useMemo(() => {
    const mapa = new Map<string, { total: number; acertos: number }>();
    for (const r of respostas) {
      const atual = mapa.get(r.assuntoRotulo) ?? { total: 0, acertos: 0 };
      atual.total += 1;
      if (r.acertou) atual.acertos += 1;
      mapa.set(r.assuntoRotulo, atual);
    }
    return [...mapa.entries()].map(([rotulo, v]) => ({ rotulo, ...v }));
  }, [respostas]);

  const questaoAtual = sessao?.questoes[indice];
  const temaAtual = temas[indice];

  return (
    <Modal visible={aberto} transparent={false} animationType="none" onRequestClose={fechar}>
      <TelaAnimada chave={aberto ? "quiz" : "fechado"} profundidade>
        <View style={estilosComuns.tela}>
          <Fundo />
          <View style={estilos.topbar}>
            <Toque escala={0.97}
              onPress={fechar}
              accessibilityRole="button"
              accessibilityLabel="Sair do quiz"
              style={[estilos.voltar]}>
              <Icone nome="fechar" tamanho={18} cor={cores.tinta} espessura={2.4} />
            </Toque>
            <Text style={estilos.migalha}>{titulo}</Text>
          </View>
          <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={estilosComuns.rolagemOverlay}>
            {total === 0 ? (
              <View>
                <EstadoVazio
                  titulo="Sem questão autoral para os assuntos marcados."
                  texto={
                    config.assuntos.length
                      ? `O banco autoral da Lexia ainda não tem questão de ${config.assuntos.map(rotuloAssunto).join(", ")}. Não inventamos questão: ajuste os assuntos ou responda sem filtro enquanto o banco cresce.`
                      : "O banco autoral da Lexia ainda não tem questão para esta configuração. Não inventamos questão."
                  }
                  acao="Ajustar assuntos"
                  aoAgir={aoAjustarAssuntos}
                />
                <Toque escala={0.97}
                  onPress={fechar}
                  accessibilityRole="button"
                  style={[estilos.botaoMarinhoGrande]}>
                  <Text style={estilos.botaoMarinhoTexto}>Voltar para Estudar</Text>
                </Toque>
              </View>
            ) : !terminou ? (
              <View>
                <View style={estilos.quizProgresso}>
                  <Text style={estilos.quizContagem}>
                    Questão {Math.min(indice + 1, total)} de {total}
                  </Text>
                  <View style={estilos.simProgresso}>
                    {Array.from({ length: total }, (_, i) => (
                      <View key={i} style={estilos.simSegmento}>
                        {/* Segmento acende na cor do resultado real:
                            verde acerto, âmbar erro (vira revisão). */}
                        <Medidor
                          pct={i < respostas.length ? 100 : 0}
                          cor={i < respostas.length
                            ? (respostas[i].acertou ? cores.verde : cores.ambar)
                            : cores.marinho}
                        />
                      </View>
                    ))}
                  </View>
                </View>
                {!!sessao?.explicacao && indice === 0 && (
                  <Text style={estilos.quizExplicacao}>{sessao.explicacao}</Text>
                )}
                <View style={estilos.cartaoQuestao}>
                  <DeslizaAoTrocar chave={indice}>
                    {config.tipo === "discursiva" && temaAtual ? (
                      <CartaoDiscursiva
                        key={temaAtual.id}
                        tema={temaAtual}
                        config={config}
                        abrirArtigo={abrirArtigo}
                        aoCorrigir={(acertou) => registrar(
                          {
                            id: temaAtual.id,
                            area: leiPorId(temaAtual.leiId) ? metaLei(leiPorId(temaAtual.leiId)!).area : "",
                            ref: temaAtual.ref,
                            leiId: temaAtual.leiId,
                            numero: temaAtual.numero,
                          },
                          acertou,
                        )}
                      />
                    ) : questaoAtual ? (
                      <CartaoQuestao
                        key={questaoAtual.id}
                        questao={questaoAtual}
                        abrirArtigo={abrirArtigo}
                        modo={config.tipo === "certo-errado" ? "certo-errado" : "multipla"}
                        rotuloHonesto={config.objetivo === "concurso" ? rotuloHonestoBanca(config.banca, config.tipo) : undefined}
                        aoResponder={(acertou) => registrar(questaoAtual, acertou)}
                      />
                    ) : null}
                  </DeslizaAoTrocar>
                </View>
                {respondida && (
                  <Entrada distancia={10} variante="escala">
                    <Toque escala={0.97}
                      onPress={avancar}
                      accessibilityRole="button"
                      style={[estilos.botaoMarinhoGrande]}>
                      <Text style={estilos.botaoMarinhoTexto}>
                        {indice + 1 >= total ? "Ver resultado" : "Próxima questão"}
                      </Text>
                    </Toque>
                  </Entrada>
                )}
                <Text style={estilos.notaHonesta}>
                  Questões reais e autorais, ligadas a artigos. Erros viram revisão.
                </Text>
              </View>
            ) : (
              <View>
                <Entrada indice={0} variante="escala">
                  <View style={estilos.feedbackCabeca}>
                    <CheckPop tamanho={26} />
                    <Text style={estilos.conquistaRotulo}>
                      {diagnostico ? "Diagnóstico concluído" : "Sessão concluída"}
                    </Text>
                  </View>
                  <Text style={estilos.placar}>{acertos}/{total}</Text>
                </Entrada>
                <Text style={estilos.placarTexto}>
                  {diagnostico
                    ? "O plano de hoje mira primeiro onde você mais erra."
                    : acertos === total
                      ? "Tudo certo. A próxima sessão puxa um pouco mais."
                      : "Erros viraram revisão. A próxima sessão volta neles."}
                </Text>
                {!!sessao?.focoAssunto && (
                  <Text style={estilos.quizExplicacao}>
                    Foco desta sessão: {rotuloAssunto(sessao.focoAssunto)} · nível {sessao.nivel} de 3.
                  </Text>
                )}
                <SecHead titulo="Resultado por assunto" />
                <Grupo style={estilos.grupoPlano}>
                  {porAssuntoFinal.map((a, i) => (
                    <Entrada key={a.rotulo} indice={i} variante="lado" distancia={10}>
                      <View style={[estilos.resultadoLinha, i < porAssuntoFinal.length - 1 && estilos.divisor]}>
                        <Text style={[estilos.mapaArea, { flex: 1 }]}>{a.rotulo}</Text>
                        <Text style={[estilos.resultadoValor, a.acertos === a.total ? { color: cores.verde } : { color: cores.ambar }]}>
                          {a.acertos}/{a.total}
                        </Text>
                      </View>
                    </Entrada>
                  ))}
                </Grupo>
                <Toque escala={0.97}
                  onPress={fechar}
                  accessibilityRole="button"
                  style={[estilos.botaoMarinhoGrande]}>
                  <Text style={estilos.botaoMarinhoTexto}>Voltar para Estudar</Text>
                </Toque>
              </View>
            )}
          </ScrollView>
        </View>
      </TelaAnimada>
    </Modal>
  );
}

export function Estudar({
  salvos,
  lidos,
  revisadosHoje,
  alternarRevisado,
  abrirArtigo,
  irPara,
  abrirPlano,
}: {
  salvos: ItemGuardado[];
  lidos: ItemGuardado[];
  revisadosHoje: string[];
  alternarRevisado: (chave: string) => void;
  abrirArtigo: AbrirArtigo;
  irPara: (a: Aba) => void;
  abrirPlano: () => void;
}) {
  const { cores, estilos } = useTemaEstilos(criarEstilos);
  const estilosComuns = useEstilosComuns();
  const [config, setConfig] = useState<ConfigEstudo>(CONFIG_PADRAO);
  const [configAberta, setConfigAberta] = useState(false);
  const [buscaAssunto, setBuscaAssunto] = useState("");
  const [novoAssunto, setNovoAssunto] = useState("");
  const [diagFechado, setDiagFechado] = useState(false);
  const [quiz, setQuiz] = useState<{ titulo: string; sessao: SessaoQuiz; diagnostico: boolean } | null>(null);
  const [ajudaPlanoAberta, setAjudaPlanoAberta] = useState(false);
  const [detalhesStats, setDetalhesStats] = useState(false);
  const [questaoDoDia, setQuestaoDoDia] = useState(0);
  const [discursivaAberta, setDiscursivaAberta] = useState(false);
  const { getToken: obterTokenClerk } = useAuth();
  const [simuladoAberto, setSimuladoAberto] = useState(false);
  const [respostasSimulado, setRespostasSimulado] = useState<boolean[]>([]);
  const [historico, setHistorico] = useState<RespostaHistorico[]>([]);
  const [cartoes, setCartoes] = useState<CartaoRevisao[]>([]);
  // Banco vigente: cache baixado do Supabase (Perfil > Banco de
  // questões) sobre o embutido; sem download, o embutido mesmo.
  // Leitura só do AsyncStorage — funciona sem rede.
  const [banco, setBanco] = useState<Questao[]>(QUESTOES);
  useEffect(() => {
    carregarBancoQuestoes(AsyncStorage, QUESTOES)
      .then((r) => { if (r.doCache > 0) setBanco(r.questoes); })
      .catch(() => {});
  }, []);
  const historicoRef = useRef<RespostaHistorico[]>([]);
  const cartoesRef = useRef<CartaoRevisao[]>([]);

  useEffect(() => {
    AsyncStorage.multiGet(["lexia:estudo-historico", "lexia:estudo-cartoes", CHAVE_CONFIG]).then((pares) => {
      try {
        if (pares[0][1]) {
          const lido = JSON.parse(pares[0][1]);
          historicoRef.current = lido;
          setHistorico(lido);
        }
      } catch {}
      try {
        if (pares[1][1]) {
          const lido = JSON.parse(pares[1][1]);
          cartoesRef.current = lido;
          setCartoes(lido);
        }
      } catch {}
      try {
        if (pares[2][1]) setConfig(validarConfig(JSON.parse(pares[2][1])));
      } catch {}
    }).catch(() => {});
  }, []);

  const salvarConfig = (nova: ConfigEstudo) => {
    setConfig(nova);
    AsyncStorage.setItem(CHAVE_CONFIG, JSON.stringify(nova)).catch(() => {});
  };

  // Histórico enriquecido (assunto/banca/tipo) + cartão de revisão no
  // erro/acerto, como antes. Refs evitam perder resposta em sequência.
  const registrarResposta = (q: ItemRespondido, acertou: boolean, tipo?: TipoQuestao) => {
    const assunto = assuntoDaQuestao(q.area);
    const registro: RespostaHistorico = {
      questaoId: q.id,
      area: q.area,
      ref: q.ref,
      acertou,
      quando: hojeISO(),
      ...(assunto ? { assunto } : {}),
      ...(config.objetivo === "concurso" ? { banca: config.banca } : {}),
      tipo: tipo ?? config.tipo,
    };
    const novoHist = [...historicoRef.current, registro];
    historicoRef.current = novoHist;
    setHistorico(novoHist);
    AsyncStorage.setItem("lexia:estudo-historico", JSON.stringify(novoHist)).catch(() => {});
    const chave = `${q.leiId}:${indiceDoNumero(q.leiId, q.numero)}`;
    const novos = [...cartoesRef.current.filter((c) => c.chave !== chave),
      revisarCartao(cartoesRef.current.find((c) => c.chave === chave), chave, acertou ? 2 : 0)];
    cartoesRef.current = novos;
    setCartoes(novos);
    AsyncStorage.setItem("lexia:estudo-cartoes", JSON.stringify(novos)).catch(() => {});
  };

  const iniciarSessao = (diagnostico: boolean, cfg: ConfigEstudo = config) => {
    const sessao = montarSessao({
      questoes: banco,
      historico: historicoRef.current,
      config: cfg,
      quantas: 5,
    });
    setQuiz({
      titulo: diagnostico ? "Diagnóstico inicial" : "Sessão de hoje",
      sessao: {
        questoes: sessao.questoes as Questao[],
        explicacao: sessao.explicacao,
        focoAssunto: sessao.focoAssunto ?? null,
        nivel: sessao.nivel,
      },
      diagnostico,
    });
  };

  const fila = useMemo(() => {
    const vistos = new Set<string>();
    const dosCartoes = vencidos(cartoes).map((c) => {
      const [leiId, indice] = c.chave.split(":");
      return { leiId, indice: Number(indice), titulo: "", quando: c.venceEm };
    });
    return [...dosCartoes, ...salvos, ...lidos]
      .filter((item) => {
        const chave = `${item.leiId}:${item.indice}`;
        if (vistos.has(chave) || !leiPorId(item.leiId)) return false;
        vistos.add(chave);
        return true;
      })
      .slice(0, 20);
  }, [salvos, lidos, cartoes]);
  const pendentes = fila.filter((f) => !revisadosHoje.includes(`${f.leiId}:${f.indice}`)).length;
  const revisoesVencidas = vencidos(cartoes).length;
  const objetivoAtual = OBJETIVOS.find((o) => o.id === config.objetivo) ?? OBJETIVOS[0];
  const nivel = nivelAtual(historico);
  const plano = planoDoDia({ historico, config, revisoesVencidas });
  const stats = estatisticas(historico, cartoes);

  // Mapa dinâmico: só áreas que entraram no pacote, na ordem da grade de
  // Leis, somando todas as leis da área.
  const mapa = useMemo(() => {
    const ordem = [
      "Constitucional", "Consumidor", "Trabalho", "Civil", "Penal", "Processo",
      "Tributário", "Infância", "Administrativo", "Empresarial", "Social",
    ];
    const porArea = new Map<string, typeof leisLista>();
    for (const lei of leisLista) {
      const area = metaLei(lei).area;
      porArea.set(area, [...(porArea.get(area) ?? []), lei]);
    }
    const areas = [
      ...ordem.filter((a) => porArea.has(a)),
      ...[...porArea.keys()].filter((a) => !ordem.includes(a)),
    ];
    return areas.map((area) => {
      const leis = porArea.get(area) ?? [];
      const total = leis.reduce((s, l) => s + l.artigos.length, 0);
      const ids = new Set(leis.map((l) => l.id));
      const unicos = new Set(
        lidos.filter((l) => ids.has(l.leiId)).map((l) => `${l.leiId}:${l.indice}`),
      ).size;
      const pct = total ? Math.round((unicos / total) * 100) : 0;
      const siglas = leis.map((l) => metaLei(l).sigla).join(" · ");
      return {
        area, lei: leis[0], lidos: unicos, pct,
        sub: unicos
          ? `${siglas} · ${unicos} de ${total} artigos lidos`
          : `${siglas} · comece pelo art. 1º`,
      };
    });
  }, [lidos]);

  const fracosInfo = pontosFracos(historico);
  const fracos = fracosInfo.artigos.map((a) => {
    const q = banco.find((x) => x.ref === a.ref)!;
    return { ...q, erros: a.erros };
  }).filter((q) => q.leiId);
  const leiCDC = leisLista.find((l) => metaLei(l).sigla.toUpperCase() === "CDC");

  // Questão do dia respeita os assuntos marcados; sem questão autoral
  // para eles, estado vazio honesto em vez de trocar o assunto calado.
  const poolDia = useMemo(
    () => filtrarPorAssuntos(banco, config.assuntos) as Questao[],
    [banco, config.assuntos],
  );
  const questaoDiaAtual = poolDia.length ? poolDia[questaoDoDia % poolDia.length] : null;
  const modoDia: "multipla" | "certo-errado" = config.tipo === "certo-errado" ? "certo-errado" : "multipla";

  const assuntosFiltrados = ASSUNTOS.filter((a) =>
    normalizar(a.rotulo).includes(normalizar(buscaAssunto.trim())),
  );
  const totalMarcados = config.assuntos.length + config.assuntosProprios.length;
  const sugeridos = objetivoAtual.assuntosSugeridos ?? [];
  const sugeridosDiferem =
    sugeridos.length > 0 &&
    (sugeridos.length !== config.assuntos.length || sugeridos.some((s) => !config.assuntos.includes(s)));

  const trocarObjetivo = (id: ObjetivoId) => {
    salvarConfig({ ...config, objetivo: id, tipo: id === "oab1" ? "multipla" : config.tipo });
  };
  const alternarAssunto = (id: string) => {
    salvarConfig({
      ...config,
      assuntos: config.assuntos.includes(id)
        ? config.assuntos.filter((a) => a !== id)
        : [...config.assuntos, id],
    });
  };
  const adicionarAssuntoProprio = () => {
    const nome = novoAssunto.trim();
    if (!nome) return;
    if (config.assuntosProprios.some((a) => normalizar(a) === normalizar(nome))) {
      setNovoAssunto("");
      return;
    }
    salvarConfig({ ...config, assuntosProprios: [...config.assuntosProprios, nome] });
    setNovoAssunto("");
  };

  // Ajuda da Lexia no plano: ponto fraco real + trecho do artigo mais
  // errado, gerado no aparelho (sem caixa-preta, sem inventar edital).
  const refMaisErrada = fracosInfo.artigos[0];
  const questaoFraca = refMaisErrada ? banco.find((q) => q.ref === refMaisErrada.ref) : undefined;
  const assuntoFraco = stats.porAssunto.length
    ? [...stats.porAssunto].sort((a, b) => pctDe(a.taxa) - pctDe(b.taxa))[0]
    : null;

  const ultimosDias = stats.porDia.slice(-7);
  const maxDia = Math.max(1, ...ultimosDias.map((d) => d.total));
  const barrasAssunto = stats.porAssunto.length
    ? stats.porAssunto.map((a) => ({ rotulo: a.rotulo, total: a.total, acertos: a.acertos, taxa: a.taxa }))
    : (stats.porArea ?? []).map((a: { area?: string; rotulo?: string; total: number; acertos: number; taxa: number }) => ({
        rotulo: a.rotulo ?? a.area ?? "Área",
        total: a.total,
        acertos: a.acertos,
        taxa: a.taxa,
      }));

  return (
    <View style={estilosComuns.tela}>
      <Fundo />
      <Cabecalho nome="Estudar" />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={estilosComuns.rolagem}>
        <DeslizaAoTrocar chave={config.objetivo}>
          <Text style={estilos.tituloPagina}>{objetivoAtual.rotulo}</Text>
        </DeslizaAoTrocar>

        <View style={estilos.numeros}>
          <View style={estilos.numeroBloco}>
            <PopAoMudar chave={stats.sequenciaDias}>
              <NumeroContando valor={stats.sequenciaDias} style={estilos.numero} />
            </PopAoMudar>
            <Text style={estilos.numeroRotulo}>dias seguidos estudando</Text>
          </View>
          <View style={[estilos.numeroBloco, estilos.numeroDivisor]}>
            <PopAoMudar chave={stats.total}>
              <NumeroContando valor={stats.total} style={estilos.numero} />
            </PopAoMudar>
            <Text style={estilos.numeroRotulo}>questões respondidas</Text>
          </View>
          <View style={[estilos.numeroBloco, estilos.numeroDivisor]}>
            <PopAoMudar chave={pendentes}>
              <NumeroContando valor={pendentes} style={[estilos.numero, pendentes > 0 && { color: cores.ambar }]} />
            </PopAoMudar>
            <Text style={estilos.numeroRotulo}>revisões hoje</Text>
          </View>
        </View>

        {!config.diagnosticoFeito && !diagFechado && (
          <Entrada variante="escala">
            <View style={estilos.diagCard}>
              <Text style={estilos.diagTitulo}>Diagnóstico inicial · 5 questões</Text>
              <Text style={estilos.diagTexto}>
                Para montar seu plano no seu nível. Pode pular.
              </Text>
              <View style={estilos.diagBotoes}>
                <Toque escala={0.97}
                  onPress={() => iniciarSessao(true)}
                  accessibilityRole="button"
                  style={[estilos.botaoMarinho, { marginTop: 0 }]}>
                  <Text style={estilos.botaoMarinhoTexto}>Começar diagnóstico</Text>
                </Toque>
                <Toque escala={0.97}
                  onPress={() => setDiagFechado(true)}
                  accessibilityRole="button"
                  style={[estilos.outraQuestao, { marginTop: 0 }]}>
                  <Text style={estilos.outraQuestaoTexto}>Agora não</Text>
                </Toque>
              </View>
            </View>
          </Entrada>
        )}

        <SecHead titulo="Plano de hoje" meta={`nível ${nivel} de 3`} />
        <View style={estilos.planoCard}>
          <Text style={estilos.planoExplicacao}>{plano.explicacao}</Text>
          {plano.passos.map((passo, i) => (
            <View key={`${i}-${passo}`} style={estilos.planoPasso}>
              <View style={estilos.no}>
                <Text style={estilos.noTexto}>{i + 1}</Text>
              </View>
              <Text style={[estilos.filaMeta, { flex: 1, marginTop: 4 }]}>{passo}</Text>
            </View>
          ))}
          <Toque escala={0.97}
            onPress={() => iniciarSessao(false)}
            accessibilityRole="button"
            style={[estilos.botaoMarinhoGrande]}>
            <Text style={estilos.botaoMarinhoTexto}>
              Começar sessão · {rotuloTipo(config.tipo).toLowerCase()}
            </Text>
          </Toque>
          {!ajudaPlanoAberta ? (
            <Toque escala={0.97}
              onPress={() => setAjudaPlanoAberta(true)}
              accessibilityRole="button"
              accessibilityLabel="Pedir ajuda da Lexia sobre o plano"
              style={[estilos.ajudaBotao]}>
              <Icone nome="spark" tamanho={16} cor={cores.ia} />
              <Text style={estilos.ajudaBotaoTexto}>Pedir ajuda da Lexia</Text>
            </Toque>
          ) : (
            <Entrada distancia={8} variante="revela">
              <View style={estilos.ajudaCaixa} accessibilityLiveRegion="polite">
                <View style={estilos.ajudaCabecalho}>
                  <Icone nome="spark" tamanho={16} cor={cores.ia} />
                  <Text style={estilos.ajudaTitulo}>Ajuda da Lexia · no aparelho</Text>
                </View>
                {stats.vazio ? (
                  <Text style={estilos.ajudaTexto}>
                    Faça o diagnóstico de 5 questões para o plano mirar seus pontos fracos.
                  </Text>
                ) : (
                  <>
                    <Text style={estilos.ajudaTexto}>
                      {assuntoFraco
                        ? `Seu assunto mais fraco até aqui é ${assuntoFraco.rotulo} (${assuntoFraco.acertos} de ${assuntoFraco.total} certas). `
                        : ""}
                      {questaoFraca
                        ? `O artigo que mais caiu nas suas respostas foi ${questaoFraca.ref}: ${questaoFraca.porque}`
                        : "Sem erro até aqui — hoje o nível sobe."}
                    </Text>
                    {!!questaoFraca && (
                      <>
                        <Text style={estilos.feedbackTrecho}>
                          “{trechoDoArtigo(questaoFraca.leiId, questaoFraca.numero)}” — {questaoFraca.ref}
                        </Text>
                        <Toque escala={0.97}
                          onPress={() => abrirArtigo(questaoFraca.leiId, indiceDoNumero(questaoFraca.leiId, questaoFraca.numero))}
                          accessibilityRole="button"
                          style={[estilos.feedbackBotao]}>
                          <Text style={estilos.feedbackBotaoTexto}>Abrir o artigo</Text>
                        </Toque>
                      </>
                    )}
                  </>
                )}
                <Text style={estilos.ajudaFonte}>
                  Gerado no aparelho, sem enviar nada.
                </Text>
              </View>
            </Entrada>
          )}
        </View>

        <SecHead titulo="Seu objetivo" meta={`${totalMarcados} assunto(s) marcado(s)`} />
        <View style={estilos.configCard}>
          <Toque escala={0.99} opacidade={0.85}
            onPress={() => setConfigAberta((a) => !a)}
            accessibilityRole="button"
            accessibilityState={{ expanded: configAberta }}
            accessibilityLabel="Ajustar objetivo, assuntos, banca e tipo de questão"
            style={[estilos.configResumo]}>
            <View style={{ flex: 1, minWidth: 0 }}>
              <Text style={estilos.mapaArea}>{rotuloObjetivo(config.objetivo)}</Text>
              <Text style={estilos.mapaMeta}>
                {totalMarcados
                  ? [...config.assuntos.map(rotuloAssunto), ...config.assuntosProprios].join(" · ")
                  : "Nenhum assunto marcado — banco inteiro"}
                {config.objetivo === "concurso"
                  ? ` · ${rotuloBanca(config.banca)} · ${rotuloTipo(config.tipo)}`
                  : config.objetivo !== "oab1"
                    ? ` · ${rotuloTipo(config.tipo)}`
                    : ""}
              </Text>
            </View>
            <Text style={estilos.fracoAcao}>{configAberta ? "Fechar" : "Ajustar"}</Text>
          </Toque>

          {configAberta && (
            <Entrada distancia={8} variante="revela">
              <View>
                <Text style={estilos.configRotulo}>Objetivo</Text>
                <Grupo style={estilos.grupoPlano}>
                  {OBJETIVOS.map((o, i) => (
                    <OpcaoLinha
                      key={o.id}
                      titulo={o.rotulo}
                      sub={o.descricao}
                      ativo={config.objetivo === o.id}
                      aoTocar={() => trocarObjetivo(o.id)}
                      ultima={i === OBJETIVOS.length - 1}
                    />
                  ))}
                </Grupo>
                {sugeridosDiferem && (
                  <Toque escala={0.97}
                    onPress={() => salvarConfig({ ...config, assuntos: [...sugeridos] })}
                    accessibilityRole="button"
                    style={[estilos.outraQuestao]}>
                    <Text style={estilos.outraQuestaoTexto}>
                      Usar assuntos sugeridos de {rotuloObjetivo(config.objetivo)}
                    </Text>
                  </Toque>
                )}

                <Text style={estilos.configRotulo}>
                  Assuntos que vão cair · {totalMarcados} marcado(s)
                </Text>
                <Text style={estilos.notaHonesta}>
                  Marque o que cai na sua prova. O estudo mira só esses assuntos.
                </Text>
                <TextInput
                  style={estilos.buscaAssunto}
                  value={buscaAssunto}
                  onChangeText={setBuscaAssunto}
                  placeholder="Buscar assunto…"
                  placeholderTextColor={cores.tinta3}
                  underlineColorAndroid="transparent"
                  cursorColor={cores.marinho}
                  selectionColor={cores.selecao}
                  accessibilityLabel="Buscar assunto"
                />
                <Grupo style={estilos.grupoPlano}>
                  {assuntosFiltrados.length === 0 ? (
                    <Text style={[estilos.filaMeta, { paddingVertical: 12 }]}>
                      Nenhum assunto com esse nome. Adicione abaixo.
                    </Text>
                  ) : (
                    assuntosFiltrados.map((a, i) => (
                      <OpcaoLinha
                        key={a.id}
                        titulo={a.rotulo}
                        ativo={config.assuntos.includes(a.id)}
                        aoTocar={() => alternarAssunto(a.id)}
                        ultima={i === assuntosFiltrados.length - 1}
                      />
                    ))
                  )}
                </Grupo>

                {config.assuntosProprios.length > 0 && (
                  <Grupo style={estilos.grupoPlano}>
                    {config.assuntosProprios.map((nome, i) => (
                      <View
                        key={nome}
                        style={[estilos.opcaoLinha, i < config.assuntosProprios.length - 1 && estilos.divisor]}>
                        <View style={[estilos.marcaCaixa, estilos.marcaCaixaAtiva]}>
                          <Icone nome="check" tamanho={14} cor={cores.sobreAcao} espessura={2.8} />
                        </View>
                        <Text style={[estilos.opcaoTitulo, { flex: 1 }]}>{nome}</Text>
                        <Toque escala={0.97}
                          onPress={() => salvarConfig({
                            ...config,
                            assuntosProprios: config.assuntosProprios.filter((a) => a !== nome),
                          })}
                          accessibilityRole="button"
                          accessibilityLabel={`Remover assunto próprio ${nome}`}
                          style={[estilos.removerProprio]}>
                          <Icone nome="fechar" tamanho={16} cor={cores.tinta2} espessura={2.4} />
                        </Toque>
                      </View>
                    ))}
                  </Grupo>
                )}
                <View style={estilos.proprioLinha}>
                  <TextInput
                    style={[estilos.buscaAssunto, { flex: 1, marginTop: 0 }]}
                    value={novoAssunto}
                    onChangeText={setNovoAssunto}
                    placeholder="Assunto próprio (ex.: Direito Eleitoral)"
                    placeholderTextColor={cores.tinta3}
                    underlineColorAndroid="transparent"
                    cursorColor={cores.marinho}
                    selectionColor={cores.selecao}
                    accessibilityLabel="Novo assunto próprio"
                    onSubmitEditing={adicionarAssuntoProprio}
                  />
                  <Toque escala={0.97}
                    onPress={adicionarAssuntoProprio}
                    accessibilityRole="button"
                    style={[estilos.botaoMarinho, { marginTop: 0 }]}>
                    <Text style={estilos.botaoMarinhoTexto}>Adicionar</Text>
                  </Toque>
                </View>
                {config.assuntosProprios.length > 0 && (
                  <Text style={estilos.notaHonesta}>
                    Assunto próprio vira lembrete; questão só quando o banco tiver.
                  </Text>
                )}

                {config.objetivo === "concurso" && (
                  <>
                    <Text style={estilos.configRotulo}>Banca</Text>
                    <Grupo style={estilos.grupoPlano}>
                      {BANCAS.map((b, i) => (
                        <OpcaoLinha
                          key={b.id}
                          titulo={b.rotulo}
                          sub={b.estilo}
                          ativo={config.banca === b.id}
                          aoTocar={() => salvarConfig({ ...config, banca: b.id })}
                          ultima={i === BANCAS.length - 1}
                        />
                      ))}
                    </Grupo>
                    <Text style={estilos.notaHonesta}>
                      Questões reais vêm com a fonte; as autorais, no estilo da banca.
                    </Text>
                  </>
                )}

                {config.objetivo !== "oab1" && (
                  <>
                    <Text style={estilos.configRotulo}>Tipo de questão</Text>
                    <Grupo style={estilos.grupoPlano}>
                      {TIPOS_QUESTAO.map((t, i) => (
                        <OpcaoLinha
                          key={t.id}
                          titulo={t.rotulo}
                          ativo={config.tipo === t.id}
                          aoTocar={() => salvarConfig({ ...config, tipo: t.id })}
                          ultima={i === TIPOS_QUESTAO.length - 1}
                        />
                      ))}
                    </Grupo>
                  </>
                )}

                <Toque escala={0.97}
                  onPress={() => {
                    const nova = { ...config, diagnosticoFeito: false };
                    salvarConfig(nova);
                    setDiagFechado(false);
                    iniciarSessao(true, nova);
                  }}
                  accessibilityRole="button"
                  style={[estilos.outraQuestao]}>
                  <Text style={estilos.outraQuestaoTexto}>Refazer diagnóstico</Text>
                </Toque>
              </View>
            </Entrada>
          )}
        </View>

        <SecHead titulo="Seu desempenho" meta={stats.vazio ? undefined : `${stats.total} ${stats.total===1?"resposta":"respostas"}`} />
        {stats.vazio ? (
          <EstadoVazio
            titulo="Ainda sem respostas"
            texto="Responda a primeira questão para ver seu desempenho."
            acao="Responder a primeira questão"
            aoAgir={() => iniciarSessao(!config.diagnosticoFeito)}
          />
        ) : (
          <View style={estilos.statsCard}>
            <View style={estilos.statsHeroiLinha}>
              <View>
                <NumeroContando
                  valor={pctDe(stats.taxa)}
                  formatar={(n) => `${Math.round(n)}%`}
                  style={estilos.statsHeroi}
                />
                <Text style={estilos.numeroRotulo}>de acerto · {stats.acertos} de {stats.total} questões</Text>
              </View>
              <View style={estilos.statsMini}>
                <Text style={estilos.statsMiniValor}>{stats.sequenciaDias}</Text>
                <Text style={estilos.numeroRotulo}>dias seguidos</Text>
              </View>
              <View style={estilos.statsMini}>
                <Text style={[estilos.statsMiniValor, revisoesVencidas > 0 && { color: cores.ambar }]}>
                  {stats.revisoesVencidas}
                </Text>
                <Text style={estilos.numeroRotulo}>revisões vencidas</Text>
              </View>
            </View>

            <Text style={estilos.configRotulo}>Últimos 7 dias</Text>
            <View style={estilos.graficoDias}>
              {ultimosDias.map((d, i) => {
                const alturaTotal = Math.max(6, Math.round((d.total / maxDia) * 72));
                const alturaAcertos = d.total ? Math.round(alturaTotal * (d.acertos / d.total)) : 0;
                const rotuloDia = d.dia.length >= 10 ? `${d.dia.slice(8, 10)}/${d.dia.slice(5, 7)}` : d.dia;
                return (
                  <View key={d.dia} style={estilos.graficoColuna}>
                    <Text style={estilos.graficoValor}>{d.total || ""}</Text>
                    <Entrada indice={i} variante="escala" distancia={6}>
                      <View style={[estilos.graficoBarra, { height: alturaTotal }]}>
                        <View style={[estilos.graficoBarraAcertos, { height: alturaAcertos }]} />
                      </View>
                    </Entrada>
                    <Text style={estilos.graficoDia}>{rotuloDia}</Text>
                  </View>
                );
              })}
            </View>
            <Text style={estilos.notaHonesta}>
              Verde = acertos.
            </Text>

            {barrasAssunto.length > 0 && (
              <>
                <Text style={estilos.configRotulo}>Acerto por assunto</Text>
                {barrasAssunto.map((a) => (
                  <BarraAcerto key={a.rotulo} {...a} />
                ))}
              </>
            )}
            {(stats.porBanca.length > 0 || stats.porTipo.length > 0) && (
              <Toque escala={0.97} onPress={() => setDetalhesStats((a) => !a)}
                accessibilityRole="button" accessibilityState={{ expanded: detalhesStats }}
                style={estilos.detalhesBotao}>
                <Text style={estilos.detalhesBotaoTexto}>
                  {detalhesStats ? "Esconder detalhes" : "Ver acerto por banca e tipo"}
                </Text>
                <Icone nome="chevron" tamanho={16} cor={cores.tinta2} espessura={2.2} />
              </Toque>
            )}
            {detalhesStats && stats.porBanca.length > 0 && (
              <>
                <Text style={estilos.configRotulo}>Acerto por banca (estilo)</Text>
                {stats.porBanca.map((b) => (
                  <BarraAcerto
                    key={b.banca}
                    rotulo={rotuloBanca(b.banca as BancaId)}
                    total={b.total}
                    acertos={b.acertos}
                    taxa={b.taxa}
                  />
                ))}
              </>
            )}
            {detalhesStats && stats.porTipo.length > 0 && (
              <>
                <Text style={estilos.configRotulo}>Acerto por tipo de questão</Text>
                {stats.porTipo.map((t) => (
                  <BarraAcerto
                    key={t.tipo}
                    rotulo={rotuloTipo(t.tipo as TipoQuestao)}
                    total={t.total}
                    acertos={t.acertos}
                    taxa={t.taxa}
                  />
                ))}
              </>
            )}
          </View>
        )}

        <SecHead titulo="Hoje, numa fila só" />
        <Grupo style={estilos.grupoPlano}>
          {fila.length === 0 ? (
            <View style={estilos.filaVazia}>
              <Text style={estilos.filaTitulo}>Nada vencido hoje.</Text>
              <Text style={estilos.filaMeta}>
                Salve ou leia um artigo e ele entra aqui.
              </Text>
              <Toque escala={0.97}
                onPress={() => irPara("leis")}
                accessibilityRole="button"
                style={[estilos.botaoMarinho]}>
                <Text style={estilos.botaoMarinhoTexto}>Ver as leis</Text>
              </Toque>
            </View>
          ) : (
            fila.slice(0, 6).map((item, i) => {
              const lei = leiPorId(item.leiId)!;
              const art = lei.artigos[item.indice] ?? artigoGuardado(lei, item as never);
              if (!art) return null;
              const chave = `${item.leiId}:${item.indice}`;
              const feito = revisadosHoje.includes(chave);
              const agora = !feito && fila.findIndex((f) => !revisadosHoje.includes(`${f.leiId}:${f.indice}`)) === i;
              return (
                <Entrada key={chave} indice={i} variante="lado" distancia={12}>
                  <View style={[estilos.filaItem, estilos.divisor]}>
                    <Toque escala={0.97}
                      onPress={() => alternarRevisado(chave)}
                      accessibilityRole="checkbox"
                      accessibilityState={{ checked: feito }}
                      accessibilityLabel="Marcar como revisado"
                      style={[
                        estilos.no,
                        feito && estilos.noFeito,
                        agora && estilos.noAgora,
                      ]}>
                      {feito ? (
                        <PopAoMudar chave={feito}>
                          <Icone nome="check" tamanho={14} cor="#fff" espessura={2.6} />
                        </PopAoMudar>
                      ) : (
                        <Text style={[estilos.noTexto, agora && { color: cores.ambar }]}>{i + 1}</Text>
                      )}
                    </Toque>
                    <Toque escala={0.97}
                      style={{ flex: 1, minWidth: 0 }}
                      onPress={() => abrirArtigo(item.leiId, item.indice)}
                      accessibilityRole="button">
                      <Text style={[estilos.filaTitulo, feito && { color: cores.tinta2 }]} numberOfLines={2}>
                        Revisão · {lei.apelido} {art.rotulo || `Art. ${art.numero}`}
                      </Text>
                      <Text style={estilos.filaMeta} numberOfLines={1}>{trecho(art.texto, [], 60)}</Text>
                    </Toque>
                    <Text style={[estilos.filaTag, agora && { color: cores.ambar }]}>
                      {feito ? "feito" : agora ? "vencida" : "hoje"}
                    </Text>
                  </View>
                </Entrada>
              );
            })
          )}
          {[
            {
              titulo: "Lei seca ativa · CDC, arts. 42 a 49",
              meta: "Texto oficial + questões ligadas",
              tag: "começar",
              acao: () => leiCDC && abrirArtigo(leiCDC.id, indiceDoNumero(leiCDC.id, "42")),
            },
            {
              titulo: "Lei que mudou vira estudo",
              meta: "Antes e depois no Diário da lei, quando a lei muda",
              tag: "no Diário",
              acao: () => irPara("inicio"),
            },
            {
              titulo: "Questões ligadas a artigos",
              meta: "Correção pelo trecho exato",
              tag: `${banco.length} questões`,
              acao: () => {
                setRespostasSimulado([]);
                setSimuladoAberto(true);
              },
            },
          ].map((linha, i, arr) => (
            <Toque escala={0.99} opacidade={0.82}
              key={linha.titulo}
              onPress={linha.acao}
              accessibilityRole="button"
              style={[estilos.filaItem,
                i < arr.length - 1 && estilos.divisor]}>
              <View style={estilos.no}>
                <Text style={estilos.noTexto}>{fila.length + i + 1}</Text>
              </View>
              <View style={{ flex: 1, minWidth: 0 }}>
                <Text style={estilos.filaTitulo} numberOfLines={2}>{linha.titulo}</Text>
                <Text style={estilos.filaMeta}>{linha.meta}</Text>
              </View>
              <Text style={estilos.filaTag}>{linha.tag}</Text>
            </Toque>
          ))}
        </Grupo>

        <SecHead titulo="Mapa livre" />
        <Grupo style={estilos.grupoPlano}>
          {mapa.map((m, i) => (
            <Entrada key={m.area} indice={i} variante="lado" distancia={10}>
              <Toque escala={0.99} opacidade={0.82}
                disabled={!m.lei}
                onPress={() => m.lei && abrirArtigo(m.lei.id, 0)}
                accessibilityRole="button"
                style={[estilos.mapaLinha,
                  i < mapa.length - 1 && estilos.divisor]}>
                <View style={{ flex: 1, minWidth: 0 }}>
                  <Text style={estilos.mapaArea}>{m.area}</Text>
                  <Text style={estilos.mapaMeta}>{m.sub}</Text>
                </View>
                <View style={{ width: 76 }}>
                  <Medidor pct={m.pct} cor={m.pct >= 50 ? cores.verde : cores.marinho} />
                </View>
                <Text style={estilos.mapaPct}>{m.lei ? `${m.pct}%` : "—"}</Text>
              </Toque>
            </Entrada>
          ))}
        </Grupo>

        <SecHead
          titulo="Lei seca ativa"
          meta={questaoDiaAtual ? `${(questaoDoDia % poolDia.length) + 1} de ${poolDia.length}` : undefined}
        />
        <View style={estilos.cartaoQuestao}>
          {questaoDiaAtual ? (
            <>
              <TelaAnimada chave={questaoDiaAtual.id} direcao={1}>
                <CartaoQuestao
                  key={questaoDiaAtual.id}
                  questao={questaoDiaAtual}
                  abrirArtigo={abrirArtigo}
                  modo={modoDia}
                  rotuloHonesto={config.objetivo === "concurso" ? rotuloHonestoBanca(config.banca, modoDia) : undefined}
                  aoResponder={(acertou) => registrarResposta(questaoDiaAtual, acertou, modoDia)}
                />
              </TelaAnimada>
              <Toque escala={0.97}
                onPress={() => setQuestaoDoDia((q) => q + 1)}
                accessibilityRole="button"
                style={[estilos.outraQuestao]}>
                <Text style={estilos.outraQuestaoTexto}>Outra questão ligada</Text>
              </Toque>
            </>
          ) : (
            <View>
              <Text style={estilos.filaTitulo}>Sem questão autoral para os assuntos marcados.</Text>
              <Text style={estilos.filaMeta}>
                O banco autoral ainda não tem questão de {config.assuntos.map(rotuloAssunto).join(", ")}.
                Ajuste os assuntos ou desmarque para usar o banco inteiro — a Lexia não inventa questão.
              </Text>
              <Toque escala={0.97}
                onPress={() => setConfigAberta(true)}
                accessibilityRole="button"
                style={[estilos.botaoMarinho]}>
                <Text style={estilos.botaoMarinhoTexto}>Ajustar assuntos</Text>
              </Toque>
            </View>
          )}
        </View>

        <SecHead titulo="Treinar mais" />
        <Toque escala={0.97}
          onPress={() => setDiscursivaAberta(true)}
          accessibilityRole="button"
          style={[estilos.linhaAcao, estilos.linhaDiscursiva]}>
          <View style={{ flex: 1, minWidth: 0 }}>
            <Text style={estilos.linhaAcaoTitulo}>Discursivas · 2ª fase e autorais</Text>
            <Text style={estilos.linhaAcaoMeta}>
              Reais OAB/FGV + autorais, rubrica por pontos e o que faltou
            </Text>
          </View>
          <Icone nome="chevron" tamanho={18} cor={cores.ia} espessura={2.2} />
        </Toque>

                <Toque escala={0.97}
          onPress={() => {
            setRespostasSimulado([]);
            setSimuladoAberto(true);
          }}
          accessibilityRole="button"
          style={[estilos.simuladoCta]}>
          <View style={{ flex: 1, minWidth: 0 }}>
            <Text style={estilos.simuladoTitulo}>Simulado curto · 10 questões</Text>
            <Text style={estilos.simuladoMeta}>
              Cronometrado, nos assuntos marcados, com pontos fracos por matéria e por artigo.
              {respostasSimulado.length ? ` Último: ${respostasSimulado.filter(Boolean).length}/${respostasSimulado.length}.` : ""}
            </Text>
          </View>
          <View style={estilos.irDourado}>
            <Icone nome="seta" tamanho={20} cor={cores.douradoTinta} espessura={2.4} />
          </View>
        </Toque>

        <Text style={estilos.configRotulo}>Pontos fracos</Text>
        {historico.length === 0 ? (
          <EstadoVazio
            titulo="Sem mapa de pontos fracos ainda."
            texto="Erros no estudo viram mapa aqui, para refazer focado."
          />
        ) : fracos.length === 0 ? (
          <EstadoVazio
            titulo="Nenhum ponto fraco até aqui."
            texto={`${historico.length} questão(ões) sem erro. Continue treinando.`}
          />
        ) : (
          <Grupo style={estilos.grupoPlano}>
            {fracos.map((q, i) => (
              <Toque escala={0.99} opacidade={0.82}
                key={q.ref}
                onPress={() => abrirArtigo(q.leiId, indiceDoNumero(q.leiId, q.numero))}
                accessibilityRole="button"
                style={[estilos.fracoLinha,
                  i < fracos.length - 1 && estilos.divisor]}>
                <View style={{ flex: 1, minWidth: 0 }}>
                  <Text style={estilos.mapaArea}>{q.area} · {q.ref}</Text>
                  <Text style={estilos.mapaMeta}>{q.erros} erro(s) · refazer</Text>
                </View>
                <Text style={estilos.fracoAcao}>Abrir artigo</Text>
              </Toque>
            ))}
          </Grupo>
        )}

                <Toque escala={0.97}
          onPress={abrirPlano}
          accessibilityRole="button"
          accessibilityLabel="Ver o plano Plus"
          style={[estilos.plusCard]}>
          <View style={{ flex: 1, minWidth: 0 }}>
            <Text style={estilos.plusTitulo}>Estudo completo, sem trava hoje.</Text>
            <Text style={estilos.plusMeta}>
              O que o Plus acrescenta quando existir.
            </Text>
          </View>
          <View style={{ alignItems: "flex-end", minWidth: 88 }}>
            <Text style={estilos.plusPreco}>Plus</Text>
            <Text style={estilos.plusMeta}>ainda não à venda</Text>
          </View>
        </Toque>
      </ScrollView>

      <Discursivas
        aberto={discursivaAberta}
        fechar={() => setDiscursivaAberta(false)}
        abrirArtigo={(leiId, indice) => {
          setDiscursivaAberta(false);
          abrirArtigo(leiId, indice);
        }}
        obterToken={() => obterTokenClerk().catch(() => null)}
      />

      <QuizSessao
        aberto={quiz !== null}
        fechar={() => setQuiz(null)}
        titulo={quiz?.titulo ?? "Sessão de hoje"}
        sessao={quiz?.sessao ?? null}
        config={config}
        diagnostico={quiz?.diagnostico ?? false}
        abrirArtigo={(leiId, indice) => {
          setQuiz(null);
          abrirArtigo(leiId, indice);
        }}
        aoResponder={(item, acertou) => registrarResposta(item, acertou)}
        aoConcluir={() => {
          if (quiz?.diagnostico) salvarConfig({ ...config, diagnosticoFeito: true });
        }}
        aoAjustarAssuntos={() => {
          setQuiz(null);
          setConfigAberta(true);
        }}
      />

      <Simulado
        banco={banco}
        aberto={simuladoAberto}
        fechar={() => setSimuladoAberto(false)}
        config={config}
        abrirArtigo={(leiId, indice) => {
          setSimuladoAberto(false);
          abrirArtigo(leiId, indice);
        }}
        aoResponderQuestao={(q, acertou) => registrarResposta(q, acertou, "multipla")}
        aoTerminar={(respostas) => setRespostasSimulado(respostas)}
      />
    </View>
  );
}

function Simulado({
  banco,
  aberto,
  fechar,
  config,
  abrirArtigo,
  aoResponderQuestao,
  aoTerminar,
}: {
  banco: Questao[];
  aberto: boolean;
  fechar: () => void;
  config: ConfigEstudo;
  abrirArtigo: AbrirArtigo;
  aoResponderQuestao: (q: Questao, acertou: boolean) => void;
  aoTerminar: (respostas: boolean[]) => void;
}) {
  const { cores, estilos } = useTemaEstilos(criarEstilos);
  const estilosComuns = useEstilosComuns();
  const questoes = useMemo(() => {
    const pool = filtrarPorAssuntos(banco, config.assuntos) as Questao[];
    return questoesDoSimulado(pool);
    // Recalcula ao abrir, com a configuração vigente naquele momento.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [aberto]);
  const [indice, setIndice] = useState(0);
  const [respostas, setRespostas] = useState<boolean[]>([]);
  const [segundos, setSegundos] = useState(0);
  const terminou = questoes.length > 0 && indice >= questoes.length;
  const cronometro = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (!aberto) return;
    setIndice(0);
    setRespostas([]);
    setSegundos(0);
    cronometro.current = setInterval(() => setSegundos((s) => s + 1), 1000);
    return () => {
      if (cronometro.current) clearInterval(cronometro.current);
    };
  }, [aberto]);

  useEffect(() => {
    if (terminou && cronometro.current) clearInterval(cronometro.current);
  }, [terminou]);

  const tempo = `${String(Math.floor(segundos / 60)).padStart(2, "0")}:${String(segundos % 60).padStart(2, "0")}`;
  const acertos = respostas.filter(Boolean).length;

  return (
    <Modal visible={aberto} transparent={false} animationType="none" onRequestClose={fechar}>
      <TelaAnimada chave={aberto ? "simulado" : "fechado"} profundidade>
        <View style={estilosComuns.tela}>
          <Fundo />
          <View style={estilos.topbar}>
            <Toque escala={0.97}
              onPress={fechar}
              accessibilityRole="button"
              accessibilityLabel="Sair do simulado"
              style={[estilos.voltar]}>
              <Icone nome="fechar" tamanho={18} cor={cores.tinta} espessura={2.4} />
            </Toque>
            <Text style={estilos.migalha}>Simulado curto · {rotuloObjetivo(config.objetivo)}</Text>
          </View>
          <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={estilosComuns.rolagemOverlay}>
            {questoes.length === 0 ? (
              <View>
                <EstadoVazio
                  titulo="Sem questão autoral para os assuntos marcados."
                  texto={`O banco autoral ainda não tem questão de ${config.assuntos.map(rotuloAssunto).join(", ")} para montar o simulado. Ajuste os assuntos em Seu objetivo — a Lexia não inventa questão.`}
                />
                <Toque escala={0.97}
                  onPress={fechar}
                  accessibilityRole="button"
                  style={[estilos.botaoMarinhoGrande]}>
                  <Text style={estilos.botaoMarinhoTexto}>Voltar para Estudar</Text>
                </Toque>
              </View>
            ) : (
              <>
                <View style={estilos.simMeta}>
                  <Text style={estilos.cronometro}>{tempo}</Text>
                  <View style={estilos.simProgresso}>
                    {questoes.map((_, i) => (
                      <View key={i} style={estilos.simSegmento}>
                        <Medidor
                          pct={i < respostas.length ? 100 : 0}
                          cor={i < respostas.length
                            ? (respostas[i] ? cores.verde : cores.ambar)
                            : cores.marinho}
                        />
                      </View>
                    ))}
                  </View>
                  <Text style={estilos.simContagem}>
                    {Math.min(indice + 1, questoes.length)}/{questoes.length}
                  </Text>
                </View>

                {!terminou ? (
                  <View style={estilos.cartaoQuestao}>
                    <DeslizaAoTrocar chave={indice}>
                      <CartaoQuestao
                        key={indice}
                        questao={questoes[indice]}
                        abrirArtigo={abrirArtigo}
                        rotuloHonesto={config.objetivo === "concurso" ? rotuloHonestoBanca(config.banca, "multipla") : undefined}
                        aoResponder={(acertou) => {
                          aoResponderQuestao(questoes[indice], acertou);
                          const novas = [...respostas, acertou];
                          setRespostas(novas);
                          setTimeout(() => {
                            if (indice + 1 >= questoes.length) aoTerminar(novas);
                            setIndice(indice + 1);
                          }, 900);
                        }}
                      />
                    </DeslizaAoTrocar>
                    <Text style={estilos.notaHonesta}>
                      Questões reais e autorais, ligadas a artigos. Erros viram revisão.
                    </Text>
                  </View>
                ) : (
                  <View>
                    {/* M16 (fila refs-lexia): encerramento dedicado com
                        resumo real — placar, tempo/ritmo, resultado por
                        área e próximo passo tocável. Princípio Pico-Fim,
                        visual próprio; nada de banner que some. */}
                    {(() => {
                      const resumo = resumoSimulado(questoes, respostas, segundos);
                      return (
                        <>
                          <Entrada indice={0} variante="escala">
                            <View style={estilos.feedbackCabeca}>
                              <CheckPop tamanho={26} />
                              <Text style={estilos.conquistaRotulo}>Simulado concluído</Text>
                            </View>
                            <Text style={estilos.placar}>
                              {resumo.acertos}/{resumo.total}
                            </Text>
                          </Entrada>
                          <Text style={estilos.placarTexto}>
                            {resumo.erros === 0
                              ? "Tudo certo neste simulado."
                              : `${resumo.pct}% de acerto. Erros viraram pontos fracos no Estudar.`}
                          </Text>
                          <Text style={estilos.quizExplicacao}>
                            Tempo {resumo.tempo} · {resumo.segundosPorQuestao}s por questão
                          </Text>
                          <SecHead titulo="Resultado por área" />
                          <Grupo style={estilos.grupoPlano}>
                            {resumo.porArea.map((a, i) => (
                              <Entrada key={a.area} indice={i} variante="lado" distancia={10}>
                                <View style={[estilos.resultadoLinha, i < resumo.porArea.length - 1 && estilos.divisor]}>
                                  <Text style={[estilos.mapaArea, { flex: 1 }]}>{a.area}</Text>
                                  <Text style={[estilos.resultadoValor, a.acertos === a.total ? { color: cores.verde } : { color: cores.ambar }]}>
                                    {a.acertos}/{a.total}
                                  </Text>
                                </View>
                              </Entrada>
                            ))}
                          </Grupo>
                          {resumo.rever && (
                            <Toque escala={0.97}
                              onPress={() => abrirArtigo(resumo.rever!.leiId, indiceDoNumero(resumo.rever!.leiId, resumo.rever!.numero))}
                              accessibilityRole="button"
                              accessibilityLabel={`Próximo passo: rever ${resumo.rever.ref}`}
                              style={[estilos.botaoMarinhoGrande]}>
                              <Text style={estilos.botaoMarinhoTexto}>
                                Próximo passo · rever {resumo.rever.ref}
                              </Text>
                            </Toque>
                          )}
                        </>
                      );
                    })()}
                    <Toque escala={0.97}
                      onPress={fechar}
                      accessibilityRole="button"
                      style={[estilos.botaoMarinhoGrande]}>
                      <Text style={estilos.botaoMarinhoTexto}>Voltar para Estudar</Text>
                    </Toque>
                  </View>
                )}
              </>
            )}
          </ScrollView>
        </View>
      </TelaAnimada>
    </Modal>
  );
}

const criarEstilos = (cores: Paleta) => StyleSheet.create({
  tituloPagina: {
    fontFamily: fontes.interfaceForte, fontSize: 30, letterSpacing: -0.9,
    color: cores.tinta, marginTop: 20,
  },
  grupoPlano: { borderRadius: 16, shadowOpacity: 0, elevation: 0 },
  numeros: {
    flexDirection: "row", marginTop: 16, paddingVertical: 14,
    borderTopWidth: 1, borderTopColor: cores.linha,
    borderBottomWidth: 1, borderBottomColor: cores.linha,
  },
  numeroBloco: { flex: 1, minWidth: 0 },
  numeroDivisor: { borderLeftWidth: 1, borderLeftColor: cores.linha, paddingLeft: 16 },
  numero: { fontFamily: fontes.interfaceForte, fontSize: 30, letterSpacing: -0.9, color: cores.tinta, fontVariant: ["tabular-nums"] },
  numeroRotulo: { fontFamily: fontes.interfaceMedia, fontSize: 12, lineHeight: 16, color: cores.tinta2, marginTop: 6 },
  notaHonesta: { fontFamily: fontes.interface, fontSize: 12, lineHeight: 18, color: cores.tinta2, marginTop: 10 },
  detalhesBotao: {
    flexDirection: "row", alignItems: "center", justifyContent: "space-between",
    minHeight: 48, marginTop: 10, paddingHorizontal: 4,
  },
  detalhesBotaoTexto: { fontFamily: fontes.interfaceNegrito, fontSize: 14, color: cores.tinta2 },
  divisor: { borderBottomWidth: 1, borderBottomColor: cores.linha },
  filaVazia: { paddingVertical: 16 },
  filaItem: { flexDirection: "row", gap: 12, alignItems: "flex-start", paddingVertical: 16, paddingRight: 2, minHeight: 64 },
  no: {
    width: 28, height: 28, borderRadius: 14, marginTop: 1, alignItems: "center", justifyContent: "center",
    borderWidth: 1.5, borderColor: cores.vidroBorda, backgroundColor: cores.vidroForte,
  },
  noFeito: { backgroundColor: cores.verdeForte, borderColor: cores.verdeForte },
  noAgora: { borderColor: cores.ambarBorda, backgroundColor: cores.ambarFundo },
  noTexto: { fontFamily: fontes.interfaceForte, fontSize: 13, color: cores.tinta2 },
  filaTitulo: { fontFamily: fontes.interfaceNegrito, fontSize: 15, lineHeight: 20, color: cores.tinta },
  filaMeta: { fontFamily: fontes.interface, fontSize: 13, lineHeight: 19, color: cores.tinta2, marginTop: 2 },
  filaTag: {
    minWidth: 44, textAlign: "right", marginTop: 4,
    fontFamily: fontes.interfaceForte, fontSize: 11, letterSpacing: 0.6,
    textTransform: "uppercase", color: cores.tinta3,
  },
  botaoMarinho: {
    alignSelf: "flex-start", minHeight: 48, justifyContent: "center", marginTop: 12,
    paddingHorizontal: 18, borderRadius: 14, backgroundColor: cores.acao,
  },
  botaoMarinhoGrande: {
    minHeight: 52, justifyContent: "center", alignItems: "center", marginTop: 20,
    borderRadius: raios.medio, backgroundColor: cores.acao,
  },
  botaoMarinhoTexto: { fontFamily: fontes.interfaceNegrito, fontSize: 13, color: cores.sobreAcao },
  mapaLinha: { flexDirection: "row", alignItems: "flex-start", gap: 12, paddingVertical: 12, minHeight: 60 },
  mapaArea: { fontFamily: fontes.interfaceNegrito, fontSize: 15, lineHeight: 20, color: cores.tinta },
  mapaMeta: { fontFamily: fontes.interface, fontSize: 12, lineHeight: 17, color: cores.tinta2, marginTop: 2 },
  mapaPct: {
    width: 42, textAlign: "right", paddingTop: 2,
    fontFamily: fontes.interfaceForte, fontSize: 13, color: cores.tinta,
  },
  cartaoQuestao: {
    paddingVertical: 16, paddingLeft: 16,
    borderLeftWidth: 3, borderLeftColor: cores.dourado,
    borderTopWidth: 1, borderTopColor: cores.linha,
    borderBottomWidth: 1, borderBottomColor: cores.linha,
  },
  questaoRef: {
    fontFamily: fontes.interfaceForte, fontSize: 12, letterSpacing: 0.7,
    textTransform: "uppercase", color: cores.douradoTinta,
  },
  rotuloHonesto: {
    fontFamily: fontes.interfaceMedia, fontSize: 12, lineHeight: 17,
    color: cores.ambar, marginTop: 6,
  },
  questaoTexto: { fontFamily: fontes.interfaceMedia, fontSize: 16, lineHeight: 24, color: cores.tinta, marginTop: 8, marginBottom: 12 },
  alternativa: {
    flexDirection: "row", gap: 12, alignItems: "flex-start", minHeight: 56,
    paddingVertical: 12, paddingHorizontal: 2, borderBottomWidth: 1, borderBottomColor: cores.linha,
  },
  letra: {
    width: 28, height: 28, borderRadius: 14, alignItems: "center", justifyContent: "center",
    borderWidth: 1.5, borderColor: cores.vidroBorda, backgroundColor: cores.vidroForte,
  },
  letraCerta: { backgroundColor: cores.verdeForte, borderColor: cores.verdeForte },
  letraErrada: { backgroundColor: cores.vermelhoForte, borderColor: cores.vermelhoForte },
  letraTexto: { fontFamily: fontes.interfaceForte, fontSize: 13, color: cores.tinta2 },
  alternativaTexto: { flex: 1, fontFamily: fontes.interface, fontSize: 15, lineHeight: 22, color: cores.tinta },
  ceLinha: { flexDirection: "row", gap: 12, marginTop: 4 },
  ceBotao: {
    flex: 1, minHeight: 64, alignItems: "center", justifyContent: "center",
    borderRadius: raios.medio, borderWidth: 1.5, borderColor: cores.vidroBorda,
    backgroundColor: cores.vidroForte,
  },
  ceCerta: { borderColor: cores.verde, backgroundColor: cores.verdeFundo },
  ceErrada: { borderColor: cores.vermelho, backgroundColor: cores.vermelhoFundo },
  ceTexto: { fontFamily: fontes.interfaceForte, fontSize: 17, color: cores.tinta },
  feedback: { marginTop: 16, borderRadius: raios.medio, padding: 16, borderWidth: 1 },
  feedbackOk: { backgroundColor: cores.verdeFundo, borderColor: cores.verdeBorda },
  feedbackErro: { backgroundColor: cores.vermelhoFundo, borderColor: cores.vermelhoBorda },
  feedbackCabeca: { flexDirection: "row", alignItems: "center", gap: 8 },
  feedbackErroSelo: {
    width: 24, height: 24, borderRadius: 12, backgroundColor: cores.vermelhoFundo,
    alignItems: "center", justifyContent: "center",
  },
  feedbackErroSeloTexto: { fontFamily: fontes.interfaceForte, fontSize: 12, color: cores.vermelho },
  feedbackTitulo: { fontFamily: fontes.interfaceNegrito, fontSize: 14, color: cores.tinta },
  feedbackTexto: { fontFamily: fontes.interface, fontSize: 14, lineHeight: 22, color: cores.tinta, marginTop: 3 },
  feedbackTrecho: {
    fontFamily: fontes.interface, fontStyle: "italic", fontSize: 15, lineHeight: 23,
    color: cores.tinta, marginTop: 10, paddingLeft: 14, borderLeftWidth: 2, borderLeftColor: cores.dourado,
  },
  feedbackBotao: {
    alignSelf: "flex-start", minHeight: 48, justifyContent: "center", marginTop: 14,
    paddingHorizontal: 2,
  },
  feedbackBotaoTexto: { fontFamily: fontes.interfaceNegrito, fontSize: 13, color: cores.marinho, textDecorationLine: "underline" },
  outraQuestao: {
    alignSelf: "flex-start", minHeight: 48, justifyContent: "center", marginTop: 12,
    paddingHorizontal: 18, borderRadius: 14,
    borderWidth: 1, borderColor: cores.linha, backgroundColor: cores.superficie,
  },
  outraQuestaoTexto: { fontFamily: fontes.interfaceNegrito, fontSize: 13, color: cores.tinta },
  ajudaBotao: {
    flexDirection: "row", alignItems: "center", gap: 8, alignSelf: "flex-start",
    minHeight: 48, justifyContent: "center", marginTop: 8, paddingHorizontal: 2,
  },
  ajudaBotaoTexto: { fontFamily: fontes.interfaceNegrito, fontSize: 13, color: cores.ia, textDecorationLine: "underline" },
  ajudaCaixa: {
    marginTop: 12, paddingLeft: 14,
    borderLeftWidth: 2, borderLeftColor: cores.ia,
  },
  ajudaCabecalho: { flexDirection: "row", alignItems: "center", gap: 8 },
  ajudaTitulo: { fontFamily: fontes.interfaceForte, fontSize: 13, color: cores.ia },
  ajudaTexto: { fontFamily: fontes.interface, fontSize: 14, lineHeight: 22, color: cores.tinta, marginTop: 8 },
  ajudaFonte: { fontFamily: fontes.interface, fontSize: 12, lineHeight: 18, color: cores.tinta2, marginTop: 10 },
  criteriosTitulo: {
    fontFamily: fontes.interfaceForte, fontSize: 12, letterSpacing: 0.6,
    textTransform: "uppercase", color: cores.tinta2, marginTop: 4, marginBottom: 6,
  },
  criterioItem: { fontFamily: fontes.interface, fontSize: 13, lineHeight: 20, color: cores.tinta2 },
  linhaAcao: {
    flexDirection: "row", gap: 16, alignItems: "center", minHeight: 64, paddingVertical: 12,
    borderTopWidth: 1, borderTopColor: cores.linha,
    borderBottomWidth: 1, borderBottomColor: cores.linha,
  },
  linhaDiscursiva: { borderColor: cores.iaBorda },
  linhaAcaoTitulo: { fontFamily: fontes.interfaceNegrito, fontSize: 15, lineHeight: 20, color: cores.tinta },
  linhaAcaoMeta: { fontFamily: fontes.interface, fontSize: 13, lineHeight: 19, color: cores.tinta2, marginTop: 2 },
  simuladoCta: {
    flexDirection: "row", gap: 16, alignItems: "center", minHeight: 72,
    paddingVertical: 14, paddingLeft: 16,
    borderLeftWidth: 3, borderLeftColor: cores.dourado,
    borderTopWidth: 1, borderTopColor: cores.linha,
    borderBottomWidth: 1, borderBottomColor: cores.linha,
  },
  simuladoTitulo: { fontFamily: fontes.interfaceNegrito, fontSize: 17, lineHeight: 22, color: cores.tinta },
  simuladoMeta: { fontFamily: fontes.interface, fontSize: 13, lineHeight: 20, color: cores.tinta2, marginTop: 4 },
  irDourado: { alignItems: "center", justifyContent: "center" },
  fracoLinha: { flexDirection: "row", gap: 12, alignItems: "flex-start", paddingVertical: 12, minHeight: 60 },
  fracoAcao: {
    fontFamily: fontes.interfaceForte, fontSize: 13, color: cores.marinho,
    textDecorationLine: "underline", paddingTop: 2,
  },
  plusCard: {
    flexDirection: "row", gap: 16, alignItems: "flex-start", minHeight: 64,
    paddingVertical: 14, paddingLeft: 16,
    borderLeftWidth: 3, borderLeftColor: cores.dourado,
    borderTopWidth: 1, borderTopColor: cores.linha,
    borderBottomWidth: 1, borderBottomColor: cores.linha,
  },
  plusTitulo: { fontFamily: fontes.interfaceNegrito, fontSize: 15, lineHeight: 20, color: cores.tinta },
  plusMeta: { fontFamily: fontes.interface, fontSize: 13, lineHeight: 20, color: cores.tinta2, marginTop: 3 },
  plusPreco: { fontFamily: fontes.interfaceForte, fontSize: 20, color: cores.douradoTinta },
  folhaTitulo: { fontFamily: fontes.interfaceForte, fontSize: 20, letterSpacing: -0.4, color: cores.tinta },
  areaTexto: {
    minHeight: 110, marginTop: 16, padding: 16, borderRadius: raios.medio, textAlignVertical: "top",
    borderWidth: 1.5, borderColor: cores.linha, backgroundColor: cores.vidro,
    fontFamily: fontes.interface, fontSize: 15, lineHeight: 23, color: cores.tinta,
  },
  botaoVioleta: {
    minHeight: 52, justifyContent: "center", alignItems: "center", marginTop: 16,
    borderRadius: raios.medio, backgroundColor: cores.iaForte,
  },
  botaoVioletaTexto: { fontFamily: fontes.interfaceForte, fontSize: 15, color: "#fff" },
  topbar: {
    flexDirection: "row", alignItems: "center", gap: 12, minHeight: 65,
    paddingHorizontal: 16, paddingVertical: 8,
    backgroundColor: cores.vidro,
    borderBottomWidth: 1, borderBottomColor: cores.vidroBorda,
  },
  voltar: {
    width: 48, height: 48, borderRadius: 24, alignItems: "center", justifyContent: "center",
    borderWidth: 1, borderColor: cores.vidroBorda, backgroundColor: cores.vidroForte,
  },
  migalha: { fontFamily: fontes.interfaceNegrito, fontSize: 15, color: cores.tinta, flex: 1 },
  simMeta: { flexDirection: "row", alignItems: "center", gap: 16, marginTop: 14, marginBottom: 16 },
  cronometro: {
    fontFamily: fontes.interfaceForte, fontSize: 28, letterSpacing: -0.6, fontVariant: ["tabular-nums"],
    color: cores.tinta, minWidth: 66,
  },
  simProgresso: { flex: 1, flexDirection: "row", gap: 4 },
  simSegmento: { flex: 1, height: 5, borderRadius: 99, backgroundColor: cores.vidroTrilha, overflow: "hidden" },
  simContagem: { width: 38, textAlign: "right", fontFamily: fontes.interfaceForte, fontSize: 13, color: cores.tinta2 },
  conquistaRotulo: {
    fontFamily: fontes.interfaceForte, fontSize: 12, letterSpacing: 0.8,
    textTransform: "uppercase", color: cores.verde, marginTop: 24,
  },
  placar: { fontFamily: fontes.interfaceForte, fontSize: 56, letterSpacing: -2.2, color: cores.tinta, marginTop: 8 },
  placarTexto: { fontFamily: fontes.interface, fontSize: 15, lineHeight: 24, color: cores.tinta2, marginTop: 14 },
  resultadoLinha: { flexDirection: "row", alignItems: "center", gap: 12, paddingVertical: 12, minHeight: 52 },
  resultadoValor: { fontFamily: fontes.interfaceForte, fontSize: 16, fontVariant: ["tabular-nums"] },
  quizProgresso: { marginTop: 14, marginBottom: 12 },
  quizContagem: { fontFamily: fontes.interfaceForte, fontSize: 13, color: cores.tinta2, marginBottom: 8 },
  quizExplicacao: { fontFamily: fontes.interface, fontSize: 13, lineHeight: 20, color: cores.tinta2, marginBottom: 12 },
  diagCard: {
    marginTop: 16, paddingVertical: 14, paddingLeft: 16,
    borderLeftWidth: 3, borderLeftColor: cores.marinho,
    borderTopWidth: 1, borderTopColor: cores.linha,
    borderBottomWidth: 1, borderBottomColor: cores.linha,
  },
  diagTitulo: { fontFamily: fontes.interfaceNegrito, fontSize: 16, lineHeight: 21, color: cores.tinta },
  diagTexto: { fontFamily: fontes.interface, fontSize: 13, lineHeight: 20, color: cores.tinta2, marginTop: 6 },
  diagBotoes: { flexDirection: "row", flexWrap: "wrap", gap: 10, marginTop: 14 },
  planoCard: { paddingVertical: 4 },
  planoExplicacao: { fontFamily: fontes.lei, fontSize: 17, lineHeight: 25, color: cores.tinta },
  planoPasso: { flexDirection: "row", gap: 12, alignItems: "flex-start", marginTop: 12 },
  configCard: {
    paddingVertical: 4,
    borderTopWidth: 1, borderTopColor: cores.linha,
    borderBottomWidth: 1, borderBottomColor: cores.linha,
  },
  configResumo: { flexDirection: "row", gap: 12, alignItems: "flex-start", minHeight: 52 },
  configRotulo: {
    fontFamily: fontes.interfaceForte, fontSize: 12, letterSpacing: 0.7,
    textTransform: "uppercase", color: cores.tinta2, marginTop: 20, marginBottom: 8,
  },
  opcaoLinha: { flexDirection: "row", gap: 12, alignItems: "flex-start", paddingVertical: 12, minHeight: 52 },
  marcaCaixa: {
    width: 26, height: 26, borderRadius: 8, marginTop: 1, alignItems: "center", justifyContent: "center",
    borderWidth: 1.5, borderColor: cores.vidroBorda, backgroundColor: cores.vidroForte,
  },
  marcaCaixaAtiva: { backgroundColor: cores.acao, borderColor: cores.acao },
  opcaoTitulo: { fontFamily: fontes.interfaceNegrito, fontSize: 15, lineHeight: 20, color: cores.tinta },
  opcaoSub: { fontFamily: fontes.interface, fontSize: 12, lineHeight: 17, color: cores.tinta2, marginTop: 2 },
  buscaAssunto: {
    minHeight: 52, marginTop: 12, marginBottom: 12, paddingHorizontal: 16,
    borderRadius: raios.medio, borderWidth: 1.5, borderColor: cores.linha,
    backgroundColor: cores.vidro, fontFamily: fontes.interface, fontSize: 15, color: cores.tinta,
  },
  proprioLinha: { flexDirection: "row", gap: 10, alignItems: "center", marginTop: 12 },
  removerProprio: {
    width: 48, height: 48, borderRadius: 24, alignItems: "center", justifyContent: "center",
  },
  statsCard: {
    paddingVertical: 14,
    borderTopWidth: 1, borderTopColor: cores.linha,
    borderBottomWidth: 1, borderBottomColor: cores.linha,
  },
  statsHeroiLinha: { flexDirection: "row", gap: 16, alignItems: "flex-start" },
  statsHeroi: {
    fontFamily: fontes.interfaceForte, fontSize: 52, letterSpacing: -2,
    color: cores.tinta, fontVariant: ["tabular-nums"],
  },
  statsMini: { flex: 1, minWidth: 0, paddingTop: 8 },
  statsMiniValor: {
    fontFamily: fontes.interfaceForte, fontSize: 26, letterSpacing: -0.6,
    color: cores.tinta, fontVariant: ["tabular-nums"],
  },
  graficoDias: {
    flexDirection: "row", alignItems: "flex-end", gap: 8, marginTop: 8,
    paddingTop: 8, borderBottomWidth: 1, borderBottomColor: cores.linha,
  },
  graficoColuna: { flex: 1, alignItems: "center", justifyContent: "flex-end" },
  graficoValor: {
    fontFamily: fontes.interfaceForte, fontSize: 11, color: cores.tinta2,
    fontVariant: ["tabular-nums"], minHeight: 15,
  },
  graficoBarra: {
    width: 22, borderRadius: 6, backgroundColor: cores.superficie2,
    justifyContent: "flex-end", overflow: "hidden",
  },
  graficoBarraAcertos: { width: "100%", backgroundColor: cores.verdeForte },
  graficoDia: { fontFamily: fontes.interfaceMedia, fontSize: 11, color: cores.tinta3, marginTop: 6, marginBottom: 8 },
  barraAcerto: { marginTop: 12 },
  barraAcertoTopo: { flexDirection: "row", gap: 12, alignItems: "center", marginBottom: 6 },
  barraAcertoRotulo: { flex: 1, fontFamily: fontes.interfaceMedia, fontSize: 13, color: cores.tinta },
  barraAcertoValor: {
    fontFamily: fontes.interfaceForte, fontSize: 12, color: cores.tinta2,
    fontVariant: ["tabular-nums"],
  },
});
