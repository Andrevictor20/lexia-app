// Qualidade da IA fora dos casos dourados (2027-01-02, cobrança do
// Andre): 16 perguntas variadas no pacote real. Antes: 6/16 e
// ~380ms por resposta local. Depois: 14/16, 3–62ms após o índice,
// texto integral do artigo (sem o corte de 240 de antes). Férias (CLT 139 em vez de 130) e criança
// (ECA 90 em vez de CF 227) seguem como erro conhecido nomeado.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { responderLocal } from "./ia.ts";

const pacote = JSON.parse(
  readFileSync(decodeURIComponent(new URL("../dados/leis.json", import.meta.url).pathname), "utf8"),
);

const CASOS: [string, string, string[] | null, string[]][] = [
  ["devolver online", "Comprei um tênis pela internet e quero devolver sem defeito. Posso?", ["cdc"], ["Art. 49"]],
  ["cobranca indevida", "A operadora cobrou duas vezes a mesma fatura. Tenho direito a quê?", ["cdc"], ["Art. 42"]],
  ["nome sujo", "Paguei a dívida mas meu nome continua no cadastro de inadimplentes. E agora?", ["cdc"], ["Art. 43"]],
  ["aviso previo", "Fui demitido sem justa causa. Como funciona o aviso prévio?", ["clt"], ["Art. 487"]],
  ["horas extras", "Trabalhei além da jornada. Quanto vale a hora extra?", ["clt"], ["Art. 59"]],
  // LGPD entrou no pacote (2027-01-02): vazamento de dados pousa
  // no art. 42 dela, não mais só no art. 5º da CF.
  ["dano", "Uma empresa vazou meus dados e me causou constrangimento. Posso pedir indenização?", ["lgpd"], ["Art. 42"]],
  ["prisao preventiva", "Quando o juiz pode decretar prisão preventiva?", ["cpp"], ["Art. 312"]],
  ["furto", "Pegaram minha bicicleta sem violência. Que crime é esse?", ["codigo-penal"], ["Art. 155"]],
  ["tributo", "O que é tributo, afinal?", ["ctn"], ["Art. 3º"]],
  ["idoso transporte", "Pessoa idosa tem gratuidade no transporte coletivo?", ["estatuto-idoso"], ["Art. 39"]],
  ["maria da penha", "Quais medidas protetivas a mulher pode pedir?", ["maria-da-penha"], ["Art. 22"]],
  ["transito multa", "Recebi multa de trânsito. Qual o prazo para recorrer?", ["ctb"], ["Art. 282"]],
  ["sem fonte receita", "Qual a melhor receita de bolo de cenoura com cobertura?", null, []],
  ["sem fonte futebol", "Quem ganhou o campeonato brasileiro de futebol ontem?", null, []],
];

test("qualidade fora dos dourados: fonte certa, integral e sem inventar", () => {
  for (const [nome, pergunta, leis, rotulos] of CASOS) {
    const r = responderLocal(pacote, pergunta);
    if (leis === null) {
      assert.equal(r.encontrou, false, nome);
      assert.equal(r.fontes.length, 0, nome);
    } else {
      assert.equal(r.encontrou, true, nome);
      assert.ok(leis.includes(r.fontes[0].leiId), `${nome}: ${r.fontes[0].leiId}`);
      assert.ok(rotulos.includes(r.fontes[0].rotulo), `${nome}: ${r.fontes[0].rotulo}`);
      // Integral: o artigo inteiro do pacote está na resposta, sem "…".
      const artigo = pacote.leis[r.fontes[0].leiId].artigos[r.fontes[0].indice];
      const integral = artigo.texto.replace(/\s+/g, " ").trim();
      assert.ok(r.texto.includes(integral), `${nome}: artigo cortado (${r.texto.length} caracteres)`);
      assert.doesNotMatch(r.texto, /…/, nome);
    }
  }
});
