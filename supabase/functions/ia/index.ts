// Intermediário da IA generativa da Lexia: Supabase Edge Function
// guardando a chave do freeai.com como segredo (FREEAI_API_KEY, em
// Edge Functions > Secrets no painel). Decisão do Andre em
// 2027-01-01: Supabase mesmo, sem Cloudflare — substitui o antigo
// backend/worker-ia.js, aposentado. O app chama ESTA função
// (EXPO_PUBLIC_ENDPOINT_IA); a chave nunca vai no app/repo.
// Contrato: POST {pergunta, contexto, intencao, esforco,
//                 fontes:[{leiId,apelido,rotulo,texto}]}
//        -> {resposta, meta:{modelo, promptVersao, uso}}.
// Só lei pública + pergunta já minimizada pelo app (e minimizada de
// novo aqui, defesa em camadas). A validação de citação, o
// verificador e o fallback local vivem no app
// (expo/src/logica/ia.ts) e continuam valendo sobre esta resposta.
//
// Boas práticas adaptadas do Vito (etapa 11, 2027-01-01; estudo em
// docs-ia-vito-lexia.md, adaptação limpa de princípios): prompt
// versionado, roteamento de modelo por esforço, limites de corpo,
// fontes e contexto com teto duro mesmo se o cliente pedir mais,
// erro classificado sem vazar detalhe nem segredo e telemetria
// sanitizada sem pergunta nem dado pessoal. Fastpath (saudação, sem
// fonte, situação simples, escrita) nem chega aqui: o app resolve
// local; se chegar com esforço "nenhum", a função recusa sem chamar
// o provedor.

const CORS = {
  "access-control-allow-origin": "*",
  "access-control-allow-headers": "authorization, apikey, content-type",
  "access-control-allow-methods": "POST, OPTIONS",
};

function json(corpo: unknown, status = 200): Response {
  return Response.json(corpo, { status, headers: CORS });
}

export interface AmbienteIA {
  FREEAI_API_KEY?: string;
  // Roteamento por esforço: modelo por faixa, configurável por
  // segredo/variável da função sem mexer no app. Sem configuração,
  // todas as faixas usam o modelo gratuito já provado — nenhum
  // modelo pago é inventado aqui.
  FREEAI_MODEL?: string;
  FREEAI_MODEL_BAIXO?: string;
  FREEAI_MODEL_MEDIO?: string;
  FREEAI_MODEL_ALTO?: string;
  // Emissor Clerk aceito (login obrigatório no app desde 2027-01-01).
  // Com ele, a função exige JWT válido do Clerk; sem ele (testes do
  // núcleo), só a apikey pública é exigida. Produção: trocar pelo
  // emissor da instância production via variável CLERK_ISSUER.
  CLERK_ISSUER?: string;
}

type FetchFn = typeof fetch;

export type EsforcoIA = "nenhum" | "baixo" | "medio" | "alto";

// Versão do prompt: muda junto com qualquer alteração do texto do
// sistema, para a telemetria dizer qual prompt gerou cada resposta.
export const PROMPT_VERSAO = "lexia-ia-v3-2027-01-02";

// Modo discursiva (2027-01-02): correção de resposta escrita pela
// rubrica da questão, com os artigos do pacote como única lei
// citável. A resposta do aluno sai do aparelho só com
// consentimento específico no app; aqui ela é redigida de novo
// (segredo/documento/contato) e tem teto próprio. O app só aceita
// a correção se ela citar artigo enviado e nomear presentes e
// faltantes (logica/discursivas.ts).
export const PROMPT_DISCURSIVA =
  "Você corrige uma resposta discursiva de estudo jurídico pela rubrica fornecida, usando SOMENTE os trechos da lei fornecidos como fundamento. Responda em português simples, nesta estrutura: 'Nota estimada: X de Y' (estimativa de estudo, nunca nota oficial); 'Pontos presentes:' com os pontos da rubrica atendidos; 'Pontos faltantes:' com os não atendidos e o que faltou em cada um. Cite o artigo no formato exato do rótulo entre colchetes, ex.: [CDC · Art. 42]. Nunca cite artigo fora dos trechos. Não reescreva a resposta inteira pelo aluno. Você não executa ações: nunca afirme que salvou, apagou, agendou, enviou ou alterou qualquer coisa.";
