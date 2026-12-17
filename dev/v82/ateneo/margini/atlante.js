// I progressi delle schede sono separati dalle lezioni e dalle gare.
const sezioni90=[
 ['cedole','Come maturano gli interessi?','Cedole, indici e inflazione','#d2f3df'],
 ['rimborso','Quando rientra il capitale?','Scadenze e ammortamento','#ffdfbf'],
 ['italia','Che cosa emette il Tesoro?','Titoli di Stato italiani','#cfe6ff'],
 ['credito','Chi assorbe le perdite?','Garanzie e priorità','#f8d7dc'],
 ['diritti','Chi può cambiare i flussi?','Opzioni e conversione','#e6ddff'],
 ['emittenti','Chi ti deve i soldi?','Emittenti e rating','#cbede9'],
 ['mercato','Quali altre condizioni contano?','Valute, finalità e rischi speciali','#ffe9b2']
];
const titoli90=sezioni90.flatMap(([k,,,colore])=>elenco90[k].map(a=>({...a,gruppo:k,colore})));
const indice90=Object.fromEntries(titoli90.map(a=>[a.id,a]));
const cerca90=t=>t.toLocaleLowerCase('it-IT').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/€/g,'euro').replace(/[^a-z0-9]/g,'');
const filtra90=(lista,t)=>lista.filter(m=>t.trim().split(/\s+/).every(v=>cerca90([m.id,m.nome,m.en,m.alias].join(' ')).includes(cerca90(v))));
function statoTitoli90(s){return leggiStato86(s).titoli90||{}}
function registra90(fn){aggiorna86(s=>({...s,titoli90:fn(s.titoli90||{})}))}
function salvaTitolo90(id,patch){
 registra90(s=>({...s,ultimo:id,casi:{...s.casi,[id]:{...s.casi?.[id],...patch}}}));
}
function conta90(s,m){return m.prove.filter((q,i)=>s.casi?.[m.id]?.[i]?.solo).length}
function ordine90(m,i,n=0){
 const seed=[...m.id].reduce((x,y)=>Math.imul(x^y.charCodeAt(0),16777619),2166136261);
 return mescola86([0,1,2],(seed+Math.imul(2654435761,i+1)+Math.imul(n,72457))>>>0);
}
function esame90(a,ora){
 const ok=a.scelta===0,solo=ok&&!a.aiuto,ripasso=solo?Math.min(4,(a.ripasso||0)+1):0;
 return {...a,consegnata:true,ok,solo:!!(a.solo||solo),ripasso,attendi:ora+[0,1,3,7,21][ripasso]*86400000};
}
function prossimo90(s,evita,ora){
 const candidati=titoli90.flatMap(m=>m.prove.map((_,i)=>{
   const a=s.casi?.[m.id]?.[i],attesa=a?.attendi;
   const priorita=a&&!a.consegnata?0:attesa<=ora?1:!a?2:3;
   return {id:m.id,i,priorita,scadenza:attesa||0,ordine:Math.random()};
 }));
 return candidati.filter(x=>x.id!==evita).sort((a,b)=>a.priorita-b.priorita||a.i-b.i||a.scadenza-b.scadenza||a.ordine-b.ordine)[0];
}
function entra90(nav,id,fase,replace=false,modalita=false){
 salvaTitolo90(id,fase!=null?{fase}:{});
 nav[replace?'replace':'go']('titolo90',{id,modalita});
}
function mista90(nav,s,evita){
 const {id,i}=prossimo90(s,evita,Date.now()),a=s.casi?.[id]?.[i];
 if(a?.consegnata)salvaTitolo90(id,{[i]:{solo:a.solo,ripasso:a.ripasso,n:(a.n||0)+1}});
 entra90(nav,id,i+1,!!evita,true);
}
function Porta90({nav,l,code,breve}){
 const elenco=l?titoli90.filter(m=>m.lezione===l.key):[];
 if(l&&!elenco.length&&!['basi-2-2','basi-15-3','studio-Ob1-7','studio-Ob1-8','studio-IT1-2'].includes(l.key))return null;
 if(code&&!['Ob1','Ob2','Ob3','IT1'].includes(code))return null;
 if(breve&&!l&&!code)return null;
 const m=elenco.length===1?elenco[0]:null;
 return html`<button type="button" class="invito83 porta86 atlas90" onClick=${()=>m?entra90(nav,m.id):nav.go('atlante90',{})}>
   <span><small>${m?'Approfondisci · due prove':'50 schede · 100 prove · simulatore'}</small><strong>${m?m.nome:'Tipi di obbligazioni'}</strong></span>
   <span aria-hidden="true">→</span>
 </button>`;
}
function Atlante90({nav}){
 const stato=statoTitoli90(useS2()),[term,cerca]=useState(''),lista=filtra90(titoli90,term);
 const n=titoli90.reduce((a,m)=>a+conta90(stato,m),0),u=indice90[stato.ultimo];
 const [filtro,setFiltro]=useState('');
 const visibili=lista.filter(m=>!filtro||m.gruppo===filtro);
 const exact=lista.find(m=>cerca90(m.id)===cerca90(term)||cerca90(m.nome)===cerca90(term));
 return html`<${Page79} nav=${nav} title="Tipi di obbligazioni" pill="50 schede · 7 percorsi" color="#c6ede4" pose="insegna">
  <div class="p84 percorso86 atl90">
    <div><h2>Un titolo, più caratteristiche</h2>
    <p>Un BTP ordinario è un prestito allo Stato, a tasso fisso e con capitale rimborsato alla fine. Sono tre risposte diverse sullo stesso contratto.</p></div>
    <div class="cerca90"><label>Trova un’obbligazione
      <input aria-label="Trova un’obbligazione" type="search" value=${term} placeholder="CCTeu, CoCo, zero coupon…" onInput=${e=>{cerca(e.target.value);setFiltro('')}}/></label>
    </div>
    ${!term&&!filtro&&html`<div class="p84 intro90">
     ${u&&html`<button class="link84" type="button" onClick=${()=>entra90(nav,u.id)}>Riprendi · ${u.nome} →</button>`}
     <button type="button" class="lancio90" onClick=${()=>nav.go('flussi90',{})}>
      <span class="icona90" aria-hidden="true"><i></i><i></i><i></i><i></i></span>
      <span><b>Confronta i pagamenti</b><small>Quattro prestiti, anno per anno</small></span><b aria-hidden="true">→</b></button>
     <div class="duo90"><button class="link84" type="button" onClick=${()=>nav.go('confronto90',{})}>Due titoli a confronto</button>
       <button class="link84" type="button" onClick=${()=>mista90(nav,stato)}>Sfida mista →</button></div>
     <div><small>${n} di 100 prove risolte senza indizi</small><progress max="100" value=${n}></progress></div>
    </div>`}
    ${(term||filtro)&&html`<div class="riga90"><strong aria-live="polite">${visibili.length} ${visibili.length===1?'scheda':'schede'}</strong><button type="button" class="link84" onClick=${()=>{cerca('');setFiltro('')}}>Mostra tutte</button></div>`}
    ${!visibili.length&&html`<p>Prova con il nome inglese o una sigla. Per esempio, cerca FRN per il tasso variabile.</p>`}
    <div class="lista90">${[...sezioni90].sort((a,b)=>Number(b[0]===exact?.gruppo)-Number(a[0]===exact?.gruppo)).map(([k,t,nome,col])=>{
     const i=sezioni90.findIndex(x=>x[0]===k);
     const v=visibili.filter(m=>m.gruppo===k);
     if(!v.length)return null;
     return html`<div key=${k} class="fam90">
       <button type="button" class="tit90" style=${{'--tinta90':col}} aria-expanded=${!!(term||filtro)} onClick=${()=>{if(term){cerca('');setFiltro(k)}else setFiltro(filtro?'':k)}}>
        <span class="num90">${i+1}</span><span><b>${nome}</b><small>${t}</small></span><strong>${term?'→':filtro?'−':'+'}</strong>
       </button>
       ${(term||filtro)?v.map(m=>html`<button type="button" class="scelta90" key=${m.id} onClick=${()=>entra90(nav,m.id)}>
        <span><b>${m.nome}</b><small>${m.en}</small></span><span>${conta90(stato,m)}/2 ›</span></button>`):null}
      </div>`;
    })}</div>
    <button class="btn84 soft84" type="button" onClick=${()=>nav.go('alberi89',{})}>Laboratorio degli alberi binomiali →</button>
    <small>Gli esempi sono didattici. Le clausole effettive dipendono dal prospetto e dalle condizioni di ciascuna emissione.</small>
  </div>
 <//>`;
}
function Riga90({riga}){
 const [tex,plain,nota]=riga,area=useRef(null),[lunga,misura]=useState(false);
 useEffect(()=>{
   const el=area.current;if(!el)return;
   const leggi=()=>misura(el.clientWidth>0&&el.scrollWidth>el.clientWidth+3);
   leggi();
   if(typeof ResizeObserver==='undefined')return;
   const ro=new ResizeObserver(leggi);ro.observe(el);
   if(el.firstElementChild)ro.observe(el.firstElementChild);
   return ()=>ro.disconnect();
 },[tex]);
 return html`<div class="equaz84">
  <div class="math84" ref=${area} tabIndex="0" aria-label=${plain}>${equazione82(tex,plain)}</div>
  ${lunga&&html`<small>Scorri la formula in orizzontale ↔</small>`}
  <details><summary>In testo</summary><span>${plain}</span></details>
  <p>${nota}</p></div>`;
}
function Conti90({righe}){
 return html`${righe.map((riga,j)=>html`<${Riga90} key=${j} riga=${riga}/>`)}`;
}
function Metodo90({m}){
 return html`<div class="p84 metodo90">
  <div><h3>L’idea</h3><p>${m.idea}</p></div>
  <div><h3>Come funziona</h3><p>${m.regola}</p></div>
  <div class="memo84"><h3>Un caso svolto</h3><p>${m.caso}</p></div>
  <${Conti90} righe=${m.calcoli}/>
  <div><h3>Come leggere il risultato</h3><p>${m.lettura}</p></div>
  <div class="nota84"><h3>Quando cambia la conclusione</h3><p>${m.limite}</p></div>
  <div><h3>Errore da evitare</h3><p>${m.errore}</p></div>
  <a class="fonte90" href=${m.fonte[1]} target="_blank" rel="noopener noreferrer">${m.fonte[0]} ↗</a>
 </div>`;
}
function Titolo90({nav,id,modalita=false}){
 const s=statoTitoli90(useS2()),m=indice90[id],box=useRef(null),d=s.casi?.[id]||{};
 if(!m)return html`<${Atlante90} nav=${nav}/>`;
 const fase=d.fase||0,i=fase-1,q=m.prove[i],a=d[i]||{},visibile=!!d.aperta;
 const lezione=lessonByKey(m.lezione);
 const set=p=>salvaTitolo90(id,p),agg=p=>set({[i]:{...a,...p}});
 const su=()=>{const el=box.current?.closest('.o-scroll');if(el)el.scrollTop=0};
 const vai=f=>{set({fase:f});su()};
 const rifai=j=>{const vecchio=d[j]||{};set({[j]:{solo:vecchio.solo,ripasso:vecchio.ripasso,n:(vecchio.n||0)+1},fase:j+1});su()};
 const apriAiuto=()=>{if(!a.consegnata&&!a.aiuto)agg({aiuto:true})};
 const ordine=ordine90(m,i,a.n||0);
 return html`<${Page79} nav=${nav} title=${m.nome} color=${m.colore} pill=${sezioni90.find(z=>z[0]===m.gruppo)[2]} pose="insegna">
  <div class="p84 percorso86 atl90" ref=${box}>
   <small>${m.en} · ${conta90(s,m)}/2 senza indizi</small>
   <div class="fasi90">${['Lezione','Prova 1','Prova 2'].map((t,j)=>html`<button type="button" key=${j} aria-pressed=${fase===j} onClick=${()=>vai(j)}>${t}</button>`)}</div>
   ${fase===0?html`<div class="p84">
    <div class="problema84"><small>Fai una previsione</small><h2>${m.previsione}</h2><p>${m.obiettivo}</p></div>
    ${!visibile&&html`<button type="button" class="btn84" onClick=${()=>set({aperta:true})}>Scopri come funziona</button>`}
    ${visibile&&html`<div class="p84"><${Metodo90} m=${m}/>
     <button type="button" class="btn84" onClick=${()=>vai(1)}>Prova con dati nuovi →</button>
     ${lezione&&html`<button type="button" class="link84" onClick=${()=>openLesson79(nav,lezione)}>Lezione collegata · ${lezione.title} →</button>`}
     <button type="button" class="link84" onClick=${()=>nav.go('confronto90',{id})}>Confronta con un altro titolo →</button>
     ${['cedole','rimborso'].includes(m.gruppo)&&html`<button type="button" class="link84" onClick=${()=>nav.go('flussi90',{})}>Confronta i pagamenti →</button>`}
    </div>`}
   </div>`:html`<div class="p84" key=${id+fase+(a.n||0)}>
    ${m.calcoli.length>0&&html`<details class="ripasso90"><summary>Formule ed esempio svolto</summary><p>${m.caso}</p><${Conti90} righe=${m.calcoli}/></details>`}
    <div class="problema84"><small>${i===0?'Applica il metodo':'Cambia un’ipotesi'}</small><h3>${q.domanda}</h3></div>
    <div class="p84 alt90">${ordine.map((j,k)=>html`<div key=${j}>
     <button type="button" class=${'opz84 risposta90'+(a.consegnata?j===0?' giusta90':a.scelta===j?' errore90':'':'')} disabled=${!!a.consegnata} aria-pressed=${a.scelta===j} onClick=${()=>agg({scelta:j})}>
     ${String.fromCharCode(65+k)} · ${q.opzioni[j][0]}</button>
     ${a.consegnata&&html`<p><b>${j===0?'Corretta. ':j===a.scelta?'La tua scelta. ':''}</b>${q.opzioni[j][1]}</p>`}
    </div>`)}</div>
    ${!a.consegnata?html`<div class="p84">
     ${a.aiuto?html`<div class="memo84">${q.indizio}</div>`:html`<button type="button" class="link84" onClick=${apriAiuto}>Mostra un indizio</button>`}
     <button type="button" class="btn84 invia90" disabled=${a.scelta==null} onClick=${()=>agg(esame90(a,Date.now()))}>Verifica la risposta</button>
    </div>`:html`<div class="p84 feedback90">
     <div class="nota84" role="status"><h3>${a.ok?a.aiuto?'Corretta con indizio':'Corretta senza indizi':'Rivedi la scelta'}</h3>
      <p>${q.esito}</p>${!a.ok&&html`<p><b>Suggerimento</b> · ${q.indizio}</p>`}</div>
     <${Conti90} righe=${q.calcoli}/>
     ${modalita&&html`<button type="button" class="btn84" onClick=${()=>mista90(nav,s,id)}>Cambia argomento →</button>`}
     <button type="button" class="btn84 soft84" onClick=${()=>d[1-i]?.consegnata?rifai(1-i):vai(2-i)}>${i===0?'Passa alla seconda prova':'Torna alla prima prova'}</button>
     <button type="button" class="link84" onClick=${()=>rifai(i)}>Riprova questo caso</button>
    </div>`}
   </div>`}
   <button type="button" class="link84" onClick=${()=>nav.replace('atlante90',{})}>Tutti i tipi di obbligazioni →</button>
  </div>
 <//>`;
}
const coppie90=[['btpitalia','btpei','Inflazione italiana o europea?','Guarda l’indice di riferimento, quando ricevi la rivalutazione e su quali importi opera il minimo garantito.'],
 ['frn','inversa','Se i tassi salgono','A parità di altre condizioni l’indice entra con segno opposto. Verifica prima se è attivo un limite alla cedola.'],
 ['covered','abs','Chi risponde se i prestiti non pagano?','Segui il credito verso la banca e poi i beni a copertura. Nell’altra struttura individua il veicolo e la priorità dei pagamenti.'],
 ['callable','puttable','Chi può interrompere il prestito?','Se i tassi scendono il debitore può voler rifinanziare. Se salgono il creditore può voler reinvestire. Cerca chi ha il diritto.'],
 ['convertibile','reverse','Chi sceglie di ricevere azioni?','Confronta un diritto che permette di partecipare al rialzo e una consegna che può scaricare la perdita sul portatore.'],
 ['subordinato','at1','Due debiti della stessa banca','Cerca l’ordine delle perdite, la possibilità di rinviare o cancellare la cedola e le condizioni per il taglio del capitale.'],
 ['green','slb','Progetto o risultato?','Segui il denaro raccolto nel primo caso. Nel secondo controlla il parametro osservato e il pagamento che dipende dal risultato.']];
