-- Elke verstuurde mail vastleggen (wie, wat, wanneer, geopend, geklikt) en nieuwsbrieven vanuit beheer.
create table if not exists public.sprong_mail_sent (
  id uuid primary key default gen_random_uuid(),
  key text not null,
  account_id uuid,
  email text not null,
  role text,
  subject text,
  ref text,
  sent_at timestamptz not null default now(),
  ok boolean not null default true,
  error text,
  resend_id text,
  opened_at timestamptz, opens int not null default 0,
  clicked_at timestamptz, clicks int not null default 0
);
create index if not exists sprong_mail_sent_key on public.sprong_mail_sent(key, sent_at desc);
create index if not exists sprong_mail_sent_at on public.sprong_mail_sent(sent_at desc);
create index if not exists sprong_mail_sent_acc on public.sprong_mail_sent(account_id);
alter table public.sprong_mail_sent enable row level security;
revoke all on public.sprong_mail_sent from anon, authenticated;

-- open- en klikmeting (aangeroepen door de edge function sprong-mail-open)
create or replace function public.sprong_mail_hit(p_id uuid, p_click boolean) returns void language sql security definer set search_path to '' as $$
  update public.sprong_mail_sent set
    opened_at = coalesce(opened_at, now()), opens = opens + case when p_click then 0 else 1 end,
    clicked_at = case when p_click then coalesce(clicked_at, now()) else clicked_at end, clicks = clicks + case when p_click then 1 else 0 end
  where id = p_id;
$$;
revoke execute on function public.sprong_mail_hit(uuid,boolean) from public, anon, authenticated;

create table if not exists public.sprong_newsletters (
  id bigserial primary key,
  batch uuid,
  titel text not null default 'Nieuwsbrief',
  subject text not null default '',
  kop text not null default '',
  regels text not null default '',
  knop text, link text,
  doel text[] not null default array['leden','gratis'],
  status text not null default 'concept' check (status in ('concept','gepland','bezig','verstuurd')),
  aan boolean not null default false,
  gepland_op timestamptz,
  ai_vraag text,
  created_at timestamptz not null default now(), updated_at timestamptz,
  sent_at timestamptz, n_sent int not null default 0
);
alter table public.sprong_newsletters enable row level security;
revoke all on public.sprong_newsletters from anon, authenticated;

-- ontvangers van een nieuwsbrief: alleen wie mail van ons wil (weekoverzicht/mails aan, of aangemeld via het mailblok)
create or replace function public.sprong_newsletter_recipients(p_doel text[]) returns table(email text, account_id uuid, role text, unsub text) language sql stable security definer set search_path to '' as $$
  select distinct on (lower(x.email)) x.email, x.account_id, x.role, x.unsub from (
    select u.email, a.id account_id, a.role, 'acc:'||a.unsub_token unsub
    from public.sprong_accounts a join auth.users u on u.id=a.id
    where a.weekly_mail and u.email_confirmed_at is not null and u.email is not null
      and ( (a.role='ouder' and 'leden' = any(p_doel) and (coalesce(a.toetspas_paid,false) or a.sub_status in ('active','paused') or exists(select 1 from public.sprong_purchases p where p.account_id=a.id and p.source='mollie' and (p.valid_until is null or p.valid_until>now()))))
         or (a.role='ouder' and 'gratis' = any(p_doel) and not (coalesce(a.toetspas_paid,false) or a.sub_status in ('active','paused') or exists(select 1 from public.sprong_purchases p where p.account_id=a.id and p.source='mollie' and (p.valid_until is null or p.valid_until>now()))))
         or (a.role='leraar' and 'leraren' = any(p_doel)) )
    union all
    select t.email, null, 'aanmelder', 'tips:'||t.token from public.sprong_mail_tips t
    where 'aanmelders' = any(p_doel) and t.afgemeld_at is null
  ) x order by lower(x.email), x.account_id nulls last;
$$;
revoke execute on function public.sprong_newsletter_recipients(text[]) from public, anon, authenticated;

-- beheer: verstuurde mails, met filter op soort en zoekwoord (mailadres)
create or replace function public.sprong_admin_mail_sent(p_key text default null, p_q text default null, p_limit int default 100) returns json language plpgsql stable security definer set search_path to '' as $$
begin
  if not public.sprong_is_admin() then return json_build_object('error','forbidden'); end if;
  return json_build_object('lijst', (select coalesce(json_agg(r order by r.sent_at desc),'[]') from (
    select s.id, s.key, s.email, s.role, s.subject, s.ref, s.sent_at, s.ok, s.error, s.opened_at, s.opens, s.clicked_at, s.clicks
    from public.sprong_mail_sent s
    where (p_key is null or p_key='' or s.key=p_key) and (p_q is null or p_q='' or s.email ilike '%'||p_q||'%')
    order by s.sent_at desc limit least(greatest(coalesce(p_limit,100),1),500)) r));
