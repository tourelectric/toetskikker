-- Proefweek per account in plaats van per kind op het apparaat.
-- Nog NIET uitgevoerd op Supabase kkigybjlqkebbcwziqae: eerst akkoord van Michael.
alter table public.sprong_accounts add column if not exists trial_until timestamptz, add column if not exists trial_status text;

create table if not exists public.sprong_trial_emails(
  email_hash text primary key,
  account_id uuid,
  started_at timestamptz not null default now()
);
alter table public.sprong_trial_emails enable row level security;

create table if not exists public.sprong_blocked_domains(domain text primary key);
alter table public.sprong_blocked_domains enable row level security;
insert into public.sprong_blocked_domains(domain) values
('mailinator.com'),('guerrillamail.com'),('guerrillamail.net'),('guerrillamail.org'),('guerrillamail.biz'),('grr.la'),('sharklasers.com'),
('10minutemail.com'),('10minutemail.net'),('yopmail.com'),('yopmail.fr'),('tempmail.com'),('temp-mail.org'),('temp-mail.io'),('tempmail.net'),
('trashmail.com'),('trashmail.net'),('getnada.com'),('nada.email'),('dispostable.com'),('maildrop.cc'),('throwawaymail.com'),('fakeinbox.com'),
('mintemail.com'),('mohmal.com'),('emailondeck.com'),('spamgourmet.com'),('tempail.com'),('moakt.com'),('burnermail.io'),('discard.email'),
('mailnesia.com'),('inboxkitten.com'),('tmpmail.org'),('tmail.ws'),('mytemp.email'),('tempr.email'),('wegwerfmail.de'),('wegwerfemail.de'),
('einrot.com'),('spambox.us'),('mailcatch.com'),('mvrht.net'),('jetable.org'),('crazymailing.com'),('trbvm.com'),('dropmail.me'),('emailfake.com'),
('fakemail.net'),('cuvox.de'),('armyspy.com'),('dayrep.com'),('rhyta.com'),('teleworm.us'),('superrito.com'),('gustr.com'),('fleckens.hu')
on conflict do nothing;

create or replace function public.sprong_norm_email(p text) returns text
language sql immutable set search_path to '' as $$
  select case when p is null or position('@' in p)=0 then null else
    (case when split_part(lower(trim(p)),'@',2) in ('gmail.com','googlemail.com')
          then replace(split_part(split_part(lower(trim(p)),'@',1),'+',1),'.','')
          else split_part(split_part(lower(trim(p)),'@',1),'+',1) end)
    || '@' ||
    (case when split_part(lower(trim(p)),'@',2)='googlemail.com' then 'gmail.com' else split_part(lower(trim(p)),'@',2) end)
  end $$;

-- intern: proefweek claimen voor een account. Niet aanroepbaar door gebruikers.
create or replace function public.sprong_trial_claim(p_account uuid) returns void
language plpgsql security definer set search_path to '' as $$
declare u record; v_norm text; v_hash text; v_dom text; a public.sprong_accounts;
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
  v_hash:=encode(sha256(convert_to(v_norm,'utf8')),'hex');
  insert into public.sprong_trial_emails(email_hash,account_id) values(v_hash,p_account) on conflict do nothing;
  if exists(select 1 from public.sprong_trial_emails t where t.email_hash=v_hash and t.account_id=p_account) then
    update public.sprong_accounts set trial_until=now()+interval '7 days', trial_status='ok' where id=p_account;
  else
    update public.sprong_accounts set trial_status='al_gebruikt' where id=p_account;
  end if;
end $$;
revoke all on function public.sprong_trial_claim(uuid) from public, anon, authenticated;
revoke all on function public.sprong_norm_email(text) from public, anon, authenticated;

-- bestaande accounts: proefweek loopt vanaf aanmaak
update public.sprong_accounts a set trial_until=a.created_at+interval '7 days', trial_status='ok'
 where a.trial_until is null and exists(select 1 from auth.users u where u.id=a.id and u.email_confirmed_at is not null);
insert into public.sprong_trial_emails(email_hash,account_id)
 select encode(sha256(convert_to(public.sprong_norm_email(u.email),'utf8')),'hex'), a.id
 from public.sprong_accounts a join auth.users u on u.id=a.id
 where u.email is not null and a.trial_status='ok' on conflict do nothing;

-- ensure_account: proef claimen en teruggeven
create or replace function public.sprong_ensure_account(p_role text, p_name text) returns json
language plpgsql security definer set search_path to '' as $$
declare a public.sprong_accounts; v_code text;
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
  return json_build_object('role',a.role,'name',a.name,'paid','toetspas'=any(public.sprong_owned(a.id)),'owned',public.sprong_owned(a.id),'ref_code',a.ref_code,'weekly_mail',a.weekly_mail,'referred',a.referred_by is not null,'created_at',a.created_at,
    'trial_until',a.trial_until,'trial_status',a.trial_status,
    'sub',json_build_object('status',a.sub_status,'since',a.sub_since,'paid_until',a.sub_paid_until,'months',a.sub_months,'paused_until',a.sub_paused_until,'price',a.sub_price,
       'pay_failed_at',a.pay_failed_at,'pay_deadline',case when a.pay_failed_at is not null then a.pay_failed_at + interval '7 days' end));
end $$;

-- kind-meta: proef van de ouder meegeven (voor het apparaat van het kind)
create or replace function public.sprong_kid_meta(p_kid uuid) returns json
language sql stable security definer set search_path to '' as $$
  select (public.sprong_kid_meta_base(p_kid)::jsonb
    || jsonb_build_object('admin_cmd',(select k.admin_cmd from public.sprong_kids k where k.id=p_kid),
                          'trial_until',(select a.trial_until from public.sprong_kids k join public.sprong_accounts a on a.id=k.parent_id where k.id=p_kid),
                          'trial_status',(select a.trial_status from public.sprong_kids k join public.sprong_accounts a on a.id=k.parent_id where k.id=p_kid)))::json
$$;
