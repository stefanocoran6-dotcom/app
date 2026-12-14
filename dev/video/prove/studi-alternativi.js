// Studi alternativi del TG Rally (solo render di prova). Ogni studio disegna cosa sta dietro lo schermo e Rally (dietro)
// e il bancone con la parte bassa (davanti). Schermo, Rally, microfono, nastro e sottotitoli restano dove sono.
(function () {
  const ink = '#1A1A1A';
  const big = (o, txt, css) => `<div style="position:absolute;left:-60px;top:1500px;width:1200px;text-align:center;transform:rotate(-2deg);white-space:nowrap;font:800 250px/1 ${o.DISP};letter-spacing:-.05em;${css}">${txt}</div>`;
  const piano = (o, top, fondo, bordo) => `<div style="position:absolute;left:-400px;top:${o.DY + 26}px;width:1880px;height:1200px;background:${fondo}"></div>` +
    `<div style="position:absolute;left:-400px;top:${o.DY}px;width:1880px;height:26px;background:${top};border-top:8px solid ${bordo || ink};border-bottom:8px solid ${bordo || ink}"></div>`;
  const rnd = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

  window.STUDI = {
    // 1. Notte in città: grattacieli fatti di barre, finestre accese, un faro dietro Rally
    notte: {
      dietro(t, o) {
        let h = `<div style="position:absolute;left:-400px;top:-400px;width:1880px;height:2720px;background:linear-gradient(#10163A 0%,#25296A 45%,#3B3384 70%)"></div>`;
        let st = ''; for (let i = 0; i < 70; i++) { const x = rnd(i) * 1080, y = rnd(i + 99) * 700, r = 1.5 + rnd(i + 7) * 2.5, tw = .5 + .5 * Math.sin(t * 2 + i);
          st += `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${r.toFixed(1)}" fill="#FFF6C8" opacity="${(.35 + .5 * tw).toFixed(2)}"/>`; }
        h += `<svg style="position:absolute;left:0;top:0" width="1080" height="1100">${st}<circle cx="930" cy="150" r="62" fill="#FFE58A"/></svg>`;
        h += `<div style="position:absolute;left:${o.CX - 420}px;top:520px;width:840px;height:840px;border-radius:50%;background:radial-gradient(circle,rgba(255,212,59,.45),rgba(255,212,59,0) 65%)"></div>`;
        let b = ''; const B = [[-20, 120, 360], [90, 90, 250], [170, 110, 420], [270, 80, 300], [690, 90, 330], [770, 120, 460], [880, 80, 280], [950, 150, 380]];
        B.forEach(([x, w, hh], i) => { const y = o.DY - hh;
          b += `<rect x="${x}" y="${y}" width="${w}" height="${hh + 40}" fill="${i % 2 ? '#1E2152' : '#262A63'}" stroke="${ink}" stroke-width="6"/>`;
          for (let r = y + 24; r < o.DY - 20; r += 38) for (let c = x + 14; c < x + w - 18; c += 28) if (rnd(r * 3 + c) > .45) b += `<rect x="${c}" y="${r}" width="14" height="20" rx="2" fill="#FFD43B" opacity="${(.55 + .45 * rnd(r + c)).toFixed(2)}"/>`; });
        h += `<svg style="position:absolute;left:0;top:0" width="1080" height="1200">${b}</svg>`;
        return h;
      },
      davanti(t, o) { return piano(o, '#FFD43B', '#171B40') + big(o, o.rubrica, `color:#FFD43B;opacity:.2`); }
    },
    // 2. Sala della Borsa: parete di quotazioni a led, candele, bancone verde
    borsa: {
      dietro(t, o) {
        let h = `<div style="position:absolute;left:-400px;top:-400px;width:1880px;height:2720px;background:#0F3D45"></div>`;
        h += `<div style="position:absolute;left:0;top:0;width:1080px;height:1100px;background-image:radial-gradient(rgba(126,224,181,.16) 2.2px,transparent 2.6px);background-size:16px 16px"></div>`;
        let c = '', x = 20, p = 560;
        for (let i = 0; i < 26; i++) { const o2 = p, cl = p + (rnd(i) - .47) * 90, hi = Math.min(o2, cl) - 20 - rnd(i + 3) * 40, lo = Math.max(o2, cl) + 20 + rnd(i + 5) * 40, up = cl < o2;
          c += `<path d="M${x + 14} ${hi} V${lo}" stroke="${up ? '#7EE0B5' : '#FFB4C8'}" stroke-width="5" opacity=".55"/><rect x="${x}" y="${Math.min(o2, cl)}" width="28" height="${Math.max(8, Math.abs(cl - o2))}" rx="4" fill="${up ? '#7EE0B5' : '#FFB4C8'}" opacity=".55"/>`;
          x += 41; p = cl; }
        h += `<svg style="position:absolute;left:0;top:0" width="1080" height="1100">${c}</svg>`;
        // solo dati verificati della chiusura di venerdì 11 dicembre (notizie dell'app)
        const Q = [['FTSE MIB', '−1,11%', 0], ['ENI', '−4,38%', 0], ['BRENT', 'oltre −5%', 0], ['STELLANTIS', '+3,88%', 1]];
        const row = (q, y, side) => `<div style="position:absolute;${side}:26px;top:${y}px;width:236px;padding:10px 14px;background:#0A2B31;border:5px solid ${ink};border-radius:14px;font:700 26px/1.25 ${o.MONO};color:#E8FFF5">${q[0]}<br><span style="color:${q[2] ? '#7EE0B5' : '#FFB4C8'}">${q[2] ? '▲' : '▼'} ${q[1]}</span></div>`;
        Q.forEach((q, i) => { h += row(q, 700 + (i >> 1) * 112, i % 2 ? 'right' : 'left'); });
        return h;
      },
      davanti(t, o) { return piano(o, '#7EE0B5', '#0B2E34') + big(o, o.rubrica, `color:#7EE0B5;opacity:.28`); }
    },
    // 3. Pop: raggi di sole che girano piano dietro Rally, puntini da fumetto, bancone rosa
    pop: {
      dietro(t, o) {
        const rot = (t * 6) % 360;
        let h = `<div style="position:absolute;left:-400px;top:-400px;width:1880px;height:2720px;background:#FFD43B"></div>`;
        h += `<div style="position:absolute;left:${o.CX - 1100}px;top:${880 - 1100}px;width:2200px;height:2200px;border-radius:50%;transform:rotate(${rot}deg);background:repeating-conic-gradient(#FFC21A 0deg 9deg,#FFD43B 9deg 18deg)"></div>`;
        h += `<div style="position:absolute;left:0;top:0;width:1080px;height:1100px;background-image:radial-gradient(rgba(26,26,26,.14) 3px,transparent 3.5px);background-size:22px 22px;-webkit-mask-image:linear-gradient(115deg,#000 0%,transparent 35%,transparent 70%,#000 100%)"></div>`;
        h += `<div style="position:absolute;left:${o.CX - 300}px;top:640px;width:600px;height:600px;border-radius:50%;background:#fff;border:9px solid ${ink};opacity:.9"></div>`;
        return h;
      },
      davanti(t, o) { return piano(o, '#fff', '#FFB4C8') + big(o, o.rubrica, `color:#fff;text-shadow:6px 0 0 ${ink},-6px 0 0 ${ink},0 6px 0 ${ink},0 -6px 0 ${ink},4px 4px 0 ${ink},-4px 4px 0 ${ink},4px -4px 0 ${ink},-4px -4px 0 ${ink},0 18px 0 ${ink}`); }
    },
    // 4. Caveau: porta blindata tonda dietro Rally, pile di monete sul bancone
    caveau: {
      dietro(t, o) {
        let h = `<div style="position:absolute;left:-400px;top:-400px;width:1880px;height:2720px;background:#33405A"></div>`;
        h += `<div style="position:absolute;left:0;top:0;width:1080px;height:1100px;background-image:linear-gradient(rgba(0,0,0,.12) 4px,transparent 4px),linear-gradient(90deg,rgba(0,0,0,.12) 4px,transparent 4px);background-size:180px 90px"></div>`;
        const cx = o.CX, cy = 860, sp = (t * 8) % 360;
        let v = `<circle cx="${cx}" cy="${cy + 12}" r="372" fill="${ink}"/><circle cx="${cx}" cy="${cy}" r="372" fill="#9AA6B8" stroke="${ink}" stroke-width="9"/>` +
          `<circle cx="${cx}" cy="${cy}" r="320" fill="#C4CAD6" stroke="${ink}" stroke-width="7"/>`;
        for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2; v += `<circle cx="${(cx + 346 * Math.cos(a)).toFixed(1)}" cy="${(cy + 346 * Math.sin(a)).toFixed(1)}" r="10" fill="#6E7A8E" stroke="${ink}" stroke-width="4"/>`; }
        v += `<circle cx="${cx}" cy="${cy}" r="230" fill="none" stroke="${ink}" stroke-width="5" opacity=".35"/>`;
        v += `<g transform="rotate(${sp} ${cx} ${cy})">` + [0, 60, 120].map((a) => `<rect x="${cx - 200}" y="${cy - 14}" width="400" height="28" rx="14" fill="#FFD43B" stroke="${ink}" stroke-width="6" transform="rotate(${a} ${cx} ${cy})"/>`).join('') + `</g>`;
        h += `<svg style="position:absolute;left:0;top:0;overflow:visible" width="1080" height="1300">${v}</svg>`;
        return h;
      },
      davanti(t, o) {
        let m = ''; [[70, 5], [150, 3], [880, 4], [960, 6]].forEach(([x, n]) => { for (let i = 0; i < n; i++) m += `<ellipse cx="${x}" cy="${o.DY - 8 - i * 18}" rx="40" ry="12" fill="#FFD43B" stroke="${ink}" stroke-width="5"/>`; });
        return piano(o, '#FFD43B', '#26324A') + `<svg style="position:absolute;left:0;top:0;overflow:visible" width="1080" height="1200">${m}</svg>` + big(o, o.rubrica, `color:#FFD43B;opacity:.22`);
      }
    }
  };
})();
