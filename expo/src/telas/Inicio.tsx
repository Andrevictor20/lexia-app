import React, { useEffect, useMemo, useState } from "react";
import { ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { AnelFoco, DeslizaAoTrocar, Entrada, NumeroContando, PopAoMudar, Toque } from "../componentes/motion";
import { fontes, raios } from "../tema/tokens";
import type { Paleta } from "../tema/tokens";
import { useTemaEstilos } from "../tema/Tema";
import { artigoGuardado, dataBR, leiPorId, leisLista, pacote } from "../dados/pacote";
import type { ItemGuardado } from "../dados/tipos";
import { analisarConsulta, buscar, fatiarDestaque } from "../logica/busca";
import type { Aba, AbrirArtigo } from "../logica/navegacao";
import type { RegistroAtualizacao } from "../logica/atualizacao.ts";
import {
  Cabecalho, EstadoVazio, Fundo, Grupo, LinhaLei, Marca, Medidor, SecHead,
  Selo, useEstilosComuns, metaLei,
} from "../componentes/comuns";
import { Icone } from "../componentes/Icones";
import { FatoVerificavel } from "../componentes/refs";

// Início = continuidade (protótipo): título com marca-texto, busca com
// escopo, continuar lendo, revisões de hoje, situações comuns em grade
// 2 colunas simétrica, diário da lei e mais usadas. Situações apontam só
// para artigos que existem no pacote: a lei é resolvida pela sigla
// (metaLei) e o cartão só aparece se lei + artigo estiverem no aparelho
// — com o pacote antigo, CLT/CC somem e a grade fecha com CF + CDC.
const SITUACOES_CANDIDATAS: { texto: string; sigla: string; numero: string; ref: string }[] = [
  { texto: "Comprei online e quero devolver", sigla: "CDC", numero: "49", ref: "CDC · Art. 49" },
  { texto: "Fui demitido: quais são minhas verbas?", sigla: "CLT", numero: "477", ref: "CLT · Art. 477" },
  { texto: "Cobrança indevida no cartão", sigla: "CDC", numero: "42", ref: "CDC · Art. 42" },
  { texto: "Alguém me causou um prejuízo", sigla: "CC", numero: "186", ref: "CC · Art. 186" },
  { texto: "Quero entender meus direitos básicos", sigla: "CF", numero: "5", ref: "CF/88 · Art. 5º" },
  { texto: "Meu voo atrasou e perdi o compromisso", sigla: "CDC", numero: "14", ref: "CDC · Art. 14" },
  { texto: "Quais são meus direitos sociais?", sigla: "CF", numero: "6", ref: "CF/88 · Art. 6º" },
  { texto: "Quais são os fundamentos do Brasil?", sigla: "CF", numero: "1", ref: "CF/88 · Art. 1º" },
];

function situacoesDoPacote() {
  const resolvidas: { texto: string; leiId: string; indice: number; ref: string }[] = [];
  for (const s of SITUACOES_CANDIDATAS) {
    const lei = leisLista.find((l) => {
      const sigla = metaLei(l).sigla.toUpperCase();
      return sigla === s.sigla || (s.sigla === "CF" && sigla.startsWith("CF"));
    });
    if (!lei) continue;
    const indice = lei.artigos.findIndex((a) => String(a.numero) === s.numero);
    if (indice < 0) continue;
    resolvidas.push({ texto: s.texto, leiId: lei.id, indice, ref: s.ref });
    if (resolvidas.length === 6) break;
  }
  return resolvidas;
}

const MESES = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];

function quando(ts: number): string {
  const d = new Date(ts);
  const hoje = new Date();
  const ontem = new Date(hoje);
  ontem.setDate(hoje.getDate() - 1);
  const hora = `${String(d.getHours()).padStart(2, "0")}h${String(d.getMinutes()).padStart(2, "0")}`;
  if (d.toDateString() === hoje.toDateString()) return `hoje, ${hora}`;
  if (d.toDateString() === ontem.toDateString()) return `ontem, ${hora}`;
  return dataBR(d.toISOString());
}

