// Contexto por tela do spark (2027-01-02, esclarecimento do
// Andre: variar a IA entre telas era para ver se ela pega o
// contexto da tela onde está). Matriz permanente tela × pergunta
// ambígua × contexto usado, no pacote real: a mesma pergunta
// ("explica isso", "e o prazo?", "o que reviso?") tem de responder
// pelo referente da tela, mostrar o rótulo do contexto usado e
// admitir a ausência quando a tela não tem o dado — sem inventar
// artigo, prazo, ponto fraco ou progresso. Pergunta explícita não
// é sequestrada pelo contexto.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { responder, responderLocal, sanitizarContextoEnvio } from "./ia.ts";
import {
  contextoEstudar, contextoInicio, contextoLeis, contextoLeitor,
  contextoPerfil, contextoSalvos, ehPerguntaAmbigua,
} from "./contexto-tela.ts";

const pacote = JSON.parse(
  readFileSync(decodeURIComponent(new URL("../dados/leis.json", import.meta.url).pathname), "utf8"),
);
const indice = (lei: string, rotulo: string) =>
  pacote.leis[lei].artigos.findIndex((a: { rotulo?: string }) => a.rotulo === rotulo);
const leisDaArea = (area: string) =>
  Object.values(pacote.leis)
    .filter((l: any) => area === "Todas" || l.categoria === area)
    .map((l: any) => ({ id: l.id, apelido: l.apelido }));

test("pergunta ambígua é detectada sem sequestrar pergunta com conteúdo", () => {
  for (const p of [
    "Explica isso", "e o prazo?", "O que reviso?", "Isso cai em prova?",
    "Onde isso se aplica?", "Me dá um exemplo", "Resume pra mim",
    "O que tem nesta área?", "Explica em linguagem simples", "E agora?",
  ]) assert.equal(ehPerguntaAmbigua(p), true, p);
  for (const p of [
    "Qual é o prazo para cobrar uma dívida de contrato?",
    "Explica a cobrança indevida",
    "Quem pode criar um imposto novo no Brasil?",
    "Fui demitido sem justa causa. Quantos dias de aviso prévio?",
    "Dirigi sem cinto de segurança. Qual é a infração?",
  ]) assert.equal(ehPerguntaAmbigua(p), false, p);
});

test("Leitor: ambígua usa o artigo aberto e mostra o contexto", () => {
  const ctx = contextoLeitor({
    leiId: "cdc", indice: indice("cdc", "Art. 49"), apelido: "CDC", rotuloArtigo: "Art. 49",
  });
  const r = responderLocal(pacote, "Explica isso", ctx);
  assert.equal(r.fontes[0].leiId, "cdc");
  assert.equal(r.fontes[0].rotulo, "Art. 49");
  assert.match(r.texto, /7 dias/);
  assert.equal(r.contextoUsado, "Leitor · CDC · Art. 49");

  const prazo = responderLocal(pacote, "E o prazo?", ctx);
  assert.equal(prazo.fontes[0].rotulo, "Art. 49");
  assert.equal(prazo.contextoUsado, "Leitor · CDC · Art. 49");

  // Artigo sem prazo: admite, sem inventar prazo para ele.
  const ferias = contextoLeitor({
    leiId: "clt", indice: indice("clt", "Art. 130"), apelido: "CLT", rotuloArtigo: "Art. 130",
  });
  const semPrazo = responderLocal(pacote, "E o prazo?", ferias);
  assert.equal(semPrazo.fontes[0].leiId, "clt");
  assert.match(semPrazo.texto, /não aparece prazo/);
});

