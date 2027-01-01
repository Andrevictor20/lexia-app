import React from "react";
import Svg, { Circle, Path, Rect } from "react-native-svg";

// Ícones em traço (sem emoji), mesmos desenhos do protótipo aprovado.
const CAMINHOS: Record<string, string> = {
  inicio: "M4 11 12 4l8 7v8a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 19v-8Z M9.5 20.5v-6h5v6",
  leis: "M4 19.5A2.5 2.5 0 0 1 6.5 17H20V4a1 1 0 0 0-1-1H6.5A2.5 2.5 0 0 0 4 5.5v14Z M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5",
  estudar: "M12 4 2.5 8.5 12 13l9.5-4.5L12 4Z M6 10.8V16c0 1.7 2.7 3 6 3s6-1.3 6-3v-5.2 M21.5 8.5V15",
  salvos: "M6 3.5h12V21l-6-4.2L6 21V3.5Z",
  busca: "m20 20-3.8-3.8",
  voltar: "M15 5l-7 7 7 7",
  chevron: "m9 5 7 7-7 7",
  seta: "M5 12h14m-6-6 6 6-6 6",
  enviar: "M12 19V5m-6 6 6-6 6 6",
  lista: "M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01",
  selo: "M12 3 5 5.8v5.4c0 4.6 3 7.7 7 9.3 4-1.6 7-4.7 7-9.3V5.8L12 3Z m-3 8.8 2.2 2.2L15.5 9.6",
  fechar: "M6 6l12 12M18 6 6 18",
  check: "m5 12.5 4.5 4.5L19 7.5",
  pix: "M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3",
  spark:
    "M10.5 2.5l1.7 5.8 5.8 1.7-5.8 1.7-1.7 5.8-1.7-5.8L3 10l5.8-1.7 1.7-5.8Z M18.6 14.6l.8 2.6 2.6.8-2.6.8-.8 2.6-.8-2.6-2.6-.8 2.6-.8.8-2.6Z",
};

export function Icone({
  nome,
  tamanho = 22,
  cor,
  preenchido = false,
  espessura = 2,
}: {
  nome: string;
  tamanho?: number;
  cor: string;
  preenchido?: boolean;
  espessura?: number;
}) {
  return (
    <Svg width={tamanho} height={tamanho} viewBox="0 0 24 24">
      {nome === "busca" && (
        <Circle cx="11" cy="11" r="7" fill="none" stroke={cor} strokeWidth={2.2} />
      )}
      {nome === "pix" && (
        <Rect
          x="7" y="7" width="10" height="10" rx="2.5"
          transform="rotate(45 12 12)"
          fill="none" stroke={cor} strokeWidth={2}
        />
      )}
      <Path
        d={CAMINHOS[nome] ?? ""}
        fill={preenchido || nome === "spark" ? cor : "none"}
        stroke={nome === "spark" ? "none" : cor}
        strokeWidth={espessura}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}
