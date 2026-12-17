function Ponte87({m,nav}){
 const rami=m.banca==='alberi',nuovi=m.banca==='rimborsi',gruppo=rami?alberi89:nuovi?rimborsi88:tassi87;
 const i=gruppo.indexOf(m),base=m.id==='banca';
 if(!base&&i<0)return null;
 const avanti=gruppo[i+1];
 return html`<div class="memo84"><p>${base?'Cosa cambia se una parte dei depositi esce dalla banca?':m.ponte}</p>
  <button type="button" class="link84" onClick=${()=>avanti?nav.go('studio86',{id:avanti.id}):nav.go(rami?'offerte89':nuovi?'bivio88':'riva87',{})}>${avanti?avanti.tema:rami?'Le due offerte':nuovi?'Il bivio di Velonda':'Comitato di Banca Riva'} →</button>
 </div>`;
}
function Grafico87({d}){
 const sig=x=>(x>0?'+':'')+n84(x)+' pb';
 const y=x=>88-0.22*x;
 const t=x=>n84(3+x/100,2)+'%';
 return html`<figure class="curva87" aria-label="Tassi a pronti a uno e due anni">
  <figcaption>Tassi annui dopo lo shock</figcaption>
  <svg width="100%" viewBox="0 0 310 184" role="img" aria-label=${'Un anno '+t(d.x)+', due anni '+t(d.y)+', riferimento 3% annuo'}>
   <line x1="30" x2="280" y1="88" y2="88" stroke="#7990a9" strokeWidth="1.5" strokeDasharray="4 4"/>
   <line x1="51" x2="259" y1=${y(d.x)} y2=${y(d.y)} stroke="#2253a2" strokeWidth="3.5"/>
   ${[d.x,d.y].map((val,i)=>html`<g key=${i} transform=${'translate('+(i?259:51)+',0)'}>
     <circle cx="0" cy=${y(val)} r="5.5" stroke="white" strokeWidth="2" fill="#2253a2"/>
     <text y=${y(val)-13} x="0" textAnchor="middle" fill="#153665" fontSize="18" fontWeight="800">${t(val)}</text>
     <text x="0" y="156" textAnchor="middle" fontSize="14" fontWeight="700" fill="#172135">${i?'2 anni':'1 anno'}</text>
     <text x="0" y="174" textAnchor="middle" fontSize="13" fill="#475677">${sig(val)}</text>
   </g>`)}
  </svg>
  <small>Il tratteggio indica il 3% di partenza. La linea unisce due sole scadenze.</small>
 </figure>`;
}
function Confronto87({d}){
 const m=consiglio87,{righe}=m.stima(d);
 const max=Math.max(0.001,...righe.flatMap(r=>[Math.abs(r.delta),Math.abs(r.eve)]));
 const euro=a=>(a>1e-8?'+':'')+n84(a,3)+' mln €';
 const {delta,eve}=righe[0];
 const msg=Math.abs(delta)+Math.abs(eve)<1e-8?'Nessun movimento. Il prezzo del fisso torna alla pari e tutti i piani tornano ai valori iniziali.':
  Math.abs(delta)<1e-8?'Lo shock sul secondo anno cambia il prezzo, anche se non tocca il margine del primo.':
  delta*eve<0?'Senza intervento i segni divergono. Sul margine comanda il debito che si rinnova. Sul valore pesa soprattutto il rimborso finale dei prestiti a due anni.':
  'Senza intervento, la variazione del margine e quella del valore hanno lo stesso segno. Muovi il solo tasso a due anni finché il segno del valore cambia.';
 return html`<div class="p84 scheda87" aria-live="polite">
  <h3>Tre alternative a confronto</h3>
  <small>Variazioni in milioni di euro rispetto alla curva iniziale. La linea centrale è lo zero. La scala è comune ai tre piani e si adatta allo scenario.</small>
  ${righe.map(({H,delta,eve,i})=>html`<div key=${i} class="piano87">
   <strong>${m.piani[i]}</strong><small>${H?'Importo '+H+' mln €':'Nessuna copertura'}</small>
   ${[['ΔNII · 1 anno',delta],['ΔEVE · oggi',eve]].map(([label,v])=>html`<div key=${label} class="riga87">
    <div><span>${label}</span><b>${euro(v)}</b></div>
    <div class="scala87" aria-hidden="true"><div style=${{width:Math.abs(v)/max*50+'%',left:Math.min(50,50+v/max*50)+'%',background:v<0?'#be4d35':'#087560'}}></div></div>
   </div>`)}
  </div>`)}
  <div class="nota84"><b>Come leggere i segni</b><p>${msg}</p>
    <p>${Math.abs(eve)>1e-8?'Qui lo swap annulla la sensibilità del margine ma lascia 30 milioni esposti al prezzo del fisso.':'Confronta anche i piani quando cambiano i tassi.'}</p>
  </div>
 </div>`;
}
function Consiglio87({nav}){
 const s=leggiStato86(useS2()),m=consiglio87,diario=s.diari?.riva||{},ref=useRef(null);
 const step=diario.fase||0,d={...m.esempio,...diario.dati};
 const set=o=>ricorda86(m,o);
 const sposta=i=>{set({fase:i});const box=ref.current?.closest('.o-scroll');if(box)box.scrollTop=0};
 const seleziona=(x,y)=>set({dati:{x,y}});
 const apri=tipo=>{
   const prove=m.prove.filter(x=>x.tipo===tipo);
   const scelta=scegli86(s,{...m,prove},3);
   apriProva86(nav,s,avvia86(s,m,scelta));
 };
 const esercizio=s.attuale&&!s.attuale.consegnata&&codici86[s.attuale.uid]?.tema==='riva';
 return html`<${Page79} nav=${nav} title=${m.titolo} pose="indica" pill="Caso finale · Rischio di tasso" color="#f9dab3">
  <div class="p84 percorso86" ref=${ref}>
   <${Avanza86} n=${step+1} max=${3}/>
   <div class="fasi87">${['Prevedi','Impara','Decidi'].map((nome,i)=>html`<button type="button" class="opz84" key=${i} aria-pressed=${step===i} onClick=${()=>sposta(i)}>${nome}</button>`)}</div>
   ${esercizio&&html`<${Riprendi86} s=${s} nav=${nav} banca=${true}/>`}
   ${step===0&&html`<div class="p84">
    <h2>Due numeri per lo stesso bilancio</h2>
    <p>${m.obiettivo}</p>
    <div class="problema84"><b>${m.previsione}</b>
     <${Grafico87} d=${m.esempio}/>
     <${Dati86} righe=${m.quadro(m.esempio)}/>
     <small>${m.assunti}</small>
     <label class="scrivi84">La tua previsione<textarea value=${diario.pre||''} rows="3" maxLength="800" placeholder="Credo che il valore… perché…" onInput=${e=>set({pre:e.target.value})}></textarea></label>
    </div>
    <small>${m.pre}</small>
    <button class="btn84" type="button" onClick=${()=>sposta(1)}>Segui i flussi</button>
   </div>`}
   ${step===1&&html`<div class="p84">
    <${Metodo86} m=${m}/>
    <button type="button" class="btn84" onClick=${()=>sposta(2)}>Simula la riunione</button>
   </div>`}
   ${step===2&&html`<div class="p84">
    <h2>Prova le tre strategie</h2>
    <p>Il comitato può mantenere la struttura attuale, finanziare 40 milioni a tasso fisso o pagare fisso su 70 milioni tramite swap. Quale piano protegge meglio i due risultati?</p>
    <div class="scenari87">${[['Curva più ripida',-100,100],['Curva invertita',100,-100],['Rialzo parallelo',100,100],['Nessuno shock',0,0]].map(([l,x,y])=>html`<button key=${l} class="opz84" type="button" aria-pressed=${d.x===x&&d.y===y} onClick=${()=>seleziona(x,y)}>${l}</button>`)}</div>
    <div class="comandi84">
     <${Grafico87} d=${d}/>
     ${[['x','Shock a un anno'],['y','Shock a due anni']].map(([k,l])=>html`<label key=${k}><b>${l} · ${d[k]} pb</b>
      <input type="range" min="-200" max="200" step="25" value=${d[k]} aria-label=${l} onInput=${e=>set({dati:{x:d.x,y:d.y,[k]:+e.target.value}})}/></label>`)}
    </div>
    <${Confronto87} d=${d}/>
    ${diario.pre&&html`<div class="memo84">La tua previsione iniziale · ${diario.pre}</div>`}
    <h3>I dati e il calcolo completo</h3>
    <p>${m.assunti}</p><${Dati86} righe=${m.quadro(d)}/>
    <${Passi86} righe=${m.calcoli(d)}/>
    <div class="memo84"><b>Adesso tocca a te</b><p>I prossimi dossier usano dati nuovi. Consegna un parere scritto e confrontalo con il verbale proposto.</p></div>
    <button type="button" class="btn84" onClick=${()=>apri('decisione')}>Vota su un nuovo bilancio</button>
    <button type="button" class="btn84 soft84" onClick=${()=>apri('errore')}>Controlla la nota al consiglio</button>
   </div>`}
   <button type="button" class="link84" onClick=${()=>nav.go('tassi87',{})}>Tutte le lezioni sul rischio di tasso</button>
  </div>
 <//>`;
}
