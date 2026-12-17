// I valori sono in unità di visualizzazione. La scala fissa minimo, massimo,
// passo, posizione iniziale e un ingresso che realizza il bersaglio.
// Il simbolo @ viene sostituito con il valore scelto in notazione italiana.
const borsa82={
 'Az1-1':{
  nome:'La catena di proprietà',storia:'Hai il 40% della holding che investe nel porto. Tutte le quote hanno gli stessi diritti. Aumenta la partecipazione della holding finché la tua quota economica indiretta arriva al 12%.',
  asse:'Quota della holding nel porto',u:'%',ris:'La tua quota indiretta',v:'%',scala:[0,100,5,10,30],
  calc:x=>.4*x,tex:tex82`q=40\%\times @\%`,
  tip:'Immagina che il porto distribuisca 100 €. Di quanto incassa la holding ti spetta il 40%.',
  perché:'Su 100 € del porto, alla holding spettano 30 €. Il 40% di quei 30 € sono 12 €. Il peso economico da solo non dice chi controlla le decisioni.'},
 'Az2-2':{
  nome:'Che cosa presuppone il prezzo?',storia:'Nel modello di Gordon il dividendo atteso fra un anno è 3 € per azione e cresce poi del 2% annuo per sempre. Trova il prezzo a cui il rendimento implicito è dell’8% annuo.',
  asse:'Prezzo per azione',u:'€',ris:'Rendimento annuo',v:'%',scala:[20,100,5,80,50],
  calc:x=>300/x+2,tex:tex82`r=\frac{3}{@}+0{,}02`,
  tip:'Tieni fermi i dividendi. Pagando meno per ricevere gli stessi euro, quanto rende ogni euro investito?',
  perché:'A 50 € il dividendo atteso vale il 6% del prezzo. Il restante 2% dipende dalla crescita ipotizzata. È un rendimento del modello, soggetto alle sue ipotesi.'},
 'Az3-4':{
  nome:'Quanto ti allontani dall’indice?',storia:'L’indice investe metà nel porto e metà nella ferrovia. Puoi cambiare il peso del porto nel fondo. Il resto va alla ferrovia. Trova una combinazione con quota attiva del 20%.',
  asse:'Porto nel fondo',u:'%',ris:'Quota attiva',v:'%',scala:[0,100,5,50,70],
  calc:x=>Math.abs(x-50),tex:tex82`A=\frac{|@-50|+|(100-@)-50|}{2}\%`,
  tip:'Prendi la distanza di ciascun peso dal 50%. Somma e dimezza per contare ogni spostamento una sola volta.',
  perché:'Funzionano sia 70 e 30 sia 30 e 70. Il grafico a V mostra che la quota attiva misura la distanza dall’indice, senza dire su quale società hai puntato.'},
 'Ob1-2':{
  nome:'Il prezzo va al contrario',storia:'Un titolo senza cedole promette 121 € fra due anni. Muovi il rendimento annuo composto richiesto finché il valore attuale del rimborso è 100 €. Ignora spese e imposte.',
  asse:'Rendimento annuo',u:'%',ris:'Prezzo di oggi',v:'€',scala:[0,20,1,4,10],
  calc:x=>121/(1+x/100)**2,tex:tex82`P=\frac{121}{(1+@\%)^2}`,
  tip:'Il rimborso resta fisso. Un tasso più alto fa crescere il denominatore. In che direzione si sposta il prezzo?',
  perché:'Al 10%, 100 € diventano 110 e poi 121. È lo stesso viaggio letto al contrario. La curva si appiattisce perché ogni aumento del tasso agisce su un prezzo già più basso.'},
 'Ob2-3':{
  nome:'Il soffitto del richiamo',storia:'Oggi l’emittente può estinguere a 103 un prestito che altrimenti continuerebbe. Sceglie il costo minore, senza spese. Trova il primo valore del prestito ordinario per cui quello richiamabile vale 103.',
  asse:'Valore senza richiamo',u:'€',ris:'Con richiamo',v:'€',scala:[90,115,1,95,103],
  calc:x=>Math.min(x,103),tex:tex82`V=\min(@;\,103)`,primo:true,
  tip:'Prova anche oltre il tratto inclinato. Cerca il punto esatto in cui il prezzo comincia a restare fermo.',
  perché:'A 103 € continuare o rimborsare costa lo stesso. Oltre quella soglia l’emittente risparmia richiamando il titolo, mentre chi lo possiede rinuncia al rialzo ulteriore.'},
 'Ob3-6':{
  nome:'Difendi il limite del mandato',storia:'Il mandato tollera una perdita stimata di 24.000 € se tutti i rendimenti salgono di 80 punti base. Un punto base è 0,01 punti percentuali. Regola il rischio per utilizzare esattamente il limite.',
  asse:'Perdita per punto base',u:'€',ris:'Perdita stimata',v:'€',scala:[0,600,25,475,300],
  calc:x=>80*x,tex:tex82`L\approx @\times80`,
  tip:'A sensibilità costante il movimento si ripete 80 volte. Quanto puoi perdere per ogni singolo punto base?',
  perché:'Con 300 € per punto base il limite è raggiunto. Un portafoglio reale richiede anche una prova con i prezzi ricalcolati, perché la sensibilità può cambiare durante il rialzo.'},
 'Fo1-6':{
  nome:'Ribilancia con un versamento',storia:'Hai 900 € di azioni e 600 € di obbligazioni. Aggiungi 500 € senza spese. Dividi il versamento fra i due fondi per avere il 55% in azioni, senza vendere.',
  asse:'Nuovi euro in azioni',u:'€',ris:'Peso azionario finale',v:'%',scala:[0,500,25,400,200],
  calc:x=>(900+x)/20,tex:tex82`w=\frac{900+@}{1\,500+500}`,
  tip:'Il totale cresce di tutto il versamento. Solo la parte che va alle azioni entra anche nel numeratore.',
  perché:'Alle azioni aggiungi 200 €, alle obbligazioni i restanti 300 €. Anche se hai comprato altre azioni, il loro peso è sceso dal 60% al 55%.'},
 'Fo2-1':{
  nome:'Smonta il paniere',storia:'Un intermediario compra 100 quote di ETF e le riconsegna al fondo in cambio di titoli che può vendere a 5.000 €. I costi totali sono 40 €. Trova il prezzo per quota che azzera il margine.',
  asse:'Prezzo per quota',u:'€',ris:'Margine netto',v:'€',scala:[48,52,.1,50,49.6],
  calc:x=>5000-40-100*x,tex:tex82`G=5\,000-40-100\times @`,
  tip:'Prima di pagare le quote devi lasciare spazio alle spese. Il ricavo disponibile per comprarle scende.',
  perché:'A 49,60 € per quota il ricavo copre acquisto e spese. Uno sconto visibile può quindi essere insufficiente per guadagnare, anche se tutti i prezzi sono eseguibili.'},
 'De1-4':{
  nome:'Quanto coprire con lo swap?',storia:'Per un anno l’impresa paga su 100.000 € un indice al 5% più l’1% di margine. Sul capitale coperto dallo swap riceve lo stesso indice e paga il 3% fisso. Trova la copertura che riduce il costo annuo a 4.800 €.',
  asse:'Capitale coperto',u:'mila €',ris:'Interessi netti annui',v:'€',scala:[0,100,5,25,60],
  calc:x=>6000-20*x,tex:tex82`I=6\,000-@\cdot1\,000(5\%-3\%)`,
  tip:'L’interesse sul prestito resta dovuto alla banca. Sottrai solo il saldo che ricevi sullo swap, calcolato sul capitale coperto.',
  perché:'Lo swap su 60.000 € restituisce 1.200 € netti. Sui 40.000 € residui resti esposto all’indice. Il margine dell’1% si paga ancora su tutto il debito.'},
 'De2-5':{
  nome:'Quando scatta il tetto?',storia:'Un caplet compensa a fine semestre gli interessi sopra il 4% annuo su 20.000 €. Il semestre vale mezzo anno. Muovi il tasso annuo osservato finché ottieni un pagamento di 300 €, prima del premio.',
  asse:'Tasso osservato',u:'%',ris:'Compenso semestrale',v:'€',scala:[0,10,.5,2,7],
  calc:x=>100*Math.max(0,x-4),tex:tex82`C=20\,000\cdot0{,}5\max(0;\,@\%-4\%)`,
  tip:'Sotto il tetto il diritto non paga. Sopra, la differenza di tasso copre soltanto metà anno.',
  perché:'Lo scarto di tre punti su 20.000 € darebbe 600 € in un anno intero. Il semestre dimezza il pagamento. Sotto il tetto il compenso rimane a zero.'},
 'De3-2':{
  nome:'Due strade per il pareggio',storia:'Compri una call e una put con scadenza identica e prezzo di esercizio di 60 €. I premi totali sono 6 €. Cerca uno dei due prezzi finali che ti fanno chiudere in pareggio, senza altri costi.',
  asse:'Prezzo finale',u:'€',ris:'Risultato per azione',v:'€',scala:[40,80,1,60,66],
  calc:x=>Math.abs(x-60)-6,tex:tex82`G=|@-60|-6`,
  tip:'Il valore assoluto è la distanza dallo strike, sopra o sotto. Il movimento deve coprire la spesa per entrambi i diritti.',
  perché:'A 54 € incassi 6 € dalla put, a 66 € dalla call. In entrambi i casi recuperi i premi. Tra i due punti perdi denaro, con la perdita massima a 60 €.'},
 'Al1-3':{
  nome:'Una rata sotto il sole',storia:'La centrale paga nel trimestre 20 mila euro di interessi e 80 mila di capitale. Il contratto richiede cassa disponibile pari a 1,3 volte la rata. Trova la cassa minima che rispetta la clausola.',
  asse:'Cassa disponibile',u:'mila €',ris:'Copertura della rata',v:'×',scala:[50,200,5,100,130],
  calc:x=>x/100,tex:tex82`\text{DSCR}=\frac{@}{20+80}`,
  tip:'Dividi la cassa per l’intero servizio del debito. Considera sia gli interessi sia la restituzione di capitale.',
  perché:'Con 130 mila euro paghi la rata di 100 mila e restano 30 mila. Se avessi solo 110 mila, pagheresti comunque la rata ma violeresti il rapporto minimo del contratto.'},
 'Al2-3':{
  nome:'La scelta del primo socio',storia:'Alla vendita di una startup il socio può scegliere tra 30 mila euro prioritari o il 25% del ricavato per i soci, senza cumulo. Trova il ricavato che lo porta a incassare 40 mila euro.',
  asse:'Ricavato dopo i debiti',u:'mila €',ris:'Incasso del socio',v:'mila €',scala:[0,220,10,80,160],
  calc:x=>Math.min(x,Math.max(30,.25*x)),tex:tex82`R=\min(@;\,\max(30;\,0{,}25\cdot@))`,
  tip:'La preferenza è limitata al ricavato disponibile. Per superare i 30 mila euro serve il ramo percentuale.',
  perché:'Fino a 30 mila il socio prende quanto c’è. Da 30 a 120 mila incassa 30 mila. Oltre 120 mila conviene convertire. A 160 mila il quarto del ricavato vale 40 mila.'}
};

