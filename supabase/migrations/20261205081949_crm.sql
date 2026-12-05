-- Área de administración dentro de la app: CRM para el personal (reviewer, support, admin).
-- · crm_notes: notas, llamadas y seguimientos por persona (cliente o profesional). Solo el personal
--   las ve; se escriben solo con las funciones de abajo y no se borran (quedan como historial).
-- · crm_dashboard: números del día para el tablero.
-- · crm_people: búsqueda por nombre, correo, celular o id, con filtro cliente/profesional.
-- · crm_person: ficha completa (datos, oficios, pedidos, tickets, deuda y notas).
-- Todo valida public.is_staff() dentro de la función (security definer, como el resto del panel).

create table public.crm_notes (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid not null references public.profiles (id) on delete cascade,
  author_id uuid not null references public.profiles (id),
  kind text not null default 'note' check (kind in ('note', 'call', 'follow_up')),
  body text not null check (char_length(btrim(body)) between 2 and 1000),
  follow_up_at timestamptz,
  done_at timestamptz,
  done_by uuid references public.profiles (id),
  created_at timestamptz not null default now(),
  check (kind <> 'follow_up' or follow_up_at is not null)
);
create index crm_notes_profile_idx on public.crm_notes (profile_id, created_at desc);
create index crm_notes_author_idx on public.crm_notes (author_id);
create index crm_notes_done_by_idx on public.crm_notes (done_by);
create index crm_notes_pending_idx on public.crm_notes (follow_up_at)
  where done_at is null and follow_up_at is not null;

alter table public.crm_notes enable row level security;
grant select on public.crm_notes to authenticated;
create policy "crm: solo personal lee" on public.crm_notes for select to authenticated
  using ((select public.is_staff()));

-- ───────────────────────── Escribir notas ─────────────────────────
create function public.crm_add_note(
  p_profile uuid, p_body text, p_kind text default 'note', p_follow_up_at timestamptz default null
) returns uuid
language plpgsql security definer set search_path = '' as $$
declare v_id uuid;
begin
  if not public.is_staff() then
    raise exception 'Solo el personal de Cerquita usa el CRM' using errcode = '42501';
  end if;
  if not exists (select 1 from public.profiles where id = p_profile) then
    raise exception 'Persona no encontrada' using errcode = 'P0002';
  end if;
  if coalesce(p_kind, '') not in ('note', 'call', 'follow_up') then
    raise exception 'Tipo de nota no válido' using errcode = '22023';
  end if;
  if char_length(btrim(coalesce(p_body, ''))) not between 2 and 1000 then
    raise exception 'Escribe la nota (de 2 a 1000 caracteres)' using errcode = '22023';
  end if;
  if p_kind = 'follow_up' and p_follow_up_at is null then
    raise exception 'Elige cuándo hacer el seguimiento' using errcode = '22023';
  end if;
  if p_follow_up_at is not null and p_follow_up_at < now() - interval '1 day' then
    raise exception 'El seguimiento no puede quedar en el pasado' using errcode = '22023';
  end if;
  insert into public.crm_notes (profile_id, author_id, kind, body, follow_up_at)
  values (p_profile, auth.uid(), p_kind, btrim(p_body), p_follow_up_at)
  returning id into v_id;
  return v_id;
end $$;
revoke execute on function public.crm_add_note(uuid, text, text, timestamptz) from public, anon;
grant execute on function public.crm_add_note(uuid, text, text, timestamptz) to authenticated;

create function public.crm_complete_follow_up(p_note uuid) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if not public.is_staff() then
    raise exception 'Solo el personal de Cerquita usa el CRM' using errcode = '42501';
  end if;
  update public.crm_notes set done_at = now(), done_by = auth.uid()
  where id = p_note and follow_up_at is not null and done_at is null;
  if not found then
    raise exception 'Ese seguimiento ya estaba hecho o no existe' using errcode = 'P0001';
  end if;
end $$;
revoke execute on function public.crm_complete_follow_up(uuid) from public, anon;
grant execute on function public.crm_complete_follow_up(uuid) to authenticated;

-- ───────────────────────── Tablero ─────────────────────────
create function public.crm_dashboard() returns jsonb
language plpgsql stable security definer set search_path = '' as $$
declare
  v_day_start timestamptz := ((now() at time zone 'America/Lima')::date)::timestamp at time zone 'America/Lima';
