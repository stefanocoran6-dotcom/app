// Le lezioni scritte per intero, da provare un passo alla volta.
const num=(n,d=0,m=d)=>n.toLocaleString('it-IT',{minimumFractionDigits:d,maximumFractionDigits:m,useGrouping:true});
const eur=(n,d=2)=>num(n,d)+'\u00a0€';
const N=x=>{const t=1/(1+.2316419*Math.abs(x)),p=.3989422804014327*Math.exp(-x*x/2)*t*(.31938153+t*(-.356563782+t*(1.781477937+t*(-1.821255978+t*1.330274429))));return x>0?1-p:p};
const bs=(S,K,r,s,T)=>{const a=(Math.log(S/K)+(r+s*s/2)*T)/(s*Math.sqrt(T)),b=a-s*Math.sqrt(T);return S*N(a)-K*Math.exp(-r*T)*N(b)};
const crr=(S,K,r,s,T,n)=>{const dt=T/n,u=Math.exp(s*Math.sqrt(dt)),d=1/u,R=Math.exp(r*dt),q=(R-d)/(u-d);
  let v=Array.from({length:n+1},(_,j)=>Math.max(S*u**j*d**(n-j)-K,0));
  for(let i=n;i>0;i--)v=Array.from({length:i},(_,j)=>(q*v[j+1]+(1-q)*v[j])/R);return v[0]};
const CALL=bs(100,100,.05,.2,1);

// disegni: sempre su fondo chiaro, con i colori dell'app
const G='#ffda48',M='#85eabe',A='#8fc5ff',L='#cebcff',C='#ffab8a',B='#191b21';
const sv=(w,h,b,lab)=>`<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${lab}"><g stroke="${B}" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round" fill="none">${b}</g></svg>`;
const tx=(x,y,t,o='')=>`<text x="${x}" y="${y}" stroke="none" ${o}>${t}</text>`;
const fine='text-anchor="end"',mezzo='text-anchor="middle"',tenue='style="font-weight:560;fill:#4b5670"';

const tazzine=(n,anima)=>{let b='';
  for(let i=0;i<100;i++){const on=i<n;b+=`<g transform="translate(${5+(i%10)*30} ${4+Math.floor(i/10)*24})" ${on?'':`opacity=".17"${anima?` class="via" style="animation-delay:${300+(i-n)*30}ms"`:''}`}><path d="M2 3h15v7a6 6 0 0 1-6 6H8a6 6 0 0 1-6-6z" fill="${G}"/><path d="M17 5h2a3.2 3.2 0 0 1 0 6.4h-2.4"/></g>`}
  return sv(302,244,b,`${n} tazzine piene su 100`)};
const cartellino=()=>{const r=(y,p,v,lab)=>{const w=p*2.5,t=v*2.5;return tx(5,y,lab,tenue)+`<rect x="4" y="${y+7}" width="${w}" height="32" rx="7" fill="${M}"/>`+tx(16,y+28,p+' €')+(v?`<rect x="${4+w}" y="${y+7}" width="${t}" height="32" rx="7" stroke-dasharray="5 5"/>`+tx(4+w+t+7,y+28,'−'+v+' €'):'')};
  return sv(310,196,r(16,100,0,'prezzo pieno')+r(80,80,20,'dopo il primo sconto')+r(144,72,8,'alla cassa'),'Il prezzo passa da 100 a 80 e poi a 72 euro')};
const barre=()=>{const k=184/55.125;return sv(316,136,[[50,0,'50 €'],[50,2.5,'52,50 €'],[50,5.125,'55,13 €']].map(([a,b,v],i)=>{const y=6+i*44;
  return tx(2,y+22,'Anno '+(i+1))+`<rect x="60" y="${y}" width="${a*k}" height="33" fill="${A}"/>`+(b?`<rect x="${60+a*k}" y="${y}" width="${b*k}" height="33" fill="${G}"/>`:'')+tx(60+(a+b)*k+9,y+22,v)}).join(''),'Interessi dei primi tre anni: 50, 52,50 e 55,13 euro')};
