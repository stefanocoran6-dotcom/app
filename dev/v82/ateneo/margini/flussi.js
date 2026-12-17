// Quattro contratti ipotetici su un nominale comune. La revisione del tasso
// può modificare i flussi futuri del variabile, mai il costo già sostenuto.
const cassaFl90=(()=>{
 const T=tex84,t=t84;
 const euro=x=>n84(x,2)+' €',pc=x=>n84(100*x,3)+'%';
 const nomi=['Fisso','Zero coupon','Ammortamento','Variabile'];
 const tipi=['Fisso con rimborso finale (bullet bond)','Senza cedola (zero-coupon bond)','A rimborso progressivo (amortizing bond)','A tasso variabile (floating-rate note, FRN)'];
 function crea(n=1000,indice=3){
  return nomi.map((nome,k)=>{
   const zero=k===1,amm=k===2,frn=k===3;
   const prezzo=zero?n/Math.pow(1.04,4):n;
   const anni=[1,2,3,4].map(a=>{
    const iniziale=amm?n-(a-1)*n/4:n;
    const base=a===1 ? 0.03 : indice/100;
    const tasso=zero?0:frn?base+.01:.04;
    const cedola=iniziale*tasso,quota=amm?n/4:a===4?n:0;
    return {a,base,tasso,iniziale,cedola,quota,incasso:quota+cedola,fine:iniziale-quota};
   });
   const totale=anni.reduce((s,x)=>s+x.incasso,0);
   // Tutti gli incassi sono non negativi e l'esborso è uno solo.
   // Il valore attuale decresce quindi rispetto al tasso sull'intervallo scelto.
   const attuale=y=>anni.reduce((s,x)=>s+x.incasso/(1+y)**x.a,0);
   let lo=0,hi=.2;
   for(let j=0;j<60;j++){
    const m=(lo+hi)/2;
    if(attuale(m)>prezzo)lo=m;else hi=m;
   }
   return {nome,k,n,anni,prezzo,totale,tir:(lo+hi)/2};
  });
 }
 function dettaglio(m,a){
  const {n,k,anni,prezzo,tir}=m,z=anni[a-1],amm=k===2,zero=k===1,frn=k===3;
  const {base,tasso,iniziale,cedola,quota,incasso,fine}=z;
  const regola=zero?'Non ci sono cedole. Il guadagno nasce dalla differenza fra il rimborso e quanto hai speso oggi.':amm?'Ogni anno torna un quarto del capitale. La cedola si calcola sul debito all’inizio dell’anno, prima di questa restituzione.':frn?'All’inizio di ogni anno si fissa il tasso. Al riferimento si aggiunge un margine di un punto percentuale. La cedola arriva a fine anno.':'Per quattro anni la cedola remunera tutto il nominale. L’ultima si somma alla restituzione del capitale. Il 4% è fisso anche quando modifichi l’indice.';
  const formule=[];
  if(amm){
   formule.push(T`Q_t=\frac{N}{4}=\frac{${t(n)}}{4}=${t(quota)}`);
   formule.push(T`B_{t-1}=N-(t-1)\frac{N}{4}=${t(n)}-(${a}-1)\frac{${t(n)}}{4}=${t(iniziale)}`);
  }else formule.push(a===4?T`Q_4=N=${t(n)}`:T`Q_{${a}}=0`);
  if(frn)formule.push(T`c_t=i_t+m=${t(base)}+0{,}01=${t(tasso)}`);
  formule.push(T`C_t=B_{t-1}\cdot c_t=${t(iniziale)}\cdot ${t(tasso)}=${t(cedola)}`,
   T`F_t=C_t+Q_t=${t(cedola)}+${t(quota)}=${t(incasso)}`,
   T`B_t=B_{t-1}-Q_t=${t(iniziale)}-${t(quota)}=${t(fine)}`);
  const valutazione=zero?[T`P_0=\frac{N}{(1+y)^4}=\frac{${n}}{(1+0{,}04)^4}\approx ${t(prezzo,2)}`,
   T`y=\left(\frac{N}{P_0}\right)^{1/4}-1=\left(\frac{${n}}{${t(prezzo,7)}}\right)^{1/4}-1\approx0{,}04`]:
   [T`P_0=\sum_{t=1}^4\frac{F_t}{(1+y)^t}`,
    T`${t(prezzo)}=${anni.map(x=>T`\frac{${t(x.incasso)}}{(1+y)^{${x.a}}}`).join('+')}`,
    T`P_0\approx${anni.map(x=>T`\frac{${t(x.incasso)}}{(1+${t(tir,8)})^{${x.a}}}`).join('+')}\approx ${t(prezzo)}`];
  return {z,regola,formule,valutazione};
 }
 return {crea,dettaglio,nomi,tipi,euro,pc};
})();
function Flussi90({nav}){
 const {crea,dettaglio,tipi,euro,pc}=cassaFl90;
 const [n,setN]=useState(1000),[indice,setIndice]=useState(3),[solo,setSolo]=useState(false),[scelta,vai]=useState([2,2]);
 const [k,a]=scelta,tab=crea(n,indice),m=tab[k],{z,regola,formule,valutazione}=dettaglio(m,a);
 const massimo=Math.max(...tab.flatMap(r=>r.anni.map(v=>solo?v.cedola:v.incasso)));
 const reset=()=>{setN(1000);setIndice(3);setSolo(false);vai([2,2])};
 return html`<${Page79} nav=${nav} title="Quattro prestiti a confronto" pill="Obbligazioni" color="#b9ead4" pose="insegna">
  <div class="p84 percorso86 flussi90">
   <div><h2>Quanto arriva sul conto?</h2>
   <p>Nora può prestare denaro a Velonda per quattro anni. Prova a prevedere quale contratto le restituisce più denaro al secondo anno. Quanta parte è davvero interesse?</p></div>
   <div class="leveFl90">
    <label>Capitale nominale <b>${euro(n)}</b><input type="range" min="500" max="4000" step="500" aria-label="Capitale nominale" value=${n} onInput=${e=>setN(+e.target.value)}/></label>
    <label>Indice dal secondo anno <b>${indice}%</b><input type="range" min="0" max="6" step="1" aria-label="Indice dal secondo anno" value=${indice} onInput=${e=>{setIndice(+e.target.value);vai([3,Math.max(2,a)])}}/></label>
   </div>
   <figure class="quadroFl90">
    <figcaption>Pagamenti a fine anno · euro</figcaption>
    <div class="modoFl90">${['Incassi','Solo cedole'].map((l,i)=>html`<button type="button" key=${l} aria-pressed=${solo===!!i} onClick=${()=>setSolo(!!i)}>${l}</button>`)}</div>
    <div class="coloreFl90"><span>Cedola</span>${!solo&&html`<span>Capitale</span>`}<span>Max ${euro(massimo)}</span></div>
    <div class="dateFl90">${[1,2,3,4].map(j=>html`<span key=${j}>Anno ${j}</span>`)}</div>
    ${tab.map(r=>html`<div class="rigaFl90" key=${r.k}>
      <div><b>${r.nome}</b><span>Costa ${euro(r.prezzo)}</span></div>
      <div class="grigliaFl90">${r.anni.map(w=>{
       const attivo=r.k===k&&w.a===a;
       return html`<button key=${w.a} type="button" class="cellaFl90" aria-pressed=${attivo} onClick=${()=>vai([r.k,w.a])} aria-label=${r.nome+' · Anno '+w.a+' · '+(solo?'Cedola '+euro(w.cedola):'Incasso '+euro(w.incasso)+', di cui cedola '+euro(w.cedola)+' e capitale '+euro(w.quota))}>
        <strong>${n84(solo?w.cedola:w.incasso,2)}</strong>
        <span class="barraFl90" aria-hidden="true"><i style=${{width:w.cedola/massimo*100+'%'}}></i>${!solo&&html`<i style=${{width:w.quota/massimo*100+'%'}}></i>`}</span>
       </button>`;
      })}</div>
    </div>`)}
    <small>Tocca un importo per vedere il calcolo. Ogni barra piena vale il massimo indicato. «Solo cedole» ingrandisce gli interessi e cambia la scala.</small>
   </figure>
   <div class="esitoFl90" aria-live="polite">
    <b>${m.nome} · Anno ${a}</b>
    <div>${[['Cedola',euro(z.cedola)],['Capitale',euro(z.quota)],['Incasso',euro(z.incasso)],['Residuo',euro(z.fine)],['Tasso cedolare',pc(z.tasso)],['TIR annuo',pc(m.tir)]].map(([l,x])=>html`<div key=${l}><span>${l}</span><strong>${x}</strong></div>`)}</div>
    <small>${k===3?'Il rendimento assume che l’indice resti al '+indice+'% dal secondo anno. I tassi futuri sono ipotetici.':'Il rendimento considera prezzo e pagamenti di tutti e quattro gli anni.'}</small>
   </div>
   <button type="button" class="link84" onClick=${reset}>Ripristina i dati</button>
   <div class="passoFl90">
    <h3>${tipi[k]}</h3>
    <p>${regola}</p>
    <p>${k===3?'Il primo indice è il 3%. Dal secondo anno scegli tu l’indice i. Il margine m resta all’1%. ':''}N è il nominale in euro. Nell’anno t il debito iniziale B viene remunerato al tasso annuo c, espresso in decimali. La cedola C e la quota capitale Q formano l’incasso F, in euro.</p>
    ${formule.map((tex,j)=>html`<${Equazione84} key=${j} tex=${tex}/>`)}
    <p>${z.quota?'Dell’incasso di '+euro(z.incasso)+', '+euro(z.quota)+' sono capitale restituito.':'Alla fine di questo anno il capitale resta interamente da rimborsare.'} ${a===4?'Il debito residuo è zero.':k===2?'L’anno prossimo gli interessi maturano su '+euro(z.fine)+'.':''}</p>
   </div>
   <div class="passoFl90">
    <h3>Perché il rendimento è ${pc(m.tir)}?</h3>
    <p>Il prezzo iniziale P₀ è l’esborso di oggi. Il tasso interno di rendimento (TIR, internal rate of return) è il tasso annuo y che riporta tutti gli incassi a quel prezzo. Un euro ricevuto prima può già essere impiegato.</p>
    <p>${k===1?'Per il titolo senza cedola fissiamo il rendimento richiesto al 4%. Dividiamo per il fattore di crescita di quattro anni per trovare il prezzo. Poi invertiamo il calcolo.':'Ipotizziamo un’emissione alla pari. Nora paga il nominale di '+euro(n)+'. Cerchiamo il tasso per tentativi. Se gli incassi scontati valgono più del prezzo, alziamo y. Se valgono meno, lo abbassiamo. Ogni anno in più richiede un altro fattore di sconto.'}</p>
    ${valutazione.map((tex,j)=>html`<${Equazione84} key=${j} tex=${tex}/>`)}
    <p>Hai speso ${euro(m.prezzo)} e gli incassi sommati sono ${euro(m.totale)}. La differenza di ${euro(m.totale-m.prezzo)} è il guadagno lordo in euro senza reinvestimento. Il TIR dipende anche dalle date. Per ottenere lo stesso tasso composto sul montante finale occorrerebbe reinvestire gli incassi intermedi al TIR.</p>
    <small>Ipotesi del confronto · Pagamenti annuali puntuali, acquisto all’emissione e detenzione fino alla fine. Nessun costo, imposta o insolvenza. Gli importi mostrati sono arrotondati.</small>
   </div>
   <details class="memo84"><summary>Prova a invertire la conclusione</summary>
    <p>Metti l’indice allo 0% e confronta le cedole del secondo anno. Ora portalo al 6%. Quale cedola supera quella del titolo fisso?</p>
    <details><summary>Confronta il ragionamento</summary><p>Il variabile passa dall’1% al 7% grazie al punto di margine. Sullo stesso nominale supera il fisso quando l’indice oltrepassa il 3%. Con l’ammortamento il tasso resta al 4%, ma la base su cui calcolarlo si restringe.</p></details>
   </details>
  </div>
 <//>`;
}
