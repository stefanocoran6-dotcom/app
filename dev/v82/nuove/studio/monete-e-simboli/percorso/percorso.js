// La città è il percorso: tocchi un simbolo, Rally ci corre davanti, la città si avvicina ed esce l'argomento.
// Di giorno si colora con i corsi di partenza, di notte si accende con quelli avanzati. Chi ha un obiettivo vede le sue tappe numerate.
/*SCENA*/
const NOTTE=(()=>{/*NOTTE*/})();
const A=/*ARGOMENTI*/[],O=/*OBIETTIVI*/[],M=/*MONDO*/{},CARTA=/*CARTA*/{},POSE=/*POSE*/{},ABITI=/*ABITI*/{},MONETE=/*MONETE*/{},STRADE=/*STRADE*/{};
const $=n=>document.getElementById(n),tel=$('tel'),lim=(x,a,b)=>Math.max(a,Math.min(b,x)),CALMO=matchMedia('(prefers-reduced-motion:reduce)');
const ico=(d,n=22,w=2.6)=>`<svg width="${n}" height="${n}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const I={sx:ico('<path d="m15 5-7 7 7 7"/>'),dx:ico('<path d="m9 5 7 7-7 7"/>'),giu:ico('<path d="m6 9.500 6 6 6-6"/>',15,3.4),via:ico('<path d="M5 12h14M13 6l6 6-6 6"/>'),x:ico('<path d="M6 6l12 12M18 6 6 18"/>'),lente:ico('<circle cx="11" cy="11" r="6.500"/><path d="m20 20-4.300-4.300"/>'),ok:ico('<path d="m5 12.500 4.500 4.500L19 7.500"/>',22,3.2),
  luna:ico('<path d="M20 14.500A8.500 8.500 0 0 1 9.500 4 8.500 8.500 0 1 0 20 14.500Z"/>',23),sole:ico('<circle cx="12" cy="12" r="4.200"/><path d="M12 2.500v2M12 19.500v2M2.500 12h2M19.500 12h2M5.300 5.300l1.400 1.400M17.300 17.300l1.400 1.400M5.300 18.700l1.400-1.400M17.300 6.700l1.400-1.400"/>',23)};
const P=Object.fromEntries(A.map((a,i)=>[a.id,Object.assign(a,{i})])),nomeCorso=Object.fromEntries(A.map(a=>[a.k,a])),AVANTI=A.flatMap(a=>a.poi);
const nomi=x=>x.length<2?x.join(''):x.slice(0,-1).join(', ')+' e '+x.at(-1),uni=(n,a,b)=>`${n} ${n===1?a:b}`,testo=s=>s.replace(/[<&]/g,'');

/* ---- a che punto si è: due argomenti finiti, il terzo a metà, gli altri da cominciare ---- */
const F=Object.fromEntries(A.map(a=>[a.id,new Set()])),riempi=(id,n)=>{for(let i=1;i<=n;i++)F[id].add(i)};riempi('rocca',P.rocca.cap);riempi('londra',P.londra.cap);riempi('pisa',5);
const luci=new Set();let notte=false,scopo=null;
const quanti=a=>F[a.id].size,livello=a=>quanti(a)/a.cap,stato=a=>quanti(a)>=a.cap?'fatto':quanti(a)?'ora':'bianco',finiti=()=>A.filter(a=>stato(a)==='fatto').length;
// di notte: accesi i corsi avanzati finiti. Dove non ce ne sono, basta aver finito il corso di giorno
const acceso=a=>a.poi.length?luci.has(a.id):stato(a)==='fatto',accesi=()=>A.filter(acceso).length;
/* ---- l'obiettivo: le tappe, ognuna con i capitoli che servono ---- */
const tappe=()=>scopo?.tappe??[],tappaDi=a=>tappe().findIndex(t=>t.id===a.id),fattaT=t=>t.cap.every(c=>F[t.id].has(c)),tappeFatte=()=>tappe().filter(fattaT).length;
const adesso=()=>{if(scopo){const t=tappe().find(t=>!fattaT(t));return t?P[t.id]:null}return A.find(a=>stato(a)==='ora')??A.find(a=>stato(a)==='bianco')??null};
// il capitolo a cui si arriva: quello della tappa, altrimenti il primo che manca
const arrivo=a=>{const t=tappe()[tappaDi(a)];if(t&&!fattaT(t))return t.cap.find(c=>!F[a.id].has(c));for(let c=1;c<=a.cap;c++)if(!F[a.id].has(c))return c;return 1};
const daAccendere=()=>A.find(a=>a.poi.length&&stato(a)==='fatto'&&!acceso(a))??null;
const accanto=(a,v)=>{const i=notte?-1:tappaDi(a);return i>=0?P[tappe()[i+v]?.id]:A[a.i+v]};

/* ---- il motore: un solo giro di fotogrammi, che si ferma quando non succede niente ---- */
const S=scena($('tela'),M,{carta:CARTA,pose:POSE,abiti:ABITI,N:NOTTE}),st={q:{},mostra:{},salto:{},pieno:M.righe.map(()=>9),coriandoli:[],t:0,cam:{x:540,y:969,z:1},rally:null,cartelli:Object.fromEntries(A.map(a=>[a.id,{t:a.cartello,v:1,f:1,pop:1}]))};
const nati={},pieni={},moti=new Set(),R={k:0,su:0,storto:0,verso:1,posa:'calmo',abito:null,sbuffo:0};
let cercato=null,disegnato=0,modo='citta',scelto=null,corre=false,ultimo=0,quiete=0,giroNitido=0,cambia=false;
const E3=x=>1-(1-x)**3,EL=x=>x,molla=x=>1+2.4*(x-1)**3+1.4*(x-1)**2;
const moto=(d,f,{e=S.E2,dopo,ritardo=0,nome,vera}={})=>{if(nome)for(const m of moti)if(m.nome===nome)moti.delete(m);const m={d:CALMO.matches?1:d,f,e,dopo,nome,da:performance.now()+(CALMO.matches&&!vera?0:ritardo)};moti.add(m);sveglia();return m};
const attesa=(ms,f,nome)=>moto(1,()=>{},{ritardo:ms,dopo:f,nome,vera:true}),ferma=n=>{for(const m of moti)if(m.nome===n)moti.delete(m)};
const sveglia=()=>{quiete=0;if(!corre){corre=true;ultimo=performance.now();requestAnimationFrame(giro)}};
function giro(ora){const dt=Math.min(.05,Math.max(0,(ora-ultimo)/1000));ultimo=ora;st.t+=dt;
  for(const m of[...moti]){if(!moti.has(m))continue;const p=(ora-m.da)/m.d;if(p<0)continue;m.f(m.e(Math.min(1,p)));if(p>=1){moti.delete(m);m.dopo?.()}}
  for(const n in nati){st.salto[n]=(ora-nati[n])/1000;if(st.salto[n]>1){delete nati[n];delete st.salto[n]}}
  for(const i in pieni){st.pieno[i]=(ora-pieni[i])/1000;if(st.pieno[i]>1){delete pieni[i];st.pieno[i]=9}}
  for(const o of st.coriandoli){o.vy+=620*dt;o.vx*=1-1.4*dt;o.x+=o.vx*dt;o.y+=o.vy*dt;o.a+=o.va*dt;o.v=Math.cos(o.f+=o.vf*dt);o.o=Math.min(1,o.vita*1.6);o.vita-=dt*.62}st.coriandoli=st.coriandoli.filter(o=>o.vita>0);
  const attivo=moti.size||st.coriandoli.length||Object.keys(nati).length,ferme=modo==='strada'||modo==='elenco';quiete=attivo?0:quiete+dt;
  if((!ferme||attivo)&&(attivo||ora-disegnato>30))disegna(ora);
  // a riposo si respira ancora per un po', poi la batteria ringrazia
  if(attivo||quiete<24&&!CALMO.matches&&!ferme)requestAnimationFrame(giro);else corre=false}
let fermo=0;const disegna=(ora=performance.now())=>{disegnato=ora;const[x,y]=S.suVia(R.k),fila=S.filaDi(y);R.fila=fila;st.rally={...R,fila,x,y:y+4-56*(1-(st.quota??0)),h:S.altezza(y),respiro:R.su?0:Math.sin(st.t*2.6)};st.cima=$('foglio').offsetTop;st.orlo=$('foglio').classList.contains('su')&&!moti.has(volo)&&ora>fermo?$('foglio').offsetTop+30:null;S.quadro(st)};
const mesci=(a,b,q)=>'#'+[1,3,5].map(i=>Math.round(parseInt(a.slice(i,i+2),16)*(1-q)+parseInt(b.slice(i,i+2),16)*q).toString(16).padStart(2,'0')).join(''),scuro=k=>mesci(k,'#3a2f6b',.3);
const ritocca=()=>{const ora=adesso();for(const a of A){const i=notte?-1:tappaDi(a),t=tappe()[i],C=st.cartelli[a.id];st.q[a.id]=notte?+acceso(a):livello(a);
  Object.assign(C,{stato:notte?(acceso(a)?'acceso':'spento'):scopo?(t&&fattaT(t)?'fatto':a===ora?'ora':'bianco'):stato(a),tinta:a.tinta,ombra:scuro(a.tinta),num:t?i+1:0,fatta:!!t&&fattaT(t),fuori:!!scopo&&!notte&&!t});if(!t)C.pop=1;if(!moti.size||notte||!scopo)C.f=C.fuori?.65:1}};

/* ---- le inquadrature ---- */
let vh=0,sopra=0,sotto=0,meta=0;const cima=y=>tel.style.setProperty('--meta',Math.round(y)+'px'),cimaPremio=()=>vh-Math.min(352,vh*.46);
const misura=()=>{S.misura();vh=S.vh;const r=tel.getBoundingClientRect();sopra=$('testata').getBoundingClientRect().bottom-r.top;sotto=vh-(parseFloat(getComputedStyle($('riprendi')).bottom)+66);meta=Math.round(vh*(vh>760?.43:.38));cima(meta)};
const vista=()=>{const su=428,giu=1886,b=sotto-6,z=Math.min(1,(b-sopra)/((giu-su)*S.s0));return{x:540,z,y:giu-(b-S.vh/2)/(S.s0*z)}};
const su0=cam=>(428-cam.y)*S.s0*cam.z+S.vh/2;
const fermata=a=>{const o=S.simboli[a.id],lato=o.sx<590?1:-1,h=S.altezza(o.y+40),x=lim(o.sx+lato*(o.largo*.5+h*.3),36,1044);return{k:S.puntoVia(x,o),lato,h}};
const vicino=(a,{fino=meta,aria=0}={})=>{const o=S.simboli[a.id],f=fermata(a),[x,y]=S.suVia(f.k),x1=Math.min(o.sx-o.largo/2,x-f.h*.34),x2=Math.max(o.sx+o.largo/2,x+f.h*.34),su=o.y-o.alto,giu=y+14,b=fino-34,a0=sopra+4+aria,z=Math.min(S.vw*.8/((x2-x1)*S.s0),(b-a0)/((giu-su)*S.s0),4.2),mezza=S.vw/2/(S.s0*z);return{x:lim((x1+x2)/2,-20+mezza,1100-mezza),z,y:giu-(b-S.vh/2)/(S.s0*z)}};
const vola=(b,d,{ritardo=0,dopo}={})=>{const a={...st.cam},r=Math.log(b.z/a.z),zoom=Math.abs(r)>.22,lontano=Math.hypot(b.x-a.x,b.y-a.y)*Math.min(a.z,b.z)/1080,giu=zoom?0:lim(lontano*.42,0,.42);giroNitido++;ferma('nitido');
  volo=moto(d,p=>{const z=a.z*Math.exp(r*p)*(1-giu*Math.sin(Math.PI*p)),w=zoom?(1/a.z-1/z)/(1/a.z-1/b.z):p;st.cam={x:a.x+(b.x-a.x)*w,y:a.y+(b.y-a.y)*w,z};if(p>0&&nitidoAcceso){S.sfoca();nitidoAcceso=false}},{nome:'cam',ritardo,dopo})};
let nitidoAcceso=false,volo=null;const nitido=(ms=80)=>attesa(ms,async()=>{const n=++giroNitido,cam={...st.cam};nitidoAcceso=true;const ok=await S.nitida(cam);if(ok&&n===giroNitido)sveglia()},'nitido');

/* ---- Rally ---- */
const corri=(a,d,{ritardo=0,dopo}={})=>{const f=fermata(a),k0=R.k,k1=f.k,passi=lim(Math.round(Math.abs(k1-k0)/13),1,9);if(Math.abs(k1-k0)<1){R.verso=f.lato>0?1:-1;dopo?.();return}
  moto(d,p=>{const[x1]=S.suVia(R.k);R.k=k0+(k1-k0)*p;const[x2,y]=S.suVia(R.k);R.su=Math.abs(Math.sin(Math.PI*passi*p))*S.altezza(y)*.2;R.storto=Math.sin(Math.PI*2*passi*p)*.07;if(Math.abs(x2-x1)>.3)R.verso=x2>x1?-1:1;if(p>=1){R.su=R.storto=0;R.verso=f.lato>0?1:-1}},{nome:'rally',ritardo,dopo})};
const vesti=(abito,posa)=>{if(R.abito===abito&&R.posa===posa)return;if(R.abito===abito){R.posa=posa;return}moto(380,p=>{R.sbuffo=p>=1?0:Math.max(.001,p);if(p>.3){R.abito=abito;R.posa=posa}},{nome:'sbuffo',e:EL})};
const salta=(volte=3)=>moto(volte*430,p=>{R.su=Math.abs(Math.sin(Math.PI*volte*p))*S.altezza(S.suVia(R.k)[1])*.34*(1-p*.45);if(p>=1)R.su=0},{nome:'rally',e:EL});
// il posto di Rally: davanti al simbolo da cui riprendi
const casa=()=>adesso()??(notte?daAccendere():null)??P[tappe().at(-1)?.id]??A.at(-1);
// il colore si affaccia e torna giù: il simbolo è bianco, non è chiuso
const accenna=(a,alto=.44,ritardo=0)=>{const q=st.q[a.id];if(CALMO.matches||q>=1)return;for(const n in st.mostra){const v=st.mostra[n];if(n!==a.id&&v>0)moto(300,p=>{st.mostra[n]=v*(1-p)},{nome:'via'+n})}moto(2500,p=>{const v=p<.24?E3(p/.24):p<.62?1:1-S.E2((p-.62)/.38);st.mostra[a.id]=p>=1?0:q+(alto+q*.2)*v},{nome:'accenna',e:EL,ritardo})};

/* ---- la testata: a sinistra si torna, in mezzo l'obiettivo, a destra la notte e la ricerca ---- */
const testata=()=>{const a=scelto?P[scelto]:null,T=notte?[]:tappe(),L=T.length?T.map(t=>P[t.id]):A,ora=a??(notte?null:adesso());
  const seg=(x,i)=>{const qui=x===ora,q=T.length?T[i].cap.filter(c=>F[x.id].has(c)).length/T[i].cap.length:notte?+acceso(x):livello(x);return`<i class="${qui?'qui':q>=1?'fatta':''}">${q>0&&(qui||q<1)?`<u style="width:${q*100}%"></u>`:''}</i>`};
  $('tacche').innerHTML=L.map(seg).join('');const i=a?L.indexOf(a):-1;
  $('conta').textContent=a?(i<0?'Fuori dalle tue tappe':T.length?`Tappa ${i+1} di ${T.length}`:`Argomento ${a.n} di ${A.length}`):notte?'Corsi avanzati':scopo?scopo.corto:'Scegli un obiettivo';const conto=notte?`${accesi()} ${accesi()===1?'acceso':'accesi'} su ${A.length}`:T.length?`${uni(tappeFatte(),'tappa','tappe')} su ${T.length}`:`${uni(finiti(),'argomento','argomenti')} su ${A.length}`;
  const b=$('indietro'),d=$('dove'),fermo=!!a||notte;b.innerHTML=a||modo==='obiettivi'?I.x:I.sx;b.setAttribute('aria-label',a||modo==='obiettivi'?'Torna alla città':'Torna alla tua strada');$('cerca').innerHTML=I.lente;
  d.classList.toggle('fermo',fermo);d.setAttribute('aria-disabled',fermo);d.setAttribute('aria-label',$('conta').textContent+(a?'':`. ${conto}`)+(!fermo&&scopo?'. Tocca per cambiare obiettivo':''));
  const l=$('luna');l.innerHTML=notte?I.sole:I.luna;l.setAttribute('aria-label',notte?'Torna al giorno':'Fai notte: i corsi avanzati');
  $('sopratitolo').textContent=notte?'Di notte: i corsi avanzati':scopo?`Il tuo obiettivo, ${conto}`:`La tua città, ${conto}`;$('domanda').textContent=notte?'Vuoi saperne di più?':scopo?scopo.nome:'Che cosa vuoi imparare?';
  if(a)for(const[n,v]of[['prima',-1],['dopo',1]]){const x=accanto(a,v);$(n).disabled=!x;$(n).setAttribute('aria-label',x?(v<0?'Argomento prima: ':'Argomento dopo: ')+x.cartello:'')}copri()};
// quello che è coperto non si raggiunge nemmeno con la tastiera o con il lettore di schermo
const copri=()=>{const e=modo==='elenco',s=modo==='strada',citta=modo==='citta';$('testata').inert=e||s;$('posti').inert=$('riprendi').inert=!citta;tel.querySelector('.o-tabs').inert=!citta;$('frecce').inert=modo!=='cartello';$('foglio').inert=e||!$('foglio').classList.contains('su')};
const annuncia=t=>{$('annuncio').textContent=t};
const faccia=()=>`<span class="faccia">${POSE.calmo.replace(/viewBox="[^"]*"/,'viewBox="6 -40 148 150"').replace(/<svg([^>]*?) width="[^"]*"/,'<svg$1').replace(/<svg([^>]*?) height="[^"]*"/,'<svg$1')}</span>`;
// la striscia in basso: sempre una cosa sola, la prossima da fare
const passo=()=>{const a=adesso(),pronta=notte&&daAccendere(),i=a?tappaDi(a):-1;
  if(pronta)return{su:'Pronto da accendere',giu:pronta.cartello,fa:()=>scegli(pronta.id)};
  if(a)return{su:notte?'Prima finisci di giorno':i>=0?`Tappa ${i+1} di ${tappe().length}`:quanti(a)?'Riprendi da qui':'Il prossimo',giu:a.cartello+(i>=0||quanti(a)?`, capitolo ${arrivo(a)}${i>=0?'':` di ${a.cap}`}`:''),fa:()=>entra(a.id)};
  if(scopo)return{su:'Obiettivo raggiunto',giu:'Scegline un altro',fa:()=>apriObiettivi()};
  return notte?null:{su:'La città è tutta a colori',giu:'Adesso accendila di notte',fa:()=>luce(true)}};
const striscia=()=>{const p=passo();$('riprendi').hidden=!p;if(p)$('riprendi').innerHTML=`${faccia()}<span><small>${p.su}</small><b>${p.giu}</b></span><span class="va">${I.via}</span>`};

/* ---- i posti per il dito, sopra ai disegni ---- */
const posti=()=>{const cam=vista(),k=S.s0*cam.z,corpo=Math.max(32,Math.min(41,12.6/k));for(const a of A)Object.assign(st.cartelli[a.id],{corpo,dy:corpo*.55});
  tel.classList.toggle('stretto',(su0(cam)-sopra)<66);$('posti').innerHTML=A.map(a=>{const s=stato(a),i=tappaDi(a);return`<button class="posto" type="button" data-id="${a.id}" aria-label="${a.cartello}, ${notte?(a.poi.length?uni(a.poi.length,'corso avanzato','corsi avanzati'):'nessun corso avanzato')+(acceso(a)?', acceso':', spento'):`${i>=0?`tappa ${i+1} di ${tappe().length}`:`argomento ${a.n} di ${A.length}`}, ${i>=0&&fattaT(tappe()[i])?'fatta':s==='fatto'?'finito':s==='ora'?`${uni(quanti(a),'capitolo fatto','capitoli fatti')} su ${a.cap}`:'da cominciare'}`}"></button>`}).join('');
  const X=v=>(v-cam.x)*k+S.vw/2,Y=v=>(v-cam.y)*k+S.vh/2;
  for(const b of $('posti').children){const o=S.simboli[b.dataset.id],T=S.tavoletta(o,st.cartelli[b.dataset.id]),l=Math.max(o.largo,T.w,44/k-8)+8,y1=Y(o.y-o.alto),y2=Y(T.y+T.h/2)+3;Object.assign(b.style,{left:X(o.sx-l/2)+'px',top:y1+'px',width:l*k+'px',height:y2-y1+'px'})}
  const[ax,ay,ar]=S.astro(),s=$('astro');s.hidden=Y(ay)-sopra<8;Object.assign(s.style,{left:X(ax-ar)+'px',top:Y(ay-ar)+'px',width:ar*2*k+'px',height:ar*2*k+'px'})};

/* ---- il foglio con l'argomento ---- */
const tacche=a=>`<div class="capi" aria-hidden="true">${a.capitoli.map((_,i)=>`<i class="${F[a.id].has(i+1)?'fatta':i+1===arrivo(a)?'qui':''}"></i>`).join('')}</div>`;
const freccia=d=>`<span class="punta">${d}</span>`;
// la riga dell'obiettivo: dice quanto di questo argomento serve davvero
const rigaTappa=a=>{if(!scopo)return'';const i=tappaDi(a),t=tappe()[i];if(!t)return`<p class="tappa fuori">Per «${scopo.nome}» non serve. Puoi farlo quando vuoi.</p>`;
  return`<p class="tappa"><b>${fattaT(t)?`Tappa ${i+1} di ${tappe().length}, già fatta`:t.dice==='tutto'?'Qui ti serve tutto':/^capitolo /.test(t.dice)?`Ti basta il ${t.dice}`:`Ti bastano i ${t.dice}`}</b>Per «${scopo.nome}»${t.perche?`: serve a ${t.perche}`:''}</p>`};
// chi arriva dalla ricerca vede subito il capitolo che cercava
const rigaCerca=a=>cercato.capo?`<p class="tappa"><b>Capitolo ${cercato.capo}: ${a.capitoli[cercato.capo-1]}</b>È qui quello che cerchi</p>`:`<p class="tappa"><b>Quello che cerchi è di notte</b>In «${cercato.corso}», un corso avanzato</p>`;
const testoGiorno=a=>{const s=stato(a),t=tappe()[tappaDi(a)],n=arrivo(a),mia=t&&!fattaT(t),trovato=cercato?.id===a.id,breve=!trovato&&t&&t.cap.length<=4&&t.cap.length<a.cap,manca=scopo?[]:a.prima.map(x=>({...x,a:nomeCorso[x.k]})).filter(x=>stato(x.a)!=='fatto'&&!(x.cap&&stato(x.a)==='ora'));
  return`<p class="cartello ${s==='bianco'?'':s}" id="nome">${a.cartello}</p><div class="corpo"><div class="cambia">
<p class="dati">${s==='ora'?`${uni(quanti(a),'capitolo','capitoli')} su ${a.cap}, lezioni`:`${a.cap} capitoli, ${a.lezioni} lezioni`} da circa ${a.min} minuti</p><h2>${a.domanda}</h2>${a.nota?`<p class="dopo">${a.nota}</p>`:''}${manca.length&&!trovato?`<p class="dopo">Meglio dopo ${nomi(manca.map(x=>`«${x.a.cartello}»`))}.</p>`:''}${trovato?rigaCerca(a):rigaTappa(a)}${s==='ora'?tacche(a):''}
${breve?`<h3>In questa tappa</h3><ol class="lista corta">${t.cap.map(n=>`<li class="${F[a.id].has(n)?'fatta':'serve'}"><i>${F[a.id].has(n)?ico('<path d="m5 12.500 4.500 4.500L19 7.500"/>',15,4):n}</i><span>${a.capitoli[n-1]}</span></li>`).join('')}</ol>`:`<h3>${s==='fatto'?'Adesso sai':'Alla fine sai'}</h3><ul class="sai">${a.sai.map(x=>`<li>${I.ok}<span>${x}</span></li>`).join('')}</ul>`}
<details class="altro"><summary><h3>I ${a.cap} capitoli</h3>${I.giu.replace(/width="15" height="15"/,'width="22" height="22"')}</summary><ol class="lista">${a.capitoli.map((x,i)=>`<li class="${F[a.id].has(i+1)?'fatta':(trovato?cercato.capo===i+1:t?.cap.includes(i+1))?'serve':''}"><i>${F[a.id].has(i+1)?ico('<path d="m5 12.500 4.500 4.500L19 7.500"/>',15,4):i+1}</i><span>${x}</span></li>`).join('')}</ol></details>
${manca.length?`<div class="altro"><h3>Prima conviene</h3><div class="voci">${manca.map(x=>`<button class="voce" type="button" data-vai="${x.a.id}"><span>${x.a.cartello}${x.cap?`<small>${/^capitolo/.test(x.cap)?'Basta il':'Bastano i'} ${x.cap}</small>`:''}</span>${I.dx}</button>`).join('')}</div></div>`:''}
<div class="altro"><h3>Che posto è?</h3><p class="dati">${a.luogo}. ${a.dove}</p>${a.storia.map(x=>`<p>${x}</p>`).join('')}</div>
${a.poi.length?`<div class="altro"><h3>Poi, per saperne di più</h3><div class="voci"><button class="voce buio" type="button" data-notte="1"><span>${uni(a.poi.length,'corso avanzato','corsi avanzati')}<small>Nella città di notte</small></span>${I.luna}</button></div></div>`:''}
</div></div><div class="fare"><button class="cta" type="button" data-entra="${a.id}"${trovato&&cercato.capo?` data-capo="${cercato.capo}"`:''}>${trovato&&cercato.capo?`Vai al capitolo ${cercato.capo}`:mia?`${quanti(a)?'Riprendi':'Comincia'} dal capitolo ${n}`:s==='fatto'||t&&!mia?'Ripassa':s==='ora'?`Riprendi dal capitolo ${n}`:'Comincia'}${I.via}</button>${s==='fatto'||t&&!mia?'':`<button class="gioco" type="button" data-colora="${a.id}"><span>Solo in questa prova: </span>${mia&&t.cap.length<a.cap?'fai la tappa':'coloralo'}</button>`}</div>`};
/* ---- di notte: i corsi avanzati ---- */
const testoNotte=a=>{const on=acceso(a),n=a.poi.reduce((s,x)=>s+x.cap,0),base=stato(a)==='fatto';
  return`<p class="cartello ${on?'ora':'spento'}" id="nome">${a.cartello}</p><div class="corpo"><div class="cambia">${a.poi.length?`
<p class="dati">${uni(a.poi.length,'corso avanzato','corsi avanzati')}, ${n} capitoli</p><h2>${a.notte}</h2>
<div class="voci">${a.poi.map(x=>`<button class="voce corso" type="button" data-corso="${x.k}"><span>${x.t}<small>${x.cap} capitoli. Alla fine ${x.fine}</small>${x.prima.length?`<small class="chiede">Meglio dopo ${nomi(x.prima)}</small>`:''}</span>${I.dx}</button>`).join('')}</div>
${base?'':`<div class="altro"><h3>Prima conviene</h3><div class="voci"><button class="voce" type="button" data-notte="0"><span>${a.cartello}<small>Di giorno, ${a.cap} capitoli</small></span>${I.sole}</button></div></div>`}`:`
<p class="dati">Qui non ci sono corsi avanzati</p><h2>${on?'Questa luce è già tua':'Questa luce si accende da sola'}</h2><p class="piano">${on?'Hai finito tutto quello che c’è da imparare qui: di notte la luce resta accesa.':'Finisci l’argomento di giorno: di notte resta illuminato.'}</p>`}
</div></div><div class="fare">${a.poi.length&&!on?`<button class="cta" type="button" data-corso="${a.poi[0].k}">Comincia${a.poi.length>1?' dal primo':''}${I.via}</button><button class="gioco" type="button" data-accendi="${a.id}"><span>Solo in questa prova: </span>accendilo</button>`:on?`<button class="cta" type="button" data-citta="1">Guarda la città</button>`:`<button class="cta" type="button" data-notte="0">Torna al giorno${I.via}</button>`}</div>`};
const foglioDi=a=>notte?testoNotte(a):testoGiorno(a);
const testoPremio=a=>{const b=adesso(),m=MONETE[a.id];return`<p class="cartello fatto" id="nome">${a.cartello}</p><div class="corpo"><div class="premio"><button class="gira" type="button" data-moneta="1" tabindex="-1" aria-hidden="true">${m.svg}</button><div><h2>È tutto a colori!</h2><p class="piano" id="perche" role="status">Adesso sai ${a.sai[0][0].toLowerCase()+a.sai[0].slice(1)}.</p></div></div><button class="moneta" type="button" data-moneta="1"><span>Moneta ${finiti()} di ${A.length}: ${m.nome}</span><u>Perché?</u></button></div>
<div class="fare">${b?`<button class="cta" type="button" data-vai="${b.id}">${quanti(b)?'Riprendi':'Prossimo:'} ${b.cartello}${I.via}</button>`:''}<button class="${b?'gioco':'cta'}" type="button" data-citta="1">Guarda la città</button></div>`};
// i corsi avanzati di un obiettivo si dicono alla fine, con il posto dove trovarli
const oltre=()=>{const t=tappe().find(t=>t.poi.length);return t?`Se vuoi continuare, di notte, in ${P[t.id].cartello}, c’è ${nomi(t.poi)}.`:null};
const testoTappa=a=>{const i=tappaDi(a),n=tappe().length,b=adesso(),t=b&&tappe()[tappaDi(b)];return`<p class="cartello fatto" id="nome">${a.cartello}</p><div class="corpo"><div class="cambia"><p class="dati">Tappa ${i+1} di ${n}, «${scopo.nome}»</p><h2>${b?'Tappa fatta!':'Obiettivo raggiunto!'}</h2><div class="capi grandi" aria-hidden="true">${tappe().map(x=>`<i class="${fattaT(x)?'fatta':x===t?'qui':''}"></i>`).join('')}</div><p class="piano">${b?`Ne restano ${n-tappeFatte()}. La prossima è ${b.cartello}, ${t.dice==='tutto'?'tutto il corso':t.dice}.`.replace('Ne restano 1.','Ne resta una.'):`Hai finito tutte le ${n} tappe. ${oltre()??'Il resto della città ti aspetta, quando vuoi.'}`}</p></div></div>
<div class="fare">${b?`<button class="cta" type="button" data-vai="${b.id}">Prossima: ${b.cartello}${I.via}</button>`:''}<button class="${b?'gioco':'cta'}" type="button" data-citta="1">Guarda la città</button></div>`};
const testoLuce=a=>{const b=A.slice(a.i+1).concat(A).find(x=>x.poi.length&&!acceso(x));return`<p class="cartello ora" id="nome">${a.cartello}</p><div class="corpo"><div class="cambia"><p class="dati">${uni(a.poi.length,'corso avanzato finito','corsi avanzati finiti')}</p><h2>La luce è accesa!</h2><p class="piano">Adesso, di notte, qui c’è luce.</p></div></div>
<div class="fare">${b?`<button class="cta" type="button" data-vai="${b.id}">Prossimo: ${b.cartello}${I.via}</button>`:''}<button class="gioco" type="button" data-citta="1">Guarda la città</button></div>`};
const testoObiettivi=()=>{const riga=(i,nome,sotto)=>`<button class="voce scopo ${(i<0?!scopo:scopo===O[i])?'on':''}" type="button" data-scopo="${i}" aria-pressed="${i<0?!scopo:scopo===O[i]}"><span>${nome}<small>${sotto}</small></span><i>${I.ok}</i></button>`;
  return`<div class="corpo alto"><h2 id="nome">Hai un obiettivo?</h2><div class="voci">${riga(-1,'Tutto, con calma',`I ${A.length} argomenti, uno dopo l’altro`)}${O.map((o,i)=>riga(i,o.nome,`${o.tappe.length} tappe: ${nomi(o.tappe.slice(0,3).map(t=>P[t.id].cartello)).replace(/ e ([^,]*)$/,', $1')}…`)).join('')}</div></div>`};
const veste=a=>{const f=$('foglio');f.style.setProperty('--tinta',a?.tinta??'#ffda48');f.style.setProperty('--carta',notte?'#28306f':a?mesci(a.tinta,'#ffffff',.84):'#fbfaff')};
const muovi=(n,v,d)=>{const da=st[n]??0;moto(d,p=>{st[n]=da+(v-da)*p},{nome:n})};
const mostra=(html,a,verso=1,su=meta)=>{const f=$('foglio');muovi('giu',1,460);cima(su);veste(a);fermo=performance.now()+640;f.classList.remove('arriva');f.innerHTML=html;f.style.setProperty('--da',26*verso+'px');f.classList.add('su');f.inert=false};
const chiudi=()=>{const f=$('foglio');f.classList.remove('su');f.inert=true;muovi('giu',0,420)};
const fuoco=ms=>attesa(CALMO.matches?0:ms,()=>$('foglio').focus({preventScroll:true}),'fuoco');
// la tavoletta si stacca dalla città e va a piantarsi sul foglio
const stacca=(a,ritardo)=>{const C=st.cartelli[a.id],qui=$('foglio').querySelector('.cartello');if(CALMO.matches){C.v=0;return}const o=S.simboli[a.id],T=S.tavoletta(o,C),k=S.s0*st.cam.z,x=(T.x-st.cam.x)*k+S.vw/2,y=(T.y-st.cam.y)*k+S.vh/2,copia=qui.cloneNode(true);copia.removeAttribute('id');copia.className+=' vola';copia.setAttribute('aria-hidden','true');tel.append(copia);const w=copia.offsetWidth,h=copia.offsetHeight,s=T.w*k/w;qui.classList.add('attende');$('foglio').classList.add('arriva');C.v=0;
  const m=copia.animate([{transform:`translate(${x-w/2}px,${y-h/2}px) scale(${s})`,easing:'cubic-bezier(.3,.1,.3,1)'},{transform:`translate(${x-w/2}px,${y-h/2-26}px) scale(${s*1.25})`,offset:.24,easing:'cubic-bezier(.5,0,.2,1)'},{transform:`translate(18px,${$('foglio').offsetTop-24-7}px) scale(1.060)`,offset:.86},{transform:`translate(18px,${$('foglio').offsetTop-24}px) scale(1)`}],{duration:640,delay:ritardo,fill:'both'});
  const fine=()=>{copia.remove();qui.classList.remove('attende')};m.onfinish=fine;m.oncancel=fine};

/* ---- toccare un simbolo ---- */
const velo=(id,v,d)=>{const da=st.velo?.v??0;if(id&&st.velo?.id!==id)st.velo={id,v:da};if(!st.velo)return;moto(d,p=>{st.velo.v=da+(v-da)*p},{nome:'velo'})};
const mostraCartelli=(v,d=260)=>{const da=Object.fromEntries(A.map(a=>[a.id,st.cartelli[a.id].v]));moto(d,p=>{for(const a of A)st.cartelli[a.id].v=da[a.id]+((a.id===scelto?0:v)-da[a.id])*p},{nome:'cartelli'})};
function scegli(id,trova){if(cambia||modo==='strada'||modo==='festa')return;cercato=trova?{id,...trova}:null;const a=P[id],prima=scelto?P[scelto]:null,verso=prima&&a.i<prima.i?-1:1;if(modo==='elenco')chiudiElenco();ferma('invito');ferma('premio');$('fumetto').hidden=true;tel.classList.remove('festeggia','obiettivi');
  modo='cartello';scelto=id;tel.classList.add('vicino');$('posti').inert=true;nati[id]=performance.now();testata();
  const lungo=prima?760:900,rit=prima?0:90;muovi('quota',1,lungo+rit);mostra(foglioDi(a),a,verso);
  if(!prima||prima.id===id)stacca(a,40);else st.cartelli[id].v=0;
  mostraCartelli(0);velo(id,st.q[id]>=1?0:.2,lungo);vola(vicino(a),lungo,{ritardo:rit,dopo:()=>nitido()});R.posa=R.posa==='calmo'?'calmo':'indica';corri(a,lungo+60,{ritardo:rit,dopo:()=>vesti(a.costume,'indica')});accenna(a,.46,lungo+rit+60);fuoco(380)}
function torna(){if(cambia||modo==='festa')return;const id=scelto,c=casa();if(modo==='elenco'){chiudiElenco();if(!id){$('cerca').focus({preventScroll:true});return}}cercato=null;ferma('premio');ferma('fuoco');modo='citta';scelto=null;tel.classList.remove('vicino','festeggia','obiettivi');$('posti').inert=false;chiudi();ritocca();testata();striscia();posti();vola(vista(),760);muovi('quota',0,760);velo(null,0,520);mostraCartelli(1,520);R.posa='calmo';vesti(null,'calmo');corri(c,900,{ritardo:220});(id?$('posti').querySelector(`[data-id="${id}"]`):$('dove')).focus({preventScroll:true});invita(5200)}
// ogni tanto un simbolo bianco fa vedere un po' del suo colore. Con un obiettivo, solo le tappe che mancano
let giriInvito=0;const invita=ms=>{if(CALMO.matches||giriInvito>5||location.hash.includes('muto'))return;attesa(ms,()=>{if(modo!=='citta')return;const B=A.filter(a=>st.q[a.id]<=0&&!st.cartelli[a.id].fuori);if(!B.length)return;const a=B[(giriInvito*5+1)%B.length];giriInvito++;nati[a.id]=performance.now();accenna(a,.5);invita(4200)},'invito')};

/* ---- scegliere un obiettivo: le tappe si numerano sulla città, una dopo l'altra ---- */
function apriObiettivi(){if(cambia||notte||modo!=='citta')return;mostraCartelli(0);ferma('invito');$('fumetto').hidden=true;modo='obiettivi';tel.classList.add('vicino','obiettivi');$('posti').inert=true;testata();mostra(testoObiettivi(),null,1,Math.max(sopra+40,vh-Math.min(560,vh*.7)));$('foglio').querySelector('.corpo').scrollTop=0;fuoco(320)}
function scegliScopo(i){if(cambia)return;scopo=O[i]??null;modo='citta';mostraCartelli(1,300);ferma('fuoco');tel.classList.remove('vicino','obiettivi');chiudi();$('posti').inert=false;ritocca();testata();striscia();posti();$('dove').focus({preventScroll:true});
  const T=tappe(),da=Object.fromEntries(A.map(a=>[a.id,st.cartelli[a.id].f]));moto(420,p=>{for(const a of A)st.cartelli[a.id].f=da[a.id]+((st.cartelli[a.id].fuori?.65:1)-da[a.id])*p},{nome:'sfuma',ritardo:120});
  T.forEach((t,n)=>{const C=st.cartelli[t.id];C.pop=0;moto(380,p=>{C.pop=Math.max(0,molla(p))},{e:EL,ritardo:360+n*170,nome:'pop'+n});attesa(360+n*170,()=>{nati[t.id]=performance.now()},'nato'+n)});corri(casa(),900,{ritardo:T.length?420+T.length*170:200});invita(6000)}

async function daCerca(i){if(cambia)return;chiudiElenco();if(scelto)torna();if(notte)await luce(false);if(!notte)scegliScopo(i)}

/* ---- il giorno e la notte: il giorno si chiude nel tasto, sotto c'è già la notte ---- */
let pronta=null;const preparaNotte=()=>pronta??=S.prepara('notte');
async function luce(v=!notte){const si=()=>!(cambia||v===notte||modo==='strada'||modo==='festa'||modo==='obiettivi'),era=modo+scelto;if(!si())return;$('luna').classList.add('attesa');try{await preparaNotte()}catch{pronta=null;avviso('La notte non si è aperta. Tocca ancora la luna.');return}finally{$('luna').classList.remove('attesa')}
  if(!si()||modo+scelto!==era)return;cambia=true;tel.classList.add('muta');ferma('invito');$('fumetto').hidden=true;cercato=null;if(modo==='elenco')chiudiElenco();
  const L=$('lampo'),t=$('tela');L.width=t.width;L.height=t.height;L.getContext('2d').drawImage(t,0,0);L.hidden=false;notte=v;S.tema=v?'notte':'giorno';giroNitido++;S.sfoca();nitidoAcceso=false;tel.classList.toggle('notte',v);ferma('accenna');st.mostra={};ritocca();testata();striscia();posti();
  if(scelto&&modo==='cartello'){const a=P[scelto];mostra(foglioDi(a),a);velo(a.id,st.q[a.id]>=1?0:.2,1);nitido(0)}else corri(casa(),700);
  const b=$('luna').getBoundingClientRect(),r=tel.getBoundingClientRect(),x=b.left-r.left+b.width/2,y=b.top-r.top+b.height/2,lungo=Math.hypot(Math.max(x,S.vw-x),S.vh-y);disegna();
  const m=L.animate([{clipPath:`circle(${lungo}px at ${x}px ${y}px)`},{clipPath:`circle(0px at ${x}px ${y}px)`}],{duration:CALMO.matches?1:880,easing:'cubic-bezier(.32,.06,.3,1)',fill:'forwards'});await m.finished.catch(()=>{});L.hidden=true;m.cancel();L.width=L.height=0;cambia=false;tel.classList.remove('muta');annuncia(v?'Adesso è notte: qui ci sono i corsi avanzati.':'Adesso è giorno: qui ci sono gli argomenti di partenza.');if(modo==='cartello'){accenna(P[scelto],.46,120);fuoco(0)}else invita(3600)}

/* ---- finire: il colore sale, i coriandoli, la moneta. Di notte sale la luce ---- */
const festa=(o,kol,n=64)=>{if(CALMO.matches)return;for(let i=0;i<n;i++){const d=i%2?1:-1,g=(i*.618)%1;st.coriandoli.push({x:o.sx+d*o.largo*.32,y:o.y-o.alto*.55,vx:d*(60+g*260)*o.s*1.1,vy:-(260+((i*.377)%1)*330)*o.s*1.25,a:i,va:(g-.5)*9,f:i,vf:5+g*6,v:1,o:1,vita:1.25+g*.5,r:(5+(i*.23)%1*4)*o.s*1.15,k:kol[i%kol.length]})}};
function sali(a,fino,poi,html){const o=S.simboli[a.id],q0=st.q[a.id];ferma('invito');modo='festa';tel.classList.add('festeggia');chiudi();velo(null,0,600);ferma('accenna');st.mostra[a.id]=0;vola(vicino(a,{fino:cimaPremio(),aria:30}),620,{dopo:()=>nitido(0)});vesti(a.costume,'indica');
  moto(fino>.5?1900:1200,p=>{st.q[a.id]=q0+(fino-q0)*p},{nome:'colore',ritardo:420,dopo:()=>{poi();ritocca();st.cartelli[a.id].v=0;nati[a.id]=performance.now();const ri=o.ri;if(M.righe[ri].chi.every(x=>st.q[x.n]>=1))pieni[ri]=performance.now();testata();striscia();vesti(a.costume,'festeggia');salta(3);festa(o,S.KOL[S.tema],fino>=1?64:30);
    attesa(CALMO.matches?0:1050,()=>{mostra(html(),a,1,cimaPremio());modo='cartello';fuoco(320)},'premio')}})}
const colora=id=>{const a=P[id],t=tappe()[tappaDi(a)],mia=t&&!fattaT(t),nuovi=mia?t.cap:a.capitoli.map((_,i)=>i+1),dopo=new Set([...F[id],...nuovi]);sali(a,dopo.size/a.cap,()=>nuovi.forEach(c=>F[id].add(c)),()=>mia?testoTappa(a):testoPremio(a))};
const accendi=id=>{const a=P[id];sali(a,1,()=>luci.add(id),()=>testoLuce(a))};

/* ---- entrare nella strada, che è quella di oggi ---- */
const puntoDi=id=>{const o=S.simboli[id],k=S.s0*st.cam.z;return[(o.sx-st.cam.x)*k+S.vw/2,(o.y-o.alto*.45-st.cam.y)*k+S.vh/2]};
async function entra(id,corso,capo){if(cambia||modo==='festa'||modo==='strada')return;cambia=true;try{const a=P[id],s=$('strada'),f=$('foto'),x=corso&&a.poi.find(x=>x.k===corso),n=capo||arrivo(a);ferma('invito');ferma('premio');ferma('fuoco');$('fumetto').hidden=true;const da=puntoDi(id);f.src=x?STRADE[corso]:STRADE[id+'-'+n]??STRADE[id];f.alt=x?`La strada di oggi: ${x.t}, con i suoi ${x.cap} capitoli`:`La strada di oggi: ${a.t}, capitolo ${n} di ${a.cap}`;await f.decode().catch(()=>{});modo='strada';scelto=id;s.classList.add('su');chiudi();copri();
  const o=S.simboli[id],c=st.cam;if(!CALMO.matches)vola({x:c.x+(o.sx-c.x)*.55,y:c.y+(o.y-o.alto*.45-c.y)*.55,z:c.z*1.7},620);tel.classList.remove('vicino','festeggia','obiettivi');tel.classList.add('dentro');$('posti').inert=true;
  const r=Math.hypot(S.vw,S.vh);await s.animate([{clipPath:`circle(0px at ${da[0]}px ${da[1]}px)`},{clipPath:`circle(${r}px at ${da[0]}px ${da[1]}px)`}],{duration:CALMO.matches?1:680,easing:'cubic-bezier(.5,0,.3,1)',fill:'forwards'}).finished;s.inert=false;$('mappa').focus({preventScroll:true});if(capo&&!STRADE[id+'-'+n])avviso(`Nell’app arriveresti al capitolo ${n}. Qui la foto è quella dell’inizio.`)}finally{cambia=false}}
async function esci(){if(cambia||modo!=='strada')return;const s=$('strada'),id=scelto;st.quota=1;s.inert=true;R.k=fermata(P[id]).k;R.abito=null;R.posa='calmo';R.verso=1;st.cam={...vicino(P[id])};S.sfoca();nitidoAcceso=false;modo='citta';tel.classList.remove('dentro');sveglia();const da=puntoDi(id),r=Math.hypot(S.vw,S.vh);torna();cambia=true;try{s.getAnimations().forEach(a=>a.cancel());
  await s.animate([{clipPath:`circle(${r}px at ${da[0]}px ${da[1]}px)`},{clipPath:`circle(0px at ${da[0]}px ${da[1]}px)`}],{duration:CALMO.matches?1:520,easing:'cubic-bezier(.5,0,.4,1)',fill:'forwards'}).finished;s.classList.remove('su')}finally{cambia=false}}

/* ---- tutti gli argomenti in fila, con la ricerca ---- */
const piano=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[’']/g,' ');
// ogni risultato dice perché è uscito: il nome, la domanda, un capitolo, una lezione, una cosa che si impara o un corso più avanti
// vale la parola intera o la stessa parola al plurale: «tassi» trova «tasso variabile» e non «tasse», «oro» non trova «lavoro»
const ALTRI={'busta paga':'stipendio','conto corrente':'banca pagamenti','carta di credito':'banca pagamenti','fondo pensione':'pensione','titoli di stato':'btp','comprare casa':'compro casa',bancomat:'banca pagamenti',bce:'banca centrale',budget:'entrate uscite',bollette:'entrate uscite',bitcoin:'cripto',criptovalute:'cripto',immobili:'mattoni',truffa:'proteggersi',truffe:'proteggersi',fregare:'proteggersi',imbroglio:'proteggersi',phishing:'proteggersi'};
const intera=w=>new RegExp(w.length<5?' '+w:' ('+w+'|'+w.replace(/[aeiou]+$/,'')+(/^tass[ae]/.test(w)?'[ae]':/^tass[io]/.test(w)?'[io]':'h?[aeiou]{0,2}')+' )'),pezzi=x=>piano(x).split(/[^a-z0-9%]+/).filter(Boolean),dentro=(t,x)=>{const y=' '+pezzi(x).join(' ')+' ';return t.every(w=>w.test(y))};
const parole=v=>{const p=piano(v).trim().replace(/\s+/g,' ');return pezzi(ALTRI[p]??p).flatMap(w=>(ALTRI[w]??w).split(' ')).map(intera)};
// un obiettivo si trova con il suo nome o con le parole che gli stanno intorno
const mete=v=>{const t=pezzi(v).filter(w=>w.length>2).map(intera);return t.length?O.map((o,i)=>({o,i})).filter(({o})=>dentro(t,o.nome+' '+o.corto+' '+o.parole)):[]};
const trova=v=>{const t=parole(v),ha=x=>dentro(t,x);if(!t.length)return A.map(a=>({a,r:a.domanda}));return A.map(a=>{const c=a.capitoli.findIndex(ha),s=a.sai.find(ha),l=a.lez.findIndex(x=>x.some(ha)),p=a.poi.find(x=>ha(x.t)||x.capitoli.some(ha)),f=ha(a.cartello)?0:ha(a.domanda)?1:c>=0?2:s?3:l>=0?4:p?5:[a.materia,a.t].some(ha)?6:9;return{a,f,capo:f===2?c+1:f===4?l+1:0,corso:f===5?p.t:'',r:f<2||f===6?a.domanda:f===2?`Capitolo ${c+1}: ${a.capitoli[c]}`:f===3?s:f===4?`Nel capitolo ${l+1}: ${a.lez[l].find(ha)}`:f===5?`Di notte, in «${p.t}»${p.capitoli.some(ha)?`: ${p.capitoli.find(ha)}`:''}`:''}}).filter(x=>x.f<9).sort((x,y)=>x.f-y.f||x.a.i-y.a.i)};
const righe=v=>{const L=trova(v),G=mete(v),B=$('righe');B.innerHTML=L.length||G.length?G.map(({o,i})=>`<button class="riga meta" type="button" data-meta="${i}"><span class="bandiera">${ico('<path d="M6 21V4M6 5c4-2.500 7 2.500 12 0v9c-5 2.500-8-2.500-12 0"/>',30,2.4)}</span><span><b>${o.nome}</b><small>Obiettivo, ${o.tappe.length} tappe</small></span><span class="stato">${I.dx}</span></button>`).join('')+L.map(({a,r,capo,corso})=>{const s=stato(a);return`<button class="riga" type="button" data-vai="${a.id}" data-capo="${capo}" data-notturno="${corso}"><canvas width="140" height="140"></canvas><span><b>${a.cartello}</b><small>${r}</small></span><span class="stato ${s==='bianco'?'':s}">${s==='fatto'?ico('<path d="m5 12.500 4.500 4.500L19 7.500"/>',17,3.6):s==='ora'?`${quanti(a)}/${a.cap}`:a.n}</span></button>`}).join(''):`<p class="nulla">Non trovo niente con «${testo(v)}». Prova con un’altra parola, per esempio «mutuo».</p>`;
  B.querySelectorAll('.riga[data-vai]').forEach(r=>{const a=P[r.dataset.vai],o=S.simboli[a.id],c=r.querySelector('canvas').getContext('2d'),[,,w,h]=o.box,k=Math.min(136/w,136/h),W=w*k,H=h*k,x=70-W/2,y=138-H,q=livello(a);c.drawImage(o.giorno.G,x,y,W,H);if(q>0){c.save();c.beginPath();c.rect(0,y+H*(1-q),140,H);c.clip();c.drawImage(o.giorno.C,x,y,W,H);c.restore()}})};
const apriElenco=()=>{if(cambia||modo==='festa')return;if(modo==='obiettivi')torna();modo='elenco';ferma('invito');$('fumetto').hidden=true;const e=$('elenco');if(!e.innerHTML){e.innerHTML=`<div class="capo"><div><button class="tasto" type="button" data-chiudi="1" aria-label="Torna alla città">${I.x}</button><h2>Tutti gli argomenti</h2></div><label>${I.lente}<input id="testo" type="search" placeholder="Cerca: mutuo, tasse, ETF…" aria-label="Cerca un argomento o un capitolo" autocomplete="off" enterkeyhint="search"></label></div><div class="righe" id="righe"></div>`;$('testo').addEventListener('input',x=>righe(x.target.value))}$('testo').value='';righe('');e.scrollTop=0;e.inert=false;e.classList.add('su');e.focus({preventScroll:true});copri()};
const chiudiElenco=()=>{const e=$('elenco');e.classList.remove('su');e.inert=true;document.activeElement?.blur();modo=scelto?'cartello':'citta';copri();sveglia()};

/* ---- le dita ---- */
const avviso=t=>{const e=$('avviso');e.textContent=t;e.classList.add('su');clearTimeout(avviso.t);avviso.t=setTimeout(()=>e.classList.remove('su'),2600)};
let prec={t:-1e9,x:0,y:0};
tel.addEventListener('click',e=>{const b=e.target.closest('button');if(!b){if(e.target.id==='foto')avviso('Questa è una foto della strada di oggi. Con il tasto in alto a sinistra torni alla città.');return}
  const doppio=e.detail>0&&e.timeStamp-prec.t<600&&Math.hypot(e.clientX-prec.x,e.clientY-prec.y)<24&&!b.classList.contains('freccia');prec={t:e.timeStamp,x:e.clientX,y:e.clientY};if(doppio)return;const d=b.dataset;
  if(b.classList.contains('posto'))scegli(d.id);else if(d.vai)scegli(d.vai,+d.capo?{capo:+d.capo}:d.notturno?{corso:d.notturno}:null);else if(d.meta)daCerca(+d.meta);else if(d.moneta)$('perche').textContent=MONETE[scelto].perche;else if(d.entra)entra(d.entra,null,+d.capo||0);else if(d.corso)entra(scelto,d.corso);else if(d.colora)colora(d.colora);else if(d.accendi)accendi(d.accendi);else if(d.notte)luce(d.notte==='1');else if(d.scopo)scegliScopo(+d.scopo);else if(d.citta||d.chiudi)torna();
  else if(b.id==='indietro')scelto||modo==='obiettivi'?torna():entra(casa().id);else if(b.id==='dove'){if(modo==='obiettivi')torna();else if(!b.classList.contains('fermo'))apriObiettivi()}else if(b.id==='luna'||b.id==='astro'){if(modo==='obiettivi')torna();luce()}else if(b.id==='cerca')apriElenco();else if(b.id==='riprendi')passo()?.fa();else if(b.id==='mappa')esci();else if(b.id==='prima'||b.id==='dopo'){const x=accanto(P[scelto],b.id==='dopo'?1:-1);x&&scegli(x.id)}
  else if(b.classList.contains('o-tab')){if(/Impara/.test(b.textContent)){if(modo==='strada')esci()}else avviso('In questa prova si muove solo il percorso. Le altre sezioni restano come sono.')}});
// sulla città: trascinare di lato cambia argomento, toccare un altro simbolo lo sceglie, toccare fuori torna indietro
let dito=null;tel.addEventListener('pointerdown',e=>{dito=(scelto&&modo==='cartello'||modo==='obiettivi')&&!e.target.closest('button,.foglio,.elenco')?[e.clientX,e.clientY]:null});
tel.addEventListener('pointerup',e=>{if(!dito)return;const dx=e.clientX-dito[0],dy=e.clientY-dito[1];dito=null;if(modo==='obiettivi'){torna();return}if(Math.abs(dx)>44&&Math.abs(dx)>Math.abs(dy)*1.3){const x=accanto(P[scelto],dx<0?1:-1);x&&scegli(x.id);return}if(Math.hypot(dx,dy)>12)return;
  const r=tel.getBoundingClientRect(),k=S.s0*st.cam.z,X=(e.clientX-r.left-S.vw/2)/k+st.cam.x,Y=(e.clientY-r.top-S.vh/2)/k+st.cam.y,o=Object.values(S.simboli).filter(o=>Math.abs(X-o.sx)<o.largo/2&&Y>o.y-o.alto&&Y<o.y+40).sort((a,b)=>b.y-a.y)[0];if(o&&o.n!==scelto)scegli(o.n);else if(!o)torna()});
addEventListener('keydown',e=>{if(e.key==='Escape'){if(modo==='strada')esci();else if(modo!=='citta')torna();return}if(modo==='cartello'&&(e.key==='ArrowRight'||e.key==='ArrowLeft')){const x=accanto(P[scelto],e.key==='ArrowRight'?1:-1);x&&scegli(x.id)}});
const rimisura=()=>{misura();posti();S.sfoca();ferma('cam');st.cam=scelto&&modo==='festa'?vicino(P[scelto],{fino:cimaPremio(),aria:30}):scelto&&modo!=='strada'?vicino(P[scelto]):vista();if(scelto)nitido(200);sveglia()};let tRi;new ResizeObserver(()=>{if(S.vw===tel.clientWidth&&S.vh===tel.clientHeight)return;clearTimeout(tRi);tRi=setTimeout(rimisura,120)}).observe(tel);

/* ---- si parte ---- */
(async()=>{$('prima').innerHTML=I.sx;$('dopo').innerHTML=I.dx;$('giu').innerHTML=I.giu;testata();striscia();await document.fonts.load('800 20px Bricolage');misura();ritocca();await S.prepara();posti();st.cam=vista();{const f=fermata(casa());R.k=f.k;R.verso=f.lato>0?1:-1}
  sveglia();requestAnimationFrame(()=>requestAnimationFrame(()=>{tel.classList.add('pronta');window.__pronta=true}));setTimeout(()=>preparaNotte().catch(()=>{pronta=null}),location.hash.includes('muto')?0:3200);
  if(!location.hash.includes('muto')){attesa(900,()=>{if(modo!=='citta'||cambia)return;const k=S.s0*st.cam.z,[x,y]=S.suVia(R.k),f=$('fumetto');f.textContent='Sono tutti aperti: toccane uno!';f.hidden=false;const X=(x-st.cam.x)*k+S.vw/2,Y=(y-56-S.altezza(y)*.93-st.cam.y)*k+S.vh/2,w=f.offsetWidth;f.style.left=lim(X-w+22,14,S.vw-w-14)+'px';f.style.top=Y-f.offsetHeight+12+'px'});attesa(7600,()=>{$('fumetto').hidden=true},'fumetto');invita(8200)}})();
window.__prova={scegli,torna,colora,accendi,entra,esci,apriElenco,apriObiettivi,scegliScopo,luce,preparaNotte,S,st,R,F,luci,P,A,O,moti,vista,vicino,stato,acceso,adesso,get modo(){return modo},get scelto(){return scelto},get notte(){return notte},get scopo(){return scopo},get cambia(){return cambia}};