function datiBorsa82(m,x){
 const [a,b,step,,goal]=m.scala, n=Math.round((b-a)/step);
 const y=m.calc(x),target=m.calc(goal),serie=Array.from({length:n+1},(_,i)=>m.calc(a+i*step));
 const low=Math.min(...serie),high=Math.max(...serie);
 const px=i=>10+260*i/n,py=v=>98-88*(v-low)/(high-low);
 const win=Math.abs(y-target)<1e-7&&(!m.primo||x===goal);
 const cifra=v=>String(Number(v.toFixed(2))).replace('.','{,}');
 const unit=m.v==='%'?'\\%':m.v==='×'?'':'\\,\\text{'+m.v+'}';
 const eq=m.tex.replaceAll('@',cifra(x))+(Math.abs(y-Number(y.toFixed(2)))>1e-7?'\\approx ':'=')+cifra(y)+unit;
 return {y,target,win,eq,low,high,tx:px((x-a)/step),ty:py(y),gy:py(target),points:serie.map((v,i)=>px(i)+','+py(v)).join(' ')};
}
function GiocaBorsa82({nav,id}){
 const m=borsa82[id], [min,max,step,start]=m.scala;
 const [x,set]=useState(start), [esito,mostra]=useState(''), [tip,aiuto]=useState(false);
 const {target,y,win,eq,low,high,tx,ty,gy,points}=datiBorsa82(m,x);
 const v=z=>valore82(z,m.v),u=z=>valore82(z,m.u),finito=esito==='ok';
 const scroll=useRef(null);
 const move=a=>{set(Math.min(max,Math.max(min,+a.toFixed(5))));mostra('')};
 const check=()=>{
   if(finito)return nav.back();
   if(esito==='ko'){
     mostra('');scroll.current?.querySelector('input')?.focus();return;
   }
   if(win){
     s2set(s=>({grafici82:{...s.grafici82,[id]:true}}));
     mostra('ok');
   }else mostra('ko');
   requestAnimationFrame(()=>scroll.current?.querySelector('[role=status]')?.scrollIntoView({block:'nearest'}));
 };
 const r=mappa().corsi[id.split('-')[0]];
 const top=html`<${TopBar} onBack=${nav.back} title=${corsoNome(r)} right=${html`<${IBtn} label="Calcolatrice" icon=${Ico(Calculator,21)} onClick=${nav.openCalc}/>`}/>`;
 const foot=html`<${Btn} cls="lg" bg=${finito?MENTA:AZ} onClick=${check}>${finito?'Continua':esito?'Riprova':'Verifica la scelta'}<//>`;
 return html`<${Flow} top=${top} foot=${foot} scrollRef=${scroll}>
  <article class="o-pad borsa82">
   <div class="capoIdea82"><div><span>Sfida sul grafico</span><h1>${m.nome}</h1></div><${Rally} pose=${finito?'festeggia':'indica'} w=${78}/></div>
   <p>${m.storia}</p>
   <section class="grafico82">
    <div><div>${m.ris}<strong aria-live="polite">${v(y)}</strong></div><div>Obiettivo<strong>${v(target)}</strong></div></div>
    <div class="linea82">
     <small><span>${v(high)}</span><span>${v(low)}</span></small>
     <svg viewBox="0 0 280 108" role="img" aria-label=${m.asse+' da '+u(min)+' a '+u(max)+'. '+m.ris+' da '+v(low)+' a '+v(high)+'. La linea tratteggiata indica il traguardo.'}>
      ${[10,54,98].map(i=>html`<path key=${i} stroke="#b3cde3" d=${'M10 '+i+'h260'}/>`)}
      <path d=${'M10 '+gy+'h260'} stroke="#097654" strokeWidth="2.5" strokeDasharray="5 5"/>
      <polyline points=${points} fill="none" stroke="#142038" strokeWidth="3.5" strokeLinejoin="round" strokeLinecap="round"/>
      <path d=${'M'+tx+' 98V'+ty} stroke="#142038" strokeDasharray="3 3"/>
      <circle cx=${tx} cy=${ty} r="7" stroke="#142038" strokeWidth="3" fill=${finito?'#64e7a9':'#ffce44'}/>
     </svg>
    </div>
    <small class="estremi82"><span>${u(min)}</span>${m.asse}<span>${u(max)}</span></small>
   </section>
   <div class="sceltaBorsa82">
    <button type="button" aria-label="Diminuisci" disabled=${x<=min} onClick=${()=>move(x-step)}>−</button>
    <label>${m.asse}<b>${u(x)}</b><input type="range" min=${min} max=${max} step=${step} value=${x} aria-label=${m.asse} aria-valuetext=${u(x)} onInput=${e=>move(+e.target.value)}/></label>
    <button type="button" aria-label="Aumenta" disabled=${x>=max} onClick=${()=>move(x+step)}>+</button>
   </div>
   <div class="esitoBorsa82" role="status">
    ${finito?html`<p><b>Obiettivo centrato!</b> ${m.perché}</p>`:esito?html`<p><b>${Math.abs(y-target)<1e-7?'Cerca il primo punto del tratto piatto.':y<target?'Sei sotto l’obiettivo.':'Sei sopra l’obiettivo.'}</b> ${m.tip}</p>`:tip&&html`<p>${m.tip}</p>`}
    ${(tip||finito)&&equazione82(eq)}
   </div>
   <div class="between82">
    ${!finito&&html`<button type="button" class="o-link" aria-expanded=${tip} onClick=${()=>aiuto(!tip)}>${tip?'Nascondi il calcolo':'Mostra il calcolo'}</button>`}
    <button type="button" class="o-link" onClick=${()=>{move(start);aiuto(false)}}>Riparti</button>
   </div>
  </article>
 <//>`;
}
function LaboratoriMercati82({nav,sig}){
 const s=useS2(), ids=Object.keys(borsa82).filter(k=>!sig||k.startsWith(sig));
 return html`<${Page79} nav=${nav} title="Sfide sul grafico" color=${PESCA} pose="indica" pill=${ids.filter(k=>s.grafici82?.[k]).length+' / '+ids.length}>
   <p class="copy79">Sposta il punto giallo fino alla linea tratteggiata. Puoi provare più soluzioni e vedere il calcolo a ogni mossa.</p>
   ${ids.map((k,i)=>{
     const [code,n]=k.split('-'), c=mappa().corsi[code];
     return html`<${Item79} key=${k} icon=${s.grafici82?.[k]?Check:i+1} color=${s.grafici82?.[k]?MENTA:AZ} title=${borsa82[k].nome} sub=${corsoNome(c)+' · Capitolo '+n} click=${()=>nav.go('grafico82',{id:k})}/>`;
   })}
 <//>`;
}
function InvitoBorsa82({nav,cap}){
 const m=borsa82[cap];
 return m&&html`<div class="gap79"><${Item79} card=${true} color=${GIALLO} icon=${TrendingUp} title=${m.nome} sub="Sfida sul grafico" click=${()=>nav.go('grafico82',{id:cap})}/></div>`;
}
