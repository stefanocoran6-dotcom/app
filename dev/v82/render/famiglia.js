// I saldi e il risultato si ricostruiscono sempre dalle decisioni.
// Il rimborso precede il pagamento posticipato all’officina.
function pianoRiva95(v){
 const mese=[1,2,3].includes(v?.mese)?v.mese:1;
 return {mese,finita:mese===3&&v?.finita===true,superata:v?.superata===true,
   pieno:[0,1,2].map(i=>v?.pieno?.[i]!==false),
   attivita:[0,1,2].map(i=>typeof v?.attivita?.[i]==='boolean'?v.attivita[i]:i===0),
   rata:v?.rata!==false,auto:v?.auto!==false};
}
function saldiRiva95(p){
 const imprevisto=p.mese>1;
 let saldo=1240;
 const mesi=[1,2,3].map((n,i)=>{
   const inizio=saldo,casa=850,cibo=p.pieno[i]?550:400,svago=p.attivita[i]?140:0;
   const rata=imprevisto&&!p.rata?[300,0,600][i]:300;
   const auto=imprevisto&&n===2&&p.auto?500:0;
   const uscite=casa+cibo+svago+rata+auto;
   saldo=inizio+1450-uscite;
   return {n,inizio,casa,cibo,svago,rata,auto,uscite,saldo};
 });
 const rimborso=imprevisto?400:0,officina=imprevisto&&!p.auto?500:0;
 const fine=saldo+rimborso-officina;
 const minimo=Math.min(fine,...mesi.map(m=>m.saldo));
 return {mesi,rimborso,officina,fine,minimo,ok:minimo>=0};
}
function GraficoRiva95({mesi,mese}){
 const importi=mesi.map(m=>m.saldo),alto=Math.max(0,...importi),basso=Math.max(0,...importi.map(v=>-v));
 const scala=100/Math.max(1,alto+basso),zero=alto*scala;
 return html`<div class="rivaGraf95" role="img" aria-label=${mesi.map(m=>'Mese '+m.n+(m.n>mese?' previsto':'')+', '+eur0(m.saldo)).join('. ')}>
   <div class="rivaAsse95" style=${{top:zero+'%'}}></div>
   ${mesi.map(({n,saldo})=>{
     const h=Math.abs(saldo)*scala;
     return html`<div key=${n} class=${'rivaCol95'+(saldo<0?' rosso95':'')+(n>mese?' stima95':'')} aria-hidden="true">
       <div class="rivaBar95" style=${{height:h+'%',top:(saldo<0?zero:zero-h)+'%',background:saldo<0?'#ffbbcb':n===mese?'#ffe373':'#89e7c2'}}>
         <b>${eur0(saldo)}</b><span>mese ${n}</span>
       </div>
     </div>`;
   })}
 </div>`;
}
function VoceRiva95({nome,icona,costo,on=true,cambia,nota,azione}){
 const contenuto=html`<span class="rivaIcon95">${icona}</span>
    <span>${nome}${nota&&html`<small>${nota}</small>`}</span>
    <span>${eur0(costo)}</span>
    ${cambia?html`<span class="rivaSwitch95" aria-hidden="true"><i></i></span>`:html`<span class="rivaLock95" aria-label="Importo fisso">${Ico(Lock,16)}</span>`}`;
 const classe='rivaVoce95'+(!on?' spenta95':'');
 return cambia?html`<button type="button" class=${classe} role="switch" aria-label=${azione+' · '+eur0(costo)} aria-checked=${on} onClick=${cambia}>${contenuto}</button>`:
    html`<div class=${classe}>${contenuto}</div>`;
}
function AiutoRiva95({p,r}){
 if(p.mese===1)return html`<strong>Riesci a evitare il rosso per tre mesi?</strong>
    <p>I Riva partono con 1.240 € e incassano 1.450 € al mese. Prova a ridurre la spesa o a sospendere le attività.</p>`;
 const buco=r.mesi.find(m=>m.saldo<0);
 if(buco)return html`<strong>Nel mese ${buco.n} mancano ${eur0(-buco.saldo)}</strong>
   <p>${p.mese===2?'L’assicurazione rimborsa 400 € solo a fine mese 3. Cosa sposti?':'Il rimborso arriva dopo le spese. Riduci il budget o rivedi il mese 2.'}</p>`;
 if(r.fine<0)return html`<strong>Dopo l’officina mancano ${eur0(-r.fine)}</strong>
   <p>Il rimborso copre 400 € dei 500 € per l’auto. Devi lasciare almeno 100 € sul conto.</p>`;
 if(p.mese===2)return html`<strong>${p.auto?'Riparazione pagata subito':'L’officina accetta di aspettare'}</strong>
   <p>${p.auto?'I 400 € arriveranno alla fine del mese 3.':'Pagherai 500 € subito dopo il rimborso di 400 € nel mese 3.'}${!p.rata?' Restano due rate da pagare.':''}</p>`;
 return html`<strong>Il conto rimane in positivo o a zero</strong>
    <p>${r.officina?'Dopo il rimborso di 400 € e il pagamento di 500 € all’officina':'Dopo il rimborso di 400 €'} restano ${eur0(r.fine)}.</p>`;
}
function ContiRiva95({p,r}){
 const m=r.mesi[p.mese-1];
 return html`<details class="rivaConti95" key=${p.mese} onToggle=${e=>{if(e.currentTarget.open)e.currentTarget.scrollIntoView({block:'start'})}}>
   <summary>Come si calcola il saldo?</summary>
   <p>Il saldo iniziale è 1.240 € nel mese 1. Poi riparti da quanto rimane alla fine del mese precedente. Lo stipendio di 1.450 € entra prima dei pagamenti. Le barre tratteggiate mostrano i mesi futuri, con le attività sospese e il budget pieno salvo modifiche.</p>
   <p>Ogni mese la casa costa 850 €. Cibo e utenze possono scendere da 550 € a 400 €. Se sospendi le attività risparmi 140 €.</p>
   ${p.mese>1&&html`<p>Nel secondo mese l’auto si rompe. L’officina chiede 500 € subito o alla fine del mese 3, dopo il rimborso di 400 €. La banca permette di rinviare la seconda rata al mese 3. Per questa prova entrambi i rinvii sono gratuiti.</p>`}
   <div class="p84 atl90">
    <${Formula93} tex="S_m=S_{m-1}+E_m-U_m" nota="S è il saldo, m il mese, E le entrate e U le uscite. Per il mese 3 separiamo i movimenti legati al rimborso."/>
    <${Formula93} tex=${'S_'+m.n+'='+m.inizio+'+1450-('+[m.casa,m.cibo,m.rata,m.auto,m.svago].join('+')+')='+m.saldo} nota=${'Pagamenti del mese '+m.n+' per '+eur0(m.uscite)+'.'}/>
    ${p.mese>1&&html`<${Formula93} tex=${'S_{f}=S_3+R-A='+r.mesi[2].saldo+'+400-'+r.officina+'='+r.fine} nota="R è il rimborso, A è la parte ancora da pagare all’officina. Il conto deve reggere anche prima dell’accredito."/>`}
   </div>
 </details>`;
}
function EsitoRiva95({p,r}){
 const n=p.attivita.filter(Boolean).length;
 return html`<div class="rivaEsito95">
   <div class=${'rivaNota95 '+(r.ok?'ok95':'ko95')} role="status">
    <strong>${r.ok?'Hai coperto tutte le scadenze':'Il conto va in rosso di '+eur0(-r.minimo)}</strong>
    <p>Saldo finale ${eur0(r.fine)} · saldo minimo ${eur0(r.minimo)}.</p>
   </div>
   <h2>Cosa è successo</h2>
   <p>${p.auto?'Hai pagato l’officina nel mese 2. Nel mese 3 hai dovuto coprire le spese prima di ricevere i 400 €.':'Con l’accordo dell’officina hai pagato il conto dopo il rimborso. Hai dovuto coprire solo i 100 € di differenza.'}</p>
   ${!p.rata&&html`<p>Rinviare una rata ti ha lasciato 300 € in più nel secondo mese, ma nel terzo le due rate sono costate 600 €.</p>`}
   <p>${n?'Hai mantenuto le attività per '+plural(n,'mese','mesi')+'.':'Hai sospeso le attività per tutti e tre i mesi.'} ${n<3?'Hai così risparmiato '+eur0(140*(3-n))+'.':'Hai speso 420 € in totale per le attività.'}</p>
   <details class="rivaConti95"><summary>Confronta due soluzioni</summary>
     <p>Con 550 € al mese per cibo e utenze, le rate regolari e le attività solo nel primo mese, pagare l’auto subito porta i saldi a 850 €, 100 € e −150 €. Dopo il rimborso restano 250 €, ma per qualche giorno mancano i soldi.</p>
     <p><b>Chiedi tempo all’officina.</b> Se paghi dopo il rimborso, i saldi diventano 850 €, 600 € e 350 €. Alla fine restano sempre 250 €.</p>
     <p><b>Riduci le spese.</b> Se paghi subito, puoi invece tenere tutte le attività e limitare cibo e utenze a 400 € ogni mese. I saldi sono 1.000 €, 260 € e 20 €. Il rimborso porta il saldo finale a 420 €.</p>
   </details>
   <${ContiRiva95} p=${p} r=${r}/>
 </div>`;
}
function Famiglia95({nav}){
 const p=pianoRiva95(useS2().famiglia95),r=saldiRiva95(p),mese=p.mese,i=mese-1,m=r.mesi[i],scroll=useRef(null);
 useEffect(()=>{if(scroll.current)scroll.current.scrollTop=0},[mese,p.finita]);
 const salva=modifiche=>s2set({famiglia95:{...p,...modifiche}});
 const alterna=k=>salva({[k]:p[k].map((x,j)=>j===i?!x:x)});
 const conferma=()=>mese<3?salva({mese:mese+1}):salva({finita:true,superata:p.superata||r.ok});
 const rivedi=()=>salva({mese:p.finita?3:mese-1,finita:false});
 const ricomincia=()=>salva(pianoRiva95({superata:p.superata}));
 const titolo=p.finita?(r.ok?'Tre mesi senza scoperti!':'Ripensa alle scadenze'):'Tre mesi con un solo stipendio';
 return html`<div class="o-scr riva95">
   <div class="o-scroll" ref=${scroll}>
    <header class="rivaTesta95">
     <div><${IBtn} d=${D_X} onClick=${nav.back} label="Chiudi"/>Prova finale</div>
     <h1>${titolo}</h1>
     <${Rally} pose=${p.finita&&r.ok?'festeggia':'pensa'} w=${154} alt="Rally"/>
    </header>
    <div class="rivaCarta95">
     <div class="rivaTop95"><h2>Il conto dei Riva</h2><b>${p.finita?'Risultato':'Mese '+mese+' di 3'}</b></div>
     <p class="rivaSub95">${mese===1?'Previsione a fine mese':'Saldi prima del rimborso a fine mese 3'}</p>
     <${GraficoRiva95} mesi=${r.mesi} mese=${mese}/>
     ${p.finita?html`<${EsitoRiva95} p=${p} r=${r}/><button type="button" class="rivaIndietro95" onClick=${ricomincia}>Riprova dall’inizio</button>`:html`
      <div role="group" aria-label=${'Pagamenti del mese '+mese} class="rivaSpese95">
       <${VoceRiva95} nome="Casa" icona=${Ico(Home79Icon,17)} costo=${m.casa}/>
       <${VoceRiva95} nome="Cibo e utenze" icona=${PathIco('M3 7h18l-1 14H4L3 7zM8 7V5a4 4 0 0 1 8 0v2M8 11a4 4 0 0 0 8 0',17)} costo=${m.cibo}
         on=${p.pieno[i]} cambia=${()=>alterna('pieno')} azione="Cibo e utenze a budget pieno" nota=${p.pieno[i]?'':'budget ridotto'}/>
       <${VoceRiva95} nome="La rata" icona=${Ico(FileText,17)} costo=${m.rata||300}
         on=${m.rata>0} cambia=${mese===2?()=>salva({rata:!p.rata}):null} azione="Pagare la rata questo mese" nota=${m.rata===600?'due rate':m.rata===0?'rinviata al mese 3':''}/>
       <${VoceRiva95} nome="Riparare l’auto" icona=${PathIco('M2 16V9l3-4h10l4 6 3 1v5h-3M5 17H2m7 0h6M3 10h15M9 17a2 2 0 1 1-4 0 2 2 0 1 1 4 0m10 0a2 2 0 1 1-4 0 2 2 0 1 1 4 0',18)} costo=${mese===1?0:500}
         on=${mese===2?p.auto:mese===3&&!p.auto} cambia=${mese===2?()=>salva({auto:!p.auto}):null} azione="Pagare l’officina questo mese" nota=${mese===1?'nessuna spesa':mese===3&&p.auto?'già pagata':p.auto?'si può spostare':'dopo il rimborso'}/>
       <${VoceRiva95} nome="Attività" icona=${PathIco('M2 5h20v4a3 3 0 0 0 0 6v4H2v-4a3 3 0 0 0 0-6V5zM14 5v2m0 4v2m0 4v2',18)} costo=${140}
         on=${p.attivita[i]} cambia=${()=>alterna('attivita')} azione="Mantenere le attività" nota=${m.svago?'':'sospesa'}/>
      </div>
      <div class=${'rivaNota95 '+(mese===1?'info95':r.ok?'ok95':'ko95')} role="status" aria-live="polite">
       <${AiutoRiva95} p=${p} r=${r}/>
      </div>
      <${ContiRiva95} p=${p} r=${r}/>
     `}
    </div>
   </div>
   <div class="o-foot rivaPiede95">
    <${Btn} cls="lg" bg="#ffca9f" onClick=${p.finita?nav.back:conferma}>${p.finita?'Torna allo studio':'Conferma il mese '+mese}<//>
    ${mese>1&&html`<button type="button" class="rivaIndietro95" onClick=${rivedi}>Rivedi il mese ${p.finita?3:mese-1}</button>`}
   </div>
 </div>`;
}
