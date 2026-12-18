// I risultati delle prove avanzate non sovrascrivono l'esito delle due prove originarie.
function eserciziRiserva93(giro=0){
 const [a,z,t]=giro%2?[60,20,0.2]:[20,60,0.25],ali=cifra93(t);
 const u=120+(z-a)*(1-t),fisc=z*t,pat=z*(1-t),e0=600+a*(1-t),e1=680+pat;
 const med=(180+a+240+z)/2,att=(1400+a+1600+z)/2,pn=(e0+e1)/2;
 const rot=(780-(z-a))/med,cr=(690+z)/375,roa=100*u/att,roe=100*u/pn;
 const dati='Una società di ricambi applica LIFO. La riserva FIFO meno LIFO passa da '+a+' a '+z+' €. Aliquota costante del '+Math.round(t*100)+'%. La base fiscale resta a LIFO e la passività differita è non corrente. Cambia solo il criterio di valutazione.';
 const prove=[
  {titolo:'Il debito fiscale',testo:'Qual è il saldo finale della passività per imposte differite dovuta alle scorte, in euro?',valore:fisc,
   formula:tex84`D_1=R_1\cdot\tau`,legenda:'D₁ è la passività fiscale finale. R₁ è la riserva alla chiusura e τ l’aliquota in forma decimale.',
   soluzione:tex84`D_1=${z}\cdot${ali}=${fisc}`,nota:'Il saldo finale è '+fisc+' €. La passività iniziale era '+a*t+' €, perciò l’effetto sulle imposte dell’anno è '+segno93((z-a)*t)+'.',
   errori:[[(z-a)*t,'Hai trovato la variazione dell’anno. La domanda chiede l’intero debito finale.'],[pat,'Hai isolato la quota dei soci. Al fisco attribuisci la quota τ.']]},
  {titolo:'La quota dei soci',testo:'A LIFO il patrimonio netto finale è 680 €. Di quanti euro devi aumentarlo per passare a FIFO?',valore:pat,
   formula:tex84`E_{F,1}-E_{L,1}=R_1(1-\tau)`,legenda:'E indica il patrimonio. F e L sono i due metodi. La quota della riserva finale R₁ che resta ai soci è 1 meno l’aliquota τ.',
   soluzione:tex84`E_{F,1}-E_{L,1}=${z}(1-${ali})=${pat}`,nota:'Il patrimonio FIFO è '+e1+' €. Dei '+z+' € aggiunti alle scorte, '+fisc+' € aumentano le passività e '+pat+' € il patrimonio.',
   errori:[[e1,'Hai calcolato il totale a FIFO. Sottrai il saldo LIFO per isolare la rettifica.'],[z,'Manca la quota fiscale.'],[u-120,'Hai trovato l’effetto sull’utile dell’anno. Il patrimonio comprende anche la rettifica iniziale.']]},
  {titolo:'La rotazione',testo:'Costo del venduto LIFO di 780 €. Rimanenze LIFO di 180 € in apertura e 240 € in chiusura. Quante volte ruotano le scorte a FIFO?',valore:rot,
   formula:tex84`T_F=\frac{C_L-(R_1-R_0)}{\frac{(I_{L,0}+R_0)+(I_{L,1}+R_1)}{2}}`,
   legenda:'Al numeratore correggi il costo C per la variazione della riserva R. Al denominatore calcola la media delle scorte I corrette alle due date.',
   soluzione:tex84`T_F=\frac{780-(${z}-${a})}{\frac{(180+${a})+(240+${z})}{2}}=${cifra93(rot)}`,
   nota:'Il costo FIFO è '+(780-z+a)+' €. Le scorte medie sono '+med+' €. I due importi usano lo stesso criterio.',
   errori:[[780/med,'Hai corretto le scorte, ma il costo al numeratore è ancora a LIFO.'],[(780-z+a)/210,'Hai dimenticato le riserve nella media delle scorte.'],[(780-z+a)/(240+z),'Il saldo finale da solo ignora le scorte di apertura.']]},
  {titolo:'La copertura a breve',testo:'A fine anno l’attivo corrente di 690 € include già le scorte LIFO. Le passività correnti sono 375 €. Qual è il current ratio a FIFO, espresso come multiplo?',valore:cr,
   formula:tex84`CR_F=\frac{AC_{L,1}+R_1}{PC_{L,1}}`,legenda:'AC e PC indicano le attività e le passività correnti. Il rapporto usa i valori alla chiusura, quando la riserva è R₁.',
   soluzione:tex84`CR_F=\frac{690+${z}}{375}\approx${cifra93(cr)}`,
   nota:'Il nuovo attivo corrente è '+(690+z)+' €. Le imposte differite restano fuori dai debiti a breve. Il saldo di cassa non cambia.',
   errori:[[(690+z)/(375+fisc),'Hai inserito la passività differita nei debiti correnti. Qui è non corrente.'],[690/375,'È la liquidità corrente LIFO. Manca l’adeguamento del magazzino.'],[(690+pat)/375,'Le scorte assorbono tutta la riserva lorda. Solo il patrimonio si adegua al netto delle imposte.']]},
  {titolo:'Dall’utile al ROA',testo:'Utile netto LIFO di 120 €. Le attività totali LIFO passano da 1.400 a 1.600 €. Qual è il ROA percentuale a FIFO, con utile netto e attivo medio?',valore:roa,percentuale:true,
   formula:tex84`ROA_F=\frac{U_L+(R_1-R_0)(1-\tau)}{\frac{(A_{L,0}+R_0)+(A_{L,1}+R_1)}{2}}\cdot100\%`,
   legenda:'U è l’utile netto e A l’attivo totale. R₀ e R₁ sono le riserve. Applica l’aliquota τ alla variazione che incide sull’utile. Le scorte entrano nell’attivo al lordo.',
   soluzione:tex84`ROA_F=\frac{120+(${z}-${a})(1-${ali})}{\frac{(1400+${a})+(1600+${z})}{2}}\cdot100\%\approx${cifra93(roa)}\%`,
   nota:'L’utile cambia di '+segno93(u-120)+' e diventa '+u+' €. L’attivo medio FIFO vale '+att+' €. La stessa impresa può quindi apparire più o meno redditizia.',
   errori:[[100*120/att,'Hai lasciato l’utile a LIFO. Correggi il costo e poi l’effetto fiscale.'],[100*u/1500,'Il denominatore è ancora a LIFO. Aggiungi le due riserve prima di fare la media.'],[100*(120+z-a)/att,'Hai usato l’intera variazione prima delle imposte.']]},
  {titolo:'Il rendimento per i soci',testo:'Utile netto LIFO 120 €. Patrimonio LIFO di 600 € all’inizio e 680 € alla fine. Dividendi di 40 €, nessun apporto o altra variazione. Qual è il ROE percentuale a FIFO?',valore:roe,percentuale:true,
   formula:tex84`ROE_F=\frac{U_L+(R_1-R_0)(1-\tau)}{\frac{[E_{L,0}+R_0(1-\tau)]+[E_{L,1}+R_1(1-\tau)]}{2}}\cdot100\%`,
   legenda:'U è l’utile, E il patrimonio. All’utile aggiungi solo la variazione di R al netto delle imposte. Per la media rettifica ciascun saldo patrimoniale al netto dell’aliquota τ.',
   soluzione:tex84`ROE_F=\frac{120+(${z}-${a})(1-${ali})}{\frac{[600+${a}(1-${ali})]+[680+${z}(1-${ali})]}{2}}\cdot100\%\approx${cifra93(roe)}\%`,
   nota:'Con '+u+' € di utile e '+pn+' € di patrimonio medio puoi controllare anche la chiusura. Ai '+e0+' € iniziali aggiungi '+u+' € di utile e togli 40 € di dividendi. Ottieni '+e1+' € finali.',
   errori:[[100*u/640,'Hai rettificato solo l’utile. Il capitale medio deve includere le rettifiche delle due date.'],[100*u/680,'Controlla se hai sommato le riserve lorde. Ai soci spetta la parte al netto della fiscalità.'],[100*u/e1,'Hai usato il solo patrimonio finale invece della media.']]}
 ];
 return {dati,prove};
}
const centesimi93=n=>Math.round((n+Number.EPSILON)*100);
function ProveBilancio93({d,set}){
 const giro=d.giro93||0,j=d.indice93||0,{prove,dati}=eserciziRiserva93(giro),p=prove[j];
 const ris=d.risposte93||{},a=ris[j]||{},testo=a.testo||'',esito=useRef(null),area=useRef(null);
 const valido=/^\d{1,7}(?:[.,]\d{1,2})?$/.test(testo.trim());
 const valore=Number(testo.replace(',','.')),uguale=n=>centesimi93(valore)===centesimi93(n);
 const ok=uguale(p.valore);
 const salva=v=>set({risposte93:{...ris,[j]:v}});
 const vai=(k,patch={})=>{set({indice93:k,...patch});area.current?.closest('.o-scroll')?.scrollTo(0,0)};
 const corrette=prove.filter((q,k)=>ris[k]?.inviata&&ris[k].ok).length;
 return html`<div class="p84 casi93" ref=${area}>
  <h2>Caso ${giro%2?'B · Riserva in calo':'A · Riserva in aumento'}</h2>
  <div class="fasi90" role="group" aria-label="Prove sul bilancio">
   ${prove.map((q,k)=>html`<button type="button" key=${k} aria-label=${(k+1)+'. '+q.titolo} onClick=${()=>vai(k)} aria-pressed=${j===k}
    class=${ris[k]?.inviata?(ris[k].ok?'corretto93':'ripeti93'):''}>${k+1}</button>`)}
  </div>
  <small>${corrette} su 6 corrette · Dati indipendenti dal simulatore</small>
  <p>${dati}</p>
  <div class="problema84"><small>Prova ${j+1} · ${p.titolo}</small><h3>${p.testo}</h3></div>
  <${Formula93} tex=${p.formula} nota=${p.legenda}/>
  <label>Risposta in ${p.percentuale?'percentuale':j<2?'euro':'multipli'}
   <input type="text" inputMode="decimal" autoComplete="off" disabled=${a.inviata} value=${testo} maxLength="11" onInput=${e=>salva({testo:e.target.value})}/>
   <small>Scrivi solo il numero, arrotondato a due decimali.${p.percentuale?' Per il 5% scrivi 5.':''}</small>
   ${testo&&!valido&&html`<small role="alert">Usa la virgola o il punto per i decimali, senza spazi o simboli.</small>`}
  </label>
  ${!a.inviata?html`<button type="button" class="btn84" disabled=${!valido} onClick=${()=>{
    salva({testo,ok,inviata:true});requestAnimationFrame(()=>esito.current?.scrollIntoView({block:'nearest'}));
   }}>Verifica il risultato</button>`:html`
   <div ref=${esito} role="status" class=${'nota84 '+(ok?'giusta84':'errore84')}>
    <b>${ok?'Risposta corretta':'Rivedi il calcolo'} · ${denaro93(p.valore)}${p.percentuale?'%':j<2?' €':'×'}</b>
    ${!ok&&html`<p>${p.errori.find(([n])=>uguale(n))?.[1]||'Verifica se il dato è un saldo o una variazione. Mantieni i decimali fino al risultato e controlla l’unità richiesta.'}</p>`}
    <${Formula93} tex=${p.soluzione} nota=${p.nota}/>
   </div>
   ${!ok&&html`<button type="button" class="link84" onClick=${()=>salva({})}>Riprova il calcolo</button>`}
   ${prove.every((_,k)=>ris[k]?.inviata)?html`<button type="button" class="btn84" onClick=${()=>vai(0,{giro93:giro+1,risposte93:{}})}>Ripeti le sei prove con riserva in ${giro%2?'aumento':'calo'}</button>`:
    html`<button type="button" class="btn84" onClick=${()=>vai(prove.findIndex((_,k)=>!ris[k]?.inviata))}>Prossima prova</button>`}
  `}
 </div>`;
}
