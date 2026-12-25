import {browser,apri,dorme,centro,stato,log,aspetta,DIR} from './lib.mjs';
const b=await browser();const st=(l,n)=>l.slice(Math.max(0,n-1)).map(([t,s])=>`   ${t}  ${s}`).join('\n');
const fuoco=p=>p.evaluate(()=>{const e=document.activeElement;return e===document.body?'(niente: body)':(e.tagName+'.'+e.className+' «'+(e.getAttribute('aria-label')||e.innerText||'').replace(/\n+/g,' ').slice(0,50)+'»'+(e.offsetParent?'':' NASCOSTO'))});
const giro=async(p,n)=>{const v=[];for(let i=0;i<n;i++){await p.keyboard.press('Tab');v.push(await fuoco(p))}return v.join('\n     ')};
{const o=await apri(b,{ctx:{hasTouch:false,isMobile:false}}),p=o.p;await dorme(600);console.log('APERTURA, Tab:\n    ',await giro(p,8));
 await p.evaluate(()=>[...document.querySelectorAll('.cta')].find(e=>e.offsetParent).focus());await p.keyboard.press('Enter');await aspetta(p,/Quanto investi/);await dorme(900);console.log('dopo Invio su Comincia il fuoco è su',await fuoco(p));console.log('  Tab:\n    ',await giro(p,6));
 await p.evaluate(()=>document.querySelector('input[type=range]').focus());for(let i=0;i<3;i++)await p.keyboard.press('ArrowRight');console.log('frecce x3:',await p.evaluate(()=>{const r=document.querySelector('input[type=range]');return[r.value,r.getAttribute('aria-valuetext'),document.querySelector('output').innerText,document.querySelector('.cta').innerText].join(' ; ')}));
 await p.screenshot({path:DIR+'k1.png'});
 await p.evaluate(()=>[...document.querySelectorAll('.cta')].find(e=>e.offsetParent).focus());let n=(await log(p)).length;await p.keyboard.press('Enter');await dorme(60);await p.keyboard.press('Enter');await dorme(2600);console.log('Invio due volte su Investi:\n'+st(await log(p),n));console.log('fuoco:',await fuoco(p));
 if(/Vai alla/.test(await stato(p))){await p.evaluate(()=>[...document.querySelectorAll('.cta')].find(e=>e.offsetParent).focus());await p.keyboard.press('Enter');await aspetta(p,/risp=3/);await dorme(900)}
 console.log('DOMANDA, fuoco:',await fuoco(p));console.log('  Tab:\n    ',await giro(p,5));
 const g=await p.evaluate(()=>window.__q.g);await p.evaluate(i=>document.querySelectorAll('.risp')[i].focus(),(g+1)%3);await p.keyboard.press('Enter');await dorme(500);await p.screenshot({path:DIR+'k2.png'});console.log('risposte dopo la scelta:',await p.evaluate(()=>[...document.querySelectorAll('.risp')].map(e=>e.className+' ['+e.innerText.replace(/\n/g,' ')+'] aria='+(e.getAttribute('aria-label')||e.getAttribute('aria-pressed')||'-')+(e.querySelector('svg')?' con segno':'')).join(' | ')));
 await dorme(700);await p.screenshot({path:DIR+'k3.png'});await aspetta(p,/Avanti/,15000);await dorme(700);console.log('SPIEGAZIONE fuoco:',await fuoco(p));
 // quello che annuncia il lettore di schermo
 let s='';try{s=await p.locator('body').ariaSnapshot()}catch(e){s='no '+e.message.slice(0,80)}console.log('ALBERO:\n'+s.slice(0,1800));await o.x.close()}
await b.close();
