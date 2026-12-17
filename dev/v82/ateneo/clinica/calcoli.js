// I portafogli, gli importi e i contratti sono ipotetici. Nessuna quotazione remota.
const tex84=String.raw;
const n84=(a,d=4)=>new Intl.NumberFormat('it-IT',{maximumFractionDigits:d,useGrouping:false}).format(Math.abs(a)<1e-10?0:a);
const t84=(x,d=5)=>n84(x,d).replace(',','{,}');
const par84=x=>x<0?'('+t84(x)+')':t84(x);
const rid84=(a,b)=>a+b;
const e84=(nome,u,y,tex,h,dec=2)=>({nome,u,y,tex,h,dec});
function cov84({p,x,y}){
 const s=p.reduce(rid84,0);
 const w=p.map(a=>a/s),mean=z=>w.map((a,i)=>a*z[i]).reduce(rid84,0);
 const a=mean(x),b=mean(y),v=mean(x.map(t=>(t-a)**2)),u=mean(y.map(t=>(t-b)**2)),c=mean(x.map((t,i)=>(t-a)*(y[i]-b)));
 const dxy=(z,m)=>z.map(t=>'('+par84(t)+'-'+par84(m)+')');
 const form=z=>tex84`\frac{${p.map((q,i)=>q+'\\cdot '+z[i]).join('+')}}{${s}}`;
 const entries=[
  ...w.map((q,i)=>e84('Peso di '+['Nord','Centro','Sud'][i],'%',100*q,tex84`100 w_${i+1}=100\frac{${p[i]}}{${p.join('+')}}=${t84(q*100)}`,'Dividi la probabilità iniziale per la somma delle tre compatibili. Esprimi il peso in percentuale.')),
  e84('Media di Velonda','punti %',a,tex84`\mu_X=${form(x.map(par84))}=${t84(a)}`,'Usa solo i tre scenari rimasti e i nuovi pesi.'),
  e84('Media di Pedalta','punti %',b,tex84`\mu_Y=${form(y.map(par84))}=${t84(b)}`,'Pesa i rendimenti della seconda colonna con le stesse probabilità della prima.'),
  e84('Varianza di Velonda','punti %²',v,tex84`V_X=${form(dxy(x,a).map(t=>t+'^2'))}=${t84(v)}`,'Usa gli scarti dalla nuova media. Eleva gli scarti al quadrato prima di ponderare.'),
  e84('Varianza di Pedalta','punti %²',u,tex84`V_Y=${form(dxy(y,b).map(t=>t+'^2'))}=${t84(u)}`,'Qui serve la media di Pedalta. Si tratta di una distribuzione data, senza correzione campionaria.'),
  e84('Covarianza','punti %²',c,tex84`C_{XY}=${form(dxy(x,a).map((t,i)=>t+dxy(y,b)[i]))}=${t84(c)}`,'Moltiplica gli scarti della medesima riga, anche se hanno segno opposto. Non elevare al quadrato.')];
 const economic=Math.abs(c)<1e-9?'Gli scarti ponderati si compensano. Covarianza nulla non garantisce indipendenza.':c<0?'Quando un titolo supera la propria media, in questi scenari l’altro tende a scendere sotto la sua. Le due posizioni attenuano a vicenda parte della variabilità.':'Gli scarti tendono ad avere lo stesso segno. Due posizioni lunghe risentono quindi anche del loro movimento comune.';
 return {entries,table:{h:['Esito','Prima','Velonda','Pedalta'],rows:p.map((q,i)=>[['Nord','Centro','Sud'][i],q+'%',x[i]+'%',y[i]+'%']).concat([['Annullato',100-s+'%','−12%','+9%']])},
 contesto:'Il comitato comunica che l’appalto si farà. La quarta riga è quindi esclusa. Le probabilità in tabella precedono la notizia. X e Y sono rendimenti annui, in punti percentuali.',
 richiesta:'Ricalcola i tre pesi, le medie, le varianze e la covarianza dopo la notizia. Spiega il segno e che cosa implica per chi possiede entrambi i titoli.',
 lettura:economic,controllo:'I pesi sommano al 100%. Le medie devono stare fra i rendimenti estremi rimasti. In valore assoluto la covarianza non può superare il prodotto delle deviazioni standard, qui '+n84(Math.sqrt(v*u),3)+' punti percentuali al quadrato.',
 chart:[['Contributi alla covarianza',...x.map((q,i)=>w[i]*(q-a)*(y[i]-b))]],labels:['Nord','Centro','Sud'],unit:'punti %²'};
}
function estrai84(seed,n){
 let r=seed>>>0;
 return Array.from({length:n},()=>{r=(Math.imul(1664525,r)+1013904223)>>>0;return r/4294967296});
}
function rischio84({e,sigma,media,p,seed,n,coda}){
 const serie=[1.2,-1.7,.1,.4,-.9,1.6,-.3,1.8,0,-1.2,.6,-.8,1.1,-.4,.9,-.6,.3,-1.4,.8,coda];
 const ord=serie.slice().sort((a,b)=>a-b),k=Math.ceil(.95*serie.length);
 const s=estrai84(seed,n),livelli=[-1,.3,1.8,4.5];
 const f=[0,0,0,0];
 for(const a of s)f[a<.45?0:a<.8?1:a<1-p/100?2:3]++;
 let cumul=0;
 const cumulati=f.map(y=>cumul+=y),r=Math.ceil(.95*n),i=cumulati.findIndex(v=>v>=r);
 const h=e*ord[k-1]/100,z=1.644854,v=e*(media+z*sigma)/100,m=e*livelli[i]/100;
 const emax=e*ord[ord.length-1]/100;
 const vero=p<=5?1.8:4.5;
 const confronto='Nel modello discreto, fino alla perdita dell’1,8% si accumula il '+n84(100-p)+'% dei casi. '+(p<=5?'È già almeno il 95%.':'Per coprire il 95% devi includere lo shock del 4,5%.')+' Il quantile esatto del modello vale '+n84(e*vero/100,2)+' €. '+(vero===livelli[i]?'Il campione restituisce lo stesso quantile.':'La simulazione ha attraversato una soglia di probabilità. La differenza è un effetto del campionamento.')+' Se il peso dello shock è esattamente il 5%, anche uno scarto minuscolo nella frequenza simulata può far saltare il quantile. Aumentare il numero di estrazioni non garantisce di restare dallo stesso lato della soglia.';
 const entries=[
  e84('Rango storico','posizione',k,tex84`k_H=\lceil 0{,}95\cdot 20\rceil=${k}`,'Ordina dal risultato più favorevole alla perdita maggiore, partendo dalla posizione 1.',0),
  e84('VaR storico','€',h,tex84`V_H=${e}\frac{${t84(ord[k-1])}}{100}=${t84(h)}`,'Le osservazioni sono perdite firmate, già con il segno corretto. Cerca la posizione calcolata in precedenza.'),
  e84('VaR parametrico','€',v,tex84`V_N=${e}\frac{${t84(media)}+1{,}644854\cdot ${t84(sigma)}}{100}\approx ${t84(v,2)}`,'Aggiungi alla perdita media il quantile normale moltiplicato per la deviazione standard. Dividi per cento una volta.'),
  e84('Rango simulato','posizione',r,tex84`k_S=\lceil0{,}95\cdot ${n}\rceil=${r}`,'Usa il numero delle simulazioni, non quello delle giornate storiche.',0),
  e84('VaR Monte Carlo','€',m,tex84`V_S=${e}\frac{${t84(livelli[i])}}{100}=${t84(m)}`,'Somma i conteggi dal valore più basso. Prendi il primo gruppo che raggiunge o supera il rango simulato.')];
 entries[4].extra='I conteggi cumulati sono '+cumulati.join(', ')+'. Il rango '+r+' ricade nel gruppo con perdita '+n84(livelli[i])+'%. '+confronto;
 return {entries,contesto:'Portafoglio lineare invariato di '+n84(e)+' €. Data ipotetica 17 dicembre 2026. Perdite a un giorno, livello di confidenza 95%. I numeri negativi indicano guadagni. Le tre stime usano lo stesso capitale e ipotesi diverse.',
 dati:[
  ['Storico · 20 giornate','Perdite in percentuale in ordine temporale. '+serie.map(t=>n84(t)+'%').join(' · ')],
  ['Modello normale','La perdita giornaliera ha media '+n84(media)+'% e deviazione standard '+n84(sigma)+'%. Sono stime esterne per questo esercizio. Usa il quantile 1,644854.'],
  ['Monte Carlo · '+n+' estrazioni','Una sequenza di numeri uniformi fra 0 e 1, con seme '+seed+', assegna ogni giornata a una delle quattro classi. Le prime tre estrazioni sono '+s.slice(0,3).map(t=>n84(t,4)).join(' · ')+'. I conteggi effettivi sono nella tabella.']],
 table:{h:['Perdita','Probabilità','Giorni simulati'],rows:livelli.map((l,i)=>[n84(l)+'%',[45,35,20-p,p][i]+'%',f[i]])},
 richiesta:'Stima le tre soglie in euro. Per lo storico e le simulazioni usa il primo rango intero pari o superiore al 95% della numerosità, senza interpolare. Un responsabile vuole tenere solo la più bassa. Motiva il tuo giudizio e spiega che cosa resta oltre il quantile.',
 lettura:'Scegliere la cifra più bassa per far rientrare il rischio nel limite nasconde il rischio di modello. Lo storico dipende dalle giornate disponibili, la normale è simmetrica e la simulazione riflette le probabilità scelte. Un quantile, anche corretto, non indica quanto perderai nei casi peggiori.',
 controllo:'Il massimo storico è '+n84(emax)+' €. Cambiarlo senza spostarlo sotto il penultimo valore lascia invariato il VaR storico. Con masse di probabilità discrete la frequenza oltre la soglia può essere inferiore al 5%.',
 extra:'Perdite ordinate · '+ord.map(t=>n84(t)+'%').join(' · '),chart:[['Stima',h,v,m]],labels:['Storico','Normale','Simulato'],unit:'€'};
}

