-- Live bezoekers: tijd op pagina, duur van het bezoek en route (toegepast op 9 dec 2026 via Supabase)
alter table public.sprong_online add column if not exists first_t timestamptz, add column if not exists page_t timestamptz, add column if not exists scherm text;
-- sprong_ping: zet first_t bij nieuw bezoek (na 30 min stilte), page_t bij wissel van pagina of scherm
-- sprong_admin_online_list: geeft pagina_sec, bezoek_sec, scherm en route (laatste 6 verschillende pagina's) terug
