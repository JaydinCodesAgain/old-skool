-- Owner-approved staging database only; transaction rolls back.
begin;
do $$
declare n bigint; before_count bigint;
begin
  select coalesce((select hits from public.old_school_daily_interactions where day = (now() at time zone 'Africa/Johannesburg')::date and event = 'whatsapp_cta_click'),0) into before_count;
  perform public.old_school_count_interaction('whatsapp_cta_click');
  perform public.old_school_count_interaction('whatsapp_cta_click');
  select hits into n from public.old_school_daily_interactions where day = (now() at time zone 'Africa/Johannesburg')::date and event = 'whatsapp_cta_click';
  if n <> before_count + 2 then raise exception 'Aggregate counter test failed'; end if;
  begin
    perform public.old_school_count_interaction('not-allowlisted');
    raise exception 'Invalid event was accepted';
  exception when check_violation then null;
  end;
  if has_table_privilege('anon', 'public.old_school_daily_interactions', 'SELECT') then raise exception 'Anonymous analytics table access'; end if;
  if has_function_privilege('authenticated', 'public.old_school_count_interaction(text)', 'EXECUTE') then raise exception 'Public RPC access'; end if;
end $$;
rollback;
