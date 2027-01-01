-- Lexia — schema Supabase (etapa 8, Clerk como autenticação de
-- terceiros; 0.5.1 acrescenta DELETE da própria linha para a
-- exclusão de conta apagar a sincronização antes do user.delete()).
-- APLICAR NO PAINEL: rodar este arquivo inteiro no SQL Editor do
-- projeto lexia no painel do Supabase — o app não aplica schema e
-- não há chave de serviço no aparelho/repo. Enquanto a policy/grant
-- DELETE não forem aplicados no painel, o app detecta que nada foi
-- apagado e NÃO exclui a conta, dizendo isso na tela.
-- Idempotente: pode rodar de novo sem quebrar.
--
-- Quem faz o login é o Clerk (Google pronto + código por e-mail);
-- o Supabase valida o token do Clerk (integração de terceiros com o
-- domínio eminent-gnat-7273.clerk.accounts.dev, ativada no painel em
-- Authentication > Third-party auth). O id do usuário no Clerk é
-- texto (user_...), por isso usuario_id é text e a política compara
-- com o sub do token, não com auth.uid() (que é uuid do Supabase
-- Auth). Um pacote de sincronização por usuário, RLS: cada usuário
-- só enxerga e altera a própria linha.
create table if not exists public.sincronizacao (
  usuario_id text primary key,
  pacote jsonb not null,
  atualizado_em timestamptz not null default now()
);

-- As políticas antigas dependem de usuario_id e precisam sair
-- antes da conversão de tipo (erro 0A000 provado no painel em
-- 2027-01-01). Elas são recriadas abaixo, já no formato Clerk.
drop policy if exists "propria linha select" on public.sincronizacao;
drop policy if exists "propria linha insert" on public.sincronizacao;
drop policy if exists "propria linha update" on public.sincronizacao;
drop policy if exists "propria linha delete" on public.sincronizacao;

-- Migração da etapa 6 (usuario_id uuid ligado a auth.users) para
-- texto do Clerk, se a tabela antiga ainda estiver nesse formato.
do $$
begin
  if exists (
    select 1 from information_schema.columns
    where table_schema = 'public' and table_name = 'sincronizacao'
      and column_name = 'usuario_id' and data_type = 'uuid'
  ) then
    alter table public.sincronizacao
      drop constraint if exists sincronizacao_usuario_id_fkey;
    alter table public.sincronizacao
      alter column usuario_id type text using usuario_id::text;
  end if;
end $$;

alter table public.sincronizacao enable row level security;
drop policy if exists "propria linha select" on public.sincronizacao;
drop policy if exists "propria linha insert" on public.sincronizacao;
drop policy if exists "propria linha update" on public.sincronizacao;
drop policy if exists "propria linha delete" on public.sincronizacao;
create policy "propria linha select" on public.sincronizacao
  for select using ((auth.jwt() ->> 'sub') = usuario_id);
create policy "propria linha insert" on public.sincronizacao
  for insert with check ((auth.jwt() ->> 'sub') = usuario_id);
create policy "propria linha update" on public.sincronizacao
  for update using ((auth.jwt() ->> 'sub') = usuario_id)
  with check ((auth.jwt() ->> 'sub') = usuario_id);
-- 0.5.1: o dono apaga a própria linha ao excluir a conta; ninguém
-- apaga a linha de outro (sub do token do Clerk = usuario_id).
create policy "propria linha delete" on public.sincronizacao
  for delete using ((auth.jwt() ->> 'sub') = usuario_id);

-- Privilégios explícitos: quem acessa é o papel authenticated (token
-- do Clerk); o RLS acima decide a linha. Anônimo não ganha nada.
grant select, insert, update, delete on public.sincronizacao to authenticated;
