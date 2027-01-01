// Privacidade, termos e aviso jurídico dentro do app (0.5.0,
// conformidade App Store/Play Store): o texto integral vive aqui até
// a política ser publicada num domínio do Andre — nenhum link falso.
// A folha fecha por arrasto, véu e voltar do Android (Folha).
import React, { useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { Folha, Toque } from "./motion";
import { cores, fontes, raios } from "../tema/tokens";

const SECOES: { titulo: string; texto: string }[] = [
  {
    titulo: "Não é aconselhamento jurídico",
    texto: "A Lexia mostra o texto oficial da lei e explicações de estudo. Isso é informação, não aconselhamento jurídico, e não substitui um advogado. Para o seu caso concreto, procure um profissional ou a Defensoria Pública.",
  },
  {
    titulo: "O que fica no aparelho",
    texto: "Sem conta, salvos, lidos, grifos, notas, revisões e estudo ficam só neste aparelho. O pacote de leis funciona offline. Apagar os dados do app nas configurações do sistema remove tudo isso.",
  },
  {
    titulo: "Conta e sincronização",
    texto: "A conta é opcional. Com Google ou código por e-mail (Clerk), salvos, lidos, revisões e estudo sincronizam no Supabase para acompanhar você entre aparelhos. Você pode sair da conta e excluir a conta dentro do app, na tela Plano; excluir apaga a conta e os dados sincronizados, sem desativação disfarçada.",
  },
  {
    titulo: "Inteligência artificial",
    texto: "Situações simples respondem no aparelho, a partir do texto da lei. Quando uma pergunta precisa de análise, a Lexia pede sua permissão antes de enviar a pergunta minimizada (sem e-mail, documento, telefone ou segredo) e trechos de lei pública ao provedor de IA. Sem permissão, a resposta continua local. Toda resposta cita a fonte; você pode denunciar uma resposta pelo botão Denunciar na folha da IA.",
  },
  {
    titulo: "Permissões",
    texto: "A Lexia pede só acesso à internet (conta, sincronização, atualização do pacote e IA com permissão). Não pede localização, câmera, microfone, contatos nem arquivos.",
  },
  {
    titulo: "Fonte e conferência",
    texto: "O texto da lei vem do Planalto, fonte oficial, com data de última conferência em cada lei. Se algo divergir da fonte oficial, vale a fonte oficial.",
  },
];

export function BotaoPrivacidade({ rotulo = "Privacidade e termos" }: { rotulo?: string }) {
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
            <Text style={estilos.sub}>
              Em linguagem simples. A versão publicada na web entra quando o domínio da Lexia existir;
              até lá, vale este texto dentro do app.
            </Text>
            {SECOES.map((s) => (
              <View key={s.titulo} style={estilos.secao}>
                <Text style={estilos.secaoTitulo}>{s.titulo}</Text>
                <Text style={estilos.secaoTexto}>{s.texto}</Text>
              </View>
            ))}
            <Toque escala={0.97} onPress={fechar} accessibilityRole="button" style={estilos.fechar}>
              <Text style={estilos.fecharTexto}>Entendi</Text>
            </Toque>
          </ScrollView>
        )}
      </Folha>
    </>
  );
}

const estilos = StyleSheet.create({
  botao: { minHeight: 48, alignItems: "center", justifyContent: "center", paddingHorizontal: 16 },
  botaoTexto: { fontFamily: fontes.interfaceNegrito, fontSize: 13, color: cores.marinho, textDecorationLine: "underline" },
  titulo: { fontFamily: fontes.interfaceForte, fontSize: 22, letterSpacing: -0.5, color: cores.tinta },
  sub: { fontFamily: fontes.interface, fontSize: 13, lineHeight: 20, color: cores.tinta2, marginTop: 6 },
  secao: { marginTop: 18, paddingTop: 14, borderTopWidth: 1, borderTopColor: cores.linha },
  secaoTitulo: { fontFamily: fontes.interfaceNegrito, fontSize: 15, color: cores.tinta },
  secaoTexto: { fontFamily: fontes.interface, fontSize: 14, lineHeight: 22, color: cores.tinta2, marginTop: 4 },
  fechar: {
    minHeight: 52, alignItems: "center", justifyContent: "center", marginTop: 22,
    borderRadius: raios.medio, backgroundColor: cores.marinho,
  },
  fecharTexto: { fontFamily: fontes.interfaceForte, fontSize: 15, color: "#f2f5fb" },
});
