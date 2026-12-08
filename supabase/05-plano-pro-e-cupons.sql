-- Plano Filow Pro (mensal/anual) e cupons
-- Grátis: só a calculadora com valores digitados à mão. Todo o resto exige o plano ativo.
-- Pagamento online ainda não conectado: o plano é liberado por cupom de meses grátis
-- ou por um administrador (liberar_plano). Quando a plataforma de pagamento entrar,
-- ela chama registrar_pagamento() pelo servidor.

-- ---------- assinaturas ----------
create table if not exists public.assinaturas (
  user_id uuid primary key references auth.users(id) on delete cascade,
  plano text,                                -- 'mensal' | 'anual' | 'cortesia'
  valido_ate timestamptz,
  origem text,                               -- 'cupom:CODIGO' | 'admin' | 'pagamento'
  atualizado_em timestamptz not null default now()
);
alter table public.assinaturas enable row level security;
drop policy if exists "le a propria assinatura" on public.assinaturas;
create policy "le a propria assinatura" on public.assinaturas for select to authenticated using ((select auth.uid()) = user_id);
revoke insert, update, delete on public.assinaturas from anon, authenticated;
grant select on public.assinaturas to authenticated;

-- ---------- cupons ----------
create table if not exists public.cupons (
  codigo text primary key check (codigo ~ '^[A-Z0-9_-]{3,30}$'),
  tipo text not null check (tipo in ('desconto','meses')),
  valor numeric not null check (valor > 0),  -- desconto: % (1 a 100) | meses: 1 a 24
  plano text check (plano in ('mensal','anual')),  -- null = vale para os dois (só desconto)
  usos_max int check (usos_max is null or usos_max > 0),
  usos int not null default 0,
  valido_ate timestamptz,
  ativo boolean not null default true,
  nota text,                                 -- ex.: "clientes de filamento", "comprou impressora"
  criado_em timestamptz not null default now(),
  check ((tipo = 'desconto' and valor <= 100) or (tipo = 'meses' and valor <= 24))
);
alter table public.cupons enable row level security;
revoke all on public.cupons from anon, authenticated;

create table if not exists public.cupons_usados (
  codigo text not null references public.cupons(codigo) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  usado_em timestamptz not null default now(),
  primary key (codigo, user_id)
);
alter table public.cupons_usados enable row level security;
revoke all on public.cupons_usados from anon, authenticated;

-- ---------- funções ----------
create or replace function public.meu_plano()
returns jsonb language sql stable security definer set search_path = '' as $$
  select jsonb_build_object(
    'admin', public.eh_admin(),
    'plano', a.plano,
    'valido_ate', a.valido_ate,
    'ativo', public.eh_admin() or coalesce(a.valido_ate > now(), false))
  from (select 1) x left join public.assinaturas a on a.user_id = (select auth.uid());
$$;

create or replace function public.tem_plano()
returns boolean language sql stable security definer set search_path = '' as $$
  select coalesce((public.meu_plano()->>'ativo')::boolean, false);
$$;

-- soma dias ao plano (a partir de hoje ou do fim do plano atual, o que for maior)
create or replace function public.estender_plano(p_user uuid, p_dias int, p_plano text, p_origem text)
returns timestamptz language plpgsql security definer set search_path = '' as $$
declare fim timestamptz;
begin
  insert into public.assinaturas as a (user_id, plano, valido_ate, origem, atualizado_em)
  values (p_user, p_plano, now() + make_interval(days => p_dias), p_origem, now())
  on conflict (user_id) do update
    set valido_ate = greatest(now(), coalesce(a.valido_ate, now())) + make_interval(days => p_dias),
        plano = case when p_plano = 'cortesia' and a.plano in ('mensal','anual') then a.plano else p_plano end,
        origem = p_origem, atualizado_em = now()
  returning valido_ate into fim;
  return fim;
end $$;

-- confere um cupom sem usar (para mostrar o desconto antes de pagar)
create or replace function public.verificar_cupom(p_codigo text)
returns jsonb language plpgsql stable security definer set search_path = '' as $$
declare c public.cupons; cod text := upper(trim(p_codigo));
begin
  if (select auth.uid()) is null then return jsonb_build_object('ok', false, 'motivo', 'Entre na sua conta para usar um cupom.'); end if;
  select * into c from public.cupons where codigo = cod;
  if not found or not c.ativo then return jsonb_build_object('ok', false, 'motivo', 'Cupom não encontrado.'); end if;
  if c.valido_ate is not null and c.valido_ate < now() then return jsonb_build_object('ok', false, 'motivo', 'Este cupom expirou.'); end if;
  if c.usos_max is not null and c.usos >= c.usos_max then return jsonb_build_object('ok', false, 'motivo', 'Este cupom já foi usado o máximo de vezes.'); end if;
  if exists (select 1 from public.cupons_usados where codigo = cod and user_id = (select auth.uid())) then
    return jsonb_build_object('ok', false, 'motivo', 'Você já usou este cupom.'); end if;
  return jsonb_build_object('ok', true, 'codigo', c.codigo, 'tipo', c.tipo, 'valor', c.valor, 'plano', c.plano);
