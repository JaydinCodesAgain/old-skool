-- Run only in a test database after the migration. No real personal data.
-- Rolls back all synthetic rows and rate-limit counters.
begin;
do $$
declare i integer; allowed boolean; v_created boolean; v_ref text;
begin
  if has_table_privilege('anon', 'public.old_school_submissions', 'SELECT') or
     has_table_privilege('authenticated', 'public.old_school_submissions', 'SELECT') or
     has_function_privilege('anon', 'public.old_school_accept_submission(uuid,text,jsonb)', 'EXECUTE') or
     has_function_privilege('authenticated', 'public.old_school_take_rate_limit(text)', 'EXECUTE') then
    raise exception 'Unexpected public privileges';
  end if;
  delete from public.old_school_rate_limits where bucket = repeat('f',64);
  for i in 1..11 loop
    select public.old_school_take_rate_limit(repeat('f',64)) into allowed;
    if allowed is distinct from (i <= 10) then raise exception 'Unexpected rate decision at %', i; end if;
  end loop;
  update public.old_school_rate_limits set expires_at = now() - interval '1 second' where bucket = repeat('f',64);
  if not public.old_school_take_rate_limit(repeat('f',64)) then raise exception 'Expired bucket did not reset'; end if;
  select reference_id, created into v_ref, v_created from public.old_school_accept_submission('00000000-0000-4000-8000-000000000001','OS-SMOKE-TEST','{"type":"contact","message":"Synthetic test"}'::jsonb);
  if v_ref is distinct from 'OS-SMOKE-TEST' or v_created is distinct from true then raise exception 'Initial insert failed'; end if;
  select reference_id, created into v_ref, v_created from public.old_school_accept_submission('00000000-0000-4000-8000-000000000001','OS-SMOKE-RETRY','{"type":"contact","message":"Synthetic test"}'::jsonb);
  if v_ref is distinct from 'OS-SMOKE-TEST' or v_created is distinct from false then raise exception 'Retry was not idempotent'; end if;
  if exists(select 1 from public.old_school_accept_submission('00000000-0000-4000-8000-000000000001','OS-SMOKE-CONFLICT','{"type":"contact","message":"Changed"}'::jsonb)) then raise exception 'Payload conflict accepted'; end if;
end $$;
rollback;
