// L'ultima versione pubblicata: il nome della copia salvata sul telefono e la data che si legge in fondo al Profilo.
// A ogni pubblicazione si cambiano tutte e due: è dal nome nuovo che il telefono capisce di dover scaricare tutto.
export const USCITA82={copia:'centcraft-82-citta109a',data:'26 dicembre 2026, sera'};
/* La pagina si accorge da sola di una versione nuova: quando si apre e, se resta aperta, ogni volta che torna davanti (al massimo ogni dieci minuti).
   Poi si ricarica una volta sola, e mai a metà di una lezione, di un gioco o mentre si scrive: aspetta che si torni a una delle schede (fermi100, vedi index.mjs) */
export function aggiorna82(pagina,swap){
 pagina=swap(pagina,".then((r) => { try { r.update(); } catch (e) {} });",`.then((r) => {
          let vista = 0;
          const cerca = () => { vista = Date.now(); r.update().catch(() => {}); };
          cerca();
          document.addEventListener('visibilitychange', () => { if (!document.hidden && Date.now() - vista > 6e5) cerca(); });
        }).catch(() => {});`);
 return swap(pagina,"if (!reloaded) { reloaded = true; location.reload(); }",`if (reloaded) return;
          reloaded = true;
          const scrive = () => { let e = document.activeElement; while (e?.shadowRoot?.activeElement) e = e.shadowRoot.activeElement; return /^(INPUT|TEXTAREA)$/.test(e?.tagName); };
          const ricarica = () => window.fermi100 === false || scrive() ? setTimeout(ricarica, 700) : location.reload();
          ricarica();`);
}
