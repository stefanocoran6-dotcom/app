// Tre ordini e due vendite. Un ordine ha quantità e costo unitario,
// una vendita ha quantità e prezzo al cliente. Nessun arrotondamento intermedio.
const registro93=[[6,40],[3,100],[3,60],[4,100],[3,80]];
const numeriMag93=new Intl.NumberFormat('it-IT',{maximumFractionDigits:2,useGrouping:false});
const cifraMag93=x=>numeriMag93.format(Math.abs(x)<1e-8?0:x);
const ordineMag93=insieme=>insieme?[0,2,4,1,3]:[0,1,2,3,4];
function inventario93(righe,metodo,insieme=false){
 const voci=[],acquisti=[],vendite=[];
 let pezzi=0;
 for(const i of ordineMag93(insieme)){
  const [q,p]=righe[i].map(Number),entrata=i%2===0;
  if(!righe[i].every(x=>/^\d+$/.test(x))||q<1||q>99||p<1||p>999)
   return {errore:'Controlla '+(entrata?'l’acquisto ':'la vendita ')+(1+Math.floor(i/2))+'. Usa numeri interi da 1 a 99 per i telai e da 1 a 999 per gli euro a pezzo.',i};
  if(!entrata&&q>pezzi)return {errore:'Alla vendita '+((i+1)/2)+' hai '+pezzi+' '+(pezzi===1?'telaio disponibile':'telai disponibili')+'. Riduci la vendita o aumenta gli acquisti precedenti.',i};
  pezzi+=entrata?q:-q;
  const r={q,p,entrata,pezzi,i};
  voci.push(r);
  (entrata?acquisti:vendite).push(r);
 }
 const quantita=lista=>lista.reduce((s,l)=>s+l.q,0);
 const valore=lista=>lista.reduce((s,l)=>s+l.q*l.p,0);
 const term=lista=>lista.map(l=>l.q+' × '+l.p).join(' + ');
 const costo=valore(acquisti),ricavi=valore(vendite),n=quantita(vendite);
 function libro(movimenti){
  let lotti=[],registro=[],parti=[],c=0;
  for(const {entrata,q,p,i} of movimenti){
   let conto='';
   const prima=c;
   if(entrata)lotti.push({q,p});
   else if(metodo===2){
    // Dopo la prima vendita la giacenza residua è un unico lotto alla media.
    const totale=quantita(lotti),prezzo=valore(lotti)/totale;
    // Due vendite consecutive utilizzano la stessa media esatta.
    const base=insieme?acquisti:lotti;
    conto=q+' × (('+term(base)+') ÷ ('+base.map(l=>l.q).join(' + ')+'))';
    c+=q*prezzo;
    lotti=totale===q?[]:[{q:totale-q,p:prezzo}];
   }else{
    let manca=q;
    const usati=[];
    while(manca){
     const j=metodo===0?0:lotti.length-1,lotto=lotti[j],togli=Math.min(lotto.q,manca);
     usati.push({q:togli,p:lotto.p});
     lotto.q-=togli;
     manca-=togli;
     if(!lotto.q)lotti.splice(j,1);
    }
    conto=term(usati);
    c+=valore(usati);
   }
   if(conto)parti.push(conto);
   const residuo=quantita(lotti),scorta=valore(lotti);
   registro.push({i,conto,scarico:c-prima,residuo,scorta,lotti:metodo===2?
     residuo+' × '+cifraMag93(residuo?scorta/residuo:0):term(lotti)});
  }
  const scorte=valore(lotti);
  return {c,scorte,margine:ricavi-c,registro,parti,bilancia:Math.abs(c+scorte-costo)<1e-7&&quantita(lotti)===pezzi};
 }
 const periodico=libro([...acquisti,{q:n,entrata:false}]),permanente=libro(voci);
 return {periodico,permanente,pezzi,costo,ricavi,n,voci};
}

