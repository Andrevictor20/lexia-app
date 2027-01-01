import React, { useState } from "react";
import { ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import type { ItemGuardado } from "../dados/tipos";
import { exportarCodigo, lerCodigo, mesclar, type PacoteSync } from "../logica/conta";
import { configSupabase, pedirCodigoEmail, confirmarCodigoEmail, sincronizar } from "../logica/supabase";
import { Entrada, Folha, PopAoMudar, Toque } from "../componentes/motion";
import { cores, fontes, raios, sombraCartao } from "../tema/tokens";
import {
  Fundo, Marca, SecHead, Segmentos, estilosComuns,
} from "../componentes/comuns";
import { Icone } from "../componentes/Icones";

// Tela do plano (protótipo Plus) como vitrine honesta da fase de teste
// (decisão do Andre, 2027-01-01): tudo liberado, nada trancado atrás do
// Plus e nada cobrado. Mostra como a separação Free/Plus deve ficar
// depois — períodos, Pix ainda não ligado, tabela Free × Plus e o aviso
// discreto de IA só aqui e no spark.
const PERIODOS = [
  { id: "1", nome: "1 mês", detalhe: "R$ 14,90", valor: "R$ 14,90", por: "/mês no Pix" },
  { id: "3", nome: "3 meses", detalhe: "R$ 39,90", valor: "R$ 39,90", por: "por 3 meses no Pix" },
  { id: "6", nome: "6 meses", detalhe: "R$ 69,90", valor: "R$ 69,90", por: "por 6 meses no Pix" },
] as const;

const COMPARACAO: { recurso: string; free: string; plus: string }[] = [
  { recurso: "Nesta fase de teste", free: "Tudo liberado", plus: "Tudo liberado" },
  { recurso: "Legislação offline", free: "Completa", plus: "Completa" },
  { recurso: "Busca, sumário, grifo, nota e salvar", free: "Sem limite", plus: "Sem limite" },
  { recurso: "Linguagem simples e prova de atualização", free: "Incluídas", plus: "Incluídas" },
  {
    recurso: "IA — spark contextual, com fonte",
    free: "Spark em todas as telas e IA no artigo · 20/dia",
    plus: "Spark no estudo, tutor do erro e discursiva · 1.000/mês",
  },
  {
    recurso: "Modo estudo OAB/concurso",
    free: "—",
    plus: "Fila do dia, trilha, questões, revisão espaçada, simulado",
  },
  { recurso: "Lei que mudou", free: "Aviso na lei", plus: "Vira estudo: antes/depois + questão nova" },
  { recurso: "Conta e anúncios", free: "Sem conta, sem anúncio", plus: "Sem anúncio" },
];

export function Plano({ voltar, salvos, lidos, revisados, aplicarSync }: {
  voltar: () => void;
  salvos: ItemGuardado[];
  lidos: ItemGuardado[];
  revisados: Record<string, string[]>;
  aplicarSync: (m: PacoteSync) => void;
}) {
  const [perfil, setPerfil] = React.useState("");
  const [codigo, setCodigo] = React.useState("");
  const [recadoConta, setRecadoConta] = React.useState("");
  const supa = configSupabase();
  const [email, setEmail] = React.useState("");
  const [codigoEmail, setCodigoEmail] = React.useState("");
  const [sessao, setSessao] = React.useState<{ token: string; usuarioId: string } | null>(null);
  React.useEffect(() => {
    AsyncStorage.getItem("lexia:perfil").then((v) => { if (v) setPerfil(v); }).catch(() => {});
    AsyncStorage.getItem("lexia:sessao-supabase").then((v) => {
      if (v) { try { setSessao(JSON.parse(v)); } catch { /* sessão inválida: entra de novo */ } }
    }).catch(() => {});
  }, []);
  const pacoteAtual = async (): Promise<PacoteSync> => {
    const [hist, cart] = await AsyncStorage.multiGet(["lexia:estudo-historico", "lexia:estudo-cartoes"]);
    return {
      schema: 1, perfil, exportadoEm: new Date().toISOString(), salvos, lidos, revisados,
      historico: hist[1] ? JSON.parse(hist[1]) : [],
      cartoes: cart[1] ? JSON.parse(cart[1]) : [],
    };
  };
  const [periodo, setPeriodo] = useState<(typeof PERIODOS)[number]["id"]>("1");
  const [aviso, setAviso] = useState<null | "pix" | "cancelar">(null);
  const atual = PERIODOS.find((p) => p.id === periodo) ?? PERIODOS[0];

  return (
    <View style={estilosComuns.tela}>
      <Fundo />
      <View style={estilos.topbar}>
        <Toque escala={0.97}
          onPress={voltar}
          accessibilityRole="button"
          accessibilityLabel="Voltar"
          style={[estilos.voltar]}     >
          <Icone nome="voltar" tamanho={18} cor={cores.tinta} espessura={2.4} />
        </Toque>
        <Text style={estilos.migalha}>Plano · fase de teste</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={estilosComuns.rolagemOverlay}>
        <View>
          <Text style={estilos.titulo}>O grátis é a lei.</Text>
          <View style={estilos.tituloLinha}>
            <Text style={estilos.titulo}>O Plus é a </Text>
            <Marca tamanho={32}>aprovação.</Marca>
          </View>
        </View>
        <Text style={estilos.subtitulo}>
          Como o Plus deve ficar quando a cobrança ligar: fila do dia, trilha, simulado e IA de
          estudo.
        </Text>

        <View style={estilos.teste}>
          <Text style={estilos.testeTitulo}>Fase de teste — tudo liberado</Text>
          <Text style={estilos.testeTexto}>
            Hoje nenhuma função está trancada atrás do Plus e nada é cobrado. A separação Free/Plus
            vem depois; esta tela é só a vitrine do que ela deve ser.
          </Text>
        </View>

        <View style={estilos.precoLinha}>
          <PopAoMudar chave={atual.id}>
            <Text style={estilos.preco}>{atual.valor}</Text>
          </PopAoMudar>
          <Text style={estilos.precoPor}>{atual.por}</Text>
        </View>

        <Segmentos
          valor={periodo}
          aoTrocar={setPeriodo}
          opcoes={PERIODOS.map((p) => ({ id: p.id, nome: p.nome, detalhe: p.detalhe }))}
        />

        <Toque escala={0.97}
          onPress={() => setAviso("pix")}
          accessibilityRole="button"
          style={[estilos.pix]}     >
          <Icone nome="pix" tamanho={19} cor="#f2f5fb" />
          <Text style={estilos.pixTexto}>Pagar com Pix</Text>
        </Toque>
        <Text style={estilos.fino}>
          Valores ilustrativos — nesta fase nada é cobrado.{"\n"}
          Quando ligar: Pix por período, <Text style={estilos.finoForte}>sem renovação automática</Text>.
          Acabou o período, acabou.
        </Text>

        <SecHead titulo="Free × Plus" meta="como deve ficar depois" />
        <View style={estilos.comparacao}>
          <View style={[estilos.comparacaoLinha, estilos.comparacaoCabeca]}>
            <Text style={[estilos.comparacaoColuna, estilos.comparacaoCabecaTexto]}>Free</Text>
            <Text style={[estilos.comparacaoColuna, estilos.comparacaoCabecaTexto, { color: cores.douradoTinta }]}>
              Plus
            </Text>
          </View>
          {COMPARACAO.map((linha, i) => (
            <Entrada key={linha.recurso} indice={i} distancia={8}>
            <View
              style={[estilos.comparacaoItem, i < COMPARACAO.length - 1 && estilos.divisor]}
            >
              <Text style={estilos.comparacaoRecurso}>{linha.recurso}</Text>
              <View style={estilos.comparacaoLinha}>
                <Text style={estilos.comparacaoColuna}>{linha.free}</Text>
                <Text style={estilos.comparacaoColuna}>{linha.plus}</Text>
              </View>
            </View>
            </Entrada>
          ))}
        </View>

        <View style={estilos.cota}>
          <View style={estilos.cotaLinha}>
            <Text style={estilos.cotaRotulo}>IA nesta fase de teste</Text>
            <Text style={estilos.cotaValor}>Sem limite</Text>
          </View>
          <View style={estilos.cotaLinha}>
            <Text style={estilos.cotaRotulo}>Quando ligar · Free 20/dia, Plus 1.000/mês</Text>
            <Text style={estilos.cotaValor}>ainda não ligada</Text>
          </View>
          <Text style={estilos.cotaNota}>
            Hoje a IA ainda não está ligada, então nada consome. Quando ligar, só consome ao gerar
            resposta com fonte — ler, buscar e abrir a fonte não consomem.
          </Text>
        </View>

        <View style={estilos.cancelar}>
          <Text style={estilos.cancelarTitulo}>Cancelar em 2 toques</Text>
          <Toque escala={0.97}
            onPress={() => setAviso("cancelar")}
            accessibilityRole="button"
            style={[estilos.botaoPerigo]}       >
            <Text style={estilos.botaoPerigoTexto}>Cancelar o Plus</Text>
          </Toque>
        </View>

        <SecHead titulo="Conta e sincronização" />
        <View style={estilos.teste}>
          <Text style={estilos.testeTitulo}>{perfil ? `Perfil local: ${perfil}` : "Sem conta, tudo no aparelho"}</Text>
          <Text style={estilos.testeTexto}>
            Salvos, lidos, revisões e estudo ficam neste aparelho. Para trocar de aparelho,
            gere o código de sincronização aqui e cole no outro: a importação mescla sem apagar
            nada. Conta de verdade {supa ? "pelo Supabase, código por e-mail abaixo" : "entra quando o projeto Supabase for criado e configurado"}.
          </Text>
          {supa ? (<>
            <TextInput style={estilos.campoConta} value={email} onChangeText={setEmail}
              placeholder="Seu e-mail para entrar" placeholderTextColor={cores.tinta3}
              underlineColorAndroid="transparent" keyboardType="email-address"
              autoCapitalize="none" accessibilityLabel="E-mail da conta" />
            <Toque escala={0.97} accessibilityRole="button" style={[estilos.botaoConta]}
              onPress={async () => setRecadoConta(await pedirCodigoEmail(supa, email.trim())
                ? "Código enviado. Confira seu e-mail e cole abaixo." : "Não consegui enviar o código. Confira o e-mail.")}>
              <Text style={estilos.botaoContaTexto}>Receber código por e-mail</Text>
            </Toque>
            <TextInput style={estilos.campoConta} value={codigoEmail} onChangeText={setCodigoEmail}
              placeholder="Código recebido por e-mail" placeholderTextColor={cores.tinta3}
              underlineColorAndroid="transparent" keyboardType="number-pad"
              accessibilityLabel="Código recebido por e-mail" />
            <Toque escala={0.97} accessibilityRole="button" style={[estilos.botaoConta]}
              onPress={async () => {
                let s = sessao;
                if (!s) {
                  s = await confirmarCodigoEmail(supa, email.trim(), codigoEmail.trim());
                  if (!s) { setRecadoConta("Código inválido ou vencido. Nada foi alterado."); return; }
                  setSessao(s);
                  AsyncStorage.setItem("lexia:sessao-supabase", JSON.stringify(s)).catch(() => {});
                }
                const final = await sincronizar(supa, s.token, s.usuarioId, await pacoteAtual());
                if (final) { aplicarSync(final); setRecadoConta("Conta ligada e dados sincronizados."); }
                else {
                  setSessao(null);
                  AsyncStorage.removeItem("lexia:sessao-supabase").catch(() => {});
                  setRecadoConta("Sessão vencida ou sincronização falhou. Peça um código novo e entre de novo; seus dados locais estão intactos.");
                }
              }}>
              <Text style={estilos.botaoContaTexto}>{sessao ? "Sincronizar de novo" : "Entrar e sincronizar"}</Text>
            </Toque>
          </>) : null}
          <TextInput
            style={estilos.campoConta}
            value={perfil}
            onChangeText={(v) => { setPerfil(v); AsyncStorage.setItem("lexia:perfil", v).catch(() => {}); }}
            placeholder="Seu nome (perfil local)"
            placeholderTextColor={cores.tinta3}
            underlineColorAndroid="transparent"
            accessibilityLabel="Nome do perfil local"
          />
          <Toque escala={0.97}
            onPress={async () => { setCodigo(exportarCodigo(await pacoteAtual())); setRecadoConta("Código gerado. Copie e guarde: ele carrega seus dados."); }}
            accessibilityRole="button"
            style={[estilos.botaoConta]}       >
            <Text style={estilos.botaoContaTexto}>Gerar código de sincronização</Text>
          </Toque>
          <TextInput
            style={[estilos.campoConta, { minHeight: 72 }]}
            value={codigo}
            onChangeText={setCodigo}
            placeholder="Cole aqui o código do outro aparelho"
            placeholderTextColor={cores.tinta3}
            underlineColorAndroid="transparent"
            multiline
            accessibilityLabel="Código de sincronização"
          />
          <Toque escala={0.97}
            onPress={async () => {
              try {
                const importado = lerCodigo(codigo);
                const mesclado = mesclar(await pacoteAtual(), importado);
                aplicarSync(mesclado);
                await AsyncStorage.multiSet([
                  ["lexia:estudo-historico", JSON.stringify(mesclado.historico)],
                  ["lexia:estudo-cartoes", JSON.stringify(mesclado.cartoes)],
                ]);
                setRecadoConta(`Importado e mesclado: ${mesclado.salvos.length} salvos, ${mesclado.lidos.length} lidos, ${mesclado.historico.length} respostas de estudo.`);
              } catch (e) {
                setRecadoConta(e instanceof Error ? e.message : "Código inválido. Nada foi alterado.");
              }
            }}
            accessibilityRole="button"
            style={[estilos.botaoConta]}       >
            <Text style={estilos.botaoContaTexto}>Importar e mesclar</Text>
          </Toque>
          {recadoConta ? <Text style={estilos.testeTexto}>{recadoConta}</Text> : null}
        </View>
      </ScrollView>

      <Folha aberta={aviso !== null} aoFechar={() => setAviso(null)}>
          <Text style={estilos.folhaTitulo}>
            {aviso === "pix" ? "Pagamento ainda não ligado" : "Nada para cancelar nesta fase"}
          </Text>
          <Text style={estilos.folhaTexto}>
            {aviso === "pix"
              ? `O Pix de ${atual.valor} (${atual.nome.toLowerCase()}) entra quando a cobrança for ligada — nesta fase de teste tudo está liberado sem pagar, nenhum valor é cobrado e não há renovação automática. Valores ilustrativos.`
              : "Nesta fase de teste não há Plus ativo nem cobrança: tudo está liberado e não há nada para cancelar. Quando o Plus existir, o cancelamento fica aqui, em 2 toques, sem letra miúda."}
          </Text>
          <Toque escala={0.97}
            onPress={() => setAviso(null)}
            accessibilityRole="button"
            style={[estilos.botaoMarinho]}       >
            <Text style={estilos.botaoMarinhoTexto}>Entendi</Text>
          </Toque>
      </Folha>
    </View>
  );
}

const estilos = StyleSheet.create({
  campoConta: {
    marginTop: 12, paddingHorizontal: 14, paddingVertical: 10, borderRadius: raios.medio,
    backgroundColor: cores.vidroForte, borderWidth: 1, borderColor: cores.vidroBorda,
    fontFamily: fontes.interface, fontSize: 13, color: cores.tinta,
  },
  botaoConta: {
    marginTop: 12, minHeight: 48, alignItems: "center", justifyContent: "center",
    borderRadius: raios.medio, backgroundColor: cores.marinho,
  },
  botaoContaTexto: { fontFamily: fontes.interfaceNegrito, fontSize: 13, color: "#f2f5fb" },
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
  titulo: {
    fontFamily: fontes.interfaceForte, fontSize: 32, lineHeight: 36,
    letterSpacing: -1, color: cores.tinta, marginTop: 8,
  },
  tituloLinha: { flexDirection: "row", alignItems: "flex-end", flexWrap: "wrap" },
  subtitulo: { fontFamily: fontes.interface, fontSize: 15, lineHeight: 24, color: cores.tinta2, marginTop: 12 },
  teste: {
    marginTop: 16, padding: 16, borderRadius: raios.cartao,
    backgroundColor: "rgba(184,145,47,0.12)", borderWidth: 1,
    borderColor: "rgba(184,145,47,0.52)", ...sombraCartao,
  },
  testeTitulo: { fontFamily: fontes.interfaceNegrito, fontSize: 15, color: cores.tinta },
  testeTexto: { fontFamily: fontes.interface, fontSize: 13, lineHeight: 20, color: cores.tinta2, marginTop: 3 },
  precoLinha: { flexDirection: "row", alignItems: "baseline", gap: 10, marginTop: 24 },
  preco: { fontFamily: fontes.interfaceForte, fontSize: 42, letterSpacing: -1.3, color: cores.tinta },
  precoPor: { fontFamily: fontes.interface, fontSize: 14, color: cores.tinta2 },
  pix: {
    flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 9,
    minHeight: 56, marginTop: 16, borderRadius: raios.medio, backgroundColor: cores.marinho,
  },
  pixTexto: { fontFamily: fontes.interfaceForte, fontSize: 15, color: "#f2f5fb" },
  fino: {
    fontFamily: fontes.interface, fontSize: 13, lineHeight: 20,
    color: cores.tinta2, textAlign: "center", marginTop: 12,
  },
  finoForte: { fontFamily: fontes.interfaceNegrito, color: cores.tinta },
  comparacao: {
    backgroundColor: cores.vidro, borderWidth: 1, borderColor: cores.vidroBorda,
    borderRadius: raios.cartao, paddingHorizontal: 16, paddingVertical: 8, ...sombraCartao,
  },
  comparacaoCabeca: { borderBottomWidth: 1, borderBottomColor: cores.linha, paddingVertical: 12 },
  comparacaoCabecaTexto: { fontFamily: fontes.interfaceForte, fontSize: 15, color: cores.tinta },
  comparacaoItem: { paddingVertical: 12 },
  divisor: { borderBottomWidth: 1, borderBottomColor: cores.linha },
  comparacaoRecurso: { fontFamily: fontes.interfaceNegrito, fontSize: 13, lineHeight: 19, color: cores.tinta },
  comparacaoLinha: { flexDirection: "row", gap: 16, marginTop: 2 },
  comparacaoColuna: {
    flex: 1, fontFamily: fontes.interface, fontSize: 13, lineHeight: 20, color: cores.tinta2,
  },
  cota: { marginTop: 16, paddingTop: 12, borderTopWidth: 1, borderTopColor: cores.linha },
  cotaLinha: { flexDirection: "row", justifyContent: "space-between", gap: 12, paddingVertical: 3 },
  cotaRotulo: { fontFamily: fontes.interface, fontSize: 13, lineHeight: 20, color: cores.tinta2, flex: 1 },
  cotaValor: { fontFamily: fontes.interfaceMedia, fontSize: 13, color: cores.tinta },
  cotaNota: { fontFamily: fontes.interface, fontSize: 13, lineHeight: 21, color: cores.tinta2, marginTop: 10 },
  cancelar: { marginTop: 32, paddingTop: 20, borderTopWidth: 2, borderTopColor: cores.tinta },
  cancelarTitulo: { fontFamily: fontes.interfaceForte, fontSize: 20, letterSpacing: -0.3, color: cores.tinta },
  botaoPerigo: {
    alignSelf: "flex-start", minHeight: 52, justifyContent: "center", marginTop: 16,
    paddingHorizontal: 20, borderRadius: raios.medio,
    borderWidth: 1, borderColor: "rgba(179,55,47,0.55)", backgroundColor: "rgba(179,55,47,0.07)",
  },
  botaoPerigoTexto: { fontFamily: fontes.interfaceNegrito, fontSize: 14, color: cores.vermelho },
  folhaTitulo: { fontFamily: fontes.interfaceForte, fontSize: 20, letterSpacing: -0.4, color: cores.tinta },
  folhaTexto: { fontFamily: fontes.interface, fontSize: 14, lineHeight: 23, color: cores.tinta2, marginTop: 10 },
  botaoMarinho: {
    minHeight: 52, justifyContent: "center", alignItems: "center", marginTop: 20,
    borderRadius: raios.medio, backgroundColor: cores.marinho,
  },
  botaoMarinhoTexto: { fontFamily: fontes.interfaceForte, fontSize: 15, color: "#f2f5fb" },
});
