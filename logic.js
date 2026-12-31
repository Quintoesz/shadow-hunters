// Spelregels zonder schermcode. Er is geen straf: XP en rang gaan nooit verloren door een gemiste dag.
(function (root) {
  'use strict';
  const pad = n => String(n).padStart(2, '0');
  const key = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  const parse = k => { const p = k.split('-').map(Number); return new Date(p[0], p[1] - 1, p[2], 12); };
  const plus = (k, n) => { const d = parse(k); d.setDate(d.getDate() + n); return key(d); };
  const wd = k => (parse(k).getDay() + 6) % 7;
  const maandag = k => plus(k, -wd(k));
  const XP = { check: 5, quest: 20, dag: 40, test: 40, week: 100 };
  const RANG = [['E', 1], ['D', 4], ['C', 8], ['B', 13], ['A', 19], ['S', 26]];
  const TEMPO = 'Drie tellen omhoog, twee tellen vasthouden, drie tellen omlaag.';

  // Zes kracht-niveaus. 4 tot en met 6 volgen de opbouw uit Rathleff e.a. 2015; 1 tot en met 3 bereiden daarop voor.
  const NIVEAU = [
    { n: 'Kuitheffing op twee benen', s: 3, r: 12, u: 'keer', f: '772', i: 'Sta op de vloer en houd een muur of stoel vast. Duw je op je voorvoeten omhoog. ' + TEMPO + ' De foto toont het op een plankje met halters, die heb je niet nodig.' },
    { n: 'Twee op, één neer', s: 3, r: 8, u: 'per been', f: '772', i: 'Sta op de vloer. Ga met twee benen omhoog, til één voet op en zak in drie tellen op je andere been.' },
    { n: 'Kuitheffing op één been', s: 3, r: 10, u: 'per been', i: 'Sta op de vloer op één been en houd een muur vast. ' + TEMPO },
    { n: 'Kuitheffing met handdoek', s: 3, r: 12, u: 'per been', t: 'trap', i: 'Sta op één been op een traptrede, met een opgerolde handdoek onder je tenen. Houd de leuning vast. ' + TEMPO + ' Kies de zwaarte zo dat 12 keer net lukt.' },
    { n: 'Handdoek met rugzak', s: 4, r: 10, u: 'per been', t: 'trap', i: 'Zelfde oefening op de trap, nu met een gevulde rugzak. Houd de leuning vast. ' + TEMPO + ' Kies het gewicht zo dat 10 keer net lukt.' },
    { n: 'Handdoek met zware rugzak', s: 5, r: 8, u: 'per been', t: 'trap', i: 'Zelfde oefening op de trap, met meer gewicht in je rugzak. Houd de leuning vast. ' + TEMPO + ' Kies het gewicht zo dat 8 keer net lukt.' }
  ];
  const EX = {
    zool:    { n: 'Voetzool rekken', s: 5, r: 20, u: 'seconden per voet', t: 'zool', timer: [5, 20, 3], st: ['Ga met blote voeten op een stoel of op de rand van je bed zitten.', 'Leg je linkerenkel op je rechterknie.', 'Pak met je linkerhand je tenen vast, ook je grote teen.', 'Trek je tenen rustig omhoog, richting je scheenbeen, tot je rek voelt onder je voet.', 'Houd 20 seconden vast en laat los. Doe dit 5 keer.', 'Wissel daarna van voet: rechterenkel op je linkerknie, trekken met je rechterhand.'], i: 'Goed gevoeld? Onder je voet loopt dan een strakke streng. Die voel je met de duim van je andere hand. Doe deze oefening liefst voor je eerste stap uit bed.' },
    recht:   { n: 'Kuit rekken, knie gestrekt', s: 3, r: 30, u: 'seconden per been', f1: '143-0', timer: [3, 30, 5], i: 'Zet je handen tegen de muur en één been naar achteren. Houd die knie gestrekt en de hiel op de grond. Leun naar voren tot je rek voelt in je kuit.' },
    krom:    { n: 'Kuit rekken, knie gebogen', s: 3, r: 30, u: 'seconden per been', f1: '801-0', timer: [3, 30, 5], i: 'Zet één voet iets naar achteren en houd die hiel op de grond. Buig beide knieën tot je rek voelt, lager in je kuit.' },
    zit:     { n: 'Zittende kuitheffing', s: 3, r: 15, u: 'keer', f: '246', i: 'Zit op een stoel met een gevulde rugzak op je knieën. Duw beide hielen omhoog en laat ze langzaam zakken. De foto toont het met één been en een halter.' },
    knie:    { n: 'Knie naar de muur', s: 2, r: 10, u: 'per been', t: 'knie', st: ['Ga voor een muur staan en houd je met je handen vast.', 'Zet één voet recht voor de muur, met een paar centimeter ruimte. Je andere voet staat naar achteren.', 'Buig je voorste knie rustig naar de muur. Je hiel blijft op de grond.', 'Kom terug en herhaal dit 10 keer. Wissel dan van been.'], i: 'Raak je de muur makkelijk? Zet je voet dan iets verder naar achteren. Voelt het knellend aan de voorkant van je enkel? Ga dan minder ver.' },
    balans:  { n: 'Balans op één been', s: 3, r: 30, u: 'seconden per been', timer: [3, 30, 5], i: 'Sta op blote voeten op één been, met je knie licht gebogen. Maak je voetboog iets hoger zonder je tenen te krommen. Blijf in de buurt van een muur.' },
    cirkels: { n: 'Rustige enkelcirkels', s: 2, r: 10, u: 'per kant', f: '20', i: 'Vandaag geen kracht. Zit of sta ontspannen, til één voet op en draai kleine, rustige cirkels.' }
  };

  function nieuw(now) { return { v: 1, start: key(now), niveau: 1, sinds: key(now), days: {}, tests: {}, maxLevel: 1, held: { haar: 'lang', haarkleur: '#4a2f22', baard: 'geen', huid: '#dba888', bouw: 'slank', outfit: 'hoodie', aura: '#5b9dff' } }; }
  const dag = (s, k) => s.days[k] || (s.days[k] = { done: {} });
  const gedaan = (s, k, id) => !!(s.days[k] && s.days[k].done[id]);
  const belast = p => p == null ? null : p <= 3 ? 'gewoon' : p <= 5 ? 'licht' : 'rust';

  function krachtdag(s, k) {
    const d = s.days[k] || {};
    if (gedaan(s, plus(k, -1), 'kracht')) return false;
    return !!d.extra || [0, 2, 4].includes(wd(k));
  }
  // Kracht op een andere dag mag, zolang er een dag tussen zit.
  const kanKracht = (s, k) => !krachtdag(s, k) && !gedaan(s, plus(k, -1), 'kracht') && !gedaan(s, plus(k, 1), 'kracht');
  function lijst(s, k) {
    const d = dag(s, k), b = belast(d.pijn), r = ['zool', 'recht', 'krom'];
    if (krachtdag(s, k)) r.push(...(b === 'rust' ? ['cirkels'] : ['kracht', 'zit'])); else r.push(...(b === 'rust' ? ['knie'] : ['knie', 'balans']));
    for (const id of Object.keys(d.done)) if (!r.includes(id)) r.push(id);
    return r;
  }
  function quest(s, k, id) {
    const d = dag(s, k), licht = belast(d.pijn) === 'licht', n = d.lvl || (licht ? Math.max(1, s.niveau - 1) : s.niveau);
    const e = id === 'kracht' ? NIVEAU[n - 1] : EX[id];
    return Object.assign({}, e, { id, s: licht && (id === 'kracht' || id === 'zit') ? Math.ceil(e.s / 2) : e.s, done: !!d.done[id], niveau: n, dicht: (id === 'kracht' || id === 'zit') && d.pijn == null });
  }
  const vol = (s, k) => lijst(s, k).every(id => gedaan(s, k, id)) && dag(s, k).pijn != null;

  // Week: drie krachtdagen (een rustige versie telt mee) en een meting.
  function week(s, k) {
    const m = maandag(k); let kracht = 0;
    for (let i = 0; i < 7; i++) { const q = plus(m, i); if (gedaan(s, q, 'kracht') || gedaan(s, q, 'cirkels')) kracht++; }
    const test = s.tests[m] || null;
    return { m, kracht: Math.min(3, kracht), test, klaar: kracht >= 3 && !!test };
  }
  function totaal(s) {
    let x = 0; const w = new Set(Object.keys(s.tests));
    for (const [k, d] of Object.entries(s.days)) { x += (d.pijn != null ? XP.check : 0) + Object.keys(d.done).length * XP.quest + (d.vol ? XP.dag : 0); w.add(maandag(k)); }
    for (const m of w) x += (s.tests[m] ? XP.test : 0) + (week(s, m).klaar ? XP.week : 0);
    return x;
  }
  const nodig = l => 110 + 30 * l;
  function level(xp) { let l = 1, r = xp; while (r >= nodig(l)) { r -= nodig(l); l++; } return { level: l, in: r, nodig: nodig(l) }; }
  const rang = l => RANG.reduce((a, r, i) => l >= r[1] ? i : a, 0);

  // Eén gemiste dag breekt de reeks niet, twee achter elkaar wel.
  function reeks(s, k) {
    let n = 0, gat = 0;
    for (let q = (s.days[k] || {}).vol ? k : plus(k, -1); q >= s.start && gat < 2; q = plus(q, -1)) { if ((s.days[q] || {}).vol) { n++; gat = 0; } else gat++; }
    return n;
  }
  function met(s, k, f) {
    const oud = s.maxLevel, d = dag(s, k), was = !!d.vol, wk = week(s, k).klaar; f(d);
    d.vol = vol(s, k); s.maxLevel = Math.max(oud, level(totaal(s)).level);
    const ev = []; if (d.vol && !was) ev.push({ t: 'dag' }); if (week(s, k).klaar && !wk) ev.push({ t: 'week' });
    if (s.maxLevel > oud) ev.push({ t: 'level', n: s.maxLevel, rang: rang(s.maxLevel) > rang(oud) ? rang(s.maxLevel) : null });
    return ev;
  }
  const check = (s, p, now) => met(s, key(now), d => { d.pijn = p; });
  function tik(s, id, now) {
    const k = key(now); if (!lijst(s, k).includes(id) || quest(s, k, id).dicht) return [];
    return met(s, k, d => { if (d.done[id]) { delete d.done[id]; if (id === 'kracht') delete d.lvl; } else { if (id === 'kracht') d.lvl = quest(s, k, id).niveau; d.done[id] = 1; } });
  }
  const extra = (s, now) => { const k = key(now); return kanKracht(s, k) ? met(s, k, d => { d.extra = 1; }) : []; };
  const meet = (s, l, r, now) => met(s, key(now), () => { s.tests[maandag(key(now))] = { d: key(now), l, r }; });

  // Vergelijkt de ochtendpijn op een krachtdag met die op de ochtend erna.
  function advies(s, now) {
    const t = key(now), S = Object.keys(s.days).filter(k => k >= s.sinds && k < t && s.days[k].done.kracht).sort().map(k => ({ lvl: s.days[k].lvl, v: s.days[k].pijn, na: (s.days[plus(k, 1)] || {}).pijn }));
    const L = S.slice(-2), p = (s.days[t] || {}).pijn;
    if (p == null) return null;
    if (s.niveau > 1 && L.length === 2 && L.every(x => x.na != null && x.na - x.v >= 2)) return 'terug';
    const V = S.slice(-4);
    if (s.niveau < NIVEAU.length && p <= 3 && V.length === 4 && V.every(x => x.lvl === s.niveau && x.v <= 3 && x.na != null && x.na <= x.v + 1)) return 'verder';
    return null;
  }
  function zetNiveau(s, n, now) { n = Math.min(NIVEAU.length, Math.max(1, n)); if (n !== s.niveau) { s.niveau = n; s.sinds = key(now); } }

  function geldig(j) {
    const D = /^\d{4}-\d\d-\d\d$/, H = /^(#[0-9a-f]{6}|[a-z]+)$/, ob = x => !!x && typeof x === 'object' && !Array.isArray(x), num = (x, a, b) => typeof x === 'number' && x >= a && x <= b, int = (x, a, b) => Number.isInteger(x) && num(x, a, b), id = [...Object.keys(EX), 'kracht'];
    try {
      return ob(j) && j.v === 1 && D.test(j.start) && D.test(j.sinds) && (j.kopie == null || D.test(j.kopie)) && int(j.niveau, 1, NIVEAU.length) && int(j.maxLevel, 1, 9999) && ob(j.held) && Object.values(j.held).every(x => typeof x === 'string' && H.test(x)) &&
        ob(j.days) && Object.entries(j.days).every(([k, d]) => D.test(k) && ob(d) && (d.pijn == null || int(d.pijn, 0, 10)) && (d.lvl == null || int(d.lvl, 1, NIVEAU.length)) && ob(d.done) && Object.keys(d.done).every(x => id.includes(x))) &&
        ob(j.tests) && Object.entries(j.tests).every(([k, t]) => D.test(k) && ob(t) && D.test(t.d) && num(t.l, 0, 30) && num(t.r, 0, 30));
    } catch (e) { return false; }
  }
  root.Spel = { key, parse, plus, wd, maandag, XP, RANG, NIVEAU, EX, nieuw, dag, belast, krachtdag, kanKracht, lijst, quest, week, totaal, level, rang, reeks, check, tik, extra, meet, advies, zetNiveau, geldig };
})(typeof window === 'undefined' ? module.exports : window);
