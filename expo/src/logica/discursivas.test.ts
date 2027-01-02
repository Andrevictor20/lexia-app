// Testes das discursivas: dados reais/autorais com rubrica que
// fecha no valor, artigo vigente no pacote, correção local,
// medição antes/depois, aceitação da correção externa só citando
// lei, modo discursiva da Edge Function e revisão espaçada.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  DISCURSIVAS, DISCURSIVAS_AUTORAIS, DISCURSIVAS_REAIS,
} from "../dados/discursivas.ts";
import {
  aceitarCorrecaoExterna, chamarCorrecaoExterna, contarTexto,
  corrigirDiscursivaLocal, diasParaRevisao, montarPedidoCorrecaoExterna,
  redigirRespostaAluno, registrarTentativa, revisoesDiscursivasVencidas,
} from "./discursivas.ts";
import { medirCorrecaoDiscursiva } from "./discursivas-avaliacoes.ts";
import { tratar } from "../../../supabase/functions/ia/index.ts";

const pacote = JSON.parse(
  readFileSync("src/dados/leis.json", "utf8"),
);

test("reais oficiais com fonte e hash; autorais rotuladas", () => {
  assert.equal(DISCURSIVAS_REAIS.length, 5);
  for (const q of DISCURSIVAS_REAIS) {
    assert.match(q.fonte ?? "", /47º Exame de Ordem/);
    assert.match(q.fonteUrl ?? "", /^https:\/\/s\.oab\.org\.br\//);
    assert.match(q.fonteHash ?? "", /^[0-9a-f]{64}$/);
  }
  assert.equal(DISCURSIVAS_AUTORAIS.length, 4);
  for (const q of DISCURSIVAS_AUTORAIS) assert.equal(q.fonte, undefined);
});

test("rubrica fecha no valor oficial e fundamento existe no pacote vigente", () => {
  for (const q of DISCURSIVAS) {
    const soma = q.rubrica.reduce((s, p) => s + p.valor, 0);
    assert.ok(Math.abs(soma - q.valor) < 0.001, `${q.id}: ${soma} != ${q.valor}`);
    assert.ok(q.exemploBom.length > 40 && q.exemploFraco.length > 20 && q.porqueFraco.length > 20);
    for (const p of q.rubrica) {
      if (!p.fundamento) continue;
      const lei = pacote.leis[p.fundamento.leiId];
      assert.ok(lei, `${q.id}/${p.id}: lei ${p.fundamento.leiId} fora do pacote`);
      assert.ok(
        lei.artigos.some((a: { numero: unknown }) => String(a.numero) === p.fundamento!.numero),
        `${q.id}/${p.id}: artigo ${p.fundamento.numero} fora do pacote`,
      );
    }
  }
});

test("contagem de linhas estimadas, caracteres e palavras", () => {
  const c = contarTexto("linha um\n" + "x".repeat(161));
  assert.equal(c.linhasEscritas, 2);
  assert.equal(c.linhasEstimadas, 1 + 3);
  assert.equal(c.caracteres, 9 + 161);
  assert.equal(contarTexto("").linhasEstimadas, 0);
});

test("correção local: presente, parcial, faltante e negação", () => {
  const q1 = DISCURSIVAS.find((q) => q.id === "oab47-civil-q1")!;
  const boa = corrigirDiscursivaLocal(q1, q1.exemploBom);
  assert.equal(boa.nota, 1.25);
  assert.equal(boa.faltantes.length, 0);
  const negada = corrigirDiscursivaLocal(
    q1, "Não houve novação. Não cabe impugnação ao cumprimento.",
  );
  assert.equal(negada.nota, 0);
  const parcial = corrigirDiscursivaLocal(q1, "Houve novação.");
  assert.ok(parcial.nota > 0 && parcial.nota < 1.25);
  assert.ok(parcial.faltantes.length > 0);
});

test("lista de termos tem nota limitada", () => {
  const q = DISCURSIVAS.find((x) => x.id === "autoral-lgpd42")!;
  const r = corrigirDiscursivaLocal(
    q,
    "controlador, operador, reparar, dano, patrimonial, moral, individual, coletivo, inverter o ônus, ônus da prova, titular, hipossuficiente, exclusão, art. 43, vazamento, dados, segurança, loja, cliente, prejuízo, fraude, compras, nome, histórico, falha, sistema, responsabilidade, indenização",
  );
  assert.equal(r.listaDeTermos, true);
  assert.ok(r.nota <= q.valor * 0.4 + 0.01);
});

test("medição antes/depois nas avaliações variadas", () => {
  const m = medirCorrecaoDiscursiva();
  assert.ok(m.casos >= 30 && m.pontos >= 140);
  assert.ok(m.depois.f1 > m.antes.f1, JSON.stringify(m));
  assert.ok(m.depois.erroMedioNota < m.antes.erroMedioNota, JSON.stringify(m));
});

test("correção externa só aceita citando artigo do pacote", () => {
  const fontes = [{
    leiId: "cdc", apelido: "Código de Defesa do Consumidor", sigla: "CDC",
    indice: 0, rotulo: "Art. 42", trecho: "dobro",
  }];
  assert.equal(aceitarCorrecaoExterna(
    "Nota estimada: 1 de 1,25. Pontos presentes: dobro [CDC · Art. 42]. Pontos faltantes: juros.",
    fontes,
  ).ok, true);
  assert.equal(aceitarCorrecaoExterna(
    "Nota estimada: 1. Pontos presentes: dobro. Pontos faltantes: juros.",
    fontes,
  ).ok, false);
  assert.equal(aceitarCorrecaoExterna(
    "Pontos presentes: x [CDC · Art. 999]. Pontos faltantes: y.",
    fontes,
  ).ok, false);
});

test("sem consentimento, nada sai do aparelho", async () => {
  const q = DISCURSIVAS[1];
  let chamou = false;
  const r = await chamarCorrecaoExterna({
    questao: q, resposta: "texto", consentiu: false, token: "t",
    endpoint: "https://exemplo.invalid/ia",
    fontes: [{ leiId: "cdc", apelido: "CDC", rotulo: "Art. 42", texto: "x" }],
    fontesVerificacao: [],
    buscar: async () => { chamou = true; return new Response("{}"); },
  });
  assert.equal(r.ok, false);
  assert.equal(chamou, false);
  assert.match(redigirRespostaAluno("meu cpf 123.456.789-00 e a@b.com"), /removido/);
  const pedido = montarPedidoCorrecaoExterna(q, "resposta", []);
  assert.equal(pedido.modo, "discursiva");
  assert.match(pedido.discursiva.rubrica, /\(0[.,]/);
});

test("Edge Function: modo discursiva manda rubrica e resposta redigida", async () => {
  let corpoVisto = "";
  const r = await tratar(
    new Request("https://exemplo.supabase.co/functions/v1/ia", {
      method: "POST",
      headers: { "content-type": "application/json", apikey: "publica" },
      body: JSON.stringify({
        modo: "discursiva", intencao: "estudo", esforco: "alto",
        pergunta: "Corrija.",
        discursiva: {
          enunciado: "Caso...", rubrica: "- (0,65) dobro", valor: 1.25,
          respostaAluno: "Dobro, cpf 123.456.789-00.",
        },
        fontes: [{ leiId: "cdc", apelido: "CDC", rotulo: "Art. 42", texto: "dobro do excesso" }],
      }),
    }),
    { FREEAI_API_KEY: "segredo-de-teste" },
    async (_url, init) => {
      corpoVisto = String(init?.body ?? "");
      return Response.json({
        choices: [{ message: { content: "Nota estimada: 1 de 1,25. Pontos presentes: dobro [CDC · Art. 42]. Pontos faltantes: juros." } }],
      });
    },
  );
  assert.equal(r.status, 200);
  assert.match(corpoVisto, /Rubrica/);
  assert.doesNotMatch(corpoVisto, /123\.456\.789-00/);
  assert.doesNotMatch(corpoVisto, /segredo-de-teste/);
});

test("Edge Function: discursiva sem resposta do aluno é recusada", async () => {
  const r = await tratar(
    new Request("https://exemplo.supabase.co/functions/v1/ia", {
      method: "POST",
      headers: { "content-type": "application/json", apikey: "publica" },
      body: JSON.stringify({
        modo: "discursiva", pergunta: "Corrija.",
        discursiva: { enunciado: "x", rubrica: "y" },
        fontes: [{ leiId: "cdc", apelido: "CDC", rotulo: "Art. 42", texto: "x" }],
      }),
    }),
    { FREEAI_API_KEY: "segredo-de-teste" },
    async () => new Response("{}"),
  );
  assert.equal(r.status, 400);
});

test("histórico e revisão espaçada pela nota", () => {
  assert.equal(diasParaRevisao(0.2, 1.25), 1);
  assert.equal(diasParaRevisao(0.8, 1.25), 3);
  assert.equal(diasParaRevisao(1.25, 1.25, 0), 7);
  assert.equal(diasParaRevisao(1.25, 1.25, 2), 30);
  const h = registrarTentativa([], {
    questaoId: "q1", titulo: "Q1", quando: "2027-01-02T10:00:00.000Z",
    nota: 0.2, valor: 1.25, presentes: [], faltantes: ["x"], modo: "local",
    linhasEstimadas: 5, caracteres: 200,
  });
  assert.equal(h[0].revisaoEm, "2027-01-03");
  assert.equal(revisoesDiscursivasVencidas(h, "2027-01-03").length, 1);
  assert.equal(revisoesDiscursivasVencidas(h, "2027-01-02").length, 0);
});
