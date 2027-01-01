import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  Modal, ScrollView, StyleSheet, Text, TextInput, View,
} from "react-native";
import { Entrada, Folha, PopAoMudar, Toque } from "../componentes/motion";
import { cores, fontes, raios, sombraCartao } from "../tema/tokens";
import { artigoGuardado, leiPorId, leisLista } from "../dados/pacote";
import type { ItemGuardado } from "../dados/tipos";
import { trecho } from "../logica/busca";
import type { Aba, AbrirArtigo } from "../logica/navegacao";
import {
  Cabecalho, EstadoVazio, Fundo, Grupo, Medidor, SecHead, TelaAnimada, estilosComuns, metaLei,
} from "../componentes/comuns";
import { Icone } from "../componentes/Icones";

// Estudar (protótipo Plus): objetivo OAB 1ª fase, números, "Hoje, numa
// fila só", Mapa livre, Lei seca ativa, Discursiva, Simulado, pontos
// fracos e cartão da fase de teste. Decisão do Andre (2027-01-01): tudo
// liberado no teste, nada trancado atrás do Plus. Fila de revisão e
// questões ligadas a artigos reais funcionam; o que ainda não existe
// (trilha pelo edital, IA/discursiva) é estado honesto nomeado, sem
// inventar IA funcional nem progresso falso.
const OBJETIVOS = [
  { id: "oab1", nome: "OAB 1ª fase", titulo: "OAB · 1ª fase", sub: "Atrasou? A trilha recalcula." },
  { id: "oab2", nome: "OAB 2ª fase", titulo: "OAB · 2ª fase", sub: "Peça prática e discursiva com correção da IA." },
  { id: "concurso", nome: "Concurso · tribunais", titulo: "Concurso · tribunais", sub: "Trilha pelo edital, lei seca das matérias que mais caem." },
] as const;

// Questões ligadas a artigos reais do pacote (mesmas do protótipo).
const QUESTOES = [
  {
    leiId: "cdc", numero: "49", ref: "CDC · Art. 49", area: "Consumidor",
    q: "Consumidora comprou um celular em loja virtual e o recebeu em 10 de março. Em 16 de março, arrependida, quer devolver o aparelho sem defeito. Segundo o CDC, ela:",
    alts: [
      "Não pode devolver, porque o produto não tem defeito.",
      "Pode desistir em até 7 dias do recebimento, sem precisar justificar.",
      "Pode desistir em até 30 dias, desde que pague o frete de retorno.",
      "Só pode desistir se a loja concordar por escrito.",
    ],
    certa: 1,
    porque: "A compra foi fora do estabelecimento comercial (online), então vale o direito de arrependimento: 7 dias do recebimento, sem justificativa.",
    trechoLei: "“O consumidor pode desistir do contrato, no prazo de 7 dias a contar de sua assinatura ou do ato de recebimento do produto ou serviço…” — CDC, art. 49",
  },
  {
    leiId: "constituicao-federal", numero: "5", ref: "CF/88 · Art. 5º", area: "Constitucional",
    q: "O caput do art. 5º da Constituição garante a inviolabilidade do direito à:",
    alts: [
      "Vida, liberdade, igualdade, segurança e propriedade.",
      "Vida, saúde, educação, moradia e transporte.",
      "Liberdade, propriedade, herança, voto e sigilo.",
      "Igualdade, segurança, previdência, lazer e cultura.",
    ],
    certa: 0,
    porque: "São os cinco direitos-base do caput; saúde, educação e moradia são direitos sociais do art. 6º — pegadinha clássica.",
    trechoLei: "“...garantindo-se... a inviolabilidade do direito à vida, à liberdade, à igualdade, à segurança e à propriedade...” — CF, art. 5º, caput",
  },
] as const;

type Questao = (typeof QUESTOES)[number];

function indiceDoNumero(leiId: string, numero: string): number {
  const lei = leiPorId(leiId);
  if (!lei) return 0;
  const i = lei.artigos.findIndex((a) => String(a.numero) === numero);
  return i >= 0 ? i : 0;
}

