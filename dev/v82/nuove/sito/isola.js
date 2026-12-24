// L'isola: un corso è un posto vero, un capitolo una moneta, una lezione una lucerna da accendere.
// Stessa porta del palazzo: riceve lo stato, chiama le azioni e non sa niente dell'app.
import {fuori} from './palazzo.js';
import {oggetto} from './oggetti.js';
import {scena,sposta,css,ora} from './isola/scena.js';
import {ISOLE} from './isola/posti.js';
import {moneta,tondello,fiammella,METALLI} from './isola/monete.js';
const B='#191b21',GR=Math.PI/180,TAU=Math.PI*2,R=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const svg=(v,d,o='')=>`<svg viewBox="${v}" fill="none" stroke="${B}" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true" ${o}>${d}</svg>`;
const esc=t=>String(t??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const $h=t=>{const e=document.createElement('template');e.innerHTML=t.trim();return e.content.firstElementChild};
const chiave=(k,c,i)=>`${k}-${c}${i==null?'':'-'+i}`,fra=(x,a,b)=>x<a?a:x>b?b:x,mix=(a,b,k)=>a+(b-a)*k;
const FRECCIA=svg('0 0 24 24','<path d="M4 12h15M13 5l7 7-7 7" stroke-width="3.200"/>','width="24" height="24"');
// andamenti: dolce parte e arriva piano, molla supera un poco e torna
const dolce=k=>k*k*(3-2*k),fuoriE=k=>1-(1-k)**3,molla=k=>{const c=1.9;return 1+(c+1)*(k-1)**3+c*(k-1)**2};
// giri sul cerchio: la differenza più corta tra due angoli
const giroCorto=a=>{a=(a+Math.PI)%TAU;return(a<0?a+TAU:a)-Math.PI};
let ricordo=null,salutato=false;                    // che cosa hai già visto accendersi, anche se la schermata si chiude e si riapre
const stelle=`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="260" height="300" fill="#fff">${R(30,i=>{return`<circle cx="${(i*83+(i*i*17)%41)%252+4}" cy="${(i*59+(i*i*29)%53)%292+4}" r="${.9+(i%3)*.35}" opacity="${.35+(i%4)*.12}"/>`})}</svg>`)}")`;
const fiocchi=`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="200" height="240" fill="#fff">${R(15,i=>`<circle cx="${(i*67+(i*i*23)%31)%196+2}" cy="${(i*47+(i*i*13)%37)%236+2}" r="${1.4+(i%3)*.8}" opacity="${.55+(i%3)*.15}"/>`)}</svg>`)}")`;
const NUBE='<path d="M8 34q2-15 18-13Q31 4 50 9q11-9 23 1 16-1 17 13 14-1 14 11z" fill="var(--nube)" stroke="var(--nube-b)" stroke-width="2.4"/>';
const coriandoli=()=>`<div class="festa" aria-hidden="true">${R(26,i=>`<i style="--x:${(i*61)%100}%;--t:${((i*37)%14)/10}s;--k:${['#ffda48','#85eabe','#8fc5ff','#ffb4c8','#fff','#ffab8a'][i%6]};--g:${(i*47)%360}deg"></i>`)}</div>`;

