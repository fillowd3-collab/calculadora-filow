-- Registro de manutenções das impressoras (Minha oficina)
alter table public.dados_usuario add column if not exists manutencao jsonb not null default '{}'::jsonb;
