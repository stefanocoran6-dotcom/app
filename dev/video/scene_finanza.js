// ============================================================================
// Rally · 27 ambientazioni del mondo della finanza (13 dicembre 2026). Si carica dopo rally4.js e rally_mosse.js.
// Ogni ambientazione è una scena verticale 1080x1920: sfondo animato, Rally con una mossa (e a volte un costume),
// una frase-gancio in alto. Niente dati inventati: dove servirebbe un numero c'è un disegno o un punto interrogativo.
//   RALLY_SCENE[nome] = { titolo, gancio, mossa, costume, rally: {x, y, w}, dietro(t), davanti(t) }
//   scenaFinanza(nome, t) -> HTML della scena intera (1080x1920; i fondi scendono oltre, così nel TG la scena si può alzare)
// ============================================================================
(function () {
  const ink = '#1A1A1A', Y = '#FFD43B', M = '#7EE0B5', R = '#FFB4C8', AZ = '#8EC5FF', L = '#D6C8FF', TEAL = '#0F3D45', W = '#FFFFFF';
  const G = '#2FBF71', ROSSO = '#E8414F', ORO = '#F2C440';
  const S = Math.sin, Co = Math.cos, PI = Math.PI, TAU = 2 * PI;
  const E = R4M.ease, clamp = (x, a, b) => x < a ? a : x > b ? b : x, seg = (t, a, b) => clamp((t - a) / (b - a), 0, 1), lerp = (a, b, k) => a + (b - a) * k;
  const n = (x) => Math.round(x * 10) / 10;
  const rnd = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  const st = (w) => `stroke="${ink}" stroke-width="${w || 8}" stroke-linejoin="round" stroke-linecap="round"`;
  const svg = (inner) => `<svg style="position:absolute;left:0;top:0;overflow:visible" width="1080" height="1920" viewBox="0 0 1080 1920">${inner}</svg>`;
  const fondo = (c) => `<rect x="-100" y="-100" width="1280" height="2520" fill="${c}"/>`;
  const puntini = (c, o) => `<pattern id="pt" width="22" height="22" patternUnits="userSpaceOnUse"><circle cx="11" cy="11" r="2.6" fill="${c}" opacity="${o}"/></pattern><rect x="0" y="0" width="1080" height="1920" fill="url(#pt)"/>`;
  const pavimento = (y, c, c2) => `<rect x="-20" y="${y}" width="1120" height="${2400 - y}" fill="${c}"/><path d="M-20 ${y} H1100" ${st(10)}/>` + (c2 ? `<rect x="-20" y="${y + 10}" width="1120" height="16" fill="${c2}"/>` : '');
  const testo = (x, y, s, size, col, anchor, w) => `<text x="${x}" y="${y}" text-anchor="${anchor || 'middle'}" font-family="Bricolage Grotesque, sans-serif" font-weight="${w || 800}" font-size="${size}" fill="${col || ink}">${s}</text>`;
  const mono = (x, y, s, size, col, anchor) => `<text x="${x}" y="${y}" text-anchor="${anchor || 'middle'}" font-family="IBM Plex Mono, monospace" font-weight="700" font-size="${size}" fill="${col || ink}">${s}</text>`;
  const moneta = (x, y, r, rot) => `<g transform="translate(${n(x)} ${n(y)}) rotate(${n(rot || 0)})"><circle r="${r}" fill="${ORO}" ${st(5)}/><circle r="${n(r * .72)}" fill="none" stroke="#C4931C" stroke-width="3"/><path d="M${n(r * .25)} ${n(-r * .3)} C${n(r * .1)} ${n(-r * .48)} ${n(-r * .38)} ${n(-r * .4)} ${n(-r * .38)} 0 C${n(-r * .38)} ${n(r * .4)} ${n(r * .1)} ${n(r * .48)} ${n(r * .25)} ${n(r * .3)} M${n(-r * .5)} ${n(-r * .1)} H${n(r * .05)} M${n(-r * .5)} ${n(r * .12)} H0" fill="none" stroke="#A97A12" stroke-width="${n(r * .12)}" stroke-linecap="round"/></g>`;
  const banconota = (x, y, rot, s) => `<g transform="translate(${n(x)} ${n(y)}) rotate(${n(rot)}) scale(${s || 1})"><rect x="-46" y="-24" width="92" height="48" rx="6" fill="#9EE6B8" ${st(5)}/><circle cx="0" cy="0" r="13" fill="none" stroke="#3B9A63" stroke-width="4"/><rect x="-38" y="-16" width="12" height="8" rx="2" fill="#3B9A63"/><rect x="26" y="8" width="12" height="8" rx="2" fill="#3B9A63"/></g>`;
  const lingotto = (x, y) => `<g transform="translate(${x} ${y})"><path d="M-60 0 L-44 -34 H44 L60 0 Z" fill="${ORO}" ${st(6)}/><path d="M-44 -34 H44 L36 -26 H-36 Z" fill="#FFE58A"/></g>`;
  const busta = (x, y, rot, c) => `<g transform="translate(${n(x)} ${n(y)}) rotate(${n(rot)})"><rect x="-44" y="-30" width="88" height="60" rx="6" fill="${c || W}" ${st(5)}/><path d="M-44 -30 L0 6 L44 -30" fill="none" ${st(5)}/><rect x="10" y="10" width="24" height="12" rx="2" fill="${ROSSO}"/></g>`;
  const freccia = (x, y, s, rot, c) => `<g transform="translate(${x} ${y}) rotate(${rot || 0}) scale(${s || 1})"><path d="M-14 30 V-6 H-30 L0 -40 L30 -6 H14 V30 Z" fill="${c || G}" ${st(6)}/></g>`;
  const nuvola = (x, y, s, c) => `<g transform="translate(${n(x)} ${n(y)}) scale(${s})"><circle cx="-50" cy="10" r="40" fill="${c || W}"/><circle cx="0" cy="-10" r="56" fill="${c || W}"/><circle cx="56" cy="8" r="42" fill="${c || W}"/><rect x="-90" y="10" width="186" height="40" rx="20" fill="${c || W}"/></g>`;

  const A = {};

  // 1. Sala delle contrattazioni anni '80: fogli che volano, telefoni, lavagna delle quotazioni
  A.sala80 = { titolo: 'Sala contrattazioni anni \'80', gancio: 'Negli anni \'80 si comprava urlando', mossa: 'telefonone', costume: 'broker', rally: { x: 540, y: 1430, w: 470 },
    dietro(t) { let s = fondo('#2B2F6B') + puntini('#FFF', .07);
      s += `<rect x="60" y="460" width="960" height="420" rx="18" fill="#141838" ${st(9)}/>`;
      for (let r = 0; r < 5; r++) for (let c = 0; c < 4; c++) { const v = rnd(r * 9 + c + Math.floor(t * 2)) > .5; s += mono(150 + c * 235, 530 + r * 76, (v ? '▲ ' : '▼ ') + ['ACME', 'BOLT', 'CIVA', 'DUNE', 'ELIO', 'FARO', 'GIRO', 'HOLA'][(r * 4 + c) % 8], 34, v ? M : R); }
      s += pavimento(1430, '#3B3F7E');
      for (let i = 0; i < 14; i++) { const u = (t * .35 + rnd(i)) % 1; s += `<rect x="${n(rnd(i + 5) * 1000 + 40 * S(u * 9 + i))}" y="${n(-60 + 1500 * u)}" width="56" height="40" rx="4" fill="${W}" ${st(4)} transform="rotate(${n(u * 500 + i * 40)} ${n(rnd(i + 5) * 1000 + 28)} ${n(-40 + 1500 * u)})"/>`; }
      return svg(s); } };

  // 2. Caveau: porta blindata, lingotti, luce dorata
  A.caveau = { titolo: 'Il caveau', gancio: 'Dove dormono i lingotti', mossa: 'bastone', costume: 'elegante', rally: { x: 540, y: 1440, w: 460 },
    dietro(t) { let s = fondo('#33405A');
      s += `<circle cx="540" cy="880" r="430" fill="#9AA6B8" ${st(10)}/><circle cx="540" cy="880" r="360" fill="#C4CAD6" ${st(8)}/>`;
      for (let i = 0; i < 20; i++) { const a = i / 20 * TAU; s += `<circle cx="${n(540 + 396 * Co(a))}" cy="${n(880 + 396 * S(a))}" r="12" fill="#6E7A8E" ${st(4)}/>`; }
      s += `<g transform="rotate(${n(t * 12)} 540 880)">` + [0, 60, 120].map((a) => `<rect x="300" y="864" width="480" height="32" rx="16" fill="${ORO}" ${st(6)} transform="rotate(${a} 540 880)"/>`).join('') + `<circle cx="540" cy="880" r="50" fill="${ORO}" ${st(6)}/></g>`;
      s += `<circle cx="540" cy="880" r="520" fill="${Y}" opacity="${n(.08 + .05 * S(t * 2))}"/>` + pavimento(1440, '#26324A');
      [[150, 1440], [270, 1440], [210, 1406], [810, 1440], [930, 1440], [870, 1406], [870, 1372]].forEach(([x, y]) => { s += lingotto(x, y); });
      return svg(s); } };

  // 3. Bancomat: "saldo insufficiente"
  A.bancomat = { titolo: 'Il bancomat', gancio: 'Quando il saldo ti risponde male', mossa: 'manoInFaccia', costume: null, rally: { x: 300, y: 1440, w: 440 },
    dietro(t) { let s = fondo('#5B6CF0') + puntini('#FFF', .08) + pavimento(1440, '#3E4BC0');
      s += `<rect x="560" y="420" width="440" height="1020" rx="30" fill="#D9DEE8" ${st(10)}/><rect x="600" y="470" width="360" height="270" rx="14" fill="#141838" ${st(7)}/>`;
      const bl = Math.floor(t * 2.5) % 2;
      s += mono(780, 575, 'SALDO', 40, bl ? R : '#FF8FA6') + mono(780, 630, 'INSUFFICIENTE', 40, bl ? R : '#FF8FA6') + mono(780, 700, '☹', 50, '#FF8FA6');
      for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) s += `<rect x="${640 + c * 100}" y="${800 + r * 76}" width="80" height="58" rx="10" fill="${W}" ${st(5)}/>`;
      s += `<rect x="640" y="1130" width="280" height="22" rx="11" fill="${ink}"/><rect x="660" y="1200" width="240" height="160" rx="16" fill="#AEB5BF" ${st(6)}/>`;
      return svg(s); } };

  // 4. Montagne russe del mercato: il binario è un grafico, il carrello corre
  A.ottovolante = { titolo: 'Le montagne russe', gancio: 'Il mercato? Una montagna russa', mossa: 'scivolata', costume: null, rally: null,
    dietro(t) { let s = fondo('#8EC5FF') + nuvola(200, 320, 1, W) + nuvola(860, 420, .8, W);
      const P = [[-40, 1500], [120, 1300], [260, 1420], [420, 900], [560, 1180], [700, 760], [860, 1300], [1120, 1100]];
      let d = `M${P[0][0]} ${P[0][1]}`; for (let i = 1; i < P.length; i++) { const [x0, y0] = P[i - 1], [x1, y1] = P[i]; d += ` C${(x0 + x1) / 2} ${y0} ${(x0 + x1) / 2} ${y1} ${x1} ${y1}`; }
      for (let x = 0; x < 1080; x += 70) s += `<path d="M${x} 1900 V1100" stroke="#B27445" stroke-width="10" opacity=".5"/>`;
      s += `<path d="${d}" fill="none" stroke="${ink}" stroke-width="44" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${ROSSO}" stroke-width="26" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${W}" stroke-width="4" stroke-dasharray="20 30"/>`;
      return svg(s); },
    davanti(t) { // il carrello con Rally scivola lungo il binario: posizione calcolata sulla curva
      const P = [[-40, 1500], [120, 1300], [260, 1420], [420, 900], [560, 1180], [700, 760], [860, 1300], [1120, 1100]];
      const u = (.12 + t * .16) % .86 * (P.length - 1), i = Math.floor(u), f = u - i, [x0, y0] = P[i], [x1, y1] = P[i + 1];
      const mt = 1 - f, xm = (x0 + x1) / 2, x = mt * mt * mt * x0 + 3 * mt * mt * f * xm + 3 * mt * f * f * xm + f * f * f * x1, y = mt * mt * mt * y0 + 3 * mt * mt * f * y0 + 3 * mt * f * f * y1 + f * f * f * y1;
      const dy = 6 * mt * f * (y1 - y0), dx = 3 * mt * mt * (xm - x0) + 3 * f * f * (x1 - xm) + 1e-6, ang = Math.atan2(dy, dx) * 180 / PI;
      return `<div style="position:absolute;left:${n(x - 170)}px;top:${n(y - 330)}px;width:340px;transform:rotate(${n(ang)}deg);transform-origin:170px 330px">` +
        `<div style="position:absolute;left:30px;top:0;width:280px">${rallyMossa('scivolata', t, { costume: null }, 280, 'otto')}</div>` +
        `<svg style="position:absolute;left:0;top:200px;overflow:visible" width="340" height="140"><rect x="20" y="40" width="300" height="80" rx="20" fill="${Y}" ${st(8)}/><circle cx="80" cy="128" r="18" fill="${ink}"/><circle cx="260" cy="128" r="18" fill="${ink}"/></svg></div>`; } };

  // 5. Toro contro orso: il ring dei mercati
  A.ring = { titolo: 'Toro contro orso', gancio: 'Toro sale, orso scende: chi vince?', mossa: 'urloVichingo', costume: null, rally: { x: 330, y: 1400, w: 430 },
    dietro(t) { let s = fondo('#1E1B3A');
      s += `<circle cx="540" cy="300" r="600" fill="${Y}" opacity=".08"/>` + [0, 1, 2].map((i) => `<path d="M40 ${980 + i * 90} H1040" stroke="${[ROSSO, W, AZ][i]}" stroke-width="14"/>`).join('');
      s += `<rect x="20" y="900" width="40" height="520" fill="#AEB5BF" ${st(6)}/><rect x="1020" y="900" width="40" height="520" fill="#AEB5BF" ${st(6)}/>` + pavimento(1400, '#3A3F6B');
      // l'orso (originale): grande, marrone, con i guantoni
      const b = 3 * S(t * 6);
      s += `<g transform="translate(790 ${n(1400 + b)})"><ellipse cx="0" cy="-150" rx="135" ry="150" fill="#8A5530"/><ellipse cx="0" cy="-120" rx="80" ry="95" fill="#C49A6A"/>` +
        `<circle cx="0" cy="-330" r="100" fill="#8A5530"/><circle cx="-78" cy="-410" r="32" fill="#8A5530"/><circle cx="78" cy="-410" r="32" fill="#8A5530"/><circle cx="-78" cy="-410" r="16" fill="#C49A6A"/><circle cx="78" cy="-410" r="16" fill="#C49A6A"/>` +
        `<ellipse cx="0" cy="-300" rx="46" ry="36" fill="#C49A6A"/><ellipse cx="0" cy="-316" rx="16" ry="11" fill="${ink}"/><circle cx="-36" cy="-352" r="10" fill="${ink}"/><circle cx="36" cy="-352" r="10" fill="${ink}"/>` +
        `<path d="M-60 -380 L-18 -366 M60 -380 L18 -366" ${st(8)}/><circle cx="-150" cy="${n(-200 + 10 * S(t * 6))}" r="46" fill="#3B6FE0" ${st(6)}/><circle cx="150" cy="${n(-210 - 10 * S(t * 6))}" r="46" fill="#3B6FE0" ${st(6)}/></g>`;
      s += `<g transform="translate(540 560)"><circle r="96" fill="${Y}" ${st(9)}/>${testo(0, 32, 'VS', 96)}</g>`;
      s += freccia(220, 700, 1.4, 0, G) + freccia(860, 700, 1.4, 180, ROSSO);
      return svg(s); } };

  // 6. Verso la luna: il razzo parte dal grafico
  A.luna = { titolo: 'Verso la luna', gancio: 'Tutti verso la luna. E il ritorno?', mossa: 'galleggia', costume: 'astronauta', rally: { x: 360, y: 1180, w: 420 },
    dietro(t) { let s = fondo('#0E1330');
      for (let i = 0; i < 70; i++) s += `<circle cx="${n(rnd(i) * 1080)}" cy="${n(rnd(i + 40) * 1600)}" r="${n(1.5 + rnd(i + 9) * 3)}" fill="${W}" opacity="${n(.3 + .6 * Math.abs(S(t * 2 + i)))}"/>`;
      s += `<circle cx="820" cy="420" r="170" fill="#E8E4D8" ${st(8)}/><circle cx="770" cy="380" r="34" fill="#CFC8B5"/><circle cx="880" cy="470" r="22" fill="#CFC8B5"/><circle cx="860" cy="350" r="14" fill="#CFC8B5"/>`;
      const ry = 1500 - 900 * ((t * .25) % 1);
      s += `<g transform="translate(840 ${n(ry)}) rotate(20)"><path d="M0 -120 C40 -80 46 0 40 60 H-40 C-46 0 -40 -80 0 -120 Z" fill="${W}" ${st(7)}/><circle cx="0" cy="-30" r="20" fill="${AZ}" ${st(5)}/><path d="M-40 30 L-70 80 L-40 60 Z M40 30 L70 80 L40 60 Z" fill="${ROSSO}" ${st(5)}/>` +
        `<path d="M-26 60 C-20 ${n(120 + 20 * S(t * 30))} 20 ${n(120 + 20 * S(t * 30))} 26 60 Z" fill="${Y}"/><path d="M-12 60 C-8 ${n(96 + 10 * S(t * 30))} 8 ${n(96 + 10 * S(t * 30))} 12 60 Z" fill="${ROSSO}"/></g>`;
      s += `<path d="M0 1700 L200 1600 L320 1650 L520 1480 L700 1560 L1080 1300 V2400 H0 Z" fill="#1F4D3A" opacity=".8"/><path d="M0 1700 L200 1600 L320 1650 L520 1480 L700 1560 L1080 1300" fill="none" stroke="${M}" stroke-width="12"/>`;
      return svg(s); } };

  // 7. Il salvadanaio gigante: monete che entrano, ma i soldi non crescono
  A.salvadanaio = { titolo: 'Il salvadanaio', gancio: 'Nel salvadanaio i soldi non crescono', mossa: 'lancioMoneta', costume: null, rally: { x: 290, y: 1440, w: 430 },
    dietro(t) { let s = fondo('#FFD9E4') + puntini(ROSSO, .12) + pavimento(1440, '#FFB4C8');
      s += `<g transform="translate(760 1150)"><ellipse cx="0" cy="0" rx="250" ry="210" fill="#FF8FA6" ${st(10)}/><ellipse cx="236" cy="-10" rx="50" ry="58" fill="#FF6B8B" ${st(8)}/><circle cx="226" cy="-20" r="9" fill="${ink}"/><circle cx="250" cy="0" r="9" fill="${ink}"/>` +
        `<path d="M-120 -190 L-80 -260 L-40 -200 Z" fill="#FF6B8B" ${st(7)}/><circle cx="110" cy="-70" r="16" fill="${ink}"/><rect x="-60" y="-214" width="110" height="22" rx="11" fill="${ink}"/><rect x="-140" y="180" width="60" height="80" rx="20" fill="#FF6B8B" ${st(7)}/><rect x="80" y="180" width="60" height="80" rx="20" fill="#FF6B8B" ${st(7)}/>` +
        `<path d="M-250 -20 C-300 -40 -300 -90 -270 -90" fill="none" ${st(8)}/></g>`;
      for (let i = 0; i < 5; i++) { const u = (t * .6 + i / 5) % 1; s += moneta(745 + 20 * S(i), 600 + 330 * u, 34, u * 360); }
      s += testo(760, 520, '0%', 110, ROSSO) + mono(760, 570, 'DI INTERESSI', 36, ink);
      return svg(s); } };

  // 8. L'interesse composto è una palla di neve: Rally scappa dalla palla che cresce
  A.palladineve = { titolo: 'La palla di neve', gancio: 'L\'interesse composto è una palla di neve', mossa: 'corsa', costume: null, rally: { x: 780, y: 1300, w: 360 },
    dietro(t) { let s = fondo('#BFE6FF');
      s += `<path d="M-40 700 L1120 1520 V2400 H-40 Z" fill="${W}" ${st(10)}/>`;
      for (let i = 0; i < 40; i++) { const u = (t * .3 + rnd(i)) % 1; s += `<circle cx="${n(rnd(i + 3) * 1080)}" cy="${n(u * 1900)}" r="${n(3 + rnd(i) * 5)}" fill="${W}"/>`; }
      [[160, 760], [380, 860]].forEach(([x, y]) => { s += `<path d="M${x} ${y} l-50 90 h100 Z M${x} ${y + 50} l-60 100 h120 Z" fill="#1F9E5C" ${st(5)}/>`; });
      const k = (t * .25) % 1, r = 130 + 90 * k, x = 330 + 60 * k, y = 700 + (x + 40) * 820 / 1160 - r + 10;   // cresce mentre rotola
      s += `<g transform="translate(${x} ${n(y)}) rotate(${n(t * 160)})"><circle r="${n(r)}" fill="${W}" ${st(9)}/><circle cx="${n(r * .3)}" cy="${n(-r * .2)}" r="${n(r * .12)}" fill="#E1EEF8"/>${moneta(-r * .35, r * .25, r * .16)}${moneta(r * .2, r * .4, r * .12)}</g>`;
      return svg(s); } };

  // 9. Inflazione: lo stesso carrello costa sempre di più (le etichette salgono)
  A.inflazione = { titolo: 'Il carrello', gancio: 'Inflazione: stesso carrello, più euro', mossa: 'paura', costume: null, rally: { x: 300, y: 1450, w: 430 },
    dietro(t) { let s = fondo('#FFF4D0') + pavimento(1450, '#E8D9A8');
      [[0, 600], [0, 840], [0, 1080]].forEach(([_, y], r) => { s += `<rect x="-20" y="${y}" width="1120" height="26" fill="#B27445" ${st(6)}/>`; for (let c = 0; c < 6; c++) { const cx = 70 + c * 180; s += `<rect x="${cx}" y="${y - 120}" width="110" height="120" rx="10" fill="${[M, R, AZ, Y, L][(r * 6 + c) % 5]}" ${st(6)}/>`; } });
      s += `<g transform="translate(760 1440)"><path d="M-170 -300 H-130 L-90 -60 H160 L190 -240 H-110" fill="none" ${st(12)}/><rect x="-100" y="-250" width="280" height="190" rx="10" fill="#D9DEE8" ${st(8)}/><circle cx="-60" cy="-20" r="26" fill="${ink}"/><circle cx="130" cy="-20" r="26" fill="${ink}"/>` +
        `<rect x="-80" y="-330" width="90" height="100" rx="8" fill="${M}" ${st(6)}/><rect x="20" y="-300" width="80" height="70" rx="8" fill="${R}" ${st(6)}/><rect x="100" y="-350" width="60" height="120" rx="8" fill="${Y}" ${st(6)}/></g>`;
      const u = (t * .5) % 1;
      s += `<g transform="translate(830 ${n(1000 - 260 * u)}) rotate(-8)"><rect x="-120" y="-60" width="240" height="120" rx="14" fill="${W}" ${st(8)}/>` + mono(0, 22, '€ ↑↑', 64, ROSSO) + `</g>`;
      return svg(s); } };

  // 10. La bolla: una bolla enorme con dentro un grafico che sale, e Rally indica lo spillo
  A.bolla = { titolo: 'La bolla', gancio: 'Sale, sale, sale... e poi?', mossa: 'indicaSu', costume: null, rally: { x: 280, y: 1450, w: 420 },
    dietro(t) { let s = fondo('#2B2F6B') + puntini('#FFF', .07) + pavimento(1450, '#3B3F7E');
      const r = 330 + 20 * S(t * 3), cx = 640, cy = 820;
      s += `<circle cx="${cx}" cy="${cy}" r="${n(r)}" fill="${AZ}" opacity=".25" ${st(6)}/><path d="M${cx - 220} ${cy - 160} C${cx - 180} ${cy - 250} ${cx - 80} ${cy - 290} ${cx} ${cy - 290}" fill="none" stroke="${W}" stroke-width="14" stroke-linecap="round" opacity=".6"/>`;
      s += `<path d="M${cx - 220} ${cy + 160} L${cx - 120} ${cy + 120} L${cx - 40} ${cy + 140} L${cx + 40} ${cy + 20} L${cx + 120} ${cy - 40} L${cx + 220} ${cy - 200}" fill="none" stroke="${M}" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"/>`;
      s += `<g transform="translate(${cx + 260} ${cy + 330}) rotate(-35)"><rect x="-6" y="-120" width="12" height="160" fill="#AEB5BF" ${st(4)}/><circle cx="0" cy="50" r="22" fill="${ROSSO}" ${st(5)}/></g>`;
      return svg(s); } };

  // 11. Piovono bollette: Rally con l'ombrello
  A.bollette = { titolo: 'Piovono bollette', gancio: 'Dicembre: piovono bollette', mossa: 'ombrello', costume: null, rally: { x: 540, y: 1430, w: 460 },
    dietro(t) { let s = fondo('#5A6478') + nuvola(240, 260, 1.6, '#3E4556') + nuvola(820, 300, 1.8, '#3E4556') + pavimento(1430, '#475066');
      for (let i = 0; i < 18; i++) { const u = (t * .4 + rnd(i)) % 1, x = rnd(i + 7) * 1080; s += busta(x + 30 * S(u * 7 + i), 300 + 1150 * u, 30 * S(u * 5 + i), [W, '#FFF4D0', '#FFD9E4'][i % 3]); }
      return svg(s); } };

  // 12. La montagna di scartoffie fiscali: Rally si addormenta sopra
  A.scartoffie = { titolo: 'Le scartoffie', gancio: 'Dichiarazione dei redditi: modalità letargo', mossa: 'dorme', costume: null, rally: { x: 540, y: 1060, w: 420 },
    dietro(t) { let s = fondo('#E3E8F2') + pavimento(1560, '#C4CAD6');
      for (let i = 0; i < 16; i++) { const w = 560 - (i % 3) * 30, y = 1560 - 30 * (i + 1); s += `<rect x="${n(540 - w / 2 + 14 * S(i * 1.7))}" y="${y}" width="${w}" height="30" rx="4" fill="${i % 2 ? W : '#F5F1E6'}" ${st(5)}/>`; }
      s += `<rect x="130" y="1300" width="160" height="230" rx="16" fill="#4A4F5A" ${st(7)}/><rect x="150" y="1320" width="120" height="50" rx="6" fill="${M}"/>`;
      for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) s += `<rect x="${152 + c * 40}" y="${1390 + r * 44}" width="32" height="32" rx="6" fill="${W}"/>`;
      s += `<path d="M840 1520 h120 v-180 h-120 Z" fill="${Y}" ${st(6)}/>` + mono(900, 1450, 'F24', 40, ink);
      return svg(s); } };

  // 13. La stampante di banconote della banca centrale: fa "brrr"
  A.stampante = { titolo: 'La stampante', gancio: 'Stampare soldi: e i prezzi?', mossa: 'brrr', costume: null, rally: { x: 300, y: 1450, w: 420 },
    dietro(t) { let s = fondo('#0F3D45') + puntini(M, .15) + pavimento(1450, '#0B2E34');
      const v = 4 * S(t * 50);
      s += `<g transform="translate(${n(760 + v)} 1120)"><rect x="-230" y="-260" width="460" height="330" rx="26" fill="#D9DEE8" ${st(10)}/><rect x="-190" y="-220" width="200" height="90" rx="10" fill="#141838" ${st(6)}/>` + mono(-90, -160, 'BRRR', 40, M) +
        `<circle cx="120" cy="-175" r="26" fill="${ROSSO}" ${st(6)}/><circle cx="190" cy="-175" r="16" fill="${M}" ${st(5)}/><rect x="-200" y="-60" width="400" height="30" rx="10" fill="${ink}"/><rect x="-200" y="70" width="400" height="260" fill="#AEB5BF" ${st(8)}/></g>`;
      for (let i = 0; i < 8; i++) { const u = (t * .8 + i / 8) % 1; s += banconota(760 + 160 * (u - .5) * (i % 2 ? 1 : -1) * 2, 1075 + 380 * u, 60 * u * (i % 2 ? 1 : -1), 1.3); }
      s += freccia(560, 520, 1.6, 0, ROSSO) + testo(700, 560, 'prezzi?', 80, W, 'start');
      return svg(s); } };

  // 14. La slot machine: non è investire
  A.slot = { titolo: 'La slot machine', gancio: 'Slot machine non vuol dire investire', mossa: 'spallucce', costume: null, rally: { x: 280, y: 1450, w: 420 },
    dietro(t) { let s = fondo('#4B1A3A') + puntini(Y, .12) + pavimento(1450, '#33122A');
      s += `<g transform="translate(760 1100)"><rect x="-220" y="-500" width="440" height="850" rx="40" fill="${ROSSO}" ${st(10)}/><rect x="-180" y="-460" width="360" height="90" rx="16" fill="${Y}" ${st(6)}/>` + testo(0, -395, 'JACKPOT?', 60) +
        `<rect x="-180" y="-330" width="360" height="200" rx="16" fill="${W}" ${st(7)}/>`;
      const sim = ['€', '7', '?', '★', '♣'];
      for (let c = 0; c < 3; c++) { const sp = t < 99 ? (t * 8 + c * 1.7) : 0; s += testo(-120 + c * 120, -200, sim[Math.floor(sp) % 5], 110, c === 1 ? ROSSO : ink); }
      s += `<path d="M220 -260 h60 v-120" fill="none" ${st(10)}/><circle cx="280" cy="-400" r="30" fill="${ink}"/><rect x="-140" y="-80" width="280" height="40" rx="20" fill="${ink}"/></g>`;
      s += `<g transform="translate(270 680)"><circle r="110" fill="${W}" ${st(9)}/><path d="M-70 -70 L70 70" stroke="${ROSSO}" stroke-width="22" stroke-linecap="round"/>` + testo(0, 20, '%', 80) + `</g>`;
      return svg(s); } };

  // 15. Mai tutte le uova in un paniere: Rally in equilibrio con le uova
  A.uova = { titolo: 'Le uova nel paniere', gancio: 'Mai tutte le uova nello stesso paniere', mossa: 'equilibrio', costume: null, rally: { x: 540, y: 1440, w: 440 },
    dietro(t) { let s = fondo('#E9F7EE') + puntini(G, .1) + pavimento(1440, '#BFE8CE');
      const cesto = (x, y, k, rot) => { let g = `<g transform="translate(${x} ${y}) rotate(${n(rot)})"><path d="M-110 -20 H110 L80 80 H-80 Z" fill="#C49A5A" ${st(7)}/><path d="M-100 0 H100 M-90 30 H90 M-84 58 H84" stroke="#8A5530" stroke-width="5"/><path d="M-90 -20 C-90 -130 90 -130 90 -20" fill="none" ${st(8)}/>`;
        for (let i = 0; i < k; i++) g += `<ellipse cx="${-60 + i * 30}" cy="${-34 - (i % 2) * 14}" rx="22" ry="28" fill="${W}" ${st(5)}/>`; return g + '</g>'; };
      s += cesto(200, 1340, 3, 4 * S(t * 2)) + cesto(880, 1340, 3, -4 * S(t * 2 + 1)) + cesto(540, 640, 5, 18 * S(t * 2.2));
      s += mono(540, 500, '1 PANIERE', 40, ROSSO) + mono(200, 1490, 'TANTI', 34, G) + mono(880, 1490, 'PANIERI', 34, G);
      return svg(s); } };

  // 16. L'albero dei dividendi: Rally lo annaffia e cadono monete
  A.albero = { titolo: 'L\'albero dei dividendi', gancio: 'I dividendi: i frutti dell\'albero', mossa: 'idrante', costume: null, rally: { x: 260, y: 1460, w: 420 },
    dietro(t) { let s = fondo('#BFE6FF') + nuvola(860, 260, 1, W) + pavimento(1460, '#7EC48E');
      s += `<path d="M720 1460 C710 1300 740 1150 700 1000 L790 1000 C760 1150 790 1300 800 1460 Z" fill="#8A5530" ${st(8)}/>`;
      [[750, 800, 260], [580, 900, 170], [920, 900, 180], [650, 700, 170], [860, 700, 170]].forEach(([x, y, r]) => { s += `<circle cx="${x}" cy="${y}" r="${r}" fill="#2FBF71" ${st(8)}/>`; });
      [[620, 780], [760, 700], [900, 860], [700, 920], [840, 980], [560, 960]].forEach(([x, y], i) => { s += moneta(x + 6 * S(t * 3 + i), y, 30, 10 * S(t * 2 + i)); });
      for (let i = 0; i < 3; i++) { const u = (t * .45 + i / 3) % 1; s += moneta(640 + i * 110, 1000 + 440 * u * u, 28, u * 300); }
      return svg(s); } };

  // 17. Su con le scale, giù con l'ascensore
  A.scale = { titolo: 'Scale e ascensore', gancio: 'In Borsa si sale con le scale e si scende con l\'ascensore', mossa: 'arrampicata', costume: null, rally: { x: 360, y: 1150, w: 330 },
    dietro(t) { let s = fondo('#E8E4F8') + puntini(L, .4);
      let d = 'M40 1500'; for (let i = 0; i < 9; i++) d += ` h70 v-90`; s += `<path d="${d} V1500 Z" fill="${M}" ${st(8)}/>`;
      s += `<rect x="760" y="480" width="240" height="1060" fill="#C4CAD6" ${st(9)}/><path d="M880 480 V1540" stroke="#8C93A3" stroke-width="6" stroke-dasharray="20 14"/>`;
      const y = 500 + 840 * E.in(seg((t * .4) % 1, 0, .6));
      s += `<g transform="translate(880 ${n(y)})"><rect x="-100" y="0" width="200" height="200" rx="10" fill="${ROSSO}" ${st(8)}/><rect x="-70" y="30" width="140" height="110" rx="8" fill="#FFD9E4"/>` + freccia(0, 90, .8, 180, ink) + `</g>`;
      s += pavimento(1540, '#B8B0DC') + mono(300, 560, 'SALITA: PIANO PIANO', 34, G) + mono(800, 1620, 'DISCESA: TUTTA INSIEME', 34, ROSSO);
      return svg(s); } };

  // 18. Investire è una maratona: la pista, il traguardo lontano
  A.maratona = { titolo: 'La maratona', gancio: 'Investire è una maratona, non uno sprint', mossa: 'galoppo', costume: null, rally: { x: 540, y: 1460, w: 440 },
    dietro(t) { let s = fondo('#8EC5FF') + nuvola(220, 300, 1, W) + nuvola(880, 380, .8, W);
      s += `<path d="M-40 1460 L440 820 H640 L1120 1460 Z" fill="${ROSSO}" ${st(9)}/>` + [0, 1, 2].map((i) => `<path d="M${n(540 - (120 + i * 170))} 1460 L${n(540 - (30 + i * 40))} 820" stroke="${W}" stroke-width="6"/><path d="M${n(540 + (120 + i * 170))} 1460 L${n(540 + (30 + i * 40))} 820" stroke="${W}" stroke-width="6"/>`).join('');
      for (let i = 0; i < 8; i++) { const u = ((t * .4 + i / 8) % 1); s += `<path d="M${n(540 - 330 * u)} ${n(820 + 640 * u)} h${n(660 * u)}" stroke="${W}" stroke-width="${n(2 + 8 * u)}" opacity=".7"/>`; }
      s += `<rect x="420" y="700" width="240" height="40" fill="${W}" ${st(6)}/>` + mono(540, 730, '20 ANNI', 30) + `<rect x="420" y="740" width="12" height="80" fill="${ink}"/><rect x="648" y="740" width="12" height="80" fill="${ink}"/>`;
      return svg(s); } };

  // 19. L'altalena: tassi su, prezzi delle obbligazioni giù
  A.altalena = { titolo: 'L\'altalena', gancio: 'Tassi su, prezzi dei bond giù', mossa: 'aggrappato', costume: null, rally: null,
    dietro(t) { let s = fondo('#FFF4D0') + puntini(Y, .3) + pavimento(1480, '#F2D88A');
      const a = 16 * S(t * 1.2);
      s += `<path d="M540 1480 L470 1300 H610 Z" fill="${AZ}" ${st(8)}/><g transform="rotate(${n(a)} 540 1300)"><rect x="100" y="1280" width="880" height="40" rx="12" fill="#B27445" ${st(8)}/>` +
        `<g transform="translate(160 1280)"><rect x="-70" y="-130" width="140" height="130" rx="14" fill="${M}" ${st(7)}/>${mono(0, -55, 'TASSI', 30)}</g>` +
        `<g transform="translate(920 1280)"><rect x="-80" y="-140" width="160" height="140" rx="14" fill="${R}" ${st(7)}/>${mono(0, -78, 'PREZZO', 28)}${mono(0, -38, 'BOND', 28)}</g></g>`;
      return svg(s); },
    davanti(t) { const a = 16 * S(t * 1.2) * PI / 180, x = 540 + Co(a) * 220, y = 1300 + S(a) * 220;   // Rally appeso alla trave, a destra del perno
      return `<div style="position:absolute;left:${n(x - 175)}px;top:${n(y - 51 * 350 / 160 + 18)}px;width:350px;transform:rotate(${n(10 * S(t * 2.4))}deg);transform-origin:175px ${n(51 * 350 / 160)}px">${rallyMossa('aggrappato', t, { costume: null }, 350, 'alt')}</div>`; } };

  // 20. Notte di Borsa: megaschermi e quotazioni che scorrono
  A.notte = { titolo: 'Notte di Borsa', gancio: 'Le Borse del mondo non dormono mai', mossa: 'ballo', costume: null, rally: { x: 540, y: 1460, w: 460 },
    dietro(t) { let s = fondo('#0E1330');
      [[40, 300, 300, 1160], [380, 200, 320, 1260], [740, 340, 300, 1120]].forEach(([x, y, w, h], i) => { s += `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#1E2152" ${st(7)}/>`;
        for (let r = y + 40; r < y + h - 40; r += 60) for (let c = x + 30; c < x + w - 40; c += 50) if (rnd(r * 3 + c + i) > .5) s += `<rect x="${c}" y="${r}" width="26" height="34" rx="3" fill="${Y}" opacity="${n(.5 + .4 * rnd(r + c))}"/>`; });
      s += `<rect x="60" y="600" width="960" height="140" rx="14" fill="#08091C" ${st(8)}/>`;
      const off = (t * 220) % 1300; let q = ''; ['▲ ACME', '▼ BOLT', '▲ CIVA', '▲ DUNE', '▼ ELIO', '▲ FARO'].forEach((w, i) => { q += mono(1060 - off + i * 260, 690, w, 50, w[0] === '▲' ? M : R, 'start'); });
      s += `<clipPath id="cl"><rect x="70" y="610" width="940" height="120"/></clipPath><g clip-path="url(#cl)">${q}</g>`;
      for (let i = 0; i < 6; i++) { const a = -PI / 2 + .5 * S(t * 1.5 + i); s += `<path d="M${180 + i * 150} 1460 L${n(180 + i * 150 + 900 * Co(a))} ${n(1460 + 900 * S(a))}" stroke="${[M, R, Y][i % 3]}" stroke-width="50" opacity=".1" stroke-linecap="round"/>`; }
      s += pavimento(1460, '#1E2152');
      return svg(s); } };

  // 21. Il fondo di emergenza: "rompere il vetro"
  A.emergenza = { titolo: 'Il fondo di emergenza', gancio: 'Fondo di emergenza: in caso di imprevisti, rompere il vetro', mossa: 'pensa', costume: null, rally: { x: 300, y: 1450, w: 430 },
    dietro(t) { let s = fondo('#FFE9E9') + puntini(ROSSO, .1) + pavimento(1450, '#F5C6C6');
      s += `<g transform="translate(760 940)"><rect x="-200" y="-300" width="400" height="560" rx="20" fill="${ROSSO}" ${st(10)}/><rect x="-160" y="-210" width="320" height="400" rx="10" fill="#E8F4FF" opacity=".6" ${st(6)}/>` +
        banconota(-50, -60, -10, 1.2) + banconota(40, 20, 8, 1.2) + moneta(-60, 110, 36) + moneta(30, 120, 30) +
        `<path d="M-120 -180 L-40 -90 M60 -170 L130 -110" stroke="${W}" stroke-width="8" stroke-linecap="round" opacity=".8"/>` + mono(0, -240, 'IN CASO DI', 30, W) + mono(0, 236, 'IMPREVISTI', 30, W) + `</g>`;
      const k = Math.abs(S(t * 3)); s += `<g transform="translate(1000 700) rotate(${n(-30 + 20 * k)})"><rect x="-12" y="0" width="24" height="170" rx="6" fill="#8A5530" ${st(5)}/><rect x="-50" y="-40" width="100" height="50" rx="10" fill="#AEB5BF" ${st(6)}/></g>`;
      return svg(s); } };

  // 22. Il distributore: le cifre del prezzo girano all'insù (senza numeri inventati)
  A.benzina = { titolo: 'Il distributore', gancio: 'Il pieno: quanto costa oggi?', mossa: 'caduta', costume: null, rally: { x: 330, y: 1450, w: 430 },
    dietro(t) { let s = fondo('#FFD43B') + puntini(ink, .06) + pavimento(1450, '#D9B43A');
      s += `<rect x="-20" y="470" width="1120" height="100" fill="${ROSSO}" ${st(9)}/>` + `<rect x="80" y="570" width="40" height="880" fill="#AEB5BF" ${st(6)}/>`;
      s += `<g transform="translate(790 1060)"><rect x="-150" y="-360" width="300" height="750" rx="28" fill="${W}" ${st(10)}/><rect x="-110" y="-310" width="220" height="200" rx="12" fill="#141838" ${st(6)}/>`;
      const lamp = Math.floor(t * 3) % 2;   // niente prezzo inventato: lampeggiano le frecce
      s += mono(0, -240, (lamp ? '↑ ' : '  ') + '?,???' + (lamp ? ' ↑' : '  '), 46, lamp ? R : M) + mono(0, -160, '€ / LITRO', 26, '#8C93A3') + `<rect x="-90" y="-60" width="180" height="120" rx="14" fill="${G}" ${st(6)}/>` + testo(0, 18, '⛽', 70, W) +
        `<path d="M150 -100 C230 -100 240 60 210 200" fill="none" stroke="${ink}" stroke-width="18" stroke-linecap="round"/><rect x="180" y="190" width="60" height="90" rx="10" fill="#4A4F5A" ${st(6)}/></g>`;
      return svg(s); } };

  // 23. Shrinkflation: stesso prezzo, confezione più piccola (il detective indaga)
  A.sgrammatura = { titolo: 'Sgrammatura', gancio: 'Stesso prezzo, meno prodotto', mossa: 'indaga', costume: 'detective', rally: { x: 290, y: 1450, w: 430 },
    dietro(t) { let s = fondo('#E9F2FF') + puntini(AZ, .3) + pavimento(1450, '#C9DCF5');
      s += `<rect x="-20" y="1080" width="1120" height="30" fill="#B27445" ${st(6)}/>`;
      const k = .55 + .1 * S(t * 2);
      s += `<g transform="translate(700 1080)"><rect x="-110" y="-360" width="220" height="360" rx="16" fill="${R}" ${st(8)}/>${mono(0, -200, 'PRIMA', 30)}${mono(0, -150, '500 g', 40)}</g>`;
      s += `<g transform="translate(940 1080) scale(${n(k)})"><rect x="-110" y="-360" width="220" height="360" rx="16" fill="${R}" ${st(8)}/>${mono(0, -200, 'ADESSO', 30)}${mono(0, -150, '? g', 40)}</g>`;
      s += `<g transform="translate(820 700) rotate(-6)"><rect x="-150" y="-60" width="300" height="120" rx="16" fill="${Y}" ${st(8)}/>${mono(0, 20, 'STESSO €', 46)}</g>`;
      return svg(s); } };

  // 24. La fila in banca: il numerino
  A.fila = { titolo: 'La fila in banca', gancio: 'In banca: hai il numero 99, servono il 12', mossa: 'telefono', costume: null, rally: { x: 360, y: 1450, w: 430 },
    dietro(t) { let s = fondo('#DCE8F0') + pavimento(1450, '#B9C9D6');
      s += `<rect x="560" y="480" width="440" height="220" rx="20" fill="#141838" ${st(9)}/>` + mono(780, 560, 'SERVIAMO IL', 34, '#8C93A3') + mono(780, 650, '12', 90, M);
      for (let i = 0; i < 6; i++) s += `<g transform="translate(${100 + i * 160} 1450)"><rect x="-50" y="-150" width="100" height="40" rx="10" fill="#4A4F5A" ${st(5)}/><rect x="-44" y="-110" width="10" height="110" fill="#4A4F5A"/><rect x="34" y="-110" width="10" height="110" fill="#4A4F5A"/></g>`;
      s += `<g transform="translate(820 960) rotate(${n(6 * S(t * 2))})"><rect x="-110" y="-150" width="220" height="300" rx="10" fill="${W}" ${st(8)}/>${mono(0, -70, 'IL TUO', 34)}${mono(0, -20, 'NUMERO', 34)}${testo(0, 110, '99', 130, ROSSO)}</g>`;
      for (let i = 0; i < 3; i++) s += `<circle cx="${n(480 + i * 36)}" cy="${n(700 - 10 * Math.abs(S(t * 3 + i)))}" r="12" fill="#8C93A3"/>`;
      return svg(s); } };

  // 25. La spiaggia della pensione anticipata (FIRE)
  A.spiaggia = { titolo: 'La spiaggia FIRE', gancio: 'Il sogno: smettere di lavorare presto', mossa: 'surf', costume: null, rally: { x: 560, y: 1330, w: 420 },
    dietro(t) { let s = `<rect x="-100" y="-100" width="1280" height="1200" fill="#FFB36B"/><rect x="-100" y="300" width="1280" height="800" fill="#FFD08A" opacity=".7"/>`;
      s += `<circle cx="540" cy="760" r="220" fill="${Y}"/>`;
      const wv = (x) => 1100 + 20 * S(x / 120 - t * 2); let d = 'M-20 ' + wv(-20); for (let x = 0; x <= 1100; x += 20) d += ` L${x} ${n(wv(x))}`;
      s += `<path d="${d} V2400 H-20 Z" fill="#2E9BE8"/><path d="${d}" fill="none" stroke="${W}" stroke-width="8"/>`;
      const wv2 = (x) => 1360 + 24 * S(x / 160 - t * 2.4 + 1); let d2 = 'M-20 ' + wv2(-20); for (let x = 0; x <= 1100; x += 20) d2 += ` L${x} ${n(wv2(x))}`;
      s += `<path d="${d2} V2400 H-20 Z" fill="#1F6FB0"/><path d="${d2}" fill="none" stroke="#BFE6FF" stroke-width="8"/>`;
      s += `<path d="M960 1100 C940 900 960 700 1000 560" fill="none" stroke="#8A5530" stroke-width="30" stroke-linecap="round"/>` + [0, 1, 2, 3, 4].map((i) => `<path d="M1000 560 C${n(1000 + 180 * Co(i * 1.2 + 3.5))} ${n(500 + 100 * S(i * 1.2 + 3.5))} ${n(1000 + 260 * Co(i * 1.2 + 3.5))} ${n(600 + 140 * S(i * 1.2 + 3.5))} ${n(1000 + 280 * Co(i * 1.2 + 3.5))} ${n(640 + 160 * S(i * 1.2 + 3.5))}" fill="none" stroke="${G}" stroke-width="26" stroke-linecap="round"/>`).join('');
      s += mono(540, 520, 'F.I.R.E.', 60, W);
      return svg(s); } };

  // 26. Il secchio bucato delle commissioni
  A.commissioni = { titolo: 'Il secchio bucato', gancio: 'Commissioni: il secchio bucato dei tuoi risparmi', mossa: 'noNo', costume: null, rally: { x: 290, y: 1450, w: 430 },
    dietro(t) { let s = fondo('#E6F7F1') + puntini(G, .1) + pavimento(1450, '#BFE8D6');
      s += `<g transform="translate(760 1130)"><path d="M-200 -260 H200 L160 220 H-160 Z" fill="#AEB5BF" ${st(10)}/><path d="M-210 -260 C-210 -400 210 -400 210 -260" fill="none" ${st(9)}/><ellipse cx="0" cy="-260" rx="200" ry="34" fill="#7FD0F5" ${st(6)}/>`;
      [[-120, -100], [-60, 60], [80, -40], [130, 120]].forEach(([x, y], i) => { s += `<circle cx="${x}" cy="${y}" r="14" fill="${ink}"/>`;
        for (let k = 0; k < 3; k++) { const u = (t * .9 + k / 3 + i * .2) % 1; s += moneta(x + (x < 0 ? -1 : 1) * 160 * u, y + 300 * u * u, 16, u * 300); } });
      s += mono(-140, -320, 'COSTI', 30, ROSSO) + `</g>`;
      for (let i = 0; i < 4; i++) { const u = (t * .6 + i / 4) % 1; s += moneta(760 + 30 * S(i), 500 + 300 * u, 30, u * 200); }
      return svg(s); } };

  // 27. Compra ora, paghi dopo: Rally indietreggia dalla trappola delle rate
  A.rate = { titolo: 'Compra ora, paghi dopo', gancio: 'Compra ora, paghi dopo. E il dopo arriva', mossa: 'moonwalk', costume: null, rally: { x: 360, y: 1450, w: 400 },
    dietro(t) { let s = fondo('#1A1A1A') + puntini(Y, .12) + pavimento(1450, '#2A2A2A');
      s += `<rect x="560" y="480" width="460" height="200" rx="20" fill="${ROSSO}" ${st(9)}/>` + testo(790, 560, 'BLACK', 70, W) + testo(790, 640, 'FRIDAY', 70, Y);
      s += `<g transform="translate(790 1100)"><rect x="-150" y="-200" width="300" height="300" rx="14" fill="${Y}" ${st(9)}/><path d="M-90 -200 C-90 -300 90 -300 90 -200" fill="none" ${st(10)}/>${mono(0, -60, 'PAGHI', 40)}${mono(0, 0, 'DOPO', 40)}${mono(0, 70, '× ? RATE', 34, ROSSO)}</g>`;
      for (let i = 0; i < 4; i++) { const u = (t * .5 + i / 4) % 1; s += `<g opacity="${n(1 - u)}" transform="translate(${n(940 - 40 * i)} ${n(1300 - 400 * u)})"><rect x="-40" y="-26" width="80" height="52" rx="8" fill="${W}" ${st(5)}/>${mono(0, 10, 'RATA', 20)}</g>`; }
      return svg(s); } };

  window.RALLY_SCENE = A;
  window.SCENE_FINANZA = Object.keys(A);
  // la scena intera: sfondo, Rally con la sua mossa (e il costume), primo piano, gancio in alto
  window.scenaFinanza = function (nome, t, opz) {
    const sc = A[nome]; if (!sc) throw new Error('scena sconosciuta: ' + nome);
    const o = opz || {}, mossa = o.mossa || sc.mossa, costume = o.costume !== undefined ? o.costume : sc.costume;
    let h = sc.dietro(t);
    if (sc.rally) { const r = sc.rally, K = r.w / 160; const p = { volto:o.volto, tempoVolto:o.tempoVolto, muto:o.muto }; if (costume !== undefined) p.costume = costume;
      h += `<div style="position:absolute;left:${n(r.x - 80 * K)}px;top:${n(r.y - 163 * K)}px;width:${r.w}px">${rallyMossa(mossa, t, p, r.w, 'sc' + nome)}</div>`; }
    if (sc.davanti) h += sc.davanti(t);
    if (o.gancio !== false) {
      const k = E.outBack(seg(t, .15, .5), 1.6);
      h += `<div style="position:absolute;left:60px;right:60px;top:150px;transform:scale(${n(k * 1000) / 1000}) rotate(-2deg);transform-origin:0 50%">` +
        `<div style="display:table;font:700 30px/1 'IBM Plex Mono',monospace;letter-spacing:.06em;color:${ink};background:${Y};border:6px solid ${ink};border-radius:12px;padding:10px 16px">${sc.titolo.toUpperCase()}</div>` +
        `<div style="margin-top:16px;display:inline-block;font:800 66px/1.08 'Bricolage Grotesque',sans-serif;letter-spacing:-.025em;color:${ink};background:#fff;border:7px solid ${ink};border-radius:24px;box-shadow:0 10px 0 ${ink};padding:18px 26px">${sc.gancio}</div></div>`;
    }
    return h;
  };
})();
