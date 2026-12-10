-- Uitgevoerd op 10 december 2026 (migratie partners_3_herinnering).
-- Kolom voor de ene herinnering na 5 dagen zonder antwoord. sprong_admin_partners geeft herinnering_at mee,
-- sprong_admin_partner_status kent de actie 'herinnerd'. De volledige functies staan in Supabase.
alter table public.sprong_partners add column if not exists herinnering_at timestamptz;
