// Solo italiano. Nessuna modifica al generatore condiviso con l'arbitro,
// ai semi degli inviti o alla scelta delle domande valide per la classifica giornaliera.
function motoreMix86(){
  const sessioni=new WeakMap();
  const recenti=()=>{
    const r=s2get().ultimiMix86;
    return Array.isArray(r)?r.filter(id=>typeof id==='string').slice(-36):[];
  };
  const segna=q=>{
    if(q?.casoMix86)s2set(()=>({ultimiMix86:[...recenti().filter(id=>id!==q.casoMix86),q.casoMix86].slice(-36)}));
  };
  const fascia=x=>x.g==='I'||x.g==='CC'?1:x.g==='II'?2:3;
  const categoria=t=>({moneta:'valute',paese:'valute',chi:'persone',cosa:'persone',indice:'indici',borsa:'indici',quando:'date',prima:'date'})[t]||t;
  // Conservo separati i casi contestuali e le domande di calcolo. Nei primi
  // escludo le cifre, così un calcolo strutturato resta nel relativo percorso.
  let gruppi;
  function elenco(){
    if(!gruppi){
      gruppi=[null,[],[],[]];
      for(const x of corso84.casi){
        if([x.q,...x.r.map(z=>z[0])].some(t=>/[0-9%€]/.test(t)))continue;
        gruppi[fascia(x)].push(x);
      }
    }
    return gruppi;
  }
  function estrai(liv,viste,corsi){
    const stor=risposte84(s2get()),passate=new Set(recenti());
    const libere=elenco()[liv].filter(x=>!viste.has('caso:'+x.id));
    if(!libere.length)return null;
    // Primo criterio: evitare i casi appena incontrati. Ruota anche il corso.
    // Una risposta già data nella raccolta pesa meno di un caso nuovo.
    const recentiCorsi=new Set(corsi.slice(-3));
    const priorita=x=>Number(passate.has(x.id))*16+Number(recentiCorsi.has(x.c))*8+
      Number(!!stor[x.id]?.tot)*4+Number(corsi.includes(x.c))*2+Math.random();
    let x,costo=Infinity;
    for(const candidato of libere){
      const p=priorita(candidato);
      if(p<costo){x=candidato;costo=p}
    }
    viste.add('caso:'+x.id);corsi.push(x.c);
    const ordine=ordine84(x.id,semeNuovo()%6);
    // Feedback di ogni alternativa, senza riutilizzare il testo della domanda come soluzione.
    const exp=ordine.map((j,i)=>'**'+['A','B','C'][i]+(j===0?' · Scelta corretta':' · Da rivedere')+'**\n'+x.r[j][1]).join('\n\n');
    return {tipo:'caso:'+x.c,casoMix86:x.id,livMix86:liv,corsoMix86:x.c,
      q:x.q,key:'mix86:'+x.id,lang:'it',ans:ordine.indexOf(0),options:ordine.map(j=>x.r[j][0]),
      note:[null,null,null],exp};
  }
  function tris(){
    const viste=new Set(),corsi=[];
    return [1,2,3].map(l=>estrai(l,viste,corsi));
  }
  function gira(n,viste,ultimo,veloce){
    const nuovo=()=>({usi:new Map(),corsi:[],ultimo:null,tema:null});
    if(!viste.size||!sessioni.has(viste))sessioni.set(viste,nuovo());
    const st=sessioni.get(viste);
    const liv=n<4?1:n<10?2:3;
    if(!veloce&&(n===2||n===5||n===8||(n>=10&&n%2===0))){
      const scelta=estrai(liv,viste,st.corsi);
      if(scelta)return scelta;
    }
    const rosa=GEN.tipi.filter(t=>!t.lab&&t.liv<=liv&&(!veloce||!eConto(t)||TEMPO_CONTI.test(t.id)));
    // Il livello raggiunto prevale. A intervalli si torna su un concetto
    // del livello precedente. Nemmeno due versioni inverse dello stesso fatto di fila.
    const richiesto=liv===1?1:veloce?(n%3===0?1:liv):(n%6===1?liv-1:liv);
    const priorita=t=>Number(t.id===ultimo||categoria(t.id)===st.ultimo)*1000+
      (veloce?(st.usi.get(t.id)||0)*10:0)+Number(t.liv!==richiesto)*6+
      (veloce?0:(st.usi.get(t.id)||0)*2)+Number(t.tema===st.tema)+Math.random();
    const ordine=rosa.map(t=>[t,priorita(t)]).sort((a,b)=>a[1]-b[1]);
    for(const [t] of ordine){
      for(let tentativo=0;tentativo<18;tentativo++){
        const N=GEN.crea(t.id,semeNuovo());
        if(!N||viste.has(GEN.impronta(N)))continue;
        viste.add(GEN.impronta(N));
        st.usi.set(t.id,(st.usi.get(t.id)||0)+1);
        st.ultimo=categoria(t.id);st.tema=t.tema;
        return {...garaTesto(N),livMix86:t.liv};
      }
    }
    // Ripartenza soltanto a esaurimento. Un seme deterministico di riserva
    // copre anche dispositivi il cui generatore casuale restituisce un valore fisso.
    for(const [t] of ordine)for(let k=0;k<200;k++){
      const N=GEN.crea(t.id,(n*65537+k)>>>0);
      if(!N||viste.has(GEN.impronta(N)))continue;
      viste.add(GEN.impronta(N));st.ultimo=categoria(t.id);st.tema=t.tema;
      st.usi.set(t.id,(st.usi.get(t.id)||0)+1);
      return {...garaTesto(N),livMix86:t.liv};
    }
    viste.clear();
    const t=ordine[0][0];
    for(let k=0;k<100;k++){
      const N=GEN.crea(t.id,k);
      if(N){viste.add(GEN.impronta(N));return {...garaTesto(N),livMix86:t.liv}}
    }
    throw Error('Generatore privo di prove valide');
  }
  // Il primo errore conserva la precedenza. Per ogni coda si privilegiano
  // le lezioni non ancora incontrate nel ripasso e poi si colmano i posti.
  function ripasso(p){
    const scelte=[],chiavi=new Set(),lezioni=new Set();
    for(const gruppo of [p.err,p.due,p.rip]){
      const nuovi=[],altro=[],prossime=new Set(lezioni);
      for(const q of gruppo){
        if(chiavi.has(q.key))continue;
        const id=gruppo80(q);
        (prossime.has(id)?altro:nuovi).push(q);prossime.add(id);
      }
      for(const q of nuovi.concat(altro)){
        if(chiavi.has(q.key))continue;
        chiavi.add(q.key);lezioni.add(gruppo80(q));scelte.push(q);
        if(scelte.length===5)return scelte;
      }
    }
    return scelte;
  }
  return {gira,tris,ripasso,segna,elenco};
}

