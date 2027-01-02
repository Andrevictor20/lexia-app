// Regressão do motion premium (0.1.4): springs nomeados, reduced-motion
// e a Folha reagindo ao fechamento externo do pai (defeito pego pelo
// verificador independente em 2027-01-01).
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const fonte = readFileSync("src/componentes/motion.tsx", "utf8");

test("springs nomeados da d3-motion-replica existem", () => {
  for (const nome of ["press", "snappy", "suave", "gesto", "pop"]) {
    assert.match(fonte, new RegExp(`${nome}: \\{ stiffness:`));
  }
});

test("reduced-motion e driver nativo em tudo", () => {
  assert.match(fonte, /isReduceMotionEnabled/);
  assert.match(fonte, /reduceMotionChanged/);
  assert.ok(!/useNativeDriver: false/.test(fonte));
});

test("folha fecha quando o pai fecha por fora", () => {
  assert.match(fonte, /else if \(montada && !fechando\.current\)/);
});

test("sem blur pesado nem elevation em translúcido", () => {
  assert.ok(!/BlurView/.test(fonte));
  assert.ok(!/elevation: [1-9]/.test(fonte));
});

// Vida nomeável 0.7.0 (P17 specimen, P16 teto/frequente não anima):
// cada tela tem mecanismo próprio, não fade+slide igual em tudo.
test("specimens nomeados da 0.7.0 existem e respeitam reduced-motion", () => {
  for (const nome of [
    "useEsticaLiquida", "AcendeAoMudar", "DeslizaAoTrocar",
    "PensandoIA", "TremeFirme", "VarianteEntrada",
  ]) {
    assert.match(fonte, new RegExp(nome));
  }
  for (const variante of ["sobe", "lado", "escala", "revela"]) {
    assert.match(fonte, new RegExp(`"${variante}"`));
  }
  assert.match(fonte, /LiquidTabs/);
  assert.match(fonte, /affectUI/);
});

test("vida por tela: variante própria em cada superfície", () => {
  const telas: Record<string, string> = {
    Login: readFileSync("src/telas/Login.tsx", "utf8"),
    Inicio: readFileSync("src/telas/Inicio.tsx", "utf8"),
    Leis: readFileSync("src/telas/Leis.tsx", "utf8"),
    Leitor: readFileSync("src/telas/Leitor.tsx", "utf8"),
    Estudar: readFileSync("src/telas/Estudar.tsx", "utf8"),
    Salvos: readFileSync("src/telas/Salvos.tsx", "utf8"),
    Perfil: readFileSync("src/telas/Perfil.tsx", "utf8"),
    Plano: readFileSync("src/telas/Plano.tsx", "utf8"),
    Spark: readFileSync("src/componentes/Spark.tsx", "utf8"),
  };
  for (const [nome, codigo] of Object.entries(telas)) {
    assert.match(codigo, /variante="(lado|escala|revela)"/, nome);
    assert.match(codigo, /Toque/, nome); // press imediato no touch down
  }
  assert.match(telas.Spark, /PensandoIA/);
  assert.match(telas.Spark, /AcendeAoMudar/); // fonte acende
  assert.match(telas.Estudar, /TremeFirme/); // erro firme
  assert.match(telas.Plano, /DeslizaAoTrocar/); // preço viaja
  // Card vivo do login (0.7.1): cenas girando com prova do produto,
  // progresso segmentado tocável e números reais contando na cena 3.
  const card = readFileSync("src/componentes/CardVivoLogin.tsx", "utf8");
  assert.match(telas.Login, /CardVivoLogin/);
  assert.match(card, /NumeroContando/);
  assert.match(card, /PanResponder/); // arrasto interrompe (P1)
  assert.match(card, /tocarSegmento/);
  assert.match(card, /useMovimentoReduzido/);
  // Abertura criativa (0.7.1): §, nome, marca-texto, ponto dourado,
  // pulável ao toque e saída com continuidade espacial.
  const abertura = readFileSync("src/componentes/Abertura.tsx", "utf8");
  assert.match(abertura, /§/);
  assert.match(abertura, /marcaFaixa/);
  assert.match(abertura, /ponto/);
  assert.match(abertura, /aoTocar/);
  // G oficial do Google (0.7.1): geometria/cores oficiais, sem a
  // letra azul digitada em círculo de antes.
  const conta = readFileSync("src/telas/ContaClerk.tsx", "utf8");
  const googleG = readFileSync("src/componentes/GoogleG.tsx", "utf8");
  assert.match(conta, /<GoogleG/);
  assert.ok(!/googleG:/.test(conta));
  for (const cor of ["#EA4335", "#4285F4", "#FBBC05", "#34A853"]) {
    assert.match(googleG, new RegExp(cor));
  }
  // Abas montadas (0.7.1): trocar de aba não remonta tela (causa da
  // sensação de reinício) — as 4 ficam vivas, Entrada só na estreia.
  const app = readFileSync("App.tsx", "utf8");
  assert.equal((app.match(/<AbaMontada/g) || []).length, 4);
  assert.ok(!/aba === "inicio" \?/.test(app));
  // Login obrigatório: nenhuma porta sem conta nas telas.
  assert.ok(!/Continuar sem conta/.test(telas.Login));
  // Caixa Google/e-mail imediata (2027-01-01, medido 10,9s antes):
  // na entrada ela renderiza conectando, sem esperar isLoaded;
  // fonte não segura o primeiro quadro; espera de sessão é 1,2s.
  assert.match(conta, /conectando && !entrada/);
  assert.match(conta, /Conectando conta segura/);
  assert.ok(!/const podeRenderizar/.test(app));
  assert.match(app, /setEsperaSessaoEsgotada\(true\), 1200/);
  assert.match(app, /telaEntrada !== "app"/);
});

