// ============================================================================
// Rally · libreria delle mosse nuove e dei costumi (12 dicembre 2026). Si carica DOPO rally4.js.
// 62 mosse in tre gruppi: le prime 8 (corsa ... ombrello), 27 tra reazioni, oggetti e movimento (7 con un costume)
// e 27 mosse "virali" con un costume ciascuna. 34 costumi in tutto (window.RALLY_COSTUMI); qualsiasi mossa può indossarne uno.
//   rallyMossa(nome, t, { costume }, larghezza, uid) -> SVG di Rally (posa, oggetto in mano, costume, effetti attorno)
//   conCostume(nome, t, () => svg)                    -> fa indossare un costume a un disegno qualsiasi di Rally
// Elenchi: MOSSE_NUOVE, MOSSE_NUOVE_2, MOSSE_NUOVE_3. Nel TG: VIDEO.mosse e VIDEO.costume (vedi LEGGIMI.md). Anteprima: mosse.html.
// ============================================================================
// ============================================================================
// Rally · mosse nuove (12 dicembre 2026): corsa, arrampicata, scivolata, aggrappato, equilibrio, caduta, bandierina, ombrello.
// Si carica DOPO rally4.js. Aggiunge i clip con R4M.define e due oggetti da tenere in mano (bandierina, ombrello).
// Per disegnare una mossa con il suo oggetto: rallyMossa(nome, t, parametri, larghezza, uid) -> stringa SVG.
// Convenzioni del rig (verificate su un foglio di prova):
//   frontale: aL + / aR - alzano le braccia (oltre ~120 il braccio corto non sale più); eL/eR piegano i gomiti;
//             lL + / lR - allargano le gambe; yL/yR negativi sollevano i piedi; rot + fa cadere verso destra (perno ai piedi)
//   profilo (P.yaw = 2, guarda a destra): aL - porta avanti il braccio vicino, eL - lo piega in su;
//             lL/lR + portano il piede indietro, - in avanti; rot + inclina in avanti
// ============================================================================
(function () {
  const E = R4M.ease, S = Math.sin, Co = Math.cos, PI = Math.PI, TAU = 2 * PI;
  const clamp = (x, a, b) => x < a ? a : x > b ? b : x, seg = (t, a, b) => clamp((t - a) / (b - a), 0, 1);
  const lerp = (a, b, k) => a + (b - a) * k;
  const look = (P, dx, dy) => { P.look = [1 + dx, 1.2 + dy]; };
  const blinkAt = (P, t, t0) => { const x = t - t0; if (x > 0 && x < .17) P.blink = Math.max(P.blink, x < .07 ? x / .07 : 1 - (x - .07) / .1); };

  // ---------- oggetti ----------
  // coordinate dell'oggetto: (0,0) = centro dello zoccolo che lo stringe; y negativa = verso l'alto
  R4_ITEMS.flag = {
    upright: true, at: 'grip', hoof: 'grip', dx: 0, dy: 0, toe: [1.4, -0.4],
    svg: '<g class="r4-flag">' +
      '<rect x="-1.6" y="-80" width="3.2" height="94" rx="1.6" fill="#8A5530"/><rect x="-1.6" y="-80" width="1.4" height="94" fill="#B27445"/>' +
      '<path d="M1.6 -78 C12 -82 22 -74 40 -78 L40 -50 C22 -46 12 -54 1.6 -50 Z" fill="#E0A21E"/>' +
      '<path d="M1.6 -78 C12 -82 22 -74 40 -78 L40 -70 C22 -66 12 -74 1.6 -70 Z" fill="#F7C948"/>' +
      '<path d="M12 -56 L28 -70 M21 -71 L28.6 -70.4 L27.6 -62.8" fill="none" stroke="#1F9E5C" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<circle cx="0" cy="-82" r="3.4" fill="#F2C440"/><circle cx="-0.9" cy="-83" r="1.3" fill="#FFF1B8"/></g>'
  };
  R4_ITEMS.umbrella = {
    upright: true, at: 'grip', hoof: 'grip', dx: 0, dy: 0, toe: [1.4, -0.4],
    svg: '<g class="r4-umbrella">' +
      '<path d="M0 8 V14 C0 19 -6 19 -6 14" fill="none" stroke="#6B3A1E" stroke-width="3" stroke-linecap="round"/>' +
      '<rect x="-1.2" y="-70" width="2.4" height="80" fill="#4A4F5A"/>' +
      '<path d="M-52 -64 C-48 -96 48 -96 52 -64 C44 -69 35 -69 26 -64 C17 -69 9 -69 0 -64 C-9 -69 -17 -69 -26 -64 C-35 -69 -44 -69 -52 -64 Z" fill="#FF8FA6"/>' +
      '<path d="M-26 -64 C-24 -88 -10 -94 0 -94 C-8 -88 -10 -76 0 -64 C-9 -69 -17 -69 -26 -64 Z" fill="#7EE0B5"/>' +
      '<path d="M26 -64 C24 -88 10 -94 0 -94 C8 -88 10 -76 0 -64 C9 -69 17 -69 26 -64 Z" fill="#7EE0B5"/>' +
      '<path d="M-46 -72 C-40 -88 -24 -92 -14 -92" fill="none" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round" opacity=".55"/>' +
      '<circle cx="0" cy="-96" r="2.6" fill="#4A4F5A"/></g>'
  };
  const HOLD = {
    bandierina: (t) => t < 1.05 ? { R: { item: 'flag', scale: 1.15 } } : null,   // dopo 1,05 s la bandierina è piantata: la disegna la scena
    ombrello: () => ({ R: { item: 'umbrella', scale: 1.25 } })
  };
  window.rallyMossa = function (nome, t, p, w, uid) {
    const ps = R4M.pose(nome, t, p || {});
    const h = HOLD[nome] && HOLD[nome](t, p || {});
    if (h) ps.o.hold = Object.assign({}, ps.o.hold || {}, h);
    return R4M.svg(ps, w, uid);
  };
  window.PRESA = [80, 51];   // punto di presa di «aggrappato» nelle coordinate del personaggio (misurato sul disegno)
  window.MOSSE_NUOVE = ['corsa', 'arrampicata', 'scivolata', 'aggrappato', 'equilibrio', 'caduta', 'bandierina', 'ombrello'];

  // ---------- 1. corsa: di profilo, passo lungo, fase di volo, braccia piegate che pompano, orecchie e coda all'indietro ----------
  R4M.define('corsa', {
    dur: .48, cyclic: true, mood: 'happy', fn(P, t, p) {
      const T = p.period || .48, u = ((t / T) % 1 + 1) % 1, ph = TAU * u;
      P.yaw = 2;
      P.lL = 40 * S(ph); P.lR = -40 * S(ph);
      P.yL = -9 * Math.max(0, Co(ph)); P.yR = -9 * Math.max(0, -Co(ph));
      P.y += -11 * Math.abs(S(ph)) + 3;                                   // in volo quando le gambe sono aperte
      const c2 = Co(2 * ph); P.sy *= 1 - .05 * c2; P.sx *= 1 + .025 * c2;  // schiacciato all'appoggio, allungato in volo
      P.rot += 11 + 2 * S(2 * ph - .6);
      P.aL += -55 * S(ph - .3); P.eL = -80 + 15 * S(ph); P.aR += 45 * S(ph - .3); P.eR = 70;
      P.uRot += 2 * S(2 * ph); P.hDy += 1.6 * Co(2 * ph - .8); P.hRot += -5 + 2 * S(2 * ph - 1.2);
      P.earL += -26 + 8 * S(2 * ph); P.earR += -26 + 8 * S(2 * ph - .5);
      P.tail += 34 + 14 * S(2 * ph); P.tailTip += 22 * S(2 * ph - 1.4);
      P.shadow = 1 - .35 * Math.abs(S(ph));
      if ((t % 1.6) < .5) P.mouth = 'O'; else P.mouth = 'E';             // ansima e sorride
      blinkAt(P, t % 2.3, 1.2);
    }
  });

  // ---------- 2. arrampicata: di profilo, molto inclinato, una mano dopo l'altra, sforzo ----------
  R4M.define('arrampicata', {
    dur: 1.1, cyclic: true, mood: 'nervous', fn(P, t, p) {
      const T = p.period || 1.1, u = ((t / T) % 1 + 1) % 1, ph = TAU * u;
      P.yaw = 2;
      const a = .5 + .5 * S(ph), b = 1 - a;                               // braccio vicino avanti (a) e lontano avanti (b)
      P.aL += lerp(-20, -92, E.smooth(a)); P.eL = lerp(-75, -10, E.smooth(a));
      P.aR += lerp(-20, 60, E.smooth(b)); P.eR = lerp(40, 10, E.smooth(b));
      P.lL = 30 * S(ph + PI); P.lR = -30 * S(ph + PI);                    // le gambe spingono in opposizione
      P.yL = -7 * Math.max(0, S(ph)); P.yR = -7 * Math.max(0, -S(ph));
      P.rot += 24 + 3 * S(2 * ph); P.y += -4 * Math.abs(S(ph)) + 2;
      P.sy *= 1 - .03 * Co(2 * ph); P.hRot += -10 + 2 * S(2 * ph); P.hDy += 1;
      P.earL += -10 + 6 * S(2 * ph); P.earR += -10 + 6 * S(2 * ph);
      P.tail += 10 + 10 * S(ph); P.tailTip += 14 * S(ph - 1);
      P.mouth = (u < .5) ? 'M' : 'E';                                     // denti stretti, poi uno sbuffo
      look(P, 1.5, -2.5);
    }
  });

  // ---------- 3. scivolata: seduto con le gambe avanti, braccia su, orecchie al vento, vibra ----------
  R4M.define('scivolata', {
    dur: 2, cyclic: true, mood: 'celebrating', fn(P, t) {
      P.yaw = 2; P.fx = false;
      P.lL = -78; P.lR = -70; P.yL = -2; P.yR = 0; P.y += 15;
      P.rot += -6 + 1.2 * S(t * 47);                                     // vibra sullo scivolo
      P.y += .9 * S(t * 61);
      P.aL += -82 + 14 * S(t * 9); P.eL = -30 + 12 * S(t * 9 - 1);
      P.aR += 70 + 12 * S(t * 9 + 1); P.eR = 20;
      P.hRot += -6 + 2 * S(t * 5); P.hDy += -1;
      P.earL += -38 + 10 * S(t * 23); P.earR += -38 + 10 * S(t * 23 + .7);
      P.tail += 55 + 12 * S(t * 19); P.tailTip += 25 * S(t * 19 - 1);
      P.mouth = 'A';
      P.shadow = .7;
    }
  });

  // ---------- 4. aggrappato: appeso con la mano destra, l'altra mano e le gambe scalciano ----------
  // si tiene con tutte e due le mani a una linea che passa davanti al muso; la scena lo fa oscillare attorno alla presa (window.PRESA)
  R4M.define('aggrappato', {
    dur: 2.4, cyclic: true, mood: 'nervous', fn(P, t) {
      const st = 1.5 * S(t * 6.2);                                        // le mani stringono la linea davanti al muso
      P.fL = P.fR = 1; P.pose = { name: 'festeggia', w: 1 };
      P.aL = 124 + st; P.aR = -124 - st; P.eL = 22; P.eR = -22;
      P.lL = 14 * S(t * 7.4); P.lR = -14 * S(t * 7.4 + 1.6); P.yL = -4 * Math.max(0, S(t * 7.4)); P.yR = -4 * Math.max(0, S(t * 7.4 + 1.6));
      P.sy *= 1.05; P.sx *= .97;                                          // si allunga un po' perché è appeso
      P.uRot += 3 * S(t * 3); P.hRot += 6 + 3 * S(t * 3 - .5); P.hDy += -1.5;
      P.earL += 10 * S(t * 6); P.earR += 10 * S(t * 6 + 1);
      P.tail += 20 * S(t * 4); P.tailTip += 20 * S(t * 4 - 1);
      const u = t % 2.4; if (u > 1.2 && u < 1.9) { P.mood = 'surprised'; P.mouth = 'O'; }
      look(P, 1, -3.5);
      P.shadow = 0;
    }
  });

  // ---------- 5. equilibrio: su un piede, braccia larghe, oscilla e si riprende ----------
  R4M.define('equilibrio', {
    dur: 3.2, cyclic: true, mood: 'nervous', fn(P, t) {
      const sw = S(TAU * t / 3.2) + .35 * S(TAU * t * 1.3);              // oscillazione irregolare
      P.rot += 9 * sw; P.hRot += -9 * sw; P.uRot += -3 * sw;
      P.aL += 84 - 26 * sw; P.aR += -84 - 26 * sw; P.eL = 12 + 8 * S(t * 5); P.eR = -12 - 8 * S(t * 5 + 1);
      P.yR = -13; P.lR = -22 - 8 * sw;                                    // la gamba alzata fa da contrappeso
      P.lL = 4 * sw;
      P.tail += -30 * sw; P.tailTip += -25 * sw;
      P.earL += 10 * sw; P.earR += -10 * sw;
      if (Math.abs(sw) > 1) { P.mood = 'surprised'; P.mouth = 'O'; } else if (Math.abs(sw) < .4) P.mood = 'happy';
      look(P, -2.5 * sw, 1);
    }
  });

  // ---------- 6. caduta e rialzata: inciampa, cade di lato, stordito, si rialza con un rimbalzo e si spolvera ----------
  R4M.define('caduta', {
    dur: 4.2, mood: 'happy', fn(P, t) {
      const tr = E.bump(seg(t, 0, .45));                                  // inciampa: un piede resta indietro, braccia all'aria
      P.lR = -20 * tr; P.yR = -8 * tr; P.aL += 70 * tr; P.aR += -70 * tr; P.rot += 8 * tr;
      if (t > .1 && t < .45) { P.mood = 'surprised'; P.mouth = 'O'; }
      const fa = E.in(seg(t, .35, .72));                                  // cade di lato
      const up = E.outBack(seg(t, 1.9, 2.4), 1.6);                        // si rialza
      const giu = fa * (1 - up);
      const rb = t > .72 && t < 1.9 ? Math.exp(-(t - .72) * 9) * S(TAU * 2.2 * (t - .72)) : 0;
      P.rot += 86 * giu - 7 * rb; P.y += -42 * giu;                       // da sdraiato il fianco poggia a terra, non ci sprofonda
      P.sy *= 1 - .12 * E.bump(seg(t, .7, .85));
      if (t >= .45 && t < 2.0) {
        P.mood = 'dizzy'; P.fx = false;
        P.aL += 40 * giu; P.aR += -40 * giu; P.lL = 10 * S(t * 9) * giu; P.lR = -10 * S(t * 9 + 1) * giu;   // gambe che scalciano piano
        P.hRot += 8 * S(t * 4);
      }
      const ri = E.bump(seg(t, 2.25, 2.55)); P.sy *= 1 - .1 * ri; P.sx *= 1 + .06 * ri;   // atterra in piedi
      const sp = seg(t, 2.6, 3.6);                                        // si spolvera: le mani battono sulla pancia
      if (sp > 0 && sp < 1) { const k = S(sp * TAU * 3); P.aL += 30 + 20 * k; P.eL = -70 - 20 * k; P.aR += -30 + 20 * k; P.eR = 70 - 20 * k; P.fL = P.fR = 1; P.hRot += 4 * S(sp * TAU * 1.5); }
      if (t >= 3.6) { P.mood = 'smug'; P.aL += 6; P.aR -= 6; }
      if (t > 2.3 && t < 2.6) P.mood = 'happy';
      P.shadow = 1 - .5 * giu;
    }
  });

  // ---------- 7. bandierina: la alza, carica, la pianta con un colpo, poi festeggia fiero ----------
  // la bandierina resta in mano fino a 1,05 s; da lì la scena la disegna piantata a destra dei piedi (vedi catalogo)
  R4M.define('bandierina', {
    dur: 3.4, mood: 'happy', fn(P, t) {
      const su = E.outBack(seg(t, 0, .35), 1.4);                           // la alza
      const ca = E.inOut(seg(t, .35, .75));                               // carica: si abbassa e porta la bandierina in alto
      const pi = E.in(seg(t, .75, .95));                                  // la pianta
      const lascia = E.inOut(seg(t, 1.05, 1.45));
      P.aR += lerp(lerp(-20, -112, su), -40, pi) * (1 - lascia) + (-8) * lascia; P.eR = lerp(32 * su, 8, pi) * (1 - lascia);
      P.fR = t < 1.05 ? 1 : 0;
      P.sy *= 1 - .08 * ca * (1 - pi) - .14 * E.bump(seg(t, .92, 1.15)); P.sx *= 1 + .05 * ca * (1 - pi);
      P.rot += 10 * pi * (1 - lascia); P.hRot += -4 * ca + 6 * pi * (1 - lascia);
      if (t > .9 && t < 1.2) { P.mood = 'surprised'; P.mouth = 'O'; }
      const fi = seg(t, 1.45, 3.4);                                       // fiero: petto in fuori, mani sui fianchi, un salto
      if (fi > 0) {
        const k = E.outBack(seg(t, 1.45, 1.8), 1.3);
        P.pose = { name: 'maniFianchi', w: k }; P.aL += 13 * k; P.aR += -13 * k; P.eL = -50 * k; P.eR = 50 * k;
        P.uSy *= 1 + .03 * k; P.hRot += -4 * k; P.mood = 'smug';
        const sa = seg(t, 2.3, 2.8); if (sa > 0 && sa < 1) { P.y += -26 * 4 * sa * (1 - sa); P.mood = 'celebrating'; P.fx = false; }
        P.tail += 18 * S(t * 6);
      }
    }
  });

  // ---------- 8. ombrello: plana appeso all'ombrello, dondola, gambe a penzoloni, tranquillo ----------
  R4M.define('ombrello', {
    dur: 2.6, cyclic: true, mood: 'happy', fn(P, t) {
      const sw = S(TAU * t / 2.6);
      P.aR = -112; P.eR = 30;
      P.aL += 30 + 10 * S(TAU * t / 2.6 - .8); P.eL = 15;
      P.rot += 6 * sw; P.hRot += -3 * sw + 3; P.uRot += -2 * sw;
      P.lL = 10 + 6 * S(TAU * t / 1.3); P.lR = -10 - 6 * S(TAU * t / 1.3 + 1); P.yL = -3; P.yR = -3;
      P.y += -3 * S(TAU * t / 1.3);
      P.tail += 18 * S(TAU * t / 2.6 + 1); P.tailTip += 20 * S(TAU * t / 2.6);
      P.earL += 8 * sw; P.earR += -8 * sw;
      P.shadow = 0;
      look(P, 2 * sw, -1);
      blinkAt(P, t % 2.6, 1.9);
    }
  });
})();

