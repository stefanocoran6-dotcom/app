// I cantieri sono una lettura degli esiti di Impara. Nessun secondo registro
// di edifici o di punti da migrare, neanche per gli obiettivi trasversali.
const edifici95=['La torre','Il negozio','L’ufficio','La banca','Il ponte','La casa','Il faro','La Borsa','Il museo','L’università','La stazione','L’osservatorio'];
function quartiere95(c,p,s){
 const righe=c.caps.map(x=>{
  const {v,prossima,fatte,ripasso,c:cap}=statoCap92(x,s,p);
  return {x,n:x.n,totale:v.length,fatte,ripasso,prossima,lezioni:cap.list.length,lette:cap.done,
    finito:!prossima,progresso:fatte/v.length};
 });
 const costruiti=righe.filter(a=>a.finito).length,notte=costruiti===righe.length;
 const attuale=righe.find(a=>a.x===p.prossimo?.x)||righe.find(a=>!a.finito)||righe.at(-1);
 for(const a of righe)a.stato=a.finito?'finito':a===attuale||a.fatte?'cantiere':'lotto';
 return {righe,attuale,costruiti,notte};
}
function Oggi95({nav,s,r,studia}){
 useTick();
 const data=dayKey(),a=K.flActLoad()[data]||{},resto=Math.max(0,(s.settings?.goalMin||10)-(a.min||0));
 const ripasso=s.daily82?.[r.title]?.date===data||a.rev>0||s.ripasso95===data;
 const fatto=a.los>0||s.lezione95===data;
 const stima=s.stime95?.giorno===data||s.caffe95?.giorno===data;
 const ripeti=()=>{
   if(s.daily82?.[r.title]?.date===data)return nav.go('results82');
   const items=dailyItems82(profilo80());
   if(items.length)return avvia80(nav,'Ripasso di oggi',items,{daily82:r.title});
   if(scaduti83(s).length)return nav.go('ripasso83');
   nav.go('ripasso95');
 };
 // Il pulsante principale segue tutte le attività. La scorciatoia
 // «lezione» apre la lezione, anche quando il prossimo impegno è un quiz.
 const leggi=()=>{
   const p=piano91(r,s);
   const l=p.fila.find(e=>e.screen==='lezione')||p.lista.findLast(e=>e.screen==='lezione');
   return l?apriPasso91(nav,r,l):studia();
 };
 const mete=[['ripasso',ripasso,ripeti,History],['lezione',fatto,leggi,Book79],['stima',stima,()=>nav.go('sfida95'),Timer]];
 const prima=mete.findIndex(a=>!a[1]);
 return html`<section class="oggi95" aria-label="Studio di oggi">
  <div><strong>Oggi</strong><small>${resto?plural(resto,'minuto','minuti')+' da fare':'Obiettivo raggiunto'}</small></div>
  ${mete.map(([titolo,fine,apri,icona],i)=>html`<button type="button" class=${fine?'ok95':i===prima?'qui95':''} key=${titolo} onClick=${apri}
    aria-label=${titolo+(fine?' completato oggi':' di oggi')}>
     <span>${fine?Ico(Check,16,3):i===prima?html`<${Coin81} size=${35}/>`:Ico(icona,16)}</span>${titolo}
   </button>`)}
 </section>`;
}
// Anche al primo ingresso, prima che ci siano lezioni da ripassare.
function Ripasso95({nav}){
 const [scelta,vai]=useState(null);
 return html`<${Page79} nav=${nav} title="Ripasso di oggi" tag="Potere d’acquisto" color=${MENTA}>
    <h2>Hai 20 €. Il prezzo di un panino passa da 2 € a 4 €. Quanti ne puoi comprare adesso?</h2>
    <div class="choices79">${[10,5,8].map(n=>html`<${Item79} key=${n} card=${true} color=${scelta===n?MENTA:AZ}
     title=${n+' panini'} selected=${n===scelta} click=${()=>{vai(n);s2set({ripasso95:dayKey()})}}/>`)}</div>
    ${scelta!==null&&html`<div role="status"><h2>${scelta===5?'Esatto!':'Controlla il prezzo di oggi'}</h2>
     <p class="copy79">Dividi i 20 € che hai per i 4 € che spendi per ciascun panino. Oggi ne compri 5, prima ne compravi 10. Se il prezzo raddoppia, con gli stessi soldi compri la metà.</p>
     <button type="button" class="vai91" onClick=${nav.back}>Torna a Impara</button></div>`}
 <//>`;
}