function CartaoQuestao({
  questao,
  abrirArtigo,
  aoResponder,
}: {
  questao: Questao;
  abrirArtigo: AbrirArtigo;
  aoResponder?: (acertou: boolean) => void;
}) {
  const [escolha, setEscolha] = useState<number | null>(null);
  const acertou = escolha !== null && escolha === questao.certa;
  return (
    <View>
      <Text style={estilos.questaoRef}>{questao.ref}</Text>
      <Text style={estilos.questaoTexto}>{questao.q}</Text>
      {questao.alts.map((alt, i) => {
        const estado =
          escolha === null ? "" : i === questao.certa ? "certa" : i === escolha ? "errada" : "";
        return (
          <Toque escala={0.99} opacidade={0.82}
            key={i}
            disabled={escolha !== null}
            onPress={() => {
              setEscolha(i);
              aoResponder?.(i === questao.certa);
            }}
            accessibilityRole="button"
            style={[estilos.alternativa]}       >
            <PopAoMudar chave={estado}>
            <View
              style={[
                estilos.letra,
                estado === "certa" && estilos.letraCerta,
                estado === "errada" && estilos.letraErrada,
              ]}
            >
              <Text
                style={[
                  estilos.letraTexto,
                  (estado === "certa" || estado === "errada") && { color: "#fff" },
                ]}
              >
                {"ABCD"[i]}
              </Text>
            </View>
            </PopAoMudar>
            <Text
              style={[
                estilos.alternativaTexto,
                estado === "certa" && { color: cores.verde, fontFamily: fontes.interfaceMedia },
                estado === "errada" && { color: cores.vermelho },
              ]}
            >
              {alt}
            </Text>
          </Toque>
        );
      })}
      {escolha !== null && (
        <Entrada distancia={10}>
        <View style={[estilos.feedback, acertou ? estilos.feedbackOk : estilos.feedbackErro]}>
          <Text style={estilos.feedbackTitulo}>{acertou ? "Certo." : "Não foi dessa vez."}</Text>
          <Text style={estilos.feedbackTexto}>{questao.porque}</Text>
          <Text style={estilos.feedbackTrecho}>{questao.trechoLei}</Text>
          <Toque escala={0.97}
            onPress={() => abrirArtigo(questao.leiId, indiceDoNumero(questao.leiId, questao.numero))}
            accessibilityRole="button"
            style={[estilos.feedbackBotao]}       >
            <Text style={estilos.feedbackBotaoTexto}>Abrir o artigo</Text>
          </Toque>
        </View>
        </Entrada>
      )}
    </View>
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
  const [objetivo, setObjetivo] = useState<(typeof OBJETIVOS)[number]["id"]>("oab1");
  const [questaoDoDia, setQuestaoDoDia] = useState(0);
  const [discursivaAberta, setDiscursivaAberta] = useState(false);
  const [respostaDiscursiva, setRespostaDiscursiva] = useState("");
  const [simuladoAberto, setSimuladoAberto] = useState(false);
  const [respostasSimulado, setRespostasSimulado] = useState<boolean[]>([]);

  const fila = useMemo(() => {
    const vistos = new Set<string>();
    return [...salvos, ...lidos]
      .filter((item) => {
        const chave = `${item.leiId}:${item.indice}`;
        if (vistos.has(chave) || !leiPorId(item.leiId)) return false;
        vistos.add(chave);
        return true;
      })
      .slice(0, 20);
  }, [salvos, lidos]);
  const pendentes = fila.filter((f) => !revisadosHoje.includes(`${f.leiId}:${f.indice}`)).length;
  const objetivoAtual = OBJETIVOS.find((o) => o.id === objetivo) ?? OBJETIVOS[0];

  // Mapa dinâmico: só áreas que entraram no pacote, na ordem da grade de
  // Leis, somando todas as leis da área. Área que entrou nunca diz
  // "ainda não entrou"; área fora do pacote simplesmente não aparece.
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

  const fracos = QUESTOES.filter((_, i) => respostasSimulado[i] === false);
  const leiCDC = leisLista.find((l) => metaLei(l).sigla.toUpperCase() === "CDC");

  return (
    <View style={estilosComuns.tela}>
      <Fundo />
      <Cabecalho nome="Estudar" />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={estilosComuns.rolagem}>
        <Entrada indice={0}>
        <Text style={estilos.tituloPagina}>{objetivoAtual.titulo}</Text>
        <Text style={estilos.subPagina}>{objetivoAtual.sub}</Text>
        </Entrada>

        <View style={estilos.numeros}>
          <View style={estilos.numeroBloco}>
            <Text style={estilos.numero}>—</Text>
            <Text style={estilos.numeroRotulo}>dias pra prova</Text>
          </View>
          <View style={[estilos.numeroBloco, estilos.numeroDivisor]}>
            <Text style={estilos.numero}>—</Text>
            <Text style={estilos.numeroRotulo}>do edital</Text>
          </View>
          <View style={[estilos.numeroBloco, estilos.numeroDivisor]}>
            <Text style={[estilos.numero, { color: "#b97d10" }]}>{pendentes}</Text>
            <Text style={estilos.numeroRotulo}>revisões hoje</Text>
          </View>
        </View>
        <Text style={estilos.notaHonesta}>
          Data da prova e trilha pelo edital ainda não entraram; as revisões acima são as suas, de
          verdade. Nesta fase de teste, tudo que existe está liberado.
        </Text>

        <View style={estilos.objetivos}>
          {OBJETIVOS.map((o) => {
            const ativo = o.id === objetivo;
            return (
              <Toque escala={0.97}
                key={o.id}
                onPress={() => setObjetivo(o.id)}
                accessibilityRole="button"
                accessibilityState={{ selected: ativo }}
                style={[estilos.objetivo,
                  ativo && estilos.objetivoAtivo]}           >
                <PopAoMudar chave={ativo}>
                <Text style={[estilos.objetivoTexto, ativo && estilos.objetivoTextoAtivo]}>{o.nome}</Text>
                </PopAoMudar>
              </Toque>
            );
          })}
        </View>

        <SecHead titulo="Hoje, numa fila só" meta="revisão + trilha + questões" />
        <Grupo>
          {fila.length === 0 ? (
            <View style={estilos.filaVazia}>
              <Text style={estilos.filaTitulo}>Nada vencido hoje.</Text>
              <Text style={estilos.filaMeta}>
                Salve ou leia um artigo e ele entra na fila de revisão — liberada por completo nesta
                fase de teste.
              </Text>
              <Toque escala={0.97}
                onPress={() => irPara("leis")}
                accessibilityRole="button"
                style={[estilos.botaoMarinho]}           >
                <Text style={estilos.botaoMarinhoTexto}>Ver as leis</Text>
              </Toque>
            </View>
          ) : (
            fila.slice(0, 6).map((item, i) => {
              const lei = leiPorId(item.leiId)!;
              const art = artigoGuardado(lei, item);
              if (!art) return null;
              const chave = `${item.leiId}:${item.indice}`;
              const feito = revisadosHoje.includes(chave);
              const agora = !feito && fila.findIndex((f) => !revisadosHoje.includes(`${f.leiId}:${f.indice}`)) === i;
              return (
                <View key={chave} style={[estilos.filaItem, estilos.divisor]}>
                  <Toque escala={0.97}
                    onPress={() => alternarRevisado(chave)}
                    accessibilityRole="checkbox"
                    accessibilityState={{ checked: feito }}
                    accessibilityLabel="Marcar como revisado"
                    style={[
                      estilos.no,
                      feito && estilos.noFeito,
                      agora && estilos.noAgora,
                    ]}
                  >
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
                    accessibilityRole="button"
                  >
                    <Text style={[estilos.filaTitulo, feito && { color: cores.tinta2 }]} numberOfLines={2}>
                      Revisão · {lei.apelido} {art.rotulo || `Art. ${art.numero}`}
                    </Text>
                    <Text style={estilos.filaMeta} numberOfLines={1}>{trecho(art.texto, [], 60)}</Text>
                  </Toque>
                  <Text style={[estilos.filaTag, agora && { color: cores.ambar }]}>
                    {feito ? "feito" : agora ? "vencida" : "hoje"}
                  </Text>
                </View>
              );
            })
          )}
          {[
            {
              titulo: "Lei seca ativa · CDC, arts. 42 a 49",
              meta: "Texto oficial + questões ligadas",
              tag: "liberado",
              acao: () => leiCDC && abrirArtigo(leiCDC.id, indiceDoNumero(leiCDC.id, "42")),
            },
            {
              titulo: "Lei que mudou vira estudo",
              meta: "Antes/depois + 1 questão nova · ainda não ligado",
              tag: "em breve",
              acao: abrirPlano,
            },
            {
              titulo: "Questões ligadas a artigos",
              meta: "Correção pelo trecho exato",
              tag: `${QUESTOES.length} questões`,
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
                i < arr.length - 1 && estilos.divisor]}         >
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
        <Grupo>
          {mapa.map((m, i) => (
            <Toque escala={0.99} opacidade={0.82}
              key={m.area}
              disabled={!m.lei}
              onPress={() => m.lei && abrirArtigo(m.lei.id, 0)}
              accessibilityRole="button"
              style={[estilos.mapaLinha,
                i < mapa.length - 1 && estilos.divisor]}         >
              <View style={{ flex: 1, minWidth: 0 }}>
                <Text style={estilos.mapaArea}>{m.area}</Text>
                <Text style={estilos.mapaMeta}>{m.sub}</Text>
              </View>
              <View style={{ width: 76 }}>
                <Medidor pct={m.pct} cor={m.pct >= 50 ? cores.verde : cores.marinho} />
              </View>
              <Text style={estilos.mapaPct}>{m.lei ? `${m.pct}%` : "—"}</Text>
            </Toque>
          ))}
        </Grupo>

        <SecHead titulo="Lei seca ativa" meta={`${questaoDoDia + 1} de ${QUESTOES.length}`} />
        <View style={estilos.cartaoQuestao}>
          <TelaAnimada chave={String(questaoDoDia)} direcao={1}>
          <CartaoQuestao
            key={questaoDoDia}
            questao={QUESTOES[questaoDoDia]}
            abrirArtigo={abrirArtigo}
          />
          </TelaAnimada>
          <Toque escala={0.97}
            onPress={() => setQuestaoDoDia((q) => (q + 1) % QUESTOES.length)}
            accessibilityRole="button"
            style={[estilos.outraQuestao]}       >
            <Text style={estilos.outraQuestaoTexto}>Outra questão ligada</Text>
          </Toque>
        </View>

        <SecHead titulo="Discursiva" />
        <Toque escala={0.97}
          onPress={() => setDiscursivaAberta(true)}
          accessibilityRole="button"
          style={[estilos.linhaAcao, estilos.linhaDiscursiva]}     >
          <View style={{ flex: 1, minWidth: 0 }}>
            <Text style={estilos.linhaAcaoTitulo}>Corrigir resposta com IA</Text>
            <Text style={estilos.linhaAcaoMeta}>Rubrica da banca, fundamento e o que faltou</Text>
          </View>
          <Icone nome="chevron" tamanho={18} cor={cores.ia} espessura={2.2} />
        </Toque>

        <SecHead titulo="Simulado" />
        <Toque escala={0.97}
          onPress={() => {
            setRespostasSimulado([]);
            setSimuladoAberto(true);
          }}
          accessibilityRole="button"
          style={[estilos.simuladoCta]}     >
          <View style={{ flex: 1, minWidth: 0 }}>
            <Text style={estilos.simuladoTitulo}>Simulado curto · {QUESTOES.length} questões</Text>
            <Text style={estilos.simuladoMeta}>
              Cronometrado, com pontos fracos por matéria e por artigo.
            </Text>
          </View>
          <View style={estilos.irDourado}>
            <Icone nome="seta" tamanho={18} cor="#241a05" espessura={2.4} />
          </View>
        </Toque>

        <SecHead titulo="Pontos fracos" />
        {respostasSimulado.length === 0 ? (
          <EstadoVazio
            titulo="Sem mapa de pontos fracos ainda."
            texto="Responda o simulado curto e os erros viram mapa por matéria e por artigo, para refazer focado."
          />
        ) : fracos.length === 0 ? (
          <EstadoVazio
            titulo="Nenhum ponto fraco neste simulado."
            texto={`Você acertou ${respostasSimulado.filter(Boolean).length} de ${QUESTOES.length}. O mapa está liberado nesta fase de teste e cresce com novas questões ligadas.`}
          />
        ) : (
          <Grupo>
            {fracos.map((q, i) => (
              <Toque escala={0.99} opacidade={0.82}
                key={q.ref}
                onPress={() => abrirArtigo(q.leiId, indiceDoNumero(q.leiId, q.numero))}
                accessibilityRole="button"
                style={[estilos.fracoLinha,
                  i < fracos.length - 1 && estilos.divisor]}           >
                <View style={{ flex: 1, minWidth: 0 }}>
                  <Text style={estilos.mapaArea}>{q.area} · {q.ref}</Text>
                  <Text style={estilos.mapaMeta}>errou no simulado · refazer focado</Text>
                </View>
                <Text style={estilos.fracoAcao}>Abrir artigo</Text>
              </Toque>
            ))}
          </Grupo>
        )}

        <SecHead titulo="Fase de teste" />
        <Toque escala={0.97}
          onPress={abrirPlano}
          accessibilityRole="button"
          accessibilityLabel="Fase de teste, tudo liberado. Ver como o plano deve ficar depois"
          style={[estilos.plusCard]}     >
          <View style={{ flex: 1, minWidth: 0 }}>
            <Text style={estilos.plusTitulo}>Tudo liberado nesta fase de teste.</Text>
            <Text style={estilos.plusMeta}>
              O Plus (fila, trilha, simulado e IA de estudo) vem depois; por enquanto, use tudo.
            </Text>
          </View>
          <View style={{ alignItems: "flex-end", minWidth: 88 }}>
            <Text style={estilos.plusPreco}>Grátis</Text>
            <Text style={estilos.plusMeta}>nesta fase</Text>
          </View>
        </Toque>
      </ScrollView>

      <Folha aberta={discursivaAberta} aoFechar={() => setDiscursivaAberta(false)}>
          <Text style={estilos.folhaTitulo}>Discursiva</Text>
          <Text style={estilos.folhaTexto}>
            Escreva sua resposta. A correção por rubrica da banca, com fundamento e o que faltou,
            depende da IA — ainda não ligada, então nada aqui finge correção. Nesta fase de teste
            não há trava de plano: quando a IA ligar, ela entra liberada.
          </Text>
          <TextInput
            style={estilos.areaTexto}
            value={respostaDiscursiva}
            onChangeText={setRespostaDiscursiva}
            placeholder="Sua resposta, com fundamento no artigo…"
            placeholderTextColor={cores.tinta3}
            underlineColorAndroid="transparent"
            cursorColor={cores.marinho}
            selectionColor="rgba(11,36,71,0.25)"
            multiline
            accessibilityLabel="Resposta discursiva"
          />
          <Toque escala={0.97}
            onPress={() => setDiscursivaAberta(false)}
            accessibilityRole="button"
            style={[estilos.botaoVioleta]}       >
            <Text style={estilos.botaoVioletaTexto}>IA ainda não ligada · entendi</Text>
          </Toque>
      </Folha>

      <Simulado
        aberto={simuladoAberto}
        fechar={() => setSimuladoAberto(false)}
        abrirArtigo={abrirArtigo}
        aoTerminar={(respostas) => setRespostasSimulado(respostas)}
      />
    </View>
  );
}

function Simulado({
  aberto,
  fechar,
  abrirArtigo,
  aoTerminar,
}: {
  aberto: boolean;
  fechar: () => void;
  abrirArtigo: AbrirArtigo;
  aoTerminar: (respostas: boolean[]) => void;
}) {
  const [indice, setIndice] = useState(0);
  const [respostas, setRespostas] = useState<boolean[]>([]);
  const [segundos, setSegundos] = useState(0);
  const terminou = indice >= QUESTOES.length;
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
            style={[estilos.voltar]}       >
            <Icone nome="fechar" tamanho={18} cor={cores.tinta} espessura={2.4} />
          </Toque>
          <Text style={estilos.migalha}>Simulado curto · OAB 1ª fase</Text>
        </View>
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={estilosComuns.rolagemOverlay}>
          <View style={estilos.simMeta}>
            <Text style={estilos.cronometro}>{tempo}</Text>
            <View style={estilos.simProgresso}>
              {QUESTOES.map((_, i) => (
                <View key={i} style={estilos.simSegmento}>
                  <Medidor pct={i < respostas.length ? 100 : 0} cor={cores.marinho} />
                </View>
              ))}
            </View>
            <Text style={estilos.simContagem}>
              {Math.min(indice + 1, QUESTOES.length)}/{QUESTOES.length}
            </Text>
          </View>

          {!terminou ? (
            <View style={estilos.cartaoQuestao}>
              <CartaoQuestao
                key={indice}
                questao={QUESTOES[indice]}
                abrirArtigo={abrirArtigo}
                aoResponder={(acertou) => {
                  const novas = [...respostas, acertou];
                  setRespostas(novas);
                  setTimeout(() => {
                    if (indice + 1 >= QUESTOES.length) aoTerminar(novas);
                    setIndice(indice + 1);
                  }, 900);
                }}
              />
              <Text style={estilos.notaHonesta}>
                Questões ligadas a artigos reais do pacote, liberadas nesta fase de teste; o banco
                completo de questões ainda está sendo montado.
              </Text>
            </View>
          ) : (
            <View>
              <Entrada indice={0}>
              <Text style={estilos.placar}>
                {acertos}/{QUESTOES.length}
              </Text>
              </Entrada>
              <Text style={estilos.placarTexto}>
                {acertos === QUESTOES.length
                  ? "Tudo certo neste simulado curto. O mapa de pontos fracos ficou limpo."
                  : "Os erros viraram pontos fracos por matéria e por artigo, logo abaixo do simulado na tela Estudar."}
              </Text>
              <Toque escala={0.97}
                onPress={fechar}
                accessibilityRole="button"
                style={[estilos.botaoMarinhoGrande]}           >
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

const estilos = StyleSheet.create({
  tituloPagina: {
    fontFamily: fontes.interfaceForte, fontSize: 30, letterSpacing: -0.9,
    color: cores.tinta, marginTop: 20,
  },
  subPagina: { fontFamily: fontes.interface, fontSize: 14, lineHeight: 22, color: cores.tinta2, marginTop: 8 },
  numeros: {
    flexDirection: "row", marginTop: 16, padding: 16, borderRadius: raios.cartao,
    backgroundColor: cores.vidro, borderWidth: 1, borderColor: cores.vidroBorda, ...sombraCartao,
  },
  numeroBloco: { flex: 1, minWidth: 0 },
  numeroDivisor: { borderLeftWidth: 1, borderLeftColor: cores.linha, paddingLeft: 16 },
  numero: { fontFamily: fontes.interfaceForte, fontSize: 30, letterSpacing: -0.9, color: cores.tinta },
  numeroRotulo: { fontFamily: fontes.interfaceMedia, fontSize: 12, lineHeight: 16, color: cores.tinta2, marginTop: 6 },
  notaHonesta: { fontFamily: fontes.interface, fontSize: 12, lineHeight: 18, color: cores.tinta2, marginTop: 10 },
  objetivos: { flexDirection: "row", gap: 8, marginTop: 16 },
  objetivo: {
    flex: 1, minHeight: 48, alignItems: "center", justifyContent: "center",
    paddingHorizontal: 6, paddingVertical: 8, borderRadius: raios.pilula,
    backgroundColor: cores.vidro, borderWidth: 1, borderColor: cores.vidroBorda, ...sombraCartao,
  },
  objetivoAtivo: { backgroundColor: cores.marinho, borderColor: "rgba(255,255,255,0.24)" },
  objetivoTexto: {
    fontFamily: fontes.interfaceNegrito, fontSize: 13, lineHeight: 16,
    color: cores.tinta2, textAlign: "center",
  },
  objetivoTextoAtivo: { color: "#f2f5fb" },
  divisor: { borderBottomWidth: 1, borderBottomColor: cores.linha },
  filaVazia: { paddingVertical: 16 },
  filaItem: { flexDirection: "row", gap: 12, alignItems: "flex-start", paddingVertical: 16, paddingRight: 2, minHeight: 64 },
  no: {
    width: 28, height: 28, borderRadius: 14, marginTop: 1, alignItems: "center", justifyContent: "center",
    borderWidth: 1.5, borderColor: cores.vidroBorda, backgroundColor: cores.vidroForte,
  },
  noFeito: { backgroundColor: cores.verde, borderColor: cores.verde },
  noAgora: { borderColor: "rgba(150,105,15,0.55)", backgroundColor: "rgba(150,105,15,0.12)" },
  noTexto: { fontFamily: fontes.interfaceForte, fontSize: 13, color: cores.tinta2 },
  filaTitulo: { fontFamily: fontes.interfaceNegrito, fontSize: 15, lineHeight: 20, color: cores.tinta, minHeight: 40 },
  filaMeta: { fontFamily: fontes.interface, fontSize: 13, lineHeight: 19, color: cores.tinta2, marginTop: 2 },
  filaTag: {
    minWidth: 44, textAlign: "right", marginTop: 4,
    fontFamily: fontes.interfaceForte, fontSize: 11, letterSpacing: 0.6,
    textTransform: "uppercase", color: cores.tinta3,
  },
  botaoMarinho: {
    alignSelf: "flex-start", minHeight: 44, justifyContent: "center", marginTop: 12,
    paddingHorizontal: 16, borderRadius: raios.pilula, backgroundColor: cores.marinho,
  },
  botaoMarinhoGrande: {
    minHeight: 52, justifyContent: "center", alignItems: "center", marginTop: 20,
    borderRadius: raios.medio, backgroundColor: cores.marinho,
  },
  botaoMarinhoTexto: { fontFamily: fontes.interfaceNegrito, fontSize: 13, color: "#f2f5fb" },
  mapaLinha: { flexDirection: "row", alignItems: "flex-start", gap: 12, paddingVertical: 12, minHeight: 60 },
  mapaArea: { fontFamily: fontes.interfaceNegrito, fontSize: 15, lineHeight: 20, color: cores.tinta },
  mapaMeta: { fontFamily: fontes.interface, fontSize: 12, lineHeight: 17, color: cores.tinta2, marginTop: 2, minHeight: 34 },
  mapaPct: {
    width: 42, textAlign: "right", paddingTop: 2,
    fontFamily: fontes.interfaceForte, fontSize: 13, color: cores.tinta,
  },
  cartaoQuestao: {
    padding: 16, borderRadius: raios.cartao, backgroundColor: cores.vidro,
    borderWidth: 1, borderColor: cores.vidroBorda, ...sombraCartao,
  },
  questaoRef: {
    fontFamily: fontes.interfaceForte, fontSize: 12, letterSpacing: 0.7,
    textTransform: "uppercase", color: cores.douradoTinta,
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
  letraCerta: { backgroundColor: cores.verde, borderColor: cores.verde },
  letraErrada: { backgroundColor: cores.vermelho, borderColor: cores.vermelho },
  letraTexto: { fontFamily: fontes.interfaceForte, fontSize: 13, color: cores.tinta2 },
  alternativaTexto: { flex: 1, fontFamily: fontes.interface, fontSize: 15, lineHeight: 22, color: cores.tinta },
  feedback: { marginTop: 16, borderRadius: raios.medio, padding: 16, borderWidth: 1 },
  feedbackOk: { backgroundColor: "rgba(30,125,79,0.11)", borderColor: "rgba(30,125,79,0.28)" },
  feedbackErro: { backgroundColor: "rgba(179,55,47,0.09)", borderColor: "rgba(179,55,47,0.26)" },
  feedbackTitulo: { fontFamily: fontes.interfaceNegrito, fontSize: 14, color: cores.tinta },
  feedbackTexto: { fontFamily: fontes.interface, fontSize: 14, lineHeight: 22, color: cores.tinta, marginTop: 3 },
  feedbackTrecho: {
    fontFamily: fontes.interface, fontStyle: "italic", fontSize: 15, lineHeight: 23,
    color: cores.tinta, marginTop: 10, paddingLeft: 14, borderLeftWidth: 2, borderLeftColor: cores.dourado,
  },
  feedbackBotao: {
    alignSelf: "flex-start", minHeight: 44, justifyContent: "center", marginTop: 14,
    paddingHorizontal: 16, borderRadius: raios.pilula,
    backgroundColor: cores.vidroForte, borderWidth: 1, borderColor: cores.vidroBorda,
  },
  feedbackBotaoTexto: { fontFamily: fontes.interfaceNegrito, fontSize: 13, color: cores.tinta },
  outraQuestao: {
    alignSelf: "flex-start", minHeight: 44, justifyContent: "center", marginTop: 12,
    paddingHorizontal: 16, borderRadius: raios.pilula,
    borderWidth: 1, borderColor: cores.vidroBorda, backgroundColor: cores.vidroForte,
  },
  outraQuestaoTexto: { fontFamily: fontes.interfaceNegrito, fontSize: 13, color: cores.tinta },
  linhaAcao: {
    flexDirection: "row", gap: 16, alignItems: "center", minHeight: 72, padding: 16,
    borderRadius: raios.cartao, backgroundColor: cores.vidro,
    borderWidth: 1, borderColor: cores.vidroBorda, ...sombraCartao,
  },
  linhaDiscursiva: { borderColor: "rgba(112,71,232,0.34)" },
  linhaAcaoTitulo: { fontFamily: fontes.interfaceNegrito, fontSize: 15, lineHeight: 20, color: cores.tinta },
  linhaAcaoMeta: { fontFamily: fontes.interface, fontSize: 13, lineHeight: 19, color: cores.tinta2, marginTop: 2 },
  simuladoCta: {
    flexDirection: "row", gap: 16, alignItems: "center", minHeight: 88, padding: 20,
    borderRadius: raios.grande, backgroundColor: cores.marinho,
    borderWidth: 1, borderColor: "rgba(255,255,255,0.24)", ...sombraCartao,
  },
  simuladoTitulo: { fontFamily: fontes.interfaceNegrito, fontSize: 17, lineHeight: 22, color: cores.sobreMarinho },
  simuladoMeta: { fontFamily: fontes.interface, fontSize: 13, lineHeight: 20, color: cores.sobreMarinho2, marginTop: 4 },
  irDourado: {
    width: 44, height: 44, borderRadius: 22, backgroundColor: cores.dourado,
    alignItems: "center", justifyContent: "center",
  },
  fracoLinha: { flexDirection: "row", gap: 12, alignItems: "flex-start", paddingVertical: 12, minHeight: 60 },
  fracoAcao: {
    fontFamily: fontes.interfaceForte, fontSize: 13, color: cores.marinho,
    textDecorationLine: "underline", paddingTop: 2,
  },
  plusCard: {
    flexDirection: "row", gap: 16, alignItems: "flex-start", minHeight: 76, padding: 16,
    borderRadius: raios.cartao, backgroundColor: "rgba(184,145,47,0.12)",
    borderWidth: 1, borderColor: "rgba(184,145,47,0.52)", ...sombraCartao,
  },
  plusTitulo: { fontFamily: fontes.interfaceNegrito, fontSize: 15, lineHeight: 20, color: cores.tinta },
  plusMeta: { fontFamily: fontes.interface, fontSize: 13, lineHeight: 20, color: cores.tinta2, marginTop: 3 },
  plusPreco: { fontFamily: fontes.interfaceForte, fontSize: 20, color: cores.douradoTinta },
  folhaTitulo: { fontFamily: fontes.interfaceForte, fontSize: 20, letterSpacing: -0.4, color: cores.tinta },
  folhaTexto: { fontFamily: fontes.interface, fontSize: 14, lineHeight: 23, color: cores.tinta2, marginTop: 10 },
  areaTexto: {
    minHeight: 110, marginTop: 16, padding: 16, borderRadius: raios.medio, textAlignVertical: "top",
    borderWidth: 1.5, borderColor: cores.linha, backgroundColor: cores.vidro,
    fontFamily: fontes.interface, fontSize: 15, lineHeight: 23, color: cores.tinta,
  },
  botaoVioleta: {
    minHeight: 52, justifyContent: "center", alignItems: "center", marginTop: 16,
    borderRadius: raios.medio, backgroundColor: cores.ia,
  },
  botaoVioletaTexto: { fontFamily: fontes.interfaceForte, fontSize: 15, color: "#fff" },
  topbar: {
    flexDirection: "row", alignItems: "center", gap: 12, minHeight: 65,
    paddingHorizontal: 16, paddingVertical: 8,
    backgroundColor: cores.vidro,
    borderBottomWidth: 1, borderBottomColor: cores.vidroBorda,
  },
  voltar: {
    width: 44, height: 44, borderRadius: 22, alignItems: "center", justifyContent: "center",
    borderWidth: 1, borderColor: cores.vidroBorda, backgroundColor: cores.vidroForte,
  },
  migalha: { fontFamily: fontes.interfaceNegrito, fontSize: 15, color: cores.tinta, flex: 1 },
  simMeta: { flexDirection: "row", alignItems: "center", gap: 16, marginTop: 14, marginBottom: 16 },
  cronometro: {
    fontFamily: fontes.interfaceForte, fontSize: 28, letterSpacing: -0.6,
    color: cores.tinta, minWidth: 66,
  },
  simProgresso: { flex: 1, flexDirection: "row", gap: 4 },
  simSegmento: { flex: 1, height: 5, borderRadius: 99, backgroundColor: cores.vidroTrilha, overflow: "hidden" },
  simSegmentoPreenchimento: { height: "100%", backgroundColor: cores.marinho, borderRadius: 99 },
  simContagem: { width: 38, textAlign: "right", fontFamily: fontes.interfaceForte, fontSize: 13, color: cores.tinta2 },
  placar: { fontFamily: fontes.interfaceForte, fontSize: 56, letterSpacing: -2.2, color: cores.tinta, marginTop: 24 },
  placarTexto: { fontFamily: fontes.interface, fontSize: 15, lineHeight: 24, color: cores.tinta2, marginTop: 14 },
});