export function Inicio({
  ultima,
  salvos,
  revisoesPendentes,
  abrirArtigo,
  irPara,
  abrirPerfil,
  logado,
  registroAtualizacao,
  aoMudarSituacao,
}: {
  ultima: ItemGuardado | null;
  salvos: ItemGuardado[];
  revisoesPendentes: number;
  abrirArtigo: AbrirArtigo;
  irPara: (a: Aba) => void;
  abrirPerfil: () => void;
  logado?: boolean;
  registroAtualizacao?: RegistroAtualizacao | null;
  // Situação digitada alimenta o contexto do spark nesta tela.
  aoMudarSituacao?: (situacao: string) => void;
}) {
  const { cores, estilos } = useTemaEstilos(criarEstilos);
  const estilosComuns = useEstilosComuns();
  const [consulta, setConsulta] = useState("");
  const [escopo, setEscopo] = useState<"tudo" | "salvos">("tudo");
  const [focado, setFocado] = useState(false);
  const [mudancasAbertas, setMudancasAbertas] = useState(false);
  const buscando = consulta.trim().length > 0;
  useEffect(() => { aoMudarSituacao?.(consulta); }, [consulta, aoMudarSituacao]);
  const termos = useMemo(() => analisarConsulta(consulta).termos, [consulta]);
  const resultados = useMemo(() => {
    if (!buscando) return [];
    const todos = buscar(pacote, consulta);
    if (escopo === "tudo") return todos;
    const guardados = new Set(salvos.map((s) => `${s.leiId}:${s.indice}`));
    return todos.filter((r) => guardados.has(`${r.leiId}:${r.indice}`));
  }, [buscando, consulta, escopo, salvos]);

  const leiUltima = ultima ? leiPorId(ultima.leiId) : undefined;
  const artigoUltimo = ultima ? artigoGuardado(leiUltima, ultima) : undefined;
  const pctLeitura =
    ultima && leiUltima ? Math.round(((ultima.indice + 1) / leiUltima.artigos.length) * 100) : 0;
  const totalArtigos = leisLista.reduce((s, l) => s + l.artigos.length, 0);
  const situacoes = useMemo(situacoesDoPacote, [pacote.manifest.versao]);
  // Diário e mais usadas acompanham o pacote sem virar lista infinita:
  // diário = conferências mais recentes; mais usadas = começo do pacote.
  const diario = useMemo(
    () => [...leisLista].sort((a, b) => b.conferido_em.localeCompare(a.conferido_em)).slice(0, 4),
    [pacote.manifest.versao],
  );
  const maisUsadas = leisLista.slice(0, 6);
  const primeiraLei = leisLista[0];

  return (
    <View style={estilosComuns.tela}>
      <Fundo />
      <Cabecalho marca aoAbrirPerfil={abrirPerfil} perfilRotulo={logado ? "Conta" : "Entrar"} />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={estilosComuns.rolagem} keyboardShouldPersistTaps="handled" removeClippedSubviews>
        <Entrada indice={0}>
        <View style={estilos.tituloCaixa}>
          <Text style={estilos.titulo}>O que você precisa</Text>
          <View style={estilos.tituloLinha}>
            <Text style={estilos.titulo}>da </Text>
            <Marca>lei</Marca>
            <Text style={estilos.titulo}> hoje?</Text>
          </View>
        </View>
        </Entrada>

        <Entrada indice={1} variante="revela" distancia={10}>
        <View style={estilos.busca}>
          <Icone nome="busca" tamanho={19} cor={focado ? cores.marinho : cores.tinta2} />
          <TextInput
            style={estilos.campo}
            onFocus={() => setFocado(true)}
            onBlur={() => setFocado(false)}
            value={consulta}
            onChangeText={setConsulta}
            placeholder="Situação ou “CDC art. 49”"
            placeholderTextColor={cores.tinta3}
            underlineColorAndroid="transparent"
            cursorColor={cores.marinho}
            selectionColor={cores.selecao}
            returnKeyType="search"
            accessibilityLabel="Buscar na legislação"
          />
          <Toque
            accessibilityRole="button"
            accessibilityLabel="Buscar"
            style={estilos.botaoBuscar}
            onPress={() => setConsulta((c) => c.trim())}
          >
            <Text style={estilos.botaoBuscarTexto}>Buscar</Text>
          </Toque>
          <AnelFoco focado={focado} raio={14} />
        </View>
        </Entrada>

        <FatoVerificavel
          fatos={[
            `${leisLista.length} leis do Planalto`,
            `${totalArtigos.toLocaleString("pt-BR")} artigos`,
            "sem internet",
          ]}
        />

        <View style={estilos.escopos}>
          {([["tudo", "Toda a lei"], ["salvos", "Meus salvos"]] as const).map(([id, nome]) => (
            <Toque
              key={id}
              escala={0.98}
              onPress={() => setEscopo(id)}
              accessibilityRole="tab"
              accessibilityState={{ selected: escopo === id }}
              style={[estilos.escopo, escopo === id && estilos.escopoAtivo]}
            >
              <PopAoMudar chave={escopo === id} intensidade={1.06}>
                <Text style={[estilos.escopoTexto, escopo === id && estilos.escopoTextoAtivo]}>{nome}</Text>
              </PopAoMudar>
            </Toque>
          ))}
        </View>

        {buscando ? (
          <>
            <DeslizaAoTrocar chave={`${escopo}:${resultados.length > 0}`}>
            <SecHead
              titulo={escopo === "salvos" ? "Nos seus salvos" : "Resultados"}
              meta={resultados.length ? `${resultados.length} ${resultados.length === 1 ? "artigo" : "artigos"}` : undefined}
            />
            {resultados.length === 0 ? (
              <EstadoVazio
                titulo={`Nada encontrado para “${consulta.trim()}”.`}
                texto={
                  escopo === "salvos"
                    ? "Tente em “Toda a lei”."
                    : "Tente uma situação (“cobrança indevida”) ou a referência (“CDC art. 49”)."
                }
                acao="Limpar busca"
                aoAgir={() => setConsulta("")}
              />
            ) : (
              <Grupo style={estilos.grupoPlano}>
                {resultados.map((r, i) => (
                  <Entrada key={`${r.leiId}:${r.indice}`} indice={i} distancia={8}>
                  <Toque
                    escala={0.99}
                    opacidade={0.82}
                    onPress={() => abrirArtigo(r.leiId, r.indice, termos)}
                    accessibilityRole="button"
                    style={[estilos.resultado, i < resultados.length - 1 && estilos.divisor]}
                  >
                    <Text style={estilos.ref}>
                      {r.leiApelido} · {r.rotulo || `Art. ${r.numero}`}
                    </Text>
                    {!!r.capitulo && (
                      <Text style={estilos.resultadoTitulo} numberOfLines={1}>{r.capitulo}</Text>
                    )}
                    <Text style={estilos.resultadoTrecho} numberOfLines={2}>
                      {fatiarDestaque(r.trecho, termos).map((p, j) => (
                        <Text key={j} style={p.destaque ? estilos.destaque : undefined}>{p.texto}</Text>
                      ))}
                    </Text>
                  </Toque>
                  </Entrada>
                ))}
              </Grupo>
            )}
            </DeslizaAoTrocar>
          </>
        ) : (
          <>
            <SecHead titulo="Continuar lendo" meta={ultima ? quando(ultima.em) : undefined} />
            <Entrada indice={2} variante="escala">
            <Toque
              escala={0.985}
              onPress={() =>
                ultima && leiUltima
                  ? abrirArtigo(ultima.leiId, ultima.indice)
                  : primeiraLei && abrirArtigo(primeiraLei.id, 0)
              }
              accessibilityRole="button"
              style={estilos.continuar}
            >
              <View style={{ flex: 1, minWidth: 0 }}>
                <Text style={estilos.continuarRef}>
                  {leiUltima && artigoUltimo
                    ? `${leiUltima.apelido} · ${artigoUltimo.rotulo || `Art. ${artigoUltimo.numero}`}`
                    : `${primeiraLei?.apelido || primeiraLei?.titulo || "Lei"} · Art. 1º`}
                </Text>
                <Text style={estilos.continuarTitulo}>
                  {artigoUltimo
                    ? artigoUltimo.capitulo || "Continue de onde parou"
                    : "Comece pelo primeiro artigo"}
                </Text>
                <Text style={estilos.continuarMeta}>
                  {ultima
                    ? `${pctLeitura}% da lei`
                    : `${totalArtigos.toLocaleString("pt-BR")} artigos · sem internet`}
                </Text>
                {!!ultima && (
                  <View style={{ marginTop: 12 }}>
                    <Medidor pct={pctLeitura} cor={cores.dourado} />
                  </View>
                )}
              </View>
              <Icone nome="seta" tamanho={20} cor={cores.douradoTinta} espessura={2.4} />
            </Toque>
            </Entrada>

            <SecHead titulo="Revisões de hoje" />
            <Entrada indice={3}>
            <Toque
              escala={0.985}
              onPress={() => irPara("estudar")}
              accessibilityRole="button"
              style={estilos.hoje}
            >
              <PopAoMudar chave={revisoesPendentes}>
                <NumeroContando valor={revisoesPendentes} style={[estilos.hojeNumero, revisoesPendentes > 0 && { color: cores.ambar }]} />
              </PopAoMudar>
              <View style={{ flex: 1, minWidth: 0 }}>
                <Text style={estilos.hojeTitulo}>
                  {revisoesPendentes ? "artigos para revisar hoje" : "revisão em dia"}
                </Text>
                <Text style={estilos.hojeMeta}>
                  {revisoesPendentes
                    ? `≈ ${Math.max(1, Math.round(revisoesPendentes * 1.3))} min`
                    : "Salve um artigo e ele entra na fila."}
                </Text>
              </View>
              <Icone nome="chevron" tamanho={18} cor={cores.tinta3} espessura={2.2} />
            </Toque>
            </Entrada>

            <SecHead titulo="Situações comuns" />
            <View>
              {situacoes.map((s, i) => (
                <Entrada key={s.ref} indice={i} variante="lado" distancia={12}>
                <Toque
                  escala={0.99}
                  opacidade={0.82}
                  onPress={() => abrirArtigo(s.leiId, s.indice)}
                  accessibilityRole="button"
                  style={[estilos.situacao, i > 0 && estilos.divisorTopo]}
                >
                  <Text style={estilos.situacaoTexto}>{s.texto}</Text>
                  <Text style={estilos.situacaoRef}>{s.ref}</Text>
                </Toque>
                </Entrada>
              ))}
            </View>

            <SecHead
              titulo="Diário da lei"
              meta={leisLista.length > diario.length ? `${leisLista.length} leis conferidas` : undefined}
            />

            {registroAtualizacao && registroAtualizacao.mudancas.length > 0 && (
              <Grupo style={estilos.grupoPlano}>
                <Toque
                  escala={0.99}
                  opacidade={0.82}
                  onPress={() => setMudancasAbertas((v) => !v)}
                  accessibilityRole="button"
                  accessibilityState={{ expanded: mudancasAbertas }}
                  style={estilos.diario}
                >
                  <View style={estilos.diarioQuando}>
                    <Text style={estilos.diarioDia}>
                      {String(Number(registroAtualizacao.conferidoEm.slice(8, 10)) || 1).padStart(2, "0")}
                    </Text>
                    <Text style={estilos.diarioMes}>
                      {MESES[(Number(registroAtualizacao.conferidoEm.slice(5, 7)) || 1) - 1]}/{registroAtualizacao.conferidoEm.slice(2, 4)}
                    </Text>
                  </View>
                  <View style={{ flex: 1, minWidth: 0 }}>
                    <Selo texto="Atualizado" tom="ambar" />
                    <Text style={estilos.diarioTitulo}>
                      {registroAtualizacao.mudancas.length}{" "}
                      {registroAtualizacao.mudancas.length === 1 ? "artigo mudou" : "artigos mudaram"} nas leis do app
                    </Text>
                    <Text style={estilos.diarioMeta}>
                      {registroAtualizacao.fonte} · {dataBR(registroAtualizacao.conferidoEm)}
                    </Text>
                  </View>
                  <Icone nome="chevron" tamanho={18} cor={cores.tinta3} espessura={2.2} />
                </Toque>
                {mudancasAbertas &&
                  registroAtualizacao.mudancas.map((m, i) => {
                    const art = m.depois ?? m.antes;
                    const lei = leiPorId(m.leiId);
                    const indice = lei && m.depois ? lei.artigos.indexOf(m.depois) : -1;
                    return (
                      <Entrada key={`${m.leiId}-${art?.numero}-${i}`} indice={i} variante="revela" distancia={8}>
                      <View
                        style={[estilos.mudanca, i < registroAtualizacao.mudancas.length - 1 && estilos.divisor]}
                      >
                        <Text style={estilos.ref}>
                          {m.sigla || m.apelido} · {art?.rotulo || `Art. ${art?.numero}`} ·{" "}
                          {m.tipo === "alterado" ? "alterado" : m.tipo === "incluido" ? "novo" : "removido"}
                        </Text>
                        {!!m.antes && (
                          <View style={estilos.antesCaixa}>
                            <Text style={estilos.mudancaRotulo}>Antes</Text>
                            <Text style={estilos.mudancaTexto} numberOfLines={4}>{m.antes.texto}</Text>
                          </View>
                        )}
                        {!!m.depois && (
                          <View style={estilos.depoisCaixa}>
                            <Text style={estilos.mudancaRotulo}>Depois</Text>
                            <Text style={estilos.mudancaTexto} numberOfLines={4}>{m.depois.texto}</Text>
                          </View>
                        )}
                        {indice >= 0 && (
                          <Toque
                            escala={0.98}
                            onPress={() => abrirArtigo(m.leiId, indice)}
                            accessibilityRole="button"
                            style={estilos.verArtigo}
                          >
                            <Text style={estilos.verArtigoTexto}>Ver no leitor</Text>
                          </Toque>
                        )}
                      </View>
                      </Entrada>
                    );
                  })}
              </Grupo>
            )}

            <Grupo style={estilos.grupoPlano}>
              {diario.map((lei, i) => {
                const [ano, mes, dia] = lei.conferido_em.slice(0, 10).split("-").map(Number);
                return (
                  <Toque
                    key={lei.id}
                    escala={0.99}
                    opacidade={0.82}
                    onPress={() => abrirArtigo(lei.id, 0)}
                    accessibilityRole="button"
                    style={[estilos.diario, i < diario.length - 1 && estilos.divisor]}
                  >
                    <View style={estilos.diarioQuando}>
                      <Text style={estilos.diarioDia}>{String(dia).padStart(2, "0")}</Text>
                      <Text style={estilos.diarioMes}>{MESES[(mes || 1) - 1]}/{String(ano).slice(2)}</Text>
                    </View>
                    <View style={{ flex: 1, minWidth: 0 }}>
                      <Selo texto="Conferido" tom="verde" />
                      <Text style={estilos.diarioTitulo}>{lei.apelido}</Text>
                      <Text style={estilos.diarioMeta}>
                        Planalto · {dataBR(lei.conferido_em)}
                      </Text>
                    </View>
                  </Toque>
                );
              })}
            </Grupo>

            <SecHead
              titulo="Mais usadas"
              meta={
                leisLista.length > maisUsadas.length
                  ? `${maisUsadas.length} de ${leisLista.length} leis`
                  : undefined
              }
            />
            <Grupo style={estilos.grupoPlano}>
              {maisUsadas.map((lei, i) => (
                <LinhaLei
                  key={lei.id}
                  lei={lei}
                  ultima={i === maisUsadas.length - 1}
                  aoTocar={() => abrirArtigo(lei.id, 0)}
                />
              ))}
            </Grupo>

          </>
        )}
      </ScrollView>
    </View>
  );
}

