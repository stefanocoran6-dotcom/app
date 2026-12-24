// La stanza diversa: una trattativa con la bilancia. Chi compra ha dei limiti, e li dice solo quando li superi.
// Nessun numero sta qui: prezzo, tasso, prima offerta, leve, limiti e battute arrivano dai dati della lezione.
import {fmt,riempi} from './conti.js';
import {reso} from './oggetti.js';
import {T as TINTE,vol,tr,rr,el,terra,taglio,fresco} from './mano.js';
const va=(i,n)=>(1-(1+i)**-n)/i;
const tondo=(x,d)=>Math.round((x+Number.EPSILON)*10**d)/10**d;
/* quanto vale oggi un'offerta: a subito, n rate da r, la prima tra q mesi. Si arrotonda a ogni passaggio come nel conto che si vede alla fine:
   così chi lo rifà con la calcolatrice trova gli stessi numeri */
export const conto=(o,i)=>{const senza=tondo(1/i,4),dopo=tondo(senza/(1+i)**o.n,4),uno=tondo(senza-dopo,4),rate=tondo(o.r*uno,2),riport=tondo(rate/(1+i)**(o.q-1),2);return{senza,dopo,uno,rate,riport,v:tondo(o.a+riport,2)}};
export const oggi=(o,i)=>conto(o,i).v;
export const somma=o=>o.a+o.r*o.n;
/* che cosa non va a chi compra, nell'ordine in cui lo dice. Se manca poco lo fa capire */
export const rifiuta=(o,L)=>o.q<L.q?'q':o.n>L.n?'n':o.r>L.r?(o.r<=L.r*1.15?'rq':'r'):o.a>L.a?(o.a<=L.a*1.2?'aq':'a'):null;
const MESI=q=>q===1?'un mese':q===12?'un anno':q+' mesi';

