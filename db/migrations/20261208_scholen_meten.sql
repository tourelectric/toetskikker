-- Scholen-mails meten zonder meetpixel: klikken per school (met scannerfilter) en de trechter
-- verstuurd -> geklikt -> leraar aangemeld -> klas -> klaspas -> gezinnen.
create table if not exists public.sprong_school_klik (
  id bigserial primary key,
  lead_id bigint not null references public.sprong_school_leads(id) on delete cascade,
  soort text not null check (soort in ('leraren','app')),
  scanner boolean not null default false,
  at timestamptz not null default now()
);
create index if not exists sprong_school_klik_lead on public.sprong_school_klik(lead_id);
alter table public.sprong_school_klik enable row level security;
revoke all on public.sprong_school_klik from anon, authenticated;

create or replace function public.sprong_admin_scholen()
 returns json language plpgsql stable security definer set search_path to ''
as $function$
begin
  if not public.sprong_is_admin() then return json_build_object('error','forbidden'); end if;
  return json_build_object(
    'lijst', (select coalesce(json_agg(x),'[]') from (
      select l.id, l.school, l.plaats, l.provincie, l.website, l.email, l.email_bron, l.haak, l.haak_soort, l.onderwerp_variant, l.onderwerp, l.tekst, l.status, l.antwoord, l.notitie, l.created_at, l.besluit_at, l.verstuurd_at,
        m.klik, m.klik_leraren, m.klik_app, m.klik_scan, m.laatste_klik,
        m.leraren, m.klassen, m.klaspas, m.gezinnen
      from public.sprong_school_leads l
      cross join lateral (
        select
          (select count(*) from public.sprong_school_klik k where k.lead_id=l.id and not k.scanner) klik,
          (select count(*) from public.sprong_school_klik k where k.lead_id=l.id and not k.scanner and k.soort='leraren') klik_leraren,
          (select count(*) from public.sprong_school_klik k where k.lead_id=l.id and not k.scanner and k.soort='app') klik_app,
          (select count(*) from public.sprong_school_klik k where k.lead_id=l.id and k.scanner) klik_scan,
          (select max(k.at) from public.sprong_school_klik k where k.lead_id=l.id and not k.scanner) laatste_klik,
          (select count(*) from auth.users u where u.raw_user_meta_data->>'school_lead' = l.id::text) leraren,
          (select count(*) from public.sprong_classes c join auth.users u on u.id=c.teacher_id where u.raw_user_meta_data->>'school_lead' = l.id::text) klassen,
          (select count(*) from public.sprong_klaspas p join auth.users u on u.id=p.teacher_id where u.raw_user_meta_data->>'school_lead' = l.id::text) klaspas,
          (select count(*) from public.sprong_klaspas_gebruik g join public.sprong_klaspas p on p.code=g.code join auth.users u on u.id=p.teacher_id where u.raw_user_meta_data->>'school_lead' = l.id::text) gezinnen
      ) m
      order by (l.status='concept') desc, (l.status='goedgekeurd') desc, l.created_at desc, l.id desc limit 400) x),
    'leer', (select coalesce(json_agg(y),'[]') from (
      select coalesce(haak_soort,'onbekend') as haak_soort, coalesce(onderwerp_variant,'-') as variant,
        count(*) filter (where status='verstuurd') as verstuurd,
        count(*) filter (where status='verstuurd' and exists (select 1 from public.sprong_school_klik k where k.lead_id=l.id and not k.scanner)) as geklikt,
        count(*) filter (where exists (select 1 from auth.users u where u.raw_user_meta_data->>'school_lead' = l.id::text)) as leraren,
        count(*) filter (where antwoord<>'geen') as reacties,
        count(*) filter (where antwoord in ('klaspas','kinderen_oefenen')) as klaspas,
        count(*) filter (where antwoord='kinderen_oefenen') as oefenen
      from public.sprong_school_leads l group by 1,2 order by 3 desc, 1) y)
  );
end $function$;