export const TETO_ENUNCIADO_CHARS = 3000;
export const TETO_RUBRICA_CHARS = 2000;
export const TETO_RESPOSTA_ALUNO_CHARS = 8000;

const PROMPT_SISTEMA =
  "Você é a IA da Lexia, app brasileiro de leis. Responda em português simples, curto, usando SOMENTE os trechos fornecidos. Cite no formato exato do rótulo entre colchetes, ex.: [CDC · Art. 49]. Nunca cite artigo fora dos trechos. Se os trechos não responderem, diga que não encontrou na lei fornecida. Nunca invente artigo. Você não executa ações: nunca afirme que salvou, apagou, agendou, enviou ou alterou qualquer coisa; escrita na Lexia só acontece pelo toque ou confirmação do usuário.";

// Limites por esforço com teto duro (espelho do app, aplicado de
// novo aqui porque cliente não é fonte de confiança).
export const LIMITES_IA: Record<EsforcoIA, {
  maxFontes: number;
  maxCharsContexto: number;
  maxTokensResposta: number;
  timeoutMs: number;
}> = {
  nenhum: { maxFontes: 0, maxCharsContexto: 0, maxTokensResposta: 0, timeoutMs: 0 },
  baixo: { maxFontes: 2, maxCharsContexto: 1800, maxTokensResposta: 350, timeoutMs: 10000 },
  medio: { maxFontes: 4, maxCharsContexto: 4500, maxTokensResposta: 650, timeoutMs: 17000 },
  alto: { maxFontes: 6, maxCharsContexto: 7000, maxTokensResposta: 900, timeoutMs: 24000 },
};
export const TETO_DURO_FONTES = 6;
export const TETO_DURO_CONTEXTO = 7000;
export const TETO_CORPO_CHARS = 24000;
export const TETO_PERGUNTA_CHARS = 600;

const MODELO_PADRAO = "auto/chat:free";

export function modeloParaEsforco(esforco: EsforcoIA, env: AmbienteIA): string {
  const porFaixa = {
    nenhum: undefined,
    baixo: env.FREEAI_MODEL_BAIXO,
    medio: env.FREEAI_MODEL_MEDIO,
    alto: env.FREEAI_MODEL_ALTO,
  }[esforco];
  const modelo = (porFaixa || env.FREEAI_MODEL || MODELO_PADRAO).trim();
  // Nome de modelo fora do formato esperado volta ao padrão: variável
  // mal digitada não vira chamada estranha nem vaza no meta.
  return /^[\w./:-]{1,80}$/.test(modelo) ? modelo : MODELO_PADRAO;
}

function esforcoValido(v: unknown): EsforcoIA {
  // App antigo não manda esforço: "medio" mantém o comportamento
  // anterior (até 4 fontes, teto duro continua valendo). Valor fora
  // da lista branca (campo livre, CPF...) nunca é usado nem logado:
  // vira "medio" no uso e na telemetria.
  return v === "nenhum" || v === "baixo" || v === "medio" || v === "alto" ? v : "medio";
}

// Intenção só da lista branca conhecida (espelho do app): campo
// livre, nome ou CPF mandado como "intencao" vira "desconhecida" e
// nunca chega ao log.
export const INTENCOES_IA = [
  "saudacao",
  "sem_fonte",
  "situacao_simples",
  "analise",
  "estudo",
  "comparacao",
  "escrita",
] as const;

function intencaoValida(v: unknown): string {
  return typeof v === "string" && (INTENCOES_IA as readonly string[]).includes(v)
    ? v
    : "desconhecida";
}

