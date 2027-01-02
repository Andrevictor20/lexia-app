// Seção "Banco de questões" do Perfil: baixar para offline por
// área ou tudo, com tamanho estimado, progresso por lote, estado
// baixado, atualização por versão e apagar download. O banco vive
// no Supabase (leitura só logado); no aparelho fica só o que foi
// baixado, e o Estudar usa esse cache sem rede. Sem download, vale
// o banco que já vem embutido no app. Superfície plana, sem pílula
// decorativa: linha de escolha com caixa, como no Estudar.
import React from "react";
import { StyleSheet, Text, View } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { QUESTOES } from "../dados/questoes";
import { configSupabase } from "../logica/supabase";
import {
  apagarDownload, baixarQuestoes, consultarCatalogo, estadoDownload,
  estimarBytes, formatarTamanho,
  type AreaCatalogo, type CatalogoQuestoes, type EstadoDownload,
  type ProgressoDownload,
} from "../logica/questoes-offline";
import { Entrada, PopAoMudar, Toque } from "./motion";
import { Grupo, Medidor } from "./comuns";
import { Icone } from "./Icones";
import { cores, fontes, raios, sombraCartao, tabular } from "../tema/tokens";

// Antes de o catálogo do servidor responder (ou se ele ainda não
// foi liberado no painel), a estimativa vem do banco embutido —
// rotulada como estimativa, nunca como contagem do servidor.
function areasEmbutidas(): AreaCatalogo[] {
  const porArea = new Map<string, number>();
  for (const q of QUESTOES) porArea.set(q.area, (porArea.get(q.area) ?? 0) + 1);
  return [...porArea.entries()]
    .sort((a, b) => a[0].localeCompare(b[0], "pt-BR"))
    .map(([area, quantidade]) => ({
      area, quantidade, versaoMaxima: 0, bytesEstimados: estimarBytes(quantidade),
    }));
}

function dataCurta(iso: string | null): string {
  if (!iso) return "";
  const d = new Date(iso);
  return Number.isNaN(d.getTime())
    ? ""
    : d.toLocaleDateString("pt-BR", { day: "2-digit", month: "short", year: "numeric" });
}

