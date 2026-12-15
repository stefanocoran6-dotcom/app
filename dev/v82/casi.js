// Lezioni vere, con gli stessi segnalibri, test e ripassi del capitolo di origine.
function aggiunte82(unit){return RACCOLTA82.filter(l=>l.cap82===unit)}
for(const u of BASI_UNITS)u.lessons.push(...aggiunte82(u.id));
const fontiCasi82={
 rate:['Banca d’Italia · Credito ai consumatori','https://economiapertutti.bancaditalia.it/aree-tematiche/prestiti/credito-ai-consumatori/'],
 fondi:['Banca d’Italia · Fondi comuni','https://economiapertutti.bancaditalia.it/aree-tematiche/risparmio-e-investimenti/i-fondi-comuni-di-investimento/index.html'],
 tempo:['OpenStax · Valore del denaro nel tempo','https://openstax.org/books/principles-finance/pages/7-2-time-value-of-money-tvm-basics'],
 rendita:['OpenStax · Rendite','https://openstax.org/books/principles-finance-2e/pages/8-2-annuities'],
 media:['OpenStax · Media e mediana','https://openstax.org/books/statistics/pages/2-5-measures-of-the-center-of-the-data'],
 stat:['OpenStax · Statistica','https://assets.openstax.org/oscms-prodcms/media/documents/Statistics-WEB.pdf'],
 campione:['OpenStax · Intervalli di confidenza','https://openstax.org/books/introductory-statistics-2e/pages/8-formula-review'],
 corr:['OpenStax · Correlazione e regressione','https://openstax.org/books/contemporary-mathematics/pages/8-8-scatter-plots-correlation-and-regression-lines'],
 test:['BCcampus · Test di ipotesi','https://opentextbc.ca/researchmethods/chapter/understanding-null-hypothesis-testing/'],
 reg:['Hyndman e Athanasopoulos · Regressione','https://otexts.com/fpp3/regression.html'],
 residui:['NIST · Analisi dei residui','https://www.itl.nist.gov/div898/handbook/pri/section2/pri245.htm'],
 logit:['UCLA · Regressione logistica','https://stats.oarc.ucla.edu/stata/faq/how-do-i-interpret-odds-ratios-in-logistic-regression/'],
 serie:['Hyndman e Athanasopoulos · Previsioni','https://otexts.com/fpp3/toolbox.html'],
 cv:['scikit-learn · Validazione dei modelli','https://scikit-learn.org/stable/modules/cross_validation.html'],
 cluster:['scikit-learn · K-means','https://scikit-learn.org/stable/modules/generated/sklearn.cluster.KMeans.html'],
 dati:['scikit-learn · Fuga di informazioni','https://scikit-learn.org/stable/common_pitfalls.html'],
 precisione:['scikit-learn · Precisione e richiamo','https://scikit-learn.org/stable/auto_examples/model_selection/plot_precision_recall.html']
};
function FonteCaso82({l}){
 const source=fontiCasi82[l.fonte82];
 return source&&html`<div class="fonte82"><a href=${source[1]} target="_blank" rel="noopener noreferrer">${source[0]} ↗</a></div>`;
}
function Aiuto82({l,st}){
 const [leggi,rileggi]=useState(false),[tip,hint]=useState(false);
 const scheda=teoriaLezione82(l);
 return html`<div class="aiuto82">
   <div>
    ${scheda&&html`<button type="button" onClick=${()=>rileggi(true)}>${Ico(Book79,17)} Teoria</button>`}
    ${st.hint&&html`<button type="button" aria-expanded=${tip} onClick=${()=>hint(!tip)}>${tip?'Nascondi':'Un indizio'}</button>`}
   </div>
   ${tip&&html`<p>${st.hint}</p>`}
   ${leggi&&html`<${Rileggi82} scheda=${scheda} onClose=${()=>rileggi(false)}/>`}
 </div>`;
}
const valore82=(n,u='')=>n.toLocaleString('it-IT',{maximumFractionDigits:2})+(u==='%'?u:u?' '+u:'');
function Scena82({l}){
 const poses={rate:'telefono',prenotazione:'telefono',scadenze:'pensa',franchigia:'triste',sconto:'occhiolino',correlazione:'insegna',binomiale:'allena',stagionale:'scrive',alberi:'sbircia',quota:'moneta'};
 const choice=poses[l.key.slice(8)]||['calmo','pensa','coach','indica','saluta','scrive'][l.title.length%6];
 return html`<div class="scena82" style=${{background:['#c6f4e3','#dcecff','#e7e1ff'][l.area82]}}>
    <div><small>${['Vita quotidiana','Il laboratorio','Analisi dei dati'][l.area82]}</small><h2>${l.title}</h2></div>
    <${Rally} pose=${choice} w=${102} alt="Rally"/>
 </div>`;
}
function Missione82({l,st,top,onNext,scrollRef}){
 const [story,control,unit,label,out,low,step,count,a,b,calc,tip,why]=prove82[st.id];
 const [round,roundTo]=useState(0),[x,move]=useState(low),[won,win]=useState(false),[tried,tries]=useState(0),[help,hint]=useState(false);
 const [guess,pick]=useState(null), [misses,miss]=useState([]);
 const target=calc(round?b:a),current=calc(x),equal=Math.abs(current-target)<1e-7;
 const snap=n=>Math.min(low+step*count,Math.max(low,Number(n.toFixed(5))));
 const end=low+step*count;
 const min=Math.min(calc(low),calc(end)),max=Math.max(calc(low),calc(end));
 const pos=n=>((n-min)/(max-min)*100)+'%';
 const verify=()=>{
   if(!won){
     if(round){
       if(guess===null||misses.includes(guess))return;
       move(guess);win(guess===b);
       if(guess!==b)miss([...misses,guess]);
     }else win(equal);
     tries(tried+1);
     return;
   }
   if(round)return onNext();
   roundTo(1);tries(0);win(false);hint(false);
   if(scrollRef.current)scrollRef.current.scrollTop=0;
 };
 const pose=won?'festeggia':tried?'coach':round?'pensa':'indica';
 const foot=html`<${Btn} cls="lg" disabled=${!!round&&!won&&(guess==null||misses.includes(guess))} bg=${won?MENTA:AZ} onClick=${verify}>${won?(round?'Vai alla domanda finale':'Prova il secondo round'):round?'Verifica la previsione':'Verifica la scelta'}<//>`;
 const eq=n=>{
   const term=n<0?'('+valore82(n)+')':valore82(n);
   const op=Math.abs(calc(n)-Number(calc(n).toFixed(2)))>1e-8?' ≈ ':' = ';
   const raw=superscritti82(formule82[st.id].replaceAll('□',term));
   const conto=contoTex82(raw);
   const v=valore82(calc(n)).replace(',','{,}');
   const suffix=out==='%'?'':out?'\\,\\text{'+out+'}':'';
   const risultato=conto&&(conto+(op.includes('≈')?'\\approx ':'=')+v+suffix);
   return equazione82(risultato,raw+op+valore82(calc(n),out));
 };
 return html`<${Flow} top=${top} scrollRef=${scrollRef} foot=${foot}>
   <section class="missione82 o-pad">
     <div class="round82"><b>SFIDA CON RALLY</b><span>${round+1} / 2</span></div>
     <h2>${won?'Obiettivo centrato!':round?'Fai la tua previsione':'Trova il valore giusto'}</h2>
     <p>${story}</p>
     ${!won&&html`<${StrumentiConto82} scheda=${teoriaLezione82(l)}/>`}
     <div class="bersaglio82" style=${{background:won?'#c4f7dc':round?'#e7e1ff':'#dceeff'}}>
       <small>${label} · Obiettivo</small><strong>${valore82(target,out)}</strong>
       <${Rally} pose=${pose} w=${84} alt="Rally"/>
       ${!round||won?html`<span class="read82" aria-live="polite">Ottieni ${valore82(current,out)}</span>
       <div class="pista82" aria-hidden="true"><i style=${{left:pos(target)}}></i><b style=${{left:pos(current)}}></b></div>`:
         html`<span class="read82">Prima, con ${valore82(a,unit)}, hai ottenuto ${valore82(calc(a),out)}.</span>`}
     </div>
     ${round?html`<div class="scegli82"><b>${control}</b>
        <div>${scelte82(st.id).map(v=>html`<button type="button" key=${v} disabled=${won||misses.includes(v)}
           aria-pressed=${v===guess} onClick=${()=>pick(v)}>${valore82(v,unit)}</button>`)}</div>
       </div>`:html`<${React.Fragment}>
       <label class="leva82"><span class="between82">${control}<strong>${valore82(x,unit)}</strong></span>
       <input type="range" min=${low} max=${end} step=${step} value=${x} disabled=${won}
         aria-valuetext=${valore82(x,unit)} onInput=${e=>move(+e.target.value)}/>
       </label>
       <div class="sposta82">${[-1,1].map(k=>html`<button type="button" key=${k} disabled=${won||snap(x+k*step)===x} onClick=${()=>move(snap(x+k*step))}>
         ${k<0?'−':'+'} ${valore82(step,unit)}</button>`)}</div>
       <//>`}
     <div role="status">${won?html`<p class="esito82"><strong>${eq(x)}</strong>${round?why:tip}</p>`:
       tried?round?html`<p class="esito82"><strong>${eq(x)}</strong>${current<target?'Questo risultato è troppo basso.':'Hai superato il bersaglio.'} Riprova con un’altra cifra.</p>`:
        html`<p>${equal?'Ci sei, verifica la scelta.':current<target?'Sei sotto l’obiettivo. Guarda come cambia il risultato.':'Hai superato il bersaglio. Puoi correggere la scelta.'}</p>`:null}</div>
     ${!won&&html`<button class="o-link" aria-expanded=${help} onClick=${()=>hint(!help)}>${help?'Nascondi il metodo':'Come si calcola?'}</button>`}
     ${help&&!won&&html`<${React.Fragment}>
       <${Formula82} title=${label+' · x = '+control.toLowerCase()+(unit?' ('+unit+')':'')} metodo=${[formule82[st.id].replaceAll('□','x').replaceAll('^x','ˣ')]}/>
       <p class="esito82">${tip}</p>
     <//>`}
   </section>
 <//>`;
}
