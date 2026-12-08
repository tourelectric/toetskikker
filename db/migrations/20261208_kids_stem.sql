-- Stemkeuze per kind (ouders kiezen in de app). Uitgevoerd op Supabase kkigybjlqkebbcwziqae op 2026-12-08.
alter table public.sprong_kids add column if not exists stem text not null default 'standaard';
alter table public.sprong_kids add constraint sprong_kids_stem_chk check (stem ~ '^[A-Za-z0-9_-]{1,40}$');
-- Publieke opslag voor de extra voorleesstemmen (bestanden komen uit de GitHub-actie "Extra stemmen maken").
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('stemmen', 'stemmen', true, 2000000, array['audio/mpeg','application/json'])
on conflict (id) do nothing;
