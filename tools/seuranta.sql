-- Roivo Business Survival: anonyymi tapahtumaseuranta (ei henkilötietoja, ei evästeitä)
-- Aja kerran Supabasen SQL Editorissa projektissa "pikaluistelu".
create table if not exists public.roivo_events (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  ev text not null check (ev ~ '^[a-z0-9_]{1,40}$'),
  world smallint check (world between 1 and 5),
  lang text check (lang in ('fi','en')),
  diff text check (diff ~ '^[a-z]{1,12}$'),
  sid text check (sid ~ '^[a-z0-9]{8,16}$'),
  props jsonb check (pg_column_size(props) < 600)
);
alter table public.roivo_events enable row level security;
drop policy if exists roivo_events_insert on public.roivo_events;
-- selain saa vain lisätä rivejä, ei lukea niitä
create policy roivo_events_insert on public.roivo_events for insert to anon with check (true);
grant insert on public.roivo_events to anon;
create index if not exists roivo_events_created on public.roivo_events (created_at);
create index if not exists roivo_events_ev on public.roivo_events (ev);

-- tilastosivu saa vain koostetut lukumäärät
create or replace function public.roivo_stats()
returns jsonb language sql security definer set search_path = public stable as $$
  select jsonb_build_object(
    'updated', now(),
    'sessions', (select count(distinct sid) from roivo_events where ev='open'),
    'sessions_7d', (select count(distinct sid) from roivo_events where ev='open' and created_at > now()-interval '7 days'),
    'by_day', coalesce((select jsonb_agg(jsonb_build_object('day',day,'sessions',n) order by day) from
        (select to_char(created_at at time zone 'Europe/Helsinki','YYYY-MM-DD') day,count(distinct sid) n from roivo_events where ev='open' group by 1) x),'[]'::jsonb),
    'events', coalesce((select jsonb_object_agg(ev,n) from (select ev,count(*) n from roivo_events group by ev) x),'{}'::jsonb),
    'worlds', coalesce((select jsonb_agg(jsonb_build_object('world',world,'starts',s,'players',p,'rounds',r,'fails',f,'completed',c,'goal',g) order by world) from
        (select world,
           count(*) filter (where ev='world_start') s,
           count(distinct sid) filter (where ev='world_start') p,
           count(*) filter (where ev='round_complete') r,
           count(*) filter (where ev='round_fail') f,
           count(*) filter (where ev='world_complete') c,
           count(*) filter (where ev='world_complete' and coalesce(props->>'goal','1')='1') g
         from roivo_events where world is not null group by world) x),'[]'::jsonb),
    'lang', coalesce((select jsonb_object_agg(coalesce(lang,'?'),n) from (select lang,count(distinct sid) n from roivo_events where ev='open' group by lang) x),'{}'::jsonb),
    'diff', coalesce((select jsonb_object_agg(coalesce(diff,'?'),n) from (select diff,count(distinct sid) n from roivo_events where ev='world_start' group by diff) x),'{}'::jsonb)
  );
$$;
revoke all on function public.roivo_stats() from public;
grant execute on function public.roivo_stats() to anon;