// Padrão de segredo em resposta do provedor: Bearer, sk-, api_key=
// (inclusive FREEAI_API_KEY=, sem fronteira de palavra antes).
const PADRAO_SEGREDO =
  /(\bBearer\s+\S+|\bsk-[A-Za-z0-9_-]{8,}|(?:api[_-]?key|apikey|access[_-]?token|token|secret)\s*[:=]\s*\S+)/i;

// Redação de segredo e dado pessoal (defesa em camadas: o app já
// minimiza; aqui nada disso segue para o provedor nem para log).
// Sem \b antes de api_key: "FREEAI_API_KEY=..." também é segredo.
export function redigir(texto: string): string {
  return texto
    .replace(/\bBearer\s+\S+/gi, "Bearer [redigido]")
    .replace(/\bsk-[A-Za-z0-9_-]{8,}/g, "[redigido]")
    .replace(/((?:api[_-]?key|apikey|access[_-]?token|token|secret|senha|chave)\s*[:=]\s*)\S+/gi, "$1[redigido]")
    .replace(/\b(token|chave|senha)\s+(?:é|eh)\s+\S+/gi, "$1 [redigido]")
    .replace(/\b(token|chave)\s+(?=[A-Za-z0-9_-]*\d)[A-Za-z0-9_-]{8,}/gi, "$1 [redigido]")
    .replace(/[\w.+-]+@[\w-]+\.[\w.]+/g, "[e-mail removido]")
    .replace(/\b\d{3}\.?\d{3}\.?\d{3}-?\d{2}\b/g, "[documento removido]")
    .replace(/\(?\b\d{2}\)?\s?9?\d{4}[- ]?\d{4}\b/g, "[telefone removido]")
    .replace(/\b\d{7,}\b/g, "[número removido]");
}

export type CodigoErroIA =
  | "timeout"
  | "rede"
  | "limite_provedor"
  | "provedor_indisponivel"
  | "sem_configuracao"
  | "resposta_invalida"
  | "pedido_invalido";

// Erro classificado: o corpo/mensagem do provedor nunca é repassado
// (pode trazer detalhe interno ou eco de segredo).
export function classificarErro(entrada: unknown): CodigoErroIA {
  if (typeof entrada === "number") {
    if (entrada === 429) return "limite_provedor";
    if (entrada === 401 || entrada === 403 || entrada === 503) return "sem_configuracao";
    if (entrada >= 500) return "provedor_indisponivel";
    if (entrada >= 400) return "resposta_invalida";
    return "provedor_indisponivel";
  }
  const nome = String((entrada as { name?: unknown } | null)?.name ?? "");
  if (nome === "AbortError" || nome === "TimeoutError") return "timeout";
  if (entrada instanceof TypeError) return "rede";
  return "provedor_indisponivel";
}

export interface TelemetriaFuncaoIA {
  intencao: string;
  esforco: EsforcoIA;
  modelo: string;
  promptVersao: string;
  latenciaMs: number;
  fontes: number;
  tokensEntrada: number | null;
  tokensSaida: number | null;
  // Custo desconhecido é null, nunca zero inventado.
  custo: number | null;
  resultado: "ok" | CodigoErroIA;
}

export interface OpcoesTratarIA {
  aoTelemetria?: (telemetria: TelemetriaFuncaoIA) => void;
  agora?: () => number;
  // Injetável nos testes; padrão verifica assinatura via JWKS.
  verificarToken?: (token: string, emissor: string) => Promise<string | null>;
  // Injetável nos testes para não vazar contagem entre casos.
  limitador?: LimitadorUsoIA;
}

