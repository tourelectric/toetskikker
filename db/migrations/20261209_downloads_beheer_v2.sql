-- Downloads in beheer v2: alleen echte pdf's, per bezoeker gegroepeerd, bron per bezoeker, en wie daarna de app opende.
create or replace function public.sprong_admin_downloads(p_days int default 30)
returns json language plpgsql stable security definer set search_path to '' as $$
declare d int := greatest(1, least(coalesce(p_days,30), 90)); tz text := 'Europe/Amsterdam'; since timestamptz; prev timestamptz; r json;
begin
  if not public.sprong_is_admin() then return json_build_object('error','forbidden'); end if;
  since := date_trunc('day', now() at time zone tz) at time zone tz - make_interval(days => d - 1);
  prev := since - make_interval(days => d);
  with dl as (
    select e.t, e.sid, e.dev,
      regexp_replace(regexp_replace(substr(e.name, 4), '^.*/', ''), '\.pdf$', '') as bestand,
      case when e.name like 'dl:/kerstpakket/%' then 'Kerst' when e.name like 'dl:pakket/%' then 'Account' else 'Werkblad' end as soort
    from public.sprong_events e where e.kind = 'event' and e.name like 'dl:%' and e.t >= prev
    union all
    select e.t, e.sid, e.dev, trim(split_part(e.name, '|', 2)) as bestand,
      case when split_part(e.name, '|', 2) ~* '^\s*kerst ' then 'Kerst' else 'Werkblad' end as soort
    from public.sprong_events e
    where e.kind = 'click' and e.t >= prev and e.t < timestamptz '2026-12-09 21:58+01'
      and split_part(e.name, '|', 2) ~* '^\s*(werkblad |kerst |gratis (oefenplan|spiekkaarten|basispakket))'
      and split_part(e.name, '|', 2) !~* '(schoolbord|kikkerhuis|hero|digibord|klas$)'
  ), nu as (select * from dl where t >= since),
  wie as (
    select n.sid, max(n.t) as laatst, min(n.t) as eerst,
      exists(select 1 from public.sprong_events a where a.sid = n.sid and a.app and a.t >= min(n.t)) as naar_app,
      exists(select 1 from public.sprong_events a where a.sid = n.sid and a.kind='event' and a.name='kid_new' and a.t >= min(n.t)) as kikker,
      (select coalesce(nullif(a.src,''), nullif(a.ref,'')) from public.sprong_events a where a.sid = n.sid and (coalesce(a.src,'') <> '' or coalesce(a.ref,'') <> '') order by a.t limit 1) as bron
    from nu n group by n.sid
  )
  select json_build_object(
    'totaal', (select count(*) from nu),
    'vorige', (select count(*) from dl where t < since),
    'bezoekers', (select count(*) from wie),
    'naar_app', (select count(*) from wie where naar_app),
    'kikker', (select count(*) from wie where kikker),
    'soorten', (select coalesce(json_object_agg(soort, n), '{}') from (select soort, count(*) n from nu group by soort) x),
    'per_dag', (select coalesce(json_agg(x order by x.dag), '[]') from (
        select g::date as dag, (select count(*) from nu where (nu.t at time zone tz)::date = g::date) as n,
               (select count(distinct sid) from nu where (nu.t at time zone tz)::date = g::date) as mensen
        from generate_series((since at time zone tz)::date, (now() at time zone tz)::date, interval '1 day') g) x),
    'top', (select coalesce(json_agg(x), '[]') from (
        select bestand, soort, count(*) as n, count(distinct sid) as mensen from nu group by bestand, soort order by count(*) desc, bestand limit 30) x),
    'bronnen', (select coalesce(json_agg(x), '[]') from (
        select coalesce(bron, 'direct') as bron, count(*) as n, count(*) filter (where naar_app) as app from wie group by 1 order by 2 desc) x),
    'lijst', (select coalesce(json_agg(x order by x.laatst desc), '[]') from (
        select w.sid, w.laatst, w.naar_app, w.kikker, w.bron,
               (select json_agg(json_build_object('b', b, 's', s, 'n', c) order by mt) from (select bestand b, soort s, count(*) c, min(t) mt from nu where nu.sid = w.sid group by bestand, soort) q) as wat,
               (select max(dev) from nu where nu.sid = w.sid) as dev,
               (select o.place from public.sprong_online o where o.sid = w.sid) as place,
               (select o.nick from public.sprong_online o where o.sid = w.sid) as nick
        from wie w order by w.laatst desc limit 60) x)
  ) into r;
  return r;
end $$;
revoke all on function public.sprong_admin_downloads(int) from public, anon;
grant execute on function public.sprong_admin_downloads(int) to authenticated;