const criarEstilos = (cores: Paleta) => StyleSheet.create({
  tituloCaixa: { marginTop: 20 },
  tituloLinha: { flexDirection: "row", alignItems: "flex-end" },
  titulo: {
    fontFamily: fontes.interfaceForte, fontSize: 34, lineHeight: 38,
    letterSpacing: -1.1, color: cores.tinta,
  },
  busca: {
    position: "relative", flexDirection: "row", alignItems: "center", gap: 8, marginTop: 16,
    backgroundColor: cores.superficie, borderWidth: 1, borderColor: cores.linha,
    borderRadius: 14, padding: 4, paddingLeft: 14,
  },
  escopos: { flexDirection: "row", gap: 24, marginTop: 4, borderBottomWidth: 1, borderBottomColor: cores.linha },
  escopo: {
    minHeight: 52, justifyContent: "center", paddingHorizontal: 2,
    borderBottomWidth: 3, borderBottomColor: "transparent", marginBottom: -1,
  },
  escopoAtivo: { borderBottomColor: cores.marinho },
  escopoTexto: { fontFamily: fontes.interfaceNegrito, fontSize: 14, color: cores.tinta2 },
  escopoTextoAtivo: { color: cores.tinta },
  grupoPlano: { borderRadius: 16, shadowOpacity: 0, elevation: 0 },
  divisorTopo: { borderTopWidth: 1, borderTopColor: cores.linha },
  campo: { flex: 1, minWidth: 0, minHeight: 48, paddingLeft: 6, paddingRight: 8, includeFontPadding: false, fontFamily: fontes.interface, fontSize: 16, color: cores.tinta, backgroundColor: "transparent" },
  botaoBuscar: {
    height: 48, paddingHorizontal: 18, borderRadius: 10, backgroundColor: cores.acao,
    alignItems: "center", justifyContent: "center",
  },
  botaoBuscarTexto: { fontFamily: fontes.interfaceNegrito, fontSize: 14, color: cores.sobreAcao },
  divisor: { borderBottomWidth: 1, borderBottomColor: cores.linha },
  resultado: { paddingVertical: 16, minHeight: 64 },
  ref: {
    fontFamily: fontes.interfaceForte, fontSize: 12, letterSpacing: 0.7,
    textTransform: "uppercase", color: cores.douradoTinta,
  },
  resultadoTitulo: { fontFamily: fontes.interfaceNegrito, fontSize: 15, lineHeight: 20, color: cores.tinta, marginTop: 3 },
  resultadoTrecho: { fontFamily: fontes.interface, fontSize: 13, lineHeight: 20, color: cores.tinta2, marginTop: 4 },
  destaque: { backgroundColor: cores.marca },
  continuar: {
    flexDirection: "row", gap: 16, alignItems: "center",
    paddingVertical: 16, paddingLeft: 16,
    borderLeftWidth: 3, borderLeftColor: cores.dourado,
    borderTopWidth: 1, borderTopColor: cores.linha,
    borderBottomWidth: 1, borderBottomColor: cores.linha,
  },
  continuarRef: {
    fontFamily: fontes.interfaceForte, fontSize: 12, letterSpacing: 0.7,
    textTransform: "uppercase", color: cores.douradoTinta,
  },
  continuarTitulo: {
    fontFamily: fontes.lei, fontSize: 20, lineHeight: 26,
    color: cores.tinta, marginTop: 3,
  },
  continuarMeta: { fontFamily: fontes.interface, fontSize: 13, color: cores.tinta2, marginTop: 4 },
  hoje: {
    flexDirection: "row", gap: 16, alignItems: "center", minHeight: 64, paddingVertical: 12,
    borderTopWidth: 1, borderTopColor: cores.linha,
    borderBottomWidth: 1, borderBottomColor: cores.linha,
  },
  hojeNumero: {
    fontFamily: fontes.interfaceForte, fontSize: 28, letterSpacing: -1, fontVariant: ["tabular-nums"],
    color: cores.tinta, minWidth: 40,
  },
  hojeTitulo: { fontFamily: fontes.interfaceNegrito, fontSize: 15, lineHeight: 20, color: cores.tinta },
  hojeMeta: { fontFamily: fontes.interface, fontSize: 13, lineHeight: 19, color: cores.tinta2, marginTop: 2 },
  situacao: {
    flexDirection: "row", alignItems: "center", gap: 16,
    minHeight: 60, paddingVertical: 12,
  },
  situacaoTexto: { flex: 1, fontFamily: fontes.interfaceMedia, fontSize: 15, lineHeight: 21, color: cores.tinta },
  situacaoRef: {
    fontFamily: fontes.interfaceNegrito, fontSize: 12, lineHeight: 17,
    letterSpacing: 0.2, color: cores.douradoTinta,
  },
  diario: { flexDirection: "row", gap: 16, alignItems: "flex-start", paddingVertical: 16, minHeight: 72 },
  diarioQuando: { width: 52 },
  diarioDia: { fontFamily: fontes.interfaceForte, fontSize: 22, letterSpacing: -0.4, color: cores.tinta },
  diarioMes: {
    fontFamily: fontes.interfaceForte, fontSize: 11, letterSpacing: 0.7,
    textTransform: "uppercase", color: cores.tinta2,
  },
  diarioTitulo: { fontFamily: fontes.interfaceNegrito, fontSize: 15, lineHeight: 20, color: cores.tinta, marginTop: 6 },
  diarioMeta: { fontFamily: fontes.interface, fontSize: 13, lineHeight: 19, color: cores.tinta2, marginTop: 3 },
  mudanca: { paddingVertical: 16, gap: 8 },
  antesCaixa: { backgroundColor: cores.vermelhoFundo, borderRadius: raios.medio, padding: 12 },
  depoisCaixa: { backgroundColor: cores.verdeFundo, borderRadius: raios.medio, padding: 12 },
  mudancaRotulo: { fontFamily: fontes.interfaceForte, fontSize: 11, letterSpacing: 0.7, textTransform: "uppercase", color: cores.tinta2 },
  mudancaTexto: { fontFamily: fontes.lei, fontSize: 14, lineHeight: 20, color: cores.tinta, marginTop: 4 },
  verArtigo: { alignSelf: "flex-start", minHeight: 48, justifyContent: "center", paddingHorizontal: 14, borderRadius: 10, backgroundColor: cores.superficie2 },
  verArtigoTexto: { fontFamily: fontes.interfaceNegrito, fontSize: 13, color: cores.marinho },
});
