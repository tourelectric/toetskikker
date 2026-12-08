-- Mails beheren vanuit beheer: per mail aan/uit, voor wie (ouders/leraren) en de tekst aanpassen.
-- d_* = standaardtekst, de kolommen zonder d_ zijn de eigen aanpassing (leeg = standaard).
-- In de teksten kun je woorden tussen {haakjes} gebruiken. Een regel met een leeg woord valt vanzelf weg.
create table if not exists public.sprong_mail_tpl (
  key text primary key,
  sort int not null default 100,
  groep text not null,
  naam text not null,
  wanneer text not null,
  verplicht boolean not null default false,
  extern boolean not null default false,
  aan boolean not null default true,
  kan_ouder boolean not null default true,
  kan_leraar boolean not null default false,
  kan_aanmelder boolean not null default false,
  voor_ouder boolean not null default true,
  voor_leraar boolean not null default false,
  vars text,
  d_subject text, d_kop text, d_regels text, d_knop text,
  subject text, kop text, regels text, knop text,
  updated_at timestamptz, updated_by uuid
);
alter table public.sprong_mail_tpl enable row level security;
revoke all on public.sprong_mail_tpl from anon, authenticated;

create table if not exists public.sprong_mail_stat (key text not null, day date not null, n int not null default 0, primary key (key, day));
alter table public.sprong_mail_stat enable row level security;
revoke all on public.sprong_mail_stat from anon, authenticated;

create or replace function public.sprong_mail_count(p_key text, p_n int default 1) returns void language sql security definer set search_path to '' as $$
  insert into public.sprong_mail_stat(key,day,n) values (p_key,(now() at time zone 'Europe/Amsterdam')::date,p_n)
  on conflict (key,day) do update set n = public.sprong_mail_stat.n + excluded.n;
$$;
revoke execute on function public.sprong_mail_count(text,int) from public, anon, authenticated;

insert into public.sprong_mail_tpl(key,sort,groep,naam,wanneer,verplicht,extern,kan_ouder,kan_leraar,kan_aanmelder,voor_ouder,voor_leraar,vars,d_subject,d_kop,d_regels,d_knop) values
('auth_bevestig',10,'Account','Bevestig je e-mailadres','Direct na het maken van een account (ouder of leraar).',true,true,true,true,false,true,true,null,'Bevestig je e-mailadres','','Deze mail verstuurt Supabase zelf. De tekst pas je aan in Supabase bij Authentication > Email Templates.',''),
('fact_welkom',20,'Betaling','Welkom: Maandpas gestart','Na de eerste betaling van de Maandpas. Met factuur als pdf.',true,false,true,true,false,true,true,
 '{bedrag} bedrag per maand · {volgende} datum volgende afschrijving · {dag} dag van de maand · {nr} factuurnummer',
 'Welkom! Je Maandpas van Toetskikker is gestart','Je Maandpas is gestart',
 E'Bedankt! Je betaling van {bedrag} is binnen en je Maandpas loopt.\nAl je kinderen hebben nu alles open: elke dag meer sprongen, proeftoetsen, uitleg, het maandthema en het printcentrum.\nElke maand {bedrag}. De volgende keer schrijven we het bedrag af rond {volgende}, daarna elke maand rond de {dag}e. Dat gaat met automatische incasso via onze betaalpartner Mollie, van de rekening waarmee je nu betaalde. Op je afschrift staat "Toetskikker maandpas".\nJe prijs blijft gelijk zolang je lid bent. Pauzeren of opzeggen doe je met één klik in de app, bij Ouders. Er is geen opzegtermijn.\nNiet tevreden? Binnen 14 dagen na deze eerste betaling krijg je je geld terug. Dat regel je op https://toetskikker.nl/herroepen/.\nDe voorwaarden lees je op https://toetskikker.nl/voorwaarden/. De factuur ({nr}) zit als pdf in de bijlage.',
 'Open de app'),