function movimenti93(modo,insieme,righe,ris){
 const {periodico:a,permanente:b,costo,ricavi,n,pezzi,voci}=ris;
 const media=modo===2,diff=a.c-b.c;
 const spiegazione=pezzi===0?'Hai venduto tutto. L’intero costo dei telai passa al conto economico in entrambi i sistemi.':
  modo===0?'FIFO consuma sempre i costi più vecchi. I costi più recenti rimasti alla chiusura sono gli stessi nei due sistemi.':
  insieme?'Tutti i lotti sono disponibili prima della prima vendita. Con gli stessi costi a disposizione i due sistemi danno lo stesso risultato.':
  media?'La media di periodo comprende anche l’ultimo acquisto. Nella media mobile il suo costo entra solo dopo la seconda vendita e resta tutto nelle scorte.':
  'Il LIFO periodico parte dall’ultimo acquisto del mese. Nel permanente quell’acquisto arriva a vendite già concluse e rimane tutto in magazzino.';
 const formula=media?
  [tex84`C=\sum_j n_j\cdot\frac{\sum_i q_{ij}p_{ij}}{\sum_i q_{ij}}`,'C = somma, per ogni scarico j, di pezzi venduti × (costo disponibile ÷ pezzi disponibili).',
   'Per ogni scarico j moltiplica i pezzi venduti nⱼ per la media dei lotti allora disponibili. I lotti i hanno quantità qᵢⱼ e costo unitario pᵢⱼ. Il periodico fa un solo scarico a fine mese.']:
  [tex84`C=\sum_j\sum_i n_{ij}\cdot p_i`,'C = somma dei pezzi scaricati da ciascun lotto per il suo costo unitario.',
   'Per ogni scarico j, nᵢⱼ conta quanti pezzi usi del lotto i e pᵢ è il costo di ciascuno. '+(modo===0?'Parti dal lotto più vecchio disponibile.':'Parti dal lotto più recente disponibile.')];
 const latex=t=>t.replaceAll(' × ',' \\cdot ').replace(/\(\(([^()]*)\) ÷ \(([^()]*)\)\)/g,'\\frac{$1}{$2}');
 const sostituisci=r=>{
  const plain=r.parti.join(' + '),tex=latex(plain);
  const approx=Math.abs(Math.round(r.c*100)/100-r.c)>1e-8;
  const fine=x=>(approx?'\\approx ':'=')+cifraMag93(x).replace(',','{,}');
  const esito=x=>(approx?' ≈ ':' = ')+cifraMag93(x)+' €.';
  const conto=entrata=>voci.filter(v=>v.entrata===entrata).map(v=>v.q+' × '+v.p).join(' + ');
  const acquisti=conto(true),vendite=conto(false);
  return [
   ['C='+tex+fine(r.c),'C = '+plain+esito(r.c),
    r===a?'A fine mese attribuisci i costi alle due vendite in un solo calcolo.':'I due scarichi entrano nel totale nell’ordine delle vendite.'],
   ['I=('+latex(acquisti)+')-('+tex+')'+fine(r.scorte),'I = ('+acquisti+') − ('+plain+')'+esito(r.scorte),
    'Il costo che rimane in magazzino passerà alle vendite future.'],
   ['M=('+latex(vendite)+')-('+tex+')'+fine(r.margine),'M = ('+vendite+') − ('+plain+')'+esito(r.margine),
    'I prezzi al cliente entrano nei ricavi. I prezzi dei fornitori servono per determinare il costo del venduto.']
  ];
 };
 return html`<div class="p84">
  <div aria-live="polite">
   <table class="tabella92">
    <caption>${['FIFO','LIFO','Costo medio'][modo]} · Chiusura in euro</caption>
    <thead><tr><th>Voce</th><th>Periodico</th><th>Permanente</th></tr></thead>
    <tbody>${[['Ricavi',ricavi,ricavi],['Costo del venduto',a.c,b.c],['Rimanenze',a.scorte,b.scorte],['Margine lordo',a.margine,b.margine]].map(([label,x,y],k)=>html`<tr key=${label} class=${k===1?'acceso92':''}><th scope="row">${label}</th><td>${cifraMag93(x)}</td><td>${cifraMag93(y)}</td></tr>`)}
    </tbody>
   </table>
   <div class="nota84">
    <b>${Math.abs(diff)<1e-8?'Il costo del venduto coincide.':'Nel periodico il costo del venduto è '+(diff>0?'maggiore':'minore')+' di '+cifraMag93(Math.abs(diff))+' €.'}</b>
    <p>${spiegazione}</p>
   </div>
  </div>
  <details>
   <summary>Segui le operazioni nel permanente</summary>
   <div class="p84">
    ${b.registro.map(({i,conto,scarico,residuo,lotti,scorta},j)=>html`<div key=${i} class="nota84">
     <b>${j+1} · ${voci[j].entrata?'Acquisto':'Vendita'} · ${righe[i][0]} × ${righe[i][1]} €</b>
     ${conto&&html`<p>Costo del venduto · ${cifraMag93(scarico)} €<br/><small>${conto}</small></p>`}
     <small>${residuo?'Scorte · '+lotti+' €':'Scorte esaurite'} · Totale ${cifraMag93(scorta)} €</small>
    </div>`)}
    ${media&&html`<p>La media mobile cambia a ogni acquisto e rimane invariata dopo una vendita finché restano scorte. Arrotondiamo solo la visualizzazione.</p>`}
   </div>
  </details>
  <details>
   <summary>Ricostruisci i due calcoli</summary>
   <div class="p84">
    <${Riga90} riga=${formula}/>
    <${Riga90} riga=${[tex84`I=\sum_i q_i p_i-C,\qquad M=\sum_j n_j s_j-C`,'Rimanenze I = totale acquisti − C. Margine lordo M = ricavi − C.','Ogni acquisto i ha quantità qᵢ e costo unitario pᵢ. Ogni vendita j ha quantità nⱼ e prezzo al cliente sⱼ. Il costo del venduto C riduce sia le scorte disponibili sia il margine.']}/>
    <b>Periodico</b><${Conti90} righe=${sostituisci(a)}/>
    <b>Permanente</b><${Conti90} righe=${sostituisci(b)}/>
    <small>Importi in euro. Le medie restano a precisione piena fino al risultato.</small>
   </div>
  </details>
  <p class="s84">${a.bilancia&&b.bilancia?'Controllo superato per entrambi i sistemi. Dei '+(n+pezzi)+' telai acquistati ne hai venduti '+n+' e ne restano '+pezzi+'. Costo del venduto e scorte sommano a '+costo+' €, il costo dei tre acquisti.':'Controlla i dati. I valori di chiusura non tornano.'}</p>
 </div>`;
}

