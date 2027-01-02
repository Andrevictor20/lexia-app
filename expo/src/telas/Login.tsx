// Primeira tela da Lexia (Andre, 2027-01-01): login primeiro, com
// card vivo de onboarding (0.7.1; 0.8.0: 4 cenas girando com prova
// do produto — situação→artigo, estudo com fonte, spark com fonte,
// salvos/sync — progresso segmentado tocável, P1 interrompível,
// M17 micro-história; ver CardVivoLogin.tsx)
// e folha de autenticação sobreposta, no nível das
// referências: folha de autenticação sobreposta ao painel (referência
// de boas-vindas da biblioteca, item Outclass) + fluxo que muda de
// passo na mesma folha (affectUI mobile pago, só princípio M8/M10) +
// OTP Input gratuito do affectUI adaptado em OtpCodigo.tsx (MIT).
// Skills aprendizagem_design_motion + design_from_reference_library +
// d3-motion-replica. P1/P2 springs interrompíveis,
// P3 sem glow/gradiente decorativo, P5 estado real, P8 um efeito forte
// (marca-texto). Login obrigatório (Andre, 2027-01-01): sem sessão
// só esta tela, com privacidade/termos acessíveis; sessão existente
// entra direto e nem passa por aqui.
import React from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import type { PacoteSync } from "../logica/conta";
import { chaveClerk } from "../logica/clerk";
import { ContaClerk } from "./ContaClerk";
import { Entrada, Toque } from "../componentes/motion";
import { fontes, sombraCartao } from "../tema/tokens";
import type { Paleta } from "../tema/tokens";
import { useTemaEstilos } from "../tema/Tema";
import { Fundo, useEstilosComuns } from "../componentes/comuns";
import { CardVivoLogin } from "../componentes/CardVivoLogin";
import { Icone } from "../componentes/Icones";
import { BotaoPrivacidade } from "../componentes/Conformidade";

export function Login({
  voltar,
  aoEntrar,
  pacoteAtual,
  aplicarSync,
}: {
  voltar?: () => void;
  aoEntrar: () => void;
  pacoteAtual: () => Promise<PacoteSync>;
  aplicarSync: (m: PacoteSync) => void;
}) {
  const { cores, estilos } = useTemaEstilos(criarEstilos);
  const estilosComuns = useEstilosComuns();
  const clerkLigado = chaveClerk() !== null;
  return (
    <View style={estilosComuns.tela}>
      <Fundo />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={estilos.rolagem}
        keyboardShouldPersistTaps="handled"
      >
        <Entrada indice={0} distancia={8}>
          <View style={estilos.topo}>
            {voltar ? (
              <Toque escala={0.97} onPress={voltar} accessibilityRole="button"
                accessibilityLabel="Voltar" style={estilos.voltar}>
                <Icone nome="voltar" tamanho={18} cor={cores.tinta} espessura={2.4} />
              </Toque>
            ) : null}
            <Text style={estilos.marca}>
              Lex<Text style={estilos.marcaIa}>ia</Text>
            </Text>

          </View>
        </Entrada>

        <Entrada indice={1} distancia={16} variante="escala">
          {/* Card vivo (0.8.0): 4 cenas de onboarding girando sozinhas
              com prova do produto dentro; toque/arrasto/segmento
              interrompem. Altura estável: os botões abaixo não pulam. */}
          <CardVivoLogin />
        </Entrada>

        <Entrada indice={2} variante="revela" distancia={18}>
          <View style={estilos.folha}>
          <View style={estilos.folhaAlca} />
          <Text style={estilos.titulo}>Entre para usar a Lexia</Text>
          <View>
            {clerkLigado ? (
              <ContaClerk
                variante="entrada"
                aoEntrar={aoEntrar}
                pacoteAtual={pacoteAtual}
                aplicarSync={aplicarSync}
              />
            ) : (
              <Text style={estilos.aviso}>
                Login indisponível agora. Confira a internet e tente de novo.
              </Text>
            )}
          </View>
          </View>
        </Entrada>

        <Entrada indice={3} variante="lado" distancia={12}>
          <Text style={estilos.fino}>
            Conta gratuita. Estudo, não aconselhamento jurídico.
          </Text>
          <BotaoPrivacidade />
        </Entrada>
      </ScrollView>
    </View>
  );
}

const criarEstilos = (cores: Paleta) => StyleSheet.create({
  rolagem: { paddingHorizontal: 20, paddingTop: 14, paddingBottom: 36 },
  topo: { flexDirection: "row", alignItems: "center", gap: 12, minHeight: 48 },
  voltar: {
    width: 48, height: 48, borderRadius: 21, alignItems: "center", justifyContent: "center",
    borderWidth: 1, borderColor: cores.linha, backgroundColor: cores.superficie,
  },
  marca: {
    flex: 1, fontFamily: fontes.interfaceForte, fontSize: 27,
    letterSpacing: -0.8, color: cores.tinta,
  },
  marcaIa: { color: cores.douradoTinta },
  folha: {
    marginTop: -34, marginHorizontal: 4, paddingHorizontal: 20,
    paddingTop: 14, paddingBottom: 20, borderRadius: 30,
    backgroundColor: cores.superficie, borderWidth: 1, borderColor: cores.linha,
    ...sombraCartao,
  },
  folhaAlca: {
    alignSelf: "center", width: 42, height: 5, borderRadius: 3,
    backgroundColor: cores.linha, marginBottom: 16,
  },
  titulo: {
    fontFamily: fontes.interfaceForte, fontSize: 25, letterSpacing: -0.6,
    color: cores.tinta,
  },
  aviso: { fontFamily: fontes.interface, fontSize: 14, lineHeight: 21, color: cores.tinta2 },
  fino: {
    fontFamily: fontes.interface, fontSize: 12, lineHeight: 18,
    color: cores.tinta3, textAlign: "center", marginTop: 12, paddingHorizontal: 12,
  },
});
