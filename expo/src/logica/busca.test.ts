// Testes da lógica pura com o Node embutido: npm test
// (node --test src/logica/busca.test.ts — sem emulador, sem instalar nada)
import { test } from "node:test";
import assert from "node:assert/strict";
import { analisarConsulta, buscar, fatiarDestaque, normalizar } from "./busca.ts";

// Dados de teste marcados como exemplo — não são texto de lei.
const dados = {
  manifest: { versao: "teste", gerado_em: "", fonte: "teste", leis: [] },
  leis: {
    exemplo: {
      id: "exemplo",
      titulo: "Constituição de Exemplo",
      apelido: "Exemplo",
      fonte_url: "",
      conferido_em: "",
      artigos: [
        { numero: "5", rotulo: "Art. 5º", capitulo: "Cap. I", texto: "A dignidade da pessoa é fundamento.", hash: "" },
        { numero: "6", rotulo: "Art. 6º", capitulo: "Cap. I", texto: "São direitos sociais a educação e a saúde.", hash: "" },
      ],
    },
  },
};

test("normalizar tira acento e baixa a caixa", () => {
  assert.equal(normalizar("Constituição SAÚDE"), "constituicao saude");
});

test("busca sem acento pousa no artigo exato", () => {
  const r = buscar(dados, "educacao");
  assert.equal(r.length, 1);
  assert.equal(r[0].numero, "6");
  assert.equal(r[0].indice, 1);
  assert.match(r[0].trecho, /educação/);
});

test("busca por número: 'art 5' e 'artigo 6'", () => {
  assert.equal(buscar(dados, "art 5")[0].numero, "5");
  assert.equal(buscar(dados, "artigo 6")[0].numero, "6");
  assert.deepEqual(analisarConsulta("art. 5º"), { numero: "5", termos: [] });
});

test("número + nome da lei filtra pela lei", () => {
  assert.equal(buscar(dados, "art 5 constituicao")[0].numero, "5");
  assert.equal(buscar(dados, "art 5 inexistente").length, 0);
});

test("sigla e categoria da lei casam na busca (pacote 0.2.0)", () => {
  const comSigla = {
    manifest: { versao: "teste", gerado_em: "", fonte: "teste", leis: [] },
    leis: {
      exemplo: {
        ...dados.leis.exemplo,
        sigla: "CLT",
        categoria: "Trabalho",
      },
    },
  };
  assert.equal(buscar(comSigla, "clt art 5")[0].numero, "5");
  assert.equal(buscar(comSigla, "trabalho art 6")[0].numero, "6");
  assert.equal(buscar(comSigla, "cdc art 5").length, 0);
});

test("consulta vazia não retorna nada", () => {
  assert.deepEqual(buscar(dados, "  "), []);
});

test("fatiarDestaque marca o termo com acento", () => {
  const partes = fatiarDestaque("direito à educação", ["educacao"]);
  assert.deepEqual(partes.filter((p) => p.destaque).map((p) => p.texto), ["educação"]);
});