function proveMag93(giro=0){
 const [a,b,c]=[[20,32,56],[50,38,26],[28,44,52]][giro%3];
 // Con 12 unità disponibili si vende il 75%. Gli scenari danno sempre importi interi.
 const dati=[[8,a],[5,80],[3,b],[4,80],[1,c]];
 const testo='Parti da zero. Acquisti 8 telai a '+a+' € ciascuno, ne vendi 5, acquisti altri 3 a '+b+' € ciascuno, ne vendi 4 e infine compri 1 telaio a '+c+' €. Il prezzo di vendita è sempre 80 € per pezzo.';
 const fifo=8*a+b,permanente=6*a+3*b,periodico=c+3*b+5*a;
 const mobile=5*a+4*(3*a+3*b)/6,medio=9*(8*a+3*b+c)/12;
 return {dati,testo,prove:[
  {titolo:'I primi costi',domanda:'Qual è il costo del venduto FIFO dell’intero mese in euro?',
   metodo:[tex84`C=\sum_i n_i p_i`,'C = somma dei pezzi usati da ogni lotto per il suo costo unitario.','nᵢ conta i pezzi attribuiti alle vendite dal lotto i. Usa il costo unitario pᵢ del lotto più vecchio finché lo esaurisci.'],
   valore:fifo,indizi:[[9*a,'Hai assegnato nove volte il costo di un lotto che contiene solo otto telai.'],[permanente,'Hai dato priorità al secondo acquisto quando c’erano ancora tre vecchi costi.']],
   soluzione:[tex84`C=8\cdot${a}+1\cdot${b}=${fifo}`,'C = 8 × '+a+' + 1 × '+b+' = '+fifo+' €.','Dei nove pezzi venduti, i primi otto assorbono tutto il primo lotto e il nono usa il secondo. Le tre scorte residue valgono '+(2*b+c)+' € con entrambi i sistemi.']},
  {titolo:'Due date di scarico',domanda:'Con il LIFO permanente, quanto costa in euro la merce venduta nelle due operazioni insieme?',
   metodo:[tex84`C=\sum_j\sum_i n_{ij}p_i`,'C = somma dei pezzi scaricati da ciascun lotto in ogni vendita per il relativo costo unitario.','Alla vendita j, nᵢⱼ sono i pezzi del lotto i scaricati al costo pᵢ. Riparti dal lotto più recente già disponibile.'],
   valore:permanente,indizi:[[periodico,'Hai usato il LIFO periodico. L’ultimo acquisto avviene dopo entrambe le vendite.'],[fifo,'Hai addebitato prima i costi più vecchi. Alla seconda vendita considera subito il nuovo lotto.'],[5*a+4*b,'Il secondo lotto copre solo tre dei quattro pezzi della seconda vendita.']],
   soluzione:[tex84`C=5\cdot${a}+(3\cdot${b}+1\cdot${a})=${permanente}`,'C = 5 × '+a+' + (3 × '+b+' + 1 × '+a+') = '+permanente+' €.','Alla prima vendita hai solo il primo lotto. Alla seconda esaurisci il nuovo lotto e usi un costo del primo. Il telaio acquistato per ultimo resta in magazzino insieme a due del primo lotto.']},
  {titolo:'Dal costo al margine',domanda:'Quanto vale il margine lordo con media mobile meno il margine con media di periodo, in euro? Conserva il segno.',
   metodo:[tex84`M_{\mathrm{mob}}-M_{\mathrm{per}}=n\frac{\sum_i q_i p_i}{\sum_i q_i}-\sum_j n_j\frac{V_j}{Q_j}`,
    'Differenza di margine = pezzi venduti × media dell’intero periodo − somma dei pezzi di ogni vendita × media disponibile in quel momento.',
    'Ogni margine M è dato dai ricavi meno il costo del venduto. I ricavi sono uguali e si eliminano, quindi la differenza dei costi ha segno opposto a quella dei margini. n è il totale venduto, qᵢ e pᵢ sono quantità e costo di ogni acquisto. Per ciascuna vendita di nⱼ pezzi usa valore Vⱼ e quantità Qⱼ delle scorte subito prima della vendita.'],
   valore:medio-mobile,indizi:[[mobile-medio,'Hai invertito i costi. Un costo più alto riduce il margine dello stesso importo.'],[mobile,'Hai trovato il costo del venduto con la media mobile. Sottrailo dal costo periodico.'],[medio,'Hai calcolato il costo periodico. Manca il costo ottenuto con la media mobile.']],
   soluzione:[tex84`M_{\mathrm{mob}}-M_{\mathrm{per}}=9\cdot\frac{8\cdot${a}+3\cdot${b}+1\cdot${c}}{8+3+1}-\left(5\cdot${a}+4\cdot\frac{3\cdot${a}+3\cdot${b}}{3+3}\right)=${medio-mobile}`,
   'Differenza = 9 × ((8 × '+a+' + 3 × '+b+' + 1 × '+c+') ÷ (8 + 3 + 1)) − (5 × '+a+' + 4 × ((3 × '+a+' + 3 × '+b+') ÷ (3 + 3))) = '+(medio-mobile)+' €.',
   'La media mobile del secondo scarico pesa solo i tre pezzi residui e i tre appena acquistati. Il costo del venduto è '+mobile+' € con media mobile e '+medio+' € con quella di periodo. Con 720 € di ricavi, i margini sono '+(720-mobile)+' € e '+(720-medio)+' €.']}
 ]};
}