// Entrada pós-login só visual (Andre, 2027-01-02): sem texto de
// boas-vindas, sem nome — selo §, marca-texto e ponto dourado com
// continuidade para o Início, reduced-motion respeitado.
test("entrada pós-login é só visual, sem texto", () => {
  const entrada = readFileSync("src/componentes/EntradaPosLogin.tsx", "utf8");
  assert.ok(!/Você entrou|Pronto,|primeiroNome/.test(entrada));
  assert.match(entrada, /§/);
  assert.match(entrada, /faixa/);
  assert.match(entrada, /ponto/);
  assert.match(entrada, /useMovimentoReduzido/);
  assert.match(entrada, /aguardando/); // retorno do Google segura aqui
  const app = readFileSync("App.tsx", "utf8");
  assert.ok(!/primeiroNome/.test(app));
  // Abertura não pisca no retorno do Google: só monta sem login em andamento.
  assert.match(app, /loginEmAndamento === false/);
  assert.match(app, /retornoGoogle/);
});

// Micro-interações de polimento (2027-01-02, pedido do Andre):
// toque/sucesso/erro/progresso/aba/salvar/questão/fonte do spark com
// spring real interrompível, pop contido e reduced-motion — sem
// atrasar o uso de quem é leigo (teto P16).
test("micro-interações: toque preserva estado e pop é contido", () => {
  // Press não apaga opacidade/transform de base (enviar vazio do
  // spark parecia ativo) e para a animação anterior ao inverter.
  assert.match(fonte, /opacidadeBase/);
  assert.match(fonte, /animRef\.current\?\.stop\(\)/);
  assert.match(fonte, /intensidade = 1\.08/); // pop contido, não 1,12
  assert.ok(!/animarMola\(escala, 1\.12/.test(fonte));
  // Sucesso nomeado + erro contido decaindo.
  assert.match(fonte, /export function CheckPop/);
  assert.match(fonte, /\[-4, 3, -1\.5, 0\]/);
  // Desliza/aba retomam da posição atual, sem salto fixo.
  assert.match(fonte, /Math\.min\(atual\.current, 0\.45\)/);
  const app = readFileSync("App.tsx", "utf8");
  assert.match(app, /Math\.min\(atual\.current, 0\.45\)/);
  assert.ok(!/progresso\.setValue\(0\)/.test(app.split("function AbaMontada")[1]));
});

test("micro-interações por tela: questão, salvar, fonte, progresso", () => {
  const estudar = readFileSync("src/telas/Estudar.tsx", "utf8");
  assert.match(estudar, /<CheckPop/); // certa/conquista/discursiva
  assert.match(estudar, /respostas\[i\]\.acertou \? cores\.verde : cores\.ambar/);
  const leitor = readFileSync("src/telas/Leitor.tsx", "utf8");
  assert.match(leitor, /Salvar: pop contido/);
  assert.match(leitor, /chave=\{salvo \? "salvo" : "salvar"\}/);
  const spark = readFileSync("src/componentes/Spark.tsx", "utf8");
  // Fonte acende sem atrasar: 180ms, reduced-motion abre na hora.
  assert.match(spark, /reduzido \? 0 : 180/);
  assert.ok(!/}, 380\)/.test(spark));
  assert.match(spark, /disabled=\{!pergunta\.trim\(\)\}/);
  const salvos = readFileSync("src/telas/Salvos.tsx", "utf8");
  assert.match(salvos, /LinhaRemovivel/); // remover sai deslizando
  const otp = readFileSync("src/componentes/OtpCodigo.tsx", "utf8");
  assert.match(otp, /\[-4, 3, -1\.5, 0\]/); // shake contido igual à casa
  assert.match(otp, /<CheckPop/);
  const comuns = readFileSync("src/componentes/comuns.tsx", "utf8");
  assert.match(comuns, /Reduced-motion: só fade curto/);
});
