// Confronto analitico, senza variazione del criterio fiscale o dei flussi di cassa.
// Il capitale e i dividendi sono gli stessi nelle due colonne. Tutte le cifre in euro.
const saldi93=[[23,58],[80,26],[55,55]];
const denaro93=x=>x.toLocaleString('it-IT',{minimumFractionDigits:2,maximumFractionDigits:2,useGrouping:false});
const segno93=x=>(x>0?'+':'')+denaro93(x)+' €';
const cifra93=x=>denaro93(x).replace(',','{,}');
function bilancio93(r0,r1,t){
 const dr=r1-r0;
 const conto=(a,b)=>{
  const i0=300+a,i1=400+b,c=i0+1005-i1,m=1505-c,p=m-400;
  const d0=a*t,d1=b*t,diff=d1-d0,imposte=200*t+diff,u=p-imposte;
  const pn0=800+a-d0,pn1=pn0+u-50;
  const ac0=800+a,ac1=900+b,at0=ac0+1200,at1=ac1+1300;
  const pc=500,pass0=1200+d0,pass1=2200-(800+200*(1-t)-50)+d1;
  return {i0,i1,c,m,p,d0,d1,diff,imposte,u,pn0,pn1,ac0,ac1,at0,at1,pc,pass0,pass1,
   rot:c/((i0+i1)/2),cr:ac1/pc,roa:100*u/((at0+at1)/2),roe:100*u/((pn0+pn1)/2)};
 };
 const l=conto(0,0),f=conto(r0,r1);
 const controlli=[f.c-l.c+dr,f.u-l.u-dr*(1-t),f.pn1-l.pn1-r1*(1-t),f.d1+f.pn1-l.pn1-r1];
 for(const c of [l,f])controlli.push(c.at0-c.pass0-c.pn0,c.at1-c.pass1-c.pn1,c.pn1-c.pn0-c.u+50);
 return {l,f,r0,r1,t,dr,ok:controlli.every(x=>Math.abs(x)<1e-8)};
}
function Tabella93({titolo,b,righe}){
 const val=(c,k,suffisso)=>denaro93(c[k])+(suffisso||'');
 return html`<table class="tabella92"><caption>${titolo}</caption>
  <thead><tr><th scope="col">Voce</th><th scope="col">LIFO</th><th scope="col">FIFO</th></tr></thead>
  <tbody>${righe.map(([nome,k,suffisso,accento])=>html`<tr key=${k} class=${accento?'acceso92':''}>
   <th scope="row">${nome}</th><td>${val(b.l,k,suffisso)}</td><td>${val(b.f,k,suffisso)}</td></tr>`)}</tbody>
 </table>`;
}
function Conto93({titolo,legenda,formula,dati,nota}){
 return html`<div class="p84">
  <div><h3>${titolo}</h3><p>${legenda}</p></div>
  <${Formula93} tex=${formula}/>
  <${Formula93} tex=${dati} nota=${nota}/>
 </div>`;
}
function Riconcilia93({b}){
 const {r0,r1,t,dr,l,f}=b,ali=cifra93(t);
 return html`<div class="p84">
  <h2>Un anno di utile, due date di bilancio</h2>
  <p>Riprendi il rivenditore con 905 € di costo del venduto LIFO. Ha iniziato l’anno con 300 € di scorte, ha comprato per 1.005 € e ha chiuso con 400 €. Ha venduto per 1.505 € e sostenuto 400 € di altri costi. Tutti gli importi sono ipotetici.</p>
  <p>La nota misura la riserva R come scorte FIFO meno scorte LIFO. Il saldo iniziale R₀ è ${r0} €, quello finale R₁ è ${r1} €. Il conto economico racconta cosa è successo fra queste due date. Lo stato patrimoniale mostra quanto possiedi e come l’hai finanziato a ciascuna data.</p>
  <div class="memo84"><h3>Quali imposte cambiano?</h3>
   <p>Per confrontare le imprese, l’analista valuta le scorte a FIFO e lascia a LIFO la base fiscale, cioè il costo deducibile in futuro. La differenza positiva è temporanea. Quando i beni saranno venduti, il costo deducibile sarà più basso di quello contabile. A parità di ricavi, il reddito imponibile sarà più alto.</p>
   <p>Indichiamo con D la passività per imposte differite (DTL), ossia l’effetto fiscale futuro della differenza, qui classificato tra le passività non correnti. Usiamo l’aliquota costante τ del ${Math.round(100*t)}% e supponiamo che tutto passi a conto economico. Nessun altro disallineamento. Imposte correnti e cassa restano identiche nelle due colonne.</p>
  </div>
  <${Conto93} titolo="1 · Il costo dell’anno" legenda="C è il costo del venduto. F e L indicano FIFO e LIFO. Sottrai solo la parte della riserva formata nell’anno, perché le scorte iniziali entrano nel costo con il segno positivo."
   formula=${tex84`C_F=C_L-(R_1-R_0)`} dati=${tex84`C_F=905-(${r1}-${r0})=${f.c}`}
   nota=${'La riserva varia di '+segno93(dr)+'. Il margine lordo e l’utile prima delle imposte variano dello stesso importo rispetto al LIFO.'}/>
  <${Conto93} titolo="2 · Saldo fiscale e imposte dell’anno" legenda="D₁ riguarda l’intera differenza finale. La variazione ΔD è la differenza tra la passività finale e quella iniziale. È questa variazione che entra nelle imposte dell’anno."
   formula=${tex84`D_1=R_1\cdot\tau,\qquad \Delta D=(R_1-R_0)\cdot\tau`}
   dati=${tex84`D_1=${r1}\cdot${ali}=${cifra93(f.d1)}\\\Delta D=(${r1}-${r0})\cdot${ali}=${cifra93(f.diff)}`}
   nota=${'Il saldo iniziale era '+denaro93(f.d0)+' €. '+(f.diff<0?'Il rilascio riduce il costo fiscale di competenza.':f.diff>0?'L’aumento accresce il costo fiscale, senza un pagamento aggiuntivo oggi.':'Il costo fiscale dell’anno resta uguale nei due prospetti.')}/>
  <${Conto93} titolo="3 · Utile netto" legenda="U è ciò che resta dopo tutte le spese e le imposte. Di ogni euro di rettifica prima delle imposte, la quota che entra nell’utile è 1 meno τ."
   formula=${tex84`U_F=U_L+(R_1-R_0)(1-\tau)`}
   dati=${tex84`U_F=${l.u}+(${r1}-${r0})(1-${ali})=${cifra93(f.u)}`}
   nota=${'Rettifica dell’utile netto di competenza dell’anno pari a '+segno93(f.u-l.u)+'.'}/>
  <${Tabella93} b=${b} titolo="Conto economico · euro" righe=${[['Costo del venduto','c'],['Margine lordo','m'],['Utile ante imposte','p'],['Imposte differite dell’anno','diff'],['Imposte totali','imposte'],['Utile netto','u','',true]]}/>
  <details class="conti93"><summary>Ricostruisci l’utile dalle vendite</summary>
   <p>I ricavi V, gli altri costi K e le imposte correnti sul reddito imponibile LIFO restano uguali. Per l’utile FIFO sottrai anche la variazione della passività differita. Se è negativa, riduce le imposte di competenza.</p>
   <${Formula93} tex=${tex84`U_F=V-C_F-K-[(V-C_L-K)\tau+\Delta D]`}/>
   <${Formula93} tex=${tex84`U_F=1505-${f.c}-400-[(1505-905-400)\cdot${ali}+(${cifra93(f.diff)})]=${cifra93(f.u)}`} nota=${'Le imposte correnti sono '+denaro93(l.imposte)+' € in entrambi i casi. Le imposte totali FIFO sono '+denaro93(f.imposte)+' €. Ritrovi lo stesso utile partendo dalle vendite.'}/>
  </details>
  <${Conto93} titolo="4 · Patrimonio netto" legenda="Il patrimonio netto E è la parte dell’attivo che rimane ai soci dopo aver tolto le passività. Della maggiore scorta finale, una parte finanzia le imposte differite. Il resto va agli utili accumulati."
   formula=${tex84`E_{F,1}=E_{L,1}+R_1(1-\tau)`}
   dati=${tex84`E_{F,1}=${l.pn1}+${r1}(1-${ali})=${cifra93(f.pn1)}`}
   nota=${'Rettifica cumulata di '+segno93(f.pn1-l.pn1)+'. All’apertura erano già presenti '+denaro93(f.pn0-l.pn0)+' €. L’utile dell’anno spiega solo il passaggio dal primo saldo al secondo.'}/>
  <p>La società ha distribuito 50 € di dividendi e non ha emesso azioni. Il resto del bilancio LIFO è fornito sotto. Le righe di dettaglio sono comprese nei totali.</p>
  <${Tabella93} b=${b} titolo="Stato patrimoniale iniziale · euro" righe=${[['Scorte','i0'],['Attivo corrente','ac0'],['Totale attivo','at0','',true],['Imposte differite sulle scorte¹','d0'],['Totale passività','pass0'],['Patrimonio netto','pn0','',true]]}/>
  <${Tabella93} b=${b} titolo="Stato patrimoniale finale · euro" righe=${[['Scorte','i1'],['Attivo corrente','ac1'],['Totale attivo','at1','',true],['Passività correnti','pc'],['Imposte differite sulle scorte¹','d1'],['Totale passività','pass1'],['Patrimonio netto','pn1','',true]]}/>
  <small>¹ Incluse nelle passività non correnti. Le altre attività e passività non cambiano passando da LIFO a FIFO.</small>
  <div class="memo84">
   <h3>${b.ok?'Il bilancio torna':'Verifica i saldi'}</h3>
   <p>L’attivo deve coincidere con la somma di passività e patrimonio netto. Alla chiusura, in euro, il controllo a FIFO è</p>
   <${Formula93} tex=${tex84`${f.at1}=${cifra93(f.pass1)}+${cifra93(f.pn1)}`} nota="Controlla anche il passaggio tra le due date. Parti dal patrimonio iniziale, aggiungi l’utile netto e togli i dividendi."/>
   <${Formula93} tex=${tex84`${cifra93(f.pn1)}=${cifra93(f.pn0)}+${cifra93(f.u)}-50`} nota="L’utile netto è già incluso nel saldo finale. Aggiungerlo di nuovo duplicherebbe la rettifica."/>
  </div>
  <details class="conti93"><summary>Quando la scorciatoia può ingannarti</summary>
   <p>Se cambia l’aliquota attesa al riversamento, ricalcola i due saldi D usando le rispettive aliquote τ₀ e τ₁. Nell’ipotesi che tutto passi a conto economico, la rettifica dell’utile è la variazione della riserva meno la variazione della passività.</p>
   <${Formula93} tex=${tex84`U_F-U_L=(R_1-R_0)-(R_1\tau_1-R_0\tau_0)`}/>
   <${Formula93} tex=${tex84`U_F-U_L=(58-23)-(58\cdot0{,}30-23\cdot0{,}25)=23{,}35`} nota="Con un’aliquota iniziale del 25% e finale del 30%, la passività cresce di 11,65 €. Usare il 30% solo sull’aumento di 35 € ignorerebbe la rivalutazione del saldo iniziale."/>
   <p>Un cambio effettivo del criterio fiscale può modificare i versamenti. Verifica le norme applicabili e la nota sul magazzino. Se la base fiscale supera il valore contabile, valuta le condizioni per riconoscere un’attività per imposte anticipate. Il confronto qui proposto usa solo riserve positive.</p>
  </details>
 </div>`;
}