function Confronto90({nav,id}){
 const iniziale=coppie90.find(c=>c.slice(0,2).includes(id));
 const [scelte,set]=useState(id?[id,iniziale?.slice(0,2).find(k=>k!==id)||(id==='btp'?'bot':'btp')]:['btpitalia','btpei']);
 const [a,b]=scelte.map(k=>indice90[k]), [voce,scegli]=useState('idea');
 const c=coppie90.find(c=>c.slice(0,2).every(t=>scelte.includes(t)));
 return html`<${Page79} nav=${nav} title="Due titoli a confronto" pill="Obbligazioni" color="#fbe0bc" pose="insegna">
  <div class="p84 percorso86 atl90">
    <h2>${c?c[2]:'Possono coesistere nello stesso contratto?'}</h2>
    <label>Confronti guidati<select value=${c?c[0]:''} onChange=${e=>set(coppie90.find(t=>t[0]===e.target.value).slice(0,2))}>
     <option disabled value="">Scelta libera</option>${coppie90.map(v=>html`<option key=${v[0]} value=${v[0]}>${v[2]}</option>`)}</select></label>
    ${scelte.map((id,j)=>html`<label key=${j}>${j?'Secondo titolo':'Primo titolo'}
     <select value=${id} onChange=${e=>set(scelte.map((k,i)=>i===j?e.target.value:k))}>
      ${sezioni90.map(([g,,l])=>html`<optgroup key=${g} label=${l}>${titoli90.filter(m=>m.gruppo===g).map(m=>html`<option key=${m.id} value=${m.id} disabled=${m.id===scelte[1-j]}>${m.nome}</option>`)}</optgroup>`)}
     </select></label>`)}
    <div class="fasi90">${[['idea','L’idea'],['regola','Regola'],['limite','Limiti']].map(([k,t])=>html`<button type="button" key=${k} aria-pressed=${voce===k} onClick=${()=>scegli(k)}>${t}</button>`)}</div>
    <div class="duello90">${[a,b].map(m=>html`<div key=${m.id} style=${{'--tinta90':m.colore}}>
     <h3>${m.nome}</h3><p>${m[voce]}</p><button class="link84" type="button" onClick=${()=>entra90(nav,m.id,0)}>Apri scheda →</button></div>`)}</div>
    <div class="memo84"><h3>Dove guardare</h3><p>${c?c[3]:'Ricostruisci i flussi in ordine di data e identifica il debitore, le garanzie e chi può esercitare una scelta. Due etichette possono descrivere aspetti diversi dello stesso titolo.'}</p></div>
  </div>
 <//>`;
}
