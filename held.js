// Tekent het personage uit losse keuzes en maakt er een beschrijving van.
(function (root) {
  'use strict';
  const K = {
    haar: { n: 'Haar', o: { kort: 'Kort', gemillimeterd: 'Gemillimeterd', opzij: 'Opzij', lang: 'Lang', knot: 'Knot', kaal: 'Kaal' } },
    haarkleur: { n: 'Haarkleur', kleur: 1, o: { '#151c33': 'Zwart', '#4a2f22': 'Donkerbruin', '#7d5232': 'Bruin', '#c79a55': 'Blond', '#a34a26': 'Rood', '#aeb6c6': 'Grijs' } },
    baard: { n: 'Baard', o: { geen: 'Geen', stoppels: 'Stoppels', kort: 'Kort', vol: 'Vol' } },
    huid: { n: 'Huidskleur', kleur: 1, o: { '#f0cdb4': 'Heel licht', '#dba888': 'Licht', '#c08a63': 'Getint', '#8f5d40': 'Bruin', '#5d3a29': 'Donkerbruin' } },
    bouw: { n: 'Bouw', o: { slank: 'Slank', normaal: 'Normaal', breed: 'Breed' } },
    outfit: { n: 'Uitrusting', o: { jas: 'Lange jas', harnas: 'Harnas', hoodie: 'Hoodie', shirt: 'Sportshirt' } },
    aura: { n: 'Kleur van ogen en aura', kleur: 1, o: { '#5b9dff': 'Blauw', '#a77bff': 'Paars', '#ff6b5e': 'Rood', '#4fd6a0': 'Groen', '#f2c14e': 'Goud' } }
  };
  const BEGIN = { haar: 'kort', haarkleur: '#151c33', baard: 'geen', huid: '#dba888', bouw: 'normaal', outfit: 'jas', aura: '#5b9dff' };
  const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const meng = (a, b, t) => { const x = rgb(a), y = rgb(b); return '#' + x.map((v, i) => Math.round(v + (y[i] - v) * t).toString(16).padStart(2, '0')).join(''); };
  const p = (d, f, x) => '<path d="' + d + '" fill="' + f + '"' + (x || '') + '/>';
  const geldig = h => { const r = {}; for (const k in K) r[k] = h && K[k].o[h[k]] ? h[k] : BEGIN[k]; return r; };
  let nr = 0;

  // Uitrusting die je per rang verdient. Elke rang houdt ook alles van de vorige.
  const GEAR = ['', 'gloeiende schouderstukken', 'een wapperende mantel', 'twee zwaarden op de rug', 'vleugels van energie', 'een kroon van licht'];
  function gear(r, a) {
    const d = meng(a, '#060c1c', .72), m = meng(a, '#0b1734', .45), l = meng(a, '#ffffff', .45);
    const spiegel = t => t + '<g transform="translate(300 0) scale(-1 1)">' + t + '</g>';
    let achter = '', voor = '', kroon = '';
    if (r >= 4) achter += spiegel(p('M96 236C54 214 18 170 6 96c26 20 40 34 52 56-6-34-6-58 2-84 14 30 22 56 26 84 2-14 6-26 12-36 6 40 6 80-2 120z', a, ' opacity=".8"') + p('M96 236C64 206 36 172 22 124c22 24 38 48 50 76-4-26-6-50-4-76 14 34 24 70 28 112z', l, ' opacity=".55"'));
    if (r >= 3) achter += spiegel('<g transform="rotate(-32 70 200)"><path d="M65 178h10v120h-10z" fill="#8ea6d6"/><path d="M52 170h36v8H52z" fill="' + a + '"/><path d="M66 132h8v38h-8z" fill="#22335f"/><circle cx="70" cy="128" r="6" fill="' + l + '"/></g>');
    if (r >= 2) achter += p('M92 200C44 214 6 250-10 320h320c-16-70-54-106-102-120l-58 30z', d) + spiegel(p('M92 200C44 214 6 250-10 320h26c8-58 36-94 82-108z', m));
    if (r >= 1) voor += spiegel(p('M6 286c-2-46 24-76 74-80l12 22c-34 6-56 24-62 54z', d) + p('M6 286c-2-46 24-76 74-80l3 7c-44 6-66 32-67 71z', a) + p('M36 262c6-16 18-26 38-32l4 8c-16 4-28 12-34 26z', l, ' opacity=".8"'));
    if (r >= 5) kroon = p('M112 46l-6-34 22 16 22-26 22 26 22-16-6 34q-38-12-76 0z', a) + p('M150 2l22 26 22-16-6 34q-19-6-38-6z', l, ' opacity=".6"') + '<circle cx="150" cy="31" r="4.5" fill="#fff"/>';
    return { achter, voor, kroon };
  }

  function teken(keuze, rang, extra) {
    const h = geldig(keuze), id = 'h' + (++nr), a = h.aura, g = gear(rang || 0, h.aura), H = h.haarkleur, HL = meng(H, a, .45), S = h.huid, SD = meng(S, '#2a1420', .35), SN = meng(S, '#2a1420', .2), SM = meng(S, '#4a1420', .55);
    const breed = { slank: .88, normaal: 1, breed: 1.13 }[h.bouw];
    const romp = 'M20 320c4-62 30-92 82-108l48 20 48-20c52 16 78 46 82 108z', licht = p('M20 320c4-62 30-92 82-108l8 6c-44 20-64 52-66 102z', a, ' opacity=".45"');
    let achter = '', kleding = '', hals = '';
    if (h.outfit === 'jas') {
      kleding = p(romp, 'url(#' + id + 'c)') + licht;
      hals = p('M112 222l38 98h-52l-14-86zM188 222l-38 98h52l14-86z', '#0d1833') + p('M126 238l24 26 24-26 4 82h-56z', '#131f3f') + p('M98 176l-14 46 40 42 6-30c-14-14-20-32-20-54zM202 176l14 46-40 42-6-30c14-14 20-32 20-54z', '#223b78') + p('M98 176l-14 46 8 8 14-50z', a);
    } else if (h.outfit === 'hoodie') {
      achter = p('M82 214c-12-52-4-120 68-128 72 8 80 76 68 128z', '#1a2d5e') + p('M82 214c-12-52-4-120 68-128-44 14-58 66-52 128z', '#35579f');
      kleding = p(romp, 'url(#' + id + 'c)') + licht;
      hals = p('M88 206c14 34 40 48 62 48s48-14 62-48l8 20c-14 34-42 50-70 50s-56-16-70-50z', '#2a4687') + '<path d="M130 262v40M170 262v40" stroke="' + a + '" stroke-width="4" stroke-linecap="round"/>';
    } else if (h.outfit === 'harnas') {
      kleding = p(romp, '#121d3b') + p('M96 234l54 22 54-22 6 86H90z', '#2b427c') + p('M150 256l54-22 6 86h-60z', '#1b2d5b') + p('M12 300c-4-52 28-88 86-90l10 26c-36 8-56 28-60 64zM288 300c4-52-28-88-86-90l-10 26c36 8 56 28 60 64z', '#3b589f') + p('M12 300c-4-52 28-88 86-90l3 8c-48 6-74 36-75 82z', a) + p('M150 270l12 16-12 18-12-18z', a);
      hals = p('M112 212l38 26 38-26 8 18-46 32-46-32z', '#4766b4');
    } else {
      kleding = p('M20 320c4-62 30-92 82-108l48 20 48-20c52 16 78 46 82 108z', S) + p('M200 212c50 16 76 46 80 108h-60z', SD) + p('M52 320l8-84c12-10 26-18 42-24 14 28 28 38 48 38s34-10 48-38c16 6 30 14 42 24l8 84z', '#1d3570') + p('M150 250c20 0 34-10 48-38 16 6 30 14 42 24l8 84h-98z', '#13244f') + p('M60 236c12-10 26-18 42-24l5 9c-20 8-32 18-40 30z', a);
    }
    const nek = p('M122 184h56v42l-28 26-28-26z', SN) + p('M122 198c16 20 40 20 56 0v28l-28 26-28-26z', SD);
    const gezicht = p('M108 108c0-34 18-52 42-52s42 18 42 52c0 40-16 82-42 92-26-10-42-52-42-92z', S) + p('M150 56c24 0 42 18 42 52 0 40-16 82-42 92 14-30 20-60 16-88z', SD);
    const B = meng(H, S, .12), kaak = 'M110 126c3 44 18 68 40 76 22-8 37-32 40-76-4 18-10 28-18 32q-22-9-44 0c-8-4-14-14-18-32z';
    const baard = { geen: '', stoppels: p(kaak, H, ' opacity=".32"'), kort: p(kaak, B), vol: p('M109 122c0 56 16 90 41 100 25-10 41-44 41-100-4 22-10 32-19 36q-22-9-44 0c-9-4-15-14-19-36z', B) }[h.baard];
    const trek = p('M118 118c8-7 18-7 26 0l-2 5c-8-4-14-4-22 0zM156 118c8-7 18-7 26 0l-2 5c-8-4-14-4-22 0z', h.haar === 'kaal' ? meng(H, '#151c33', .3) : meng(H, '#10172b', .4)) +
      p('M120 130q11-8 22 1q-11 7-22-1zM158 131q11-9 22-1q-11 8-22 1z', '#e6f3ff') + '<circle cx="132" cy="130" r="3.8" fill="' + a + '"/><circle cx="169" cy="130" r="3.8" fill="' + a + '"/><path d="M150 128l-6 28 8 3" fill="none" stroke="' + SM + '" stroke-width="2.5" stroke-linecap="round"/><path d="M138 173q12 5 25-1" fill="none" stroke="' + (h.baard === 'kort' || h.baard === 'vol' ? S : SM) + '" stroke-width="3" stroke-linecap="round"/>';
    const glad = p('M106 118c-6-48 14-72 45-72s50 24 43 72l-6-20c-6-14-14-22-20-24-14 6-28 5-38 0-8 6-14 14-18 26z', H) + p('M106 118c-6-46 12-70 42-72-20 12-30 32-31 54z', HL);
    let haar = '';
    if (h.haar === 'kort') haar = p('M102 122c-12-46 10-84 52-84 40 0 54 36 44 86l-8-28-16-16 2 16-20-20-4 20-18-14-8 18-12 6z', H) + p('M102 122c-10-42 8-76 40-83-22 16-30 40-30 62z', HL);
    if (h.haar === 'gemillimeterd') haar = p('M107 112c-3-40 14-60 43-60s46 20 43 60c-4-20-12-30-20-32-16-5-32-5-46 0-8 4-16 14-20 32z', H, ' opacity=".88"');
    if (h.haar === 'opzij') haar = p('M104 120c-10-34-2-74 40-80 40-6 62 22 52 82l-8-24c-22 0-48-8-62-26-2 14-8 22-16 26z', H) + p('M104 120c-10-34-2-74 40-80-20 14-28 32-30 54z', HL);
    if (h.haar === 'lang') { achter += p('M100 116c-8-52 14-80 50-80s60 28 52 80c0 44 8 80 18 104-24 6-46 2-54-6h-32c-10 8-30 12-54 6 12-26 20-60 20-104z', meng(H, '#060c1c', .3)); haar = p('M150 46c-36 0-50 28-48 70-2 40-6 66-14 92 14 0 22-6 24-14 2-34 0-60 2-86 4-18 20-30 36-46 16 16 32 28 36 46 2 26 0 52 2 86 2 8 10 14 24 14-8-26-12-52-14-92 2-42-12-70-48-70z', H) + p('M150 46c-36 0-50 28-48 70-2 40-6 66-14 92 6 0 11-1 14-3 8-40 4-70 8-100 4-26 18-46 40-59z', HL); }
    if (h.haar === 'knot') { achter += '<circle cx="152" cy="36" r="19" fill="' + H + '"/><path d="M134 40a19 19 0 0 1 16-23c-8 6-10 14-9 24z" fill="' + HL + '"/>'; haar = glad; }
    return '<svg role="img" aria-label="Jouw personage" width="100%" height="100%" viewBox="0 0 300 320" preserveAspectRatio="xMidYMin slice" style="display:block"><defs><radialGradient id="' + id + 'a" cx=".5" cy=".45" r=".55"><stop offset="0" stop-color="' + a + '" stop-opacity=".55"/><stop offset="1" stop-color="' + a + '" stop-opacity="0"/></radialGradient><linearGradient id="' + id + 'c" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1d3266"/><stop offset="1" stop-color="#0a1227"/></linearGradient></defs><rect width="300" height="320" fill="url(#' + id + 'a)"/>' +
      p('M52 210C34 170 58 150 48 112c24 22 22 50 18 84zM248 214c20-36-2-62 10-104-28 24-26 58-20 92zM84 130c-14-28 6-44 2-72 18 20 18 44 10 68zM214 128c16-24-2-44 4-70-20 18-22 44-12 66z', a, ' opacity=".5"') +
      '<g transform="translate(150 0) scale(' + breed + ' 1) translate(-150 0)">' + g.achter + kleding + g.voor + '</g>' + achter + nek + (h.outfit === 'shirt' ? '' : hals) + gezicht + baard + trek + haar + (extra || '') + g.kroon + '</svg>';
  }

  function beschrijving(keuze, metFoto, rang) {
    const h = geldig(keuze), w = k => K[k].o[h[k]].toLowerCase();
    const haar = h.haar === 'kaal' ? 'kaal hoofd' : h.haar === 'knot' ? w('haarkleur') + ' haar in een knot' : h.haar === 'opzij' ? 'kort ' + w('haarkleur') + ' haar, opzij gekamd' : w('haar') + ' ' + w('haarkleur') + ' haar';
    const baard = { geen: 'geen baard', stoppels: 'stoppels', kort: 'een korte baard', vol: 'een volle baard' }[h.baard];
    const outfit = { jas: 'een lange donkere jas met hoge kraag', harnas: 'een donker harnas met brede schouderplaten', hoodie: 'een donkere hoodie', shirt: 'een donkerblauw sportshirt' }[h.outfit];
    return 'Teken een origineel personage in anime-stijl: een volwassen, sportieve jager in een donkere fantasywereld. ' +
      (metFoto ? 'Gebruik de foto die ik meestuur voor het gezicht en het haar. ' : 'Uiterlijk: ' + haar + ', ' + baard + ', huidskleur ' + w('huid') + '. ') +
      'Bouw: ' + w('bouw') + '. Kleding: ' + outfit + (rang ? ', met ' + GEAR.slice(1, rang + 1).join(', ').replace(/, ([^,]*)$/, ' en $1') : '') + '. Oplichtende ogen en een aura in de kleur ' + w('aura') + '. ' +
      'Van voren gezien, vanaf de borst, gezicht in het midden, bijna zwarte blauwe achtergrond. Staand beeld, verhouding 3:4. Geen tekst, geen logo en geen bestaand personage.';
  }
  root.Held = { GEAR, gear, K, BEGIN, geldig, teken, beschrijving };
})(typeof window === 'undefined' ? module.exports : window);
