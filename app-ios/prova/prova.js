// FinLearn per iPhone · il copione delle prove sul simulatore (entra nell'app solo con "node prepara.mjs --prova").
// Parte solo se risponde il regista (prova/regista.mjs) su 127.0.0.1:9999: gli dice cosa vede e gli chiede le foto dello schermo.
// Percorso: benvenuto → tre domande → prima lezione → home con le notizie → sfida dal vivo (link d'invito) → «Scarica i miei dati».
(function () {
  'use strict';
  var R = 'http://127.0.0.1:9999';
  var dormi = function (ms) { return new Promise(function (r) { setTimeout(r, ms); }); };
  var manda = function (cosa, dati) {
    return fetch(R + '/' + cosa, { method: 'POST', body: JSON.stringify(dati || {}) }).then(function (r) { return r.text(); });
  };
  var risultati = [];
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
    // il simulatore è in inglese: la prova si fa con l'app in italiano (come «Italiano» nella prima schermata)
    try { if (localStorage.getItem('fl_lang') !== 'it') { localStorage.setItem('fl_lang', 'it'); localStorage.setItem('fl_lang_chosen', '1'); await manda('log', { riga: 'app messa in italiano' }); location.reload(); return; } } catch (e) { /* niente */ }
    try {
      // 1. benvenuto, e cosa sa fare questa pagina dentro l'app
      await aspetta(function () { return trova('Inizia'); }, 60000, 'la prima schermata');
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
      // 2. le tre domande e la prima lezione
      await tocca('Inizia'); await tocca('Continua'); await tocca('Continua');
      await tocca('Inizia la prima lezione'); await dormi(1500);
      await foto('2-lezione');
      // 3. home: si chiude la lezione (o si torna indietro) e si guardano le notizie
      var x = trova('Chiudi') || document.querySelector('button[aria-label="Chiudi"]'); if (x) { x.click(); await dormi(900); }
      var esci = trova('Esci'); if (esci) { esci.click(); await dormi(900); }
      await aspetta(function () { return document.querySelector('.o-tabs'); }, 20000, 'la barra in basso');
      await dormi(1500);
      var notizie = performance.getEntriesByType('resource').map(function (e) { return e.name; }).filter(function (u) { return /notizie\.json/.test(u); });
      await controlla(notizie.some(function (u) { return u.indexOf(window.FL_APP.web + '/notizie.json') === 0; }), 'notizie chieste al sito: ' + notizie.join(' '));
      await foto('3-home');
      // 4. sfida dal vivo: l'arbitro del sito e il link dell'invito (il foglio "Condividi" vero si prova alla fine)
      await tocca('Sfide'); await tocca('Lampo dal vivo'); await tocca('Crea una sfida');
      var nome = document.getElementById('live-nome');   // chi non ha ancora un nome lo scrive qui (come farebbe con la tastiera)
      if (nome) { Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(nome, 'Lia'); nome.dispatchEvent(new Event('input', { bubbles: true })); await dormi(400); }
      await tocca('Crea la sfida');
      var cod = await aspetta(function () { var e = document.querySelector('.o-mono'); return e && /^[A-HJ-NP-Z2-9]{6}$/.test(e.innerText.replace(/\s/g, '')) && e.innerText.replace(/\s/g, ''); }, 20000, 'il codice della sfida');
      await controlla(true, 'sfida creata con l\'arbitro: ' + cod);
      var vero = navigator.share, preso = null; navigator.share = function (d) { preso = d; return Promise.resolve(); };
      await tocca('Invia il link'); navigator.share = vero;
      await controlla(preso && preso.url === window.FL_APP.web + '/#sfida=' + cod, 'il link dell\'invito porta al sito: ' + (preso && preso.url));
      await foto('4-sfida');
      // 5. si esce dalla sfida e si salva il file dei progressi: deve aprirsi il foglio "Condividi" di iPhone
      var chiudi = trova('Chiudi') || document.querySelector('button[aria-label="Chiudi"]'); if (chiudi) { chiudi.click(); await dormi(900); }
      var sicuro = trova('Esci'); if (sicuro) { sicuro.click(); await dormi(900); }
      await tocca('Profilo'); await tocca('Impostazioni'); await dormi(600);
      await foto('5-impostazioni');
      await tocca('Scarica i miei dati', 'button'); await dormi(2500);
      await foto('6-salvataggio');
    } catch (e) {
      await controlla(false, 'copione fermo: ' + (e && e.message) + ' · sullo schermo: ' + testo().slice(0, 200));
      await foto('errore').catch(function () {});
    }
    await manda('fine', { risultati: risultati }).catch(function () {});
  }
  if (document.readyState === 'complete') copione(); else window.addEventListener('load', copione);
})();
