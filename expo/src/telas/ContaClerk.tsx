// Conta na tela Plano pelo Clerk: Entrar com Google (credenciais
// prontas do Clerk, sem Google Cloud) e código por e-mail. Sessão
// persistida pelo tokenCache do ClerkProvider (App.tsx). Logado, o
// botão sincroniza com o Supabase usando o token do Clerk; a
// mesclagem nunca apaga o local. Login obrigatório: sair volta ao login.
import React from "react";
import { StyleSheet, Text, TextInput, View } from "react-native";
import * as Linking from "expo-linking";
import { useAuth, useSSO, useSignIn, useSignUp, useUser } from "@clerk/expo";
import type { PacoteSync } from "../logica/conta";
import { apagarSincronizacao, configSupabase, excluirContaESincronizacao, sincronizar } from "../logica/supabase";
import { AnelFoco, DeslizaAoTrocar, Entrada, PopAoMudar, TremeFirme, Toque } from "../componentes/motion";
import { OtpCodigo, type StatusOtp } from "../componentes/OtpCodigo";
import { cores, fontes, raios } from "../tema/tokens";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { GoogleG } from "../componentes/GoogleG";
import { CHAVE_LOGIN_EM_ANDAMENTO } from "../logica/entrada";

export function ContaClerk({ pacoteAtual, aplicarSync, variante = "plano", aoEntrar, aoSair }: {
  pacoteAtual: () => Promise<PacoteSync>;
  aplicarSync: (m: PacoteSync) => void;
  variante?: "plano" | "entrada";
  aoEntrar?: () => void;
  // Sair/excluir não pode derrubar a pessoa na tela de login: quem
  // chama marca "segue sem conta" e o app continua aberto (0.6.0).
  aoSair?: () => void;
}) {
  const { isLoaded, isSignedIn, getToken, signOut } = useAuth();
  const { user } = useUser();
  const { startSSOFlow } = useSSO();
  const { signIn } = useSignIn();
  const { signUp } = useSignUp();
  const [email, setEmail] = React.useState("");
  const [codigo, setCodigo] = React.useState("");
  const [aguardandoCodigo, setAguardandoCodigo] = React.useState<null | "entrada" | "cadastro">(null);
  const [recado, setRecado] = React.useState("");
  const [confirmarExclusao, setConfirmarExclusao] = React.useState(false);
  const [ocupado, setOcupadoEstado] = React.useState(false);
  // Guarda por ref: toque duplo não passa (estado assíncrono deixava
  // duas chamadas simultâneas e o Clerk respondia factor_not_found).
  const ocupadoRef = React.useRef(false);
  const setOcupado = (v: boolean) => { ocupadoRef.current = v; setOcupadoEstado(v); };
  const [foco, setFoco] = React.useState<"email" | "codigo" | null>(null);
  const [statusOtp, setStatusOtp] = React.useState<StatusOtp>("idle");
  const entrada = variante === "entrada";
  const supa = configSupabase();

  const sincronizarAgora = async () => {
    if (ocupadoRef.current) return;
    if (!supa || !user) { setRecado("Guardar na conta ainda não está ligado neste aparelho."); return; }
    setOcupado(true);
    try {
      const token = await getToken();
      const final = token
        ? await sincronizar(supa, token, user.id, await pacoteAtual())
        : null;
      if (final) { aplicarSync(final); setRecado("Pronto: seus dados estão guardados na sua conta."); }
      else setRecado("Não consegui guardar na sua conta agora. Nada se perdeu neste aparelho; tente de novo quando tiver internet.");
    } finally { setOcupado(false); }
  };

  const entrarComGoogle = async () => {
    if (ocupadoRef.current) return;
    setOcupado(true);
    // Se o app reiniciar na volta do navegador, a marca faz a
    // entrada cair nas boas-vindas, sem repetir a abertura.
    AsyncStorage.setItem(`lexia:${CHAVE_LOGIN_EM_ANDAMENTO}`, "1").catch(() => {});
    try {
      const { createdSessionId, setActive } = await startSSOFlow({
        strategy: "oauth_google",
        redirectUrl: Linking.createURL("perfil"),
      });
      if (createdSessionId && setActive) {
        await setActive({ session: createdSessionId });
        setRecado("Entrou com Google.");
      } else setRecado("Login com Google não concluído. Nada foi alterado.");
    } catch {
      setRecado("Não consegui abrir o login com Google. Nada foi alterado.");
    } finally { setOcupado(false); }
  };

  // Core 3 (@clerk/expo): métodos por fator retornam { error } em
  // vez de lançar; sessão ativa é o finalize() do recurso.
  const pedirCodigo = async () => {
    if (ocupadoRef.current) return;
    const alvo = email.trim();
    if (!alvo || !signIn || !signUp) { setRecado("Confira o e-mail."); return; }
    setOcupado(true);
    try {
      const { error } = await signIn.emailCode.sendCode({ emailAddress: alvo });
      if (error) console.log("[conta] sendCode erro", error.code);
      if (!error) {
        setAguardandoCodigo("entrada"); setStatusOtp("idle");
        setRecado("Código enviado. Confira seu e-mail e cole abaixo.");
        return;
      }
      if (error.code === "form_identifier_not_found") {
        const criado = await signUp.create({ emailAddress: alvo });
        if (!criado.error) {
          const envio = await signUp.verifications.sendEmailCode();
          if (!envio.error) {
            setAguardandoCodigo("cadastro"); setStatusOtp("idle");
            setRecado("Conta nova: código enviado. Confira seu e-mail e cole abaixo.");
            return;
          }
        }
      }
      setRecado("Não consegui enviar o código. Confira o e-mail.");
    } catch (e) {
      console.log("[conta] pedirCodigo excecao", String(e).slice(0, 160));
      setRecado("Não consegui enviar o código. Confira o e-mail.");
    } finally { setOcupado(false); }
  };

  const confirmarCodigo = async (codigoDireto?: string) => {
    if (ocupadoRef.current) return;
    const codigoUso = (codigoDireto ?? codigo).trim();
    setStatusOtp("verifying");
    if (!signIn || !signUp || !aguardandoCodigo) return;
    setOcupado(true);
    try {
      if (aguardandoCodigo === "entrada") {
        const { error } = await signIn.emailCode.verifyCode({ code: codigoUso });
        if (!error && signIn.status === "complete") {
          setStatusOtp("success");
          await signIn.finalize();
          setRecado("Entrou.");
        } else { setStatusOtp("error"); setRecado("Código inválido ou vencido. Nada foi alterado."); }
      } else {
        const { error } = await signUp.verifications.verifyEmailCode({ code: codigoUso });
        if (!error && signUp.status === "complete") {
          setStatusOtp("success");
          await signUp.finalize();
          setRecado("Conta criada.");
        } else { setStatusOtp("error"); setRecado("Código inválido ou vencido. Nada foi alterado."); }
      }
    } catch {
      setStatusOtp("error");
      setRecado("Código inválido ou vencido. Nada foi alterado.");
    } finally { setOcupado(false); }
  };

  // Sem rede, o Clerk nunca carrega: depois de 8s, saída honesta em
  // vez de "Carregando conta…" para sempre (prova web, 2027-01-01).
  const [demorou, setDemorou] = React.useState(false);
  React.useEffect(() => {
    if (isLoaded) return;
    const t = setTimeout(() => setDemorou(true), 8000);
    return () => clearTimeout(t);
  }, [isLoaded]);
  // Na primeira tela, login concluído entra direto no app; na tela
  // Plano, a conta continua visível para sincronizar/sair.
  React.useEffect(() => {
    if (entrada && isLoaded && isSignedIn) aoEntrar?.();
  }, [entrada, isLoaded, isSignedIn, aoEntrar]);
  // Menos passos para quem é leigo: entrou, os dados sobem e
  // descem sozinhos uma vez — sem botão "sincronizar" no caminho.
  const sincronizouAoEntrar = React.useRef(false);
  React.useEffect(() => {
    if (!isLoaded || !isSignedIn || !user || sincronizouAoEntrar.current) return;
    sincronizouAoEntrar.current = true;
    sincronizarAgora();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isLoaded, isSignedIn, user]);
  // Caixa visível desde o primeiro quadro (medição 2027-01-01:
  // Google/e-mail só apareciam aos ~10,9s porque tudo esperava o
  // isLoaded do Clerk, embora a rede dele terminasse aos ~4,2s).
  // Na entrada, a caixa renderiza já, conectando: e-mail editável,
  // botões desabilitados com estado honesto até o Clerk confirmar.
  // Na variante plano/perfil, quem já está logado não vê caixa de
  // login piscando: mantém o "Preparando" curto.
  const conectando = !isLoaded;
  if (conectando && !entrada) {
    return (
      <View accessibilityLiveRegion="polite">
        <View style={estilos.carregandoLinha}>
          <PopAoMudar chave={demorou}>
            <View style={estilos.carregandoPonto} />
          </PopAoMudar>
          <Text style={estilos.carregandoTitulo}>
            {demorou ? "Conta indisponível agora" : "Preparando sua entrada"}
          </Text>
        </View>
        <Text style={estilos.texto}>
          {demorou
            ? "Confira a internet e tente de novo para entrar."
            : "Google e código por e-mail aparecem aqui em instantes."}
        </Text>
      </View>
    );
  }

  return (
    <View>
      {isSignedIn ? (<>
        <Text style={estilos.texto}>
          Conta ligada{user?.primaryEmailAddress?.emailAddress
            ? `: ${user.primaryEmailAddress.emailAddress}` : ""}. A sincronização
          mescla sem apagar nada deste aparelho.
        </Text>
        <Toque escala={0.97} accessibilityRole="button" style={[estilos.botao]}
          onPress={sincronizarAgora}>
          <DeslizaAoTrocar chave={ocupado ? "sync" : "pronto"}>
            <Text style={estilos.botaoTexto}>{ocupado ? "Guardando…" : "Guardar na minha conta"}</Text>
          </DeslizaAoTrocar>
        </Toque>
        <Toque escala={0.97} accessibilityRole="button" style={[estilos.botaoClaro]}
          onPress={async () => {
            aoSair?.();
            // Callback no lugar do redirect padrão do Clerk: sair
            // não recarrega nem derruba a pessoa na tela de login.
            await signOut(async () => {});
            setRecado("Saiu da conta. Entre de novo para usar a Lexia; os dados deste aparelho continuam aqui.");
          }}>
          <Text style={estilos.botaoClaroTexto}>Sair da conta</Text>
        </Toque>
        {confirmarExclusao ? (<>
          <Text style={estilos.texto}>
            Excluir apaga primeiro os dados sincronizados e depois a conta, de forma
            definitiva — não é desativar. Se os dados sincronizados não puderem ser
            apagados, a conta não é excluída e a Lexia avisa aqui. Os dados que estão
            só neste aparelho continuam aqui até você apagá-los.
          </Text>
          <Toque escala={0.97} accessibilityRole="button" style={[estilos.botaoPerigo]}
            accessibilityLabel="Confirmar exclusão definitiva da conta"
            onPress={async () => {
              if (ocupadoRef.current) return;
              setOcupado(true);
              try {
                // 0.5.1: linha de sincronização do Supabase sai ANTES
                // do user.delete() do Clerk; sem confirmar essa
                // exclusão, a conta fica (texto honesto abaixo).
                const resultado = await excluirContaESincronizacao({
                  apagarSincronizacao: async () => {
                    if (!supa || !user) return false;
                    const token = await getToken();
                    return token
                      ? apagarSincronizacao(supa, token, user.id)
                      : false;
                  },
                  apagarConta: async () => {
                    if (!user) throw new Error("sem usuário");
                    await user.delete();
                  },
                });
                if (resultado === "excluida") {
                  aoSair?.();
                  setConfirmarExclusao(false);
                  setRecado("Conta e dados excluídos. Para usar a Lexia de novo, crie uma conta ou entre com outra.");
                } else if (resultado === "sync-falhou") {
                  setRecado("Não consegui apagar seus dados sincronizados, então a conta NÃO foi excluída. Confira a internet e tente de novo; se repetir, a permissão de exclusão no servidor ainda precisa ser aplicada.");
                } else {
                  setRecado("Seus dados sincronizados foram apagados, mas não consegui excluir a conta agora. Toque em excluir de novo para concluir; os dados deste aparelho continuam aqui.");
                }
              } finally { setOcupado(false); }
            }}>
            <Text style={estilos.botaoPerigoTexto}>{ocupado ? "Excluindo…" : "Excluir minha conta definitivamente"}</Text>
          </Toque>
          <Toque escala={0.97} accessibilityRole="button" style={[estilos.botaoClaro]}
            onPress={() => setConfirmarExclusao(false)}>
            <Text style={estilos.botaoClaroTexto}>Manter minha conta</Text>
          </Toque>
        </>) : (
          <Toque escala={0.97} accessibilityRole="button" style={[estilos.botaoClaro]}
            accessibilityLabel="Excluir minha conta"
            onPress={() => setConfirmarExclusao(true)}>
            <Text style={[estilos.botaoClaroTexto, { color: cores.vermelho }]}>Excluir minha conta</Text>
          </Toque>
        )}
      </>) : (<>
        {conectando ? (
          <View style={estilos.conectandoLinha} accessibilityLiveRegion="polite">
            <PopAoMudar chave={demorou}>
              <View style={estilos.carregandoPonto} />
            </PopAoMudar>
            <Text style={estilos.conectandoTexto}>
              {demorou
                ? "A conta está demorando para conectar. Confira a internet; você já pode deixar o e-mail pronto."
                : "Conectando conta segura… você já pode deixar o e-mail pronto."}
            </Text>
          </View>
        ) : null}
        <Toque escala={0.97} accessibilityRole="button"
          accessibilityLabel="Entrar com Google"
          accessibilityState={{ disabled: conectando }}
          disabled={conectando}
          style={[estilos.botaoGoogle, entrada && estilos.botaoGoogleEntrada]}
          onPress={entrarComGoogle}>
          <GoogleG tamanho={entrada ? 22 : 20} />
          <Text style={[estilos.botaoGoogleTexto, entrada && estilos.botaoGoogleTextoEntrada]}>
            {ocupado ? "Abrindo o Google…" : "Entrar com Google"}
          </Text>
        </Toque>
        <View style={estilos.divisor}>
          <View style={estilos.divisorLinha} />
          <Text style={estilos.divisorTexto}>ou com e-mail</Text>
          <View style={estilos.divisorLinha} />
        </View>
        {aguardandoCodigo ? (
          <Entrada indice={0} distancia={10} variante="revela">
            <View style={estilos.codigoResumo}>
              <Text style={estilos.codigoResumoTexto} numberOfLines={1}>{email.trim()}</Text>
              <Toque escala={0.97} accessibilityRole="button" style={estilos.trocar}
                accessibilityLabel="Trocar e-mail"
                onPress={() => { setAguardandoCodigo(null); setCodigo(""); setRecado(""); }}>
                <Text style={estilos.trocarTexto}>Trocar</Text>
              </Toque>
            </View>
            <OtpCodigo valor={codigo} status={statusOtp}
              aoMudar={(v) => { setCodigo(v); if (statusOtp === "error") setStatusOtp("idle"); }}
              aoCompletar={(v) => confirmarCodigo(v)} />
            <Toque escala={0.97} accessibilityRole="button" style={[estilos.botao, entrada && estilos.botaoEntrada]}
              onPress={() => confirmarCodigo()}>
              <Text style={estilos.botaoTexto}>{ocupado ? "Conferindo…" : "Confirmar código e entrar"}</Text>
            </Toque>
          </Entrada>
        ) : (<>
          <View style={estilos.campoCaixa}>
            <TextInput style={estilos.campo} value={email} onChangeText={setEmail}
              onFocus={() => setFoco("email")} onBlur={() => setFoco(null)}
              placeholder="Seu e-mail" placeholderTextColor={cores.tinta3}
              underlineColorAndroid="transparent" keyboardType="email-address"
              autoCapitalize="none" autoComplete="email" textContentType="emailAddress"
              returnKeyType="send" onSubmitEditing={() => pedirCodigo()}
              accessibilityLabel="E-mail da conta" />
            <AnelFoco focado={foco === "email"} raio={raios.medio} />
          </View>
          <Toque escala={0.97} accessibilityRole="button" style={[estilos.botao, entrada && estilos.botaoEntrada]}
            accessibilityState={{ disabled: conectando }}
            disabled={conectando}
            onPress={pedirCodigo}>
            <Text style={estilos.botaoTexto}>{ocupado ? "Enviando código…" : "Receber código por e-mail"}</Text>
          </Toque>
        </>)}
      </>)}
      {recado ? (
        <TremeFirme chave={/não|Não|inválid|falh/.test(recado) ? recado : ""}>
          <Entrada variante="revela" distancia={6}>
            <Text style={estilos.texto} accessibilityLiveRegion="polite">{recado}</Text>
          </Entrada>
        </TremeFirme>
      ) : null}
    </View>
  );
}

