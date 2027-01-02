// Testes da IA do spark (etapa 2): recuperação, fonte e honestidade.
// Fixture marcada como exemplo — textos curtos de teste.
import { test } from "node:test";
import assert from "node:assert/strict";
import { recuperar, responder, responderLocal, resumirTexto, termosDaPergunta } from "./ia.ts";

const dados = {
  manifest: { versao: "teste", gerado_em: "", fonte: "teste", leis: [] },
  leis: {
    cdc: {
      id: "cdc", titulo: "Código de Defesa do Consumidor", apelido: "CDC",
      sigla: "CDC", categoria: "Consumidor", fonte_url: "", conferido_em: "",
      artigos: [
        { numero: "42", rotulo: "Art. 42", capitulo: "Cobrança", texto: "Na cobrança de débitos, o consumidor inadimplente não será exposto a ridículo. O consumidor cobrado em quantia indevida tem direito à repetição do indébito, por valor igual ao dobro do que pagou em excesso.", hash: "" },
        { numero: "49", rotulo: "Art. 49", capitulo: "Proteção Contratual", texto: "O consumidor pode desistir do contrato, no prazo de 7 dias a contar de sua assinatura ou do ato de recebimento do produto ou serviço, sempre que a contratação ocorrer fora do estabelecimento comercial, especialmente por telefone ou a domicílio.", hash: "" },
      ],
    },
    cf: {
      id: "cf", titulo: "Constituição Federal", apelido: "Constituição Federal",
      sigla: "CF", categoria: "Constitucional", fonte_url: "", conferido_em: "",
      artigos: [
        { numero: "6", rotulo: "Art. 6º", capitulo: "Direitos Sociais", texto: "São direitos sociais a educação, a saúde, a alimentação, o trabalho e a moradia.", hash: "" },
        { numero: "187", rotulo: "Art. 187", capitulo: "Política Agrícola", texto: "A política agrícola será planejada e executada na forma da lei, com a participação efetiva do setor de produção, envolvendo produtores e trabalhadores rurais.", hash: "" },
      ],
    },
  },
};

test("sinônimo de situação vira termo da lei", () => {
  const termos = termosDaPergunta("Comprei online, posso devolver?");
  assert.ok(termos.includes("desistir"));
  assert.ok(termos.some((t) => t.includes("estabelecimento")));
});

test("pergunta de situação pousa no artigo certo com fonte", () => {
  const r = responderLocal(dados as never, "Comprei online, posso devolver?");
  assert.equal(r.encontrou, true);
  assert.equal(r.fontes[0].leiId, "cdc");
  assert.equal(r.fontes[0].rotulo, "Art. 49");
  assert.match(r.texto, /7 dias/);
});

test("cobrança indevida encontra o art. 42", () => {
  const fontes = recuperar(dados as never, "cobrança indevida devolve em dobro?");
  assert.equal(fontes[0].rotulo, "Art. 42");
});

test("sem artigo no pacote, admite e não inventa", () => {
  const r = responderLocal(dados as never, "Como funciona a mineração de criptomoedas em Marte?");
  assert.equal(r.encontrou, false);
  assert.equal(r.fontes.length, 0);
  assert.match(r.texto, /Não encontrei/);
});

// Regressão do aparelho (2027-01-01): "Ola" citou CF Art. 187
// (política agrícola) porque "ola" casa dentro de "agricola".
test("saudação não cita artigo aleatório", () => {
  for (const p of ["Ola", "Olá!", "oi", "bom dia"]) {
    const r = responderLocal(dados as never, p);
    assert.equal(r.encontrou, false, p);
    assert.equal(r.fontes.length, 0, p);
    assert.doesNotMatch(r.texto, /Art\. 187|agrícola/);
  }
  assert.match(responderLocal(dados as never, "Ola").texto, /Pergunte uma situação/);
});

test("pergunta vaga sem relação jurídica não cita artigo", () => {
  for (const p of ["me ajuda com uma coisa", "preciso de ajuda", "o que voce faz?"]) {
    const r = responderLocal(dados as never, p);
    assert.equal(r.encontrou, false, p);
    assert.equal(r.fontes.length, 0, p);
  }
});

test("pedaço de palavra não é relevância", () => {
  // "ola" está dentro de "agricola", mas não é a palavra "ola".
  assert.equal(recuperar(dados as never, "ola").length, 0);
});

test("termo jurídico único e longo continua encontrando", () => {
  const r = responderLocal(dados as never, "educação é direito?");
  assert.equal(r.encontrou, true);
  assert.equal(r.fontes[0].rotulo, "Art. 6º");
});

test("contexto do leitor impulsiona o artigo aberto", () => {
  const fontes = recuperar(dados as never, "explica isso", { leiId: "cf", indice: 0 });
  assert.equal(fontes[0].leiId, "cf");
});

test("sem endpoint, responder cai para o local honesto", async () => {
  const r = await responder(dados as never, "posso devolver compra online?");
  assert.equal(r.modo, "local");
  assert.equal(r.encontrou, true);
});