const carro=(x,fuori)=>`<g transform="translate(${x} 34)"><path d="M4 6h15l15 62h70"/><path d="M22 18h92l-11 40H32z" fill="#fff"/>${[[36,32],[56,32],[76,32],[46,14],[66,14]].map(([a,b],i)=>`<rect x="${a}" y="${b+4}" width="19" height="18" rx="3" fill="${[M,G,A,L,C][i]}"/>`).join('')}<circle cx="46" cy="79" r="7" fill="#fff"/><circle cx="93" cy="79" r="7" fill="#fff"/>${fuori?`<rect x="118" y="67" width="19" height="18" rx="3" fill="${C}"/>`:`<rect x="86" y="18" width="19" height="18" rx="3" fill="${C}"/>`}</g>`;
const carrelli=()=>sv(330,214,tx(8,20,'Conto A')+carro(0,false)+tx(8,148,'hai 102 €')+tx(8,168,'il carrello costa 101 €',tenue)+tx(8,194,'avanza 1 €')
  +'<path d="M165 8v198" stroke-width="1.4" stroke-dasharray="4 5"/>'+tx(180,20,'Conto B')+carro(172,true)+tx(180,148,'hai 105 €')+tx(180,168,'il carrello costa 106 €',tenue)+tx(180,194,'manca 1 €'),'Con il conto A il carrello si riempie e avanza un euro. Con il conto B manca un euro e un pacco resta fuori');
const strade=()=>sv(340,186,`<path d="M62 92 164 40M62 92l102 52" stroke-width="3"/>`+[[40,92,'100 €',G],[186,38,'120 €',M],[186,146,'80 €',C]].map(([x,y,t,c])=>`<rect x="${x-30}" y="${y-17}" width="60" height="34" rx="17" fill="${c}"/>`+tx(x,y+5,t,mezzo)).join('')
  +tx(228,34,'la compri a 100 €')+tx(228,53,'risparmi 20 €',tenue)+tx(228,142,'non la compri')+tx(228,161,'0 €',tenue),'La bici parte da 100 euro e può salire a 120 o scendere a 80');
const curva=S=>{const X=s=>30+(s-60)/80*286,Y=v=>178-v/45*160;let d='';for(let s=60;s<=140;s+=2)d+=(d?'L':'M')+X(s).toFixed(1)+' '+Y(bs(s,100,.05,.2,1)).toFixed(1);const v=bs(S,100,.05,.2,1);
  return sv(330,214,`<path d="${d}L${X(140)} ${Y(0)}L${X(60)} ${Y(0)}z" fill="${L}" stroke="none" opacity=".55"/><path d="M30 178h290" stroke-width="2"/><path d="${d}" stroke-width="3.2"/><path d="M${X(S)} 178V${Y(v)}" stroke-dasharray="4 5" stroke-width="1.6"/><circle cx="${X(S)}" cy="${Y(v)}" r="8" fill="${G}"/>`
   +[80,100,120].map(s=>tx(X(s),196,s+' €',mezzo+' '+tenue)).join('')+tx(X(S)-13,Y(v)-9,eur(v),fine)+tx(30,18,'quanto vale il diritto',tenue)+tx(320,211,'prezzo della bici',fine+' '+tenue),`Con la bici a ${num(S)} euro il diritto vale ${num(v,2)} euro`)};
const albero=()=>{let b='';[[1,58,'un bivio','12,16 €'],[2,166,'due bivi','9,54 €'],[4,274,'quattro bivi','9,97 €']].forEach(([n,cx,t,v])=>{const w=84/n,q=[0,34,28,0,17][n],x0=cx-42,P=(i,j)=>[x0+i*w,80-(i-2*j)*q];
   for(let i=0;i<n;i++)for(let j=0;j<=i;j++){const p=P(i,j);for(const e of[P(i+1,j),P(i+1,j+1)])b+=`<path d="M${p}L${e}" stroke-width="2"/>`}
   for(let i=0;i<=n;i++)for(let j=0;j<=i;j++){const p=P(i,j);b+=`<circle cx="${p[0]}" cy="${p[1]}" r="${n===4?4.6:6}" fill="${i===n?M:i?'#fff':G}"/>`}
   b+=tx(cx,184,t,mezzo+' '+tenue)+tx(cx,203,v,mezzo)});return sv(332,210,b,'Con un bivio il diritto vale 12,16 euro, con due 9,54, con quattro 9,97')};
