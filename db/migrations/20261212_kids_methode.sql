alter table public.sprong_kids add column if not exists methode_reken text, add column if not exists methode_taal text;
alter table public.sprong_kids add constraint sprong_kids_methode_chk check ((methode_reken is null or methode_reken ~ '^[a-z0-9_-]{1,30}$') and (methode_taal is null or methode_taal ~ '^[a-z0-9_-]{1,30}$'));
-- sprong_kid_meta_base en sprong_my_kids geven methode_reken en methode_taal nu ook terug (naast toets_datum)
