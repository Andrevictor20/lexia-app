// Privacidade, termos e aviso jurídico dentro do app (0.5.0,
// conformidade App Store/Play Store): o texto integral vive aqui até
// a política ser publicada num domínio do Andre — nenhum link falso.
// A folha fecha por arrasto, véu e voltar do Android (Folha).
import React, { useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { Folha, Toque } from "./motion";
import { fontes, raios } from "../tema/tokens";
import type { Paleta } from "../tema/tokens";
import { useTemaEstilos } from "../tema/Tema";
import {
  gravarConsentimento, lerConsentimento, rotuloConsentimento,
  type ConsentimentoIA,
} from "../logica/consentimento";

const SECOES: { titulo: string; texto: string }[] = [
  {
    titulo: "Não é aconselhamento jurídico",
    texto: "A Lexia mostra a lei oficial e explicações de estudo. Não substitui um advogado: para o seu caso, procure um profissional ou a Defensoria Pública.",
  },
  {
    titulo: "O que fica no aparelho",
    texto: "Salvos, lidos, grifos, notas, revisões e estudo ficam neste aparelho e na sua conta. As leis funcionam sem internet.",
  },
  {
    titulo: "Sua conta",
    texto: "É preciso entrar com Google ou código por e-mail. No Perfil você sai da conta ou exclui a conta e os dados guardados, de forma definitiva.",
  },
  {
    titulo: "Inteligência artificial",
    texto: "Situações simples respondem no aparelho. Para análise, a Lexia pede permissão antes de enviar a pergunta resumida (sem e-mail, documento, telefone ou segredo) e trechos da lei ao provedor de IA. Sem permissão, responde só aqui. Mude quando quiser no Perfil. Toda resposta cita a fonte e pode ser denunciada.",
  },
  {
    titulo: "Permissões",
    texto: "Só internet. Não pede localização, câmera, microfone, contatos nem arquivos.",
  },
  {
    titulo: "Fonte e conferência",
    texto: "A lei vem do Planalto, com a data de conferência em cada uma. Se divergir da fonte oficial, vale a fonte oficial.",
  },
];


// Controle de consentimento de IA externa (0.5.1): revogar/permitir
// a qualquer momento, na seção Privacidade do Plano e nesta folha.
// Grava na mesma chave que o spark relê ao abrir, então a mudança
// vale já na próxima pergunta, sem reiniciar o app.
export function ControleConsentimentoIA() {
  const { estilos } = useTemaEstilos(criarEstilos);
  const [consentimento, setConsentimento] =
    useState<ConsentimentoIA | null>(null);
  const [carregou, setCarregou] = useState(false);
  const [recado, setRecado] = useState("");
  useEffect(() => {
    lerConsentimento(AsyncStorage).then((v) => {
      setConsentimento(v);
      setCarregou(true);
    });
  }, []);
  const mudar = async (novo: ConsentimentoIA) => {
    const ok = await gravarConsentimento(AsyncStorage, novo);
    if (ok) {
      setConsentimento(novo);
      setRecado(novo === "permitiu"
        ? "Permitido: a IA externa já pode ser usada."
        : "Revogado: a IA responde só neste aparelho.");
    } else {
      setRecado("Não consegui guardar. Tente de novo.");
    }
  };
  return (
    <View style={estilos.controle}>
      <Text style={estilos.controleTitulo}>IA externa: sua permissão</Text>
      <Text style={estilos.controleTexto} accessibilityLiveRegion="polite">
        {carregou ? rotuloConsentimento(consentimento) : "Lendo sua escolha…"}
      </Text>
      <View style={estilos.controleBotoes}>
        <Toque escala={0.97} accessibilityRole="button"
          accessibilityLabel="Revogar permissão da IA externa e responder só no aparelho"
          accessibilityState={{ selected: consentimento === "so-aparelho" }}
          style={[estilos.controleBotao,
            consentimento === "so-aparelho" && estilos.controleBotaoAtivo]}
          onPress={() => mudar("so-aparelho")}>
          <Text style={estilos.controleBotaoTexto}>Revogar · só no aparelho</Text>
        </Toque>
        <Toque escala={0.97} accessibilityRole="button"
          accessibilityLabel="Permitir IA externa com pergunta minimizada"
          accessibilityState={{ selected: consentimento === "permitiu" }}
          style={[estilos.controleBotao,
            consentimento === "permitiu" && estilos.controleBotaoAtivo]}
          onPress={() => mudar("permitiu")}>
          <Text style={estilos.controleBotaoTexto}>Permitir IA externa</Text>
        </Toque>
      </View>
      {recado ? (
        <Text style={estilos.controleTexto} accessibilityLiveRegion="polite">{recado}</Text>
      ) : null}
    </View>
  );
}

export function BotaoPrivacidade({ rotulo = "Privacidade e termos" }: { rotulo?: string }) {
  const { estilos } = useTemaEstilos(criarEstilos);
  const [aberta, setAberta] = useState(false);
  return (
    <>
      <Toque escala={0.97} onPress={() => setAberta(true)} accessibilityRole="button"
        accessibilityLabel="Abrir privacidade, termos e aviso jurídico" style={estilos.botao}>
        <Text style={estilos.botaoTexto}>{rotulo}</Text>
      </Toque>
      <Folha aberta={aberta} aoFechar={() => setAberta(false)} alturaMaxima="92%">
        {(fechar) => (
          <ScrollView showsVerticalScrollIndicator={false}>
            <Text style={estilos.titulo}>Privacidade e termos</Text>
            <Text style={estilos.sub}>Em linguagem simples.</Text>
            {SECOES.map((s) => (
              <View key={s.titulo} style={estilos.secao}>
                <Text style={estilos.secaoTitulo}>{s.titulo}</Text>
                <Text style={estilos.secaoTexto}>{s.texto}</Text>
              </View>
            ))}
            <ControleConsentimentoIA />
            <Toque escala={0.97} onPress={fechar} accessibilityRole="button" style={estilos.fechar}>
              <Text style={estilos.fecharTexto}>Entendi</Text>
            </Toque>
          </ScrollView>
        )}
      </Folha>
    </>
  );
}

const criarEstilos = (cores: Paleta) => StyleSheet.create({
  botao: { minHeight: 48, alignItems: "center", justifyContent: "center", paddingHorizontal: 16 },
  botaoTexto: { fontFamily: fontes.interfaceNegrito, fontSize: 13, color: cores.marinho, textDecorationLine: "underline" },
  titulo: { fontFamily: fontes.interfaceForte, fontSize: 22, letterSpacing: -0.5, color: cores.tinta },
  sub: { fontFamily: fontes.interface, fontSize: 13, lineHeight: 20, color: cores.tinta2, marginTop: 6 },
  secao: { marginTop: 18, paddingTop: 14, borderTopWidth: 1, borderTopColor: cores.linha },
  secaoTitulo: { fontFamily: fontes.interfaceNegrito, fontSize: 15, color: cores.tinta },
  secaoTexto: { fontFamily: fontes.interface, fontSize: 14, lineHeight: 22, color: cores.tinta2, marginTop: 4 },
  controle: {
    marginTop: 18, padding: 16, borderRadius: raios.medio,
    backgroundColor: cores.superficie, borderWidth: 1,
    borderColor: cores.linha,
  },
  controleTitulo: { fontFamily: fontes.interfaceNegrito, fontSize: 15, color: cores.tinta },
  controleTexto: { fontFamily: fontes.interface, fontSize: 13, lineHeight: 20, color: cores.tinta2, marginTop: 6 },
  controleBotoes: { gap: 8, marginTop: 12 },
  controleBotao: {
    minHeight: 52, alignItems: "center", justifyContent: "center",
    paddingHorizontal: 16, borderRadius: raios.medio,
    borderWidth: 1, borderColor: cores.linha, backgroundColor: cores.superficie,
  },
  controleBotaoAtivo: { borderColor: cores.marinho, backgroundColor: cores.superficie2 },
  controleBotaoTexto: { fontFamily: fontes.interfaceNegrito, fontSize: 14, color: cores.tinta, textAlign: "center" },
  fechar: {
    minHeight: 52, alignItems: "center", justifyContent: "center", marginTop: 22,
    borderRadius: raios.medio, backgroundColor: cores.acao,
  },
  fecharTexto: { fontFamily: fontes.interfaceForte, fontSize: 15, color: cores.sobreAcao },
});
