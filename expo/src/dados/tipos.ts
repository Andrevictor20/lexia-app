// Formato do pacote gerado pelo pipeline (../data/): manifest + leis por id.
export interface Artigo {
  numero: string;
  rotulo: string;
  capitulo: string;
  texto: string;
  hash: string;
}
export interface Lei {
  id: string;
  titulo: string;
  apelido: string;
  // Pacote 0.2.0+: sigla (CF, CDC, CLT…) e categoria/área (Constitucional,
  // Consumidor, Trabalho…) vêm da própria lei; opcionais para o pacote
  // antigo continuar abrindo (metaLei tem fallback).
  sigla?: string;
  categoria?: string;
  fonte_url: string;
  conferido_em: string;
  artigos: Artigo[];
}
export interface LeiManifest {
  id: string;
  titulo: string;
  apelido: string;
  sigla?: string;
  categoria?: string;
  fonte_url: string;
  conferido_em: string;
  artigos: number;
  hash: string;
  arquivo: string;
}
export interface Pacote {
  manifest: { versao: string; gerado_em: string; fonte: string; leis: LeiManifest[] };
  leis: Record<string, Lei>;
}
export interface ItemGuardado {
  leiId: string;
  numero: string;
  indice: number; // posição na lei: número sozinho repete (ex.: ADCT)
  em: number;
}