end $$;

-- beheer: cijfers per mail (laatste p_days dagen)
create or replace function public.sprong_admin_mail_stats(p_days int default 30) returns json language plpgsql stable security definer set search_path to '' as $$
begin
  if not public.sprong_is_admin() then return json_build_object('error','forbidden'); end if;
  return json_build_object('per', (select coalesce(json_object_agg(key, json_build_object('n',n,'open',o,'klik',k,'fout',f)),'{}') from (
      select key, count(*) filter (where ok) n, count(*) filter (where opened_at is not null) o, count(*) filter (where clicked_at is not null) k, count(*) filter (where not ok) f
      from public.sprong_mail_sent where sent_at > now() - make_interval(days => p_days) group by key) x),
    'totaal', (select json_build_object('n',count(*) filter (where ok),'open',count(*) filter (where opened_at is not null),'klik',count(*) filter (where clicked_at is not null))
      from public.sprong_mail_sent where sent_at > now() - make_interval(days => p_days)));
end $$;

create or replace function public.sprong_admin_newsletters() returns json language plpgsql stable security definer set search_path to '' as $$
begin
  if not public.sprong_is_admin() then return json_build_object('error','forbidden'); end if;
  return json_build_object('lijst', (select coalesce(json_agg(json_build_object('id',n.id,'batch',n.batch,'titel',n.titel,'subject',n.subject,'kop',n.kop,'regels',n.regels,'knop',n.knop,'link',n.link,
      'doel',n.doel,'status',n.status,'aan',n.aan,'gepland_op',n.gepland_op,'created_at',n.created_at,'sent_at',n.sent_at,'n_sent',n.n_sent,
      'open',(select count(*) from public.sprong_mail_sent s where s.key='nieuwsbrief' and s.ref=n.id::text and s.opened_at is not null),
      'klik',(select count(*) from public.sprong_mail_sent s where s.key='nieuwsbrief' and s.ref=n.id::text and s.clicked_at is not null)
    ) order by n.created_at desc),'[]') from public.sprong_newsletters n),
    'bereik', json_build_object(
      'leden',(select count(*) from public.sprong_newsletter_recipients(array['leden'])),
      'gratis',(select count(*) from public.sprong_newsletter_recipients(array['gratis'])),
      'leraren',(select count(*) from public.sprong_newsletter_recipients(array['leraren'])),
      'aanmelders',(select count(*) from public.sprong_newsletter_recipients(array['aanmelders']))));
end $$;

create or replace function public.sprong_admin_newsletter_save(p_id bigint, p_titel text, p_subject text, p_kop text, p_regels text, p_knop text, p_link text, p_doel text[], p_aan boolean, p_gepland timestamptz)
returns json language plpgsql security definer set search_path to '' as $$
declare n public.sprong_newsletters; d text[];
begin
  if not public.sprong_is_admin() then return json_build_object('error','forbidden'); end if;
  select * into n from public.sprong_newsletters where id=p_id for update;
  if not found then return json_build_object('error','onbekend'); end if;
  if n.status in ('bezig','verstuurd') then return json_build_object('error','al_verstuurd'); end if;
  d := array(select x from unnest(coalesce(p_doel, n.doel)) x where x in ('leden','gratis','leraren','aanmelders'));
  if p_aan and (p_gepland is null) then return json_build_object('error','datum'); end if;
  if p_aan and (coalesce(btrim(p_subject),'')='' or coalesce(btrim(p_regels),'')='' or cardinality(d)=0) then return json_build_object('error','leeg'); end if;
  if p_link is not null and p_link<>'' and p_link !~ '^https://(www\.)?toetskikker\.nl(/|$)' then return json_build_object('error','link'); end if;
  update public.sprong_newsletters set titel=left(coalesce(nullif(btrim(p_titel),''),titel),80), subject=left(coalesce(p_subject,''),200), kop=left(coalesce(p_kop,''),120),
    regels=left(coalesce(p_regels,''),6000), knop=nullif(left(btrim(coalesce(p_knop,'')),60),''), link=nullif(btrim(coalesce(p_link,'')),''), doel=d,
    aan=coalesce(p_aan,false), gepland_op=p_gepland, status=case when coalesce(p_aan,false) then 'gepland' else 'concept' end, updated_at=now()
  where id=p_id;
  begin insert into public.sprong_admin_log(admin_id, action, target, detail) values (auth.uid(), case when p_aan then 'Nieuwsbrief ingepland' else 'Nieuwsbrief opgeslagen' end, p_id::text, p_titel); exception when others then null; end;
  return json_build_object('ok',true);
