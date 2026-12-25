// La città viva: la stessa del disegno, ma con una macchina da presa che si avvicina, Rally che corre sulla strada e il colore che sale.
// Ha due luci. Di giorno un simbolo è bianco finché non lo impari, poi prende colore. Di notte è spento finché non finisci i corsi avanzati, poi si accende.
// Ogni disegno è un SVG piccolo: diventa una figurina alla misura dello schermo, e quando ci si avvicina si ridisegna nitido solo quello che si vede.
export const scena=(T,M,{carta,pose,abiti,N})=>{
  const c=T.getContext('2d',{alpha:false}),W=1080,X={},KOL={giorno:['#ffcf3f','#62dbaf','#ff7f68','#7dbbfb','#ff9dc0','#9c7df0'],notte:['#FFE17C','#FFB23E','#FFF8D8','#FFCB62']};let vw=0,vh=0,s0=1,dpr=1,base=1,giro=0,tema='giorno';
  const bianco=s=>s.replace(/#[0-9a-f]{6}\b/gi,k=>carta[k.toLowerCase()]??k);
  const immagine=s=>new Promise((si,no)=>{const i=new Image();i.onload=()=>si(i);i.onerror=no;i.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(s)});
  const figura=async(svg,[x,y,w,h],k)=>{const e=document.createElement('canvas');e.width=Math.max(1,Math.ceil(w*k));e.height=Math.max(1,Math.ceil(h*k));const i=await immagine(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${x} ${y} ${w} ${h}" width="${e.width}" height="${e.height}">${svg}</svg>`);e.getContext('2d').drawImage(i,0,0,e.width,e.height);return e};
  const nebbia=(e,f)=>{const g=e.getContext('2d');g.globalCompositeOperation='source-atop';g.fillStyle=f;g.fillRect(0,0,e.width,e.height);return e};
  const simboli={};M.righe.forEach((r,ri)=>{r.cima=Math.min(r.c-150,...[...r.chi,...r.dietro].map(o=>o.y-(310-o.box[1])*o.s*1.1));r.chi.forEach(o=>{const[bx,by,bw]=o.box,cx=bx+bw/2;Object.assign(o,{ri,cx,sx:o.x,largo:bw*o.s,alto:(300-by)*o.s});simboli[o.n]=o})});

  /* ---- le due luci ---- */
  const volta={box:[-200,-200,1480,1300]},luna={box:[600,160,460,460]};
  // i lampioni: x, y, altezza, fila. Ognuno si accende insieme al simbolo che ha più vicino
  const lampioni=[[548,1840,104,4],[978,1556,90,3],[768,1426,86,3],[92,1262,70,2],[362,1084,60,2],[720,1086,60,2],[1008,948,50,1],[572,806,44,1],[297,806,44,1]].map(([x,y,h,fila])=>({x,y,h,fila,box:[-50,-126,100,142],di:M.righe[fila].chi.reduce((a,b)=>Math.abs(b.x-x)<Math.abs(a.x-x)?b:a).n}));
  const case_=M.righe.flatMap(r=>[...r.dietro,...r.chi]),suoli=[M.lontana,M.davanti,...M.righe.map(r=>r.terra)];
  // c = il disegno pieno (a colori, o acceso), b = quello che si vede prima (bianco, o spento)
  const PEZZI={
    giorno:()=>[...[M.cielo,M.monti,M.nuvole,M.sole].map(o=>({o,s:1,c:o.c})),...suoli.map(o=>({o,s:1,f:o===M.davanti?'':`rgba(134,122,196,${o===M.lontana?.3:.38})`,c:o.c,b:bianco(o.c)})),...case_.map(o=>({o,s:o.s,c:o.c,b:bianco(o.c)}))],
    notte:()=>[{o:volta,s:1,c:N.cielo()},{o:luna,s:1,c:N.luna()},{o:M.monti,s:1,c:N.monti(M.monti.c)},{o:M.nuvole,s:1,c:N.nuvole(M.nuvole.c)},...suoli.map(o=>({o,s:1,c:N.paesaggio(o.c,true),b:N.paesaggio(o.c,false)})),...case_.map(o=>({o,s:o.s,c:N.notte(o.c,true),b:N.notte(o.c,false)})),...lampioni.map(o=>({o,s:o.h/100,c:N.lampione(true),b:N.lampione(false)}))]};
  const liste={},elenco=(t=tema)=>liste[t]??=PEZZI[t]();
  const ARIA={giorno:{cielo:'#A9DAFF',velo:'#7E6CC4',ombra:['#000000',.16],piede:[M.verde,M.lilla],lati:M.righe.map(r=>r.k)},notte:{cielo:'#1C2156',velo:'#0B0F33',ombra:['#0B0E2C',.34],piede:[N.paesaggio(M.verde,true),N.paesaggio(M.verde,false)],lati:M.righe.map(r=>[N.paesaggio(r.k[0],true),N.paesaggio(r.k[0],false)])}};
  // di notte la Torre Eiffel resta sempre spenta: la sua illuminazione è protetta
  const muta=o=>tema==='notte'&&o.n==='eiffel';

  /* ---- le figurine: una misura per tutta la città, e una nitida quando si è vicini ---- */
  const prepara=async(t='giorno')=>{if(t==='giorno')misura();const L=elenco(t),t1=t;let q=0;const fa=async()=>{while(q<L.length){const p=L[q++],{o,s,f,c:C,b:G}=p,a=o[t1]??={};a.C=await figura(C,o.box,base*s);if(G){a.G=await figura(G,o.box,base*s);if(f)nebbia(a.G,f)}}};
    const R=async(n,d,v)=>{X[n]=await figura(d.replace(/^<svg[^>]*>|<\/svg>$/g,'')+(v?`<g>${v.replace(/^<svg[^>]*>|<\/svg>$/g,'')}</g>`:''),[-34,-44,228,236],1.7)};
    await Promise.all([fa(),fa(),fa(),...(t==='giorno'?Object.entries(pose).map(([n,d])=>R(n,d)):[])]);if(t==='giorno')for(const n in abiti)for(const P in abiti[n])await R(P+'-'+n,pose[P],abiti[n][P])};
  function misura(){vw=T.clientWidth;vh=T.clientHeight;dpr=Math.min(2,devicePixelRatio||1);T.width=Math.round(vw*dpr);T.height=Math.round(vh*dpr);s0=vw/W;base=Math.min(2,s0*dpr*1.16);c.imageSmoothingQuality='high'}
  // da vicino: si ridisegna solo il pezzo che si vede, alla misura giusta
  let nitido=0;const libera=n=>{if(n)n.e.width=0},sfoca=()=>{nitido++;for(const t in liste)for(const{o}of liste[t])if(o[t]){libera(o[t].Cn);libera(o[t].Gn);o[t].Cn=o[t].Gn=null}};
  const nitida=async cam=>{const mio=++nitido,t=tema,k=s0*cam.z*dpr,a=[cam.x-vw/2/s0/cam.z,cam.y-vh/2/s0/cam.z,vw/s0/cam.z,vh/s0/cam.z];
    for(const{o,s,f,c:C0,b:G0}of elenco()){if(!o[t])continue;const box=o.box,[u,g]=o.fila!=null?[0,0]:[box[0]+box[2]/2,300],v=o.x!=null?[(a[0]-o.x)/s+u,(a[1]-o.y)/s+g,a[2]/s,a[3]/s]:a,x=Math.max(box[0],v[0]),y=Math.max(box[1],v[1]),w=Math.min(box[0]+box[2],v[0]+v[2])-x,h=Math.min(box[1]+box[3],v[1]+v[3])-y;if(w<=2||h<=2)continue;
      const C=await figura(C0,[x,y,w,h],k*s),G=G0?await figura(G0,[x,y,w,h],k*s):null;if(mio!==nitido){C.width=0;if(G)G.width=0;return false}if(f&&G)nebbia(G,f);libera(o[t].Cn);libera(o[t].Gn);o[t].Cn={e:C,b:[x,y,w,h]};o[t].Gn=G&&{e:G,b:[x,y,w,h]}}return mio===nitido};

  /* ---- il quadro ---- */
  let vx0=0,vx1=0,vy0=0,vy1=0;let intero=false;const fuori=(x,y,w,h)=>!intero&&(x>vx1||x+w<vx0||y>vy1||y+h<vy0);
  const metti=(o,k,libero)=>{if(!libero&&fuori(...o.box))return;const a=o[tema];if(!a)return;const n=a[k+'n'];n?c.drawImage(n.e,...n.b):a[k]&&c.drawImage(a[k],...o.box)};
  /* oltre i lati il cielo si specchia */const sfondo=(o,k)=>{metti(o,k);const[x,,w]=o.box;for(const[lato,asse]of[[vx0<x,x],[vx1>x+w,x+w]])if(lato){c.save();c.translate(asse*2,0);c.scale(-1,1);metti(o,k,1);c.restore()}};
  const tondo=(x,y,a,b,k,o)=>{c.globalAlpha=o;c.fillStyle=k;c.beginPath();c.ellipse(x,y,a,b,0,0,7);c.fill();c.globalAlpha=1};
  const pozza=(x,y,a,b,s)=>{c.moveTo(x+a*(1+.055*Math.sin(-s*1.7)+.075*Math.sin(s)+.03*Math.sin(s*2)),y);for(let i=1;i<=72;i++){const t=i/72*Math.PI*2,r=1+.075*Math.sin(t*5+s)+.055*Math.sin(t*3-s*1.7)+.03*Math.sin(t*9+s*2);c.lineTo(x+Math.cos(t)*a*r,y+Math.sin(t)*b*r)}c.closePath()};
  const cresta=(Y,u,t)=>Y+5*Math.sin((u+t*90)/26*Math.PI)+3*Math.sin((u-t*60)/17);
  const onda=(g,o,q,t,chiusa=true)=>{const[x,y,w,h]=o.box,Y=y+h-h*q;g.beginPath();if(chiusa){g.moveTo(x-60,y+h+30);g.lineTo(x-60,Y)}for(let u=x-60;u<x+w+60;u+=4)g[u===x-60&&!chiusa?'moveTo':'lineTo'](u,cresta(Y,u,t));if(chiusa){g.lineTo(x+w+60,y+h+30);g.closePath()}};
  // la luce che sale ha la cresta illuminata: serve un foglio a parte, perché la riga non esca dal disegno
  const strato=document.createElement('canvas'),accesa=(o,q,t)=>{const a=o.notte,n=a.Cn??{e:a.C,b:o.box},[x,y,w,h]=n.b,k=n.e.width/w,g=strato.getContext('2d');strato.width=n.e.width;strato.height=n.e.height;g.setTransform(k,0,0,k,-x*k,-y*k);g.save();onda(g,o,q,t);g.clip();g.drawImage(n.e,x,y,w,h);g.restore();
    if(!muta(o)){g.globalCompositeOperation='source-atop';g.strokeStyle='#FFE27E';g.lineJoin='round';for(const[l,v]of[[26,.16],[14,.24],[5,.85]]){g.globalAlpha=v;g.lineWidth=l;onda(g,o,q,t,false);g.stroke()}}c.drawImage(strato,x,y,w,h)};
  const esce=x=>1-(1-Math.min(1,Math.max(0,x)))**3,E2=x=>{x=Math.min(1,Math.max(0,x));return x*x*(3-2*x)};
  // st: q[nome] = quanto è colorato (o acceso), mostra[nome] = colore che si affaccia per un attimo, salto[nome] = secondi da quando è stato toccato o finito, cam, rally, coriandoli, t
  const quadro=st=>{giro++;intero=!!st.intero;const q=st.q,t=st.t??0,cam=st.cam,k=s0*cam.z*dpr,buio=tema==='notte',U=ARIA[tema],kol=KOL[tema];c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.fillStyle=U.cielo;c.fillRect(0,0,T.width,T.height);const fondo=(1912-cam.y)*k+T.height/2;c.fillStyle=U.piede[q.rocca>0?0:1];if(fondo<T.height)c.fillRect(0,fondo,T.width,T.height);
    {const a=T.width/2/k,b=T.height/2/k,giu=st.orlo!=null?(st.orlo*dpr-T.height/2)/k:b;vx0=cam.x-a;vx1=cam.x+a;vy0=cam.y-b;vy1=cam.y+Math.min(b,giu)}
    c.setTransform(k,0,0,k,T.width/2-cam.x*k,T.height/2-cam.y*k);
    sfondo(buio?volta:M.cielo,'C');metti(buio?luna:M.sole,'C');metti(M.monti,'C');metti(M.lontana,'G');{const m=Math.max(...M.righe[0].chi.map(o=>q[o.n]));if(m>0){c.globalAlpha=E2(m*1.3);metti(M.lontana,'C');c.globalAlpha=1}}
    c.save();c.translate(Math.sin(t*.35)*16,0);metti(M.nuvole,'C');c.restore();const R=st.rally;
    const affonda=o=>st.giu>0&&st.cima!=null?170*st.giu*E2((((o.y-cam.y)*k+T.height/2)/dpr-st.cima-6)/70):0;
    M.righe.forEach((r,ri)=>{if(!intero&&(r.cima>vy1||(M.righe[ri+1]?.c??9999)+80<vy0&&r.y+60<vy0))return;const tutto=Math.min(...r.chi.map(o=>q[o.n])),lato=W/r.chi.length;if(vx0<-320||vx1>W+320){const vivo=E2(tutto*1.2),lati=k=>{c.fillStyle=k;c.fillRect(-2900,r.c+13,2585,700);c.fillRect(W+315,r.c-8,2200,700)};lati(U.lati[ri][1]);if(vivo>0){c.globalAlpha=vivo;lati(U.lati[ri][0]);c.globalAlpha=1}}metti(r.terra,'G');
      const vivi=r.chi.filter(o=>q[o.n]>0),lume=buio&&R&&R.fila===ri;if(vivi.length||lume){const pieno=tutto>=1?E2((st.pieno?.[ri]??9)/.6):0;for(const[lar,op]of buio?[[1.15,.38],[1,1]]:[[1,1]]){c.save();c.beginPath();for(const o of vivi){const e=esce(q[o.n]*1.1);pozza(o.x,o.y-8,lato*(.32+(buio?.38:.42)*e+1.6*pieno)*Math.min(1,e*2.4)*lar,(90+340*e+520*pieno)*o.s*Math.min(1,e*2.4)*lar,o.x)}if(lume)pozza(R.x,R.y-6,R.h*.9*lar,R.h*.46*lar,3);c.clip('nonzero');c.globalAlpha=op;metti(r.terra,'C');c.restore()}}
      const posa=(o,Q,velo=0)=>{if(fuori(o.x-o.box[2]*o.s*.6,o.y-(310-o.box[1])*o.s*1.1,o.box[2]*o.s*1.2,(330-o.box[1])*o.s*1.1))return;const nato=st.salto?.[o.n]??9,rim=nato<.55?Math.sin(nato/.55*Math.PI*2)*.075*(1-nato/.55):0,cx=o.box[0]+o.box[2]/2;c.save();c.translate(o.x,o.y+affonda(o));c.scale(o.s*(1-rim*.6),o.s*(1+rim));c.translate(-cx,-300);const[a,b,d,e]=o.terra??[cx,300,o.box[2]*.4,8],su=Math.max(Q,velo),zitta=muta(o);
        if(buio&&su>0&&!zitta){tondo(a,b+4,d*1.1,e*3.2,'#FFC45C',.13*su);tondo(a,b+3,d*.92,e*2.1,'#FFD27A',.16*su)}tondo(a,b,d,e,...U.ombra);
        if(su<1)metti(o,'G',1);if(su>=1)metti(o,'C',1);else if(su>0){if(buio)accesa(o,su,t);else{c.save();onda(c,o,su,t);c.clip();metti(o,'C',1);c.restore()}}
        if(su>.02&&su<.98&&!zitta){const[x,y,w,h]=o.box,Y=y+h-h*su;for(let i=0;i<11;i++){const f=(t*1.7+i*.37)%1,u=x+w*(.1+.8*((i*.618)%1)),z=Math.sin(f*Math.PI),r=(3.4+i%3*1.7)*(1-f*.45)/Math.max(.6,o.s*.9),X=u+(f-.5)*30*(i%2?1:-1),V=Y-z*46+f*10,v=Math.min(1,(1-f)*3);if(buio)tondo(X,V,r*2.1,r*2.1,'#FFB53A',.22*v);tondo(X,V,r,r,kol[i%kol.length],v)}}c.restore()};
      for(const o of r.dietro)posa(o,Math.min(1,q[o.di]*1.05));for(const o of r.chi)if(st.velo?.id===o.n&&st.velo.v>0){c.globalAlpha=Math.min(1,st.velo.v*(buio?2.2:1));c.fillStyle=U.velo;c.fillRect(-900,-900,2900,3600);c.globalAlpha=1}for(const o of r.chi)posa(o,q[o.n],st.mostra?.[o.n]??0);
      if(buio)for(const l of lampioni)if(l.fila===ri){c.save();c.translate(l.x,l.y+affonda(l));c.scale(l.h/100,l.h/100);metti(l,q[l.di]>=.6?'C':'G',1);c.restore()}
      if(R&&R.fila===ri)disegnaRally(R,buio)});
    // i cartelli stanno davanti a tutto: nessun tetto deve coprire un nome
    if(st.cartelli)for(const n in st.cartelli){const C=st.cartelli[n];if((C.v??1)>0)cartello(simboli[n],C)}
    metti(M.davanti,'G');c.globalAlpha=E2(q.rocca*1.2);metti(M.davanti,'C');c.globalAlpha=1;
    for(const o of st.coriandoli??[]){c.save();c.translate(o.x,o.y);c.rotate(o.a);c.scale(1,o.v);c.globalAlpha=o.o;c.fillStyle=o.k;c.beginPath();c.roundRect(-o.r,-o.r*.62,o.r*2,o.r*1.24,o.r*.4);c.fill();c.restore()}c.globalAlpha=1};

  /* ---- il cartello col nome dell'argomento. stato: 'bianco' da cominciare, 'ora' il prossimo o quello a metà, 'fatto', di notte 'spento' e 'acceso'. num = la tappa dell'obiettivo ---- */
  const VESTI={bianco:['#FFFFFF','#CDC8E6'],ora:['#FFDA48','#D9A32B'],spento:['#3F4896','#232A63','#FFFFFF'],acceso:['#FFDA48','#B9822A']};
  const tavoletta=(o,C)=>{const T=C.corpo;c.font=`800 ${T}px Bricolage`;const seg=(C.stato==='fatto'||C.stato==='acceso')&&!C.num?T*.95:0,w=c.measureText(C.t).width+T*1.05+seg,h=T*1.66;return{x:Math.max(w/2+8,Math.min(W-w/2-8,o.sx)),y:o.y+C.dy,w,h,T,seg}};
  const spunta=(X,Y,T,k)=>{c.strokeStyle=k;c.lineWidth=T*.17;c.lineCap=c.lineJoin='round';c.beginPath();c.moveTo(X,Y+T*.02);c.lineTo(X+T*.22,Y+T*.24);c.lineTo(X+T*.62,Y-T*.24);c.stroke()};
  const cartello=(o,C)=>{const{x,y,w,h,T,seg}=tavoletta(o,C),r=h*.34,[L,O,K='#121B2F']=C.stato==='fatto'?[C.tinta,C.ombra]:VESTI[C.stato];c.save();c.globalAlpha=(C.v??1)*(C.f??1);c.translate(x,y);
    c.fillStyle=tema==='notte'?'#20265C':'#8B83B8';for(const a of[-.26,.26]){c.beginPath();c.roundRect(w*a-T*.09,h*.3,T*.18,h*.62,T*.08);c.fill()}
    c.fillStyle=O;c.beginPath();c.roundRect(-w/2,-h/2+T*.16,w,h,r);c.fill();c.fillStyle=L;c.beginPath();c.roundRect(-w/2,-h/2,w,h,r);c.fill();
    if(seg)spunta(-w/2+T*.62,0,T,K);c.fillStyle=K;c.textAlign='center';c.textBaseline='alphabetic';c.font=`800 ${T}px Bricolage`;c.fillText(C.t,seg/2,T*.33);
    if(C.num&&C.pop>0){const R=h*.53*C.pop,X=0;c.translate(0,-h*.8);c.fillStyle='#121B2F';c.beginPath();c.arc(X,0,R,0,7);c.fill();if(C.fatta)spunta(X-T*.31*C.pop,0,T*C.pop,'#FFDA48');else{c.fillStyle='#fff';c.font=`800 ${T*1.02*C.pop}px Bricolage`;c.fillText(C.num,X,T*.35*C.pop)}}c.restore()};
  const disegnaRally=({x,y,h,posa:P,abito,su=0,storto=0,respiro=0,sbuffo=0,verso=1},buio)=>{const w=h*228/236,S=X[P+'-'+abito]??X[P]??X.calmo;if(buio){tondo(x,y+2,w*.46,h*.085,'#FFC45C',.2);tondo(x,y+1,w*.34,h*.06,'#FFDD96',.24)}tondo(x,y+1,w*.2*(1-su/h*.3),h*.028,buio?'#0B0E2C':'#000000',(buio?.4:.17)*(1-Math.min(.6,su/h)));
    c.save();c.translate(x,y-su);c.rotate(storto);c.scale(verso*(1+respiro*.012),1-respiro*.015);c.drawImage(S,-w*.5,-h*.884,w,h);
    if(sbuffo>0&&sbuffo<1){c.globalAlpha=1-sbuffo;c.fillStyle='#fff';for(const[a,b,r]of[[-.24,-.3,.2],[.24,-.52,.22],[0,-.14,.2],[-.08,-.66,.17],[.2,-.2,.16],[-.26,-.58,.15]]){c.beginPath();c.arc(a*h*(.7+sbuffo*.6),b*h,r*h*(.6+sbuffo*.75),0,7);c.fill()}c.globalAlpha=1}c.restore()};

  /* ---- la strada: a che punto si sta davanti a ogni simbolo ---- */
  const puntoVia=(x,o)=>{let m=1e9,k=0;M.via.forEach(([a,b],j)=>{if(b<o.y+4||b>o.y+150)return;const d=Math.abs(a-x);if(d<m){m=d;k=j}});return k};
  const suVia=k=>{k=Math.max(0,Math.min(M.via.length-1.001,k));const j=Math.floor(k),f=k-j,A=M.via[j],B=M.via[j+1];return[A[0]+(B[0]-A[0])*f,A[1]+(B[1]-A[1])*f]};
  const filaDi=y=>M.righe.reduce((m,r,i)=>y>=r.c+6?i:m,0),altezza=y=>Math.max(92,118+(y-600)/1200*112);
  // il posto del sole, o della luna: si può toccare anche quello
  const astro=()=>tema==='notte'?[786,360,62]:[M.sole.box[0]+M.sole.box[2]/2,M.sole.box[1]+M.sole.box[3]/2,70];
  // la memoria delle figurine si restituisce subito, senza aspettare che lo faccia il telefono
  return{libera:()=>{nitido++;for(const t in liste)for(const{o}of liste[t]){for(const k of['C','G'])if(o[t]?.[k])o[t][k].width=0;libera(o[t]?.Cn);libera(o[t]?.Gn);delete o[t]}for(const n in X){X[n].width=0;delete X[n]}T.width=strato.width=0},prepara,misura,quadro,tavoletta,nitida,sfoca,simboli,puntoVia,suVia,filaDi,altezza,E2,esce,astro,KOL,get tema(){return tema},set tema(t){tema=t},get vw(){return vw},get vh(){return vh},get s0(){return s0},get dpr(){return dpr},get giri(){return giro},
    peso:()=>{const R=[];for(const t in liste)liste[t].forEach(({o},i)=>{for(const k of['C','G']){const e=o[t]?.[k];if(e)R.push([t+' '+(o.n??o.di??'pezzo '+i)+' '+k+' '+e.width+'x'+e.height,+(e.width*e.height*4/1048576).toFixed(1)])}});let r=0;for(const n in X)r+=X[n].width*X[n].height*4;R.push(['Rally, '+Object.keys(X).length+' figure',+(r/1048576).toFixed(1)]);return R},
    memoria:()=>{const V=new Set();for(const t in liste)for(const{o}of liste[t]){const a=o[t];if(a)for(const k of[a.C,a.G,a.Cn?.e,a.Gn?.e])k&&V.add(k)}for(const n in X)V.add(X[n]);let n=T.width*T.height*4;for(const e of V)n+=e.width*e.height*4;return n}}};
