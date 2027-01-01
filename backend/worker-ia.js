// APOSENTADO em 2027-01-01 por decisão do Andre: "Usa o Supabase
// mesmo, sem Cloudflare". O intermediário da IA generativa agora é
// supabase/functions/ia/index.ts (mesmo contrato, chave do
// freeai.com como segredo do Supabase). Não publicar este arquivo.
export default {
  async fetch() {
    return Response.json(
      { erro: "aposentado: usar a Edge Function ia do Supabase" },
      { status: 410 },
    );
  },
};
