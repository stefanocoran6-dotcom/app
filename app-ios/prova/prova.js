// Centcraft per iPhone · il copione delle prove sul simulatore (entra nell'app solo con "node prepara.mjs --prova").
// Parte solo se risponde il regista (prova/regista.mjs) su 127.0.0.1:9999: gli dice cosa vede e gli chiede le foto dello schermo.
// Sigla, prima lezione, cinque schede, notizie, sfida dal vivo e salvataggio dei progressi.
(function () {
  'use strict';
  // Il simulatore parte in inglese. Imposta la lingua prima del caricamento dei moduli.
  localStorage.setItem('fl_lang', 'it');
  localStorage.setItem('fl_lang_chosen', '1');
  var R = 'http://127.0.0.1:9999';
  var dormi = function (ms) { return new Promise(function (r) { setTimeout(r, ms); }); };
  var manda = function (cosa, dati) {
    return fetch(R + '/' + cosa, { method: 'POST', body: JSON.stringify(dati || {}) }).then(function (r) { return r.text(); });
  };
  var risultati = [];
  window.addEventListener('error', e => {
    if (e.message) manda('log',{riga:'Errore JS '+e.message.slice(0,200)}).catch(()=>{});
  });
  var controlla = function (c, m) { risultati.push((c ? 'ok  ' : 'NO  ') + m); return manda('log', { riga: (c ? 'ok  ' : 'NO  ') + m }).catch(function () {}); };
  var testo = function () { return (document.body.innerText || '').replace(/\s+/g, ' '); };
  var visibile = function (el) { var r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0 && getComputedStyle(el).visibility !== 'hidden'; };
  function trova(t, sel) {
    var els = document.querySelectorAll(sel || 'button, a, [role="button"], label');
    for (var i = els.length - 1; i >= 0; i--) { var e = els[i]; if (visibile(e) && (e.innerText || e.getAttribute('aria-label') || '').trim() === t) return e; }
    for (i = els.length - 1; i >= 0; i--) { e = els[i]; if (visibile(e) && (e.innerText || '').trim().indexOf(t) === 0) return e; }
    return null;
  }
  async function aspetta(f, ms, cosa) {
    var fine = Date.now() + (ms || 20000);
    while (Date.now() < fine) { var v = null; try { v = f(); } catch (e) { /* niente */ } if (v) return v; await dormi(250); }
    throw new Error('non arriva: ' + cosa);
  }
  async function tocca(t, sel) { var e = await aspetta(function () { return trova(t, sel); }, 20000, '«' + t + '»'); e.scrollIntoView({ block: 'center' }); await dormi(250); e.click(); await dormi(700); }
  var foto = function (n) { return dormi(900).then(function () { return manda('foto', { nome: n }); }); };

  async function copione() {
    try { await manda('inizio', { ua: navigator.userAgent }); } catch (e) { return; }   // nessun regista: non è una prova
    try {
      if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
        const centro = await aspetta(function () {
          const word = document.querySelector('.word82');
          if (!word || +word.getAttribute('opacity') < .99) return;
          const path = Array.from(word.children);
          if (!path.length || path.some(el => el.hasAttribute('opacity') && +el.getAttribute('opacity') < .99)) return;
          const r = word.getBoundingClientRect();
          if (r.width < 100) return;
          return {dx: Math.abs((r.left+r.right-innerWidth)/2), left:r.left, right:innerWidth-r.right};
        }, 30000, 'logo Centcraft durante la sigla');
        await manda('foto', {nome:'0-sigla'});
        await controlla(centro.left>0 && centro.right>0 && centro.dx < 2, 'logo intero e centrato ' + JSON.stringify(centro));
      }
      await aspetta(function () { return trova('Da zero'); }, 30000, 'la prima schermata');
      var sonda = document.createElement('div'); sonda.style.cssText = 'position:fixed;top:0;left:0;padding-top:env(safe-area-inset-top);padding-bottom:env(safe-area-inset-bottom)';
      document.body.appendChild(sonda); var ins = getComputedStyle(sonda); var margini = ins.paddingTop + ' / ' + ins.paddingBottom; sonda.remove();
      var f = null; try { f = new File(['{}'], 'x.json', { type: 'application/json' }); } catch (e) { /* niente */ }
      var info = { origine: location.origin, sicura: window.isSecureContext, share: typeof navigator.share, shareFile: !!(f && navigator.canShare && navigator.canShare({ files: [f] })),
        appunti: !!(navigator.clipboard && navigator.clipboard.writeText), cripto: !!(window.crypto && crypto.subtle), schermo: innerWidth + 'x' + innerHeight, margini: margini,
        caratteri: document.fonts.check('800 20px "Bricolage Grotesque"') && document.fonts.check('700 16px Nunito'), capacitor: !!(window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform()) };
      await manda('log', { riga: 'info ' + JSON.stringify(info) });
      await controlla(info.capacitor, 'gira dentro l\'app (Capacitor)');
      await controlla(location.protocol === 'capacitor:', 'le pagine escono dall\'app: ' + location.origin);
      await foto('1-benvenuto');
      await tocca('Da zero'); await tocca('Parto da zero'); await tocca('Continua'); await tocca('Vai alla mia home');
      await aspetta(() => document.querySelector('.track81'), 10000, 'percorso');
      const tabs = Array.from(document.querySelectorAll('.o-tabs button')).filter(visibile);
      await controlla(tabs.length===5 && tabs.every(t => {
        const r = t.getBoundingClientRect();
        return r.left>=0 && r.right<=innerWidth && r.bottom<=innerHeight-parseFloat(margini.split('/')[1])+1;
      }), 'cinque schede sopra la barra di sistema');
      await foto('2-home');
      await tocca('Inizia la lezione');
      await aspetta(() => trova('Salva lezione'), 10000, 'prima lezione');
      await foto('3-lezione');
      await tocca('Salva lezione');
      await tocca('Chiudi');
      if (trova('Esci')) await tocca('Esci');
      await tocca('News', '.o-tabs button');
      await aspetta(() => document.querySelector('.lead82'), 15000, 'prima notizia');
      const notizie = performance.getEntriesByType('resource').map(e=>e.name).filter(u=>u.includes('/notizie.json'));
      await controlla(notizie.some(u=>u.startsWith(window.FL_APP.web+'/notizie.json')), 'richiesta notizie al sito ' + notizie.join(' '));
      await foto('4-notizie');
      await tocca('AI Coach', '.o-tabs button');
      await controlla(!!document.querySelector('.start82'), 'AI Coach visibile senza inviare dati');
      await foto('5-coach');
      await tocca('Allenati', '.o-tabs button'); await tocca('Sfide', '.switch82 button');
      await foto('6-sfide');
      await tocca('Lampo dal vivo'); await tocca('Crea una sfida');
      var nome = document.getElementById('live-nome');   // chi non ha ancora un nome lo scrive qui (come farebbe con la tastiera)
      if (nome) { Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(nome, 'Lia'); nome.dispatchEvent(new Event('input', { bubbles: true })); await dormi(400); }
      await tocca('Crea la sfida');
      var cod = await aspetta(function () { var e = document.querySelector('span.o-mono[aria-label^="Codice"]'); return e && /^[A-HJ-NP-Z2-9]{6}$/.test(e.innerText.replace(/\s/g, '')) && e.innerText.replace(/\s/g, ''); }, 20000, 'il codice della sfida');
      await controlla(true, 'sfida creata con l\'arbitro: ' + cod);
      var vero = navigator.share, preso = null; navigator.share = function (d) { preso = d; return Promise.resolve(); };
      await tocca('Invia il link'); navigator.share = vero;
      await controlla(preso && preso.url === window.FL_APP.web + '/#sfida=' + cod, 'il link dell\'invito porta al sito: ' + (preso && preso.url));
      await foto('7-sfida');
      // 5. si esce dalla sfida e si salva il file dei progressi: deve aprirsi il foglio "Condividi" di iPhone
      var chiudi = trova('Chiudi') || document.querySelector('button[aria-label="Chiudi"]'); if (chiudi) { chiudi.click(); await dormi(900); }
      var sicuro = trova('Esci'); if (sicuro) { sicuro.click(); await dormi(900); }
      await tocca('Profilo', '.o-tabs button'); await tocca('I miei progressi'); await dormi(600);
      await foto('8-impostazioni');
      await tocca('Scarica i miei dati', 'button'); await dormi(2500);
      await foto('9-salvataggio');
    } catch (e) {
      await controlla(false, 'copione fermo: ' + (e && e.message) + ' · sullo schermo: ' + testo().slice(0, 200));
      await foto('errore').catch(function () {});
    }
    await manda('fine', { risultati: risultati }).catch(function () {});
  }
  if (document.readyState === 'complete') copione(); else window.addEventListener('load', copione);
})();
