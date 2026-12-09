-- Beheer: wat wordt er gedownload (per dag, per bestand, per bezoeker) en welke kikkers zijn er gemaakt.
-- Downloads komen binnen als event 'dl:<pad>' (tk-stat.js). Oudere downloads vóór 9 dec staan als klik.

create or replace function public.sprong_admin_downloads(p_days int default 30)
returns json language plpgsql stable security definer set search_path to '' as $$
declare d int := greatest(1, least(coalesce(p_days,30), 90)); tz text := 'Europe/Amsterdam'; since timestamptz; r json;
begin
  if not public.sprong_is_admin() then return json_build_object('error','forbidden'); end if;
  since := date_trunc('day', now() at time zone tz) at time zone tz - make_interval(days => d - 1);
  with dl as (
    select e.t, e.sid, e.src, e.dev,
      regexp_replace(substr(e.name, 4), '^.*/', '') as bestand,
      case when e.name like 'dl:/kerstpakket/%' then 'Kerst' when e.name like 'dl:pakket/%' then 'Account' else 'Werkblad' end as soort
    from public.sprong_events e where e.kind = 'event' and e.name like 'dl:%' and e.t >= since
    union all
    select e.t, e.sid, e.src, e.dev, trim(split_part(e.name, '|', 2)) as bestand, 'Klik (oud)' as soort
    from public.sprong_events e
    where e.kind = 'click' and e.t >= since and e.t < timestamptz '2026-12-10 00:00+01'
      and (split_part(e.name, '|', 2) ~* '^\s*(werkblad |kerst |gratis (oefenplan|spiekkaarten|basispakket))')
  )
  select json_build_object(
    'totaal', (select count(*) from dl),
    'bezoekers', (select count(distinct sid) from dl),
    'per_dag', (select coalesce(json_agg(x order by x.dag), '[]') from (
        select g::date as dag, (select count(*) from dl where (dl.t at time zone tz)::date = g::date) as n,
               (select count(distinct sid) from dl where (dl.t at time zone tz)::date = g::date) as mensen
        from generate_series((since at time zone tz)::date, (now() at time zone tz)::date, interval '1 day') g) x),
    'top', (select coalesce(json_agg(x), '[]') from (
        select bestand, soort, count(*) as n, count(distinct sid) as mensen from dl group by bestand, soort order by count(*) desc limit 25) x),
    'lijst', (select coalesce(json_agg(x order by x.laatst desc), '[]') from (
        select dl.sid, max(dl.t) as laatst, count(*) as n,
               json_agg(json_build_object('b', dl.bestand, 't', dl.t, 's', dl.soort) order by dl.t) as wat,
               max(dl.src) as bron, max(dl.dev) as dev,
               (select o.place from public.sprong_online o where o.sid = dl.sid) as place,
               (select o.nick from public.sprong_online o where o.sid = dl.sid) as nick,
               exists(select 1 from public.sprong_events a where a.sid = dl.sid and a.app) as app
        from dl group by dl.sid order by max(dl.t) desc limit 60) x)
  ) into r;
  return r;
end $$;

create or replace function public.sprong_admin_kikkers(p_days int default 30)
returns json language plpgsql stable security definer set search_path to '' as $$
declare d int := greatest(1, least(coalesce(p_days,30), 90)); since timestamptz; r json;
begin
  if not public.sprong_is_admin() then return json_build_object('error','forbidden'); end if;
  since := now() - make_interval(days => d);
  with k as (
    select sid, min(t) as aangemaakt from public.sprong_events where kind = 'event' and name = 'kid_new' and t >= since group by sid
  ), act as (
    select k.sid, k.aangemaakt, max(e.t) as laatst,
      count(distinct (e.t at time zone 'Europe/Amsterdam')::date) as dagen,
      count(*) filter (where e.name like 'start\_%') as gestart,
      count(*) filter (where e.name like 'klaar\_%' or e.name = 'round_done') as af,
      count(*) filter (where e.name like 'spel\_%') as spellen,
      coalesce(json_agg(distinct e.name) filter (where e.name like 'start\_%' or e.name like 'spel\_%' or e.name in ('proef_done','verhaal','instap_done','signup','lid_zien')), '[]') as wat
    from k join public.sprong_events e on e.sid = k.sid and e.kind = 'event' and e.t >= k.aangemaakt - interval '1 hour'
    group by k.sid, k.aangemaakt
  )
  select json_build_object(
    'totaal', (select count(*) from act),
    'terug', (select count(*) from act where dagen > 1),
    'lijst', (select coalesce(json_agg(x order by x.aangemaakt desc), '[]') from (
        select a.*, o.nick, o.place, o.scherm,
          (select e.src from public.sprong_events e where e.sid = a.sid and e.src is not null order by e.t limit 1) as bron,
          (select e.dev from public.sprong_events e where e.sid = a.sid order by e.t limit 1) as dev
        from act a left join public.sprong_online o on o.sid = a.sid
        order by a.aangemaakt desc limit 100) x),
    'met_account', (select coalesce(json_agg(x order by x.created_at desc), '[]') from (
        select kd.nickname, kd.groep, kd.created_at,
          (select max(t) from public.sprong_rounds r where r.kid_id = kd.id) as laatst,
          (select count(*) from public.sprong_rounds r where r.kid_id = kd.id) as sprongen,
          (select count(*) from public.sprong_answers an where an.kid_id = kd.id) as antwoorden,
          (select round(100.0 * avg(case when an.ok then 1 else 0 end)) from public.sprong_answers an where an.kid_id = kd.id) as goed,
          (select coalesce(json_agg(x2), '[]') from (select an.sub, count(*) n from public.sprong_answers an where an.kid_id = kd.id group by an.sub order by count(*) desc limit 6) x2) as vakken
        from public.sprong_kids kd) x)
  ) into r;
  return r;
end $$;

revoke all on function public.sprong_admin_downloads(int) from public, anon;
revoke all on function public.sprong_admin_kikkers(int) from public, anon;
grant execute on function public.sprong_admin_downloads(int) to authenticated;
grant execute on function public.sprong_admin_kikkers(int) to authenticated;
