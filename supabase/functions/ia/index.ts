// Intermediário da IA generativa da Lexia: Supabase Edge Function
// guardando a chave do freeai.com como segredo (FREEAI_API_KEY, em
// Edge Functions > Secrets no painel). Decisão do Andre em
// 2027-01-01: Supabase mesmo, sem Cloudflare — substitui o antigo
// backend/worker-ia.js, aposentado. O app chama ESTA função
// (EXPO_PUBLIC_ENDPOINT_IA); a chave nunca vai no app/repo.
// Contrato: POST {pergunta, contexto, fontes:[{leiId,apelido,rotulo,texto}]}
//        -> {resposta}. Só lei pública + pergunta já minimizada pelo app.
// A validação de citação e o fallback local vivem no app
// (expo/src/logica/ia.ts) e continuam valendo sobre esta resposta.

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
}

type FetchFn = typeof fetch;

// Núcleo testável fora do Deno: ambiente e fetch entram por parâmetro.
export async function tratar(
  req: Request,
  env: AmbienteIA,
  buscar: FetchFn = fetch,
): Promise<Response> {
  if (req.method === "OPTIONS") return new Response(null, { headers: CORS });
  if (req.method !== "POST") return json({ erro: "POST" }, 405);
  // O spark funciona sem conta (tudo liberado no teste), então a função
  // roda com verify_jwt desligado (supabase/config.toml) e exige a
  // chave publicável do app no cabeçalho apikey. Ela é pública por
  // desenho: barra chamada casual sem a chave, não é autenticação.
  if (!req.headers.get("apikey")) return json({ erro: "apikey obrigatória" }, 401);
  if (!env.FREEAI_API_KEY) return json({ erro: "segredo não configurado" }, 503);
  const { pergunta, fontes } = await req.json().catch(() => ({}));
  if (!pergunta || !Array.isArray(fontes) || !fontes.length)
    return json({ erro: "pergunta e fontes obrigatórias" }, 400);
  const contexto = fontes.slice(0, 3)
    .map((f: { apelido?: string; leiId?: string; rotulo?: string; texto?: string } | null) =>
      `[${f?.apelido ?? f?.leiId ?? "?"} · ${f?.rotulo ?? "?"}] ${String(f?.texto ?? "").slice(0, 1500)}`)
    .join("\n\n");
  let r: Response;
  try {
    r = await buscar("https://www.freeai.com/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        authorization: `Bearer ${env.FREEAI_API_KEY}`,
      },
      // Menos que os 15s do app: resposta que o app já abandonou
      // não deve seguir consumindo cota do provedor.
      signal: AbortSignal.timeout(12000),
      body: JSON.stringify({
        model: "auto/chat:free",
        messages: [
          {
            role: "system",
            content:
              "Você é a IA da Lexia, app brasileiro de leis. Responda em português simples, curto, usando SOMENTE os trechos fornecidos. Cite no formato exato do rótulo entre colchetes, ex.: [CDC · Art. 49]. Se os trechos não responderem, diga que não encontrou na lei fornecida. Nunca invente artigo.",
          },
          {
            role: "user",
            content: `Trechos da lei:\n${contexto}\n\nPergunta: ${String(pergunta).slice(0, 600)}`,
          },
        ],
      }),
    });
  } catch {
    return json({ erro: "provedor indisponível" }, 502);
  }
  if (!r.ok) return json({ erro: "provedor indisponível" }, 502);
  const corpo = await r.json().catch(() => null);
  const resposta = corpo?.choices?.[0]?.message?.content?.trim();
  if (!resposta) return json({ erro: "resposta vazia" }, 502);
  return json({ resposta });
}

// Entrada no runtime do Supabase (Deno). Fora dele (testes em Node),
// este bloco não roda e só o núcleo `tratar` é exercitado.
declare const Deno: {
  env: { get(nome: string): string | undefined };
  serve(handler: (req: Request) => Promise<Response>): void;
} | undefined;

if (typeof Deno !== "undefined") {
  Deno.serve((req) => tratar(req, { FREEAI_API_KEY: Deno.env.get("FREEAI_API_KEY") }));
}
