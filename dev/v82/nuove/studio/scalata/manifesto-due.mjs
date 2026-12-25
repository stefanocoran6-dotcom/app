// Il manifesto della sfida: il torrione intero, da terra alla notte, con un momento per ogni regola.  node manifesto-due.mjs USCITA.jpg [scala]
import {createRequire} from 'node:module';const {chromium}=createRequire('/opt/node22/lib/node_modules/')('playwright');const Q=new URL('./',import.meta.url).pathname,[,,out='foto/manifesto.png',s='1']=process.argv,L=1080,A0=1920;
const b=await chromium.launch(),p=await b.newPage({viewport:{width:L,height:A0},deviceScaleFactor:+s}),E=[];p.on('pageerror',e=>E.push(e.message));await p.addInitScript('window.__regia={ferma:1}');await p.goto('file://'+Q+'esce/scalata.html');await p.waitForFunction(()=>window.__pronta,null,{timeout:15000});
await p.addStyleTag({content:`.tavolo{display:block!important;padding:0!important}.tel{position:fixed!important;inset:0!important;width:100vw!important;height:100vh!important;max-width:none!important;max-height:none!important;border:0!important;border-radius:0!important;box-shadow:none!important}.foglio,.testata,.insegna,.eti,.strato.stelle,.strato.nubi,.strato.monti,.strato.colline,.astro{display:none!important}
 .cieli i{opacity:1!important}.cieli .c1{mask-image:linear-gradient(0deg,#0000 30%,#000 48%)}.cieli .c2{mask-image:linear-gradient(0deg,#0000 46%,#000 62%)}.cieli .c3{mask-image:linear-gradient(0deg,#0000 66%,#000 84%)}
 .st{position:absolute;border-radius:50%;background:#fff}
 .nota{position:absolute;z-index:9;width:318px;padding:15px 18px 18px;border:4px solid #191b21;border-radius:26px;background:#fff;box-shadow:0 7px 0 #191b21;font:760 30px/1.1 Bricolage;letter-spacing:-.02em;color:#121b2f;text-wrap:balance}.nota b{display:block;font-size:37px;line-height:1.02;font-weight:800;letter-spacing:-.035em;margin-bottom:6px}.nota.oro{background:#ffda48}
 .titolo{position:absolute;z-index:9;left:50%;top:44px;translate:-50% 0;padding:18px 48px 26px;border:5px solid #191b21;border-radius:44px;background:#ffda48;box-shadow:0 10px 0 #191b21;color:#121b2f;font-family:Bricolage;text-align:center;white-space:nowrap}.titolo h1{margin:0;font-size:92px;line-height:1;font-weight:800;letter-spacing:-.045em}.titolo p{margin:8px 0 0;font-size:35px;line-height:1.1;font-weight:720}
 .busta{animation:none!important;transform:translateY(-62px) scale(.86)!important;transform-origin:50% 100%}`});
