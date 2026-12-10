-- Run in an owner-approved, private Supabase project before enabling forms.
begin;
create table public.old_school_submissions (
  reference_id text primary key,
  request_id uuid not null unique,
  submission_type text not null check (submission_type in ('quote','learner','partner','contact')),
  payload jsonb not null check (jsonb_typeof(payload) = 'object'),
  created_at timestamptz not null default now(),
  notification_status text not null default 'pending' check (notification_status in ('pending','accepted','failed','unconfigured')),
  notification_channel text check (notification_channel in ('email','webhook')),
  notification_updated_at timestamptz,
  reviewed_at timestamptz
);
create index old_school_submissions_review_idx on public.old_school_submissions (created_at) where reviewed_at is null;
create table public.old_school_rate_limits (
  bucket text primary key,
  hits integer not null check (hits > 0),
  expires_at timestamptz not null
);
create index old_school_rate_limits_expiry_idx on public.old_school_rate_limits (expires_at);
alter table public.old_school_submissions enable row level security;
alter table public.old_school_rate_limits enable row level security;
revoke all on public.old_school_submissions, public.old_school_rate_limits from public, anon, authenticated;
grant select, insert, update, delete on public.old_school_submissions, public.old_school_rate_limits to service_role;

-- One atomic upsert, shared by every Vercel instance. A saturated bucket does
-- not increment indefinitely. Uses database time rather than server clocks.
create function public.old_school_take_rate_limit(p_bucket text)
returns boolean language plpgsql security invoker set search_path = '' as $$
declare v_hits integer;
begin
  if p_bucket is null or p_bucket !~ '^[0-9a-f]{64}$' then raise exception 'Invalid bucket'; end if;
  insert into public.old_school_rate_limits as r (bucket, hits, expires_at)
  values (p_bucket, 1, clock_timestamp() + interval '10 minutes')
  on conflict (bucket) do update set
    hits = case when r.expires_at <= clock_timestamp() then 1 else least(r.hits + 1, 11) end,
    expires_at = case when r.expires_at <= clock_timestamp() then clock_timestamp() + interval '10 minutes' else r.expires_at end
  returning hits into v_hits;
  return v_hits <= 10;
end;
$$;

-- A retry with the same random request ID and same normalized payload returns
-- the original reference. A conflicting payload is rejected without disclosure.
create function public.old_school_accept_submission(p_request_id uuid, p_reference_id text, p_payload jsonb)
returns table(reference_id text, created boolean) language plpgsql security invoker set search_path = '' as $$
declare v_reference text; v_payload jsonb;
begin
  insert into public.old_school_submissions as s (request_id, reference_id, submission_type, payload)
  values (p_request_id, p_reference_id, p_payload->>'type', p_payload)
  on conflict (request_id) do nothing
  returning s.reference_id into v_reference;
  if found then return query select v_reference, true; return; end if;
  select s.reference_id, s.payload into v_reference, v_payload
    from public.old_school_submissions s where s.request_id = p_request_id;
  if not found or v_payload is distinct from p_payload then return; end if;
  return query select v_reference, false;
end;
$$;
revoke all on function public.old_school_take_rate_limit(text) from public, anon, authenticated;
revoke all on function public.old_school_accept_submission(uuid,text,jsonb) from public, anon, authenticated;
grant execute on function public.old_school_take_rate_limit(text) to service_role;
grant execute on function public.old_school_accept_submission(uuid,text,jsonb) to service_role;
commit;
