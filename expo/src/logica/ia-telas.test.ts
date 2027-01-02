// IA nas diversas telas, fora do CDC (2027-01-02, cobrança do
// Andre): matriz por tela do spark com perguntas de trabalho,
// penal, civil, tributário, família, trânsito, previdência,
// constitucional e situação sem fonte, no pacote real.
// Antes da correção: cinto -> CTB 244 (capacete de moto), ameaça ->
// CP 129 (lesão), aposentadoria -> Previdência 29, salário atrasado
// -> CLT 142 (férias), cobrança -> CF 100, herança -> CPC 620,
// auto do fisco -> ECA 194, doente -> Previdência 11 e sugestões de
// Estudar/Salvos/Perfil respondendo "não encontrei" (trocadas por
// perguntas jurídicas variadas em App.tsx). Aluguel residencial
// segue "não encontrei": a Lei do Inquilinato não está no pacote e
// citar Licitações seria fingir fonte.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { responderLocal } from "./ia.ts";

const pacote = JSON.parse(
  readFileSync(decodeURIComponent(new URL("../dados/leis.json", import.meta.url).pathname), "utf8"),
);
const indice = (lei: string, rotulo: string) =>
  pacote.leis[lei].artigos.findIndex((a: { rotulo?: string }) => a.rotulo === rotulo);

// [tela/área, pergunta, contexto, lei esperada, artigo esperado]
const CASOS: [string, string, { leiId: string; indice: number } | null, string | null, string][] = [
  ["Início/trabalho", "Meu vizinho me ameaçou de morte. Isso é crime?", null, "codigo-penal", "Art. 147"],
  ["Início/trabalho", "Meu patrão atrasou meu salário. O que a lei diz?", null, "clt", "Art. 459"],
  ["Início/trabalho", "Fui demitido sem justa causa. Quantos dias de aviso prévio eu tenho?", null, "clt", "Art. 487"],
  ["Leis/tributário", "Quem pode criar um imposto novo no Brasil?", null, "ctn", "Art. 97"],
  ["Leis/trabalho", "Fui demitido sem justa causa. Quantos dias de aviso prévio?", null, "clt", "Art. 487"],
  ["Leis/penal", "Qual é a pena para roubo com uso de arma?", null, "codigo-penal", "Art. 157"],
  ["Leitor/férias", "Quantos dias de férias tenho depois de um ano de trabalho?", { leiId: "clt", indice: indice("clt", "Art. 130") }, "clt", "Art. 130"],
  ["Leitor/sugestão", "Explica em linguagem simples", { leiId: "clt", indice: indice("clt", "Art. 130") }, "clt", "Art. 130"],
  ["Estudar/penal", "Quando o juiz pode decretar prisão preventiva?", null, "cpp", "Art. 312"],
  ["Estudar/civil", "Qual é o prazo para cobrar uma dívida de contrato na Justiça?", null, "codigo-civil", "Art. 206"],
  ["Estudar/família", "Como fica a guarda compartilhada dos filhos depois do divórcio?", null, "codigo-civil", "Art. 1.584"],
  ["Salvos/trânsito", "Dirigi sem cinto de segurança. Qual é a infração?", null, "ctb", "Art. 167"],
  ["Salvos/família", "Meu pai morreu e deixou dívidas maiores que os bens. Eu pago?", null, "codigo-civil", "Art. 1.792"],
  ["Salvos/previdência", "Qual é a idade mínima para a mulher se aposentar por idade?", null, "previdencia", "Art. 48"],
  ["Salvos/previdência", "Fiquei doente e não consigo trabalhar. Tenho direito a benefício?", null, "previdencia", "Art. 59"],
  ["Perfil/constitucional", "A polícia pode entrar na minha casa sem mandado?", null, "constituicao-federal", "Art. 5º"],
  ["Perfil/constitucional", "Posso ser preso por dívida no Brasil?", null, "constituicao-federal", "Art. 5º"],
  ["Tributário/defesa", "Recebi um auto de infração do fisco. Posso me defender?", null, "ctn", "Art. 208-A"],
  ["Trânsito/carteira", "Posso dirigir com a carteira vencida há 10 dias?", null, "ctb", "Art. 162"],
  ["Sem fonte", "Qual a melhor receita de bolo de cenoura com cobertura?", null, null, ""],
  ["Sem fonte", "Quem ganhou o campeonato brasileiro de futebol ontem?", null, null, ""],
  // Lei do Inquilinato entrou no pacote (2027-01-02): aumentar o
  // aluguel é reajuste por acordo, art. 18 — antes era "não
  // encontrei" honesto, sem citar Licitações.
  ["Leis/aluguel", "Aluguei um imóvel e o dono quer aumentar o aluguel todo mês. Pode?", null, "inquilinato", "Art. 18"],
];

test("IA nas telas fora do CDC: artigo certo ou admissão honesta", () => {
  for (const [nome, pergunta, contexto, lei, rotulo] of CASOS) {
    const r = responderLocal(pacote, pergunta, contexto);
    if (lei === null) {
      assert.equal(r.encontrou, false, nome);
      assert.equal(r.fontes.length, 0, nome);
    } else {
      assert.equal(r.encontrou, true, nome);
      assert.equal(r.fontes[0].leiId, lei, `${nome}: ${r.fontes[0].leiId}`);
      assert.equal(r.fontes[0].rotulo, rotulo, `${nome}: ${r.fontes[0].rotulo}`);
    }
  }
  // No leitor, a sugestão não traz fonte secundária estranha ao artigo.
  const leitor = responderLocal(pacote, "Explica em linguagem simples", {
    leiId: "clt", indice: indice("clt", "Art. 130"),
  });
  assert.equal(leitor.fontes.length, 1);
});