function Pini95({x,y,h=18,tono='#167a5b'}){
 return html`<g transform=${'translate('+x+' '+y+') scale('+h/30+')'} fill=${tono}>
  <path d="M-1.6 0v-8h3.2v8zM0-30l8 14H4l6 10h-20l6-10h-4z"/>
 </g>`;
}
function Fuoco95({x,y,r}){
 return html`<g class="fuoco95" transform=${'translate('+x+' '+y+')'}>
   ${Array.from({length:16},(_,i)=>html`<path key=${i} stroke=${['#ffe873','#a0f4e3','#fff','#fa83ac'][i%4]}
      stroke-width="1.7" stroke-linecap="round" transform=${'rotate('+i*22.5+')'} d=${'M0 5V'+(i%2?r*.62:r)}/>`)}
 </g>`;
}
// Il cielo è un livello separato dal percorso. Il sole resta visibile anche
// scorrendo il panorama fino all'ultimo edificio.
function Cielo95({notte}){
 return html`<svg class="cielo95" viewBox="0 0 400 210" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
   ${notte?html`<g>
    <path d="M350 12a22 22 0 1 0 24 31 26 26 0 0 1-24-31" fill="#fff7d4"/>
    ${Array.from({length:42},(_,i)=>html`<circle key=${i} cx=${i*71%401} cy=${(i*47+i*i)%126} r=${i%4===0?1.4:.8} fill="#fff"/>`)}
    <${Fuoco95} x=${63} y=${44} r=${25}/><${Fuoco95} x=${197} y=${53} r=${30}/><${Fuoco95} x=${292} y=${28} r=${20}/>
   </g>`:html`<g>
    <circle cx="337" cy="45" r="36" fill="#fff7b2"/><circle cx="337" cy="45" r="28" fill="#ffdf72"/>
    <path d="M33 45q3-10 14-7q13-18 25 0q14-3 17 7zM210 27q3-6 10-5q7-11 16 0q11-1 13 5z" fill="#fff"/>
    <path d="M144 54q4 0 7 4q1-5 5-6 M167 43q3 0 6 3q1-4 5-5" fill="none" stroke="#1b2b39" stroke-width="1.7" stroke-linecap="round"/>
   </g>`}
   <path d="M-5 121Q61 47 108 92Q179 36 246 92Q321 38 408 104V210H-5" fill=${notte?'#59529b':'#9aeacb'}/>
   <path d="M-5 96Q79 70 150 112Q229 67 292 102Q346 79 406 102V210H-5" fill=${notte?'#393f80':'#7fe1bc'}/>
   ${[12,28,192,206,289,391].map((x,i)=>html`<${Pini95} key=${x} x=${x} y=${109+i%3*3} h=${i%2?17:24} tono=${notte?'#245375':'#339d7e'}/>`)}
 </svg>`;
}
function Panorama95({q}){
 const {righe,attuale,notte}=q;
 const traccia=useRef(null);
 React.useLayoutEffect(()=>{
   const t=traccia.current,el=t?.querySelector('[data-qui]');
   if(!el)return;
   const centra=()=>{t.scrollLeft=Math.max(0,el.offsetLeft-(t.clientWidth-el.offsetWidth)/2)};
   centra();
   if(typeof ResizeObserver==='undefined')return;
   const ro=new ResizeObserver(centra);ro.observe(t);return ()=>ro.disconnect();
 },[attuale.n,notte]);
 return html`<span class=${'panorama95'+(notte?' sera95':'')} aria-hidden="true">
   <${Cielo95} notte=${notte}/>
   <span class="scorri95" ref=${traccia}>
    <span class="insieme95">
     ${righe.map(a=>html`<span key=${a.n} data-qui=${a===attuale?'si':undefined} class="slot95">
       <svg viewBox="0 0 100 48" class="fondo95" aria-hidden="true">
        <${Pini95} x=${9} y=${23} h=${19}/><${Pini95} x=${19} y=${22} h=${14}/>
        <ellipse cx="50" cy="33" rx="45" ry="5" fill="#116148" opacity=".22"/>
       </svg>
       <span class="sagoma95"><${Edificio95} ...${a} notte=${notte}/></span>
       ${a===attuale&&html`<span class="capo95"><${Operaio95}/></span>`}
     </span>`)}
    </span>
   </span>
 </span>`;
}

