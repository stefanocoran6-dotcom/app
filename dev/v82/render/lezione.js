// L’interesse composto. Anche gli aiuti facoltativi usano il salvataggio
// della lezione e non contribuiscono al punteggio delle prove.
const saldoComposto95=(n,tasso=.05)=>1000*(1+tasso)**n;
const soldiComp95=x=>x.toLocaleString('it-IT',{minimumFractionDigits:Number.isInteger(x)?0:2,maximumFractionDigits:2})+' €';
function annoComposto95(n){
 const base=saldoComposto95(n-1),interessi=base*.05;
 return {base,interessi,extra:interessi-50};
}
function strisciaComp95(i,fase){
 return html`<div class="strisciaComp95" role="img" aria-label=${fase?'A fondo, '+fase+' di 3':'Spiegazione, '+(i+1)+' di 4'}>
   ${[0,1,2,3,4,5,6].map(k=>html`<i key=${k} class=${(k>=4?'facoltativa95 ':'')+(k<(fase?fase+3:i)?'pieno95':k===(fase?fase+3:i)?'adesso95':'')}></i>`)}
 </div>`;
}
function messaggioComp95(testo){
 return html`<div class="parlaComp95"><${Rally} pose="insegna" w=${76} alt="Rally"/><div role="status">${testo}</div></div>`;
}
function rendimentiComp95(){
 return html`<figure class="graficoComp95">
   ${[1,2,3].map(n=>{
    const {interessi,extra}=annoComposto95(n);
    return html`<div key=${n}><span>Anno ${n}</span>
      <span class="barraComp95" aria-hidden="true"><i></i>${extra>0&&html`<i style=${{width:100*extra/56+'%'}}></i>`}</span>
      <strong>${soldiComp95(interessi)}</strong>
    </div>`;
   })}
   <figcaption><span>dai 1.000 €</span><span>dagli interessi di prima</span></figcaption>
 </figure>`;
}
function SpiegaComp95({diversa}){
 return html`<h1>Perché il secondo anno guadagni di più?</h1>
   <p>Metti <b>1.000 € al 5%</b>. Il primo anno guadagni 50 € di interessi e li lasci sul conto.</p>
   ${rendimentiComp95()}
   ${diversa?html`<p>Immagina due buste. In una ci sono i tuoi 1.000 €, nell’altra i 50 € guadagnati. Il secondo anno ricevi 50 € dalla prima e 2,50 € dalla seconda.</p>
    ${equazione82(tex82`1.000\times 0{,}05+50\times 0{,}05=52{,}50`,'1.000 × 0,05 + 50 × 0,05 = 52,50')}
    <${PrimoComposto82}/><p>Le barre mostrano gli interessi arrotondati ai centesimi. Il calcolo del saldo mantiene tutte le cifre.</p>`:
    html`<p>Il secondo anno la banca calcola il 5% su 1.050 €. Il pezzetto giallo vale 2,50 €. Lo hanno guadagnato i 50 € dell’anno prima.</p>
      ${messaggioComp95('E tra trent’anni? Prova a far scorrere il tempo.')}`}
 `;
}
function FormulaComp95({stima}){
 const saldo30=saldoComposto95(30);
 return html`<h1>Si chiama interesse composto</h1>
   <p>Ogni anno moltiplichi il saldo per 1,05. La formula dice quante volte lo fai.</p>
   <div class="formulaComp95">
    <div>Tre anni, con i numeri
     ${equazione82(tex82`\textcolor{#16457a}{1.000}\times\textcolor{#765100}{1{,}05}\times\textcolor{#765100}{1{,}05}\times\textcolor{#765100}{1{,}05}`,'1.000 × 1,05 × 1,05 × 1,05')}
    </div>
    <div>Più corto
     ${equazione82(tex82`\textcolor{#16457a}{1.000}\times{\textcolor{#765100}{1{,}05}}^{\textcolor{#562392}{3}}\approx 1.157{,}63`,'1.000 × 1,05³ ≈ 1.157,63')}
    </div>
    <div>In lettere
     ${equazione82(tex82`M_n=\textcolor{#16457a}{C}\times(1+\textcolor{#765100}{i})^{\textcolor{#562392}{n}}`,'Mₙ = C × (1 + i)ⁿ')}
    </div>
   </div>
   <dl class="legendaComp95">
     <dt>C</dt><dd>I soldi che metti all’inizio</dd>
     <dt>i</dt><dd>Il tasso annuo fisso, qui il 5%</dd>
     <dt>n</dt><dd>Quanti anni aspetti</dd>
   </dl>
   <div class="stimaComp95">
    <span>${Number.isFinite(stima)?'Avevi stimato':'Interesse semplice'}<b>${soldiComp95(Number.isFinite(stima)?stima:2500)}</b></span>
    <span>→</span>
    <span>Dopo 30 anni<b>${soldiComp95(Math.round(saldo30))}</b></span>
   </div>
   <details><summary>Il calcolo al centesimo</summary>
   <p>Il montante Mₙ è il saldo finale, compresi i tuoi 1.000 €.</p>
   ${equazione82(tex82`M_{30}=1.000\times (1+0{,}05)^{30}\approx 4.321{,}94`,'M₃₀ = 1.000 × (1 + 0,05)³⁰ ≈ 4.321,94')}
     <p>Togli il versamento iniziale. Ipotizziamo che tu non versi né prelevi altro e che non ci siano costi o imposte.</p>
     ${equazione82(tex82`I=M_{30}-C\approx 4.321{,}94-1.000=3.321{,}94`,'I = M₃₀ − C ≈ 4.321,94 − 1.000 = 3.321,94')}
     <p>Con l’interesse semplice avresti guadagnato 50 € ogni anno. Reinvestire gli interessi ti ha dato 1.821,94 € in più.</p>
     ${equazione82(tex82`M_{30}^{\mathrm{semplice}}=1.000(1+30\times0{,}05)=2.500`,'M₃₀ semplice = 1.000 × (1 + 30 × 0,05) = 2.500')}
   </details>`;
}
function Composto95({nav,l,i,st,res,setRes,vai}){
 const [stima,scegli]=useState(2500),[diversa,mostra]=useState(false);
 const studio=res.composto95||{},fase=i===3?studio.fase||0:0;
 const salva=modifiche=>setRes(r=>({...r,composto95:{...r.composto95,...modifiche}}));
 const top=html`<${TopBar} onClose=${fase?()=>salva({fase:0}):nav.back} mid=${strisciaComp95(i,fase)} right=${html`<${Mark82} l=${l}/>`}/>`;
 if(fase===1)return html`<${PercheComp95} top=${top} salva=${salva}/>`;
 if(fase===2)return html`<${Dimostrazione95} top=${top} salva=${salva} n=${studio.n||0}/>`;
 if(fase===3)return html`<${OraleComp95} salva=${salva} stato=${studio} key=${studio.domanda||0}/>`;
 let corpo,piede;
 if(i===0){
   corpo=html`<small>L’interesse composto</small>
    <h1>Quanto ritrovi sul conto?</h1>
    <p>Depositi 1.000 € al 5% fisso annuo per 30 anni. Lasci gli interessi sul conto. Nessun altro movimento, costo o imposta.</p>
    <div class="bandaComp95"><label>La tua stima</label><strong>${soldiComp95(stima)}</strong>
     <${Slider} value=${stima} min=${st.min} max=${st.max} step=${st.step} fine=${10} label="La tua stima" vtext=${soldiComp95(stima)} onChange=${scegli}/>
    </div>
    ${messaggioComp95('Fai una stima a occhio. Alla fine la confrontiamo con il risultato.')}`;
   piede=html`<${Btn} cls="lg" onClick=${()=>{salva({stima});vai(1)}}>Blocca la stima<//>`;
 }else if(i===1){
   corpo=html`<${SpiegaComp95} diversa=${diversa}/>`;
   piede=html`<${Btn} cls="lg" onClick=${()=>vai(2)}>Ho capito<//>
    <div class="scelteComp95"><button type="button" onClick=${()=>mostra(!diversa)}>${diversa?'Torna all’esempio':'Spiegamelo in un altro modo'}</button>
    <button type="button" onClick=${()=>vai(3)}>Lo so già</button></div>`;
 }else if(i===2){
   corpo=html`<h1>${st.title}</h1><p>Porta il cursore a 30 anni. In bianco vedi i tuoi 1.000 €. In azzurro ci sono i 50 € guadagnati ogni anno su quei soldi.</p><${CompoundWidget} composto95=${true}/>
    <p>La fascia gialla mostra quanto hai guadagnato in più lasciando gli interessi sul conto. Come cambia se aspetti altri dieci anni?</p>`;
   piede=html`<${Btn} cls="lg" onClick=${()=>vai(3)}>Scopri la formula<//>`;
 }else{
   corpo=html`<${FormulaComp95} stima=${studio.stima}/>`;
   piede=html`<${Btn} cls="lg" bg=${MENTA} onClick=${()=>vai(4)}>Vai alle tre prove<//>
    <button type="button" class="extraComp95" onClick=${()=>salva({fase:1,n:0,domanda:0,giudizi:[]})}>A fondo · Perché è vera? <small>3 attività facoltative</small></button>`;
 }
 return html`<${Flow} top=${top} foot=${piede}><section class="o-pad comp95">${corpo}</section><//>`;
}
function PercheComp95({top,salva}){
 const [scelta,cambia]=useState(null),ok=scelta===1;
 return html`<${Flow} top=${top} foot=${html`<${Btn} cls="lg" disabled=${!ok} onClick=${()=>salva({fase:2})}>Continua<//>`}>
   <section class="o-pad comp95"><small>A fondo</small>
    <h1>Perché moltiplichi per 1,05?</h1>
    <p>Oggi sul conto ci sono 100 €. Domani la banca accredita il 5% di interessi per l’anno passato. Quale conto dà il nuovo saldo?</p>
    ${[tex82`100\times 0{,}05`,tex82`100\times(1+0{,}05)`,tex82`100+0{,}05`].map((tex,k)=>html`<button type="button" class="tesseraComp95" key=${k} onClick=${()=>cambia(k)} aria-pressed=${scelta===k} disabled=${ok}>${equazione82(tex)}</button>`)}
    ${messaggioComp95(scelta==null?'Cerca sia i soldi che avevi, sia quelli che si sono aggiunti.':[
     'Hai calcolato gli interessi. Dove sono i 100 € che possedevi già?',
     'Esatto. L’1 rappresenta tutto il saldo precedente. Lo 0,05 è la quota che si aggiunge.',
     'Sommando 0,05 € aggiungeresti cinque centesimi. Il 5% di quale cifra devi prendere?'][scelta])}
    ${ok&&equazione82(tex82`M_1=C+C\times i=C\times(1+i)`,'M₁ = C + C × i = C × (1 + i)')}
   </section>
 <//>`;
}
const induzioneComp95=[
 [tex82`M_1=C(1+i)`,'M₁ = C(1 + i)','Saldo dopo il primo anno','Comincia dal caso più semplice, il primo anno.'],
 [tex82`M_k=C(1+i)^k`,'Mₖ = C(1 + i)ᵏ','Supponi che valga dopo k anni','Chiama k un numero intero qualsiasi di anni già trascorsi.'],
 [tex82`M_{k+1}=M_k(1+i)`,'Mₖ₊₁ = Mₖ(1 + i)','Applica il tasso al saldo precedente','Passa un altro anno. Da quale saldo riparti?'],
 [tex82`M_{k+1}=C(1+i)^{k+1}`,'Mₖ₊₁ = C(1 + i)ᵏ⁺¹','Sostituisci il saldo e somma gli esponenti','Ora sostituisci Mₖ con l’espressione che hai ipotizzato.']
];
function Dimostrazione95({top,salva,n}){
 const [errore,segnala]=useState(null),ok=n===4;
 const scegli=j=>{
   if(j===n){segnala(null);salva({n:n+1})}
   else segnala(j);
 };
 return html`<${Flow} top=${top} foot=${html`<${Btn} cls="lg" bg=${MENTA} disabled=${!ok} onClick=${()=>salva({fase:3})}>Continua<//>`}>
   <section class="o-pad comp95"><small>A fondo</small><h1>Rimetti in ordine i passaggi</h1>
    <p>Con il tasso fisso e tutti gli interessi reinvestiti, tocca le formule nell’ordine della dimostrazione.</p>
    <ol class="ordineComp95">${induzioneComp95.map(([tex,alt,nome],k)=>html`<li key=${k} class=${k<n?'fatto95':k===n?'ora95':''}>
      <i>${k+1}</i>${k<n&&html`<div>${equazione82(tex,alt)}${nome}</div>`}</li>`)}</ol>
    ${messaggioComp95(ok?'Hai dimostrato la formula per induzione. Vale per un anno e, ogni volta che vale per k anni, vale anche per l’anno successivo.':errore==null?'Qual è la prossima relazione?':induzioneComp95[n][3])}
    ${[3,1,2,0].filter(k=>k>=n).map(k=>html`<button type="button" class="tesseraComp95" key=${k} aria-label=${induzioneComp95[k][1]} aria-pressed=${errore===k} onClick=${()=>scegli(k)}>
      ${equazione82(...induzioneComp95[k].slice(0,2))}
     </button>`)}
    ${!ok&&html`<p>Se sbagli, Rally ti dà un indizio.</p>`}
    ${ok&&equazione82(tex82`C(1+i)^k\times(1+i)=C(1+i)^{k+1}`,'C(1 + i)ᵏ × (1 + i) = C(1 + i)ᵏ⁺¹')}
   </section>
 <//>`;
}
const oraleDati95=[
 ['Che cos’è','Come spiegheresti l’interesse composto a chi ha appena aperto il suo primo conto?',
  ['che cosa si reinveste','su quale cifra maturano gli interessi','un esempio con 100 € al 5%'],
  'A fine anno lascio gli interessi sul conto. All’inizio del secondo anno ho 105 € e il 5% si applica a tutti i 105 €. Il secondo anno guadagno 5,25 €, di cui 25 centesimi grazie agli interessi del primo anno.',
  tex82`I_2=100\times(1+0{,}05)\times0{,}05=5{,}25`],
 ['Perché vale','Perché nella formula compare un esponente? Quali condizioni ti permettono di usare un solo tasso?',
  ['cosa indica il numero 1','perché il fattore si ripete','quali ipotesi mantengo'],
  'Moltiplicando per 1 mantengo il saldo precedente, moltiplicando per i ottengo gli interessi. Sommo le due quote e ripeto la stessa operazione ogni anno. Posso usare una sola potenza perché il tasso resta costante, reinvesto tutto e non ci sono altri movimenti.',
  tex82`M_2=C(1+i)(1+i)=C(1+i)^2`],
 ['Quando no','Un fondo fa +25% e l’anno dopo −15%. La media semplice è +5% l’anno. Perché 1.000 € diventano 1.062,50 € e non 1.102,50 €?',
  ['perché la media semplice inganna','quale condizione salta','il conto, con i numeri'],
  'I rendimenti variano. Il secondo anno perdi il 15% di 1.250 €, quindi 187,50 €. La media semplice trascura la variazione della base. Per trovare il tasso annuo costante equivalente usi la media geometrica dei fattori di crescita.',
  tex82`M_2=1.000(1+0{,}25)(1-0{,}15)=1.062{,}50`]
];
function TempoComp95(){
 const [fine,riparti]=useState(()=>Date.now()+90000);
 const [secondi,tick]=useState(90);
 useEffect(()=>{
   function aggiorna(){
    const t=Math.max(0,Math.ceil((fine-Date.now())/1000));
    tick(t);if(!t)clearInterval(timer);
   }
   const timer=setInterval(aggiorna,500);
   aggiorna();
   return ()=>clearInterval(timer);
 },[fine]);
 return html`<div class="tempoComp95">
   <span style=${{'--restante':secondi*4+'deg'}} role="timer"><b>${Math.floor(secondi/60)}:${String(secondi%60).padStart(2,'0')}</b></span>
   <div>${secondi?'Rispondi ad alta voce, come a un amico che parte da zero.':'Tempo scaduto. Puoi finire con calma.'} Non registriamo niente.
    ${!secondi&&html`<button type="button" class="o-link" onClick=${()=>riparti(Date.now()+90000)}>Riparti da 90 secondi</button>`}</div>
 </div>`;
}
function OraleComp95({salva,stato}){
 const d=stato.domanda||0,[,q,lista,risposta,formula]=oraleDati95[d];
 const [segni,cambia]=useState([]),[confronto,mostra]=useState(false);
 const regola=k=>cambia(v=>v.includes(k)?v.filter(j=>k!==j):v.concat(k));
 const prosegui=()=>{
  const giudizi=[...(stato.giudizi||[]),segni.length];
  if(d<2)salva({domanda:d+1,giudizi});
  else salva({fase:0,giudizi});
 };
 const top=html`<${TopBar} onClose=${()=>salva({fase:0})}/>`;
 const piede=html`<${Btn} cls="lg" bg=${confronto?MENTA:'#cebaff'} onClick=${()=>confronto?prosegui():mostra(true)}>
  ${confronto?(d===2?'Torna alla formula':'Prossima domanda'):'Ho risposto, confronta'}<//>`;
 return html`<${Flow} key=${String(confronto)} top=${top} bg="#cfbcff" foot=${piede}>
  <section class="comp95 oraleComp95">
   <header><div><h1>Spiegalo<br/> a Rally</h1>Interesse composto</div><${Rally} pose="pensa" w=${126} alt="Rally"/></header>
   <div class="o-pad">
    <ol>${oraleDati95.map(([nome],k)=>html`<li key=${k} aria-current=${d===k?'step':undefined} class=${d>k?'fatto95':''}>${d>k?'✓ ':''}${nome}</li>`)}</ol>
    <div class="quesitoComp95"><small>Domanda ${d+1} di 3</small><h2>${q}</h2></div>
    ${confronto?html`<div class="confrontoComp95">
      <b>Una possibile spiegazione</b>
      <p>${risposta}</p>${equazione82(formula)}
      ${d===2&&html`${equazione82(tex82`i_{\rm eq}=\sqrt{1{,}25\times 0{,}85}-1\approx3{,}08\%`,'i equivalente = √(1,25 × 0,85) − 1 ≈ 3,08%')}
       <p>Con il 5% fisso, invece, avresti ottenuto</p>${equazione82(tex82`M_2=1.000(1+0{,}05)^2=1.102{,}50`,'M₂ = 1.000 × (1 + 0,05)² = 1.102,50')}`}
     </div>`:html`<${TempoComp95}/>`}
    <fieldset><legend>${confronto?'Controlla la tua spiegazione':'Hai ricordato questi punti?'}</legend>
      ${lista.map((t,k)=>html`<label key=${k}><input type="checkbox" checked=${segni.includes(k)} onChange=${()=>regola(k)}/>${t}</label>`)}
    </fieldset>
    ${confronto&&html`<p role="status">${segni.length===3?'Hai toccato tutti i punti.':'Hai indicato '+segni.length+' punti su 3. Prova a ripetere quelli che mancano.'}</p>`}
   </div>
  </section>
 <//>`;
}
