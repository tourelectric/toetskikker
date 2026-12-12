-- Beheer: per meetbare link zien welke bezoekers erop klikten (anoniem apparaat, plaats, tijd)
-- en wat ze daarna deden: pdf downloaden, de app openen, een kikker maken, een account maken.
-- Voor o.a. de kerstspel-links: fb-spel, ig-spel, fb-spel-reactie, fb-groep-ef.

create or replace function public.sprong_admin_link_wie(p_days int default 7, p_bron text default '')
returns json language plpgsql stable security definer set search_path to '' as $$
declare d int := greatest(1, least(coalesce(p_days,7), 90)); tz text := 'Europe/Amsterdam'; since timestamptz; r json; b text := lower(coalesce(p_bron,''));
begin
  if not public.sprong_is_admin() then return json_build_object('error','forbidden'); end if;
  if b = '' then return '[]'::json; end if;
  since := date_trunc('day', now() at time zone tz) at time zone tz - make_interval(days => d - 1);
  with f as (
    select e.sid, min(e.t) as t0, (array_agg(lower(e.src) order by e.t))[1] as bron, (array_agg(e.dev order by e.t))[1] as dev
    from public.sprong_events e
    where e.t >= since and coalesce(e.src,'') <> ''
    group by e.sid
  )
  select coalesce(json_agg(x order by x.t0 desc), '[]') into r from (
    select f.sid, f.t0, f.dev,
      (select o.place from public.sprong_online o where o.sid = f.sid) as place,
      (select o.nick from public.sprong_online o where o.sid = f.sid) as nick,
      exists(select 1 from public.sprong_events a where a.sid = f.sid and a.t >= f.t0 and a.kind = 'event' and a.name like 'dl:%') as download,
      exists(select 1 from public.sprong_events a where a.sid = f.sid and a.t >= f.t0 and a.app) as naar_app,
      exists(select 1 from public.sprong_events a where a.sid = f.sid and a.t >= f.t0 and a.kind = 'event' and a.name = 'kid_new') as kikker,
      exists(select 1 from public.sprong_events a where a.sid = f.sid and a.t >= f.t0 and a.kind = 'event' and a.name = 'signup') as account
    from f where f.bron = b order by f.t0 desc limit 100
  ) x;
  return r;
end $$;

revoke all on function public.sprong_admin_link_wie(int, text) from public, anon;
grant execute on function public.sprong_admin_link_wie(int, text) to authenticated;