await p.evaluate(async({L,A0})=>{await scena('due');const P=A.P,casa=P.casa,z=.735,cy=-620;P.misura();P.cam.x=0;P.cam.y=cy;P.cam.z=z;P.fuoco=.5;const X=x=>L/2+x*z,Y=y=>A0/2+(y-cy)*z;
  const el=n=>P.strati.find(s=>s.el.classList.contains(n)).el,gente=P.strati.find(s=>s.el.classList.contains('gente')),assi=P.strati.find(s=>s.el.classList.contains('assi')),luce=casa.querySelector('.luce');
  luce.style.background='linear-gradient(0deg,#ffffff00 34%,#ffb86222 50%,#f0688f30 64%,#2b2f7a3a 84%)';
  // monti, colline e nuvole alla distanza giusta per questa inquadratura
  const fondo=P.strato('fondo',1);casa.insertBefore(fondo.el,luce);fondo.metti(Z.monti,-60,-180,1.32);fondo.metti(Z.colline,0,-60,1.05);
  const nu=P.strato('nuv',1);casa.insertBefore(nu.el,luce);for(const[x,y,k]of[[-640,-180,1.1],[430,-330,1],[-560,-640,1.2],[330,-905,.8],[-700,-1330,1],[430,-1540,1.1],[-420,-1590,.8]])nu.metti(Z.nuvola,x,y,k);
  const cielo=document.createElement('div');cielo.style.cssText='position:absolute;inset:0;overflow:hidden';let h='';for(let i=0;i<90;i++){const x=(i*.6180339)%1,y=.36*((i*.7548776)%1),r=1.3+(i*7%5)*.55;h+=`<i class="st" style="left:${x*L}px;top:${y*A0}px;width:${r*2}px;height:${r*2}px;opacity:${(.4+(i*13%7)*.08)*Math.min(1,(.36-y)*7)}"></i>`}cielo.innerHTML=h;casa.insertBefore(cielo,fondo.el);
  const[sx,sy,sw,sh]=Z.sole.box,sole=document.createElement('div');sole.style.cssText=`position:absolute;left:${L*.812}px;top:${A0*.425}px;width:158px;height:158px`;sole.innerHTML=incarta(fresca(Z.sole.d),Z.sole.box,150,150);casa.insertBefore(sole,fondo.el);
  // i momenti: chi, dove, mossa, asse (1 corta, 3 lunga), opzione
  const mk=(chi,x,y,mossa,{asse=0,verso,opz,luci=0,rot=0}={})=>{const lato=x<0?-1:1,S=creaScalatore(P,gente,chi,{x,y});S.lato=lato;S.verso=verso??-lato;S.rot=rot;S.fa(mossa);S.da=ora()-.5;if(opz)vesti(S,opz,luci);if(asse){const m=P.mobile(assi,Z['asse'+asse],{k:asse>1?.72:1});m.verso=lato;m.x=lato*112;m.y=y;m.op=1;m.rot=rot?0:0}return S};
  A.due.forEach(S=>{S.vis=0;S.assi.forEach(m=>m.op=0)});
  // 1 · la scelta segreta
  const a=mk('tu',-172,0,'attesa',{asse:1}),b=mk('rally',172,0,'attesa',{asse:1});for(const[S,t]of[[a,'30%'],[b,'?']]){const e=A.busta(S,t);if(t!=='?')e.classList.add('apri')}
  // 2 · si sale
  mk('tu',-151,-478,'parete');
  // 3 · la leva
  mk('rally',112+286*.72-52,-560,'trema',{asse:3,verso:1});
  // 4 e 5 · le opzioni
  mk('rally',172,-1190,'attesa',{asse:1,opz:'put'});mk('tu',-172,-1290,'evviva',{opz:'call',luci:3});
  // 6 · il prestito
  const giu=mk('tu',-292,452,'evviva',{verso:1}),R=mk('rally',-118,500,'attesa',{verso:-1}),s=P.mobile(gente,Z.sacchetto,{k:.95});s.x=-204;s.y=508;s.op=1;
  const N=(x,y,t,d,c='')=>casa.insertAdjacentHTML('beforeend',`<div class="nota ${c}" style="${x<0?`left:${-x}px`:`right:${x}px`};top:${Y(y)}px"><b>${t}</b>${d}</div>`);
  N(-30,-215,'Investi in segreto','dal 10% al 100%, prima di vedere la domanda');
  N(-30,-640,'Se indovini, sali','guadagni quanto hai investito; se sbagli lo perdi');
  N(30,-505,'La leva 3x','l’asse si allunga: guadagni e perdi il triplo');
  N(30,-1140,'La put','un ombrello: se va male ti ridà una parte');
  N(-30,-1240,'La call','un razzo: paga se le indovini tutte e tre');
  N(30,150,'Sei a zero?','Rally ti presta 10.000 €, una volta sola','oro');
  casa.insertAdjacentHTML('beforeend','<div class="titolo"><h1>Tu contro Rally</h1><p>La scalata in due: nove domande, soldi finti</p></div>');
  await P.pronto()},{L,A0});
await p.waitForTimeout(900);await p.screenshot({path:out,...(out.endsWith('.jpg')?{type:'jpeg',quality:90}:{})});if(E.length)console.log(E.slice(0,4));await b.close();
