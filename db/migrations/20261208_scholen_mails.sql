-- Beheer > Mails > Scholen: conceptmails aan basisscholen (door de AI klaargezet), Michael doet ja, nee of past aan.
-- De AI (Lars, Controlekamer) zet rijen in sprong_school_leads. Er wordt niets automatisch verstuurd.

create table if not exists public.sprong_school_leads (
  id bigserial primary key,
  school text not null,
  plaats text,
  provincie text,
  website text,
  email text not null,
  email_bron text,                 -- pagina op de schoolsite waar het adres staat
  haak text,                       -- wat er uit hun eigen site is gehaald
  haak_soort text,                 -- korte soort, om te leren (bijv. 'schoolplan', 'nieuws', 'methode', 'schoolreis')
  onderwerp_variant text,          -- welke onderwerpregel-variant (A, B, ...)
  onderwerp text not null,
  tekst text not null,             -- gewone tekst, eerste regel is de aanhef, laatste regels de afmeldregel
  status text not null default 'concept' check (status in ('concept','goedgekeurd','afgewezen','verstuurd','afgemeld')),
  antwoord text not null default 'geen' check (antwoord in ('geen','reactie','klaspas','kinderen_oefenen','nee')),
  notitie text,
  created_at timestamptz not null default now(),
  besluit_at timestamptz,
  verstuurd_at timestamp with time zone,
  updated_at timestamptz not null default now()
);
create unique index if not exists sprong_school_leads_email_uq on public.sprong_school_leads (lower(email));
alter table public.sprong_school_leads enable row level security;

create table if not exists public.sprong_school_optout (
  waarde text primary key,         -- mailadres of domein, kleine letters
  created_at timestamptz not null default now()
);
alter table public.sprong_school_optout enable row level security;

-- lijst voor beheer (alleen admins)
create or replace function public.sprong_admin_scholen() returns json language plpgsql stable security definer set search_path to '' as $$
begin
  if not public.sprong_is_admin() then return json_build_object('error','forbidden'); end if;
  return json_build_object(
    'lijst', (select coalesce(json_agg(x),'[]') from (
      select id, school, plaats, provincie, website, email, email_bron, haak, haak_soort, onderwerp_variant, onderwerp, tekst, status, antwoord, notitie, created_at, besluit_at, verstuurd_at
      from public.sprong_school_leads
      order by (status='concept') desc, (status='goedgekeurd') desc, created_at desc, id desc limit 400) x),
    'leer', (select coalesce(json_agg(y),'[]') from (
      select coalesce(haak_soort,'onbekend') as haak_soort, coalesce(onderwerp_variant,'-') as variant,
        count(*) filter (where status='verstuurd') as verstuurd,
        count(*) filter (where antwoord<>'geen') as reacties,
        count(*) filter (where antwoord in ('klaspas','kinderen_oefenen')) as klaspas,
        count(*) filter (where antwoord='kinderen_oefenen') as oefenen
      from public.sprong_school_leads group by 1,2 order by 3 desc, 1) y)
  );
end $$;

-- opslaan: tekst aanpassen, ja (goedgekeurd), nee (afgewezen), verstuurd, afgemeld, antwoord
create or replace function public.sprong_admin_school_save(p_id bigint, p_onderwerp text, p_tekst text, p_status text, p_antwoord text default null, p_notitie text default null)
returns json language plpgsql security definer set search_path to '' as $$
declare r public.sprong_school_leads;
begin
  if not public.sprong_is_admin() then return json_build_object('error','forbidden'); end if;
  select * into r from public.sprong_school_leads where id=p_id for update;
  if not found then return json_build_object('error','onbekend'); end if;
  if p_status not in ('concept','goedgekeurd','afgewezen','verstuurd','afgemeld') then return json_build_object('error','status'); end if;
  if p_antwoord is not null and p_antwoord not in ('geen','reactie','klaspas','kinderen_oefenen','nee') then return json_build_object('error','antwoord'); end if;
  if btrim(coalesce(p_onderwerp,''))='' or btrim(coalesce(p_tekst,''))='' then return json_build_object('error','leeg'); end if;
  if p_status='goedgekeurd' and p_tekst !~* 'afmeld' then return json_build_object('error','afmeldregel'); end if;
  if p_status='goedgekeurd' and exists (select 1 from public.sprong_school_optout o where o.waarde in (lower(r.email), split_part(lower(r.email),'@',2))) then return json_build_object('error','optout'); end if;
  update public.sprong_school_leads set
    onderwerp = btrim(left(p_onderwerp,200)), tekst = btrim(left(p_tekst,4000)), status = p_status,
    antwoord = coalesce(p_antwoord, antwoord), notitie = coalesce(p_notitie, notitie),
    besluit_at = case when p_status <> r.status then now() else besluit_at end,
    verstuurd_at = case when p_status='verstuurd' and r.verstuurd_at is null then now() else verstuurd_at end,
    updated_at = now()
  where id=p_id;
  if p_status='afgemeld' then insert into public.sprong_school_optout(waarde) values (lower(r.email)) on conflict do nothing; end if;
  begin insert into public.sprong_admin_log(admin_id, action, target, detail) values (auth.uid(), 'School-mail', p_id::text, p_status); exception when others then null; end;
  return json_build_object('ok',true);
end $$;

revoke all on table public.sprong_school_leads, public.sprong_school_optout from public, anon, authenticated;
revoke execute on function public.sprong_admin_scholen(), public.sprong_admin_school_save(bigint,text,text,text,text,text) from public, anon;
grant execute on function public.sprong_admin_scholen(), public.sprong_admin_school_save(bigint,text,text,text,text,text) to authenticated;