('fact_maand',30,'Betaling','Betaling gelukt (elke maand)','Na elke gelukte maandelijkse incasso. Met factuur als pdf.',false,false,true,true,false,true,true,
 '{bedrag} bedrag · {maand} maand van de betaling · {van} en {tot} periode · {volgende} volgende afschrijving · {nr} factuurnummer',
 'Betaling gelukt: Toetskikker {maand}','Je betaling is gelukt',
 E'We hebben {bedrag} ontvangen voor je Maandpas.\nDit is voor {van} t/m {tot}.\nDe volgende afschrijving is rond {volgende}.\nDe factuur ({nr}) zit als pdf in de bijlage.\nPauzeren of opzeggen kan altijd met één klik in de app, bij Ouders.',
 'Al je facturen'),
('fact_aankoop',40,'Betaling','Bedankt voor je aankoop','Na het kopen van een Jaarpas, Toetspas of Uitbreiding. Met factuur als pdf.',true,false,true,true,false,true,true,
 '{pas} naam van de pas · {bedrag} bedrag · {geldig} hoe lang de pas geldt · {nr} factuurnummer',
 'Bedankt voor je {pas} van Toetskikker','Je {pas} staat klaar',
 E'Bedankt! Je betaling van {bedrag} is binnen.\n{geldig}\nNiet tevreden? Binnen 14 dagen krijg je je geld terug. Dat regel je op https://toetskikker.nl/herroepen/.\nDe voorwaarden lees je op https://toetskikker.nl/voorwaarden/. De factuur ({nr}) zit als pdf in de bijlage.',
 'Open de app'),
('fact_credit',50,'Betaling','Geld teruggestort','Als je geld terugbetaalt (herroeping of terugbetaling in Mollie). Met creditnota als pdf.',true,false,true,true,false,true,true,
 '{bedrag} teruggestort bedrag · {nr} nummer creditnota · {factuur} oorspronkelijke factuur',
 'Je geld is teruggestort door Toetskikker','Je geld is teruggestort',
 E'We hebben {bedrag} teruggestort op de rekening waarmee je betaalde. Het staat meestal binnen een paar werkdagen op je rekening.\nDe creditnota ({nr}, bij factuur {factuur}) zit als pdf in de bijlage.\nJe kikker en de voortgang blijven bewaard. Je kind kan elke dag 1 sprong gratis blijven oefenen.',
 'Open de app'),
('fail0',60,'Betaling mislukt','Betaling niet gelukt','Op de dag dat een maandelijkse incasso mislukt of wordt teruggeboekt.',false,false,true,true,false,true,true,
 '{kind} naam van het kind · {bedrag_van} " van 4,95 euro" · {tot} uiterste betaaldatum',
 'Je betaling voor Toetskikker is niet gelukt','Je betaling is niet gelukt',
 E'De maandelijkse betaling{bedrag_van} voor Toetskikker is niet gelukt.\nEr is niets aan de hand. {kind} kan nog 7 dagen gewoon verder oefenen.\nBetaal het liefst zo snel mogelijk, uiterlijk op {tot}. Doe je dat niet, dan wordt je account gepauzeerd en sluit de app.\nJe kikker en alle voortgang blijven bewaard.',
 'Nu betalen'),
('fail3',61,'Betaling mislukt','Herinnering: nog 4 dagen','3 dagen na een mislukte incasso.',false,false,true,true,false,true,true,
 '{kind} · {bedrag_van} · {tot}',
 'Nog 4 dagen om je betaling voor Toetskikker te regelen','Nog 4 dagen om te betalen',
 E'De betaling{bedrag_van} voor Toetskikker is nog niet binnen.\nBetaal uiterlijk op {tot}. Daarna wordt je account gepauzeerd en kan {kind} niet meer oefenen.\nBetalen duurt een minuut. Alles blijft bewaard.',
 'Nu betalen'),
('fail6',62,'Betaling mislukt','Morgen pauze','6 dagen na een mislukte incasso.',false,false,true,true,false,true,true,
 '{kind} · {bedrag_van} · {tot}',
 'Morgen wordt je Toetskikker account gepauzeerd','Morgen wordt je account gepauzeerd',
 E'De betaling{bedrag_van} is nog niet gelukt. Morgen ({tot}) wordt je account gepauzeerd.\nDaarna kan {kind} niet meer oefenen tot er is betaald.\nBetaal je vandaag, dan merk je er niets van.',
 'Nu betalen'),
