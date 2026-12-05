-- Ingreso por correo y Google. Antes el hook solo dejaba entrar con celular peruano (+51 9XX XXX XXX).
-- · Con celular: se mantiene la regla de celular peruano.
-- · Sin celular (correo o Google): se acepta cualquier correo con formato válido. El perfil se crea
--   igual (profiles.phone queda vacío). Un correo nunca se usa para SMS.
-- Solo reemplaza dos funciones: no toca datos ni permisos (CREATE OR REPLACE conserva los grants).

create or replace function public.hook_before_user_created(event jsonb) returns jsonb
language plpgsql stable set search_path = '' as $$
declare
  v_phone text := coalesce(event -> 'user' ->> 'phone', '');
  v_email text := lower(btrim(coalesce(event -> 'user' ->> 'email', '')));
begin
  if v_phone <> '' then
    if regexp_replace(v_phone, '\D', '', 'g') !~ '^519\d{8}$' then
      return jsonb_build_object('error', jsonb_build_object('http_code', 403,
        'message', 'Solo se aceptan celulares peruanos (+51 9XX XXX XXX).'));
    end if;
    return '{}'::jsonb;
  end if;
  if v_email = '' then
    return jsonb_build_object('error', jsonb_build_object('http_code', 403,
      'message', 'Ingresa con tu correo o con Google.'));
  end if;
  if v_email !~ '^[a-z0-9._%+-]+@[a-z0-9-]+(\.[a-z0-9-]+)*\.[a-z]{2,}$' or char_length(v_email) > 254 then
    return jsonb_build_object('error', jsonb_build_object('http_code', 403,
      'message', 'Escribe un correo válido.'));
  end if;
  return '{}'::jsonb;
end $$;

-- Eliminar cuenta: además del celular, borra el correo y la identidad de Google.
create or replace function public.delete_my_account() returns void
language plpgsql security definer set search_path = '' as $$
declare v_uid uuid := (select auth.uid());
begin
  if v_uid is null then
    raise exception 'Inicia sesión para eliminar tu cuenta' using errcode = '42501';
  end if;
  if exists (
    select 1 from public.jobs j
    where private.is_active_service(j.status) and (j.client_id = v_uid or private.job_assigned_pro_id(j.id) = v_uid)
  ) then
    raise exception 'Tienes un servicio en curso. Termínalo o cancélalo antes de eliminar tu cuenta.' using errcode = 'P0001';
  end if;
  update public.jobs set status = 'cancelled', cancelled_by = v_uid, cancel_reason = 'Cuenta eliminada', cancelled_at = now()
  where client_id = v_uid and status in ('published', 'with_offers');
  update public.offers set status = 'withdrawn' where pro_id = v_uid and status = 'pending';
  delete from public.trusted_contacts where user_id = v_uid;
  delete from public.pro_presence where pro_id = v_uid;
  delete from public.verification_documents where pro_id = v_uid;
  delete from public.pro_identity where pro_id = v_uid;
  delete from public.pro_background_checks b using public.pro_trades pt
  where pt.id = b.pro_trade_id and pt.pro_id = v_uid;
  update public.pro_trades set status = 'suspended', reason = 'Cuenta eliminada' where pro_id = v_uid;
  update public.jobs set exact_address = 'Dirección eliminada', photos = '{}' where client_id = v_uid;
  update public.ratings set comment = null where from_id = v_uid;
  delete from public.job_messages where sender_id = v_uid;
  update public.profiles set full_name = null, phone = null, avatar_url = null, deleted_at = now() where id = v_uid;
  -- Con ingreso por correo o Google también se borra el correo y la identidad de Google (Ley 29733),
  -- y así la persona puede volver a registrarse con el mismo correo si quiere.
  update auth.users set phone = null, phone_confirmed_at = null, email = null, email_confirmed_at = null,
    raw_user_meta_data = '{}'::jsonb, banned_until = 'infinity', updated_at = now()
  where id = v_uid;
  delete from auth.identities where user_id = v_uid;
  delete from auth.refresh_tokens where user_id = v_uid::text;
  delete from auth.sessions where user_id = v_uid;
end $$;