import { minimizarPergunta, validarCitacoes } from "./ia.ts";

test("citação válida da fonte enviada é aceita", () => {
  const fontes = responderLocal(dados as never, "posso devolver compra online?").fontes;
  assert.equal(validarCitacoes("Sim, pelo [CDC · Art. 49], em 7 dias.", fontes), true);
});

test("citação de artigo fora das fontes é recusada", () => {
  const fontes = responderLocal(dados as never, "posso devolver compra online?").fontes;
  assert.equal(validarCitacoes("Sim, pelo Art. 999 do CDC.", fontes), false);
  assert.equal(validarCitacoes("Resposta sem citar artigo nenhum.", fontes), false);
});

test("pergunta minimizada remove dado pessoal", () => {
  const p = minimizarPergunta("meu e-mail é a@b.com, CPF 123.456.789-00, posso devolver?");
  assert.ok(!p.includes("a@b.com") && !p.includes("123"));
  assert.match(p, /posso devolver/);
});

test("colchete genérico, lei trocada e artigo inventado são recusados", () => {
  const fontes = responderLocal(dados as never, "posso devolver compra online?").fontes;
  assert.equal(validarCitacoes("[fonte] texto inventado sem artigo", fontes), false);
  assert.equal(validarCitacoes("Pelo [CLT · Art. 49], sim.", fontes), false);
  assert.equal(validarCitacoes("Pelo [CDC · Art. 49-A], sim.", fontes), false);
});

// Regressão 2027-01-02: a resposta local cortava o artigo em 240
// caracteres com "…" — o fim do artigo (onde mora o direito) sumia.
test("resposta local traz o artigo integral, sem corte de caracteres", () => {
  const fim = "FIM-DO-ARTIGO-QUE-NAO-PODE-SUMIR.";
  const longo = {
    ...dados,
    leis: {
      ...dados.leis,
      cdc: {
        ...dados.leis.cdc,
        artigos: dados.leis.cdc.artigos.map((a) =>
          a.numero === "42"
            ? { ...a, texto: `${a.texto} ${"Parágrafo de enchimento para passar de mil caracteres. ".repeat(30)}${fim}` }
            : a),
      },
    },
  };
  const r = responderLocal(longo as never, "cobrança indevida devolve em dobro?");
  assert.equal(r.encontrou, true);
  assert.ok(r.texto.length > 1000, `resposta curta demais: ${r.texto.length}`);
  assert.ok(r.texto.includes(fim), "o fim do artigo sumiu da resposta");
  assert.doesNotMatch(r.texto, /…/);
});

// Pedido do Andre (2027-01-02): resposta resumida primeiro, completa
// a um toque no botão pequeno Resumida/Completa. O resumo é extrativo
// (começo do próprio texto, "…" explícito) e o integral não perde
// nada — alternar nunca esconde o fim do artigo.
test("resposta longa ganha resumo extrativo menor, sem perder o integral", () => {
  const fim = "FIM-DO-ARTIGO-QUE-NAO-PODE-SUMIR.";
  const longo = {
    ...dados,
    leis: {
      ...dados.leis,
      cdc: {
        ...dados.leis.cdc,
        artigos: dados.leis.cdc.artigos.map((a) =>
          a.numero === "42"
            ? { ...a, texto: `${a.texto} ${"Parágrafo de enchimento para passar de mil caracteres. ".repeat(30)}${fim}` }
            : a),
      },
    },
  };
  const r = responderLocal(longo as never, "cobrança indevida devolve em dobro?");
  assert.ok(r.resumo, "resposta longa sem resumo");
  assert.ok(r.resumo!.length < r.texto.length / 2, `resumo grande demais: ${r.resumo!.length}`);
  assert.match(r.resumo!, /…$/);
  // Extrativo: o resumo sem o "…" é começo literal do texto integral.
  assert.ok(r.texto.startsWith(r.resumo!.slice(0, -1).trimEnd().slice(0, 80)));
  assert.ok(r.texto.includes(fim), "integral perdeu o fim do artigo");
});

test("resposta curta não ganha resumo nem alternador", () => {
  const r = responderLocal(dados as never, "Comprei online, posso devolver?");
  assert.equal(r.encontrou, true);
  assert.equal(r.resumo, undefined);
  assert.equal(resumirTexto("Texto curto."), undefined);
  assert.equal(resumirTexto(""), undefined);
});

test("resumo corta em fronteira de frase e usa o primeiro parágrafo", () => {
  const paragrafos = `${"Primeira parte da explicação com fundamento na lei citada. ".repeat(3)}\n\n${"Detalhe longo que só aparece na completa. ".repeat(30)}`;
  const resumo = resumirTexto(paragrafos);
  assert.ok(resumo);
  assert.ok(!resumo!.includes("Detalhe longo"), "resumo vazou o segundo parágrafo");
  const corrido = resumirTexto("Frase um do artigo; cláusula dois bem longa; ".repeat(20));
  assert.ok(corrido && corrido.length <= 301, `resumo estourou o limite: ${corrido?.length}`);
});