('fail7',63,'Betaling mislukt','Account gepauzeerd','7 dagen na een mislukte incasso, als er nog niet is betaald.',false,false,true,true,false,true,true,
 '{kind}',
 'Je Toetskikker account is gepauzeerd','Je account is gepauzeerd',
 E'We hebben de betaling niet kunnen ontvangen, daarom is je account gepauzeerd.\n{kind} en alle voortgang zijn bewaard. Zodra je betaalt, kan {kind} meteen weer verder.',
 'Betalen en weer verder'),
('week_ouder',70,'Oefenen','Weekoverzicht ouders','Elke zondag om 16:00, alleen als het weekoverzicht aan staat in de app.',false,false,true,false,false,true,false,
 '{kinderen} naam of namen van de kinderen. Onder je tekst komt per kind vanzelf wat het deed, wat goed ging, wat lastig was en een tip.',
 'Zo oefende {kinderen} deze week','Weekoverzicht','','Bekijk alles in de app'),
('week_leraar',75,'Oefenen','Weekoverzicht leraren','Elke zondag om 16:00 voor elke klas met leerlingen, alleen als het weekoverzicht aan staat.',false,false,false,true,false,false,true,
 '{klas} naam van de klas · {geoefend} aantal leerlingen dat oefende · {totaal} aantal leerlingen · {minuten} minuten samen · {goed} % goed · {aandacht} leerlingen die aandacht nodig hebben · {lastig} lastigste onderdeel',
 'Zo oefende {klas} deze week','Weekoverzicht van je klas',
 E'{geoefend} van de {totaal} leerlingen oefenden deze week, samen {minuten} minuten, {goed}% goed.\nLastigste onderdeel van de klas: {lastig}.\nAandacht nodig: {aandacht}.\nIn de app zie je per leerling wat goed gaat en wat nog lastig is. Met "Weektaak hierop" zet je er meteen een taak op.',
 'Open het klasoverzicht'),
('proef5',80,'Oefenen','Proefweek bijna voorbij','Dag 5 van de proefweek, alleen voor wie nog geen lid is.',false,false,true,false,false,true,false,
 '{kind} · {weekzin} zin over hoeveel er geoefend is · {prijs} prijs Maandpas',
 'Nog 2 dagen alles gratis bij Toetskikker','Nog 2 dagen alles gratis',
 E'{weekzin}\nOver 2 dagen stopt de proefweek. Daarna blijft 1 sprong per dag gratis.\nWil je alles houden, met proeftoetsen en uitleg? Dat kost {prijs} per maand voor al je kinderen. Opzeggen kan met een klik.\nJe hoeft niets te doen als je verder wilt met de gratis sprong.',
 'Bekijk de mogelijkheden'),
('toets28',90,'Oefenen','Nog 4 weken tot de toets','4 weken voor de doorstroomtoets, per kind in groep 8.',false,false,true,false,false,true,false,
 '{kind} · {datum} datum van de toets',
 'Nog 4 weken tot de doorstroomtoets van {kind}','Nog 4 weken tot de toets',
 E'De toets van {kind} is rond {datum}.\nPlan voor deze week: op elke oefendag een sprong van 10 minuten.\nLaat je kind deze week ook een proeftoets maken. Dan zie je per onderdeel waar het staat.\nEen proeftoets zegt iets over oefenen, niet over het schooladvies. Je kind kan niet zakken.',
 'Open de app'),
('toets14',91,'Oefenen','Nog 2 weken tot de toets','2 weken voor de doorstroomtoets.',false,false,true,false,false,true,false,
 '{kind} · {datum}',
 'Nog 2 weken tot de doorstroomtoets van {kind}','Nog 2 weken tot de toets',
 E'De toets van {kind} is rond {datum}.\nPlan voor deze week: nog een proeftoets, en daarna de twee lastigste onderdelen oefenen. Die staan in het ouderoverzicht.\nKort en vaak werkt beter dan lang. Tien minuten per dag is genoeg.',
 'Bekijk het ouderoverzicht'),