function esegui84({q,a,p,b,z,f}){
 const imp=a*(b-p),opp=(q-a)*(z-p),tot=imp+opp+f,base=10000*tot/(q*p);
 return {contesto:'Alle 10 il gestore decide di acquistare '+q+' azioni a un prezzo di riferimento di '+n84(p)+' € ciascuna. Ne ottiene '+a+' a un prezzo medio di '+n84(b)+' €. '+(q>a?'Cancella il resto a fine giornata, quando il prezzo è ':'A fine giornata il prezzo è ')+n84(z)+' €. Commissioni totali di '+f+' €. Nessun dividendo o interesse.',
 richiesta:'Misura il costo rispetto all’acquisto immediato teorico. Per i punti base usa il controvalore deciso inizialmente. Se il costo è negativo, spiega che cosa significa e se basta per giudicare l’operatore.',
 entries:[
 e84('Scostamento sugli eseguiti','€',imp,tex84`C_E=${a}(${t84(b)}-${t84(p)})=${t84(imp)}`,'Usa solo le azioni comprate. Per un acquisto pagare di più peggiora il risultato.'),
 e84('Costo delle azioni non comprate','€',opp,tex84`C_M=(${q}-${a})(${t84(z)}-${t84(p)})=${t84(opp)}`,'La quantità rimasta non partecipa al movimento fra decisione e chiusura. Una discesa è un beneficio.'),
 e84('Costo totale','€',tot,tex84`C=${a}(${t84(b)}-${p})+(${q}-${a})(${t84(z)}-${p})+${f}=${t84(tot)}`,'Aggiungi i costi espliciti una sola volta.'),
 e84('Costo relativo','punti base',base,tex84`c=10000\frac{${t84(tot)}}{${q}\cdot ${p}}\approx ${t84(base,2)}`,'Dividi per l’ordine originario valorizzato alla decisione, poi moltiplica per diecimila.')],
 lettura:(Math.abs(tot)<1e-8?'Il risultato effettivo coincide con quello ipotetico prima di altri oneri.':tot>0?'Il portafoglio reale ha prodotto meno del portafoglio teorico.':'Il portafoglio reale ha battuto quello teorico. Il ribasso sulle azioni non comprate può compensare costi di esecuzione positivi.')+' Un singolo esito non separa fortuna, movimenti di mercato e qualità del processo.',
 controllo:'Calcola i risultati dalla decisione alla chiusura. Il portafoglio teorico guadagna '+n84(q*(z-p),2)+' €, quello eseguito al netto delle commissioni '+n84(a*(z-b)-f,2)+' €. La differenza fra i due deve restituire il costo totale.',
 labels:['Eseguiti','Non eseguiti','Commissioni'],unit:'€',chart:[['Costi',imp,opp,f]]};
}
function ponte84({i,ric,c,serv,k,vincolo}){
 const f=ric-c,dc=f/serv,a=k/100,v=-i+f/(1+a)+f/(1+a)**2,b=vincolo*serv+c;
 return {contesto:'Concessione didattica di due anni. Milioni di euro. L’opera costa '+i+' oggi. Ogni anno a fine periodo incassa '+ric+' e paga '+c+' tra costi operativi, manutenzione e imposte. Nessuna variazione di circolante e nessun valore residuo. Il servizio del debito è '+serv+' ogni anno. Il contratto richiede copertura minima di '+n84(vincolo)+' volte. Il costo del capitale di progetto è '+k+'% annuo. Le imposte indicate sono calcolate senza lo scudo fiscale degli interessi.',
 richiesta:'Stima flusso annuo, copertura, ricavi minimi per rispettare il contratto a costi invariati e valore attuale netto. Spiega al comitato se il progetto crea valore e se rispetta il contratto. Indica un dato da verificare sul campo.',
 entries:[
 e84('Cassa disponibile annua','milioni €',f,tex84`F=${ric}-${c}=${f}`,'I pagamenti ai finanziatori sono successivi al flusso che stai misurando.'),
 e84('Copertura annua del debito','volte',dc,tex84`DSCR=\frac{${ric}-${c}}{${serv}}\approx${t84(dc,2)}`,'Al denominatore usa capitale e interessi dovuti in quell’anno.'),
 e84('Ricavi minimi annui','milioni €',b,tex84`R_*=${c}+${t84(vincolo)}\cdot ${serv}=${t84(b)}`,'La cassa minima è il multiplo contrattuale del servizio del debito. Somma poi i costi fissi.'),
 e84('VAN di progetto','milioni €',v,tex84`VAN=-${i}+\frac{${ric}-${c}}{1+${t84(a)}}+\frac{${ric}-${c}}{(1+${t84(a)})^2}\approx${t84(v,2)}`,'Usa il flusso prima del pagamento ai finanziatori. Se sottrai anche il debito conti due volte il finanziamento.')],
 lettura:(v>0?'Il progetto crea valore. ':v<0?'Il progetto distrugge valore. ':'Il VAN è nullo. ')+(dc>=vincolo?'Il vincolo è rispettato nelle ipotesi indicate.':'La copertura contrattuale è insufficiente, anche se la rata fosse pagabile.')+' Verifica domanda, tariffe consentite, minimi garantiti e manutenzioni. Una perizia tecnica o una clausola di fine concessione può cambiare i flussi.',
 controllo:'Il valore attuale di due flussi positivi a tasso positivo deve essere minore della loro somma di '+n84(2*f)+' milioni. Per controllare la copertura, confronta i ricavi attesi con quelli minimi prima di arrotondare.',
 chart:[['Ricavi',ric,b]],labels:['Previsti','Minimi'],unit:'milioni €'};
}
function famiglia84({l,r,s,h,b,q,f}){
 const netto=l-s,ris=netto*(1-h/100)+s,redd=r*(1-b/100),bis=q+f-redd,post=Math.abs(ris-bis)<1e-9?0:ris-bis;
 return {contesto:'Tutti gli importi sono in migliaia di euro. I Riva hanno '+l+' di investimenti liquidi. La quota stabile è '+s+' e il resto è in azioni dello stesso settore della loro impresa. Nello scenario avverso le azioni perdono il '+h+'% e il reddito familiare annuo netto di '+r+' cala del '+b+'%. Nel corso dell’anno spendono '+q+' e alla fine devono conservare una riserva di '+f+'. Le quote dell’impresa sono invendibili per un anno. Tutte le altre attività sono liquidabili subito. Nessun altro flusso, costo o imposta.',
 richiesta:'Dopo lo shock calcola le risorse liquide, il reddito e il margine dopo spese e riserva. Spiega quale rischio colpisce insieme il lavoro e il risparmio. Proponi un intervento senza contare due volte la vendita futura dell’impresa.',
 entries:[
 e84('Liquidità dopo il calo','migliaia €',ris,tex84`L'=${s}+(${l}-${s})(1-${t84(h/100)})=${t84(ris)}`,'Soltanto la parte azionaria subisce lo shock. Il valore della società non è immediatamente spendibile.'),
 e84('Reddito residuo nell’anno','migliaia €',redd,tex84`Y'=${r}(1-${t84(b/100)})=${t84(redd)}`,'Usa la percentuale di calo del reddito, che può differire dalla perdita di borsa.'),
 e84('Margine oltre la riserva','migliaia €',post,tex84`M=${s}+(${l}-${s})(1-${t84(h/100)})+${r}(1-${t84(b/100)})-${q}-${f}=${t84(post)}`,'Dedica una parte delle risorse alle spese e un’altra alla riserva. Mantieni il segno del margine.')],
 lettura:(post<0?'Mancano risorse per preservare la riserva. ':post===0?'Il piano regge senza margine. ':'Il margine è positivo a fine anno. ')+'Il lavoro e i risparmi dipendono dallo stesso ciclo. Valuta prima della crisi se ridurre la concentrazione e finanziare le spese inderogabili con risorse stabili. Un patrimonio aziendale prezioso può essere indisponibile nel momento peggiore.',
 controllo:'Confronta le risorse liquide dopo il calo con il fabbisogno dopo il reddito di '+n84(bis)+' mila euro. Anche un residuo finale positivo può nascondere un disavanzo temporaneo. Per scoprirlo serve il calendario mensile.',
 chart:[['Risorse',ris,bis]],labels:['Disponibile','Necessario'],unit:'migliaia €'};
}

