// «La parete»: il torrione con i due scalatori. L'altezza è il capitale: un gradino uguale per ogni raddoppio.
const D2=300,L2=Math.LOG2E,altezza=c=>c>=1e5?D2*Math.log2(c/1e5):D2*L2*(c/1e5-1),capitaleA=h=>h>=0?1e5*2**(h/D2):Math.max(0,1e5*(1+h/(D2*L2)));
R4M.define('rifletti',{...R4M.clips.pensa,fn(P,t,p){R4M.clips.pensa.fn(P,t,p);P.fx=false}});R4M.define('trema',{...R4M.clips.equilibrio,fn(P,t,p){R4M.clips.equilibrio.fn(P,t,p);P.fx=false}});R4M.define('dispiace',{dur:3,cyclic:true,mood:'sad',fn(P,t){P.hRot+=5*Math.sin(t*1.6);P.earL+=16;P.earR-=16;P.sy*=1+.01*Math.sin(t*2.2);P.tail+=-14;P.fx=false}});
function creaParete(casa,Z){
  const P=creaPalco(casa,{K:.74}),YR=430,off=par=>-(1-par)*YR,A={P};
  const cieli=nodo('cieli','<i class="c0"></i><i class="c1"></i><i class="c2"></i><i class="c3"></i>');casa.append(cieli);A.cieli=cieli;
  const stelle=P.strato('stelle',.05,{zoom:.1,zr:.6});for(let i=0;i<46;i++){const e=nodo('stella');e.style.cssText=`left:${(-420+(i*197)%840)*P.K}px;top:${(-900+(i*331)%1100)*P.K}px;scale:${.6+(i*7%5)*.2};animation-delay:${-(i*.37)%3}s`;stelle.el.append(e)}
  const sole={el:nodo('astro sole',incarta(Z.sole.d,Z.sole.box,104,104))};casa.append(sole.el);
  P.strato('monti',.13,{zoom:.3,zr:.52}).metti(Z.monti,0,off(.13)+20);
  const nubi=P.strato('nubi',.3,{zoom:.4,zr:.55});[[-330,-330,.8],[210,-150,.62],[-60,-620,.95],[300,-800,.8],[-380,-980,1],[120,60,.55]].forEach(([x,y,k],i)=>{const q=nubi.metti(Z.nuvola,x,y,k,{classe:'deriva'});q.el.style.animationDuration=34+i*9+'s';q.el.style.animationDelay=-i*11+'s'});
  P.strato('colline',.45,{zoom:.6,zr:.58}).metti(Z.colline,0,off(.45));
  const luce=nodo('luce');casa.append(luce);
  const mareD=P.strato('mare',.94);mareD.metti(Z.mare,0,-960);
  const torre=P.strato('torre',1);torre.metti(Z.prato,0,0);for(const t of Z.torre)torre.metti(t,0,0);
  for(const lato of[-1,1]){for(let y=480;y>-3300;y-=600)torre.metti(Z.corda,lato*134,y);torre.metti(Z.covone,lato*224,536,1,{riflesso:lato<0})}
  for(const t of Z.targhe)torre.metti(t,0,0);torre.metti(Z.milione,0,0);
  if(Z.campoBase){torre.metti(Z.campoBase,-520,560,1);}if(Z.malga)torre.metti(Z.malga,560,556,1);
  // il mare di nuvole al milione: davanti al torrione, dietro a chi sale, così nessuno sparisce
  const mareS=P.strato('mareS',1);mareS.metti(Z.mareS,0,-880);
  const assi=P.strato('assi',1),gente=P.strato('gente',1);
  const mk=(chi,lato)=>{const S=creaScalatore(P,gente,chi,{x:lato*XF,y:0});S.lato=lato;S.verso=-lato;S.cap=S.mostra=1e5;S.assi=[1,2,3].map(n=>{const m=P.mobile(assi,Z['asse'+n],{k:n>1?KL:1});m.verso=lato;m.x=lato*112;return m});S.n=1;S.assi[0].op=1;return S};
  const XF=172,KL=.72,XL=112+286*KL-52;A.tu=mk('tu',-1);A.rally=mk('rally',1);A.due=[A.tu,A.rally];
  const sCand=P.strato('candela',1),cand=nodo('cand','<i></i><u></u>');sCand.el.append(cand);A.cand={su:0,giu:0,op:0};P.vivi.push(()=>{const K=P.K,c=A.cand,y=A.tu.y;cand.style.cssText=`left:${-113*K}px;top:${(y-c.su)*K}px;width:${23*K}px;height:${(c.su+c.giu)*K}px;opacity:${c.op};--m:${(c.su/(c.su+c.giu||1)*100).toFixed(2)}%`});A.su=P.mobile(sCand,Z.versoSu,{k:.62});A.giu=P.mobile(sCand,Z.versoGiu,{k:.62});A.su.x=A.giu.x=-101;
  const sopra=nodo('sopra');casa.append(sopra);A.sopra=sopra;
  /* le etichette: seguono la testa, e se lo scalatore esce dal quadro restano al bordo con la freccia */
  for(const S of A.due){const e=nodo('eti '+S.chi,`<small>${S.chi==='tu'?'Tu':'Rally'}<span class="opz" hidden></span></small><b></b><i></i><span class="capo">${muso(S.chi,36)}</span>`);S.segno=(ico,luci)=>{const o=e.querySelector('.opz');o.hidden=!ico;o.innerHTML=ico?ico+(luci===undefined?'':[0,1,2].map(i=>`<u${i<luci?' class="on"':''}></u>`).join('')):''};sopra.append(e);S.eti=e;S.testo=''}
  P.vivi.push(()=>{const[a,b]=A.finestra(),stretta=b-a<STRETTA,V=A.due.map(S=>{const e=S.eti,t=soldi(S.mostra);if(t!==S.testo){e.children[1].textContent=t;S.testo=t}
      const[x,y]=P.schermo(S.x,S.y-(S.alto??206)),piedi=P.schermo(S.x,S.y)[1],testa=P.schermo(S.x,S.y-150)[1],f=A.fianco?'qui':piedi<a+16?'su':testa>b-10?'giu':'';if(e.dataset.fuori!==f)e.dataset.fuori=f;const w=e.offsetWidth/2+6;return A.fianco?{S,e,w,x:P.W*(S.chi==='tu'?.265:.735),y:(a+b)/2-24}:{S,e,w,x:stringi(x,w,P.W-w),y:stringi(y-42,a+(f==='su'?17:2),b-(f==='giu'?70:54))}});
    const[t,r]=V;if(!t.S.senzaEti&&!r.S.senzaEti&&Math.abs(t.y-r.y)<56){const d=t.x+t.w-(r.x-r.w);if(d>0){t.x=Math.max(t.w,t.x-d/2);r.x=Math.min(P.W-r.w,r.x+d/2);const q=t.x+t.w-(r.x-r.w);if(q>0){t.x=Math.max(t.w,t.x-q);r.x=Math.min(P.W-r.w,r.x+q)}}}
    for(const q of V){q.e.style.transform=`translate3d(${q.x.toFixed(1)}px,${q.y.toFixed(1)}px,0) translateX(-50%)`;q.e.style.opacity=q.S.senzaEti||stretta&&!A.fianco?0:1}});
  A.foglioAlto=()=>P.H*.5;A.finestra=()=>[A.testata??64,P.H-A.foglioAlto()];
  /* ---- l'inquadratura: dentro ci stanno i due scalatori e quello che serve vedere. Se sono troppo lontani si resta su di te, e Rally diventa una targhetta al bordo con la sua testina ---- */
  const STRETTA=118,INSIEME=.42,DA_SOLO=.34;
  A.calcola=({ys=[],yr=[],zM=.8,larga=0,solo,sopra}={})=>{const[a,b]=A.finestra(),eti=sopra??(b-a<STRETTA?6:50),alto=b-a-eti,ci=(G,Y)=>{const T=Math.min(...G.map(S=>S.y-(S.alto??206)),...Y),B=Math.max(...G.map(S=>S.y+34),...Y),X=Math.max(G.length>1?262:200,larga,...G.map(S=>Math.abs(S.x)+84));return{G,T,B,z:Math.min(alto/(B-T),P.W/2/X)}};
    let r=ci(solo?[solo]:A.due,solo?ys:[...ys,...yr]);if(!solo&&r.z<INSIEME)r=ci([A.tu],ys);
    const chi=r.G.length===1?r.G[0]:null,z=stringi(r.z,chi?Math.min(DA_SOLO,alto/239):INSIEME,zM);let y=(r.T+r.B)/2;
    // quello che non ci sta si taglia, ma chi sale resta intero
    if(chi){const m=alto/2/z;y=stringi(y,chi.y+34-m,chi.y-205+m)}return{x:chi?chi.x*.55:0,y,z,fuoco:(a+eti+b)/2/P.H,corta:chi&&r.z<DA_SOLO?chi:null}};
  A.inquadra=(o={},ms=620)=>{A.ultima=o;const{corta,fuoco,...c}=A.calcola(o),f0=P.fuoco,[d,moto]=P.passoFoglio(ms)??[ms,o.moto??'su'];P.prima=null;return Promise.all([P.vai(c,d,moto),anima(d,k=>{P.fuoco=lerp(f0,fuoco,k)},moto)])};
  // se il salto è più lungo della scena, la telecamera va dietro a chi si muove
  A.insegui=S=>{const c0={...P.cam},f0=P.fuoco,t0=ora();P.prima=t=>{const v=A.calcola({solo:S,zM:.5}),k=CALMA?1:MOTO.dolce(stringi((t-t0)/.45,0,1));for(const i of['x','y','z'])P.cam[i]=lerp(c0[i],v[i],k);P.fuoco=lerp(f0,v.fuoco,k)}};
  A.scatta=(o={})=>{A.ultima=o;const{fuoco,corta,...c}=A.calcola(o);P.prima=null;Object.assign(P.cam,c);P.fuoco=fuoco};
  // l'ora del giorno segue i blocchi: mattino, pomeriggio, tramonto; sopra i due milioni è notte
  A.ora=(n,ms=1600)=>{const da=[...cieli.children].map(c=>+c.style.opacity||0),a=[1,n>=1?1:0,n>=2?1:0,n>=3?1:0],T=['#ffffff00','#ffb86226','#f0688f3d','#2b2f7a80'][n];luce.style.background=T;stelle.el.style.opacity=n>=3?1:n===2?.35:0;sole.el.style.opacity=n>=3?0:1;return anima(ms,k=>{[...cieli.children].forEach((c,i)=>c.style.opacity=lerp(da[i],a[i],k))},'dolce')};
  A.posa=(S,cap)=>{S.cap=S.mostra=cap;S.y=-altezza(cap);S.x=S.lato*XF;S.rot=0;S.sx=S.sy=1;S.vis=1;S.assi.forEach((m,i)=>{m.op=i===0&&cap>0?1:0;m.y=S.y;m.rot=0;m.sx=1});S.n=1;S.verso=-S.lato;S.fa('attesa')};
  /* ---- bersagli: dove arrivi se è giusta, dove finisci se sbagli ---- */
  A.bersagli=(su,giu)=>{const c=A.cand,y=A.tu.y,s0=c.op?c.su:0,g0=c.op?c.giu:0,s1=y+altezza(su),g1=Math.min(-altezza(giu),500)-y;A.su.op=A.giu.op=c.op=1;return anima(260,k=>{c.su=lerp(s0,s1,k);c.giu=lerp(g0,g1,k);A.su.y=y-c.su+4;A.giu.y=y+c.giu+4},'molle')};
  A.senzaBersagli=()=>{const a=A.su.op;return anima(200,k=>{A.su.op=A.giu.op=A.cand.op=a*(1-k)})};
  /* ---- la leva: l'asse si allunga e lo scalatore va in punta ---- */
  A.stende=async S=>{const x0=S.x;for(const n of[2,3]){S.assi.forEach((m,i)=>{m.op=i===n-1?1:0;m.y=S.y;m.sx=n===2?.62:.7});const m=S.assi[n-1];S.n=n;await anima(300,k=>{m.sx=lerp(n===2?.62:.7,1,k);S.x=lerp(x0,S.lato*XL,n===2?k*.45:.45+k*.55)},'rimbalza')}S.verso=S.lato;S.fa('trema')};
  /* ---- si sale ---- */
  const fuoriAsse=S=>{for(const m of S.assi)m.op=0};
  A.sale=async(S,cap,{leva}={})=>{const y0=S.y,y1=-altezza(cap),h=Math.max(1,y0-y1),x0=S.x,xM=S.lato*(leva?XL*.8:151);
    if(leva){const m=S.assi[2];S.fa('paura');await anima(420,k=>{m.rot=S.lato*9*k;S.y=y0+30*k;S.sy=1-.1*k},'dolce');S.fa('volo');S.sy=1;anima(500,k=>{m.rot=S.lato*9*(1-k)*Math.cos(k*14)},'lin').then(()=>{m.op=0});
      const T=stringi(560+h*.75,700,1500);S.scia=true;await anima(T,k=>{S.y=lerp(y0+30,y1,k);S.x=lerp(x0,S.lato*XF,k*k);S.mostra=capitaleA(-S.y);S.rot=-S.lato*10*Math.sin(k*Math.PI)},x=>1-(1-x)**2.4);S.scia=false}
    else{fuoriAsse(S);S.verso=-S.lato;S.fa('parete',{period:.42});await anima(180,k=>{S.x=lerp(x0,xM,k)});await anima(stringi(480+h*3.4,700,1700),k=>{S.y=lerp(y0,y1,k);S.mostra=capitaleA(-S.y)},'dolce');await anima(160,k=>{S.x=lerp(xM,S.lato*XF,k)})}
    S.rot=0;S.x=S.lato*XF;S.y=y1;S.mostra=S.cap=cap;await A.asse(S)};
  // la call paga: il razzo si accende e lo porta su
  A.vola=async(S,cap)=>{const y0=S.y,y1=-altezza(cap),h=Math.max(1,y0-y1);await anima(300,k=>{S.x=S.lato*XF+2.500*Math.sin(k*40)},'lin');for(const m of S.assi)m.op=0;S.fa('volo');await anima(stringi(760+h*2.200,1000,1900),k=>{S.y=lerp(y0,y1,k);S.x=S.lato*XF+5*Math.sin(k*26)*(1-k);S.rot=2*Math.sin(k*19)*(1-k);S.mostra=capitaleA(-S.y)},'su');S.rot=0;S.x=S.lato*XF;S.mostra=S.cap=cap;await A.asse(S);S.fa('evviva')};
  A.asse=async S=>{const m=S.assi[0];S.assi.forEach((a,i)=>a.op=i?0:1);S.n=1;m.y=S.y;m.rot=0;await anima(170,k=>{m.sx=.3+.7*k},'rimbalza')};
  /* ---- si scende: scivola lungo la corda, o cade fino al fieno ---- */
  A.scende=async(S,cap,{leva}={})=>{const y0=S.y,zero=cap<=0,y1=zero?TERRA2:-altezza(cap),h=y1-y0,x0=S.x;fuoriAsse(S);
    if(leva||zero){const m=S.assi[S.n-1];if(leva){m.op=1;S.fa('paura');await anima(300,k=>{m.rot=S.lato*34*k;S.y=y0+40*k;S.rot=S.lato*12*k},'cade');anima(500,k=>{m.op=1-k;m.y=S.y+160*k})}
      S.fa('precipita');const xa=S.x,xb=zero?S.lato*224:S.lato*XF,ya=S.y;await anima(stringi(420+h*1.05,520,1150),k=>{S.y=lerp(ya,y1,k);S.x=lerp(xa,xb,Math.min(1,k*1.3));S.rot=S.lato*12*(1-k)+Math.sin(k*9)*5;S.mostra=capitaleA(-S.y)},'cade')}
    else{S.verso=-S.lato;S.fa('scivolata');await anima(120,k=>{S.x=lerp(x0,S.lato*150,k)});await anima(stringi(380+h*2.6,520,1300),k=>{S.y=lerp(y0,y1,k);S.mostra=capitaleA(-S.y)},'dolce');S.x=S.lato*XF}
    S.rot=0;S.mostra=S.cap=Math.max(0,cap);S.y=y1;A.sbuffo(S.x,y1+(zero?14:0),zero?1.25:.6);
    if(!zero)await A.asse(S);await anima(280,k=>{const b=Math.sin(k*Math.PI);S.sy=1-.2*b;S.sx=1+.14*b},'lin');S.sx=S.sy=1;S.fa(zero?'dispiace':'attesa')};
  const TERRA2=446;
  A.sbuffo=(x,y,k)=>P.sbuffo(gente,x,y,k);
  A.scintille=(S,n=12)=>{const[x,y]=P.schermo(S.x,S.y-95);for(let i=0;i<n;i++){const e=nodo('scint'),a=i/n*Math.PI*2+.3,r=54+(i*37%46);sopra.append(e);e.innerHTML=i%3?Z.monetina:Z.stellina;anima(760+i%4*90,(k,q)=>{e.style.transform=`translate3d(${x+Math.cos(a)*r*k-11}px,${y+Math.sin(a)*r*k*.9+90*q*q-11}px,0) rotate(${q*260*(i%2?1:-1)}deg) scale(${.5+.5*k})`;e.style.opacity=q<.6?1:(1-q)/.4}).then(()=>e.remove())}};
  /* ---- le buste della scelta segreta ---- */
  A.busta=(S,testo,sotto)=>{const pic=P.H<700,e=nodo('busta '+S.chi+(pic?' piccola':''),`<div class="chiusa">${Z['busta'+S.chi]}</div><div class="aperta">${Z['bustaA'+S.chi]}<p><b>${testo}</b>${sotto&&!(pic&&/€/.test(sotto))?`<small>${sotto}</small>`:''}</p></div>`);sopra.append(e);P.vivi.push(e.segue=()=>{if(!e.isConnected)return false;const[x,y]=P.schermo(S.x,S.y-(S.alto??206));const w=e.offsetWidth/2*(pic?.68:1)+6;e.style.left=stringi(x,w,P.W-w)+'px';e.style.top=stringi(y-46,(A.testata??64)+(pic?94:134),P.H-A.foglioAlto()+(pic?-4:60))+'px'});return e};
  P.accendi();return A}
