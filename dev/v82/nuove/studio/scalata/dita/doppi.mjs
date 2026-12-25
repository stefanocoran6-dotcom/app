import {browser,apri,dorme,centro,stato,log,aspetta,DIR} from './lib.mjs';
const b=await browser();
const doppio=async(p,sel,gap,i=0)=>{const c=await centro(p,sel,i);const n0=await p.evaluate(()=>window.__diario.length);await p.touchscreen.tap(c.x,c.y);await dorme(gap);await p.touchscreen.tap(c.x,c.y);await dorme(1900);const l=(await log(p)).slice(Math.max(0,n0-1));return l.map(([t,s])=>`   ${t}  ${s}`).join('\n')};
for(const gap of [60,180,320]){
 console.log(`######## doppio tocco a ${gap} ms`);
 const{x,p,E}=await apri(b);await dorme(500);
 console.log('1) Comincia:\n'+await doppio(p,'.cta',gap));
 // da qui in avanti ogni passo da una regia pulita
 await x.close();
 const o=await apri(b,{regia:"{tipo:'sveglio'}"});await aspetta(o.p,/Quanto investi/);await dorme(600);
 console.log('2) Investi:\n'+await doppio(o.p,'.cta',gap));
 let s=await stato(o.p);
 if(/Che cosa ha scelto/.test(s)){await dorme(1500);console.log('3) Vai alla domanda:\n'+await doppio(o.p,'.cta',gap));}
 s=await stato(o.p);
 if(/risp=3/.test(s)&&!/scelta/.test(s)){await dorme(500);console.log('4) Risposta giusta:\n'+await doppio(o.p,'.risp',gap,await o.p.evaluate(()=>window.__q.g)));}
 await dorme(2500);console.log('   dopo:',await stato(o.p));
 if(E.length||o.E.length)console.log('ERR',E,o.E);await o.x.close();
}
await b.close();