function ProveMag93({stato,set}){
 const {giro=0,passo=0,prove=[]}=stato,{testo,prove:casi}=proveMag93(giro),p=casi[passo];
 const {risposta='',inviata=false}=prove[passo]||{},testoNumero=risposta.trim().replace('−','-'),valida=/^[+-]?\d+(?:[.,]\d{1,2})?$/.test(testoNumero);
 const valore=Number(testoNumero.replace(',','.')),corretta=valore===p.valore;
 const aggiorna=(r,ok)=>{const a=prove.slice();a[passo]={risposta:r,inviata:ok};set({prove:a})};
 const inizio=useRef(null),esito=useRef(null);
 const vai=patch=>{set(patch);requestAnimationFrame(()=>inizio.current?.scrollIntoView({block:'start'}))};
 return html`<section class="p84" ref=${inizio}>
  <h3>Tre prove con dati nuovi</h3>
  <small>Allenamento libero · ${prove.filter(z=>z?.inviata).length} di 3 svolte</small>
  <div class="fasi90" role="group" aria-label="Prove sul registro">
   ${casi.map((x,j)=>html`<button key=${j} type="button" aria-pressed=${passo===j} onClick=${()=>vai({passo:j})}>${['FIFO','LIFO','Margini'][j]}</button>`)}
  </div>
  <div class="problema84">
   <small>Livello ${passo+1} · ${p.titolo}</small>
   <p>${testo}</p><h3>${p.domanda}</h3>
  </div>
  <${Riga90} riga=${p.metodo}/>
  <label>Risposta in euro
   <input type="text" inputMode=${passo===2?'text':'decimal'} maxLength="10" autoComplete="off" disabled=${inviata} value=${risposta} onInput=${e=>aggiorna(e.target.value,false)}/>
  </label>
  ${risposta&&!valida&&html`<small>Inserisci il numero con al massimo due decimali, senza il simbolo dell’euro.</small>`}
  ${!inviata?html`<button type="button" class="btn84" disabled=${!valida} onClick=${()=>{
   aggiorna(risposta,true);requestAnimationFrame(()=>esito.current?.scrollIntoView({block:'nearest'}));
  }}>Verifica il risultato</button>`:html`<div class="p84">
   <div ref=${esito} role="status" class=${'nota84 '+(corretta?'giusta84':'errore84')}>
    <b>${corretta?'Risposta corretta':'Rivedi il calcolo'}</b>
    ${!corretta&&html`<p>${p.indizi.find(([n])=>n===valore)?.[1]||'Verifica quanti pezzi restano prima di ciascun acquisto e quale costo entra nel calcolo.'}</p>`}
    <${Riga90} riga=${p.soluzione}/>
   </div>
   ${!corretta&&html`<button type="button" class="link84" onClick=${()=>aggiorna('',false)}>Riprova il calcolo</button>`}
   ${prove.filter(z=>z?.inviata).length===3?html`<button type="button" class="btn84 soft84" onClick=${()=>vai({giro:giro+1,passo:0,prove:[]})}>Ripeti le tre prove con altri prezzi</button>`:
    html`<button type="button" class="btn84" onClick=${()=>vai({passo:casi.findIndex((_,j)=>!prove[j]?.inviata)})}>Continua le prove</button>`}
  </div>`}
 </section>`;
}

