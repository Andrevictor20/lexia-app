// Perfil (0.6.0, pedido do Andre): a porta única da conta. Tocar em
// Conta abre esta página — nunca o login (bug da 0.5.1). Identidade
// só logado (login obrigatório), biblioteca local com contagens reais, plano,
// consentimento de IA, privacidade e exclusão/sair pela ContaClerk
// (lógica de conta reaproveitada, sem duplicar).
import React from "react";
import { ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useAuth, useUser } from "@clerk/expo";
import type { ItemGuardado } from "../dados/tipos";
import { exportarCodigo, lerCodigo, mesclar, type PacoteSync } from "../logica/conta";
import { chaveClerk } from "../logica/clerk";
import type { Aba } from "../logica/navegacao";
import { ContaClerk } from "./ContaClerk";
import { AcendeAoMudar, CheckPop, Entrada, NumeroContando, PopAoMudar, TremeFirme, Toque } from "../componentes/motion";
import { fontes, raios, sombraCartao, tabular } from "../tema/tokens";
import type { Paleta } from "../tema/tokens";
import { useTema, useTemaEstilos } from "../tema/Tema";
import { OPCOES_TEMA } from "../tema/tema";
import { Fundo, Grupo, SecHead, Segmentos, useEstilosComuns } from "../componentes/comuns";
import { Icone } from "../componentes/Icones";
import { SimboloLexia } from "../componentes/LogoLexia";
import { BotaoPrivacidade, ControleConsentimentoIA } from "../componentes/Conformidade";
import { BancoQuestoesOffline } from "../componentes/BancoQuestoesOffline";

interface Contagens {
  grifos: number;
  notas: number;
  respostasEstudo: number;
  cartoes: number;
}

function contarObjeto(bruto: string | null, soVerdadeiros = false): number {
  try {
    const obj = JSON.parse(bruto ?? "{}") as Record<string, unknown>;
    return Object.values(obj).filter((v) =>
      soVerdadeiros ? v === true : typeof v === "string" && v.trim().length > 0,
    ).length;
  } catch {
    return 0;
  }
}
function contarLista(bruto: string | null): number {
  try {
    const lista = JSON.parse(bruto ?? "[]") as unknown;
    return Array.isArray(lista) ? lista.length : 0;
  } catch {
    return 0;
  }
}

export function Perfil(props: {
  voltar: () => void;
  salvos: ItemGuardado[];
  lidos: ItemGuardado[];
  revisados: Record<string, string[]>;
  revisoesPendentes: number;
  aplicarSync: (m: PacoteSync) => void;
  abrirPlano: () => void;
  irPara: (a: Aba) => void;
  aoSair: () => void;
}) {
  // Hooks do Clerk só dentro do provider: sem chave, a página abre
  // no estado local honesto, sem fingir conta.
  return chaveClerk() !== null ? <PerfilComClerk {...props} /> : <PerfilLocal {...props} />;
}

function PerfilComClerk(props: React.ComponentProps<typeof PerfilLocal>) {
  const { isLoaded, isSignedIn, getToken } = useAuth();
  const { user } = useUser();
  const obterToken = React.useCallback(() => getToken(), [getToken]);
  const nome = user?.fullName || user?.firstName || "";
  const email = user?.primaryEmailAddress?.emailAddress || "";
  return (
    <PerfilLocal
      {...props}
      obterToken={obterToken}
      identidade={
        !isLoaded
          ? { estado: "carregando" }
          : isSignedIn
            ? { estado: "logado", nome, email }
            : { estado: "sem-conta" }
      }
    />
  );
}

