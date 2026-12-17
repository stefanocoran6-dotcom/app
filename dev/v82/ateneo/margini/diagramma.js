// I pulsanti condividono le coordinate normalizzate dei vertici SVG.
// Sugli schermi più stretti l'albero a tre anni scorre dall'alto in basso.
const disegnabile89=m=>m.id==='albero'||m.banca==='alberi'&&m.id!=='offerte';
function Trama89({fig,scelto,seleziona,coperto=false,bersaglio=null}){
 const {fine,livelli,nodo}=fig;
 const ridotto=fine===3;
 const x=i=>ridotto?10+i*80/3:13.6+i*36.4;
 const y=(i,j)=>50+(2*j-i)*(ridotto?12.5:16.5);
 const classi=(i,j)=>i===scelto[0]&&j===scelto[1];
 const legami=[],celle=[];
 const libero=(i,j)=>!coperto||i===fine&&fig.id!=='azioni'&&fig.id!=='caplet'&&fig.id!=='calibra';
 livelli.forEach((col,i)=>col.forEach((el,j)=>{
   const a=nodo(i,j),attivo=classi(i,j),mostra=libero(i,j);
   if(i<fine)for(const h of [j,j+1]){
    const visto=attivo||classi(i+1,h);
    const interrotto=!coperto&&(!el.raggiungibile||el.stop);
    legami.push({i,j,h,visto,interrotto});
   }
   const txt=reticolo89.descrivi(i,j),nascosto=bersaglio&&attivo;
   const val=mostra?reticolo89.euro(a.val):'?',stato=!mostra?(nascosto?'Da trovare':i===fine?'Incasso':'Valore'):!coperto&&!a.raggiungibile?'Escluso':a.label;
   celle.push(html`<button type="button" class=${'nodo89'+(!coperto&&!a.raggiungibile?' spento89':!coperto&&a.stop?' stop89':'')+(attivo?' scelto89':'')} key=${i+'-'+j}
    aria-label=${txt+' · '+a.top+' · '+val+' · '+stato} aria-pressed=${attivo} disabled=${!!bersaglio}
    style=${{'--x':x(i)+'%','--y':y(i,j)+'%','--xt':(12.5+(2*j-i+3)*12.5)+'%','--yt':(12.5+i*25)+'%'}}
    onClick=${()=>seleziona([i,j])}>
    <span>${a.top}</span><strong>${val}</strong><small>${stato}</small>
   </button>`);
 }));
 const tratto=verticale=>html`<svg class=${verticale?'sotto89':'lato89'} aria-hidden="true" focusable="false" viewBox="0 0 100 100" preserveAspectRatio="none">
  ${legami.map(({i,j,h,visto,interrotto},k)=>html`<line key=${k} x1=${verticale?y(i,j):x(i)} x2=${verticale?y(i+1,h):x(i+1)}
   y1=${verticale?12.5+i*25:y(i,j)} y2=${verticale?12.5+(i+1)*25:y(i+1,h)}
   stroke=${interrotto?'#ae6240':visto?'#087370':'#9eb1c5'} strokeWidth=${visto?2.8:1.55} strokeDasharray=${interrotto?'4 4':'none'} vectorEffect="non-scaling-stroke"/>`)}
 </svg>`;
 return html`<div class=${'trama89'+(ridotto?' lunga89':'')} role="group" aria-label="Albero binomiale">
  <div class="date89">${livelli.map((_,i)=>html`<span key=${i} style=${{'--x':x(i)+'%','--yt':(12.5+i*25)+'%'}}>${i?'Anno '+i:'Oggi'}</span>`)}</div>
  <div class="foglio89">${tratto(false)}${ridotto&&tratto(true)}${celle}</div>
 </div>`;
}
function Percorso89({fig,coperto=false,avvio,children}){
 const partenza=fig.id==='caplet'?[2,0]:fig.id==='calibra'?[2,1]:fig.fine===3?[2,1]:[1,1];
 const [pos,vai]=useState(avvio||partenza);
 const [i,j]=pos,a=fig.nodo(i,j);
 const doppio=j>0&&j<i,predecessori=i?[j-1,j].filter(k=>k>=0&&k<i).map(k=>fig.livelli[i-1][k]):[];
 const attivi=predecessori.filter(v=>v.raggiungibile&&!v.stop).length;
 const calcolo=e=>{const el=e.currentTarget.closest('.vista89')?.querySelector('.selezione89');el?.focus({preventScroll:true});el?.scrollIntoView({block:'start'})};
 const taglio=fig.livelli.some(col=>col.some(el=>el.stop&&el.raggiungibile));
 const ultimo=fig.fine;
 const [fase,setFase]=useState(-1);
 const passo=k=>{setFase(k);vai(k===0?[ultimo,0]:k===ultimo?[0,0]:[ultimo-k,0])};
 return html`<div class="vista89">
  <figure class="quadro89">
   <figcaption><strong>${fig.titolo}</strong><span>${fig.sintesi}</span></figcaption>
   <${Trama89} fig=${fig} scelto=${pos} seleziona=${p=>{vai(p);setFase(-1)}} coperto=${coperto}/>
   <div class="legenda89"><span>${fig.id==='azioni'?'Rialzo':'Alto'} · ${reticolo89.percent(fig.q)}</span><span>${fig.id==='azioni'?'Ribasso':'Basso'} · ${reticolo89.percent(1-fig.q)}</span></div>
   ${!coperto&&html`<button type="button" class="vai89" onClick=${calcolo}>Vedi i calcoli · ${reticolo89.descrivi(i,j)} ↓</button>`}
   <p class="istr89">${fig.chiave} ${!coperto&&taglio?'La linea tratteggiata indica che quel percorso si chiude. I valori esclusi sono ipotetici.':''}</p>
  </figure>
  ${children}
  ${coperto?html`<div class="selezione89"><b>${reticolo89.descrivi(i,j)} · ${a.top}</b>
   <p>${i===0?'Da qui partono due rami. Quali dati ti serviranno per tornare a oggi?':doppio?'Conta i due percorsi che si ricongiungono qui. Che cosa dovrebbe succedere perché uno si interrompa?':i===ultimo?'Quale importo conosci già a questa data?':'Tocca un nodo successivo. Quale valore dovresti riportare a oggi?'}</p></div>`:
  html`<div class="selezione89" tabIndex="-1">
   <div class="testa89" aria-live="polite"><b>${reticolo89.descrivi(i,j)}</b><strong>${reticolo89.euro(a.val)}</strong></div>
   ${doppio&&html`<p>${attivi===2?i===2&&fig.id==='percorsi'?'Il contratto arriva qui sia con un rialzo seguito da un ribasso, sia in ordine inverso. Ciascun percorso pesa il 25%. Insieme pesano il 50%.':'Qui arrivano due rami attivi. Le due storie conducono allo stesso stato.':attivi===1?i===2&&fig.id==='percorsi'?'Solo uno dei due percorsi raggiunge il centro con il titolo ancora in vita. Il suo peso è 0,5 × 0,5 = 25%. Sull’altro la banca ha già ricevuto il rimborso.':'Qui confluiscono due rami, ma solo uno è ancora attivo. L’altro si è chiuso con l’esercizio.':'I due rami in entrata sono già chiusi.'}</p>`}
   <p>${a.testo}</p>
   <small>Peso dei percorsi ancora attivi · ${reticolo89.percent(a.peso)}. È un peso di valutazione prima della decisione nel nodo.</small>
   ${i<ultimo&&fig.id!=='azioni'&&html`<small>A e B indicano il ramo alto e quello basso. Il tasso annuo r del nodo entra in formula come numero decimale. ${fig.id==='caplet'?'V è il valore in euro del diritto.':fig.id==='calibra'?'V è il valore in euro prima di passare al nodo precedente.':'V è quanto vale proseguire, M il valore dopo la decisione.'+(fig.tipo==='fisso'?' Qui coincidono.':' K è il prezzo di esercizio di '+reticolo89.euro(fig.k)+'.')}</small>`}
   <div class="conti89">${a.formule.map((tex,k)=>html`<${Equazione84} key=${k} tex=${tex}/>`)}</div>
   <div class="indietro89">
    <button class="link84" type="button" onClick=${e=>{const el=e.currentTarget.closest('.vista89')?.querySelector('.scelto89');el?.focus({preventScroll:true});el?.closest('.trama89')?.scrollIntoView({block:'center'})}}>Torna al nodo ↑</button>
    <button class="link84" type="button" onClick=${()=>passo(fase<0||fase===ultimo?0:fase+1)}>${fase<0||fase===ultimo?'Parti dall’ultima colonna':fase+1===ultimo?'Calcola il prezzo di oggi':'Risali all’anno '+(ultimo-fase-1)} ←</button>
    <small>${fase<0?'Tocca un nodo per vedere i conti.':'Passo '+(fase+1)+' di '+(ultimo+1)+' · Per ogni data puoi esplorare anche gli altri nodi.'}</small>
   </div>
  </div>`}
 </div>`;
}
const tipi89={albero:[['call','Richiamo'],['fisso','Ordinario'],['put','Vendita']],azioni:[['put','Put americana'],['put-eur','Put europea'],['call','Call americana'],['call-eur','Call europea']],caplet:[['caplet','Caplet'],['floorlet','Floorlet']]};
function Albero89({m,d,preview=false,cambia,solo=false,iniziale}){
 const tipi=tipi89[m.id],base=iniziale||tipi?.[0][0]||'call';
 const [modo,scegli]=useState(base);
 const fig=reticolo89.crea(m,d,modo);
 return html`<div class="p84 albero89">
  ${tipi&&!preview&&!solo&&html`<div><div class="tipi89">${tipi.map(([k,label])=>html`<button key=${k} class="opz84" aria-pressed=${k===modo} type="button" onClick=${()=>scegli(k)}>${label}</button>`)}</div>
   ${m.id==='azioni'&&html`<small>L’opzione americana si può esercitare anche prima della scadenza. Quella europea solo alla scadenza.</small>`}
  </div>`}
  <${Percorso89} fig=${fig} coperto=${preview}>
  ${!preview&&!solo&&html`<div class="risultato89" aria-live="polite">
    <div><span>Valore oggi</span><strong>${reticolo89.euro(fig.p)}</strong></div>
    ${fig.ricerca?html`<div><span>OAS</span><strong>${n84(fig.s*10000,3)} pb</strong></div>`:
     fig.libero!=null&&m.id!=='calibra'&&html`<div><span>Valore del diritto</span><strong>${reticolo89.euro(Math.abs(fig.libero-fig.p))}</strong></div>`}
   </div>`}
  ${cambia&&html`<div class="tipi89">
     ${m.id==='albero'&&html`<button type="button" class="opz84" onClick=${()=>{cambia({...m.esempio,k:105});scegli('call')}}>Prova K a 105 €</button>`}
     ${m.id==='percorsi'&&html`<button type="button" class="opz84" onClick=${()=>cambia({...m.esempio,k:104})}>Prova K a 104 €</button>`}
     ${m.id==='spread'&&html`<button type="button" class="opz84" onClick=${()=>cambia({...m.esempio,sigma:35})}>Volatilità al 35%</button>`}
     <button type="button" class="link84" onClick=${()=>{cambia(m.esempio);scegli(base)}}>Ripristina i dati iniziali</button>
    </div>`}
  <//>
  ${cambia&&html`<div class="comandi84 leve89">${m.leve.map(([k,label,min,max,step,u])=>html`<label key=${k}><b>${label} · ${n84(d[k])} ${u}</b>
    <input type="range" min=${min} max=${max} step=${step} value=${d[k]} aria-label=${label} onInput=${e=>cambia({...d,[k]:+e.target.value})}/></label>`)}
    ${modo!==base&&html`<small>Hai cambiato contratto per il confronto. Lo svolgimento completo della lezione si riferisce a «${tipi[0][1]}».</small>`}
  </div>`}
 </div>`;
}
