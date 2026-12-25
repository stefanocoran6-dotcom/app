// Attività libere. Il confronto con il modello è un’autovalutazione.
function Testo83({text}){
 return html`<div class="testo83">${text.split(/\\\(([\s\S]*?)\\\)/g).map((t,i)=>i%2?equazione82(t):t)}</div>`;
}
function Avvio83({l}){
 if(!l?.aula83)return null;
 return html`<aside class="base83"><b>Prima di iniziare</b><${Testo83} text=${l.aula83.orale[0]}/><//>`;
}
function Previsione83({l}){
 const [p,setP]=useState(()=>s2get().bozze83?.[l.key]||'');
 return html`<section class="base83">${l.appro83&&html`<small>Riparti da · ${l.appro83.pre}</small>`}<b>Fai una previsione</b><${Testo83} text=${(l.campus83||l.appro83).previsione}/>
 <input value=${p} maxLength="240" onInput=${e=>{setP(e.target.value);salvaTesto83(l.key,e.target.value)}} aria-label="La tua previsione" placeholder="La mia ipotesi…" />
 </section>`;
}
function Dati83({l}){
 const a=l?.campus83;
 if(!a)return null;
 return html`<details class="base83"><summary>Rileggi dati, metodo ed esempio</summary>${s2get().bozze83?.[l.key]&&html`<p><b>La tua ipotesi</b> ${s2get().bozze83[l.key]}</p>`}
 ${[a.previsione,a.base,a.teoria,a.esempio,a.errore].map(t=>html`<${Testo83} key=${t} text=${t}/>`)}<//>`;
}
function salvaTesto83(key,v){
 s2set(s=>({bozze83:{...s.bozze83,[key]:v.slice(0,3200)}}));
}
function InvitoScritto83({c,nav}){
 const l=lessonByKey('finale-'+c.code);
 if(!l)return null;
 return html`<button type="button" class="invito83" onClick=${()=>openLesson79(nav,l)}>
  <span><small>${isDone(l.key)?'Rivedi la prova finale':s2get().bozze83?.[l.key]?'Riprendi la prova scritta':'Prova scritta di fine corso'}</small><strong>${aula83.prove[c.code][0]}</strong></span>
  ${Ico(ChevronRight,21)}
 <//>`;
}
function Oggi83({nav,ancheVuoto}){
 const s=useS2(),n=scaduti83(s).length,tot=Object.keys(s.ripassi83||{}).length;
 if(!ancheVuoto&&!n)return null;
 return html`<${Row82} icon=${History} color="#ffdfa3" title="Ripasso a distanza" sub=${n?n+' da riprendere oggi':tot?tot+' schede in calendario':'Crea le schede alla fine delle lezioni'} click=${()=>nav.go('ripasso83')}/>`;
}
function Ripasso83({nav}){
 const s=useS2(),due=scaduti83(s),key=due[0],l=key&&lessonByKey(key);
 const all=Object.entries(s.ripassi83||{}).filter(([k,v])=>schedaRipasso83(lessonByKey(k))&&Number.isFinite(v?.quando)).sort((a,b)=>a[1].quando-b[1].quando);
 if(l)return html`<${Richiamo83} key=${key} top=${html`<${TopBar} onClose=${nav.back} title=${due.length+' da ripassare'}/>`} st=${ {dati:schedaRipasso83(l)} } l=${l} ripasso=${true} onNext=${()=>{}}/>`;
 return html`<${Page79} nav=${nav} title="Ripasso a distanza" color=${MENTA} pose="insegna">
   <h2>${all.length?'Per oggi hai finito':'Come funziona'}</h2>
   <p class="testo83">Alla fine di una lezione prova a rispondere senza appunti. Se hai un dubbio, la scheda torna domani. Quando ricordi il metodo, l’intervallo cresce da 1 a 3, 7, 14, 30 e 60 giorni.</p>
   ${all.slice(0,12).map(([k,v])=>html`<${Row82} key=${k} icon=${Book79} color="#e2f6ec" title=${lessonByKey(k).title} sub=${'Ripasso '+new Date(v.quando).toLocaleDateString('it-IT')} click=${()=>openLesson79(nav,lessonByKey(k))}/>`)}
 <//>`;
}
function Richiamo83({l,top,st,onNext,ripasso}){
 const [base,errore,caso,soluzione]=st.dati;
 const [mostra,cambia]=useState(false),[risposta,scrivi]=useState('');
 const avanti=ok=>{programma83(l.key,ok);onNext()};
 const n=s2get().ripassi83?.[l.key]?.livello??-1;
 const giorni=giorni83[Math.min(n+1,giorni83.length-1)];
 const foot=mostra?html`<div class="azioni83"><${Btn} onClick=${()=>avanti(false)}>Riprova domani<//><${Btn} bg=${MENTA} onClick=${()=>avanti(true)}>${giorni===1?'Ho capito':'Tra '+giorni+' giorni'}<//></div>`:
  html`<${Btn} cls="lg" bg=${MENTA} onClick=${()=>cambia(true)}>Confronta la risposta<//>`;
 return html`<${Flow} top=${top} foot=${foot}>
   <section class="o-pad studio83">
    <div class="rally83"><div><small>${ripasso?'Ripasso a distanza':'Senza suggerimenti'}</small><h1>${mostra?'Come hai ragionato?':'Ora spiegalo tu'}</h1></div><${Rally} pose="insegna" w=${78} alt="Rally"/></div>
    <div class="base83"><b>${l.title}</b><${Testo83} text=${caso}/></div>
    ${!mostra&&html`<label>Rispondi a voce o scrivi qui
      <textarea aria-label="La tua spiegazione" placeholder="La mia conclusione è… perché…" rows="4" maxLength="1200" value=${risposta} onInput=${e=>scrivi(e.target.value)}></textarea></label>
      <details><summary>Mi serve un indizio</summary><${Testo83} text=${base}/></details>`}
    ${mostra&&html`<div class="studio83">
      ${risposta&&html`<div class="tuo83"><b>La tua risposta</b><p>${risposta}</p></div>`}
      <div class="base83 verde83"><b>Risposta ragionata</b><${Testo83} text=${soluzione}/></div>
      <div class="base83 pesca83"><b>L’errore da evitare</b><${Testo83} text=${errore}/></div>
      <small>Autovalutazione · ${giorni===1?'Il primo ripasso sarà domani.':'Se hai spiegato anche il perché, allunga l’intervallo.'}</small>
    </div>`}
   </section>
 <//>`;
}
function Scritto83({l,top,st,onNext}){
 const [scenario,compito,...risposte]=st.dati;
 const titoli=['Metodo','Risultato','Motivazione','Limiti'];
 const [testo,scrivi]=useState(()=>s2get().bozze83?.[l.key]||'');
 const [aperto,apri]=useState(false),[voti,vota]=useState(()=>s2get().giudizi83?.[l.key]||{});
 const finito=titoli.every(t=>Number.isInteger(voti[t]));
 const conclusione=()=>{s2set(s=>({giudizi83:{...s.giudizi83,[l.key]:voti}}));onNext()};
 const ref=useRef(null);
 const vai=stato=>{apri(stato);if(ref.current)ref.current.scrollTop=0};
 const modifica=e=>{const t=e.target.value;scrivi(t);salvaTesto83(l.key,t);if(Object.keys(voti).length){vota({});s2set(s=>({giudizi83:{...s.giudizi83,[l.key]:{}}}))}};
 const foot=aperto?html`<div class="azioni83"><button type="button" class="link82" onClick=${()=>vai(false)}>Rivedi il testo</button><${Btn} bg=${MENTA} disabled=${!finito} onClick=${conclusione}>Concludi la prova<//></div>`:html`<${Btn} cls="lg" bg=${MENTA} disabled=${!testo.trim()} onClick=${()=>vai(true)}>Confronta con il modello<//>`;
 return html`<${Flow} top=${top} foot=${foot} scrollRef=${ref}>
   <article class="o-pad studio83">
    <div class="rally83"><div><small>${aperto?'Autovalutazione':'Prova scritta · '+l.esame83}</small><h1>${aula83.prove[l.esame83][0]}</h1></div><${Rally} pose="insegna" w=${74} alt=""/></div>
    ${!aperto?html`<div class="base83"><b>Il caso</b><${Testo83} text=${scenario}/></div>
     <${Testo83} text=${compito}/>
     <label>La tua decisione<textarea aria-label="La tua decisione" rows="7" maxLength="3200" value=${testo} onInput=${modifica} placeholder="Indica il metodo, il risultato, la motivazione e un limite."></textarea></label>
     <small>Bozza salvata sul dispositivo. Usa soltanto i dati del caso. ${testo.length}/3200</small>
     ${testo&&html`<button class="link82" type="button" onClick=${()=>{if(window.confirm('Eliminare il testo della tua risposta?'))modifica({target:{value:''}})}}>Cancella bozza</button>`}
    `:html`<div class="tuo83"><b>La tua decisione</b><p>${testo}</p></div>
     <details><summary>Rivedi i dati del caso</summary><${Testo83} text=${scenario}/><${Testo83} text=${compito}/></details>
     <p>Confronta il ragionamento in quattro passaggi. Per ciascuno assegna 0 se manca, 1 se è parziale, 2 se lo hai motivato con i dati.</p>
     ${titoli.map((t,i)=>html`<fieldset class="base83" key=${t}><legend>${t}</legend><${Testo83} text=${risposte[i]}/>
       <div class="voti83">${['Manca','Parziale','Completo'].map((nome,j)=>html`<button type="button" key=${j} aria-pressed=${voti[t]===j} onClick=${()=>vota(v=>({...v,[t]:j}))}>${j} · ${nome}</button>`)}</div>
     </fieldset>`)}
     <div class="base83 pesca83"><b>La responsabilità di chi decide</b><${Testo83} text=${risposte[4]}/></div>
     <${Cambio83} code=${l.esame83}/>
     <b aria-live="polite">${finito?'Autovalutazione · '+Object.values(voti).reduce((a,b)=>a+b,0)+' su 8':'Valuta tutte e quattro le parti per concludere.'}</b>
    `}
   </article>
 <//>`;
}
// Il debito al 6% non è sicuro. Con tasso sicuro al 3% e premio al 5% il suo beta è 0,6.
// La parte di rischio che porta la banca alleggerisce il beta dei soci.
// Senza beneficio fiscale il costo medio resta 8%, quello di un progetto senza debito.
function calcolaBeta83(de,t,f){
 const betaD=(.06-.03)/.05,beta=1+(1-betaD)*(1-t)*de,ke=.03+beta*.05;
 const k=(ke+de*.06*(1-t))/(1+de),van=f/(1+k)-100;
 return {betaD,beta,ke,k,van:Math.abs(van)<1e-9?0:van};
}
function Beta83(){
 const [de,d]=useState(.5),[t,tax]=useState(20),[f,flusso]=useState(108.5);
 const {betaD,beta,ke,k,van:esatto}=calcolaBeta83(de,t/100,f);
 // Sotto mezzo centesimo lo schermo scrive 0,00: anche la frase deve dire pareggio.
 const van=Math.abs(esatto)<.005?0:esatto;
 const fmt=v=>v.toLocaleString('it-IT',{minimumFractionDigits:2,maximumFractionDigits:2});
 return html`<div class="studio83">
  <small>Investimento 100 € · beta operativo 1 · tasso sicuro 3% · premio 5% · debito al 6%, beta del debito ${fmt(betaD)}</small>
  ${[['Debito / mezzi propri',de,0,1.5,.1,d,''],['Beneficio fiscale',t,0,40,5,tax,'%'],['Incasso fra un anno',f,103,114,.25,flusso,'€']].map(([label,v,min,max,step,set,unit])=>html`<label key=${label}>${label} · ${fmt(v)} ${unit}
   <input type="range" min=${min} max=${max} step=${step} value=${v} onInput=${e=>set(+e.target.value)}/></label>`)}
  <div class=${'base83 '+(van>=0?'verde83':'pesca83')} aria-live="polite">
   <b>VAN · ${fmt(van)} €</b>
   <p>Beta dei soci ${fmt(beta)} · costo dei soci ${fmt(ke*100)}% · WACC ${fmt(k*100)}%</p>
   <p>${van===0?'Il progetto copre al centesimo il costo del capitale.':van>0?'Il progetto supera la soglia richiesta.':'Il flusso non remunera tutto il capitale.'}</p>
   <p>Incasso di pareggio · ${fmt(100*(1+k))} €</p>
  </div>
  <button type="button" class="link82" onClick=${()=>{d(.5);tax(20);flusso(108.5)}}>Ripristina il caso</button>
 </div>`;
}