('toets7',92,'Oefenen','Nog 1 week tot de toets','1 week voor de doorstroomtoets.',false,false,true,false,false,true,false,
 '{kind} · {datum}',
 'Volgende week de doorstroomtoets van {kind}','Nog 1 week',
 E'De toets van {kind} is rond {datum}.\nDeze week hoeft er niets nieuws meer bij. Een korte sprong per dag houdt het warm.\nRust helpt nu het meest: op tijd naar bed en een gewoon ontbijt op de toetsdag.\nWordt je kind onrustig van de klok? Die kun je uitzetten bij Instellingen.',
 'Open de app'),
('proeftoets',95,'Oefenen','Eerste proeftoets gemaakt','Na de eerste proeftoets van een kind.',false,false,true,false,false,true,false,
 '{kind} · {uitslag} zin met de score',
 '{kind} maakte de eerste proeftoets','De eerste proeftoets is gemaakt',
 E'{uitslag}\nIn het ouderoverzicht zie je de uitslag per onderdeel en wat nog aandacht vraagt.\nDit is een schatting om mee te oefenen en geen schooladvies.',
 'Bekijk de uitslag'),
('tips_welkom',110,'Aanmelders','Welkom: gratis kerstpakket','Direct na aanmelden via het mailblok op de startpagina.',false,false,false,false,true,false,false,
 'Gebruik gewone links (https://...), die worden vanzelf klikbaar.',
 'Je gratis kerstpakket van Toetskikker','Je kerstpakket staat klaar',
 E'Leuk dat je je hebt aangemeld!\nHier is het gratis kerstpakket voor groep 6, 7 en 8: een escaperoom op papier, rekenen op de kerstmarkt, kleuren met sommen, pixelkunst, mandala''s en knutsels. Printen en gebruiken, zonder account.\nDe doorstroomtoets is eind januari. Met het oefenplan voor de kerstvakantie (10 minuten per dag) blijft de stof vers: https://toetskikker.nl/werkbladen/oefenplan-kerstvakantie-groep-7-8.pdf\nDe spiekkaarten: https://toetskikker.nl/werkbladen/spiekkaarten-doorstroomtoets.pdf\nMeer werkbladen staan op https://toetskikker.nl/werkbladen/\nKomt er een nieuw gratis digibord of werkblad bij, dan krijg je een korte mail. Meer niet.',
 'Open het kerstpakket')
on conflict (key) do update set sort=excluded.sort, groep=excluded.groep, naam=excluded.naam, wanneer=excluded.wanneer, verplicht=excluded.verplicht, extern=excluded.extern,
  kan_ouder=excluded.kan_ouder, kan_leraar=excluded.kan_leraar, kan_aanmelder=excluded.kan_aanmelder, vars=excluded.vars,
  d_subject=excluded.d_subject, d_kop=excluded.d_kop, d_regels=excluded.d_regels, d_knop=excluded.d_knop;

-- beheer: lijst met mails, standaard- en eigen tekst en hoeveel er de laatste 30 dagen zijn verstuurd
create or replace function public.sprong_admin_mails() returns json language plpgsql stable security definer set search_path to '' as $$
begin
  if not public.sprong_is_admin() then return json_build_object('error','forbidden'); end if;
  return json_build_object('lijst', (select coalesce(json_agg(json_build_object(
    'key',t.key,'groep',t.groep,'naam',t.naam,'wanneer',t.wanneer,'verplicht',t.verplicht,'extern',t.extern,'aan',t.aan,
    'kan_ouder',t.kan_ouder,'kan_leraar',t.kan_leraar,'kan_aanmelder',t.kan_aanmelder,'voor_ouder',t.voor_ouder,'voor_leraar',t.voor_leraar,'vars',t.vars,
    'd',json_build_object('subject',t.d_subject,'kop',t.d_kop,'regels',t.d_regels,'knop',t.d_knop),
    'c',json_build_object('subject',t.subject,'kop',t.kop,'regels',t.regels,'knop',t.knop),
    'updated_at',t.updated_at,
    'n30',(select coalesce(sum(s.n),0) from public.sprong_mail_stat s where s.key=t.key and s.day > current_date - 30),
    'laatst',(select max(s.day) from public.sprong_mail_stat s where s.key=t.key)
  ) order by t.sort),'[]') from public.sprong_mail_tpl t));
end $$;

