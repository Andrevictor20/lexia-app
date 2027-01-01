import React from "react";
import Svg, { Circle, Path } from "react-native-svg";

// Ícones em traço (sem emoji), mesmos desenhos do app web.
const CAMINHOS: Record<string, string> = {
  inicio: "M4 11l8-7 8 7v9a1 1 0 0 1-1 1h-5v-6h-4v6H5a1 1 0 0 1-1-1v-9z",
  leis: "M5 4h13a1 1 0 0 1 1 1v15H6a2 2 0 0 1-2-2V5a1 1 0 0 1 1-1zM4 18a2 2 0 0 1 2-2h13",
  salvos: "M6 3h12v18l-6-4.5L6 21V3z",
  busca: "M20 20l-3.8-3.8",
  voltar: "M15 5l-7 7 7 7",
  lista: "M9 6h11M9 12h11M9 18h11",
  selo: "M12 3l7 3v5c0 5-3.2 8.4-7 10-3.8-1.6-7-5-7-10V6l7-3zM9 12l2 2 4-4",
  remover: "M5 5l14 14M19 5L5 19",
  check: "M5 12.5l4.5 4.5L19 7.5",
  spark:
    "M12 3l1.7 5.3L19 10l-5.3 1.7L12 17l-1.7-5.3L5 10l5.3-1.7L12 3zM19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15z",
};

export function Icone({
  nome,
  tamanho = 22,
  cor,
  preenchido = false,
}: {
  nome: string;
  tamanho?: number;
  cor: string;
  preenchido?: boolean;
}) {
  return (
    <Svg width={tamanho} height={tamanho} viewBox="0 0 24 24">
      {nome === "busca" && (
        <Circle cx="11" cy="11" r="7" fill="none" stroke={cor} strokeWidth={1.8} />
      )}
      {nome === "estudar" ? (
        <>
          <Circle cx="12" cy="12" r="8.5" fill="none" stroke={cor} strokeWidth={1.8} />
          <Circle cx="12" cy="12" r="4.5" fill="none" stroke={cor} strokeWidth={1.8} />
          <Circle cx="12" cy="12" r="1.2" fill={cor} />
        </>
      ) : (
        <Path
          d={CAMINHOS[nome] ?? ""}
          fill={preenchido ? cor : "none"}
          stroke={cor}
          strokeWidth={1.8}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
    </Svg>
  );
}
