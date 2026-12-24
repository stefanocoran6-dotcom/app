// Prima di scegliere l’obiettivo, prova a stimare il potere d’acquisto.
// Il profilo completo è disponibile solo dopo l’ingresso nell’app.
function primaStima95(){
 if(LANG!=='it')return false;
 const s=s2get();
 if(s.caffe95?.conclusa||s.onboard||s.mis||s.basi.length||s.started.length||
    Object.keys(s.ans).length||LS.raw('finlearn_user'))return false;
 try{
  if(sessionStorage.getItem(GARA_INV)||sessionStorage.getItem(LIVE_INV))return false;
 }catch{}
 return !/^#(?:stima95|gara=|sfida=)/.test(location.hash);
}
function premioCaffe95(){
 const c=s2get().caffe95;
 if(!c?.conclusa||c.invito||c.premiata||typeof K?.setStats!=='function')return;
 // Leggi lo stato corrente anche se React rimonta l’app nella stessa sessione.
 s2set({caffe95:{...c,premiata:true}});
 addXp(10);
}
function Cassetto95(){return html`<${Ogg100} n="cassetto" alto=${126} cls="cassetto95"/>`}
function Tazza95(){return html`<${Ogg100} n="tazza" alto=${68} cls="tazza95"/>`}
function CentoCaffe95(){
 return html`<svg class="cento95" viewBox="0 0 298 228" role="img" aria-label="Dei 100 caffè di oggi, tra vent’anni ne compri 50. Ogni riga rappresenta 10 caffè.">
   ${Array.from({length:100},(_,i)=>{
    const pieno=i<50,[luce,ombra]=pieno?['#58DDAB','#2FB385']:['#E9E6F5','#D6D1EA'];
    return html`<g key=${i} transform=${'translate('+(3+(i%10)*30)+' '+(4+Math.floor(i/10)*23)+')'}>
     <g class=${pieno?'pieno95':''} style=${{animationDelay:(i%10*18+Math.floor(i/10)*80)+'ms'}}>
      <path d="M17 6C25 4 25 13 17 12.500" fill="none" stroke=${ombra} strokeWidth="2.6" strokeLinecap="round"/>
      <path d="M0 4H19V10Q19 18 11 18H8Q0 18 0 10Z" fill=${ombra}/><path d="M0 4H15V10Q15 16 9 16H7Q0 16 0 9Z" fill=${luce}/>
      <ellipse cx="9.5" cy="4" rx="9.5" ry="3" fill=${luce}/>${pieno&&html`<ellipse cx="9.5" cy="4.300" rx="7.300" ry="2" fill="#8A4A22"/>`}
     </g>
    </g>`;
   })}
 </svg>`;
}
function EsitoCaffe95({n,avanti,riprova}){
 const scarto=Math.abs(n-50);
 return html`<div class="o-scr caffe95 esitoCaffe95">
   <div class="o-scroll">
    <div class="spiegaCaffe95">
     <div class="fumetto95"><${Rally} pose="indica" w=${90} alt="Rally"/>
      <span>${n===50?'Esatto! Guarda i tuoi caffè.':'Guarda che fine fanno i tuoi caffè.'}</span>
     </div>
     <div class="numeriCaffe95" role="status"><span>Tu hai detto <b>${n}</b></span><span>Ne compri <b>50</b></span></div>
     <div class="schedaCaffe95"><${CentoCaffe95}/></div>
     <h1>La banconota è la stessa.<br/>I caffè sono la metà.</h1>
     <p>${scarto?scarto+' caffè in '+(n>50?'meno':'più')+' di quanto hai detto. ':''}Con 100 € paghi 50 caffè da 2 €: 100 ÷ 2 = 50.</p>
     <p>Se i prezzi aumentano, con gli stessi soldi compri meno. Quando l’aumento è generale e dura nel tempo si chiama <mark>inflazione</mark>.</p>
    </div>
   </div>
   <footer><div><h2>Una parola nuova!</h2>${!riprova&&html`<b>+10 XP</b>`}</div>
    <button type="button" class="confermaCaffe95" onClick=${avanti}>Continua</button>
   </footer>
 </div>`;
}
function Caffe95({rest,setRest,completa,riprova=false}){
 const s=useS2(),[esempio,salva]=useState(null);
 const c=riprova?esempio:s.caffe95;
 const [n,setN]=useState(()=>Number.isInteger(c?.stima)?clamp(c.stima,0,100):80);
 const blocca=()=>riprova?salva({bloccata:true}):s2set({caffe95:{stima:n,bloccata:true}});
 if(c?.bloccata)return html`<${EsitoCaffe95} riprova=${riprova} n=${n} avanti=${()=>{
  if(!riprova){
   s2set({caffe95:{...c,conclusa:true,giorno:dayKey()}});
   // Il collegamento alla demo ha già raggiunto la sua destinazione.
   if(location.hash==='#caffe')try{history.replaceState(history.state,'',location.pathname+location.search)}catch{}
  }
  completa();
 }}/>`;
 return html`<div class="o-scr caffe95">
  <div class="o-scroll">
   <div class="provaCaffe95">
    <header>
     <div class="between82"><${Wordmark} size=${27}/>${riprova?html`<${IBtn} d=${D_X} onClick=${completa} label="Chiudi"/>`:html`<${Languages82}/>`}</div>
     <div class="fumetto95"><${Rally} pose="occhiolino" w=${84} alt="Rally"/><span>Ciao, sono Rally! A occhio…</span></div>
     <h1>Quanti caffè compri<br/>tra vent’anni?</h1>
     <div class="disegnoCaffe95" aria-hidden="true">
      <${Cassetto95}/>
      <div class="prezzi95">
       <div><small>oggi</small><${Tazza95}/><b>1 €</b></div>
       <svg viewBox="0 0 24 16" stroke="currentColor" fill="none" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><path d="M1.5 8H22M16 2L22 8L16 14"/></svg>
       <div><small>tra 20 anni</small><${Tazza95}/><b>2 €</b></div>
      </div>
     </div>
    </header>
    <section>
     <p>Hai <b>100 €</b> in un cassetto. Un caffè costa <b>1 €</b>. Immagina che tra vent’anni costi <b>2 €</b>.</p>
     <div class="schedaCaffe95">
      <label for="stimaCaffe95">La tua risposta, a occhio</label>
      <output htmlFor="stimaCaffe95">${n} caffè</output>
      <div class="cursoreCaffe95">
       <button type="button" aria-label="Un caffè in meno" disabled=${n===0} onClick=${()=>setN(v=>Math.max(0,v-1))}>−</button>
       <input id="stimaCaffe95" type="range" min="0" max="100" step="1" value=${n}
        aria-valuetext=${n+' caffè'} style=${{'--stima95':n+'%'}} onInput=${e=>setN(Number(e.target.value))}/>
       <button type="button" aria-label="Un caffè in più" disabled=${n===100} onClick=${()=>setN(v=>Math.min(100,v+1))}>+</button>
       <div aria-hidden="true"><span>0</span><span>100</span></div>
      </div>
     </div>
     <button type="button" class="confermaCaffe95" disabled=${!!rest?.busy} onClick=${blocca}>Conferma</button>
     ${!riprova&&html`<label class="o-link restore81">${rest?.busy?'Un attimo…':'Ho già un salvataggio'}
      <${RestoreInput} busy=${rest?.busy} onBusy=${()=>setRest({busy:true})} onErr=${err=>setRest({err})}/>
     </label>`}
     ${rest?.err&&html`<p role="alert">${rest.err}</p>`}
    </section>
   </div>
  </div>
 </div>`;
}
