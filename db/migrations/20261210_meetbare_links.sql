-- Beheer: meetbare links. Wie kwam binnen via een link met ?bron=... (bijvoorbeeld de bio-link van Instagram,
-- toetskikker.nl/insta -> ?bron=instagram-bio) en wat deed die bezoeker daarna in hetzelfde bezoek:
-- een pdf downloaden, de app openen, een kikker maken, een account maken.

create or replace function public.sprong_admin_links(p_days int default 7)
returns json language plpgsql stable security definer set search_path to '' as $$
declare d int := greatest(1, least(coalesce(p_days,7), 90)); tz text := 'Europe/Amsterdam'; since timestamptz; r json;
begin
  if not public.sprong_is_admin() then return json_build_object('error','forbidden'); end if;
  since := date_trunc('day', now() at time zone tz) at time zone tz - make_interval(days => d - 1);
  with f as (
    select e.sid, min(e.t) as t0, (array_agg(lower(e.src) order by e.t))[1] as bron
    from public.sprong_events e
    where e.t >= since and coalesce(e.src,'') <> ''
    group by e.sid
  ), x as (
    select f.bron, count(*) as bezoekers,
      count(*) filter (where exists(select 1 from public.sprong_events a where a.sid = f.sid and a.t >= f.t0 and a.kind = 'event' and a.name like 'dl:%')) as downloads,
      count(*) filter (where exists(select 1 from public.sprong_events a where a.sid = f.sid and a.t >= f.t0 and a.app)) as naar_app,
      count(*) filter (where exists(select 1 from public.sprong_events a where a.sid = f.sid and a.t >= f.t0 and a.kind = 'event' and a.name = 'kid_new')) as kikkers,
      count(*) filter (where exists(select 1 from public.sprong_events a where a.sid = f.sid and a.t >= f.t0 and a.kind = 'event' and a.name = 'signup')) as accounts
    from f group by f.bron
  )
  select coalesce(json_agg(y), '[]') into r from (select * from x order by bezoekers desc, bron limit 15) y;
  return r;
end $$;

revoke all on function public.sprong_admin_links(int) from public, anon;
grant execute on function public.sprong_admin_links(int) to authenticated;
