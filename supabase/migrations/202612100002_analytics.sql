-- Optional analytics. Apply after 202612100001_submissions.sql.
begin;
create table public.old_school_daily_interactions (
  day date not null,
  event text not null check (event in ('pathway_card_click','subsidiary_click','course_platform_entry','whatsapp_cta_click')),
  hits bigint not null check (hits > 0),
  primary key (day, event)
);
alter table public.old_school_daily_interactions enable row level security;
revoke all on public.old_school_daily_interactions from public, anon, authenticated;
grant select, insert, update, delete on public.old_school_daily_interactions to service_role;
create function public.old_school_count_interaction(p_event text)
returns void language sql security invoker set search_path = '' as $$
  insert into public.old_school_daily_interactions as i (day, event, hits)
  values ((now() at time zone 'Africa/Johannesburg')::date, p_event, 1)
  on conflict (day, event) do update set hits = i.hits + 1;
$$;
revoke all on function public.old_school_count_interaction(text) from public, anon, authenticated;
grant execute on function public.old_school_count_interaction(text) to service_role;
commit;