function PerfilLocal({
  voltar,
  salvos,
  lidos,
  revisados,
  revisoesPendentes,
  aplicarSync,
  abrirPlano,
  irPara,
  aoSair,
  obterToken,
  identidade = { estado: "sem-conta" },
}: {
  voltar: () => void;
  salvos: ItemGuardado[];
  lidos: ItemGuardado[];
  revisados: Record<string, string[]>;
  revisoesPendentes: number;
  aplicarSync: (m: PacoteSync) => void;
  abrirPlano: () => void;
  irPara: (a: Aba) => void;
  aoSair: () => void;
  obterToken?: () => Promise<string | null>;
  identidade?:
    | { estado: "carregando" }
    | { estado: "sem-conta" }
    | { estado: "logado"; nome: string; email: string };
}) {
  const { cores, estilos } = useTemaEstilos(criarEstilos);
  const estilosComuns = useEstilosComuns();
  const clerkLigado = chaveClerk() !== null;
  const { escolha: escolhaTema, esquema: esquemaTema, definirEscolha } = useTema();
  const [nomeLocal, setNomeLocal] = React.useState("");
  const [codigo, setCodigo] = React.useState("");
  const [recado, setRecado] = React.useState("");
  const [contagens, setContagens] = React.useState<Contagens>({
    grifos: 0, notas: 0, respostasEstudo: 0, cartoes: 0,
  });
  React.useEffect(() => {
    AsyncStorage.multiGet([
      "lexia:perfil", "lexia:grifos", "lexia:notas",
      "lexia:estudo-historico", "lexia:estudo-cartoes",
    ]).then((pares) => {
      if (pares[0][1]) setNomeLocal(pares[0][1]);
      setContagens({
        grifos: contarObjeto(pares[1][1], true),
        notas: contarObjeto(pares[2][1]),
        respostasEstudo: contarLista(pares[3][1]),
        cartoes: contarLista(pares[4][1]),
      });
    }).catch(() => {});
  }, []);

  const pacoteAtual = async (): Promise<PacoteSync> => {
    const [hist, cart] = await AsyncStorage.multiGet([
      "lexia:estudo-historico", "lexia:estudo-cartoes",
    ]);
    return {
      schema: 1, perfil: nomeLocal, exportadoEm: new Date().toISOString(),
      salvos, lidos, revisados,
      historico: hist[1] ? JSON.parse(hist[1]) : [],
      cartoes: cart[1] ? JSON.parse(cart[1]) : [],
    };
  };

  const logado = identidade.estado === "logado";
  const nomeMostrado = logado
    ? identidade.nome || nomeLocal || "Sua conta"
    : nomeLocal || "Sua conta";
  const detalheMostrado =
    identidade.estado === "carregando"
      ? "Conferindo sua conta…"
      : logado
        ? identidade.email || "Conta ligada neste aparelho"
        : "Entre para levar seus dados a outro aparelho.";
  const inicial = (nomeMostrado.trim()[0] || "§").toUpperCase();

  const atalhos: { rotulo: string; detalhe: string; valor: number; icone: string; destino: Aba }[] = [
    { rotulo: "Salvos", detalhe: "para revisar no Estudar", valor: salvos.length, icone: "salvos", destino: "salvos" },
    { rotulo: "Grifos e notas", detalhe: `${contagens.grifos} grifos · ${contagens.notas} notas`, valor: contagens.grifos + contagens.notas, icone: "leis", destino: "leis" },
    { rotulo: "Estudo", detalhe: `${revisoesPendentes} revisões hoje`, valor: contagens.respostasEstudo, icone: "estudar", destino: "estudar" },
    { rotulo: "Lidos", detalhe: "artigos abertos", valor: lidos.length, icone: "inicio", destino: "inicio" },
  ];

  return (
    <View style={estilosComuns.tela}>
      <Fundo />
      <View style={estilos.topbar}>
        <Toque escala={0.97} onPress={voltar} accessibilityRole="button"
          accessibilityLabel="Voltar" style={estilos.voltar}>
          <Icone nome="voltar" tamanho={18} cor={cores.tinta} espessura={2.4} />
        </Toque>
        <Text style={estilos.migalha}>Perfil</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={estilosComuns.rolagemOverlay}>
        <Entrada indice={0} variante="escala">
          <AcendeAoMudar chave={identidade.estado} cor={cores.verdeFundo} raio={raios.cartao}>
          <View style={estilos.identidade}>
            <PopAoMudar chave={identidade.estado}>
              <View style={estilos.avatar}>
                {logado ? <Text style={estilos.avatarTexto}>{inicial}</Text> : <SimboloLexia tamanho={74} />}
              </View>
            </PopAoMudar>
            <View style={{ flex: 1, minWidth: 0 }}>
              <Text style={estilos.nome} numberOfLines={1}>{nomeMostrado}</Text>
              <Text style={estilos.detalhe}>{detalheMostrado}</Text>
              <View style={estilos.estadoLinha}>
                <PopAoMudar chave={logado}>
                  <View style={[estilos.estadoPonto, logado && estilos.estadoPontoOk]} />
                </PopAoMudar>
                <Text style={estilos.estadoTexto}>
                  {identidade.estado === "carregando"
                    ? "Conferindo…"
                    : logado
                      ? "Conta ligada"
                      : "Sem conta"}
                </Text>
              </View>
            </View>
          </View>
          </AcendeAoMudar>
        </Entrada>

        <SecHead titulo="Sua biblioteca" />
        <Grupo>
          {atalhos.map((a, i) => (
            <Entrada key={a.rotulo} indice={i} variante="lado" distancia={12}>
            <Toque escala={0.99} opacidade={0.82}
              onPress={() => irPara(a.destino)}
              accessibilityRole="button"
              accessibilityLabel={`${a.rotulo}: ${a.valor}. ${a.detalhe}`}
              style={[estilos.atalho, i < atalhos.length - 1 && estilos.divisor]}>
              <View style={estilos.atalhoIcone}>
                <Icone nome={a.icone} tamanho={19} cor={cores.marinho} />
              </View>
              <View style={{ flex: 1, minWidth: 0 }}>
                <Text style={estilos.atalhoRotulo}>{a.rotulo}</Text>
                <Text style={estilos.atalhoDetalhe} numberOfLines={1}>{a.detalhe}</Text>
              </View>
              <NumeroContando valor={a.valor} style={estilos.atalhoValor} />
              <Icone nome="chevron" tamanho={16} cor={cores.tinta3} espessura={2.2} />
            </Toque>
            </Entrada>
          ))}
        </Grupo>

        <SecHead
          titulo="Aparência"
          meta={escolhaTema === "sistema" ? `agora: ${esquemaTema}` : undefined}
        />
        <Segmentos
          opcoes={OPCOES_TEMA}
          valor={escolhaTema}
          aoTrocar={definirEscolha}
        />
        <Text style={[estilos.cartaoTexto, { marginTop: 8 }]}>
          Sistema segue o tema do aparelho. A escolha fica guardada
          aqui e o leitor acompanha, salvo tema fixado no Aa.
        </Text>

        <SecHead titulo="Sua conta" />
        <View style={estilos.cartao}>
          <Text style={estilos.cartaoTexto}>
            {logado
              ? "Seus dados ficam guardados na conta, sem apagar nada aqui."
              : "Salvos e estudo acompanham você entre aparelhos."}
          </Text>
          {clerkLigado ? (
            <ContaClerk pacoteAtual={pacoteAtual} aplicarSync={aplicarSync} aoSair={aoSair} />
          ) : (
            <Text style={estilos.cartaoTexto}>
              Login ainda não configurado neste aparelho.
            </Text>
          )}
          <TextInput
            style={estilos.campo}
            value={nomeLocal}
            onChangeText={(v) => { setNomeLocal(v); AsyncStorage.setItem("lexia:perfil", v).catch(() => {}); }}
            placeholder="Seu nome neste aparelho"
            placeholderTextColor={cores.tinta3}
            underlineColorAndroid="transparent"
            accessibilityLabel="Nome neste aparelho"
          />
        </View>

        <SecHead titulo="Questões para estudar" meta="sem internet" />
        <BancoQuestoesOffline logado={logado} obterToken={obterToken} />

        <SecHead titulo="Plano" />
        <Entrada variante="escala">
        <Toque escala={0.985} onPress={abrirPlano} accessibilityRole="button"
          accessibilityLabel="Ver o plano Plus"
          style={estilos.plano}>
          <View style={{ flex: 1, minWidth: 0 }}>
            <Text style={estilos.planoTitulo}>Lexia Plus</Text>
            <Text style={estilos.planoDetalhe}>Ainda não está à venda.</Text>
          </View>
          <View style={estilos.planoSeta}>
            <Icone nome="seta" tamanho={17} cor="#241a05" espessura={2.4} />
          </View>
        </Toque>
        </Entrada>

        <SecHead titulo="Trocar de aparelho" />
        <View style={estilos.cartao}>
          <Text style={estilos.cartaoTexto}>
            Gere aqui, cole no outro aparelho. Nada é apagado.
          </Text>
          <Toque escala={0.97} accessibilityRole="button" style={estilos.botao}
            onPress={async () => { setCodigo(exportarCodigo(await pacoteAtual())); setRecado("Código gerado. Copie e guarde."); }}>
            <Text style={estilos.botaoTexto}>Gerar código</Text>
          </Toque>
          <TextInput
            style={[estilos.campo, { minHeight: 72 }]}
            value={codigo}
            onChangeText={setCodigo}
            placeholder="Cole o código do outro aparelho"
            placeholderTextColor={cores.tinta3}
            underlineColorAndroid="transparent"
            multiline
            accessibilityLabel="Código para passar seus dados"
          />
          <Toque escala={0.97} accessibilityRole="button" style={estilos.botao}
            onPress={async () => {
              try {
                const mesclado = mesclar(await pacoteAtual(), lerCodigo(codigo));
                aplicarSync(mesclado);
                await AsyncStorage.multiSet([
                  ["lexia:estudo-historico", JSON.stringify(mesclado.historico)],
                  ["lexia:estudo-cartoes", JSON.stringify(mesclado.cartoes)],
                ]);
                setRecado(`Importado: ${mesclado.salvos.length} salvos, ${mesclado.lidos.length} lidos, ${mesclado.historico.length} respostas.`);
              } catch (e) {
                setRecado(e instanceof Error ? e.message : "Código inválido.");
              }
            }}>
            <Text style={estilos.botaoTexto}>Importar</Text>
          </Toque>
          {!!recado && (
            /inválid|não|Não/.test(recado) ? (
              <TremeFirme chave={recado}>
                <Entrada variante="revela" distancia={6}>
                  <Text style={estilos.cartaoTexto} accessibilityLiveRegion="polite">{recado}</Text>
                </Entrada>
              </TremeFirme>
            ) : (
              <AcendeAoMudar chave={recado} cor={cores.verdeFundo} raio={12}>
                <Entrada variante="revela" distancia={6}>
                  <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
                    <CheckPop tamanho={22} />
                    <Text style={[estilos.cartaoTexto, { flex: 1 }]} accessibilityLiveRegion="polite">
                      {recado}
                    </Text>
                  </View>
                </Entrada>
              </AcendeAoMudar>
            )
          )}
        </View>

        <SecHead titulo="Privacidade e seus dados" />
        <View style={estilos.cartao}>
          <Text style={estilos.cartaoTexto}>
            A IA só envia pergunta com sua permissão. Mude aqui quando quiser.
          </Text>
          <ControleConsentimentoIA />
          <BotaoPrivacidade rotulo="Privacidade e termos" />
        </View>
      </ScrollView>
    </View>
  );
}

