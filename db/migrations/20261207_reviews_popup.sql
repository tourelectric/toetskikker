-- Reviews van ouders en leraren: popup na een paar dagen, keuring in beheer, aan/uit en instellingen.
-- Uitgevoerd op Supabase kkigybjlqkebbcwziqae op 2026-12-07 (in drie stukken: reviews_popup_1_tabellen, _2_functies, _3_submit_en_publiek).
-- Alles is additief. De oude aanroep sprong_submit_review met 3 argumenten blijft werken en verwijst naar de nieuwe functie.

-- 1. Reviews: rol, groep, keuzewoorden, status en reden bij keuring
alter table public.sprong_reviews
  add column if not exists rol text not null default 'ouder',
  add column if not exists groep integer,
  add column if not exists chips text[] not null default '{}',
  add column if not exists status text not null default 'nieuw',
  add column if not exists reden text,
  add column if not exists beoordeeld_at timestamptz,
  add column if not exists toestemming_at timestamptz;

alter table public.sprong_reviews drop constraint if exists sprong_reviews_rol_check;
alter table public.sprong_reviews add constraint sprong_reviews_rol_check check (rol in ('ouder','leraar'));
alter table public.sprong_reviews drop constraint if exists sprong_reviews_status_check;
alter table public.sprong_reviews add constraint sprong_reviews_status_check check (status in ('nieuw','goedgekeurd','afgewezen','verborgen'));
alter table public.sprong_reviews drop constraint if exists sprong_reviews_reden_check;
alter table public.sprong_reviews add constraint sprong_reviews_reden_check check (reden is null or char_length(reden) <= 200);

-- bestaande rijen: status volgt approved
update public.sprong_reviews set status = case when approved then 'goedgekeurd' else 'nieuw' end where status = 'nieuw' and approved;

-- 2. Wanneer is iemand gevraagd (werkt over apparaten heen)
create table if not exists public.sprong_review_prompt(
  account_id uuid primary key references auth.users(id) on delete cascade,
  state text not null default 'nieuw' check (state in ('nieuw','later','nee','klaar')),
  asked integer not null default 0,
  last_asked_at timestamptz,
  snooze_until timestamptz,
  updated_at timestamptz not null default now()
);
alter table public.sprong_review_prompt enable row level security;

-- 3. Instellingen (een rij), alleen via admin-functies te wijzigen
create table if not exists public.sprong_review_cfg(
  id integer primary key check (id = 1),
  cfg jsonb not null,
  updated_at timestamptz not null default now()
);
alter table public.sprong_review_cfg enable row level security;

insert into public.sprong_review_cfg(id, cfg) values (1, $json$
{
  "aan": true,
  "ouder":  {"aan": true, "min_dagen": 5, "min_dagen_geoefend": 3, "min_antwoorden": 50},
  "leraar": {"aan": true, "min_dagen": 5, "min_kinderen": 3},
  "max_vragen": 2,
  "later_dagen": 14,
  "site_tonen": true,
  "site_min": 3,
  "max_site": 12,
  "teksten": {
    "ouder":  {"titel": "Hoe bevalt Toetskikker?", "tekst": "Je review helpt andere ouders kiezen. We plaatsen reviews na controle, ook kritische. Noem geen namen van kinderen."},
    "leraar": {"titel": "Hoe bevalt Toetskikker in de klas?", "tekst": "Je review helpt andere leraren kiezen. We plaatsen reviews na controle, ook kritische. Noem geen namen van leerlingen."}
  },
  "chips": {
    "ouder":  ["Duidelijk uitgelegd","Geen reclame","Mijn kind oefent graag","Handig overzicht voor mij","Past bij het niveau","Te moeilijk","Te makkelijk","Te weinig oefenstof"],
    "leraar": ["Handig klasoverzicht","Makkelijk te starten","Geen reclame","Leerlingen oefenen graag","Past bij de doorstroomtoets","Te weinig oefenstof","Ouders koppelen lastig"]
  }
}
$json$::jsonb)
on conflict (id) do nothing;