// ============================================================================
// Rally · secondo gruppo di mosse (12 dicembre 2026): 27 mosse, 7 con un costume. Si carica dopo rally4.js e mosse.js.
// Aggiunge: le pose pronte di R4_POSES usabili dentro i clip (usaPosa), i costumi (testa, corpo, schiena),
// gli effetti attorno a Rally (cuori, Zzz, nuvoletta, scintille...) e la versione completa di rallyMossa.
//   rallyMossa(nome, t, { costume: 're', ... }, larghezza, uid)   qualsiasi mossa può indossare qualsiasi costume
// ============================================================================
(function () {
  const E = R4M.ease, S = Math.sin, Co = Math.cos, PI = Math.PI, TAU = 2 * PI;
  const clamp = (x, a, b) => x < a ? a : x > b ? b : x, seg = (t, a, b) => clamp((t - a) / (b - a), 0, 1);
  const lerp = (a, b, k) => a + (b - a) * k, bump = E.bump;
  const n1 = (x) => Math.round(x * 10) / 10;
  const look = (P, dx, dy) => { P.look = [1 + dx, 1.2 + dy]; };
  const blinkAt = (P, t, t0) => { const x = t - t0; if (x > 0 && x < .17) P.blink = Math.max(P.blink, x < .07 ? x / .07 : 1 - (x - .07) / .1); };
  // una posa pronta (R4_POSES) dentro un clip, con peso w: braccia, gomiti, testa, sguardo; oggetti e scorci li aggiunge rallyMossa
  function usaPosa(P, nome, w) {
    const Q = R4_POSES[nome]; if (!Q || w <= 0) return;
    const ar = Q.armRot || {}, el = Q.elbow || {}, hd = Q.head || {};
    if (ar.L != null) P.aL += ar.L * w; if (ar.R != null) P.aR += ar.R * w;
    if (el.L != null) P.eL = lerp(P.eL || 0, el.L, w); if (el.R != null) P.eR = lerp(P.eR || 0, el.R, w);
    if (Q.armsFront && w > .5) { if (Q.armsFront.L) P.fL = 1; if (Q.armsFront.R) P.fR = 1; }
    P.hDx += (hd.dx || 0) * w; P.hDy += (hd.dy || 0) * w; P.hRot += (hd.rot || 0) * w;
    if (w > .5) { if (Q.look) P.look = Q.look.slice(); if (Q.mood) P.mood = Q.mood; if (Q.mouth) P.mouth = Q.mouth; }
    if (!P._posa || w > P._posa.w) P._posa = { nome, w };
  }

  // ---------- oggetti nuovi ----------
  R4_ITEMS.wand = { upright: true, at: 'grip', hoof: 'grip', dx: 0, dy: 0, rot: 30, toe: [1.4, -0.4],
    svg: '<g><rect x="-1.6" y="-40" width="3.2" height="48" rx="1.6" fill="#3B2A4A"/><rect x="-1.6" y="-40" width="1.3" height="48" fill="#6B5280"/>' +
      '<path d="M0 -55 L3.6 -45.6 L13.4 -45.4 L5.6 -39.4 L8.4 -30 L0 -35.6 L-8.4 -30 L-5.6 -39.4 L-13.4 -45.4 L-3.6 -45.6 Z" fill="#F7C948"/>' +
      '<path d="M0 -51 L2.4 -45 L0 -42 Z" fill="#FFF1B8"/></g>' };
  R4_ITEMS.lens = { upright: true, at: 'grip', hoof: 'grip', dx: 0, dy: 0, rot: -20, toe: [1.4, -0.4],
    svg: '<g><rect x="-2.4" y="-6" width="4.8" height="22" rx="2.4" fill="#6B3A1E"/><circle cx="0" cy="-20" r="15" fill="#3A3F4B"/>' +
      '<circle cx="0" cy="-20" r="11.6" fill="#BFE6FF" opacity=".75"/><path d="M-7 -25 C-5 -29 -1 -31 3 -30" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/></g>' };
  R4_ITEMS.mic = { upright: true, at: 'grip', hoof: 'grip', dx: 0, dy: 0, rot: 10, toe: [1.4, -0.4],
    svg: '<g><rect x="-3" y="-8" width="6" height="22" rx="3" fill="#2A2E38"/><circle cx="0" cy="-14" r="8" fill="#4A4F5A"/><circle cx="-2" cy="-16" r="3" fill="#8C93A3"/></g>' };

  // ---------- costumi: pezzi SVG nelle coordinate del personaggio (vista frontale) ----------
  // testa: centro ~ (80,55), cima del ciuffo ~ y 12, corna ai lati in alto, occhi ~ (62,50) e (98,50), muso 70-95
  // corpo: pancia ~ (80,111); schiena (dietro a tutto) per mantelli e zaini. t serve per far ondeggiare i mantelli.
  const mantello = (t, col, scuro, orlo) => { const w = 6 * S(t * 4.2), w2 = 5 * S(t * 4.2 + 1.3);
    return `<path d="M46 84 C30 110 ${22 + w} 138 ${16 + w2} 166 C40 ${160 + w} 60 ${170 + w2} 80 ${166 + w} C100 ${170 - w2} 120 ${160 - w} ${144 - w2} 166 C${138 - w} 138 130 110 114 84 Z" fill="${col}"/>` +
      `<path d="M46 84 C34 104 ${28 + w} 128 ${24 + w2} 150 C36 140 50 110 58 88 Z" fill="${scuro}" opacity=".6"/>` +
      (orlo ? `<path d="M${16 + w2} 166 C40 ${160 + w} 60 ${170 + w2} 80 ${166 + w} C100 ${170 - w2} 120 ${160 - w} ${144 - w2} 166" fill="none" stroke="${orlo}" stroke-width="7" stroke-linecap="round"/>` : ''); };
  const COSTUMI = {
    supereroe: (t) => ({
      back: mantello(t, '#E8414F', '#A82432'),
      body: '<circle cx="80" cy="108" r="15" fill="#F7C948" stroke="#1A1A1A" stroke-width="2.6"/><path d="M72 114 L86 100 M80 99.6 L86.6 99.4 L86.4 106" fill="none" stroke="#1F9E5C" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>',
      head: '<path fill-rule="evenodd" fill="#1F4FBF" d="M36 46 C40 36 60 34 80 40 C100 34 120 36 124 46 C126 56 118 62 106 62 C96 62 90 57 80 56 C70 57 64 62 54 62 C42 62 34 56 36 46 Z M62 39 A11 11 0 1 0 62.1 39 Z M98 39 A11 11 0 1 0 98.1 39 Z"/>' +
        '<path d="M36 46 C30 44 24 48 20 54 C26 52 32 52 37 52 Z M124 46 C130 44 136 48 140 54 C134 52 128 52 123 52 Z" fill="#1F4FBF"/>' }),
    re: (t) => ({
      back: mantello(t * .5, '#B4233A', '#7E1626', '#F4F1E8'),
      body: '<path d="M44 86 C58 96 102 96 116 86 L118 94 C102 104 58 104 42 94 Z" fill="#F4F1E8"/><circle cx="58" cy="96" r="2" fill="#1A1A1A"/><circle cx="80" cy="99" r="2" fill="#1A1A1A"/><circle cx="102" cy="96" r="2" fill="#1A1A1A"/>',
      head: '<path d="M54 22 L56 4 L66 14 L74 0 L80 12 L86 0 L94 14 L104 4 L106 22 Z" fill="#F2C440"/><path d="M54 22 L106 22 L106 17 L54 17 Z" fill="#C4931C"/>' +
        '<circle cx="74" cy="2" r="3" fill="#E8414F"/><circle cx="86" cy="2" r="3" fill="#2E9BE8"/><circle cx="80" cy="18.5" r="2.6" fill="#1F9E5C"/>' }),
    mago: (t) => ({
      back: mantello(t * .7, '#4B3A8C', '#2E2260'),
      head: `<path d="M44 26 C60 18 100 18 116 26 C100 32 60 32 44 26 Z" fill="#3A2C70"/><path d="M58 24 C64 0 72 -26 ${86 + 4 * S(t * 3)} -44 C88 -20 96 4 104 24 Z" fill="#5A46A8"/>` +
        '<path d="M70 4 l2 5 l5 .4 l-4 3 l1.4 5 l-4.4 -2.8 l-4.4 2.8 l1.4 -5 l-4 -3 l5 -.4 Z" fill="#F7C948"/><circle cx="90" cy="-8" r="2.4" fill="#F7C948"/><circle cx="84" cy="14" r="1.8" fill="#F7C948"/>' }),
    detective: () => ({
      head: '<path d="M40 28 C44 6 116 6 120 28 C108 22 52 22 40 28 Z" fill="#8A6A44"/><path d="M40 28 C30 30 26 34 28 38 C36 34 46 31 56 30 Z M120 28 C130 30 134 34 132 38 C124 34 114 31 104 30 Z" fill="#6E5232"/>' +
        '<path d="M48 18 C60 12 100 12 112 18" fill="none" stroke="#5A4128" stroke-width="2.4"/><path d="M60 9 L100 9" stroke="#A88660" stroke-width="2" stroke-dasharray="3 3"/>' }),
    astronauta: (t) => ({
      back: '<rect x="44" y="82" width="72" height="56" rx="12" fill="#D9DEE8" stroke="#8C93A3" stroke-width="3"/><rect x="56" y="92" width="14" height="8" rx="3" fill="#E8414F"/><rect x="90" y="92" width="14" height="8" rx="3" fill="#7EE0B5"/>',
      body: '<path d="M46 92 C60 100 100 100 114 92 L112 100 C98 108 62 108 48 100 Z" fill="#D9DEE8" stroke="#8C93A3" stroke-width="2"/>',
      head: `<circle cx="80" cy="54" r="64" fill="#BFE6FF" opacity=".28"/><circle cx="80" cy="54" r="64" fill="none" stroke="#E8F4FF" stroke-width="5"/>` +
        `<path d="M40 22 C52 6 72 0 92 2" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".8"/><circle cx="118" cy="${n1(24 + 2 * S(t * 2))}" r="4" fill="#fff" opacity=".7"/>` }),
    babbo: () => ({
      body: '<rect x="38" y="122" width="84" height="12" rx="4" fill="#2A2E38"/><rect x="72" y="119" width="16" height="18" rx="3" fill="none" stroke="#F2C440" stroke-width="4"/>',
      head: '<path d="M44 26 C56 10 104 10 116 26 C120 6 140 -10 150 -2 C146 -12 120 -20 98 -14 C70 -22 50 -6 44 26 Z" fill="#D7263D"/><path d="M118 26 C126 6 140 -6 150 -2" fill="none" stroke="#A81B2E" stroke-width="3"/>' +
        '<rect x="40" y="20" width="80" height="13" rx="6.5" fill="#F4F1E8"/><circle cx="152" cy="0" r="9" fill="#F4F1E8"/>' +
        '<path d="M50 84 C46 104 58 126 80 132 C102 126 114 104 110 84 C104 96 94 100 80 98 C66 100 56 96 50 84 Z" fill="#F4F1E8"/><path d="M62 104 C68 112 74 116 80 118 M98 104 C92 112 86 116 80 118" fill="none" stroke="#D8D2C2" stroke-width="2"/>' }),
    dj: (t) => ({
      head: '<path d="M24 60 C20 10 140 10 136 60" fill="none" stroke="#2A2E38" stroke-width="9" stroke-linecap="round"/><path d="M24 60 C20 10 140 10 136 60" fill="none" stroke="#4A4F5A" stroke-width="3" stroke-linecap="round"/>' +
        `<rect x="10" y="44" width="22" height="34" rx="10" fill="#2A2E38"/><rect x="128" y="44" width="22" height="34" rx="10" fill="#2A2E38"/><rect x="14" y="50" width="6" height="22" rx="3" fill="${S(t * 12) > 0 ? '#7EE0B5' : '#FF8FA6'}"/><rect x="140" y="50" width="6" height="22" rx="3" fill="${S(t * 12) > 0 ? '#FF8FA6' : '#7EE0B5'}"/>` })
  };
  window.RALLY_COSTUMI = Object.keys(COSTUMI);   // si aggiorna quando altri gruppi aggiungono costumi (RALLY_REG)

  // ---------- effetti attorno a Rally (coordinate del personaggio, sopra il disegno) ----------
  const cuore = (x, y, s, o) => `<path transform="translate(${n1(x)} ${n1(y)}) scale(${n1(s * 10) / 10})" d="M0 6 C-10 -2 -8 -12 0 -7 C8 -12 10 -2 0 6 Z" fill="#FF6B8B" stroke="#1A1A1A" stroke-width="1.6" opacity="${o.toFixed(2)}"/>`;
  const scintilla = (x, y, s, c) => `<path transform="translate(${n1(x)} ${n1(y)}) scale(${n1(s * 10) / 10})" d="M0 -8 L2 -2 L8 0 L2 2 L0 8 L-2 2 L-8 0 L-2 -2 Z" fill="${c || '#F7C948'}" stroke="#1A1A1A" stroke-width="1.2"/>`;
  const EXTRA = {
    pensa: (t) => { const k = E.outBack(seg(t, .4, .9), 1.5); if (k <= 0) return '';
      return `<g opacity="${Math.min(1, k).toFixed(2)}"><circle cx="128" cy="22" r="${n1(4 * k)}" fill="#fff" stroke="#1A1A1A" stroke-width="1.6"/><circle cx="138" cy="8" r="${n1(6 * k)}" fill="#fff" stroke="#1A1A1A" stroke-width="1.6"/>` +
        `<g transform="translate(152 -20) scale(${n1(k * 10) / 10})"><path d="M-26 6 C-34 -2 -26 -16 -14 -14 C-12 -26 6 -28 12 -18 C24 -24 36 -12 30 0 C38 8 26 20 14 14 C8 24 -10 22 -12 14 C-22 18 -32 14 -26 6 Z" fill="#fff" stroke="#1A1A1A" stroke-width="2"/>` +
        `<text x="0" y="5" text-anchor="middle" font-family="Bricolage Grotesque, sans-serif" font-weight="800" font-size="20" fill="#1A1A1A">${['?', '?!', '€?'][Math.floor(t / 1.2) % 3]}</text></g></g>`; },
    dorme: (t) => [0, 1, 2].map((i) => { const u = ((t * .5 + i / 3) % 1); return `<text x="${n1(112 + 22 * u + 4 * S(u * 9))}" y="${n1(30 - 50 * u)}" font-family="Bricolage Grotesque, sans-serif" font-weight="800" font-size="${n1(10 + 12 * u)}" fill="#E8F4FF" stroke="#1A1A1A" stroke-width="1.2" opacity="${(u < .15 ? u / .15 : 1 - (u - .15) / .85).toFixed(2)}">Z</text>`; }).join(''),
    abbraccio: (t) => [0, 1, 2, 3].map((i) => { const u = ((t * .45 + i / 4) % 1); return cuore(80 + (i % 2 ? 44 : -44) * (.6 + .4 * u) + 6 * S(u * 8 + i), 40 - 70 * u, .8 + .6 * u, u < .2 ? u / .2 : 1 - (u - .2) / .8); }).join(''),
    lancioMoneta: (t) => { const u = seg(t, .55, 1.55); if (u <= 0 || u >= 1) return '';
      const x = 60 + 6 * u, y = 66 - 150 * 4 * u * (1 - u), fl = Math.abs(Co(u * PI * 7));
      return `<g transform="translate(${n1(x)} ${n1(y)}) scale(${(.15 + .85 * fl).toFixed(2)} 1)"><circle r="10" fill="#C4931C"/><circle r="8.4" fill="#F2C440"/><text y="4" text-anchor="middle" font-size="11" font-weight="800" font-family="sans-serif" fill="#B07F12">€</text></g>`; },
    incantesimo: (t) => { const u = seg(t, 1.35, 2.4); if (u <= 0 || u >= 1) return '';
      return [0, 1, 2, 3, 4, 5, 6, 7].map((i) => { const a = i / 8 * TAU + .3, r = 10 + 60 * E.out(u); return scintilla(140 + Co(a) * r, -6 + S(a) * r, (1 - u) * 1.3, ['#F7C948', '#7EE0B5', '#FF8FA6', '#BFE6FF'][i % 4]); }).join(''); },
    surf: (t) => `<g transform="rotate(${n1(-3 + 4 * S(t * 5))} 80 168)"><ellipse cx="80" cy="168" rx="66" ry="7" fill="#1A1A1A"/><ellipse cx="80" cy="166" rx="64" ry="6" fill="#FF8FA6"/><path d="M24 166 H136" stroke="#fff" stroke-width="2.4" opacity=".8"/></g>`,
    dj: (t) => { const r = (t * 400) % 360; return `<rect x="-6" y="132" width="172" height="44" rx="8" fill="#2A2E38" stroke="#1A1A1A" stroke-width="3"/><rect x="-6" y="132" width="172" height="10" rx="5" fill="#4A4F5A"/>` +
      [34, 126].map((cx, i) => `<g transform="rotate(${n1(i ? -r : r)} ${cx} 140)"><ellipse cx="${cx}" cy="140" rx="26" ry="9" fill="#111"/><ellipse cx="${cx}" cy="140" rx="8" ry="3" fill="${i ? '#7EE0B5' : '#FF8FA6'}"/><path d="M${cx - 20} 138 h12" stroke="#666" stroke-width="1.4"/></g>`).join('') +
      [0, 1, 2, 3, 4].map((i) => `<rect x="${64 + i * 7}" y="${n1(168 - 4 - 8 * Math.abs(S(t * 9 + i)))}" width="4.6" height="${n1(4 + 8 * Math.abs(S(t * 9 + i)))}" fill="${i % 2 ? '#7EE0B5' : '#F7C948'}"/>`).join(''); },
    supereroe: (t) => { const u = seg(t, .55, 2.2); if (u <= 0) return ''; return [0, 1, 2].map((i) => `<path d="M${50 + i * 30} ${n1(180 + 20 * ((t * 3 + i * .3) % 1))} v${n1(24 + 10 * i % 20)}" stroke="#E8F4FF" stroke-width="4" stroke-linecap="round" opacity=".7"/>`).join(''); },
    pistole: (t) => [.55, 1.45].map((t0) => { const u = seg(t, t0, t0 + .35); if (u <= 0 || u >= 1) return ''; return scintilla(96 - 10 * u, 104 - 12 * u, 1.6 * (1 - u) + .4, '#F7C948'); }).join('')
  };

  // ---------- la funzione per disegnare: posa, oggetti in mano, costume, effetti ----------
  const HOLD = {
    bandierina: (t) => t < 1.05 ? { R: { item: 'flag', scale: 1.15 } } : null,
    ombrello: () => ({ R: { item: 'umbrella', scale: 1.25 } }),
    incantesimo: () => ({ R: { item: 'wand', scale: 1.3 } }),
    indaga: () => ({ R: { item: 'lens', scale: 1.2, rot: -10 } }),
    lancioMoneta: (t) => (t < .55 || t > 1.55) ? { L: { item: 'coin', scale: 1.3 } } : null
  };
  const COSTUME_MOSSA = { decollo: 'supereroe', salutoRegale: 're', incantesimo: 'mago', indaga: 'detective', galleggia: 'astronauta', ohOhOh: 'babbo', dj: 'dj' };
  const EXTRA_MOSSA = { pensa: 'pensa', dorme: 'dorme', abbraccio: 'abbraccio', lancioMoneta: 'lancioMoneta', incantesimo: 'incantesimo', surf: 'surf', dj: 'dj', decollo: 'supereroe', pistole: 'pistole' };
  // per tutto un episodio: il costume avvolge il disegno di Rally fatto da un'altra funzione (vedi tg.js, rallySVG)
  window.conCostume = function (nome, t, disegna) {
    const c = COSTUMI[nome] ? COSTUMI[nome](t) : null; if (!c) return disegna();
    const X0 = R3X; R3X = Object.assign({}, X0, { head: (X0.head || '') + (c.head || ''), body: (X0.body || '') + (c.body || ''), back: (X0.back || '') + (c.back || '') });
    try { return disegna(); } finally { R3X = X0; }
  };
  window.rallyMossa = function (nome, t, p, w, uid) {
    p = p || {};
    const ps = R4M.pose(nome, t, p), P = ps.raw;
    if (P._posa && P._posa.w > .5) {                                       // oggetti e scorci della posa pronta
      const Q = R4_POSES[P._posa.nome];
      ['hold', 'foreshorten', 'reach', 'hoof'].forEach((k) => { if (Q[k]) ps.o[k] = Object.assign({}, ps.o[k] || {}, Q[k]); });
    }
    if (P._o) Object.keys(P._o).forEach((k) => { ps.o[k] = Object.assign({}, ps.o[k] || {}, P._o[k]); });   // braccia più lunghe ecc. decise dal clip
    const h = HOLD[nome] && HOLD[nome](t, p);
    if (h) ps.o.hold = Object.assign({}, ps.o.hold || {}, h);
    if (HOLD[nome] && !h && ps.o.hold) { const k = nome === 'lancioMoneta' ? 'L' : 'R'; delete ps.o.hold[k]; }
    const cn = p.costume === undefined ? COSTUME_MOSSA[nome] : p.costume, c = cn && COSTUMI[cn] ? COSTUMI[cn](t) : null;
    const X0 = R3X;
    if (c) R3X = Object.assign({}, X0, { head: (X0.head || '') + (c.head || ''), body: (X0.body || '') + (c.body || ''), back: (X0.back || '') + (c.back || '') });
    let s; try { s = R4M.svg(ps, w, uid); } finally { R3X = X0; }
    const fx = EXTRA[EXTRA_MOSSA[nome]];
    if (fx) { const x = fx(t); if (x) s = s.replace(/<\/svg>\s*$/, `<g class="r4-fx">${x}</g></svg>`); }
    return s;
  };

  // ======================= le 27 mosse =======================
  const D = (nome, def) => R4M.define(nome, def);
  // --- reazioni ---
  D('annuisce', { dur: 2, cyclic: true, mood: 'happy', fn(P, t) {   // sì sì sì
    const k = S(TAU * t * 1.6); P.hDy += 3.2 * Math.max(0, k); P.hRot += 1.5 * k; P.uSy *= 1 - .01 * Math.max(0, k);
    P.mouth = 'M'; P.aL += 4 * S(t * 3); P.aR -= 4 * S(t * 3); blinkAt(P, t % 2, 1.4); } });
  D('noNo', { dur: 2.2, cyclic: true, mood: 'smug', fn(P, t) {      // no no: testa e ditino
    const k = S(TAU * t * 2.4); P.hRot += 9 * k; P.hDx += 1.5 * k;
    usaPosa(P, 'indicaSu', 1); P.aR += 14 * S(TAU * t * 2.4 + .6); P.mood = 'smug'; look(P, -2 * k, 0); P.mouth = 'M'; } });
  D('applauso', { dur: 1.2, cyclic: true, mood: 'celebrating', fn(P, t) {   // battimani
    const k = Math.pow(.5 + .5 * Co(TAU * t * 3.4), 3); P.fL = P.fR = 1; P.fx = false;   // k = 1: le mani si toccano davanti al petto
    P.aL += 122 + 30 * k; P.aR += -122 - 30 * k; P.eL = 30; P.eR = -30;                // applaude all'altezza del mento
    P._o = { foreshorten: { L: .6, R: .6 }, reach: { L: 1.3, R: 1.3 }, hoof: { L: 'front', R: 'front' } };
    P.y += -2 * Math.abs(S(TAU * t * 1.7)); P.hRot += 3 * S(TAU * t * .85); P.mouth = 'A'; } });
  D('manoInFaccia', { dur: 3, mood: 'sad', fn(P, t) {               // che disastro: si copre gli occhi, poi sbircia
    const k = E.inOut(seg(t, .15, .55)), sb = E.inOut(seg(t, 1.8, 2.2));
    usaPosa(P, sb > .5 ? 'sbircia' : 'copreOcchi', k); P.mood = sb > .5 ? 'nervous' : 'sad';
    P.hDy += 2 * k; P.uSy *= 1 - .02 * k; P.earL += -18 * k; P.earR += -18 * k; P.tail += 20 * k;
    P.rot += 1.5 * S(t * 3) * k; } });
  D('ballo', { dur: 2, cyclic: true, mood: 'celebrating', fn(P, t) { // ballo da discoteca: un braccio su, uno giù
    const b = Math.floor(t / .5) % 2, u = (t % .5) / .5, k = E.outBack(Math.min(1, u * 2.4), 1.6);
    const su = b ? 1 : 0; P.fx = false;
    P.aR += lerp(-20, -120, su ? k : 1 - k); P.eR = lerp(0, 10, k); P.aL += lerp(20, 120, su ? 1 - k : k); P.eL = 10;
    P._o = { reach: { L: 1.25, R: 1.25 } };
    P.rot += 7 * S(TAU * t); P.uRot += -4 * S(TAU * t); P.hRot += 6 * S(TAU * t * 2);
    P.y += -5 * Math.abs(S(TAU * t * 2)); P.yL = -6 * Math.max(0, S(TAU * t)); P.yR = -6 * Math.max(0, -S(TAU * t));
    P.tail += 20 * S(TAU * t * 2); P.mouth = 'A'; } });
  D('paura', { dur: 2.4, cyclic: true, mood: 'nervous', fn(P, t) {   // trema come una foglia
    const j = S(t * 70), j2 = S(t * 53 + 1);
    P.rot += 1.6 * j; P.hRot += 2 * j2; P.sy *= .96; P.uSy *= .97;
    usaPosa(P, 'bracciaIncrociate', .0); P.fL = P.fR = 1; P.aL += 40; P.aR += -40; P.eL = -95; P.eR = 95;
    P._o = { foreshorten: { L: .5, R: .5 }, hoof: { L: 'front', R: 'front' } };
    P.earL += -30 + 4 * j; P.earR += -30 + 4 * j2; P.tail += -10 + 6 * j;
    P.yL = -1.2 * Math.max(0, j); P.yR = -1.2 * Math.max(0, -j);
    P.mouth = 'M'; look(P, 3 * S(t * 2.6), 0); if ((t % 2.4) > 1.8) P.mood = 'surprised'; } });
  D('pensa', { dur: 3.6, cyclic: true, mood: 'thinking', fn(P, t) {  // pensa, con la nuvoletta
    usaPosa(P, 'pensa', 1); P.eR = (P.eR || 0) + 8 * Math.max(0, S(t * 9)) * (S(t * 1.2) > 0 ? 1 : 0);  // tamburella sul mento
    P.hRot += 5 + 2 * S(t * 1.1); P.rot += 1 * S(t * 1.1); P.tail += 12 * S(t * 2); look(P, 2.6, -3.4); } });
  D('dorme', { dur: 4, cyclic: true, mood: 'sleepy', fn(P, t) {      // si addormenta in piedi
    const b = S(TAU * t / 2); P.uSy *= 1 + .03 * b; P.uSx *= 1 - .012 * b;
    P.hDy += 5 + 1.5 * b; P.hRot += 8 + 2 * b; P.rot += 2 * S(TAU * t / 4);
    P.aL += -6; P.aR += 6; P.earL += -20; P.earR += -20; P.tail += 30; P.blink = 1; P.mouth = b > .3 ? 'O' : 'X'; } });
  D('pistole', { dur: 2.2, mood: 'wink', fn(P, t) {                 // occhiolino e "bang bang" con le dita
    const k = E.outBack(seg(t, .1, .45), 1.6); usaPosa(P, 'indicaCamera', k);
    [.55, 1.45].forEach((t0) => { const r = bump(seg(t, t0, t0 + .22)); P.aR += -18 * r; P.hRot += -4 * r; P.rot += -2 * r; if (r > .2) P.mouth = 'O'; });
    P.mood = t > .4 ? 'wink' : 'smug'; P.tail += 15 * S(t * 5); } });
  D('abbraccio', { dur: 3, cyclic: true, mood: 'love', fn(P, t) {   // si abbraccia da solo, con i cuori
    usaPosa(P, 'abbraccia', 1); P.mood = 'love';
    P.rot += 4 * S(TAU * t / 1.5); P.hRot += -6 * S(TAU * t / 1.5); P.uSy *= 1 + .02 * S(TAU * t / .75);
    P.tail += 18 * S(TAU * t); P.earL += 6 * S(TAU * t); P.earR += 6 * S(TAU * t); } });
  D('spallucce', { dur: 2.2, cyclic: true, mood: 'neutral', fn(P, t) {   // boh
    const k = bump(seg(t % 2.2, .2, 1.1)); usaPosa(P, 'scrollaSpalle', k);
    P.uSy *= 1 + .03 * k; P.hDy += -1.5 * k; P.hRot += -4 * k; P.mood = 'neutral'; P.mouth = 'M'; look(P, 1.5, -1); } });
  D('indicaSu', { dur: 2.6, mood: 'surprised', fn(P, t) {          // guarda lassù!
    const k = E.outBack(seg(t, .15, .5), 1.4); usaPosa(P, 'indicaSu', k);
    P.y += -6 * bump(seg(t, .15, .5)); P.mood = t < 1.2 ? 'surprised' : 'happy'; P.mouth = t < 1.2 ? 'O' : null;
    P.aR += 6 * S(t * 8) * seg(t, .5, 1); look(P, 3, -4); P.hRot += -4 * k; } });
  // --- con un oggetto ---
  D('telefono', { dur: 3.2, mood: 'happy', fn(P, t) {              // scorre il telefono... e sobbalza
    usaPosa(P, 'telefono', 1); P.eR = (P.eR || 0) + 5 * S(t * 11) * (t < 1.6 ? 1 : 0);
    const sh = seg(t, 1.6, 1.95); P.y += -12 * bump(sh); P.sy *= 1 + .06 * bump(sh);
    if (t > 1.6) { P.mood = 'surprised'; P.mouth = 'O'; P.earL += 20; P.earR += 20; P.look = [1, -1]; P.hDy += -3; } } });
  D('lancioMoneta', { dur: 2.3, mood: 'happy', fn(P, t) {          // testa o croce: lancia la moneta e la riprende
    usaPosa(P, 'moneta', 1); const c = bump(seg(t, .25, .6)); P.sy *= 1 - .06 * c; P.aL += -30 * bump(seg(t, .45, .7));
    look(P, -1, -4 * bump(seg(t, .55, 1.55))); P.hDy += -3 * bump(seg(t, .55, 1.55));
    if (t > 1.6) { P.mood = 'smug'; P.y += -8 * bump(seg(t, 1.6, 1.9)); } } });
  D('lavagna', { dur: 3, cyclic: true, mood: 'happy', fn(P, t) {   // spiega con la bacchetta
    usaPosa(P, 'insegna', 1); const tap = bump(seg(t % 1, .1, .35)); P.aR += -10 * tap; P.eR = (P.eR || 0) + 8 * tap;
    P.mouth = ['A', 'E', 'O', 'M', 'E', 'X'][Math.floor(t * 7) % 6]; P.hRot += 3 * S(t * 2.2); P.hDy += tap; } });
  // --- movimento ---
  D('stella', { dur: 1.3, cyclic: true, mood: 'celebrating', fn(P, t) {   // salto a stella
    const u = t % 1.3, pr = bump(seg(u, 0, .25)), fl = seg(u, .25, .85), air = u > .25 && u < .85, ld = u - .85;
    P.fx = false; P.sy *= 1 - .12 * pr; P.sx *= 1 + .07 * pr;
    if (air) { P.y += -48 * 4 * fl * (1 - fl); const st = bump(fl); P.aL += 115 * st; P.aR += -115 * st; P.eL = 10 * st; P.eR = -10 * st; P.lL = 32 * st; P.lR = -32 * st; P._o = { reach: { L: 1.3, R: 1.3 } }; }
    if (ld > 0) { const s = Math.exp(-ld * 9) * Co(TAU * 2.3 * ld); P.sy *= 1 - .12 * s; P.sx *= 1 + .07 * s; }
    P.shadow = 1 + P.y / 70; P.mouth = 'A'; } });
  D('piroetta', { dur: 1.8, mood: 'happy', fn(P, t) {              // giro completo su se stesso
    const k = E.inOut(seg(t, .2, 1.3)), q = k * 4;
    if (q < 1) { P.yaw = 2 * q; } else if (q < 2) { P.yaw = 2 * (2 - q); P.back = q > 1.5 ? 1 : 0; P.facing = q > 1.5 ? 'left' : 'right'; if (q > 1.5) P.yaw = 0; }
    else if (q < 3) { P.back = q < 2.5 ? 1 : 0; P.facing = 'left'; P.yaw = q < 2.5 ? 0 : 2 * (q - 2); }
    else { P.facing = 'left'; P.yaw = 2 * (4 - q); }
    P.y += -10 * bump(seg(t, .2, 1.3)); P.aL += 30 * bump(k); P.aR += -30 * bump(k);
    const ld = t - 1.3; if (ld > 0) { const s = Math.exp(-ld * 8) * Co(TAU * 2 * ld); P.sy *= 1 - .07 * s; P.sx *= 1 + .04 * s; P.rot += 3 * s; }
    if (t > 1.35) P.mood = 'celebrating', P.fx = false; } });
  D('moonwalk', { dur: 1.6, cyclic: true, mood: 'smug', fn(P, t) { // scivola all'indietro: un tallone su, l'altro piede striscia
    P.yaw = 2; const u = (t % .8) / .8, a = u < .5 ? u * 2 : 2 - u * 2, b = 1 - a;
    P.lL = lerp(-6, 18, a); P.yL = -7 * a; P.lR = lerp(18, -6, a); P.yR = -7 * b;
    P.rot += -5; P.uRot += -3; P.hRot += 3 * S(TAU * t / .8); P.aL += 30 * S(TAU * t / .8); P.eL = -40; P.aR += -20;
    P.tail += 14 * S(TAU * t / .8); P.mouth = 'M'; } });
  D('tuffo', { dur: 1.7, mood: 'happy', fn(P, t) {                 // si accuccia e si tuffa in avanti
    P.yaw = 2; const pr = E.inOut(seg(t, 0, .45)), lu = E.out(seg(t, .45, 1.1)), air = t > .45;
    P.sy *= 1 - .14 * pr * (air ? 0 : 1); P.sx *= 1 + .08 * pr * (air ? 0 : 1); P.y += 8 * pr * (air ? 0 : 1);
    P.aL += lerp(25 * pr, -100, lu); P.eL = lerp(-30 * pr, 0, lu); P.aR += lerp(-20 * pr, 40, lu);
    if (air) { P.rot += 78 * lu; P.y += -40 * bump(seg(t, .45, 1.6)); P.lL = 40 * lu; P.lR = 50 * lu; P.mood = t < 1.2 ? 'celebrating' : 'surprised'; P.fx = false; P.mouth = 'O'; }
    P.earL += -30 * lu; P.earR += -30 * lu; P.tail += 40 * lu; P.shadow = 1 - .5 * lu; } });
  D('surf', { dur: 2.4, cyclic: true, mood: 'celebrating', fn(P, t) {   // in piedi sulla tavola, in equilibrio sull'onda
    P.yaw = 2; P.fx = false; const w = S(TAU * t / 1.2);
    P.lL = -22; P.lR = 24; P.y += 6 - 3 * w; P.sy *= .94;
    P.aL += -75 + 15 * w; P.eL = -10; P.aR += 55 - 12 * w; P.rot += 4 + 5 * w; P.hRot += -4 * w;
    P.earL += -25 + 8 * S(t * 9); P.earR += -25 + 8 * S(t * 9 + 1); P.tail += 40 + 10 * S(t * 7); P.mouth = 'A'; P.shadow = 0; } });
  // --- con un costume ---
  D('decollo', { dur: 2.4, mood: 'smug', fn(P, t) {                // supereroe: si accuccia e parte, pugno al cielo
    const pr = E.inOut(seg(t, 0, .5)), go = E.out(seg(t, .5, 1.4));
    P.sy *= 1 - .12 * pr * (1 - go) + .08 * go; P.sx *= 1 + .07 * pr * (1 - go) - .05 * go; P.y += 6 * pr * (1 - go) - 70 * go;
    P.aR += lerp(-30 * pr, -125, go); P.eR = lerp(-40 * pr, -5, go); P.fR = go > .4 ? 1 : 0; P._o = { reach: { R: 1.35 } };
    P.aL += lerp(20 * pr, -8, go); P.lL = 8 * go; P.lR = -8 * go; P.yL = P.yR = -5 * go;
    P.hRot += -5 * go; P.mood = go > .2 ? 'smug' : 'proud'; P.shadow = 1 - .8 * go; P.tail += -20 * go; } });
  D('salutoRegale', { dur: 3, cyclic: true, mood: 'smug', fn(P, t) {   // il re: mento in su, saluto lento con la mano
    const k = E.inOut(seg(t, 0, .5)); P.aR += -88 * k; P.eR = -30 * k + 18 * S(TAU * t / 1.1) * k; P.fR = 1; P._o = { reach: { R: 1.15 } };
    P.hDy += -1.5; P.hRot += -5 + 2 * S(TAU * t / 3); P.uSy *= 1.02; P.aL += -6; P.mood = 'smug'; look(P, 1, -1.5); } });
  D('incantesimo', { dur: 2.8, mood: 'thinking', fn(P, t) {         // il mago: cerchi con la bacchetta, poi il colpo
    const c = seg(t, .2, 1.3), fl = E.outBack(seg(t, 1.3, 1.5), 2);
    P.aR += -70 - 28 * S(c * TAU * 2) * (1 - fl) - 40 * fl; P.eR = 30 * Co(c * TAU * 2) * (1 - fl) + 10 * fl; P._o = { reach: { R: 1.2 } };
    P.aL += 30 + 10 * S(t * 3); P.hRot += 4 * S(c * TAU * 2) * (1 - fl) - 4 * fl; P.y += -6 * bump(seg(t, 1.3, 1.8));
    if (t > 1.35) { P.mood = 'celebrating'; P.fx = false; } look(P, 2.5, -3); } });
  D('indaga', { dur: 2.4, cyclic: true, mood: 'thinking', fn(P, t) {   // il detective: in punta di piedi, lente sull'occhio
    const u = t % 2.4, s = S(TAU * u / 1.2);
    usaPosa(P, 'pensa', 1); P.aR += -6 + 6 * S(TAU * u / 2.4); P.mood = 'thinking';   // la lente sale davanti all'occhio
    P.rot += 6 + 2 * s; P.hDx += 2; P.hRot += 6 * S(TAU * u / 2.4);
    P.yL = -6 * Math.max(0, s); P.yR = -6 * Math.max(0, -s); P.y += -3; P.aL += 20 + 10 * s; P.eL = -30;
    look(P, 3 * S(TAU * u / 2.4), 1); P.tail += 10 * s; } });
  D('galleggia', { dur: 4, cyclic: true, mood: 'happy', fn(P, t) {   // l'astronauta: niente gravità, ruota piano
    const a = TAU * t / 4; P.rot += 12 * S(a); P.y += -10 - 8 * S(a * 2);
    P.aL += 50 + 25 * S(a + 1); P.aR += -50 - 25 * S(a + 2); P.eL = 20 * S(a); P.eR = -20 * S(a + 1);
    P.lL = 14 * S(a + .5); P.lR = -14 * S(a + 1.5); P.yL = -4 + 3 * S(a); P.yR = -4 + 3 * S(a + 2);
    P.tail += 25 * S(a * 1.5); P.earL += 14 * S(a); P.earR += 14 * S(a + 1); P.shadow = .4; P.mouth = 'E'; look(P, 2 * S(a), -1); } });
  D('ohOhOh', { dur: 2.4, cyclic: true, mood: 'celebrating', fn(P, t) {   // Babbo Natale: risata con la pancia che balla
    P.fx = false; const k = Math.abs(S(TAU * t * 1.25)); P.uSy *= 1 + .05 * k; P.uSx *= 1 - .02 * k; P.y += -3 * k;
    P.fL = P.fR = 1; P.aL += 30; P.aR += -30; P.eL = -95; P.eR = 95; P._o = { foreshorten: { L: .4, R: .4 }, hoof: { L: 'front', R: 'front' } };
    P.hRot += -6 + 3 * S(TAU * t * 1.25); P.hDy += -2; P.mouth = k > .5 ? 'O' : 'A'; P.tail += 20 * k; } });
  D('dj', { dur: 2, cyclic: true, mood: 'smug', fn(P, t) {          // il DJ: testa a tempo, una mano in cuffia, l'altra sul disco
    const b = Math.abs(S(TAU * t * 1)); P.hDy += 3 * b; P.hRot += 5 * S(TAU * t * .5); P.y += 2 * b;
    P.aR += -100; P.eR = 75; P.fR = 1; P._o = { reach: { R: 1.1 } };
    P.fL = 1; P.aL += 55 + 6 * S(t * 18); P.eL = -60 + 10 * S(t * 18); P.tail += 20 * S(TAU * t * 2); P.mood = t % 2 < 1 ? 'smug' : 'celebrating'; P.fx = false; } });

  // registri aperti: i gruppi successivi (mosse3) aggiungono costumi, oggetti in mano ed effetti
  window.RALLY_REG = { COSTUMI, HOLD, EXTRA, COSTUME_MOSSA, EXTRA_MOSSA, usaPosa, cuore, scintilla };
  window.MOSSE_NUOVE_2 = ['annuisce', 'noNo', 'applauso', 'manoInFaccia', 'ballo', 'paura', 'pensa', 'dorme', 'pistole', 'abbraccio', 'spallucce', 'indicaSu',
    'telefono', 'lancioMoneta', 'lavagna', 'stella', 'piroetta', 'moonwalk', 'tuffo', 'surf', 'decollo', 'salutoRegale', 'incantesimo', 'indaga', 'galleggia', 'ohOhOh', 'dj'];
})();

