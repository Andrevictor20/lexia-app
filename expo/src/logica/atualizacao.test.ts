// Testes da atualização automática (0.2.1): diff, hash e aplicação
// atômica. Dados de exemplo marcados — não são texto de lei.
import { test } from "node:test";
import assert from "node:assert/strict";
import { aplicarAtualizacao, diffLei, leisParaBaixar, validarLei } from "./atualizacao.ts";
import { hashConjunto, hashTexto, sha256Hex } from "./sha256.ts";

function lei(id: string, textos: string[]) {
  const artigos = textos.map((texto, i) => ({
    numero: String(i + 1),
    rotulo: `Art. ${i + 1}º`,
    capitulo: "Cap. I",
    texto,
    hash: hashTexto(texto),
  }));
  return {
    id, titulo: `Lei ${id}`, apelido: id.toUpperCase(), sigla: id.toUpperCase(),
    fonte_url: "https://www.planalto.gov.br/exemplo", conferido_em: "2027-01-01",
    artigos,
  };
}
function item(l: ReturnType<typeof lei>) {
  return {
    id: l.id, titulo: l.titulo, apelido: l.apelido, sigla: l.sigla,
    fonte_url: l.fonte_url, conferido_em: l.conferido_em,
    artigos: l.artigos.length, hash: hashConjunto(l.artigos),
    arquivo: `leis/${l.id}.json`,
  };
}
function pacote(leis: ReturnType<typeof lei>[], versao = "2027.01.01-1") {
  return {
    manifest: { versao, gerado_em: "", fonte: "Planalto (planalto.gov.br)", leis: leis.map(item) },
    leis: Object.fromEntries(leis.map((l) => [l.id, l])),
  };
}

test("sha256 bate com vetor conhecido e com o pipeline", () => {
  assert.equal(
    sha256Hex("abc"),
    "ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad",
  );
  assert.equal(
    sha256Hex(""),
    "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855",
  );
  // Acentos e quebra de linha, como o hash_texto do pipeline.
  assert.match(hashTexto("Constituição\n  saúde   pública"), /^[0-9a-f]{64}$/);
  assert.equal(hashTexto("a  b\n\nc"), hashTexto("a b\nc"));
});

test("leisParaBaixar só traz hash mudado ou lei nova", () => {
  const atual = pacote([lei("cdc", ["um"]), lei("clt", ["dois"])]);
  const remoto = pacote([lei("cdc", ["um"]), lei("clt", ["dois novo"]), lei("eca", ["três"])], "v2");
  assert.deepEqual(leisParaBaixar(atual.manifest, remoto.manifest).map((l) => l.id), ["clt", "eca"]);
});

test("validarLei pega texto adulterado e contagem errada", () => {
  const l = lei("cdc", ["texto de exemplo"]);
  assert.equal(validarLei(l as never, item(l) as never), null);
  const adulterada = { ...l, artigos: [{ ...l.artigos[0], texto: "outro texto" }] };
  assert.match(validarLei(adulterada as never, item(l) as never)!, /hash/);
});

test("diffLei: alterado, incluído e removido com antes/depois", () => {
  const antes = lei("cdc", ["um", "dois", "três"]);
  const depois = lei("cdc", ["um", "dois novo"]);
  depois.artigos.push({
    numero: "4", rotulo: "Art. 4º", capitulo: "Cap. I",
    texto: "quatro", hash: hashTexto("quatro"),
  });
  const m = diffLei(antes as never, depois as never);
  assert.deepEqual(m.map((x) => x.tipo), ["alterado", "incluido", "removido"]);
  assert.equal(m[0].antes?.texto, "dois");
  assert.equal(m[0].depois?.texto, "dois novo");
  assert.equal(m[2].antes?.texto, "três");
  assert.equal(m[2].depois, null);
});

test("aplicarAtualizacao troca só o que mudou e registra o diff", () => {
  const atual = pacote([lei("cdc", ["um"]), lei("clt", ["dois"])]);
  const cltNova = lei("clt", ["dois alterado"]);
  const remoto = pacote([lei("cdc", ["um"]), cltNova], "2027.01.02-1");
  const { pacote: novo, registro } = aplicarAtualizacao(
    atual as never, remoto.manifest as never, { clt: cltNova as never }, 123,
  );
  assert.equal(novo.manifest.versao, "2027.01.02-1");
  assert.equal(novo.leis.clt.artigos[0].texto, "dois alterado");
  assert.equal(novo.leis.cdc.artigos[0].texto, "um");
  assert.equal(registro.mudancas.length, 1);
  assert.equal(registro.mudancas[0].antes?.texto, "dois");
  assert.equal(registro.aplicadoEm, 123);
});

test("aplicação é atômica: hash ruim não muda nada", () => {
  const atual = pacote([lei("clt", ["dois"])]);
  const cltNova = lei("clt", ["dois alterado"]);
  const remoto = pacote([cltNova], "v2");
  const adulterada = {
    ...cltNova,
    artigos: [{ ...cltNova.artigos[0], texto: "texto trocado no caminho" }],
  };
  assert.throws(
    () => aplicarAtualizacao(atual as never, remoto.manifest as never, { clt: adulterada as never }),
    /hash/,
  );
  assert.equal(atual.leis.clt.artigos[0].texto, "dois");
  assert.equal(atual.manifest.versao, "2027.01.01-1");
});