end $$;

-- usa um cupom de meses grátis (o de desconto é usado no pagamento)
create or replace function public.resgatar_cupom(p_codigo text)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare v jsonb; cod text := upper(trim(p_codigo)); fim timestamptz; uid uuid := (select auth.uid());
begin
  v := public.verificar_cupom(cod);
  if not (v->>'ok')::boolean then return v; end if;
  if v->>'tipo' <> 'meses' then return jsonb_build_object('ok', true, 'tipo', 'desconto', 'valor', v->'valor', 'plano', v->'plano', 'codigo', cod); end if;
  update public.cupons set usos = usos + 1 where codigo = cod and (usos_max is null or usos < usos_max);
  if not found then return jsonb_build_object('ok', false, 'motivo', 'Este cupom já foi usado o máximo de vezes.'); end if;
  insert into public.cupons_usados (codigo, user_id) values (cod, uid);
  fim := public.estender_plano(uid, ((v->>'valor')::numeric * 30)::int, 'cortesia', 'cupom:' || cod);
  return jsonb_build_object('ok', true, 'tipo', 'meses', 'valor', v->'valor', 'valido_ate', fim);
end $$;

-- ---------- administração (só quem está em public.admins) ----------
create or replace function public.admin_cupons()
returns jsonb language plpgsql stable security definer set search_path = '' as $$
begin
  if not public.eh_admin() then raise exception 'acesso negado'; end if;
  return coalesce((select jsonb_agg(to_jsonb(c) order by c.criado_em desc) from public.cupons c), '[]'::jsonb);
end $$;

create or replace function public.admin_salvar_cupom(p jsonb)
returns void language plpgsql security definer set search_path = '' as $$
begin
  if not public.eh_admin() then raise exception 'acesso negado'; end if;
  insert into public.cupons (codigo, tipo, valor, plano, usos_max, valido_ate, ativo, nota)
  values (upper(trim(p->>'codigo')), p->>'tipo', (p->>'valor')::numeric, nullif(p->>'plano',''),
          nullif(p->>'usos_max','')::int, nullif(p->>'valido_ate','')::timestamptz, coalesce((p->>'ativo')::boolean, true), nullif(p->>'nota',''))
  on conflict (codigo) do update set tipo = excluded.tipo, valor = excluded.valor, plano = excluded.plano,
    usos_max = excluded.usos_max, valido_ate = excluded.valido_ate, ativo = excluded.ativo, nota = excluded.nota;
end $$;

create or replace function public.admin_excluir_cupom(p_codigo text)
returns void language plpgsql security definer set search_path = '' as $$
begin
  if not public.eh_admin() then raise exception 'acesso negado'; end if;
  delete from public.cupons where codigo = upper(trim(p_codigo));
end $$;

-- libera o plano por e-mail (cortesia, Pix recebido por fora etc.)
-- No SQL Editor: select public.liberar_plano('email@cliente.com', 30);
create or replace function public.liberar_plano(p_email text, p_dias int, p_plano text default 'cortesia')
returns timestamptz language plpgsql security definer set search_path = '' as $$
declare uid uuid;
begin
  if (select auth.uid()) is not null and not public.eh_admin() then raise exception 'acesso negado'; end if;
  select id into uid from auth.users where lower(email) = lower(trim(p_email));
  if uid is null then raise exception 'Nenhuma conta com o e-mail %', p_email; end if;
  return public.estender_plano(uid, p_dias, p_plano, 'admin');
end $$;

create or replace function public.admin_assinantes()
returns jsonb language plpgsql stable security definer set search_path = '' as $$
begin
  if not public.eh_admin() then raise exception 'acesso negado'; end if;
  return coalesce((select jsonb_agg(jsonb_build_object('email', u.email, 'plano', a.plano, 'valido_ate', a.valido_ate, 'origem', a.origem) order by a.valido_ate desc)
    from public.assinaturas a join auth.users u on u.id = a.user_id), '[]'::jsonb);
end $$;

revoke execute on function public.meu_plano(), public.tem_plano(), public.verificar_cupom(text), public.resgatar_cupom(text),
  public.admin_cupons(), public.admin_salvar_cupom(jsonb), public.admin_excluir_cupom(text), public.liberar_plano(text,int,text),
  public.admin_assinantes(), public.estender_plano(uuid,int,text,text) from public, anon;
revoke execute on function public.estender_plano(uuid,int,text,text) from authenticated;
grant execute on function public.meu_plano(), public.tem_plano(), public.verificar_cupom(text), public.resgatar_cupom(text),
  public.admin_cupons(), public.admin_salvar_cupom(jsonb), public.admin_excluir_cupom(text), public.liberar_plano(text,int,text),
  public.admin_assinantes() to authenticated;

-- biblioteca: guardar projetos exige o plano
drop policy if exists "cria na propria biblioteca" on public.biblioteca;
drop policy if exists "altera a propria biblioteca" on public.biblioteca;
create policy "cria na propria biblioteca" on public.biblioteca for insert to authenticated with check ((select auth.uid()) = user_id and public.tem_plano());
create policy "altera a propria biblioteca" on public.biblioteca for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id and public.tem_plano());