// Limite de uso razoável (2027-01-02): fecha a função pública que
// consumia cota de quem tivesse URL + chave pública. Por usuário
// logado (sub do Clerk) ou IP: 20/min e 60/hora. Memória da
// instância da função — instâncias novas zeram, então é freio de
// abuso, não cota de plano; cota dura pede tabela, fora desta parte.
export const LIMITE_IA_MINUTO = 20;
export const LIMITE_IA_HORA = 60;
export class LimitadorUsoIA {
  private marcas = new Map<string, number[]>();
  private agora: () => number;
  constructor(agora: () => number = Date.now) { this.agora = agora; }
  // Devolve segundos para tentar de novo, ou 0 se pode passar.
  tentar(chave: string): number {
    const t = this.agora();
    const recentes = (this.marcas.get(chave) ?? []).filter((m) => t - m < 3600_000);
    const noMinuto = recentes.filter((m) => t - m < 60_000);
    if (noMinuto.length >= LIMITE_IA_MINUTO)
      return Math.max(1, Math.ceil((60_000 - (t - noMinuto[0])) / 1000));
    if (recentes.length >= LIMITE_IA_HORA)
      return Math.max(1, Math.ceil((3600_000 - (t - recentes[0])) / 1000));
    recentes.push(t);
    this.marcas.set(chave, recentes);
    if (this.marcas.size > 5000) this.marcas.clear();
    return 0;
  }
}
const limitadorPadrao = new LimitadorUsoIA();

function b64url(texto: string): Uint8Array {
  const b64 = texto.replace(/-/g, "+").replace(/_/g, "/").padEnd(Math.ceil(texto.length / 4) * 4, "=");
  return Uint8Array.from(atob(b64), (c) => c.charCodeAt(0));
}

