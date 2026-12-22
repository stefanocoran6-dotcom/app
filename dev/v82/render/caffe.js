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
function Cassetto95(){
 return html`<svg class="cassetto95" viewBox="0 0 168 126" fill="none" stroke="#1b2029" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">
   <path d="M3 73L19 45H148L165 73Z" fill="#79502a"/>
   <g transform="rotate(-5 88 47)">
    <rect x="34" y="13" width="106" height="56" rx="5" fill="#85ecc0"/>
    <rect x="39" y="18" width="96" height="46" rx="3" stroke="#328568" stroke-width="1.5"/>
    <g fill="#185442" stroke="none" font-weight="800" font-size="12">
     <text x="44" y="32">100</text><text x="105" y="59">100</text>
    </g>
    <image href="./moneta.svg" x="71" y="25" width="32" height="32"/>
   </g>
   <path d="M4 109V119M164 109V119" stroke-width="3.5"/>
   <path d="M1.5 72H166.5V113H1.5Z" fill="#eaa84f"/>
   <path d="M10 80H158V105H10Z" stroke="#bd7733" stroke-width="1.7"/>
   <circle cx="84" cy="92.5" r="7" fill="#ffdc4c"/>
 </svg>`;
}
function Tazza95(){
 return html`<svg class="tazza95" viewBox="0 0 54 68" stroke="#1b2029" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
   <g class="vapore95" stroke="#5c9db8" opacity=".7">
    <path d="M19 21C12 14 26 10 19 3M31 21C24 14 38 10 31 3"/>
   </g>
   <ellipse cx="27" cy="62" rx="25" ry="3.5" fill="#fff"/>
   <path d="M41 35C58 32 54 49 40 51"/>
   <path d="M10 32V47Q10 59 22 60H33Q44 59 44 47V32Z" fill="#fff"/>
   <path d="M36 36V57Q43 56 43 47V34Z" stroke="none" fill="#e1e9f4"/>
   <ellipse cx="27" cy="32" rx="17" ry="4.25" fill="#a65c29"/>
   <path d="M19 32Q25 30 30 31" stroke="#f6c587" stroke-width="1.25"/>
 </svg>`;
}
function CentoCaffe95(){
 return html`<svg class="cento95" viewBox="0 0 298 228" role="img" aria-label="Dei 100 caffè di oggi, tra vent’anni ne compri 50. Ogni riga rappresenta 10 caffè." fill="none" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round">
   ${Array.from({length:100},(_,i)=>{
    const pieno=i<50;
    return html`<g key=${i} stroke=${pieno?'#171d26':'#b0c1d6'} stroke-dasharray=${pieno?undefined:'2 2.5'}
     transform=${'translate('+(3+(i%10)*30)+' '+(4+Math.floor(i/10)*23)+')'}>
     <g class=${pieno?'pieno95':''} style=${{animationDelay:(i%10*18+Math.floor(i/10)*80)+'ms'}}>
      <path d="M18 5C25 3 25 13 18 13"/>
      <path d="M1 4V11Q1 18 9 18H11Q18 18 18 11V4Z" fill="#fff"/>
      ${pieno?html`<ellipse cx="9.5" cy="4" rx="8.5" ry="3" fill="#aa5b2f"/>`:html`<path d="M1 4H18"/>`}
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