function Strada95({righe,altezza:h,notte}){
 const margine=notte?'#242f65':'#14987b',prato=notte?'#296477':'#7fe1bc',chiaro=notte?'#388091':'#98ebca';
 const punti=righe.map((a,i)=>[i%2?316:84,241+142*i]);
 let d='M-10 249 Q38 224 84 232';
 for(let i=1;i<punti.length;i++){
   const [,py]=punti[i-1],[x,y]=punti[i],b=x>200?338:62;
   d+=i===1?' C160 239 338 291 338 '+y:
     ' C'+(400-b)+' '+(py+65)+' '+b+' '+(y-65)+' '+b+' '+y;
 }
 const [x,y]=punti.at(-1);
 d+=' C'+(x>200?338:62)+' '+(y+70)+' 180 '+(h-50)+' 180 '+(h+15);
 return html`<svg stroke-linejoin="round" class="strada95" aria-hidden="true" viewBox=${'0 0 400 '+h}>
   <rect x="0" y="185" width="400" height=${h} fill=${prato}/>
   ${punti.map(([x,y],i)=>html`<g key=${i} transform=${'translate(0 '+y+')'}>
    <ellipse cx=${x} cy="-17" rx="110" ry="38" fill=${chiaro}/>
    <ellipse cx=${x} cy="-23" rx="58" ry="11" fill=${margine} opacity=".35"/>
    <${Pini95} x=${i%2?26:380} y=${-55} h=${44}/><${Pini95} x=${i%2?45:361} y=${-59} h=${29}/>
    <${Pini95} x=${i%2?379:17} y=${-46} h=${32}/>
    <path d="M170-53l15-22h53l-15 22z" fill="#ffdb83" opacity=".8"/>
    ${[0,1,2,3].map(j=>html`<path key=${j} d=${'M'+(194+j*12)+'-75l-15 22'} stroke="#dfa551" stroke-width="3" opacity=".8"/>`)}
    <path d="M166-29q0-7 6-7q6-10 13-1q10-2 10 8" fill="#39b38e"/>
    <circle cx="209" cy="-27" r="3" fill="#fff"/><circle cx="223" cy="-25" r="3" fill="#ff9d86"/><circle cx="217" cy="-20" r="3" fill="#ffed88"/>
    ${i%4===3&&html`<g transform="translate(0 43)">
      <path d="M-20 0Q52 -22 125 0T271 0T420 0" fill="none" stroke="#358b90" stroke-width="54"/>
      <path d="M-20 0Q52 -22 125 0T271 0T420 0" fill="none" stroke="#7fc9fb" stroke-width="48"/>
      <path d="M16-12q5-4 12 0t13 0m260 13q6-4 13 0t13 0" fill="none" stroke="white" stroke-width="2"/>
    </g>`}
   </g>`)}
   <path d=${d} stroke=${margine} stroke-width="33" fill="none"/>
   <path d=${d} stroke="#ffedc0" stroke-width="26" fill="none"/>
   <path d=${d} stroke="#ecb755" stroke-width="2.4" stroke-linecap="round" stroke-dasharray="6 10" fill="none"/>
 </svg>`;
}
function Cammino95({nav,q,c,mio}){
 const {righe,notte,attuale:a}=q,h=252+righe.length*142;
 const ref=useRef(null);
 React.useLayoutEffect(()=>{
   const root=ref.current,nodo=root?.querySelector('[aria-current]');
   if(!root||!nodo)return;
   if(notte){root.scrollTop=0;return}
   const centra=()=>{
    const r=nodo.getBoundingClientRect(),v=root.getBoundingClientRect();
    const spazio=root.clientHeight-(window.innerWidth<600?188:104);
    const delta=r.bottom-(v.top+spazio);
    if(delta>0||r.top<v.top)root.scrollTop+=r.top-v.top-Math.max(4,(spazio-r.height)*.58);
   };
   centra();
   window.addEventListener('resize',centra);
   return ()=>window.removeEventListener('resize',centra);
 },[a.n,notte]);
 function apri(b){
   if(b.finito)return nav.go('edificio95',{code:c.code,n:b.n});
   apri78(nav,b.x);
 }
 return html`<div class=${'mondo95'+(notte?' sera95':'')}>
   <div ref=${ref} class="cammino95" aria-label="Edifici del corso">
    <div class="pianta95" style=${{aspectRatio:'400/'+h}}>
     <${Cielo95} notte=${notte}/><${Strada95} ...${q} altezza=${h}/>
     ${righe.map((b,i)=>html`<button type="button" class=${'edificio95 '+(i%2?'destra95':'sinistra95')+' '+b.stato} key=${b.n}
       aria-current=${a===b?'step':undefined} aria-label=${'Capitolo '+b.n+' · '+b.x.q+(b.finito?' · Completato':a===b?' · In corso':'')}
       style=${{top:((i*142+48)/h*100)+'%'}} onClick=${()=>apri(b)}>
       <span class="casa95" aria-hidden="true"><${Edificio95} ...${b} notte=${notte}/></span>
       ${a===b&&html`<span class="rally95" aria-hidden="true"><${Operaio95}/></span>`}
       <span class="targa95">${b.finito?html`<b>${Ico(b.ripasso?History:Check,13,3)}</b>`:a===b?html`<${Coin81} size=${22}/>`:null}<span>${b.x.q}</span></span>
     </button>`)}
    </div>
    <div class="spazio95"></div>
   </div>
   <div class="targaGrande95">
    ${!mio&&html`<button class="scegli95" onClick=${()=>fissa79(nav,rotta79(c.code))}>Imposta come mio corso</button>`}
    <button class="costruisci95" onClick=${()=>apri(a)}>
     <${Coin81} size=${45}/>
     <span>
       <small>${notte?'Corso completato':a.lette===a.lezioni?'Lezioni finite · Esercizi':a.lette+' di '+lezioni79(a.lezioni)}</small>
       <strong>${a.x.q}</strong>
       <span class="avanza95" role="progressbar" aria-label="Lezioni ed esercizi completati" aria-valuenow=${a.fatte} aria-valuemax=${a.totale} aria-valuemin="0"><i style=${{width:(a.progresso*100)+'%'}}></i></span>
     </span>
     <b>${notte?'Rivedi':'Costruisci'}</b>
    </button>
   </div>
 </div>`;
}
function VistaCorso95({nav,title,c,p,mio,children,vista}){
 const s=useS2();
 const [elenco,cambia]=useState(()=>(vista||s.vista95)==='elenco');
 const seleziona=v=>{cambia(v);s2set({vista95:v?'elenco':'citta'})};
 return html`<div class="o-scr corso95" style=${{background:c.mat.color}}>
   <header class="o-top testata95">
     <${IBtn} d=${D_BACK} label="Indietro" onClick=${nav.back}/>
     <div><small>${c.mat.nome}</small><h1>${title}</h1></div>
     <div class="cambia95" role="group" aria-label="Visualizzazione del corso">
       <button type="button" aria-pressed=${!elenco} onClick=${()=>seleziona(false)}>Città</button>
       <button type="button" aria-pressed=${elenco} onClick=${()=>seleziona(true)}>Elenco</button>
     </div>
   </header>
   ${elenco?html`<div class="page79 elenco95"><div class="o-scroll"><section class="body79">${children}<div class="o-tabpad"></div></section></div></div>`:
     html`<${Cammino95} nav=${nav} c=${c} mio=${mio} q=${quartiere95(c,p,s)}/>`}
   <${TabBar} tab=${nav.tabOrigine||'home'} go=${nav.tab}/>
 </div>`;
}