let cacheJwks: { emissor: string; ate: number; chaves: Record<string, unknown>[] } | null = null;
// Verifica JWT do Clerk (RS256 via JWKS do emissor): assinatura,
// emissor e validade. Devolve o sub ou null. Sem biblioteca: a
// função roda em Deno e Node 20+ com WebCrypto.
export async function verificarTokenClerk(token: string, emissor: string): Promise<string | null> {
  try {
    const partes = token.split(".");
    if (partes.length !== 3) return null;
    const cab = JSON.parse(new TextDecoder().decode(b64url(partes[0])));
    const corpo = JSON.parse(new TextDecoder().decode(b64url(partes[1])));
    if (cab.alg !== "RS256" || corpo.iss !== emissor || typeof corpo.sub !== "string") return null;
    if (typeof corpo.exp !== "number" || corpo.exp * 1000 <= Date.now()) return null;
    if (!cacheJwks || cacheJwks.emissor !== emissor || cacheJwks.ate <= Date.now()) {
      const r = await fetch(`${emissor}/.well-known/jwks.json`);
      if (!r.ok) return null;
      const jwks = await r.json();
      cacheJwks = { emissor, ate: Date.now() + 3600_000, chaves: jwks.keys ?? [] };
    }
    const jwk = cacheJwks.chaves.find((k) => k.kid === cab.kid) ?? cacheJwks.chaves[0];
    if (!jwk) return null;
    const chave = await crypto.subtle.importKey(
      "jwk", jwk as JsonWebKey, { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" }, false, ["verify"]);
    const ok = await crypto.subtle.verify(
      "RSASSA-PKCS1-v1_5", chave, b64url(partes[2]) as BufferSource,
      new TextEncoder().encode(`${partes[0]}.${partes[1]}`));
    return ok ? corpo.sub : null;
  } catch {
    return null;
  }
}

function numeroOuNulo(v: unknown): number | null {
  return typeof v === "number" && Number.isFinite(v) && v >= 0 ? v : null;
}

// Núcleo testável fora do Deno: ambiente e fetch entram por parâmetro.
export async function tratar(
  req: Request,
  env: AmbienteIA,
  buscar: FetchFn = fetch,
  opcoes: OpcoesTratarIA = {},
): Promise<Response> {
  const agora = opcoes.agora ?? Date.now;
  const inicio = agora();
  let intencao = "desconhecida";
  let esforco: EsforcoIA = "medio";
  let fontesUsadas = 0;
  const emitir = (resultado: TelemetriaFuncaoIA["resultado"], uso?: {
    tokensEntrada: number | null;
    tokensSaida: number | null;
    custo: number | null;
  }) => {
    opcoes.aoTelemetria?.({
      // Lista branca de novo na emissão: o que sai para log é só
      // intenção/esforço conhecidos, nunca campo livre do cliente.
      intencao: intencaoValida(intencao),
      esforco: esforcoValido(esforco),
      modelo: modeloParaEsforco(esforco, env),
      promptVersao: PROMPT_VERSAO,
      latenciaMs: Math.max(0, agora() - inicio),
      fontes: fontesUsadas,
      tokensEntrada: uso?.tokensEntrada ?? null,
      tokensSaida: uso?.tokensSaida ?? null,
      custo: uso?.custo ?? null,
      resultado,
    });
  };

  if (req.method === "OPTIONS") return new Response(null, { headers: CORS });
  if (req.method !== "POST") return json({ erro: "POST", codigo: "pedido_invalido" }, 405);
  // O spark funciona sem conta (tudo liberado no teste), então a função
  // roda com verify_jwt desligado (supabase/config.toml) e exige a
  // chave publicável do app no cabeçalho apikey. Ela é pública por
  // desenho: barra chamada casual sem a chave, não é autenticação.
  if (!req.headers.get("apikey"))
    return json({ erro: "apikey obrigatória", codigo: "sem_configuracao" }, 401);
  if (!env.FREEAI_API_KEY)
    return json({ erro: "segredo não configurado", codigo: "sem_configuracao" }, 503);
  // Login obrigatório: com emissor Clerk configurado, só JWT válido
  // passa — URL + chave pública sozinhas não consomem mais cota.
  let usuario: string | null = null;
  if (env.CLERK_ISSUER) {
    const auth = req.headers.get("authorization") ?? "";
    const token = auth.startsWith("Bearer ") ? auth.slice(7) : "";
    usuario = token
      ? await (opcoes.verificarToken ?? verificarTokenClerk)(token, env.CLERK_ISSUER)
      : null;
    if (!usuario)
      return json({ erro: "login obrigatório", codigo: "sem_autenticacao" }, 401);
  }
  const chaveLimite = usuario ??
    (req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "anonimo");
  // Limite padrão só no caminho real (com login); núcleo em teste
  // sem emissor não acumula contagem entre casos.
  const esperar = opcoes.limitador
    ? opcoes.limitador.tentar(chaveLimite)
    : env.CLERK_ISSUER ? limitadorPadrao.tentar(chaveLimite) : 0;
  if (esperar > 0) {
    const r = json({ erro: "limite de uso atingido, tente mais tarde", codigo: "limite_uso" }, 429);
    r.headers.set("retry-after", String(esperar));
    return r;
  }

  const corpoBruto = await req.text().catch(() => "");
  if (corpoBruto.length > TETO_CORPO_CHARS + TETO_RESPOSTA_ALUNO_CHARS + TETO_ENUNCIADO_CHARS) {
    emitir("pedido_invalido");
    return json({ erro: "corpo grande demais", codigo: "pedido_invalido" }, 413);
  }
  let corpo: Record<string, unknown> = {};
  try {
    corpo = JSON.parse(corpoBruto || "{}") as Record<string, unknown>;
  } catch {
    corpo = {};
  }
  const { pergunta, fontes } = corpo as { pergunta?: unknown; fontes?: unknown };
  const modoDiscursiva = corpo.modo === "discursiva";
  // Fora do modo discursiva, o teto de corpo original continua:
  // o teto maior existe só para enunciado+rubrica+resposta.
  if (!modoDiscursiva && corpoBruto.length > TETO_CORPO_CHARS) {
    emitir("pedido_invalido");
    return json({ erro: "corpo grande demais", codigo: "pedido_invalido" }, 413);
  }
  const discursiva = (corpo.discursiva ?? {}) as {
    enunciado?: unknown; rubrica?: unknown; respostaAluno?: unknown; valor?: unknown;
  };
  if (modoDiscursiva &&
      (typeof discursiva.enunciado !== "string" || !discursiva.enunciado.trim() ||
       typeof discursiva.rubrica !== "string" || !discursiva.rubrica.trim() ||
       typeof discursiva.respostaAluno !== "string" || !discursiva.respostaAluno.trim())) {
    emitir("pedido_invalido");
    return json({ erro: "discursiva exige enunciado, rubrica e respostaAluno", codigo: "pedido_invalido" }, 400);
  }
  intencao = intencaoValida(corpo.intencao);
  esforco = esforcoValido(corpo.esforco);
  if (!pergunta || typeof pergunta !== "string" || !Array.isArray(fontes) || !fontes.length) {
    emitir("pedido_invalido");
    return json({ erro: "pergunta e fontes obrigatórias", codigo: "pedido_invalido" }, 400);
  }
  // Fastpath não chama provedor: esforço nenhum é resolvido no app.
  if (esforco === "nenhum") {
    emitir("pedido_invalido");
    return json({ erro: "fastpath local, sem chamada externa", codigo: "pedido_invalido" }, 400);
  }

  const limites = LIMITES_IA[esforco];
  const maxFontes = Math.min(limites.maxFontes, TETO_DURO_FONTES);
  const tetoContexto = Math.min(limites.maxCharsContexto, TETO_DURO_CONTEXTO);
  const escolhidas = fontes.slice(0, maxFontes) as
    ({ apelido?: string; leiId?: string; rotulo?: string; texto?: string } | null)[];
  fontesUsadas = escolhidas.length;
  const fatia = Math.max(0, Math.floor(tetoContexto / Math.max(1, escolhidas.length)));
  // Teto de contexto inclui o cabeçalho [apelido · rótulo] e o
  // separador entre fontes: eles saem da mesma fatia do texto, não
  // estouram o teto por fora da conta.
  const contexto = escolhidas
    .map((f) => {
      const cabecalho =
        `[${redigir(String(f?.apelido ?? f?.leiId ?? "?")).slice(0, 60)} · ${redigir(String(f?.rotulo ?? "?")).slice(0, 40)}] `
          .slice(0, Math.max(0, fatia - 2));
      const texto = redigir(String(f?.texto ?? ""))
        .slice(0, Math.max(0, fatia - cabecalho.length - 2));
      return cabecalho + texto;
    })
    .join("\n\n");
  const perguntaLimpa = redigir(pergunta).slice(0, TETO_PERGUNTA_CHARS);
  const modelo = modeloParaEsforco(esforco, env);
  const conteudoUsuario = modoDiscursiva
    ? `Trechos da lei:\n${contexto}\n\nEnunciado:\n${redigir(String(discursiva.enunciado)).slice(0, TETO_ENUNCIADO_CHARS)}\n\nRubrica (valor total ${typeof discursiva.valor === "number" ? discursiva.valor : "?"}):\n${redigir(String(discursiva.rubrica)).slice(0, TETO_RUBRICA_CHARS)}\n\nResposta do aluno:\n${redigir(String(discursiva.respostaAluno)).slice(0, TETO_RESPOSTA_ALUNO_CHARS)}`
    : `Trechos da lei:\n${contexto}\n\nPergunta: ${perguntaLimpa}`;

  let r: Response;
  try {
    r = await buscar("https://www.freeai.com/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        authorization: `Bearer ${env.FREEAI_API_KEY}`,
      },
      // Menos que o timeout do app na mesma faixa: resposta que o app
      // já abandonou não deve seguir consumindo cota do provedor.
      signal: AbortSignal.timeout(limites.timeoutMs),
      body: JSON.stringify({
        model: modelo,
        temperature: 0.2,
        max_tokens: limites.maxTokensResposta,
        messages: [
          { role: "system", content: modoDiscursiva ? PROMPT_DISCURSIVA : PROMPT_SISTEMA },
          { role: "user", content: conteudoUsuario },
        ],
      }),
    });
  } catch (erro) {
    const codigo = classificarErro(erro);
    emitir(codigo);
    return json({ erro: "provedor indisponível", codigo }, 502);
  }
  if (!r.ok) {
    const codigo = classificarErro(r.status);
    emitir(codigo);
    return json({ erro: "provedor indisponível", codigo }, 502);
  }
  const respostaCorpo = await r.json().catch(() => null);
  // Corte por limite de tokens não é resposta completa: finish_reason
  // "length" recusa e o app cai para a resposta local integral, em
  // vez de mostrar texto truncado como se tivesse terminado.
  if (respostaCorpo?.choices?.[0]?.finish_reason === "length") {
    emitir("resposta_invalida");
    return json({ erro: "resposta cortada pelo limite do provedor", codigo: "resposta_invalida" }, 502);
  }
  const resposta = respostaCorpo?.choices?.[0]?.message?.content?.trim();
  // Eco da própria chave ou padrão de segredo (api_key=, Bearer,
  // token=...) em qualquer resposta recusa a resposta inteira: o
  // provedor nunca devolve segredo para o app, nem disfarçado de
  // texto da lei.
  const vazouSegredo = typeof resposta === "string" &&
    ((env.FREEAI_API_KEY && resposta.includes(env.FREEAI_API_KEY)) ||
      PADRAO_SEGREDO.test(resposta));
  if (!resposta || vazouSegredo) {
    emitir("resposta_invalida");
    return json({ erro: "resposta vazia", codigo: "resposta_invalida" }, 502);
  }
  const usoBruto = respostaCorpo?.usage ?? {};
  const uso = {
    tokensEntrada: numeroOuNulo(usoBruto.prompt_tokens ?? usoBruto.input_tokens),
    tokensSaida: numeroOuNulo(usoBruto.completion_tokens ?? usoBruto.output_tokens),
    custo: numeroOuNulo(usoBruto.cost ?? usoBruto.custo),
  };
  const modeloDevolvido = typeof respostaCorpo?.model === "string" &&
      /^[\w./:-]{1,80}$/.test(respostaCorpo.model) &&
      !(env.FREEAI_API_KEY && respostaCorpo.model.includes(env.FREEAI_API_KEY)) &&
      !PADRAO_SEGREDO.test(respostaCorpo.model)
    ? respostaCorpo.model : modelo;
  emitir("ok", uso);
  return json({
    resposta,
    meta: { modelo: modeloDevolvido, promptVersao: PROMPT_VERSAO, uso },
  });
}

