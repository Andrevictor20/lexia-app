export type Aba = "inicio" | "leis" | "estudar" | "salvos";
// indice = posição do artigo na lei (número repete, ex.: ADCT da Constituição)
export type AbrirArtigo = (leiId: string, indice?: number, termos?: string[]) => void;
