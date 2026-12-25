// La scena di chi scala da solo: il profilo della montagna è il grafico del capitale. Le quote e le posizioni arrivano da montagna.mjs (MONTE).
function creaMonte(casa,Z,M){
  const P=creaPalco(casa,{K:.62}),A={P,k:0},K=P.K,bio=k=>k<9?0:k<18?1:2;
  const sup=x=>{const F=M.profilo;for(let i=1;i<F.length;i++)if(x<=F[i][0]){const[a,b]=F[i-1],[c,d]=F[i];return b+(d-b)*(x-a)/(c-a||1)}return F.at(-1)[1]};A.sup=sup;
  const cieli=nodo('cieli','<i class="c0"></i><i class="c1"></i><i class="c2"></i><i class="c3"></i><i class="c4"></i>');casa.append(cieli);
  const stelle=P.strato('stelle',.012,{zoom:.1,zr:.6});for(let i=0;i<54;i++){const e=nodo('stella');e.style.cssText=`left:${(-460+(i*197)%940)*K}px;top:${(-560+(i*331)%760)*K}px;scale:${.6+(i*7%5)*.2};animation-delay:${-(i*.37)%3}s`;stelle.el.append(e)}
  const astro=(c,z)=>{const e=nodo('astro '+c,incarta(z.d,z.box,104,104));casa.append(e);return{el:e}},sole=astro('sole',Z.sole);
  const sM=P.strato('monti',.05,{zoom:.3,zr:.5});sM.metti(Z.monti,170,-250);
  // il mare di nuvole lontano: si vede da sopra il milione
  const lon=P.strato('lontano',.1,{zoom:.3,zr:.5});for(let i=0;i<5;i++)lon.metti(Z.mare,-300+i*420,i%2*18+70,.62,{spento:true});
  const nubi=P.strato('nubi',.2,{zoom:.4,zr:.55});for(let i=0;i<26;i++){const q=nubi.metti(Z.nuvola,-420+(i*283)%2300,-260-(i*173)%1150+(i%3)*40,.5+(i*7%5)*.11,{classe:'deriva'});q.el.style.animationDuration=38+i%7*8+'s';q.el.style.animationDelay=-i*7+'s'}
  const c1=P.strato('cresta1',.34);for(const t of Z.cresta1)c1.metti(t);
  const velo=nodo('luce');casa.append(velo);
  const c2=P.strato('cresta2',.62);for(const t of Z.cresta2)c2.metti(t);
  const mD=P.strato('mare',.9);const yM=M.y[17]+260;for(let i=0;i<3;i++)mD.metti(Z.mare,.9*M.x[17]-900+i*1250,.9*yM+i%2*30,1);
  const luce=nodo('luce');casa.append(luce);A.luce=luce;const luna=astro('luna',Z.luna);
  const die=P.strato('dietro',1),ter=P.strato('terra',1),cose=P.strato('cose',1);for(const t of Z.monte)ter.metti(t);
  const met=(s,n,k,dx,k0=1,o={})=>Z[n]&&s.metti(Z[n],M.x[k]+dx,sup(M.x[k]+dx)+(o.dy??3),k0,o);
  // il bosco: abeti dietro al ciglio, più fitti in basso
  for(let i=0;i<46;i++){const x=-520+i*66+(i*37)%41,k=M.x.findLastIndex(q=>q-70<=x);if(x>M.x[9]+190||(i*13)%7===0)continue;met2(die,['abete1','abete2','abete3'][(i*5)%3],x,.78+(i*11%6)*.07)}
  function met2(s,n,x,k0){Z[n]&&s.metti(Z[n],x,sup(x)+16,k0)}
  met(cose,'campoBase',0,-215,1);met(die,'malga',3,318,1,{dy:8});met(cose,'staccionata',2,-152,.9);met(cose,'marmotta',2,118,.95);met(die,'staccionata',4,-150,1);met(cose,'ponticello',7,-160,.8);met(cose,'marmotta',8,122,.95,{riflesso:true});
  met(die,'cascata',12,-126,.62,{dy:40});met(cose,'stambecco',10,116,.82,{dy:4});met(cose,'ciuffoRoccia',11,40,.9);met(cose,'nido',13,120,.86,{dy:-2});met(cose,'ciuffoRoccia',14,34,.9);met(cose,'stambecco',16,118,.78,{riflesso:true});
  met(cose,'rifugio',17,250,1.02,{dy:4});met(cose,'gufo',19,122,.95);met(die,'seracchi',20,130,1,{dy:40});met(die,'seracchi',25,150,.86,{dy:60,riflesso:true});met(cose,'gufo',26,122,.95,{riflesso:true});
  // i campi: una tenda ogni tre passi, spenta finché non ci arrivi
  A.campi=[];for(let k=3;k<27;k+=3){const n=['tendaPrato','tendaRoccia','tendaNeve'][bio(k)],dx=k===3?-0:0;if(!Z[n+'0'])continue;const x=M.x[k]+(k===3?128:k===21||k===24?112:142),a=cose.metti(Z[n+'0'],x,sup(x)+3,.96),b=cose.metti(Z[n+'1'],x,sup(x)+3,.96);b.el.style.opacity=0;A.campi[k]={a,b,x}}
  const gente=P.strato('gente',1),S=creaScalatore(P,gente,'tu',{x:0,y:0});S.verso=1;S.cap=S.mostra=1e5;A.tu=S;
  // al milione la montagna esce dalle nuvole: stanno davanti alla roccia, sempre sotto i piedi
  const mS=P.strato('mareS',1);mS.metti(Z.banco,M.x[17]+470,M.y[17]+175);[[M.x[17]-120,250,.8],[M.x[17]-40,170,.7],[M.x[18]+330,60,1],[M.x[18]+120,40,.8]].forEach(([x,dy,k])=>mS.metti(Z.nuvola,x-110,M.y[17]+dy+60,k));
  met(cose,'yeti',21,276,.98);met(die,'grotta',24,300,.92,{dy:14});met(cose,'cart10',0,142,.96);met(cose,'cart20',9,238,.96);met(cose,'cart30',18,238,.96);
  // la vetta: lo sperone, la campana che dondola, la bandiera
  const xV=M.x[27]+390,yV=M.y[27]+4;let suona=-1;if(Z.vetta){cose.metti(Z.vetta,xV,yV);const b=P.mobile(die,Z.bandieraVetta,{k:.8});b.x=xV+146;b.y=yV-350;b.op=1;const c=P.mobile(cose,Z.campana);c.x=xV+146;c.y=yV-304;c.op=1;
    P.vivi.push(t=>{const q=t-suona;c.rot=suona<0?1.500*Math.sin(t*1.300):25*Math.sin(q*5.400)*Math.exp(-q*.16)+1.500*Math.sin(t*1.300);b.sx=1+.035*Math.sin(t*2.600);b.rot=1.600*Math.sin(t*1.700)})}
  // l'ultimo tratto: su per lo sperone, fino alla campana. Un salto e suona
  A.invetta=async()=>{const V=[[S.x,S.y],[xV-286,yV-4],[xV-214,yV-122],[xV-176,yV-150],[xV-34,yV-150]],L=[0];for(let i=1;i<V.length;i++)L.push(L[i-1]+Math.hypot(V[i][0]-V[i-1][0],V[i][1]-V[i-1][1]));let m='';S.verso=1;
    await anima(1750,k=>{const d=k*L.at(-1);let i=1;while(i<V.length-1&&d>L[i])i++;const q=(d-L[i-1])/(L[i]-L[i-1]||1);S.x=lerp(V[i-1][0],V[i][0],q);S.y=lerp(V[i-1][1],V[i][1],q);const n=i===2?'parete':i===3?'arrampicata':'corsa';if(n!==m){m=n;S.fa(n)}},'dolce');
    const y0=S.y;S.fa('volo');anima(560,k=>{S.y=y0-46*Math.sin(k*Math.PI)},'lin').then(()=>S.fa('evviva'));await attendi(260);suona=ora();A.scintille(16,xV+146,yV-210,1.4)};
  A.inVettaSubito=()=>{S.x=xV-34;S.y=yV-150};
  const sopra=nodo('sopra');casa.append(sopra);A.sopra=sopra;const e=nodo('eti tu','<small>Il tuo capitale</small><b></b><i></i>');sopra.append(e);S.eti=e;let testo='';A.finestra=()=>[A.testata??64,P.H-A.foglioAlto()];A.foglioAlto=()=>P.H*.5;
  P.vivi.push(()=>{const[x,y]=P.schermo(S.x,S.y-206),w=e.offsetWidth/2+8,[a]=A.finestra(),t=soldi(S.mostra);if(t!==testo){e.children[1].textContent=t;testo=t}e.style.transform=`translate3d(${stringi(x,w,P.W-w).toFixed(1)}px,${Math.max(a+2,y-46).toFixed(1)}px,0) translateX(-50%)`;e.style.opacity=S.senzaEti?0:1});
  // la telecamera: lo scalatore un po' a sinistra, i piedi a due terzi, così si vede dove si va
  A.quadroPer=({z=.72,ax=88,su=0}={})=>{const[a,b]=A.finestra(),h=b-a,zz=Math.min(z,h/400,Math.max(.3,(h-66)/206)),giu=Math.min(h/2-10,Math.max(h*.17,206*zz+52-h/2));return{x:S.x+ax,y:S.y-giu/zz-su,z:zz,fuoco:(a+b)/2/P.H}};
  A.ultima={};A.segui=o=>{A.ultima=o??{};const v=A.quadroPer(o);const{fuoco,...c}=v;Object.assign(P.cam,c);P.fuoco=fuoco};
  A.inquadra=(o={},ms=600)=>{A.ultima=o.y!==undefined?{}:o;const v=o.y!==undefined?o:A.quadroPer(o),f0=P.fuoco,{fuoco=f0,...c}=v,[d,moto]=P.passoFoglio(ms)??[ms,o.moto??'su'];return Promise.all([P.vai(c,d,moto),anima(d,k=>{P.fuoco=lerp(f0,fuoco,k)},moto)])};
  A.ora=(i,ms=1800)=>{const da=[...cieli.children].map(c=>+c.style.opacity||0),a=[1,i>=1?1:0,i>=2?1:0,i===3?1:0,i>=4?1:0],T=['#ffffff00','#ffb8621f','#f0688f33','#2b2f7a42','#ff9d8a2e'][i],V=['#dff3ff40','#ffe9c94d','#ffb9b04d','#3b3f8f3a','#ffc9a84d'][i];luce.style.background=T;velo.style.background=V;stelle.el.style.opacity=i===3?1:i===4?.35:i===2?.2:0;sole.el.style.opacity=i===3?0:1;sole.el.classList.toggle('alba',i===4);sole.el.classList.toggle('sotto',i===3);luna.el.style.opacity=i===3?1:0;return anima(ms,k=>{[...cieli.children].forEach((c,j)=>c.style.opacity=lerp(da[j],a[j],k))},'dolce')};
  A.oraDi=k=>k<6?0:k<13?1:k<18?2:k<27?3:4;
  A.posa=(k,cap)=>{A.k=k;S.x=M.x[k];S.y=M.y[k];S.cap=S.mostra=cap??M.cap[k];S.rot=0;S.sx=S.sy=1;S.vis=1;S.verso=1;S.sopra='';S.fa('attesa');for(const c in A.campi){A.campi[c].b.el.style.opacity=+c<=k?1:0;A.campi[c].a.el.style.opacity=+c<=k?0:1}};
  /* ---- un passo: si cammina sul ripiano, si sale dove è ripido ---- */
  A.passo=async(da,a,capA,o={})=>{const x0=S.x,x1=M.x[a],c0=S.mostra,y0=M.y[da],y1=M.y[a],ms=o.ms??stringi(700+(x1-x0)*1.7+(y0-y1)*1.6,900,2300),moto=k=>k;let mossa='';S.verso=1;
    await anima(ms,k=>{const x=lerp(x0,x1,k),y=sup(x),pend=(sup(x-9)-sup(x+9))/18,m=pend>.95?'parete':pend>.4?'arrampicata':'corsa';if(m!==mossa){mossa=m;S.fa(m,m==='parete'?{period:.4}:{})}S.x=x;S.y=y+(m==='parete'?8:0);S.mostra=lerp(c0,capA,stringi((y0-y)/Math.max(1,y0-y1),0,1));if(o.segui!==false)A.segui(o)},'dolce');
    S.x=x1;S.y=y1;S.cap=S.mostra=capA;A.k=a;S.fa('evviva')};
  A.accendi=async k=>{const c=A.campi[k];if(!c)return;await anima(420,q=>{c.b.el.style.opacity=q;c.a.el.style.opacity=1-q})};
  A.scintille=(n=14,x0=S.x,y0=S.y-95,forte=1)=>{const[x,y]=P.schermo(x0,y0);for(let i=0;i<n;i++){const e=nodo('scint'),a=i/n*Math.PI*2+.3,r=(60+(i*37%60))*forte;sopra.append(e);e.innerHTML=i%3?Z.monetina:Z.stellina;anima(900+i%4*120,(k,q)=>{e.style.transform=`translate3d(${x+Math.cos(a)*r*k-11}px,${y+Math.sin(a)*r*k*.9+110*forte*q*q-11}px,0) rotate(${q*260*(i%2?1:-1)}deg) scale(${.5+.6*k})`;e.style.opacity=q<.6?1:(1-q)/.4}).then(()=>e.remove())}};
  /* ---- si scivola fino al campo ---- */
  A.scivola=async(a,capA)=>{const x0=S.x,x1=M.x[a],c0=S.mostra;S.fa('paura');await anima(340,k=>{S.y=M.y[A.k]-26*Math.sin(k*Math.PI)},'lin');S.verso=1;S.fa('precipita');const h=S.x-x1;await anima(stringi(600+h*1.5,800,2200),k=>{S.x=lerp(x0,x1,k);S.y=sup(S.x)-18*Math.abs(Math.sin(k*Math.PI*5))*(1-k);S.rot=-12-10*Math.sin(k*17);S.mostra=lerp(c0,capA,k);A.segui({ax:-30})},'cade');S.rot=0;S.x=x1;S.y=M.y[a];S.cap=S.mostra=capA;A.k=a;P.sbuffo(gente,x1,M.y[a],.8);await anima(260,k=>{const b=Math.sin(k*Math.PI);S.sy=1-.2*b;S.sx=1+.14*b},'lin');S.sx=S.sy=1;S.fa('dispiace')};
  /* ---- la copertura: la corda ti tiene ---- */
  A.corda=async()=>{const y0=S.y;S.fa('paura');await anima(300,k=>{S.x=M.x[A.k]+96*k},'dolce');S.sopra=`<path d="M80 51V-900" stroke="#C98A2E" stroke-width="7" stroke-linecap="round"/><path d="M79 51V-900" stroke="#FFE3A0" stroke-width="3"/>`;S.fa('aggrappato');await anima(420,k=>{S.y=y0-66*Math.sin(k*Math.PI/2)},'molle')};
  A.torna=async()=>{const y0=S.y,x0=S.x;await anima(420,k=>{S.x=lerp(x0,M.x[A.k],k);S.y=lerp(y0,M.y[A.k],k*k)},'dolce');S.sopra='';S.fa('attesa')};
  P.accendi();return A}
