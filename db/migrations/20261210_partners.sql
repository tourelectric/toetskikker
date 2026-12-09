-- Partners: meesters en juffen met volgers.
-- Uitgevoerd op Supabase kkigybjlqkebbcwziqae op 10 december 2026, na akkoord van Michael.
-- Elke partner heeft een eigen code en link. Volgers krijgen 14 dagen gratis in plaats van 7.
-- Beloning: een percentage van betalingen (zonder btw) van klanten die via de partner kwamen,
-- alleen voor klanten die NIET de startersprijs hebben (founder), en maximaal een aantal maanden.
-- De code hangt aan het ouderaccount, nooit aan een kind. De partner ziet alleen totalen.

-- Reparatie: klaspas en cadeaubon inwisselen liep vast op deze controle (bron 'klaspas' en 'cadeau' mochten niet).
alter table public.sprong_purchases drop constraint if exists sprong_purchases_source_check;
alter table public.sprong_purchases add constraint sprong_purchases_source_check
  check (source = any (array['mollie','bonus','admin','klaspas','cadeau']));

create table if not exists public.sprong_partners (
  id bigserial primary key,
  naam text not null,
  code text not null unique,
  platform text,
  handle text,
  url text,
  email text,
  volgers integer,
  bekend_van text,
  notitie text,
  status text not null default 'nieuw' check (status in ('nieuw','verstuurd','gereageerd','partner','nee')),
  kanaal text check (kanaal in ('dm','mail')),
  variant text not null default 'A',
  tekst_dm text,
  tekst_mail text,
  onderwerp text,
  verstuurd_at timestamptz,
  reactie_at timestamptz,
  partner_at timestamptz,
  reactie_gevraagd_at timestamptz,
  pct numeric check (pct is null or (pct >= 0 and pct <= 50)),
  token uuid not null default gen_random_uuid() unique,
  klaspas text,
  actief boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.sprong_partners enable row level security;
revoke all on public.sprong_partners from anon, authenticated;

create table if not exists public.sprong_partner_klik (
  id bigserial primary key,
  partner_id bigint not null references public.sprong_partners(id) on delete cascade,
  sid text not null,
  at timestamptz not null default now(),
  unique (partner_id, sid)
);
alter table public.sprong_partner_klik enable row level security;
revoke all on public.sprong_partner_klik from anon, authenticated;

create table if not exists public.sprong_partner_accounts (
  account_id uuid primary key references public.sprong_accounts(id) on delete cascade,
  partner_id bigint not null references public.sprong_partners(id) on delete cascade,
  at timestamptz not null default now()
);
create index if not exists sprong_partner_accounts_partner on public.sprong_partner_accounts(partner_id);
alter table public.sprong_partner_accounts enable row level security;
revoke all on public.sprong_partner_accounts from anon, authenticated;

create table if not exists public.sprong_partner_beloning (
  id bigserial primary key,
  partner_id bigint not null references public.sprong_partners(id) on delete cascade,
  account_id uuid,
  payment_id text not null unique,
  bedrag numeric not null,
  excl numeric not null,
  pct numeric not null,
  beloning numeric not null,
  status text not null default 'open' check (status in ('open','vervallen','uitbetaald')),
  created_at timestamptz not null default now(),
  uitbetaald_at timestamptz
);
create index if not exists sprong_partner_beloning_partner on public.sprong_partner_beloning(partner_id);
alter table public.sprong_partner_beloning enable row level security;
revoke all on public.sprong_partner_beloning from anon, authenticated;

insert into public.sprong_config(key, value) values ('partner_pct','25'), ('partner_maanden','12') on conflict (key) do nothing;

-- instellingen: percentage, aantal maanden, proefdagen voor volgers
create or replace function public.sprong_partner_cfg() returns json
language sql stable security definer set search_path to '' as $$
  select json_build_object(
    'pct', coalesce((select nullif(value,'')::numeric from public.sprong_config where key='partner_pct'), 25),
    'maanden', coalesce((select nullif(value,'')::int from public.sprong_config where key='partner_maanden'), 12),
    'dagen', 14)
$$;
revoke all on function public.sprong_partner_cfg() from public, anon, authenticated;

-- code maken uit een naam: JUFCELINE. Uniek, alleen letters en cijfers.
create or replace function public.sprong_partner_code(p_naam text) returns text
language plpgsql security definer set search_path to '' as $$
declare b text; c text; n int := 1;
begin
  b := upper(regexp_replace(translate(coalesce(p_naam,''), 'áàäâãéèëêíìïîóòöôõúùüûçñÁÀÄÂÃÉÈËÊÍÌÏÎÓÒÖÔÕÚÙÜÛÇÑ', 'aaaaaeeeeiiiiooooouuuucnAAAAAEEEEIIIIOOOOOUUUUCN'), '[^A-Za-z0-9]', '', 'g'));
  b := left(b, 14);
  if length(b) < 4 then b := 'JUF' || public.sprong_code(4); end if;
  if b like 'KIK%' or b like 'KLAS%' then b := 'TK' || left(b, 12); end if;
  c := b;
  while exists(select 1 from public.sprong_partners where code = c) or exists(select 1 from public.sprong_accounts where ref_code = c) loop
    n := n + 1; c := b || n::text;
  end loop;
  return c;
end $$;
revoke all on function public.sprong_partner_code(text) from public, anon, authenticated;

-- welke berichtversie krijgt een nieuwe partner: eerst om en om, na 5 keer per versie vaker de versie met de meeste reacties
create or replace function public.sprong_partner_variant() returns text
language plpgsql security definer set search_path to '' as $$
declare v text; mn int;
begin
  select min(m.c) into mn from (select (select count(*) from public.sprong_partners p where p.variant = u.v and p.verstuurd_at is not null) c from unnest(array['A','B','C']) u(v)) m;
  if coalesce(mn, 0) < 5 or random() < 0.34 then
    select u.v into v from unnest(array['A','B','C']) u(v)
      order by (select count(*) from public.sprong_partners p where p.variant = u.v), u.v limit 1;
  else
    select u.v into v from unnest(array['A','B','C']) u(v)
      order by (select count(*) filter (where p.reactie_at is not null and p.status <> 'nee')::numeric / greatest(count(*) filter (where p.verstuurd_at is not null), 1)
                from public.sprong_partners p where p.variant = u.v) desc, random() limit 1;
  end if;
  return coalesce(v, 'A');
end $$;
revoke all on function public.sprong_partner_variant() from public, anon, authenticated;

-- ===== ouder: code invullen (bestaande functie uitgebreid met partnercodes) =====
create or replace function public.sprong_set_referrer(p_code text) returns json
language plpgsql security definer set search_path to '' as $$
declare me public.sprong_accounts; ref uuid; extra boolean := false; pt public.sprong_partners;
  cd text := upper(regexp_replace(coalesce(p_code,''), '[^A-Za-z0-9]', '', 'g'));
begin
  select * into me from public.sprong_accounts where id=(select auth.uid());
  if me.id is null then raise exception 'not_logged_in'; end if;
  if me.referred_by is not null or exists(select 1 from public.sprong_partner_accounts x where x.account_id = me.id) then return json_build_object('error','already'); end if;
  if me.created_at < now()-interval '30 days' then return json_build_object('error','too_late'); end if;
  if length(cd) >= 4 then select * into pt from public.sprong_partners where code = cd and actief; end if;
  if pt.id is not null then
    if me.role <> 'ouder' then return json_build_object('error','bad_code'); end if;
    if public.sprong_is_klant(me.id) then return json_build_object('error','too_late'); end if;
    insert into public.sprong_partner_accounts(account_id, partner_id) values (me.id, pt.id);
    extra := me.trial_until is not null and me.trial_until > now();
    if extra then update public.sprong_accounts set trial_until = trial_until + interval '7 days' where id = me.id; end if;
    begin perform public.sprong_admin_notify('signup', '🤝 Nieuw gezin via ' || pt.naam, 'Code ' || pt.code || ' is gebruikt.'); exception when others then null; end;
    return json_build_object('ok', true, 'extra_dagen', case when extra then 7 else 0 end, 'partner', pt.naam);
  end if;
  select id into ref from public.sprong_accounts where ref_code=upper(trim(p_code));
  if ref is null or ref=me.id then return json_build_object('error','bad_code'); end if;
  extra := me.trial_until is not null and me.trial_until > now();
  update public.sprong_accounts set referred_by=ref, trial_until = case when extra then trial_until + interval '7 days' else trial_until end where id=me.id;
  return json_build_object('ok',true,'extra_dagen',case when extra then 7 else 0 end);
end $$;

-- proef claimen: 14 dagen als het account al aan een partner hangt, anders 7
create or replace function public.sprong_trial_claim(p_account uuid) returns void
language plpgsql security definer set search_path to '' as $$
declare u record; v_norm text; v_hash text; v_dom text; a public.sprong_accounts; v_dagen int := 7;
begin
  select * into a from public.sprong_accounts where id=p_account;
  if a.id is null or a.trial_until is not null or coalesce(a.trial_status,'') in ('geblokkeerd','al_gebruikt') then return; end if;
  select email, email_confirmed_at into u from auth.users where id=p_account;
  if u.email is null or u.email_confirmed_at is null then
    update public.sprong_accounts set trial_status='onbevestigd' where id=p_account; return;
  end if;
  v_norm:=public.sprong_norm_email(u.email);
  v_dom:=split_part(v_norm,'@',2);
  if v_norm is null or exists(select 1 from public.sprong_blocked_domains b where b.domain=v_dom) then
    update public.sprong_accounts set trial_status='geblokkeerd' where id=p_account; return;
  end if;
  if exists(select 1 from public.sprong_partner_accounts x where x.account_id = p_account) then v_dagen := 14; end if;
  v_hash:=encode(sha256(convert_to(v_norm,'utf8')),'hex');
  insert into public.sprong_trial_emails(email_hash,account_id) values(v_hash,p_account) on conflict do nothing;
  if exists(select 1 from public.sprong_trial_emails t where t.email_hash=v_hash and t.account_id=p_account) then
    update public.sprong_accounts set trial_until=now()+make_interval(days => v_dagen), trial_status='ok' where id=p_account;
  else
    update public.sprong_accounts set trial_status='al_gebruikt' where id=p_account;
  end if;
end $$;
revoke all on function public.sprong_trial_claim(uuid) from public, anon, authenticated;

-- account ophalen: 'referred' telt nu ook een partnercode mee
create or replace function public.sprong_ensure_account(p_role text, p_name text) returns json
language plpgsql security definer set search_path to '' as $$
declare a public.sprong_accounts; v_code text; v_partner text;
begin
  if (select auth.uid()) is null then raise exception 'not_logged_in'; end if;
  insert into public.sprong_accounts(id,role,name) values((select auth.uid()), case when p_role='leraar' then 'leraar' else 'ouder' end, left(p_name,60)) on conflict (id) do nothing;
  select * into a from public.sprong_accounts where id=(select auth.uid());
  if a.ref_code is null then
    loop v_code:='KIK'||public.sprong_code(5); exit when not exists(select 1 from public.sprong_accounts x where x.ref_code=v_code); end loop;
    update public.sprong_accounts set ref_code=v_code where id=a.id returning * into a;
  end if;
  if a.role='ouder' and a.trial_until is null then
    perform public.sprong_trial_claim(a.id);
    select * into a from public.sprong_accounts where id=a.id;
  end if;
  select p.naam into v_partner from public.sprong_partner_accounts x join public.sprong_partners p on p.id = x.partner_id where x.account_id = a.id;
  return json_build_object('role',a.role,'name',a.name,'paid','toetspas'=any(public.sprong_owned(a.id)),'owned',public.sprong_owned(a.id),'ref_code',a.ref_code,'weekly_mail',a.weekly_mail,'referred',(a.referred_by is not null or v_partner is not null),'partner',v_partner,'created_at',a.created_at,
    'trial_until',a.trial_until,'trial_status',a.trial_status,
    'sub',json_build_object('status',a.sub_status,'since',a.sub_since,'paid_until',a.sub_paid_until,'months',a.sub_months,'paused_until',a.sub_paused_until,'price',a.sub_price,
       'pay_failed_at',a.pay_failed_at,'pay_deadline',case when a.pay_failed_at is not null then a.pay_failed_at + interval '7 days' end));
end $$;

-- ===== beloning boeken bij elke betaling, laten vervallen bij terugboeking =====
create or replace function public.sprong_partner_pay_trg() returns trigger
language plpgsql security definer set search_path to '' as $$
declare v_partner bigint; v_eigen numeric; v_pct numeric; v_mnd int; v_first timestamptz; v_excl numeric; v_founder boolean; cfg json;
begin
  begin
    if new.account_id is null then return null; end if;
    if new.status = 'paid' and not coalesce(new.refunded, false) then
      if tg_op = 'UPDATE' and old.status = 'paid' and not coalesce(old.refunded, false) then return null; end if;
      select x.partner_id, p.pct into v_partner, v_eigen from public.sprong_partner_accounts x join public.sprong_partners p on p.id = x.partner_id where x.account_id = new.account_id;
      if v_partner is null then return null; end if;
      select coalesce(a.founder, false) into v_founder from public.sprong_accounts a where a.id = new.account_id;
      if coalesce(v_founder, false) or coalesce(new.amount, 0) < 1 then return null; end if;
      cfg := public.sprong_partner_cfg();
      v_pct := coalesce(v_eigen, (cfg->>'pct')::numeric);
      v_mnd := (cfg->>'maanden')::int;
      if coalesce(v_pct, 0) <= 0 then return null; end if;
      select min(y.created_at) into v_first from public.sprong_payments y where y.account_id = new.account_id and y.status = 'paid';
      if v_first is not null and coalesce(new.created_at, now()) > v_first + make_interval(months => v_mnd) then return null; end if;
      v_excl := round(new.amount / 1.21, 2);
      insert into public.sprong_partner_beloning(partner_id, account_id, payment_id, bedrag, excl, pct, beloning)
        values (v_partner, new.account_id, new.id, new.amount, v_excl, v_pct, round(v_excl * v_pct / 100, 2))
        on conflict (payment_id) do nothing;
    elsif coalesce(new.refunded, false) or new.status in ('failed','canceled','expired','charged_back') then
      update public.sprong_partner_beloning set status = 'vervallen' where payment_id = new.id and status = 'open';
    end if;
  exception when others then null; -- een betaling mag hier nooit op vastlopen
  end;
  return null;
end $$;
revoke all on function public.sprong_partner_pay_trg() from public, anon, authenticated;
drop trigger if exists sprong_partner_pay on public.sprong_payments;
create trigger sprong_partner_pay after insert or update of status, refunded on public.sprong_payments
  for each row execute function public.sprong_partner_pay_trg();

-- ===== openbaar: welkomstpagina (toetskikker.nl/welkom/?van=code) =====
create or replace function public.sprong_partner_welkom(p_code text, p_tel boolean default true) returns json
language plpgsql security definer set search_path to '' as $$
declare pt public.sprong_partners; s text; cd text := upper(regexp_replace(coalesce(p_code,''), '[^A-Za-z0-9]', '', 'g'));
begin
  if length(cd) < 4 or length(cd) > 20 then return json_build_object('error','onbekend'); end if;
  select * into pt from public.sprong_partners where code = cd and actief;
  if pt.id is null then return json_build_object('error','onbekend'); end if;
  if coalesce(p_tel, true) then
    s := public.sprong_stat_sid();
    if s is not null then insert into public.sprong_partner_klik(partner_id, sid) values (pt.id, s) on conflict do nothing; end if;
  end if;
  return json_build_object('ok', true, 'naam', pt.naam, 'code', pt.code, 'dagen', 14);
end $$;
revoke all on function public.sprong_partner_welkom(text, boolean) from public;
grant execute on function public.sprong_partner_welkom(text, boolean) to anon, authenticated;

-- ===== openbaar met geheime link: de pagina van de partner zelf. Alleen totalen, geen namen. =====
create or replace function public.sprong_partner_dash(p_token uuid) returns json
language plpgsql stable security definer set search_path to '' as $$
declare pt public.sprong_partners; cfg json := public.sprong_partner_cfg(); l json := public.sprong_launch();
begin
  select * into pt from public.sprong_partners where token = p_token and actief;
  if pt.id is null then return json_build_object('error','onbekend'); end if;
  return json_build_object('ok', true, 'naam', pt.naam, 'code', pt.code, 'klaspas', pt.klaspas,
    'klaspas_tot', (select k.valid_until from public.sprong_klaspas k where k.code = pt.klaspas),
    'klaspas_gebruikt', (select count(*) from public.sprong_klaspas_gebruik g where g.code = pt.klaspas),
    'pct', coalesce(pt.pct, (cfg->>'pct')::numeric), 'maanden', (cfg->>'maanden')::int, 'dagen', 14,
    'start_open', (l->>'open')::boolean, 'start_over', (l->>'left')::int, 'start_totaal', (l->>'total')::int,
    'kliks', (select count(*) from public.sprong_partner_klik k where k.partner_id = pt.id),
    'gezinnen', (select count(*) from public.sprong_partner_accounts x where x.partner_id = pt.id),
    'proef', (select count(*) from public.sprong_partner_accounts x join public.sprong_accounts a on a.id = x.account_id where x.partner_id = pt.id and a.trial_until > now() and not public.sprong_is_klant(a.id)),
    'lid', (select count(*) from public.sprong_partner_accounts x where x.partner_id = pt.id and public.sprong_is_klant(x.account_id)),
    'tegoed', (select coalesce(sum(b.beloning), 0) from public.sprong_partner_beloning b where b.partner_id = pt.id and b.status = 'open'),
    'uitbetaald', (select coalesce(sum(b.beloning), 0) from public.sprong_partner_beloning b where b.partner_id = pt.id and b.status = 'uitbetaald'),
    'weken', (select coalesce(json_agg(json_build_object('w', to_char(w.d, 'DD-MM'),
        'kliks', (select count(*) from public.sprong_partner_klik k where k.partner_id = pt.id and k.at >= w.d and k.at < w.d + interval '7 days'),
        'gezinnen', (select count(*) from public.sprong_partner_accounts x where x.partner_id = pt.id and x.at >= w.d and x.at < w.d + interval '7 days')) order by w.d), '[]'::json)
      from (select date_trunc('week', now()) - make_interval(weeks => g) d from generate_series(0, 7) g) w));
end $$;
revoke all on function public.sprong_partner_dash(uuid) from public;
grant execute on function public.sprong_partner_dash(uuid) to anon, authenticated;

-- ===== beheer =====
create or replace function public.sprong_admin_partners() returns json
language plpgsql stable security definer set search_path to '' as $$
begin
  if not public.sprong_is_admin() then return json_build_object('error','forbidden'); end if;
  return json_build_object(
    'cfg', public.sprong_partner_cfg(),
    'launch', public.sprong_launch(),
    'lijst', (select coalesce(json_agg(x), '[]'::json) from (
      select p.id, p.naam, p.code, p.platform, p.handle, p.url, p.email, p.volgers, p.bekend_van, p.notitie, p.status, p.kanaal, p.variant,
        p.tekst_dm, p.tekst_mail, p.onderwerp, p.verstuurd_at, p.reactie_at, p.partner_at, p.reactie_gevraagd_at, p.pct, p.token, p.klaspas, p.actief, p.created_at,
        m.kliks, m.laatste_klik, m.gezinnen, m.proef, m.lid, m.tegoed, m.uitbetaald, m.omzet, m.klaspas_gebruikt
      from public.sprong_partners p
      cross join lateral (select
        (select count(*) from public.sprong_partner_klik k where k.partner_id = p.id) kliks,
        (select max(k.at) from public.sprong_partner_klik k where k.partner_id = p.id) laatste_klik,
        (select count(*) from public.sprong_partner_accounts x where x.partner_id = p.id) gezinnen,
        (select count(*) from public.sprong_partner_accounts x join public.sprong_accounts a on a.id = x.account_id where x.partner_id = p.id and a.trial_until > now() and not public.sprong_is_klant(a.id)) proef,
        (select count(*) from public.sprong_partner_accounts x where x.partner_id = p.id and public.sprong_is_klant(x.account_id)) lid,
        (select coalesce(sum(b.beloning), 0) from public.sprong_partner_beloning b where b.partner_id = p.id and b.status = 'open') tegoed,
        (select coalesce(sum(b.beloning), 0) from public.sprong_partner_beloning b where b.partner_id = p.id and b.status = 'uitbetaald') uitbetaald,
        (select coalesce(sum(y.amount), 0) from public.sprong_payments y join public.sprong_partner_accounts x on x.account_id = y.account_id where x.partner_id = p.id and y.status = 'paid' and not coalesce(y.refunded, false)) omzet,
        (select count(*) from public.sprong_klaspas_gebruik g where g.code = p.klaspas) klaspas_gebruikt
      ) m
      order by p.volgers desc nulls last, p.created_at desc, p.id desc limit 500) x),
    'leer', (select coalesce(json_agg(y), '[]'::json) from (
      select p.variant, coalesce(p.kanaal, '-') kanaal,
        count(*) filter (where p.verstuurd_at is not null) verstuurd,
        count(*) filter (where p.reactie_at is not null) reacties,
        count(*) filter (where p.status = 'partner') partners,
        count(*) filter (where p.status = 'nee') nee,
        coalesce(sum((select count(*) from public.sprong_partner_klik k where k.partner_id = p.id)), 0) kliks,
        coalesce(sum((select count(*) from public.sprong_partner_accounts x where x.partner_id = p.id)), 0) gezinnen
      from public.sprong_partners p where p.verstuurd_at is not null group by 1, 2 order by 1, 2) y));
end $$;
revoke all on function public.sprong_admin_partners() from public, anon;
grant execute on function public.sprong_admin_partners() to authenticated;

-- partner opslaan (nieuw of bestaand). p = {id?, naam, code?, platform, handle, url, email, volgers, bekend_van, notitie, pct, tekst_dm, tekst_mail, onderwerp}
create or replace function public.sprong_admin_partner_save(p jsonb) returns json
language plpgsql security definer set search_path to '' as $$
declare v_id bigint := nullif(p->>'id','')::bigint; r public.sprong_partners; v_naam text := btrim(left(coalesce(p->>'naam',''), 60));
  v_code text := upper(regexp_replace(coalesce(p->>'code',''), '[^A-Za-z0-9]', '', 'g')); v_mail text := nullif(lower(btrim(coalesce(p->>'email',''))), '');
  v_url text := nullif(btrim(coalesce(p->>'url','')), ''); v_pct numeric := nullif(p->>'pct','')::numeric;
begin
  if not public.sprong_is_admin() then return json_build_object('error','forbidden'); end if;
  if v_naam = '' then return json_build_object('error','naam'); end if;
  if v_mail is not null and v_mail !~ '^[^@\s]+@[^@\s]+\.[a-z]{2,}$' then return json_build_object('error','email'); end if;
  if v_url is not null and v_url !~* '^https://[^\s"<>]+$' then return json_build_object('error','url'); end if;
  if v_pct is not null and (v_pct < 0 or v_pct > 50) then return json_build_object('error','pct'); end if;
  if v_code <> '' and (length(v_code) < 4 or length(v_code) > 16 or v_code like 'KIK%' or v_code like 'KLAS%') then return json_build_object('error','code'); end if;
  if v_id is null then
    if v_code = '' then v_code := public.sprong_partner_code(v_naam); end if;
    if exists(select 1 from public.sprong_partners where code = v_code) or exists(select 1 from public.sprong_accounts where ref_code = v_code) then return json_build_object('error','code_bezet'); end if;
    insert into public.sprong_partners(naam, code, platform, handle, url, email, volgers, bekend_van, notitie, pct, variant)
      values (v_naam, v_code, nullif(lower(btrim(coalesce(p->>'platform',''))), ''), nullif(btrim(left(coalesce(p->>'handle',''), 60)), ''), v_url, v_mail,
        nullif(p->>'volgers','')::int, nullif(btrim(left(coalesce(p->>'bekend_van',''), 300)), ''), nullif(btrim(left(coalesce(p->>'notitie',''), 1000)), ''), v_pct, public.sprong_partner_variant())
      returning * into r;
  else
    select * into r from public.sprong_partners where id = v_id for update;
    if not found then return json_build_object('error','onbekend'); end if;
    if v_code = '' then v_code := r.code; end if;
    if v_code <> r.code then
      -- een code die al gedeeld of gebruikt is, verandert niet meer
      if r.verstuurd_at is not null or exists(select 1 from public.sprong_partner_accounts where partner_id = r.id) then return json_build_object('error','code_vast'); end if;
      if exists(select 1 from public.sprong_partners where code = v_code and id <> r.id) or exists(select 1 from public.sprong_accounts where ref_code = v_code) then return json_build_object('error','code_bezet'); end if;
    end if;
    update public.sprong_partners set naam = v_naam, code = v_code,
      platform = case when p ? 'platform' then nullif(lower(btrim(coalesce(p->>'platform',''))), '') else platform end,
      handle = case when p ? 'handle' then nullif(btrim(left(coalesce(p->>'handle',''), 60)), '') else handle end,
      url = case when p ? 'url' then v_url else url end,
      email = case when p ? 'email' then v_mail else email end,
      volgers = case when p ? 'volgers' then nullif(p->>'volgers','')::int else volgers end,
      bekend_van = case when p ? 'bekend_van' then nullif(btrim(left(coalesce(p->>'bekend_van',''), 300)), '') else bekend_van end,
      notitie = case when p ? 'notitie' then nullif(btrim(left(coalesce(p->>'notitie',''), 1000)), '') else notitie end,
      pct = case when p ? 'pct' then v_pct else pct end,
      tekst_dm = case when p ? 'tekst_dm' then nullif(btrim(left(coalesce(p->>'tekst_dm',''), 2000)), '') else tekst_dm end,
      tekst_mail = case when p ? 'tekst_mail' then nullif(btrim(left(coalesce(p->>'tekst_mail',''), 4000)), '') else tekst_mail end,
      onderwerp = case when p ? 'onderwerp' then nullif(btrim(left(coalesce(p->>'onderwerp',''), 200)), '') else onderwerp end,
      updated_at = now()
    where id = r.id returning * into r;
  end if;
  return json_build_object('ok', true, 'id', r.id, 'code', r.code, 'variant', r.variant);
end $$;
revoke all on function public.sprong_admin_partner_save(jsonb) from public, anon;
grant execute on function public.sprong_admin_partner_save(jsonb) to authenticated;

-- status zetten: verstuurd (met kanaal), gereageerd, partner, nee, nieuw. Ook: reactie gevraagd.
create or replace function public.sprong_admin_partner_status(p_id bigint, p_status text, p_kanaal text default null) returns json
language plpgsql security definer set search_path to '' as $$
declare r public.sprong_partners;
begin
  if not public.sprong_is_admin() then return json_build_object('error','forbidden'); end if;
  select * into r from public.sprong_partners where id = p_id for update;
  if not found then return json_build_object('error','onbekend'); end if;
  if p_status = 'reactie_gevraagd' then
    update public.sprong_partners set reactie_gevraagd_at = now(), updated_at = now() where id = p_id;
    return json_build_object('ok', true);
  end if;
  if p_status not in ('nieuw','verstuurd','gereageerd','partner','nee') then return json_build_object('error','status'); end if;
  if p_kanaal is not null and p_kanaal not in ('dm','mail') then return json_build_object('error','kanaal'); end if;
  update public.sprong_partners set status = p_status,
    kanaal = coalesce(p_kanaal, kanaal),
    verstuurd_at = case when p_status = 'nieuw' then null when p_status = 'verstuurd' and verstuurd_at is null then now() when verstuurd_at is null and p_status in ('gereageerd','partner') then now() else verstuurd_at end,
    reactie_at = case when p_status in ('nieuw','verstuurd') then null when p_status in ('gereageerd','partner','nee') and reactie_at is null then now() else reactie_at end,
    partner_at = case when p_status = 'partner' then coalesce(partner_at, now()) else null end,
    updated_at = now()
  where id = p_id;
  begin insert into public.sprong_admin_log(admin_id, action, target, detail) values (auth.uid(), 'Partner', r.naam, p_status || coalesce(' (' || p_kanaal || ')', '')); exception when others then null; end;
  return json_build_object('ok', true);
end $$;
revoke all on function public.sprong_admin_partner_status(bigint, text, text) from public, anon;
grant execute on function public.sprong_admin_partner_status(bigint, text, text) to authenticated;

-- klaspas voor de klas van de partner: 40 gezinnen, 60 dagen geldig, elk gezin 14 dagen gratis
create or replace function public.sprong_admin_partner_klaspas(p_id bigint) returns json
language plpgsql security definer set search_path to '' as $$
declare r public.sprong_partners; c text; a text := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
begin
  if not public.sprong_is_admin() then return json_build_object('error','forbidden'); end if;
  select * into r from public.sprong_partners where id = p_id for update;
  if not found then return json_build_object('error','onbekend'); end if;
  if r.klaspas is not null and exists(select 1 from public.sprong_klaspas k where k.code = r.klaspas and k.valid_until > now()) then return json_build_object('ok', true, 'klaspas', r.klaspas); end if;
  loop
    c := 'KLAS-';
    for i in 1..8 loop c := c || substr(a, 1+floor(random()*length(a))::int, 1); if i=4 then c := c||'-'; end if; end loop;
    exit when not exists(select 1 from public.sprong_klaspas where code=c);
  end loop;
  insert into public.sprong_klaspas(code, naam, max_gebruik, valid_until) values (c, left('Partner: ' || r.naam, 80), 40, now() + interval '60 days');
  update public.sprong_partners set klaspas = c, updated_at = now() where id = p_id;
  return json_build_object('ok', true, 'klaspas', c);
end $$;
revoke all on function public.sprong_admin_partner_klaspas(bigint) from public, anon;
grant execute on function public.sprong_admin_partner_klaspas(bigint) to authenticated;

-- tegoed als uitbetaald markeren
create or replace function public.sprong_admin_partner_uitbetaald(p_id bigint) returns json
language plpgsql security definer set search_path to '' as $$
declare v numeric; nm text;
begin
  if not public.sprong_is_admin() then return json_build_object('error','forbidden'); end if;
  select naam into nm from public.sprong_partners where id = p_id;
  if not found then return json_build_object('error','onbekend'); end if;
  with u as (update public.sprong_partner_beloning set status = 'uitbetaald', uitbetaald_at = now() where partner_id = p_id and status = 'open' returning beloning)
  select coalesce(sum(beloning), 0) into v from u;
  begin insert into public.sprong_admin_log(admin_id, action, target, detail) values (auth.uid(), 'Partner uitbetaald', nm, '€' || replace(to_char(v, 'FM999990.00'), '.', ',')); exception when others then null; end;
  return json_build_object('ok', true, 'bedrag', v);
end $$;
revoke all on function public.sprong_admin_partner_uitbetaald(bigint) from public, anon;
grant execute on function public.sprong_admin_partner_uitbetaald(bigint) to authenticated;

-- percentage en looptijd voor alle partners
create or replace function public.sprong_admin_partner_cfg_set(p_pct numeric, p_maanden integer) returns json
language plpgsql security definer set search_path to '' as $$
begin
  if not public.sprong_is_admin() then return json_build_object('error','forbidden'); end if;
  if p_pct is null or p_pct < 0 or p_pct > 50 or p_maanden is null or p_maanden < 1 or p_maanden > 36 then return json_build_object('error','waarde'); end if;
  insert into public.sprong_config(key, value) values ('partner_pct', p_pct::text) on conflict (key) do update set value = excluded.value;
  insert into public.sprong_config(key, value) values ('partner_maanden', p_maanden::text) on conflict (key) do update set value = excluded.value;
  begin insert into public.sprong_admin_log(admin_id, action, target, detail) values (auth.uid(), 'Partner instelling', 'alle partners', p_pct::text || '% · ' || p_maanden::text || ' maanden'); exception when others then null; end;
  return json_build_object('ok', true);
end $$;
revoke all on function public.sprong_admin_partner_cfg_set(numeric, integer) from public, anon;
grant execute on function public.sprong_admin_partner_cfg_set(numeric, integer) to authenticated;

-- partner weghalen: kan alleen als er nog geen gezinnen aan hangen. Anders gaat de code uit (actief = false).
create or replace function public.sprong_admin_partner_delete(p_id bigint) returns json
language plpgsql security definer set search_path to '' as $$
declare nm text;
begin
  if not public.sprong_is_admin() then return json_build_object('error','forbidden'); end if;
  select naam into nm from public.sprong_partners where id = p_id;
  if not found then return json_build_object('error','onbekend'); end if;
  if exists(select 1 from public.sprong_partner_accounts where partner_id = p_id) or exists(select 1 from public.sprong_partner_beloning where partner_id = p_id) then
    update public.sprong_partners set actief = false, status = 'nee', updated_at = now() where id = p_id;
    return json_build_object('ok', true, 'uitgezet', true);
  end if;
  delete from public.sprong_partners where id = p_id;
  begin insert into public.sprong_admin_log(admin_id, action, target, detail) values (auth.uid(), 'Partner verwijderd', nm, null); exception when others then null; end;
  return json_build_object('ok', true);
end $$;
revoke all on function public.sprong_admin_partner_delete(bigint) from public, anon;
grant execute on function public.sprong_admin_partner_delete(bigint) to authenticated;
