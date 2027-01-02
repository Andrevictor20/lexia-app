import React, { useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { DeslizaAoTrocar, PopAoMudar, Toque } from "./motion";
import { fontes } from "../tema/tokens";
import type { Paleta } from "../tema/tokens";
import { useTemaEstilos } from "../tema/Tema";
import type { TermoGlossario } from "../logica/glossario";

// Componentes das refs novas (2027-01-02), por princípio, desenho
// próprio — skill aprendizagem_design_motion, P16/P17/P18:
// - PalavraDificil: glossário como componente (.softGlossary,
//   Minimal Gallery) + revelar no lugar (Design Spells 308):
//   tocar no termo abre a explicação simples ali mesmo, com a
//   faixa do marca-texto varrendo; tocar de novo fecha. Sem sair
//   da leitura, sem folha, sem confete (351 descartado literal).
// - FatoVerificavel: selo de fato conferível (Minimal Gallery /
//   EUDI Wallet no Rebrand): fonte + contagem real numa linha
//   fina, sem pill decorativa (P5). Confiança se mostra, não se
//   anuncia com gradiente (Robin/EUDI descartados no fundo).

export function PalavraDificil({ termos }: { termos: TermoGlossario[] }) {
  const { estilos } = useTemaEstilos(criarEstilos);
  const [aberto, setAberto] = useState<string | null>(null);
  if (!termos.length) return null;
  const atual = termos.find((t) => t.termo === aberto);
  return (
    <View style={estilos.caixa}>
      <Text style={estilos.rotulo}>Palavra difícil?</Text>
      <View style={estilos.linha}>
        {termos.map((t) => {
          const ativo = aberto === t.termo;
          return (
            <Toque
              key={t.termo}
              escala={0.97}
              onPress={() => setAberto(ativo ? null : t.termo)}
              accessibilityRole="button"
              accessibilityState={{ expanded: ativo }}
              accessibilityLabel={`Explicar ${t.termo} em linguagem simples`}
              style={[estilos.termo, ativo && estilos.termoAtivo]}
            >
              <PopAoMudar chave={ativo} intensidade={1.05}>
                <Text style={[estilos.termoTexto, ativo && estilos.termoTextoAtivo]}>
                  {t.termo}
                </Text>
              </PopAoMudar>
            </Toque>
          );
        })}
      </View>
      {atual ? (
        <DeslizaAoTrocar chave={atual.termo}>
          <View style={estilos.explicacao}>
            <Text style={estilos.explicacaoTexto}>
              <Text style={estilos.explicacaoTermo}>{atual.termo}: </Text>
              {atual.simples}
            </Text>
          </View>
        </DeslizaAoTrocar>
      ) : null}
    </View>
  );
}

export function FatoVerificavel({ fatos }: { fatos: string[] }) {
  const { estilos } = useTemaEstilos(criarEstilos);
  if (!fatos.length) return null;
  return (
    <View
      style={estilos.fatoLinha}
      accessibilityLabel={fatos.join(". ")}
    >
      <Text style={estilos.fatoSelo}>§</Text>
      <Text style={estilos.fatoTexto} numberOfLines={1}>
        {fatos.join("  ·  ")}
      </Text>
    </View>
  );
}

const criarEstilos = (cores: Paleta) => StyleSheet.create({
  caixa: { marginTop: 14 },
  rotulo: {
    fontFamily: fontes.interfaceMedia, fontSize: 12, color: cores.tinta3,
    marginBottom: 8,
  },
  linha: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  termo: {
    minHeight: 40, justifyContent: "center", paddingHorizontal: 14,
    borderRadius: 999, borderWidth: 1, borderColor: cores.linha,
    backgroundColor: cores.superficie,
  },
  termoAtivo: { backgroundColor: cores.marca, borderColor: cores.marca },
  termoTexto: {
    fontFamily: fontes.interfaceMedia, fontSize: 14, color: cores.tinta,
  },
  termoTextoAtivo: { fontFamily: fontes.interfaceNegrito, color: cores.tinta },
  explicacao: {
    marginTop: 10, paddingVertical: 10, paddingHorizontal: 12,
    borderLeftWidth: 3, borderLeftColor: cores.marca,
    backgroundColor: cores.marcaSuave, borderRadius: 8,
  },
  explicacaoTexto: {
    fontFamily: fontes.interface, fontSize: 14, lineHeight: 21, color: cores.tinta,
  },
  explicacaoTermo: { fontFamily: fontes.interfaceNegrito, color: cores.marinho },
  fatoLinha: {
    flexDirection: "row", alignItems: "center", gap: 8,
    paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: cores.linha,
  },
  fatoSelo: {
    fontFamily: fontes.lei, fontSize: 15, color: cores.douradoTinta,
  },
  fatoTexto: {
    flex: 1, fontFamily: fontes.interfaceMedia, fontSize: 12.5,
    color: cores.tinta2, fontVariant: ["tabular-nums"],
  },
});
