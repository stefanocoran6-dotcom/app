// I tre problemi conclusivi usano nuovi dati e non anticipano il valore atteso.
function problema83(n,turno){
 const r=String.raw, i=turno%3;
 const f=v=>v.toLocaleString('it-IT',{maximumFractionDigits:4});
 if(n===544){
  const [a,b]=[[2,6],[3,4],[1,2]][i],beta=(a+b)/4;
  return {nome:'Misura il rischio di mercato',campo:'Beta del titolo',valore:beta,
    q:`In tre mesi il mercato ha reso −2%, 0% e +2% oltre il tasso privo di rischio. Il titolo ha reso −${a}%, ${a-b<0?"−":"+"}${Math.abs(a-b)}% e +${b}% oltre lo stesso tasso. Ricava il beta e spiega cosa suggerisce per un aumento di un punto di rendimento del mercato.`.replace('+-','−'),
    regola:r`Per ogni mese sottrai a x (mercato) e y (titolo) le rispettive medie. \(\beta=\frac{\sum(x-\bar x)(y-\bar y)}{\sum(x-\bar x)^2}\). Usa la stessa unità nelle due serie.`,
    indizio:'Entrambe le medie sono zero. Il mese centrale ha rendimento di mercato nullo. Controlla segni e quadrati al denominatore.',
    conto:r`\(\beta=\frac{(-2)(-${a})+0\cdot(${a-b})+2\cdot${b}}{(-2)^2+0^2+2^2}=\frac{${2*(a+b)}}{8}=${f(beta)}\).`,
    perché:`A un punto in più sul mercato si associano in media ${f(beta)} punti sul titolo, nello stesso verso. La stima su tre mesi è molto fragile. Lo scarto del singolo titolo dalla retta rimane imprevedibile.`};
 }
 if(n===545){
  const [d,beta]=[[50,1.4],[25,1.8],[100,2.7]][i],v=beta/(1+.8*d/100);
  return {nome:'Separa il debito dal settore',campo:'Beta operativo',valore:v,
    q:`Uno studio incassa solo quando lancia un gioco. Alba ha gli stessi ricavi a progetto. Bora vende abbonamenti pluriennali per reti idriche. Spiega quale concorrente useresti. Per Alba il beta azionario è ${f(beta)}, per Bora 0,7. Entrambi hanno debiti di mercato per ${d} e mezzi propri per 100. Con debito a beta nullo e scudo utilizzabile al 20%, ricava il beta operativo del concorrente scelto.`,
    regola:r`Il beta operativo elimina l’effetto della leva. \(\beta_U=\frac{\beta_E}{1+(1-T)D/E}\). T è l’aliquota utilizzabile e D/E il rapporto fra debito e mezzi propri a valori di mercato.`,
    indizio:'Scegli per somiglianza dei ricavi. Per isolare il rischio operativo devi annullare il moltiplicatore di leva.',
    conto:r`\(\beta_U=\frac{${f(beta)}}{1+(1-0{,}20)\frac{${d}}{100}}=${f(v)}\).`,
    perché:'Alba condivide l’incertezza del lancio, mentre Bora può contare sugli abbonamenti. Verifica anche margini, geografia e leva operativa. Una sola impresa comparabile dà una stima fragile.'};
 }
 const [e,k,deb,t]=[[60,11,5,20],[75,10,8,25],[80,12,6,0]][i],d=100-e;
 const v=e/100*k+d/100*deb*(1-t/100);
 return {nome:'Difendi la soglia del progetto',campo:'WACC annuo in %',valore:v,
   q:`Valori di mercato in milioni di euro. Capitale dei soci ${e} con rendimento richiesto del ${k}%, debito ${d} al ${deb}% lordo, beneficio fiscale utilizzabile al ${t}%. Stima il WACC nominale annuo. Il progetto ha lo stesso rischio e la stessa leva, costa 100 e restituisce 109 fra un anno prima degli interessi. Spiega se crea valore.`,
   regola:r`\(k=\frac{E}{D+E}k_E+\frac{D}{D+E}k_D(1-T)\). Usa la quota dei soci E e del debito D, i rispettivi costi annui e l’aliquota utilizzabile T. Con un unico flusso F e costo iniziale I, \(VAN=\frac{F}{1+k}-I\).`,
   indizio:'Il beneficio fiscale riduce soltanto il costo degli interessi. Scrivi il tasso in percentuale, senza aggiungere il simbolo.',
   conto:r`\(k=\frac{${e}}{${d}+${e}}${k}\%+\frac{${d}}{${d}+${e}}${deb}\%(1-${f(t/100)})=${f(v)}\%\). \(VAN=\frac{109}{1+${f(v/100)}}-100\approx${f(109/(1+v/100)-100)}\).`,
   perché:`Il 9% del progetto è ${Math.abs(v-9)<1e-8?'pari al costo del capitale e il VAN è zero':v<9?'superiore al costo del capitale e il VAN è positivo':'inferiore al costo del capitale e il VAN è negativo'}. Se il rischio del progetto fosse diverso, il confronto richiederebbe un altro tasso.`};
}
function Autonomia83({st,l,top,onNext,scrollRef}){
 const [round,change]=useState(0),[s,set]=useState(''),[reason,explain]=useState(''),[show,check]=useState(false);
 const ex=problema83(l.campus83.n,round);
 const x=Number(s.trim().replace(',','.')),valido=/^\d+(?:[,.]\d+)?$/.test(s.trim());
 const ok=Math.abs(x-ex.valore)<0.00001;
 const reset=()=>{set('');explain('');check(false);change(t=>t+1);if(scrollRef.current)scrollRef.current.scrollTop=0};
 const foot=show?html`<div class="azioni83"><button type="button" class="link82" onClick=${reset}>Cambia dati</button><${Btn} bg=${MENTA} onClick=${()=>onNext()}>Concludi<//></div>`:
  html`<${Btn} cls="lg" disabled=${!valido||!reason.trim()} bg=${MENTA} onClick=${()=>check(true)}>Controlla il calcolo<//>`;
 return html`<${Flow} top=${top} scrollRef=${scrollRef} foot=${foot}>
  <article class="o-pad studio83">
   <small>Prova autonoma · ${round%3+1} di 3</small><h1>${ex.nome}</h1>
   <details open=${round===0}><summary>Rivedi la relazione generale</summary><${Testo83} text=${ex.regola}/></details>
   <p>${ex.q}</p>
   <label>${ex.campo}<input class="numero83" inputMode="decimal" value=${s} disabled=${show} onInput=${e=>set(e.target.value)}/></label>
   <label>Motiva la scelta<textarea rows="3" maxLength="1600" disabled=${show} value=${reason} onInput=${e=>explain(e.target.value)}></textarea></label>
   ${show&&html`<div class=${'base83 '+(ok?'verde83':'pesca83')}><b>${ok?'Calcolo corretto':'Ricontrolla il calcolo'}</b>
     ${!ok&&html`<p>${ex.indizio}</p>`}<${Testo83} text=${ex.conto}/></div>
     <b>Confronta la tua motivazione</b><p>${ex.perché}</p><small>La valutazione automatica riguarda solo il numero. Leggi il confronto e decidi se la tua spiegazione regge.</small>`}
  </article>
 <//>`;
}