create or replace function public.sprong_admin_mail_save(p_key text, p_aan boolean, p_ouder boolean, p_leraar boolean, p_subject text, p_kop text, p_regels text, p_knop text)
returns json language plpgsql security definer set search_path to '' as $$
declare t public.sprong_mail_tpl;
begin
  if not public.sprong_is_admin() then return json_build_object('error','forbidden'); end if;
  select * into t from public.sprong_mail_tpl where key=p_key for update;
  if not found or t.extern then return json_build_object('error','onbekend'); end if;
  update public.sprong_mail_tpl set
    aan = case when t.verplicht then true else coalesce(p_aan, t.aan) end,
    voor_ouder = case when t.kan_ouder then coalesce(p_ouder, t.voor_ouder) else false end,
    voor_leraar = case when t.kan_leraar then coalesce(p_leraar, t.voor_leraar) else false end,
    subject = nullif(btrim(left(p_subject,200)),''), kop = nullif(btrim(left(p_kop,120)),''),
    regels = nullif(btrim(left(p_regels,4000)),''), knop = nullif(btrim(left(p_knop,60)),''),
    updated_at = now(), updated_by = auth.uid()
  where key=p_key;
  -- gelijk aan de standaard? dan niets eigens bewaren
  update public.sprong_mail_tpl set subject=null where key=p_key and subject=d_subject;
  update public.sprong_mail_tpl set kop=null where key=p_key and kop=d_kop;
  update public.sprong_mail_tpl set regels=null where key=p_key and regels=d_regels;
  update public.sprong_mail_tpl set knop=null where key=p_key and knop=d_knop;
  begin insert into public.sprong_admin_log(admin_id, action, target, detail) values (auth.uid(), 'Mail aangepast', p_key, case when p_aan is false then 'uit' else 'aan' end); exception when others then null; end;
  return json_build_object('ok',true);
end $$;
revoke execute on function public.sprong_admin_mails(), public.sprong_admin_mail_save(text,boolean,boolean,boolean,text,text,text,text) from public, anon;
grant execute on function public.sprong_admin_mails(), public.sprong_admin_mail_save(text,boolean,boolean,boolean,text,text,text,text) to authenticated;

-- weekoverzicht voor leraren: per klas met minstens 1 leerling
create or replace function public.sprong_teacher_digest() returns json language sql stable security definer set search_path to '' as $$
  with k as (
    select c.id class_id, c.name klas, a.id account_id, u.email, a.unsub_token, kid.id kid_id, kid.nickname
    from public.sprong_classes c join public.sprong_accounts a on a.id=c.teacher_id join auth.users u on u.id=a.id
    join public.sprong_kids kid on kid.class_id=c.id
    where a.role='leraar' and a.weekly_mail and u.email_confirmed_at is not null),
  s as (
    select k.*, (select count(*) from public.sprong_answers x where x.kid_id=k.kid_id and x.t>now()-interval '7 days') n,
      (select coalesce(sum(x.ms),0) from public.sprong_answers x where x.kid_id=k.kid_id and x.t>now()-interval '7 days') ms,
      (select sum(case when x.ok then 1 else 0 end) from public.sprong_answers x where x.kid_id=k.kid_id and x.t>now()-interval '7 days') ok
    from k)
  select coalesce(json_agg(r),'[]') from (
    select class_id, klas, account_id, email, unsub_token, count(*) totaal, count(*) filter (where n>0) geoefend,
      round(sum(ms)/60000.0) minuten, case when sum(n)>0 then round(100.0*sum(ok)/sum(n)) end goed,
      (select string_agg(nickname, ', ') from (select s2.nickname from s s2 where s2.class_id=s.class_id and (s2.n=0 or (s2.n>=10 and 100.0*s2.ok/s2.n<60)) order by s2.n limit 5) z) aandacht,
      (select x.skill from public.sprong_answers x join public.sprong_kids kk on kk.id=x.kid_id where kk.class_id=s.class_id and x.t>now()-interval '7 days'
         group by x.skill having count(*)>=10 order by avg(case when x.ok then 1 else 0 end) asc limit 1) lastig
    from s group by class_id, klas, account_id, email, unsub_token) r;
$$;
revoke execute on function public.sprong_teacher_digest() from public, anon, authenticated;
