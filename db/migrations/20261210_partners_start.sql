-- Eerste meesters en juffen voor de partnerlijst. Pas uitvoeren NA 20261210_partners.sql.
-- Nog NIET uitgevoerd: eerst akkoord van Michael. Volgers en accountnamen eerst zelf nakijken in beheer.
insert into public.sprong_partners (naam, code, platform, handle, url, volgers, bekend_van, notitie, variant, status, kanaal, verstuurd_at) values
 ('Meester Jesper', 'MEESTERJESPER', 'website', null, 'https://meesterjesper.nl', null, 'je Spotify-lijsten voor in de klas', 'Al gemaild op 9 december, nog geen antwoord. Dat was zonder code.', 'A', 'verstuurd', 'mail', now()),
 ('Meester IY', 'MEESTERIY', 'instagram', 'meesteriy', 'https://www.meesteriy.nl/', null, 'je rekenraadsels op Instagram', 'Rekendocent, raadsels voor groep 3 tot 8. Past goed bij Som van de dag.', 'A', 'nieuw', null, null),
 ('Juf van de bovenbouw', 'JUFBOVENBOUW', 'website', null, 'https://jufvandebovenbouw.com/', null, 'je werkvormen voor groep 5 tot en met 8', 'Maakt eigen materiaal voor de bovenbouw. Ook kandidaat voor een gastpakket.', 'B', 'nieuw', null, null),
 ('Juf Maike', 'JUFMAIKE', 'website', null, 'https://jufmaike.nl/', null, 'je blogs en lesmateriaal', 'Groot en commercieel platform. Vraagt mogelijk een vast bedrag: niet op ingaan.', 'C', 'nieuw', null, null),
 ('Juf Monique', 'JUFMONIQUE', 'tiktok', null, null, 200000, 'je filmpjes als Juf MLG voor groep 8', 'Juf MLG op TikTok, groep 8. Volgers uit een artikel van 2022: nakijken.', 'A', 'nieuw', null, null),
 ('Meester Martijn', 'MEESTERMARTIJN', 'tiktok', null, null, 100000, 'je filmpjes met je klas', 'Martijn Holsappel, TikTok. Volgers uit een ouder artikel: nakijken.', 'B', 'nieuw', null, null),
 ('Juf Sanne', 'JUFSANNE', 'tiktok', null, null, null, 'je herkenbare filmpjes over de klas', 'Genoemd als een van de grote onderwijs-accounts. Account en volgers nakijken.', 'C', 'nieuw', null, null)
on conflict (code) do nothing;
