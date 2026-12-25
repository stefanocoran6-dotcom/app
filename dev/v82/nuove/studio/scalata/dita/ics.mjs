import {browser,apri,dorme,centro,stato,log,aspetta,DIR} from './lib.mjs';
const b=await browser();const tap=(p,c)=>p.touchscreen.tap(c.x,c.y);
// X a metà partita, pagina normale: chiede conferma?
const o=await apri(b),p=o.p;let dialoghi=0;p.on('dialog',d=>{dialoghi++;d.accept()});
await dorme(500);await tap(p,await centro(p,'[data-k=spericolato]'));await dorme(500);console.log('scelto spericolato:',await p.evaluate(()=>[...document.querySelectorAll('[data-k]')].map(e=>e.dataset.k+':'+e.getAttribute('aria-pressed')).join(' ')));
await tap(p,await centro(p,'.cta'));await aspetta(p,/Investi/);await dorme(700);await tap(p,await centro(p,'.cta'));await aspetta(p,/Vai alla/);await dorme(1500);await tap(p,await centro(p,'.cta'));await aspetta(p,/risp=3/);await dorme(900);
const g=await p.evaluate(()=>window.__q.g);await tap(p,await centro(p,'.risp',g));await aspetta(p,/Avanti/,15000);await dorme(500);console.log('a metà:',await stato(p));
const c=await centro(p,'.testata .tasto');console.log('X: ',JSON.stringify(c));const t=Date.now();await tap(p,c);
await p.waitForFunction(()=>window.__pronta&&/Comincia/.test(document.body.innerText),null,{timeout:15000}).catch(()=>{});console.log('dopo X, in',Date.now()-t,'ms:',await stato(p),'| conferme chieste:',dialoghi,'| avversario ricordato:',await p.evaluate(()=>[...document.querySelectorAll('[data-k]')].map(e=>e.dataset.k+':'+e.getAttribute('aria-pressed')).join(' ')));
// X da un punto forte: solitaria a 844.897 €
await o.x.close();const s=await apri(b,{regia:"{modo:'uno',via:1,solo:{k:16,cap:844897,sic:704081}}"});await dorme(1500);console.log('solo:',await stato(s.p));await s.p.screenshot({path:DIR+'x1.png'});
console.log('testo intero:',(await s.p.evaluate(()=>document.querySelector('.tel').innerText)).replace(/\n+/g,' / ').slice(0,600));
await b.close();
