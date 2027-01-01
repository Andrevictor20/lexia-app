// Testes da IA do spark (etapa 2): recuperação, fonte e honestidade.
// Fixture marcada como exemplo — textos curtos de teste.
import { test } from "node:test";
import assert from "node:assert/strict";
import { recuperar, responder, responderLocal, termosDaPergunta } from "./ia.ts";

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

test("contexto do leitor impulsiona o artigo aberto", () => {
  const fontes = recuperar(dados as never, "explica isso", { leiId: "cf", indice: 0 });
  assert.equal(fontes[0].leiId, "cf");
});

test("sem endpoint, responder cai para o local honesto", async () => {
  const r = await responder(dados as never, "posso devolver compra online?");
  assert.equal(r.modo, "local");
  assert.equal(r.encontrou, true);
});