function TrisMix86({nav}){
  const [mazzo,cambia]=useState(()=>mixGiochi86.tris()),[i,vai]=useState(0);
  const [scelta,scegli]=useState(null),[risposte,registra]=useState([]),[testo,scrivi]=useState('');
  const box=useRef(null),stop=useRef(false);
  const inizio=()=>{const el=box.current?.closest('.o-scroll');if(el)el.scrollTop=0};
  const q=mazzo[i],x=q&&perId84.get(q.casoMix86),risposto=risposte.length>i;
  const avanza=()=>{stop.current=false;vai(i+1);scegli(null);scrivi('');inizio()};
  const riparti=()=>{cambia(mixGiochi86.tris());registra([]);vai(0);inizio()};
  const invia=()=>{
    if(stop.current||scelta===null||(i===2&&!testo.trim()))return;
    stop.current=true;mixGiochi86.segna(q);registra([...risposte,scelta]);inizio();
  };
  return html`<${Page79} nav=${nav} title="Tris di casi" color="#ffdfb8" pose="indica">
    <div class="p84" ref=${box}>
      ${q?html`<div class="p84">
        <small>${i+1} di 3 · ${['Interpreta','Analizza','Difendi'][i]} · ${corso84.corsi[x.c][0]}</small>
        <div class="problema84"><h2>${x.q}</h2></div>
        ${!risposto?html`<div class="p84">
          ${q.options.map((o,j)=>html`<button key=${j} type="button" class="opz84" aria-pressed=${scelta===j} onClick=${()=>scegli(j)}><b>${['A','B','C'][j]}</b><span>${o}</span></button>`)}
          ${i===2&&html`<label class="scrivi84">Quale fatto giustifica la scelta? Cosa ti farebbe cambiare idea?
            <textarea rows="4" maxLength="900" value=${testo} onInput=${e=>scrivi(e.target.value)}/></label>`}
          <button type="button" class="btn84" disabled=${scelta===null||(i===2&&!testo.trim())} onClick=${invia}>Verifica la decisione</button>
          <small>Giro di pratica senza punti. Il punteggio riguarda le tre scelte. La motivazione resta su questa schermata per confrontarla con la soluzione.</small>
        </div>`:html`<div class="p84">
          <h2>${q.ans===scelta?'Scelta corretta':'Rivedi la scelta'}</h2>
          ${testo&&html`<div class="memo84"><b>La tua motivazione</b><p>${testo}</p></div>`}
          ${q.options.map((o,j)=>html`<div key=${j} class=${'nota84 '+(j===q.ans?'giusta84':j===scelta?'errore84':'')}>
            <small>${j===q.ans?'Risposta corretta':j===scelta?'La tua risposta':'Alternativa'}</small>
            <b>${o}</b><p>${x.r.find(a=>a[0]===o)[1]}</p></div>`)}
          ${i===2&&html`<p>Controlla se hai citato un dato del caso, spiegato il nesso e indicato un limite.</p>`}
          <button type="button" class="btn84" onClick=${avanza}>${i===2?'Vedi il bilancio':'Caso successivo'}</button>
        </div>`}
      </div>`:html`<div class="p84">
        <h2>${risposte.filter((a,j)=>a===mazzo[j].ans).length} scelte corrette su 3</h2>
        <p>Riapri la lezione su cui vuoi lavorare. I risultati della sfida principale restano invariati.</p>
        ${mazzo.map((m,j)=>{const a=perId84.get(m.casoMix86),l=lessonByKey(a.k);return html`<button class="voce84" type="button" key=${a.id} onClick=${()=>openLesson79(nav,l)}>
          <small>${m.ans===risposte[j]?'Corretta':'Da rivedere'} · ${a.id}</small><b>${l.title} →</b></button>`})}
        <button type="button" class="btn84" onClick=${riparti}>Altri tre casi</button>
      </div>`}
    </div>
  <//>`;
}