const competenze95={
 'Ba1-1':['Misurare il potere d’acquisto','Distinguere interesse semplice e composto','Separare rendimento nominale e reale'],
 'Ba1-2':['Ricostruire le entrate e le uscite','Calcolare quanto accantonare per un obiettivo','Stimare per quanti mesi bastano i risparmi'],
 'Ba1-3':['Passare dal lordo al netto in busta paga','Leggere gli scaglioni dell’IRPEF','Confrontare offerte di lavoro con mensilità diverse'],
 'Ba1-4':['Confrontare i costi dei conti correnti','Distinguere carte di debito, credito e prepagate','Scegliere tra bonifico e addebito diretto'],
 'Ba1-5':['Leggere il costo di un prestito','Distinguere TAN e TAEG','Confrontare un mutuo fisso e uno variabile'],
 'Ba1-6':['Confrontare affitto e acquisto','Stimare una rata sostenibile','Includere anticipo e spese nel costo della casa'],
 'Ba1-7':['Distinguere franchigia e massimale','Valutare quali rischi assicurare','Riconoscere un tentativo di phishing'],
 'Bi1-5':['Assegnare i costi con FIFO, LIFO e costo medio','Confrontare inventario periodico e permanente','Verificare il valore finale delle scorte'],
 'Bi2-6':['Ricostruire la variazione della riserva LIFO','Rettificare utile e patrimonio netto per le imposte','Ricalcolare gli indici con i saldi rettificati']
};
function temi95(x){
 const cod=x.corso.code+'-'+x.n;
 if(competenze95[cod])return competenze95[cod];
 const temi=(TEMI78[x.corso.code]?.[x.n-1]||'').split(' · ');
 return [...new Set([...temi,...unitLessons(x.u).map(l=>l.title),...sezione91(x).map(a=>a.titolo),x.q].filter(Boolean))].slice(0,3);
}
function Festa95({nav,code,n}){
 const s=useS2(),c=mappa().corsi[code],q=quartiere95(c,corso94(c,s).p,s),a=q.righe[n-1];
 const torna=()=>{nav.tab('home');nav.go('corso79',{code,vista:'citta'})};
 if(!a?.finito)return html`<${Page79} nav=${nav} title="Cantiere in corso"><button class="vai91" onClick=${torna}>Torna in città</button><//>`;
 const competenze=competenze95[code+'-'+n];
 const recupero=sezione91(a.x).find(e=>statoPasso91(e,s)===2);
 return html`<div class="o-scr festa95">
  <div class="o-scroll"><div class="foglio95">
   <div class="premio95" aria-hidden="true">
     <i></i><span><${Edificio95} n=${n} stato="finito" notte=${q.notte}/></span><b><${Operaio95}/></b>
     ${[0,1,2,3,4,5,6,7,8,9].map(j=>html`<em key=${j} style=${{left:(j%2?70+5*(j%5):j*3+4)+'%',top:(j*43%84+2)+'%',background:[AZ,MENTA,ROSA,'#fff'][j%4],transform:'rotate('+(j*34)+'deg)'}}></em>`)}
   </div>
   <h1>${recupero?'Torniamo sui punti difficili':q.notte?'La città è completa!':edifici95[n-1]+' è in piedi!'}</h1>
   <p>Capitolo ${n} ${recupero?'svolto':'finito'} · ${plural(q.costruiti,'edificio','edifici')} su ${c.caps.length}</p>
   <section>
    <h2>${a.ripasso?'Da ripassare':competenze?'Adesso sai':'Hai studiato'}</h2>
    ${temi95(a.x).map(t=>html`<div key=${t}>${Ico(a.ripasso?History:Check,18,3)}<span>${t}</span></div>`)}
   </section>
   <button class="torna95" onClick=${torna}>Torna in città</button>
   ${recupero?html`<button class="link95" onClick=${()=>apriPasso91(nav,rotta79(code),recupero,true)}>Riprova · ${recupero.titolo} ${Ico(History,16)}</button>`:!q.notte&&html`<button class="link95" onClick=${()=>apri78(nav,q.attuale.x)}>Prossimo lotto · ${edifici95[q.attuale.n-1]} ${Ico(ChevronRight,16)}</button>`}
   <button class="link95" onClick=${()=>apri78(nav,a.x)}>Rivedi «${a.x.q}»</button>
  </div></div>
 </div>`;
}
function apriFesta95(nav,x,replace=false){
 const vai=replace?nav.replace:nav.go;
 vai('edificio95',{code:x.corso.code,n:x.n});
}
function Extra95({nav,x}){
 const finito=capFatto(x),famiglia=x.corso.code==='Ba1'&&[2,3].includes(x.n);
 return html`${finito&&html`<button class="vai91" onClick=${()=>apriFesta95(nav,x)}>Guarda l’edificio completato ${Ico(ChevronRight,19)}</button>`}
   ${famiglia&&html`<${ProvaFamiglia95} nav=${nav}/>`}`;
}
function ProvaFamiglia95({nav}){
 return html`<${Row82} icon=${Wallet} color="#ffd3a0" title="Tre mesi con un solo stipendio" sub="Prova finale · Il conto dei Riva" click=${()=>nav.go('famiglia95')}/>`;
}
