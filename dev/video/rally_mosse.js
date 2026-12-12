// ============================================================================
// Rally · libreria delle mosse nuove e dei costumi (12 dicembre 2026). Si carica DOPO rally4.js.
// 35 mosse: le prime 8 (corsa ... ombrello) e un secondo gruppo di 27, di cui 7 con un costume.
// Costumi: supereroe, re, mago, detective, astronauta, babbo, dj (window.RALLY_COSTUMI). Qualsiasi mossa può indossarne uno.
//   rallyMossa(nome, t, { costume }, larghezza, uid) -> SVG di Rally (posa, oggetto in mano, costume, effetti attorno)
//   conCostume(nome, t, () => svg)                    -> fa indossare un costume a un disegno qualsiasi di Rally
// Nel TG si usano dalla scheda dell'episodio: VIDEO.mosse e VIDEO.costume (vedi LEGGIMI.md). Anteprima dal vivo: mosse.html.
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
  window.RALLY_COSTUMI = Object.keys(COSTUMI);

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

  window.MOSSE_NUOVE_2 = ['annuisce', 'noNo', 'applauso', 'manoInFaccia', 'ballo', 'paura', 'pensa', 'dorme', 'pistole', 'abbraccio', 'spallucce', 'indicaSu',
    'telefono', 'lancioMoneta', 'lavagna', 'stella', 'piroetta', 'moonwalk', 'tuffo', 'surf', 'decollo', 'salutoRegale', 'incantesimo', 'indaga', 'galleggia', 'ohOhOh', 'dj'];
})();