const criarEstilos = (cores: Paleta) => StyleSheet.create({
  topbar: {
    flexDirection: "row", alignItems: "center", gap: 12, minHeight: 64,
    paddingHorizontal: 20, paddingVertical: 8,
    backgroundColor: cores.superficie,
    borderBottomWidth: 1, borderBottomColor: cores.linha,
  },
  voltar: {
    width: 48, height: 48, borderRadius: 24, alignItems: "center", justifyContent: "center",
    borderWidth: 1, borderColor: cores.linha, backgroundColor: cores.superficie,
  },
  migalha: { fontFamily: fontes.interfaceNegrito, fontSize: 15, color: cores.tinta, flex: 1 },
  identidade: {
    flexDirection: "row", gap: 16, alignItems: "center", marginTop: 20,
    padding: 20, borderRadius: raios.grande, backgroundColor: cores.heroi,
    ...sombraCartao,
  },
  avatar: {
    width: 64, height: 64, borderRadius: 32, alignItems: "center", justifyContent: "center",
    backgroundColor: "rgba(247,242,230,0.12)",
    borderWidth: 1, borderColor: "rgba(247,242,230,0.28)",
  },
  avatarTexto: {
    fontFamily: fontes.interfaceForte, fontSize: 26, lineHeight: 32,
    color: cores.douradoClaro, includeFontPadding: false,
  },
  nome: { fontFamily: fontes.interfaceForte, fontSize: 22, letterSpacing: -0.5, color: "#f7f2e6" },
  detalhe: { fontFamily: fontes.interface, fontSize: 13, lineHeight: 19, color: cores.sobreMarinho2, marginTop: 3 },
  estadoLinha: { flexDirection: "row", alignItems: "center", gap: 7, marginTop: 10 },
  estadoPonto: { width: 8, height: 8, borderRadius: 4, backgroundColor: cores.dourado },
  estadoPontoOk: { backgroundColor: "#4cc38a" },
  estadoTexto: { fontFamily: fontes.interfaceNegrito, fontSize: 12, color: cores.sobreMarinho },
  divisor: { borderBottomWidth: 1, borderBottomColor: cores.linha },
  atalho: { flexDirection: "row", alignItems: "center", gap: 12, minHeight: 64, paddingVertical: 10 },
  atalhoIcone: {
    width: 44, height: 44, borderRadius: 14, alignItems: "center", justifyContent: "center",
    backgroundColor: cores.superficie2,
  },
  atalhoRotulo: { fontFamily: fontes.interfaceNegrito, fontSize: 15, color: cores.tinta },
  atalhoDetalhe: { fontFamily: fontes.interface, fontSize: 13, color: cores.tinta2, marginTop: 2 },
  atalhoValor: {
    fontFamily: fontes.interfaceForte, fontSize: 20, letterSpacing: -0.4,
    color: cores.tinta, minWidth: 36, textAlign: "right", ...tabular,
  },
  cartao: {
    padding: 16, borderRadius: raios.cartao, backgroundColor: cores.superficie,
    borderWidth: 1, borderColor: cores.linha, ...sombraCartao,
  },
  cartaoTexto: { fontFamily: fontes.interface, fontSize: 13, lineHeight: 20, color: cores.tinta2 },
  campo: {
    marginTop: 12, minHeight: 52, paddingHorizontal: 14, paddingVertical: 10,
    borderRadius: raios.medio, backgroundColor: cores.fundo,
    borderWidth: 1, borderColor: cores.linha,
    fontFamily: fontes.interface, fontSize: 14, color: cores.tinta,
  },
  botao: {
    marginTop: 12, minHeight: 52, alignItems: "center", justifyContent: "center",
    borderRadius: raios.medio, backgroundColor: cores.acao,
  },
  botaoTexto: { fontFamily: fontes.interfaceNegrito, fontSize: 14, color: cores.sobreAcao },
  plano: {
    flexDirection: "row", gap: 16, alignItems: "center", minHeight: 84, padding: 20,
    borderRadius: raios.grande, backgroundColor: cores.marcaSuave,
    borderWidth: 1, borderColor: cores.douradoClaro, ...sombraCartao,
  },
  planoTitulo: { fontFamily: fontes.interfaceForte, fontSize: 19, letterSpacing: -0.4, color: cores.tinta },
  planoDetalhe: { fontFamily: fontes.interface, fontSize: 13, lineHeight: 20, color: cores.tinta2, marginTop: 3 },
  planoSeta: {
    width: 44, height: 44, borderRadius: 22, backgroundColor: cores.dourado,
    alignItems: "center", justifyContent: "center",
  },
});
