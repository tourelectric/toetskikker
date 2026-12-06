/* Verkeersexamen groep 7: borden en regels, 10 vragen per ronde met uitleg. */
(function () {
  const SIGN = {
    stop: '<svg viewBox="0 0 100 100"><path d="M30 4h40l26 26v40L70 96H30L4 70V30z" fill="#fff"/><path d="M31.5 8h37L92 31.5v37L68.5 92h-37L8 68.5v-37z" fill="#D7261E"/><text x="50" y="60" text-anchor="middle" font-family="Arial,sans-serif" font-weight="800" font-size="27" fill="#fff">STOP</text></svg>',
    voorrangverlenen: '<svg viewBox="0 0 100 100"><path d="M6 12h88L50 92z" fill="#D7261E"/><path d="M22 21h56L50 72z" fill="#fff"/></svg>',
    voorrangsweg: '<svg viewBox="0 0 100 100"><path d="M50 3l47 47-47 47L3 50z" fill="#fff" stroke="#222" stroke-width="2"/><path d="M50 18l32 32-32 32-32-32z" fill="#F5B800"/></svg>',
    gesloten: '<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="46" fill="#D7261E"/><circle cx="50" cy="50" r="34" fill="#fff"/></svg>',
    inrijden: '<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="46" fill="#D7261E"/><rect x="18" y="42" width="64" height="16" fill="#fff"/></svg>',
    fietspad: '<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="46" fill="#1B5FB4"/><g fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><circle cx="30" cy="60" r="12"/><circle cx="70" cy="60" r="12"/><path d="M30 60l12-20h18l10 20M42 40l8 20M56 34h8"/></g></svg>',
    geenfiets: '<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="46" fill="#D7261E"/><circle cx="50" cy="50" r="35" fill="#fff"/><g fill="none" stroke="#111" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><circle cx="32" cy="60" r="11"/><circle cx="68" cy="60" r="11"/><path d="M32 60l11-18h16l9 18M43 42l7 18M55 36h8"/></g></svg>',
    woonerf: '<svg viewBox="0 0 100 100"><rect x="4" y="14" width="92" height="72" rx="6" fill="#1B5FB4"/><path d="M14 66l18-22 18 22z" fill="#fff"/><rect x="58" y="44" width="10" height="22" fill="#fff"/><circle cx="76" cy="52" r="5" fill="#fff"/><path d="M76 58v12M70 64h12" stroke="#fff" stroke-width="4" stroke-linecap="round"/><rect x="10" y="70" width="80" height="6" fill="#fff"/></svg>',
    haaien: '<svg viewBox="0 0 100 100"><rect width="100" height="100" rx="10" fill="#4A4F55"/><g fill="#fff"><path d="M6 40h14l-7 22zM28 40h14l-7 22zM50 40h14l-7 22zM72 40h14l-7 22z"/></g></svg>',
    gevaar: '<svg viewBox="0 0 100 100"><path d="M50 6l46 84H4z" fill="#D7261E"/><path d="M50 24l31 56H19z" fill="#fff"/><path d="M50 40v20" stroke="#111" stroke-width="8" stroke-linecap="round"/><circle cx="50" cy="70" r="4.5" fill="#111"/></svg>',
    oranje: '<svg viewBox="0 0 100 100"><rect x="30" y="4" width="40" height="92" rx="12" fill="#222"/><circle cx="50" cy="24" r="12" fill="#3a3a3a"/><circle cx="50" cy="50" r="12" fill="#FFA000"/><circle cx="50" cy="50" r="17" fill="#FFA000" opacity=".3"/><circle cx="50" cy="76" r="12" fill="#3a3a3a"/></svg>'
  };
  const Q = [
    ['stop', 'Wat betekent dit bord?', ['Helemaal stoppen en voorrang verlenen', 'Even afremmen en doorrijden', 'Hier mag je parkeren'], 'Bij een stopbord stop je altijd helemaal, ook als er niemand aankomt. Daarna laat je het verkeer op de andere weg voorgaan.'],
    ['voorrangverlenen', 'Wat betekent dit bord?', ['Je moet voorrang verlenen', 'Je hebt voorrang', 'Doodlopende weg'], 'Een driehoek met de punt naar beneden betekent: verkeer op de weg die je oversteekt gaat voor.'],
    ['voorrangsweg', 'Wat betekent dit bord?', ['Je rijdt op een voorrangsweg', 'Je moet voorrang verlenen', 'Let op, werk in uitvoering'], 'Het gele ruitbord betekent dat jij op een voorrangsweg rijdt. Verkeer van de zijwegen moet jou laten voorgaan.'],
    ['gesloten', 'Wat betekent dit bord?', ['Hier mag geen enkel voertuig rijden, ook geen fiets', 'Hier mag je alleen fietsen', 'Hier is een rotonde'], 'Een rond bord met een rode rand en een leeg wit vlak betekent: gesloten voor alle voertuigen, in beide richtingen.'],
    ['inrijden', 'Wat betekent dit bord?', ['Je mag deze straat niet inrijden', 'Je moet hier stoppen voor een slagboom', 'Einde van de voorrangsweg'], 'Dit bord staat aan het begin van een eenrichtingsweg. Van deze kant mag je er niet in.'],
    ['fietspad', 'Wat betekent dit bord?', ['Verplicht fietspad', 'Fietsen verboden', 'Fietsenstalling'], 'Een blauw rond bord is een gebod. Met de fiets moet je dit fietspad gebruiken.'],
    ['geenfiets', 'Wat betekent dit bord?', ['Je mag hier niet fietsen', 'Hier is een fietspad', 'Let op, overstekende fietsers'], 'Een rond bord met een rode rand is een verbod. Hier is fietsen niet toegestaan.'],
    ['woonerf', 'Je fietst langs dit bord. Wat geldt hier?', ['Langzaam rijden, kinderen mogen op straat spelen', 'Je mag hier 50 km per uur', 'Hier mag alleen de bus rijden'], 'In een woonerf rijdt iedereen stapvoets. Voetgangers mogen de hele straat gebruiken en kinderen mogen er spelen.'],
    ['haaien', 'Je ziet deze witte driehoeken op de weg. Wat betekenen ze?', ['Je moet voorrang verlenen', 'Hier mag je inhalen', 'Hier begint een fietspad'], 'Haaientanden betekenen hetzelfde als het driehoekige bord: je laat het verkeer op de andere weg voorgaan.'],
    ['gevaar', 'Wat vertelt een driehoekig bord met een rode rand en de punt naar boven?', ['Pas op, er komt een gevaarlijke plek', 'Je moet hier stoppen', 'Hier mag je niet fietsen'], 'Driehoekige borden met de punt naar boven zijn waarschuwingsborden. Ze vertellen dat er iets aankomt waar je goed moet opletten.'],
    ['oranje', 'Het verkeerslicht knippert oranje. Wat doe je?', ['Extra goed opletten en de gewone voorrangsregels volgen', 'Doorrijden, jij hebt altijd voorrang', 'Wachten tot het licht groen wordt'], 'Een knipperend oranje licht betekent dat het verkeerslicht uit staat. Let goed op en volg de borden en voorrangsregels.'],
    ['', 'Je komt bij een kruising zonder borden, haaientanden of verkeerslichten. Wie gaat eerst?', ['Het verkeer van rechts', 'Het verkeer van links', 'Wie het hardst rijdt'], 'Op een gelijkwaardige kruising gaat verkeer van rechts voor. Dat geldt ook voor fietsers.'],
    ['', 'Een tram en jij op de fiets komen tegelijk bij een kruising zonder borden. Wie gaat eerst?', ['De tram', 'Jij, want je komt van rechts', 'Wie het eerst belt'], 'Op een kruising zonder borden gaat de tram altijd voor, ook als hij van links komt.'],
    ['', 'Je fietst in het donker. Welke lampen moet je fiets hebben?', ['Wit of geel licht voor en rood licht achter', 'Rood licht voor en wit licht achter', 'Alleen een lamp achter'], 'Voor een witte of gele lamp, achter een rode. Ze mogen niet knipperen.'],
    ['', 'Je wilt op de fiets linksaf. Hoe laat je dat zien?', ['Je steekt op tijd je linkerarm uit', 'Je steekt je rechterarm uit', 'Je belt twee keer'], 'Richting aangeven doe je met je arm. Linksaf is je linkerarm, rechtsaf je rechterarm.'],
    ['', 'Een voetganger staat bij een zebrapad en wil oversteken. Wat doe je op de fiets?', ['Stoppen en de voetganger laten oversteken', 'Doorrijden, fietsers gaan voor', 'Bellen zodat hij wacht'], 'Bij een zebrapad hebben voetgangers voorrang. Je laat ze oversteken.'],
    ['', 'Mag je tijdens het fietsen je telefoon in je hand houden?', ['Nee, dat is verboden', 'Ja, als je niet belt', 'Ja, op een fietspad'], 'Een telefoon vasthouden op de fiets is verboden. Je krijgt er een boete voor.'],
    ['', 'Je fietst op een weg zonder fietspad. Waar fiets je?', ['Zo ver mogelijk rechts', 'In het midden van de weg', 'Op de stoep'], 'Op de rijbaan houd je zoveel mogelijk rechts, zodat ander verkeer je veilig kan passeren.'],
    ['', 'Mag je met z\'n tweeën naast elkaar fietsen?', ['Ja, als je ander verkeer niet hindert', 'Nee, dat mag nooit', 'Alleen als het licht is'], 'Naast elkaar fietsen mag, maar ga achter elkaar als je anderen ophoudt of als het druk is.'],
    ['', 'Je fietst een uitrit uit, bijvoorbeeld van een parkeerplaats. Wie gaat er voor?', ['Al het verkeer op de weg', 'Jij, want je komt van rechts', 'Alleen auto\'s'], 'Wie een uitrit uit rijdt, laat al het verkeer op de weg voorgaan. Ook voetgangers.'],
    ['', 'Wat is de dode hoek van een vrachtwagen?', ['Een plek naast de vrachtwagen waar de chauffeur jou niet ziet', 'Een bocht waar vrachtwagens niet mogen komen', 'De achterklep van de vrachtwagen'], 'Rechts naast en vlak voor een vrachtwagen ziet de chauffeur je vaak niet. Blijf daar weg en wacht liever achter de vrachtwagen.'],
    ['', 'Een agent geeft een teken dat je moet stoppen, maar het verkeerslicht is groen. Wat doe je?', ['Stoppen, want de agent gaat voor', 'Doorrijden, want het licht is groen', 'Toeteren'], 'Tekens van een verkeersregelaar of agent gaan voor op verkeerslichten en borden.'],
    ['', 'Wat betekent een rond blauw bord meestal?', ['Iets moet: een gebod', 'Iets mag niet: een verbod', 'Er komt gevaar aan'], 'Ronde blauwe borden zijn geboden, ronde borden met een rode rand zijn verboden.'],
    ['', 'Je gaat op de fiets rechtsaf een zijstraat in. Op de stoep wil een voetganger die straat oversteken. Wie gaat voor?', ['De voetganger', 'Jij, want je slaat af', 'Wie het eerst is'], 'Als je afslaat, laat je voetgangers die de weg oversteken waar jij in gaat voorgaan.']
  ];

  const D = document, T = () => window.TKG, G = () => window.gsap;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const css = `.vk .vsign{width:min(42vw,170px);height:min(42vw,170px);margin:0 auto 12px;filter:drop-shadow(0 6px 10px rgba(0,0,0,.25))}
.vk .vq{font:800 clamp(20px,5vw,26px)/1.2 "Baloo 2";text-align:center;max-width:520px;margin:0 auto 16px}
.vk .vopts{display:grid;gap:10px;width:100%;max-width:520px}
.vk .vopts button{font:700 17px/1.3 Nunito;text-align:left;padding:14px 16px;border-radius:16px;border:0;background:#fff;color:#0E2A33;cursor:pointer;box-shadow:0 4px 0 rgba(0,0,0,.2)}
.vk .vopts button.ok{background:#2FC468;color:#fff}.vk .vopts button.no{background:#FF5A36;color:#fff}
.vk .vexp{background:rgba(255,255,255,.12);border-radius:16px;padding:12px 14px;margin-top:12px;max-width:520px;font-weight:600;line-height:1.4}
.vk .vbar{display:flex;gap:4px;width:100%;max-width:520px;margin-bottom:16px}.vk .vbar i{flex:1;height:8px;border-radius:9px;background:rgba(255,255,255,.18)}.vk .vbar i.g{background:#2FC468}.vk .vbar i.r{background:#FF5A36}`;
  const st = D.createElement('style'); st.textContent = css; D.head.appendChild(st);

  function open() {
    const gm = D.querySelector('.gm'), body = gm.querySelector('#gBody'), title = gm.querySelector('#gTitle'), stat = gm.querySelector('#gStat');
    gm.classList.add('on'); title.textContent = 'Verkeersexamen'; stat.innerHTML = '';
    const set = Q.map((q, i) => i).sort(() => Math.random() - .5).slice(0, 10); let k = 0, good = 0; const res = [];
    const show = () => {
      if (!gm.classList.contains('on')) return;
      if (k >= set.length) return done();
      const [sg, vraag, opts, uitleg] = Q[set[k]];
      const order = opts.map((o, i) => i).sort(() => Math.random() - .5);
      body.innerHTML = `<div class="vk" style="width:100%;display:flex;flex-direction:column;align-items:center;overflow:auto">
        <div class="vbar">${set.map((_, i) => `<i class="${res[i] === 1 ? 'g' : res[i] === 0 ? 'r' : ''}"></i>`).join('')}</div>
        ${sg ? `<div class="vsign">${SIGN[sg]}</div>` : ''}<div class="vq">${vraag}</div>
        <div class="vopts">${order.map(i => `<button data-i="${i}">${opts[i]}</button>`).join('')}</div><div id="vx"></div></div>`;
      G() && !reduce && G().from(body.querySelectorAll('.vsign,.vq,.vopts button'), { y: 16, opacity: 0, duration: .3, stagger: .05 });
      body.querySelector('.vopts').onclick = e => {
        const b = e.target.closest('button'); if (!b || body.querySelector('.vopts').dataset.done) return;
        body.querySelector('.vopts').dataset.done = 1; const ok = b.dataset.i === '0';
        res[k] = ok ? 1 : 0; if (ok) { good++; T().SFX.goed(); } else T().SFX.fout();
        b.classList.add(ok ? 'ok' : 'no'); if (!ok) body.querySelector('.vopts [data-i="0"]').classList.add('ok');
        body.querySelector('#vx').innerHTML = `<div class="vexp">${uitleg}</div><p style="text-align:center;margin-top:14px"><button class="gbtn" id="vn">${k === set.length - 1 ? 'Uitslag' : 'Volgende'}</button></p>`;
        body.querySelector('#vn').onclick = () => { k++; show(); };
      };
    };
    const done = () => {
      const p = T().P(); let nw = false; if (p) { p.games = p.games || {}; nw = good > (p.games.verkeer || 0); if (nw) p.games.verkeer = good; T().save(); }
      body.innerHTML = `<div class="gend">${T().frog(p ? p.c : '#17964A', 120, good >= 7 ? 'blij' : 'oei', p ? p.outfit || '' : '')}<h3>${good >= 9 ? 'Geslaagd met vlag en wimpel!' : good >= 7 ? 'Geslaagd!' : 'Nog even oefenen'}</h3><p>${good} van de 10 goed.${nw && good >= 5 ? ' Nieuw record!' : ''}</p><button class="gbtn" id="vA">Nieuwe ronde</button><button class="gbtn alt" id="vC">Sluiten</button></div>`;
      good >= 7 ? T().SFX.level() : T().SFX.goed();
      body.querySelector('#vA').onclick = open; body.querySelector('#vC').onclick = () => gm.classList.remove('on');
    };
    show();
  }
  window.TKVerkeer = { open, count: Q.length };
})();