// Entrada no runtime do Supabase (Deno). Fora dele (testes em Node),
// este bloco não roda e só o núcleo `tratar` é exercitado. A
// telemetria logada é a sanitizada: sem pergunta, sem fonte, sem
// dado pessoal, sem segredo.
declare const Deno: {
  env: { get(nome: string): string | undefined };
  serve(handler: (req: Request) => Promise<Response>): void;
} | undefined;

if (typeof Deno !== "undefined") {
  Deno.serve((req) =>
    tratar(req, {
      FREEAI_API_KEY: Deno.env.get("FREEAI_API_KEY"),
      FREEAI_MODEL: Deno.env.get("FREEAI_MODEL"),
      FREEAI_MODEL_BAIXO: Deno.env.get("FREEAI_MODEL_BAIXO"),
      FREEAI_MODEL_MEDIO: Deno.env.get("FREEAI_MODEL_MEDIO"),
      FREEAI_MODEL_ALTO: Deno.env.get("FREEAI_MODEL_ALTO"),
      CLERK_ISSUER: Deno.env.get("CLERK_ISSUER") ??
        "https://eminent-gnat-7273.clerk.accounts.dev",
    }, fetch, {
      aoTelemetria: (t) => console.log(JSON.stringify({ ia: t })),
    }));
}