export function isola(ospite,{nome='sardi',programma,altrove=[],leggi,azioni,adesso,altri,primo,modello:M,rally:RD}){
  const I=ISOLE[nome],radice=ospite.shadowRoot??ospite.attachShadow({mode:'open'}),t=adesso??fuori(),calma=matchMedia('(prefers-reduced-motion:reduce)').matches;
  const CORSI=Object.fromEntries(programma.map(c=>[c.k,c]));let S=leggi(),formula,vivo=true,fermo=false;
  const P=I.posti.map((p,i)=>{const x=CORSI[p.k].cap.find(y=>y.n===p.c);return{...p,i,x,id:chiave(p.k,p.c),a:M.posti[i].a,y:M.posti[i].y,L:x.lez.map(l=>chiave(p.k,p.c,l.i)),lum:M.lucerne.map((l,j)=>l.p===i?j:-1).filter(j=>j>=0)}});
  const facce=Object.keys(I.facce),facciaDi=k=>P.filter(p=>p.k===k);
  const acceso=id=>!!S.luci[id],fioco=id=>!!S.luci[id]?.fioca,battuta=p=>!!S.conio?.[p.id],provato=p=>!!S.tetti[p.id];
  const caso=p=>{const n=p.L.filter(acceso).length;return{n,tot:p.L.length,piene:n===p.L.length,poi:p.x.lez.find((l,j)=>!acceso(p.L[j])),fioche:p.L.filter(fioco)}};
  const daBattere=()=>P.filter(p=>provato(p)&&!battuta(p)),specialePronta=()=>facce.find(k=>facciaDi(k).every(battuta)&&!S.conio?.[k]);
  const trova=(k,c)=>P.findIndex(p=>p.k===k&&p.c===c);
  // quanto è chiaro il cielo: un passo per moneta. A metà c'è l'alba, alla fine il giorno
  const chiaro=n=>{const m=facciaDi(facce[0]).length;return n<=m?n/m*.5:.5+(n-m)/(P.length-m)*.5};
  let att=Math.max(0,trova(S.qui?.k,S.qui?.c));

  /* ---- la schermata ---- */
  radice.querySelector('.pz')?.remove();
  const box=$h(`<div class="pz is" style="--stelle:${stelle.replace(/"/g,'&quot;')}">
    <div class="cielo" aria-hidden="true"><i class="notte-s"></i><i class="astro-s">${svg('0 0 100 100','<circle cx="50" cy="50" r="36" fill="var(--astro)" stroke-width="3.4"/><g class="luna"><circle cx="50" cy="50" r="36" fill="#fff6cf" stroke-width="3.4"/><g stroke="none" fill="#f1dd9c"><circle cx="38" cy="36" r="7"/><circle cx="60" cy="30" r="4.500"/><circle cx="66" cy="46" r="6"/><circle cx="46" cy="55" r="4"/></g></g>','width="92" height="92"')}</i>${svg('0 0 110 40',NUBE,'class="nube u1" width="104"')}${svg('0 0 110 40',NUBE,'class="nube u2" width="72"')}${svg('0 0 110 40',NUBE,'class="nube u3" width="88"')}</div>
    <i class="raggi" aria-hidden="true"></i><canvas class="tela" aria-hidden="true"></canvas>${t.neve&&!calma?`<i class="fiocchi" style="background-image:${fiocchi.replace(/"/g,'&quot;')}" aria-hidden="true"></i>`:''}
    <div class="tocca" tabindex="0" role="group" aria-roledescription="isola che gira" aria-label="${esc(I.nome)}. Le frecce la fanno girare."></div>
    <div class="perni"></div><p class="voce" role="status"></p>
    <header class="testa"></header><div class="lato"></div><footer class="piede"></footer></div>`);
  radice.append(box);const $=q=>box.querySelector(q),tela=$('.tela'),tocca=$('.tocca'),perni=$('.perni'),voce=$('.voce');
  const Q=scena(tela,M,{fine:(devicePixelRatio||1)>1?2:1}),O=Q.O;O.neve=t.neve?.5:0;

  /* ---- movimenti: uno alla volta o insieme, e un tocco li porta alla fine ---- */
  let moti=[];const muovi=(d,f,e=dolce)=>new Promise(ok=>{if(calma||d<=0){f(1);sporca();return ok()}moti.push({t:0,d,f,e,ok})}),aspetta=d=>muovi(d,()=>{},k=>k);
  const passo=dt=>{if(!moti.length)return;const l=moti;moti=[];for(const m of l){m.t+=dt;const k=Math.min(1,m.t/m.d);m.f(m.e(k),k);if(k<1)moti.push(m);else m.ok()}sporca()};
  let daDisegnare=2;const sporca=()=>{daDisegnare=2};

  /* ---- che cosa è acceso adesso sullo schermo: segue lo stato, ma con calma ---- */
  const liv=P.map(()=>0),fio=P.map(()=>0),lampo=P.map(()=>0),lum=M.lucerne.map(()=>({v:0,f:0,w:0,s:1})),fette=P.map(()=>0);let centro=0,giorno=0,sera=0,lampoC=0,scint=[];
  function prendi(){P.forEach((p,i)=>{const s=caso(p);liv[i]=s.n/s.tot;fio[i]=s.n?s.fioche.length/s.tot:0;fette[i]=battuta(p)?1:0;p.lum.forEach((j,q)=>{const id=p.L[q];lum[j]={v:acceso(id)?1:0,f:fioco(id)?1:0,w:S.fondo[id]?1:0,s:1}})});
    const n=P.filter(battuta).length;centro=n/P.length;giorno=chiaro(n);sera=n===P.length&&t.notte?1:0}
  const FUORI=7.98,ALTO=2.0,RAL={a:0,r:FUORI,y:.02,h:ALTO,m:'fermo',t:0,volte:0,verso:1,vel:1,su:0,occhi:2.4,prossima:14,quieto:0};
  // la strada di Rally passa un po' più in fuori delle lucerne
  const suolo=(a,r)=>[Math.sin(a)*r,Math.cos(a)*r];
  function luci(){const poz=[],fu=[],notte=Q.colori().notte;
    P.forEach((p,i)=>Q.gruppo(i,liv[i],fio[i],lampo[i]));Q.gruppo(15,centro,0,lampoC);Q.gruppo(16,1);
    M.lucerne.forEach((l,j)=>{const q=lum[j],v=q.v*(1-.45*q.f);Q.gruppo(32+j,q.v,q.f*.6);if(q.v<=.01)return;poz.push([l.x,l.z,.95*Math.min(1,q.v*1.1),1-.35*q.f,.9*v,0]);fu.push([l.x,l.y+.115,l.z,.155*v*q.s,1,1,q.w,j*1.7],[l.x,l.y+.10,l.z,.80*v*q.s,0,(q.f?.5:1)*Math.min(1.6,q.s),q.w,j])});
    if(!rito&&!calma&&O.met<=0){const p=P[att],q=caso(p),j=q.poi?p.x.lez.indexOf(q.poi):-1;if(j>=0){const l=M.lucerne[p.lum[j]],b=.5+.5*Math.sin(O.t*3.2);fu.push([l.x,l.y+.06,l.z,.42+.14*b,0,.55+.55*b,0,0])}}
    M.pozze.forEach(z=>{const v=z[3]===15?centro:liv[z[3]];if(v>=z[4])poz.push([z[0],z[1],z[2]*fra((v-z[4])*9,.25,1),1,.32,0])});
    const[x,z]=suolo(RAL.a,RAL.r);if(RAL.vista!==false){const la=RAL.a+(RAL.latoL??1)*.098,[lx,lz]=suolo(la,RAL.r-.10),su=RAL.y<.5;poz.push([x,z,.52,0,0,.75*(1-Math.min(1,RAL.su*.7))]);if(su){Q.muovi('lanterna',sposta(lx,.03,lz,0,1.2));if(notte>.02||giorno<.98){poz.push([lx,lz,1.75*(.55+.45*notte),.96,.9,0]);fu.push([lx,.30,lz,1.7,0,.62,0,3])}}else Q.muovi('lanterna',sposta(0,-60,0))}else Q.muovi('lanterna',sposta(0,-60,0));
    for(const s of scint)fu.push([s.p[0],s.p[1],s.p[2],s.g,2,s.v,s.w??0,0]);
    Q.gruppo(14,liv[14],fio[14],lampo[14]);O.settori.set(fette);Q.pozze(poz);Q.luci(fu)}

  /* ---- da dove si guarda ---- */
  const EL=32,cam={a:P[att].a,z:1,el:EL,occhio:null,scossa:0,f:0};let W=1,H=1,palco={su:110,giu:560};
  function inquadra(){
    const alto=palco.giu-palco.su,vicino=Math.min(W/8.4,alto/mix(8.3,5.0,cam.f)),lontano=Math.min(W/18.2,alto/11.5),o=cam.occhio;let u=Math.exp(mix(Math.log(lontano),Math.log(vicino),cam.z)),r=mix(0,4.7,cam.z),y=mix(.4,1.15,cam.z),yc=palco.su+alto*mix(.545,.545,cam.z),el=cam.el,c=[Math.sin(cam.a)*r,y,Math.cos(cam.a)*r];
    if(o){const k=o.k;u=Math.exp(mix(Math.log(u),Math.log(Math.min(W/o.w,alto/(o.al??o.w))),k));c=c.map((v,i)=>mix(v,o.c[i],k));el=mix(el,o.el,k);yc=mix(yc,palco.su+alto*(o.yc??.5),k)}
    O.az=cam.a+(o?.az??0)*(o?.k??0);O.el=el*GR;O.dist=46;O.centro=c;O.fov=2*Math.atan(H/(u*2*46));O.sx=cam.scossa?Math.sin(O.t*90)*cam.scossa*.02:0;O.sy=1-2*yc/H+(cam.scossa?Math.cos(O.t*77)*cam.scossa*.03:0);O.tratto=fra(u/36,.85,1.6);
    // dove cade l'orizzonte, per metterci sopra il sole o la luna
    const e=O.el,ey=c[1]+Math.sin(e)*46,ex=Math.hypot(c[0]+Math.sin(O.az)*Math.cos(e)*46,c[2]+Math.cos(O.az)*Math.cos(e)*46),qy=ey+.8+78,l=Math.hypot(ex,qy),f=e-(Math.atan2(qy,ex)-Math.asin(Math.min(1,78/l)));cam.u=u;cam.oriz=(1-(Math.tan(f)/Math.tan(O.fov/2)+O.sy))/2*H}
  function misura(){const r=box.getBoundingClientRect();W=Math.max(200,r.width);H=Math.max(200,r.height);Q.misura(W,H,Math.min(devicePixelRatio||1,qual));const h=$('.testa').offsetHeight,p=$('.piede').offsetHeight;palcoV={su:h-6,giu:H-p+4};if(!palcoF)palco={...palcoV};sporca()}
  let palcoV={...palco},palcoF=null,qual=2;const portaPalco=(x,d=.4)=>{palcoF=x;const a={...palco},b=x??palcoV,f0=cam.f,f1=x&&x.vicino?1:0;return muovi(d,k=>{palco.su=mix(a.su,b.su,k);palco.giu=mix(a.giu,b.giu,k);cam.f=mix(f0,f1,k)})};

  /* ---- il cielo ---- */
  let cieloV='';
  function cielo(){const c=Q.ora(giorno,sera),n=c.notte,k=[giorno,sera].join();O.astro=[.52,1,n>.6?[1,.94,.70]:[1,.95,.80]];
    const st=box.style,or=cam.oriz??200,y=giorno<.4||sera?or-mix(26,64,1-cam.z):mix(or-8,or-mix(34,86,1-cam.z),fra((giorno-.5)/.5,0,1));st.setProperty('--astro-y',Math.round(y)+'px');st.setProperty('--astro-o',fra((.92-cam.z)*3,0,1).toFixed(2));st.setProperty('--gira',(-cam.a*46).toFixed(1)+'px');if(k===cieloV)return;cieloV=k;
    c.cielo.forEach((x,i)=>st.setProperty('--k'+i,css(x)));st.setProperty('--mare',css(c.mare[0]));st.setProperty('--stelle-o',fra(n*1.25-.2,0,1).toFixed(2));st.setProperty('--testa',giorno>.62&&!sera?'#121b2f':'#fff');st.setProperty('--nube',css([1,1,1].map((v,i)=>mix(v,c.cielo[2][i]*1.25,.25+n*.6))));st.setProperty('--nube-b',n>.4?css(c.spento[2]):B);st.setProperty('--astro',giorno<.62?'#ffc266':'#ffe06b');box.classList.toggle('luna-si',giorno<.4||!!sera);box.classList.toggle('chiara',giorno>.62&&!sera)}

  /* ---- Rally ---- */
  const FIG=Q.figure.rally={si:false,im:null,tinta:null};if(RD){const im=new Image();im.decoding='async';im.onload=()=>{FIG.im=im;FIG.si=true;sporca()};im.src=RD.src}
  const fai=(m,volte=1,poi)=>{RAL.m=m;RAL.t=0;RAL.volte=volte;RAL.poi=poi;RAL.quieto=0};
  function vestito(){if(!RD)return;const riposo=RAL.m==='fermo'&&RAL.batte>0;const d=RD.mosse[riposo?'palpebra':RAL.m],f=riposo?(RAL.batte>.05&&RAL.batte<.13?1:0):d.n===1?0:d.ciclo?Math.floor(RAL.t/d.d*d.n)%d.n:Math.min(d.n-1,Math.floor(RAL.t/d.d*d.n)),[x,y]=d.p[f],[wx,wz]=suolo(RAL.a,RAL.r),k=RAL.h/RD.alto,resp=RAL.m==='fermo'||RAL.m==='dorme'?1+.013*Math.sin(O.t*(RAL.m==='dorme'?1.5:2.3)):1;
    Object.assign(FIG,{pezzo:[x/RD.w,y/RD.h,d.w/RD.w,d.h/RD.h],x:wx,y:RAL.y+RAL.su,z:wz,h:d.h*k*resp/Math.cos(Math.min(O.el,1.0)),fx:d.fx,fy:d.fy,asp:d.w/d.h/resp*Math.cos(Math.min(O.el,1.0)),verso:RAL.verso})}
  function vivi(dt){RAL.t+=dt;const d=RD?.mosse[RAL.m];if(RAL.m!=='fermo'&&d&&!RAL.fisso){if(RAL.volte&&RAL.t>=d.d*RAL.volte){const p=RAL.poi;fai('fermo');p?.()}}
    if(RAL.m==='fermo'){RAL.quieto+=dt;RAL.occhi-=dt;if(RAL.occhi<0){RAL.batte=.18;RAL.occhi=2.2+Math.random()*2.6}if(RAL.batte>0)RAL.batte-=dt;if(!calma&&!rito){RAL.prossima-=dt;if(RAL.prossima<0){RAL.prossima=16+Math.random()*10;fai('moneta')}if(RAL.quieto>75)fai('dorme',0)}}}
  // va a piedi lungo la strada, dalla parte più corta
  let passeggia=0;async function vaiA(a,svelto=1){const d=giroCorto(a-RAL.a);if(Math.abs(d)<.012){RAL.a=a;return}const mio=++passeggia,da=RAL.a,s=fra(Math.abs(d)*FUORI/7.4,.38,1.7)/svelto;if(Math.abs(d)>.05){RAL.verso=d>0?1:-1;fai('corsa',0)}await muovi(s,k=>{if(mio===passeggia){RAL.a=da+d*k;RAL.quieto=0}},k=>k<.5?2*k*k:1-2*(1-k)**2);if(mio!==passeggia)return;RAL.a=a;RAL.verso=1;RAL.latoL=1;fai('fermo')}
  // accanto alla prossima lucerna da accendere, o al centro del posto se è tutto fatto
  const casella=i=>{const p=P[i],s=caso(p),j=s.poi?p.x.lez.indexOf(s.poi):-1;return j<0?p.a+.16:p.a+accanto(p,j)};
  const accanto=(p,j)=>giroCorto(M.lucerne[p.lum[j]].a-p.a)+.115;

  /* ---- le parole ---- */
  let zitto;function di(t2,sec=5.5){clearTimeout(zitto);voce.innerHTML=t2;voce.classList.add('su');RAL.quieto=0;if(RAL.m==='dorme')fai('fermo');if(sec)zitto=setTimeout(taci,sec*1000);sporca()}
  const taci=()=>{clearTimeout(zitto);voce.classList.remove('su')};
  const spunto=()=>{const s=caso(P[att]);if(s.poi)return`${esc(s.poi.p)}<em>Sarà vero?</em>`;if(s.piene&&!provato(P[att]))return'Qui è tutto acceso. Cinque domande e la moneta è tua.';return null};

  /* ---- le monete sopra i posti ---- */
  const PE=P.map((p,i)=>{const b=$h(`<button type="button" class="perno" data-posto="${i}"><span></span></button>`);perni.append(b);return b});
  const disegnoPosto=(p,px,x={})=>{const s=caso(p),q={materia:I.materia,disegno:p.moneta,px};return battuta(p)?moneta({...q,metallo:I.facce[p.k].metallo,...x}):tondello({...q,fatte:s.n,tot:s.tot,fioche:s.fioche.length,numero:p.c,pronta:(s.piene||provato(p))?1:0,...x})};
  function etichetta(p){const s=caso(p);return`${p.c}. ${p.x.q}, ${p.nome}: ${battuta(p)?'moneta battuta':provato(p)?'moneta da battere':s.piene?'tutto acceso, manca il test':`${s.n} ${s.n===1?'luce':'luci'} su ${s.tot}`}`}
  function vestiPerni(){P.forEach((p,i)=>{const b=PE[i],s=caso(p),k=[battuta(p),s.n,s.fioche.length,provato(p),i===att].join();if(b.dataset.v===k)return;b.dataset.v=k;b.className='perno'+(i===att?' ora':'')+(battuta(p)?' fatta':s.piene?' pronta':'');b.firstChild.innerHTML=disegnoPosto(p,i===att?56:42)+(i===att?`<em>${esc(p.nome)}</em>`:'');b.setAttribute('aria-label',etichetta(p));if(i===att)b.setAttribute('aria-current','true');else b.removeAttribute('aria-current')})}
  function mettiPerni(){const via=rito||O.met>0;P.forEach((p,i)=>{const b=PE[i],d=giroCorto(p.a-O.az),v=Math.abs(d),si=!via&&v<mix(1.75,1.12,cam.z);if(!si){if(b.style.visibility!=='hidden')b.style.visibility='hidden';return}
      const[sx,sz]=suolo(p.a,5.05),[x,y]=Q.proietta(sx,p.y+(i===att?.62:.5)+(calma?0:Math.sin(O.t*1.7+i)*.05),sz),k=(i===att?mix(.86,1,cam.z):mix(.8,1,cam.z)*(1-v*.16))*fra(Math.sqrt(cam.u/(cam.z>.5?46:22)),.86,1.45);b.style.visibility='';b.style.zIndex=String(20-Math.round(v*8)+(i===att?20:0));b.style.opacity=v>mix(1.45,.86,cam.z)?'0':'';b.style.transform=`translate(${x.toFixed(1)}px,${y.toFixed(1)}px) translate(-50%,-100%) scale(${k.toFixed(3)})`})
    if(voce.classList.contains('su')){const[x,z]=suolo(RAL.a,RAL.r),p=Q.proietta(x,RAL.y,z),w=voce.offsetWidth,h=voce.offsetHeight,X=fra(p[0]-w*.42,12,Math.max(12,W-w-(W<600?66:12))),testaY=Q.proietta(x,RAL.y+RAL.h*1.02,z)[1],sotto=Math.max(palco.giu,palcoV.giu)-p[1]>h+12,Y=sotto?p[1]+13:Math.max(palco.su+4,testaY-h-13);voce.classList.toggle('alta',!sotto);voce.style.transform=`translate(${Math.round(X)}px,${Math.round(Y)}px)`;voce.style.setProperty('--px',fra(p[0]-X,24,w-24)+'px')}}

  /* ---- testa, lato e tasto ---- */
  const conta=()=>P.filter(battuta).length;
  function testa(){const p=P[att],c=CORSI[p.k],s=caso(p),n=conta();
    $('.testa').innerHTML=`<div class="riga"><button type="button" class="citta-b borsa" data-monete="1" aria-label="Le tue monete: ${n} su ${P.length}">${svg('0 0 34 30','<ellipse cx="13" cy="21" rx="10.500" ry="5" fill="#efae1c"/><path d="M2.500 15v6M23.500 15v6"/><ellipse cx="13" cy="15" rx="10.500" ry="5" fill="#ffda48"/><circle cx="22.500" cy="10.500" r="8" fill="#ffda48"/><path d="M25.200 8.200a3.600 3.600 0 1 0 0 4.600" stroke-width="2.200"/>','width="34" height="30" stroke-width="2.4"')}${n?`<b>${n}</b>`:''}</button><div class="tit"><small>${esc(c.t)} · capitolo ${p.c}</small><h1 style="--h:${p.x.q.length>25?17.5:p.x.q.length>17?20:24}px">${esc(p.x.q)}</h1></div>${S.serie?`<span class="serie" aria-label="${S.serie} giorni di fila">${svg('0 0 20 24','<path d="M10 2q1 5 5 8t3 8a8 7 0 0 1-16-1q0-4 3-6 0 3 2 4 0-8 3-13z" fill="#ff8d59" stroke-width="2.200"/>','width="17" height="20"')}<b>${S.serie}</b></span>`:''}</div>
      <nav class="case giro" aria-label="I posti di questa faccia">${facciaDi(p.k).map(q=>`<button type="button" data-vai="${q.i}" class="${q.i===att?'qui':''}" aria-label="${esc(etichetta(q))}">${disegnoPosto(q,27,battuta(q)?{}:{scuro:1})}</button>`).join('')}<button type="button" class="volta" data-volta="1" aria-label="Gira l’isola: ${esc(I.facce[facce.find(k=>k!==p.k)]?.nome??'')}">${svg('0 0 24 24','<path d="M4.500 9a8 8 0 0 1 14-2l2 2.500M19.500 15a8 8 0 0 1-14 2l-2-2.500M20.500 4v5.500H15M3.500 20v-5.500H9" stroke="currentColor" stroke-width="2.600"/>','width="21" height="21"')}</button></nav>`}
  function lato(){$('.lato').innerHTML=`${S.posta&&Object.keys(S.luci).length?`<button type="button" class="tondo" data-posta="1" aria-label="La stima di oggi">${svg('0 0 26 22','<rect x="2.500" y="3" width="21" height="16" rx="3" fill="#fff"/><path d="M3.500 5l9.500 8 9.500-8"/>','width="24" height="20" stroke-width="2.4"')}<b>1</b></button>`:''}<button type="button" class="tondo" data-largo="1" aria-label="${cam.z>.5?'Vedi tutta l’isola':'Torna vicino'}">${cam.z>.5?svg('0 0 24 24','<path d="M9 4H4v5M15 4h5v5M9 20H4v-5M15 20h5v-5" stroke-width="2.800"/>','width="20" height="20"'):svg('0 0 24 24','<path d="M4 9h5V4M20 9h-5V4M4 15h5v5M20 15h-5v5" stroke-width="2.800"/>','width="20" height="20"')}</button>`}
  function mossa(){const p=P[att],s=caso(p),bat=daBattere(),sp=specialePronta(),tutte=P.flatMap(q=>caso(q).fioche),n=Math.min(5,tutte.length);
    if(bat.length)return{tipo:'batti',p:bat.length===1?`Hai superato il test: ${bat[0].x.q}`:'Te le sei già guadagnate',t:bat.length===1?'Batti la moneta':`Batti ${bat.length} monete`,oro:1};
    if(sp)return{tipo:'finale',k:sp,p:`Hai tutte le monete di ${CORSI[sp].t}`,t:'Fai sorgere il sole',oro:1};
    if(n&&!S.ripassato)return{tipo:'riaccendi',ids:tutte.slice(0,5),p:n===1?'Un ripasso: una domanda, mezzo minuto':`Un ripasso: ${n} domande, ${n>2?'due minuti':'un minuto'}`,t:n===1?'Riaccendi una luce':`Riaccendi ${n} luci`};
    if(s.poi){const id=chiave(p.k,p.c,s.poi.i);return{tipo:'entra',id,p:`Accendi la luce ${s.poi.i} di ${s.tot} · ${S.aMeta===id?'l’hai già iniziata':(s.poi.m??5)+' minuti'}`,t:s.poi.t}}
    if(!provato(p))return{tipo:'tetto',p:'Il test: 5 domande, ne bastano 4',t:'Guadagna la moneta',oro:1};
    const y=P.slice(att+1).concat(P.slice(0,att)).find(q=>!battuta(q));if(y)return{tipo:'vai',i:y.i,p:`Prossimo posto: ${y.nome}`,t:y.x.q};
    const d=altrove[0];return d?{tipo:'altrove',k:d.k,p:'L’isola è finita. Prossima materia',t:d.t}:{tipo:'monete',p:'L’isola è finita',t:'Guarda le tue monete'}}
  function piede(){const a=mossa();$('.piede').innerHTML=`<button type="button" class="vai${a.oro?' oro':''}"><span><small>${esc(a.p)}</small><b class="${a.t.length>44?'fitto':a.t.length>26?'medio':''}">${esc(a.t)}</b></span><i>${FRECCIA}</i></button>`;$('.vai').onclick=()=>fallo(a)}
  function fallo(a){if(rito)return;({entra:()=>azioni.entra(a.id),tetto:()=>{const p=P[att];azioni.tetto(p.k,p.c)},riaccendi:()=>azioni.riaccendi(a.ids),batti:()=>batti(daBattere()),finale:()=>finale(a.k),vai:()=>porta(a.i),altrove:()=>azioni.altrove?.(a.k),monete:()=>collezione()})[a.tipo]()}
  const aggiornaTesti=()=>{testa();lato();piede();vestiPerni();sporca()};

  /* ---- girare ---- */
  let vel=0,arrivo=null,rito=null;
  // porta davanti il posto i: la vista gira e Rally ci va di corsa
  async function porta(i,{piano=1,dillo=true}={}){i=((i%P.length)+P.length)%P.length;const cambia=i!==att;att=i;if(cambia){azioni.qui?.(P[i].k,P[i].c);aggiornaTesti();taci()}
    const da=cam.a,d=giroCorto(P[i].a-da),mio=arrivo={},z=cam.z;vel=0;const s=fra(Math.abs(d)*.9+.32,.35,1.5)*piano;vaiA(casella(i),1/piano);
    await muovi(s,k=>{if(arrivo!==mio)return;cam.a=da+d*k;if(z<1&&dillo!=='largo')cam.z=mix(z,1,k)},dolce);if(arrivo!==mio)return;arrivo=null;if(z<1&&dillo!=='largo'){cam.z=1;lato()}
    if(dillo===true&&cambia&&!foglioA){const f=spunto();if(f)di(f)}}
  const piuVicino=a=>{let q=0,m=9;P.forEach((p,i)=>{const d=Math.abs(giroCorto(p.a-a));if(d<m){m=d;q=i}});return q};
  const dita=new Map();let tiro=null;
  tocca.addEventListener('pointerdown',e=>{if(rito){rito.tocco?.();return}try{tocca.setPointerCapture(e.pointerId)}catch{}dita.set(e.pointerId,[e.clientX,e.clientY]);arrivo=null;vel=0;tiro={x:e.clientX,y:e.clientY,t:performance.now(),mosso:0,el:cam.el,z:cam.z,d:dita.size>1?dist():0};sveglia()});
  const dist=()=>{const[a,b]=[...dita.values()];return Math.hypot(a[0]-b[0],a[1]-b[1])};
  tocca.addEventListener('pointermove',e=>{const p=dita.get(e.pointerId);if(!p||!tiro||rito)return;const dx=e.clientX-p[0],dy=e.clientY-p[1];dita.set(e.pointerId,[e.clientX,e.clientY]);
    if(dita.size>1){const d=dist();if(!tiro.d){tiro.d=d;tiro.z=cam.z}cam.z=fra(tiro.z+Math.log(d/tiro.d)*1.15,0,1);tiro.mosso=99;return sporca()}
    tiro.mosso=Math.max(tiro.mosso,Math.hypot(e.clientX-tiro.x,e.clientY-tiro.y));if(tiro.mosso<7)return;taci();const u=W/mix(18.2,8.4,cam.z)*mix(7,6.2,cam.z),g=-dx/u,ora2=performance.now();cam.a+=g;vel=mix(vel,g/Math.max(.004,(ora2-tiro.t)/1000),.45);tiro.t=ora2;cam.el=fra(cam.el+dy*.10,20,50);segui();sporca()});
  // mentre giri, titolo e tasto seguono il posto che hai davanti
  function segui(){const i=piuVicino(cam.a);if(i!==att){att=i;aggiornaTesti()}}
  function lascia(e){const p=dita.get(e.pointerId);dita.delete(e.pointerId);if(!p||!tiro)return;if(dita.size){tiro.d=0;return}const q=tiro;tiro=null;if(q.mosso<9)return tap(e.clientX,e.clientY);if(performance.now()-q.t>90)vel=0;
    if(q.d){const v=cam.z>.55?1:0,z=cam.z;if(v){porta(piuVicino(cam.a))}else muovi(.25,k=>{cam.z=mix(z,0,k)}).then(lato);return}
    const i=piuVicino(cam.a+fra(vel*.22,-.9,.9)),el=cam.el;muovi(.5,k=>{cam.el=mix(el,EL,k)});azioni.qui?.(P[i].k,P[i].c);if(cam.z<.5){cam.z=0;const a=cam.a,g=fra(vel*.28,-1.2,1.2);const mio=arrivo={};muovi(.8,k=>{if(arrivo===mio){cam.a=a+g*k;segui()}},fuoriE).then(()=>{if(arrivo===mio){arrivo=null;vaiA(casella(att))}});return}
    const era=att;att=i;if(era!==i)aggiornaTesti();porta(i).then(()=>{if(!arrivo&&!foglioA&&i!==qui0){const f=spunto();if(f)di(f)}qui0=i})}
  let qui0=att;tocca.addEventListener('pointerup',lascia);tocca.addEventListener('pointercancel',e=>{dita.delete(e.pointerId);tiro=null;porta(piuVicino(cam.a))});
  tocca.addEventListener('wheel',e=>{if(rito)return;e.preventDefault();if(e.ctrlKey||Math.abs(e.deltaY)>Math.abs(e.deltaX)){cam.z=fra(cam.z-e.deltaY*.0022,0,1);clearTimeout(rota);rota=setTimeout(()=>{const z=cam.z,v=z>.5?1:0;muovi(.3,k=>{cam.z=mix(z,v,k)}).then(lato)},180)}else{cam.a+=e.deltaX*.0026;segui();clearTimeout(rota);rota=setTimeout(()=>porta(piuVicino(cam.a)),160)}sveglia();sporca()},{passive:false});let rota;
  function tap(x,y){const r=box.getBoundingClientRect();x-=r.left;y-=r.top;const[a,b]=suolo(RAL.a,RAL.r),q=Q.proietta(a,RAL.y+RAL.h*.5,b);if(Math.hypot(q[0]-x,q[1]-y)<34+cam.z*16)return chiacchiera();
    if(cam.z<.4){const c=Q.proietta(0,2.6,0);if(Math.hypot(c[0]-x,c[1]-y)<40)return di(`<b>${esc(I.centro[0])}</b>${esc(I.centro[1])}`,9)}
    let i=-1,m=74;P.forEach((p,j)=>{if(Math.abs(giroCorto(p.a-O.az))>1.3)return;const[s,z]=suolo(p.a,5.4),c=Q.proietta(s,.9,z),d=Math.hypot(c[0]-x,c[1]-y);if(d<m){m=d;i=j}});if(i<0)return taci();if(i!==att||cam.z<.6)porta(i);else posto(i)}
  let detto=0;function chiacchiera(){fai('saluta');const p=P[att],f=spunto(),l=[f,`<b>${esc(p.nome)}</b>${esc(p.fatto)}`].filter(Boolean);di(l[detto++%l.length],8)}
  tocca.addEventListener('keydown',e=>{if(rito){if(e.key==='Enter'||e.key===' '){e.preventDefault();rito.tocco?.()}return}if(e.key==='ArrowRight'){e.preventDefault();porta(att+1)}else if(e.key==='ArrowLeft'){e.preventDefault();porta(att-1)}else if(e.key==='Enter'||e.key===' '){e.preventDefault();posto(att)}});
  async function largo(){const z=cam.z,v=z>.5?0:1;taci();arrivo=null;await muovi(.6,k=>{cam.z=mix(z,v,k)});lato()}
  box.addEventListener('click',e=>{const b=e.target.closest?.('button');if(!b||rito||b.closest('.velo-f,.cc'))return;const d=b.dataset;if(d.posto!=null){const i=+d.posto;if(i===att&&cam.z>.6)posto(i);else porta(i)}else if(d.vai!=null)porta(+d.vai);else if(d.volta){const k=facce.find(x=>x!==P[att].k),l=facciaDi(k),q=l.find(p=>!battuta(p))??l[0];porta(q.i)}else if(d.monete)collezione();else if(d.posta)azioni.posta();else if(d.largo)largo()});

  /* ---- i fogli ---- */
  let foglioA=null;
  const foglio0=(dentro,nomeF,{leggero=0}={})=>{foglioA?.via(1);const e=$h(`<div class="velo-f${leggero?' leggero':''}"><section class="foglio" role="dialog" aria-modal="true" aria-label="${esc(nomeF)}"><button type="button" class="tondo chiudi" data-chiudi="1" aria-label="Chiudi">${svg('0 0 24 24','<path d="M6 6l12 12M18 6L6 18" stroke-width="3"/>','width="20" height="20"')}</button>${dentro}</section></div>`);box.append(e);taci();
    let chiuso=0;const via=subito=>{if(chiuso)return;chiuso=1;if(foglioA===me)foglioA=null;e.classList.add('va');setTimeout(()=>e.remove(),calma||subito?0:200);if(leggero&&!subito){portaPalco(null);box.classList.remove('foglio-su')}};
    const me={e,via,su(f){e.addEventListener('click',v=>{v.stopPropagation();const b=v.target.closest?.('button'),d=b?.dataset;if(v.target===e||d?.chiudi)return via();if(d)f(d,me)});return me}};foglioA=me;
    if(leggero){box.classList.add('foglio-su');const h=e.querySelector('.foglio').offsetHeight;portaPalco({su:palcoV.su-(H<700?24:0),giu:Math.max(palcoV.su+150,H-h+26),vicino:1})}e.querySelector('.chiudi').focus({preventScroll:true});return me};
  box.addEventListener('keydown',e=>{if(e.key==='Escape'){if(foglioA)foglioA.via();else $('.cc')?.remove()}});
  const formule=q=>formula&&q.querySelectorAll('[data-tex]').forEach(e=>{if(!e.dataset.tex)return;const f=formula(e.dataset.tex);f.className='tex';e.replaceChildren(f);const k=e.clientWidth/f.scrollWidth;if(k<1)f.style.fontSize=Math.max(.62,k)+'em'});
  const elenco=l=>`<ul class="f-sai">${l.map(x=>`<li>${svg('0 0 24 24','<path d="M5 12.500l5 5 9-11" stroke="#2c9d75" stroke-width="4"/>','width="20" height="20"')}<span>${esc(x)}</span></li>`).join('')}</ul>`;
  /* il posto: il fatto vero, le sue luci, la moneta */
  function posto(i){const p=P[i],s=caso(p),x=p.x,b=battuta(p),fo=x.lez.filter(l=>l.sotto),ultima=s.piene;
    const f=foglio0(`<div class="p-testa">${disegnoPosto(p,86,b?{}:{scuro:0})}<div><small>Capitolo ${p.c}</small><h2>${esc(x.q)}</h2><p>${b?'La moneta è tua':provato(p)?'La moneta è da battere':ultima?'Tutto acceso, manca il test':`${s.n} ${s.n===1?'luce accesa':'luci accese'} su ${s.tot}`}</p></div></div>
      <div class="f-testo"><div class="fatto"><b>${esc(p.nome)}</b><p>${esc(p.fatto)}</p><small>${esc(p.fonte)}</small></div>
      <h3>Le luci</h3><ul class="luci">${x.lez.map((l,j)=>{const id=p.L[j],st=!acceso(id)?'spenta':fioco(id)?'fioca':S.fondo[id]?'viola':'accesa';return`<li><button type="button" data-lez="${id}">${fiammella(st)}<span><b>${esc(l.t)}</b><small>${st==='spenta'?`${l.m??5} minuti`:st==='fioca'?'Da ripassare':st==='viola'?'Anche a livello universitario':'Accesa'}</small></span>${svg('0 0 24 24','<path d="M9 5l7 7-7 7" stroke-width="3"/>','width="18" height="18" class="va-i"')}</button></li>`}).join('')}</ul>
      ${x.sai?.length?`<h3>${b?'Adesso sai':'Con la moneta saprai'}</h3>${elenco(x.sai)}`:''}
      ${fo.length?`<h3>Livello universitario</h3><p class="f-conta">Da dove escono i conti, un passaggio alla volta.</p><div class="pietre">${fo.map(l=>{const id=chiave(p.k,p.c,l.i),fa=!!S.fondo[id];return`<button type="button" class="pietra${fa?' si':''}" data-fondo="${id}"><span class="f" data-tex="${esc(l.sotto.f)}"></span><span class="giu">${esc(l.sotto.n)}${fa?' · fatto':''}</span></button>`}).join('')}</div>`:''}
      ${x.extra?`<h3>Per allenarti</h3><div class="pietre"><button type="button" class="pietra" data-allena="palestra"><span class="su">La palestra</span><span class="giu">${x.extra.stampi} esercizi, i numeri cambiano sempre</span></button><button type="button" class="pietra" data-allena="caso"><span class="su">Il caso lungo</span><span class="giu">${x.extra.domande} domande</span></button></div>`:''}</div>
      <div class="f-piede"><button type="button" class="cta" data-va="1">${esc(ctaDi(p))}</button></div>`,`${p.nome}, ${x.q}`,{leggero:1});
    f.su((d,g)=>{if(d.lez){g.via(1);portaPalco(null,.01);box.classList.remove('foglio-su');acceso(d.lez)?lezione(d.lez):azioni.entra(d.lez)}else if(d.fondo){g.via();azioni.fondo(d.fondo)}else if(d.allena){g.via();azioni.allena(p.k,p.c,d.allena)}else if(d.va){g.via();const a=mossaDi(p);a.tipo==='moneta'?guardaMoneta(p):fallo(a)}});formule(f.e)}
  const mossaDi=p=>{const s=caso(p);return provato(p)&&!battuta(p)?{tipo:'batti'}:s.poi?{tipo:'entra',id:chiave(p.k,p.c,s.poi.i)}:!provato(p)?{tipo:'tetto'}:{tipo:'moneta'}};
  const ctaDi=p=>({batti:'Batti la moneta',entra:caso(p).n?'Accendi la prossima luce':'Accendi la prima luce',tetto:'Fai il test e guadagna la moneta',moneta:'Guarda la moneta'})[mossaDi(p).tipo];
  /* una lezione accesa: quello che sai, e che cosa farci */
  function lezione(id){const[k,c,n]=id.split('-'),p=P[trova(k,+c)],l=p.x.lez.find(y=>y.i===+n),fi=fioco(id),chiedi=azioni.chiedi?.(id,l.dom);
    const f=foglio0(`<div class="f-cose">${(l.scena??[]).map(([o])=>oggetto(o,72)).join('')}</div><div class="f-testo"><small>${esc(l.t)}</small><h2>${esc(l.adesso)}</h2>${l.sotto?.f?`<div class="f-formula"><span class="f" data-tex="${esc(l.sotto.f)}"></span><span>${esc(l.sotto.n)}</span></div>`:''}${l.vero?`<p class="f-vero"><b>Nella vita vera.</b> ${esc(l.vero)}</p>`:''}
      <button type="button" class="cta" data-uno="1">${fi?'Riaccendila con una domanda':'Una domanda per ripassare'}</button>${chiedi?'<button type="button" class="cta chiara" data-chiedi="1">Chiedilo a un amico</button>':''}<div class="due"><button type="button" data-rifai="1">Rifai la lezione</button>${l.sotto?'<button type="button" data-giu="1">Livello universitario</button>':''}</div></div>`,l.t);
    f.su((d,g)=>{if(d.chiedi)return manda(chiedi,g.e);g.via(1);if(d.uno)azioni.riaccendi([id]);else if(d.rifai)azioni.entra(id);else if(d.giu)azioni.fondo(id)});formule(f.e)}
  async function manda({testo,link},e){const b=e.querySelector('[data-chiedi]');if(navigator.share)try{await navigator.share({text:testo,url:link});return}catch(x){if(x?.name==='AbortError')return}
    try{await navigator.clipboard.writeText(testo+' '+link);b.textContent='Copiata: incollala dove vuoi'}catch{b.replaceWith($h(`<p class="copia">${esc(testo)}<br>${esc(link)}</p>`))}}

  /* ---- la collezione ---- */
  const quando=x=>typeof x==='number'&&x>1e11?new Date(x).toLocaleDateString('it-IT',{day:'numeric',month:'long',year:'numeric'}):'';
  // la moneta speciale: l'isola incisa nel metallo, con la scritta attorno
  const ritratto=k=>new URL(`./isola/${nome}-${k}.webp`,import.meta.url).href;
  const speciale=(k,px,si=1)=>`<span class="spec${si?'':' no'}" style="--s:${px}px"><img src="${ritratto(k)}" alt="" width="${px}" height="${px}">${px>120?scritta(k,k+px,9):''}</span>`;
  function collezione(){box.querySelector('.cc')?.remove();taci();const n=conta(),e=$h(`<section class="cc mon" role="dialog" aria-modal="true" aria-label="Le tue monete"><div class="cc-t"><div class="riga"><button type="button" class="tondo" data-torna="1" aria-label="Torna all’isola">${svg('0 0 24 24','<path d="M15 5l-7 7 7 7" stroke-width="3.200"/>','width="22" height="22"')}</button><div class="tit"><small>${esc(I.nome)}</small><h1 style="--h:24px">Le tue monete</h1></div><button type="button" class="mostra" data-mostra="1">Mostrala</button></div></div>
    ${facce.map(k=>{const l=facciaDi(k),q=l.filter(battuta).length,sp=!!S.conio?.[k];return`<div class="via"><div class="via-t"><h2>${esc(CORSI[k].t)}</h2><span>${q} su ${l.length}</span><p>${esc(I.facce[k].nome)}</p></div><div class="vassoio">${l.map(p=>`<button type="button" data-moneta="${p.i}" class="${battuta(p)?'':'no'}">${disegnoPosto(p,62,battuta(p)?{}:{scuro:1})}<span>${esc(p.x.q)}</span></button>`).join('')}<button type="button" data-spec="${k}" class="sp ${sp?'':'no'}">${speciale(k,74,sp)}<span>${sp?esc(I.facce[k].speciale):'La moneta speciale'}</span></button></div></div>`}).join('')}
    ${altrove.map(c=>`<button type="button" class="altri" data-altrove="${esc(c.k)}"><span><b>${esc(c.t)}</b><small>Per ora vive ancora nel palazzo</small></span><i>${FRECCIA}</i></button>`).join('')}
    ${altri?`<button type="button" class="altri" data-altri="1"><span><b>${esc(altri.t)}</b><small>${esc(altri.p)}</small></span><i>${FRECCIA}</i></button>`:''}</section>`);
    box.append(e);box.classList.add('coperta');fermo=true;const via=()=>{e.classList.add('va');box.classList.remove('coperta');fermo=false;riparti();setTimeout(()=>e.remove(),calma?0:220)};e.querySelector('.tondo').focus({preventScroll:true});
    e.addEventListener('click',v=>{v.stopPropagation();const d=v.target.closest?.('button')?.dataset;if(!d)return;if(d.torna)via();else if(d.moneta!=null){const p=P[+d.moneta];if(battuta(p))guardaMoneta(p);else{via();porta(p.i)}}else if(d.spec){S.conio?.[d.spec]?guardaSpeciale(d.spec):foglio0(`<div class="f-testo centro"><h2>La moneta speciale</h2><p class="f-vero">Quando hai tutte le monete di «${esc(CORSI[d.spec].t)}», l’isola intera diventa una moneta. Non si può avere in altro modo.</p><button type="button" class="cta" data-chiudi="1">Va bene</button></div>`,'La moneta speciale').su(()=>{})}else if(d.altrove)azioni.altrove?.(d.altrove);else if(d.altri)azioni.altri();else if(d.mostra)mostra()})}
  function guardaMoneta(p){foglio0(`<div class="f-moneta"><button type="button" class="gira-m" data-gira="1" aria-label="Gira la moneta"><span class="d">${moneta({materia:I.materia,metallo:I.facce[p.k].metallo,disegno:p.moneta,px:164})}</span><span class="r">${rovescio(p)}</span></button></div><div class="f-testo"><small>${esc(I.nome)} · ${esc(p.nome)}</small><h2>${esc(p.x.q)}</h2><p class="f-conta">Moneta di ${METALLI[I.facce[p.k].metallo].n}${quando(S.conio?.[p.id])?`, battuta il ${quando(S.conio[p.id])}`:''}</p>${p.x.sai?.length?`<h3>Grazie a questa sai</h3>${elenco(p.x.sai)}`:''}<div class="fatto"><b>${esc(p.nome)}</b><p>${esc(p.fatto)}</p><small>${esc(p.fonte)}</small></div><button type="button" class="cta" data-va="1">Portami lì</button></div>`,'La moneta: '+p.x.q).su((d,g)=>{if(d.gira)g.e.querySelector('.gira-m').classList.toggle('girata');else if(d.va){g.via(1);const c=box.querySelector('.cc');c?.remove();box.classList.remove('coperta');fermo=false;riparti();porta(p.i)}})}
  const rovescio=p=>{const m=METALLI[I.facce[p.k].metallo];return`<svg viewBox="-1.12 -1.12 2.24 2.34" width="164" height="171" aria-hidden="true"><circle r=".97" fill="${m.c}" transform="translate(0 .085)" stroke="${B}" stroke-width=".075"/><circle r=".97" fill="${m.b}" stroke="${B}" stroke-width=".075"/><circle r=".90" fill="${m.a}" transform="translate(-.02 -.025)"/><circle r=".80" fill="${m.b}"/><circle r=".77" fill="${m.a}"/><text text-anchor="middle" font-family="Bricolage,system-ui,sans-serif" font-weight="800" fill="${m.c}"><tspan x="0" y="-.16" font-size=".20">CAPITOLO</tspan><tspan x="0" y=".40" font-size=".62">${p.c}</tspan></text></svg>`};
  function guardaSpeciale(k){const f=I.facce[k];foglio0(`<div class="f-moneta">${speciale(k,232)}</div><div class="f-testo centro"><small>${esc(CORSI[k].t)}</small><h2>${esc(f.speciale)}</h2><p class="f-conta">${facciaDi(k).length} monete battute${quando(S.conio?.[k])?`, finita il ${quando(S.conio[k])}`:''}</p><button type="button" class="cta" data-mostra="1">Mostrala a qualcuno</button></div>`,f.speciale).su((d,g)=>{if(d.mostra){g.via(1);mostra()}})}

  /* ---- il quadro da mandare ---- */
  async function mostra(){const f=foglio0('<div class="f-testo quadro-m"><h2>La tua isola</h2><div class="posto">La sto dipingendo…</div><button type="button" class="cta" data-manda="1" disabled>Manda l’immagine</button></div>','La tua isola').su(()=>{});await new Promise(r=>setTimeout(r,60));
    const b=await dipinto(),im=new Image();im.src=URL.createObjectURL(b);im.alt=`${I.nome}: ${conta()} monete su ${P.length}`;f.e.querySelector('.posto').replaceChildren(im);const file=new File([b],'centcraft.png',{type:'image/png'}),tasto=f.e.querySelector('.cta');
    if(navigator.canShare?.({files:[file]})){tasto.disabled=false;tasto.onclick=()=>navigator.share({files:[file],text:azioni.indirizzo?.()??''}).catch(()=>{})}else tasto.replaceWith($h('<p class="f-conta">Tieni premuta l’immagine per salvarla o mandarla.</p>'))}
  async function dipinto(){const w=540,h=675,r=2,era={W,H,palco:{...palco},cam:{...cam},px:Math.min(devicePixelRatio||1,qual),v:FIG.si};W=w;H=h;palco={su:120,giu:560};Object.assign(cam,{z:0,el:32,occhio:null});Q.misura(w,h,r);inquadra();vestito();luci();Q.ombre();Q.disegna();
    const c=document.createElement('canvas');c.width=w*r;c.height=h*r;const x=c.getContext('2d'),g=x.createLinearGradient(0,0,0,h*r*.62);Q.colori().cielo.forEach((k,i)=>g.addColorStop(i/3,css(k)));x.fillStyle=g;x.fillRect(0,0,c.width,c.height);x.drawImage(tela,0,0);
    W=era.W;H=era.H;palco=era.palco;Object.assign(cam,era.cam);Q.misura(W,H,era.px);sporca();quadro(true);
    const ch=giorno>.62&&!sera?'#121b2f':'#fff';x.scale(r,r);x.fillStyle=ch;x.textBaseline='alphabetic';x.font='800 24px Bricolage, sans-serif';x.fillText('centcraft',30,50);x.font='800 38px Bricolage, sans-serif';x.fillText(I.nome,30,98);
    // in fondo le ultime monete, e quelle speciali se ci sono già
    const l=[...P.filter(battuta),...facce.filter(k=>S.conio?.[k])].slice(-7),n=conta();x.fillStyle='#fff';x.strokeStyle=B;x.lineWidth=3;x.beginPath();x.roundRect(26,h-100,w-52,74,24);x.fill();x.stroke();x.fillStyle='#121b2f';x.font='800 21px Bricolage, sans-serif';x.fillText(`${n} ${n===1?'moneta':'monete'} su ${P.length}`,48,h-66);x.font='600 15px Bricolage, sans-serif';const ln=Object.keys(S.luci).filter(id=>P.some(p=>p.L.includes(id))).length;x.fillText(`${ln} ${ln===1?'luce accesa':'luci accese'}`,48,h-44);
    await Promise.all(l.map((p,i)=>new Promise(ok=>{const im=new Image(),X=w-46-(l.length-i)*33;im.onerror=ok;if(typeof p==='string'){im.onload=()=>{x.drawImage(im,X-3,h-89,50,50);x.strokeStyle=B;x.lineWidth=2.6;x.beginPath();x.arc(X+22,h-64,23.9,0,TAU);x.stroke();ok()};im.src=ritratto(p);return}
      im.onload=()=>{x.drawImage(im,X,h-86,44,46);ok()};im.src='data:image/svg+xml,'+encodeURIComponent(moneta({materia:I.materia,metallo:I.facce[p.k].metallo,disegno:p.moneta,px:88}).replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" '))})));
    return new Promise(ok=>c.toBlob(ok,'image/png'))}

  /* ---- si accende una luce ---- */
  const scintille=(x,y,z,n=12,f=1,w=0)=>{if(calma)return;for(let i=0;i<n;i++){const a=i/n*TAU+Math.random()*.6,v=(1.2+Math.random()*1.6)*f;scint.push({p:[x,y,z],d:[Math.cos(a)*v,2.2*f+Math.random()*2*f,Math.sin(a)*v],t:0,l:.55+Math.random()*.4,g:.10+Math.random()*.07,v:1,w})}};
  const vibra=x=>{try{navigator.vibrate?.(x)}catch{}};
  async function accendi(p,j,forte=1){const q=p.lum[j],l=M.lucerne[q],id=p.L[j],i=p.i,s=caso(p),da=liv[i],a=s.n/s.tot,f0=fio[i],f1=s.n?s.fioche.length/s.tot:0,L=lum[q],nuova=L.v<.5,era=L.f;L.w=S.fondo[id]?1:0;vibra(12);
    scintille(l.x,l.y+.15,l.z,forte?14:8,1,L.w);
    await Promise.all([muovi(.55,k=>{if(nuova)L.v=k;L.f=mix(era,0,k);L.s=1+Math.sin(Math.min(1,k)*Math.PI)*1.1},fuoriE),muovi(1.15,k=>{liv[i]=mix(da,a,k);fio[i]=mix(f0,f1,k);lampo[i]=1-k},dolce)]);L.s=1;lampo[i]=0}

  /* ---- si batte la moneta: tre tocchi, tre colpi ---- */
  const riposa=()=>{Q.muovi('maglio',sposta(0,0,0))};
  async function batti(lista){if(rito||!lista.length)return;foglioA?.via(1);taci();const una=lista.length===1;let p=lista[0],colpi=0;const primaL=caso(p);rito={};box.classList.add('rito');aggiornaTesti();
    if(p.i!==att&&una){rito=null;await porta(p.i,{dillo:false});rito={}}
    const c0=centro,g0={...RAL},occ=cam.occhio={k:0,w:5.2,al:6.0,c:[0,2.75,0],el:19,yc:.61};centro=Math.max(centro,.10);
    const ov=$h(`<div class="conio" role="dialog" aria-label="Batti la moneta"><p class="c-dire"><b>${una?'Tre colpi e la moneta è tua':'Una dopo l’altra'}</b><span>${una?'Il maglio è pronto.':`${lista.length} monete ti aspettano.`}</span></p><div class="c-faccia"></div><button type="button" class="c-batti" aria-label="Batti">${maglietto(0)}</button><div class="c-fine"></div></div>`);box.append(ov);
    // chi ha fretta tocca prima che il maglio sia pronto: quei tocchi non vanno persi, valgono per i colpi dopo
    let presto=0;ov.onclick=e=>{if(e.target.closest('.cta'))return;if(rito?.tocco)rito.tocco();else presto=Math.min(2,presto+1)};const faccia=ov.querySelector('.c-faccia'),mo=n=>moneta({materia:I.materia,metallo:I.facce[p.k].metallo,disegno:p.moneta,px:150,nitido:n});
    faccia.innerHTML=mo(.10);passeggia++;const an=cam.a-.62;
    await muovi(.95,k=>{occ.k=k;RAL.a=cam.a-.50*k+(g0.a-cam.a)*(1-k);RAL.r=mix(FUORI,2.42,k);RAL.y=mix(.02,1.30,k);RAL.su=Math.sin(k*Math.PI)*1.6;RAL.h=mix(ALTO,1.75,k)});RAL.su=0;fai('fermo');ov.classList.add('vista');
    const SU=.33,GIU=-.28;let quota=0;const alza=(d=.42)=>{const da=quota;return muovi(d,k=>{quota=mix(da,SU,k);Q.muovi('maglio',sposta(0,quota,0))},dolce)};await alza();
    const colpo=async()=>{fai('salto');muovi(.30,k=>{RAL.su=Math.sin(k*Math.PI)*.75},k=>k);await muovi(.26,(k)=>{},k=>k);await muovi(.10,k=>{quota=mix(SU,GIU,k*k);Q.muovi('maglio',sposta(0,quota,0))},k=>k);vibra([28,20,14]);lampoC=.8;scintille(0,2.60,.25,18,1.35);muovi(.42,k=>{cam.scossa=(1-k);lampoC=.8*(1-k)},k=>k);faccia.classList.remove('botta');void faccia.offsetWidth;faccia.classList.add('botta')};
    const attendi=()=>new Promise(ok=>{if(presto){presto--;return ok()}rito.tocco=()=>{rito.tocco=null;ok()}});const tb=ov.querySelector('.c-batti'),sotto2=ov.querySelector('.c-dire span');tb.focus({preventScroll:true});
    if(una){for(colpi=1;colpi<=3;colpi++){await attendi();await colpo();faccia.innerHTML=mo([,.42,.74,1][colpi]);tb.innerHTML=maglietto(colpi);sotto2.textContent=['','Ancora due.','Ancora uno.','Fatta.'][colpi];if(colpi===3){azioni.conia?.([p.id]);S=leggi()}await alza(colpi===3?.7:.36)}}
    else{await attendi();ov.querySelector('.c-dire').classList.add('meno');for(const q of lista){p=q;await colpo();faccia.innerHTML=mo(1);await alza(.2)}azioni.conia?.(lista.map(q=>q.id));S=leggi()}
    fai('festa',2);ov.insertAdjacentHTML('beforeend',coriandoli());vibra(30);faccia.classList.add('esce');
    const f=I.facce[p.k],n=facciaDi(p.k).filter(battuta).length,tot=facciaDi(p.k).length;
    ov.querySelector('.c-fine').innerHTML=una?`<small>Moneta di ${METALLI[f.metallo].n} · ${n} su ${tot}</small><h2>${esc(p.x.q)}</h2>${p.x.sai?.length?`<p>Adesso sai ${esc(minuscola(p.x.sai[0]))}</p>`:''}<button type="button" class="cta">Mettila al suo posto</button>`:`<small>${lista.length} monete battute</small><h2>Eccole tutte</h2><div class="fila-m">${lista.map(q=>moneta({materia:I.materia,metallo:I.facce[q.k].metallo,disegno:q.moneta,px:44})).join('')}</div><button type="button" class="cta">Mettile al loro posto</button>`;ov.classList.add('fatta');
    const tasto=ov.querySelector('.cta');tasto.focus({preventScroll:true});await new Promise(ok=>tasto.onclick=ok);
    // la moneta vola sul suo posto, lo spicchio di terra diventa d'oro e il cielo si schiarisce di un passo
    const r1=faccia.getBoundingClientRect(),bx=box.getBoundingClientRect(),n2=conta();ov.classList.add('esce');const vola=una?$h(`<div class="vola">${mo(1)}</div>`):null;if(vola)box.append(vola);const x0=r1.left+r1.width/2-bx.left,y0=r1.top+r1.height/2-bx.top,cc=centro,gg=giorno,s0=RAL.a,arr=casella(una?p.i:att);
    const F0=fette.slice();muovi(.95,k=>{occ.k=1-k;RAL.a=mix(s0,cam.a+giroCorto(arr-cam.a),k);RAL.r=mix(2.42,FUORI,k);RAL.y=mix(1.30,.02,k);RAL.su=Math.sin(k*Math.PI)*1.4;RAL.h=mix(1.75,ALTO,k)});
    if(vola)await muovi(1.0,k=>{const[sx,sz]=suolo(p.a,5.05),q=Q.proietta(sx,p.y+.62,sz);vola.style.transform=`translate(${mix(x0,q[0],k)}px,${mix(y0,q[1]-30,k)-Math.sin(k*Math.PI)*70}px) translate(-50%,-50%) rotateY(${k*720}deg) scale(${mix(1,.39,k)})`},dolce);else await aspetta(1);
    cam.occhio=null;RAL.su=0;RAL.a=arr;ov.remove();vola?.remove();rito=null;box.classList.remove('rito');riposa();ricordo=foto();vestiPerni();PE[p.i].classList.add('posata');setTimeout(()=>PE[p.i].classList.remove('posata'),900);vibra(16);const[sx,sz]=suolo(p.a,5.05);scintille(sx,p.y+.4,sz,16,1);aggiornaTesti();
    const b=lista.map(q=>q.i);await muovi(1.3,k=>{b.forEach(i=>{fette[i]=mix(F0[i],1,k)});centro=mix(cc,n2/P.length,k);giorno=mix(gg,chiaro(n2),k);lampo[p.i]=(1-k)*.8});prendi();
    const sp=specialePronta();if(sp){await aspetta(.35);return finale(sp)}
    if(una){const m=mossa();if(m.tipo==='vai'){await aspetta(.5);if(!rito&&!foglioA&&att===p.i&&!dita.size)porta(m.i)}}}
  const maglietto=n=>`<svg viewBox="0 0 100 100" width="104" height="104" fill="none" stroke="${B}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="50" cy="50" r="46" fill="#fff" stroke-width="3.4"/>${[0,1,2].map(i=>{const a=(i*120+9-90)*GR,b=((i+1)*120-9-90)*GR,q=x=>`${(50+37*Math.cos(x)).toFixed(1)} ${(50+37*Math.sin(x)).toFixed(1)}`;return`<path d="M${q(a)}A37 37 0 0 1 ${q(b)}" stroke="${i<n?'#ffb400':'#dfe4ef'}" stroke-width="8"/>`}).join('')}<g transform="rotate(-38 50 50)" stroke-width="3.4"><path d="M46 47h8v31h-8z" fill="#c98a4a"/><path d="M31 27h38q3 0 3 3v14q0 3-3 3H31q-3 0-3-3V30q0-3 3-3z" fill="#7c89a6"/><path d="M35 27v20M65 27v20" stroke-width="2.600"/></g></svg>`;
  const minuscola=x=>x?x[0].toLowerCase()+x.slice(1).replace(/[.]?$/,'.'):'';

  /* ---- una faccia finita: arriva il giorno e l'isola diventa la moneta speciale ---- */
  async function finale(k){if(rito)return;foglioA?.via(1);taci();const mio=rito={tocco:()=>salta()};box.classList.add('rito');aggiornaTesti();const f=I.facce[k],met=METALLI[f.metallo],g1=facce.indexOf(k)===0?.5:1,g0=Math.max(0,g1-.22),z0=cam.z,a0=cam.a,l=facciaDi(k),mezzo=l.reduce((s,p)=>s+p.a,0)/l.length;
    const ov=$h(`<div class="conio fin" role="dialog" aria-label="${esc(f.alba)}"><p class="c-dire"><b>${esc(f.alba)}</b><span>${esc(f.cosa)}</span></p><div class="c-giro"></div><div class="c-fine"><small>${esc(CORSI[k].t)} · finito</small><h2>${esc(f.speciale)}</h2><p>È l’isola intera, incisa ${met.n==='argento'?'nell’argento':'nel '+met.n}. Non si può avere in altro modo.</p><button type="button" class="cta">Mettila nella collezione</button></div></div>`);box.append(ov);ov.onclick=e=>{if(!e.target.closest('button'))mio.tocco?.()};
    const hf=ov.querySelector('.c-fine').offsetHeight;portaPalco({su:H*.18,giu:H*.84},.8);giorno=g0;const d0=giroCorto(mezzo-a0),d=d0+TAU*(d0<0?-1:1);await muovi(.8,q=>{cam.z=mix(z0,0,q)});ov.classList.add('vista');fai('festa',0);
    await muovi(3.2,q=>{cam.a=a0+d*q;giorno=mix(g0,g1,q)});fai('festa',2);await aspetta(.9);ov.classList.add('zitta');
    // vista dall'alto: il mare sparisce, tutto diventa metallo e si appiattisce
    O.metD=lin(met.d);O.metL=lin(met.l);RAL.vista=false;FIG.si=false;const occ=cam.occhio={k:0,w:18.4,al:18.4,c:[0,0,0],el:89.9,yc:.5};box.classList.add('metallo');portaPalco({su:26,giu:Math.max(260,H-hf-14)},1.5);
    await muovi(1.7,q=>{occ.k=q;O.met=fra(q*1.5-.3,0,1);O.piatto=mix(1,.16,q)});vibra(40);mio.tocco=null;
    const u=Math.min(W/18.4,(palco.giu-palco.su)/18.4),px=u*17.2,cg=ov.querySelector('.c-giro');cg.innerHTML=scritta(k,'F',9);cg.firstChild.style.cssText=`width:${px}px;height:${px}px`;cg.style.top=(palco.su+palco.giu)/2+'px';
    azioni.conia?.([k]);S=leggi();ov.insertAdjacentHTML('beforeend',coriandoli());ov.classList.add('fatta');const b=ov.querySelector('.cta');b.focus({preventScroll:true});const luccica=()=>{if(rito===mio&&ov.isConnected&&!ov.classList.contains('esce')){O.lampo=-1.7;muovi(1.5,q=>{O.lampo=-1.7+3.4*q}).then(()=>aspetta(2.2)).then(luccica)}};luccica();
    await new Promise(ok=>b.onclick=ok);ov.classList.add('esce');O.lampo=-2;box.classList.remove('metallo');portaPalco(null,.9);await muovi(1.1,q=>{occ.k=1-q;O.met=1-fra(q*1.6,0,1);O.piatto=mix(.16,1,q)});O.met=0;O.piatto=1;O.lampo=-2;cam.occhio=null;RAL.vista=true;FIG.si=!!FIG.im;ov.remove();rito=null;box.classList.remove('rito');ricordo=foto();prendi();aggiornaTesti();
    const y=P.find(p=>!battuta(p));cam.a=((cam.a%TAU)+TAU)%TAU;porta(y?y.i:att,{piano:1.4})}
  const salta=()=>moti.forEach(m=>{m.t=m.d});
  // la scritta attorno alla moneta speciale, come la legenda di una moneta vera
  const scritta=(k,id,fs)=>`<svg viewBox="0 0 200 200" aria-hidden="true"><path id="giro${id}" d="M100 100m-86.500 0a86.500 86.500 0 1 1 173 0a86.500 86.500 0 1 1-173 0" fill="none"/><text font-family="Bricolage,system-ui,sans-serif" font-size="${fs}" font-weight="800" letter-spacing="1.500" fill="${METALLI[I.facce[k].metallo].c}"><textPath href="#giro${id}" startOffset="25%" text-anchor="middle">${esc(`${I.nome.toUpperCase()} · ${I.anno}`)}</textPath></text></svg>`;
  const lin=h=>[1,3,5].map(i=>Math.pow(parseInt(h.slice(i,i+2),16)/255,2.2));

  /* ---- che cosa è cambiato da quando guardavi ---- */
  const foto=()=>({luci:Object.fromEntries(Object.entries(S.luci).map(([a,b])=>[a,!!b.fioca])),conio:{...S.conio},tetti:{...S.tetti}});
  async function novita(){const r=ricordo;ricordo=foto();if(!r)return;const nuove=[];P.forEach(p=>p.L.forEach((id,j)=>{if(acceso(id)&&(!(id in r.luci)||(r.luci[id]&&!fioco(id))))nuove.push([p,j,!(id in r.luci)])}));
    if(!nuove.length)return;const tante=nuove.length>6;if(tante||calma){prendi();luci();return}
    // riparto da com'era e accendo una luce alla volta
    for(const[p,j,n]of nuove){const q=lum[p.lum[j]];if(n)q.v=0;else q.f=1}
    const posti=[...new Set(nuove.map(x=>x[0]))];for(const p of posti){const mie=nuove.filter(x=>x[0]===p),s=caso(p);liv[p.i]=(s.n-mie.filter(x=>x[2]).length)/s.tot;fio[p.i]=(s.fioche.length+mie.filter(x=>!x[2]).length)/s.tot}
    rito={};for(const p of posti){if(p.i!==att||cam.z<1){rito=null;await porta(p.i,{dillo:false});rito={}}const mie=nuove.filter(x=>x[0]===p);RAL.a=p.a+accanto(p,mie[0][1]);await aspetta(.28);for(const x of mie){await accendi(p,x[1],x[2])}}
    rito=null;prendi();fai('festa',1,()=>{vaiA(casella(att))});await aspetta(.9);aggiornaTesti();const f=spunto();if(f&&!foglioA&&!rito){di(f,7);insegna(7.4)}}
  const insegna=dopo=>{try{if(localStorage.getItem('fl_isola_gira'))return}catch{return}setTimeout(()=>{if(!vivo||fermo||rito||foglioA||tiro)return;try{localStorage.setItem('fl_isola_gira','1')}catch{}di('<b>L’isola gira.</b>Trascinala con un dito, e tocca una moneta per sapere dove sei.',8)},dopo*1000)};
  // si apre da dove eri rimasto: chi ha appena superato un test trova il maglio pronto
  async function comincia(){prendi();
    if(calma){ricordo=foto();cam.a=P[att].a;RAL.a=casella(att);return}
    if(primo&&!Object.keys(S.luci).length&&!salutato){salutato=true;ricordo=foto();cam.z=0;cam.a=P[0].a-1.5;RAL.a=casella(0)-.5;box.classList.add('entra');rito={};aggiornaTesti();rito=null;const a=cam.a;arrivo={};await muovi(2.6,k=>{cam.a=mix(a,P[0].a,k);cam.z=fra(k*1.5-.5,0,1)},dolce);cam.z=1;arrivo=null;lato();await vaiA(casella(0));fai('saluta');di('<b>È tutto spento.</b>Qui sono nate le prime monete d’oro. Accendiamo la prima luce?',9);return}
    if(!ricordo){ricordo=foto();cam.z=.55;const z=cam.z;RAL.a=casella(att)-.35;muovi(.9,k=>{cam.z=mix(z,1,k)}).then(lato);await vaiA(casella(att));const f=spunto();if(f&&!foglioA)di(f)}
    else{RAL.a=casella(att);await novita()}
    const b=daBattere();if(b.length===1&&!rito){await aspetta(.3);batti(b)}}

  /* ---- il motore: disegna solo se serve ---- */
  let prima2=0,lento=0,buoni=0,ultimoD=0,inattivo=0;const sveglia=()=>{inattivo=0};
  function quadro(forza){if(Q.persa())return;inquadra();cielo();vestito();const nv=(O.t*.18)%1;
    for(let i=0;i<3;i++){const u=(nv+i/3)%1,on=liv[1]>.55?1:0,ov2=liv[10]>.8?1:0;Q.muovi('fumoA'+i,sposta(u*.42,u*1.35,0,0,on*Math.sin(Math.min(1,u*1.15)*Math.PI)*(1+u*1.1)+.0001));Q.muovi('vapore'+i,sposta(Math.sin(u*5+i)*.10,u*1.1,0,0,ov2*Math.sin(Math.min(1,u*1.1)*Math.PI)*(.8+u)+.0001))}
    const T=O.t,cel=(a,r,dx=0)=>[Math.sin(a)*r,Math.cos(a)*r];
    // la carovana e il corriere girano davvero attorno all'isola, quando il loro posto è acceso
    const giraA=(nomeP,i,v,f)=>{const p=P[i];if(liv[i]<.99||calma){Q.muovi(nomeP,nomeP==='carovana'?sposta(-.30,.05,.62,.12,.95):sposta(.42,.05,.66,.15,.92));return}const a=p.a+T*v,loc=a-p.a,rr=7.04,x=Math.sin(loc)*rr,z=Math.cos(loc)*rr-M.misure.posto,giu=Math.abs(giroCorto(a))<.10?.26:.08;Q.muovi(nomeP,sposta(x,giu+Math.abs(Math.sin(T*f))*.05,z,loc+(v>0?0:Math.PI),.95))};
    giraA('carovana',13,.035,3);giraA('corriere',14,-.16,8);
    const bi=liv[4]>.5?Math.sin(T*1.1)*.09:0;Q.muovi('bilancia',sposta(0,0,0,0,1,0,bi*.35));const sal=liv[8]>.1&&!calma?Math.max(0,Math.sin(T*.9)-.86)*7:0;Q.muovi('dadi',sposta(0,sal*.62,0,sal*1.57));Q.muovi('ruota',sposta(0,0,0,liv[12]>.6?T*3.4:0));
    const ba=(nm,a,r,y)=>{if(O.met>.02)return Q.muovi(nm,sposta(0,-60,0));const[x,z]=cel(a,r);Q.muovi(nm,sposta(x,y-r*r/156+Math.sin(T*1.3+r)*.05,z,a,1.05,Math.sin(T*.9)*.04,Math.sin(T*1.1+1)*.05))};ba('barcaA',T*.018+.62,10.7,-1.02);ba('barcaB',-T*.013-2.5,11.3,-1.02);
    luci();Q.disegna();mettiPerni()}
  function giro(ts){if(!vivo)return;if(!box.isConnected){chiudi();return}requestAnimationFrame(giro);if(fermo||document.hidden){prima2=0;return}
    const dt=prima2?Math.min(.05,(ts-prima2)/1000):.016,vero=prima2?ts-prima2:16;prima2=ts;O.t+=calma?0:dt;passo(dt);for(let i=scint.length-1;i>=0;i--){const s=scint[i];s.t+=dt;if(s.t>s.l){scint.splice(i,1);continue}s.d[1]-=9*dt;for(let j=0;j<3;j++)s.p[j]+=s.d[j]*dt;s.v=1-s.t/s.l;daDisegnare=2}if(!calma)vivi(dt);inattivo+=dt;
    // da fermi bastano 30 disegni al secondo, e dopo un po' ancora meno
    const vivace=moti.length||tiro||scint.length||RAL.m!=='fermo',ogni=vivace?0:calma?1e9:inattivo>40?90:30;if(daDisegnare<=0&&ts-ultimoD<ogni)return;ultimoD=ts;daDisegnare--;if(vivace||daDisegnare>0||((giri++)&3)===0)Q.ombre();quadro();
    // se il telefono fatica, si abbassa la definizione
    if(vivace&&vero<200){if(vero>34)lento++;else if(vero<22)lento=Math.max(0,lento-1);if(lento>26&&qual>1){qual=qual>1.5?1.5:1;lento=0;misura()}}}
  let giri=0;
  const riparti=()=>{prima2=0;sporca()};
  const chiudi=()=>{vivo=false;occhio?.disconnect();clearTimeout(zitto);Q.libera()};
  tela.addEventListener('tornata',sporca);document.addEventListener('visibilitychange',riparti);
  aggiornaTesti();misura();const occhio=new ResizeObserver(()=>{misura();if(!rito&&!calma)sporca()});occhio.observe(box);
  prendi();inquadra();quadro();tela.classList.add('si');requestAnimationFrame(giro);comincia().catch(e=>console.error(e));

  let vista0=JSON.stringify(S);
  function aggiorna(){if(!box.classList.contains('coperta'))fermo=false;const n=leggi(),f=JSON.stringify(n);if(f===vista0){riparti();return}vista0=f;S=n;if(rito){return}riparti();if(box.querySelector('.cc'))collezione();
    const i=trova(S.qui?.k,S.qui?.c);if(i>=0&&i!==att&&!dita.size){att=i;cam.a=P[i].a;RAL.a=casella(i)}
    giorno=chiaro(conta());aggiornaTesti();novita().then(()=>{prendi();sporca();const b=daBattere();if(b.length===1&&!rito&&!foglioA)batti(b)}).catch(e=>console.error(e))}
  return{aggiorna,radice,corso:()=>P[att].k,formule:f=>{formula=f;if(foglioA)formule(foglioA.e)},ferma:()=>{fermo=true},riparti:()=>{if(!box.classList.contains('coperta'))fermo=false;riparti()},chiudi,
    // per le prove: si può guardare e muovere tutto senza aspettare
    prova:{O,cam,P,RAL,Q,porta,batti:()=>batti(daBattere()),finale,collezione,posto,disegna:()=>quadro(true),stato:()=>({att,rito:!!rito,giorno,moti:moti.length,z:cam.z}),passa:s=>{for(let i=0;i<s*30;i++){O.t+=1/30;passo(1/30);vivi(1/30)}quadro(true)}}}}
