-- Filow / makernova.com.br — contas de usuário
-- Cada pessoa só lê e grava os próprios dados (RLS).
-- Estatísticas somadas só para administradores.

create table if not exists public.dados_usuario (
  user_id uuid primary key references auth.users(id) on delete cascade,
  filamentos jsonb not null default '[]'::jsonb,
  impressoras jsonb not null default '[]'::jsonb,
  padrao jsonb not null default '{}'::jsonb,
  projetos jsonb not null default '[]'::jsonb,
  atualizado_em timestamptz not null default now()
);
alter table public.dados_usuario enable row level security;

drop policy if exists "le os proprios dados" on public.dados_usuario;
drop policy if exists "cria os proprios dados" on public.dados_usuario;
drop policy if exists "altera os proprios dados" on public.dados_usuario;
drop policy if exists "apaga os proprios dados" on public.dados_usuario;
create policy "le os proprios dados" on public.dados_usuario for select to authenticated using ((select auth.uid()) = user_id);
create policy "cria os proprios dados" on public.dados_usuario for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "altera os proprios dados" on public.dados_usuario for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "apaga os proprios dados" on public.dados_usuario for delete to authenticated using ((select auth.uid()) = user_id);
grant select, insert, update, delete on public.dados_usuario to authenticated;

create table if not exists public.perfis (
  user_id uuid primary key references auth.users(id) on delete cascade,
  email text,
  aceite_privacidade_em timestamptz,
  criado_em timestamptz not null default now()
);
alter table public.perfis enable row level security;
drop policy if exists "le o proprio perfil" on public.perfis;
create policy "le o proprio perfil" on public.perfis for select to authenticated using ((select auth.uid()) = user_id);
grant select on public.perfis to authenticated;

create or replace function public.novo_usuario()
returns trigger language plpgsql security definer set search_path = '' as $$
begin
  insert into public.perfis (user_id, email, aceite_privacidade_em)
  values (new.id, new.email,
          case when (new.raw_user_meta_data->>'aceite_privacidade') = 'true' then now() else null end)
  on conflict (user_id) do nothing;
  return new;
end $$;
drop trigger if exists ao_criar_usuario on auth.users;
create trigger ao_criar_usuario after insert on auth.users
  for each row execute function public.novo_usuario();

create table if not exists public.admins (
  user_id uuid primary key references auth.users(id) on delete cascade
);
alter table public.admins enable row level security;
revoke all on public.admins from anon, authenticated;

create or replace function public.eh_admin()
returns boolean language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.admins where user_id = (select auth.uid()));
$$;

create or replace function public.estatisticas()
returns jsonb language plpgsql stable security definer set search_path = '' as $$
declare r jsonb;
begin
  if not public.eh_admin() then raise exception 'acesso negado'; end if;
  select jsonb_build_object(
    'usuarios', (select count(*) from auth.users),
    'ativos_30d', (select count(*) from auth.users where last_sign_in_at > now() - interval '30 days'),
    'novos_30d', (select count(*) from auth.users where created_at > now() - interval '30 days'),
    'projetos', (select coalesce(sum(jsonb_array_length(projetos)),0) from public.dados_usuario),
    'impressoras', coalesce((select jsonb_agg(t order by t.usuarios desc, t.unidades desc) from (
        select split_part(i->>'nome', ' – ', 1) as modelo, count(*) as unidades, count(distinct d.user_id) as usuarios
        from public.dados_usuario d, jsonb_array_elements(d.impressoras) i
        group by 1 order by 3 desc, 2 desc limit 40) t), '[]'::jsonb),
    'filamentos', coalesce((select jsonb_agg(t order by t.usuarios desc, t.cadastros desc) from (
        select coalesce(nullif(f->>'tipo',''),'Outro') as tipo, count(*) as cadastros, count(distinct d.user_id) as usuarios
        from public.dados_usuario d, jsonb_array_elements(d.filamentos) f
        group by 1 order by 3 desc, 2 desc limit 40) t), '[]'::jsonb),
    'usados_em_projetos', coalesce((select jsonb_agg(t order by t.projetos desc) from (
        select coalesce(nullif(l->>'tipo',''), nullif(l->>'nome',''), 'Outro') as filamento, count(*) as projetos
        from public.dados_usuario d, jsonb_array_elements(d.projetos) p, jsonb_array_elements(p->'o'->'linhas') l
        group by 1 order by 2 desc limit 30) t), '[]'::jsonb)
  ) into r;
  return r;
end $$;

revoke execute on function public.eh_admin() from public, anon;
revoke execute on function public.estatisticas() from public, anon;
revoke execute on function public.novo_usuario() from public, anon, authenticated;
grant execute on function public.eh_admin() to authenticated;
grant execute on function public.estatisticas() to authenticated;