test("Leis: ambígua usa a área selecionada (mesma pergunta, outra área, outra resposta)", () => {
  const trabalho = contextoLeis({ area: "Trabalho", leisDaArea: leisDaArea("Trabalho") });
  const explica = responderLocal(pacote, "Explica isso", trabalho);
  assert.match(explica.texto, /área Trabalho/);
  assert.match(explica.texto, /Consolidação das Leis do Trabalho/);
  assert.equal(explica.contextoUsado, "Leis · área Trabalho");

  const prazoTrabalho = responderLocal(pacote, "E o prazo?", trabalho);
  assert.equal(prazoTrabalho.fontes[0].leiId, "clt");
  assert.match(prazoTrabalho.texto, /prazo/i);
  assert.equal(prazoTrabalho.contextoUsado, "Leis · área Trabalho");

  const penal = contextoLeis({ area: "Penal", leisDaArea: leisDaArea("Penal") });
  const prazoPenal = responderLocal(pacote, "E o prazo?", penal);
  assert.notEqual(prazoPenal.fontes[0].leiId, "clt");
  assert.equal(pacote.leis[prazoPenal.fontes[0].leiId].categoria, "Penal");
  assert.equal(prazoPenal.contextoUsado, "Leis · área Penal");

  // Área sem lei no pacote: admite, não cita lei de outra área.
  const vazia = contextoLeis({ area: "Previdenciário", leisDaArea: [] });
  const r = responderLocal(pacote, "Explica isso", vazia);
  assert.equal(r.encontrou, false);
  assert.equal(r.fontes.length, 0);
  assert.match(r.texto, /ainda não entrou no pacote/);
  assert.equal(r.contextoUsado, "Leis · área Previdenciário");
});

test("Estudar: ambígua usa objetivo e assunto marcado, sem inventar ponto fraco", () => {
  const ctx = contextoEstudar({
    objetivoRotulo: "OAB · 1ª fase",
    assuntosRotulos: ["Direito Penal", "Direito Civil"],
    assuntosIds: ["penal", "civil"],
  });
  const reviso = responderLocal(pacote, "O que reviso?", ctx);
  assert.match(reviso.texto, /OAB · 1ª fase/);
  assert.match(reviso.texto, /Direito Penal, Direito Civil/);
  assert.match(reviso.texto, /não afirmo qual é seu ponto fraco/);
  assert.equal(reviso.contextoUsado, "Estudar · OAB · 1ª fase · Direito Penal, Direito Civil");

  const prazo = responderLocal(pacote, "E o prazo?", ctx);
  assert.ok(["Penal", "Civil"].includes(pacote.leis[prazo.fontes[0].leiId].categoria));
  assert.match(prazo.contextoUsado ?? "", /^Estudar · OAB/);

  const semAssunto = contextoEstudar({ objetivoRotulo: "Concurso", assuntosRotulos: [] });
  const r = responderLocal(pacote, "O que reviso?", semAssunto);
  assert.equal(r.encontrou, false);
  assert.match(r.texto, /nenhum assunto está marcado/);
  assert.equal(r.contextoUsado, "Estudar · Concurso · nenhum assunto marcado");
});

test("Salvos: ambígua usa os itens salvos; vazio ou sem prazo admite", () => {
  const ctx = contextoSalvos([
    { leiId: "cdc", indice: indice("cdc", "Art. 49") },
    { leiId: "clt", indice: indice("clt", "Art. 130") },
  ]);
  const reviso = responderLocal(pacote, "O que reviso?", ctx);
  assert.deepEqual(reviso.fontes.map((f) => f.rotulo), ["Art. 49", "Art. 130"]);
  assert.equal(reviso.contextoUsado, "Salvos · 2 artigos guardados");

  // Prazo só dentro dos salvos: CDC 49 tem, CLT 130 não vira fonte.
  const prazo = responderLocal(pacote, "E o prazo?", ctx);
  assert.equal(prazo.fontes[0].leiId, "cdc");
  assert.equal(prazo.fontes[0].rotulo, "Art. 49");

  const vazio = responderLocal(pacote, "Explica isso", contextoSalvos([]));
  assert.equal(vazio.encontrou, false);
  assert.match(vazio.texto, /ainda não salvou nenhum artigo/);
  assert.equal(vazio.contextoUsado, "Salvos · nenhum artigo guardado");

  const semPrazo = responderLocal(pacote, "E o prazo?",
    contextoSalvos([{ leiId: "clt", indice: indice("clt", "Art. 130") }]));
  assert.equal(semPrazo.encontrou, false);
  assert.match(semPrazo.texto, /Nenhum dos seus 1 artigos salvos menciona prazo/);
});