export const patto=T=>{const{h,raw,testo,schermo,cta,foglio,esito,pagina,cornice,scena,corsa,segui,st,info,testata,accendi,finisci,calma,segnaScelta}=T;
  /* la bilancia: a sinistra quello che vendi, a destra quello che ti danno, visto da oggi */
  const bilancia=(cosa,prezzo)=>{const f=reso(cosa),q=Math.min(96/f.w,70/f.h),w=f.w*q,a=f.h*q;
    const catene=tr('M0 0L-45 65M0 0L45 65',TINTE.acciaio[1],2.4),piatto=()=>vol('M-55 64H55Q51 84 24 85H-24Q-51 84 -55 64Z','oro',{luce:[4,4.5],lampo:[-32,70,12,2.4,0]});
    const e=raw(`<svg viewBox="0 4 340 146" role="img" aria-label="La bilancia">${fresco(terra(170,144,60,5)+vol(rr(163.500,30,13,108,6),'viola',{luce:[5,0]})+vol('M124 145Q126 130 148 129H192Q214 130 216 145Z','viola',{luce:[5,4],lampo:[146,133.500,9,2,-6]})+
      `<g class="sx">${catene}<image href="${f.src}" x="${(-w/2).toFixed(1)}" y="${(66-a*f.b).toFixed(1)}" width="${w.toFixed(1)}" height="${a.toFixed(1)}"/>${piatto()}</g><g class="dx">${catene}<g class="soldi"></g>${piatto()}</g>`+
      `<g class="asta">${vol(rr(-101,-5.500,202,11,5.500),'oro',{luce:[0,3]})+vol(el(-96,0,6.500),'corallo',{luce:[1.800,1.800]})+vol(el(96,0,6.500),'corallo',{luce:[1.800,1.800]})+vol(el(0,0,12),'corallo',{luce:[3,3],lampo:[-4,-5,3.600,2,-28]})}</g>`)}</svg>`,'bilancia-p'),q1=s=>e.querySelector(s);
    let ang=0,meta=0,giro;const posa=()=>{const r=ang*Math.PI/180,x=96*Math.cos(r),y=96*Math.sin(r);q1('.asta').setAttribute('transform',`translate(170 32) rotate(${ang.toFixed(2)})`);q1('.sx').setAttribute('transform',`translate(${(170-x).toFixed(1)} ${(32-y).toFixed(1)})`);q1('.dx').setAttribute('transform',`translate(${(170+x).toFixed(1)} ${(32+y).toFixed(1)})`)};
    const pesa=val=>{const n=Math.max(1,Math.min(12,Math.round(val/1000)));q1('.soldi').innerHTML=fresco(Array.from({length:n},(_,k)=>taglio((k%2?14:-14)-16,56-Math.floor(k/2)*8,32,11)).join(''));
      meta=Math.max(-13,Math.min(13,(val-prezzo)/prezzo*95));cancelAnimationFrame(giro);if(calma){ang=meta;return posa()}const passo=()=>{ang+=(meta-ang)*.2;if(Math.abs(meta-ang)<.06)ang=meta;posa();if(ang!==meta&&e.isConnected)giro=requestAnimationFrame(passo)};posa();giro=requestAnimationFrame(passo)};
    return{e,pesa}};

  return p=>{const i=p.i,P=p.prezzo,V=o=>oggi(o,i),righeOfferta=o=>`${o.a?fmt(o.a,'e0')+' subito, poi ':''}${o.n} rate da ${fmt(o.r,'e0')}, la prima tra ${MESI(o.q)}`;
    let gara=st.partite=(st.partite??-1)+1,L=p.limiti[gara%p.limiti.length],O={...p.offerta},forza=p.pazienza,sai={};
    p.titolo=info.titolo;
    // che cosa sa Rally quando gli chiedi aiuto: la proposta sul tavolo, non i limiti nascosti
    p.perRally=()=>`Trattativa. ${p.x}\nProposta sul tavolo: ${righeOfferta(O)}. In tutto ${fmt(somma(O),'e0')}. Oggi vale ${fmt(V(O),'e0')}.\nLo studente deve arrivare a una proposta che oggi vale almeno ${fmt(P,'e0')} e che ${p.chi} accetta.\n${saputo()}\nRegola: ${p.quindi}`;
    const saputo=()=>{const x=[sai.q!=null&&`prima rata non prima di ${MESI(sai.q)}`,sai.n!=null&&`al massimo ${sai.n} rate`,...['r','a'].flatMap(k=>{const n=k==='r'?'al mese':'subito',{si,no}=sai[k]??{};return[si!=null&&`${fmt(si,'e0')} ${n} va bene`,no!=null&&`${fmt(no,'e0')} ${n} è troppo`]})].filter(Boolean);return x.length?`Che cosa sa già di ${p.chi}: ${x.join('; ')}.`:''};
    const bolla=(chi,t)=>h('p',{class:chi?'':'io'},chi&&h('small',{},chi),testo(t));

    /* 1. il messaggio: l'offerta sembra buona */
    const messaggio=()=>{testata();const chat=h('div',{class:'fc'},bolla(p.chi,p.apre)),qui=h('div',{class:'pila'});
      const scelto=(b,firma)=>{for(const x of T2)x.disabled=true;b.classList.add(firma?'no':'si');qui.replaceChildren(esito(firma?'no':'si',testo(firma?p.dopofirma:p.dopoconta)),h('div',{},testo(p.conto)));if(!firma)st.s++;segui(qui);cta('Trattiamo',tavolo)};
      const T2=[[p.firma,true],[p.conta,false]].map(([t,firma])=>h('button',{type:'button',class:'tessera sx',onclick:e=>scelto(e.currentTarget,firma)},t));
      if(st.tutto)return schermo('inizio',p,[scena(),pagina(h('p',{},testo(p.x)),chat,...T2,esito('no',testo(p.dopofirma)),esito('si',testo(p.dopoconta)),h('div',{},testo(p.conto)))],()=>{accordo({a:p.limiti[0].a,r:p.limiti[0].r-20,n:p.limiti[0].n,q:p.limiti[0].q})});
      schermo('inizio',p,[scena(),pagina(h('p',{},testo(p.x)),chat,h('div',{class:'pila'},T2),qui)])};

    /* 2. il tavolo: quattro leve, la bilancia, e uno che dice di no. Sta tutto in una schermata: chi tratta deve vedere insieme le tre cose */
    const tavolo=()=>{const B=bilancia(p.cosa,P),peso=h('b',{}),tutto=h('b',{}),diff=h('b',{}),chat=h('div',{class:'fc detto-p',role:'status'},h('p',{},testo(gara?p.ancora:p.consegna)));
      const aggiorna=()=>{const v=V(O);B.pesa(v);peso.textContent=fmt(v,'e0');tutto.textContent=fmt(somma(O),'e0');const d=Math.round(v)-P;diff.textContent=d<0?`mancano ${fmt(-d,'e0')}`:d?`${fmt(d,'e0')} in più`:'pari';diff.className=d<0?'meno':'piu'};
      // per riproporre bisogna cambiare qualcosa
      let pronta,detta={...O};const uguale=()=>['a','r','n','q'].every(k=>O[k]===detta[k]),pulsante=()=>{leve.hidden=false;pronta=cta(`Proponi a ${p.chi}`,proponi,{fermo:uguale()})},mossa=()=>{aggiorna();if(pronta)pronta.disabled=uguale()};
      const sotto={},leva=k=>{const c=p.leve[k],out=h('output',{}),r=h('input',{type:'range',min:c.min,max:c.max,step:c.step,'aria-label':c.nome,oninput:()=>{O={...O,[k]:+r.value};mostra();mossa()}});sotto[k]=h('small',{});
        const mostra=()=>{r.style.setProperty('--q',(r.value-c.min)/(c.max-c.min)*100+'%');out.textContent=fmt(+r.value,'e0');r.setAttribute('aria-valuetext',out.textContent)};r.value=O[k];mostra();return h('div',{class:'leva riga-l'},h('span',{},c.nome),h('div',{},k==='r'?corsa(r):r),out,sotto[k])};
      const opz={},tasti=(k,nome)=>{const c=p.leve[k],B2=opz[k]=c.opz.map(v=>h('button',{type:'button','aria-pressed':String(v===O[k]),onclick:()=>{O={...O,[k]:v};B2.forEach((b,j)=>b.setAttribute('aria-pressed',String(c.opz[j]===v)));mossa()}},nome(v)));return h('div',{class:'leva riga-l'},h('span',{},c.nome),h('div',{class:'segmenti',role:'group','aria-label':c.nome},B2))};
      const fiato=()=>testata(Array.from({length:p.pazienza},(_,k)=>k<forza),`Pazienza di ${p.chi}: ${forza}`);
      /* quello che scopri resta scritto sotto la sua leva. Le scelte già rifiutate si spengono */
      const nota=()=>{for(const k of['r','a']){const{si,no,quasi}=sai[k]??{};sotto[k].textContent=[si!=null&&`${fmt(si,'e0')} va bene`,no!=null&&`${fmt(no,'e0')} è ${quasi?'un po’ troppo':'troppo'}`].filter(Boolean).join(', ')}
        for(const k of['n','q'])if(sai[k]!=null)opz[k].forEach((b,j)=>{const v=p.leve[k].opz[j],via=k==='n'?v>sai.n:v<sai.q;b.disabled=via&&v!==O[k];b.classList.toggle('mai',via)})};
      const impara=no=>{const fin=no?['q','n','r','a'].indexOf(no[0]):4;for(const k of['r','a'])if(['q','n','r','a'].indexOf(k)<fin&&!(sai[k]?.si>=O[k]))sai[k]={...sai[k],si:O[k]};
        if(no==='q')sai.q=L.q;if(no==='n')sai.n=L.n;const k=no?.[0];if((k==='r'||k==='a')&&!(sai[k]?.no<=O[k]))sai[k]={...sai[k],no:O[k],quasi:no.length>1};nota()};
      const proponi=()=>{const no=rifiuta(O,L),v=V(O),dice=t=>chat.replaceChildren(bolla(p.chi,t)),chiude=(...f)=>{leve.hidden=true;pronta=null;foglio(...f);corpoSu()};detta={...O};impara(no);
        if(!no&&v>=P-.5){dice(p.dice.si);accendi(p);segnaScelta(fmt(v,'e0'));const d=Math.round(v)-P;return chiude('si','Affare fatto!',[testo(`Oggi vale ${fmt(v,'e0')}: ${d?fmt(d,'e0')+' più dell’auto.':'quanto l’auto.'}`)],'Guarda che cosa hai firmato',()=>accordo(detta))}
        forza--;fiato();dice(no?riempi(p.dice[no],{r:O.r,a:O.a,n:O.n,q:L.q,m:L.n}):p.dice.svelto);
        if(forza<=0){st.s--;return chiude('no',p.dice.via,[testo(p.andato)],'Riprova',()=>{forza=p.pazienza;tavolo()})}
        if(no)pulsante();else chiude('no','Aspetta a firmare.',[testo(riempi(p.occhio,{v}))],'Cambia proposta',pulsante)};
      const leve=h('div',{class:'comandi tratta-c'},leva('a'),leva('r'),tasti('n',String),tasti('q',v=>v===12?'1 anno':v===1?'1 mese':v+' mesi')),corpoSu=()=>chat.closest('.lz-c')?.scrollTo({top:0});
      schermo('prova patto-t',p,[h('div',{class:'pagina col','data-patto':String(gara%p.limiti.length)},chat,
        h('div',{class:'banco stretto'},B.e,h('div',{class:'pesa'},h('p',{},h('span',{},'La tua auto'),h('b',{},fmt(P,'e0'))),h('p',{},h('span',{},'Oggi vale'),peso)),h('p',{class:'riga-p'},h('span',{},'In tutto fanno ',tutto),diff)),leve)],()=>{fiato();nota();aggiorna();pulsante()})};

    /* 3. l'accordo: il conto con i numeri tuoi, e quanto vale ogni leva */
    const accordo=o=>{const v=V(o),K=conto(o,i),meglio=V({a:L.a,r:L.r,n:L.n,q:L.q}),e=(x,d=0)=>fmt(x,'e'+d),lista=h('ol',{class:'passetti'}),k=o.q-1;
      const x=(n,d)=>fmt(n,d==null?'x':'n'+d).replace(/,/g,'{,}'),riga=(nome,c,ris)=>`#${nome}|${c?`\\(${c}\\)`:''}|${ris}`,uno=x(1+i);
      const passi=[[`1 € al mese per ${o.n} mesi vale ${e(K.uno,2)}`,['È la strada corta: la fila senza fine, meno la parte che viene dopo.',riga('1 € al mese, senza fine',`1\\div ${x(i)}`,e(K.senza)),riga(`la parte dopo ${o.n} mesi`,`${x(K.senza)}\\div ${uno}^{${o.n}}`,e(K.dopo,4)),riga(`restano ${o.n} mesi`,`${x(K.senza)}-${x(K.dopo,4)}`,e(K.uno,4))]],
        [`Le tue ${o.n} rate da ${e(o.r)}`,[k?'Prima facciamo finta che la prima arrivi tra un mese.':'La prima arriva tra un mese.',riga('moltiplichi per la rata',`${o.r}\\times ${x(K.uno,4)}`,e(K.rate,2))]],
        k>0&&[`Però la prima arriva ${k===1?'un mese':k+' mesi'} più tardi`,[`Dividi per ${fmt(1+i,'x')}, una volta per ogni mese di attesa in più.`,riga('viste da oggi',`${x(K.rate,2)}\\div ${uno}^{${k}}`,e(K.riport,2))]],
        o.a>0&&['Aggiungi quello che arriva subito',['Quei soldi valgono quanto c’è scritto.',riga('le rate, viste da oggi','',e(K.riport,2)),riga('subito','',e(o.a)),`#+oggi vale|sommi le righe|${e(v,2)}`]]].filter(Boolean);
      for(const[t,r]of passi)lista.append(h('li',{},h('b',{},t),h('p',{},testo(r.join('\n')))));
      // una leva alla volta, partendo dal tuo accordo
      const cambi=[['10 € in più al mese',V({...o,r:o.r+10})-v],['12 rate in più',V({...o,n:o.n+12})-v],o.q>1&&[`La prima rata ${o.q===12?'11':'5'} mesi prima`,V({...o,q:1})-v],['100 € subito, alla firma',100]].filter(Boolean).sort((x,y)=>y[1]-x[1]);
      const scheda=(c,t,x)=>h('div',{class:c},h('b',{},t),h('p',{},testo(x))),d=Math.round(v)-P;
      testata();schermo('nome',p,[cornice(),pagina(h('h1',{},d>0?`Venduta: ${e(d)} più del prezzo`:'Venduta, al prezzo giusto'),
        h('div',{class:'ff carta'},h('p',{class:'ff-t'},'Il tuo accordo'),o.a>0&&h('p',{},h('span',{},'Subito'),h('b',{},e(o.a))),h('p',{},h('span',{},`${o.n} rate da ${e(o.r)}, la prima tra ${MESI(o.q)}`),h('b',{},e(o.r*o.n))),h('p',{},h('span',{},'In tutto'),h('b',{},e(somma(o)))),h('p',{class:'tot'},h('span',{},'Oggi vale'),h('b',{},e(v)))),
        meglio-v>60&&h('p',{},testo(`Con questo ${p.chi} si poteva arrivare fino a **${e(meglio)}**: ${L.a?e(L.a)+' subito, poi ':''}${L.n} rate da ${e(L.r)}.`)),
        h('h1',{class:'medio'},`Da dove esce ${e(v)}`),lista,
        h('h1',{class:'medio'},'Quanto vale ogni leva, partendo dal tuo accordo'),h('p',{},'Rifai lo stesso conto cambiando una cosa sola. Questa è la differenza, vista da oggi.'),h('dl',{class:'casi'},cambi.map(([t,x])=>h('div',{},h('dt',{},t),h('dd',{},'+'+e(x))))),
        scheda('quindi','Quindi',p.quindi),scheda('scheda errore','L’errore più comune',p.errore),scheda('scheda trucco','Per ricordarlo',p.trucco))],
        ()=>{accendi(p);if(!st.tutto)cta('Fine',finisci,{altre:[[`Rigioca: ${p.chi} avrà altri limiti`,()=>T.rigioca(p)]]})})};
    // chi rigioca va dritto al tavolo
    if(gara&&!st.tutto)tavolo();else messaggio()}};
