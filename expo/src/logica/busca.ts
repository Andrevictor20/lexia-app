// Busca sem acento pousando no artigo exato — lógica pura, testável em Node.
// Mesma regra do app web (app/app.js).
import type { Pacote } from "../dados/tipos";

export function normalizar(s: string): string {
  return String(s ?? "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

export interface Consulta {
  numero: string | null;
  termos: string[];
}

export function analisarConsulta(consulta: string): Consulta {
  const q = normalizar(consulta).trim();
  const m = q.match(/(?:^|\s)(?:art\.?|artigo)\s*(\d+)\s*[ºo.]?/);
  const numero = m ? m[1] : null;
  const resto = (m ? q.replace(m[0], " ") : q).replace(/\s+/g, " ").trim();
  const termos = resto ? resto.split(" ").filter((t) => t.length > 1) : [];
  return { numero, termos };
}

export function trecho(texto: string, termos: string[], raio = 90): string {
  const norm = normalizar(texto);
  let pos = -1;
  for (const t of termos) {
    pos = norm.indexOf(t);
    if (pos >= 0) break;
  }
  if (pos < 0) return texto.slice(0, raio * 2) + (texto.length > raio * 2 ? "…" : "");
  const ini = Math.max(0, pos - raio);
  const fim = Math.min(texto.length, pos + raio);
  return (ini > 0 ? "…" : "") + texto.slice(ini, fim) + (fim < texto.length ? "…" : "");
}

export interface ResultadoBusca {
  leiId: string;
  leiApelido: string;
  numero: string;
  indice: number; // identidade única na lei (número repete, ex.: ADCT)
  rotulo: string;
  capitulo: string;
  trecho: string;
  pontos: number;
}

export function buscar(dados: Pacote, consulta: string, limite = 60): ResultadoBusca[] {
  const c = analisarConsulta(consulta);
  if (!c.numero && !c.termos.length) return [];
  const resultados: ResultadoBusca[] = [];
  for (const lei of Object.values(dados.leis)) {
    // Sigla e categoria entram no casamento: "CLT art. 477" e "trabalho"
    // pousam na lei certa mesmo sem o nome dela no texto do artigo.
    const tituloNorm = normalizar(
      `${lei.titulo} ${lei.apelido ?? ""} ${lei.sigla ?? ""} ${lei.categoria ?? ""}`,
    );
    const leiCasa =
      !c.termos.length || c.termos.every((t) => tituloNorm.includes(t));
    lei.artigos.forEach((art, indice) => {
      if (c.numero && String(art.numero).replace(/\D/g, "") !== c.numero) return;
      const textoNorm = normalizar(art.texto);
      const casaTexto =
        c.termos.length > 0 && c.termos.every((t) => textoNorm.includes(t));
      if (c.numero) {
        if (c.termos.length && !leiCasa && !casaTexto) return;
      } else if (!casaTexto && !leiCasa) return;
      resultados.push({
        leiId: lei.id,
        leiApelido: lei.apelido || lei.titulo,
        numero: String(art.numero),
        indice,
        rotulo: art.rotulo,
        capitulo: art.capitulo || "",
        trecho: trecho(art.texto, c.termos),
        pontos: (c.numero ? 100 : 0) + (casaTexto ? 10 : 0) + (leiCasa ? 5 : 0),
      });
    });
  }
  return resultados.sort((a, b) => b.pontos - a.pontos).slice(0, limite);
}

// Fatia o texto em partes normais/destacadas para o marca-texto no leitor.
export function fatiarDestaque(
  texto: string,
  termos: string[],
): { texto: string; destaque: boolean }[] {
  if (!termos.length) return [{ texto, destaque: false }];
  const norm = normalizar(texto);
  const marcas: [number, number][] = [];
  for (const t of termos) {
    let pos = 0;
    while ((pos = norm.indexOf(t, pos)) >= 0) {
      marcas.push([pos, pos + t.length]);
      pos += t.length;
    }
  }
  if (!marcas.length) return [{ texto, destaque: false }];
  marcas.sort((a, b) => a[0] - b[0]);
  const partes: { texto: string; destaque: boolean }[] = [];
  let cursor = 0;
  for (const [ini, fim] of marcas) {
    if (ini < cursor) continue;
    if (ini > cursor) partes.push({ texto: texto.slice(cursor, ini), destaque: false });
    partes.push({ texto: texto.slice(ini, fim), destaque: true });
    cursor = fim;
  }
  if (cursor < texto.length) partes.push({ texto: texto.slice(cursor), destaque: false });
  return partes;
}