function Indici93({b}){
 const {r0,r1,dr,l,f}=b;
 return html`<div class="p84">
  <h2>Cambiano i conti o l’impresa?</h2>
  <p>Il negozio ha movimentato gli stessi telai e la cassa è identica. Una rotazione misura quante volte il costo venduto copre il magazzino medio. Un indice di redditività confronta l’utile dell’intero anno con le risorse che lo hanno prodotto. Per questo usiamo la media dei saldi di apertura e chiusura. La liquidità corrente si misura invece alla sola data finale.</p>
  <${Tabella93} b=${b} titolo="Lo stesso esercizio con due criteri" righe=${[['Rotazione','rot','×'],['Current ratio','cr','×'],['ROA','roa','%'],['ROE','roe','%']]}/>
  <small>Risultati a due decimali. I calcoli usano i valori non arrotondati. F indica FIFO, L indica LIFO e 0 e 1 indicano apertura e chiusura.</small>
  <${Conto93} titolo="Rotazione delle scorte · Inventory turnover" legenda="Dividi il costo annuo del venduto C per la media delle rimanenze I, entrambe al costo. Usare i ricavi includerebbe anche il margine commerciale. A FIFO correggi sia il costo sia le scorte di entrambe le date."
   formula=${tex84`T_F=\frac{C_L-(R_1-R_0)}{\frac{(I_{L,0}+R_0)+(I_{L,1}+R_1)}{2}}`}
   dati=${tex84`T_F=\frac{905-(${r1}-${r0})}{\frac{(300+${r0})+(400+${r1})}{2}}\approx${cifra93(f.rot)}`}
   nota=${'A LIFO il costo di 905 € copre '+denaro93(l.rot)+' volte lo stock medio di 350 €. A FIFO lo stock medio vale '+denaro93((f.i0+f.i1)/2)+' €. Una rotazione inferiore può dipendere solo dal criterio di valutazione.'}/>
  <${Conto93} titolo="Liquidità corrente · Current ratio" legenda="AC sono le attività correnti, fra cui le scorte. PC sono i debiti e le altre passività correnti. Il rapporto dice quanti euro di attività a breve coprono ogni euro di passività a breve. Qui il debito fiscale differito è a lungo termine."
   formula=${tex84`CR_F=\frac{AC_{L,1}+R_1}{PC_{L,1}}`}
   dati=${tex84`CR_F=\frac{900+${r1}}{500}\approx${cifra93(f.cr)}`}
   nota="Il rapporto cresce anche se non incassi un euro in più. Verifica quanto tempo serve per vendere i telai e riscuotere dai clienti prima di concludere che le scadenze sono coperte."/>
  <${Conto93} titolo="Rendimento dell’attivo · ROA" legenda="Return on assets. U è l’utile netto annuo e A il totale delle attività. Usiamo la versione basata sull’utile netto. Moltiplica per 100 per leggere quanti euro di utile sono stati prodotti per 100 € di attivo medio."
   formula=${tex84`ROA_F=\frac{U_F}{\frac{(A_{L,0}+R_0)+(A_{L,1}+R_1)}{2}}\cdot100\%`}
   dati=${tex84`ROA_F=\frac{${cifra93(f.u)}}{\frac{(2000+${r0})+(2200+${r1})}{2}}\cdot100\%\approx${cifra93(f.roa)}\%`}
   nota=${'L’attivo cresce dell’intera riserva a ciascuna data. '+(dr>0?'Qui l’utile cresce in proporzione più della base. Con una riserva positiva e stabile vedresti il contrario.':'A parità di utile o con un utile minore, la base più ampia riduce il rendimento in questo esempio.')}/>
  <${Conto93} titolo="Rendimento del patrimonio · ROE" legenda="Return on equity. E indica i mezzi propri. Usiamo l’utile dei soci e il patrimonio medio di loro pertinenza, senza azioni privilegiate o terzi. Ai mezzi propri aggiungi solo la quota della riserva al netto delle imposte."
   formula=${tex84`ROE_F=\frac{U_F}{\frac{E_{F,0}+E_{F,1}}{2}}\cdot100\%`}
   dati=${tex84`ROE_F=\frac{${cifra93(f.u)}}{\frac{${cifra93(f.pn0)}+${cifra93(f.pn1)}}{2}}\cdot100\%\approx${cifra93(f.roe)}\%`}
   nota=${'A parità di capitale versato e dividendi, il ROE passa dal '+denaro93(l.roe)+'% al '+denaro93(f.roe)+'%. Cambia la riserva e osserva sia l’utile sia il patrimonio medio. La direzione dipende dalle rispettive variazioni percentuali.'}/>
  <details class="conti93"><summary>Controlla i quattro valori LIFO</summary>
   <${Formula93} tex=${tex84`T_L=\frac{905}{\frac{300+400}{2}}\approx${cifra93(l.rot)}`}/>
   <${Formula93} tex=${tex84`CR_L=\frac{900}{500}=1{,}80`}/>
   <${Formula93} tex=${tex84`ROA_L=\frac{${l.u}}{\frac{2000+2200}{2}}\cdot100\%\approx${cifra93(l.roa)}\%`}/>
   <${Formula93} tex=${tex84`ROE_L=\frac{${l.u}}{\frac{800+${l.pn1}}{2}}\cdot100\%\approx${cifra93(l.roe)}\%`}/>
  </details>
  <div class="memo84"><h3>Quando fermarti</h3>
   <p>Se l’attività è stagionale, due sole date possono nascondere le scorte di punta. Usa medie mensili se disponibili. Con un denominatore nullo il rapporto non è definito. Con patrimonio negativo, un ROE positivo può perfino derivare da una perdita.</p>
  </div>
 </div>`;
}
function Bilanci93({d,set}){
 const pagina=d.pagina93||0,i=d.scenario93||0,aliquota=d.aliquota93??25;
 const b=bilancio93(...saldi93[i],aliquota/100);
 const area=useRef(null);
 const vai=j=>{set({pagina93:j});area.current?.closest('.o-scroll')?.scrollTo(0,0)};
 return html`<div ref=${area} class="p84">
  <div class="fasi90" role="group" aria-label="Analisi della riserva">
   ${['Bilanci','Indici','6 prove'].map((a,j)=>html`<button type="button" key=${a} aria-pressed=${pagina===j} onClick=${()=>vai(j)}>${a}</button>`)}
  </div>
  ${pagina===2?html`<${ProveBilancio93} d=${d} set=${set}/>`:html`
   <div class="dos93">
    <label>Riserva in euro<select value=${i} onChange=${e=>set({scenario93:+e.target.value})}>
     ${saldi93.map(([a,z],j)=>html`<option value=${j} key=${j}>${a} → ${z}</option>`)}
    </select></label>
    <label>Aliquota ipotetica<select value=${aliquota} onChange=${e=>set({aliquota93:+e.target.value})}>
     ${[0,20,25,30,40].map(a=>html`<option value=${a} key=${a}>${a}%</option>`)}
    </select></label>
   </div>
   <div aria-live="polite" class="metriche84">
    <div>Utile dell’anno<b>${segno93(b.f.u-b.l.u)}</b></div>
    <div>Patrimonio finale<b>${segno93(b.f.pn1-b.l.pn1)}</b></div>
   </div>
   <small>Rettifiche rispetto al LIFO · ${b.ok?'Attivo, passività e patrimonio riconciliati':'Controlla le differenze'}</small>
   ${pagina===0?html`<${Riconcilia93} b=${b}/>`:html`<${Indici93} b=${b}/>`}
   <button type="button" class="btn84" onClick=${()=>vai(pagina+1)}>${pagina?'Prova con un altro bilancio':'Confronta i quattro indici'}</button>
  `}
  <details class="conti93"><summary>Ipotesi e fonti</summary>
   <p>Riesposizione analitica semplificata. Il LIFO di partenza è ipotetico. Per scorte fungibili lo IAS 2 ammette FIFO e costo medio ponderato. La base fiscale LIFO è un’ipotesi dell’analista per isolare la fiscalità differita. Gli esercizi sono originali.</p>
   <a class="fonte90" target="_blank" rel="noopener noreferrer" href="https://www.ifrs.org/issued-standards/list-of-standards/ias-2-inventories/">IFRS Foundation · IAS 2, rimanenze ↗</a>
   <a class="fonte90" target="_blank" rel="noopener noreferrer" href="https://www.ifrs.org/issued-standards/list-of-standards/ias-12-income-taxes/">IFRS Foundation · IAS 12, imposte ↗</a>
   <a class="fonte90" target="_blank" rel="noopener noreferrer" href="https://www.cfainstitute.org/sites/default/files/-/media/documents/support/programs/cfa/cfa_program_level_ii_financial_ratio_list.pdf">CFA Institute · Definizioni degli indici ↗</a>
  </details>
 </div>`;
}
