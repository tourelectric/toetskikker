-- Facturen en creditnota's voor Toetskikker.
-- Elke gelukte betaling (eerste maandpas, elke maandelijkse incasso, Jaarpas, Toetspas, Uitbreiding, cadeaubon)
-- krijgt vanzelf een factuur met een doorlopend nummer. Een terugbetaling krijgt een creditnota.
-- Facturen blijven 7 jaar bewaard (fiscale bewaarplicht), ook als het account wordt verwijderd: geen koppeling met cascade.

create table if not exists public.sprong_invoice_counter (year int primary key, last int not null default 0);

create table if not exists public.sprong_invoices (
  id bigserial primary key,
  nr text not null unique,
  kind text not null check (kind in ('factuur','credit')),
  payment_id text not null,
  account_id uuid,
  gift_id uuid,
  email text,
  name text,
  product_id text,
  omschrijving text not null,
  period_from date,
  period_to date,
  amount numeric(10,2) not null,
  excl numeric(10,2) not null,
  vat numeric(10,2) not null,
  vat_rate numeric(4,2) not null default 21,
  ref_nr text,
  mail_kind text,
  token uuid not null default gen_random_uuid() unique,
  created_at timestamptz not null default now(),
  mailed_at timestamptz,
  mail_error text,
  unique (payment_id, kind)
);
create index if not exists sprong_invoices_account on public.sprong_invoices(account_id);
create index if not exists sprong_invoices_created on public.sprong_invoices(created_at);
alter table public.sprong_invoices enable row level security;
alter table public.sprong_invoice_counter enable row level security;
revoke all on public.sprong_invoices, public.sprong_invoice_counter from anon, authenticated;

-- volgend nummer zonder gaten: TK2026-00001
create or replace function public.sprong_invoice_nr() returns text language plpgsql security definer set search_path to '' as $$
declare y int := extract(year from now() at time zone 'Europe/Amsterdam'); n int;
begin
  insert into public.sprong_invoice_counter(year,last) values (y,1)
    on conflict (year) do update set last = public.sprong_invoice_counter.last + 1
    returning last into n;
  return 'TK' || y || '-' || lpad(n::text, 5, '0');
end $$;

create or replace function public.sprong_invoice_label(p text) returns text language sql immutable set search_path to '' as $$
  select case p when 'maand' then 'Maandpas' when 'jaar' then 'Jaarpas' when 'toetspas' then 'Toetspas groep 7 en 8'
    when 'extra' then 'Uitbreiding tafels, brugklas en zomer' when 'alles' then 'Alles-in-één' else coalesce(p,'Toetskikker') end
$$;

-- maakt de factuur (idempotent). Alleen voor de server.
create or replace function public.sprong_invoice_make(p_payment text) returns bigint language plpgsql security definer set search_path to '' as $$
declare pay public.sprong_payments; g public.sprong_gifts; inv bigint; mail text; nm text; d date := (now() at time zone 'Europe/Amsterdam')::date;
  pf date; pt date; oms text; amt numeric; prod text; acc uuid; gid uuid; mk text;
begin
  select id into inv from public.sprong_invoices where payment_id=p_payment and kind='factuur';
  if found then return inv; end if;
  select * into pay from public.sprong_payments where id=p_payment;
  if found then
    acc := pay.account_id; prod := coalesce(pay.product_id,'toetspas'); amt := pay.amount;
    select u.email, a.name into mail, nm from auth.users u left join public.sprong_accounts a on a.id=u.id where u.id=acc;
    if prod='maand' then
      pf := d; pt := (d + interval '1 month' - interval '1 day')::date;
      oms := 'Toetskikker Maandpas, 1 maand';
      mk := case when exists(select 1 from public.sprong_invoices where account_id=acc and product_id='maand' and kind='factuur') then 'maand' else 'welkom' end;
    elsif prod='jaar' then
      pf := d; pt := (d + interval '12 months' - interval '1 day')::date; oms := 'Toetskikker Jaarpas, 12 maanden'; mk := 'aankoop';
    else
      oms := 'Toetskikker ' || public.sprong_invoice_label(prod); mk := 'aankoop';
    end if;
  else
    select * into g from public.sprong_gifts where payment_id=p_payment;
    if not found then return null; end if;
    gid := g.id; prod := g.product; amt := g.amount; nm := g.from_name;
    oms := 'Toetskikker cadeaubon ' || public.sprong_invoice_label(g.product); mk := 'geen';
  end if;
  insert into public.sprong_invoices(nr,kind,payment_id,account_id,gift_id,email,name,product_id,omschrijving,period_from,period_to,amount,excl,vat,mail_kind)
  values (public.sprong_invoice_nr(),'factuur',p_payment,acc,gid,mail,nm,prod,oms,pf,pt,amt,round(amt/1.21,2),amt-round(amt/1.21,2),mk)
  returning id into inv;
  return inv;
end $$;