test("Perfil: ambígua usa conta e progresso reais da tela", () => {
  const ctx = contextoPerfil({
    contaLogada: true, salvos: 2, lidos: 5, revisoesPendentes: 3,
  });
  const r = responderLocal(pacote, "O que reviso?", ctx);
  assert.match(r.texto, /conta está ligada/);
  assert.match(r.texto, /3 revisões pendentes/);
  assert.match(r.texto, /2 artigos salvos e 5 lidos/);
  assert.equal(r.fontes.length, 0);
  assert.match(r.contextoUsado ?? "", /^Perfil · conta ligada · 2 salvos · 3 revisões/);

  const zerado = responderLocal(pacote, "Explica isso", contextoPerfil({
    contaLogada: false, salvos: 0, lidos: 0, revisoesPendentes: 0,
  }));
  assert.match(zerado.texto, /conta não está ligada/);
  assert.match(zerado.texto, /0 artigos salvos, 0 lidos/);
});

test("Início: ambígua usa a situação digitada; sem situação admite", () => {
  const ctx = contextoInicio("comprei online e quero devolver");
  const prazo = responderLocal(pacote, "E o prazo?", ctx);
  assert.equal(prazo.fontes[0].leiId, "cdc");
  assert.equal(prazo.fontes[0].rotulo, "Art. 49");
  assert.match(prazo.contextoUsado ?? "", /situação digitada: “comprei online/);

  const outra = responderLocal(pacote, "Explica isso",
    contextoInicio("fui demitido sem justa causa, quantos dias de aviso previo"));
  assert.equal(outra.fontes[0].leiId, "clt");

  const vazia = responderLocal(pacote, "Explica isso", contextoInicio(""));
  assert.equal(vazia.encontrou, false);
  assert.equal(vazia.fontes.length, 0);
  assert.match(vazia.texto, /ainda não digitou uma situação/);
  assert.equal(vazia.contextoUsado, "Início · nenhuma situação digitada");
});

test("pergunta explícita não é sequestrada pelo contexto da tela", () => {
  const trabalho = contextoLeis({ area: "Trabalho", leisDaArea: leisDaArea("Trabalho") });
  const imposto = responderLocal(pacote, "Quem pode criar um imposto novo no Brasil?", trabalho);
  assert.equal(imposto.fontes[0].leiId, "ctn");
  // Fonte fora do escopo: sem rótulo de contexto fingindo uso.
  assert.equal(imposto.contextoUsado, undefined);

  const estudar = contextoEstudar({
    objetivoRotulo: "OAB · 1ª fase", assuntosRotulos: ["Direito Penal"], assuntosIds: ["penal"],
  });
  const devolucao = responderLocal(
    pacote, "Comprei online, posso devolver em quantos dias?", estudar);
  assert.equal(devolucao.fontes[0].leiId, "cdc");
  assert.equal(devolucao.contextoUsado, undefined);
});

test("externa: ambígua vai expandida com o referente e o rótulo volta na resposta", async () => {
  const ctx = contextoLeitor({
    leiId: "cdc", indice: indice("cdc", "Art. 49"), apelido: "CDC", rotuloArtigo: "Art. 49",
  });
  let corpo: any = null;
  const buscar = async (_url: string, init: any) => {
    corpo = JSON.parse(init.body);
    return {
      ok: true, status: 200,
      json: async () => ({ resposta: "Você pode desistir em 7 dias [CDC · Art. 49]." }),
    };
  };
  const r = await responder(pacote, "Explica isso", ctx, "https://exemplo.invalid/ia", {
    token: "token-teste", buscar: buscar as never,
  });
  assert.equal(r.modo, "externa");
  assert.equal(r.contextoUsado, "Leitor · CDC · Art. 49");
  assert.match(corpo.pergunta, /Contexto da tela: Leitor · CDC · Art\. 49\. Pergunta: Explica isso/);
  assert.equal(corpo.contexto.tela, "leitor");
  assert.equal(corpo.fontes[0].leiId, "cdc");
});

test("contexto enviado é sanitizado: situação com e-mail não sai do aparelho", () => {
  const ctx = contextoInicio("meu e-mail é pessoa@exemplo.com e comprei online");
  const envio = JSON.stringify(sanitizarContextoEnvio(ctx));
  assert.doesNotMatch(envio, /pessoa@exemplo\.com/);
  assert.doesNotMatch(envio, /situacao/);
});
