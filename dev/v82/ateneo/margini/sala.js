function Curva88({d,z}){
 const punti=Array.from({length:25},(_,j)=>{const x=-200+j*25;return {x,...bivio88.prezzo({...d,x})}});
 const X=x=>36+(x+200)*.415,Y=y=>15+(107-y)*10.4;
 const linea=k=>punti.map(o=>X(o.x)+','+Y(o[k])).join(' ');
 const ref='Prezzo senza richiamo '+n84(z.libero,2)+' €, con richiamo '+n84(z.rich,2)+' €. Differenza '+n84(z.diritto,2)+' €.';
 return html`<figure class="graf88">
  <figcaption>Prezzo per 100 € di nominale</figcaption>
  <svg width="100%" role="img" aria-label=${ref} viewBox="0 0 310 204">
   ${[95,100,105].map(v=>html`<g key=${v}>
    <text x="29" y=${Y(v)+4} textAnchor="end">${v}</text>
    <line x1="36" x2="285" y1=${Y(v)} y2=${Y(v)} stroke="#dce1ec"/>
   </g>`)}
   <polygon points=${linea('libero')+' '+linea('rich').split(' ').reverse().join(' ')} fill="#e7dcff"/>
   <line x1=${X(d.x)} x2=${X(d.x)} y1="10" y2="155" stroke="#828ca6" strokeDasharray="3 3"/>
   ${['rich','libero'].map((k,i)=>html`<g key=${k}>
    <polyline points=${linea(k)} stroke=${i?'#10705a':'#5f37b4'} fill="none" strokeWidth="3" strokeDasharray=${i?'5 4':'none'}/>
    <circle cx=${X(d.x)} cy=${Y(z[k])} r=${i?4:6} stroke="white" strokeWidth="1.5" fill=${i?'#10705a':'#5f37b4'}/>
   </g>`)}
   ${[-200,0,200,400].map(v=>html`<text key=${v} x=${X(v)} y="171" textAnchor="middle">${(v>0?'+':'')+v}</text>`)}
   <text x="157" y="195" textAnchor="middle">Spostamento dei tassi in pb</text>
  </svg>
  <div class="leg88"><div>Con richiamo<b>${n84(z.rich,2)} €</b></div><div>Senza richiamo<b>${n84(z.libero,2)} €</b></div></div>
 </figure>`;
}
function Esperimento88({d,set}){
 const m=bivio88,z=m.calcola(d),e=x=>n84(x,Math.abs(x)<.005?6:2)+' €',pb=x=>(x>0?'+':'')+x+' pb';
 const attivo=d.h>0,punto=d.x===-100||d.x===300;
 const muovi=x=>set({dati:{...d,x}}),copri=h=>set({dati:{...d,h}});
 return html`<div class="p84">
  <div class="piano87">
   <h2>Chi incassa il vantaggio?</h2>
   <p>Scegli uno scenario. La linea continua mostra il titolo di Velonda. La distanza dalla linea tratteggiata è il valore del diritto di rimborsare prima.</p>
   <div class="scenari87">${[['Ribasso',-200],['Sulla soglia',-100],['Partenza',0],['Rialzo',400]].map(([label,x])=>html`<button type="button" class="opz84" key=${x} aria-pressed=${d.x===x} onClick=${()=>muovi(x)}>${label}</button>`)}</div>
   <${Curva88} d=${d} z=${z}/>
   <label class="barra88">Spostamento · ${pb(d.x)}
   <input type="range" min="-200" max="400" step="25" aria-label="Spostamento in punti base" value=${d.x} onInput=${ev=>muovi(+ev.target.value)}/></label>
   <div class="nota84" aria-live="polite">
    <b>${['Nessun richiamo','Richiamo in un ramo su due','Richiamo in entrambi i rami'][z.quanti]}</b>
    <p>Il diritto vale ${e(z.diritto)} oggi. ${['In entrambi gli stati proseguire costa al massimo 100 €. I prezzi coincidono.','Velonda risparmia sul rimborso solo se tra un anno il tasso è basso.','Anche nel ramo alto conviene chiudere il debito. La banca riceverà 105 € fra un anno.'][z.quanti]}</p>
   </div>
  </div>
  <div><h3>Alla fine del primo anno</h3>
   <p>Velonda ha appena pagato 5 €. Ora confronta il costo di continuare con i 100 € che chiuderebbero il debito. Ogni ramo ha peso di valutazione pari a metà.</p>
   <div class="rami88">${z.nodi.map((v,i)=>html`<div key=${i} class=${v.call?'si88':''}>
    <small>${i?'Tasso alto':'Tasso basso'} · ${n84(100*v.r,2)}%</small>
    <strong>${e(v.v)}</strong><small>per continuare</small>
    <b>${v.call?'Richiama':v.pari?'Parità · attende':'Attende'}</b>
    <span>${v.call?'100 € subito':'105 € fra un anno'}</span>
   </div>`)}</div>
  </div>
  <details><summary>Segui il richiamo sull’albero dei tassi</summary><${Albero89} m=${m} d=${d} solo=${true}/></details>
  <div class="memo84"><h3>Una prova sulla curvatura</h3>
   <p>Confronta due movimenti di 50 pb dal punto scelto. Al ribasso guadagni ${n84(z.basso.rich-z.rich,4)} €. Al rialzo perdi ${n84(z.rich-z.alto.rich,4)} €.</p>
   <${Dati86} righe=${[['Duration effettiva',n84(z.durata,3)+' anni'],['Convessità effettiva',n84(z.conv,3)+' anni²']]}/>
   <p>${z.conv<0?'Il guadagno è più piccolo della perdita. '+(punto?'Siamo proprio alla soglia di esercizio. ':'Uno dei rami cambia decisione tra gli estremi. ')+'Cambiare il passo può cambiare molto la stima.':'Qui la curvatura è positiva. Prova «Sulla soglia» e confronta i due importi quando il rimborso cambia in un ramo.'}</p>
  </div>
  <div class="piano87">
   <h2>Copri il titolo con uno swap</h2>
   <p>Prima dello shock la banca può pagare fisso e ricevere variabile per due anni. Muovi i tassi mantenendo ferma la copertura scelta alla partenza.</p>
   <div class="scenari87">${[['Senza swap',0],['Copri il DV01',z.hedge]].map(([label,h])=>html`<button class="opz84" key=${label} type="button" aria-pressed=${Math.abs(d.h-h)<1e-8} onClick=${()=>copri(h)}>${label}</button>`)}</div>
   <label class="barra88">Nozionale per 100 € · ${e(d.h)}
   <input type="range" min="0" max="120" step="any" aria-label="Nozionale dello swap" value=${d.h} onInput=${ev=>copri(Math.round(+ev.target.value))}/></label>
   <small>Il DV01 misura la sensibilità in euro a un punto base. Il pulsante usa il nozionale esatto. Il cursore lo modifica per euro interi.</small>
   <div aria-live="polite"><${Dati86} righe=${[['Variazione del titolo',e(z.delta)],['Effetto dello swap',e(z.swap*d.h/100)],['Saldo complessivo',e(z.netto)]]}/></div>
   <p>${d.x===0?'Seleziona «Ribasso» per mettere alla prova la copertura.':!attivo?'Lo swap è spento. Prova «Copri il DV01» e confronta il saldo con il titolo da solo.':z.netto<0&&z.delta>0?'Lo swap perde più di quanto guadagna il titolo. La banca ha ceduto parte del rialzo di prezzo a Velonda.':Math.abs(z.netto)<Math.abs(z.delta)?'Il derivato attenua il movimento. L’effetto cambia quando cambia la decisione di rimborso.':'Confronta il segno e la dimensione delle due variazioni prima di confermare la copertura.'}</p>
  </div>
  <button type="button" class="link84" onClick=${()=>set({dati:m.esempio})}>Ripristina i dati iniziali</button>
  <details><summary>Segui tutti i calcoli dello scenario</summary><${Passi86} righe=${m.calcoli(d)}/></details>
 </div>`;
}
function Sala88({nav}){
 const s=leggiStato86(useS2()),m=bivio88,diario=s.diari?.bivio||{},ref=useRef(null);
 const fase=diario.fase||0,d={...m.esempio,...diario.dati};
 const set=p=>ricorda86(m,p);
 const vai=i=>{set({fase:i});const box=ref.current?.closest('.o-scroll');if(box)box.scrollTop=0};
 const apri=tipo=>{
   const prove=m.prove.filter(x=>x.tipo===tipo);
   const q=scegli86(s,{...m,prove},3);
   apriProva86(nav,s,avvia86(s,m,q));
 };
 return html`<${Page79} nav=${nav} title=${m.titolo} pill="Comitato di Banca Riva" color="#e1d8ff" pose="insegna">
  <div class="p84 percorso86" ref=${ref}>
   <div class="fasi87">${['Prevedi','Simula','Difendi'].map((l,i)=>html`<button class="opz84" key=${l} type="button" aria-pressed=${fase===i} onClick=${()=>vai(i)}>${l}</button>`)}</div>
   ${fase===0&&html`<div class="p84">
    <h2>Una promessa di due anni</h2>
    <p>Banca Riva possiede due obbligazioni di Velonda. Entrambe pagano 5 € ogni anno su 100 € prestati. Solo per la seconda Velonda può restituire i 100 € con un anno di anticipo, subito dopo la prima cedola.</p>
    <div class="problema84"><b>${m.previsione}</b>
     <label class="scrivi84">La tua previsione<textarea rows="3" maxLength="800" value=${diario.pre||''} onInput=${e=>set({pre:e.target.value})} placeholder="Mi aspetto che… perché…"></textarea></label>
    </div>
    <button class="btn84" type="button" onClick=${()=>vai(1)}>Metti alla prova la previsione</button>
    <h2>Come ricavare il prezzo</h2>
    <p>${m.pre}</p><${Metodo86} m=${m}/>
    <button class="btn84" type="button" onClick=${()=>vai(1)}>Prova il simulatore</button>
   </div>`}
   ${fase===1&&html`<div class="p84">
    <${Esperimento88} d=${d} set=${set}/>
    ${diario.pre&&html`<div class="memo84"><b>Rileggi la tua previsione</b><p>${diario.pre}</p></div>`}
    <button class="btn84" type="button" onClick=${()=>vai(2)}>Entra in comitato</button>
   </div>`}
   ${fase===2&&html`<div class="p84">
    <h2>Quale documento firmi?</h2>
    <p>Consiglia un cliente, seleziona un titolo per il fondo o valuta la copertura della banca. Ogni incarico usa dati nuovi. Presenta i tuoi calcoli e difendi il parere in poche frasi.</p>
    <${Riprendi86} s=${s} nav=${nav} banca="rimborsi"/>
    <button type="button" class="btn84" onClick=${()=>apri('errore')}>Controlla la nota al cliente</button>
    <button type="button" class="btn84 soft84" onClick=${()=>apri('confronto')}>Scegli fra tre obbligazioni</button>
    <button type="button" class="btn84 soft84" onClick=${()=>apri('decisione')}>Vota sulla copertura</button>
    <small>Per ogni documento ci sono due varianti. Il punteggio valuta calcoli e scelta. Confronta il testo con una motivazione possibile e valuta metodo, risultato, motivazione e limiti.</small>
   </div>`}
   <button type="button" class="link84" onClick=${()=>nav.go('rimborsi88',{})}>Tutte le lezioni sui rimborsi →</button>
  </div>
 <//>`;
}
