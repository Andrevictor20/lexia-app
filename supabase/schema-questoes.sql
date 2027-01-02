-- Lexia — banco de questões no Supabase (pedido do Andre, 2027-01-02:
-- "o banco de questões vai ficar no Supabase?").
--
-- APLICAR NO PAINEL (passo do coordenador, nesta ordem):
--   1. SQL Editor do projeto lexia: rodar este arquivo inteiro.
--   2. SQL Editor: rodar supabase/seed-questoes.sql inteiro
--      (473 questões atuais; gerado por pipeline/gerar-seed-questoes.mjs).
--   3. Conferir: select count(*), max(versao) from public.questoes;
--      esperado na migração inicial: 473 linhas, versão 1.
-- Idempotente: rodar de novo não quebra nem duplica (seed é upsert
-- por id e não rebaixa versão maior já publicada).
--
-- Modelo: o banco vive no Supabase e o app baixa para o aparelho
-- (cache offline em AsyncStorage, lógica em
-- expo/src/logica/questoes-offline.ts). Lote novo de questões entra
-- aqui com versao maior e chega ao aparelho no próximo download/
-- atualização, sem novo APK. O banco embutido no app continua como
-- reserva (fallback) para quem nunca baixou.
--
-- Leitura só autenticada: quem faz login é o Clerk (login
-- obrigatório no app); o Supabase valida o token do Clerk como
-- autenticação de terceiros (mesma integração da tabela
-- sincronizacao, ver supabase/schema.sql) e o papel vira
-- authenticated. Anônimo não lê nada. Escrita: nenhuma para
-- authenticated/anon — publicar questão é ato do painel (SQL
-- Editor / service role), nunca do aparelho.

create table if not exists public.questoes (
  id text primary key,
  lei_id text not null,
  numero text not null,
  ref text not null,
  area text not null,
  enunciado text not null,
  alternativas jsonb not null,
  certa int not null,
  porque text not null,
  origem text,
  fonte text,
  versao int not null default 1,
  atualizado_em timestamptz not null default now(),
  constraint questoes_alternativas_lista check (
    jsonb_typeof(alternativas) = 'array'
    and jsonb_array_length(alternativas) between 4 and 5
  ),
  constraint questoes_certa_no_intervalo check (
    certa >= 0 and certa < jsonb_array_length(alternativas)
  ),
  constraint questoes_origem_rotulada check (
    origem is null or origem in ('autoral', 'real')
  ),
  constraint questoes_versao_positiva check (versao >= 1)
);

-- Download por área e atualização incremental por versão são as
-- duas consultas do app; índice para cada uma (e o composto cobre
-- "novas desta área").
create index if not exists questoes_area_idx
  on public.questoes (area);
create index if not exists questoes_versao_idx
  on public.questoes (versao);
create index if not exists questoes_area_versao_idx
  on public.questoes (area, versao);

-- atualizado_em honesto em edição manual pelo painel: qualquer
-- UPDATE carimba a hora, sem depender de quem editou lembrar.
create or replace function public.questoes_tocar_atualizado_em()
returns trigger
language plpgsql
as $$
begin
  new.atualizado_em := now();
  return new;
end;
$$;

drop trigger if exists questoes_tocar_atualizado_em on public.questoes;
create trigger questoes_tocar_atualizado_em
  before update on public.questoes
  for each row execute function public.questoes_tocar_atualizado_em();

alter table public.questoes enable row level security;

-- Só leitura, só com token válido (sub do Clerk presente). Sem
-- policy de insert/update/delete: escrita pelo app é negada pelo
-- RLS mesmo que o grant abaixo fosse ampliado por engano.
drop policy if exists "questoes leitura autenticada" on public.questoes;
create policy "questoes leitura autenticada" on public.questoes
  for select
  to authenticated
  using ((auth.jwt() ->> 'sub') is not null);

-- Privilégios explícitos e mínimos: authenticated só SELECT;
-- anon nada. Revogar antes garante que um grant antigo mais largo
-- não sobreviva a uma reaplicação deste arquivo.
revoke all on public.questoes from anon;
revoke all on public.questoes from authenticated;
grant select on public.questoes to authenticated;
