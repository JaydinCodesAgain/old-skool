-- Read-only operational reporting. Run only in restricted staff SQL access.
-- Actual stored enquiries, not browser click events. Deleted records are excluded.
select (created_at at time zone 'Africa/Johannesburg')::date as day,
       submission_type, count(*) as recorded_enquiries
from public.old_school_submissions
where created_at >= now() - interval '30 days'
group by 1,2 order by 1 desc,2;

-- Notification status and review workload; no customer details in these totals.
select notification_status, count(*) as records,
       count(*) filter (where reviewed_at is null) as awaiting_review
from public.old_school_submissions group by 1 order by 1;

-- Optional (requires migration 002); counts are opt-in and rate-limited, not unique visitors.
select day, event, hits from public.old_school_daily_interactions
where day >= current_date - 30 order by day desc, event;
