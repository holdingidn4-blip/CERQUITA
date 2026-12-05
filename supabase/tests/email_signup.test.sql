-- Ingreso por correo y Google: el hook deja entrar sin celular, pero mantiene la regla de celular peruano.
begin;
create extension if not exists pgtap with schema extensions;
select plan(10);
set local client_min_messages = warning;

select is(public.hook_before_user_created('{"user":{"email":"ana@ejemplo.pe"}}'::jsonb), '{}'::jsonb,
  'un correo válido entra sin celular (Google o código por correo)');
select is(public.hook_before_user_created('{"user":{"email":"  Ana@Ejemplo.PE "}}'::jsonb), '{}'::jsonb,
  'el correo se normaliza (mayúsculas y espacios)');
select ok(public.hook_before_user_created('{"user":{"email":"ana@ejemplo"}}'::jsonb) ? 'error',
  'un correo sin dominio completo se rechaza');
select ok(public.hook_before_user_created('{"user":{}}'::jsonb) ? 'error',
  'sin celular ni correo no hay cuenta');
select is(public.hook_before_user_created('{"user":{"phone":"51900000001"}}'::jsonb), '{}'::jsonb,
  'un celular peruano sigue entrando');
select ok(public.hook_before_user_created('{"user":{"phone":"51812345678"}}'::jsonb) ? 'error',
  'un celular que no empieza con 9 se rechaza');
select ok(public.hook_before_user_created('{"user":{"phone":"14155550100"}}'::jsonb) ? 'error',
  'un celular de otro país se rechaza');

-- Eliminar cuenta borra el correo y la identidad de Google (no queda el dato personal).
insert into auth.users (id, instance_id, aud, role, email, email_confirmed_at, raw_app_meta_data, raw_user_meta_data, created_at, updated_at)
values ('00000000-0000-0000-0000-0000000e0001', '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated',
  'borrar@ejemplo.pe', now(), '{}', '{"full_name":"Borra Me"}', now(), now());
insert into auth.identities (id, user_id, provider, provider_id, identity_data, created_at, updated_at)
values (gen_random_uuid(), '00000000-0000-0000-0000-0000000e0001', 'google', 'g-123',
  '{"email":"borrar@ejemplo.pe","sub":"g-123"}', now(), now());
set local role authenticated;
set local request.jwt.claims = '{"sub":"00000000-0000-0000-0000-0000000e0001","role":"authenticated"}';
select lives_ok('select public.delete_my_account()', 'una cuenta de correo se puede eliminar');
reset role;
select is((select coalesce(email, '') from auth.users where id = '00000000-0000-0000-0000-0000000e0001'), '',
  'al eliminar la cuenta se borra el correo');
select is((select count(*)::int from auth.identities where user_id = '00000000-0000-0000-0000-0000000e0001'), 0,
  'al eliminar la cuenta se borra la identidad de Google');

select * from finish();
rollback;