export function BancoQuestoesOffline({ logado, obterToken }: {
  logado: boolean;
  obterToken?: () => Promise<string | null>;
}) {
  const [estado, setEstado] = React.useState<EstadoDownload | null>(null);
  const [catalogo, setCatalogo] = React.useState<CatalogoQuestoes | null>(null);
  const [catalogoErro, setCatalogoErro] = React.useState("");
  const [selecionadas, setSelecionadas] = React.useState<Set<string> | null>(null);
  const [baixando, setBaixando] = React.useState(false);
  const [progresso, setProgresso] = React.useState<ProgressoDownload | null>(null);
  const [recado, setRecado] = React.useState("");
  const [confirmarApagar, setConfirmarApagar] = React.useState(false);
  const ocupadoRef = React.useRef(false);

  const areas = catalogo?.areas ?? areasEmbutidas();
  const escolhidas = selecionadas ?? new Set(areas.map((a) => a.area));
  const totalEscolhido = areas
    .filter((a) => escolhidas.has(a.area))
    .reduce((s, a) => s + a.quantidade, 0);
  const bytesEscolhidos = estimarBytes(totalEscolhido);
  const baixadasPorArea = new Map((estado?.areas ?? []).map((a) => [a.area, a]));
  const temAtualizacao = !!catalogo && !!estado && estado.total > 0 &&
    catalogo.versaoMaxima > estado.versaoMaxima;

  React.useEffect(() => {
    estadoDownload(AsyncStorage).then(setEstado).catch(() => {});
  }, []);

  React.useEffect(() => {
    if (!logado || !obterToken) return;
    const cfg = configSupabase();
    if (!cfg) return;
    let vivo = true;
    obterToken()
      .then((token) => consultarCatalogo(cfg, token))
      .then((c) => { if (vivo) { setCatalogo(c); setCatalogoErro(""); } })
      .catch((e: unknown) => {
        if (vivo) setCatalogoErro(e instanceof Error ? e.message : "");
      });
    return () => { vivo = false; };
  }, [logado, obterToken]);

  const alternarArea = (area: string) => {
    const nova = new Set(escolhidas);
    if (nova.has(area)) nova.delete(area); else nova.add(area);
    setSelecionadas(nova);
  };

  const baixar = async (somenteAtualizacoes: boolean) => {
    if (ocupadoRef.current) return;
    const cfg = configSupabase();
    if (!cfg || !obterToken) {
      setRecado("Download ainda não configurado neste aparelho.");
      return;
    }
    ocupadoRef.current = true;
    setBaixando(true);
    setProgresso({ baixadas: 0, total: totalEscolhido });
    setRecado("");
    try {
      const token = await obterToken();
      const novo = await baixarQuestoes(
        { cfg, token, storage: AsyncStorage },
        {
          areas: somenteAtualizacoes || escolhidas.size === areas.length
            ? null
            : [...escolhidas],
          somenteAtualizacoes,
          aoProgresso: setProgresso,
        },
      );
      setEstado(novo);
      setRecado(
        somenteAtualizacoes
          ? `Atualizado: ${novo.total} questões no aparelho, versão ${novo.versaoMaxima}.`
          : `Baixado: ${novo.total} questões (${formatarTamanho(novo.bytes)}) prontas para usar sem rede.`,
      );
    } catch (e) {
      setRecado(e instanceof Error ? e.message : "Não consegui baixar agora. Nada foi apagado deste aparelho.");
    } finally {
      ocupadoRef.current = false;
      setBaixando(false);
      setProgresso(null);
    }
  };

  const apagar = async () => {
    if (ocupadoRef.current) return;
    ocupadoRef.current = true;
    try {
      setEstado(await apagarDownload(AsyncStorage));
      setConfirmarApagar(false);
      setRecado("Download apagado. O Estudar volta a usar o banco que já vem no app.");
    } finally {
      ocupadoRef.current = false;
    }
  };

  const pct = progresso && progresso.total > 0
    ? Math.round((progresso.baixadas / progresso.total) * 100)
    : 0;

  return (
    <View style={estilos.cartao}>
      <Text style={estilos.texto}>
        O banco de questões fica no servidor e você baixa para este aparelho:
        enunciado, alternativas, gabarito e explicação das áreas escolhidas.
        Sem rede, o Estudar usa o que foi baixado; sem download, usa o banco
        que já vem no app. Questão nova chega na atualização, sem trocar o app.
      </Text>

      {estado && estado.total > 0 ? (
        <View style={estilos.estadoLinha} accessibilityLiveRegion="polite">
          <Icone nome="check" tamanho={16} cor={cores.verde} espessura={2.6} />
          <Text style={[estilos.estadoTexto, { marginTop: 0, flex: 1 }]}>
            Baixado: {estado.total} questões · {formatarTamanho(estado.bytes)} ·
            versão {estado.versaoMaxima}
            {estado.atualizadoEm ? ` · ${dataCurta(estado.atualizadoEm)}` : ""}
          </Text>
        </View>
      ) : (
        <Text style={estilos.estadoTexto}>
          Nada baixado ainda — o Estudar está usando o banco embutido
          ({QUESTOES.length} questões).
        </Text>
      )}

      {!catalogo && (
        <Text style={estilos.nota}>
          {catalogoErro
            ? `${catalogoErro} Os tamanhos abaixo são estimativa pelo banco embutido.`
            : "Tamanhos estimados pelo banco embutido; o servidor confirma ao baixar."}
        </Text>
      )}

      <Grupo style={estilos.grupo}>
        <Toque escala={0.99} opacidade={0.85}
          disabled={baixando}
          onPress={() => setSelecionadas(
            escolhidas.size === areas.length ? new Set() : new Set(areas.map((a) => a.area)),
          )}
          accessibilityRole="checkbox"
          accessibilityState={{ checked: escolhidas.size === areas.length }}
          accessibilityLabel="Todas as áreas"
          style={[estilos.linha, estilos.divisor]}>
          <Caixa ativa={escolhidas.size === areas.length} />
          <Text style={[estilos.linhaTitulo, { flex: 1 }]}>Todas as áreas</Text>
          <Text style={estilos.linhaMeta}>
            {areas.reduce((s, a) => s + a.quantidade, 0)} questões
          </Text>
        </Toque>
        {areas.map((a, i) => {
          const baixada = baixadasPorArea.get(a.area);
          return (
            <Toque key={a.area} escala={0.99} opacidade={0.85}
              disabled={baixando}
              onPress={() => alternarArea(a.area)}
              accessibilityRole="checkbox"
              accessibilityState={{ checked: escolhidas.has(a.area) }}
              accessibilityLabel={`${a.area}: ${a.quantidade} questões, cerca de ${formatarTamanho(a.bytesEstimados)}${baixada ? ", já baixada" : ""}`}
              style={[estilos.linha, i < areas.length - 1 && estilos.divisor]}>
              <Caixa ativa={escolhidas.has(a.area)} />
              <View style={{ flex: 1, minWidth: 0 }}>
                <Text style={estilos.linhaTitulo}>{a.area}</Text>
                {!!baixada && (
                  <Text style={estilos.baixadaTexto}>
                    Baixada · {baixada.quantidade} questões · {formatarTamanho(baixada.bytes)}
                  </Text>
                )}
              </View>
              <Text style={estilos.linhaMeta}>
                {a.quantidade} · ~{formatarTamanho(a.bytesEstimados)}
              </Text>
            </Toque>
          );
        })}
      </Grupo>

      {baixando && progresso ? (
        <View accessibilityLiveRegion="polite">
          <Text style={estilos.progressoTexto}>
            Baixando… {progresso.baixadas} de {progresso.total} questões
          </Text>
          <Medidor pct={pct} cor={cores.marinho} />
        </View>
      ) : (
        <>
          {temAtualizacao && (
            <Toque escala={0.97} accessibilityRole="button" style={estilos.botao}
              onPress={() => baixar(true)}
              accessibilityLabel={`Baixar atualização do banco, versão ${catalogo!.versaoMaxima}`}>
              <Text style={estilos.botaoTexto}>
                Baixar atualização · versão {catalogo!.versaoMaxima}
              </Text>
            </Toque>
          )}
          <Toque escala={0.97} accessibilityRole="button"
            disabled={!logado || totalEscolhido === 0}
            accessibilityState={{ disabled: !logado || totalEscolhido === 0 }}
            style={[temAtualizacao ? estilos.botaoClaro : estilos.botao,
              (!logado || totalEscolhido === 0) && estilos.botaoDesligado]}
            onPress={() => baixar(false)}
            accessibilityLabel={`Baixar para offline: ${totalEscolhido} questões, cerca de ${formatarTamanho(bytesEscolhidos)}`}>
            <Text style={temAtualizacao ? estilos.botaoClaroTexto : estilos.botaoTexto}>
              {estado && estado.total > 0 ? "Baixar de novo" : "Baixar para usar sem internet"} ·{" "}
              {totalEscolhido} questões · ~{formatarTamanho(bytesEscolhidos)}
            </Text>
          </Toque>
          {!logado && (
            <Text style={estilos.nota}>Entre na sua conta para baixar o banco.</Text>
          )}
        </>
      )}

      {estado && estado.total > 0 && !baixando && (
        confirmarApagar ? (
          <Entrada distancia={6} variante="revela">
            <Text style={estilos.nota}>
              Apagar as {estado.total} questões baixadas ({formatarTamanho(estado.bytes)})?
              O banco embutido continua no app e você pode baixar de novo quando quiser.
            </Text>
            <Toque escala={0.97} accessibilityRole="button" style={estilos.botaoPerigo}
              onPress={apagar} accessibilityLabel="Confirmar apagar download das questões">
              <Text style={estilos.botaoPerigoTexto}>Apagar download</Text>
            </Toque>
            <Toque escala={0.97} accessibilityRole="button" style={estilos.botaoClaro}
              onPress={() => setConfirmarApagar(false)}>
              <Text style={estilos.botaoClaroTexto}>Manter baixado</Text>
            </Toque>
          </Entrada>
        ) : (
          <Toque escala={0.97} accessibilityRole="button" style={estilos.botaoClaro}
            onPress={() => setConfirmarApagar(true)}
            accessibilityLabel="Apagar download das questões">
            <Text style={[estilos.botaoClaroTexto, { color: cores.vermelho }]}>
              Apagar download
            </Text>
          </Toque>
        )
      )}

      {!!recado && (
        <Entrada distancia={6} variante="revela">
          <Text style={estilos.texto} accessibilityLiveRegion="polite">{recado}</Text>
        </Entrada>
      )}
    </View>
  );
}