function Inventario93(){
 const stato=useS2().inventario93||{};
 const {righe=registro93,modo=1,insieme=false}=stato;
 const set=p=>s2set(s=>({inventario93:{...s.inventario93,...p}}));
 const cambia=(i,j,valore)=>set({righe:righe.map((l,k)=>k===i?l.map((x,h)=>h===j?valore:x):l)});
 const ris=inventario93(righe,modo,insieme);
 return html`<section class="p84 inventario93" aria-label="Inventario periodico e permanente">
  <div class="problema84">
   <small>Simulatore · Tre acquisti, due vendite</small>
   <h3>Inventario periodico e permanente</h3>
   <p>Un acquisto di fine mese può cambiare il costo di un telaio venduto due settimane prima?</p>
  </div>
  <div class="p84">
   <p>Nel <b>periodico</b> (periodic) assegni i costi all’insieme dei pezzi venduti a fine mese. Nel <b>permanente</b> (perpetual) lo fai a ogni vendita usando solo i lotti già arrivati. Quando attribuisci il costo di un pezzo a una vendita, lo togli dal valore delle scorte. Questa operazione si chiama scarico.</p>
   <p>Velonda parte con zero telai. Modifica i pezzi o il prezzo per telaio in euro interi. Per gli acquisti inserisci il costo pagato, per le vendite il prezzo al cliente. Trascuriamo resi, imposte e svalutazioni.</p>
   <div class="problema84">
    <label>Ordine delle operazioni
     <select value=${insieme?'prima':'alternati'} onChange=${e=>set({insieme:e.target.value==='prima'})}>
      <option value="alternati">Acquisti e vendite alternati</option>
      <option value="prima">Prima tutti gli acquisti</option>
     </select>
    </label>
    <div class="registro93">
     <small>Movimento</small><small>Pezzi</small><small>€ a pezzo</small>
     ${ordineMag93(insieme).map(i=>{
      const nome=(i%2?'Vendita ':'Acquisto ')+(1+Math.floor(i/2));
      return html`<div key=${i} class="voce93">
       <b class=${i%2?'venduto92':'rimasto92'}>${nome}</b>
       ${[0,1].map(j=>html`<input key=${j} type="text" inputMode="numeric" autoComplete="off" maxLength="8"
        aria-label=${nome+(j?' · euro a pezzo':' · pezzi')} value=${righe[i][j]} onInput=${e=>cambia(i,j,e.target.value)}/>`)}
      </div>`;
     })}
    </div>
    <button class="link84" type="button" onClick=${()=>set({righe:registro93,modo:1,insieme:false})}>Ripristina il registro iniziale</button>
    ${ris.errore&&html`<p class="nota84 errore84" role="alert">${ris.errore}</p>`}
   </div>
   <div class="fasi90" role="group" aria-label="Metodo per il confronto">
    ${['FIFO','LIFO','Media'].map((a,j)=>html`<button key=${j} type="button" aria-pressed=${modo===j} onClick=${()=>set({modo:j})}>${a}</button>`)}
   </div>
   ${!ris.errore&&movimenti93(modo,insieme,righe,ris)}
   <p>Prova a cambiare solo il costo del terzo acquisto con le operazioni alternate. Passa poi a «Prima tutti gli acquisti» e osserva cosa succede al LIFO e alla media mobile.</p>
   <${ProveMag93} stato=${stato} set=${set}/>
   <details>
    <summary>Approfondisci su OpenStax</summary>
    <a class="fonte90" href="https://openstax.org/books/principles-financial-accounting/pages/10-2-calculate-the-cost-of-goods-sold-and-ending-inventory-using-the-periodic-method" target="_blank" rel="noopener noreferrer">Inventario periodico · § 10.2 ↗</a>
    <a class="fonte90" href="https://openstax.org/books/principles-financial-accounting/pages/10-3-calculate-the-cost-of-goods-sold-and-ending-inventory-using-the-perpetual-method" target="_blank" rel="noopener noreferrer">Inventario permanente · § 10.3 ↗</a>
   </details>
  </div>
 </section>`;
}