const pacco=g=>{const q=g/500,h=118*q;return sv(300,196,`<path d="M52 34h84l8 14v132a8 8 0 0 1-8 8H52a8 8 0 0 1-8-8V48z" fill="#fff"/><path d="M46 ${186-h}h96v${h-6}a6 6 0 0 1-6 6H52a6 6 0 0 1-6-6z" fill="#a9714b"/><path d="M44 48h100M52 34v-9h84v9"/>`+tx(94,16,num(g)+' g',mezzo)
   +`<path d="M176 62h84l16 18-16 18h-84z" fill="${G}"/>`+tx(217,85,'6 €',mezzo)+tx(176,130,'al chilo',tenue)+`<text x="176" y="156" stroke="none" style="font-size:22px">${eur(6000/g)}</text>`,`Pacco da ${g} grammi a 6 euro, cioè ${num(6000/g,2)} euro al chilo`)};
const composto=n=>{let b='<path d="M4 186h308"/>';for(let i=1;i<=30;i++){const k=172/4322,x=6+(i-1)*10.2,y1=1000*k,y2=50*i*k,y3=(1000*1.05**i-1000-50*i)*k,o=i<=n?1:.14;
   b+=`<g opacity="${o}" stroke-width="1.1"><rect x="${x}" y="${186-y1}" width="8.4" height="${y1}" fill="${M}"/><rect x="${x}" y="${186-y1-y2}" width="8.4" height="${y2}" fill="${A}"/><rect x="${x}" y="${186-y1-y2-y3}" width="8.4" height="${y3}" fill="${G}"/></g>`}
   return sv(316,206,b+tx(6,203,'anno 1',tenue)+tx(312,203,'anno 30',fine+' '+tenue),`Dopo ${n} anni il conto arriva a ${num(1000*1.05**n)} euro`)};
const ventaglio=s=>{const Y=p=>100-Math.log(p/100)*150,su=100*Math.exp(s),giu=100*Math.exp(-s);
   return sv(330,206,`<path d="M34 100 262 ${Y(su)}V100z" fill="${M}"/><path d="M34 100h228V${Y(giu)}z" fill="#e4e8f0"/><path d="M20 100h242" stroke-dasharray="4 5" stroke-width="1.6"/><circle cx="34" cy="100" r="8" fill="${G}"/>`+tx(4,84,'100 €')+tx(270,Y(su)+5,num(su)+' €')+tx(270,Y(giu)+5,num(giu)+' €')+tx(4,196,'oggi',tenue)+tx(262,196,'tra un anno',fine+' '+tenue),`Il prezzo tra un anno sta quasi sempre tra ${num(giu)} e ${num(su)} euro`)};
const bivi=(ix,V)=>{const X=i=>34+i*34.5,Y=v=>174-(v-9.2)/3.3*156;let l='',b=`<path d="M22 ${Y(CALL)}h292" stroke="#46a37f" stroke-width="2.4" stroke-dasharray="6 5"/>`+tx(314,Y(CALL)-8,'10,45',fine);
   for(let i=0;i<=ix;i++)l+=(l?'L':'M')+X(i)+' '+Y(crr(100,100,.05,.2,1,V[i]));b+=`<path d="${l}"/>`;
   for(let i=0;i<=ix;i++)b+=`<circle cx="${X(i)}" cy="${Y(crr(100,100,.05,.2,1,V[i]))}" r="${i===ix?8:5}" fill="${i===ix?G:'#fff'}"/>`;
   return sv(330,204,b+V.map((n,i)=>tx(X(i),198,n,mezzo+(i===ix?'':' '+tenue))).join(''),`Con ${V[ix]} bivi il diritto vale ${num(crr(100,100,.05,.2,1,V[ix]),2)} euro`)};

const LEG={barre:[[A,'dai 1.000 €'],[G,'dagli interessi di prima']]};
const FIG={tazzine:f=>tazzine(f.restano,true),cartellino,barre,carrelli,strade,curva:()=>curva(100),albero};

