// Magazzino periodico. Due arrivi, nessuna giacenza iniziale e una sola vendita.
function telai92(modo,n,b){
 const primo=40, acquisti=2*primo+b, media=acquisti/3;
 const ordine=modo===0?[primo,primo,b]:modo===1?[b,primo,primo]:[media,media,media];
 const venduti=ordine.slice(0,n),c=venduti.reduce((a,x)=>a+x,0);
 const ricavi=n*80;
 return {ordine,c,ricavi,scorte:acquisti-c,margine:ricavi-c,media,
  prezzo:modo===2?tex84`${n}\cdot\frac{2\cdot40+${b}}{3}`:n===1?tex84`1\cdot${venduti[0]}`:venduti.join('+'),
  testo:modo===2?n+' × ((2 × 40 + '+b+') ÷ 3)':n===1?'1 × '+venduti[0]:venduti.join(' + ')};
}
function Telai92({d,set}){
 const modo=d.modo??1,b=d.costo??70,n=d.venduti??2;
 const nomi=['FIFO','LIFO','Media'],dati=nomi.map((_,j)=>telai92(j,n,b)),r=dati[modo];
 const ordine=modo===0?['Primo','Primo','Ultimo']:modo===1?['Ultimo','Primo','Primo']:['Media','Media','Media'];
 return html`<div class="p84">
  <h3>Quale costo segue la vendita?</h3>
  <p>Velonda rivende telai identici. Le <b>rimanenze</b> (inventory) sono i beni ancora in magazzino. Il <b>costo del venduto</b> (cost of goods sold) è la parte del costo che associ ai beni venduti. Anche se i telai sono indistinguibili, gli importi sulle fatture possono essere diversi.</p>
  <p>Usiamo un inventario periodico (periodic inventory system). A fine mese attribuiamo i costi all’intero periodo. Partiamo senza scorte, acquistiamo due lotti e poi vendiamo una sola volta. Trascuriamo resi, imposte e svalutazioni.</p>
  <p><b>FIFO</b> (first in, first out) significa «primo entrato, primo uscito». Alle vendite assegni i costi più vecchi. Nelle scorte restano quelli più recenti.</p>
  <p><b>LIFO</b> (last in, first out) significa «ultimo entrato, primo uscito». Parti dal costo più recente e, quando finisce quel lotto, risali a quello precedente. È un ordine contabile. Il magazziniere può consegnare gli stessi telai in entrambi i casi.</p>
  <p>Con il <b>costo medio ponderato</b> (weighted average cost) ogni unità riceve lo stesso costo. Il lotto più grande pesa di più perché contiene più pezzi.</p>
  <${Riga90} riga=${[tex84`\bar c=\frac{\sum_i q_i p_i}{\sum_i q_i}`,'Costo medio = somma dei costi di tutti i lotti ÷ numero totale di pezzi.','Per ogni lotto i, qᵢ è il numero di telai e pᵢ il costo in euro per telaio. Dividendo gli euro per il numero di pezzi ottieni euro per telaio.']}/>
  <h3>Dal costo al margine</h3>
  <p>Chiamiamo n i pezzi venduti e s il prezzo di vendita in euro per pezzo. Ogni cⱼ è il costo assegnato al j-esimo pezzo venduto, secondo il metodo scelto. A è il costo totale degli acquisti del mese.</p>
  <${Riga90} riga=${[tex84`C=\sum_{j=1}^{n}c_j,\qquad I=A-C`,'Costo del venduto C = somma dei costi attribuiti alle vendite. Rimanenze finali I = acquisti A − C.','Ogni euro speso per i telai si trova nel venduto o nelle scorte. Se esistono scorte iniziali, somma anche il loro valore ad A prima di sottrarre C.']}/>
  <${Riga90} riga=${[tex84`M=n\cdot s-\sum_{j=1}^{n}c_j`,'Margine lordo M = numero venduto × prezzo unitario di vendita − costo del venduto.','Il margine lordo (gross profit) è un importo in euro. Restano da sottrarre altri costi per arrivare all’utile netto.']}/>
  <h3>Segui i tre costi</h3>
  <div class="problema84">
   <p>Il 3 marzo arrivano due telai a 40 € l’uno. Il 18 marzo ne arriva uno a ${b} €. Il 28 marzo Velonda vende ${n===1?'un telaio':n+' telai'} a 80 € l’uno.</p>
   <div class="fasi90" role="group" aria-label="Metodo contabile">
    ${nomi.map((a,j)=>html`<button type="button" key=${a} aria-pressed=${modo===j} onClick=${()=>set({modo:j})}>${a}</button>`)}
   </div>
   <div class="lotti92" aria-live="polite">
    ${r.ordine.map((v,j)=>html`<div key=${j} class=${j<n?'venduto92':'rimasto92'}><small>${ordine[j]}</small><b>${v} €</b><small>${j<n?'Venduto':'Scorta'}</small></div>`)}
   </div>
   <p>${modo===2?'Ripartisci il costo in parti uguali.':modo===1?'Leggi da sinistra. Il costo dell’ultimo arrivo viene assegnato per primo.':'Leggi da sinistra. I costi del primo arrivo vengono assegnati per primi.'}</p>
   <label>Ultimo acquisto
    <select value=${b} onChange=${e=>set({costo:Number(e.target.value)})}><option value="70">70 € · in rialzo</option><option value="40">40 € · stabile</option><option value="25">25 € · in calo</option></select>
   </label>
   <label>Telai venduti
    <select value=${n} onChange=${e=>set({venduti:Number(e.target.value)})}><option value="1">Uno</option><option value="2">Due</option><option value="3">Tutti e tre</option></select>
   </label>
  </div>
  <div class="memo84" aria-live="polite">
   <h3>Il calcolo con ${nomi[modo]}</h3>
   ${modo===2&&html`<${Riga90} riga=${[tex84`\bar c=\frac{2\cdot40+1\cdot${b}}{2+1}=${r.media}`,'Costo medio = (2 × 40 + 1 × '+b+') ÷ (2 + 1) = '+r.media+' € per telaio.','I primi due pezzi pesano il doppio dell’ultimo.']}/>`}
   <${Riga90} riga=${[tex84`C=${r.prezzo}=${r.c}`,'Costo del venduto = '+r.testo+' = '+r.c+' €.',n===3?'Hai attribuito tutti i costi alle vendite.':'Il costo dei pezzi rimasti passerà nel venduto in seguito.']}/>
   <${Riga90} riga=${[tex84`I=(2\cdot40+${b})-(${r.prezzo})=${r.scorte}`,'Rimanenze = (2 × 40 + '+b+') − ('+r.testo+') = '+r.scorte+' €.','Controllo. Venduto e scorte valgono insieme '+(80+b)+' €, quanto i due acquisti.']}/>
   <${Riga90} riga=${[tex84`M=${n}\cdot80-(${r.prezzo})=${r.margine}`,'Margine lordo = '+n+' × 80 − ('+r.testo+') = '+r.margine+' €.','I ricavi sono '+r.ricavi+' € con tutti i metodi.']}/>
  </div>
  <table class="tabella92"><caption>Confronto in euro</caption>
    <thead><tr><th>Metodo</th><th>Costo del venduto</th><th>Scorte</th><th>Margine lordo</th></tr></thead>
    <tbody>${dati.map((a,j)=>html`<tr class=${j===modo?'acceso92':''} key=${j}><th scope="row">${nomi[j]}</th><td>${a.c}</td><td>${a.scorte}</td><td>${a.margine}</td></tr>`)}</tbody>
  </table>
  <p>${n===3?'Se vendi tutto, ogni metodo imputa l’intero costo degli acquisti. La differenza fra i tre margini è zero.':b===40?'A parità di costo unitario l’ordine dei lotti diventa irrilevante.':b>40?'L’ultimo telaio costa di più. LIFO porta quel maggior costo nel venduto subito. Il margine scende rispetto a FIFO.':'Ora il telaio più recente è il meno caro. LIFO lascia un margine maggiore di FIFO. Il vantaggio cambia verso.'}</p>
  <p>Prova a invertire l’andamento dei prezzi e poi a vendere tutto. Il metodo può spostare i costi fra periodi. A parità di incassi e pagamenti, prima delle imposte, i movimenti di cassa restano gli stessi.</p>
  <details><summary>Se vendi fra due acquisti</summary>
   <p>Con l’inventario permanente (perpetual inventory system) scarichi il costo a ogni vendita. Un acquisto successivo non è ancora disponibile. Con il LIFO periodico contano anche gli acquisti successivi alla vendita ma precedenti alla chiusura. Anche la media mobile può quindi differire dalla media di periodo.</p>
  </details>
  <h3>Posso scegliere liberamente?</h3>
  <p>Controlla quale principio applica il bilancio. Per beni ordinariamente intercambiabili come i telai, lo IAS 2 ammette FIFO e costo medio ponderato ed esclude il LIFO. Per pezzi unici o beni destinati a progetti specifici si identificano i costi individuali.</p>
  <p>Nel bilancio italiano redatto secondo i principi OIC, per beni fungibili è ammesso anche il LIFO. Anche i principi statunitensi (US GAAP) lo consentono. Leggi la nota sui criteri adottati prima di confrontare due margini. Il principio va applicato con continuità, senza scegliere a ogni chiusura il risultato più comodo.</p>
 </div>`;
}
function casiTelai92(giro){
 const j=giro%3,[a,b,s]=[[30,54,70],[55,28,90],[36,63,75]][j];
 const c=a+b,ric=2*s,media=(2*a+b)/3;
 const ans=[ric-c,a,c][j];
 const cosa=['Qual è il margine lordo in euro?','Quanto valgono le scorte finali in euro?','Qual è il costo del venduto in euro?'][j];
 const soluzione=[
  [tex84`M=2\cdot${s}-(${b}+${a})=${ans}`,'Margine lordo = 2 × '+s+' − ('+b+' + '+a+') = '+ans+' €.','Il costo del venduto è '+c+' €. Il telaio rimasto vale '+a+' €.'],
  [tex84`I=(2\cdot${a}+${b})-(${b}+${a})=${ans}`,'Rimanenze = (2 × '+a+' + '+b+') − ('+b+' + '+a+') = '+ans+' €.','Resta uno dei due costi del primo lotto.'],
  [tex84`C=1\cdot${b}+1\cdot${a}=${ans}`,'Costo del venduto = 1 × '+b+' + 1 × '+a+' = '+ans+' €.','Il costo di '+b+' € è disponibile per un solo pezzo. Il secondo costa '+a+' €.']
 ][j];
 const errori=[
  [[ric-2*a,b,2*a][j],'Hai preso i costi più vecchi per primi, come con FIFO. Parti dal telaio acquistato per ultimo.'],
  [[ric-2*media,media,2*media][j],'Hai usato la media ponderata. Ricostruisci i due lotti senza mescolarli.'],
  [j===2?ric-c:c,j===2?'Hai trovato il margine sottraendo i costi ai ricavi. Qui basta sommare i costi.':'Hai trovato il costo del venduto. Ora sottrailo '+(j===0?'ai ricavi.':'al costo degli acquisti.')],
  [[ric-2*b,2*a-b,2*b][j],'Il lotto più recente contiene un solo pezzo. Il secondo deve venire dal primo lotto.']
 ];
 const secondo=[
  {q:'Con acquisti a prezzi decrescenti, una sola vendita dopo gli acquisti e scorte residue, quale metodo lascia il margine lordo più alto a ricavi identici?',
   opzioni:[['FIFO','Attribuisce alle vendite i costi iniziali più alti e riduce il margine.'],['LIFO','I costi recenti più bassi entrano nel venduto per primi. Rimangono costi più alti nelle scorte.'],['Costo medio ponderato','La media comprende anche i prezzi iniziali più elevati. Il margine resta fra gli altri due.']],corretta:1},
  {q:'I telai sono intercambiabili. Il direttore propone LIFO per il bilancio IFRS di un gruppo italiano, perché è ammesso dagli OIC. Come rispondi?',
   opzioni:[['Per il bilancio IFRS servono FIFO o media ponderata.','Il criterio dipende dal quadro contabile. Qui si applica lo IAS 2.'],['La sede italiana rende valido il LIFO anche nel bilancio IFRS.','Un criterio ammesso dagli OIC può essere escluso dallo IAS 2. Controlla il bilancio che stai preparando.'],['Si deve usare soltanto il FIFO.','Lo IAS 2 ammette anche la media ponderata per beni ordinariamente intercambiabili.']],corretta:0},
  {q:'I costi aumentano. A fine periodo tutti i telai acquistati sono stati venduti. Senza giacenze iniziali né rettifiche, a parità di ricavi chi mostra il margine maggiore?',
   opzioni:[['Chi usa FIFO','La differenza sarebbe possibile se parte del costo restasse nelle scorte.'],['Chi usa LIFO','Anche i costi più vecchi sono ormai tutti nel venduto.'],['I margini coincidono','Nessun costo rimane in magazzino. Ogni metodo porta a conto economico il costo totale degli stessi acquisti.']],corretta:2}
 ][j];
 return [{q:'Velonda applica il LIFO periodico e parte senza scorte. Compra due telai a '+a+' € ciascuno, poi un telaio a '+b+' €. Vende infine due telai a '+s+' € l’uno, senza altre operazioni. '+cosa,ans,errori,soluzione},secondo];
}
function Magazzino92({nav,id,esteso=false}){
 const [extra,apriExtra]=useState(()=>esteso||!!s2get().magazzino92?.[id]?.extra93);
 const cambiaExtra=v=>{apriExtra(v);set({extra93:v});box.current?.closest('.o-scroll')?.scrollTo(0,0)};
 const s=useS2(),base=id==='base',d=s.magazzino92?.[id]||{},fase=d.fase||0,giro=d.giro||0;
 const set=patch=>s2set(v=>({magazzino92:{...v.magazzino92,[id]:{...v.magazzino92?.[id],...patch}}}));
 const box=useRef(null),nota=useRef(null);
 const vai=(f,patch={})=>{set({...patch,fase:f});const sc=box.current?.closest('.o-scroll');if(sc)sc.scrollTop=0};
 const indice=fase-1,prova=(base?casiTelai92:riservaCasi92)(giro)[indice];
 const risposta=d[fasename(fase)]||{};
 function fasename(i){return 'prova'+i}
 const scrivi=p=>set({[fasename(fase)]:{...risposta,...p}});
 const num=prova?.ans!==undefined,consegnata=!!risposta.consegnata;
 const valida=num?/^\d+(?:[.,]\d{1,2})?$/.test((risposta.testo||'').trim()):Number.isInteger(risposta.scelta);
 const valore=num?Number((risposta.testo||'').replace(',','.')):risposta.scelta;
 const corretta=num?valore===prova.ans:valore===prova?.corretta;
 const prove=[d.prova1,d.prova2];
 function consegna(){
  if(!valida||consegnata)return;
  const esiti=prove.slice();esiti[indice]={...risposta,consegnata:true,solo:corretta&&!risposta.aiuto};
  const esito=d.esito===1?1:esiti.every(z=>z?.consegnata)?(esiti.every(z=>z.solo)?1:2):d.esito;
  set({[fasename(fase)]:esiti[indice],esito});
  requestAnimationFrame(()=>nota.current?.scrollIntoView({block:'nearest'}));
 }
 const riprova=()=>vai(1,{giro:giro+1,prova1:null,prova2:null});
 const fonti=[['IAS 2 · IFRS Foundation','https://www.ifrs.org/issued-standards/list-of-standards/ias-2-inventories/'],['Italia · OIC 13, paragrafi 43–45','https://www.fondazioneoic.eu/wp-content/uploads/2026/01/2016-12-OIC-13-Rimanenze.pdf#page=11'],['USA · FASB, Topic 330, paragrafi 6–8 del documento','https://storage.fasb.org/BMHO20241218.pdf#page=4'],['Riconciliazione · MIT OpenCourseWare','https://ocw.mit.edu/courses/15-501-introduction-to-financial-and-managerial-accounting-spring-2004/33705399b5f95a8ee60976e2e64667c6_formula.pdf#page=1']];
 const idea=base?'Velonda compra telai sempre più cari. Se attribuisce alle vendite prima i costi più recenti, cosa succede al margine rispetto a chi usa i costi più vecchi? Considera una vendita dopo gli acquisti, a ricavi identici e con scorte residue.':'Velonda USA indica una differenza tra scorte FIFO e LIFO. Per correggere il costo del venduto di quest’anno useresti tutta la differenza di fine anno o solo il suo cambiamento?';
 const ipotesi=base?['Sale','Scende','Resta uguale']:['Tutto il saldo','La variazione','Nessuno dei due'];
 return html`<${Page79} nav=${nav} title=${base?'FIFO, LIFO e costo medio':'La riserva LIFO'} tag="Bilancio" pill="Laboratorio" color=${mappa().corsi[base?'Bi1':'Bi2'].mat.color} pose="insegna">
  <div class="p84 percorso86 atl90 mag92" ref=${box}>
   <button type="button" class="btn84 extra93" onClick=${()=>cambiaExtra(!extra)}>
    <span><small>${extra?'Torna al laboratorio':base?'Simulatore e prove':'Analisi avanzata · 6 prove'}</small>
     ${extra?'Lezione e prove di base':base?'Inventario periodico e permanente':'Bilanci, imposte e indici'}</span>${Ico(extra?ChevronLeft:ChevronRight,20)}
   </button>
   ${extra?(base?html`<${Inventario93}/>`:html`<${Bilanci93} d=${d} set=${set}/>`):html`<div class="p84">
   <div class="fasi90" role="group" aria-label="Fasi del laboratorio">
    ${['Lezione','Prova 1','Prova 2'].map((a,j)=>html`<button type="button" key=${a} aria-pressed=${fase===j} disabled=${j===1&&!d.aperta||j===2&&!d.prova1?.consegnata} onClick=${()=>vai(j)}>${a}</button>`)}
   </div>
   ${!fase?html`
    ${!base&&html`<details><summary>Prima di iniziare</summary>
     <p>Serve distinguere i costi dei pezzi venduti dal valore dei pezzi rimasti. Per vedere come funzionano i lotti, puoi tornare al simulatore dei telai.</p>
     <button type="button" class="link84" onClick=${()=>apri78(nav,mappa().corsi.Bi1.caps[4])}>Ripassa FIFO, LIFO e costo medio</button>
    </details>`}
    <div class="problema84"><small>Fai una previsione · senza voto</small><h2>${idea}</h2></div>
    <div class="p84 ipotesi92">${ipotesi.map((a,j)=>html`<button type="button" key=${a} class="opz84" aria-pressed=${d.ipotesi===j} onClick=${()=>set({ipotesi:j,aperta:true})}>${a}</button>`)}</div>
    ${!d.aperta?html`<button type="button" class="link84" onClick=${()=>set({aperta:true})}>Mostrami il metodo</button>`:html`
     <p class="nota84" role="status">${d.ipotesi===1?'Hai centrato il punto. ':''}${base?'Il margine scende. Se associ alle stesse vendite costi maggiori, rimangono meno euro dopo averli sottratti.':'Conta la variazione. Parte dello scarto era già nel magazzino di inizio anno. Vediamo perché va tolta.'}</p>
     ${base?html`<${Telai92} d=${d} set=${set}/>`:html`<${RiservaTeoria92}/>`}
     ${base&&html`<p>Nel corso «Bilancio a fondo» userai la differenza tra scorte FIFO e LIFO per confrontare due imprese. Trovi il laboratorio «La riserva LIFO» nel capitolo 6.</p>`}
     <details><summary>Fonti e criteri contabili</summary>
      <p>Riferimenti controllati il 17 dicembre 2026. Gli esempi sono ipotetici.</p>
      ${fonti.map(([nome,url])=>html`<a class="fonte90" key=${url} href=${url} target="_blank" rel="noopener noreferrer">${nome} ↗</a>`)}
     </details>
     <button type="button" class="btn84" onClick=${()=>vai(d.prova1?.consegnata?2:1)}>${d.prova1?.consegnata?'Rivedi le prove':'Prova con dati nuovi'}</button>
    `}
   `:html`
    <div class="problema84"><small>${fase===1?'Calcola con dati nuovi':'Difendi la scelta'} · ${fase} di 2</small><h2>${prova.q}</h2></div>
    ${fase===1&&html`<${Formula93} tex=${base?[tex84`M=n s-\sum_{j=1}^n c_j`,tex84`I=\sum_i q_i p_i-\sum_{j=1}^n c_j`,tex84`C=\sum_{j=1}^n c_j`][giro%3]:[tex84`C_F=C_L-(R_1-R_0)`,tex84`m_F=\frac{V-[C_L-(R_1-R_0)]}{V}\cdot100\%`,tex84`I_{F,1}=I_{L,1}+R_1`][giro%3]}
      nota=${base?'Per n pezzi venduti a s euro ciascuno, somma i costi cⱼ partendo dal lotto più recente. Ogni acquisto di qᵢ pezzi a pᵢ euro entra nel costo disponibile. M indica il margine, I le scorte e C il costo del venduto.':'F e L indicano FIFO e LIFO. R₀ e R₁ sono la riserva all’inizio e alla fine. C è il costo del venduto, I le scorte, V i ricavi e m il margine in percentuale.'}/>`}
    ${num?html`<label class="scrivi84">Risposta in euro
     <input type="text" inputMode="decimal" maxLength="12" autoComplete="off" disabled=${consegnata} value=${risposta.testo||''} onInput=${e=>scrivi({testo:e.target.value})}/>
     ${risposta.testo&&!valida&&html`<small>Inserisci l’importo senza simbolo, con al massimo due decimali.</small>`}
    </label>`:prova.opzioni.map(([a],j)=>html`<button type="button" key=${giro+'-'+fase+'-'+j} class=${'opz84 risposta90'+(consegnata?(prova.corretta===j?' giusta90':valore===j?' errore90':''):'')} disabled=${consegnata} aria-pressed=${valore===j} onClick=${()=>scrivi({scelta:j})}>${a}</button>`)}
    ${!consegnata?html`
     <button type="button" class="btn84" disabled=${!valida} onClick=${consegna}>Verifica la risposta</button>
     ${risposta.aiuto?html`<div class="nota84"><b>Suggerimento</b>
      ${fase===2?(base?['Confronta il costo più recente con quello più vecchio.','Quale principio segue quel particolare bilancio?','Quanta parte dei costi rimane nel magazzino?'][giro%3]:['Controlla se il miglioramento è ripetibile.','Distingui una variazione di prezzo da una variazione delle quantità.','Un saldo costante implica una variazione nulla.'][giro%3]):base?'L’ultimo lotto basta per un solo telaio. Poi torna al prezzo del primo lotto. Controlla se la domanda chiede un costo, le scorte o il margine.':'Per una fotografia a una data usa il saldo. Per un costo annuale confronta i saldi di chiusura e di apertura, rispettando i segni.'}
     </div>`:html`<button type="button" class="link84" onClick=${()=>scrivi({aiuto:true})}>Dammi un indizio</button>`}
    `:html`
     <div ref=${nota} role="status" class=${'nota84 '+(corretta?'giusta84':'errore84')}>
      <h3>${corretta?(risposta.aiuto?'Risposta corretta con aiuto':'Risposta corretta'):'Rivedi il ragionamento'}</h3>
      ${num?html`<p>${corretta?'Hai distinto le due date di acquisto.':prova.errori.find(e=>e[0]===valore)?.[1]||'Conta un pezzo a ciascun costo. Verifica poi quale grandezza ti chiede il problema.'}</p>`:
        [prova.corretta,...[0,1,2].filter(j=>j!==prova.corretta)].map(j=>html`<p key=${j}><b>${prova.opzioni[j][0]}${j===prova.corretta?' · Corretta':j===valore?' · La tua scelta':''}</b><br/>${prova.opzioni[j][1]}</p>`)}
     </div>
     ${prova.soluzione&&html`<${Riga90} riga=${prova.soluzione}/>`}
     ${fase===1&&html`<button type="button" class="btn84" onClick=${()=>vai(2)}>Passa alla seconda prova</button>`}
     ${(fase===2||!corretta||risposta.aiuto)&&html`<button type="button" class="btn84 soft84" onClick=${riprova}>Riprova con dati diversi</button>`}
    `}
   `}
   ${(fase===2&&consegnata||!fase&&d.aperta)&&html`<button type="button" class="btn84 soft84" onClick=${()=>cambiaExtra(true)}>${base?'Simula più acquisti e vendite':'Riconcilia il bilancio e calcola gli indici'}</button>`}
   </div>`}
  </div>
 <//>`;
}