-- creditnota bij een terugbetaling (idempotent)
create or replace function public.sprong_invoice_credit(p_payment text) returns bigint language plpgsql security definer set search_path to '' as $$
declare f public.sprong_invoices; inv bigint;
begin
  select id into inv from public.sprong_invoices where payment_id=p_payment and kind='credit';
  if found then return inv; end if;
  select * into f from public.sprong_invoices where payment_id=p_payment and kind='factuur';
  if not found then return null; end if;
  insert into public.sprong_invoices(nr,kind,payment_id,account_id,gift_id,email,name,product_id,omschrijving,period_from,period_to,amount,excl,vat,ref_nr,mail_kind)
  values (public.sprong_invoice_nr(),'credit',p_payment,f.account_id,f.gift_id,f.email,f.name,f.product_id,'Terugbetaling: '||f.omschrijving,f.period_from,f.period_to,
    -f.amount,-f.excl,-f.vat,f.nr,case when f.email is null then 'geen' else 'credit' end)
  returning id into inv;
  return inv;
end $$;

revoke execute on function public.sprong_invoice_nr(), public.sprong_invoice_make(text), public.sprong_invoice_credit(text) from public, anon, authenticated;

-- mail versturen via de edge function (na de commit, via pg_net)
create or replace function public.sprong_invoice_kick() returns void language plpgsql security definer set search_path to '' as $$
begin
  perform net.http_post(url:='https://kkigybjlqkebbcwziqae.supabase.co/functions/v1/sprong-factuur',
    headers:=jsonb_build_object('Content-Type','application/json','x-cron-secret',(select value from public.sprong_config where key='cron_secret')),
    body:='{"action":"send"}'::jsonb);
end $$;
revoke execute on function public.sprong_invoice_kick() from public, anon, authenticated;

create or replace function public.sprong_invoice_pay_trg() returns trigger language plpgsql security definer set search_path to '' as $$
begin
  if new.status='paid' and not coalesce(new.refunded,false) and (tg_op='INSERT' or old.status is distinct from 'paid') then
    perform public.sprong_invoice_make(new.id); perform public.sprong_invoice_kick();
  end if;
  if coalesce(new.refunded,false) and new.status='paid' and (tg_op='INSERT' or not coalesce(old.refunded,false)) then
    perform public.sprong_invoice_make(new.id); -- voor de zekerheid: eerst een factuur, dan de creditnota
    perform public.sprong_invoice_credit(new.id); perform public.sprong_invoice_kick();
  end if;
  return new;
end $$;
drop trigger if exists sprong_invoice_pay on public.sprong_payments;
create trigger sprong_invoice_pay after insert or update of status, refunded on public.sprong_payments for each row execute function public.sprong_invoice_pay_trg();

create or replace function public.sprong_invoice_gift_trg() returns trigger language plpgsql security definer set search_path to '' as $$
begin
  if new.payment_id is null then return new; end if;
  if new.status='paid' and old.status is distinct from 'paid' then perform public.sprong_invoice_make(new.payment_id); end if;
  if new.status in ('refunded','redeemed_refunded') and old.status is distinct from new.status then
    perform public.sprong_invoice_make(new.payment_id); perform public.sprong_invoice_credit(new.payment_id);
  end if;
  return new;
end $$;
drop trigger if exists sprong_invoice_gift on public.sprong_gifts;
create trigger sprong_invoice_gift after update of status on public.sprong_gifts for each row execute function public.sprong_invoice_gift_trg();

-- ouder: eigen facturen
create or replace function public.sprong_my_invoices() returns json language sql stable security definer set search_path to '' as $$
  select coalesce(json_agg(json_build_object('nr',nr,'kind',kind,'at',created_at,'oms',omschrijving,'amount',amount,'token',token) order by created_at desc),'[]')
  from public.sprong_invoices where account_id = auth.uid() and auth.uid() is not null;
$$;
revoke execute on function public.sprong_my_invoices() from public, anon; grant execute on function public.sprong_my_invoices() to authenticated;

-- beheer: alle facturen in een periode
create or replace function public.sprong_admin_invoices(p_from date, p_to date) returns json language plpgsql stable security definer set search_path to '' as $$
begin
  if not public.sprong_is_admin() then return json_build_object('error','forbidden'); end if;
  return json_build_object('lijst', (select coalesce(json_agg(json_build_object('nr',nr,'kind',kind,'at',created_at,'email',email,'product',product_id,'oms',omschrijving,
      'amount',amount,'excl',excl,'vat',vat,'ref',ref_nr,'mailed',mailed_at,'mail_kind',mail_kind,'mail_error',mail_error,'token',token,'payment',payment_id) order by created_at desc),'[]')
    from public.sprong_invoices where created_at >= p_from and created_at < p_to + 1));
end $$;
revoke execute on function public.sprong_admin_invoices(date,date) from public, anon; grant execute on function public.sprong_admin_invoices(date,date) to authenticated;

-- vangnet: elk half uur nog niet verstuurde mails opnieuw proberen
select cron.unschedule('sprong-factuur') where exists (select 1 from cron.job where jobname='sprong-factuur');
select cron.schedule('sprong-factuur', '*/30 * * * *', $c$select public.sprong_invoice_kick() where exists (select 1 from public.sprong_invoices where mailed_at is null and mail_kind in ('welkom','maand','aankoop','credit') and created_at > now() - interval '3 days')$c$);