// le leve: che cosa si vede e quando l'obiettivo è raggiunto
const LEVE={
  caffe:n=>({f:tazzine(Math.floor(100/1.03**n)),v:[['Un caffè costa',eur(1.03**n)],['Ne compri',num(Math.floor(100/1.03**n))]],ok:Math.floor(100/1.03**n)<50,o:n===1?'1 anno':n+' anni'}),
  pacco:g=>({f:pacco(g),v:[['Paghi',eur(6,0)],['Al chilo',eur(6000/g)]],ok:g===400,o:g+' g'}),
  composto:n=>{const a=50*n,b=1000*1.05**n-1000-a;return{f:composto(n),v:[['I soldi messi',eur(1000,0)],['Interessi su quelli',eur(a,0)],['Interessi sugli interessi',eur(b,0)]],ok:b>a,o:n===1?'1 anno':n+' anni',leg:[[M,'i soldi messi'],[A,'interessi su quelli'],[G,'interessi sugli interessi']]}},
  balla:s=>{const c=bs(100,100,.05,s/100,1);return{f:ventaglio(s/100),v:[['Il diritto vale',eur(c)]],ok:c>14,o:s+'%',nota:'Circa due volte su tre la bici finisce dentro il ventaglio. La parte verde la sfrutti, quella grigia la ignori.'}},
  bici:s=>{const c=bs(s,100,.05,.2,1),d=c-CALL;return{f:curva(s),v:[['Il diritto vale',eur(c)],['Rispetto a prima',(d>.004?'+':d<-.004?'−':'')+eur(Math.abs(d))]],ok:c<CALL/2,o:s+' €'}},
  bivi:(n,ix,V)=>{const c=crr(100,100,.05,.2,1,n),e=Math.abs(c-CALL);return{f:bivi(ix,V),v:[['Il diritto vale',eur(c)],['Differenza da 10,45',num(e*100)+' cent']],ok:e<.05,o:n===1?'1 bivio':n+' bivi'}}
};
const NOMI=['Stima','Disegno','Mani','Domanda','Parola e formula','Perché è vera','Quando non vale','Spiegalo a Rally'];

