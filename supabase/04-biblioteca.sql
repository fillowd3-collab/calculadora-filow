-- Biblioteca de projetos (Minha oficina → Biblioteca)
-- Guarda as configurações de cada peça gerada (não o arquivo 3D) e uma miniatura pequena.
create table if not exists public.biblioteca (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  tipo text not null check (tipo in ('chaveiro','letreiro','qrcode','caixas')),
  nome text not null default '' check (char_length(nome) <= 80),
  dados jsonb not null default '{}'::jsonb check (octet_length(dados::text) <= 100000),
  foto text check (foto is null or octet_length(foto) <= 120000),
  criado_em timestamptz not null default now(),
  atualizado_em timestamptz not null default now()
);
create index if not exists biblioteca_user_idx on public.biblioteca (user_id, atualizado_em desc);
alter table public.biblioteca enable row level security;
drop policy if exists "le a propria biblioteca" on public.biblioteca;
drop policy if exists "cria na propria biblioteca" on public.biblioteca;
drop policy if exists "altera a propria biblioteca" on public.biblioteca;
drop policy if exists "apaga da propria biblioteca" on public.biblioteca;
create policy "le a propria biblioteca" on public.biblioteca for select to authenticated using ((select auth.uid()) = user_id);
create policy "cria na propria biblioteca" on public.biblioteca for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "altera a propria biblioteca" on public.biblioteca for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "apaga da propria biblioteca" on public.biblioteca for delete to authenticated using ((select auth.uid()) = user_id);
grant select, insert, update, delete on public.biblioteca to authenticated;

-- no máximo 300 projetos por conta
create or replace function public.limite_biblioteca()
returns trigger language plpgsql security definer set search_path = '' as $$
begin
  if (select count(*) from public.biblioteca where user_id = new.user_id) >= 300 then
    raise exception 'Limite de 300 projetos na biblioteca';
  end if;
  return new;
end $$;
drop trigger if exists limite_biblioteca on public.biblioteca;
create trigger limite_biblioteca before insert on public.biblioteca for each row execute function public.limite_biblioteca();