create or replace function public.sprong_review_cfg_get() returns jsonb
language sql stable security definer set search_path to '' as $$
  select coalesce((select cfg from public.sprong_review_cfg where id = 1), '{}'::jsonb)
$$;

-- 4. Moet er nu een vraag komen? De server beslist, dus het klopt op elk apparaat.
create or replace function public.sprong_review_prompt_check() returns json
language plpgsql stable security definer set search_path to '' as $$
declare
  uid uuid := (select auth.uid());
  a public.sprong_accounts; c jsonb; rc jsonb; pr public.sprong_review_prompt;
  v_dagen int; v_antw int; v_kids int; v_groep int; v_naam text;
begin
  if uid is null then return json_build_object('show', false); end if;
  select * into a from public.sprong_accounts where id = uid;
  if a.id is null then return json_build_object('show', false); end if;
  c := public.sprong_review_cfg_get();
  if not coalesce((c->>'aan')::boolean, false) then return json_build_object('show', false); end if;
  rc := c->a.role;
  if rc is null or not coalesce((rc->>'aan')::boolean, false) then return json_build_object('show', false); end if;
  if exists (select 1 from public.sprong_reviews r where r.account_id = uid) then return json_build_object('show', false); end if;
  select * into pr from public.sprong_review_prompt where account_id = uid;
  if pr.account_id is not null then
    if pr.state in ('nee','klaar') then return json_build_object('show', false); end if;
    if pr.asked >= coalesce((c->>'max_vragen')::int, 2) then return json_build_object('show', false); end if;
    if pr.snooze_until is not null and pr.snooze_until > now() then return json_build_object('show', false); end if;
  end if;
  if a.created_at > now() - make_interval(days => coalesce((rc->>'min_dagen')::int, 5)) then return json_build_object('show', false); end if;

  if a.role = 'ouder' then
    select count(distinct (x.t at time zone 'Europe/Amsterdam')::date), count(*) into v_dagen, v_antw
      from public.sprong_answers x join public.sprong_kids k on k.id = x.kid_id where k.parent_id = uid;
    if not (v_dagen >= coalesce((rc->>'min_dagen_geoefend')::int, 3) or v_antw >= coalesce((rc->>'min_antwoorden')::int, 50)) then
      return json_build_object('show', false);
    end if;
    select max(k.groep) into v_groep from public.sprong_kids k where k.parent_id = uid;
    v_naam := case when v_groep is not null then 'Ouder van groep ' || v_groep else 'Ouder' end;
  else
    select count(*) into v_kids from public.sprong_kids k join public.sprong_classes cl on cl.id = k.class_id where cl.teacher_id = uid;
    if v_kids < coalesce((rc->>'min_kinderen')::int, 3) then return json_build_object('show', false); end if;
    select max(k.groep) into v_groep from public.sprong_kids k join public.sprong_classes cl on cl.id = k.class_id where cl.teacher_id = uid;
    v_naam := case when v_groep is not null then 'Leraar groep ' || v_groep else 'Leraar' end;
  end if;

  return json_build_object('show', true, 'rol', a.role, 'groep', v_groep, 'naam', v_naam,
    'titel', c#>>array['teksten', a.role, 'titel'], 'tekst', c#>>array['teksten', a.role, 'tekst'],
    'chips', coalesce(c#>array['chips', a.role], '[]'::jsonb), 'vraag_nr', coalesce(pr.asked, 0) + 1);
end $$;

-- 5. Wat de gebruiker deed met de vraag: getoond, later of nee
create or replace function public.sprong_review_prompt_set(p_actie text) returns json
language plpgsql security definer set search_path to '' as $$
declare uid uuid := (select auth.uid()); c jsonb := public.sprong_review_cfg_get();
begin
  if uid is null then return json_build_object('error', 'not_logged_in'); end if;
  if not exists (select 1 from public.sprong_accounts where id = uid) then return json_build_object('error', 'no_account'); end if;
  if p_actie not in ('getoond','later','nee') then return json_build_object('error', 'bad_actie'); end if;
  insert into public.sprong_review_prompt(account_id) values (uid) on conflict (account_id) do nothing;
  if p_actie = 'getoond' then
    update public.sprong_review_prompt set asked = asked + 1, last_asked_at = now(), updated_at = now() where account_id = uid;
  elsif p_actie = 'later' then
    update public.sprong_review_prompt set state = 'later', snooze_until = now() + make_interval(days => coalesce((c->>'later_dagen')::int, 14)), updated_at = now() where account_id = uid;
  else
    update public.sprong_review_prompt set state = 'nee', updated_at = now() where account_id = uid;
  end if;
  return json_build_object('ok', true);
end $$;

-- 6. Review versturen. De 4-argumenten-versie staat naast de oude 3-argumenten-versie, die er naar doorverwijst (geen drop nodig).
create or replace function public.sprong_submit_review(p_stars integer, p_text text, p_name text, p_chips text[]) returns json
language plpgsql security definer set search_path to '' as $$
declare me public.sprong_accounts; c jsonb := public.sprong_review_cfg_get(); v_chips text[]; v_groep int; v_text text; v_name text;
begin
  select * into me from public.sprong_accounts where id = (select auth.uid());
  if me.id is null then raise exception 'not_logged_in'; end if;
  if p_stars is null or p_stars not between 1 and 5 then return json_build_object('error', 'bad_stars'); end if;
  v_text := left(trim(coalesce(p_text, '')), 500);
  v_name := left(trim(coalesce(p_name, '')), 40);
  if length(v_text) - length(replace(lower(v_text), 'http', '')) > 4 then return json_build_object('error', 'link'); end if;
  select coalesce(array_agg(x), '{}') into v_chips from (
    select distinct x from unnest(coalesce(p_chips, '{}')) x
    where x in (select jsonb_array_elements_text(coalesce(c#>array['chips', me.role], '[]'::jsonb))) limit 8) s;
  if me.role = 'ouder' then select max(k.groep) into v_groep from public.sprong_kids k where k.parent_id = me.id;
  else select max(k.groep) into v_groep from public.sprong_kids k join public.sprong_classes cl on cl.id = k.class_id where cl.teacher_id = me.id; end if;
  insert into public.sprong_reviews(account_id, stars, text, display_name, rol, groep, chips, approved, status, reden, beoordeeld_at, toestemming_at)
  values (me.id, p_stars, nullif(v_text, ''), nullif(v_name, ''), me.role, v_groep, v_chips, false, 'nieuw', null, null, now())
  on conflict (account_id) do update set stars = excluded.stars, text = excluded.text, display_name = excluded.display_name, rol = excluded.rol,
    groep = excluded.groep, chips = excluded.chips, approved = false, status = 'nieuw', reden = null, beoordeeld_at = null, toestemming_at = now(), created_at = now();
  insert into public.sprong_review_prompt(account_id, state) values (me.id, 'klaar')
    on conflict (account_id) do update set state = 'klaar', updated_at = now();
  return json_build_object('ok', true);
end $$;

create or replace function public.sprong_submit_review(p_stars integer, p_text text, p_name text) returns json
language sql security definer set search_path to '' as $$
  select public.sprong_submit_review(p_stars, p_text, p_name, '{}'::text[])
$$;

-- 7. Publiek: alleen goedgekeurd, en alleen als beheer het op de site aan heeft staan
create or replace function public.sprong_public_reviews() returns json
language sql stable security definer set search_path to '' as $$
  select case when coalesce((public.sprong_review_cfg_get()->>'site_tonen')::boolean, true) then
    coalesce((select json_agg(json_build_object('name', r.display_name, 'stars', r.stars, 'text', coalesce(r.text, ''), 'date', r.created_at::date, 'rol', r.rol, 'groep', r.groep, 'chips', r.chips) order by r.created_at desc)
      from (select * from public.sprong_reviews where approved and status = 'goedgekeurd' order by created_at desc
            limit least(50, greatest(1, coalesce((public.sprong_review_cfg_get()->>'max_site')::int, 12)))) r), '[]'::json)
  else '[]'::json end
$$;

-- Gemiddelde over ALLE goedgekeurde reviews (niet alleen de laatste die getoond worden), plus de drempel uit beheer
create or replace function public.sprong_public_review_stats() returns json
language sql stable security definer set search_path to '' as $$
  select json_build_object(
    'n', (select count(*) from public.sprong_reviews where approved and status = 'goedgekeurd'),
    'avg', (select round(avg(stars)::numeric, 1) from public.sprong_reviews where approved and status = 'goedgekeurd'),
    'min', coalesce((public.sprong_review_cfg_get()->>'site_min')::int, 3),
    'tonen', coalesce((public.sprong_review_cfg_get()->>'site_tonen')::boolean, true))
$$;

-- 8. Beheer
create or replace function public.sprong_admin_reviews() returns json
language sql stable security definer set search_path to '' as $$
  select case when public.sprong_is_admin() then
    (select coalesce(json_agg(x order by x.created_at desc), '[]') from (
      select id, stars, text, display_name, approved, created_at, rol, groep, chips, status, reden, beoordeeld_at
      from public.sprong_reviews order by created_at desc limit 100) x)
  else json_build_object('error', 'forbidden') end
$$;

create or replace function public.sprong_admin_review_status(p_id bigint, p_status text, p_reden text default null) returns json
language plpgsql security definer set search_path to '' as $$
begin
  if not public.sprong_is_admin() then return json_build_object('error', 'forbidden'); end if;
  if p_status not in ('nieuw','goedgekeurd','afgewezen','verborgen') then return json_build_object('error', 'bad_status'); end if;
  update public.sprong_reviews set status = p_status, approved = (p_status = 'goedgekeurd'), reden = nullif(left(trim(coalesce(p_reden, '')), 200), ''),
    beoordeeld_at = case when p_status = 'nieuw' then null else now() end where id = p_id;
  return json_build_object('ok', true);
end $$;

-- oude knoppen (Tonen / Verbergen / Verwijderen) blijven werken; verwijderen kan nog voor een verzoek tot wissen
create or replace function public.sprong_admin_review_set(p_id bigint, p_ok boolean) returns json
language plpgsql security definer set search_path to '' as $$
begin
  if not public.sprong_is_admin() then return json_build_object('error', 'forbidden'); end if;
  if p_ok is null then delete from public.sprong_reviews where id = p_id;
  else update public.sprong_reviews set approved = p_ok, status = case when p_ok then 'goedgekeurd' else 'verborgen' end, beoordeeld_at = now() where id = p_id; end if;
  return json_build_object('ok', true);
end $$;

create or replace function public.sprong_admin_review_cfg() returns json
language plpgsql stable security definer set search_path to '' as $$
begin
  if not public.sprong_is_admin() then return json_build_object('error', 'forbidden'); end if;
  return json_build_object('cfg', public.sprong_review_cfg_get(),
    'stats', json_build_object(
      'gevraagd', (select count(*) from public.sprong_review_prompt where asked > 0),
      'later', (select count(*) from public.sprong_review_prompt where state = 'later'),
      'nee', (select count(*) from public.sprong_review_prompt where state = 'nee'),
      'ingestuurd', (select count(*) from public.sprong_reviews),
      'nieuw', (select count(*) from public.sprong_reviews where status = 'nieuw'),
      'goedgekeurd', (select count(*) from public.sprong_reviews where status = 'goedgekeurd'),
      'afgewezen', (select count(*) from public.sprong_reviews where status = 'afgewezen')));
end $$;

-- opslaan met begrenzing, zodat een tikfout geen popup elke dag of elke minuut veroorzaakt
create or replace function public.sprong_admin_review_cfg_set(p_cfg jsonb) returns json
language plpgsql security definer set search_path to '' as $$
declare cur jsonb := public.sprong_review_cfg_get(); n jsonb;
begin
  if not public.sprong_is_admin() then return json_build_object('error', 'forbidden'); end if;
  if p_cfg is null or jsonb_typeof(p_cfg) <> 'object' then return json_build_object('error', 'bad_cfg'); end if;
  n := jsonb_build_object(
    'aan', coalesce((p_cfg->>'aan')::boolean, (cur->>'aan')::boolean),
    'ouder', jsonb_build_object(
      'aan', coalesce((p_cfg#>>'{ouder,aan}')::boolean, (cur#>>'{ouder,aan}')::boolean),
      'min_dagen', least(60, greatest(1, coalesce((p_cfg#>>'{ouder,min_dagen}')::int, (cur#>>'{ouder,min_dagen}')::int))),
      'min_dagen_geoefend', least(30, greatest(1, coalesce((p_cfg#>>'{ouder,min_dagen_geoefend}')::int, (cur#>>'{ouder,min_dagen_geoefend}')::int))),
      'min_antwoorden', least(1000, greatest(1, coalesce((p_cfg#>>'{ouder,min_antwoorden}')::int, (cur#>>'{ouder,min_antwoorden}')::int)))),
    'leraar', jsonb_build_object(
      'aan', coalesce((p_cfg#>>'{leraar,aan}')::boolean, (cur#>>'{leraar,aan}')::boolean),
      'min_dagen', least(60, greatest(1, coalesce((p_cfg#>>'{leraar,min_dagen}')::int, (cur#>>'{leraar,min_dagen}')::int))),
      'min_kinderen', least(100, greatest(1, coalesce((p_cfg#>>'{leraar,min_kinderen}')::int, (cur#>>'{leraar,min_kinderen}')::int)))),
    'max_vragen', least(5, greatest(1, coalesce((p_cfg->>'max_vragen')::int, (cur->>'max_vragen')::int))),
    'later_dagen', least(90, greatest(3, coalesce((p_cfg->>'later_dagen')::int, (cur->>'later_dagen')::int))),
    'site_tonen', coalesce((p_cfg->>'site_tonen')::boolean, (cur->>'site_tonen')::boolean),
    'site_min', least(20, greatest(1, coalesce((p_cfg->>'site_min')::int, (cur->>'site_min')::int))),
    'max_site', least(50, greatest(1, coalesce((p_cfg->>'max_site')::int, (cur->>'max_site')::int))),
    'teksten', jsonb_build_object(
      'ouder', jsonb_build_object(
        'titel', left(coalesce(nullif(trim(p_cfg#>>'{teksten,ouder,titel}'), ''), cur#>>'{teksten,ouder,titel}'), 70),
        'tekst', left(coalesce(nullif(trim(p_cfg#>>'{teksten,ouder,tekst}'), ''), cur#>>'{teksten,ouder,tekst}'), 240)),
      'leraar', jsonb_build_object(
        'titel', left(coalesce(nullif(trim(p_cfg#>>'{teksten,leraar,titel}'), ''), cur#>>'{teksten,leraar,titel}'), 70),
        'tekst', left(coalesce(nullif(trim(p_cfg#>>'{teksten,leraar,tekst}'), ''), cur#>>'{teksten,leraar,tekst}'), 240))),
    'chips', jsonb_build_object(
      'ouder', case when jsonb_typeof(p_cfg#>'{chips,ouder}') = 'array' then
        (select coalesce(jsonb_agg(w), '[]'::jsonb) from (select distinct on (lower(w)) w from (select left(trim(x), 30) w from jsonb_array_elements_text(p_cfg#>'{chips,ouder}') x) q where w <> '' limit 12) z)
        else cur#>'{chips,ouder}' end,
      'leraar', case when jsonb_typeof(p_cfg#>'{chips,leraar}') = 'array' then
        (select coalesce(jsonb_agg(w), '[]'::jsonb) from (select distinct on (lower(w)) w from (select left(trim(x), 30) w from jsonb_array_elements_text(p_cfg#>'{chips,leraar}') x) q where w <> '' limit 12) z)
        else cur#>'{chips,leraar}' end));
  insert into public.sprong_review_cfg(id, cfg, updated_at) values (1, n, now())
    on conflict (id) do update set cfg = excluded.cfg, updated_at = now();
  return json_build_object('ok', true, 'cfg', n);
end $$;
