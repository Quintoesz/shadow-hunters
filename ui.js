(function () {
  'use strict';
  const S = window.Spel, H = window.Held, $ = id => document.getElementById(id), SLEUTEL = 'schaduw-kuiten-v1';
  const nu = () => new Date(), vk = () => S.key(nu());
  const DAG = ['maandag', 'dinsdag', 'woensdag', 'donderdag', 'vrijdag', 'zaterdag', 'zondag'];
  const komma = n => String(n).replace('.', ',');
  const datum = k => S.parse(k).toLocaleDateString('nl-NL', { day: 'numeric', month: 'long' });
  let s, tab = 'quests', open = null, rij = [], meldT, dagNu, klokT = null, vers = false, wijzig = false, meting = null, geluid = null;

  function meld(t) { const m = $('melding'); m.textContent = t; m.classList.add('aan'); clearTimeout(meldT); meldT = setTimeout(() => m.classList.remove('aan'), 3200); }
  function laad() {
    let r = null; try { r = localStorage.getItem(SLEUTEL); } catch (e) { /* geen opslag */ }
    if (!r) { vers = true; return S.nieuw(nu()); }
    try { const j = JSON.parse(r); if (S.geldig(j)) return j; } catch (e) { /* onleesbaar */ }
    try { localStorage.setItem(SLEUTEL + '-kapot', r); } catch (e) { /* vol */ }
    setTimeout(() => meld('Je gegevens waren niet leesbaar. Zet een back-up terug bij Meer.'), 300);
    return S.nieuw(nu());
  }
  function bewaar() { try { localStorage.setItem(SLEUTEL, JSON.stringify(s)); } catch (e) { meld('Opslaan lukt niet. Maak een back-up bij Meer.'); } }
  function doe(ev) {
    (ev || []).forEach(e => { if (e.t === 'level') rij.push(Object.assign({ v: 'level' }, e)); else meld(e.t === 'dag' ? 'Alle quests van vandaag gehaald. ' + S.XP.dag + ' XP extra.' : 'Weekquest gehaald. ' + S.XP.week + ' XP extra.'); });
    bewaar(); if (!open) open = rij.shift() || null; teken();
  }
  function sluit() { stopKlok(); open = rij.shift() || null; teken(); }

  const knop = (a, t, v, c, x) => '<button class="' + (c || 'knop') + '" data-a="' + a + '"' + (v != null ? ' data-v="' + v + '"' : '') + (x || '') + '>' + t + '</button>';
  const vak = '<span class="vak"><svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="#fff" stroke-width="2.6"><path d="M2 8l4 4 8-9"/></svg></span>';
  const held = () => H.teken(s.held, S.rang(s.maxLevel));

  // Tekeningen: huid, kleding en decor hebben vaste kleuren, zodat elk lichaamsdeel herkenbaar blijft.
  const HUID = '#e0b092', DONKER = '#b98668', BROEK = '#3f66b8', SHIRT = '#7b8fc0';
  const lid = (d, k, b) => '<path d="' + d + '" fill="none" stroke="' + k + '" stroke-width="' + b + '" stroke-linecap="round" stroke-linejoin="round"/>';
  const vlak = (d, k) => '<path d="' + d + '" fill="' + k + '"/>';
  const pijl = (d, kop) => lid(d, '#9cc8ff', 5) + vlak(kop, '#9cc8ff');
  const tekst = (x, y, t, a) => '<text x="' + x + '" y="' + y + '" fill="#e6f0ff" font-size="15" font-family="Tekst,sans-serif"' + (a ? ' text-anchor="' + a + '"' : '') + '>' + t + '</text>';
  // Voet van opzij, tenen naar rechts, zool op y=0, enkel rond (20,-40).
  const VOET = 'M4 -46C6 -34 -2 -26 -3 -14C-4 -3 2 0 12 0C26 0 32 -7 46 -6C58 -5 66 0 80 0C94 1 102 -3 101 -9C100 -16 88 -18 78 -21C62 -27 48 -36 42 -48Z';
  const VOETOP = 'M4 -46C6 -34 -2 -26 -3 -14C-4 -3 2 0 12 0C26 0 32 -7 46 -6C56 -5 62 0 72 0C84 0 98 -14 102 -28C103 -36 94 -38 90 -32C86 -26 82 -23 76 -22C62 -27 48 -36 42 -48Z';
  const kader = (h, label, x) => '<svg class="tek" viewBox="0 0 320 ' + h + '" role="img" aria-label="' + label + '">' + x + '</svg>';
  const TEK = {
    zool: () => kader(236, 'Je zit op een stoel met je linkerenkel op je rechterknie',
      vlak('M92 150h140v12H92zM100 162h10v62h-10zM214 162h10v62h-10z', '#22335f') + lid('M20 226h280', '#5b7fc4', 4) +
      lid('M146 138L112 152L112 200', BROEK, 28) + vlak('M99 198h26v14c0 8-4 12-14 12s-14-4-14-12z', HUID) +
      vlak('M134 60q26-12 52 0l8 84h-66z', SHIRT) + vlak('M152 40h16v18q-8 8-16 0z', DONKER) + '<circle cx="160" cy="28" r="19" fill="' + HUID + '"/>' + vlak('M140 28c-2-34 42-34 40 0-6-14-30-16-40 0z', '#4a2f22') +
      lid('M176 142L232 148', BROEK, 28) + lid('M232 148L150 138', '#5b85dc', 24) + lid('M146 138L122 135', HUID, 17) + vlak('M130 126C116 124 100 118 90 112C80 108 74 118 80 126C90 138 106 146 128 145Z', HUID) +
      lid('M134 70L98 92', SHIRT, 15) + lid('M98 92L112 124', HUID, 11) +
      lid('M186 70L200 104', SHIRT, 15) + lid('M200 104L88 112', HUID, 11) + '<circle cx="86" cy="112" r="8" fill="' + DONKER + '"/>' +
      tekst(10, 84, 'hand pakt') + tekst(10, 102, 'je tenen') + tekst(236, 112, 'linkerenkel') + tekst(236, 130, 'op je knie')) +
      kader(226, 'Je voet van dichtbij: de hand trekt de tenen omhoog naar het scheenbeen en je voelt rek onder de voetboog',
        lid('M88 -6L88 70', BROEK, 58) + '<g transform="translate(52 176) scale(1.65)">' + vlak('M5 -70L41 -70L42 -44L4 -44Z', HUID) + vlak(VOETOP, HUID) + '</g>' + lid('M84 180Q124 160 164 180', '#ff8a5e', 7) +
        lid('M330 96L286 112', SHIRT, 30) + lid('M280 114L254 122', DONKER, 26) + ['M250 114L222 122', 'M252 124L218 136', 'M250 134L212 150'].map(d => lid(d, DONKER, 11)).join('') +
        pijl('M218 98Q200 60 158 58', 'M142 58l20-10v21z') + tekst(140, 30, 'trek naar je scheenbeen') + tekst(124, 208, 'hier voel je de rek', 'middle') + tekst(20, 160, 'hiel')),
    knie: () => kader(232, 'Je knie beweegt naar de muur terwijl je hiel op de grond blijft',
      vlak('M249 8h16v184h-16z', '#33508f') + vlak('M10 192h300v6H10z', '#5b7fc4') +
      '<g opacity=".38">' + lid('M150 150L152 76', HUID, 24) + lid('M152 74L86 44', BROEK, 34) + '</g>' +
      lid('M152 152L226 88', HUID, 24) + lid('M232 84L138 34', BROEK, 34) + '<g transform="translate(130 192)">' + vlak(VOET, HUID) + '</g>' +
      pijl('M170 104L196 100', 'M210 98l-18-6 3 18z') + lid('M233 208H248', '#9cc8ff', 4) + tekst(240, 226, 'meet dit in cm', 'middle') + tekst(20, 170, 'hiel blijft') + tekst(20, 188, 'op de grond')),
    trap: () => kader(236, 'Voorvoet op de traptrede met een handdoek onder de tenen. Links zakt de hiel, rechts duw je hem omhoog', [0, 160].map((x, i) =>
      '<g transform="translate(' + x + ' 0)">' + vlak('M80 154h70v52H80z', '#33508f') + '<circle cx="' + (i ? 130 : 121) + '" cy="145" r="9" fill="#e6f0ff"/><path d="M' + (i ? 130 : 121) + ' 145m-4 0a4 4 0 1 1 4 4" fill="none" stroke="#7b8fc0" stroke-width="2"/>' +
      (i ? lid('M81 84L81 16', HUID, 24) + vlak('M69 76L93 76C98 98 108 116 122 126C134 130 150 122 152 130C153 138 138 138 128 141C120 152 108 158 99 152C90 146 90 128 80 120C70 114 56 114 54 102C53 92 66 92 69 76Z', HUID) + '' : lid('M48 124L46 34', HUID, 24) + '<g transform="translate(100 154) rotate(-14) scale(.86) translate(-72 0)">' + vlak(VOETOP, HUID) + '</g>') +
      pijl(i ? 'M34 128V84' : 'M14 96V140', i ? 'M34 66l10 20H24z' : 'M14 158l10-20H4z') + '</g>').join('') + tekst(80, 226, 'zak langzaam', 'middle') + tekst(240, 226, 'duw omhoog', 'middle') + tekst(128, 100, 'handdoek', 'middle') + lid('M128 106L123 134', '#e6f0ff', 2))
  };
  function beeld(q) {
    if (q.t) return '<div style="display:grid;gap:8px">' + TEK[q.t]() + '</div>';
    if (q.f1) return '<div class="beelden een"><img src="foto/' + q.f1 + '.webp" alt="Houding"></div>';
    return q.f ? '<div class="beelden"><img src="foto/' + q.f + '-0.webp" alt="Beginhouding"><img src="foto/' + q.f + '-1.webp" alt="Eindhouding"></div>' : '';
  }
  const maat = q => q.s + ' x ' + q.r + ' ' + q.u;

  function kop() {
    const l = S.level(S.totaal(s)), n = S.reeks(s, vk()), r = S.RANG[S.rang(s.maxLevel)][0];
    return '<div class="win"><div class="rij"><div class="port">' + held() + '</div><div class="groei"><div class="rij tus"><h1>Level ' + l.level + '</h1><span class="xp">Rang ' + r + '</span></div><div class="balk" style="margin:8px 0 6px"><i style="width:' + 100 * l.in / l.nodig + '%"></i></div><div class="rij tus mut"><span>' + l.in + ' / ' + l.nodig + ' XP</span><span>Reeks: ' + n + (n === 1 ? ' dag' : ' dagen') + '</span></div></div></div></div>';
  }
  const PT = { gewoon: 'Gewone training vandaag.', licht: 'Lichte versie: minder sets en een stap makkelijker.', rust: 'Vandaag geen kracht, alleen rustig bewegen en rekken.' };
  function pijnVak() {
    const p = S.dag(s, vk()).pijn;
    if (p != null && !wijzig) return '<div class="win"><div class="rij tus"><div><h2 style="margin:0">Ochtendpijn ' + p + ' van 10</h2><p class="mut">' + PT[S.belast(p)] + '</p></div>' + knop('wijzig', 'Wijzig', null, 'link') + '</div>' + (p >= 6 ? '<p class="mut" style="margin-top:8px">Blijft het zo hoog? Overleg dan met je fysiotherapeut of huisarts.</p>' : '') + '</div>';
    return '<div class="win"><h2 id="pl">Pijn in je hiel of enkel bij je eerste stappen</h2><div class="pijn" role="group" aria-labelledby="pl">' + Array.from({ length: 11 }, (_, i) => '<button data-a="pijn" data-v="' + i + '" aria-pressed="' + (p === i) + '">' + i + '</button>').join('') + '</div><div class="rij tus mut" style="margin-top:6px"><span>geen pijn</span><span>ergste pijn</span></div></div>';
  }
  function adviesVak() {
    const a = S.advies(s, nu()); if (!a) return '';
    const n = s.niveau + (a === 'verder' ? 1 : -1);
    return '<div class="win"><h2>' + (a === 'verder' ? 'Klaar voor niveau ' + n + '?' : 'Een stapje terug?') + '</h2><p>' + (a === 'verder' ? 'Je deed vier krachtdagen en je pijn bleef laag. De volgende stap is: ' + S.NIVEAU[n - 1].n.toLowerCase() + '.' : 'Na je laatste twee krachtdagen was je ochtendpijn duidelijk hoger. Niveau ' + n + ' geeft je voet meer rust.') + '</p><div style="margin-top:12px">' + knop('niveau', 'Naar niveau ' + n, n) + '</div></div>';
  }
  function sQuests() {
    const k = vk(), L = S.lijst(s, k).map(id => S.quest(s, k, id)), kracht = S.krachtdag(s, k), w = S.week(s, k);
    return '<div class="kol top">' + kop() + pijnVak() + adviesVak() + '<div class="win"><div class="rij tus"><h2>Quests van vandaag</h2><span class="mut" style="margin-bottom:10px">' + (kracht ? 'Krachtdag' : 'Rustige dag') + '</span></div><div class="lijst">' +
      L.map(q => '<div class="quest"><button class="vink" data-a="tik" data-v="' + q.id + '" aria-pressed="' + q.done + '" aria-label="' + q.n + ' gedaan">' + vak + '</button><button class="info" data-a="quest" data-v="' + q.id + '"><span class="groei"><span class="b">' + q.n + '</span><br><span class="mut">' + (q.dicht ? 'Kies eerst je pijncijfer' : maat(q)) + '</span></span><span class="xp">' + S.XP.quest + ' XP</span><span class="pijl" aria-hidden="true">&rsaquo;</span></button></div>').join('') + '</div>' +
      (S.kanKracht(s, k) && w.kracht < 3 ? knop('extra', 'Vandaag toch kracht doen', null, 'tekst') : '') + '</div>' +
      '<div class="win"><h2>Weekquest</h2><div class="lijst"><div class="weekrij"><span class="groei">Krachtdagen</span><span class="pips" role="img" aria-label="' + w.kracht + ' van 3">' + [0, 1, 2].map(i => '<i' + (i < w.kracht ? ' class="a"' : '') + '></i>').join('') + '</span></div><div class="weekrij"><span class="groei">Enkel meten' + (w.test ? '<br><span class="mut">Links ' + komma(w.test.l) + ' cm, rechts ' + komma(w.test.r) + ' cm</span>' : '') + '</span>' + knop('meet', w.test ? 'Opnieuw' : 'Meet nu', null, 'link') + '</div></div></div></div>';
  }

  function lijn(P, max, label, eind) {
    const W = 340, y = v => 112 - v / max * 96, x = i => 26 + i * (W - 40) / Math.max(1, eind);
    return '<svg viewBox="0 0 ' + W + ' 124" width="100%" role="img" aria-label="' + label + '">' + [0, max / 2, max].map(v => '<path d="M26 ' + y(v) + 'H332" stroke="#1d3468"/><text x="0" y="' + (y(v) + 4) + '" fill="#9db4dc" font-size="12">' + v + '</text>').join('') +
      P.map(r => '<polyline points="' + r.p.map(q => x(q[0]) + ',' + y(q[1])).join(' ') + '" fill="none" stroke="' + r.k + '" stroke-width="2.5"' + (r.d ? ' stroke-dasharray="6 4"' : '') + '/>' + r.p.map(q => '<circle cx="' + x(q[0]) + '" cy="' + y(q[1]) + '" r="3" fill="' + r.k + '"/>').join('')).join('') + '</svg>';
  }
  function sVoortgang() {
    const t = vk(), P = []; for (let i = 0; i < 28; i++) { const d = s.days[S.plus(t, i - 27)]; if (d && d.pijn != null) P.push([i, d.pijn]); }
    const T = Object.keys(s.tests).sort().slice(-12).map(m => s.tests[m]), mx = Math.max(10, ...T.map(x => Math.ceil(Math.max(x.l, x.r) / 2) * 2)), m = S.maandag(t);
    return '<div class="kol top"><h1>Voortgang</h1><div class="win"><h2>Deze week</h2><div class="dagen">' + DAG.map((d, i) => { const k = S.plus(m, i), x = s.days[k] || { done: {} }, n = Object.keys(x.done).length; return '<div>' + d.slice(0, 2) + '<b class="' + (x.vol ? 'ok' : n ? 'rust' : '') + (k === t ? ' nu' : '') + '">' + (n || '') + '</b></div>'; }).join('') + '</div><p class="mut" style="margin-top:8px">Aantal gehaalde quests. Fel blauw is een volle dag.</p></div>' +
      '<div class="win"><h2>Pijn in de ochtend</h2>' + (P.length > 1 ? lijn([{ p: P, k: '#7db4ff' }], 10, 'Pijn in de laatste vier weken, laatste cijfer ' + P[P.length - 1][1], 27) + '<div class="rij tus mut"><span>4 weken geleden</span><span>vandaag</span></div>' : '<p class="mut">Vul je pijncijfer een paar dagen in, dan zie je hier het verloop.</p>') + '</div>' +
      '<div class="win"><h2>Beweeglijkheid van je enkel</h2>' + (T.length ? (T.length > 1 ? lijn([{ p: T.map((x, i) => [i, x.l]), k: '#7db4ff' }, { p: T.map((x, i) => [i, x.r]), k: '#f2c14e', d: 1 }], mx, 'Enkelmetingen links en rechts', T.length - 1) : '') + '<p><b style="color:#7db4ff">Links</b> ' + komma(T[T.length - 1].l) + ' cm, <b style="color:#f2c14e">rechts</b> ' + komma(T[T.length - 1].r) + ' cm</p>' + (T.length > 1 ? '<p class="mut">Eerste meting op ' + datum(T[0].d) + ': links ' + komma(T[0].l) + ' cm, rechts ' + komma(T[0].r) + ' cm.</p>' : '<p class="mut">Na de volgende meting zie je hier een lijn.</p>') : '<p class="mut">Meet elke week hoe ver je enkel buigt. Zo zie je of je kuiten soepeler worden.</p>') + '<div style="margin-top:12px">' + knop('meet', 'Meet je enkel', null, 'knop stil') + '</div></div>' +
      '<div class="win"><h2>Kracht: niveau ' + s.niveau + ' van ' + S.NIVEAU.length + '</h2><div class="trap" aria-hidden="true">' + S.NIVEAU.map((_, i) => '<i' + (i < s.niveau ? ' class="a"' : '') + '></i>').join('') + '</div><p style="margin-top:10px">' + S.NIVEAU[s.niveau - 1].n + '</p>' + knop('niveaus', 'Niveau bekijken of wijzigen', null, 'tekst') + '</div></div>';
  }
  function sJager() {
    const l = S.level(S.totaal(s)), r = S.rang(s.maxLevel), v = S.RANG[r + 1];
    const blok = k => { const o = H.K[k]; return '<div><p class="mut" style="margin-bottom:6px">' + o.n + '</p><div class="opties" role="group" aria-label="' + o.n + '">' + Object.keys(o.o).map(w => '<button data-a="held" data-v="' + k + '" data-d="' + w + '" aria-pressed="' + (s.held[k] === w) + '"' + (o.kleur ? ' class="kleur" style="background:' + w + '" aria-label="' + o.o[w] + '"' : '') + '>' + (o.kleur ? '' : o.o[w]) + '</button>').join('') + '</div></div>'; };
    return '<div class="held">' + held() + '<div class="naam"><h1>Rang ' + S.RANG[r][0] + '</h1><p class="mut">Level ' + l.level + (v ? ', rang ' + v[0] + ' vanaf level ' + v[1] : '') + '</p></div></div><div class="kol"><div class="win"><h2>Rangen</h2><div class="rang">' + S.RANG.map((x, i) => '<span' + (i <= r ? ' class="a"' : '') + '>' + x[0] + '</span>').join('') + '</div><p class="mut" style="margin-top:8px">' + (v ? 'Bij rang ' + v[0] + ' verdien je ' + H.GEAR[r + 1] + '.' : 'Je hebt de hoogste rang.') + '</p></div><div class="win"><h2>Jouw jager</h2><div class="kol" style="padding:0">' + ['haar', 'haarkleur', 'huid', 'outfit', 'aura'].map(blok).join('') + '</div></div></div>';
  }
  function sMeer() {
    return '<div class="kol top"><h1>Meer</h1><div class="win"><h2>Zo werkt het</h2><ul><li>Rek elke dag. Maandag, woensdag en vrijdag zijn krachtdagen.</li><li>Tussen twee krachtdagen zit altijd minstens een rustige dag.</li><li>Pijn 0 tot 3: gewone training. Pijn 4 of 5: lichte versie. Vanaf 6: geen kracht.</li><li>Na vier goede krachtdagen stelt de app een zwaarder niveau voor. Jij beslist.</li><li>Er is geen straf. Eén gemiste dag breekt je reeks niet.</li></ul></div>' +
      '<div class="win"><h2>Wanneer stoppen en overleggen</h2><p>Een beetje rek of een zeurend gevoel mag. Stop bij scherpe pijn.</p><ul style="margin-top:8px"><li>Bel dezelfde dag je huisarts bij een kuit die opeens dik, warm, rood of pijnlijk is. Ben je daarbij ook benauwd of heb je pijn op je borst, bel dan 112.</li><li>Overleg ook bij een knap in je kuit of hiel, als je na een val niet op je voet kunt staan, bij tintelingen of een doof gevoel, of bij pijn die je ’s nachts wakker houdt.</li></ul></div>' +
      '<div class="win"><h2>Back-up</h2><p class="mut" style="margin-bottom:12px">Alles staat alleen op deze telefoon. Verwijder je de app, dan is het weg. Bewaar daarom af en toe een back-up in Bestanden of iCloud.' + (s.kopie ? ' Laatste: ' + datum(s.kopie) + '.' : '') + '</p>' + knop('kopie', 'Back-up bewaren') + '<label class="knop stil kiesbestand" style="margin-top:10px">Back-up terugzetten<input type="file" id="bestand" accept=".json,application/json"></label></div>' +
      '<p class="mut">Foto’s: Free Exercise DB (publiek domein). De krachtniveaus 4 tot en met 6 volgen Rathleff e.a., 2015.</p></div>';
  }

  // Lagen
  function lQuest() {
    const q = S.quest(s, vk(), open.id);
    return '<div class="vel" role="dialog" aria-label="' + q.n + '"><div class="rij tus"><div><h1>' + q.n + '</h1><p class="xp" style="margin-top:4px">' + maat(q) + '</p></div></div>' + beeld(q) + (q.st ? '<ol>' + q.st.map(x => '<li>' + x + '</li>').join('') + '</ol>' : '') + '<p>' + q.i + '</p>' +
      (q.id === 'kracht' ? '<p class="mut">Niveau ' + q.niveau + ' van ' + S.NIVEAU.length + '. Tijdens de oefening mag de pijn hooguit 5 van 10 zijn, en de volgende ochtend weer gezakt.</p>' : '') +
      (q.dicht ? '<p class="b">Kies eerst je pijncijfer, dan past de app de oefening aan.</p>' : (q.timer && !q.done ? knop('timer', 'Start de timer', q.id) : '') + knop('tikDicht', q.done ? 'Terugdraaien' : 'Gedaan', q.id, q.timer || q.done ? 'knop stil' : 'knop')) + knop('dicht', 'Sluiten', null, 'tekst') + '</div>';
  }
  const lTimer = () => '<div class="vol"><div class="kol boven" style="justify-content:space-between"><div class="rij tus">' + knop('dicht', 'Stoppen', null, 'link') + '<span class="mut" id="over"></span></div><div style="display:grid;gap:18px"><p class="fase" id="fase"></p><div class="klok" id="klok"></div><div class="balk"><i id="vul" style="width:0;transition:none"></i></div></div>' + knop('pauze', 'Pauze', null, 'knop stil', ' id="pauze"') + '</div></div>';
  function stappen(id) {
    const [n, sec, w] = S.EX[id].timer, z = id === 'zool' ? ['Linkervoet', 'Rechtervoet'] : ['Linkerbeen', 'Rechterbeen'], L = [{ t: 'Ga klaarstaan', n: 5 }];
    if (id === 'zool') z.forEach((x, j) => { if (j) L.push({ t: 'Wissel van voet', n: 6 }); for (let i = 1; i <= n; i++) { L.push({ t: x + ', ' + i + ' van ' + n, n: sec, w: 1 }); if (i < n) L.push({ t: 'Even los', n: w }); } });
    else for (let i = 1; i <= n; i++) z.forEach((x, j) => { L.push({ t: x + ', ' + i + ' van ' + n, n: sec, w: 1 }); if (i < n || !j) L.push({ t: 'Wissel van been', n: w }); });
    return L;
  }
  function piep(hoog) {
    try { const o = geluid.createOscillator(), g = geluid.createGain(), t = geluid.currentTime; o.frequency.value = hoog ? 880 : 560; g.gain.setValueAtTime(.18, t); g.gain.exponentialRampToValueAtTime(.001, t + .25); o.connect(g).connect(geluid.destination); o.start(t); o.stop(t + .26); } catch (e) { /* geen geluid */ }
  }
  let wakker = null;
  function stopKlok() { clearInterval(klokT); klokT = null; if (wakker) { wakker.release().catch(() => {}); wakker = null; } }
  function startKlok(id) {
    const L = stappen(id), som = L.reduce((a, x) => a + x.n, 0); let begin = Date.now(), stil = 0, vorig = -1;
    try { geluid = geluid || new (window.AudioContext || window.webkitAudioContext)(); geluid.resume(); } catch (e) { /* geen geluid */ }
    if (navigator.wakeLock) navigator.wakeLock.request('screen').then(w => { if (klokT) wakker = w; else w.release(); }).catch(() => {});
    open = { v: 'timer', id, pauze: () => { if (stil) { begin += Date.now() - stil; stil = 0; } else stil = Date.now(); $('pauze').textContent = stil ? 'Verder' : 'Pauze'; } }; teken();
    const loop = () => {
      if (!$('klok')) return stopKlok(); if (stil) return;
      let t = (Date.now() - begin) / 1000, i = 0; const rest = som - t;
      while (i < L.length && t >= L[i].n) t -= L[i++].n;
      if (i >= L.length) { stopKlok(); piep(1); open = null; const k = vk(); if (!S.dag(s, k).done[id]) { meld(S.XP.quest + ' XP erbij.'); doe(S.tik(s, id, nu())); } else sluit(); return; }
      if (i !== vorig) { if (vorig >= 0) piep(L[i].w); vorig = i; $('fase').textContent = L[i].t; $('klok').style.opacity = L[i].w ? 1 : .55; }
      $('klok').textContent = Math.ceil(L[i].n - t); $('vul').style.width = 100 * t / L[i].n + '%';
      $('over').textContent = 'nog ' + Math.floor(rest / 60) + ':' + String(Math.floor(rest % 60)).padStart(2, '0');
    };
    klokT = setInterval(loop, 200); loop();
  }
  function lMeet() {
    const st = (k, n) => '<div><p class="b" style="margin-bottom:6px">' + n + '</p><div class="stap">' + knop('cm', '&minus;', k, 'plus', ' data-d="-0.5" aria-label="' + n + ' lager"') + '<b>' + komma(meting[k]) + ' cm</b>' + knop('cm', '+', k, 'plus', ' data-d="0.5" aria-label="' + n + ' hoger"') + '</div></div>';
    return '<div class="vel" role="dialog" aria-label="Enkel meten"><h1>Enkel meten</h1>' + beeld({ t: 'knie' }) + '<ol><li>Zet je blote voet recht voor een muur.</li><li>Raak met je knie de muur aan. Je hiel blijft op de grond.</li><li>Schuif je voet steeds iets naar achteren, tot het nog net lukt.</li><li>Meet van je grote teen tot de muur.</li></ol><p class="mut">Meet elke week op hetzelfde moment, bijvoorbeeld voor je training.</p>' + st('l', 'Links') + st('r', 'Rechts') + knop('meetKlaar', 'Bewaren') + knop('dicht', 'Annuleren', null, 'tekst') + '</div>';
  }
  const lNiveaus = () => '<div class="vel" role="dialog" aria-label="Krachtniveaus"><h1>Krachtniveaus</h1><p class="mut">Kies met je fysiotherapeut waar je begint. Een hoger niveau kiezen levert geen extra XP op.</p><div class="lijst">' + S.NIVEAU.map((n, i) => '<button class="weekrij" data-a="niveau" data-v="' + (i + 1) + '" aria-pressed="' + (s.niveau === i + 1) + '">' + vak + '<span class="groei"><span class="b">' + (i + 1) + '. ' + n.n + '</span><br><span class="mut">' + n.s + ' x ' + n.r + ' ' + n.u + '</span></span></button>').join('') + '</div>' + knop('dicht', 'Sluiten', null, 'tekst') + '</div>';
  const lLevel = () => '<div class="vol"><div class="held">' + held() + '</div><div class="kol"><h1>' + (open.rang != null ? 'Rang ' + S.RANG[open.rang][0] + ' bereikt' : 'Level ' + open.n) + '</h1><p>' + (open.rang != null ? 'Level ' + open.n + '. Je jager draagt nu ' + H.GEAR[open.rang] + '.' : 'Je jager wordt sterker, en je kuiten ook.') + '</p>' + knop('dicht', 'Verder') + '</div></div>';
  const lWelkom = () => '<div class="vol"><div class="held">' + held() + '</div><div class="kol"><h1>Welkom, jager</h1><p>Elke dag een paar korte quests om je kuiten soepeler en sterker te maken. Je begint rustig, en je ochtendpijn bepaalt het tempo.</p><p class="mut">De oefeningen vervangen geen onderzoek. Laat je klachten beoordelen en begin op het niveau dat je fysiotherapeut goedkeurt.</p>' + knop('begin', 'Beginnen') + '</div></div>';
  const lInstal = () => '<div class="vol"><div class="held">' + held() + '</div><div class="kol"><h1>Zet de app op je beginscherm</h1><p>Zo opent hij als een gewone app en blijven je gegevens beter bewaard.</p><ol><li>' + (/CriOS/.test(navigator.userAgent) ? 'Tik in Chrome op de deelknop rechts in de adresbalk.' : 'Tik op de deelknop, het vierkant met de pijl omhoog. Zie je die niet, tik dan eerst op de drie puntjes.') + '</li><li>Kies "Zet op beginscherm".</li><li>Open Schaduw Hunter daarna vanaf je beginscherm.</li></ol>' + knop('begin', 'Eerst even kijken', null, 'knop stil') + '<p class="mut">Wat je hier invult, gaat niet mee naar de app op je beginscherm.</p></div></div>';
  const lZeker = () => '<div class="vel" role="dialog" aria-label="Back-up terugzetten"><h2>Back-up terugzetten?</h2><p>Dit vervangt wat er nu in de app staat. De back-up heeft level ' + open.j.maxLevel + '.</p>' + knop('zet', 'Terugzetten') + knop('dicht', 'Annuleren', null, 'knop stil') + '</div>';
  const LAGEN = { quest: lQuest, timer: lTimer, meet: lMeet, niveaus: lNiveaus, level: lLevel, welkom: lWelkom, instal: lInstal, zeker: lZeker };
  const TABS = [['quests', 'Quests', 'M5 4h14v16H5zM9 9h6M9 13h6'], ['voortgang', 'Voortgang', 'M4 20V10M10 20V4M16 20v-7M21 20H3'], ['jager', 'Jager', 'M12 3c5 1 7 5 7 10v7H5v-7c0-5 2-9 7-10zM9 13h1M14 13h1'], ['meer', 'Meer', 'M4 7h16M4 12h16M4 17h16']];
  let vorig = '';
  function teken() {
    const m = $('scherm'), y = m.scrollTop, zelfde = m.dataset.t === tab;
    m.innerHTML = { quests: sQuests, voortgang: sVoortgang, jager: sJager, meer: sMeer }[tab](); m.dataset.t = tab; m.scrollTop = zelfde ? y : 0;
    $('tabs').innerHTML = TABS.map(t => '<button data-a="tab" data-v="' + t[0] + '"' + (tab === t[0] ? ' aria-current="page"' : '') + '><svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + t[2] + '"/></svg>' + t[1] + '</button>').join('');
    const l = $('laag'), o = l.firstElementChild, ly = o ? o.scrollTop : 0, soort = open ? open.v + (open.id || open.n || '') : '';
    l.hidden = !open; l.innerHTML = open ? LAGEN[open.v]() : ''; m.inert = $('tabs').inert = !!open;
    if (open && soort === vorig) l.firstElementChild.scrollTop = ly; else if (open) { const h = l.querySelector('h1,h2'); if (h) { h.tabIndex = -1; h.style.outline = 'none'; h.focus({ preventScroll: true }); } }
    vorig = soort;
  }
  async function kopie() {
    const oud = s.kopie; s.kopie = vk(); const naam = 'schaduw-hunter-' + s.kopie + '.json', f = new File([JSON.stringify(s)], naam, { type: 'application/json' });
    try {
      if (navigator.canShare && navigator.canShare({ files: [f] })) await navigator.share({ files: [f] });
      else { const a = document.createElement('a'); a.href = URL.createObjectURL(f); a.download = naam; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); }
      bewaar(); teken(); meld('Back-up gemaakt.');
    } catch (e) { s.kopie = oud; if (e.name !== 'AbortError') meld('Back-up maken lukte niet. Probeer het opnieuw.'); }
  }
  function tik(id) { if (S.quest(s, vk(), id).dicht) return meld('Kies eerst je pijncijfer.'); const was = S.dag(s, vk()).done[id]; if (!was) meld(S.XP.quest + ' XP erbij.'); doe(S.tik(s, id, nu())); }
  const ACT = {
    tab: v => { tab = v; teken(); }, dicht: sluit, tik,
    tikDicht: v => { open = null; tik(v); },
    quest: v => { open = { v: 'quest', id: v }; teken(); },
    pijn: v => { wijzig = false; doe(S.check(s, +v, nu())); }, wijzig: () => { wijzig = true; teken(); },
    extra: () => doe(S.extra(s, nu())),
    timer: startKlok, pauze: () => open.pauze(),
    meet: () => { const T = Object.keys(s.tests).sort(), x = s.tests[T[T.length - 1]]; meting = x ? { l: x.l, r: x.r } : { l: 5, r: 5 }; open = { v: 'meet' }; teken(); },
    cm: (v, d) => { meting[v] = Math.min(30, Math.max(0, meting[v] + +d)); teken(); },
    meetKlaar: () => { open = null; const n = !S.week(s, vk()).test; doe(S.meet(s, meting.l, meting.r, nu())); if (n && !S.week(s, vk()).klaar) meld('Meting bewaard. ' + S.XP.test + ' XP erbij.'); },
    niveaus: () => { open = { v: 'niveaus' }; teken(); },
    niveau: v => { S.zetNiveau(s, +v, nu()); open = null; meld('Je staat nu op niveau ' + s.niveau + '.'); doe(); },
    held: (v, d) => { s.held[v] = d; doe(); },
    begin: () => { vers = false; open = null; doe(); },
    kopie, zet: () => { s = open.j; s.held = H.geldig(s.held); open = null; rij = []; bewaar(); teken(); meld('Je back-up staat erin.'); }
  };
  document.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (b && ACT[b.dataset.a]) ACT[b.dataset.a](b.dataset.v, b.dataset.d); else if (e.target.id === 'laag' && open && ['quest', 'niveaus', 'meet'].includes(open.v)) sluit(); });
  document.addEventListener('change', async e => {
    if (e.target.id !== 'bestand' || !e.target.files[0]) return;
    let j = null; try { j = e.target.files[0].size < 5e6 ? JSON.parse(await e.target.files[0].text()) : null; } catch (x) { /* geen JSON */ }
    if (!S.geldig(j)) { e.target.value = ''; return meld('Dit is geen back-up van deze app.'); }
    open = { v: 'zeker', j }; teken();
  });
  // Een nieuwe dag begint als de app na middernacht weer in beeld komt.
  document.addEventListener('visibilitychange', () => { if (!document.hidden && vk() !== dagNu) { dagNu = vk(); wijzig = false; if (!vers && !klokT) teken(); } });

  s = laad(); s.held = H.geldig(s.held); dagNu = vk();
  if (vers) open = { v: /iPhone|iPad/.test(navigator.userAgent) && !navigator.standalone && !window.VOORBEELD ? 'instal' : 'welkom' };
  teken();
  if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
  if (!window.VOORBEELD && 'serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) navigator.serviceWorker.register('sw.js').catch(() => {});
})();