begin
  if not public.is_staff() then
    raise exception 'Solo el personal de Cerquita usa el CRM' using errcode = '42501';
  end if;
  return jsonb_build_object(
    'jobs_today', (select count(*) from public.jobs where created_at >= v_day_start),
    'active_services', (select count(*) from public.jobs
      where status in ('accepted', 'on_the_way', 'at_home', 'price_renegotiated', 'finished')),
    'open_requests', (select count(*) from public.jobs where status in ('published', 'with_offers')),
    'pending_verifications', (select count(*) from public.pro_trades where status in ('submitted', 'in_review')),
    'open_sos', (select count(*) from public.sos_alerts where status = 'open'),
    'open_tickets', (select count(*) from public.support_tickets where status = 'open'),
    'pending_proofs', (select count(*) from public.payment_proofs where status = 'pending'),
    'follow_ups_due', (select count(*) from public.crm_notes
      where done_at is null and follow_up_at < v_day_start + interval '1 day'),
    'new_people_7d', (select count(*) from public.profiles
      where created_at >= now() - interval '7 days' and deleted_at is null),
    'pros_online', (select count(*) from public.pro_presence where online)
  );
end $$;
revoke execute on function public.crm_dashboard() from public, anon;
grant execute on function public.crm_dashboard() to authenticated;

-- ───────────────────────── Personas ─────────────────────────
create function public.crm_people(p_query text default '', p_role text default null, p_limit int default 30)
returns table (
  id uuid, full_name text, email text, phone text, is_pro boolean, trades_approved int, trades_pending int,
  jobs_count int, rating_avg numeric, rating_count int, open_follow_ups int, suspended boolean,
  deleted boolean, created_at timestamptz, staff_role text
)
language plpgsql stable security definer set search_path = '' as $$
declare
  v_q text := btrim(coalesce(p_query, ''));
  v_digits text := regexp_replace(coalesce(p_query, ''), '\D', '', 'g');
begin
  if not public.is_staff() then
    raise exception 'Solo el personal de Cerquita usa el CRM' using errcode = '42501';
  end if;
  return query
  with people as (
    select p.id, p.full_name, u.email::text as email, p.phone, p.suspended_at, p.deleted_at, p.created_at,
      nullif(u.raw_app_meta_data ->> 'staff_role', '') as staff_role,
      exists (select 1 from public.pro_trades t where t.pro_id = p.id and t.status <> 'draft') as is_pro
    from public.profiles p
    left join auth.users u on u.id = p.id
    where v_q = ''
       or p.full_name ilike '%' || v_q || '%'
       or u.email ilike '%' || v_q || '%'
       or (char_length(v_digits) >= 4 and p.phone like '%' || v_digits || '%')
       or p.id::text = v_q
  )
  select pe.id, pe.full_name, pe.email, pe.phone, pe.is_pro,
    (select count(*)::int from public.pro_trades t
      where t.pro_id = pe.id and t.status in ('approved_observation', 'approved_full')),
    (select count(*)::int from public.pro_trades t
      where t.pro_id = pe.id and t.status in ('submitted', 'in_review', 'needs_info')),
    (select count(*)::int from public.jobs j
      where j.client_id = pe.id or j.accepted_offer_id in (select o.id from public.offers o where o.pro_id = pe.id)),
    (select round(avg(r.stars)::numeric, 1) from public.ratings r where r.to_id = pe.id),
    (select count(*)::int from public.ratings r where r.to_id = pe.id),
    (select count(*)::int from public.crm_notes n
      where n.profile_id = pe.id and n.done_at is null and n.follow_up_at is not null),
    pe.suspended_at is not null, pe.deleted_at is not null, pe.created_at, pe.staff_role
  from people pe
  where p_role is null
     or (p_role = 'pro' and pe.is_pro)
     or (p_role = 'client' and not pe.is_pro)
  order by pe.created_at desc
  limit least(greatest(coalesce(p_limit, 30), 1), 100);
end $$;
revoke execute on function public.crm_people(text, text, int) from public, anon;
grant execute on function public.crm_people(text, text, int) to authenticated;

