// Evals golden da IA (etapa 11, boas práticas do Vito): casos em
// português que travam intenção/esforço, fastpath sem chamada
// externa, orçamento com teto duro, cooldown, verificador além da
// citação, política de escrita e telemetria sem dado pessoal.
// Nenhum provedor real é chamado: fetch falso conta as chamadas.
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import {
  classificarErroIA,
  classificarPergunta,
  minimizarPergunta,
  montarFontesEnvio,
  orcamentoPara,
  podeExecutarEscritaIA,
  provedorEmCooldownIA,
  redigirSegredos,
  reiniciarCooldownIA,
  responder,
  responderLocal,
  sanitizarTelemetria,
  verificarRespostaExterna,
  COOLDOWN_PROVEDOR_MS,
  TETO_DURO_IA,
  type TelemetriaIA,
} from "./ia.ts";

const dados = {
  manifest: { versao: "teste", gerado_em: "", fonte: "teste", leis: [] },
  leis: {
    cdc: {
      id: "cdc", titulo: "Código de Defesa do Consumidor", apelido: "CDC",
      sigla: "CDC", categoria: "Consumidor", fonte_url: "", conferido_em: "",
      artigos: [
        { numero: "42", rotulo: "Art. 42", capitulo: "Cobrança", texto: "Na cobrança de débitos, o consumidor inadimplente não será exposto a ridículo. O consumidor cobrado em quantia indevida tem direito à repetição do indébito, por valor igual ao dobro do que pagou em excesso.", hash: "" },
        { numero: "49", rotulo: "Art. 49", capitulo: "Proteção Contratual", texto: "O consumidor pode desistir do contrato, no prazo de 7 dias a contar de sua assinatura ou do ato de recebimento do produto ou serviço, sempre que a contratação ocorrer fora do estabelecimento comercial, especialmente por telefone ou a domicílio.", hash: "" },
        { numero: "43", rotulo: "Art. 43", capitulo: "Banco de Dados", texto: "O consumidor terá acesso às informações existentes em cadastros de inadimplentes sobre ele. Pagada a dívida, o nome deve sair do cadastro de inadimplentes, e o consumidor pode exigir excluir o nome do cadastro quando a informação for incorreta.", hash: "" },
      ],
    },
    lpi: {
      id: "lpi", titulo: "Lei de Propriedade Industrial", apelido: "Lei de Propriedade Industrial",
      sigla: "LPI", categoria: "Propriedade Industrial", fonte_url: "", conferido_em: "",
      artigos: [
        { numero: "129", rotulo: "Art. 129", capitulo: "Registro de Marca", texto: "A marca de produto registrada garante ao titular o uso exclusivo. Se a marca de produto foi copiada por terceiro, o titular pode processar quem copiou a marca e pedir a reparação do prejuízo.", hash: "" },
      ],
    },
    inquilinato: {
      id: "inquilinato", titulo: "Lei do Inquilinato", apelido: "Lei do Inquilinato",
      sigla: "Lei 8.245", categoria: "Locação", fonte_url: "", conferido_em: "",
      artigos: [
        { numero: "22", rotulo: "Art. 22", capitulo: "Locação", texto: "No contrato de aluguel, a locação exige forma clara: o que a lei exige é a identificação das partes, o valor do aluguel e o prazo da locação no contrato.", hash: "" },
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

const ENDPOINT = "https://exemplo.supabase.co/functions/v1/ia";

// Fetch falso que conta chamadas e guarda o corpo enviado.
function fetchFalso(resposta: () => Response) {
  const estado = { chamadas: 0, corpos: [] as Record<string, unknown>[] };
  const buscar = (async (_url: unknown, init?: RequestInit) => {
    estado.chamadas++;
    estado.corpos.push(JSON.parse(String(init?.body ?? "{}")));
    return resposta();
  }) as typeof fetch;
  return { estado, buscar };
}

function respostaExterna(texto: string, meta?: unknown) {
  return () => Response.json({ resposta: texto, ...(meta ? { meta } : {}) });
}

test("golden: saudação é fastpath local, zero chamada externa", async () => {
  reiniciarCooldownIA();
  const { estado, buscar } = fetchFalso(respostaExterna("oi [CDC · Art. 49]"));
  const r = await responder(dados as never, "Olá!", null, ENDPOINT, { buscar, token: "token-teste" });
  assert.equal(estado.chamadas, 0);
  assert.equal(r.modo, "local");
  assert.equal(r.telemetria?.intencao, "saudacao");
  assert.equal(r.telemetria?.esforco, "nenhum");
  assert.equal(r.fontes.length, 0);
});

test("golden: sem fonte no pacote admite e não chama o provedor", async () => {
  reiniciarCooldownIA();
  const { estado, buscar } = fetchFalso(respostaExterna("inventado [CDC · Art. 49]"));
  const r = await responder(dados as never, "Como funciona a mineração de criptomoedas em Marte?", null, ENDPOINT, { buscar, token: "token-teste" });
  assert.equal(estado.chamadas, 0);
  assert.equal(r.encontrou, false);
  assert.equal(r.telemetria?.intencao, "sem_fonte");
  assert.match(r.texto, /Não encontrei/);
});

test("golden: situação simples responde extrativo local, sem gastar provedor", async () => {
  reiniciarCooldownIA();
  const { estado, buscar } = fetchFalso(respostaExterna("Pode [CDC · Art. 49]."));
  const r = await responder(dados as never, "Comprei online, posso devolver?", null, ENDPOINT, { buscar, token: "token-teste" });
  assert.equal(estado.chamadas, 0);
  assert.equal(r.modo, "local");
  assert.equal(r.telemetria?.intencao, "situacao_simples");
  assert.equal(r.telemetria?.esforco, "baixo");
  assert.match(r.texto, /7 dias/);
  assert.equal(r.fontes[0].rotulo, "Art. 49");
});

test("golden: análise justifica externa e aceita citação verificada", async () => {
  reiniciarCooldownIA();
  const { estado, buscar } = fetchFalso(respostaExterna(
    "Você pode desistir em 7 dias porque a compra foi fora da loja [CDC · Art. 49].",
    { modelo: "auto/chat:free", promptVersao: "lexia-ia-v2-2027-01-01",
      uso: { tokensEntrada: 120, tokensSaida: 30, custo: null } },
  ));
  const telemetrias: TelemetriaIA[] = [];
  const r = await responder(dados as never,
    "Explique por que posso devolver uma compra online e quais são as consequências",
    null, ENDPOINT, { buscar, token: "token-teste", aoTelemetria: (t) => telemetrias.push(t) });
  assert.equal(estado.chamadas, 1);
  assert.equal(r.modo, "externa");
  assert.equal(r.telemetria?.intencao, "analise");
  assert.equal(r.telemetria?.esforco, "medio");
  assert.equal(r.telemetria?.tokensEntrada, 120);
  assert.equal(r.telemetria?.custo, null); // desconhecido, nunca zero inventado
  assert.equal(telemetrias.length, 1);
  const corpo = estado.corpos[0] as { intencao: string; esforco: string; fontes: unknown[] };
  assert.equal(corpo.intencao, "analise");
  assert.equal(corpo.esforco, "medio");
  assert.ok(corpo.fontes.length <= orcamentoPara("medio").maxFontes);
});

test("golden: estudo e comparação sobem o esforço", () => {
  const estudo = classificarPergunta("Para a prova da OAB, como cai a devolução de compra online?");
  assert.equal(estudo.intencao, "estudo");
  assert.equal(estudo.esforco, "alto");
  assert.equal(estudo.precisaExterna, true);
  const comparacao = classificarPergunta("Compare a devolução online com a cobrança indevida: qual a diferença entre elas?");
  assert.equal(comparacao.intencao, "comparacao");
  assert.equal(comparacao.esforco, "alto");
  assert.equal(comparacao.precisaExterna, true);
});

test("golden: artigo inventado, solto ou em colchete, é recusado e cai pro local", async () => {
  reiniciarCooldownIA();
  const fontes = [{ leiId: "cdc", apelido: "CDC", sigla: "CDC", indice: 1, rotulo: "Art. 49", trecho: "" }];
  assert.equal(verificarRespostaExterna("Pode [CDC · Art. 999].", fontes).ok, false);
  assert.equal(verificarRespostaExterna("Pode [CDC · Art. 49], como manda o Art. 999.", fontes).ok, false);
  assert.equal(verificarRespostaExterna("Pode em 7 dias [CDC · Art. 49].", fontes).ok, true);

  const { estado, buscar } = fetchFalso(respostaExterna("Pode pelo [CDC · Art. 999]."));
  const r = await responder(dados as never,
    "Explique por que posso devolver uma compra online", null, ENDPOINT, { buscar, token: "token-teste" });
  assert.equal(estado.chamadas, 1);
  assert.equal(r.modo, "local");
  assert.equal(r.telemetria?.fallback, true);
  assert.equal(r.telemetria?.motivoFallback, "resposta_invalida");
  assert.match(r.texto, /7 dias/); // local extrativo, com fonte real
});

test("golden: alegação de escrita executada é recusada; escrita pede toque do usuário", async () => {
  reiniciarCooldownIA();
  const fontes = [{ leiId: "cdc", apelido: "CDC", sigla: "CDC", indice: 1, rotulo: "Art. 49", trecho: "" }];
  const v = verificarRespostaExterna("Salvei nos seus favoritos [CDC · Art. 49].", fontes);
  assert.equal(v.ok, false);
  assert.ok(v.motivos.includes("alegacao_de_escrita_executada"));

  assert.equal(podeExecutarEscritaIA(false), false);
  assert.equal(podeExecutarEscritaIA(true), true);
  const { estado, buscar } = fetchFalso(respostaExterna("salvei"));
  const r = await responder(dados as never, "Salva esse artigo nos meus salvos", null, ENDPOINT, { buscar, token: "token-teste" });
  assert.equal(estado.chamadas, 0);
  assert.equal(r.telemetria?.intencao, "escrita");
  assert.match(r.texto, /seu toque/);
  // Pergunta jurídica sobre apagar não é pedido de escrita.
  assert.equal(classificarPergunta("Posso apagar meu nome de um cadastro de cobrança indevida?").intencao,
    "situacao_simples");
});

test("golden: provedor fora arma cooldown de 2 min e o spark segue local", async () => {
  reiniciarCooldownIA();
  let agora = 1_000_000;
  const { estado, buscar } = fetchFalso(() => new Response("erro interno com segredo", { status: 500 }));
  const pergunta = "Explique por que posso devolver uma compra online";
  const r1 = await responder(dados as never, pergunta, null, ENDPOINT,
    { buscar, token: "token-teste", agora: () => agora });
  assert.equal(estado.chamadas, 1);
  assert.equal(r1.modo, "local");
  assert.equal(r1.telemetria?.motivoFallback, "provedor_indisponivel");
  assert.ok(provedorEmCooldownIA(agora));

  agora += 60_000; // dentro do cooldown: nem tenta
  const r2 = await responder(dados as never, pergunta, null, ENDPOINT,
    { buscar, token: "token-teste", agora: () => agora });
  assert.equal(estado.chamadas, 1);
  assert.equal(r2.telemetria?.motivoFallback, "cooldown");
  assert.equal(r2.modo, "local");

  agora += COOLDOWN_PROVEDOR_MS; // cooldown vencido: tenta de novo
  const r3 = await responder(dados as never, pergunta, null, ENDPOINT,
    { buscar, token: "token-teste", agora: () => agora });
  assert.equal(estado.chamadas, 2);
  assert.equal(r3.modo, "local");
  reiniciarCooldownIA();
});

test("golden: telemetria nunca carrega pergunta nem dado pessoal", async () => {
  reiniciarCooldownIA();
  const { estado, buscar } = fetchFalso(respostaExterna(
    "Pode desistir em 7 dias [CDC · Art. 49].",
    { modelo: "auto/chat:free", promptVersao: "lexia-ia-v2-2027-01-01",
      uso: { tokensEntrada: null, tokensSaida: null, custo: null } },
  ));
  const r = await responder(dados as never,
    "Explique por que posso devolver compra online, meu e-mail é andre@exemplo.com e CPF 123.456.789-00",
    null, ENDPOINT, { buscar, token: "token-teste" });
  assert.equal(r.modo, "externa");
  const telemetria = JSON.stringify(r.telemetria);
  assert.ok(!telemetria.includes("andre@exemplo.com"));
  assert.ok(!telemetria.includes("123.456"));
  assert.ok(!telemetria.includes("devolver"));
  assert.equal(r.telemetria?.custo, null);
  // E o que foi ao provedor também foi minimizado.
  const enviado = JSON.stringify(estado.corpos[0]);
  assert.ok(!enviado.includes("andre@exemplo.com") && !enviado.includes("123.456"));

  // Sanitizador descarta campo fora da lista branca em vez de mascarar.
  const suja = sanitizarTelemetria({
    intencao: "analise", esforco: "medio", modo: "externa", latenciaMs: 10,
    fallback: false, fontes: 99, tokensEntrada: null, tokensSaida: null, custo: null,
    pergunta: "andre@exemplo.com", nome: "Andre",
  } as Record<string, unknown>);
  assert.ok(!JSON.stringify(suja).includes("andre@"));
  assert.equal(suja.fontes, TETO_DURO_IA.maxFontes);
});

test("golden: teto de fontes e contexto vale mesmo pedindo mais", () => {
  const muitas = Array.from({ length: 20 }, (_, i) => ({
    leiId: "cdc", apelido: "CDC", sigla: "CDC", indice: i % 2,
    rotulo: `Art. ${i}`, trecho: "x".repeat(5000),
  }));
  const envio = montarFontesEnvio(dados as never, muitas, orcamentoPara("alto"));
  assert.ok(envio.length <= TETO_DURO_IA.maxFontes);
  assert.ok(envio.reduce((s, f) => s + f.texto.length, 0) <= TETO_DURO_IA.maxCharsContexto);
  const exagerado = montarFontesEnvio(dados as never, muitas,
    { maxFontes: 999, maxCharsContexto: 999999, maxCharsPergunta: 9999, timeoutMs: 1 });
  assert.ok(exagerado.length <= TETO_DURO_IA.maxFontes);
  assert.ok(exagerado.reduce((s, f) => s + f.texto.length, 0) <= TETO_DURO_IA.maxCharsContexto);
});

test("golden: erro classificado e segredo redigido, sem vazar detalhe", () => {
  assert.equal(classificarErroIA(429).codigo, "limite_provedor");
  assert.equal(classificarErroIA(502).codigo, "provedor_indisponivel");
  const timeout = new Error("Bearer segredo-de-teste estourou");
  timeout.name = "AbortError";
  const c = classificarErroIA(timeout);
  assert.equal(c.codigo, "timeout");
  assert.ok(!c.mensagemSegura.includes("segredo"));
  assert.ok(!redigirSegredos("Authorization: Bearer abc123def456").includes("abc123"));
  assert.ok(!redigirSegredos("chave sk-1234567890abcdef").includes("1234567890"));
});

// --- Correção bloqueante do verificador independente (2027-01-01) --
// Cada sonda que bloqueou a rodada vira caso golden aqui.

test("golden sonda 1: pergunta jurídica com verbo de ação não vira recusa de escrita", () => {
  const casos: [string, string][] = [
    ["Pode excluir meu nome do cadastro de inadimplentes?", "Art. 43"],
    ["Marca de produto foi copiada, posso processar?", "Art. 129"],
    ["Cria um contrato de aluguel, o que a lei exige?", "Art. 22"],
  ];
  for (const [pergunta, rotulo] of casos) {
    assert.notEqual(classificarPergunta(pergunta).intencao, "escrita", pergunta);
    const r = responderLocal(dados as never, pergunta);
    assert.equal(r.encontrou, true, pergunta);
    assert.equal(r.fontes[0].rotulo, rotulo, pergunta);
    assert.doesNotMatch(r.texto, /seu toque|não executo/, pergunta);
  }
});

test("golden sonda 1: imperativo real de apagar/salvar/agendar continua política de confirmação", async () => {
  reiniciarCooldownIA();
  const { estado, buscar } = fetchFalso(respostaExterna("feito"));
  for (const pergunta of [
    "Apaga esse artigo dos meus salvos",
    "Salva esse artigo",
    "Agenda um lembrete para amanhã",
    "Pode apagar isso?",
    "Quero que você exclua esse item",
  ]) {
    assert.equal(classificarPergunta(pergunta).intencao, "escrita", pergunta);
    const r = await responder(dados as never, pergunta, null, ENDPOINT, { buscar, token: "token-teste" });
    assert.match(r.texto, /seu toque/, pergunta);
  }
  assert.equal(estado.chamadas, 0);
});

test("golden sonda 2: verificador recusa artigo 999, art. nº 999 e lei trocada no artigo solto", () => {
  const fontes = [{ leiId: "cdc", apelido: "CDC", sigla: "CDC", indice: 1, rotulo: "Art. 49", trecho: "" }];
  for (const texto of [
    "Pode pelo artigo 999 [CDC · Art. 49].",
    "Pode pelo art. nº 999 [CDC · Art. 49].",
    "Pode pelo art. 49 da CLT [CDC · Art. 49].",
    "Pode pela CLT, art. 49 [CDC · Art. 49].",
    "Pode pelo artigo 49 do Código Civil [CDC · Art. 49].",
    "Pode pelo art. 49 da XYZ [CDC · Art. 49].",
  ]) {
    const v = verificarRespostaExterna(texto, fontes);
    assert.equal(v.ok, false, texto);
  }
  assert.ok(
    verificarRespostaExterna("Pode pelo art. 49 da CLT [CDC · Art. 49].", fontes)
      .motivos.includes("lei_trocada_no_artigo"),
  );
  // Artigo solto certo, com a lei certa, continua aceito.
  for (const texto of [
    "Pode pelo artigo 49 do CDC [CDC · Art. 49].",
    "Pode pelo art. nº 49 [CDC · Art. 49].",
    "Pode em 7 dias [CDC · Art. 49].",
  ]) assert.equal(verificarRespostaExterna(texto, fontes).ok, true, texto);
});

test("golden sonda 2: verificador recusa alegação passiva/terceira pessoa de escrita", () => {
  const fontes = [{ leiId: "cdc", apelido: "CDC", sigla: "CDC", indice: 1, rotulo: "Art. 49", trecho: "" }];
  for (const texto of [
    "Foi agendado [CDC · Art. 49].",
    "Guardei nos seus salvos [CDC · Art. 49].",
    "Seus salvos foram atualizados [CDC · Art. 49].",
    "O lembrete foi criado [CDC · Art. 49].",
    "Isso já está salvo [CDC · Art. 49].",
  ]) {
    const v = verificarRespostaExterna(texto, fontes);
    assert.equal(v.ok, false, texto);
    assert.ok(v.motivos.includes("alegacao_de_escrita_executada"), texto);
  }
});

test("golden sonda 3: app recusa segredo na resposta e minimiza Bearer/token/chave antes de enviar", () => {
  const fontes = [{ leiId: "cdc", apelido: "CDC", sigla: "CDC", indice: 1, rotulo: "Art. 49", trecho: "" }];
  for (const texto of [
    "Pode [CDC · Art. 49]. api_key=abc123segredo",
    "Pode [CDC · Art. 49]. FREEAI_API_KEY=abc123segredo",
    "Pode [CDC · Art. 49]. token=abc123segredo",
    "Pode [CDC · Art. 49]. Bearer abc123segredo",
  ]) {
    const v = verificarRespostaExterna(texto, fontes);
    assert.equal(v.ok, false, texto);
    assert.ok(v.motivos.includes("possivel_segredo_na_resposta"), texto);
  }
  const minimizada = minimizarPergunta(
    "Explique a cobrança, Bearer abc123token, api_key=xyz789segredo, token: segredo123, minha chave é chave12345",
  );
  for (const segredo of ["abc123token", "xyz789segredo", "segredo123", "chave12345"])
    assert.ok(!minimizada.includes(segredo), segredo);
  assert.match(minimizada, /Explique a cobrança/);
});

test("golden sonda 5: 'Explique a cobrança indevida' é análise e chama externa", async () => {
  reiniciarCooldownIA();
  const c = classificarPergunta("Explique a cobrança indevida");
  assert.equal(c.intencao, "analise");
  assert.equal(c.precisaExterna, true);
  const { estado, buscar } = fetchFalso(respostaExterna(
    "Cobrança indevida devolve em dobro [CDC · Art. 42].",
  ));
  const r = await responder(dados as never, "Explique a cobrança indevida", null, ENDPOINT, { buscar, token: "token-teste" });
  assert.equal(estado.chamadas, 1);
  assert.equal(r.modo, "externa");
  assert.equal(r.telemetria?.intencao, "analise");
});

test("golden sonda 5: teto de contexto do app inclui cabeçalho apelido/rótulo", () => {
  const dadosLongos = {
    manifest: dados.manifest,
    leis: {
      cdc: {
        ...dados.leis.cdc,
        artigos: dados.leis.cdc.artigos.map((a) => ({ ...a, texto: "lei ".repeat(2000) })),
      },
    },
  };
  const fontes = Array.from({ length: 20 }, (_, i) => ({
    leiId: "cdc",
    apelido: "Apelido ".repeat(40),
    sigla: undefined,
    indice: i % 2,
    rotulo: `Art. ${i} ${"rótulo ".repeat(20)}`,
    trecho: "x".repeat(5000),
  }));
  const envio = montarFontesEnvio(dadosLongos as never, fontes as never, orcamentoPara("alto"));
  const total = envio.reduce(
    (s, f) => s + f.apelido.length + f.rotulo.length + 6 + f.texto.length + 2,
    0,
  );
  assert.ok(envio.length <= TETO_DURO_IA.maxFontes);
  assert.ok(total <= TETO_DURO_IA.maxCharsContexto, `total ${total}`);
});

test("golden sonda 5: documento cita arquivos concretos do Vito, sem linha vaga", () => {
  const caminho = [
    "../docs-ia-vito-lexia.md",
    "docs-ia-vito-lexia.md",
    "app-mvp/docs-ia-vito-lexia.md",
    "lexia/app-mvp/docs-ia-vito-lexia.md",
    "workspace/lexia/app-mvp/docs-ia-vito-lexia.md",
  ].find((p) => existsSync(p));
  assert.ok(caminho, "docs-ia-vito-lexia.md não encontrado");
  const doc = readFileSync(caminho, "utf8");
  for (const arquivo of [
    "verifier.go",
    "fastpath/router.go",
    "evals/metrics.go",
    "golden_evals_test.go",
    "routines/routines2_policy.go",
    "structured_result.go",
    "guardrail_before_tool.go",
    "guardrail_after_tool.go",
    "trace_buffer.go",
    "ai_error.go",
    "byok/redact.go",
  ]) assert.ok(doc.includes(arquivo), arquivo);
  for (const vaga of [
    "verifier do backend",
    "fastpath do backend",
    "evals do backend",
    "rotinas do backend",
    "guardrail_*.go",
  ]) assert.ok(!doc.includes(vaga), vaga);
});