// ============================================================================
// Rally · terzo gruppo (12 dicembre 2026): 27 mosse "virali", ognuna con il suo costume (27 costumi nuovi).
// Si carica dopo il secondo gruppo: usa i registri RALLY_REG (costumi, oggetti in mano, effetti).
// ============================================================================
(function () {
  const RG = window.RALLY_REG, E = R4M.ease, S = Math.sin, Co = Math.cos, PI = Math.PI, TAU = 2 * PI;
  const clamp = (x, a, b) => x < a ? a : x > b ? b : x, seg = (t, a, b) => clamp((t - a) / (b - a), 0, 1);
  const lerp = (a, b, k) => a + (b - a) * k, bump = E.bump, n1 = (x) => Math.round(x * 10) / 10;
  const look = (P, dx, dy) => { P.look = [1 + dx, 1.2 + dy]; };
  const usaPosa = RG.usaPosa, scintilla = RG.scintilla, cuore = RG.cuore;
  const ink = '#1A1A1A';

  // ---------- oggetti in mano ----------
  const item = (nome, svg, o) => { R4_ITEMS[nome] = Object.assign({ upright: true, at: 'grip', hoof: 'grip', dx: 0, dy: 0, toe: [1.4, -0.4], svg }, o || {}); };
  item('spyglass', '<g><rect x="-4" y="-34" width="8" height="40" rx="3" fill="#8A5530"/><rect x="-5.5" y="-46" width="11" height="14" rx="3" fill="#C4931C"/><rect x="-3" y="4" width="6" height="8" rx="2" fill="#C4931C"/><ellipse cx="0" cy="-46" rx="5.5" ry="2" fill="#BFE6FF"/></g>', { rot: -55 });
  item('sword', '<g><path d="M-3 -70 L0 -78 L3 -70 L3 -10 L-3 -10 Z" fill="#D9DEE8"/><path d="M0 -78 L3 -70 L3 -10 L0 -10 Z" fill="#AEB5BF"/><rect x="-12" y="-11" width="24" height="5" rx="2.5" fill="#C4931C"/><rect x="-2.5" y="-6" width="5" height="14" rx="2" fill="#6B3A1E"/><circle cx="0" cy="10" r="3.4" fill="#F2C440"/></g>');
  item('oar', '<g><rect x="-2" y="-60" width="4" height="120" rx="2" fill="#8A5530"/><path d="M-7 56 C-8 70 -6 84 0 90 C6 84 8 70 7 56 Z" fill="#B27445"/></g>', { rot: 25 });
  item('racket', '<g><rect x="-2.4" y="-8" width="4.8" height="26" rx="2" fill="#2A2E38"/><ellipse cx="0" cy="-26" rx="14" ry="19" fill="none" stroke="#E8414F" stroke-width="4"/><path d="M-10 -26 H10 M-8 -36 H8 M-8 -16 H8 M0 -44 V-8 M-7 -42 V-10 M7 -42 V-10" stroke="#F4F1E8" stroke-width="1"/></g>', { rot: 20 });
  item('brickPhone', '<g><rect x="-7" y="-22" width="14" height="34" rx="3" fill="#2A2E38"/><rect x="-5" y="-18" width="10" height="7" rx="1" fill="#7EE0B5"/><rect x="2" y="-34" width="3" height="13" rx="1.5" fill="#2A2E38"/><g fill="#8C93A3"><circle cx="-3" cy="-6" r="1.2"/><circle cx="1" cy="-6" r="1.2"/><circle cx="-3" cy="-1" r="1.2"/><circle cx="1" cy="-1" r="1.2"/><circle cx="-3" cy="4" r="1.2"/><circle cx="1" cy="4" r="1.2"/></g></g>', { rot: -10 });
  item('cane', '<g><rect x="-2.2" y="-6" width="4.4" height="70" rx="2" fill="#1A1A1A"/><path d="M0 -4 C0 -18 -16 -18 -16 -6" fill="none" stroke="#1A1A1A" stroke-width="5" stroke-linecap="round"/><rect x="-3" y="60" width="6" height="6" rx="2" fill="#F2C440"/></g>');
  item('brush', '<g><rect x="-2" y="-30" width="4" height="40" rx="2" fill="#B27445"/><rect x="-2.6" y="-36" width="5.2" height="8" fill="#AEB5BF"/><path d="M-3 -36 C-3 -46 3 -46 3 -36 Z" fill="#E8414F"/></g>', { rot: 25 });
  item('flask', '<g><rect x="-3.5" y="-30" width="7" height="12" fill="#BFE6FF" opacity=".8"/><path d="M-3.5 -18 L-13 2 C-14 6 -11 8 -8 8 H8 C11 8 14 6 13 2 L3.5 -18 Z" fill="#BFE6FF" opacity=".8"/><path d="M-9 -4 L-12.4 2.4 C-13 5 -11 7 -8 7 H8 C11 7 13 5 12.4 2.4 L9 -4 Z" fill="#7EE0B5"/><rect x="-5" y="-33" width="10" height="4" rx="1.5" fill="#8A5530"/></g>');
  item('nozzle', '<g><rect x="-4" y="-6" width="8" height="18" rx="2" fill="#C4931C"/><path d="M-3 -6 L-2 -22 H2 L3 -6 Z" fill="#AEB5BF"/></g>', { rot: -70 });
  item('guitarPick', '<g><path d="M0 -6 C5 -6 6 -2 0 6 C-6 -2 -5 -6 0 -6 Z" fill="#F7C948"/></g>');

  // ---------- 27 costumi nuovi (vista frontale) ----------
  const C = RG.COSTUMI;
  const giacca = (col, scuro) => `<path d="M38 96 C50 86 110 86 122 96 L126 140 C110 150 50 150 34 140 Z" fill="${col}"/><path d="M80 90 L66 150 H50 C44 130 40 110 38 96 C50 88 66 88 80 90 Z" fill="${scuro}" opacity=".35"/>`;
  Object.assign(C, {
    rapper: () => ({ head: '<path d="M34 32 C38 6 122 6 126 32 Z" fill="#2E9BE8"/><path d="M34 32 C22 34 10 30 4 24 C14 22 26 24 36 26 Z" fill="#1F6FB0"/><circle cx="80" cy="12" r="3" fill="#1F6FB0"/>',
      body: '<path d="M50 92 C58 118 102 118 110 92" fill="none" stroke="#F2C440" stroke-width="5" stroke-dasharray="4 2"/><circle cx="80" cy="122" r="10" fill="#F2C440"/><path d="M84 117.6 C82.6 116 77.4 116.4 77 122 C77.4 127.6 82.6 128 84 126.4 M74.6 120.8 H80.6 M74.6 123.2 H80" fill="none" stroke="#A97A12" stroke-width="1.8" stroke-linecap="round"/>' }),
    rockstar: (t) => ({ head: '<path d="M44 44 H116 L112 58 C104 64 92 62 86 54 H74 C68 62 56 64 48 58 Z" fill="#111"/><path d="M48 46 L60 46 L52 54 Z M88 46 L100 46 L92 54 Z" fill="#fff" opacity=".35"/>',
      body: `<path d="M38 96 L50 150 H58 L66 96 Z M122 96 L110 150 H102 L94 96 Z" fill="#2A2E38"/><g transform="rotate(-28 80 124)"><ellipse cx="72" cy="128" rx="22" ry="17" fill="#E8414F"/><ellipse cx="90" cy="124" rx="15" ry="12" fill="#E8414F"/><circle cx="80" cy="126" r="5" fill="#2A2E38"/><rect x="96" y="121" width="56" height="7" rx="2" fill="#6B3A1E"/><rect x="150" y="118" width="12" height="13" rx="3" fill="#2A2E38"/></g>` }),
    pirata: () => ({ head: '<path d="M30 30 C40 0 120 0 130 30 C110 22 50 22 30 30 Z" fill="#2A2E38"/><path d="M24 30 C50 18 110 18 136 30 C120 36 40 36 24 30 Z" fill="#1A1A1A"/><circle cx="80" cy="16" r="6" fill="#F4F1E8"/><path d="M76 22 L84 22 M74 13 L86 19 M86 13 L74 19" stroke="#F4F1E8" stroke-width="1.6"/>' +
        '<path d="M40 38 L120 62" stroke="#1A1A1A" stroke-width="3"/><ellipse cx="98" cy="52" rx="13" ry="11" fill="#1A1A1A"/>',
      body: '<path d="M40 96 C60 108 100 108 120 96 L124 112 C104 122 56 122 36 112 Z" fill="#E8414F"/><path d="M40 104 C60 116 100 116 120 104" stroke="#F4F1E8" stroke-width="3" fill="none"/>' }),
    chef: () => ({ head: '<path d="M44 26 C36 4 50 -14 62 -6 C66 -22 94 -22 98 -6 C110 -14 124 4 116 26 Z" fill="#fff"/><rect x="46" y="18" width="68" height="12" rx="4" fill="#F0F0F0"/><path d="M60 24 V0 M80 24 V-6 M100 24 V0" stroke="#E3E3E3" stroke-width="2"/>',
      body: '<path d="M60 92 L80 104 L100 92 L96 106 L80 112 L64 106 Z" fill="#E8414F"/>' + giacca('#fff', '#D0D0D0').replace('<path d="M38', '<path opacity=".0" d="M38') }),
    pizzaiolo: () => ({ head: '<path d="M42 28 C44 10 116 10 118 28 Z" fill="#fff"/><rect x="40" y="24" width="80" height="8" rx="3" fill="#E8414F"/><rect x="62" y="24" width="18" height="8" fill="#fff"/><rect x="80" y="24" width="18" height="8" fill="#1F9E5C"/>',
      body: '<path d="M44 104 H116 L120 148 C100 156 60 156 40 148 Z" fill="#fff"/><path d="M60 104 C60 96 100 96 100 104" fill="none" stroke="#fff" stroke-width="4"/>' }),
    gondoliere: () => ({ head: '<ellipse cx="80" cy="24" rx="52" ry="8" fill="#E8C770"/><path d="M50 24 C52 4 108 4 110 24 Z" fill="#F2D88A"/><rect x="50" y="15" width="60" height="7" fill="#1A1A1A"/><path d="M108 18 L122 30 L116 20 Z" fill="#E8414F"/>',
      body: '<path d="M36 96 C50 88 110 88 124 96 L126 144 C110 152 50 152 34 144 Z" fill="#fff"/>' + [102, 114, 126, 138].map((y) => `<path d="M35 ${y} H125" stroke="#1F4FBF" stroke-width="5"/>`).join('') + '<path d="M66 92 L80 102 L94 92" fill="#E8414F"/>' }),
    centurione: (t) => ({ head: `<path d="M32 44 C32 8 128 8 128 44 L120 46 C118 20 42 20 40 46 Z" fill="#C4931C"/><path d="M52 12 C60 -14 100 -14 108 12 C${100 + 2 * S(t * 8)} -2 ${60 + 2 * S(t * 8)} -2 52 12 Z" fill="#D7263D"/><path d="M34 44 L34 74 L42 70 L42 46 Z M126 44 L126 74 L118 70 L118 46 Z" fill="#A97A12"/>`,
      body: '<path d="M40 94 C56 86 104 86 120 94 L118 132 C100 140 60 140 42 132 Z" fill="#C4931C"/><path d="M80 92 V136 M56 100 C66 106 94 106 104 100 M54 116 C66 122 94 122 106 116" stroke="#A97A12" stroke-width="3" fill="none"/>' + [46, 58, 70, 82, 94, 106].map((x) => `<rect x="${x}" y="132" width="9" height="18" rx="2" fill="#8A5530"/>`).join(''),
      back: '<path d="M44 90 C24 120 22 150 26 166 H134 C138 150 136 120 116 90 Z" fill="#B4233A"/>' }),
    cavaliere: () => ({ head: '<path d="M30 56 C26 12 134 12 130 56 C130 66 124 70 116 68 L116 40 C100 32 60 32 44 40 L44 68 C36 70 30 66 30 56 Z" fill="#AEB5BF"/><path d="M76 10 L84 10 L82 -8 C80 -12 78 -12 78 -8 Z" fill="#D7263D"/><path d="M78 -6 C70 -20 60 -16 64 -8 C70 -14 74 -10 78 -6 Z" fill="#E8414F"/>',
      body: '<path d="M40 94 C56 86 104 86 120 94 L120 140 C100 150 60 150 40 140 Z" fill="#D9DEE8"/><path d="M60 96 H100 V128 C100 138 80 146 80 146 C80 146 60 138 60 128 Z" fill="#1F4FBF"/><path d="M70 130 L90 108 M80 107.4 L90.6 107.2 L90.4 118" fill="none" stroke="#F2C440" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>' }),
    vichingo: () => ({ head: '<path d="M34 36 C34 4 126 4 126 36 Z" fill="#8C93A3"/><rect x="32" y="32" width="96" height="8" rx="3" fill="#6E7685"/><path d="M76 6 V36 M84 6 V36" stroke="#6E7685" stroke-width="3"/>' +
        '<path d="M48 82 C40 110 60 132 80 136 C100 132 120 110 112 82 C104 92 96 96 80 96 C64 96 56 92 48 82 Z" fill="#C46A1E"/><path d="M64 110 L60 132 M96 110 L100 132" stroke="#A85514" stroke-width="5" stroke-linecap="round"/>' }),
    ninja: (t) => ({ head: `<path fill-rule="evenodd" fill="#1A1A1A" d="M28 40 C28 4 132 4 132 40 L132 96 C110 104 50 104 28 96 Z M40 40 C52 34 108 34 120 40 L120 62 C108 66 52 66 40 62 Z"/><rect x="28" y="30" width="104" height="9" fill="#D7263D"/><path d="M130 34 C144 ${n1(30 + 6 * S(t * 9))} 152 ${n1(40 + 6 * S(t * 9 + 1))} 160 ${n1(36 + 8 * S(t * 9 + 2))} M130 36 C142 ${n1(44 + 5 * S(t * 9 + .5))} 150 ${n1(52 + 6 * S(t * 9 + 1.4))} 156 ${n1(52 + 8 * S(t * 9 + 2))}" stroke="#D7263D" stroke-width="5" fill="none" stroke-linecap="round"/>`,
      body: '<path d="M38 96 C52 88 108 88 122 96 L124 144 C108 152 52 152 36 144 Z" fill="#2A2E38"/><rect x="36" y="120" width="88" height="8" fill="#D7263D"/>' }),
    cowboy: () => ({ head: '<path d="M14 30 C30 40 130 40 146 30 C140 22 128 26 120 26 C118 2 96 -2 80 8 C64 -2 42 2 40 26 C32 26 20 22 14 30 Z" fill="#B27445"/><path d="M40 24 C60 30 100 30 120 24 L120 28 C100 34 60 34 40 28 Z" fill="#6B3A1E"/>',
      body: '<path d="M50 92 L80 118 L110 92 C100 100 60 100 50 92 Z" fill="#D7263D"/><circle cx="70" cy="100" r="1.6" fill="#fff"/><circle cx="88" cy="104" r="1.6" fill="#fff"/><rect x="40" y="132" width="80" height="8" rx="3" fill="#6B3A1E"/><rect x="72" y="129" width="16" height="14" rx="3" fill="#C4931C"/>' }),
    elfo: (t) => ({ head: `<path d="M42 28 C50 4 70 -6 92 -10 C112 -14 130 -2 ${n1(140 + 3 * S(t * 7))} 14 C126 8 112 8 104 14 C110 18 116 24 118 28 Z" fill="#1F9E5C"/><rect x="40" y="22" width="80" height="10" rx="5" fill="#D7263D"/><circle cx="${n1(141 + 3 * S(t * 7))}" cy="16" r="6" fill="#F2C440"/>`,
      body: '<path d="M38 96 C52 88 108 88 122 96 L126 144 C108 152 52 152 34 144 Z" fill="#1F9E5C"/><path d="M38 96 L54 108 L66 96 L80 108 L94 96 L106 108 L122 96" fill="#D7263D"/><rect x="36" y="124" width="88" height="8" fill="#1A1A1A"/><rect x="73" y="122" width="14" height="12" rx="2" fill="none" stroke="#F2C440" stroke-width="3"/>' }),
    renna: () => ({ head: '<path d="M40 22 C30 6 26 -10 30 -24 M34 4 C24 0 16 -6 12 -14 M32 -10 C24 -16 22 -24 24 -30 M120 22 C130 6 134 -10 130 -24 M126 4 C136 0 144 -6 148 -14 M128 -10 C136 -16 138 -24 136 -30" fill="none" stroke="#8A5530" stroke-width="6" stroke-linecap="round"/>',
      body: '<path d="M44 92 C60 102 100 102 116 92 L118 102 C100 112 60 112 42 102 Z" fill="#D7263D"/><path d="M98 100 L104 132 L114 130 L106 100 Z" fill="#D7263D"/><circle cx="80" cy="106" r="5" fill="#F2C440"/>' }),
    inverno: () => ({ head: '<path d="M34 34 C34 0 126 0 126 34 Z" fill="#2E9BE8"/><rect x="32" y="26" width="96" height="10" rx="5" fill="#F4F1E8"/><circle cx="80" cy="-2" r="10" fill="#F4F1E8"/><path d="M50 10 L60 26 M70 6 L76 26 M90 6 L84 26 M110 10 L100 26" stroke="#1F6FB0" stroke-width="3"/>',
      body: '<path d="M40 92 C56 102 104 102 120 92 L122 104 C104 114 56 114 38 104 Z" fill="#E8414F"/><path d="M96 104 L102 140 L114 138 L108 104 Z" fill="#E8414F"/><path d="M100 118 H110 M101 126 H111" stroke="#fff" stroke-width="2"/>' }),
    angelo: (t) => ({ head: `<ellipse cx="80" cy="${n1(-6 + 2 * S(t * 3))}" rx="30" ry="7" fill="none" stroke="#F7C948" stroke-width="5"/>`,
      back: `<g transform="rotate(${n1(-8 - 10 * S(t * 6))} 50 100)"><path d="M50 100 C20 70 -6 74 -10 90 C-4 96 2 98 8 98 C0 106 -2 112 4 118 C14 118 22 114 28 110 C26 120 30 126 38 128 C46 122 52 112 50 100 Z" fill="#fff" stroke="#D9DEE8" stroke-width="2"/></g>` +
        `<g transform="rotate(${n1(8 + 10 * S(t * 6))} 110 100)"><path d="M110 100 C140 70 166 74 170 90 C164 96 158 98 152 98 C160 106 162 112 156 118 C146 118 138 114 132 110 C134 120 130 126 122 128 C114 122 108 112 110 100 Z" fill="#fff" stroke="#D9DEE8" stroke-width="2"/></g>` }),
    vampiro: (t) => ({ head: '<path d="M60 18 L80 34 L100 18 C96 10 64 10 60 18 Z" fill="#2A2E38"/>',
      back: `<path d="M30 70 C20 84 26 92 34 96 C24 120 ${n1(16 + 8 * S(t * 3))} 146 ${n1(10 + 8 * S(t * 3))} 166 H${n1(150 - 8 * S(t * 3))} C${n1(144 - 8 * S(t * 3))} 146 136 120 126 96 C134 92 140 84 130 70 C116 84 104 86 80 86 C56 86 44 84 30 70 Z" fill="#1A1A1A"/><path d="M34 74 C40 86 52 90 60 90 L56 96 C46 94 38 88 34 74 Z M126 74 C120 86 108 90 100 90 L104 96 C114 94 122 88 126 74 Z" fill="#B4233A"/>`,
      body: '<circle cx="80" cy="100" r="7" fill="#B4233A" stroke="#F2C440" stroke-width="3"/>' }),
    mummia: () => ({ head: '<g fill="none" stroke="#EDE6D3" stroke-width="7" stroke-linecap="round" opacity=".95"><path d="M30 30 C60 22 100 22 130 34"/><path d="M28 66 C60 72 100 70 132 62"/><path d="M34 80 C60 92 100 92 126 78"/><path d="M36 20 C60 10 96 12 124 22"/></g><path d="M112 34 L124 26" stroke="#EDE6D3" stroke-width="5"/>',
      body: '<g fill="none" stroke="#EDE6D3" stroke-width="8" stroke-linecap="round" opacity=".95"><path d="M38 98 C60 106 100 104 122 96"/><path d="M36 116 C60 122 100 124 124 112"/><path d="M38 134 C60 142 100 142 122 132"/><path d="M60 100 L54 140"/></g>' }),
    fantasma: (t) => ({ back: '', body: '', head: `<path d="M14 60 C14 -6 146 -6 146 60 L156 ${n1(170 + 4 * S(t * 6))} C138 ${n1(160 + 4 * S(t * 6 + 1))} 128 ${n1(172 + 4 * S(t * 6 + 2))} 116 162 C104 ${n1(174 + 4 * S(t * 6 + 3))} 92 ${n1(164 + 4 * S(t * 6))} 80 172 C68 ${n1(164 + 4 * S(t * 6 + 1))} 56 ${n1(174 + 4 * S(t * 6 + 2))} 44 162 C32 ${n1(172 + 4 * S(t * 6 + 3))} 22 ${n1(160 + 4 * S(t * 6))} 12 ${n1(170 + 4 * S(t * 6 + 1))} Z" fill="#F7F9FC" opacity=".93"/>` +
        '<ellipse cx="62" cy="52" rx="9" ry="12" fill="#1A1A1A"/><ellipse cx="98" cy="52" rx="9" ry="12" fill="#1A1A1A"/><ellipse cx="80" cy="86" rx="11" ry="13" fill="#1A1A1A"/>' }),
    scienziato: () => ({ head: '<path d="M30 34 C40 26 120 26 130 34 L130 40 C120 32 40 32 30 40 Z" fill="#2A2E38"/><circle cx="62" cy="30" r="11" fill="#BFE6FF" stroke="#2A2E38" stroke-width="4"/><circle cx="98" cy="30" r="11" fill="#BFE6FF" stroke="#2A2E38" stroke-width="4"/>',
      body: '<path d="M36 96 C50 88 110 88 124 96 L130 160 H30 Z" fill="#fff"/><path d="M80 92 L70 160 M80 92 L90 160" stroke="#D9DEE8" stroke-width="3"/><rect x="96" y="108" width="14" height="12" rx="2" fill="#D9DEE8"/><rect x="99" y="102" width="3" height="10" fill="#2E9BE8"/>' }),
    pittore: () => ({ head: '<path d="M36 26 C30 10 70 -2 104 6 C128 12 132 22 120 28 C100 34 60 34 36 26 Z" fill="#D7263D"/><path d="M80 0 L82 -8" stroke="#D7263D" stroke-width="4" stroke-linecap="round"/>',
      body: '<path d="M50 92 C60 106 70 110 80 110 C90 110 100 106 110 92 L114 104 L80 124 L46 104 Z" fill="#7EE0B5"/><circle cx="60" cy="128" r="4" fill="#2E9BE8"/><circle cx="96" cy="136" r="3" fill="#F7C948"/><circle cx="74" cy="140" r="3.4" fill="#E8414F"/>' }),
    sub: (t) => ({ head: '<path d="M38 38 H122 C126 38 128 42 126 48 L120 68 C116 74 106 76 98 72 L90 66 H70 L62 72 C54 76 44 74 40 68 L34 48 C32 42 34 38 38 38 Z" fill="#BFE6FF" opacity=".55" stroke="#2E9BE8" stroke-width="5"/><rect x="30" y="44" width="100" height="6" fill="#2E9BE8" opacity=".6"/>' +
        `<path d="M124 52 C138 50 140 30 138 6" fill="none" stroke="#F2C440" stroke-width="7" stroke-linecap="round"/><circle cx="${n1(140 + 4 * S(t * 4))}" cy="${n1(-4 - ((t * 30) % 40))}" r="4" fill="none" stroke="#BFE6FF" stroke-width="2"/>`,
      body: '<path d="M38 96 C52 88 108 88 122 96 L124 144 C108 152 52 152 36 144 Z" fill="#2A2E38"/><path d="M38 110 H122" stroke="#F2C440" stroke-width="5"/>' }),
    tennista: () => ({ head: '<rect x="32" y="26" width="96" height="12" rx="6" fill="#fff"/><path d="M60 26 V38 M100 26 V38" stroke="#E8414F" stroke-width="4"/>',
      body: '<path d="M38 96 C52 88 108 88 122 96 L124 140 C108 148 52 148 36 140 Z" fill="#fff"/><path d="M66 92 L80 104 L94 92" fill="none" stroke="#1F9E5C" stroke-width="4"/><path d="M38 132 H122" stroke="#1F9E5C" stroke-width="4"/>' }),
    calciatore: () => ({ head: '<rect x="32" y="28" width="96" height="8" rx="4" fill="#fff"/>',
      body: '<path d="M38 96 C52 88 108 88 122 96 L124 140 C108 148 52 148 36 140 Z" fill="#1F4FBF"/><path d="M60 92 L80 104 L100 92" fill="none" stroke="#fff" stroke-width="4"/><text x="80" y="134" text-anchor="middle" font-size="26" font-weight="800" font-family="sans-serif" fill="#fff">10</text>' }),
    pompiere: () => ({ head: '<path d="M30 36 C30 0 130 0 130 36 Z" fill="#D7263D"/><path d="M14 38 C40 30 120 30 146 38 C150 46 140 48 130 44 C110 38 50 38 30 44 C20 48 10 46 14 38 Z" fill="#B4233A"/><path d="M68 6 H92 V28 H68 Z" fill="#F2C440"/><text x="80" y="23" text-anchor="middle" font-size="14" font-weight="800" font-family="sans-serif" fill="#B4233A">1</text>',
      body: '<path d="M38 96 C52 88 108 88 122 96 L124 146 C108 154 52 154 36 146 Z" fill="#2A2E38"/><path d="M36 118 H124 M36 136 H124" stroke="#F2C440" stroke-width="5"/><path d="M36 118 H124 M36 136 H124" stroke="#D9DEE8" stroke-width="2"/>' }),
    aviatore: (t) => ({ head: '<path d="M28 50 C26 6 134 6 132 50 L128 74 C120 76 118 70 118 62 C116 30 44 30 42 62 C42 70 40 76 32 74 Z" fill="#8A5530"/><circle cx="62" cy="26" r="11" fill="#BFE6FF" stroke="#C4931C" stroke-width="4"/><circle cx="98" cy="26" r="11" fill="#BFE6FF" stroke="#C4931C" stroke-width="4"/><path d="M73 26 H87" stroke="#C4931C" stroke-width="4"/>',
      body: `<path d="M44 92 C60 102 100 102 116 92 L118 102 C100 112 60 112 42 102 Z" fill="#F4F1E8"/><path d="M112 98 C130 ${n1(96 + 6 * S(t * 9))} 146 ${n1(104 + 6 * S(t * 9 + 1))} 162 ${n1(98 + 8 * S(t * 9 + 2))} L160 ${n1(110 + 8 * S(t * 9 + 2))} C144 ${n1(114 + 6 * S(t * 9 + 1))} 128 ${n1(110 + 6 * S(t * 9))} 112 108 Z" fill="#F4F1E8"/>` }),
    broker: () => ({ head: '<path d="M34 30 C40 8 120 8 126 30 C110 22 50 22 34 30 Z" fill="#6B3A1E" opacity=".0"/>',
      body: '<path d="M38 96 C52 88 108 88 122 96 L124 146 C108 154 52 154 36 146 Z" fill="#fff"/><path d="M48 92 L56 150 M112 92 L104 150" stroke="#D7263D" stroke-width="6"/><path d="M74 94 L86 94 L84 100 L88 140 L80 148 L72 140 L76 100 Z" fill="#F2C440"/><path d="M70 92 L80 100 L90 92" fill="#fff" stroke="#D0D0D0" stroke-width="2"/>' }),
    elegante: (t) => ({ head: `<g transform="rotate(${n1(-4 * S(t * 2))} 80 20)"><rect x="48" y="-32" width="64" height="56" rx="4" fill="#1A1A1A"/><rect x="48" y="8" width="64" height="9" fill="#B4233A"/><ellipse cx="80" cy="24" rx="48" ry="7" fill="#1A1A1A"/></g>`,
      body: '<path d="M66 92 L80 99 L66 106 Z M94 92 L80 99 L94 106 Z" fill="#B4233A"/><circle cx="80" cy="99" r="3" fill="#8A1A2A"/><path d="M38 96 L60 150 M122 96 L100 150" stroke="#1A1A1A" stroke-width="9" stroke-linecap="round"/>' })
  });
  window.RALLY_COSTUMI = Object.keys(C);

  // ---------- effetti ----------
  const X = RG.EXTRA;
  Object.assign(X, {
    micDrop: (t) => { const u = seg(t, 1.25, 1.8); if (u <= 0) return ''; const y = 70 + 100 * u * u;
      return `<g transform="translate(${n1(132 + 6 * u)} ${n1(y)}) rotate(${n1(200 * u)})"><rect x="-3" y="-8" width="6" height="22" rx="3" fill="#2A2E38"/><circle cx="0" cy="-14" r="8" fill="#4A4F5A"/></g>` + (u >= 1 ? [0, 1, 2, 3].map((i) => scintilla(118 + i * 12, 166 - (i % 2) * 8, .7, '#F7C948')).join('') : ''); },
    pizzaVolante: (t) => { const u = seg(t, .4, 2.0), y = 58 - 120 * 4 * u * (1 - u), sp = t * 900;
      return `<g transform="translate(${n1(112)} ${n1(y)}) scale(1 .38) rotate(${n1(sp % 360)})"><circle r="26" fill="#E8C770"/><circle r="21" fill="#E8414F"/><circle cx="-8" cy="-6" r="4" fill="#F4F1E8"/><circle cx="9" cy="4" r="4" fill="#F4F1E8"/><circle cx="-2" cy="10" r="3.4" fill="#1F9E5C"/><circle cx="6" cy="-10" r="3" fill="#F4F1E8"/></g>`; },
    lazo: (t) => { const a = t * 9; let d = ''; for (let i = 0; i <= 24; i++) { const k = i / 24 * TAU; d += (i ? 'L' : 'M') + n1(126 + 34 * Co(k + a)) + ' ' + n1(-8 + 9 * S(k + a)); }
      return `<path d="${d} Z" fill="none" stroke="#C49A5A" stroke-width="4"/><path d="M132 52 C130 30 128 10 126 -2" stroke="#C49A5A" stroke-width="4" fill="none"/>`; },
    colpoNinja: (t) => { const u = seg(t, 1.6, 2.3); if (u <= 0 || u >= 1) return ''; return [0, 1, 2, 3, 4].map((i) => `<circle cx="${n1(80 + (i - 2) * 26 * (.5 + u))}" cy="${n1(120 - 30 * u - (i % 2) * 20)}" r="${n1(22 + 30 * u - i * 2)}" fill="#C7CCD6" opacity="${(.85 * (1 - u)).toFixed(2)}"/>`).join(''); },
    buh: () => '',
    esperimento: (t) => { const u = seg(t, 1.3, 2.1); if (u <= 0 || u >= 1) return ''; return `<circle cx="112" cy="70" r="${n1(10 + 70 * E.out(u))}" fill="#7EE0B5" opacity="${(.8 * (1 - u)).toFixed(2)}"/>` + [0, 1, 2, 3, 4, 5].map((i) => { const a = i / 6 * TAU; return `<circle cx="${n1(112 + Co(a) * 70 * u)}" cy="${n1(70 + S(a) * 70 * u)}" r="${n1(9 * (1 - u) + 2)}" fill="#C7CCD6"/>`; }).join(''); },
    capolavoro: (t) => { const u = seg(t, .4, 1.8); if (u <= 0) return ''; const L = 200;
      return `<path d="M150 40 C150 22 128 18 120 34 C112 18 90 22 90 40 C90 58 120 72 120 80 C120 72 150 58 150 40 Z" fill="none" stroke="#E8414F" stroke-width="7" stroke-linecap="round" stroke-dasharray="${L}" stroke-dashoffset="${n1(L * (1 - u))}"/>`; },
    nuoto: (t) => [0, 1, 2].map((i) => { const u = (t * .7 + i / 3) % 1; return `<circle cx="${n1(80 + 30 * S(i * 2 + u * 6))}" cy="${n1(40 - 90 * u)}" r="${n1(4 + 4 * u)}" fill="none" stroke="#BFE6FF" stroke-width="2.4" opacity="${(1 - u).toFixed(2)}"/>`; }).join(''),
    smash: (t) => { const u = seg(t, .55, 1.4); if (u <= 0 || u >= 1) return ''; return `<circle cx="${n1(140 - 260 * u)}" cy="${n1(10 + 80 * u)}" r="7" fill="#D7F24A" stroke="#9DB52A" stroke-width="2"/>` + `<path d="M${n1(150 - 260 * u)} ${n1(4 + 80 * u)} l30 -10" stroke="#fff" stroke-width="3" opacity=".6"/>`; },
    palleggio: (t) => { const u = (t % .7) / .7, y = 150 - 80 * 4 * u * (1 - u);
      return `<g transform="translate(${n1(96 + 6 * S(t * 2))} ${n1(y)}) rotate(${n1(t * 400)})"><circle r="11" fill="#fff" stroke="#1A1A1A" stroke-width="2"/><path d="M0 -5 L5 -1 L3 5 L-3 5 L-5 -1 Z" fill="#1A1A1A"/></g>`; },
    idrante: (t) => { let s = ''; for (let i = 0; i < 9; i++) { const u = ((t * 1.6 + i / 9) % 1); s += `<circle cx="${n1(150 + 120 * u)}" cy="${n1(46 - 40 * u + 90 * u * u)}" r="${n1(5 + 5 * u)}" fill="#7FD0F5" opacity="${(1 - u * .7).toFixed(2)}"/>`; } return s; },
    aeroplano: (t) => [0, 1].map((i) => `<path d="M${-40 - i * 20} ${n1(70 + i * 30 + 6 * S(t * 3 + i))} h${n1(30 + 10 * S(t * 5 + i))}" stroke="#E8F4FF" stroke-width="4" stroke-linecap="round" opacity=".6"/>`).join(''),
    telefonone: (t) => { const u = (t % .9) / .9; return `<text x="${n1(132 + 10 * u)}" y="${n1(30 - 16 * u)}" font-family="sans-serif" font-weight="800" font-size="${n1(16 + 8 * u)}" fill="#F7C948" stroke="#1A1A1A" stroke-width="1.4" opacity="${(1 - u).toFixed(2)}">!</text>`; },
    urloVichingo: (t) => { const u = (t % .6) / .6; return [0, 1, 2].map((i) => `<path d="M${n1(120 + 14 * u + i * 4)} ${70 + (i - 1) * 16} q8 ${(i - 1) * 4} 16 ${(i - 1) * 8}" stroke="#F4F1E8" stroke-width="3" fill="none" opacity="${(1 - u).toFixed(2)}"/>`).join(''); },
    brrr: (t) => [0, 1, 2, 3, 4, 5].map((i) => { const u = (t * .4 + i / 6) % 1; return `<g transform="translate(${n1((i * 37) % 160)} ${n1(-30 + 220 * u)}) rotate(${n1(u * 200)})"><path d="M-5 0 H5 M0 -5 V5 M-3.5 -3.5 L3.5 3.5 M3.5 -3.5 L-3.5 3.5" stroke="#fff" stroke-width="2"/></g>`; }).join(''),
    galoppo: (t) => { const u = (t % .5) / .5; return u < .4 ? [0, 1].map((i) => `<circle cx="${n1(60 + i * 40 - 20 * u)}" cy="${n1(166 - 10 * u)}" r="${n1(5 + 10 * u)}" fill="#E8F4FF" opacity="${(.6 * (1 - u / .4)).toFixed(2)}"/>`).join('') : ''; },
    bacioChef: (t) => { const u = seg(t, .9, 1.9); if (u <= 0 || u >= 1) return ''; return cuore(118 + 30 * u, 70 - 50 * u, .9 + .6 * u, 1 - u) + scintilla(104 + 20 * u, 80 - 30 * u, .8 * (1 - u)); },
    volaAngelo: (t) => [0, 1, 2].map((i) => scintilla(20 + i * 60, 10 + 40 * S(t * 2 + i), .5 + .3 * Math.abs(S(t * 3 + i)), '#FFF1B8')).join(''),
    bastone: (t) => { const u = seg(t, 1.6, 2.4); return u > 0 && u < 1 ? scintilla(40 - 20 * u, 20 - 20 * u, (1 - u) * 1.2) : ''; }
  });

  // ---------- oggetti in mano e costumi di ogni mossa ----------
  const H = RG.HOLD, CM = RG.COSTUME_MOSSA, XM = RG.EXTRA_MOSSA;
  Object.assign(H, {
    micDrop: (t) => t < 1.25 ? { R: { item: 'mic', scale: 1.4 } } : null,
    cannocchiale: () => ({ R: { item: 'spyglass', scale: 1.3 } }),
    spadaAlCielo: () => ({ R: { item: 'sword', scale: 1.2 } }),
    remata: () => ({ R: { item: 'oar', scale: 1.1 } }),
    smash: () => ({ R: { item: 'racket', scale: 1.3 } }),
    telefonone: () => ({ R: { item: 'brickPhone', scale: 1.4 } }),
    bastone: () => ({ R: { item: 'cane', scale: 1.1 } }),
    capolavoro: () => ({ R: { item: 'brush', scale: 1.4 } }),
    esperimento: (t) => t < 1.3 ? { R: { item: 'flask', scale: 1.3 } } : null,
    idrante: () => ({ R: { item: 'nozzle', scale: 1.4 } })
  });
  const coppie = { micDrop: 'rapper', chitarraAria: 'rockstar', cannocchiale: 'pirata', bacioChef: 'chef', pizzaVolante: 'pizzaiolo', remata: 'gondoliere', marcia: 'centurione',
    spadaAlCielo: 'cavaliere', urloVichingo: 'vichingo', colpoNinja: 'ninja', lazo: 'cowboy', floss: 'elfo', galoppo: 'renna', brrr: 'inverno', volaAngelo: 'angelo',
    mantelloVampiro: 'vampiro', passoMummia: 'mummia', buh: 'fantasma', esperimento: 'scienziato', capolavoro: 'pittore', nuoto: 'sub', smash: 'tennista',
    palleggio: 'calciatore', idrante: 'pompiere', aeroplano: 'aviatore', telefonone: 'broker', bastone: 'elegante' };
  Object.assign(CM, coppie);
  Object.keys(coppie).forEach((m) => { if (X[m]) XM[m] = m; });

  // ======================= le 27 mosse =======================
  const D = (nome, def) => R4M.define(nome, def);
  D('micDrop', { dur: 2.6, mood: 'smug', fn(P, t) {          // rapper: canta, poi lascia cadere il microfono
    const up = E.outBack(seg(t, 0, .4), 1.4), drop = seg(t, 1.2, 1.35);
    P.aR += lerp(-20, -95, up) * (1 - drop) + -40 * drop; P.eR = lerp(0, 60, up) * (1 - drop); P.fR = t < 1.25 ? 1 : 0;
    P.mouth = t < 1.2 ? ['A', 'O', 'E', 'M'][Math.floor(t * 8) % 4] : 'M'; P.hRot += t < 1.2 ? 4 * S(t * 9) : -6; P.hDy += t < 1.2 ? 2 * Math.abs(S(t * 9)) : -2;
    if (t > 1.3) { P.mood = 'smug'; usaPosa(P, 'bracciaIncrociate', E.inOut(seg(t, 1.5, 1.9))); }
    P.y += -2 * Math.abs(S(t * 9)) * (t < 1.2 ? 1 : 0); } });
  D('chitarraAria', { dur: 2, cyclic: true, mood: 'celebrating', fn(P, t) {   // rockstar: pennata e testa che va su e giù
    P.fx = false; const st = S(t * 22);
    P.fR = 1; P.aR += -10 + 30 * st; P.eR = 70 + 20 * st; P.fL = 1; P.aL += 75; P.eL = -40;
    P._o = { foreshorten: { L: .4 }, hoof: { L: 'front', R: 'front' } };
    P.hDy += 4 * Math.abs(S(t * 7)); P.hRot += 7 * S(t * 7); P.rot += -6 + 3 * S(t * 3.5); P.lL = 10; P.lR = -14; P.yR = -3 * Math.abs(S(t * 7));
    P.mouth = 'O'; P.earL += 20 * S(t * 7); P.earR += 20 * S(t * 7 + 1); } });
  D('cannocchiale', { dur: 3, cyclic: true, mood: 'thinking', fn(P, t) {  // pirata: scruta l'orizzonte da una parte all'altra
    usaPosa(P, 'pensa', 1); const sw = S(TAU * t / 3);
    P.hRot += 10 * sw; P.rot += 4 * sw; P.yL = -5 * Math.max(0, sw); P.yR = -5 * Math.max(0, -sw); P.aL += 10;
    if ((t % 3) > 2.3) { P.mood = 'surprised'; P.mouth = 'O'; } look(P, 3 * sw, -1); } });
  D('bacioChef', { dur: 2.4, mood: 'happy', fn(P, t) {        // chef: unisce le dita, bacio, e le apre: perfetto
    const k = E.inOut(seg(t, 0, .5)), bacio = seg(t, .55, .9), apre = E.outBack(seg(t, .9, 1.25), 2);
    P.fR = 1; P.aR += lerp(0, 120, k) * (1 - apre) + -60 * apre; P.eR = lerp(0, 40, k) * (1 - apre) + 10 * apre; P._o = { reach: { R: 1.4 }, foreshorten: { R: .6 }, hoof: { R: 'front' } };
    if (bacio > 0 && bacio < 1) { P.mouth = 'O'; P.blink = 1; }
    if (t > .9) { P.mood = 'celebrating'; P.fx = false; P.hRot += -6 * apre; }
    P.uSy *= 1 + .02 * apre; } });
  D('pizzaVolante', { dur: 2.4, cyclic: true, mood: 'happy', fn(P, t) {   // pizzaiolo: fa girare la pizza in aria
    const u = t % 2.4, lan = bump(seg(u, .2, .5)), pr = bump(seg(u, 1.9, 2.2));
    P.aR += -100 - 20 * lan; P.eR = 20; P._o = { reach: { R: 1.2 } };
    P.aL += 40; P.eL = -60; P.fL = 1; P.y += -6 * lan + 4 * pr; P.sy *= 1 - .05 * pr;
    look(P, 2.5, -3.5 * bump(seg(u, .4, 2.0))); P.mood = u > .5 && u < 1.9 ? 'surprised' : 'happy'; if (P.mood === 'surprised') P.mouth = 'O'; } });
  D('remata', { dur: 2.4, cyclic: true, mood: 'happy', fn(P, t) {      // gondoliere: rema e canta
    const ph = TAU * t / 2.4, k = S(ph);
    P.aR += -40 + 30 * k; P.eR = 30 - 20 * k; P.aL += 30 - 20 * k; P.eL = -30; P.fL = 1;
    P.rot += 5 * k; P.uRot += 4 * k; P.lL = 8; P.lR = -8; P.yL = -3 * Math.max(0, k);
    P.mouth = ['A', 'O', 'A', 'E'][Math.floor(t * 3) % 4]; P.hRot += -6 + 2 * k; P.blink = .9; } });
  D('marcia', { dur: 1.2, cyclic: true, mood: 'smug', fn(P, t) {       // centurione: marcia con le ginocchia alte
    const ph = TAU * t / 1.2, k = S(ph);
    P.yL = -16 * Math.max(0, k); P.yR = -16 * Math.max(0, -k); P.lL = 10 * Math.max(0, k); P.lR = -10 * Math.max(0, -k);
    P.y += -3 * Math.abs(k); P.aL += 30 * Math.max(0, -k); P.aR += -30 * Math.max(0, k); P.eL = -30; P.eR = 30;
    P.hDy += -1; P.hRot += 2 * k; P.uSy *= 1.02; P.mouth = 'M'; } });
  D('spadaAlCielo', { dur: 2.6, mood: 'proud', fn(P, t) {      // cavaliere: sguaina e alza la spada
    const k = E.outBack(seg(t, .3, .8), 1.6);
    P.aR += lerp(-10, -118, k); P.eR = lerp(-40, 30, k); P._o = { reach: { R: 1.3 } };
    P.aL += 20; P.uSy *= 1 + .03 * k; P.hDy += -2 * k; P.hRot += -4 * k; P.y += -4 * bump(seg(t, .8, 1.2));
    P.mood = t > .8 ? 'smug' : 'proud'; if (t > 1.1 && t < 1.6) P.mouth = 'A'; P.tail += 20 * k; } });
  D('urloVichingo', { dur: 2, cyclic: true, mood: 'angry', fn(P, t) {   // vichingo: si batte il petto e urla
    const u = t % 2, bat = Math.abs(S(u * 14)) * (u < 1 ? 1 : 0), url = seg(u, 1, 2);
    P.fL = P.fR = 1; P.aL += 20 + 20 * bat; P.aR += -20 - 20 * bat; P.eL = -100; P.eR = 100; P._o = { foreshorten: { L: .5, R: .5 }, hoof: { L: 'front', R: 'front' } };
    if (url > 0) { P.mouth = 'A'; P.hDy += -3; P.hRot += 3 * S(u * 30); P.aL += 60; P.aR += -60; P.eL = 20; P.eR = -20; P.fL = P.fR = 0; P._o = {}; }
    P.y += -2 * bat; P.mood = url > 0 ? 'angry' : 'smug'; } });
  D('colpoNinja', { dur: 2.6, mood: 'angry', fn(P, t) {        // ninja: tre colpi di karate e sparisce in una nuvola
    [.2, .6, 1.0].forEach((t0, i) => { const k = bump(seg(t, t0, t0 + .3)); if (i % 2) { P.aL += 90 * k; P.eL = -10 * k; } else { P.aR += -90 * k; P.eR = 10 * k; } P.rot += (i % 2 ? 6 : -6) * k; if (k > .5) P.mouth = 'A'; });
    P.sy *= 1 - .08 * bump(seg(t, 1.3, 1.6)); P.y += 6 * bump(seg(t, 1.3, 1.6)); P.lL = 14; P.lR = -14;
    if (t > 1.7) P.y += -400 * E.in(seg(t, 1.7, 2.0)); P.mood = 'angry'; } });
  D('lazo', { dur: 2, cyclic: true, mood: 'celebrating', fn(P, t) {   // cowboy: fa girare il lazo, saltella
    P.fx = false; P.aR += -112; P.eR = 30 + 15 * S(t * 9); P._o = { reach: { R: 1.3 } };
    P.aL += 20 + 10 * S(t * 4.5); P.y += -6 * Math.abs(S(t * 4.5)); P.yL = -6 * Math.max(0, S(t * 4.5)); P.yR = -6 * Math.max(0, -S(t * 4.5));
    P.mouth = 'O'; P.hRot += 4 * S(t * 4.5); P.tail += 25 * S(t * 9); } });
  D('floss', { dur: .8, cyclic: true, mood: 'smug', fn(P, t) {         // elfo: il floss, braccia da una parte e fianchi dall'altra
    const k = S(TAU * t / .8), d = Math.abs(S(TAU * t / .4));
    P.aL += 30 * k; P.aR += 30 * k; P.eL = 20 * k; P.eR = 20 * k; P.fL = k > 0 ? 1 : 0; P.fR = k < 0 ? 1 : 0;
    P.rot += -6 * k; P.uRot += 8 * k; P.hRot += -4 * k; P.y += -3 * d; P.lL = 6 * k; P.lR = 6 * k;
    P.mouth = 'M'; P.tail += 20 * k; } });
  D('galoppo', { dur: 1, cyclic: true, mood: 'celebrating', fn(P, t) {  // renna: galoppa sul posto con le braccia avanti
    P.fx = false; const ph = TAU * t / .5, u = (t % .5) / .5;
    P.y += -16 * 4 * u * (1 - u); P.lL = 16 * S(ph); P.lR = 16 * S(ph); P.yL = -6 * bump(u); P.yR = -6 * bump(u);
    P.fL = P.fR = 1; P.aL += 60; P.aR += -60; P.eL = 50 * S(ph); P.eR = -50 * S(ph); P._o = { foreshorten: { L: .4, R: .4 }, hoof: { L: 'front', R: 'front' } };
    P.sy *= 1 + .06 * S(ph); P.mouth = 'A'; P.earL += 20 * S(ph); P.earR += 20 * S(ph); } });
  D('brrr', { dur: 2, cyclic: true, mood: 'nervous', fn(P, t) {        // inverno: che freddo, si abbraccia e batte i denti
    const j = S(t * 60); usaPosa(P, 'bracciaIncrociate', 1); P.mood = 'nervous';
    P.rot += 1.4 * j; P.sx *= 1 + .015 * j; P.hRot += 2 * S(t * 47); P.mouth = (Math.floor(t * 12) % 2) ? 'M' : 'E';
    P.earL += -20; P.earR += -20; P.tail += -10; P.yL = -2 * Math.max(0, j); P.yR = -2 * Math.max(0, -j); } });
  D('volaAngelo', { dur: 3, cyclic: true, mood: 'love', fn(P, t) {      // angelo: vola leggero, mani giunte
    const a = TAU * t / 3; P.y += -14 - 8 * S(a); P.rot += 4 * S(a);
    usaPosa(P, 'abbraccia', .0); P.fL = P.fR = 1; P.aL += 118; P.aR += -118; P.eL = 30; P.eR = -30; P._o = { reach: { L: 1.3, R: 1.3 }, foreshorten: { L: .6, R: .6 }, hoof: { L: 'front', R: 'front' } };
    P.lL = 8 + 4 * S(a); P.lR = -8 - 4 * S(a); P.yL = P.yR = -4; P.shadow = .5; P.blink = .95; P.mood = 'happy'; P.mouth = 'M'; } });
  D('mantelloVampiro', { dur: 2.6, mood: 'smug', fn(P, t) {    // vampiro: si copre con il mantello, poi lo spalanca
    const ch = E.inOut(seg(t, 0, .5)), ap = E.outBack(seg(t, 1.0, 1.3), 1.8);
    P.fL = 1; P.aL += lerp(0, 130, ch) * (1 - ap) + 110 * ap; P.eL = 40 * ch * (1 - ap); P._o = { reach: { L: 1.4 }, foreshorten: { L: .5 * (1 - ap) }, hoof: { L: 'front' } };
    P.aR += -110 * ap; P.eR = -20 * ap;
    if (t > 1.0) { P.mood = 'angry'; P.mouth = 'A'; P.hDy += -2; } else { P.mood = 'smug'; look(P, 2, 0); }
    P.y += -10 * bump(seg(t, 1.0, 1.5)); } });
  D('passoMummia', { dur: 2, cyclic: true, mood: 'sleepy', fn(P, t) {  // mummia: braccia tese avanti, passi rigidi
    const ph = TAU * t / 2, k = S(ph);
    P.fL = P.fR = 1; P.aL += 82; P.aR += -82; P.eL = 0; P.eR = 0; P._o = { foreshorten: { L: .9, R: .9 }, hoof: { L: 'front', R: 'front' }, reach: { L: 1.3, R: 1.3 } };
    P.rot += 6 * k; P.yL = -8 * Math.max(0, k); P.yR = -8 * Math.max(0, -k); P.hRot += 8 * k; P.hDy += 2;
    P.mouth = 'O'; P.blink = .5; P.fx = false; } });
  D('buh', { dur: 2.4, mood: 'happy', fn(P, t) {               // fantasma: si avvicina piano e... BUH!
    const u = E.outBack(seg(t, 1.0, 1.2), 2.4);
    P.rot += 6 * S(t * 3) * (1 - u); P.y += -6 - 6 * S(t * 3); P.sx *= 1 + .25 * u; P.sy *= 1 + .25 * u;
    P.aL += 100 * u; P.aR += -100 * u; P.shadow = .4; P.tail = -70; P.tailTip = -40; P.yL = P.yR = -8; } });
  D('esperimento', { dur: 3, mood: 'thinking', fn(P, t) {      // scienziato: agita la provetta... e BUM
    const ag = seg(t, 0, 1.3);
    P.aR += -80 + 15 * S(t * 20) * (ag < 1 ? 1 : 0); P.eR = 60; P._o = { reach: { R: 1.2 } }; look(P, 2, -2);
    if (t > 1.3) { P.mood = 'dizzy'; P.fx = false; P.sy *= 1 - .1 * bump(seg(t, 1.3, 1.6)); P.aL += 60; P.aR += 40; P.hRot += 6 * S(t * 4); P.blink = 0; }
    if (t > 2.4) { P.mood = 'celebrating'; } } });
  D('capolavoro', { dur: 2.8, mood: 'thinking', fn(P, t) {     // pittore: disegna un cuore nell'aria e lo guarda soddisfatto
    const u = seg(t, .4, 1.8), a = u * TAU;
    P.aR += -95 + 20 * S(a); P.eR = 20 + 20 * Co(a); P._o = { reach: { R: 1.3 } }; P.aL += 10;
    look(P, 3, -2); P.hRot += 4 * S(a); if (t > 1.9) { P.mood = 'love'; P.hRot += -6; P.uSy *= 1.02; } } });
  D('nuoto', { dur: 1.6, cyclic: true, mood: 'happy', fn(P, t) {        // sub: bracciate a rana e gambe a ranocchio
    const ph = TAU * t / 1.6, k = S(ph);
    P.aL += 70 + 40 * k; P.aR += -70 - 40 * k; P.eL = 40 * Co(ph); P.eR = -40 * Co(ph); P._o = { reach: { L: 1.2, R: 1.2 } };
    P.lL = 20 * Math.max(0, -k); P.lR = -20 * Math.max(0, -k); P.yL = P.yR = -6 * Math.max(0, -k);
    P.y += -18 - 6 * k; P.rot += 2 * S(ph * 2); P.shadow = .3; P.mouth = 'M'; P.blink = 0; } });
  D('smash', { dur: 2, mood: 'proud', fn(P, t) {               // tennista: carica e schiaccia
    const ca = E.inOut(seg(t, 0, .45)), co = E.out(seg(t, .45, .65));
    P.aR += lerp(-20, -120, ca) * (1 - co) + 20 * co; P.eR = lerp(0, 40, ca) * (1 - co) - 30 * co; P._o = { reach: { R: 1.25 } };
    P.rot += -6 * ca * (1 - co) + 10 * co; P.y += -14 * bump(seg(t, .3, .8)); P.aL += 40 * ca * (1 - co);
    if (t > .45 && t < .8) P.mouth = 'A'; if (t > .9) { P.mood = 'smug'; P.rot += -4 * seg(t, .9, 1.3); } look(P, 2, -3 * ca * (1 - co)); } });
  D('palleggio', { dur: 2.8, cyclic: true, mood: 'happy', fn(P, t) {   // calciatore: palleggia con il ginocchio e poi esulta
    const u = (t % .7) / .7, cic = t % 2.8;
    if (cic < 2.1) { const tocca = bump(seg(u, .85, 1)) + bump(seg(u, 0, .15)); P.yR = -14 * tocca; P.lR = -10 * tocca; look(P, 1.5, 3 * (1 - 4 * u * (1 - u))); P.aL += 30; P.aR += -30; }
    else { P.mood = 'celebrating'; P.fx = false; usaPosa(P, 'indicaCamera', E.outBack(seg(cic, 2.1, 2.3), 1.6)); P.hRot += -6; P.y += -6 * bump(seg(cic, 2.1, 2.5)); } } });
  D('idrante', { dur: 2, cyclic: true, mood: 'smug', fn(P, t) {        // pompiere: punta la lancia, il getto lo spinge indietro
    P.fR = 1; P.aR += -70 + 4 * S(t * 25); P.eR = 20; P._o = { reach: { R: 1.3 } }; P.fL = 1; P.aL += 60; P.eL = -50;
    P.rot += -6 + 1.5 * S(t * 25); P.lL = 12; P.lR = -6; P.yR = -2; P.mouth = 'M'; look(P, 3, -1); } });
  D('aeroplano', { dur: 2.4, cyclic: true, mood: 'celebrating', fn(P, t) {   // aviatore: braccia ad ali, vira a destra e a sinistra
    P.fx = false; const k = S(TAU * t / 2.4);
    P.aL += 88; P.aR += -88; P.eL = 6; P.eR = -6; P._o = { reach: { L: 1.3, R: 1.3 } };
    P.rot += 16 * k; P.hRot += -6 * k; P.y += -4 * Math.abs(S(TAU * t / 1.2)); P.yL = -6 * Math.max(0, k); P.yR = -6 * Math.max(0, -k);
    P.mouth = 'O'; P.earL += -15; P.earR += -15; } });
  D('telefonone', { dur: 1.8, cyclic: true, mood: 'angry', fn(P, t) {   // broker anni '80: urla nel telefonone, gesticola
    usaPosa(P, 'pensa', 1); P.aR += -10;                                    // il telefonone all'orecchio
    const g = S(t * 9); P.aL += 60 + 30 * g; P.eL = 30 * g; P.mouth = ['A', 'O', 'A', 'E'][Math.floor(t * 9) % 4];
    P.hRot += 5 * S(t * 4.5); P.rot += 2 * S(t * 4.5); P.mood = (t % 1.8) < 1.1 ? 'angry' : 'surprised'; } });
  D('bastone', { dur: 2.8, mood: 'smug', fn(P, t) {             // l'elegante: si tocca il cappello e fa girare il bastone
    const sa = bump(seg(t, .2, .9)), gi = seg(t, 1.1, 2.0);
    P.aL += 110 * sa; P.eL = 50 * sa; P._o = { reach: { L: 1.3 } };
    P.aR += -30 + 40 * S(gi * TAU * 2) * (gi < 1 ? 1 : 0); P.eR = 10;
    P.hRot += -4 * sa; P.lL = 8; P.lR = -8; P.yL = -6 * bump(seg(t, 2.0, 2.4));
    P.rot += 4 * bump(seg(t, 2.0, 2.4)); P.mood = 'smug'; if (t > 2.0 && t < 2.4) { P.mood = 'wink'; } } });

  window.MOSSE_NUOVE_3 = Object.keys(coppie);
})();