-- ───────────────────────── Ficha de una persona ─────────────────────────
create function public.crm_person(p_profile uuid) returns jsonb
language plpgsql stable security definer set search_path = '' as $$
declare v jsonb;
begin
  if not public.is_staff() then
    raise exception 'Solo el personal de Cerquita usa el CRM' using errcode = '42501';
  end if;
  select jsonb_build_object(
    'id', p.id, 'full_name', p.full_name, 'email', u.email, 'phone', p.phone, 'active_role', p.active_role,
    'created_at', p.created_at, 'last_sign_in_at', u.last_sign_in_at, 'deleted', p.deleted_at is not null,
    'staff_role', nullif(u.raw_app_meta_data ->> 'staff_role', ''),
    'suspended_reason', case when p.suspended_at is not null then coalesce(p.suspended_reason, 'Suspendido') end,
    'rating_avg', (select round(avg(r.stars)::numeric, 1) from public.ratings r where r.to_id = p.id),
    'rating_count', (select count(*) from public.ratings r where r.to_id = p.id),
    'trades', coalesce((
      select jsonb_agg(jsonb_build_object('id', t.id, 'name', tr.name, 'status', t.status) order by tr.name)
      from public.pro_trades t join public.trades tr on tr.id = t.trade_id
      where t.pro_id = p.id and t.status <> 'draft'), '[]'::jsonb),
    'jobs', coalesce((
      select jsonb_agg(x order by x ->> 'created_at' desc) from (
        select jsonb_build_object('id', j.id, 'description', left(j.description, 90), 'status', j.status,
          'as', case when j.client_id = p.id then 'client' else 'pro' end,
          'price_cents', coalesce(j.final_price_cents, j.offered_price_cents), 'created_at', j.created_at) as x
        from public.jobs j
        where j.client_id = p.id
           or j.accepted_offer_id in (select o.id from public.offers o where o.pro_id = p.id)
        order by j.created_at desc limit 10) s), '[]'::jsonb),
    'tickets', coalesce((
      select jsonb_agg(x order by x ->> 'created_at' desc) from (
        select jsonb_build_object('id', s.id, 'subject', s.subject, 'status', s.status, 'created_at', s.created_at) as x
        from public.support_tickets s where s.user_id = p.id order by s.created_at desc limit 5) s), '[]'::jsonb),
    'debt', (select jsonb_build_object('pending_cents', d.pending_cents, 'paused', d.paused)
      from private.pro_debt_at(p.id, now()) d),
    'notes', coalesce((
      select jsonb_agg(jsonb_build_object('id', n.id, 'kind', n.kind, 'body', n.body,
          'follow_up_at', n.follow_up_at, 'done_at', n.done_at, 'created_at', n.created_at,
          'author', coalesce(a.full_name, 'Personal')) order by n.created_at desc)
      from public.crm_notes n left join public.profiles a on a.id = n.author_id
      where n.profile_id = p.id), '[]'::jsonb)
  ) into v
  from public.profiles p left join auth.users u on u.id = p.id
  where p.id = p_profile;
  if v is null then
    raise exception 'Persona no encontrada' using errcode = 'P0002';
  end if;
  return v;
end $$;
revoke execute on function public.crm_person(uuid) from public, anon;
grant execute on function public.crm_person(uuid) to authenticated;

-- ───────────────────────── Seguimientos pendientes ─────────────────────────
create function public.crm_follow_ups() returns table (
  id uuid, profile_id uuid, full_name text, body text, follow_up_at timestamptz, author text
)
language plpgsql stable security definer set search_path = '' as $$
begin
  if not public.is_staff() then
    raise exception 'Solo el personal de Cerquita usa el CRM' using errcode = '42501';
  end if;
  return query
  select n.id, n.profile_id, coalesce(p.full_name, 'Sin nombre'), n.body, n.follow_up_at, coalesce(a.full_name, 'Personal')
  from public.crm_notes n
  join public.profiles p on p.id = n.profile_id
  left join public.profiles a on a.id = n.author_id
  where n.done_at is null and n.follow_up_at is not null
  order by n.follow_up_at
  limit 100;
end $$;
revoke execute on function public.crm_follow_ups() from public, anon;
grant execute on function public.crm_follow_ups() to authenticated;
