-- Fotos de perfil: cada pessoa só mexe na própria pasta avatares/<id>/
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('avatares', 'avatares', true, 1048576, array['image/jpeg','image/png','image/webp'])
on conflict (id) do update set public = true, file_size_limit = 1048576, allowed_mime_types = array['image/jpeg','image/png','image/webp'];

drop policy if exists "avatar envia o proprio" on storage.objects;
drop policy if exists "avatar troca o proprio" on storage.objects;
drop policy if exists "avatar apaga o proprio" on storage.objects;
drop policy if exists "avatar ve o proprio" on storage.objects;
create policy "avatar envia o proprio" on storage.objects for insert to authenticated
  with check (bucket_id = 'avatares' and (storage.foldername(name))[1] = (select auth.uid())::text);
create policy "avatar troca o proprio" on storage.objects for update to authenticated
  using (bucket_id = 'avatares' and (storage.foldername(name))[1] = (select auth.uid())::text);
create policy "avatar apaga o proprio" on storage.objects for delete to authenticated
  using (bucket_id = 'avatares' and (storage.foldername(name))[1] = (select auth.uid())::text);
create policy "avatar ve o proprio" on storage.objects for select to authenticated
  using (bucket_id = 'avatares' and (storage.foldername(name))[1] = (select auth.uid())::text);

-- Excluir a própria conta (LGPD): apaga o usuário e, em cascata, perfis e dados_usuario
create or replace function public.excluir_minha_conta()
returns void language plpgsql security definer set search_path = '' as $$
begin
  if (select auth.uid()) is null then raise exception 'não autenticado'; end if;
  delete from auth.users where id = (select auth.uid());
end $$;
revoke all on function public.excluir_minha_conta() from public, anon;
grant execute on function public.excluir_minha_conta() to authenticated;
