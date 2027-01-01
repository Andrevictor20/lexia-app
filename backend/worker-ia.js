// Intermediário da IA generativa (etapa 6): Cloudflare Worker gratuito
// guardando a chave do freeai.com como secret (FREEAI_API_KEY).
// O app chama ESTE worker (ENDPOINT_IA); a chave nunca vai no app/repo.
// Contrato: POST {pergunta, contexto, fontes:[{leiId,rotulo,texto}]}
//        -> {resposta}. Só lei pública + pergunta já minimizada pelo app.
export default {
  async fetch(req, env) {
    const cors = { "access-control-allow-origin": "*", "access-control-allow-headers": "content-type" };
    if (req.method === "OPTIONS") return new Response(null, { headers: cors });
    if (req.method !== "POST") return new Response("POST", { status: 405, headers: cors });
    if (!env.FREEAI_API_KEY)
      return Response.json({ erro: "segredo não configurado" }, { status: 503, headers: cors });
    const { pergunta, fontes } = await req.json().catch(() => ({}));
    if (!pergunta || !Array.isArray(fontes) || !fontes.length)
      return Response.json({ erro: "pergunta e fontes obrigatórias" }, { status: 400 });
    const contexto = fontes.slice(0, 3)
      .map((f) => `[${f.apelido ?? f.leiId} · ${f.rotulo}] ${String(f.texto).slice(0, 1500)}`).join("\n\n");
    const r = await fetch("https://www.freeai.com/api/v1/chat/completions", {
      method: "POST",
      headers: { "content-type": "application/json",
                 authorization: `Bearer ${env.FREEAI_API_KEY}` },
      body: JSON.stringify({ model: "auto/chat:free", messages: [
        { role: "system", content: "Você é a IA da Lexia, app brasileiro de leis. Responda em português simples, curto, usando SOMENTE os trechos fornecidos. Cite no formato exato do rótulo entre colchetes, ex.: [CDC · Art. 49]. Se os trechos não responderem, diga que não encontrou na lei fornecida. Nunca invente artigo." },
        { role: "user", content: `Trechos da lei:\n${contexto}\n\nPergunta: ${String(pergunta).slice(0, 600)}` },
      ]}),
    });
    if (!r.ok) return Response.json({ erro: "provedor indisponível" }, { status: 502 });
    const corpo = await r.json();
    const resposta = corpo?.choices?.[0]?.message?.content?.trim();
    if (!resposta) return Response.json({ erro: "resposta vazia" }, { status: 502 });
    return Response.json({ resposta }, { headers: cors });
  },
};
