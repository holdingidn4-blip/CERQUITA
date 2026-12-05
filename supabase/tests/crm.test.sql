-- CRM del área de administración: solo el personal ve y escribe notas; búsqueda, ficha y tablero.
begin;
create extension if not exists pgtap with schema extensions;
select plan(25);
set local client_min_messages = warning;

create function pg_temp.as_user(p uuid, p_staff text default null) returns void
language plpgsql as $$
begin
  perform set_config('request.jwt.claims', json_build_object(
    'sub', p, 'role', 'authenticated',
    'app_metadata', case when p_staff is null then '{}'::json else json_build_object('staff_role', p_staff) end
  )::text, true);
  execute 'set local role authenticated';
end $$;
create function pg_temp.as_postgres() returns void
language plpgsql as $$
begin
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
end $$;

\set c '\'c7000000-0000-0000-0000-000000000001\'::uuid'
\set p '\'c7000000-0000-0000-0000-000000000002\'::uuid'
\set s '\'c7000000-0000-0000-0000-000000000009\'::uuid'
insert into auth.users (id, email, aud, role) values
  (:c, 'rosa.crm@ejemplo.pe', 'authenticated', 'authenticated'),
  (:p, 'pedro.crm@ejemplo.pe', 'authenticated', 'authenticated'),
  (:s, 'soporte.crm@ejemplo.pe', 'authenticated', 'authenticated');
update public.profiles set full_name = 'Rosa Crm' where id = :c;
update public.profiles set full_name = 'Pedro Crm' where id = :p;
update public.profiles set full_name = 'Sofía Soporte' where id = :s;
insert into public.pro_trades (pro_id, trade_id, status)
values (:p, (select id from public.trades where slug = 'gasfiteria'), 'submitted');

-- ───────── Permisos ─────────
select ok(not has_function_privilege('anon', 'public.crm_add_note(uuid, text, text, timestamptz)', 'execute'),
  'anon no escribe en el CRM');
select ok(not has_function_privilege('anon', 'public.crm_people(text, text, int)', 'execute'),
  'anon no busca personas');
select pg_temp.as_user(:c);
select throws_ok(format('select public.crm_add_note(%L, %L)', :c, 'Hola'), '42501', null,
  'un cliente no escribe notas');
select throws_ok('select public.crm_dashboard()', '42501', null, 'un cliente no ve el tablero');
select throws_ok('select * from public.crm_people()', '42501', null, 'un cliente no busca personas');
select throws_ok(format('select public.crm_person(%L)', :p), '42501', null, 'un cliente no ve fichas');
select throws_ok(format('insert into public.crm_notes (profile_id, author_id, body) values (%L, %L, %L)', :c, :c, 'x y'),
  '42501', null, 'nadie inserta notas directo en la tabla');

-- ───────── El personal escribe notas y seguimientos ─────────
select pg_temp.as_user(:s, 'support');
select isnt(public.crm_add_note(:c, 'Llamé: quiere un gasfitero los sábados', 'call'), null,
  'soporte registra una llamada');
select isnt(public.crm_add_note(:p, 'Pedirle la foto del DNI más nítida', 'follow_up', now() + interval '1 hour'), null,
  'soporte agenda un seguimiento');
select throws_ok(format('select public.crm_add_note(%L, %L, %L)', :p, 'Sin fecha', 'follow_up'), '22023', null,
  'un seguimiento necesita fecha');
select throws_ok(format('select public.crm_add_note(%L, %L)', :p, ' '), '22023', null, 'la nota no puede estar vacía');
select throws_ok(format('select public.crm_add_note(%L, %L, %L)', :p, 'Tipo raro', 'spam'), '22023', null,
  'solo nota, llamada o seguimiento');
select throws_ok(format('select public.crm_add_note(%L, %L, %L, %L)', :p, 'Ayer', 'follow_up', now() - interval '3 days'),
  '22023', null, 'el seguimiento no queda en el pasado');
select is((select count(*)::int from public.crm_notes where profile_id in (:c, :p)), 2, 'el personal lee las notas');

-- ───────── Búsqueda, ficha y tablero ─────────
select is((select full_name from public.crm_people('rosa.crm@')), 'Rosa Crm', 'busca por correo');
select is((select count(*)::int from public.crm_people('crm', 'pro')), 1, 'filtra profesionales');
select ok((select not is_pro from public.crm_people('Rosa Crm')), 'Rosa aparece como cliente');
select is((select staff_role from public.crm_people('99999999-9999-9999-9999-999999999999')), 'reviewer',
  'el personal aparece con su rol');
select is((select trades_pending from public.crm_people('Pedro Crm')), 1, 'muestra oficios por revisar');
select is((select open_follow_ups from public.crm_people('Pedro Crm')), 1, 'muestra seguimientos abiertos');
select is(public.crm_person(:p) ->> 'email', 'pedro.crm@ejemplo.pe', 'la ficha trae el correo');
select is(jsonb_array_length(public.crm_person(:p) -> 'notes'), 1, 'la ficha trae las notas');
select ok((public.crm_dashboard() ->> 'follow_ups_due')::int >= 1, 'el tablero cuenta seguimientos del día');

select lives_ok(format('select public.crm_complete_follow_up(%L)',
  (select id from public.crm_notes where profile_id = :p)), 'soporte marca el seguimiento como hecho');
select throws_ok(format('select public.crm_complete_follow_up(%L)',
  (select id from public.crm_notes where profile_id = :p)), 'P0001', null, 'no se completa dos veces');

select pg_temp.as_postgres();
select * from finish();
rollback;