const estilos = StyleSheet.create({
  texto: { fontFamily: fontes.interface, fontSize: 13, lineHeight: 20, color: cores.tinta2, marginTop: 10 },
  campoCaixa: { position: "relative", marginTop: 12 },
  campo: {
    minHeight: 56, paddingHorizontal: 16, paddingVertical: 12, borderRadius: raios.medio,
    backgroundColor: cores.fundo, borderWidth: 1, borderColor: cores.linha,
    fontFamily: fontes.interface, fontSize: 15, color: cores.tinta,
  },
  campoCodigo: {
    textAlign: "center", fontFamily: fontes.interfaceForte, fontSize: 22,
    letterSpacing: 6,
  },
  botao: {
    marginTop: 12, minHeight: 48, alignItems: "center", justifyContent: "center",
    borderRadius: raios.medio, backgroundColor: cores.marinho,
  },
  botaoTexto: { fontFamily: fontes.interfaceNegrito, fontSize: 15, color: "#f2f5fb" },
  botaoGoogle: {
    marginTop: 12, minHeight: 52, flexDirection: "row", gap: 12,
    alignItems: "center", justifyContent: "center",
    borderRadius: raios.medio, backgroundColor: "#ffffff",
    borderWidth: 1, borderColor: "#747775",
  },
  botaoGoogleEntrada: { marginTop: 0, minHeight: 58 },
  botaoGoogleTexto: { fontFamily: fontes.interfaceNegrito, fontSize: 14, color: "#1f1f1f" },
  botaoGoogleTextoEntrada: { fontSize: 16 },
  divisor: { flexDirection: "row", alignItems: "center", gap: 12, marginTop: 18 },
  divisorLinha: { flex: 1, height: 1, backgroundColor: cores.linha },
  divisorTexto: { fontFamily: fontes.interfaceMedia, fontSize: 12, color: cores.tinta3 },
  codigoResumo: {
    marginTop: 14, minHeight: 44, flexDirection: "row", alignItems: "center", gap: 12,
    paddingHorizontal: 14, borderRadius: raios.medio, backgroundColor: cores.superficie2,
  },
  codigoResumoTexto: { flex: 1, fontFamily: fontes.interfaceMedia, fontSize: 14, color: cores.tinta },
  trocar: { minHeight: 44, justifyContent: "center", paddingHorizontal: 8 },
  trocarTexto: { fontFamily: fontes.interfaceNegrito, fontSize: 13, color: cores.marinho },
  botaoEntrada: { minHeight: 56 },
  carregandoLinha: { flexDirection: "row", alignItems: "center", gap: 10 },
  conectandoLinha: { flexDirection: "row", alignItems: "center", gap: 10, marginBottom: 12 },
  conectandoTexto: { flex: 1, fontFamily: fontes.interface, fontSize: 13, lineHeight: 19, color: cores.tinta2 },
  carregandoPonto: { width: 9, height: 9, borderRadius: 5, backgroundColor: cores.dourado },
  carregandoTitulo: { fontFamily: fontes.interfaceNegrito, fontSize: 15, color: cores.tinta },
  botaoClaro: {
    marginTop: 12, minHeight: 48, alignItems: "center", justifyContent: "center",
    borderRadius: raios.medio, borderWidth: 1, borderColor: cores.vidroBorda,
  },
  botaoClaroTexto: { fontFamily: fontes.interfaceNegrito, fontSize: 13, color: cores.tinta },
  botaoPerigo: {
    marginTop: 12, minHeight: 52, alignItems: "center", justifyContent: "center",
    paddingHorizontal: 16, borderRadius: raios.medio, backgroundColor: cores.vermelho,
  },
  botaoPerigoTexto: { fontFamily: fontes.interfaceForte, fontSize: 14, color: "#fff", textAlign: "center" },
});
