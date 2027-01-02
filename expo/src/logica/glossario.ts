// Glossário leigo da Lexia (refs 2027-01-02): princípio do
// .softGlossary (Minimal Gallery — glossário como componente) +
// revelar no lugar do spell 308 do Design Spells. Desenho e texto
// próprios: termo jurídico difícil que aparece no artigo ganha
// explicação de uma linha, sem sair da leitura e sem fingir que
// substitui o texto oficial.
export interface TermoGlossario {
  termo: string;
  simples: string;
}

const TERMOS: { padrao: RegExp; termo: string; simples: string }[] = [
  { padrao: /vig[êe]ncia|em vigor/i, termo: "vigência", simples: "Período em que a lei vale e pode ser aplicada." },
  { padrao: /revogad/i, termo: "revogado", simples: "Deixou de valer porque outra lei o tirou do ordenamento." },
  { padrao: /\bcaput\b/i, termo: "caput", simples: "É a parte principal do artigo, antes dos parágrafos e incisos." },
  { padrao: /\binciso\b/i, termo: "inciso", simples: "Item numerado em algarismo romano dentro do artigo." },
  { padrao: /san[çc][ãa]o/i, termo: "sanção", simples: "Consequência prevista para quem descumpre a regra." },
  { padrao: /prescri[çc][ãa]o|prescreve/i, termo: "prescrição", simples: "Prazo depois do qual não dá mais para cobrar ou punir." },
  { padrao: /decad[êe]ncia/i, termo: "decadência", simples: "Perda do próprio direito por não usá-lo dentro do prazo." },
  { padrao: /compet[êe]ncia/i, termo: "competência", simples: "Quem tem o poder legal de decidir ou agir naquele caso." },
  { padrao: /legitimidade|legitimado/i, termo: "legitimidade", simples: "Quem a lei reconhece como pessoa certa para pedir ou responder." },
  { padrao: /tutela de urg[êe]ncia|liminar/i, termo: "liminar", simples: "Decisão rápida e provisória do juiz, antes do fim do processo." },
  { padrao: /tr[âa]nsito em julgado/i, termo: "trânsito em julgado", simples: "Quando não cabe mais recurso: a decisão virou definitiva." },
  { padrao: /responsabilidade objetiva/i, termo: "responsabilidade objetiva", simples: "Responde pelo dano mesmo sem culpa, basta o prejuízo e o nexo." },
  { padrao: /indeniza[çc][ãa]o/i, termo: "indenização", simples: "Valor pago para reparar um prejuízo sofrido." },
  { padrao: /repara[çc][ãa]o/i, termo: "reparação", simples: "Consertar o prejuízo, pagando ou desfazendo o dano." },
  { padrao: /\bforo\b/i, termo: "foro", simples: "Cidade/comarca onde o processo deve ser julgado." },
  { padrao: /recurso/i, termo: "recurso", simples: "Pedido para outra instância rever uma decisão." },
  { padrao: /coisa julgada/i, termo: "coisa julgada", simples: "Decisão definitiva que não pode ser discutida de novo." },
  { padrao: /dano moral/i, termo: "dano moral", simples: "Prejuízo à honra, imagem ou bem-estar, sem perda de dinheiro direta." },
  { padrao: /boa-f[ée]/i, termo: "boa-fé", simples: "Agir com honestidade e lealdade, sem tentar enganar o outro." },
];

// Termos difíceis presentes no texto do artigo, no máximo 3 para
// não poluir a leitura (P5/P8: um detalhe-assinatura por tela).
export function termosDoArtigo(texto: string, maximo = 3): TermoGlossario[] {
  const achados: TermoGlossario[] = [];
  for (const t of TERMOS) {
    if (t.padrao.test(texto)) achados.push({ termo: t.termo, simples: t.simples });
    if (achados.length >= maximo) break;
  }
  return achados;
}
