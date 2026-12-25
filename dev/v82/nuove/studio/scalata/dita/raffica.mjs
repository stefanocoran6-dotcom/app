import {browser,apri,dorme,centro,stato,log,aspetta,DIR} from './lib.mjs';
const b=await browser();const st=(l,n)=>l.slice(Math.max(0,n-1)).map(([t,s])=>`   ${t}  ${s}`).join('\n');
const tap=(p,c)=>p.touchscreen.tap(c.x,c.y);
{ // raffica di 24 tocchi in ~5 s dove sta il bottone giallo, dall'apertura
 const o=await apri(b),p=o.p;await dorme(400);const c=await centro(p,'.cta');const n=(await log(p)).length;const t0=Date.now();let k=0;while(Date.now()-t0<6000){await tap(p,c);k++;await dorme(170)}
 console.log(`### raffica: ${k} tocchi in 6 s\n`+st(await log(p),n),'\nERR',o.E);await p.screenshot({path:DIR+'raffica.png'});await o.x.close()}
{ // cursore: + e - velocissimi, leva accesa/spenta, poi Investi
 const o=await apri(b,{regia:"{tipo:'sveglio',salta:1,da:4,quota:40,io:{cap:262000,mosse:[{ok:true},{ok:true},{ok:false},{ok:true}]},lui:{cap:405000,giuste:3}}"}),p=o.p;await aspetta(p,/Quanto investi/);await dorme(900);
 const piu=await centro(p,'.tondo',1),meno=await centro(p,'.tondo',0),lev=await centro(p,'.attrezzo');
 const val=()=>p.evaluate(()=>[document.querySelector('output').innerText,document.querySelector('input[type=range]').value,document.querySelector('.cta').innerText,document.querySelector('.su b')?.innerText,document.querySelector('.giu b')?.innerText,document.querySelector('.attrezzo')?.getAttribute('aria-checked')].join(' ; '));
 console.log('inizio',await val());for(let i=0;i<12;i++)await tap(p,piu);console.log('12 volte +',await val());for(let i=0;i<14;i++)await tap(p,meno);console.log('14 volte -',await val());
 for(let i=0;i<3;i++)await tap(p,piu);for(let i=0;i<5;i++)await tap(p,lev);console.log('+3, leva 5 volte',await val());
 await dorme(700);await p.screenshot({path:DIR+'leva.png'});await tap(p,await centro(p,'.cta'));await dorme(120);await tap(p,lev);await dorme(2200);console.log('dopo Investi e tocco sulla leva',await stato(p));await p.screenshot({path:DIR+'leva2.png'});console.log('ERR',o.E);await o.x.close()}
{ // negozio: cambio opzione a metà
 const o=await apri(b,{regia:"{tipo:'sveglio',salta:1,da:6,quota:40,io:{cap:262000,mosse:[{ok:true},{ok:true},{ok:false},{ok:true},{ok:true},{ok:false}]},lui:{cap:405000,giuste:3}}"}),p=o.p;await dorme(1500);const n=(await log(p)).length;
 console.log('negozio',await stato(p));await p.screenshot({path:DIR+'neg1.png'});
 for(const k of['call','put','altro','call','put'])await tap(p,await centro(p,`[data-o=${k}]`)??{x:1,y:1});await dorme(500);console.log('dopo 5 cambi',await stato(p));await p.screenshot({path:DIR+'neg2.png'});
 await tap(p,await centro(p,'[data-o=put]')??{x:1,y:1});await dorme(400);console.log('ritocco la stessa',await stato(p));await p.screenshot({path:DIR+'neg3.png'});
 const c=await centro(p,'.cta');if(c){await tap(p,c);await dorme(200);await tap(p,c);await dorme(1800);console.log('doppio tocco sul bottone\n'+st(await log(p),n))}await p.screenshot({path:DIR+'neg4.png'});console.log('ERR',o.E);await o.x.close()}
await b.close();
