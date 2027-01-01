// Conta na tela Plano pelo Clerk: Entrar com Google (credenciais
// prontas do Clerk, sem Google Cloud) e código por e-mail. Sessão
// persistida pelo tokenCache do ClerkProvider (App.tsx). Logado, o
// botão sincroniza com o Supabase usando o token do Clerk; a
// mesclagem nunca apaga o local. Sem conta, tudo segue no aparelho.
import React from "react";
import { StyleSheet, Text, TextInput, View } from "react-native";
import * as Linking from "expo-linking";
import { useAuth, useOAuth, useSignIn, useSignUp, useUser } from "@clerk/clerk-expo";
import type { PacoteSync } from "../logica/conta";
import { configSupabase, sincronizar } from "../logica/supabase";
import { Toque } from "../componentes/motion";
import { cores, fontes, raios } from "../tema/tokens";

export function ContaClerk({ pacoteAtual, aplicarSync }: {
  pacoteAtual: () => Promise<PacoteSync>;
  aplicarSync: (m: PacoteSync) => void;
}) {
  const { isLoaded, isSignedIn, getToken, signOut } = useAuth();
  const { user } = useUser();
  const { startOAuthFlow } = useOAuth({ strategy: "oauth_google" });
  const { signIn, setActive: ativarEntrada } = useSignIn();
  const { signUp, setActive: ativarCadastro } = useSignUp();
  const [email, setEmail] = React.useState("");
  const [codigo, setCodigo] = React.useState("");
  const [aguardandoCodigo, setAguardandoCodigo] = React.useState<null | "entrada" | "cadastro">(null);
  const [recado, setRecado] = React.useState("");
  const [ocupado, setOcupado] = React.useState(false);
  const supa = configSupabase();

  const sincronizarAgora = async () => {
    if (ocupado) return;
    if (!supa || !user) { setRecado("Sincronização ainda não configurada neste aparelho."); return; }
    setOcupado(true);
    try {
      const token = await getToken();
      const final = token
        ? await sincronizar(supa, token, user.id, await pacoteAtual())
        : null;
      if (final) { aplicarSync(final); setRecado("Conta ligada e dados sincronizados."); }
      else setRecado("Não consegui sincronizar agora. Seus dados locais estão intactos; tente de novo.");
    } finally { setOcupado(false); }
  };

  const entrarComGoogle = async () => {
    if (ocupado) return;
    setOcupado(true);
    try {
      const { createdSessionId, setActive } = await startOAuthFlow({
        redirectUrl: Linking.createURL("plano"),
      });
      if (createdSessionId && setActive) {
        await setActive({ session: createdSessionId });
        setRecado("Entrou com Google. Toque em sincronizar para ligar os dados.");
      } else setRecado("Login com Google não concluído. Nada foi alterado.");
    } catch {
      setRecado("Não consegui abrir o login com Google. Nada foi alterado.");
    } finally { setOcupado(false); }
  };

  const pedirCodigo = async () => {
    if (ocupado) return;
    const alvo = email.trim();
    if (!alvo || !signIn || !signUp) { setRecado("Confira o e-mail."); return; }
    setOcupado(true);
    try {
      const tentativa = await signIn.create({ identifier: alvo });
      const fator = tentativa.supportedFirstFactors?.find(
        (f) => f.strategy === "email_code",
      ) as { emailAddressId?: string } | undefined;
      if (!fator?.emailAddressId) throw new Error("sem fator de e-mail");
      await signIn.prepareFirstFactor({
        strategy: "email_code", emailAddressId: fator.emailAddressId,
      });
      setAguardandoCodigo("entrada");
      setRecado("Código enviado. Confira seu e-mail e cole abaixo.");
    } catch (e: any) {
      const codigoErro = e?.errors?.[0]?.code;
      if (codigoErro === "form_identifier_not_found") {
        try {
          await signUp.create({ emailAddress: alvo });
          await signUp.prepareEmailAddressVerification({ strategy: "email_code" });
          setAguardandoCodigo("cadastro");
          setRecado("Conta nova: código enviado. Confira seu e-mail e cole abaixo.");
        } catch { setRecado("Não consegui enviar o código. Confira o e-mail."); }
      } else setRecado("Não consegui enviar o código. Confira o e-mail.");
    } finally { setOcupado(false); }
  };

  const confirmarCodigo = async () => {
    if (ocupado) return;
    if (!signIn || !signUp || !aguardandoCodigo) return;
    setOcupado(true);
    try {
      if (aguardandoCodigo === "entrada") {
        const r = await signIn.attemptFirstFactor({
          strategy: "email_code", code: codigo.trim(),
        });
        if (r.status === "complete" && r.createdSessionId) {
          await ativarEntrada?.({ session: r.createdSessionId });
          setRecado("Entrou. Toque em sincronizar para ligar os dados.");
        } else setRecado("Código inválido ou vencido. Nada foi alterado.");
      } else {
        const r = await signUp.attemptEmailAddressVerification({ code: codigo.trim() });
        if (r.status === "complete" && r.createdSessionId) {
          await ativarCadastro?.({ session: r.createdSessionId });
          setRecado("Conta criada. Toque em sincronizar para ligar os dados.");
        } else setRecado("Código inválido ou vencido. Nada foi alterado.");
      }
    } catch {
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
  if (!isLoaded) {
    return (
      <Text style={estilos.texto}>
        {demorou
          ? "Não consegui carregar a conta. Confira a internet e tente de novo — sem conta, tudo segue liberado neste aparelho."
          : "Carregando conta…"}
      </Text>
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
          <Text style={estilos.botaoTexto}>{ocupado ? "Sincronizando…" : "Sincronizar agora"}</Text>
        </Toque>
        <Toque escala={0.97} accessibilityRole="button" style={[estilos.botaoClaro]}
          onPress={async () => { await signOut(); setRecado("Saiu da conta. Os dados deste aparelho continuam aqui."); }}>
          <Text style={estilos.botaoClaroTexto}>Sair da conta</Text>
        </Toque>
      </>) : (<>
        <Toque escala={0.97} accessibilityRole="button" style={[estilos.botaoGoogle]}
          onPress={entrarComGoogle}>
          <Text style={estilos.botaoGoogleTexto}>Entrar com Google</Text>
        </Toque>
        <TextInput style={estilos.campo} value={email} onChangeText={setEmail}
          placeholder="Seu e-mail para entrar" placeholderTextColor={cores.tinta3}
          underlineColorAndroid="transparent" keyboardType="email-address"
          autoCapitalize="none" accessibilityLabel="E-mail da conta" />
        <Toque escala={0.97} accessibilityRole="button" style={[estilos.botao]}
          onPress={pedirCodigo}>
          <Text style={estilos.botaoTexto}>Receber código por e-mail</Text>
        </Toque>
        {aguardandoCodigo ? (<>
          <TextInput style={estilos.campo} value={codigo} onChangeText={setCodigo}
            placeholder="Código recebido por e-mail" placeholderTextColor={cores.tinta3}
            underlineColorAndroid="transparent" keyboardType="number-pad"
            accessibilityLabel="Código recebido por e-mail" />
          <Toque escala={0.97} accessibilityRole="button" style={[estilos.botao]}
            onPress={confirmarCodigo}>
            <Text style={estilos.botaoTexto}>Confirmar código e entrar</Text>
          </Toque>
        </>) : null}
      </>)}
      {recado ? <Text style={estilos.texto}>{recado}</Text> : null}
    </View>
  );
}

const estilos = StyleSheet.create({
  texto: { fontFamily: fontes.interface, fontSize: 13, lineHeight: 20, color: cores.tinta2, marginTop: 10 },
  campo: {
    marginTop: 12, paddingHorizontal: 14, paddingVertical: 10, borderRadius: raios.medio,
    backgroundColor: cores.vidroForte, borderWidth: 1, borderColor: cores.vidroBorda,
    fontFamily: fontes.interface, fontSize: 13, color: cores.tinta,
  },
  botao: {
    marginTop: 12, minHeight: 48, alignItems: "center", justifyContent: "center",
    borderRadius: raios.medio, backgroundColor: cores.marinho,
  },
  botaoTexto: { fontFamily: fontes.interfaceNegrito, fontSize: 13, color: "#f2f5fb" },
  botaoGoogle: {
    marginTop: 12, minHeight: 48, alignItems: "center", justifyContent: "center",
    borderRadius: raios.medio, backgroundColor: cores.vidroForte,
    borderWidth: 1, borderColor: cores.vidroBorda,
  },
  botaoGoogleTexto: { fontFamily: fontes.interfaceNegrito, fontSize: 13, color: cores.tinta },
  botaoClaro: {
    marginTop: 12, minHeight: 48, alignItems: "center", justifyContent: "center",
    borderRadius: raios.medio, borderWidth: 1, borderColor: cores.vidroBorda,
  },
  botaoClaroTexto: { fontFamily: fontes.interfaceNegrito, fontSize: 13, color: cores.tinta },
});
