/* Toetskikker mascotte, gedeeld door website en app.
   Vaste, herkenbare bewegingen met GSAP:
   knipperen, ogen volgen je, omhoog gluren, huppen, wiebelen en "Kwaak!" bij tikken. */
(function () {
  const W = window;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const g = () => W.gsap;

  const MON = (c, n) => { const ears = [`<path d="M-8-6l-3-6 6 2zM8-6l3-6-6 2z" fill="${c}"/>`, `<circle cx="-7" cy="-8" r="3.5" fill="${c}"/><circle cx="7" cy="-8" r="3.5" fill="${c}"/>`, `<path d="M0-10l-2.5-7h5z" fill="#FFC531"/>`, `<path d="M-4-9l-3-7M4-9l3-7" stroke="#0E2A33" stroke-width="1.3"/><circle cx="-7" cy="-16" r="1.8" fill="#FFC531"/><circle cx="7" cy="-16" r="1.8" fill="#FFC531"/>`][n % 4]; return `<g transform="translate(84 76)">${ears}<path d="M-10 9c-4-14 1-19 10-19s14 5 10 19z" fill="${c}"/><circle cx="-3.6" cy="-2" r="2.8" fill="#fff"/><circle cx="3.6" cy="-2" r="2.8" fill="#fff"/><circle cx="-3.2" cy="-1.6" r="1.3" fill="#0E2A33"/><circle cx="3.2" cy="-1.6" r="1.3" fill="#0E2A33"/><path d="M-4 4q4 3 8 0" fill="#fff" stroke="#0E2A33" stroke-width=".9"/><path d="M-2 4.6v1.6M2 4.6v1.6" stroke="#0E2A33" stroke-width=".8"/></g>`; };
  const ACC = {
    beanie: '<path d="M27 25c1-19 45-19 46 0z" fill="#37474F"/><rect x="25" y="21" width="50" height="9" rx="4.5" fill="#FF7043"/><path d="M33 21v9M41 21v9M49 21v9M57 21v9M65 21v9" stroke="#D84315" stroke-width="1.2"/><path d="M34 14q16-6 32 0" stroke="#546E7A" stroke-width="2" fill="none"/>',
    bucket: '<path d="M32 22c1-12 35-12 36 0z" fill="#7CB342"/><path d="M19 26c8-6 54-6 62 0 2 3-2 6-8 4-12-3-34-3-46 0-6 2-10-1-8-4z" fill="#689F38"/><path d="M33 20h34" stroke="#33691E" stroke-width="2"/>',
    achterstevoren: '<path d="M27 24c-2-14 42-14 44 0z" fill="#2B7DE9"/><rect x="26" y="21" width="46" height="4.4" rx="2.2" fill="#1A5FBF"/><path d="M40 22H13c0 4 12 5.4 27 3z" fill="#1A5FBF"/><circle cx="50" cy="12" r="2" fill="#fff"/><path d="M44 17h12" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".7"/>',
    hoofdband: '<path d="M22 28c10-6 46-6 56 0v6c-10-6-46-6-56 0z" fill="#E53935"/><path d="M22 31c10-6 46-6 56 0" stroke="#fff" stroke-width="2" fill="none"/><path d="M78 30l9-5v11z" fill="#E53935"/>',
    basketbal: '<g transform="translate(88 82)"><circle r="9.5" fill="#F57C00" stroke="#8A3B00" stroke-width="1.5"/><path d="M-9.5 0h19M0-9.5v19M-6.5-6.5q5.5 6.5 0 13M6.5-6.5q-5.5 6.5 0 13" stroke="#8A3B00" stroke-width="1.2" fill="none"/></g>',
    tennisracket: '<g transform="translate(86 72) rotate(18)"><ellipse cy="-13" rx="9" ry="12" fill="none" stroke="#2B7DE9" stroke-width="3"/><path d="M-5-19h10M-7-13h14M-5-7h10M-3-23v20M3-23v20" stroke="#fff" stroke-width=".8" opacity=".85"/><rect x="-1.8" y="-1" width="3.6" height="17" rx="1.8" fill="#8A5A2B"/></g>',
    smartwatch: '<g transform="translate(21 82)"><rect x="-8" y="-3" width="16" height="6" rx="3" fill="#263238"/><rect x="-6.5" y="-8" width="13" height="13" rx="3.5" fill="#37474F" stroke="#90A4AE" stroke-width="1"/><rect x="-5" y="-6.5" width="10" height="10" rx="2" fill="#0E2A33"/><path d="M-3-1h6M0-4v5" stroke="#2BFFB0" stroke-width="1.1" stroke-linecap="round"/></g>',
    kikkerhoodie: '<path d="M20 78c6-5 14-7 30-7s24 2 30 7l6 8-8 6-4-3v4c-6 3-14 5-24 5s-18-2-24-5v-4l-4 3-8-6z" fill="#37474F"/><path d="M34 72q16 10 32 0l-3-3q-13 7-26 0z" fill="#263238"/><path d="M45 75v9M55 75v9" stroke="#B0BEC5" stroke-width="1.6" stroke-linecap="round"/><g transform="translate(50 88)"><ellipse rx="8" ry="5.2" fill="#2FC468"/><circle cx="-4" cy="-4" r="2.6" fill="#fff"/><circle cx="4" cy="-4" r="2.6" fill="#fff"/><circle cx="-4" cy="-4" r="1.1" fill="#0E2A33"/><circle cx="4" cy="-4" r="1.1" fill="#0E2A33"/></g>',
    controller: '<g transform="translate(81 80)"><rect x="-15" y="-9" width="30" height="18" rx="9" fill="#263238" stroke="#90A4AE" stroke-width="1.2"/><path d="M-9-3v6M-12 0h6" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/><circle cx="6" cy="-2.4" r="2.2" fill="#FF5A36"/><circle cx="11" cy="1.6" r="2.2" fill="#2BFFB0"/></g>',
    zilverketting: '<path d="M31 75c7 10 31 10 38 0" stroke="#CFD8DC" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M46 83h8v6a4 4 0 0 1-8 0z" fill="#ECEFF1" stroke="#90A4AE" stroke-width="1.2"/>',
    spionbril: '<g><circle cx="31" cy="34" r="13" fill="#10202A" stroke="#B0BEC5" stroke-width="3"/><circle cx="69" cy="34" r="13" fill="#10202A" stroke="#B0BEC5" stroke-width="3"/><path d="M44 33h12" stroke="#B0BEC5" stroke-width="3"/><path d="M25 28q4-3 8-2M63 28q4-3 8-2" stroke="#fff" stroke-width="2" opacity=".6" stroke-linecap="round" fill="none"/><path d="M84 28l-5 5" stroke="#B0BEC5" stroke-width="2"/><circle cx="86" cy="26" r="2.2" fill="#FF3D3D"><animate attributeName="opacity" values="1;.2;1" dur="1.2s" repeatCount="indefinite"/></circle></g>',
    superheld: '<path fill-rule="evenodd" d="M12 33c2-11 16-15 38-12 22-3 36 1 38 12-1 11-12 16-23 12-8-3-12-3-16 0-11 4-35-1-37-12zM22 34a9 7 0 1 0 18 0a9 7 0 1 0-18 0zM60 34a9 7 0 1 0 18 0a9 7 0 1 0-18 0z" fill="#2B3FBF" stroke="#E53935" stroke-width="2" stroke-linejoin="round"/>',
    ridderhelm: '<path d="M27 26c0-18 46-18 46 0z" fill="#B0BEC5" stroke="#78909C" stroke-width="2"/><rect x="25" y="22" width="50" height="6" rx="3" fill="#90A4AE" stroke="#78909C" stroke-width="1.5"/><path d="M50 10v12" stroke="#78909C" stroke-width="2.4"/><path d="M50 10c-7-11 4-13 11-6-2 4-7 6-11 6z" fill="#E53935"/>',
    zaklamp: '<g transform="translate(88 80) rotate(20)"><path d="M0-10l-11-24h22z" fill="#FFF3A0" opacity=".5"><animate attributeName="opacity" values=".55;.25;.55" dur="1.6s" repeatCount="indefinite"/></path><rect x="-4" y="-8" width="8" height="19" rx="2.5" fill="#455A64"/><rect x="-5.5" y="-10.5" width="11" height="4.5" rx="1.5" fill="#FFC531"/></g>',
    verrekijker: '<g transform="translate(86 78) rotate(-15)"><rect x="-9" y="-12" width="8" height="21" rx="3" fill="#37474F"/><rect x="1" y="-12" width="8" height="21" rx="3" fill="#37474F"/><rect x="-9" y="-15" width="8" height="5" rx="2" fill="#90A4AE"/><rect x="1" y="-15" width="8" height="5" rx="2" fill="#90A4AE"/><rect x="-3" y="-5" width="6" height="6" fill="#263238"/></g>',
    donut: '<g transform="translate(88 82)"><path fill-rule="evenodd" d="M-9.5 0a9.5 9.5 0 1 0 19 0a9.5 9.5 0 1 0-19 0zM-3 0a3 3 0 1 0 6 0a3 3 0 1 0-6 0z" fill="#E3A35E"/><path fill-rule="evenodd" d="M-8 0a8 8 0 1 0 16 0a8 8 0 1 0-16 0zM-3.4 0a3.4 3.4 0 1 0 6.8 0a3.4 3.4 0 1 0-6.8 0z" fill="#FF7AB8"/><g stroke-width="1.5" stroke-linecap="round"><path d="M-5-4l2 1" stroke="#fff"/><path d="M4-5l1 2" stroke="#FFEB3B"/><path d="M5 3l-2 1" stroke="#2B7DE9"/><path d="M-4 4l-1-2" stroke="#FFEB3B"/></g></g>',
    pizza: '<g transform="translate(87 77)"><path d="M-9-8h18l-9 24z" fill="#FFC531" stroke="#E0A300" stroke-width="1.4" stroke-linejoin="round"/><path d="M-9-8q9-5 18 0" stroke="#C9893A" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="-3" cy="-1" r="2.4" fill="#E53935"/><circle cx="4" cy="3" r="2.4" fill="#E53935"/><circle cx="-1" cy="9" r="1.8" fill="#E53935"/></g>',
    bubbelthee: '<g transform="translate(87 78)"><path d="M-7-6h14l-2 20h-10z" fill="#F3D9B8" stroke="#C9A36A" stroke-width="1.4" stroke-linejoin="round"/><path d="M-6.3 3h12.6l-1 11h-10.6z" fill="#8B5A2B" opacity=".55"/><rect x="-8" y="-9" width="16" height="4" rx="2" fill="#fff" stroke="#C9A36A" stroke-width="1.2"/><path d="M2-9l4-12" stroke="#FF5AA5" stroke-width="2.4" stroke-linecap="round"/><g fill="#2B1B10"><circle cx="-3" cy="10" r="1.6"/><circle cx="1" cy="12" r="1.6"/><circle cx="3" cy="9" r="1.6"/><circle cx="-1" cy="8" r="1.4"/></g></g>',
    goudsneakers: '<g><path d="M8 90c0-6 9-8 16-5l10 3v7H8z" fill="#FFD84D" stroke="#B8860B" stroke-width="1.8" stroke-linejoin="round"/><path d="M8 95h26" stroke="#E0A300" stroke-width="3.4"/><path d="M92 90c0-6-9-8-16-5l-10 3v7h26z" fill="#FFD84D" stroke="#B8860B" stroke-width="1.8" stroke-linejoin="round"/><path d="M92 95H66" stroke="#E0A300" stroke-width="3.4"/><path d="M18 86l2-3 2 3-2 3z" fill="#fff"><animate attributeName="opacity" values="1;.1;1" dur="1.4s" repeatCount="indefinite"/></path></g>',
    haarstrik: '<g transform="translate(67 15)"><path d="M0 0l-10-6v12zM0 0l10-6v12z" fill="#FF5AA5"/><circle r="3.2" fill="#E03C86"/></g>',
    sterrenband: '<path d="M22 25c10-13 46-13 56 0" stroke="#FFC531" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M50 5l2.9 5.9 6.5.9-4.7 4.6 1.1 6.4L50 20.7l-5.8 3.1 1.1-6.4-4.7-4.6 6.5-.9z" fill="#FFC531" stroke="#E0A300" stroke-width="1.2"/>',
    zonnebloem: '<g transform="translate(68 14)"><g fill="#FFC531"><circle r="4" cy="-7"/><circle r="4" cx="7"/><circle r="4" cy="7"/><circle r="4" cx="-7"/><circle r="4" cx="5" cy="-5"/><circle r="4" cx="5" cy="5"/><circle r="4" cx="-5" cy="5"/><circle r="4" cx="-5" cy="-5"/></g><circle r="5" fill="#8A5A2B"/></g>',
    sproeten: '<g fill="#B5651D" opacity=".75"><circle cx="25" cy="46" r="1.5"/><circle cx="30" cy="49.5" r="1.5"/><circle cx="35" cy="45.5" r="1.5"/><circle cx="65" cy="45.5" r="1.5"/><circle cx="70" cy="49.5" r="1.5"/><circle cx="75" cy="46" r="1.5"/></g>',
    bandana: '<path d="M30 77c13 7 27 7 40 0L50 99z" fill="#E53935"/><g fill="#fff"><circle cx="42" cy="82" r="1.7"/><circle cx="55" cy="84" r="1.7"/><circle cx="48" cy="90" r="1.7"/><circle cx="60" cy="80" r="1.7"/></g>',
    medaillon: '<path d="M37 78c4 11 22 11 26 0" stroke="#D99A00" stroke-width="2" fill="none"/><circle cx="50" cy="90" r="6.5" fill="#FFC531" stroke="#D99A00" stroke-width="2"/><path d="M50 86l1.3 2.7 3 .4-2.2 2.1.5 3-2.6-1.4-2.6 1.4.5-3-2.2-2.1 3-.4z" fill="#fff" opacity=".9"/>',
    lolly: '<path d="M85 97l-6-27" stroke="#fff" stroke-width="3" stroke-linecap="round"/><circle cx="78" cy="63" r="9.5" fill="#FF5AA5"/><path d="M73 63a5 5 0 0 1 10 0M71.5 60c4-5 11-4 13 3" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"/>',
    muzieknoot: '<g><animateTransform attributeName="transform" type="translate" values="0 0;0 -5;0 0" dur="1.6s" repeatCount="indefinite"/><ellipse cx="82" cy="42" rx="5.5" ry="4" transform="rotate(-20 82 42)" fill="#7B5CE0"/><path d="M86.5 40V20l9 3" stroke="#7B5CE0" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>',
    zonnebril: '<g fill="#0E2A33"><rect x="16" y="28" width="30" height="16" rx="7"/><rect x="54" y="28" width="30" height="16" rx="7"/></g><path d="M46 32h8M16 33L8 30M84 33l8-3" stroke="#0E2A33" stroke-width="3" stroke-linecap="round"/><path d="M21 32h10M59 32h10" stroke="#fff" stroke-width="2" opacity=".45" stroke-linecap="round"/>',
    capuchon: '<path d="M7 46C-2 6 30 -6 50 -6s52 12 43 52C89 30 80 13 50 13S11 30 7 46z" fill="#E5547A"/><path d="M11 40C16 26 30 17 50 17" stroke="#B83A5E" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M89 40C84 26 70 17 50 17" stroke="#B83A5E" stroke-width="2" fill="none" stroke-linecap="round"/>',
    armband: '<g transform="translate(84 84)"><ellipse rx="9" ry="4" fill="none" stroke="#FF5AA5" stroke-width="3"/><path d="M-6-2.6l2 5M-1-3.6l1 6.6M4-2.6l-1 5" stroke="#FFC531" stroke-width="1.8" stroke-linecap="round"/><path d="M5 2l4 5M3 3l1 6" stroke="#FF5AA5" stroke-width="1.6" stroke-linecap="round"/></g>',
    aura: '<g fill="none"><ellipse cx="50" cy="57" rx="48" ry="40" stroke="#FF5AA5" stroke-width="3.4"><animate attributeName="stroke" values="#FF5AA5;#FFD84D;#7EC8FF;#8E5CE6;#FF5AA5" dur="4s" repeatCount="indefinite"/><animate attributeName="opacity" values=".85;.3;.85" dur="2.2s" repeatCount="indefinite"/></ellipse><ellipse cx="50" cy="57" rx="43" ry="35" stroke="#7EC8FF" stroke-width="6" opacity=".25"><animate attributeName="stroke" values="#7EC8FF;#8E5CE6;#FF5AA5;#FFD84D;#7EC8FF" dur="4s" repeatCount="indefinite"/><animate attributeName="opacity" values=".1;.4;.1" dur="2.2s" begin=".6s" repeatCount="indefinite"/></ellipse></g><g fill="#FFF3B0"><circle cx="14" cy="80" r="2"><animate attributeName="cy" values="86;40" dur="2.6s" repeatCount="indefinite"/><animate attributeName="opacity" values="0;1;0" dur="2.6s" repeatCount="indefinite"/></circle><circle cx="86" cy="84" r="2"><animate attributeName="cy" values="90;46" dur="3s" begin=".8s" repeatCount="indefinite"/><animate attributeName="opacity" values="0;1;0" dur="3s" begin=".8s" repeatCount="indefinite"/></circle><circle cx="50" cy="104" r="1.8"><animate attributeName="cy" values="104;60" dur="3.2s" begin="1.4s" repeatCount="indefinite"/><animate attributeName="opacity" values="0;1;0" dur="3.2s" begin="1.4s" repeatCount="indefinite"/></circle></g>',
    mon_blub: MON('#2FC4A8', 0), mon_snuf: MON('#FF8A5B', 1), mon_flap: MON('#8E5CE6', 2), mon_knor: MON('#E8559A', 3), mon_pipo: MON('#2B7DE9', 1), mon_zwab: MON('#FFC531', 0),
    halo: '<ellipse cx="50" cy="8" rx="21" ry="6.5" fill="none" stroke="#FFD84D" stroke-width="4.5"><animate attributeName="opacity" values="1;.5;1" dur="2s" repeatCount="indefinite"/></ellipse>',
    raket: '<g transform="translate(82 48)"><path d="M0-15c7 4 9 15 7 28h-14c-2-13 0-24 7-28z" fill="#fff" stroke="#C7D3D9" stroke-width="1.5"/><circle cx="0" cy="-3" r="3.4" fill="#2B7DE9"/><path d="M-7 9l-7 9 7-2zM7 9l7 9-7-2z" fill="#FF5A36"/><path d="M-3 13c0 9 3 13 3 13s3-4 3-13z" fill="#FFC531"><animate attributeName="opacity" values="1;.35;1" dur=".5s" repeatCount="indefinite"/></path></g>',
    diamantkroon: '<path d="M29 23l4-19 10 10 7-15 7 15 10-10 4 19z" fill="#BFEAFF" stroke="#5BB8E8" stroke-width="2" stroke-linejoin="round"/><path d="M50-1l5 15-5 9-5-9z" fill="#fff" opacity=".75"/><circle cx="50" cy="-3" r="2.5" fill="#fff"><animate attributeName="r" values="2;4.2;2" dur="1.4s" repeatCount="indefinite"/></circle>',

    gloed: '<ellipse cx="50" cy="60" rx="47" ry="42" fill="none" stroke="#FFD84D" stroke-width="3" stroke-dasharray="2 7" stroke-linecap="round"><animate attributeName="opacity" values=".95;.3;.95" dur="2s" repeatCount="indefinite"/><animateTransform attributeName="transform" type="rotate" from="0 50 60" to="360 50 60" dur="16s" repeatCount="indefinite"/></ellipse><ellipse cx="50" cy="60" rx="44" ry="39" fill="none" stroke="#FFF3B0" stroke-width="1.6" opacity=".7"/>',
    regenboog: '<g fill="none" stroke-width="3.4" stroke-linecap="round"><path d="M20 28C28 2 72 2 80 28" stroke="#E53935"/><path d="M25 29C32 9 68 9 75 29" stroke="#FF9A1F"/><path d="M30 30C36 16 64 16 70 30" stroke="#FFD43B"/><path d="M35 31C40 22 60 22 65 31" stroke="#2FC468"/></g><g fill="#fff"><ellipse cx="19" cy="29" rx="6" ry="4"/><ellipse cx="26" cy="27" rx="5" ry="4"/><ellipse cx="81" cy="29" rx="6" ry="4"/><ellipse cx="74" cy="27" rx="5" ry="4"/></g>',
    draak: '<g><animateTransform attributeName="transform" type="rotate" values="-5 50 62;6 50 62;-5 50 62" dur="1.1s" repeatCount="indefinite"/><path d="M20 58C4 40 0 52 4 62c-5 2-3 10 3 10 1 4 9 5 12 0z" fill="#8E5CE6" stroke="#5B3FC4" stroke-width="1.6" stroke-linejoin="round"/><path d="M80 58c16-18 20-6 16 4 5 2 3 10-3 10-1 4-9 5-12 0z" fill="#8E5CE6" stroke="#5B3FC4" stroke-width="1.6" stroke-linejoin="round"/></g>',
    schild: '<g transform="translate(81 72)"><path d="M0-15l12 4v10c0 9-5 13-12 16-7-3-12-7-12-16v-10z" fill="#2B7DE9" stroke="#1A5BB8" stroke-width="2"/><path d="M0-8l2.6 5.2 5.7.8-4.1 4 1 5.7L0 4.5l-5.2 2.7 1-5.7-4.1-4 5.7-.8z" fill="#FFD84D"/></g>',
    bliksem: '<path d="M22 25c10-13 46-13 56 0" stroke="#FFC531" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M54 0L41 17h9l-5 15 16-20h-9z" fill="#FFD84D" stroke="#E0A300" stroke-width="1.6" stroke-linejoin="round"/>',
    gamepad: '<g transform="translate(80 74)"><rect x="-15" y="-9" width="30" height="18" rx="9" fill="#5B3FC4"/><path d="M-9-3v6M-12 0h6" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/><circle cx="6" cy="-2" r="2.2" fill="#FF5A36"/><circle cx="11" cy="2" r="2.2" fill="#2FC468"/></g>',
    lauwer: '<g fill="#2FC468" stroke="#17964A" stroke-width="1"><ellipse cx="22" cy="34" rx="3.6" ry="7.5" transform="rotate(-55 22 34)"/><ellipse cx="25" cy="25" rx="3.6" ry="7.5" transform="rotate(-38 25 25)"/><ellipse cx="32" cy="18" rx="3.6" ry="7.5" transform="rotate(-20 32 18)"/><ellipse cx="41" cy="14" rx="3.6" ry="7.5" transform="rotate(-6 41 14)"/><ellipse cx="78" cy="34" rx="3.6" ry="7.5" transform="rotate(55 78 34)"/><ellipse cx="75" cy="25" rx="3.6" ry="7.5" transform="rotate(38 75 25)"/><ellipse cx="68" cy="18" rx="3.6" ry="7.5" transform="rotate(20 68 18)"/><ellipse cx="59" cy="14" rx="3.6" ry="7.5" transform="rotate(6 59 14)"/></g>',
    trofee: '<g transform="translate(81 70)"><path d="M-10-13h20v8c0 8-4 12-10 12s-10-4-10-12z" fill="#FFD84D" stroke="#E0A300" stroke-width="1.8"/><path d="M-10-10h-5c0 7 3 9 7 9M10-10h5c0 7-3 9-7 9" fill="none" stroke="#E0A300" stroke-width="1.8"/><rect x="-2" y="7" width="4" height="5" fill="#E0A300"/><rect x="-8" y="12" width="16" height="4" rx="1.5" fill="#B8860B"/></g><path d="M93 48l1.7 3.8 3.8 1.7-3.8 1.7L93 59l-1.7-3.8-3.8-1.7 3.8-1.7z" fill="#fff"><animate attributeName="opacity" values="1;0;1" dur="1.4s" repeatCount="indefinite"/></path>',
    gstrik: '<g transform="translate(67 15)"><path d="M0 0l-12-7v14zM0 0l12-7v14z" fill="#FFD84D" stroke="#E0A300" stroke-width="1.4" stroke-linejoin="round"/><circle r="3.4" fill="#E0A300"/></g>',
    confetti: [[14,8,'#FF5A36',0],[30,2,'#7EC8FF',.5],[48,6,'#FFC531',1.1],[66,0,'#E8559A',.3],[84,7,'#2FC468',.8],[93,18,'#FF5A36',1.4],[6,24,'#FFC531',.9],[22,16,'#2FC468',1.7]].map(([x,y,c,d])=>`<rect x="${x}" y="${y}" width="4" height="6" rx="1" fill="${c}"><animate attributeName="y" values="${y};${y+40};${y}" dur="2.6s" begin="${d}s" repeatCount="indefinite"/><animate attributeName="opacity" values="1;.2;1" dur="2.6s" begin="${d}s" repeatCount="indefinite"/></rect>`).join(''),
    beker: '<g transform="translate(81 70)"><path d="M-10-13h20v8c0 8-4 12-10 12s-10-4-10-12z" fill="#FFD84D" stroke="#B8860B" stroke-width="1.8"/><path d="M-10-10h-5c0 7 3 9 7 9M10-10h5c0 7-3 9-7 9" fill="none" stroke="#B8860B" stroke-width="1.8"/><rect x="-2" y="7" width="4" height="5" fill="#B8860B"/><rect x="-8" y="12" width="16" height="4" rx="1.5" fill="#2B7DE9"/><path d="M0-9l1.6 3.2 3.5.5-2.5 2.5.6 3.5L0-1.6l-3.2 1.7.6-3.5-2.5-2.5 3.5-.5z" fill="#fff"/></g>',
    gcontroller: '<g transform="translate(80 74)"><rect x="-15" y="-9" width="30" height="18" rx="9" fill="#FFD84D" stroke="#E0A300" stroke-width="1.8"/><path d="M-9-3v6M-12 0h6" stroke="#B8860B" stroke-width="2.4" stroke-linecap="round"/><circle cx="6" cy="-2" r="2.2" fill="#B8860B"/><circle cx="11" cy="2" r="2.2" fill="#B8860B"/></g>',
    kompas: '<path d="M37 78c4 11 22 11 26 0" stroke="#D99A00" stroke-width="2" fill="none"/><circle cx="50" cy="91" r="8.5" fill="#FFF8DC" stroke="#D99A00" stroke-width="2.4"/><path d="M50 84.5l2.8 6.5-2.8 1.5-2.8-1.5z" fill="#E53935"/><path d="M50 97.5l-2.8-6.5 2.8-1.5 2.8 1.5z" fill="#2B7DE9"/>',
    monocle: '<circle cx="69" cy="35" r="12" fill="none" stroke="#E0A300" stroke-width="3"/><circle cx="69" cy="35" r="12" fill="#fff" opacity=".12"/><path d="M80 43c5 8 4 20 0 30" stroke="#E0A300" stroke-width="1.6" fill="none"/><path d="M62 29l4-3" stroke="#fff" stroke-width="2" opacity=".7" stroke-linecap="round"/>',
    kerstmuts: '<g transform="translate(0 -9)"><path d="M27 22C26 4 44 -5 62 1c13 4 21 15 25 30-7-7-14-10-21-10z" fill="#E53935"/><path d="M33 20C33 8 44 1 57 3c-9 3-15 9-17 17z" fill="#FF6B5E" opacity=".55"/><path d="M60 3c10 3 18 12 22 24" stroke="#B71C1C" stroke-width="3" fill="none" stroke-linecap="round" opacity=".5"/><circle cx="87" cy="33" r="7" fill="#fff"/><rect x="22" y="18" width="56" height="12" rx="6" fill="#fff"/><circle cx="30" cy="24" r="3" fill="#F1ECE2"/><circle cx="48" cy="28" r="2.5" fill="#F1ECE2"/><circle cx="66" cy="24" r="3" fill="#F1ECE2"/></g>',
    mijter: '<path d="M32 24L40 -4Q50 -12 60 -4L68 24z" fill="#E53935"/><path d="M40 -4Q50 -12 60 -4L58 6Q50 0 42 6z" fill="#FFC531"/><rect x="31" y="19" width="38" height="6" rx="3" fill="#FFC531"/><path d="M50 4v13M44 10h12" stroke="#FFC531" stroke-width="3.5" stroke-linecap="round"/><path d="M68 24c4 4 6 10 5 16M32 24c-4 4-6 10-5 16" stroke="#FFC531" stroke-width="3" fill="none" stroke-linecap="round"/>',
    hartje: '<path d="M50 22c-14-8-17-17-10-21 4-2 8 0 10 4 2-4 6-6 10-4 7 4 4 13-10 21z" fill="#FF5A8A"/><path d="M42 6c1-2 3-3 5-2" stroke="#fff" stroke-width="2.5" fill="none" stroke-linecap="round" opacity=".7"/>',
    lampion: '<path d="M84 94V74" stroke="#6B3F1D" stroke-width="2.5"/><rect x="74" y="52" width="20" height="24" rx="6" fill="#FFC531"/><rect x="74" y="52" width="20" height="24" rx="6" fill="none" stroke="#E8792B" stroke-width="2.5"/><path d="M77 56h14M77 72h14" stroke="#E8792B" stroke-width="2.5"/><circle cx="84" cy="64" r="5" fill="#fff" opacity=".85"/><path d="M84 52v-4" stroke="#6B3F1D" stroke-width="2"/>',
    oorwarmers: '<path d="M16 36a34 30 0 0 1 68 0" stroke="#FF8AB8" stroke-width="5" fill="none"/><circle cx="16" cy="40" r="9" fill="#fff" stroke="#FF8AB8" stroke-width="2"/><circle cx="84" cy="40" r="9" fill="#fff" stroke="#FF8AB8" stroke-width="2"/>',
    sneeuwbal: '<circle cx="89" cy="76" r="9" fill="#F4FBFF" stroke="#BFE3F5" stroke-width="2"/><path d="M85 73a4 4 0 0 1 5-2" stroke="#fff" stroke-width="2" fill="none"/>',
    clownsneus: '<circle cx="50" cy="48" r="7" fill="#E53935"/><circle cx="47.5" cy="45.5" r="2" fill="#fff" opacity=".7"/>',
    verenmasker: '<path d="M16 28c8-6 26-6 34 2 8-8 26-8 34-2-2 10-10 16-18 14-6-2-10-6-16-6s-10 4-16 6c-8 2-16-4-18-14z" fill="#7B5CE0"/><circle cx="31" cy="34" r="6" fill="#0E2A33" opacity=".15"/><path d="M78 26c6-10 4-20 0-26M82 28c8-6 10-16 8-24" stroke="#FF5A8A" stroke-width="4" fill="none" stroke-linecap="round"/>',
    kuiken: '<g transform="translate(50 6)"><ellipse cx="0" cy="6" rx="10" ry="9" fill="#FFD43B"/><circle cx="-3" cy="4" r="1.6" fill="#0E2A33"/><circle cx="3" cy="4" r="1.6" fill="#0E2A33"/><path d="M-2 8l2 3 2-3z" fill="#FF8A00"/><path d="M-4 -3c2-2 6-2 8 0" stroke="#FFD43B" stroke-width="3" fill="none"/></g>',
    vlaggetje: '<path d="M84 90V50" stroke="#8A5A2B" stroke-width="2.5"/><rect x="84" y="50" width="14" height="4" fill="#AE1C28"/><rect x="84" y="54" width="14" height="4" fill="#fff"/><rect x="84" y="58" width="14" height="4" fill="#21468B"/><path d="M84 62h14l-3 4h-11z" fill="#FF7A00"/>',
    ijsje: '<path d="M84 72l6 18 6-18z" fill="#E8B062"/><path d="M85 75l10 0M86 79l8 0" stroke="#C9893A" stroke-width="1.2"/><circle cx="90" cy="68" r="6.5" fill="#FF9EC4"/><circle cx="90" cy="61" r="5.5" fill="#FFF3C4"/>',
    paraplu: '<path d="M90 96V56" stroke="#0E2A33" stroke-width="2"/><path d="M74 58c2-10 30-10 32 0-4-2-6-2-8 0-3-2-5-2-8 0-3-2-5-2-8 0-3-2-5-2-8 0z" fill="#2B7DE9"/><path d="M90 96c0 3-4 3-4 0" stroke="#0E2A33" stroke-width="2" fill="none"/>',
    vleermuis: '<path d="M50 12c-4-4-10-6-16-4 2 2 2 4 0 6 4 0 8 2 10 4 2-2 4-4 6-6 2 2 4 4 6 6 2-2 6-4 10-4-2-2-2-4 0-6-6-2-12 0-16 4z" fill="#3A2A5C"/><circle cx="48" cy="12" r="1.2" fill="#FFC531"/><circle cx="52" cy="12" r="1.2" fill="#FFC531"/>',
    regenhoed: '<path d="M20 26c10 4 50 4 60 0-2 6-8 8-12 8H32c-4 0-10-2-12-8z" fill="#FFC531"/><path d="M32 26c0-12 8-18 18-18s18 6 18 18z" fill="#FFD43B"/>',
    gewei: '<path d="M36 20c-4-6-4-12-10-16M30 10c-4 0-7-2-9-5M33 14c-6 1-10-1-12-3" stroke="#8A5A2B" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M64 20c4-6 4-12 10-16M70 10c4 0 7-2 9-5M67 14c6 1 10-1 12-3" stroke="#8A5A2B" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="50" cy="47" r="5" fill="#E53935"/><circle cx="48.5" cy="45.5" r="1.5" fill="#fff" opacity=".7"/>',
    kerstsjaal: '<g transform="translate(0 6)"><path d="M24 74c12 9 40 9 52 0l2 8c-15 10-41 10-56 0z" fill="#E53935"/><path d="M33 78l3 6M44 80l2 6M56 80l-1 6M67 78l-3 6" stroke="#fff" stroke-width="3"/><path d="M66 82l6 12 6-2-4-12z" fill="#17964A"/></g>',
    narrenkap: '<path d="M30 24l-12-16 18 8zM50 22l0-22 8 18zM70 24l12-16-18 8z" fill="#E53935"/><path d="M36 16l14-16 14 16" fill="#FFC531"/><path d="M30 24c6-10 34-10 40 0z" fill="#17964A"/><circle cx="18" cy="8" r="3.5" fill="#FFC531"/><circle cx="50" cy="0" r="3.5" fill="#FFC531"/><circle cx="82" cy="8" r="3.5" fill="#FFC531"/>',
    paasei: '<ellipse cx="90" cy="70" rx="8" ry="10" fill="#FFB3CF"/><path d="M82 68c3-2 13-2 16 0M83 74c3 2 11 2 14 0" stroke="#7EC8FF" stroke-width="2.5" fill="none"/><circle cx="90" cy="62" r="1.6" fill="#FFC531"/>',
    oranjepruik: '<g fill="#FF7A00"><circle cx="30" cy="18" r="8"/><circle cx="42" cy="12" r="8"/><circle cx="56" cy="11" r="8"/><circle cx="68" cy="16" r="8"/><circle cx="22" cy="26" r="7"/><circle cx="78" cy="25" r="7"/></g><g fill="#FFA040"><circle cx="40" cy="10" r="3"/><circle cx="60" cy="9" r="3"/></g>',
    zonnehoed: '<ellipse cx="50" cy="22" rx="40" ry="8" fill="#E8C77A"/><path d="M32 22c0-12 8-18 18-18s18 6 18 18z" fill="#F2D98F"/><path d="M32 18h36" stroke="#FF5A36" stroke-width="4"/>',
    zwemband: '<ellipse cx="50" cy="80" rx="36" ry="9" fill="none" stroke="#FF5A36" stroke-width="7"/><path d="M20 76l6 6M44 87l1 3M74 76l-6 6" stroke="#fff" stroke-width="5" stroke-linecap="round"/>',
    pompoen: '<path d="M30 22c0-14 40-14 40 0 0 4-6 6-20 6s-20-2-20-6z" fill="#FF7A00"/><path d="M42 10c-2 6-2 12 0 16M58 10c2 6 2 12 0 16" stroke="#D85F00" stroke-width="2" fill="none"/><path d="M50 8c0-4 2-6 5-7" stroke="#17964A" stroke-width="3" fill="none" stroke-linecap="round"/>',
    herfstblad: '<g transform="translate(66 14) rotate(25)"><path d="M0 -10c6 2 10 8 8 14 4 2 4 6 0 8-4 4-10 4-14 0-4-2-4-6 0-8-2-6 2-12 6-14z" fill="#E8792B"/><path d="M0 -8v20" stroke="#A54E12" stroke-width="1.5"/></g>',
    taart: '<rect x="80" y="70" width="18" height="12" rx="2" fill="#FFB3CF"/><path d="M80 74c3 3 6-3 9 0s6-3 9 0" stroke="#fff" stroke-width="2.5" fill="none"/><rect x="88" y="62" width="2.5" height="8" fill="#7EC8FF"/><path d="M89 57c2 2 2 4 0 5-2-1-2-3 0-5z" fill="#FFC531"/>',
    voetbal: '<circle cx="88" cy="84" r="9" fill="#fff" stroke="#0E2A33" stroke-width="1.5"/><path d="M88 79l4 3-1.5 4.5h-5L84 82z" fill="#0E2A33"/>',
    pixelbril: '<g fill="#0E2A33"><rect x="18" y="29" width="26" height="9"/><rect x="56" y="29" width="26" height="9"/><rect x="44" y="29" width="12" height="3"/><rect x="22" y="38" width="8" height="4"/><rect x="60" y="38" width="8" height="4"/></g><g fill="#fff" opacity=".7"><rect x="21" y="31" width="4" height="2"/><rect x="59" y="31" width="4" height="2"/></g>',
    gamerset: '<path d="M18 36a32 30 0 0 1 64 0" stroke="#0E2A33" stroke-width="6" fill="none"/><rect x="10" y="30" width="12" height="18" rx="5" fill="#7B5CE0"/><rect x="78" y="30" width="12" height="18" rx="5" fill="#7B5CE0"/><path d="M16 46c0 10 10 16 22 16" stroke="#0E2A33" stroke-width="3" fill="none"/><circle cx="39" cy="62" r="3.5" fill="#2FC468"/>',
    blokhoed: '<rect x="34" y="2" width="32" height="22" rx="2" fill="#2FC468"/><rect x="34" y="2" width="16" height="11" fill="#17964A"/><rect x="50" y="13" width="16" height="11" fill="#17964A"/><rect x="34" y="2" width="32" height="22" rx="2" fill="none" stroke="#0E2A33" stroke-width="2"/>',
    feest: '<path d="M38 22L50 -4 62 22z" fill="#7B5CE0"/><path d="M42 14l16-6M40 19l20-7" stroke="#FFC531" stroke-width="3"/><circle cx="50" cy="-4" r="4" fill="#FF5A36"/><path d="M36 22h28" stroke="#5B3FC4" stroke-width="3" stroke-linecap="round"/>',
    konijn: '<path d="M38 22c-8-14-8-26-2-28s8 14 8 26z" fill="#fff" stroke="#E5E0D4" stroke-width="2"/><path d="M62 22c8-14 8-26 2-28s-8 14-8 26z" fill="#fff" stroke="#E5E0D4" stroke-width="2"/><path d="M39 18c-4-8-4-16-1-18M61 18c4-8 4-16 1-18" stroke="#FFB3CF" stroke-width="3" fill="none" stroke-linecap="round"/>',
    cowboy: '<path d="M14 22c10 6 62 6 72 0-4 6-10 8-12 8H26c-2 0-8-2-12-8z" fill="#9A5B2C"/><path d="M32 22c0-12 6-18 18-18s18 6 18 18z" fill="#B5722E"/><path d="M32 18h36" stroke="#5B3414" stroke-width="3"/>',
    koks: '<rect x="33" y="10" width="34" height="9" rx="2.5" fill="#fff" stroke="#E5E0D4" stroke-width="1.6"/><circle cx="38" cy="8" r="6.5" fill="#fff" stroke="#E5E0D4" stroke-width="1.2"/><circle cx="50" cy="5" r="7.5" fill="#fff" stroke="#E5E0D4" stroke-width="1.2"/><circle cx="62" cy="8" r="6.5" fill="#fff" stroke="#E5E0D4" stroke-width="1.2"/><rect x="34" y="11" width="32" height="7" rx="2" fill="#fff"/>',
    heks: '<path d="M14 24c12 4 60 4 72 0-6 6-66 6-72 0z" fill="#3A2A5C"/><path d="M34 24l14-26c2-4 6-2 6 2l12 24z" fill="#4B3678"/><path d="M36 20h28" stroke="#FFC531" stroke-width="4"/>',
    viking: '<path d="M30 24c0-12 8-18 20-18s20 6 20 18z" fill="#9AA8AE"/><path d="M30 24h40" stroke="#6E7C82" stroke-width="4" stroke-linecap="round"/><path d="M30 18c-10-2-14-10-12-18 4 6 8 8 14 10z" fill="#F3EEE2"/><path d="M70 18c10-2 14-10 12-18-4 6-8 8-14 10z" fill="#F3EEE2"/><circle cx="50" cy="14" r="2.5" fill="#6E7C82"/>',
    tiara: '<path d="M32 22l4-10 7 6 7-12 7 12 7-6 4 10z" fill="#E6E6F0" stroke="#B8B8CC" stroke-width="1.5"/><circle cx="50" cy="10" r="3" fill="#E8559A"/><circle cx="39" cy="16" r="2" fill="#7EC8FF"/><circle cx="61" cy="16" r="2" fill="#7EC8FF"/>',
    leesbril: '<g fill="none" stroke="#0E2A33" stroke-width="3"><circle cx="31" cy="35" r="10"/><circle cx="69" cy="35" r="10"/><path d="M41 34h18"/></g>',
    hartjes: '<g><path d="M31 46c-14-8-16-18-10-22 4-2 8 0 10 4 2-4 6-6 10-4 6 4 4 14-10 22z" fill="#FF5A8A" opacity=".9"/><path d="M69 46c-14-8-16-18-10-22 4-2 8 0 10 4 2-4 6-6 10-4 6 4 4 14-10 22z" fill="#FF5A8A" opacity=".9"/><path d="M42 33h16" stroke="#C23C6C" stroke-width="3"/></g>',
    ooglap: '<path d="M14 24L86 40" stroke="#0E2A33" stroke-width="3"/><ellipse cx="69" cy="35" rx="12" ry="11" fill="#0E2A33"/>',
    sterbril: '<g><path d="M31 22l3.6 7.4 8.2 1.2-6 5.8 1.4 8.2L31 40.8l-7.3 3.8 1.4-8.2-6-5.8 8.2-1.2z" fill="#FFC531" opacity=".92"/><path d="M69 22l3.6 7.4 8.2 1.2-6 5.8 1.4 8.2L69 40.8l-7.3 3.8 1.4-8.2-6-5.8 8.2-1.2z" fill="#FFC531" opacity=".92"/><path d="M40 33h20" stroke="#E0A300" stroke-width="3"/></g>',
    ketting: '<path d="M32 76c6 8 30 8 36 0" stroke="#FFC531" stroke-width="3" fill="none"/><circle cx="50" cy="84" r="5" fill="#FFC531" stroke="#E0A300" stroke-width="1.5"/>',
    stropdas: '<path d="M46 78h8l-2 4 4 14-6 4-6-4 4-14z" fill="#2B7DE9"/><path d="M47 86l6 3" stroke="#fff" stroke-width="1.5" opacity=".6"/>',
    rugzak: '<path d="M28 48c-6 14-6 30 0 42M72 48c6 14 6 30 0 42" stroke="#C9401F" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M29 76h42" stroke="#C9401F" stroke-width="3"/><rect x="44" y="72" width="12" height="8" rx="2" fill="#FFC531" stroke="#E0A300" stroke-width="1.2"/>',
    ballon: '<path d="M88 50c0 8-2 18-6 30" stroke="#0E2A33" stroke-width="1.5" fill="none"/><ellipse cx="90" cy="36" rx="9" ry="11" fill="#FF5A36"/><path d="M87 30c1-2 3-3 4-3" stroke="#fff" stroke-width="2" opacity=".6" stroke-linecap="round"/>',
    hoed: '<path d="M22 20l28-12 28 12-28 10z" fill="#0E2A33"/><path d="M36 24v8c8 4 20 4 28 0v-8" fill="#0E2A33"/><path d="M74 20v14" stroke="#FFC531" stroke-width="3"/><circle cx="74" cy="36" r="3" fill="#FFC531"/>',
    bloem: '<g transform="translate(72 18)"><circle r="5" cx="0" cy="-7" fill="#FF8AB8"/><circle r="5" cx="7" cy="-2" fill="#FF8AB8"/><circle r="5" cx="4" cy="6" fill="#FF8AB8"/><circle r="5" cx="-4" cy="6" fill="#FF8AB8"/><circle r="5" cx="-7" cy="-2" fill="#FF8AB8"/><circle r="4" fill="#FFC531"/></g>',
    vlinder: '<path d="M50 84l-13-8v16zM50 84l13-8v16z" fill="#2B7DE9"/><circle cx="50" cy="84" r="4" fill="#1A5FBF"/><circle cx="42" cy="82" r="1.6" fill="#fff"/><circle cx="58" cy="86" r="1.6" fill="#fff"/>',
    ster: '<path d="M50 2l3.6 7.4 8.2 1.2-6 5.8 1.4 8.2L50 20.8l-7.3 3.8 1.4-8.2-6-5.8 8.2-1.2z" fill="#FFC531" stroke="#E0A300" stroke-width="1.5"/>',
    zwem: '<g><ellipse cx="31" cy="34" rx="12" ry="10" fill="#7EC8FF" opacity=".55" stroke="#FF5A36" stroke-width="3"/><ellipse cx="69" cy="34" rx="12" ry="10" fill="#7EC8FF" opacity=".55" stroke="#FF5A36" stroke-width="3"/><path d="M43 34h14" stroke="#FF5A36" stroke-width="3"/></g>',
    duikbril: '<g><ellipse cx="31" cy="34" rx="13" ry="11" fill="#7EC8FF" opacity=".6" stroke="#FFC531" stroke-width="3.4"/><ellipse cx="69" cy="34" rx="13" ry="11" fill="#7EC8FF" opacity=".6" stroke="#FFC531" stroke-width="3.4"/><path d="M44 34h12" stroke="#FFC531" stroke-width="3.4"/><path d="M18 30L8 28M82 30l10-2" stroke="#FFC531" stroke-width="3" stroke-linecap="round"/><path d="M24 29l5-3" stroke="#fff" stroke-width="2" opacity=".7" stroke-linecap="round"/></g>',
    visserspet: '<path d="M31 15c1-13 37-13 38 0z" fill="#8A9A3C"/><ellipse cx="50" cy="15.5" rx="30" ry="4.4" fill="#6F7E2A"/><path d="M33 12h34" stroke="#C9B24A" stroke-width="2.4"/><path d="M58 5l7-3-1 6z" fill="#FF8A4C"/><circle cx="62" cy="5" r=".9" fill="#0E2A33"/>',
    kapitein: '<path d="M31 13c1-11 37-11 38 0z" fill="#fff"/><rect x="29" y="11" width="42" height="5.4" rx="2.2" fill="#1D2A5C"/><path d="M56 16.4h24c0 3-9 4.4-24 2.4z" fill="#0E2A33"/><circle cx="50" cy="6.4" r="3.8" fill="#FFC531" stroke="#E0A300" stroke-width="1"/><path d="M50 4v5M47.6 6.4h4.8" stroke="#B8860B" stroke-width="1"/>',
    snorkel: '<g><circle cx="31" cy="34" r="12.5" fill="#7EC8FF" opacity=".55" stroke="#FF8A4C" stroke-width="3.4"/><circle cx="69" cy="34" r="12.5" fill="#7EC8FF" opacity=".55" stroke="#FF8A4C" stroke-width="3.4"/><path d="M43 34h14" stroke="#FF8A4C" stroke-width="3.4"/><path d="M82 28V6" stroke="#FF8A4C" stroke-width="4.4" stroke-linecap="round"/><path d="M82 6h8" stroke="#FFC531" stroke-width="4.4" stroke-linecap="round"/></g>',
    schelpen: '<g transform="translate(0 4)"><path d="M26 74q24 18 48 0" stroke="#F4D9B8" stroke-width="2" fill="none"/><path d="M50 90l-6-8q6-5 12 0z" fill="#FFB8C9" stroke="#E58AA3" stroke-width="1.2"/><path d="M50 90v-8M47 83l1 5M53 83l-1 5" stroke="#E58AA3" stroke-width=".8"/><circle cx="32" cy="80" r="2.4" fill="#fff"/><circle cx="68" cy="80" r="2.4" fill="#fff"/><circle cx="40" cy="86" r="2.4" fill="#FFB8C9"/><circle cx="60" cy="86" r="2.4" fill="#FFB8C9"/></g>',
    surfplank: '<g transform="translate(88 76) rotate(14)"><ellipse rx="7" ry="26" fill="#FFC531" stroke="#E0A300" stroke-width="1.6"/><path d="M0-24V24" stroke="#fff" stroke-width="2.4"/><path d="M-6-8h12M-6 6h12" stroke="#FF5A36" stroke-width="2.4"/></g>',
    laarsjes: '<g><path d="M14 80h18l-2 13H12z" fill="#FFC531" stroke="#E0A300" stroke-width="1.6" stroke-linejoin="round"/><path d="M68 80h18l2 13H70z" fill="#FFC531" stroke="#E0A300" stroke-width="1.6" stroke-linejoin="round"/><path d="M14 84h18M68 84h18" stroke="#E0A300" stroke-width="1.6"/></g>',
    zwemvliezen: '<g><path d="M26 86c-4-4-14-2-18 5 6 5 18 4 24 0z" fill="#FF8A4C" stroke="#E8682A" stroke-width="1.6" stroke-linejoin="round"/><path d="M74 86c4-4 14-2 18 5-6 5-18 4-24 0z" fill="#FF8A4C" stroke="#E8682A" stroke-width="1.6" stroke-linejoin="round"/><path d="M12 90l12-1M14 94l12-2M88 90l-12-1M86 94l-12-2" stroke="#E8682A" stroke-width="1" fill="none"/></g>',
    snapback: '<path d="M29 24c2-14 42-14 44 0z" fill="#1D2A5C"/><rect x="28" y="21" width="46" height="4.4" rx="2.2" fill="#E53935"/><path d="M60 22h27c0 4-12 5.4-27 3z" fill="#E53935"/><circle cx="50" cy="12" r="2" fill="#fff"/>',
    neonbril: '<g><rect x="17" y="25" width="28" height="19" rx="6" fill="#0E2A33" opacity=".55" stroke="#2BFFB0" stroke-width="3.4"><animate attributeName="opacity" values="1;.7;1" dur="1.6s" repeatCount="indefinite"/></rect><rect x="55" y="25" width="28" height="19" rx="6" fill="#0E2A33" opacity=".55" stroke="#FF3DCB" stroke-width="3.4"><animate attributeName="opacity" values=".7;1;.7" dur="1.6s" repeatCount="indefinite"/></rect><path d="M45 33h10" stroke="#fff" stroke-width="2.4"/></g>',
    gkoptel: '<g><path d="M17 38C14 6 86 6 83 38" stroke="#E0A300" stroke-width="5" fill="none" stroke-linecap="round"/><rect x="8" y="34" width="12" height="22" rx="6" fill="#FFC531" stroke="#B8860B" stroke-width="1.6"/><rect x="80" y="34" width="12" height="22" rx="6" fill="#FFC531" stroke="#B8860B" stroke-width="1.6"/><path d="M12 40v10M88 40v10" stroke="#fff" stroke-width="1.6" opacity=".6" stroke-linecap="round"/></g>',
    sneakers: '<g><path d="M8 90c0-6 9-8 16-5l10 3v7H8z" fill="#fff" stroke="#C9401F" stroke-width="1.8" stroke-linejoin="round"/><path d="M8 95h26" stroke="#E53935" stroke-width="3.4"/><path d="M92 90c0-6-9-8-16-5l-10 3v7h26z" fill="#fff" stroke="#C9401F" stroke-width="1.8" stroke-linejoin="round"/><path d="M92 95H66" stroke="#E53935" stroke-width="3.4"/></g>',
    skateboard: '<g><rect x="12" y="91" width="76" height="6" rx="3" fill="#FF8A4C" stroke="#E8682A" stroke-width="1.2"/><path d="M20 94h60" stroke="#fff" stroke-width="1.4" stroke-dasharray="5 4"/><circle cx="26" cy="99" r="3.4" fill="#33454B"/><circle cx="74" cy="99" r="3.4" fill="#33454B"/></g>',
    laserogen: '<g><circle cx="32" cy="35" r="13" fill="#FF3030" opacity=".3"><animate attributeName="opacity" values=".45;.15;.45" dur=".8s" repeatCount="indefinite"/></circle><circle cx="68" cy="35" r="13" fill="#FF3030" opacity=".3"><animate attributeName="opacity" values=".45;.15;.45" dur=".8s" repeatCount="indefinite"/></circle><path d="M32 35L2 48M68 35L98 48" stroke="#FF3030" stroke-width="3.2" stroke-linecap="round"><animate attributeName="opacity" values=".95;.3;.95" dur=".6s" repeatCount="indefinite"/></path><path d="M32 35L2 48M68 35L98 48" stroke="#FFD0D0" stroke-width="1.2" stroke-linecap="round"/></g>',
    jetpack: '<g><rect x="3" y="48" width="13" height="32" rx="6" fill="#9AA8AE" stroke="#6F7E86" stroke-width="1.4"/><rect x="84" y="48" width="13" height="32" rx="6" fill="#9AA8AE" stroke="#6F7E86" stroke-width="1.4"/><path d="M4 56h11M85 56h11" stroke="#E53935" stroke-width="3"/><path d="M6 80q3 12 3 18 3-6 4-18z" fill="#FF8A4C"><animate attributeName="opacity" values="1;.6;1" dur=".3s" repeatCount="indefinite"/></path><path d="M87 80q3 12 3 18 3-6 4-18z" fill="#FF8A4C"><animate attributeName="opacity" values=".6;1;.6" dur=".3s" repeatCount="indefinite"/></path><path d="M7 80q2 8 2 12 2-4 3-12zM88 80q2 8 2 12 2-4 3-12z" fill="#FFD84D"/></g>',
    vuurkroon: '<g><path d="M28 22l6-8 8 6 8-10 8 10 8-6 6 8z" fill="#FF8A1F" stroke="#E0A300" stroke-width="1.4" stroke-linejoin="round"/><path d="M36 14q-4-8 2-14 1 6 6 8-2 4-8 6zM50 10q-6-10 2-18 2 8 8 12-3 5-10 6zM64 14q-3-6 3-12 0 5 5 7-2 4-8 5z" fill="#FF5A1F" transform="translate(0 6)"><animate attributeName="opacity" values="1;.6;1" dur=".5s" repeatCount="indefinite"/></path><path d="M44 18q-2-6 3-10 0 4 4 6-1 3-7 4z" fill="#FFD84D" transform="translate(0 4)"><animate attributeName="opacity" values=".6;1;.6" dur=".4s" repeatCount="indefinite"/></path></g>',
    ninjaband: '<g><rect x="14" y="15" width="72" height="9" rx="2" fill="#1B1F2A"/><rect x="40" y="15" width="20" height="9" rx="2" fill="#9AA8AE" stroke="#6F7E86" stroke-width="1"/><path d="M46 19.5h8" stroke="#33454B" stroke-width="1.6"/><path d="M86 18q8-4 12 4-4-1-9 2zM86 21q9 2 11 10-5-4-11-5z" fill="#1B1F2A"><animateTransform attributeName="transform" type="rotate" values="-6 86 20;8 86 20;-6 86 20" dur="1.2s" repeatCount="indefinite"/></path><path d="M20 30l2 4-2 4M80 30l-2 4 2 4" stroke="#fff" stroke-width="1.6" stroke-linecap="round" opacity=".7"><animate attributeName="opacity" values=".8;.2;.8" dur="1.6s" repeatCount="indefinite"/></path></g>',
    robotpak: '<g><rect x="0" y="56" width="17" height="24" rx="6" fill="#9AA8AE" stroke="#6F7E86" stroke-width="1.4"/><rect x="83" y="56" width="17" height="24" rx="6" fill="#9AA8AE" stroke="#6F7E86" stroke-width="1.4"/><circle cx="8" cy="68" r="3" fill="#2BFFB0"><animate attributeName="opacity" values="1;.3;1" dur="1.1s" repeatCount="indefinite"/></circle><circle cx="92" cy="68" r="3" fill="#FF3DCB"><animate attributeName="opacity" values=".3;1;.3" dur="1.1s" repeatCount="indefinite"/></circle><path d="M50 18V6" stroke="#6F7E86" stroke-width="2.4"/><circle cx="50" cy="4" r="3.6" fill="#FF3030"><animate attributeName="opacity" values="1;.2;1" dur=".9s" repeatCount="indefinite"/></circle><rect x="38" y="76" width="24" height="12" rx="4" fill="#33454B" stroke="#6F7E86" stroke-width="1.2"/><circle cx="45" cy="82" r="2.4" fill="#2BFFB0"/><circle cx="55" cy="82" r="2.4" fill="#FFC531"/></g>',
    draakogen: '<g><circle cx="31" cy="34" r="12" fill="#FFD84D" opacity=".75"/><circle cx="69" cy="34" r="12" fill="#FFD84D" opacity=".75"/><ellipse cx="31" cy="34" rx="2.4" ry="10" fill="#0E2A33"/><ellipse cx="69" cy="34" rx="2.4" ry="10" fill="#0E2A33"/><g fill="#C8CED2"><circle cx="44" cy="52" r="2.6" opacity=".7"><animate attributeName="cy" values="54;40" dur="2.2s" begin="0.0s" repeatCount="indefinite"/><animate attributeName="opacity" values=".7;0" dur="2.2s" begin="0.0s" repeatCount="indefinite"/></circle><circle cx="56" cy="52" r="2.6" opacity=".7"><animate attributeName="cy" values="54;40" dur="2.2s" begin="0.7s" repeatCount="indefinite"/><animate attributeName="opacity" values=".7;0" dur="2.2s" begin="0.7s" repeatCount="indefinite"/></circle><circle cx="50" cy="52" r="2.6" opacity=".7"><animate attributeName="cy" values="54;40" dur="2.2s" begin="1.4s" repeatCount="indefinite"/><animate attributeName="opacity" values=".7;0" dur="2.2s" begin="1.4s" repeatCount="indefinite"/></circle></g></g>',
    galaxy: '<g><ellipse cx="50" cy="58" rx="46" ry="40" fill="#8E5CE6" opacity=".12"/><g><animateTransform attributeName="transform" type="rotate" values="0 50 58;360 50 58" dur="9s" repeatCount="indefinite"/><circle cx="94" cy="58" r="2.0" fill="#FFD84D"/><circle cx="71" cy="90" r="3.0" fill="#7EC8FF"/><circle cx="27" cy="90" r="2.0" fill="#FF8AB8"/><circle cx="6" cy="57" r="3.0" fill="#FFD84D"/><circle cx="28" cy="25" r="2.0" fill="#7EE2A3"/><circle cx="72" cy="25" r="3.0" fill="#B48CFF"/></g></g>',
    eikel: '<g><path d="M34 18Q34 4 50 4Q66 4 66 18z" fill="#A9783C"/><path d="M34 18Q50 24 66 18" fill="#8A5A2B"/><path d="M38 12l4 4M46 8l4 4M56 8l4 4M62 12l-2 4" stroke="#8A5A2B" stroke-width="1.4" stroke-linecap="round"/><rect x="48" y="-2" width="4" height="8" rx="2" fill="#6B4320"/></g>',
    libelbril: '<g><g opacity=".85"><path d="M31 34C14 20 8 34 14 40 10 46 20 48 31 42z" fill="#BFEAFF" stroke="#7EC8FF" stroke-width="1.4"><animateTransform attributeName="transform" type="rotate" values="-4 31 34;4 31 34;-4 31 34" dur=".5s" repeatCount="indefinite"/></path><path d="M69 34C86 20 92 34 86 40 90 46 80 48 69 42z" fill="#BFEAFF" stroke="#7EC8FF" stroke-width="1.4"><animateTransform attributeName="transform" type="rotate" values="4 69 34;-4 69 34;4 69 34" dur=".5s" repeatCount="indefinite"/></path></g><circle cx="31" cy="35" r="11" fill="#7EC8FF" opacity=".5" stroke="#2B7DE9" stroke-width="2"/><circle cx="69" cy="35" r="11" fill="#7EC8FF" opacity=".5" stroke="#2B7DE9" stroke-width="2"/><path d="M42 34h16" stroke="#2B7DE9" stroke-width="2.4"/><path d="M25 30l4-3" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".8"/></g>',
    rietkroon: '<g><path d="M30 22l2-18M38 20l1-22M46 19v-24M54 19v-24M62 20l-1-22M70 22l-2-18" stroke="#B8A25A" stroke-width="3" stroke-linecap="round"/><path d="M30 22Q50 28 70 22" stroke="#8A7A3A" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="38" cy="22" r="3.2" fill="#E8D9A0" stroke="#B8A25A" stroke-width="1"/><circle cx="50" cy="25" r="3.8" fill="#FFE08A" stroke="#D99A00" stroke-width="1"/><circle cx="62" cy="22" r="3.2" fill="#E8D9A0" stroke="#B8A25A" stroke-width="1"/><ellipse cx="46" cy="-5" rx="2.4" ry="6" fill="#6B4320"/></g>',
    pet: '<path d="M30 22c4-14 36-14 40 0z" fill="#FF5A36"/><path d="M66 21c8 0 14 1 16 4H64z" fill="#C9401F"/><circle cx="50" cy="10" r="3" fill="#C9401F"/>',
    bril: '<g><circle cx="31" cy="34" r="11" fill="#0E2A33" opacity=".88"/><circle cx="69" cy="34" r="11" fill="#0E2A33" opacity=".88"/><path d="M42 33h16" stroke="#0E2A33" stroke-width="3"/><path d="M25 29l5-3" stroke="#fff" stroke-width="2" opacity=".6" stroke-linecap="round"/><path d="M63 29l5-3" stroke="#fff" stroke-width="2" opacity=".6" stroke-linecap="round"/></g>',
    strik: '<path d="M50 84l-14-7v14zM50 84l14-7v14z" fill="#E8559A"/><circle cx="50" cy="84" r="4" fill="#C23C7C"/>',
    koptel: '<path d="M18 36a32 30 0 0 1 64 0" stroke="#2B7DE9" stroke-width="6" fill="none"/><rect x="11" y="32" width="12" height="18" rx="5" fill="#2B7DE9"/><rect x="77" y="32" width="12" height="18" rx="5" fill="#2B7DE9"/>',
    kroon: '<path d="M32 22l4-16 8 9 6-11 6 11 8-9 4 16z" fill="#FFC531" stroke="#D99A00" stroke-width="2" stroke-linejoin="round"/><circle cx="50" cy="16" r="2.5" fill="#FF5A36"/>',
    cape: '',
    kerstster: '<g transform="translate(50 12)"><circle r="12" fill="#FFF3B0" opacity=".45"><animate attributeName="opacity" values=".45;.15;.45" dur="2s" repeatCount="indefinite"/></circle><path d="M0-10l2.8 6 6.5.9-4.8 4.5 1.3 6.4L0 4.6l-5.8 3.2 1.3-6.4-4.8-4.5 6.5-.9z" fill="#FFD84D" stroke="#E0A300" stroke-width="1.4" stroke-linejoin="round"/></g>',
    kerstbal: '<g transform="translate(88 72)"><rect x="-2.5" y="-15" width="5" height="5" rx="1" fill="#C9A227"/><circle r="10" fill="#E53935"/><path d="M-7-3a8 8 0 0 1 5-6" stroke="#fff" stroke-width="2.2" fill="none" opacity=".7" stroke-linecap="round"/><path d="M-10 1q10 5 20 0" stroke="#FFD84D" stroke-width="2.4" fill="none"/></g>',
    kerststok: '<path d="M87 88V68a6.5 6.5 0 0 0-13 0" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M87 88V68a6.5 6.5 0 0 0-13 0" stroke="#E53935" stroke-width="6" fill="none" stroke-dasharray="4.5 4.5"/>',
    krans: '<g transform="translate(0 4)"><path d="M23 73c13 10 41 10 54 0" stroke="#17964A" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M26 71c12 9 36 9 48 0" stroke="#2FC468" stroke-width="3" fill="none" stroke-linecap="round" stroke-dasharray="3 5"/><circle cx="34" cy="80" r="3.2" fill="#E53935"/><circle cx="50" cy="84.5" r="3.2" fill="#E53935"/><circle cx="66" cy="80" r="3.2" fill="#E53935"/><path d="M50 87l-6 9 6-3 6 3z" fill="#E53935"/></g>',
    kerstlicht: '<g transform="translate(0 4)"><path d="M22 71c13 11 43 11 56 0" stroke="#2A3A40" stroke-width="2" fill="none"/>'+[[28,76,'#E53935',0],[38,82,'#FFC531',.4],[50,85,'#2FC468',.8],[62,82,'#7EC8FF',.2],[72,76,'#FF8AB8',.6]].map(a=>`<circle cx="${a[0]}" cy="${a[1]}" r="4" fill="${a[2]}"><animate attributeName="opacity" values="1;.35;1" dur="1.4s" begin="${a[3]}s" repeatCount="indefinite"/></circle>`).join('')+'</g>',
    confettihoed: '<g><path d="M37 28L50 4l13 24z" fill="#7B5CE0"/><path d="M42.5 18l15 0M39.5 24l21 0" stroke="#FFC531" stroke-width="3"/><circle cx="50" cy="4" r="4.5" fill="#FF5A36"/><rect x="35" y="26" width="30" height="5" rx="2.5" fill="#5B3FC4"/></g>',
    vuurpijl: '<g transform="translate(86 74) rotate(32)"><rect x="-3.5" y="-12" width="7" height="17" rx="2" fill="#E53935"/><path d="M-3.5-12L0-20l3.5 8z" fill="#FFC531"/><rect x="-1" y="5" width="2" height="10" fill="#8A5A2B"/></g><g fill="#FFC531"><circle cx="97" cy="52" r="2"><animate attributeName="opacity" values="0;1;0" dur="1.3s" repeatCount="indefinite"/></circle><circle cx="90" cy="46" r="1.6" fill="#7EC8FF"><animate attributeName="opacity" values="0;1;0" dur="1.3s" begin=".4s" repeatCount="indefinite"/></circle><circle cx="99" cy="62" r="1.6" fill="#FF8AB8"><animate attributeName="opacity" values="0;1;0" dur="1.3s" begin=".8s" repeatCount="indefinite"/></circle></g>',
    sterretje: '<path d="M80 88L92 64" stroke="#9AA8AE" stroke-width="2.4" stroke-linecap="round"/><g fill="#FFD84D">'+[[94,59,2.4,0],[99,64,1.8,.3],[90,56,1.6,.6],[98,55,1.5,.15],[94,50,1.4,.45]].map(a=>`<circle cx="${a[0]}" cy="${a[1]}" r="${a[2]}"><animate attributeName="opacity" values="1;0;1" dur=".9s" begin="${a[3]}s" repeatCount="indefinite"/></circle>`).join('')+'</g>',
    nieuwjaarsbril: '<g><circle cx="31" cy="33" r="13" fill="#FFF3B0" stroke="#E0A300" stroke-width="3"/><circle cx="69" cy="33" r="13" fill="#FFF3B0" stroke="#E0A300" stroke-width="3"/><path d="M44 31h12" stroke="#E0A300" stroke-width="3"/><text x="31" y="39" text-anchor="middle" font-family="Baloo 2,Nunito,sans-serif" font-weight="800" font-size="17" fill="#E53935">2</text><text x="69" y="39" text-anchor="middle" font-family="Baloo 2,Nunito,sans-serif" font-weight="800" font-size="17" fill="#E53935">7</text></g>',
    muts: '<path d="M26 26c2-20 46-20 48 0z" fill="#2B7DE9"/><rect x="24" y="22" width="52" height="8" rx="4" fill="#1A5FBF"/><circle cx="50" cy="6" r="6" fill="#fff"/>',
    sjaal: '<path d="M18 74c18 10 46 10 64 0l2 8c-20 10-48 10-68 0z" fill="#FF5A36"/><path d="M64 80l6 16h-9l-3-14z" fill="#C9401F"/>',
    medaille: '<path d="M44 70l-6 14M56 70l6 14" stroke="#2B7DE9" stroke-width="4"/><circle cx="50" cy="88" r="8" fill="#FFC531" stroke="#D99A00" stroke-width="2"/><text x="50" y="91.5" text-anchor="middle" font-size="9" font-weight="800" fill="#7A5400">TK</text>',
    sterrenregen: '<g transform="translate(10 30) scale(1.4)"><path d="M0-6l1.8 3.7 4.1.6-3 2.9.7 4.1L0 3.2l-3.6 2.1.7-4.1-3-2.9 4.1-.6z" fill="#FFD84D" stroke="#E0A300" stroke-width=".8"><animate attributeName="opacity" values="1;.2;1" dur="1.5s" begin="0s" repeatCount="indefinite"/></path></g><g transform="translate(92 24) scale(1.2)"><path d="M0-6l1.8 3.7 4.1.6-3 2.9.7 4.1L0 3.2l-3.6 2.1.7-4.1-3-2.9 4.1-.6z" fill="#FFD84D" stroke="#E0A300" stroke-width=".8"><animate attributeName="opacity" values="1;.2;1" dur="1.5s" begin="0.3s" repeatCount="indefinite"/></path></g><g transform="translate(6 62) scale(1)"><path d="M0-6l1.8 3.7 4.1.6-3 2.9.7 4.1L0 3.2l-3.6 2.1.7-4.1-3-2.9 4.1-.6z" fill="#FFD84D" stroke="#E0A300" stroke-width=".8"><animate attributeName="opacity" values="1;.2;1" dur="1.5s" begin="0.6s" repeatCount="indefinite"/></path></g><g transform="translate(95 66) scale(1.5)"><path d="M0-6l1.8 3.7 4.1.6-3 2.9.7 4.1L0 3.2l-3.6 2.1.7-4.1-3-2.9 4.1-.6z" fill="#FFD84D" stroke="#E0A300" stroke-width=".8"><animate attributeName="opacity" values="1;.2;1" dur="1.5s" begin="0.9s" repeatCount="indefinite"/></path></g><g transform="translate(22 92) scale(1.1)"><path d="M0-6l1.8 3.7 4.1.6-3 2.9.7 4.1L0 3.2l-3.6 2.1.7-4.1-3-2.9 4.1-.6z" fill="#FFD84D" stroke="#E0A300" stroke-width=".8"><animate attributeName="opacity" values="1;.2;1" dur="1.5s" begin="1.1s" repeatCount="indefinite"/></path></g><g transform="translate(80 96) scale(1.3)"><path d="M0-6l1.8 3.7 4.1.6-3 2.9.7 4.1L0 3.2l-3.6 2.1.7-4.1-3-2.9 4.1-.6z" fill="#FFD84D" stroke="#E0A300" stroke-width=".8"><animate attributeName="opacity" values="1;.2;1" dur="1.5s" begin="0.4s" repeatCount="indefinite"/></path></g><g transform="translate(50 -6) scale(1.2)"><path d="M0-6l1.8 3.7 4.1.6-3 2.9.7 4.1L0 3.2l-3.6 2.1.7-4.1-3-2.9 4.1-.6z" fill="#FFD84D" stroke="#E0A300" stroke-width=".8"><animate attributeName="opacity" values="1;.2;1" dur="1.5s" begin="0.7s" repeatCount="indefinite"/></path></g>',
  };
  const shade = (hex, k) => { const n = parseInt(hex.slice(1), 16); const f = v => Math.max(0, Math.min(255, Math.round(k < 0 ? v * (1 + k) : v + (255 - v) * k))); return '#' + [n >> 16, (n >> 8) & 255, n & 255].map(v => f(v).toString(16).padStart(2, '0')).join(''); };
  function shirt(a) { const [, c1 = 'E53935', c2 = 'FFFFFF'] = a.split('_'); const A = '#' + c1.replace(/[^0-9a-f]/gi, '').slice(0, 6), B = '#' + c2.replace(/[^0-9a-f]/gi, '').slice(0, 6);
    return `<path d="M20 78c6-5 14-7 30-7s24 2 30 7l6 8-8 6-4-3v4c-6 3-14 5-24 5s-18-2-24-5v-4l-4 3-8-6z" fill="${A}"/><path d="M44 71h12v26c-4 .5-8 .5-12 0z" fill="${B}"/><path d="M41 71c3 4 15 4 18 0" stroke="${B}" stroke-width="3" fill="none"/>`; }
  function svg(c = '#17964A', s = 90, mood = 'blij', acc = '') {
    const d = shade(c, -.28), l = shade(c, .22);
    const accs = String(acc || '').split('+').filter(Boolean);
    if (W.TKSeason && !accs.includes('nohat')) { const sz = W.TKSeason.now(); if (sz) { if (sz.head && !accs.some(a => HEAD.has(a))) accs.push(sz.head); if (sz.extra && !accs.includes(sz.extra)) accs.push(sz.extra); } }
    const wings = accs.includes('vleugels') ? '<path d="M24 58C4 40 -2 54 6 66c-8 2-6 14 4 14 2 6 12 6 16-2z" fill="#E9F6FF" stroke="#9CCFF0" stroke-width="2"/><path d="M76 58c20-18 26-4 18 8 8 2 6 14-4 14-2 6-12 6-16-2z" fill="#E9F6FF" stroke="#9CCFF0" stroke-width="2"/>' : '';
    const cape = accs.includes('cape') ? '<path d="M18 46C2 66 4 86 10 98h80c6-12 8-32-8-52z" fill="#FF5A36"/><path d="M18 46C8 62 8 80 12 96" stroke="#C9401F" stroke-width="3" fill="none"/>' : '';
    const pack = accs.includes('rugzak') ? '<rect x="5" y="44" width="90" height="48" rx="16" fill="#FF8A5B"/><rect x="1" y="62" width="14" height="24" rx="5" fill="#E86A3A"/><rect x="85" y="62" width="14" height="24" rx="5" fill="#E86A3A"/><path d="M12 52q38-8 76 0" stroke="#FFB48F" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M20 60q30-6 60 0" stroke="#C9401F" stroke-width="2" fill="none" opacity=".5"/>' : '';
    const lcape = accs.includes('lcape') ? '<path d="M18 46C2 66 4 86 10 98h80c6-12 8-32-8-52z" fill="#43BC74"/><path d="M50 98V58M50 98L22 70M50 98L78 70M50 98L14 88M50 98L86 88" stroke="#2A8A50" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M10 98h80" stroke="#2A8A50" stroke-width="3"/>' : '';
    const rcape = accs.includes('rcape') ? '<defs><linearGradient id="rcg" x1="0" x2="1"><stop offset="0" stop-color="#E53935"/><stop offset=".25" stop-color="#FFC531"/><stop offset=".5" stop-color="#2FC468"/><stop offset=".75" stop-color="#2B7DE9"/><stop offset="1" stop-color="#8E5CE6"/></linearGradient></defs><path d="M18 46C0 66 2 86 8 98h84c6-12 8-32-10-52z" fill="url(#rcg)"><animate attributeName="d" values="M18 46C0 66 2 86 8 98h84c6-12 8-32-10-52z;M18 46C2 64 6 88 12 98h80c4-10 4-32-10-52z;M18 46C0 66 2 86 8 98h84c6-12 8-32-10-52z" dur="3s" repeatCount="indefinite"/></path>' : '';
    const mouth = mood === 'oei'
      ? '<path class="fk-mouth" d="M40 69q10-6 20 0" stroke="#0E2A33" stroke-width="3.4" fill="none" stroke-linecap="round"/>'
      : '<path class="fk-mouth" d="M35 62q15 13 30 0" stroke="#0E2A33" stroke-width="3.6" fill="none" stroke-linecap="round"/>';
    return `<svg class="fk" width="${s}" height="${s}" viewBox="0 0 100 100" aria-hidden="true"><ellipse cx="50" cy="94" rx="28" ry="4.5" fill="rgba(0,0,0,.14)"/><g class="fk-all">${wings}${cape}${rcape}${lcape}${pack}`
      + `<path d="M22 88c-6-2-8-8-3-11 4-2 9 1 10 5zM78 88c6-2 8-8 3-11-4-2-9 1-10 5z" fill="${d}"/><path d="M50 34c-22 0-38 12-38 30 0 16 15 26 38 26s38-10 38-26c0-18-16-30-38-30z" fill="${c}"/><path d="M24 74c7 8 18 11 26 11s19-3 26-11c-6 3-15 5-26 5s-20-2-26-5z" fill="${d}" opacity=".5"/><ellipse cx="27" cy="50" rx="7" ry="3.2" fill="#fff" opacity=".45" transform="rotate(-30 27 50)"/><circle cx="31" cy="34" r="16" fill="${c}"/><circle cx="69" cy="34" r="16" fill="${c}"/><circle cx="31" cy="34" r="12" fill="#fff"/><circle cx="69" cy="34" r="12" fill="#fff"/><g class="fk-pup"><ellipse cx="32.5" cy="35.5" rx="6" ry="6.6" fill="#0E2A33"/><ellipse cx="70.5" cy="35.5" rx="6" ry="6.6" fill="#0E2A33"/><circle cx="34.8" cy="32.6" r="2.2" fill="#fff"/><circle cx="72.8" cy="32.6" r="2.2" fill="#fff"/><circle cx="30.6" cy="38.4" r="1" fill="#fff"/><circle cx="68.6" cy="38.4" r="1" fill="#fff"/></g><g class="fk-lid"><ellipse cx="31" cy="34" rx="12.6" ry="12.6" fill="${c}" transform="scale(1 0)"/><ellipse cx="69" cy="34" rx="12.6" ry="12.6" fill="${c}" transform="scale(1 0)"/></g><circle cx="46" cy="54" r="1.3" fill="${d}"/><circle cx="54" cy="54" r="1.3" fill="${d}"/><ellipse cx="23" cy="62" rx="5.5" ry="3.2" fill="#FF6F91" opacity=".6"/><ellipse cx="77" cy="62" rx="5.5" ry="3.2" fill="#FF6F91" opacity=".6"/>`
      + `${mouth}${accs.map(a => a.startsWith('shirt_') ? shirt(a) : (ACC[a] || '')).join('')}</g></svg>`;
  }

  const next = new WeakMap();
  const inView = el => { const r = el.getBoundingClientRect(); return r.bottom > 0 && r.top < innerHeight && r.right > 0 && r.left < innerWidth && r.width > 0; };

  function blink(el, twice) {
    const G = g(); if (!G) return;
    const lids = el.querySelectorAll('.fk-lid ellipse'); if (!lids.length) return;
    /* Het ooglid groeit van boven naar beneden via ry en cy. Zo blijft er geen platgedrukte vorm achter die als streepje boven het oog zichtbaar is. */
    const tl = G.timeline({ onComplete: () => lids.forEach(l => { l.style.visibility = 'hidden'; }) });
    lids.forEach(l => {
      if (!l.dataset.r) { l.dataset.r = l.getAttribute('ry'); l.dataset.c = l.getAttribute('cy'); l.removeAttribute('transform'); l.style.transform = 'none'; }
      const r = +l.dataset.r, c = +l.dataset.c, open = { ry: 0.01, cy: c - r }, shut = { ry: r, cy: c };
      G.set(l, { attr: open }); l.style.visibility = 'visible';
      tl.to(l, { attr: shut, duration: .07, ease: 'power2.in' }, 0).to(l, { attr: open, duration: .11, ease: 'power2.out' }, .07);
      if (twice) tl.to(l, { attr: shut, duration: .07 }, .26).to(l, { attr: open, duration: .11 }, .33);
    });
  }
  function hop(el) { const G = g(); const b = el && el.querySelector('.fk-all'); if (!G || !b || reduce) return; G.timeline().to(b, { scaleX: 1.12, scaleY: .84, duration: .1, ease: 'power2.in' }).to(b, { y: -22, scaleX: .94, scaleY: 1.08, duration: .22, ease: 'power2.out' }).to(b, { y: 0, scaleX: 1, scaleY: 1, duration: .45, ease: 'bounce.out' }); }
  function wobble(el) { const G = g(); const b = el && el.querySelector('.fk-all'); if (!G || !b || reduce) return; G.fromTo(b, { rotation: 0 }, { rotation: 7, duration: .09, yoyo: true, repeat: 5, ease: 'sine.inOut', transformOrigin: '50% 100%', onComplete: () => G.set(b, { rotation: 0 }) }); }
  function kwaak(el, text = 'Kwaak!') {
    const G = g(); const b = el.querySelector('.fk-all');
    if (G && b && !reduce) G.timeline().to(b, { scaleX: 1.14, scaleY: .82, duration: .09 }).to(b, { scaleX: .94, scaleY: 1.1, duration: .14, ease: 'back.out(3)' }).to(b, { scaleX: 1, scaleY: 1, duration: .3, ease: 'elastic.out(1,.4)' });
    blink(el);
    const r = el.getBoundingClientRect(); const bub = document.createElement('div');
    bub.className = 'fk-bub'; bub.textContent = text; bub.style.left = (r.left + r.width / 2 + scrollX) + 'px'; bub.style.top = (r.top + scrollY - 30) + 'px';
    document.body.appendChild(bub);
    if (G && !reduce) G.fromTo(bub, { opacity: 0, y: 8, scale: .6 }, { opacity: 1, y: 0, scale: 1, duration: .25, ease: 'back.out(2.5)' }).then(() => G.to(bub, { opacity: 0, y: -14, duration: .5, delay: .5, onComplete: () => bub.remove() }));
    else setTimeout(() => bub.remove(), 1000);
    if (W.Kikker.onKwaak) W.Kikker.onKwaak(el);
  }
  /* Show-off na een nieuw item: omdraaien in de lucht, landen, knipperen en sterretjes. */
  function sparkle(el) {
    const G = g(); if (!G || reduce) return;
    const r = el.getBoundingClientRect(), cx = r.left + r.width / 2 + scrollX, cy = r.top + r.height * .45 + scrollY;
    for (let i = 0; i < 7; i++) {
      const d = document.createElement('div'); d.setAttribute('aria-hidden', 'true');
      d.style.cssText = 'position:absolute;z-index:60;pointer-events:none;width:14px;height:14px;left:' + (cx - 7) + 'px;top:' + (cy - 7) + 'px';
      d.innerHTML = '<svg viewBox="0 0 14 14" width="14" height="14"><path d="M7 0l2 4.5 5 .6-3.7 3.4 1 4.9L7 10.8 2.7 13.4l1-4.9L0 5.1l5-.6z" fill="' + ['#FFC531', '#FFE08A', '#fff'][i % 3] + '"/></svg>';
      document.body.appendChild(d);
      const ang = (i / 7) * Math.PI * 2 + Math.random() * .5, dist = r.width * (.55 + Math.random() * .3);
      G.fromTo(d, { scale: 0, opacity: 1 }, { x: Math.cos(ang) * dist, y: Math.sin(ang) * dist * .8, scale: .8 + Math.random() * .6, rotation: (Math.random() - .5) * 180, duration: .5, ease: 'power2.out' });
      G.to(d, { opacity: 0, duration: .35, delay: .45, onComplete: () => d.remove() });
    }
  }
  function show(el, text) {
    const G = g(); const b = el && el.querySelector('.fk-all');
    if (!G || !b || reduce) { if (el) kwaak(el, text || 'Mooi!'); return; }
    G.timeline()
      .to(b, { scaleX: 1.12, scaleY: .82, duration: .1, ease: 'power2.in' })
      .to(b, { y: -30, scaleY: 1.08, duration: .22, ease: 'power2.out' })
      .to(b, { scaleX: -1, duration: .26, ease: 'power1.inOut' }, '<.04')
      .to(b, { y: 0, scaleY: .86, duration: .2, ease: 'power2.in' })
      .to(b, { scaleX: -1, duration: 0 })
      .to(b, { scaleX: 1, scaleY: 1, duration: .4, ease: 'elastic.out(1,.45)' })
      .call(() => { blink(el, true); sparkle(el); });
    const r = el.getBoundingClientRect(); const bub = document.createElement('div');
    bub.className = 'fk-bub'; bub.textContent = text || ['Mooi!', 'Wauw!', 'Staat me goed!', 'Kwaak!'][Math.floor(Math.random() * 4)];
    bub.style.left = (r.left + r.width / 2 + scrollX) + 'px'; bub.style.top = (r.top + scrollY - 30) + 'px'; bub.style.opacity = 0;
    document.body.appendChild(bub);
    G.fromTo(bub, { opacity: 0, y: 8, scale: .6 }, { opacity: 1, y: 0, scale: 1, duration: .25, delay: .55, ease: 'back.out(2.5)' }).then(() => G.to(bub, { opacity: 0, y: -14, duration: .5, delay: .6, onComplete: () => bub.remove() }));
  }
  function say(el, text) {
    const G = g(); if (!el) return;
    const r = el.getBoundingClientRect(); const bub = document.createElement('div');
    bub.className = 'fk-bub'; bub.textContent = text; bub.style.left = (r.left + r.width / 2 + scrollX) + 'px'; bub.style.top = (r.top + scrollY - 30) + 'px';
    document.body.appendChild(bub);
    if (G && !reduce) G.fromTo(bub, { opacity: 0, y: 8, scale: .6 }, { opacity: 1, y: 0, scale: 1, duration: .25, ease: 'back.out(2.5)' }).then(() => G.to(bub, { opacity: 0, y: -14, duration: .5, delay: .7, onComplete: () => bub.remove() }));
    else setTimeout(() => bub.remove(), 1300);
  }
  function tongue(el) {
    const G = g(); const m = el.querySelector('.fk-mouth'); const b = el.querySelector('.fk-all');
    if (!G || !m || !b || reduce || el.querySelector('.fk-tong')) return hop(el);
    const t = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    t.setAttribute('class', 'fk-tong'); t.setAttribute('d', 'M45 66h10v13a5 5 0 0 1-10 0z'); t.setAttribute('fill', '#FF7A9A');
    t.style.transformBox = 'fill-box'; t.style.transformOrigin = '50% 0%';
    m.parentNode.insertBefore(t, m);
    G.timeline({ onComplete: () => t.remove() })
      .fromTo(t, { scaleY: 0 }, { scaleY: 1, duration: .16, ease: 'back.out(2)' })
      .to(t, { scaleY: 1, duration: .5 })
      .to(t, { scaleY: 0, duration: .12 })
      .to(b, { scaleX: 1.08, scaleY: .94, duration: .08 }, '-=.08').to(b, { scaleX: 1, scaleY: 1, duration: .25, ease: 'elastic.out(1,.5)' });
  }
  // tikken op de kikker in de kast of in een feestscherm: elke tik een andere reactie, maximaal een per ~1 seconde
  let lastTap = 0, tapN = 0;
  document.addEventListener('click', e => {
    const f = e.target.closest('#kast .kprev .fk, .celef .fk, #kast .kroomwrap .fk'); if (!f || f.closest('button,a,[data-kwaak]')) return;
    const n = performance.now(); if (n - lastTap < 900) return; lastTap = n;
    [() => kwaak(f), () => hop(f), () => tongue(f), () => wobble(f)][tapN++ % 4]();
  });
  function peek(wrap) {
    const G = g(); const f = wrap.querySelector('.fk'); if (!f) return;
    if (!G || reduce) { f.style.transform = 'translateY(8%)'; return; }
    G.set(f, { y: 0, yPercent: 105 });
    G.timeline().to(f, { yPercent: 62, duration: .45, ease: 'power2.out' }).call(() => blink(f)).to(f, { yPercent: 8, duration: .7, ease: 'back.out(2.2)', delay: .35 });
    wrap.dataset.shown = '1';
  }
  function duck(wrap) {
    const G = g(); const f = wrap.querySelector('.fk'); if (!G || !f || reduce) return;
    G.timeline().to(f, { yPercent: 100, duration: .3, ease: 'power2.in' }).to(f, { yPercent: 62, duration: .4, ease: 'power2.out', delay: .9 }).call(() => blink(f, true)).to(f, { yPercent: 8, duration: .6, ease: 'back.out(2.2)', delay: .3 });
  }

  // ogen volgen de vinger of muis (en kijken bij scrollen naar het midden)
  let px = innerWidth / 2, py = innerHeight / 3, raf = 0;
  const look = () => {
    raf = 0; const G = g(); if (!G) return;
    document.querySelectorAll('.fk').forEach(el => {
      if (!inView(el)) return; const p = el.querySelector('.fk-pup'); if (!p) return;
      const r = el.getBoundingClientRect(); const dx = px - (r.left + r.width / 2), dy = py - (r.top + r.height * .34);
      const d = Math.hypot(dx, dy) || 1, k = Math.min(1, d / 260);
      G.to(p, { x: dx / d * 3.2 * k, y: dy / d * 2.6 * k, duration: .35, ease: 'power3.out', overwrite: 'auto' });
    });
  };
  const queue = () => { if (!raf) raf = requestAnimationFrame(look); };
  addEventListener('pointermove', e => { px = e.clientX; py = e.clientY; queue(); }, { passive: true });
  addEventListener('pointerdown', e => { px = e.clientX; py = e.clientY; queue(); }, { passive: true });
  addEventListener('scroll', queue, { passive: true });

  // vaste ritmes: knipperen op willekeurige momenten, gluurders komen terug
  const tick = () => {
    const now = performance.now();
    document.querySelectorAll('.fk').forEach(el => {
      el.classList.toggle('fk-live', !reduce && +el.getAttribute('width') >= 80);
      if (!next.has(el)) { next.set(el, now + 800 + Math.random() * 3000); return; }
      if (now > next.get(el) && inView(el)) { blink(el, Math.random() < .2); next.set(el, now + 2600 + Math.random() * 4200); }
    });
    document.querySelectorAll('.fk-peek').forEach(w => {
      if (!w.dataset.shown) { if (inView(w)) peek(w); return; }
      const t = +(w.dataset.t || 0);
      if (!t) w.dataset.t = now + 9000 + Math.random() * 6000;
      else if (now > t && inView(w)) { duck(w); w.dataset.t = now + 10000 + Math.random() * 8000; }
    });
  };
  setInterval(tick, 350);
  if (!W.gsap) document.documentElement.classList.add('no-gsap');

  document.addEventListener('click', e => { const t = e.target.closest('[data-kwaak]'); if (!t) return; const f = t.matches('.fk') ? t : t.querySelector('.fk'); if (f) kwaak(f, t.dataset.kwaak || 'Kwaak!'); });


  /* ---------- Seizoenen en feestdagen: de kikker, de app en de site wisselen vanzelf mee ---------- */
  const HEAD = new Set('beanie bucket achterstevoren hoofdband ridderhelm eikel rietkroon vuurkroon ninjaband snapback gkoptel visserspet kapitein haarstrik sterrenband zonnebloem halo diamantkroon pet koks feest koptel gamerset blokhoed cowboy viking kroon tiara gewei oorwarmers muts narrenkap konijn kuiken oranjepruik zonnehoed herfstblad regenhoed pompoen heks vleermuis hoed ster bloem kerstmuts capuchon kerstster confettihoed mijter hartje regenboog bliksem lauwer gstrik'.split(' '));
  const easter = y => { const a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25), g2 = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g2 + 15) % 30, i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451), mo = Math.floor((h + l - 7 * m + 114) / 31), da = ((h + l - 7 * m + 114) % 31) + 1; return new Date(y, mo - 1, da); };
  const day = (y, m, d) => new Date(y, m - 1, d), addD = (dt, n) => new Date(dt.getFullYear(), dt.getMonth(), dt.getDate() + n);
  // volgorde = voorrang. deco: soort deeltjes, kl: kleuren
  const SEAS = [
    { id: 'nieuwjaar', naam: 'Oud en nieuw', head: 'feest', deco: 'confetti', kl: ['#FFC531', '#FF5A36', '#7EC8FF', '#fff', '#FF8AB8'], r: y => [day(y - 1, 12, 27), day(y, 1, 3)], r2: y => [day(y, 12, 27), day(y + 1, 1, 3)] },
    { id: 'driekoningen', naam: 'Driekoningen', head: 'kroon', deco: 'ster', kl: ['#FFC531', '#FFE08A'], r: y => [day(y, 1, 4), day(y, 1, 7)] },
    { id: 'valentijn', naam: 'Valentijn', head: 'hartje', deco: 'hart', kl: ['#FF5A8A', '#FF8AB8', '#fff'], r: y => [day(y, 2, 8), day(y, 2, 14)] },
    { id: 'carnaval', naam: 'Carnaval', head: 'narrenkap', deco: 'confetti', kl: ['#E53935', '#FFC531', '#2FC468', '#fff'], r: y => { const e = easter(y); return [addD(e, -52), addD(e, -46)]; } },
    { id: 'pasen', naam: 'Pasen', head: 'konijn', deco: 'ei', kl: ['#FFB3CF', '#7EC8FF', '#FFE08A', '#B9F0C8'], r: y => { const e = easter(y); return [addD(e, -9), addD(e, 1)]; } },
    { id: 'koningsdag', naam: 'Koningsdag', head: 'oranjepruik', deco: 'confetti', kl: ['#FF7A00', '#fff', '#FFB066'], r: y => [day(y, 4, 20), day(y, 4, 27)] },
    { id: 'halloween', naam: 'Halloween', head: 'pompoen', deco: 'stip', kl: ['#FF7A00', '#7B5CE0', '#3A2A5C'], r: y => [day(y, 10, 24), day(y, 11, 1)] },
    { id: 'sintmaarten', naam: 'Sint-Maarten', head: 'herfstblad', extra: 'lampion', deco: 'gloed', kl: ['#FFC531', '#FFE08A', '#FF9A3C'], r: y => [day(y, 11, 8), day(y, 11, 12)] },
    { id: 'sinterklaas', naam: 'Sinterklaas', head: 'mijter', deco: 'noot', kl: ['#B7793F', '#8A5A2B', '#E53935', '#fff'], r: y => [day(y, 11, 13), day(y, 12, 4)] },
    { id: 'kerst', naam: 'Kerst', head: 'kerstmuts', deco: 'sneeuw', kl: ['#fff', '#DDF3FF'], r: y => [day(y, 12, 5), day(y, 12, 26)] },
    { id: 'winter', naam: 'Winter', head: 'muts', deco: 'sneeuw', kl: ['#fff', '#DDF3FF'], r: y => [day(y, 1, 8), day(y, 3, 19)] },
    { id: 'lente', naam: 'Lente', head: 'bloem', deco: 'blad', kl: ['#FFB3CF', '#fff', '#FFD6E6'], r: y => [day(y, 3, 20), day(y, 6, 20)] },
    { id: 'zomer', naam: 'Zomer', head: 'zonnehoed', deco: 'bel', kl: ['rgba(255,255,255,.55)', 'rgba(255,230,140,.6)'], r: y => [day(y, 6, 21), day(y, 9, 21)] },
    { id: 'herfst', naam: 'Herfst', head: 'regenhoed', deco: 'blad', kl: ['#E8792B', '#C9601C', '#FFC531', '#B5472A'], r: y => [day(y, 9, 22), day(y, 11, 7)] }
  ];
  function seasonOn(dt) {
    const t = new Date(dt.getFullYear(), dt.getMonth(), dt.getDate()).getTime(), y = dt.getFullYear();
    for (const s of SEAS) for (const f of [s.r, s.r2].filter(Boolean)) for (const yy of [y - 1, y, y + 1]) { const [a, b] = f(yy); if (t >= a.getTime() && t <= b.getTime()) return s; }
    return null;
  }
  const qs = new URLSearchParams(location.search), force = qs.get('seizoen');
  W.TKSeason = {
    list: SEAS,
    now(dt) { if (force && !dt) return SEAS.find(s => s.id === force) || null; return seasonOn(dt || new Date()); },
    // sfeerlaag met vallende deeltjes in een kop of header
    decorate(el, o = {}) {
      const s = o.season || this.now(); if (!el || !s || reduce || el.querySelector(':scope > .tks-deco')) return;
      if (!document.getElementById('tks-css')) {
        const st = document.createElement('style'); st.id = 'tks-css';
        st.textContent = '.tks-deco{position:absolute;inset:0;overflow:hidden;pointer-events:none;z-index:2}.tks-deco i{position:absolute;top:-16px;display:block;will-change:transform;animation:tksfall linear infinite}.tks-deco i.up{top:auto;bottom:-16px;animation-name:tksrise}@keyframes tksfall{0%{transform:translate3d(0,-20px,0) rotate(0)}50%{transform:translate3d(var(--dx),50%,0) rotate(var(--rot))}100%{transform:translate3d(0,calc(var(--h) + 20px),0) rotate(calc(var(--rot) * 2))}}@keyframes tksrise{0%{transform:translate3d(0,0,0);opacity:0}15%{opacity:1}100%{transform:translate3d(var(--dx),calc(var(--h) * -1 - 20px),0);opacity:0}}@keyframes tkstw{50%{opacity:.25;transform:scale(.7)}}';
        document.head.appendChild(st);
      }
      if (getComputedStyle(el).position === 'static') el.style.position = 'relative';
      const L = document.createElement('div'); L.className = 'tks-deco'; L.setAttribute('aria-hidden', 'true'); el.insertBefore(L, el.firstChild);
      const h = el.offsetHeight || 360, n = Math.min(o.n || 22, Math.round((el.clientWidth || 360) / 22), (W.innerWidth < 500 || (navigator.hardwareConcurrency || 8) <= 4) ? 12 : 99), svg = {
        hart: c => `<svg width="14" height="13" viewBox="0 0 14 13"><path d="M7 12C-3 6 1-2 7 3c6-5 10 3 0 9z" fill="${c}"/></svg>`,
        ster: c => `<svg width="14" height="14" viewBox="0 0 14 14"><path d="M7 0l2 4.5 5 .6-3.7 3.4 1 4.9L7 10.8 2.7 13.4l1-4.9L0 5.1l5-.6z" fill="${c}"/></svg>`,
        blad: c => `<svg width="13" height="16" viewBox="0 0 13 16"><path d="M6.5 0C13 5 13 12 6.5 16 0 12 0 5 6.5 0z" fill="${c}"/></svg>`,
        ei: c => `<svg width="11" height="14" viewBox="0 0 11 14"><ellipse cx="5.5" cy="7.5" rx="5.2" ry="6.5" fill="${c}"/><path d="M1 8c2-1.5 7-1.5 9 0" stroke="#fff" stroke-width="1.4" fill="none"/></svg>`,
        noot: c => `<svg width="10" height="10" viewBox="0 0 10 10"><circle cx="5" cy="5" r="4.6" fill="${c}"/><circle cx="3.5" cy="3.6" r="1" fill="rgba(255,255,255,.35)"/></svg>`
      };
      for (let k = 0; k < n; k++) {
        const e = document.createElement('i'), c = s.kl[k % s.kl.length], d = 6 + Math.random() * 8, sz = s.deco === 'sneeuw' ? 2.5 + Math.random() * 3 : 4 + Math.random() * 5;
        e.style.left = (Math.random() * 100).toFixed(1) + '%'; e.style.setProperty('--dx', ((Math.random() - .5) * 60).toFixed(0) + 'px'); e.style.setProperty('--h', h + 'px'); e.style.setProperty('--rot', ((Math.random() - .5) * 360).toFixed(0) + 'deg');
        e.style.animationDuration = d.toFixed(1) + 's'; e.style.animationDelay = (-Math.random() * d).toFixed(1) + 's';
        const t = s.deco;
        if (svg[t]) e.innerHTML = svg[t](c);
        else if (t === 'confetti') { e.style.width = (5 + Math.random() * 4) + 'px'; e.style.height = (8 + Math.random() * 6) + 'px'; e.style.background = c; e.style.borderRadius = '1px'; }
        else if (t === 'bel') { e.className = 'up'; e.style.width = e.style.height = (6 + Math.random() * 10) + 'px'; e.style.border = '1.5px solid rgba(255,255,255,.55)'; e.style.background = 'rgba(255,255,255,.12)'; e.style.borderRadius = '50%'; }
        else if (t === 'gloed') { e.className = 'up'; e.style.width = e.style.height = (5 + Math.random() * 6) + 'px'; e.style.background = c; e.style.borderRadius = '50%'; e.style.boxShadow = '0 0 8px 2px ' + c; }
        else if (t === 'stip') { e.style.width = e.style.height = (3 + Math.random() * 4) + 'px'; e.style.background = c; e.style.borderRadius = '50%'; }
        else { e.style.width = e.style.height = sz + 'px'; e.style.background = c; e.style.borderRadius = '50%'; e.style.opacity = s.deco === 'sneeuw' ? .55 : .85; }
        L.appendChild(e);
      }
    }
  };

  // elke pagina met een kop of vijver krijgt de seizoenssfeer (sneeuw, confetti, bladeren)
  const auto = () => { if (W.TKSeason && W.TKSeason.now()) document.querySelectorAll('.hero, .pond, .phero').forEach(el => W.TKSeason.decorate(el)); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', auto); else auto();

  W.Kikker = { svg, blink, hop, wobble, kwaak, peek, duck, shade, show, tongue, sparkle, say };
})();