function Caixa({ ativa }: { ativa: boolean }) {
  return (
    <View style={[estilos.caixa, ativa && estilos.caixaAtiva]}>
      {ativa && (
        <PopAoMudar chave={ativa}>
          <Icone nome="check" tamanho={14} cor="#fff" espessura={2.8} />
        </PopAoMudar>
      )}
    </View>
  );
}

const estilos = StyleSheet.create({
  cartao: {
    padding: 16, borderRadius: raios.cartao, backgroundColor: cores.superficie,
    borderWidth: 1, borderColor: cores.linha, ...sombraCartao,
  },
  texto: { fontFamily: fontes.interface, fontSize: 13, lineHeight: 20, color: cores.tinta2, marginTop: 10 },
  nota: { fontFamily: fontes.interface, fontSize: 12, lineHeight: 18, color: cores.tinta3, marginTop: 8 },
  estadoLinha: { flexDirection: "row", alignItems: "center", gap: 8, marginTop: 12 },
  estadoTexto: {
    fontFamily: fontes.interfaceNegrito, fontSize: 13, lineHeight: 19,
    color: cores.tinta, marginTop: 12, ...tabular,
  },
  grupo: { marginTop: 12 },
  linha: { flexDirection: "row", alignItems: "center", gap: 12, minHeight: 52, paddingVertical: 8 },
  divisor: { borderBottomWidth: 1, borderBottomColor: cores.linha },
  caixa: {
    width: 24, height: 24, borderRadius: 7, alignItems: "center", justifyContent: "center",
    borderWidth: 1.5, borderColor: cores.linha, backgroundColor: cores.superficie,
  },
  caixaAtiva: { backgroundColor: cores.marinho, borderColor: cores.marinho },
  linhaTitulo: { fontFamily: fontes.interfaceNegrito, fontSize: 14, color: cores.tinta },
  linhaMeta: { fontFamily: fontes.interface, fontSize: 12, color: cores.tinta2, ...tabular },
  baixadaTexto: { fontFamily: fontes.interface, fontSize: 12, color: cores.verde, marginTop: 2 },
  progressoTexto: {
    fontFamily: fontes.interfaceNegrito, fontSize: 13, color: cores.tinta,
    marginTop: 14, marginBottom: 8, ...tabular,
  },
  botao: {
    marginTop: 14, minHeight: 52, alignItems: "center", justifyContent: "center",
    paddingHorizontal: 16, borderRadius: raios.medio, backgroundColor: cores.marinho,
  },
  botaoTexto: { fontFamily: fontes.interfaceNegrito, fontSize: 14, color: "#f2f5fb", textAlign: "center" },
  botaoClaro: {
    marginTop: 12, minHeight: 48, alignItems: "center", justifyContent: "center",
    paddingHorizontal: 16, borderRadius: raios.medio,
    borderWidth: 1, borderColor: cores.vidroBorda,
  },
  botaoClaroTexto: { fontFamily: fontes.interfaceNegrito, fontSize: 13, color: cores.tinta, textAlign: "center" },
  botaoPerigo: {
    marginTop: 12, minHeight: 52, alignItems: "center", justifyContent: "center",
    paddingHorizontal: 16, borderRadius: raios.medio, backgroundColor: cores.vermelho,
  },
  botaoPerigoTexto: { fontFamily: fontes.interfaceForte, fontSize: 14, color: "#fff" },
  botaoDesligado: { opacity: 0.45 },
});