function FormulaGioco86({q}){
  if(!q.key?.startsWith('gen:'))return null;
  const metodo=metodoQuiz82(q);
  if(!metodo)return null;
  const margine=q.key.startsWith('gen:margine:');
  return html`<div style="margin-top:10px">
    <${Formula82} metodo=${metodo} title="Regola di calcolo"/>
    ${margine&&html`<p class="o-s">R sono i ricavi netti e C tutti i costi dello stesso anno. Il margine netto (net profit margin) misura quanti euro di utile restano per 100 € di ricavi.</p>`}
  </div>`;
}

export function integraMix86(s,swap){
  function sostituisci(header,body){
    const from=s.indexOf(header),end=s.indexOf('\n}',from);
    if(from<0||end<=from)throw Error('Manca il motore '+header);
    s=swap(s,s.slice(from,end+2),header+'\n  '+body+'\n}');
  }
  sostituisci('function serieDomanda(n, viste, ultimo) {','return mixGiochi86.gira(n,viste,ultimo,false);');
  sostituisci('function tempoDomanda(viste, ultimo) {','return mixGiochi86.gira(viste.size,viste,ultimo,true);');
  sostituisci('function dailyItems82(p){','return mixGiochi86.ripasso(p);');
  const helper=['const mixGiochi86=('+motoreMix86.toString()+')();',TrisMix86.toString(),FormulaGioco86.toString()].join('\n');
  s=swap(s,'const SERIE_VITE = 3;',helper+'\nconst SERIE_VITE = 3;');
  s=swap(s,'const SCREENS = {','const SCREENS = {\n  trisMix86:p=>html`<${TrisMix86} nav=${p.nav}/>`,');
  s=swap(s,'    giocata(sel === q.ans);\n    if (sel === q.ans) {','    mixGiochi86.segna(q);\n    giocata(sel === q.ans);\n    if (sel === q.ans) {');
  s=swap(s,'key=${n} q=${q} label=${`Domanda ${n + 1}`} sel=${sel}','key=${n} q=${q} label=${`Domanda ${n + 1} · ${q.casoMix86?"Caso":"Quiz"} · Livello ${q.livMix86}`} sel=${sel}');
  s=swap(s,'title="La serie" sub="Senza fine: al terzo errore si chiude"','title="La serie" sub="Quiz e casi, tre vite. La difficoltà sale"');
  const titolo='<h2 class="section82">${it82?"Giochi in solitaria":"Solo games"}</h2>';
  s=swap(s,titolo,titolo+'\n      <${Row82} icon=${ListChecks} color="#ffdfb8" title="Tris di casi" sub="Tre corsi, tre livelli. Difendi l’ultima scelta" click=${()=>nav.go("trisMix86")}/>');
  for(const click of ['() => giornoCondividi(nav)','condiv']){
    const target='foot=${html`<${Btn} cls="lg" bg="#fff" onClick=${'+click+'}>${Ico(Share2, 20)} Condividi il risultato<//>${tornaSfide(nav)}`}';
    s=swap(s,target,target.replace('${tornaSfide(nav)}','<button type="button" class="o-link" style="width:100%;margin-top:8px;min-height:44px" onClick=${()=>nav.go("trisMix86")}>Tris di casi · senza punti</button>${tornaSfide(nav)}'));
  }
  // Il testo italiano corregge l’equivalenza fra competenza e cassa, lasciando
  // invariati dati, opzioni e serializzazione delle gare anche per i vecchi inviti.
  const estraiRiga=inizio=>{
    const a=s.indexOf(inizio);
    if(a<0)throw Error('Manca la regola sul margine');
    return s.slice(a,s.indexOf('\n',a));
  };
  s=swap(s,estraiRiga("q: (p, W) => `In un anno un'azienda incassa ${W.soldi(p.R)}"),
    'q: (p, W) => `Ricavi netti di ${W.soldi(p.R)} e costi complessivi di ${W.soldi(p.C)}, imposte incluse. Non ci sono altri proventi. Qual è il margine netto annuo in percentuale?`,');
  s=swap(s,estraiRiga('exp: (p, W, ok) => `È il **margine di utile**'),
    'exp: (p, W, ok) => `Il **margine netto** (net profit margin) esprime l’utile dopo le imposte per ogni 100 di ricavi. Vendere a credito può far crescere i ricavi prima degli incassi.\\n\\n$$m_{\\\\%} = \\\\frac{R-C}{R} \\\\times 100$$\\n\\nR sono i ricavi netti e C i costi complessivi dello stesso anno, imposte incluse.\\n\\n$$m_{\\\\%} = \\\\frac{${W.fn(p.R)}-${W.fn(p.C)}}{${W.fn(p.R)}} \\\\times 100 = ${W.f(W.pct(ok))}$$\\n\\nSu ogni 100 di vendite restano ${W.n(ok)} di utile. Il ricarico dividerebbe per il costo del bene, una base diversa. Gli incassi e i pagamenti vanno verificati nel rendiconto finanziario.`,');
  // Stessa regola simbolica nei tre contenitori del gioco. Nessun dato sostituito
  // prima della risposta: resta possibile svolgere il calcolo in autonomia.
  for(const anchor of ['<div style=${{ marginTop: short ? 18 : 16, position: \'relative\' }}><${Options} q=${q}', '<div style="margin-top:16px"><${OpzioniScalata} q=${q}', '<div class="o-col" style="gap:10px;margin-top:16px">${q.options.map((o, k) => html`<${Opt}']){
    s=swap(s,anchor,'<${FormulaGioco86} q=${q}/>'+anchor);
  }
  return s;
}

