// Il motore: suona qualsiasi lezione a partire dai suoi dati. Nessuna lezione ha codice suo.
// Una lezione sono passi in fila, più una domanda più corta (piana), una più difficile (tosta) e la parte a fondo.
import {FIG as VECCHIE,LEVE,LEG,num} from './disegni.js';
import {calcola,contesto,fmt,riempi} from './conti.js';
import {rally,dipinto,colora,aria} from './mondi.js';
import {oggetto,brillante} from './oggetti.js';
import {K,INCHIOSTRO,veste,blocco,palla,tubo,piano,nodo,freccia,filo,SAGOME} from './materia.js';
import {patto} from './patto.js';
import {palestra} from './palestra.js';
import {ateneo} from './ateneo.js';
import {appello} from './appello.js';
import {matrioska,anni,tempo as scadenze,uguaglianza} from './matrioska.js';

/* ---------- figure: sempre su fondo bianco, con i colori dell'app ---------- */
const esc=t=>String(t).replace(/[&<>"]/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[x]));
const svg=(w,hh,b,lab)=>`<svg viewBox="0 0 ${w} ${hh}" role="img" aria-label="${esc(lab)}"><g stroke="${INCHIOSTRO}" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round" fill="none">${b}</g></svg>`;
const NOTO='#4a4f86'; // un punto che si sa già
let ALTO=1; // quanto può crescere in altezza una figura, se nello schermo c'è posto
let ACCESI=null; // le parti di cui si parla, quando la figura ha poco posto e può mostrare solo quelle
const tx=(x,y,t,o='')=>`<text x="${x}" y="${y}" stroke="none" ${o}>${esc(t)}</text>`;
const MEZZO='text-anchor="middle"',FINE='text-anchor="end"',TENUE='style="font-weight:560;fill:#4b5670"',ALONE='stroke:#fff;stroke-width:4.5px;paint-order:stroke;stroke-linejoin:round';
// dove scrivere il nome di un punto: vicino, senza coprire linee, altri punti e altre scritte
const posto=(px,py,l,W,H,tracce,punti,occupati)=>{const lun=l.length*7.6,sx=px>W*.45;let meglio;
  for(const[dx,o]of sx?[[-12,FINE],[12,''],[0,MEZZO],[7,FINE],[-7,'']]:[[12,''],[-12,FINE],[0,MEZZO],[-7,''],[7,FINE]])for(const dy of[-10,20,5,-15,26,-22,33,-30,41]){
    if(!dx&&dy===5)continue;const x=px+dx,y=py+dy,da=(o===FINE?x-lun:o?x-lun/2:x)-2,r=[da,y-12,da+lun+4,y+4],fuori=Math.max(0,-r[0])+Math.max(0,r[2]-W)+Math.max(0,-r[1])+Math.max(0,r[3]-H);let k=fuori*3+Math.abs(dy)*.06;
    for(const[x1,y1,x2,y2]of tracce){const n=Math.max(1,Math.ceil(Math.hypot(x2-x1,y2-y1)/4));for(let i=0;i<=n;i++){const u=x1+(x2-x1)*i/n,v=y1+(y2-y1)*i/n;if(u>r[0]-2&&u<r[2]+2&&v>r[1]-3&&v<r[3]+2)k+=2}}
    for(const[u,v]of punti)if(u>r[0]-7&&u<r[2]+7&&v>r[1]-6&&v<r[3]+6)k+=9;
    for(const q of occupati)if(q[0]<r[2]+14&&q[2]>r[0]-14&&q[1]<r[3]&&q[3]>r[1])k+=25;
    if(!meglio||k<meglio[4]-1e-9)meglio=[x,y,o,r,k]}
  return meglio};
const bel=x=>{const e=10**Math.floor(Math.log10(Math.abs(x)||1));return Math.ceil(x/e*2)/2*e};

const DIS={
  // barre orizzontali: r=[etichetta,[[valore,colore,testo?],…],in fondo?]
  barre(f,c,h){const R=f.r.map(([l,p,e])=>[riempi(l,c),p.map(([v,k,t])=>[Math.max(0,calcola(v,c)),k,t==null?'':riempi(t,c)]),e==null?'':riempi(e,c)]),mx=f.max?calcola(f.max,c):Math.max(1e-9,...R.map(r=>r[1].reduce((a,x)=>a+x[0],0)));
    return h('div',{class:'fb'},R.map(([l,p,e],i)=>h('div',{'data-r':i+1},h('p',{},h('span',{},l),h('b',{},e)),h('div',{class:'fb-b'},p.filter(x=>x[0]>0).map(([v,k,t])=>h('i',{class:k==='b'?'vuoto':'',style:`width:${(v/mx*100).toFixed(2)}%;${veste(K[k])}`},t))))))},
  // colonne nel tempo: x=[etichette] oppure n=[da,a]; s=[[nome,colore,valori o conto in t],…]
  colonne(f,c){const X=f.n?Array.from({length:Math.round(calcola(f.n[1],c)-calcola(f.n[0],c))+1},(_,i)=>calcola(f.n[0],c)+i):f.x.map((_,i)=>i);
    const S=f.s.map(([nome,k,e])=>[nome,k,X.map((t,i)=>Array.isArray(e)?calcola(e[i],{...c,t}):calcola(e,{...c,t}))]);
    const alti=X.map((_,i)=>S.reduce((a,s)=>a+Math.max(0,s[2][i]),0)),bassi=X.map((_,i)=>S.reduce((a,s)=>a+Math.min(0,s[2][i]),0));
    const mx=Math.max(f.max!=null?calcola(f.max,c):0,...alti,1e-9),mn=Math.min(f.min!=null?calcola(f.min,c):0,...bassi),W=320,H=Math.round(196*ALTO),w=(W-19)/X.length,L=Math.min(w*.8,54),su=f.et?22:9,giu=mn<0&&f.et?42:27,Y=v=>su+(mx-v)/(mx-mn)*(H-su-giu),fino=f.fino!=null?calcola(f.fino,c):Infinity,riga=f.linea?Y(calcola(f.linea[0],c)):null;let b=piano(2,W-2,Y(0)),cifre='';
    X.forEach((t,i)=>{let a=0,z=0;const x=4+i*w+(w-L)/2;b+=`<g class="blocchi" ${alti[i]<=0&&bassi[i]<0?'data-giu="1" ':''}data-r="${i+1}" opacity="${t<=fino?1:.16}">`;const vivi=S.filter(s=>s[2][i]>0).length,morti=S.filter(s=>s[2][i]<0).length,st=w>7?1.8:.7;let u=0,g=0;
      for(const[,k,v]of S){const q=v[i];if(!q)continue;const y0=q>0?a:z,y1=y0+q;q>0?(a=y1,u++):(z=y1,g++);b+=blocco(x,Math.min(Y(y0),Y(y1))+(q<0&&g===1?5:0),L,Math.max(.8,Math.abs(Y(y1)-Y(y0))-(q<0&&g===1?5:0)),K[q<0?f.neg??'c':k],q>0?(u===vivi?1:0):g===morti?-1:0,(q>0?u:g)>1?st:0)}b+='</g>';
      if(f.et&&t<=fino){const q=a+z,ty=q>=0?Y(Math.max(a,0))-(a>0?6:9):Y(z)+15,te=fmt(q,f.et),lw=te.length*6.7+7;
        // se il tratteggio passerebbe sul numero, lì si interrompe
        cifre+=(riga!=null&&riga>ty-13&&riga<ty+5?`<rect x="${(x+L/2-lw/2).toFixed(1)}" y="${(ty-11.5).toFixed(1)}" width="${lw.toFixed(1)}" height="15" rx="5" fill="#fff" stroke="none"/>`:'')+tx(x+L/2,ty,te,MEZZO+` style="font-size:12px${f.linea?';'+ALONE:''}"`)}});
    if(f.linea){const y=calcola(f.linea[0],c),nome=riempi(f.linea[1],c),lun=nome.length*6.9,st='font-weight:600;fill:#3b4560',
        // c'è posto fra da e a, fra le altezze su1 e giu1? contano le colonne e i loro numeri
        libero=(da,a,su1,giu1)=>!X.some((_,i)=>{const x=4+i*w+(w-L)/2;return alti[i]>0&&x+L>da&&x<a&&Y(alti[i])-(f.et?18:0)<giu1&&su1<Y(0)});
      b+=`<path d="M2 ${Y(y)}h${W-4}" stroke-dasharray="5 5" stroke-width="1.8"/>`;
      // il nome sta sulla linea, a destra o a sinistra; se ci passano le colonne va in alto con il suo trattino
      b+=libero(W-4-lun,W-4,Y(y)-18,Y(y)-5)?tx(W-4,Y(y)-6,nome,FINE+` style="${st}"`):libero(4,4+lun,Y(y)-18,Y(y)-5)?tx(4,Y(y)-6,nome,`style="${st}"`):
        libero(0,30+lun,2,20)?`<path d="M3 11h21" stroke-dasharray="5 5" stroke-width="1.8"/>`+tx(30,15.500,nome,`style="${st}"`):
        libero(W-32-lun,W,2,20)?`<path d="M${(W-30-lun).toFixed(1)} 11h21" stroke-dasharray="5 5" stroke-width="1.8"/>`+tx(W-3,15.500,nome,FINE+` style="${st}"`):tx(W-4,Y(y)-6,nome,FINE+` style="${st};${ALONE}"`)}b+=cifre;
    const xl=f.xl?.map(([t,l])=>[t,riempi(l,c)])??(f.x?X.map(t=>[t,f.x[t]]):[[X[0],String(X[0])],[X.at(-1),String(X.at(-1))]]);
    for(const[t,l]of xl){const i=X.indexOf(calcola(t,c));if(i<0)continue;const x=4+i*w+w/2;b+=tx(Math.min(W-3,Math.max(3,x)),H-6,l,(xl.length<=3&&i===0&&X.length>5?'':xl.length<=3&&i===X.length-1&&X.length>5?FINE:MEZZO)+' '+TENUE)}
    return svg(W,H,b,f.lab??'Grafico a colonne')},
  // linee: x=[da,a]; s=[[nome,colore,conto in x oppure punti],…]
  linee(f,c){const[a,z]=f.x.map(v=>calcola(v,c)),W=320,H=Math.round(200*ALTO),su=12,giu=27,S=f.s.map(([nome,k,e])=>[nome,k,Array.isArray(e)?e.map(([x,y])=>[calcola(x,c),calcola(y,c)]):Array.from({length:61},(_,i)=>{const x=a+(z-a)*i/60;return[x,calcola(e,{...c,x})]})]);
    const tutti=S.flatMap(s=>s[2].map(p=>p[1])),giro=f.zero&&!f.y?Math.max(0,...tutti)-Math.min(0,...tutti):0,mn=f.y?calcola(f.y[0],c):Math.min(0,...tutti)-(Math.min(...tutti)<0?giro*.13:0),mx=f.y?calcola(f.y[1],c):giro?Math.max(0,...tutti)+giro*.08:Math.max(...tutti)*1.06,X=x=>6+(x-a)/(z-a)*(W-12),Y=y=>su+(mx-Math.min(mx,Math.max(mn,y)))/(mx-mn)*(H-su-giu);let b='';
    for(const[y,l,lato]of f.yl??[]){const q=calcola(y,c);b+=`<path d="M4 ${Y(q)}h${W-8}" stroke-width="1.4" stroke-dasharray="3 6" stroke="#8a94a8"/>`;b+=lato?tx(W-6,Y(q)-6,riempi(l,c),TENUE+' '+FINE):tx(6,Y(q)-5,riempi(l,c),TENUE)}
    if(mn<=0)b=(mn<0?`<path d="M4 ${Y(0)}h${W-8}"/>`:piano(2,W-2,Y(0)))+b;const base=Y(Math.max(mn,Math.min(0,mx)));
    const D=S.map(([,,p])=>p.map(([x,y],i)=>(i?'L':'M')+X(x).toFixed(1)+' '+Y(y).toFixed(1)).join('')); // prima tutte le velature, poi le linee: nessuna linea resta coperta
    // zero: la prima linea è un guadagno o una perdita. Verde sopra lo zero, arancione sotto, e due parole che lo dicono, dove la linea non passa
    const presi=[];let parole='';
    if(f.zero&&S[0][2].length>1){const P=[];S[0][2].forEach((q,i,A)=>{const p=A[i-1];if(p&&p[1]*q[1]<0)P.push([p[0]+(q[0]-p[0])*p[1]/(p[1]-q[1]),0]);P.push(q)});
      for(const g of[1,-1]){let d='';for(let i=1;i<P.length;i++){const[p,q]=[P[i-1],P[i]];if((p[1]+q[1])*g>0)d+=`M${X(p[0]).toFixed(1)} ${Y(0).toFixed(1)}L${X(p[0]).toFixed(1)} ${Y(p[1]).toFixed(1)}L${X(q[0]).toFixed(1)} ${Y(q[1]).toFixed(1)}L${X(q[0]).toFixed(1)} ${Y(0).toFixed(1)}z`}if(d)b+=`<path d="${d}" fill="${g>0?K.m:K.c}" fill-opacity=".42" stroke="none"/>`}
      // la parola sta dentro la sua area, dove è più alta; se l'area è troppo sottile, subito fuori; se non c'è posto, dall'altra parte dello zero dove la linea non passa
      const scrivi=(t,g,k)=>{const l=t.length*7.4,alt=(x0,peggio)=>{const v=[];for(let i=0;i<=12;i++){const x=x0-3+(l+6)*i/12,n=P.findIndex(q=>X(q[0])>=x),q=P[n<0?P.length-1:n],p=P[Math.max(0,(n<0?P.length:n)-1)],m=q[0]===p[0]?q[1]:p[1]+(q[1]-p[1])*(Math.min(1,Math.max(0,(x-X(p[0]))/(X(q[0])-X(p[0])))));v.push((Y(0)-Y(m))*g)}return peggio?Math.min(...v):Math.max(...v)};
        const picco=X(P.reduce((m,q)=>q[1]*g>m[1]*g?q:m)[0]),D=[[8,''],[W-8-l,FINE],[Math.min(W-8-l,Math.max(8,picco-l/2)),MEZZO]],su=D.map(d=>[alt(d[0],1),...d]).sort((u,v)=>v[0]-u[0])[0],giu1=D.map(d=>[alt(d[0]),...d]).sort((u,v)=>u[0]-v[0])[0];
        const fuori=Y(0)-g*(alt(su[1])+(g>0?9:18)),[q,y]=su[0]>=17?[su,Y(0)+(g>0?-5:14)]:su[0]>0&&fuori>11&&fuori<H-giu+2?[su,fuori]:[giu1,Y(0)+(g>0?-8:18)];
        if(y>9&&y<H-giu+3){presi.push([q[1],y-11,q[1]+l,y+3]);parole+=tx(q[2]===FINE?W-8:q[2]?q[1]+l/2:8,y,t,`${q[2]} style="font-weight:800;fill:${k}"`)}};
      if(mx>0)scrivi('guadagni',1,'#1f7a58');if(mn<0)scrivi('perdi',-1,'#a8452a')}
    S.forEach(([,k,p],j)=>{if(p.length>1&&k!=='b'&&!(f.zero&&!j))b+=`<g class="tira" data-r="${j+1}"><path class="velina" d="${D[j]}L${X(p.at(-1)[0]).toFixed(1)} ${base.toFixed(1)}L${X(p[0][0]).toFixed(1)} ${base.toFixed(1)}z" fill="${K[k]}" fill-opacity="${S.length>1?.2:.3}" stroke="none"/></g>`});
    b+=parole;S.forEach(([,k],j)=>{b+=`<g class="tira" data-r="${j+1}">${tubo(D[j],K[k])}</g>`});
    const mete=(f.punti??[]).map(([x,i,l])=>{const q=calcola(x,c);if(q<a||q>z)return null;const e=f.s[i][2],y=Array.isArray(e)?S[i][2].find(p=>Math.abs(p[0]-q)<1e-9)?.[1]:calcola(e,{...c,x:q});return y==null?null:[X(q),Y(y),l&&riempi(l,{...c,x:q,y}),K[S[i][1]]]}).filter(Boolean);
    for(const[px,py,,k]of mete)b+=palla(Math.min(W-10,Math.max(10,px)),py,8.4,k);
    const occupati=[...presi,...(f.yl??[]).map(([y,l])=>{const q=Y(calcola(y,c));return[4,q-17,6+riempi(l,c).length*7,q]})],tracce=[...(f.zero?[[4,Y(0),W-4,Y(0)]]:[]),...S.flatMap(s=>s[2].slice(1).map((p,i)=>[X(s[2][i][0]),Y(s[2][i][1]),X(p[0]),Y(p[1])])),...(f.yl??[]).map(([y])=>{const q=Y(calcola(y,c));return[4,q,W-4,q]})];
    for(const[px,py,l]of mete)if(l){const[x,y,o,r]=posto(px,py,l,W,H-(f.xl?20:2),tracce,mete,occupati);occupati.push(r);b+=tx(x,y,l,o+' style="stroke:#fff;stroke-width:4.5px;paint-order:stroke"')}
    for(const[x,l]of f.xl??[]){const q=X(calcola(x,c));b+=tx(Math.min(W-3,Math.max(3,q)),H-6,riempi(l,c),(q<24?'':q>W-40?FINE:MEZZO)+' '+TENUE)}
    return svg(W,H,b,f.lab??'Grafico a linee')},
  // punti sparsi: p=[[x,y,colore?],…], rette=[[conto in x,colore,da?,a?],…], scarti=1 disegna la distanza di ogni punto dalla prima retta
  nuvola(f,c){const[a,z]=f.x.map(v=>calcola(v,c)),[mn,mx]=f.y.map(v=>calcola(v,c)),W=320,H=Math.round(208*ALTO),X=x=>14+(x-a)/(z-a)*(W-28),Y=y=>12+(mx-Math.min(mx,Math.max(mn,y)))/(mx-mn)*(H-42),P=f.p.map(([x,y,k])=>[calcola(x,c),calcola(y,c),k??'a']);let b='';
    for(const[y,l]of f.yl??[]){const q=Y(calcola(y,c));b+=`<path d="M4 ${q}h${W-8}" stroke-width="1.4" stroke-dasharray="3 6" stroke="#8a94a8"/>`+tx(6,q-5,riempi(l,c),TENUE)}
    b=piano(2,W-2,Y(Math.max(mn,Math.min(0,mx)))+3)+b;
    const G=[...new Set(P.map(q=>q[2]))]; // le parti da accendere: prima i punti, colore per colore, poi le rette, poi le distanze
    if(f.scarti)b+=`<g data-r="${G.length+f.rette.length+1}">`+P.map(([x,y])=>`<path d="M${X(x)} ${Y(y)}V${Y(calcola(f.rette[0][0],{...c,x}))}" stroke-width="2" stroke="#d2694a"/>`).join('')+'</g>';
    (f.rette??[]).forEach(([e,k,da,al],i)=>{const u=calcola(da??a,c),v=calcola(al??z,c),d=`M${X(u)} ${Y(calcola(e,{...c,x:u}))}L${X(v)} ${Y(calcola(e,{...c,x:v}))}`;b+=`<g class="tira" data-r="${G.length+i+1}">${tubo(d,K[k],4)}</g>`});
    G.forEach((g,i)=>{b+=`<g data-r="${i+1}">`+P.filter(q=>q[2]===g).map(([x,y,k])=>palla(X(x),Y(y),P.length>30?4.2:6.6,K[k],P.length>30?.7:1.4)).join('')+'</g>'});
    for(const[x,l]of f.xl??[]){const q=X(calcola(x,c));b+=tx(Math.min(W-3,Math.max(3,q)),H-6,riempi(l,c),(q<34?'':q>W-50?FINE:MEZZO)+' '+TENUE)}
    return svg(W,H,b,f.lab??'Punti sparsi')},
  // due o quattro figure piccole, una accanto all'altra: f=[[nome,figura],…]
  quadro(f,c,h){return h('div',{class:'quadro'},f.f.map(([n,g],i)=>{const r=DIS[g.t](g,c,h),e=h('figure',{'data-r':i+1},h('figcaption',{},n));if(typeof r==='string'){const d=h('div',{});d.innerHTML=r;e.append(d)}else e.append(r);return e}))},
  // tanti intervalli attorno a un valore vero: verdi se lo prendono, arancioni se lo mancano
  intervalli(f,c){const[a,z]=f.x.map(v=>calcola(v,c)),V=f.v,W=320,r=Math.min(18,190/Math.max(8,V.length)),H=30+r*Math.max(8,V.length),X=x=>10+(Math.min(z,Math.max(a,x))-a)/(z-a)*(W-20),o=calcola(f.vero,c);let b=`<path d="M${X(o)} 4V${H-20}" stroke-width="2" stroke-dasharray="5 5"/>`;
    V.forEach(([l,u],i)=>{const y=10+r*(i+.5),si=l<=o&&u>=o;const q=Math.min(5.4,r*.42);b+=`<g data-r="${i+1}">${tubo(`M${X(l)} ${y}H${X(u)}`,K[si?'m':'c'],q)}</g>`});
    for(const[x,l]of f.xl??[])b+=tx(X(calcola(x,c)),H-4,riempi(l,c),MEZZO+' '+TENUE);return svg(W,H,b,f.lab??`${V.filter(([l,u])=>l<=o&&u>=o).length} intervalli su ${V.length} prendono il valore vero`)},
  // n sagome, le prime «pieni» colorate
  griglia(f,c){const n=calcola(f.n,c),p=Math.round(calcola(f.pieni??0,c)),col=f.col??10,s=316/col,r=Math.ceil(n/col),k=K[f.c??'g'],F=SAGOME[f.forma??'punto'];let b='';
    const tinte=(f.gruppi??[]).flatMap(([q,t],j)=>Array(Math.round(calcola(q,c))).fill([K[t],j+1]));
    for(let i=0;i<n;i++){const t=f.gruppi?tinte[i]?.[0]:i<p?k:null;b+=`<g ${tinte[i]?`data-r="${tinte[i][1]}" `:''}transform="translate(${(i%col+.5)*s+2} ${(Math.floor(i/col)+.5)*s+2})">${F(s,t)}</g>`}
    return svg(320,r*s+4,b,f.lab??`${p} su ${n}`)},
  // un foglio: righe [voce, valore, stile?] con stile «tot», «sez», «meno» o «nuova» (la riga appena aggiunta a una lista). Con schermo=[sopra, numero grande, sotto?] è la pagina di un'app o la scheda di un titolo; tasti=['Compra','Vendi']
  foglio(f,c,h){const R=f.righe.map(([a,b,s],i)=>h('p',{class:s??'','data-r':i+1},h('span',{},riempi(a,c)),b==null?null:h('b',{},riempi(b,c))));if(!f.schermo)return h('div',{class:'ff'},f.titolo&&h('p',{class:'ff-t'},f.titolo),R);
    const[su,n,giu]=f.schermo;return h('div',{class:'fsch',style:veste(K[f.c??'a'])},h('header',{},h('div',{},h('b',{},f.titolo),su&&h('span',{},riempi(su,c))),n&&h('div',{},h('b',{},riempi(n,c)),giu&&h('span',{},riempi(giu,c)))),h('div',{class:'ff'},R),f.tasti&&h('footer',{},f.tasti.map((t,i)=>h('span',{style:veste(K[f.tasti.length>1&&!i?'m':'g'])},t))))},
  // il libro degli ordini: chi vende sopra, dal prezzo più alto; chi compra sotto. presi = quante azioni si prende un ordine che non aspetta (con il meno: quante ne vende)
  ordini(f,c,h){const L=k=>f[k].map(([p,q])=>[calcola(p,c),calcola(q,c)]),V=L('vende'),C=L('compra'),mx=Math.max(...[...V,...C].map(r=>r[1])),u=f.u??'e2',via=new Map();let r=calcola(f.presi??0,c);
    for(const R of r>0?[...V].reverse():C){const q=Math.min(Math.abs(r),R[1]);via.set(R,q);r-=Math.sign(r)*q}
    const riga=(R,k,i)=>h('div',{class:'fo-r','data-r':i,style:veste(K[k])},h('b',{},fmt(R[0],u)),h('i',{},h('i',{style:`width:${(R[1]/mx*100).toFixed(1)}%`},via.get(R)?h('i',{style:`width:${(via.get(R)/R[1]*100).toFixed(1)}%;${veste(K.g)}`}):null)),h('span',{},fmt(R[1],'n0')));
    return h('div',{class:'fo'},h('small',{},f.nv??'Chi vuole vendere',h('span',{},f.nq??'quante')),V.map((R,i)=>riga(R,'c',i+1)),h('div',{class:'fo-m','data-r':V.length+1},h('span',{},f.nm??'la differenza'),h('b',{},fmt(V.at(-1)[0]-C[0][0],u))),h('small',{},f.nc??'Chi vuole comprare',h('span',{},f.nq??'quante')),C.map((R,i)=>riga(R,'m',V.length+2+i)))},
  // tappe in fila: [quando, che cosa, colore?]. Con f.date è la linea del tempo di un compito: che cosa arriva, e quando
  tempo(f,c,h){return f.date?scadenze(f,c):h('ol',{class:'ft'},f.tappe.map(([q,t,k],i)=>h('li',{'data-r':i+1,style:veste(K[k??'g'])},h('b',{},riempi(q,c)),h('span',{},riempi(t,c)))))},
  chat(f,c,h){return h('div',{class:'fc'},f.m.map(([chi,t,mio])=>h('p',{class:mio?'io':''},chi&&h('small',{},chi),riempi(t,c))))},
  tabella(f,c,h){const[t,...r]=f.righe;return h('table',{class:'fx'},h('thead',{},h('tr',{},t.map(x=>h('th',{},x)))),h('tbody',{},r.map((z,i)=>h('tr',{'data-r':i+1},z.map((x,j)=>h(j?'td':'th',{},riempi(x,c)))))))},
  // dal totale a quello che resta: [voce, quanto si aggiunge o si toglie] oppure [voce, 'tot']
  cascata(f,c,h){let t=0;const R=f.r.map(([l,v,k])=>{if(v==='tot')return[riempi(l,c),0,t,k??'m',t];const q=calcola(v,c),da=t;t+=q;return[riempi(l,c),Math.min(da,t),Math.abs(q),k??(q<0?'c':'a'),q]}),mx=Math.max(...R.map(r=>r[1]+r[2]));
    return h('div',{class:'fb'},R.map(([l,da,q,k,v],i)=>h('div',{'data-r':i+1},h('p',{},h('span',{},l),h('b',{},fmt(v,(i&&f.r[i][1]!=='tot'&&v>0?'+':'')+(f.u??'e')))),h('div',{class:'fb-b'},h('i',{style:`margin-left:${da/mx*100}%;width:${Math.max(.8,q/mx*100)}%;${veste(K[k])};border-radius:8px`})))))},
  // bicchieri che si riempiono in ordine: [capienza, etichetta sopra, etichetta sotto]
  bicchieri(f,c,h){let r=calcola(f.versi,c);return h('div',{class:'fg'},f.b.map(([cap,su,giu],i)=>{const q=Math.min(r,calcola(cap,c));r-=q;return h('div',{'data-r':i+1},h('b',{},su),h('div',{class:'fg-v'},h('i',{style:`height:${q/calcola(cap,c)*100}%;${veste(K['mgcla'[i%5]])}`})),h('span',{},riempi(giu,{...c,q})))}))},
  // soldi che entrano (su) ed escono (giù): [etichetta, valore]
  flussi(f,c){const V=f.f.map(([l,v])=>[l,calcola(v,c)]),W=320,H=Math.round(176*ALTO),n=V.length,w=(W-16)/n,mx=Math.max(...V.map(v=>Math.abs(v[1]))),m=H/2-4;let b=piano(6,W-6,m-3.5);
    V.forEach(([l,v],i)=>{const x=8+w*i+w/2;if(v){const s=Math.sign(v),y=m-s*Math.max(24,Math.abs(v)/mx*(m-28));b+=`<g class="blocchi" ${v<0?'data-giu="1" ':''}data-r="${i+1}">${freccia(x,m-s*5,y,v>0?K.m:K.c,n>9?6:Math.min(13,w*.3))}</g>`;if(n<=7||i===0||i===n-1||Math.abs(v)===mx)b+=tx(Math.min(W-4,Math.max(4,x)),v>0?y-8:y+18,fmt(v,f.u??'e0'),(i===0&&n>3?'':i===n-1&&n>3?FINE:MEZZO)+' style="font-size:12px"')}
      if(l)b+=tx(Math.min(W-4,Math.max(4,x)),v>0?m+19:m-10,l,(x<l.length*3.7+3?'':x>W-l.length*3.7-3?FINE:MEZZO)+' '+TENUE.replace('style="','style="font-size:12px;'))});return svg(W,H,b,f.lab??'Soldi che entrano ed escono')},
  // curva a campana con una coda colorata; misure in deviazioni standard
  campana(f,c){const W=320,H=Math.round(170*ALTO),B=H-32,X=z=>160+z*44,Y=z=>B-Math.exp(-z*z/2)*(B-20),cur=(a,z)=>{let d='';for(let i=0;i<=40;i++){const t=a+(z-a)*i/40;d+=(i?'L':'M')+X(t).toFixed(1)+' '+Y(t).toFixed(1)}return d};let b=piano(2,318,B);
    b+=`<path d="${cur(-3.4,3.4)}L${X(3.4)} ${B}L${X(-3.4)} ${B}z" fill="#eeecf9" stroke="none"/>`;for(const[a,z,k]of f.aree??[]){const p=Math.max(-3.4,calcola(a,c)),q=Math.min(3.4,calcola(z,c));if(q>p)b+=`<path d="${cur(p,q)}L${X(q)} ${B}L${X(p)} ${B}z" fill="${K[k]}" stroke="none"/>`}
    b+=tubo(cur(-3.4,3.4),'#ffffff',3.4);for(const[z,l,su]of f.segni??[]){const q=calcola(z,c);b+=`<path d="M${X(q)} ${B}V${su?22:Y(q)}" stroke-dasharray="4 5" stroke-width="1.6"/>`+tx(Math.min(316,Math.max(4,X(q))),su?16:B+20,riempi(l,c),(X(q)<50?'':X(q)>270?FINE:MEZZO)+(su?'':' '+TENUE))}return svg(W,H,b,f.lab??'Curva a campana')},
  // bivi: livelli di nodi, dall'oggi in poi; sotto ogni nodo, se c'è, una seconda riga
  albero(f,c){const L=f.livelli,n=L.length-1,W=330,H=60+n*62,X=i=>36+i*(W-72)/n,Y=(i,j)=>H/2+(j-i/2)*62;let b='';
    for(let i=0;i<n;i++)L[i].forEach((_,j)=>{for(const d of[0,1])if(L[i+1][j+d]!=null)b+=filo(`M${X(i)} ${Y(i,j)}L${X(i+1)} ${Y(i+1,j+d)}`)});
    L.forEach((r,i)=>r.forEach((v,j)=>{if(v==null)return;const[p,s]=Array.isArray(v)?v:[v],y=Y(i,j);b+=nodo(X(i)-32,y-(s?20:15),64,s?40:30,K[i===0?'g':i===n?'m':'b'])+tx(X(i),y+(s?-3:5),riempi(p,c),MEZZO+' style="font-size:12.5px"')+(s?tx(X(i),y+13,riempi(s,c),MEZZO+' style="font-size:11.5px;font-weight:560"'):'')}));return svg(W,H,b,f.lab??'Albero di prezzi')},
  // chi dà che cosa a chi: nodi [nome,colonna,riga,colore], frecce [da,a,testo]. Un nome può stare su due righe («utile\n0,78 €»); le parti da accendere sono i nodi, nell'ordine.
  // Con poco posto (ACCESI) restano le righe di cui si parla e le più vicine: le scritte non rimpiccioliscono mai
  schema(f,c){const N=f.nodi,C=Math.max(...N.map(n=>n[1]))+1,tutte=[...new Set(N.map(n=>n[2]))].sort((a,b)=>a-b),W=330,verso=([i,j])=>[Math.sign(N[j][1]-N[i][1]),Math.sign(N[j][2]-N[i][2])],giu=f.frecce.some(z=>!verso(z)[0]),sbieco=f.frecce.some(z=>verso(z)[0]&&verso(z)[1]),meta=n=>n[0].includes('\n')?23:20,LN=Math.min(sbieco?106:N.some(n=>n[0].includes('\n'))?124:104,W/C-14),
      p0=tutte.length>2?70:92,stretto=giu?68:sbieco?58:56,alta=((tutte.length-1)*p0+62)*ALTO,V=(()=>{if(!ACCESI?.length)return tutte;const A=[...new Set(N.filter((_,i)=>ACCESI.includes(String(i+1))).map(n=>n[2]))],d=r=>Math.min(...A.map(a=>Math.abs(a-r)));return[...tutte].sort((a,b)=>d(a)-d(b)).slice(0,Math.max(A.length,1+Math.floor(Math.max(0,alta-60)/stretto))).sort((a,b)=>a-b)})(),
      R=V.length,passo=R>1?Math.round(Math.max(stretto,Math.min(p0*1.3,(alta-62)/(R-1)))):p0,H=(R-1)*passo+62,X=n=>W/C*(n[1]+.5),Y=n=>32+V.indexOf(n[2])*passo,x=v=>+v.toFixed(1),da=new Map(),PICCOLO='style="font-size:12px;font-weight:600"',F=N.map(()=>'');let b='';
    for(const z of f.frecce){const[i,j,t]=z,A=N[i],B=N[j];if(!V.includes(A[2])||!V.includes(B[2]))continue;const k=[Math.min(i,j),Math.max(i,j)].join(),q=da.get(k)??0;da.set(k,q+1);const doppia=f.frecce.filter(w=>[Math.min(w[0],w[1]),Math.max(w[0],w[1])].join()===k).length>1,sp=doppia?(q?11:-11):0,[dx,dy]=verso(z);let x1=X(A),y1=Y(A),x2=X(B),y2=Y(B),d,punta;
      // di lato si esce dal fianco e si entra nel fianco, anche quando la riga cambia; in verticale si va da sotto a sopra
      if(dx){x1+=dx*LN/2;x2-=dx*(LN/2+4);if(!dy){y1+=sp;y2+=sp}const m=(x2-x1)*.55;d=dy?`M${x(x1)} ${x(y1)}C${x(x1+m)} ${x(y1)} ${x(x2-m)} ${x(y2)} ${x(x2)} ${x(y2)}`:`M${x(x1)} ${x(y1)}H${x(x2)}`;punta=`M${x(x2-dx*9)} ${x(y2-7)}L${x(x2)} ${x(y2)}L${x(x2-dx*9)} ${x(y2+7)}`}
      else{y1+=dy*meta(A);y2-=dy*(meta(B)+4);x1+=sp*1.6;x2+=sp*1.6;d=`M${x(x1)} ${x(y1)}V${x(y2)}`;punta=`M${x(x2-7)} ${x(y2-dy*9)}L${x(x2)} ${x(y2)}L${x(x2+7)} ${x(y2-dy*9)}`}
      F[j]+=`<g data-r="${j+1}"><path d="${d}${punta}" stroke-width="3.4"/>`;
      if(t){const mx=(x1+x2)/2,my=(y1+y2)/2;F[j]+=!dy?tx(mx,sp>0?my+17:my-8,t,MEZZO+' '+PICCOLO):tx(mx+(sp<0?-8:dx?0:10),dx?Math.min(y1,y2)-6:my+4,t,(sp<0?FINE:dx?MEZZO:'')+' '+PICCOLO)}F[j]+='</g>'}
    N.forEach((n,i)=>{if(!V.includes(n[2]))return;const r=riempi(n[0],c).split('\n'),due=r.length>1;b+=`${F[i]}<g data-r="${i+1}">${nodo(X(n)-LN/2,Y(n)-(due?23:20),LN,due?46:40,K[n[3]??'b'])}${due?tx(X(n),Y(n)-4,r[0],MEZZO+' style="font-size:13px;font-weight:600"')+tx(X(n),Y(n)+14,r[1],MEZZO+' style="font-size:15.5px"'):tx(X(n),Y(n)+5,r[0],MEZZO)}</g>`});return svg(W,H,b,f.lab??'Chi dà che cosa a chi')},
  // i prezzi uno dentro l'altro, un cursore sugli anni
  matrioska,anni
};

/* ---------- la lezione, una schermata alla volta ---------- */
const mescola=(n,seme,libera)=>{const a=[...Array(n).keys()];let s=seme%2147483647||7;for(let i=n-1;i>0;i--){s=s*48271%2147483647;const j=s%(i+1);[a[i],a[j]]=[a[j],a[i]]}if(!libera&&n>1&&a[0]===0)a.push(a.shift());return a};
const semeDi=t=>[...String(t)].reduce((a,x)=>(a*31+x.charCodeAt(0))%1000003,17);
const ICO={chiudi:'M6 6l12 12M18 6L6 18',penna:'M4 20l1-5L16.500 3.500a2 2 0 0 1 2.800 0l1.200 1.200a2 2 0 0 1 0 2.800L9 19l-5 1zM14 6l4 4',ok:'M5 12.5l4.5 4.5L19 7.5',va:'M5 12h14M13 6l6 6-6 6',chat:'M4 5h16v11H9l-5 4z',gira:'M4 9h14l-4-4M20 15H6l4 4',grande:'M14.5 4H20v5.500M20 4l-6.500 6.500M9.500 20H4v-5.500M4 20l6.500-6.500',mira:'M12 3a9 9 0 1 0 0 18a9 9 0 0 0 0-18M12 8a4 4 0 1 0 0 8a4 4 0 0 0 0-8M12 12h.01'};
const ico=(k,q=22,p=2.6)=>`<svg viewBox="0 0 24 24" width="${q}" height="${q}" fill="none" stroke="currentColor" stroke-width="${p}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${ICO[k]}"/></svg>`;
const VICINO=['Ci hai preso! E adesso guarda perché.','Preciso. Io non ci sarei arrivato.','Come hai fatto? Fammi vedere.'],LONTANO=['Avrei detto così anch’io.','Ci cascavo anch’io.','Aspetta. Guarda che cosa succede.'];

export function lezione({box,l,info,mondo:W,h,testo:parla,formula,nota,dopo,ritorno,segna=()=>({}),livello=0,esci}){
  const st={s:livello,scommessa:null,vicino:false,tutto:false,piana:false,tosta:false},calma=matchMedia('(prefers-reduced-motion:reduce)').matches;
  const seme=semeDi(info.id),uno=a=>a[seme%a.length],raw=(t,c='')=>{const e=h('div',{class:c});e.innerHTML=t;return e};
  const mat=(t,c='m')=>{const e=formula(t);e.className=c;return e};
  /* I conti stanno dentro i testi, una riga per ogni operazione: «#che cos'è|il conto|il risultato». Con #+ è un totale, con il solo testo è un salto («e così via»).
     Le righe vicine fanno una tabella sola: chi legge deve poter rifare ogni numero */
  const gruppi=t=>{const R=[];for(const r of String(t??'').split('\n').filter(Boolean)){if(r[0]==='#'&&R.at(-1)?.[0]==='#')R[R.length-1]+='\n'+r;else R.push(r)}return R};
  const conti=g=>{const R=g.split('\n').map(r=>{const[a,c='',v='']=r.slice(1).split('|'),tot=a[0]==='+';return[tot?a.slice(1):a,c,v,tot]}),conta=R.filter(r=>r[1]||r[2]);
    // con tante righe dal nome corto («tra 3 anni») nome, conto e risultato stanno su una riga sola
    return h('dl',{class:'conti'+(conta.length>3&&conta.every(r=>r[0].length<12)?' fitte'+(R.length>8?' lunga':''):'')},R.map(([nome,c,v,tot])=>h('div',{class:tot?'tot':c?'':v?'nudo':'salto'},nome&&h('dt',{},parla(nome)),(c||v)&&h('dd',{},h('span',{},c?parla(c):''),v&&h('b',{},(c?'= ':'')+v)))))};
  // una formula corta dentro una frase non si spezza a fine riga: «1 + r» e «r − g» vanno a capo intere
  const unita=t=>t.replace(/\\\(.*?\\\)|\([^()]{3,14}\)|[^\s()]+(?: [+−×÷] [^\s()]+)+/g,x=>x[0]==='\\'||x.length>18?x:x.replace(/ ([+−×÷]) /g,'\u00a0$1\u00a0'));
  const testo=t=>{t=String(t??'');return/(^|\n)#/.test(t)?gruppi(t).map(g=>g[0]==='#'?conti(g):h('span',{class:'frase'},parla(unita(g)))):parla(unita(t))};
  const aParole=t=>String(t??'').replace(/^#\+?([^|\n]*)(?:\|([^|\n]*))?(?:\|(.*))?$/gm,(_,a,c,v)=>[a,[c,v].filter(Boolean).join(' = ')].filter(Boolean).join(': '));
  // una formula che va a capo per poco si stringe fino a stare su una riga; se non basta resta grande e va a capo
  const adatta=c=>{stringi(c);document.fonts?.ready?.then(()=>c.isConnected&&stringi(c))},stringi=c=>{for(const k of c.querySelectorAll('.dm .katex-html,.tesi-f .katex-html,.ip-f .katex-html,.forme .katex-html,.fila .katex-html,.tessera .katex-html,.forma .katex-html,.stretti .katex-html,.conti .katex-html')){const e=k.closest('.katex').parentElement,v=k.closest('dd,li,.tessera,div,.calcolo');if(!v||!k.offsetParent)continue;let q=1;e.style.fontSize='';
    const B=()=>[...k.children].filter(b=>b.classList.contains('base')).map(b=>b.getBoundingClientRect()),rotta=()=>B().some((r,i,a)=>i&&r.left<a[i-1].right-5),fuori=()=>Math.max(0,...B().map(r=>r.right))>v.getBoundingClientRect().right-4;
    const largo=fuori();while(q>(innerWidth<385?.5:.68)&&(rotta()||fuori())){q-=.04;e.style.fontSize=q.toFixed(2)+'em'}if(rotta()&&!largo)e.style.fontSize=''}};
  const righe=t=>gruppi(t).map(testo);
  const tinta=(z,F)=>{const via=x=>String(x).replace(/\s|\\,/g,''),k=via(z);if(/\\[A-E]\{/.test(z))return'nuda';for(const f of F){const t=via([].concat(f).join(' '));for(const L of'ABCDE')if(t.includes(`\\${L}{${k}}`))return'c'+L}return'c0'};
  const legenda=(S,F)=>h('dl',{class:'lettere'},S.flatMap(([z,t])=>{const c=(z.replace(/\\[a-z]+/gi,'x').length>9?'largo ':'')+tinta(z,F);return[h('dt',{class:c},mat(z,'')),h('dd',{class:c},testo(t))]}));
  const esito=(c,...f)=>h('div',{class:'esito '+c},f.filter(Boolean).map(x=>h('p',{},x)));
  const pila=(...f)=>h('div',{class:'pila'},f.flat(6).filter(Boolean));
  /* la prima volta che la vedi la figura si disegna da sola: le colonne crescono, le linee si tracciano, il resto arriva un pezzo alla volta */
  const nasce=(f,dopo=0)=>{const P=[...f.querySelectorAll('[data-r]')].filter(e=>!e.parentElement.closest('[data-r]')),passo=Math.min(120,900/(P.length||1)),molla='cubic-bezier(.2,.9,.3,1.12)';
    P.forEach((e,i)=>{const muovi=(x,k,d,a='ease-out')=>x.animate(k,{duration:d,delay:dopo+i*passo,easing:a,fill:'backwards'}),R=e.matches('g')?[...e.children].filter(x=>x.matches('rect')):[],T=e.matches('g')?[...e.children].filter(x=>x.matches('path')&&!x.getAttribute('stroke-dasharray')):[],B=e.querySelectorAll(':scope>.fb-b>i');
      if(e.classList.contains('blocchi')){const giu=e.dataset.giu;e.style.transformBox='fill-box';e.style.transformOrigin=giu?'50% 0%':'50% 100%';muovi(e,{transform:['scaleY(0)','none']},480,molla)}
      else if(e.classList.contains('tira'))for(const x of e.querySelectorAll('path')){if(x.classList.contains('velina')){muovi(x,{opacity:[0,1]},700).effect.updateTiming({delay:dopo+i*passo+420});continue}const L=x.getTotalLength();x.style.strokeDasharray=L;muovi(x,{strokeDashoffset:[L,0]},900,'cubic-bezier(.5,0,.2,1)').finished.then(()=>x.style.strokeDasharray='',()=>{})}
      else if(R.length)for(const x of R){x.style.transformBox='fill-box';x.style.transformOrigin='50% 100%';muovi(x,{transform:['scaleY(0)','none']},460,molla)}
      else if(T.length&&T.length===e.children.length&&T.length<3)for(const x of T){const L=x.getTotalLength();x.style.strokeDasharray=L;muovi(x,{strokeDashoffset:[L,0]},900,'cubic-bezier(.5,0,.2,1)').finished.then(()=>x.style.strokeDasharray='',()=>{})}
      else if(B.length)for(const x of B)muovi(x,{clipPath:['inset(-3px 100% -3px 0)','inset(-3px -3px -3px 0)']},520,'cubic-bezier(.3,.7,.2,1)');
      else muovi(e,e.hasAttribute('transform')?{opacity:[0,1]}:{opacity:[0,1],transform:['translateY(9px)','none']},320,molla)});
    for(const x of f.querySelectorAll('svg text,svg circle,svg image'))if(!x.closest('[data-r]'))x.animate({opacity:[0,1]},{duration:300,delay:dopo+Math.min(700,P.length*passo),fill:'backwards'})};
  /* giusto: una manciata di stelle parte da quello che hai toccato */
  const STELLA='<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M12 2l3 6.600 7 .8-5.200 4.800 1.500 7L12 17.600 5.700 21.200l1.500-7L2 9.400l7-.8z" fill="currentColor" stroke="#191b21" stroke-width="2" stroke-linejoin="round"/></svg>';
  const stelle=el=>{if(calma||st.tutto||!el)return;const mezza=Math.min(150,el.offsetWidth/2),e=h('span',{class:'stelle','aria-hidden':'true'});if(getComputedStyle(el).position==='static')el.style.position='relative';
    e.innerHTML=Array.from({length:14},(_,i)=>{const lato=i%2?1:-1,x=lato*(mezza*.35+(i*37%60)/60*mezza*.8),y=-(26+(i*53%70));return`<i style="--x:${x.toFixed(0)}px;--y:${y}px;--g:${lato*(120+i*31%200)}deg;--q:${(.5+(i*29%50)/80).toFixed(2)};--t:${(i%5)*28}ms;color:${['#ffda48','#fff','#8fc5ff','#ffb4c8','#ffab8a'][i%5]}">${STELLA}</i>`}).join('');el.append(e);setTimeout(()=>e.remove(),1300)};
  const cielo=()=>raw(W.fondale()+(calma||st.tutto?'':aria(W)));
  const dice=(posa,t,alto=74)=>h('div',{class:'dice'},raw(rally(posa,W.costume,alto),'chi'),h('p',{},typeof t==='string'?testo(t):t));
  const figura=(f,c={})=>{const vec=Object.keys(f).length===1||!DIS[f.t]?VECCHIE[f.t]:null,e=h('div',{class:'fig f-'+f.t}),r=vec?vec(f):DIS[f.t](f,c,h),leg=vec?LEG[f.t]:f.leg?.map(([k,t])=>[k==='b'&&/^(barre|cascata)$/.test(f.t)?'#ddd6f5':K[k],riempi(t,c)]);
    if(f.tit)e.append(h('b',{class:'fig-t'},f.tit));if(typeof r==='string')e.append(raw(r));else{e.append(r);if(r.vai)e.vai=r.vai}
    if(leg)e.append(h('div',{class:'leg'},leg.map(([k,t])=>h('span',{},h('b',{style:'background:'+k}),t))));if(f.nota)e.append(h('p',{class:'sotto'},riempi(f.nota,c)));
    e.tipo=f.t;if(typeof r==='string')e.rifai=(k,poco)=>{const v=e.querySelector('svg'),d=h('div',{}),A=e.accese??[...v.querySelectorAll('.acceso')].map(x=>x.dataset.r);ALTO=k;ACCESI=poco?A:null;try{d.innerHTML=vec?vec(f):DIS[f.t](f,c,h)}finally{ALTO=1;ACCESI=null}v.replaceWith(d.firstElementChild);for(const x of e.querySelectorAll('svg [data-r]'))if(A.includes(x.dataset.r))x.classList.add('acceso');return e.querySelector('svg')};return e};
  /* I grafici sono elastici: larghi quanto il foglio, alti quanto serve. Le scritte restano della stessa misura, cambiano le colonne.
     Se nello schermo avanza posto la figura se lo prende; appena parte la spiegazione torna compatta */
  const ELASTICI=/^(colonne|linee|nuvola|flussi|campana|schema)$/,misure=F=>{const v=F.querySelector('svg');if(!v)return;v.style.maxHeight='';const tetto=parseFloat(getComputedStyle(v).maxHeight)||1e3;v.style.maxHeight='none';const largo=v.parentElement.clientWidth,b=v.viewBox.baseVal;F.naturale??=Math.min(430,largo)*b.height/b.width;return{tetto,pieno:F.naturale}};
  const alza=(F,px,poco)=>{const v=F.querySelector('svg');if(ELASTICI.test(F.tipo)&&F.rifai){const n=F.rifai(Math.max(F.tipo==='schema'?.28:.5,Math.min(1.5,px/F.naturale)),poco);n.style.maxHeight='none';return n}v.style.maxHeight=Math.min(px,F.naturale)+'px';return v};
  /* La figura di un gioco. Un grafico che ha poco posto in altezza si ridisegna più basso: resta largo quanto il foglio e le scritte non rimpiccioliscono.
     Si fanno i conti una volta sola, quando il foglio cambia larghezza: mentre muovi il cursore il grafico si disegna già della misura giusta */
  const tela=(comandi=()=>null)=>{const e=h('div',{});let k=1,ultima=null,largo=0;
    const fai=()=>{ALTO=k;try{e.replaceChildren(figura(...ultima))}finally{ALTO=1}const v=e.querySelector('svg');if(k<1&&v)v.style.maxHeight='none';return e.firstChild};
    const regola=()=>{k=1;const F=fai();if(!F.rifai||!ELASTICI.test(F.tipo))return;let{tetto,pieno}=misure(F);const v=F.querySelector('svg');v.style.maxHeight='';
      // appena aperto: se i comandi coprirebbero un pezzo del grafico e quello che si vede basta, prende solo quello
      const c=st.tutto?null:comandi(),b=e.closest('.banco');if(c&&b){const q=v.getBoundingClientRect(),su=c.getBoundingClientRect().top-12-(b.getBoundingClientRect().bottom-q.bottom)-q.top;if(su>=108)tetto=Math.min(tetto,su)}
      if(tetto<pieno-4){k=Math.max(.5,tetto/pieno);fai()}};
    new ResizeObserver(()=>{const w=e.clientWidth;if(w!==largo){largo=w;if(w&&ultima)regola()}}).observe(e);
    return{e,vuota(){ultima=null;e.replaceChildren()},disegna(f,c){ultima=[f,c];fai()}}};
  const allunga=c=>{if(st.tutto||!/guarda|nome/.test(c.className))return;const P=c.querySelector('.pagina'),F=P?.querySelector(':scope>.fig,:scope>.posto-fig .fig');if(!F)return;
    const libero=()=>{const u=[...P.children].findLast(x=>x.offsetHeight);return c.clientHeight-(u.getBoundingClientRect().bottom-c.getBoundingClientRect().top+c.scrollTop)-14};
    const prova=()=>{if(!c.isConnected)return;F.classList.remove('comoda');if(!F.rifai||F.querySelector('.quadro')){if(libero()>58)F.classList.add('comoda');if(libero()<0)F.classList.remove('comoda');return}
      const{tetto,pieno}=misure(F);F.basso=Math.min(tetto,pieno);alza(F,F.basso);const su=libero();if(su>14)alza(F,F.basso+su*.9)};
    prova();document.fonts?.ready?.then(()=>{if(F.isConnected&&libero()<-2)prova()})};

  /* la cornice: barra in alto, corpo che scorre, piede con il tasto */
  const passi=[...l.passi,...l.fondo],palle=l.diversa?[]:passi.map((p,i)=>h('i',{class:i>=l.passi.length?'f':''})),fatti=new Set();
  const penna=h('button',{type:'button',class:'lz-t','aria-label':'Scrivi un appunto',onclick:()=>foglietto()});penna.innerHTML=ico('penna',20,2.3);if(info.prova)penna.style.visibility='hidden';if(info.palestra)penna.hidden=true;
  const chiudi=h('button',{type:'button',class:'lz-t','aria-label':'Chiudi la lezione',onclick:esci});chiudi.innerHTML=ico('chiudi');
  /* Chiedi a Rally: la chat dell'app, che conosce la pagina che hai davanti e la tua risposta */
  const parole=o=>typeof o==='string'?[o]:typeof o==='number'?[String(o)]:Array.isArray(o)?o.flatMap(parole):o&&typeof o==='object'?Object.entries(o).flatMap(([k,v])=>/^(k|t|m|id|att|calc|ok|fig|tempi|ob|obc|stato|mostra|cade|min|max|step|da|u|vicino|scena|cartello|stanza|chi)$/.test(k)?[]:parole(v)):[];
  let davanti=null,ultima=null; // la pagina aperta, e l'ultima risposta data
  const NOMI={patto:'La trattativa',esercizio:'L’esercizio',palestra:'La palestra',caso:'Il caso',stima:'Indovina',disegno:'La spiegazione',mani:'L’esercizio',domanda:'La domanda',formula:'La parola e la formula',perche:'Perché è vero',quandono:'Quando non vale',spiega:'Spiegalo tu',ipotesi:'Le ipotesi',dimostra:'La dimostrazione',svolto:'Il compito svolto',tocca:'Il compito',limiti:'Dove si rompe',orale:'L’orale',appello:'L’appello'};
  const chiediRally=()=>{const p=davanti;if(!info.chiedi)return;const fatta=ultima&&ultima.p===p?ultima:null,domanda=p?.opz&&p.q,nome=domanda?p.q:p?.titolo||p?.meta||p?.nome||p?.q||info.titolo;
    const senza=p?.k!=='orale'&&!p?.risolto&&!fatta?.giusta&&!fatti.has(p)&&(domanda||p?.perRally||p?.k==='mani'||p?.k==='stima'),S=l.passi.find(x=>x.k==='stima'),D=l.passi.find(x=>x.k==='disegno');
    info.chiedi({passo:(p?.k??'q')+semeDi(nome),nome:`${NOMI[p?.k]??'Una domanda in più'}: ${nome}`,
      testo:[p?.perRally?p.perRally():domanda?`Domanda: ${p.q}\nRisposte: ${p.opz.map((o,i)=>'ABC'[i]+') '+o[0]).join('; ')}\nQuella giusta: ${p.opz.find(o=>o[1])[0]}. Perché: ${p.giusto}\nPerché le altre no: ${p.opz.filter(o=>!o[1]).map(o=>`${o[0]}: ${o[2]}`).join(' ')}`:p?.k==='disegno'&&p.passi?[...p.passi.map(([t,x,c],i)=>`${i+1}. ${t}: ${x}${c?` Conto: ${c}`:''}`),'Quindi: '+p.quindi,p.errore&&'L’errore più comune: '+p.errore,p.trucco&&'Per ricordarlo: '+p.trucco,p.facile&&'Un altro esempio: '+p.facile].filter(Boolean).join('\n'):parole(p).join('\n').replace(/\\[A-E]\{/g,'{'),
        p!==D&&D?.quindi&&'La regola di questa lezione: '+D.quindi,
        p?.passi&&domanda&&'I passaggi della soluzione:\n'+p.passi.map(([t,x],i)=>`${i+1}. ${t}: ${x}`).join('\n'),
        S&&p!==S&&st.scommessa&&`All’inizio la lezione ha chiesto: ${S.x??''} ${S.q} Lo studente ha detto ${st.scommessa}, la risposta è ${st.giusta}.`,
        fatta&&`Lo studente ha risposto «${fatta.detto}», ${fatta.giusta?'ed è giusto':'ma non è giusto'}.`,senza&&'ATTENZIONE: lo studente non è ancora arrivato alla soluzione. Non dirgliela: aiutalo a ragionare, un indizio alla volta.'].filter(Boolean).map(aParole).join('\n\n'),
      prima:p?.saluto?p.saluto:fatta?fatta.giusta?`Hai risposto «${fatta.detto}», ed è giusto. Che cosa vuoi capire meglio?`:`Hai risposto «${fatta.detto}», ma non è quella. Vuoi che ci ragioniamo insieme? Dimmi come ci sei arrivato.`:senza?`Stai lavorando su «${nome}». Ti aiuto a ragionarci, senza dirti subito la soluzione. Da dove partiamo?`:`Stai guardando «${nome}». Che cosa non ti torna? Posso spiegartelo più piano, rifare il conto con altri numeri o farti una domanda.`})};
  const rallyRisponde=()=>info.chiedi&&['Chiedi a Rally',chiediRally];
  const chiedi=info.chiedi&&!info.prova&&h('button',{type:'button',class:'lz-t lz-q','aria-label':'Chiedi a Rally',onclick:chiediRally},raw(ico('chat',20,2.4)),h('span',{},'Chiedi'));
  const nomePasso=h('b',{class:'lz-n',role:'status'}),rileggiT=l.uni&&!info.prova&&!info.leggi&&h('button',{type:'button',class:'lz-i','aria-label':'Rileggi una pagina già fatta',hidden:true,onclick:()=>rileggi()}),barra=h('header',{class:'lz-b'},chiudi,h('div',{class:'lz-m'+(l.diversa?' sola':'')},h('div',{class:'lz-p','aria-hidden':'true'},palle),nomePasso,rileggiT),penna,chiedi);
  // ogni schermata dice a che punto sei e che cosa ti chiede: sempre gli stessi verbi. Gli ultimi sei sono del livello università
  const VERBI={stima:'Indovina',disegno:'Capisci',mani:'Prova tu',domanda:'Rispondi',formula:'Ricorda',perche:'Perché è vero',quandono:'Quando non vale',spiega:'Spiegalo tu',ipotesi:'Supponi',dimostra:'Dimostra',svolto:'Guarda',tocca:'Svolgi',limiti:'Critica',orale:'Esponi'};
  const chiama=(classe,p)=>{const v=l.passi.indexOf(p?.passo??p),i=v<0?l.passi.findIndex(x=>x.k===p?.k):v,g=l.fondo.indexOf(p);tutta.classList.toggle('giu',g>=0);if(l.diversa)return;nomePasso.textContent=info.prova?(passi.includes(p)?`Domanda ${passi.indexOf(p)+1} di ${l.passi.length}`:''):i>=0?`${i+1} di ${l.passi.length} · ${VERBI[p.k]}`:g>=0?`${g+1} di ${l.fondo.length} · ${VERBI[p.k]}`:({fondo:'Domanda difficile',usa:'Una più corta',fine:l.uni&&!info.prova?'Rileggi':''})[classe]??''};
  let corpo=h('div',{class:'lz-c'});const piede=h('footer',{class:'lz-f'}),velo=h('div',{class:'velo','aria-hidden':'true'},Array.from({length:8},()=>h('i',{})));
  /* se sotto il bordo c'è altro da leggere si vede: una sfumatura e una freccia, che spariscono in fondo */
  const sotto=h('button',{type:'button',class:'ancora',tabindex:'-1','aria-hidden':'true',hidden:true,onclick:()=>corpo.scrollBy({top:corpo.clientHeight*.7,behavior:calma?'auto':'smooth'})});sotto.innerHTML=ico('va',20,3);
  const altro=()=>!st.tutto&&(corpo.classList.contains('scorre')||!corpo.querySelector('.molla,.comandi'))&&corpo.scrollHeight-corpo.clientHeight-corpo.scrollTop>=34;let fermo;
  // il segnale aspetta che la pagina sia ferma: mentre scorre da sola non deve lampeggiare
  const guarda=()=>{clearTimeout(fermo);if(!altro())sotto.hidden=true;else if(sotto.hidden)fermo=setTimeout(()=>{sotto.hidden=!altro()},260)},occhio=new ResizeObserver(guarda);
  const tutta=h('div',{class:'lz',style:Object.entries(W.css).map(([k,v])=>`${k}:${v}`).join(';'),'data-mondo':W.id,'data-targa':W.targa??''},barra,corpo,sotto,piede,velo);if(W.notte)tutta.classList.add('notte');new ResizeObserver(()=>tutta.style.setProperty('--mezzo',tutta.clientWidth/2+'px')).observe(tutta);if(info.apertura){tutta.classList.add('apertura');barra.inert=true}
  const adesso=x=>{const p=x.passo??x;palle.forEach((b,i)=>{b.classList.toggle('ora',passi[i]===p);b.classList.toggle('si',fatti.has(passi[i])&&passi[i]!==p)});if(rileggiT)barra.classList.toggle('rileggibile',!(rileggiT.hidden=!giaFatte().length))};
  const giaFatte=()=>l.passi.filter(p=>fatti.has(p)&&p!==(davanti?.passo??davanti));
  const accendi=p=>{const q=passi.find(x=>x===p)??passi.find(x=>x.k===p.k);if(q)fatti.add(q)};
  // la lezione vale dal momento in cui arrivi al nome: chi poi scende a fondo ed esce a metà non la perde
  let registrata;const registra=fondo=>registrata=segna({s:st.s,fondo,detto:st.scommessa})??registrata??{},esiti=[];
  // mentre la pagina cambia non si tocca niente: un doppio tocco non deve saltare una schermata
  let altraDomanda=null; // le domande in più (difficile, corta) non hanno un posto tra i passi
  let cambio=false;const passa=f=>{if(calma||!corpo.firstChild)return f();if(cambio)return;cambio=true;corpo.inert=piede.inert=true;velo.className='velo '+W.passa;setTimeout(()=>{cambio=piede.inert=false;f()},250);setTimeout(()=>velo.className='velo',640)};
  const quieti=a=>{a=(a??[]).filter(Boolean);return a.length?h('div',{class:'quieti'},a.map(([t,f])=>h('button',{type:'button',onclick:f},t))):null};
  // le barre del telefono, sopra e sotto la pagina, prendono il colore di quello che hanno accanto
  const tinge=(...E)=>{for(const e of E){const k=e&&getComputedStyle(e).backgroundColor;if(k&&k!=='transparent'&&!/, 0\)$/.test(k))return k}},barre=()=>info.tinta&&!st.tutto&&requestAnimationFrame(()=>tutta.isConnected&&info.tinta(tinge(barra,corpo.querySelector('.apre'),corpo,tutta),tinge(piede.childNodes.length?piede:null,corpo,tutta)));
  const metti=(c,...f)=>{piede.className='lz-f '+c;piede.replaceChildren(...f.filter(Boolean));barre()};
  const cta=(t,f,{stile='',altre,fermo=false}={})=>{if(st.tutto)return{};const b=h('button',{type:'button',class:'cta '+stile,onclick:f},t);b.disabled=fermo;metti('',b,quieti(altre));return b};
  const foglio=(tipo,titolo,righe,t,f,altre)=>{righe=righe.filter(Boolean);if(st.tutto){corpo.append(esito(tipo,...righe));return}
    metti(tipo,h('div',{role:'status'},h('h2',{},titolo),righe.map(x=>h('p',{},x))),h('button',{type:'button',class:'cta bianca',onclick:f},t),quieti(altre));piede.querySelector('.cta').focus({preventScroll:true})};
  let primo=true;const schermo=(classe,p,nodi,giu)=>{const c=h('div',{class:'lz-c '+classe,tabindex:'-1'},nodi.flat(5).filter(Boolean));
    if(st.tutto){box.querySelector('.lungo').append(c);corpo=c;giu?.();adatta(c);return}
    passa(()=>{corpo.replaceWith(c);corpo=c;tutta.dataset.passo=classe.split(' ')[0];tutta.classList.toggle('sola',!!l.diversa);tutta.classList.toggle('conscena',/spiega/.test(classe));chiama(classe,p);davanti=p??altraDomanda;altraDomanda=null;occhio.disconnect();for(const x of[c,...c.children])occhio.observe(x);c.addEventListener('scroll',guarda,{passive:true});metti('');if(p)adesso(p);const cima=c.querySelector(':scope>.apre'),alto=()=>{tutta.classList.toggle('scorso',!!cima&&c.scrollTop>cima.offsetHeight-90);tutta.classList.toggle('mosso',!!cima&&c.scrollTop>5)};c.addEventListener('scroll',alto,{passive:true});alto();c.scrollTop=0;giu?.();adatta(c);cresce(c);allunga(c);c.focus({preventScroll:true});if(!calma)for(const f of c.querySelectorAll('.fig'))nasce(f,primo?120:330);primo=false})};
  const foglietto=()=>{const prima=[...piede.childNodes],cl=piede.className;metti('nota',h('h2',{},'Il tuo appunto'),nota,h('button',{type:'button',class:'cta bianca',onclick:()=>{piede.className=cl;piede.replaceChildren(...prima)}},'Chiudi'))};

  /* l'ordine dei passi. La lezione si regola qui: st.s sale quando va liscia, scende quando serve una mano */
  let coda=[...l.passi];
  const oltre=()=>{if(cambio)return;const p=coda.shift();if(!p)return fine(false);const dov=l.uni?l.passi.indexOf(p):0;if(dov>0)info.tieni?.({p:dov,d:st.scommessa,g:st.giusta,v:st.vicino,s:st.s});
    if(p.k==='domanda'&&!p.gia){
      if(st.s>=2&&l.tosta&&!st.tosta){coda.unshift({...p,gia:1});return FA.tosta(l.tosta,'Finora tutto giusto. Provo a darti quella difficile: se la fai, salti l’altra.',1)}
      if(st.s<0&&l.piana&&!st.piana){coda.unshift({...p,gia:1});return FA.piana(l.piana,'Prima una più corta. Poi quella vera.')}}
    FA[p.k](p.gia?l.passi.find(x=>x.k===p.k):p)};

  const soluzione=(p,nome='I passaggi')=>p.passi?.length?h('section',{class:'svolto'},h('h2',{},nome),h('ol',{class:'passetti'},p.passi.map(([t,x])=>h('li',{},t&&h('b',{},testo(t)),righe(x).map(z=>h('p',{},z)))))):null;
  const mostraPassi=(S,dove)=>{if(!S)return;dove.append(S);adatta(S);requestAnimationFrame(()=>S.closest('.lz-c')?.scrollBy({top:S.getBoundingClientRect().top-barra.getBoundingClientRect().bottom-64,behavior:calma?'auto':'smooth'}))};
  const quesito=(p,finita)=>{const giusta=p.opz.findIndex(o=>o[1]);let scelta=-1,sbagli=0;
    const T=p.opz.map((o,j)=>h('button',{type:'button',class:'opz',onclick:()=>{scelta=j;T.forEach((b,z)=>b.setAttribute('aria-pressed',String(z===j)));attivo()}},h('i',{},'ABC'[j]),h('span',{},testo(o[0]))));
    // chi ha la calcolatrice nel piede (p.piede) mette il bottone accanto a lei
    const attivo=()=>{if(!p.piede||st.tutto)return cta('Controlla',controlla,{fermo:scelta<0});const b=h('button',{type:'button',class:'cta',onclick:controlla},'Controlla');b.disabled=scelta<0;p.piede(b)};
    /* la soluzione, un passaggio alla volta: arriva dopo ogni risposta, o quando la chiedi. Il foglio sotto dice solo com'è andata */
    const chiusa=titolo=>{T.forEach((b,z)=>{b.disabled=true;b.removeAttribute('aria-pressed');b.classList.toggle('si',z===giusta)});
      foglio('si',titolo,righe(p.giusto),...((a)=>[a[0],a[1],[...(a[2]??[]),rallyRisponde()]])(finita(sbagli)));mostraPassi(soluzione(p),T[0].closest('.pagina,.chiedi'))};
    const controlla=()=>{ultima={p:davanti,detto:p.opz[scelta][0],giusta:scelta===giusta};if(scelta===giusta){chiusa(sbagli?'Adesso sì.':'Giusto.');stelle(T[giusta])}
      else{const b=T[scelta],perche=p.opz[scelta][2];b.disabled=true;b.classList.add('no');b.setAttribute('aria-pressed','false');sbagli++;foglio('no','Non ancora.',[...righe(perche),p.opz.length-sbagli===1?'Ne resta una sola.':p.indizio&&[h('b',{},'Un indizio. '),...testo(p.indizio)]],'Riprova',()=>{scelta=-1;attivo()},[p.passi&&['Fammi vedere i passaggi',()=>{sbagli++;ultima.giusta=true;chiusa('Ecco come si fa.')}],rallyRisponde()])}};
    if(st.tutto)T.forEach((b,z)=>{b.disabled=true;if(z===giusta)b.classList.add('si')});
    const nodi=[p.x&&h('p',{},testo(p.x)),p.fig&&figura(p.fig),h('h1',{class:'dom'},testo(p.q)),h('div',{class:'scelte'},T)];
    if(st.tutto)nodi.push(soluzione(p),esito('si',testo(p.giusto)),...p.opz.filter(o=>!o[1]).map(o=>esito('no',[h('b',{},'«',testo(o[0]),'» '),...testo(o[2])])),p.indizio&&esito('',[h('b',{},'L’indizio. '),...testo(p.indizio)]));
    return{nodi,attivo}};

  const cursore=(p,poi)=>{const d=p.step<1?(String(p.step).split('.')[1]??'').length:0,dico=v=>num(v,0,d)+(p.unita==='%'?'':'\u00a0')+p.unita,out=h('output',{},'?');let b={};
    const r=h('input',{type:'range',min:p.min,max:p.max,step:p.step,'aria-label':'La tua risposta',oninput:()=>muovi()});r.value=p.min;
    const muovi=()=>{out.textContent=dico(+r.value);r.style.setProperty('--q',(r.value-p.min)/(p.max-p.min)*100+'%');b.disabled=false},va=s=>{r.value=+r.value+s*p.step;muovi()};
    if(st.tutto){r.value=p.giusto;muovi();out.textContent=num(p.giusto,0,2)+(p.unita==='%'?'':'\u00a0')+p.unita;r.disabled=true}
    const nodi=h('div',{class:'stima'},h('small',{},'La tua risposta, a occhio'),out,h('div',{},h('button',{type:'button','aria-label':'Meno',onclick:()=>va(-1)},'−'),corsa(r),h('button',{type:'button','aria-label':'Più',onclick:()=>va(1)},'+')),h('p',{},h('span',{},num(p.min)),h('span',{},num(p.max))));
    return{nodi,attivo:altre=>{b=cta('Conferma',()=>{const v=+r.value,ok=Math.abs(v-p.giusto)<=p.vicino+1e-9;r.disabled=true;nodi.querySelectorAll('button').forEach(x=>x.disabled=true);poi(ok,dico(v),num(v,0,d))},{fermo:true,altre})}}};

  /* chi gioca non deve cercare: quando arriva un pezzo nuovo la vista lo porta dentro, senza nascondere quello da cui si parte.
     da: dal più grande al più piccolo, vince il primo che ci sta */
  const segui=(el,...da)=>{if(st.tutto||!el)return;requestAnimationFrame(()=>{const c=el.closest('.lz-c');if(!c)return;const serve=el.getBoundingClientRect().bottom+14-c.getBoundingClientRect().bottom,cima=barra.getBoundingClientRect().bottom+10;
    let giu=Math.min(serve,[...da,el].map(x=>x.getBoundingClientRect().top-cima).find((y,i,a)=>y>=serve||i===a.length-1));
    // il fumetto di Rally non resta mai tagliato a metà sotto la barra: o si vede intero, o la figura sale al suo posto
    const f=c.querySelector('.spiega-t .dice>h1')?.getBoundingClientRect(),fig=c.querySelector('.posto-fig'),pg=fig?.closest('.pagina');
    if(f&&pg){const g=Math.max(0,giu),su=pg.getBoundingClientRect().top;if(f.top-g<cima-8&&f.bottom-g>cima-10)giu=su-cima+6;pg.style.minHeight=Math.ceil(Math.max(0,giu)+c.getBoundingClientRect().bottom-su)+'px'}
    if(giu>2)c.scrollBy({top:giu,behavior:calma?'auto':'smooth'})})};
  /* Il disegno della spiegazione non sparisce mai: si aggancia sotto la barra e prende il posto che il passo gli lascia, senza rimpicciolire le scritte.
     Una figura fatta di righe tiene la testata e le righe di cui si parla, a grandezza piena: le altre rientrano da sole quando c'è posto.
     Un grafico si ridisegna più basso. Se non basta si ripiega in una striscia. Un tocco riapre la figura intera, un altro la rimette com'era.
     I conti usano le posizioni nella pagina, non quelle sullo schermo: le entrate animate non li spostano */
  const teca=(posto,fig,pag)=>{
    const STRISCIA=46,CODA=34,SOPRA=8,SOTTO=12,scritta=h('span',{}),tasto=h('button',{type:'button',class:'riapri',hidden:true,onclick:()=>{aperta=!aperta;if(!aperta)return io.sta(ultimo,true);if(fig.basso)alza(fig,fig.basso);misura();anima(F+CODA)}},scritta,raw(ico('grande',16,3),'')),vetro=h('div',{class:'teca'},fig),banda=h('div',{class:'banda'},vetro,tasto);
    let F=0,K=0,S=0,m=0,ora=-1,aperta=false,bassa=false,mia=false,giro=0,ultimo=null,pezzi=null,chiave='',alto=0;posto.classList.add('viva');posto.replaceChildren(banda);
    const px=(e,k)=>parseFloat(getComputedStyle(e)[k])||0,P=x=>{let y=0;for(;x&&x!==pag;x=x.offsetParent)y+=x.offsetTop;return y},aggancio=()=>barra.getBoundingClientRect().bottom+SOPRA,scorso=()=>aggancio()-K-pag.getBoundingClientRect().top;
    /* i pezzi che possono rientrare, dal primo che serve all'ultimo: le righe accese, il titolo, la legenda, le righe più vicine, le note */
    const righe=()=>[...fig.querySelectorAll('[data-r]')].filter(e=>!e.closest('svg')&&!e.parentElement.closest('[data-r]')),scala=()=>{const R=righe(),A=R.map((e,i)=>e.classList.contains('acceso')?i:-1).filter(i=>i>=0),una=(q)=>[...fig.querySelectorAll(q)];
      const lontano=i=>Math.min(...A.map(a=>Math.abs(a-i)+(i>a?.1:0)));
      return{servono:A.map(i=>R[i]),altri:[...una(':scope>.fig-t'),...una(':scope>.leg'),...(A.length?R.map((e,i)=>i).filter(i=>!A.includes(i)).sort((x,y)=>lontano(x)-lontano(y)).map(i=>R[i]):[]),...una('footer'),...una(':scope>.sotto')],R}};
    // una scritta tra le righe («Chi vuole vendere») resta solo se sotto le resta una riga
    const intertitoli=R=>{const q=R[0]?.parentElement;if(!q||q.tagName==='TBODY')return;let viva=false;for(const e of[...q.children].reverse()){if(R.includes(e))viva||=!e.classList.contains('fuori');else{e.classList.toggle('fuori',!viva);viva=false}}};
    /* fa stare la figura in «posto» pixel togliendo i pezzi che servono meno, e dice quanto è alta adesso. Ogni pezzo si pesa una volta sola a ogni passo: mentre la figura si muove restano somme, non misure */
    const pesa=()=>{const{servono,altri,R}=pezzi=scala();for(const e of fig.querySelectorAll('.fuori'))e.classList.remove('fuori');const V=pezzi.via=R.length&&servono.length?altri:altri.filter(e=>!R.includes(e));V.forEach(e=>e.classList.add('fuori'));intertitoli(R);let h=pezzi.minima=fig.offsetHeight;pezzi.peso=V.map(e=>{e.classList.remove('fuori');intertitoli(R);const q=fig.offsetHeight,d=q-h;h=q;return d});pezzi.scelta='';pezzi.alta=h};
    const componi=posto=>{if(posto>=F-6){const T=fig.querySelectorAll('.fuori');if(T.length){mia=true;T.forEach(e=>e.classList.remove('fuori'));pezzi=null}return F-5}if(!pezzi)pesa();let h=pezzi.minima;const T=pezzi.peso.map(d=>h+d<=posto+1&&(h+=d,true)),scelta=T.map(Number).join('');if(scelta!==pezzi.scelta&&(pezzi.scelta||T.includes(false))){mia=true;pezzi.via.forEach((e,i)=>e.classList.toggle('fuori',!T[i]));intertitoli(pezzi.R);pezzi.alta=fig.offsetHeight}pezzi.scelta=scelta;return pezzi.alta};
    const disegna=()=>{if(!F)return;const a=Math.max(m,Math.min(F,F-scorso()));if(Math.abs(a-ora)<.3)return;ora=a;const striscia=a<=STRISCIA+1&&S===STRISCIA&&!aperta;
      const k0=String(Math.round(a/3));if(k0!==chiave){chiave=k0;alto=componi(a-5)}
      const k=Math.min(1,(a-5)/alto),libero=(1-k)*fig.offsetWidth;
      vetro.style.height=a+'px';fig.style.transform=k>.995?'':`translateX(${(libero/2).toFixed(1)}px) scale(${k.toFixed(4)})`;fig.style.opacity=S===STRISCIA&&!aperta?Math.max(0,Math.min(1,(a-STRISCIA-16)/40)):1;
      tasto.hidden=!aperta&&S>=F-3&&!bassa;tasto.classList.toggle('su',aperta);tasto.classList.toggle('striscia',striscia);tasto.setAttribute('aria-expanded',String(aperta));tasto.setAttribute('aria-label',aperta?'Rimpicciolisci la figura':'Vedi la figura intera');scritta.textContent=aperta?'Rimpicciolisci':striscia?'Rivedi la figura':''};
    const anima=v=>{cancelAnimationFrame(giro);if(calma){m=v;return disegna()}const da=m,t0=performance.now(),su=t=>{const x=Math.min(1,Math.max(0,t-t0)/300);m=da+(v-da)*(1-(1-x)**3);disegna();if(x<1)giro=requestAnimationFrame(su)};giro=requestAnimationFrame(su)};
    // F è l'altezza della figura intera. Dice se è cambiata
    const misura=()=>{if(!fig.offsetHeight)return false;const T=[...fig.querySelectorAll('.fuori')];T.forEach(e=>e.classList.remove('fuori'));const f=fig.offsetHeight+5;T.forEach(e=>e.classList.add('fuori'));if(Math.abs(f-F)<1)return false;
      const intera=S>=F-3,su=px(banda,'paddingTop');F=f;K=px(pag,'paddingTop')+px(posto,'marginTop')+su;posto.style.height=F+su+'px';posto.style.top=aggancio()-su-corpo.getBoundingClientRect().top+'px';if(intera)S=m=F;ora=-1;chiave='';disegna();return true};
    /* un grafico cambia altezza e si vede che si abbassa, non salta */
    const porta=px=>{const v=fig.querySelector('svg'),h1=v?.getBoundingClientRect().height,prima=F;if(!h1)return;const n=alza(fig,px,!!fig.basso&&px<fig.basso-12),h0=n.getBoundingClientRect().height;bassa=!!fig.basso&&px<fig.basso-12;pezzi=null;misura();if(prima>F+2){m=Math.max(m,Math.min(prima,m+prima-F));ora=-1;disegna()}
      if(!calma&&n!==v){n.style.transformOrigin='50% 0';n.animate({transform:[`scaleY(${(h1/h0).toFixed(3)})`,'none']},{duration:300,easing:'ease-out'})}};
    const io={strizza(){const v=fig.querySelector('svg');if(fig.basso&&v?.getBoundingClientRect().height>=fig.basso+4)porta(fig.basso)},
      // la figura torna intera, sotto la barra: serve quando sta per muoversi
      apri(){aperta=false;S=F;const g=scorso();if(g<0||g>F)corpo.scrollBy({top:-Math.min(0,g)||0,behavior:'smooth'});anima(F)},
      monta(){misura();S=m=F;corpo.addEventListener('scroll',disegna,{passive:true});new ResizeObserver(()=>{if(mia)return mia=false;if(misura()&&ultimo&&!aperta){pezzi=null;io.sta(ultimo,true)}}).observe(fig)},
      // il passo che arriva si porta subito sotto il disegno, con quelli prima se c'è posto. Se si vede già tutto non si muove niente
      sta(el,fermo){ultimo=el;aperta=mia=false;pezzi=null;chiave='';requestAnimationFrame(()=>{if(!corpo.contains(posto)||!F)return;
        const C=corpo.getBoundingClientRect().bottom,su=aggancio(),blocchi=[...pag.querySelectorAll(':scope>.passetti>li,:scope>.quindi,:scope>.scheda')],fondo=P(blocchi.at(-1))+blocchi.at(-1).offsetHeight,A=C-su-SOTTO-14,resto=A-(fondo-P(el));
        // un grafico si ridisegna alto quanto può
        if(fig.rifai&&fig.basso&&ELASTICI.test(fig.tipo)&&!fig.vai){const v=fig.querySelector('svg').getBoundingClientRect().height/(fig.getBoundingClientRect().width/fig.offsetWidth||1),fuori=F-5-v,basso=Math.min(fig.tipo==='schema'?62:98,fig.basso),vuole=Math.round(Math.max(basso,Math.min(fig.basso,resto-5-fuori)));if(Math.abs(vuole-v)>5||fig.tipo==='schema'&&bassa)porta(vuole)}
        const g=scorso(),prima=ora;let c=F-5;if(resto<F){c=componi(resto-5);chiave=''}
        S=resto>=F?F:c<=resto-5+1?c+5:resto-5>=c*(fig.vai?.45:.8)?resto:Math.min(F,STRISCIA);if(S===STRISCIA)componi(1e4);if(S===F&&g<=0&&su-K-g+fondo+14<=C)return anima(F);
        const primo=blocchi.slice(0,blocchi.indexOf(el)+1).find(x=>fondo-P(x)<=A-S)??el,meta=Math.max(0,P(primo)-K-S-SOTTO);
        pag.style.minHeight=Math.ceil(C-su+K+meta)+'px';if(!fermo&&Math.abs(meta-g)>2)corpo.scrollBy({top:meta-g,behavior:calma?'auto':'smooth'});ora=-1;chiave='';disegna();anima(S)})}};return io};
  /* i comandi restano attaccati in basso, dove arriva il pollice. Al primo tocco la figura si porta tutta sopra di loro */
  const mira=t=>{const e=h('p',{class:'ob'},raw(ico('mira',20,2.6)),h('span',{},t));return e};
  const MANO='<svg viewBox="0 0 24 24" width="34" height="34" fill="#fff" stroke="#191b21" stroke-width="1.700" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 13.500V4a2 2 0 0 0-4 0v11.200l-1.300-1.300a2 2 0 0 0-2.800 2.800l3.700 3.700A8.500 8.500 0 0 0 11.500 22.500H14a8 8 0 0 0 8-8V11a2 2 0 0 0-4 0 2 2 0 0 0-4-1 2 2 0 0 0-4-.800z"/></svg>';
  // la mano fa vedere il gesto finché non lo fai tu
  const corsa=r=>{if(st.tutto||calma)return r;const f=(r.value-r.min)/(r.max-r.min),m=h('i',{class:'mano'+(f>.6?' indietro':''),'aria-hidden':'true',style:`left:calc(${(f*100).toFixed(1)}% - ${(f*44-12).toFixed(1)}px)`});m.innerHTML=MANO;const via=()=>m.remove();for(const e of['pointerdown','input','keydown'])r.addEventListener(e,via,{once:true});return h('span',{class:'corsa'},r,m)};
  // i numeri che cambiano stanno sopra il comando, vicino al dito: non finiscono mai nascosti
  const plancia=(banco,pezzi,ob)=>{const meta=ob&&mira(`Obiettivo: ${ob}`),c=h('div',{class:'comandi'},meta,banco.querySelector(':scope>.valori'),pezzi);let toccata=false;
    const inquadra=()=>{if(!c.isConnected)return;const b=banco.getBoundingClientRect(),giu=Math.min(b.bottom+12-c.getBoundingClientRect().top,b.top-barra.getBoundingClientRect().bottom-10);if(giu>2)c.closest('.lz-c').scrollBy({top:giu,behavior:calma?'auto':'smooth'})};
    // il foglio con la risposta toglie spazio: la figura si rimette a posto
    const prima=()=>{if(toccata||st.tutto)return;toccata=true;inquadra();new ResizeObserver(inquadra).observe(c.closest('.lz-c'))};
    for(const e of['pointerdown','focusin','input'])c.addEventListener(e,prima);
    // arrivato: i comandi si fermano lì, si vede che cosa hai trovato, e poi la spiegazione
    const preso=fatto=>{c.classList.add('preso');stelle(c);for(const x of c.querySelectorAll('input,button'))x.disabled=true;if(meta)meta.replaceChildren(raw(ico('ok',20,3.6)),h('span',{},`Fatto: ${ob}`));calma?fatto(0):setTimeout(()=>fatto(0),750)};
    const segna=t=>meta&&meta.lastChild.replaceChildren(t);return{nodi:[banco,c],preso,segna}};
  /* le cose da fare con le mani: ognuna chiama fatto(errori) quando l'obiettivo è raggiunto */
  const MANI={
    // un dito veloce salta dei valori: qui si passa comunque da tutti, e se lungo la strada c'è quello giusto ci si ferma lì
    leva(p,fatto){const L=p.leva;if(L.m)return vecchiaLeva(p,fatto);
      const CO=L.comandi??[L],id=k=>k.id??'x',S={},fig=tela(()=>pl.nodi[1]),val=h('dl',{class:'valori'}),scrivi=[],imposta=(k,v)=>{S[id(k)]=v;scrivi.forEach(f=>f())};
      const pezzi=CO.map(k=>{S[id(k)]=k.da;
        if(k.opz){const g=h('div',{class:'segmenti',role:'group','aria-label':k.nome},k.opz.map(([t,v])=>h('button',{type:'button',onclick:()=>{imposta(k,v);muovi(true)}},t)));scrivi.push(()=>k.opz.forEach((o,j)=>g.children[j].setAttribute('aria-pressed',String(o[1]===S[id(k)]))));return h('div',{class:'leva seg'},h('p',{},h('span',{},k.nome)),g)}
        const out=h('output',{}),r=h('input',{type:'range',min:k.min,max:k.max,step:k.step??1,'aria-label':k.nome,oninput:()=>{const v=+r.value,p0=k.step??1,da=S[id(k)],verso=Math.sign(v-da);if(!preso&&verso)for(let n=1,q;(q=+(da+verso*p0*n).toFixed(6),(v-q)*verso>1e-9);n++){S[id(k)]=q;if(calcola(L.ok,contesto(L.calc,S))){r.value=q;imposta(k,q);return muovi(true)}}imposta(k,v);muovi(true)}});r.value=k.da;
        scrivi.push(()=>{r.value=S[id(k)];r.style.setProperty('--q',(S[id(k)]-k.min)/(k.max-k.min)*100+'%');out.textContent=fmt(S[id(k)],k.u);r.setAttribute('aria-valuetext',out.textContent)});return h('div',{class:'leva'},h('p',{},h('span',{},k.nome),out),corsa(r))}),pl=plancia(h('div',{class:'banco'},fig.e,val),pezzi,p.ob);let preso=false;
      const muovi=vero=>{const c=contesto(L.calc,S);fig.disegna(L.fig,c);val.replaceChildren(...(L.val??[]).map(([a,e,f])=>h('div',{},h('dt',{},a),h('dd',{},fmt(calcola(e,c),f)))));if(vero&&!preso&&calcola(L.ok,c)){preso=true;pl.preso(fatto)}};
      if(st.tutto&&L.a!=null)for(const k of CO)S[id(k)]=typeof L.a==='object'?L.a[id(k)]:L.a;
      scrivi.forEach(f=>f());muovi(false);return pl.nodi},
    secchi(p,fatto){let fatte=0,err=0;const lista=h('ul',{class:'scene'},p.scene.map(([t,g,perche])=>{const frase=h('p',{hidden:!st.tutto},testo(perche)),riga=h('li',{});
        const due=p.secchi.map((n,j)=>h('button',{type:'button',onclick:e=>{if(j===g){due.forEach(b=>b.disabled=true);e.currentTarget.classList.add('si');frase.hidden=false;riga.dataset.ok='1';if(++fatte===p.scene.length){fatto(err);segui(riga)}else segui([...lista.children].find(x=>!x.dataset.ok),riga)}else{err++;e.currentTarget.classList.add('no');e.currentTarget.disabled=true}}},n));
        if(st.tutto)due.forEach((b,j)=>{b.disabled=true;b.classList.add(j===g?'si':'no')});riga.append(h('b',{},testo(t)),h('div',{class:'due'},due),frase);return riga}));return[lista]},
    fila(p,fatto){const V=p.fila,ok=h('ol',{class:'fila'}),resto=h('div',{class:'pila'}),msg=h('p',{class:'sotto',role:'status'});let k=0,err=0;const voce=v=>p.tex?mat(v[0],''):testo(v[0]);
      const poni=()=>{const v=V[k++];ok.append(h('li',{},h('div',{},voce(v)),v[1]&&h('p',{},testo(v[1]))));if(p.tex)adatta(ok)};
      const T=V.map((v,i)=>h('button',{type:'button',class:'tessera',onclick:()=>{if(i!==k){err++;msg.textContent=p.no??'Prima serve un altro passo.';T[i].classList.remove('trema');void T[i].offsetWidth;T[i].classList.add('trema');return}
        msg.textContent='';T[i].remove();poni();if(k===V.length-1){T[k].remove();poni()}if(k===V.length){fatto(err);segui(ok.lastChild)}else segui(resto)}},voce(v)));
      if(st.tutto)while(k<V.length)poni();else resto.append(...mescola(V.length,semeDi(V.map(v=>v[0]).join())).map(i=>T[i]));return[ok,resto,msg]},
    conto(p,fatto){const carta=h('div',{class:'ff carta'},p.titolo&&h('p',{class:'ff-t'},p.titolo)),qui=h('div',{class:'pila'});let i=0,err=0;carta.hidden=true;
      const riga=c=>{if(c.r){carta.hidden=false;carta.append(h('p',{class:c.r[2]??''},h('span',{},c.r[0]),h('b',{},c.r[1])))}};
      const passo=prima=>{const c=p.conto[i];if(!c){qui.replaceChildren(...(prima?[prima]:[]));return fatto(err)}
        const giusto=()=>{riga(c);i++;passo(c.ok?esito('si',testo(c.ok)):null);segui(qui,carta)},sotto=h('div',{class:'pila'});let n=0;const no=(...f)=>{err++;n++;sotto.replaceChildren(esito('no',...f));segui(sotto,qui)};
        if(c.num!=null){const inp=h('input',{type:'text',inputmode:'decimal',class:'scrivi','aria-label':c.q,autocomplete:'off',placeholder:'0'});
          // la calcolatrice scrive qui il suo numero, ma non tocca quello scritto a mano. Se è già stato provato ed era sbagliato, lo può cambiare
          let suo='',speso='';const riceve=t=>{const x=inp.value;if(!t){if(x&&x===suo)inp.value=suo='';return}if(!x||x===suo||x===speso)inp.value=suo=t},va=()=>{const v=+inp.value.replace(/\./g,'').replace(',','.').replace('−','-').replace(/[^\d.-]/g,'');if(!inp.value.trim()||isNaN(v))return;
            if(Math.abs(v-c.num)<=(c.tol??.011))return giusto();speso=inp.value;no(testo(c.no??'Non torna. Rifai il conto un passo alla volta.'));if(n>1)sotto.append(h('button',{type:'button',class:'piccolo',onclick:giusto},'Fammi vedere'))};
          qui.replaceChildren(...(prima?[prima]:[]),h('p',{class:'dom'},testo(c.q)),h('form',{class:'riga-num',onsubmit:e=>{e.preventDefault();va()}},inp,h('span',{},c.u??''),h('button',{type:'submit',class:'piccolo'},'Controlla')),calcolatrice({va:riceve,manda:va,perc:c.u==='%'}),sotto)}
        else qui.replaceChildren(...(prima?[prima]:[]),h('p',{class:'dom'},testo(c.q)),h('div',{class:'chips'},c.opz.map(([t,ok,perche])=>h('button',{type:'button',onclick:e=>{if(ok)return giusto();e.currentTarget.disabled=true;e.currentTarget.classList.add('no');no(testo(perche))}},testo(t)))),sotto)};
      if(st.tutto)for(const c of p.conto){riga(c);qui.append(h('div',{class:'chiedi'},h('p',{},h('b',{},testo(c.q))),c.ok&&h('p',{},testo(c.ok)),...(c.opz??[]).filter(o=>!o[1]).map(o=>esito('no',[h('b',{},'«',testo(o[0]),'» '),...testo(o[2])]))))}else passo();
      return[p.sopra&&figura(p.sopra),carta,qui]},
    indizi(p,fatto){const F=p.indizi,tot=F.righe.filter(r=>r[2]).length;let trovati=0,err=0;const conta=h('p',{class:'conta-i',role:'status'}),dico=()=>{conta.textContent=trovati?`Trovati ${trovati} su ${tot}`:tot===1?'Tocca la riga giusta':`Ce ne sono ${tot}: toccali`};
      const G=F.righe.map(([a,b,ok,perche])=>{const n=h('p',{class:'perche',hidden:!st.tutto},testo(perche)),t=h('button',{type:'button',onclick:()=>{t.disabled=true;n.hidden=false;segui(n,t);t.classList.add(ok?'si':'no');if(ok){trovati++;dico();if(trovati===tot){G.forEach(x=>x.firstChild.disabled=true);fatto(err)}}else err++}},h('span',{},testo(a)),b==null?null:h('b',{},b));
        if(st.tutto){t.disabled=true;t.classList.add(ok?'si':'no')}return h('div',{},t,n)});dico();if(st.tutto)conta.hidden=true;return[h('div',{class:'indizi carta '+(F.tipo??'')},F.titolo&&h('p',{class:'ff-t'},F.titolo),G),conta]},
    tratta(p,fatto){const X=p.tratta,chat=h('div',{class:'fc'}),qui=h('div',{class:'pila'}),metro=h('p',{class:'metro'});let m,i,err=0;const nuovo=(m,d)=>typeof d==='string'?calcola(d,{m}):m+d,bolla=(chi,t,io)=>chat.append(h('p',{class:io?'io':''},chi&&h('small',{},chi),riempi(t,{m}))),dico=()=>metro.replaceChildren(h('span',{},X.metro.nome),h('b',{},fmt(m,X.metro.u)));
      const giro=()=>{const g=X.giri[i];if(!g){if(calcola(X.ok,{m})){qui.replaceChildren();return fatto(err)}err++;return qui.replaceChildren(esito('no',testo(X.no)),h('button',{type:'button',class:'piccolo',onclick:inizio},'Ricomincia'))}
        bolla(X.chi,g.dice);qui.replaceChildren(...g.opz.map(([t,d,r])=>h('button',{type:'button',class:'tessera sx',onclick:()=>{bolla('',t,1);m=nuovo(m,d);dico();if(r)bolla(X.chi,r);i++;giro();segui(qui)}},t)))};
      const inizio=()=>{chat.replaceChildren();m=X.metro.da;i=0;dico();giro()};
      if(st.tutto){const strada=(n,m)=>{const g=X.giri[n];if(!g)return calcola(X.ok,{m})?[]:null;for(let j=0;j<g.opz.length;j++){const r=strada(n+1,nuovo(m,g.opz[j][1]));if(r)return[[m,j],...r]}return null},via=strada(0,X.metro.da)??[];
        X.giri.forEach((g,n)=>{const[da,buona]=via[n]??[X.metro.da,-1];m=da;bolla(X.chi,g.dice);g.opz.forEach(([t,d,r],j)=>{const a=nuovo(da,d),c={m:a};chat.append(h('p',{class:'io'+(j===buona?' buona':'')},t,r&&h('small',{},`${X.chi}: «${riempi(r,c)}»`),h('small',{},`${X.metro.nome}: `+(Math.abs(a-da)<1e-9?`resta ${fmt(da,X.metro.u)}.`:`da ${fmt(da,X.metro.u)} a ${fmt(a,X.metro.u)}.`))))})});return[chat,via.length&&h('p',{class:'nota-via'},'Il segno di spunta indica una strada che funziona. Le cifre sono quelle che trovi seguendola.')].filter(Boolean)}inizio();return[metro,chat,qui]},
    simula(p,fatto){const S=p.simula;let c,i,storia,ultimo,err=0;const val=h('dl',{class:'valori'}),fig=tela(),qui=h('div',{class:'pila'}),diario=h('ol',{class:'diario'}),banco=h('div',{class:'banco bassa'},val,fig.e);
      const dopo=(da,e)=>{const d={...da};for(const[k,x]of Object.entries(e??{}))d[k]=calcola(x,da);return d},crolla=d=>S.cade&&calcola(S.cade[0],d),applica=e=>{c=dopo(c,e)};
      const dico=()=>{val.replaceChildren(...S.mostra.map(([a,e,f])=>h('div',{},h('dt',{},a),h('dd',{},fmt(calcola(e,c),f)))));if(S.fig&&storia.length)fig.disegna({t:'colonne',x:S.turni.map(t=>t.b??t.t),s:[['','a',S.turni.map((_,j)=>storia[j]??0)]],et:S.fig.u??'e0',fino:storia.length-1,min:S.fig.min,max:S.fig.max,lab:'Come è andata finora'});else fig.vuota();banco.classList.toggle('solo',storia.length<2)};
      const eco=()=>ultimo?[h('p',{class:'eco'},ultimo)]:[];
      const male=t=>{err++;diario.hidden=false;qui.replaceChildren(esito('no',testo(t)),h('button',{type:'button',class:'piccolo',onclick:()=>{inizio();segui(qui,banco)}},'Ricomincia'));segui(qui,banco)};
      const segno=()=>{storia[i]=calcola(S.fig?.v??Object.keys(S.stato)[0],c);dico();return crolla(c)};
      const turno=()=>{const t=S.turni[i];if(!t)return calcola(S.ok,c)?(qui.replaceChildren(),diario.hidden=false,fatto(err)):male(S.no);applica(t.prima);if(segno()&&t.prima)return male(S.cade[1]);
        qui.replaceChildren(...eco(),h('p',{class:'dom'},t.t),h('p',{},testo(riempi(t.x,c))),...t.opz.map(([n,e,com])=>h('button',{type:'button',class:'tessera sx',onclick:()=>{applica(e);const giu=segno();const r=riempi(com,c);ultimo=[h('b',{},t.t+'. '),...testo(r)];diario.append(h('li',{},h('b',{},t.t+'. '),testo(r)));if(giu)return male(S.cade[1]);i++;turno();segui(qui,banco)}},testo(n))))};
      const inizio=()=>{c={...S.stato};i=0;storia=[];ultimo=null;diario.replaceChildren();diario.hidden=true;turno()};
      if(st.tutto){// quando si contano le risposte giuste («6 regole su 7») la strada da mostrare è quella senza errori, non la prima che vince
        const conta=/^(\w+)\s*>=\s*\d+$/.exec(S.ok)?.[1],giusta=o=>conta&&String(o[1]?.[conta]??'').replace(/\s/g,'')===conta+'+1'?1:0,ordine=t=>t.opz.map((_,j)=>j).sort((x,y)=>giusta(t.opz[y])-giusta(t.opz[x]));
        const strada=(n,da)=>{const t=S.turni[n];if(!t)return calcola(S.ok,da)?[]:null;const p=dopo(da,t.prima);if(t.prima&&crolla(p))return null;for(const j of ordine(t)){const q=dopo(p,t.opz[j][1]),r=crolla(q)?null:strada(n+1,q);if(r)return[[p,j],...r]}return null},via=strada(0,{...S.stato})??[];
        S.turni.forEach((t,n)=>{const[p,buona]=via[n]??[dopo(S.stato,t.prima),-1];diario.append(h('li',{},h('b',{},t.t+'. '),testo(riempi(t.x,p)),h('ul',{},t.opz.map(([nome,e,com],j)=>h('li',{class:j===buona?'buona':''},h('b',{},nome+': '),testo(riempi(com,dopo(p,e))))))))});return[diario,via.length&&h('p',{class:'nota-via'},'Il segno di spunta indica una strada che funziona. Le cifre sono quelle che trovi seguendola.')].filter(Boolean)}inizio();return[banco,qui,diario]},
    scelte(p,fatto){const S=p.scelte,qui=h('div',{class:'pila'});let err=0;const difendi=()=>{const q=quesito(S.difendi,s=>{fatto(err+s);return['Continua',oltre]});qui.append(h('div',{class:'chiedi'},q.nodi));q.attivo()};
      const T=S.opz.map(([n,d,e,ok])=>{const b=h('button',{type:'button',class:'tessera sx',onclick:()=>{if(ok){T.forEach(x=>x.disabled=true);b.classList.add('si');qui.replaceChildren(esito('si',testo(e)));if(S.difendi)difendi();else fatto(err);segui(qui)}else{err++;b.disabled=true;b.classList.add('no');qui.replaceChildren(esito('no',testo(e),'Puoi ancora cambiare idea.'));segui(qui,b)}}},h('b',{},n),h('span',{},testo(d)));return b});
      if(st.tutto){T.forEach((b,j)=>{b.disabled=true;if(S.opz[j][3])b.classList.add('si')});qui.append(...S.opz.map(o=>esito(o[3]?'si':'no',[h('b',{},o[0]+'. '),...testo(o[2])])));if(S.difendi)qui.append(h('div',{class:'chiedi'},quesito(S.difendi).nodi.filter(Boolean)))}return[h('div',{class:'pila'},T),qui]},
    coppie(p,fatto){const C=p.coppie,fatte=h('dl',{class:'casi sopra'}),qui=h('div',{class:'pila'});let i=0,err=0;fatte.hidden=true;const poni=c=>{fatte.hidden=false;fatte.append(h('div',{},h('dt',{},testo(c[0]),c[2]&&h('small',{},testo(c[2]))),h('dd',{},testo(c[1]))))};
      const ord=mescola(C.length,semeDi(C.map(c=>c[1]).join())),turno=()=>{const c=C[i];if(!c){qui.replaceChildren();return fatto(err)}const sotto=h('div',{});
        qui.replaceChildren(h('p',{class:'dom'},testo(c[0])),h('div',{class:'chips'},ord.filter(j=>j>=i).map(j=>h('button',{type:'button',onclick:e=>{if(j===i){poni(c);i++;if(i===C.length-1){poni(C[i]);i++}turno();segui(qui)}else{err++;e.currentTarget.disabled=true;e.currentTarget.classList.add('no');sotto.replaceChildren(esito('no','Questo va con un altro.'))}}},testo(C[j][1])))),sotto)};
      if(st.tutto)C.forEach(poni);else turno();return[fatte,qui]},
    disegna(p,fatto){const D=p.disegna,n=D.x.length,noti=D.noti??1,w=320,H=210,X=i=>30+i*(w-60)/(n-1),Y=v=>14+(D.max-v)/(D.max-D.min)*(H-46),mie=D.veri.map((v,i)=>i<noti?v:D.veri[noti-1]??Math.round((D.min+(D.max-D.min)/3)/D.step)*D.step);let chiuso=st.tutto;const e=h('div',{class:'fig tela'});
      const linea=(v,k)=>{const d=v.map((y,i)=>(i?'L':'M')+X(i)+' '+Y(y)).join('');return tubo(d,K[k],4.600)};
      const cifra=(v,i)=>{const t=fmt(v,D.u);return i&&i<noti&&t.length*6.7>(w-60)/(n-1)-6?'':tx(X(i),Math.max(12,Y(v)-17),t,MEZZO+' style="font-size:12px;'+ALONE+'"')};
      // ogni cifra prova otto posti attorno al suo pallino e prende quello dove passano meno linee, pallini e altre cifre
      const cifre=()=>{const ostacoli=[],messe=[[4,Y(D.veri[0])-29,52,18]];for(const V of st.tutto?[D.veri]:[D.veri,mie])V.forEach((v,i)=>{for(let q=0;q<(i?12:1);q++){const f=i?q/12:0;ostacoli.push([X(i)-(i?(X(i)-X(i-1))*f:0),Y(v)-(i?(Y(v)-Y(V[i-1]))*f:0)])}});for(let x=8;x<w;x+=9)ostacoli.push([x,Y(Math.max(0,D.min))]);
        return D.veri.map((v,i)=>{if(i<noti)return'';const t=fmt(v,D.u),l=t.length*6.7+4,A=l/2+9;let meglio=null;
          for(const[a,b]of[[0,-17],[A,-10],[-A,-10],[A,0],[-A,0],[A,11],[-A,11],[0,17]]){const cx=X(i)+a,cy=Y(v)+b,q=[cx-l/2,cy-7,l,14];if(q[0]<1||q[0]+l>w-1||q[1]<1||q[1]+14>H-18)continue;
            const male=ostacoli.filter(([x,y])=>x>q[0]-4&&x<q[0]+l+4&&y>q[1]-4&&y<q[1]+18).length+20*messe.filter(z=>q[0]<z[0]+z[2]&&z[0]<q[0]+l&&q[1]<z[1]+z[3]&&z[1]<q[1]+14).length;if(!meglio||male<meglio[0])meglio=[male,cx,cy+4.3,q];if(!male)break}
          if(!meglio)return'';messe.push(meglio[3]);return tx(meglio[1],meglio[2],t,MEZZO+' style="font-size:12px;'+ALONE+'"')}).join('')};
      const dis=()=>{e.innerHTML=svg(w,H,piano(4,w-4,Y(Math.max(0,D.min)))+(chiuso?linea(D.veri,'m'):'')+(st.tutto?'':linea(mie,'g')+mie.map((v,i)=>palla(X(i),Y(v),i<noti?6.500:chiuso?7.500:13,i<noti?NOTO:K.g)+(i<noti||chiuso?'':`<path d="M${X(i)-4} ${Y(v)-2.5}l4-4 4 4M${X(i)-4} ${Y(v)+2.5}l4 4 4-4" stroke-width="2.2"/>`)+(i>=noti&&chiuso?'':cifra(v,i))).join(''))+(st.tutto?D.veri.slice(0,noti).map((v,i)=>palla(X(i),Y(v),6.500,NOTO)+cifra(v,i)).join(''):'')+(chiuso?D.veri.map((v,i)=>i<noti?'':palla(X(i),Y(v),6.500,K.m)).join('')+cifre():'')+D.x.map((t,i)=>tx(X(i),H-6,t,MEZZO+' '+TENUE)).join(''),'Il tuo disegno')};
      const muovi=ev=>{const q=e.firstChild.getBoundingClientRect(),x=(ev.clientX-q.left)/q.width*w,y=(ev.clientY-q.top)/q.height*H,i=Math.round((x-30)/((w-60)/(n-1)));if(i<noti||i>=n)return;const s=D.step??1,v=D.max-(y-14)/(H-46)*(D.max-D.min);mie[i]=Math.min(D.max,Math.max(D.min,Math.round(v/s)*s));dis();if(!mosso){mosso=true;mano.remove();pronto()}};let giu=false,mosso=false;
      const mano=h('i',{class:'mano su','aria-hidden':'true',style:`left:calc(${(X(noti)/w*100).toFixed(1)}% - 2px);top:calc(${(Y(mie[noti])/H*100).toFixed(1)}% + 4px)`});mano.innerHTML=MANO;const quadro=h('div',{class:'corsa'},e,!chiuso&&!calma&&mano);
      const pronto=()=>cta('Fatto, fammi vedere',()=>{chiuso=true;dis();const scarto=mie.reduce((a,v,i)=>a+(i<noti?0:Math.abs(v-D.veri[i])),0)/(n-noti);fatto(scarto<=(D.vicino??(D.max-D.min)*.08)?0:1,'In verde quella vera.');new ResizeObserver(()=>segui(quadro)).observe(quadro.closest('.lz-c'))});
      if(!chiuso){e.addEventListener('pointerdown',ev=>{if(chiuso)return;giu=true;e.setPointerCapture(ev.pointerId);muovi(ev)});e.addEventListener('pointermove',ev=>{if(giu&&!chiuso)muovi(ev)});for(const x of['pointerup','pointercancel'])e.addEventListener(x,()=>giu=false)}dis();
      return{nodi:[quadro],attivo:()=>cta('Sposta i pallini gialli',()=>{},{fermo:true})}},
    stime(p,fatto){const qui=h('div',{class:'pila larga'});let i=0,err=0;const una=()=>{const q=p.stime[i];if(!q)return fatto(err);const c=cursore(q,ok=>{if(!ok)err++;s.append(esito('si',testo(q.dopo)));i++;una();qui.lastChild.scrollIntoView({block:'nearest',behavior:calma?'auto':'smooth'})}),s=h('div',{class:'chiedi'},h('p',{class:'dom'},testo(q.q)),c.nodi);qui.append(s);c.attivo()};
      if(st.tutto){p.stime.forEach(q=>qui.append(h('div',{class:'chiedi'},h('p',{class:'dom'},testo(q.q)),cursore(q).nodi,esito('si',testo(q.dopo)))));return[qui]}return{nodi:[qui],attivo:una}},
    // il caso ripetuto: ogni tocco lancia ancora, e la forma si vede nascere
    lancia(p,fatto){const G=p.lancia,F=(G.nomi??[]).map(()=>0),I=[],c={n:0,s:0,u:0},fig=tela(()=>pl.nodi[1]),val=h('dl',{class:'valori'+(G.val.length===3?' tre':'')}),ora=h('p',{class:'lancio',role:'status'},st.tutto?null:'Tocca per cominciare');
      const dico=()=>{const k={...c};F.forEach((v,i)=>k['f'+i]=v);const forte=i=>(G.forti??[]).includes(i);
        fig.disegna(G.vero!=null?{t:'intervalli',v:I.slice(-20),vero:G.vero,x:G.x,xl:G.xl,leg:G.leg}:{t:'colonne',x:G.nomi,s:[['','a',F.map((v,i)=>forte(i)?0:v)],['','c',F.map((v,i)=>forte(i)?v:0)]],et:'n0',max:Math.max(4,...F),leg:G.leg,lab:'Quante volte è uscito ogni risultato'},k);
        val.replaceChildren(...G.val.map(([a,e,f])=>h('div',{},h('dt',{},a),h('dd',{},c.n?fmt(calcola(e,k),f):'–'))));return k};
      const uno=e=>{if(G.vero!=null){const m=calcola(G.mezzo,c);I.push([e-m,e+m]);c.u=Math.abs(e-G.vero)<=m?1:0;c.s+=c.u}else{c.u=e;F[e]++;c.s+=calcola(G.vale??'u',c)}};
      const tira=q=>{for(let i=0;i<q;i++){c.n++;Object.assign(c,contesto(G.calc,c));uno(calcola(G.esito,c))}ora.textContent=q===1?(G.nomi?G.nomi[c.u]:c.u?'Preso':'Mancato'):`Altri ${num(q)}`;ora.classList.remove('salta');void ora.offsetWidth;ora.classList.add('salta');const k=dico();if(p.ob)pl.segna(`Sei a ${num(calcola(p.obc??'n',k))} su ${p.ob}`);if(calcola(G.ok,k)&&!preso){preso=true;pl.preso(fatto)}};let preso=false;
      if(st.tutto){if(G.vero!=null)for(const e of G.attesi){c.n++;uno(e)}else G.attesi.forEach((q,i)=>{F[i]=q;c.n+=q;c.u=i;c.s+=q*calcola(G.vale??'u',c)});dico();return[h('div',{class:'banco'},fig.e,val)]}dico();
      const pl=plancia(h('div',{class:'banco'},ora,fig.e,val),h('div',{class:'lanci'},G.quanti.map(q=>h('button',{type:'button',onclick:()=>tira(q)},`${G.verbo??'Lancia'} ${q===1?'una volta':num(q)}`))),p.ob);return pl.nodi},
    parti(p,fatto){const qui=h('div',{class:'pila larga'}),tot=p.parti.length;let i=0,err=0;
      const una=()=>{const q=p.parti[i];if(!q)return fatto(err);const s=h('div',{class:'chiedi'+(q.leva||q.lancia?' col':'')},h('small',{},`Prova ${i+1} di ${tot}`)),poi=e=>{err+=e;i++;una();if(i<tot)qui.lastChild.scrollIntoView({block:'start',behavior:calma?'auto':'smooth'})};
        if(q.opz){const z=quesito(q,e=>{if(i===tot-1){err+=e;i++;setTimeout(()=>fatto(err));return['Continua',oltre]}return['Avanti',()=>poi(e)]});s.append(...z.nodi.filter(Boolean));qui.append(s);z.attivo()}
        else{const r=gioca(q,e=>{if(q.fatto)s.append(esito('si',testo(q.fatto)));poi(e)});s.append(...[q.x&&h('p',{},testo(q.x)),q.meta&&h('p',{class:'dom'},testo(q.meta)),r.nodi].flat(4).filter(Boolean));qui.append(s);r.attivo?.()}};
      if(st.tutto){p.parti.forEach((q,n)=>qui.append(h('div',{class:'chiedi'},[h('small',{},`Prova ${n+1} di ${tot}`),q.opz?quesito(q).nodi:[q.x&&h('p',{},testo(q.x)),q.meta&&h('p',{class:'dom'},testo(q.meta)),gioca(q,()=>{}).nodi,q.fatto&&esito('si',testo(q.fatto))]].flat(4).filter(Boolean))));return[qui]}return{nodi:[qui],attivo:una}}
  };
  const gioca=(p,fatto)=>{const r=MANI[p.scene?'secchi':Object.keys(MANI).find(k=>p[k])](p,fatto);return Array.isArray(r)?{nodi:r}:r};
  const vecchiaLeva=(p,fatto)=>{const V=p.leva.valori,fig=h('div',{class:'fig'}),dis=h('div',{}),out=h('output',{}),val=h('dl',{class:'valori'}),piedi=h('div',{class:'leg'});fig.append(dis,piedi);
    const r=h('input',{type:'range',min:V?0:p.leva.min,max:V?V.length-1:p.leva.max,step:V?1:p.leva.step,'aria-label':p.leva.nome,oninput:()=>muovi(true)});r.value=V?V.indexOf(p.leva.da):p.leva.da;let preso=false;const pl=plancia(h('div',{class:'banco'},fig,val),h('div',{class:'leva'},h('p',{},h('span',{},p.leva.nome),out),corsa(r)),p.ob);
    let prima=+r.value;const muovi=vero=>{let ix=+r.value;if(vero&&!preso){const p0=+r.step||1,verso=Math.sign(ix-prima);for(let n=1,q;verso&&(q=+(prima+verso*p0*n).toFixed(6),(ix-q)*verso>1e-9);n++)if(LEVE[p.leva.m](V?V[q]:q,q,V).ok){ix=q;r.value=q;break}}prima=ix;const x=V?V[ix]:ix,Z=LEVE[p.leva.m](x,ix,V);dis.innerHTML=Z.f;out.textContent=Z.o;r.style.setProperty('--q',(r.value-r.min)/(r.max-r.min)*100+'%');r.setAttribute('aria-valuetext',Z.o);val.replaceChildren(...Z.v.map(([a,b])=>h('div',{},h('dt',{},a),h('dd',{},b))));
      if(Z.leg)piedi.replaceChildren(...Z.leg.map(([c,t])=>h('span',{},h('b',{style:'background:'+c}),t)));else if(Z.nota)piedi.textContent=Z.nota;piedi.hidden=!Z.leg&&!Z.nota;if(vero&&Z.ok&&!preso){preso=true;pl.preso(fatto)}return Z.ok};
    if(st.tutto){const[a,z]=[+r.min,+r.max],s=+r.step,giu=/^(bici|pacco)$/.test(p.leva.m);for(let v=giu?z:a;giu?v>=a:v<=z;v+=giu?-s:s){r.value=v;if(muovi(false))break}}else muovi(false);
    return pl.nodi};
  // la calcolatrice di Rally nella pagina: la stessa degli esercizi
  const calcolatrice=o=>P.cassa(o);
  const cornice=()=>h('div',{class:'cornice','aria-hidden':'true'}),pagina=(...f)=>h('div',{class:'pagina'},f.flat(6).filter(Boolean));

  const scena=()=>{const palco=(l.scena??[]).map((o,i)=>{const[id,et,oro]=Array.isArray(o)?o:[o];return h('figure',{class:id==='freccia'?'va':'',style:'--q:'+i},raw(brillante(id,id==='freccia'?24:l.scena.length>3?62:76,i)),et&&h('figcaption',{class:oro?'oro':''},et))});
    return h('div',{class:'apre'},cielo(),info.apertura&&dice('occhiolino','Ciao, sono Rally! A occhio…',64),h('h1',{},info.titolo),h('div',{class:'palco'},palco,palco.length<3&&raw(rally('pensa',W.costume,84),'chi')))};
  const storia=()=>l.storia&&h('small',{class:'cartello storia'},l.storia);
  const fonti=F=>F?.length?h('p',{class:'fonti'},F.length>1?'Fonti: ':'Fonte: ',F.map(([t,u],j)=>[j?'; ':'',h('a',{href:u,target:'_blank',rel:'noopener noreferrer'},t)]).flat()):null;
  /* gli oggetti sul palco crescono finché c'è posto: la domanda e i tasti restano sempre in vista */
  const cresce=c=>{const P=c.querySelector('.palco');if(!P?.querySelector('.reso')||st.tutto)return;const molti=P.children.length>3,metti=(a,r,w)=>{P.style.setProperty('--a',a);P.style.setProperty('--ra',r);P.classList.toggle('fitto',w)};
    const chi=P.querySelector(':scope>.chi'),ci=suo=>[...P.children].reduce((s,x)=>s+(x===chi&&suo?suo:Math.max(x.scrollWidth,x.offsetWidth)),0)+(P.children.length-1)*(parseFloat(getComputedStyle(P).columnGap)||0)<=P.clientWidth+12;
    const prova=()=>{if(!c.isConnected)return;c.classList.remove('stretta','scorre');misura();if(resta<-5){c.classList.add('stretta');misura();c.classList.toggle('scorre',resta<-5)}}; // se il racconto finisce sotto la domanda, l'apertura si stringe come sugli schermi bassi; se non basta (telefoni piccolissimi), la domanda scorre dopo il racconto
    let resta=0;const misura=()=>{P.style.paddingTop='';metti(74,1,false);const u=c.lastElementChild,libero=()=>c.clientHeight-(u.getBoundingClientRect().bottom-c.getBoundingClientRect().top+c.scrollTop),A=Math.round(Math.max(80,Math.min(molti?112:140,74+libero()*.72))); // se la pagina scorre comunque, il palco non si rimpicciolisce più di così
      // le etichette stanno su una riga; se la fila è troppo larga si stringe prima Rally, poi un po' gli oggetti, poi vanno a capo le etichette
      const prove=[];for(const[da,a,r,w]of[[A,Math.max(70,A*.86),1,false],[A,Math.max(70,A*.8),.78,false],[A,Math.max(66,A*.72),1,true],[A,46,.78,true]])for(let x=da;x>=a;x-=3)prove.push([x,r,w]);
      const giro=suo=>{for(const p of prove){metti(...p);if(ci(suo*p[0]*p[1]/84))return p[0]}return 0};
      // Rally si stringe con «zoom», e offsetWidth non lo vede: se con le etichette lunghe gli oggetti diventano minuscoli, si rifà il conto con la sua larghezza vera
      if(giro(0)<66&&chi){metti(84,1,false);giro(chi.offsetWidth)}
      const r=resta=libero();if(r>26)P.style.paddingTop=Math.min(46,Math.round((r-20)*.55))+'px'};prova();document.fonts?.ready?.then(prova);for(const i of P.querySelectorAll('img'))if(!i.complete)i.addEventListener('load',prova,{once:true})};
  const FA={
    stima(p){
      const poi=(ok,v)=>{st.scommessa=v;st.vicino=ok;st.giusta=p.opz?p.opz[p.giusto]:num(p.giusto,0,2)+(p.unita==='%'?'':'\u00a0')+p.unita;if(ok)st.s++;accendi(p);oltre()};
      const testa=scena();
      const sa=info.apertura?['Ho già un salvataggio',info.apertura.salvataggio]:!st.tutto&&l.tosta&&['Lo so già, mettimi alla prova',()=>FA.tosta(l.tosta,'Se la fai giusta, la lezione è tua.',2)];
      if(!p.opz){const c=cursore(p,poi);return schermo('inizio',p,[testa,pagina(storia(),p.x&&h('p',{},testo(p.x)),p.fig&&figura(p.fig),h('div',{class:'molla'},h('p',{class:'dom'},testo(p.q)),c.nodi),st.tutto&&esito('si',testo(p.dopo)))],()=>c.attivo([sa]))}
      let j=-1;const T=p.opz.map((o,z)=>h('button',{type:'button',class:'opz',onclick:()=>{j=z;T.forEach((b,q)=>b.setAttribute('aria-pressed',String(q===z)));attivo()}},h('i',{},'ABC'[z]),h('span',{},testo(o)))),attivo=()=>cta('Conferma',()=>poi(j===p.giusto,p.opz[j]),{fermo:j<0,altre:[sa]});
      if(st.tutto)T.forEach((b,z)=>{b.disabled=true;if(z===p.giusto)b.classList.add('si')});
      schermo('inizio',p,[testa,pagina(storia(),p.x&&h('p',{},testo(p.x)),p.fig&&figura(p.fig),h('p',{class:'dom'},testo(p.q)),h('div',{class:'scelte'},T),st.tutto&&esito('si',testo(p.dopo)))],attivo)},
    disegno(p){if(p.passi)return FA.spiegazione(p);const s=l.passi.find(x=>x.k==='stima'),altro=esito('',testo(p.altro));altro.hidden=!st.tutto;
      const chips=st.scommessa&&h('div',{class:'numeri'},h('p',{},'Tu hai detto',h('b',{},st.scommessa)),info.amico&&!s.opz&&h('p',{},'Il tuo amico',h('b',{},num(+info.amico,0,0)+(s.unita==='%'?'':'\u00a0')+s.unita)),h('p',{class:'si'},s.esito??'La risposta',h('b',{},st.giusta)));
      schermo('guarda',p,[cornice(),pagina(dice(st.vicino?'giusto':'indica',p.rally??(st.scommessa?uno(st.vicino?VICINO:LONTANO):'Guarda qui.')),chips,s&&!st.tutto&&h('h1',{class:'medio'},testo(s.dopo)),figura(p.fig),h('p',{},testo(p.x)),altro)],
        ()=>cta('Ho capito',()=>{accendi(p);oltre()},{altre:[['Spiegamelo in un altro modo',e=>{altro.hidden=false;st.s--;e.currentTarget.remove();altro.scrollIntoView({block:'nearest',behavior:calma?'auto':'smooth'})}]]}))},
    /* La spiegazione, come la farebbe un bravo insegnante: di che cosa parliamo, il conto un passo alla volta, perché succede,
       la regola, l'errore tipico, come ricordarla. Nel disegno si accende la parte di cui si parla. A ogni passo si può chiedere a Rally */
    spiegazione(p){const s=l.passi.find(x=>x.k==='stima'),V=p.passi,fig=figura(p.fig),lista=h('ol',{class:'passetti'}),posto=h('div',{class:'posto-fig'},fig),chips=st.scommessa&&h('div',{class:'numeri'},!s.opz&&h('p',{},'Tu hai detto',h('b',{},st.scommessa)),info.amico&&!s.opz&&h('p',{},'Il tuo amico',h('b',{},num(+info.amico,0,0)+(s.unita==='%'?'':'\u00a0')+s.unita)),h('p',{class:'si'},s.opz&&st.vicino?'Giusto':'La risposta',h('b',{},st.giusta)));
      const scheda=(c,t,x)=>x&&h('div',{class:c},h('b',{},t),righe(x).map(z=>h('p',{},z))),quindi=scheda('quindi','Quindi',p.quindi),errore=scheda('scheda errore','L’errore più comune',p.errore),trucco=scheda('scheda trucco','Per ricordarlo',p.trucco),facile=scheda('scheda facile','Un altro esempio',p.facile);
      const testa=h('div',{class:'apre spiega-t'},cielo(),chips,h('div',{class:'dice'},raw(rally(st.vicino&&st.scommessa?'giusto':'insegna',W.costume,92),'chi'),h('h1',{},p.titolo))),pag=pagina(posto,lista),viva=st.tutto?null:teca(posto,fig,pag);
      const luce=(r,subito)=>{if(fig.vai)return r!=null&&fig.vai(r,st.tutto||subito);const R=r==null?null:[].concat(r).map(String);fig.accese=R??[];fig.classList.toggle('parti',!!R);for(const e of fig.querySelectorAll('[data-r]'))if(!e.parentElement.closest('[data-r]'))e.classList.toggle('acceso',!!R&&R.includes(e.dataset.r))};
      const passo=([t,x,c])=>{const e=h('li',{},t&&h('b',{},t),righe(x).map(z=>h('p',{},z)),c&&h('p',{class:'calcolo'},testo(c)));lista.append(e);return e};
      if(st.tutto){V.forEach(passo);if(fig.vai)luce(V.at(-1)[3]);pag.append(...[quindi,errore,trucco,facile].filter(Boolean));return schermo('guarda spiega',p,[testa,pag])}
      // che cosa arriva a ogni tocco: un passo, poi la regola, poi errore e trucco insieme
      const coda1=[...V.map(v=>()=>{if(!guarda)luce(v[3],svelto);return passo(v)}),()=>{luce(null);pag.append(quindi);return quindi}];if(errore||trucco)coda1.push(()=>{pag.append(...[errore,trucco].filter(Boolean));return errore||trucco});let n=0;
      const altre=()=>[n<coda1.length-1&&['Mostra tutto',()=>{clearTimeout(guarda);guarda=0;svelto=true;viva.strizza();while(n<coda1.length)coda1[n++]();svelto=false;piedi();viva.sta(pag.lastChild)}],n>=coda1.length&&p.facile&&!facile.isConnected&&['Un altro esempio',()=>{st.s--;pag.append(facile);piedi();viva.sta(facile)}],rallyRisponde()];let guarda=0,svelto=false;
      // il tasto dice quanti passi mancano e che cosa arriva: chi legge sa sempre a che punto è
      const dove=()=>n<V.length?`${V[n][4]??'Avanti'} · ${n+1} di ${V.length}`:n===V.length?'La regola':errore?'L’errore più comune':'Per ricordarlo';
      let mostraDito=()=>{};const piedi=()=>{mostraDito();n<coda1.length?cta(n?dove():V[0][4]??'Vediamo perché',avanti,{altre:altre()}):cta('Ho capito',()=>{accendi(p);oltre()},{altre:altre()})},avanti=()=>{viva.strizza();const v=V[n],arriva=()=>{const e=coda1[n++]();guarda=0;piedi();viva.sta(e)};
        // un passo che muove la figura: prima si guarda, con la figura intera, poi arriva il testo. Chi ritocca salta il movimento
        if(guarda){clearTimeout(guarda);luce(v[3],true);return arriva()}
        if(fig.vai&&v?.[4]&&!calma){viva.apri();const ms=luce(v[3]);if(ms){guarda=setTimeout(arriva,ms*.86);mostraDito();return}}arriva()};
      // se il prossimo passo cambia la figura si può toccare la figura: una mano fa vedere il gesto finché non lo fai
      if(fig.vai){const dito=h('i',{class:'mano tocca','aria-hidden':'true'});dito.innerHTML=MANO;fig.append(dito);fig.classList.add('si-tocca');fig.addEventListener('click',()=>{if(n<V.length&&V[n][4]){dito.remove();avanti()}});mostraDito=()=>dito.hidden=!!guarda||!(n<V.length&&V[n][4])}
      // prima si vedono la risposta e il disegno. Il primo passo c'è già solo se ci sta tutto: niente titoli tagliati a metà
      schermo('guarda spiega',p,[testa,pag],()=>{piedi();
        viva.monta();const e=coda1[n++]();piedi();if(corpo.scrollHeight-corpo.clientHeight>6){e.remove();n=0;luce(null);piedi()}})},
    mani(p){let detto=false;const fatto=(err,t)=>{if(detto)return;detto=true;accendi(p);if(err===0&&!p.leva&&!p.lancia)st.s++;if(err>2)st.s--;foglio('si',p.leva?'Trovato.':p.lancia?'Visto?':err?'Fatto.':'Al primo colpo.',[t,...righe(p.fatto)],'Continua',oltre,[rallyRisponde()]);mostraPassi(soluzione(p,'Da dove escono i numeri'),pg)};
      const g=gioca(p,fatto);const pg=pagina(h('h1',{},testo(p.meta)),p.x&&h('p',{},testo(p.x)),p.fig&&figura(p.fig),g.nodi);if(p.leva||p.tratta||p.lancia)pg.classList.add('col');schermo('prova',p,[cornice(),pg],()=>{if(st.tutto)return corpo.append(esito('si',...righe(p.fatto)),soluzione(p,'Da dove escono i numeri')??'');if(g.attivo)g.attivo();else if(p.leva||p.simula||p.lancia)metti('leggero',quieti([['Salta l’esercizio',oltre]]))})},
    domanda(p){const q=quesito(p,sbagli=>{accendi(p);if(info.prova){esiti.push([p.id,sbagli]);return['Continua',oltre]}if(sbagli>1)st.s--;
        if(sbagli>1&&l.piana&&!st.piana)return['Rifacciamola più corta',()=>FA.piana(l.piana,'Stessa idea, con meno cose in mezzo.')];
        return['Continua',oltre,[!sbagli&&l.tosta&&!st.tosta&&['Dammene una più difficile',()=>FA.tosta(l.tosta)]]]});
      schermo('usa',p,[cornice(),pagina(p.cartello&&h('small',{class:'cartello'},p.cartello),q.nodi)],q.attivo)},
    piana(p,avviso){st.piana=true;altraDomanda=p;const q=quesito(p,()=>['Continua',oltre]);schermo('usa',null,[cornice(),pagina(st.tutto?h('small',{class:'cartello'},'Più corta, per chi si è perso'):dice('insegna',avviso),q.nodi)],q.attivo)},
    // tipo 1: ci arrivi perché va tutto liscio. tipo 2: l'hai chiesta tu, al posto della lezione
    tosta(p,avviso,tipo){st.tosta=true;altraDomanda=p;const q=quesito(p,sbagli=>{if(!sbagli){st.s++;if(tipo===1){const i=coda.findIndex(x=>x.k==='domanda');if(i>=0){accendi(l.passi.find(x=>x.k==='domanda'));coda.splice(i,1)}}
          if(tipo===2){for(const x of l.passi)accendi(x);coda=l.passi.filter(x=>x.k==='formula');st.s+=2;return['Nome e formula',oltre]}}
        if(tipo===2){coda=l.passi.filter(x=>x.k!=='stima');return['Vediamola insieme',oltre]}return['Continua',tipo==='attico'?()=>attico():oltre]});
      schermo('fondo',null,[cornice(),pagina(avviso&&dice('occhiolino',avviso),q.nodi)],q.attivo)},
    formula(p){accendi(p);const s=l.passi.find(x=>x.k==='stima');
      schermo('nome',p,[cornice(),pagina(h('div',{class:'targa'},h('small',{},'Si chiama'),h('h1',{},p.nome)),h('p',{},testo(p.x)),p.fig&&figura(p.fig),
        p.righe&&h('dl',{class:'forme'},p.righe.map(([a,t])=>h('div',{},h('dt',{},a),h('dd',{},mat(t))))),
        p.simboli&&legenda(p.simboli,(p.righe??[]).map(r=>r[1])),
        st.scommessa&&s&&!s.opz?h('div',{class:'primadopo'},h('p',{},'All’inizio avevi detto',h('b',{},st.scommessa)),raw(ico('va',26,3)),h('p',{},p.conto??'Sono',h('b',{},st.giusta))):p.ritorno&&!/\{s\}/.test(p.ritorno)&&esito('si',testo(p.ritorno)),
        // come si chiama all'esame, in italiano e in inglese, e come lo scrivono i libri
        p.esame&&h('div',{class:'esame'},h('b',{},'All’università si dice così'),h('dl',{},p.esame.map(([it,en])=>h('div',{},h('dt',{},it),h('dd',{lang:'en'},en)))),p.libri&&h('p',{class:'libri'},'Nei libri è ',mat(p.libri[0],''),'. ',testo(p.libri[1][0].toUpperCase()+p.libri[1].slice(1)+'.'))),
        // le regole italiane stanno a parte, con l'anno in cui valgono
        p.regole&&h('div',{class:'regole'},h('b',{},`In Italia, nel ${p.regole.anno}`),p.regole.x.map(t=>h('p',{},testo(t))),fonti(p.regole.fonti)),
        p.esame&&!p.regole&&fonti(l.fonti))],
        ()=>cta('Fine lezione',()=>fine(false),{altre:[]}).after?.(l.fondo.length?h('button',{type:'button',class:'afondo',onclick:attico},h('b',{},'Vuoi capire perché?'),h('small',{},'La dimostrazione, passo per passo')):''))},
    perche(p){const V=p.passaggi,ok=h('ol',{class:'fila'}),resto=h('div',{class:'pila'});let k=0;const poni=()=>{const[t,x]=V[k++];ok.append(h('li',{},h('div',{},mat(t,'')),h('p',{},testo(x))))};
      // la prova con i numeri sta nella pagina, riga per riga; quelle a parole restano nel foglio
      const conNumeri=/(^|\n)#/.test(p.prova??''),chiuso=()=>{if(conNumeri)mostraPassi(h('section',{class:'svolto'},h('h2',{},'La prova, con i numeri'),righe(p.prova).map(z=>h('div',{},z))),ok.closest('.pagina'));foglio('viola','Dimostrato.',[!conNumeri&&p.prova&&[h('b',{},'Controllo. '),...testo(p.prova)],p.limite&&[h('b',{},'Caso limite. '),...testo(p.limite)],p.anche&&testo(p.anche)],'Continua',()=>{accendi(p);oltre()})};
      const aiuto=h('div',{class:'dice piccolo-d'});const turno=()=>{if(V.length-k<=1){while(k<V.length)poni();resto.replaceChildren();aiuto.replaceChildren();return chiuso()}
        aiuto.replaceChildren(raw(rally('scrive',W.costume,58),'chi'),h('p',{},'Quale passaggio viene adesso?'));const chi=[k,k+1,k+2].filter(i=>i<V.length);
        resto.replaceChildren(...mescola(chi.length,seme+k).map(z=>{const i=chi[z],b=h('button',{type:'button',class:'tessera',onclick:()=>{if(i===k){poni();turno();return}b.classList.remove('trema');void b.offsetWidth;b.classList.add('trema');aiuto.lastChild.replaceChildren(h('b',{},'Un indizio. '),...testo(V[k][1]))}},mat(V[i][0],''));return b}))};
      poni();if(st.tutto)while(k<V.length)poni();
      schermo('fondo',p,[cornice(),pagina(h('small',{class:'cartello lilla'},'A fondo'),h('h1',{},p.titolo),p.vale&&h('div',{class:'vale'},h('b',{},'Vale se'),h('ul',{},p.vale.map(v=>h('li',{},testo(v))))),ok,aiuto,resto)],()=>st.tutto?chiuso():turno())},
    quandono(p){schermo('fondo',p,[cornice(),pagina(h('small',{class:'cartello lilla'},'Quando non vale'),h('h1',{},p.titolo),h('p',{},testo(p.x)),h('dl',{class:'casi'+(p.righe.some(r=>r[1].length>17)?' sopra':'')},p.righe.map(([a,b])=>h('div',{},h('dt',{},testo(a)),h('dd',{},testo(b))))),righe(p.nota).map(t=>h('p',{},t)))],()=>cta('Continua',()=>{accendi(p);oltre()},{stile:'viola'}))},
    spiega(p){let z=0;const giro=()=>{const[et,q,g]=p.d[z]??[];if(!et){
          const ris=h('div',{class:'pila',hidden:!st.tutto},mat(p.es.tex),h('p',{},h('b',{},testo(p.es.ris+(/[.?!]$/.test(p.es.ris)?'':'.'))),' ',testo(p.es.x)));
          return schermo('fondo',p,[cornice(),pagina(h('small',{class:'cartello lilla'},'L’ultimo conto lo fai tu'),h('h1',{class:'dom'},testo(p.es.q)),calcolatrice(),ris,l.fonti?.length&&h('p',{class:'fonti'},'Fonti: ',l.fonti.map(([t,u],j)=>[j?'; ':'',h('a',{href:u,target:'_blank',rel:'noopener noreferrer'},t)]).flat()))],
            ()=>cta('Mostra il risultato',()=>{ris.hidden=false;cta('Ho finito',()=>{accendi(p);fine(true)},{stile:'viola'});ris.scrollIntoView({block:'nearest'})},{stile:'viola'}))}
        const lista=h('fieldset',{disabled:!st.tutto},h('legend',{},'Poi controlli da solo se hai detto'),g.map(x=>h('label',{},h('input',{type:'checkbox'}),h('span',{},testo(x))))),anello=h('button',{type:'button',class:'anello',style:'--r:360deg'},h('b',{},'1:30'));let da=0,timer;
        anello.addEventListener('click',()=>{if(da)return;da=Date.now();timer=setInterval(()=>{if(!anello.isConnected)return clearInterval(timer);const r=Math.max(0,90-(Date.now()-da)/1000);anello.style.setProperty('--r',r*4+'deg');anello.firstChild.textContent=`${Math.floor(r/60)}:${String(Math.floor(r%60)).padStart(2,'0')}`;if(!r)clearInterval(timer)},250)});
        schermo('orale',p,[h('div',{class:'apre basso'},h('h1',{},'Spiegalo a Rally'),raw(rally('pensa',W.costume,118),'chi')),pagina(h('ol',{class:'tre'},p.d.map((d,i)=>h('li',{class:i<z?'si':'','aria-current':i===z?'step':null},d[0]))),h('h1',{class:'dom'},testo(q)),h('div',{class:'tempo'},anello,h('p',{},h('b',{},'Rispondi ad alta voce'),', come a un amico che non ne sa niente. Tocca il cerchio per partire. Non registriamo niente.')),lista)],
          ()=>cta('Ho risposto, confronta',()=>{clearInterval(timer);lista.disabled=false;cta(z<2?'Avanti':'L’ultimo conto',()=>{z++;giro()},{stile:'viola'});lista.scrollIntoView({block:'nearest'})},{stile:'viola'}));
        if(st.tutto){z++;giro()}};giro()}
  };
  // in una stanza diversa la barra in alto conta quello che serve lì, per esempio la pazienza di chi compra
  const testata=(pieni,t)=>{barra.querySelector('.lz-p').replaceChildren(...(pieni??[]).map(si=>h('i',{class:typeof si==='string'?si:si?'ora':'spenta'})));barra.querySelector('.lz-m').classList.toggle('conta',!!pieni);nomePasso.textContent=t??l.diversa};
  const segnaScelta=(t,ok=true)=>{ultima={p:davanti,detto:t,giusta:ok}};
  Object.assign(FA,{patto:patto({h,raw,testo,schermo,cta,foglio,esito,pagina,cornice,scena,corsa,segui,st,info,testata,accendi,calma,finisci:()=>fine(false),rigioca:q=>FA.patto(q),segnaScelta}),});
  const P=palestra({h,raw,testo,mat,legenda,schermo,cta,metti,quieti,foglio,pagina,cornice,segui,st,info,testata,quesito,rallyRisponde,ico,fonti,segnaScelta,adatta,esci});
  Object.assign(FA,{palestra:P.palestra,caso:P.caso},ateneo({h,raw,testo,mat,legenda,schermo,cta,metti,quieti,foglio,pagina,cornice,cielo,dice,righe,segui,st,info,l,W,rally,rallyRisponde,fonti,accendi,oltre,adatta,mescola,seme,calma,stelle,segnaScelta,mostraPassi,numero:P.numero,spiegata:P.spiegata,noto:P.noto,ico,piede,figura,dove:()=>corpo}),
    {appello:appello({h,raw,testo,schermo,cta,metti,quieti,pagina,cornice,cielo,righe,segui,st,info,W,rallyRisponde,adatta,calma,piede,barra,testata,ico,esci,spiegata:P.spiegata,tastiera:P.tastiera,noto:P.noto,mostra:P.mostra,fuori:(...a)=>fuori(...a),festa:()=>festa(),dove:()=>corpo})});
  const attico=()=>{if(!registrata&&info.da!=='fondo')registra(false);coda=[...l.fondo];if(l.tosta&&!st.tosta)return FA.tosta(l.tosta,null,'attico');oltre()};
  // la scena di fuori: il posto del capitolo com'è nella strada, con l'edificio colorato fin dove sei arrivato
  const fuori=(classe,quota,posa,costume,sopra,raggi)=>h('div',{class:'apre fuori-e '+classe},cielo(),raggi&&raw('<i></i>','raggi'),sopra,h('div',{class:'posto-e'},raw(dipinto(W.edificio,quota,{alto:200,titolo:W.nome}),'casa-e'),raw(rally(posa,costume,120),'chi')));
  const pennella=(e,da,a)=>{const c=e.querySelector('.casa-e');if(c&&!calma)colora(c,W.edificio,da,a,{fine:()=>c.classList.add('piena')})};
  const festa=()=>raw(Array.from({length:16},(_,i)=>`<i style="--x:${(i*53)%100}%;--t:${((i*37)%9/4).toFixed(2)}s;--k:${['#ffda48','#85eabe','#8fc5ff','#ffb4c8','#fff'][i%5]}"></i>`).join(''),'coriandoli');
  function fine(fondo){if(info.apertura)return info.apertura.avanti(st.scommessa);if(info.prova)return chiudiProva();for(const p of l.passi)accendi(p);const{fatte=0,tot=info.tot||1,nuova}=registra(fondo),pieno=fatte>=tot,q=n=>Math.max(.001,n/tot*.92),vai=()=>dopo?.vai?dopo.vai():dopo?location.hash=dopo.href:esci();
    const scena=fuori('traguardo',q(nuova?fatte-1:fatte),pieno?'festeggia':'giusto',pieno?null:W.costume,nuova&&festa(),nuova);
    schermo('fine',null,[scena,pagina(h('h1',{},fondo?'Finita, fino in fondo':nuova?pieno?'Hai finito tutte le lezioni':'Un altro po’ di colore':'Ripassata'),h('p',{class:'conta-l'},pieno?`${W.nome}: manca solo la prova del capitolo`:`${W.nome}: ${fatte} ${fatte===1?'lezione':'lezioni'} su ${tot}`),
        h('div',{class:'cambio-idea'},h('small',{},'Prima pensavi'),h('p',{class:'era'},info.prima),h('small',{},'Adesso sai'),h('p',{class:'ora-si'},testo(l.adesso??info.scopri))),
        l.vero&&h('div',{class:'fuori'},h('b',{},'Nella vita vera'),h('p',{},testo(l.vero))),
        pieno&&info.sai?.length&&h('div',{class:'sai'},h('b',{},'Che cosa sai fare adesso'),h('ul',{},info.sai.map(x=>h('li',{},raw(ico('ok',18,3.6)),h('span',{},x))))))],
      ()=>{cta(dopo?dopo.t:'Torna al capitolo',vai,{altre:[!fondo&&l.fondo.length>0&&['Vai più a fondo',attico],dopo&&['Torna al capitolo',esci]]});if(nuova)pennella(scena,q(fatte-1),q(fatte))})}
  // la prova del capitolo e il ripasso: solo domande. Conta il primo tentativo, ma si va avanti sempre con la risposta giusta
  function chiudiProva(){const{tipo,soglia}=info.prova,bene=esiti.filter(e=>!e[1]).length,passa=tipo!=='tetto'||bene>=soglia,rivedi=[...new Set(esiti.filter(e=>e[1]).map(e=>l.passi.find(p=>p.id===e[0]).stanza))];
    segna({tipo,esiti,bene,passa});if(passa)return dopo.vai();
    schermo('fine',null,[fuori('traguardo',.92,'pensa',W.costume),pagina(h('h1',{},'Ci sei quasi'),h('p',{},`${bene===1?'Una giusta':bene+' giuste'} su ${esiti.length} al primo colpo. Per finire di colorare questo posto ne servono ${soglia}.`),
      h('div',{class:'sai'},h('b',{},rivedi.length===1?'Riguarda questa lezione':'Riguarda queste lezioni'),h('ul',{},rivedi.map(t=>h('li',{},raw(ico('va',18,3)),h('span',{},t))))))],()=>cta('Riprova adesso',info.prova.ancora,{altre:[['Torna al capitolo',esci]]}))}
  const entra=poi=>schermo('entrata',null,[fuori('soglia',1,'saluta',W.costume,h('div',{},h('p',{class:'cap-n'},info.dove??`Capitolo ${info.cap} di ${info.capi}`),h('h1',{},info.capitolo))),
    pagina(h('p',{class:'dom'},W.nome),h('p',{},info.storia),info.sai?.length&&h('div',{class:'sai'},h('b',{},'Alla fine sai'),h('ul',{},info.sai.map(x=>h('li',{},raw(ico('va',18,3)),h('span',{},x))))))],()=>cta('Entra',poi));
  // una lezione lunga lasciata a metà: si riparte dalla pagina dov'eri, oppure da capo
  const pagine=(P,ora,tocca)=>h('ol',{class:'pagine-l'},P.map(p=>h('li',{class:fatti.has(p)&&p!==ora?'si':p===ora?'ora':''},h(tocca?'button':'div',tocca?{type:'button',onclick:()=>tocca(p)}:{},h('i',{'aria-hidden':'true'},raw(fatti.has(p)&&p!==ora?ico('ok',17,3.4):`<b>${l.passi.indexOf(p)+1}</b>`)),h('span',{},h('small',{},NOMI[p.k]),h('b',{},testo(p.titolo??p.nome??p.q??p.d?.[0]?.q??NOMI[p.k])))))));
  const riprendi=A=>{const poi=()=>{Object.assign(st,{scommessa:A.d,giusta:A.g,vicino:!!A.v,s:A.s??st.s});coda=l.passi.slice(A.p);oltre()};for(const p of l.passi.slice(0,A.p))accendi(p);palle.forEach((b,i)=>b.classList.toggle('si',fatti.has(passi[i])));
    schermo('entrata',null,[fuori('soglia',.3,'saluta',W.costume,h('div',{},h('p',{class:'cap-n'},`Lezione ${info.i} di ${info.tot}`),h('h1',{},info.titolo))),pagina(h('p',{class:'dom'},'Riprendiamo da dove eri'),pagine(l.passi,l.passi[A.p]))],
      ()=>cta('Riprendi',poi,{altre:[['Ricomincia da capo',()=>{fatti.clear();palle.forEach(b=>b.className='');comincia()}]]}))};
  // rileggere una pagina già fatta: si apre sopra, e quella davanti resta com'era
  const rileggi=()=>{const P=giaFatte();if(!P.length||cambio)return;const lungo=h('div',{class:'lungo'}),via=h('button',{type:'button',class:'lz-t','aria-label':'Torna alla lezione'}),tit=h('b',{class:'lz-tit'},'Rileggi una pagina'),F=h('div',{class:'lz lungo-v rileggi',role:'dialog','aria-modal':'true','aria-label':'Rileggi una pagina già fatta',style:tutta.getAttribute('style'),'data-mondo':W.id,'data-targa':W.targa??''},h('header',{class:'lz-b'},via,tit),lungo);via.innerHTML=ico('chiudi');if(W.notte)F.classList.add('notte');
    const elenco=()=>{tit.textContent='Rileggi una pagina';lungo.replaceChildren(h('div',{class:'lz-c'},pagina(pagine(P,null,mostra))));F.scrollTop=0},torna=()=>{F.remove();tutta.inert=false;rileggiT.focus({preventScroll:true})};
    const mostra=p=>{const S={...st},C=corpo,D=davanti,U=ultima,N=[...piede.childNodes],cl=piede.className;lungo.replaceChildren();st.tutto=true;try{FA[p.k](p)}finally{Object.assign(st,S);corpo=C;davanti=D;ultima=U;piede.className=cl;piede.replaceChildren(...N)}
      tit.textContent=NOMI[p.k];lungo.append(h('div',{class:'lz-c fine'},pagina(P.length>1&&h('button',{type:'button',class:'cta',onclick:elenco},'Un’altra pagina'),h('div',{class:'quieti'},h('button',{type:'button',onclick:torna},'Torna alla lezione')))));F.scrollTop=0};
    via.addEventListener('click',torna);F.addEventListener('keydown',e=>{if(e.key==='Escape'){e.stopPropagation();torna()}});tutta.inert=true;box.append(F);P.length>1?elenco():mostra(P[0]);via.focus({preventScroll:true})};
  const leggi=()=>{st.tutto=true;box.replaceChildren(h('div',{class:'lz lungo-v',style:tutta.getAttribute('style'),'data-mondo':W.id,'data-targa':W.targa??''},h('header',{class:'lz-b'},chiudi,h('b',{class:'lz-tit'},info.titolo)),h('div',{class:'lungo'})));if(W.notte)box.firstChild.classList.add('notte');
    for(const p of l.passi)FA[p.k](p);if(l.piana)FA.piana(l.piana);if(l.tosta)FA.tosta(l.tosta);for(const p of l.fondo)FA[p.k](p);
    box.querySelector('.lungo').append(h('div',{class:'lz-c fine lz-tutto'},pagina(h('div',{class:'cambio-idea'},h('small',{},'Prima pensavi'),h('p',{class:'era'},info.prima),h('small',{},'Adesso sai'),h('p',{class:'ora-si'},testo(l.adesso??info.scopri))),l.vero&&h('div',{class:'fuori'},h('b',{},'Nella vita vera'),h('p',{},testo(l.vero))),nota)))};
  if(info.leggi)return leggi();
  box.replaceChildren(tutta);
  const comincia=()=>{if(!ritorno)return oltre();const q=quesito(ritorno.p,sbagli=>{ritorno.fatto(!sbagli);return['E adesso la nuova',oltre]});
    schermo('usa',null,[cornice(),pagina(h('small',{class:'cartello'},`Torna da «${ritorno.t}»`),q.nodi)],()=>{q.attivo();piede.append(quieti([['Salta',oltre]]))})};
  // chi arriva dalla prima domanda dell'app ha già risposto: riprende dalla spiegazione, passo per passo
  if(info.ripresa){const p=l.passi.find(x=>x.k==='stima');st.scommessa=info.ripresa.detto;st.giusta=num(p.giusto,0,2)+'\u00a0'+p.unita;st.vicino=Math.abs(parseFloat(String(st.scommessa).replace(/\./g,'').replace(',','.'))-p.giusto)<=p.vicino+1e-9;accendi(p);coda=l.passi.filter(x=>x!==p)}
  const A=info.avanzo;info.da==='fondo'?attico():l.uni&&A?.p>0&&l.passi[A.p]&&!info.prova?riprendi(A):info.i===1&&info.storia&&!info.diretto?entra(comincia):comincia();
}