end $$;

create or replace function public.sprong_admin_newsletter_delete(p_id bigint) returns json language plpgsql security definer set search_path to '' as $$
begin
  if not public.sprong_is_admin() then return json_build_object('error','forbidden'); end if;
  delete from public.sprong_newsletters where id=p_id and status in ('concept','gepland');
  return json_build_object('ok',true);
end $$;

revoke execute on function public.sprong_admin_mail_sent(text,text,int), public.sprong_admin_mail_stats(int), public.sprong_admin_newsletters(),
  public.sprong_admin_newsletter_save(bigint,text,text,text,text,text,text,text[],boolean,timestamptz), public.sprong_admin_newsletter_delete(bigint) from public, anon;
grant execute on function public.sprong_admin_mail_sent(text,text,int), public.sprong_admin_mail_stats(int), public.sprong_admin_newsletters(),
  public.sprong_admin_newsletter_save(bigint,text,text,text,text,text,text,text[],boolean,timestamptz), public.sprong_admin_newsletter_delete(bigint) to authenticated;

-- nieuwe mails: opzegging en pauze bevestigen, en de nieuwsbrief zelf (aan/uit voor alles)
insert into public.sprong_mail_tpl(key,sort,groep,naam,wanneer,verplicht,extern,kan_ouder,kan_leraar,kan_aanmelder,voor_ouder,voor_leraar,vars,d_subject,d_kop,d_regels,d_knop) values
('sub_stop',55,'Betaling','Opzegging bevestigd','Direct nadat een ouder de Maandpas opzegt.',true,false,true,false,false,true,false,
 '{naam} voornaam · {tot} tot wanneer je kind nog kan oefenen',
 'Je opzegging bij Toetskikker is gelukt','Je hebt opgezegd',
 E'Hoi {naam},\nJe Maandpas is opgezegd. Er wordt niets meer afgeschreven.\n- Oefenen kan nog tot: {tot}\n- Daarna: elke dag 1 sprong gratis\nJe kikker en alle voortgang blijven bewaard. Kom je later terug, dan gaat je kind verder waar het was.',
 'Open de app'),
('sub_pauze',56,'Betaling','Pauze bevestigd','Direct nadat een ouder de Maandpas pauzeert.',false,false,true,false,false,true,false,
 '{naam} voornaam · {tot} datum waarop het weer start',
 'Je Maandpas staat op pauze','Je Maandpas staat op pauze',
 E'Hoi {naam},\nJe Maandpas staat op pauze. In die tijd wordt er niets afgeschreven.\n- Start weer op: {tot}\n- Prijs: blijft gelijk\nWil je eerder verder? Tik in de app bij Ouders op "Nu weer starten".',
 'Open de app'),
('nieuwsbrief',120,'Nieuwsbrief','Nieuwsbrief','Alleen als jij een nieuwsbrief inplant. Gaat naar wie mail van ons wil ontvangen.',false,false,true,true,true,true,true,
 'De tekst maak je per nieuwsbrief, hieronder bij Nieuwsbrief.',null,null,null,null)
on conflict (key) do update set sort=excluded.sort, groep=excluded.groep, naam=excluded.naam, wanneer=excluded.wanneer, verplicht=excluded.verplicht,
  kan_ouder=excluded.kan_ouder, kan_leraar=excluded.kan_leraar, kan_aanmelder=excluded.kan_aanmelder, vars=excluded.vars,
  d_subject=excluded.d_subject, d_kop=excluded.d_kop, d_regels=excluded.d_regels, d_knop=excluded.d_knop;