export function prova({box,l,capo,h,testo,formula,nota,dopo}){
  const P=[...l.passi,...l.fondo],sez=[],st={s:null,tutto:false,finita:false};
  const mat=(t,c='m')=>{const e=formula(t);e.className=c;return e};
  const luce=h('div',{class:'avanza',role:'img','aria-label':'Otto passi: cinque per tutti, tre a fondo'},NOMI.map((_,i)=>h('i',{class:i>4?'f':''})));
  const corpo=h('div',{}),fineBox=h('div',{});
  const accendi=i=>luce.children[i].classList.add('si');
  const porta=e=>{e.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth',block:'start'});e.focus({preventScroll:true})};
  const apri=(i,muovi=true)=>{
    if(!sez[i]){const s=h('section',{class:'passo'+(i>4?' f':''),tabindex:'-1'},h('h3',{},(i>4?'A fondo, ':'')+`${i+1}. ${NOMI[i]}`));
      sez[i]=s;const poi=sez.slice(i+1).find(Boolean);poi?poi.before(s):corpo.append(s);
      s.append(...FA[P[i].k](P[i],i).flat().filter(Boolean))}
    if(muovi)porta(sez[i])};
  const oltre=i=>{accendi(i);apri(i+1)};
  const tasto=(t,f,c='b')=>h('button',{type:'button',class:c,onclick:f},t);
  const figura=(s,leg)=>{const e=h('div',{class:'fig'}),d=h('div',{});d.innerHTML=s;e.append(d);if(leg)e.append(h('div',{class:'leg'},leg.map(([c,t])=>h('span',{},h('b',{style:'background:'+c}),t))));return e};
  const esito=(c,...f)=>h('div',{class:'esito '+c,role:'status'},f.map(x=>h('p',{},x)));
  const scegli=(p,opz,giusta,cb)=>{const g=h('div',{class:'opz'});g.append(...opz.map((o,j)=>h('button',{type:'button',onclick:e=>cb(j,e.currentTarget,g)},o)));return g};

  const FA={
    stima(p,i){
      const spazio=h('div',{}),avanti=()=>h('div',{class:'tasti'},tasto('Continua',()=>oltre(i)));
      const primo=[h('p',{},testo(p.x)),p.fig&&h('div',{class:'fig'},tabella(p.fig.righe)),h('p',{class:'dom'},p.q)];
      if(p.opz){
        const chiudi=(j,g)=>{[...g.children].forEach((b,z)=>{b.disabled=true;if(z===p.giusto)b.classList.add('si');else if(z===j)b.classList.add('no')});
          spazio.replaceChildren(esito('si',j===p.giusto?[h('b',{},'Ci hai preso! '),...testo(p.dopo)]:testo(p.dopo)),...(st.tutto?[]:[avanti()]))};
        const g=scegli(p,p.opz,p.giusto,(j,_,g)=>{st.s=p.opz[j][0].toLowerCase()+p.opz[j].slice(1);accendi(i);chiudi(j,g)});
        if(st.tutto)chiudi(-1,g);spazio.style.cssText='display:grid;gap:14px';return[primo,g,spazio]}
      const d=p.step<1?1:0,out=h('output',{},'?'),r=h('input',{type:'range',min:p.min,max:p.max,step:p.step,value:p.min,'aria-label':'La tua stima',oninput:()=>{out.textContent=num(+r.value,0,d)+'\u00a0'+p.unita;b.disabled=false}});
      const chiudi=()=>{r.disabled=true;b.hidden=true;const v=+r.value,ok=!st.tutto&&Math.abs(v-p.giusto)<=p.vicino;
        spazio.replaceChildren(esito('si',ok?[h('b',{},'Ci hai preso! '),...testo(p.dopo)]:testo(p.dopo)),...(st.tutto?[]:[avanti()]))};
      const b=tasto('Blocca la stima',()=>{st.s=num(+r.value,0,d);accendi(i);chiudi()});b.disabled=true;spazio.style.cssText='display:grid;gap:14px';
      if(st.tutto){r.value=p.giusto;out.textContent=num(p.giusto,0,2)+' '+p.unita;chiudi()}
      return[primo,h('div',{class:'leva'},h('label',{},'La tua stima',out),r),h('div',{class:'tasti'},b),spazio]},
    disegno(p,i){
      const altro=esito('',testo(p.altro));altro.hidden=!st.tutto;
      return[figura(FIG[p.fig.t](p.fig),LEG[p.fig.t]),h('p',{},testo(p.x)),altro,!st.tutto&&h('div',{class:'tasti'},tasto('Ho capito',()=>oltre(i)),tasto('Spiegamelo in un altro modo',()=>{altro.hidden=false},'q'),tasto('Lo so già',()=>{accendi(i);accendi(i+1);apri(i+2)},'q'))]},
    mani(p,i){
      const spazio=h('div',{style:'display:grid;gap:14px'}),testa=[h('p',{},testo(p.x)),h('p',{class:'dom'},p.meta)];
      const salta=!st.tutto&&!p.scene&&h('div',{class:'tasti'},tasto('Lo so già',()=>oltre(i),'q'));
      const fatto=()=>{if(spazio.firstChild)return;accendi(i);salta&&salta.remove();spazio.append(esito('si',testo(p.fatto)),...(st.tutto?[]:[h('div',{class:'tasti'},tasto('Continua',()=>oltre(i)))]))};
      if(p.scene){let giuste=0;const ul=h('ul',{class:'scene'},p.scene.map(([t,g,perche])=>{const frase=h('p',{hidden:true},perche),li=h('li',{},h('b',{},t));
          const due=p.secchi.map((n,j)=>h('button',{type:'button',onclick:e=>{if(j===g){due.forEach(b=>b.disabled=true);e.currentTarget.classList.add('si');frase.hidden=false;if(++giuste===p.scene.length)fatto()}else{e.currentTarget.classList.add('no');e.currentTarget.disabled=true}}},n));
          if(st.tutto){due.forEach((b,j)=>{b.disabled=true;b.classList.add(j===g?'si':'no')});frase.hidden=false}
          li.append(...due,frase);return li}));
        if(st.tutto)fatto();return[testa,ul,spazio]}
      const V=p.leva.valori,fig=h('div',{class:'fig'}),disegno=h('div',{}),out=h('output',{}),val=h('dl',{class:'valori'}),piede=h('div',{class:'leg'});fig.append(disegno,piede);
      const r=h('input',{type:'range',min:V?0:p.leva.min,max:V?V.length-1:p.leva.max,step:V?1:p.leva.step,value:V?V.indexOf(p.leva.da):p.leva.da,'aria-label':p.leva.nome,oninput:()=>muovi(true)});
      const muovi=vero=>{const ix=+r.value,x=V?V[ix]:ix,R=LEVE[p.leva.m](x,ix,V);disegno.innerHTML=R.f;out.textContent=R.o;r.setAttribute('aria-valuetext',R.o);
        val.replaceChildren(...R.v.map(([a,b])=>h('div',{},h('dt',{},a),h('dd',{},b))));
        if(R.leg)piede.replaceChildren(...R.leg.map(([c,t])=>h('span',{},h('b',{style:'background:'+c}),t)));else if(R.nota)piede.textContent=R.nota;piede.hidden=!R.leg&&!R.nota;
        if(vero&&R.ok)fatto()};
      if(st.tutto){for(const x of V?V.keys():Array.from({length:(p.leva.max-p.leva.min)/p.leva.step+1},(_,z)=>p.leva.m==='bici'?p.leva.max-z:p.leva.m==='pacco'?p.leva.max-z*p.leva.step:p.leva.min+z*p.leva.step)){if(LEVE[p.leva.m](V?V[x]:x,x,V).ok){r.value=x;break}}}
      muovi(false);if(st.tutto)fatto();
      return[testa,fig,h('div',{class:'leva'},h('label',{},p.leva.nome,out),r),val,salta,spazio]},
    domanda(p,i){
      const spazio=h('div',{style:'display:grid;gap:14px'});let sbagli=0;
      const giusta=p.opz.findIndex(o=>o[1]),chiudi=g=>{[...g.children].forEach((b,j)=>{b.disabled=true;if(j===giusta)b.classList.add('si')})};
      const g=scegli(p,p.opz.map(o=>o[0]),giusta,(j,b,g)=>{
        if(j===giusta){accendi(i);chiudi(g);spazio.replaceChildren(esito('si',[h('b',{},sbagli?'Adesso sì. ':'Giusto. '),...testo(p.giusto)]),h('div',{class:'tasti'},tasto('Continua',()=>oltre(i))))}
        else{b.disabled=true;b.classList.add('no');sbagli++;spazio.replaceChildren(esito('no',testo(p.opz[j][2]),sbagli===1?[h('b',{},'Un indizio. '),p.indizio]:'Ne resta una.'))}});
      if(st.tutto){chiudi(g);spazio.append(esito('si',testo(p.giusto)),...p.opz.filter(o=>!o[1]).map(o=>esito('no',[h('b',{},`«${o[0]}» `),...testo(o[2])])),esito('',[h('b',{},'L’indizio. '),p.indizio]))}
      return[h('p',{class:'dom'},p.q),g,spazio]},
    formula(p,i){
      accendi(i);
      return[h('h4',{},p.nome),h('p',{},testo(p.x)),
        h('dl',{class:'forme'},p.righe.map(([a,t])=>h('div',{},h('dt',{},a),h('dd',{},mat(t))))),
        h('dl',{class:'lettere'},p.simboli.flatMap(([s,t])=>{const c=s.replace(/\\[a-z]+/gi,'x').length>4?'largo':null;return[h('dt',{class:c},mat(s,'')),h('dd',{class:c},testo(t))]})),
        esito('si',testo(p.ritorno.replace('{s}',st.s??'…'))),
        !st.tutto&&h('div',{class:'tasti'},tasto('Lezione finita',()=>chiusura()),tasto('A fondo: perché è vera?',()=>apri(5),'b l'))]},
    perche(p,i){return[h('h4',{},p.titolo),h('p',{},h('b',{},'Vale se:')),h('ol',{class:'vale'},p.vale.map(v=>h('li',{},testo(v)))),h('p',{},h('b',{},'Un passaggio alla volta:')),
        h('ol',{class:'passaggi'},p.passaggi.map(([t,x])=>h('li',{},mat(t),h('span',{class:'t'},testo(x))))),
        esito('',[h('b',{},'Controllo. '),...testo(p.prova)],[h('b',{},'Caso limite. '),...testo(p.limite)]),p.anche&&h('p',{},testo(p.anche)),
        !st.tutto&&h('div',{class:'tasti'},tasto('Continua',()=>oltre(i),'b l'))]},
    quandono(p,i){return[h('h4',{},p.titolo),h('p',{},testo(p.x)),h('dl',{class:'casi'},p.righe.map(([a,b])=>h('div',{},h('dt',{},testo(a)),h('dd',{},b)))),h('p',{},testo(p.nota)),
        !st.tutto&&h('div',{class:'tasti'},tasto('Continua',()=>oltre(i),'b l'))]},
    spiega(p,i){
      const una=(et,q,chiama,cose)=>{const u=h('div',{hidden:!st.tutto,style:'display:grid;gap:8px'},cose),b=tasto(chiama,()=>{u.hidden=false;b.hidden=true},'q');b.hidden=st.tutto;b.style.justifySelf='start';return h('div',{class:'chiedi'},h('small',{},et),h('p',{class:'dom'},q),b,u)};
      return[h('p',{},'Rispondi ad alta voce, come a un amico che non ne sa niente. Poi confronta.'),
        p.d.map(([et,q,g])=>una(et,q,'Ho risposto, confronta',[h('p',{},'Hai detto queste cose?'),h('ul',{},g.map(x=>h('li',{},x)))])),
        una('Un esercizio',p.es.q,'Mostra il risultato',[mat(p.es.tex),h('p',{},h('b',{},p.es.ris+(/[.?!]$/.test(p.es.ris)?'':'.')),' ',p.es.x)]),
        !st.tutto&&h('div',{class:'tasti'},tasto('Ho finito',()=>{accendi(i);chiusura(true)},'b l')),
        h('p',{class:'fonti'},'Fonti: ',l.fonti.map(([t,u],j)=>[j?'; ':'',h('a',{href:u,target:'_blank',rel:'noopener noreferrer'},t)]).flat())]}
  };
  const tabella=R=>h('table',{style:'width:100%;border-collapse:collapse;font-weight:650'},h('thead',{},h('tr',{},R[0].map(c=>h('th',{style:'text-align:start;padding:4px 6px;font-weight:600;color:#4b5670'},c)))),h('tbody',{},R.slice(1).map(r=>h('tr',{style:'border-top:1.5px solid #dbe2ee'},r.map((c,j)=>j?h('td',{style:'padding:9px 6px;font-size:21px;font-weight:760'},c):h('th',{style:'text-align:start;padding:9px 6px'},c))))));
  function chiusura(fondo){st.finita=true;
    fineBox.replaceChildren(h('section',{class:'fine',tabindex:'-1'},h('h4',{},fondo?'Finita, anche a fondo':'Lezione finita'),
      h('p',{},fondo?'Adesso sai anche perché è vera e quando non vale.':'La parte a fondo resta qui, per quando ne hai voglia.'),
      h('div',{class:'tasti'},!fondo&&!sez[5]?tasto('A fondo: perché è vera?',()=>{fineBox.replaceChildren();apri(5)},'b l'):null,dopo&&h('a',{class:'b',style:'background:#fff',href:dopo.href},dopo.t))),
      h('div',{style:'display:grid;gap:12px;margin-top:22px'},h('p',{},'Qualcosa non ti convince? Segnala qui e la ritrovi in Note.'),nota));
    porta(fineBox.firstChild)}
  const tutto=()=>{st.tutto=true;st.s??=null;corpo.replaceChildren();sez.length=0;P.forEach((_,i)=>{apri(i,false);accendi(i)});bottone.hidden=true;
    fineBox.replaceChildren(h('div',{style:'display:grid;gap:12px;margin-top:22px'},h('p',{},'Qualcosa non ti convince? Segnala qui e la ritrovi in Note.'),nota));porta(sez[0])};
  const bottone=tasto('Mostra tutta la lezione',tutto,'q');bottone.style.padding='0';
  box.replaceChildren(capo,luce,bottone,corpo,fineBox);
  apri(0,false);
}
