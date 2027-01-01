-- Lexia — schema Supabase (etapa 6). Rodar no SQL Editor do projeto.
-- Um pacote de sincronização por usuário (mesmo PacoteSync do app),
-- com RLS: cada usuário só enxerga e altera a própria linha.
create table if not exists public.sincronizacao (
  usuario_id uuid primary key references auth.users (id) on delete cascade,
  pacote jsonb not null,
  atualizado_em timestamptz not null default now()
);
alter table public.sincronizacao enable row level security;
drop policy if exists "propria linha select" on public.sincronizacao;
drop policy if exists "propria linha insert" on public.sincronizacao;
drop policy if exists "propria linha update" on public.sincronizacao;
create policy "propria linha select" on public.sincronizacao
  for select using (auth.uid() = usuario_id);
create policy "propria linha insert" on public.sincronizacao
  for insert with check (auth.uid() = usuario_id);
create policy "propria linha update" on public.sincronizacao
  for update using (auth.uid() = usuario_id) with check (auth.uid() = usuario_id);