-- standaardteksten korter en met feitenvak (regels die met "- " beginnen) en nette links: [tekst](https://...)
update public.sprong_mail_tpl set d_regels = E'Hoi {naam},\nBedankt! Je Maandpas loopt. Al je kinderen hebben nu alles open.\n- Prijs: {bedrag} per maand, zolang je lid bent\n- Volgende afschrijving: rond {volgende}\n- Opzeggen of pauzeren: 1 klik in de app, bij Ouders\nWe schrijven elke maand rond de {dag}e af via automatische incasso (Mollie), van de rekening waarmee je nu betaalde. Op je afschrift staat "Toetskikker maandpas".\nNiet tevreden? Binnen 14 dagen krijg je je geld terug: [geld terug vragen](https://toetskikker.nl/herroepen/). De [voorwaarden](https://toetskikker.nl/voorwaarden/) en de factuur ({nr}) vind je ook in de bijlage en in de app.',
  vars='{naam} voornaam · {bedrag} bedrag per maand · {volgende} datum volgende afschrijving · {dag} dag van de maand · {nr} factuurnummer' where key='fact_welkom';
update public.sprong_mail_tpl set d_regels = E'Hoi {naam},\nDank je! Je betaling voor de Maandpas is binnen.\n- Bedrag: {bedrag}\n- Periode: {van} t/m {tot}\n- Volgende afschrijving: rond {volgende}\nDe factuur ({nr}) zit in de bijlage. Pauzeren of opzeggen kan altijd met 1 klik in de app.',
  vars='{naam} voornaam · {bedrag} bedrag · {maand} maand · {van} en {tot} periode · {volgende} volgende afschrijving · {nr} factuurnummer' where key='fact_maand';
update public.sprong_mail_tpl set d_regels = E'Hoi {naam},\nBedankt! Je {pas} staat klaar voor al je kinderen.\n- Bedrag: {bedrag}, één keer\n- Geldig: {geldig}\n- Afschrijvingen: geen, hij stopt vanzelf\nNiet tevreden? Binnen 14 dagen krijg je je geld terug: [geld terug vragen](https://toetskikker.nl/herroepen/). De [voorwaarden](https://toetskikker.nl/voorwaarden/) en de factuur ({nr}) vind je ook in de bijlage en in de app.',
  vars='{naam} voornaam · {pas} naam van de pas · {bedrag} bedrag · {geldig} hoe lang de pas geldt · {nr} factuurnummer' where key='fact_aankoop';
update public.sprong_mail_tpl set d_regels = E'Hoi {naam},\nWe hebben je geld teruggestort.\n- Bedrag: {bedrag}\n- Naar: de rekening waarmee je betaalde\n- Op je rekening: meestal binnen een paar werkdagen\nDe creditnota ({nr}, bij factuur {factuur}) zit in de bijlage. Je kikker en de voortgang blijven bewaard, en je kind kan elke dag 1 sprong gratis blijven oefenen.',
  vars='{naam} voornaam · {bedrag} teruggestort bedrag · {nr} nummer creditnota · {factuur} oorspronkelijke factuur' where key='fact_credit';
update public.sprong_mail_tpl set d_regels = E'Leuk dat je je hebt aangemeld!\nHier is het gratis kerstpakket voor groep 6, 7 en 8: een escaperoom op papier, rekenen op de kerstmarkt, kleuren met sommen, pixelkunst, mandala''s en knutsels. Printen en gebruiken, zonder account.\nHandig voor de vakantie: de doorstroomtoets is eind januari. Met het [oefenplan voor de kerstvakantie](https://toetskikker.nl/werkbladen/oefenplan-kerstvakantie-groep-7-8.pdf) (10 minuten per dag) en de [spiekkaarten](https://toetskikker.nl/werkbladen/spiekkaarten-doorstroomtoets.pdf) blijft de stof vers. Meer staat bij de [gratis werkbladen](https://toetskikker.nl/werkbladen/).\nKomt er een nieuw gratis digibord of werkblad bij, dan krijg je een korte mail. Meer niet.',
  vars='Een link maak je zo: [tekst](https://toetskikker.nl/...). Een regel die met "- " begint komt in het grijze vak.' where key='tips_welkom';
update public.sprong_mail_tpl set vars = coalesce(vars||' · ','') || 'Link: [tekst](https://...) · Regel met "- " komt in het vak' where key not in ('tips_welkom','auth_bevestig','nieuwsbrief','week_ouder') and vars not like '%Link:%';

-- ingeplande nieuwsbrieven versturen (elke 10 minuten kijken) en het maillogboek na 13 maanden opruimen
create or replace function public.sprong_newsletter_kick() returns void language plpgsql security definer set search_path to '' as $$
begin
  if exists (select 1 from public.sprong_newsletters where aan and status='gepland' and gepland_op <= now()) then
    perform net.http_post(url:='https://kkigybjlqkebbcwziqae.supabase.co/functions/v1/sprong-nieuwsbrief',
      headers:=jsonb_build_object('Content-Type','application/json','x-cron-secret',(select value from public.sprong_config where key='cron_secret')),
      body:='{"action":"cron"}'::jsonb);
  end if;
  delete from public.sprong_mail_sent where sent_at < now() - interval '13 months';
end $$;
revoke execute on function public.sprong_newsletter_kick() from public, anon, authenticated;
select cron.unschedule('sprong-nieuwsbrief') where exists (select 1 from cron.job where jobname='sprong-nieuwsbrief');
select cron.schedule('sprong-nieuwsbrief', '*/10 * * * *', 'select public.sprong_newsletter_kick()');
