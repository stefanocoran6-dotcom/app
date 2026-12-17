// Le prove appartengono al caso di origine. Ogni laboratorio conserva le proprie risposte.
const origine85=id=>id==='PM-007.7-B'?'PM-007.7':id;
// Contratti ipotetici. K limita il pagamento di A e il danno di partenza di B.
function polizze85({d,f,s,k,pa,pb}){
 const q=(100-s)/100, quota=tex84`(1-${t84(s/100)})`;
 // Gli importi di partenza e le percentuali sono interi. Manteniamo i flussi in centesimi.
 const indA=Math.min(100*k,(100-s)*Math.max(0,d-f)),indB=(100-s)*Math.max(0,Math.min(d,k)-f);
 const costoA=100*(pa+d)-indA,costoB=100*(pb+d)-indB;
 const ia=indA/100,ib=indB/100,ca=costoA/100,cb=costoB/100;
 const ta=f+100*k/(100-s),mb=(100-s)*(k-f)/100;
 // Per ogni combinazione delle leve, 0 < pa-pb < k-mb. Il pareggio è unico.
 const pareggio=k+100*(pa-pb)/(100-s),risparmio=(costoB-costoA)/100;
 const euro=x=>n84(x,2)+' €';
 const tratto=d===0?'Senza danno Lidia paga solo il premio.':d<=f?'Il danno non supera la franchigia. Lidia paga tutta la riparazione e il premio.':
  d<=k?'Il danno supera la franchigia e rientra nel limite di B.':
  d<ta?'B ha già raggiunto il suo massimo. Per ogni euro di danno in più, A rimborsa ancora '+n84(100-s)+' centesimi fino a un danno di '+euro(ta)+'.':
  'Entrambe le compagnie hanno raggiunto il proprio massimo. Ogni altro euro di danno rimane per intero a carico di Lidia.';
 const confronto=ia===ib?'I rimborsi coincidono e il premio di A supera quello di B di '+euro(pa-pb)+'.':'A rimborsa '+euro(ia-ib)+' in più di B a fronte di un premio maggiore di '+euro(pa-pb)+'.';
 const esito=risparmio>0?'Con A Lidia spende '+euro(risparmio)+' in meno.':risparmio<0?'Con B Lidia spende '+euro(-risparmio)+' in meno.':'Lidia spende la stessa cifra con le due polizze.';
 return {
  contesto:'Lidia gestisce una tipografia. Confronta due preventivi ipotetici per la stessa macchina da stampa. Simula un anno con al massimo un guasto coperto. La riparazione costa '+euro(d)+' (D). Tutti gli importi sono in euro. Ignora interessi e altre spese.',
  dati:[
   ['A · Massimale sul pagamento','La compagnia sottrae la franchigia F dal danno, applica lo scoperto s alla parte positiva rimasta e infine limita il rimborso a K.'],
   ['B · Limite sul danno','La compagnia considera al massimo K euro di danno. Da questa base sottrae F e applica lo scoperto s alla parte positiva rimasta.'],
   ['Costi di Lidia','La franchigia è assoluta e vale per singolo guasto. Lo scoperto è la percentuale del residuo che paga Lidia. Il premio P è dovuto una sola volta nell’anno anche in assenza di guasti. Si sceglie una sola polizza.']
  ],
  table:{h:['Contratto','F · €','s','K · €','P annuo · €'],rows:[['A',f,n84(s)+'%',k,pa],['B',f,n84(s)+'%',k,pb]]},
  richiesta:'Calcola i due rimborsi. Trova il danno minimo che porta A al massimale, il massimo rimborso di B e il danno che rende uguali i costi annui. Per il guasto simulato scrivi il costo di B meno quello di A, premi inclusi. Motiva il segno, spiega quando i rimborsi iniziano a divergere e indica un limite del confronto.',
  entries:[
   e84('Rimborso di A','€',ia,tex84`I_A=\min(${k},\,${quota}\cdot\max(0,\,${d}-${f}))=${t84(ia)}`,'Parti dall’intero danno. Il massimale interviene soltanto dopo le due trattenute.'),
   e84('Rimborso di B','€',ib,tex84`I_B=${quota}\cdot\max(0,\,\min(${d},\,${k})-${f})=${t84(ib)}`,'Prima di sottrarre la franchigia scegli la cifra minore fra il danno e il limite iniziale.'),
   e84('Danno minimo per raggiungere il massimale di A','€',ta,tex84`T_A=${f}+\frac{${k}}{1-${t84(s/100)}}=${t84(ta)}`,'Risali dal pagamento massimo alla base prima dello scoperto. Poi aggiungi la franchigia.'),
   e84('Rimborso massimo di B','€',mb,tex84`M_B=${quota}\cdot(${k}-${f})=${t84(mb)}`,'Usa il danno più alto ammesso da B, anche se il guasto simulato costa meno.'),
   e84('Danno di pareggio dei costi annui','€',pareggio,tex84`D_*=${k}+\frac{${pa}-${pb}}{1-${t84(s/100)}}=${t84(pareggio)}`,'Oltre K solo A continua a rimborsare una quota del danno aggiuntivo. Quanto danno in più serve per recuperare la differenza di premio?'),
   e84('Costo annuo di B meno costo annuo di A','€',risparmio,tex84`R=(${pb}+${d}-${t84(ib)})-(${pa}+${d}-${t84(ia)})=${t84(risparmio)}`,'Riparti dal costo intero della riparazione anche per B. Aggiungi il premio e sottrai il rimborso. Tieni il segno della differenza.')
  ],
  replica:[
   ['Quota della compagnia sul residuo',tex84`q=1-\frac{${s}}{100}=${t84(q)}`],
   ['Costo annuo con A',tex84`C_A=${pa}+${d}-${t84(ia)}=${t84(ca)}`],
   ['Costo annuo con B',tex84`C_B=${pb}+${d}-${t84(ib)}=${t84(cb)}`]
  ],
  lettura:tratto+' '+confronto+' '+esito,
  controllo:'Fino a '+euro(k)+' di danno i rimborsi coincidono. Sopra questa cifra il vantaggio di A sul rimborso cresce fino a '+euro(k-mb)+', la differenza fra i pagamenti massimi. Il maggior premio di '+euro(pa-pb)+' è più basso di questa differenza. Perciò il pareggio dei costi deve cadere fra '+euro(k)+' e '+euro(ta)+'.',
  chart:[['Costo annuo per Lidia, premio incluso',ca,cb]],labels:['Polizza A','Polizza B'],unit:'€'
 };
}

laboratori84['R-309']={
 code:'As1',titolo:'Il limite vale sul danno o sul rimborso?',fn:polizze85,
 frase:'Lidia assicura una macchina da stampa. Due polizze riportano la stessa cifra. La prima limita il rimborso finale, la seconda il danno da cui parte il calcolo. Se la prima costa di più, basta un guasto appena sopra quella cifra per recuperare la differenza di prezzo?',
 selezione:['Quali informazioni ti servono per confrontare la spesa annua per lo stesso guasto?',[
  ['Danno intero, ordine delle trattenute e dei limiti, premi annui','Il danno è lo stesso per Lidia. Le regole di ciascun contratto determinano il rimborso e i premi incidono sul costo annuo.'],
  ['Danno ridotto al limite comune, trattenute e premi annui','Tagliare subito il danno in entrambi i calcoli impone la stessa clausola a due contratti diversi.'],
  ['Danno intero, ordine delle clausole e soli importi rimborsati','Così puoi confrontare gli indennizzi. Per ricostruire la spesa dell’anno manca il prezzo della copertura.']
 ]],
 intuizione:'L’indennizzo (claim payment) è quanto versa la compagnia. Immagina la fattura del tecnico e il bonifico dell’assicuratore. In A la cifra K limita il bonifico finale, cioè è un massimale (policy limit). In B la stessa cifra limita la parte della fattura ammessa al calcolo (maximum covered loss). La tipografia paga comunque al tecnico l’intera fattura.',
 passi:[
  ['Separare importi e percentuali','D è il danno in euro. La franchigia assoluta (ordinary deductible) F indica quanti euro paga Lidia prima che intervenga la compagnia. Per danni fino a F il rimborso è zero. Sul residuo paga lo scoperto s (insured’s share). Scrivi il 20% come 0,2. La compagnia paga la quota q (coinsurance factor), in questo caso 0,8, entro i limiti concordati. Qui K supera F e lo scoperto è inferiore al 100%.',tex84`q=1-s,\quad 0<F<K,\quad 0<q\le 1`],
  ['Calcolare i due bonifici','I con indice A o B è l’indennizzo in euro. Leggi dall’interno. Il massimo tra zero e la differenza evita un rimborso negativo. Il minimo sceglie il minore fra due importi. Osserva dove compare K nei due calcoli.',tex84`I_A=\min(K,\,q\cdot\max(0,\,D-F))\quad I_B=q\cdot\max(0,\,\min(D,\,K)-F)`],
  ['Trovare dove i rimborsi si fermano','In A cerca il danno minimo T con cui la quota dopo le trattenute raggiunge K. Dividi K per q e aggiungi F. In B il rimborso si ferma già quando D arriva a K. Calcola il massimo pagamento M di B usando K come base.',tex84`T_A=F+\frac{K}{q},\quad M_B=q(K-F)`],
  ['Includere il prezzo della copertura','Per la polizza j, A oppure B, il costo annuo C in euro comprende il premio (premium) P e il danno rimasto a carico di Lidia. Considera un solo guasto. Il risparmio R con A è positivo se A costa meno, negativo se B costa meno.',tex84`C_j=P_j+D-I_j,\quad R=C_B-C_A`],
  ['Ricavare il danno di pareggio','Tra K e la soglia di A, ogni euro di danno in più fa crescere di q euro solo il rimborso di A. Al danno di pareggio (break-even loss), indicato con D e un asterisco, il vantaggio copre esattamente il premio in più. Qui il maggior premio è positivo e inferiore al massimo vantaggio possibile, cioè K meno il massimo di B.',tex84`q(D_*-K)=P_A-P_B\quad\Rightarrow\quad D_*=K+\frac{P_A-P_B}{q}`]
 ],
 limite:'Se il maggior premio supera la differenza fra i due rimborsi massimi, nessun singolo guasto lo recupera. Se la eguaglia, i costi coincidono per tutti i danni dalla soglia di A in poi. Per scegliere prima del guasto servono anche probabilità, gravità dei danni e risorse disponibili per pagare la riparazione.',
 esperimento:'Porta il danno a 3600 € e poi aumentalo di 25 € alla volta. Quando divergono i rimborsi? Quando cambia il segno della differenza fra i costi? Alza il premio di A e ripeti. Prova anche un danno pari alla franchigia.',
 esempio:{d:3700,f:300,s:20,k:3600,pa:260,pb:140},
 leve:[['d','Danno',0,7000,25,'€'],['pa','Premio annuo di A',160,520,20,'€'],['f','Franchigia comune',100,700,25,'€'],['k','Valore di K nei due contratti',2400,4800,100,'€']],
 prove:[
  {d:250,f:250,s:25,k:2700,pa:210,pb:120},
  {d:3260,f:275,s:15,k:3060,pa:294,pb:124},
  {d:6700,f:400,s:10,k:4500,pa:324,pb:162}
 ],
 dibattiti:[
  ['Con una fattura di 250 € la franchigia assorbe tutto il danno. La differenza fra le spese annue dipende soltanto dai 90 € di premio in più di A.',
   'In B si verifica un secondo guasto da 250 € nello stesso anno. Come cambierebbe il rimborso complessivo applicando un’unica franchigia di 250 € alla somma annua dei danni?',
   'Con la clausola originaria ciascun danno è pari alla franchigia e il rimborso resta zero. Con la franchigia annua, dai 500 € complessivi restano 250 € su cui la compagnia paga il 75%, cioè 187,50 €. Il premio annuo si paga una sola volta in entrambi i casi.'],
  ['Su un danno di 3260 € A versa 170 € in più. Il maggior premio assorbe esattamente questo vantaggio. Lidia spende 1016,75 € con ciascun contratto.',
   'B modifica una sola regola. Sui 3060 € ammessi applica prima lo scoperto del 15% e poi sottrae i 275 € fissi. Che cosa succede al pareggio per lo stesso guasto?',
   'Dopo lo scoperto restano 2601 €. Tolta la franchigia B paga 2326 €, cioè 41,25 € in meno di prima. Questa differenza è il 15% di 275 €. Invertire l’ordine estende la base dello scoperto alla franchigia. Ora con A Lidia spende 41,25 € in meno.'],
  ['Il guasto da 6700 € supera entrambe le soglie. A rimborsa 810 € in più di B e costa 162 € in più di premio. Il risparmio con A si ferma a 648 € anche se il danno cresce ancora.',
   'Immagina che ogni anno possa esserci solo questo guasto oppure nessun danno. Per quale probabilità annua di guasto le due polizze hanno lo stesso costo medio?',
   'Il premio in più di 162 € è certo. Gli 810 € di rimborso aggiuntivo arrivano solo se si verifica il guasto. Dividendo 162 per 810 si ottiene il 20%. A quella probabilità il costo medio annuo è 764 € per entrambe. Il rischio resta diverso per chi fatica a sostenere la spesa nell’anno del guasto.']
 ]
};

function resa85({q,p0,p1,d,c0,c1,m,ib,fb,mb}){
 // Il prezzo unitario e la commissione di ogni ordine sono dati al centesimo.
 const cent=x=>Math.round(x*100);
 const i=(q*cent(p0)+cent(c0))/100, f=(q*(cent(p1)+cent(d))-cent(c1))/100;
 const g=(cent(f)-cent(i))/100, delta=q*(cent(p1)-cent(p0))/100, div=q*cent(d)/100;
 const r=100*g/i, rb=100*(fb-ib)/ib;
 const annuo=(inizio,fine,mesi)=>100*((fine/inizio)**(12/mesi)-1);
 const a=annuo(i,f,m), ab=annuo(ib,fb,mb);
 const esito=v=>(Math.abs(v-Math.round(100*v)/100)<1e-10?'=':'\\approx ')+t84(v,2);
 const periodo=(tit,inizio,fine,tasso)=>e84('Rendimento netto del periodo · '+tit,'%',tasso,
  tex84`100r_{${tit}}=100\cdot\frac{${t84(fine)}-${t84(inizio)}}{${t84(inizio)}}${esito(tasso)}`,
  'Dividi la variazione del saldo per l’esborso iniziale dello stesso conto. Moltiplica per cento e conserva il segno.');
 const tassoAnnuo=(tit,inizio,fine,mesi,tasso)=>e84('Rendimento netto annualizzato · '+tit,'%',tasso,
  tex84`100a_{${tit}}=100\left[\left(\frac{${t84(fine)}}{${t84(inizio)}}\right)^{\frac{12}{${mesi}}}-1\right]${esito(tasso)}`,
  'Eleva il rapporto fra saldo finale ed esborso alla potenza 12 diviso i mesi di '+tit+'. Solo dopo sottrai uno e passa alla percentuale.');
 const classifica=(x,y)=>Math.abs(x-y)<1e-10?'i due conti sono alla pari':(x>y?'A supera B':'B supera A');
 const euro=x=>n84(x,2)+' €';
 return {
  contesto:'Apri due conti simulati, A e B, nello stesso giorno. Per ciascuno versi soltanto la somma necessaria all’acquisto, commissione compresa. Ritiri tutto alla vendita. Nessuna imposta, nessun altro costo.',
  dati:[
   ['Conto A · '+q+' azioni per '+m+' mesi','Fai un ordine di acquisto e uno di vendita per lo stesso numero di azioni. In tabella i prezzi escludono le commissioni e il dividendo. L’unico dividendo resta sul conto senza interessi fino alla vendita.'],
   ['Conto B · '+mb+' mesi','Versamento iniziale di '+euro(ib)+' e saldo finale di '+euro(fb)+'. Gli importi includono già gli effetti di tutte le commissioni e degli eventuali dividendi, conservati in contanti.']
  ],
  table:{h:['Conto A','Per azione','Commissione totale'],rows:[
   ['Acquisto · mese 0',euro(p0),euro(c0)],['Dividendo · mese 6',euro(d),'0 €'],['Vendita · mese '+m,euro(p1),euro(c1)]]},
  richiesta:'Ricostruisci i saldi di A e calcola il guadagno o la perdita. Per entrambi i conti trova il rendimento netto del periodo e quello annualizzato. Quale conto ha reso di più per euro investito sul proprio periodo? E su base annua composta? Motiva il confronto e indica un limite.',
  replica:[
   ['Effetto del prezzo in euro · A',tex84`Q(P_1-P_0)=${q}\cdot(${t84(p1)}-${t84(p0)})=${t84(delta)}`],
   ['Dividendo complessivo in euro · A',tex84`Qd=${q}\cdot ${t84(d)}=${t84(div)}`],
   ['Commissioni complessive in euro · A',tex84`c_0+c_1=${t84(c0)}+${t84(c1)}=${t84(c0+c1)}`]
  ],
  entries:[
   e84('Esborso iniziale · A','€',i,tex84`I_A=${q}\cdot ${t84(p0)}+${t84(c0)}=${t84(i)}`,
    'Scrivi la somma versata come importo positivo. La commissione di acquisto si paga una volta per l’intero ordine.'),
   e84('Saldo finale · A','€',f,tex84`F_A=${q}\cdot(${t84(p1)}+${t84(d)})-${t84(c1)}=${t84(f)}`,
    'Somma al ricavo di vendita il dividendo di tutte le azioni. La commissione di acquisto è già nell’esborso.'),
   e84('Risultato netto del periodo · A','€',g,tex84`G_A=${t84(f)}-${t84(i)}=${t84(g)}`,
    'Sottrai l’esborso al saldo finale. Entrambe le commissioni hanno già modificato i saldi.'),
   periodo('A',i,f,r),periodo('B',ib,fb,rb),tassoAnnuo('B',ib,fb,mb,ab),tassoAnnuo('A',i,f,m,a)],
  lettura:'Sul periodo di ciascuno, '+classifica(r,rb)+'. Su base annua composta, '+classifica(a,ab)+'. A dura '+m+' mesi e B ne dura '+mb+'. Il tasso annuo rende confrontabili i ritmi di crescita. Per confrontare i saldi alla stessa data devi anche sapere come viene impiegato il denaro dopo la prima vendita.',
  controllo:'Controlla A per componenti. La variazione di prezzo vale '+euro(delta)+', il dividendo '+euro(div)+' e le spese '+euro(c0+c1)+'. Somma le prime due voci e sottrai la terza per ritrovare '+euro(g)+'. Un saldo uguale all’esborso dà rendimento zero a qualunque durata positiva.',
  chart:[['Rendimento netto annualizzato',a,ab]],labels:['A · '+m+' mesi','B · '+mb+' mesi'],unit:'%'
 };
}
laboratori84['I-002.1']={
 code:'Az1',titolo:'Quanto ha reso ogni euro?',fn:resa85,
 frase:'Anna vende le sue azioni sotto il prezzo di acquisto dopo aver incassato un dividendo. Bruno vende in rialzo dopo un periodo più lungo. Entrambi pagano commissioni. Potrebbe essere Anna ad aver guadagnato di più per euro e per anno?',
 selezione:['I dividendi restano sul conto fino alla vendita. Non ci sono versamenti o prelievi intermedi. Quali dati useresti per confrontare i due investimenti su base annua?',[
  ['Durata, esborso e saldo finale comprensivi di costi e incassi','Le due somme ricostruiscono il denaro versato e quello ritirato se non ci sono altri movimenti esterni. La durata permette di misurare il ritmo annuo.'],
  ['Durata, prezzi di esecuzione e quantità compravendute','I soli scambi di azioni lasciano fuori il reddito incassato e le commissioni pagate.'],
  ['Durata, saldi riportati al netto dei costi e una deduzione per le spese','La seconda sottrazione addebita due volte le stesse commissioni. Le conferme degli ordini servono a verificare i saldi.']
 ]],
 intuizione:'Segui un euro dal versamento al ritiro. Una parte può tornare con la vendita e un’altra con il dividendo. Il rendimento totale (total return) considera entrambe. Qui misuri il risultato del conto al netto delle commissioni e prima delle imposte.',
 passi:[
  ['Parti dal denaro versato','Q è il numero di azioni e P₀ il prezzo di acquisto in euro per azione. La commissione c₀ è in euro per ordine. L’esborso iniziale I è un importo positivo che include questa spesa.',tex84`I=QP_0+c_0`],
  ['Segui il dividendo','Alla vendita incassi P₁ euro per azione e paghi c₁ euro per l’intero ordine. Il dividendo d in euro per azione, già incassato, resta in contanti a tasso zero. Il saldo finale F include quel denaro una volta sola. Il risultato G in euro è negativo se hai perso.',tex84`F=Q(P_1+d)-c_1,\quad G=F-I`],
  ['Misura il risultato per euro','Il rendimento del periodo (holding period return) r misura quanto guadagni o perdi per euro versato. L’esborso I deve essere positivo. Le lettere A e B in basso indicano a quale conto appartengono le cifre. Se hai già i due saldi completi, usa direttamente quelli.',tex84`r=\frac{G}{I}=\frac{F}{I}-1`],
  ['Confronta le durate','Dividi la durata m in mesi per 12 per ottenere gli anni. Il rendimento annualizzato (annualized return) a è il tasso costante che, con capitalizzazione composta, porta da I a F. I tassi r e a si calcolano in forma decimale. Per passare alle percentuali moltiplica entrambi per 100.',tex84`I(1+a)^{m/12}=F,\quad a=\left(\frac{F}{I}\right)^{12/m}-1`],
  ['Se il dividendo compra altre azioni','Con un solo dividendo, reinvestito subito a un prezzo Pᵣ in euro per azione, ottieni Qᵣ azioni in più. Supponi di poter comprare frazioni senza commissioni e di pagare la stessa spesa finale. Il nuovo saldo Fᵣ comprende già il valore delle azioni aggiuntive.',tex84`Q_r=\frac{Qd}{P_r},\quad F_r=(Q+Q_r)P_1-c_1`]
 ],
 limite:'Se il dividendo esce dal conto al sesto mese, il saldo finale da solo perde traccia di quel pagamento. Per misurare il rendimento dell’investitore puoi cercare il tasso interno di rendimento (internal rate of return, IRR) che rende uguali, alla data iniziale, il valore degli incassi datati e l’esborso. Anche a parità di rendimento annualizzato, rischi e periodi di mercato possono differire.',
 esperimento:'Porta il prezzo di vendita di A a 24,50 € e spiega il risultato. Poi ripristina i dati e accorcia A da 30 a 18 mesi. Quale classifica cambia se tutti gli importi restano fermi?',
 esempio:{q:80,p0:25,p1:27.5,d:.75,c0:8,c1:12,m:30,ib:2000,fb:2140,mb:15},
 leve:[['p1','Vendita di A per azione',22,30,.25,'€'],['d','Dividendo di A per azione',0,2,.25,'€'],['m','Durata di A',12,48,6,'mesi']],
 prove:[
  {q:50,p0:30,p1:29.5,d:2,c0:5,c1:5,m:24,ib:1500,fb:1530,mb:12},
  {q:120,p0:16.6,p1:18.4,d:.7,c0:8,c1:12,m:36,ib:2000,fb:2200,mb:24},
  {q:40,p0:10,p1:10.1,d:.2,c0:7,c1:5,m:18,ib:1600,fb:1584,mb:12}],
 dibattiti:[
  ['A perde 25 € sulla vendita delle azioni. I 100 € di dividendi coprono il ribasso e 10 € di commissioni. In due anni A cresce abbastanza da superare di poco il ritmo annuo di B.',
   'Al sesto mese reinvesti l’intero dividendo di A a 25 € per azione. Nessuna spesa aggiuntiva. Come cambia il saldo finale di A?',
   'Compri 4 azioni e ne vendi 54 a 29,50 €. Dopo 5 € di commissione restano 1588 €. Le azioni aggiuntive valgono 118 € e sostituiscono i 100 € in contanti. Il saldo sale di 18 €. Se il prezzo finale fosse sceso sotto 25 €, reinvestire avrebbe ridotto il saldo.'],
  ['A cresce del 14% in tre anni e B del 10% in due. B cresce più in fretta su base annua. I due esborsi sono identici e il confronto dei saldi richiede una data comune.',
   'Se B resta in contanti senza interessi durante il terzo anno, chi arriva con più denaro? Quanto dovrebbe rendere B nel terzo anno per pareggiare?',
   'Al mese 36 A ha 2280 € e B ancora 2200 €. B deve guadagnare 80 € netti sui 2200 € disponibili al mese 24. Occorre circa il 3,64% in quell’anno. Il ritmo dei primi due anni non garantisce di poterlo ottenere.'],
  ['In A il rialzo di 0,10 € su ciascuna delle 40 azioni vale 4 €. Il dividendo aggiunge altri 8 €. Le due commissioni assorbono esattamente i 12 €. A conserva il capitale e supera B, che perde l’1%.',
   'Un collega legge 407 € versati e 407 € ritirati. Sottrae ancora 12 € per le commissioni. Come verifichi il suo conteggio?',
   'L’acquisto costa 400 € più 7 €. Alla fine entrano 404 € di vendita e 8 € di dividendi, da cui escono 5 €. Ciascun costo compare già una volta nei movimenti. La perdita di 12 € nascerebbe dal ripetere gli addebiti.']
 ]
};

// Sei mesi simulati. Nei calcoli i rendimenti sono in punti percentuali.
function stima85({nome,x,y,rf,premio}){
 const mesi=['Gennaio','Febbraio','Marzo','Aprile','Maggio','Giugno'];
 const n=x.length,t=2.776,media=z=>z.reduce(rid84,0)/n;
 const mx=media(x),my=media(y),dx=x.map(v=>v-mx),dy=y.map(v=>v-my);
 const xx=dx.reduce((s,d)=>s+d*d,0),xy=dx.reduce((s,d,i)=>s+d*dy[i],0);
 const b=xy/xx,a=my-b*mx,capm=rf+b*premio;
 const residui=y.map((v,i)=>v-(a+b*x[i]));
 // Per le serie e le leve scelte Q è esatto entro quattro decimali. Si elimina il rumore binario sui mezzi centesimi.
 const q=Number(residui.reduce((s,r)=>s+r*r,0).toFixed(12)),s=Math.sqrt(q/(n-2));
 const se=s*Math.sqrt(1/n+mx*mx/xx),inf=a-t*se,sup=a+t*se;
 const pp='punti %',arg=v=>Math.abs(v)<1e-10?'0':par84(v);
 const quadrati=z=>z.map(v=>arg(v)+'^2').join('+');
 const mediaTex=(k,z)=>tex84`\bar{${k}}=\frac{${z.map(arg).join('+')}}{${n}}=${t84(media(z))}`;
 const residuoTex=i=>tex84`e_{${i+1}}=${t84(y[i])}-(${t84(a)}+${arg(b)}\cdot${arg(x[i])})=${t84(residui[i])}`;
 const seTex=tex84`\sqrt{\frac{${t84(q)}}{${n}-2}\left(\frac{1}{${n}}+\frac{${arg(mx)}^2}{${t84(xx)}}\right)}`;
 const replica=[
  ['Media mensile del mercato in eccesso',mediaTex('x',x)],
  ['Media mensile del portafoglio in eccesso',mediaTex('y',y)],
  ['Scarti del mercato al quadrato',tex84`S_{xx}=${quadrati(dx)}=${t84(xx)}`],
  ['Prodotti degli scarti nello stesso mese',tex84`S_{xy}=${dx.map((d,i)=>arg(d)+'\\cdot '+arg(dy[i])).join('+')}=${t84(xy)}`],
  ...mesi.map((m,i)=>['Residuo di '+m.toLowerCase(),residuoTex(i)])];
 const entries=[
  e84('Beta stimato','senza unità',b,tex84`\hat{\beta}=\frac{${t84(xy)}}{${t84(xx)}}=${t84(b)}`,'Dividi la somma dei prodotti degli scarti per la somma dei quadrati degli scarti del mercato. Conserva il segno.'),
  e84('Alfa mensile stimato',pp,a,tex84`\hat{\alpha}=${t84(my)}-${arg(b)}\cdot${arg(mx)}=${t84(a)}`,'Parti dalla media del portafoglio. Sottrai il beta moltiplicato per la media del mercato.'),
  e84('Residuo di maggio',pp,residui[4],residuoTex(4),'Usa la quinta riga. Dal valore osservato togli il valore sulla retta, inclusa l’intercetta.'),
  e84('Somma dei quadrati dei residui','punti %²',q,tex84`Q=${quadrati(residui)}=${t84(q)}`,'Calcola i sei residui con gli stessi coefficienti. Elevali al quadrato uno per volta, poi somma.'),
  e84('Deviazione standard residua',pp,s,tex84`s=\sqrt{\frac{${t84(q)}}{${n}-2}}\approx${t84(s)}`,'Hai stimato due coefficienti. Dividi Q per i gradi di libertà residui prima della radice.'),
  e84('Errore standard di alfa',pp,se,tex84`SE(\hat{\alpha})=${seTex}\approx${t84(se)}`,'Conta anche quanto la media del mercato dista da zero. Sotto radice aggiungi a 1/n la media del mercato al quadrato divisa per Sxx.'),
  e84('Alfa al 95% · estremo inferiore',pp,inf,tex84`L=${t84(a)}-${t84(t)}\cdot${seTex}\approx${t84(inf)}`,'Sottrai dall’alfa stimato il prodotto del valore critico per l’errore standard di alfa.'),
  e84('Alfa al 95% · estremo superiore',pp,sup,tex84`U=${t84(a)}+${t84(t)}\cdot${seTex}\approx${t84(sup)}`,'Aggiungi alla stima lo stesso margine che hai sottratto per l’estremo inferiore.'),
  e84('Rendimento totale richiesto a luglio dal CAPM','%',capm,tex84`k=${t84(rf)}+${arg(b)}\cdot${t84(premio)}=${t84(capm)}\%`,'Moltiplica il premio atteso di luglio per il beta. Aggiungi il tasso privo di rischio dello stesso mese. Il premio è già un differenziale.')];
 const esito=inf<=0&&sup>=0
  ?'L’intervallo comprende zero. Al 5% i dati non bastano a respingere l’ipotesi di alfa nullo. Restano plausibili scarti medi di entrambi i segni.'
  :'L’intervallo è interamente '+(inf>0?'positivo':'negativo')+'. Con il test bilaterale al 5% si respinge l’ipotesi di alfa nullo sotto le ipotesi indicate.';
 const sensibilita=b<0?'A un punto in più di rendimento del mercato in eccesso corrisponde sulla retta un calo del portafoglio di '+n84(-b)+' punti. Questo può portare il rendimento richiesto sotto il tasso privo di rischio.':'A un punto in più di rendimento del mercato in eccesso corrisponde sulla retta un aumento di '+n84(b)+' punti per il portafoglio.';
 return {
  contesto:'Il comitato valuta il portafoglio simulato «'+nome+'». La tabella riporta sei mesi consecutivi nella stessa valuta, dividendi inclusi e prima delle commissioni. Entrambe le colonne mostrano già il rendimento in eccesso sul tasso privo di rischio del mese. Usa punti percentuali, quindi 2 indica due punti sopra quel tasso e −1 indica un punto sotto.',
  dati:[
   ['Da gennaio a giugno','Usa tutti i mesi con lo stesso peso e stima una retta con intercetta. L’indice rappresenta il mercato. Assumi coefficienti stabili e, dati i valori dell’indice, errori indipendenti e normali con media zero e varianza costante.'],
   ['Intervallo bilaterale per alfa','Per il 95% usa il valore critico t di Student '+n84(t)+' già arrotondato, con '+(n-2)+' gradi di libertà.'],
   ['Ipotesi per luglio','Tasso privo di rischio '+n84(rf)+'%. Premio di mercato atteso sopra quel tasso '+n84(premio)+' punti percentuali. Entrambi valgono per un mese. Per luglio mantieni il beta stimato.']],
  table:{h:['Mese','Mercato x · punti %','Portafoglio y · punti %'],rows:mesi.map((m,i)=>[m,n84(x[i]),n84(y[i])])},
  richiesta:'Stima beta e alfa ai minimi quadrati. Calcola i sei residui e riporta quello di maggio e la somma dei loro quadrati. Stima la dispersione residua, l’errore standard di alfa e i due estremi dell’intervallo. Calcola il rendimento totale richiesto dal CAPM a luglio. Motiva il giudizio sull’ipotesi di alfa nullo e indica un limite del confronto.',
  entries,replica,chart:[['Residui mensili',...residui]],labels:mesi,unit:pp,
  extra:nome==='Darsena'?'A febbraio il mercato è sulla sua media, quindi il suo scarto è zero. Modificare il portafoglio in quel mese sposta la media di y ma lascia invariato il beta. A maggio lo scarto del mercato è di tre punti. Se aumenti y di 0,60 punti a maggio, Sxy cresce di 1,80 e il beta di 0,09.':'',
  lettura:sensibilita+' '+esito+' Il giudizio riguarda l’intercetta. Un indice che trascura un rischio rilevante può far apparire come abilità del gestore la remunerazione di quel rischio. Il rendimento richiesto a luglio dipende anche dalle attese sul mercato e resta incerto.',
  controllo:'La retta passa per le medie. Con x pari a '+n84(mx)+' deve dare y pari a '+n84(my)+' punti. Verifica sui valori prima dell’arrotondamento che i residui sommino a zero e che anche la somma dei prodotti di ogni residuo per il suo x sia zero. Il punto medio dell’intervallo deve coincidere con l’alfa stimato.'};
}

laboratori84['I-010.4']={
 code:'Az2',titolo:'Quanto del risultato dipende dal mercato?',fn:stima85,
 frase:'In sei mesi un portafoglio guadagna in media più dell’indice. Il gestore vuole un premio. Potresti osservare lo stesso vantaggio anche se il gestore si limitasse ad amplificare i movimenti del mercato?',
 selezione:['Hai rendimenti mensili del portafoglio e dell’indice già depurati dal tasso privo di rischio, oltre alle attese per il mese successivo. Quali dati usi per stimare la sensibilità storica del portafoglio?',[
  ['Abbino i due rendimenti in eccesso dello stesso mese.','Per misurare come si muovono insieme servono le coppie osservate nello stesso periodo. Le attese entrano nel calcolo successivo.'],
  ['Ordino ogni colonna dal rendimento peggiore al migliore, poi abbino le righe.','Ordinare le colonne separatamente crea coppie di mesi diversi e può produrre una relazione positiva artificiale.'],
  ['Sostituisco i rendimenti mensili del mercato con il premio atteso per il mese successivo.','Ripetendo un solo valore elimini le variazioni di mercato necessarie per misurare la sensibilità.']]],
 intuizione:'Immagina un punto per ogni mese. In orizzontale leggi il mercato, in verticale il portafoglio. La pendenza della retta misura quanto il portafoglio tende a muoversi con il mercato. L’altezza della retta quando il mercato rende quanto il tasso privo di rischio misura il vantaggio o lo svantaggio medio dopo aver tenuto conto di questa sensibilità.',
 passi:[
  ['Abbina i rendimenti','Nel mese i sottrai lo stesso tasso privo di rischio (risk-free rate) f al rendimento del mercato M e a quello del portafoglio P. Ottieni i rendimenti in eccesso (excess returns) x e y, già pronti in tabella. La regressione lineare semplice (simple linear regression) separa l’intercetta α, l’effetto del mercato con pendenza β e l’errore non osservato ε.',tex84`x_i=M_i-f_i,\quad y_i=P_i-f_i,\quad y_i=\alpha+\beta x_i+\varepsilon_i`],
  ['Misura gli scarti','Su n mesi, la barra indica la media aritmetica e Σ indica la somma. Chiama d lo scarto del mercato dalla sua media e g quello del portafoglio dalla propria. Sxx misura la variazione del mercato e Sxy il movimento comune. Entrambi sono in punti percentuali al quadrato.',tex84`d_i=x_i-\bar{x},\quad g_i=y_i-\bar{y},\quad S_{xx}=\sum_i d_i^2,\quad S_{xy}=\sum_i d_i g_i`],
  ['Trova la retta','I minimi quadrati ordinari (ordinary least squares, OLS) scelgono la retta che rende minima la somma dei quadrati delle distanze verticali. Il cappello segnala una stima. La pendenza (slope) è il beta, un rapporto senza unità. Se Sxx è zero la pendenza è indeterminata. L’intercetta (intercept) è l’alfa di Jensen, in punti percentuali mensili.',tex84`\hat{\beta}=\frac{S_{xy}}{S_{xx}},\quad\hat{\alpha}=\bar{y}-\hat{\beta}\bar{x}`],
  ['Verifica ciascun mese','Indica con e il residuo (residual), la distanza con segno fra y osservato e il valore sulla retta. È positivo sopra la retta. Somma i quadrati in Q. Per stimare la deviazione standard degli errori s in punti percentuali, dividi Q per i gradi di libertà rimasti dopo la stima di due coefficienti e prendi la radice.',tex84`e_i=y_i-(\hat{\alpha}+\hat{\beta}x_i),\quad Q=\sum_i e_i^2,\quad s=\sqrt{\frac{Q}{n-2}}`],
  ['Quanto è precisa l’intercetta?','L’errore standard (standard error, SE) stima quanto oscillerebbe la stima di alfa ripetendo il campionamento con gli stessi x. A parità di n, s e Sxx, più la media di x è lontana da zero, più è incerta l’altezza della retta in zero.',tex84`SE(\hat{\alpha})=s\sqrt{\frac{1}{n}+\frac{\bar{x}^2}{S_{xx}}}`],
  ['Confronta alfa con zero','Per l’intervallo di confidenza (confidence interval) bilaterale al 95% usa il valore critico t fornito. Togli il margine per l’estremo inferiore L e aggiungilo per quello superiore U. Se zero è compreso fra gli estremi, il test bilaterale al 5% non respinge l’ipotesi di alfa nullo.',tex84`L=\hat{\alpha}-t\cdot SE(\hat{\alpha}),\quad U=\hat{\alpha}+t\cdot SE(\hat{\alpha})`],
  ['Passa al mese successivo','Il modello di valutazione delle attività finanziarie (Capital Asset Pricing Model, CAPM) remunera l’esposizione al rischio di mercato. Per stimare il rendimento totale richiesto k somma al tasso privo di rischio f il beta per il premio di mercato atteso p (market risk premium). Usa valori dello stesso mese. Il modello assume alfa nullo, quindi l’alfa storico resta fuori dal calcolo.',tex84`k=f+\hat{\beta}\,p`]],
 limite:'Con sei mesi basta un’osservazione estrema per spostare la retta. L’intervallo t presuppone una relazione lineare stabile ed errori che, dati i rendimenti del mercato, siano indipendenti, normali, di media zero e varianza costante. Sotto queste ipotesi circa 95 intervalli su 100 coprirebbero il vero alfa in campioni ripetuti. Il 95% riguarda la procedura. Per prevedere un singolo rendimento futuro bisogna considerare anche il nuovo errore mensile.',
 esperimento:'Porta febbraio da 1,8 a 2,1 punti. Guarda il beta e l’estremo inferiore dell’intervallo per alfa. Poi alza maggio da 4,8 a 5,4. Perché la pendenza reagisce in modo diverso? Confronta il mercato di ciascun mese con la sua media.',
 esempio:{nome:'Darsena',x:[-1,2,1,3,5,2],y:[-.7,1.8,1.4,2.9,4.8,2.1],rf:.2,premio:.4},
 leve:[['y.1','Portafoglio in eccesso · febbraio',.9,3.3,.3,'punti %'],['y.4','Portafoglio in eccesso · maggio',3.6,6,.6,'punti %']],
 prove:[
  {nome:'Fornace',x:[2,-2,3,1,4,-2],y:[2.3,-2.05,4.6,.8,5.25,-2.2],rf:.18,premio:.48},
  {nome:'Cortile',x:[1,4,-1,3,0,2],y:[.95,2.58,-.19,1.75,.14,1.52],rf:.16,premio:.6},
  {nome:'Frangiflutti',x:[-.5,3,1,-2,2,2.5],y:[-.13,-2.1,-.96,.58,-1.36,-1.43],rf:.2,premio:.6}],
 dibattiti:[
  ['Fornace supera il mercato di 0,45 punti in media al mese. Di questi, 0,25 derivano dalla maggiore esposizione al mercato e 0,20 dall’alfa stimato. L’intervallo per alfa include zero.',
   'Se avessi investito in una strategia con beta uno e lo stesso alfa, quale vantaggio medio avresti osservato sui medesimi sei mesi, con residui ancora a media zero?',
   'Il contributo della maggiore esposizione sparirebbe. Resterebbero 0,20 punti al mese. Nella stima iniziale il beta superava uno di 0,25 e il mercato rendeva in media un punto sopra il tasso privo di rischio. Il loro prodotto spiega gli altri 0,25 punti. L’incertezza del nuovo alfa dipenderebbe dalla dispersione dei nuovi residui.'],
  ['Cortile ha un beta di 0,55. In media rende meno del mercato ma supera la soglia associata alla propria esposizione. L’intervallo per l’alfa lordo va da circa 0,06 a 0,54 punti al mese.',
   'Una commissione riduce ogni rendimento mensile del portafoglio di 0,10 punti percentuali esatti. Dopo il costo puoi ancora escludere un alfa nullo al 5%?',
   'Tutti i punti scendono di 0,10. La pendenza e i residui restano invariati, quindi anche l’errore standard resta uguale. L’alfa scende a 0,20 e l’intervallo va da circa −0,04 a 0,44 punti. Ora comprende zero.'],
  ['Frangiflutti ha un beta di −0,50. Con premio di mercato positivo, il CAPM ammette un rendimento richiesto inferiore al tasso privo di rischio. A gennaio sia il portafoglio sia il mercato hanno reso meno di quel tasso.',
   'Immagina di tenere ogni mese un terzo del capitale nell’indice e due terzi in Frangiflutti. Se i beta restano stabili e i costi sono nulli, la combinazione è priva di rischio?',
   'Il beta stimato si azzera. Un terzo per il beta uno dell’indice compensa due terzi per −0,50. Rimangono però due terzi di ciascun residuo di Frangiflutti e due terzi del suo alfa stimato. Il rendimento può ancora variare. Inoltre un cambiamento del beta ridurrebbe l’efficacia della copertura.']]
};

// Le quotazioni e le commissioni dei casi simulati sono in euro al centesimo.
// Conserviamo i controvalori in centesimi interi fino alla presentazione.
function ordini85({s,q,p,r,z,n,b,f}){
 const cent=x=>Math.round(x*100);
 const [P,R,Z]=[p,r,z].map(cent);
 const A=n.reduce(rid84,0),U=q-A,V=n.reduce((v,a,i)=>v+a*cent(b[i]),0);
 const D=s*A*(R-P),E=s*(V-A*R),M=s*U*(Z-P),F=f.map(cent).reduce(rid84,0);
 const C=D+E+M+F,c=10000*C/(q*P),B=V/(100*A);
 const ore=['10.18','11.42','15.06'],acquisto=s===1;
 const prodotti=n.map((a,i)=>tex84`${a}\cdot ${t84(b[i])}`).join('+');
 const somma=valori=>valori.map(a=>par84(a/100)).join('+');
 const finale=(esatto,x)=>(esatto?'=':tex84`\approx `)+t84(x,2);
 const entries=[
  e84('Quantità eseguita','azioni',A,tex84`A=${n.join('+')}=${A}`,'Ogni riga riporta un nuovo scambio. Somma le tre quantità.',0),
  e84('Quantità rimasta','azioni',U,tex84`U=${q}-${A}=${U}`,'Sottrai il totale eseguito dalla quantità richiesta. Il risultato può essere zero.',0),
  e84('Prezzo medio ponderato','€/azione',B,tex84`B=\frac{${prodotti}}{${A}}${finale(V%A===0,B)}`,'Moltiplica ogni prezzo per la quantità della sua riga. Dividi il controvalore lordo per le sole azioni scambiate.'),
  e84('Costo del ritardo','€',D/100,tex84`D=${par84(s)}\cdot ${A}\cdot(${t84(r)}-${t84(p)})=${t84(D/100)}`,'Confronta arrivo e decisione sulle sole azioni scambiate. Per chi vende, un calo dei prezzi è sfavorevole.'),
  e84('Costo di esecuzione rispetto all’arrivo','€',E/100,tex84`E=${par84(s)}\cdot(${t84(V/100)}-${A}\cdot ${t84(r)})=${t84(E/100)}`,'Parti dal controvalore lordo esatto. Confrontalo con il valore delle stesse azioni all’arrivo e applica il segno del lato.'),
  e84('Costo della mancata esecuzione','€',M/100,tex84`M=${par84(s)}\cdot ${U}\cdot(${t84(z)}-${t84(p)})=${t84(M/100)}`,'Usa il residuo e l’intero intervallo dalla decisione alla chiusura. Un rialzo aiuta chi ha conservato azioni da vendere.'),
  e84('Commissioni complessive','€',F/100,tex84`F=${somma(f.map(cent))}=${t84(F/100)}`,'Ogni importo è già il costo in euro della relativa riga. Somma gli addebiti anche in vendita.'),
  e84('Costo totale','€',C/100,tex84`C=${somma([D,E,M,F])}=${t84(C/100)}`,'Somma i tre scostamenti con il loro segno e aggiungi le commissioni una sola volta.'),
  e84('Costo relativo','punti base',c,tex84`c=10000\cdot\frac{${t84(C/100)}}{${q}\cdot ${t84(p)}}${finale((1000000*C)%(q*P)===0,c)}`,'Dividi il costo per il valore di tutto l’ordine alla decisione e moltiplica per diecimila.')];
 const residuo=U===0?'L’ordine è completo. Il prezzo di chiusura non incide sullo scarto.':
  M===0?'Sul residuo il prezzo è tornato al livello della decisione.':
  (acquisto?(M>0?'Il fondo ha perso il rialzo sulle azioni che non ha comprato.':'Restando in contanti per la parte ineseguita, il fondo ha evitato una perdita.'):
   (M>0?'Le azioni rimaste in portafoglio hanno subìto il ribasso.':'Le azioni rimaste in portafoglio hanno beneficiato del rialzo.'));
 const euro=x=>n84(x/100,2)+' €';
 return {
  contesto:'Una seduta simulata. Alle 10.00 il fondo decide di '+(acquisto?'comprare ':'vendere ')+q+' azioni di Linarco'+(acquisto?'':' che possiede già')+'. L’ordine arriva sul mercato alle 10.15 e resta valido fino alle 17.30. A quell’ora si cancella l’eventuale residuo.',
  dati:[
   ['Riferimenti in euro per azione','Alla decisione il prezzo è '+n84(p)+' €, all’arrivo è '+n84(r)+' €. Entrambi sono a metà fra la migliore proposta di acquisto e la migliore proposta di vendita. La chiusura delle 17.30 è '+n84(z)+' €.'],
   ['Registro dell’ordine','Ogni riga documenta una singola esecuzione parziale. Il prezzo esclude la commissione fissa della riga. Nessun altro costo, interesse o dividendo.'],
   ['Confronto','Il portafoglio teorico esegue tutto alla decisione senza spese. Un costo positivo indica uno svantaggio rispetto a quel portafoglio. Un costo negativo indica un vantaggio.']],
  table:{h:['Ora','Azioni','€/azione','Commissione €'],rows:n.map((a,i)=>[ore[i],a,n84(b[i]),n84(f[i])])},
  richiesta:'Ricostruisci quantità e prezzo medio. Sulle azioni scambiate separa il ritardo dallo scostamento rispetto all’arrivo. Valuta il residuo dalla decisione alla chiusura. Includi le commissioni e calcola il costo in euro e in punti base sull’intero ordine alla decisione. Motiva il segno del totale e indica un limite del confronto. Mantieni il controvalore esatto nei calcoli.',
  entries,
  replica:[
   ['Controvalore lordo degli scambi in euro',tex84`V=${prodotti}=${t84(V/100)}`],
   ...n.map((a,i)=>['Costo di esecuzione alle '+ore[i]+' in euro',tex84`E_${i+1}=${par84(s)}\cdot ${a}\cdot(${t84(b[i])}-${t84(r)})=${t84(s*a*(cent(b[i])-R)/100)}`]),
   ['Scambi rispetto alla decisione, prima delle commissioni',tex84`D+E=${somma([D,E])}=${par84(s)}\cdot(${t84(V/100)}-${A}\cdot ${t84(p)})=${t84((D+E)/100)}`]],
  lettura:'Sulle '+A+' azioni scambiate il costo prima delle commissioni vale '+euro(E)+' rispetto all’arrivo e '+euro(D+E)+' rispetto alla decisione. '+(D===0?'Il prezzo è rimasto invariato fra decisione e arrivo.':'L’attesa ha comportato '+(D>0?'un costo':'un risparmio')+' di '+euro(Math.abs(D))+'.')+' '+residuo+' '+(C===0?'I due portafogli si equivalgono alla chiusura.':'Alla chiusura il fondo ha '+euro(Math.abs(C))+(C>0?' in meno':' in più')+' rispetto al portafoglio teorico.'),
  controllo:acquisto?'Valuta le azioni alla chiusura e sottrai l’esborso. Il risultato teorico è '+euro(q*(Z-P))+'. Quello effettivo, dopo le spese, è '+euro(A*Z-V-F)+'. Sottrai il secondo dal primo e ottieni '+euro(C)+'.':
   'La vendita teorica avrebbe lasciato '+euro(q*P)+' in cassa. Somma agli incassi netti di '+euro(V-F)+' le azioni rimaste, valutate '+euro(U*Z)+' alla chiusura. Sottrai il totale dai ricavi teorici e ottieni '+euro(C)+'.',
  labels:['Ritardo','Esecuzione','Residuo','Commissioni'],unit:'€',chart:[['Contributi al costo',D/100,E/100,M/100,F/100]]
 };
}

laboratori84['PM-007.7-B']={code:'Mi2',titolo:'Un ordine, tre esecuzioni',fn:ordini85,
 frase:'Decidi di vendere. Mentre l’ordine arriva sul mercato il prezzo scende. Poi vendi in tre riprese, in media sopra il prezzo all’arrivo. Alcune azioni ti restano in portafoglio. Potresti averci rimesso? Da quali prezzi dipende?',
 selezione:['Hai già il lato dell’ordine, la quantità richiesta, i tre scambi e le spese. Quali quotazioni cerchi per distinguere il ritardo dall’esecuzione e valutare il residuo?',[
  ['Decisione, arrivo e chiusura','L’arrivo divide l’attesa dagli scambi. Per il residuo servono il punto di partenza e il prezzo alla fine del mandato.'],
  ['Decisione, primo scambio e chiusura','Può passare tempo fra l’arrivo e il primo scambio. Usando quel prezzo assegneresti al ritardo anche una parte dell’esecuzione.'],
  ['Apertura, arrivo e ultimo scambio','Il fondo può decidere dopo l’apertura. Anche dopo l’ultimo scambio il prezzo può muoversi mentre il residuo resta da eseguire.']]],
 intuizione:'Immagina due portafogli identici al mattino. Uno completa subito l’ordine al prezzo della decisione senza spese. L’altro segue il registro reale. Il costo di implementazione (implementation shortfall) misura quanto manca al secondo per raggiungere il valore del primo alla chiusura. Un valore negativo indica un vantaggio.',
 passi:[
  ['Ricostruisci l’ordine','Q è la quantità richiesta in azioni. Ogni esecuzione parziale (partial fill) ha un numero i da 1 a 3, una quantità qᵢ e un prezzo bᵢ in euro per azione. Somma le azioni scambiate A e ricava il residuo U. Tutte le quantità sono positive o nulle anche in vendita.',tex84`A=\sum_{i=1}^{3}q_i,\quad U=Q-A`],
  ['Pesa i prezzi','Moltiplica quantità e prezzo di ogni riga. La somma V è il controvalore in euro, prima delle spese. Il prezzo medio ponderato B in euro per azione riguarda solo questi scambi. Serve almeno un’azione eseguita. Conserva V per evitare errori di arrotondamento.',tex84`V=\sum_{i=1}^{3}q_i b_i,\quad B=\frac{V}{A}`],
  ['Isola il ritardo','P è il prezzo alla decisione (decision price), R quello all’arrivo sul mercato (arrival price), entrambi in euro per azione. Usa s uguale a +1 per comprare e −1 per vendere. Un aumento penalizza chi compra e favorisce chi vende. Qui il costo del ritardo D in euro riguarda le sole azioni scambiate.',tex84`D=sA(R-P)`],
  ['Misura l’esecuzione','Confronta ogni scambio con R. Il suo contributo Eᵢ e la loro somma E sono in euro. Sommando D ed E ritrovi lo scarto degli scambi rispetto alla decisione. Cambiare il solo riferimento R sposta costo fra le due voci e lascia invariata la somma.',tex84`E_i=s q_i(b_i-R),\quad E=\sum_{i=1}^3 E_i=s(V-AR),\quad D+E=s(V-AP)`],
  ['Valuta il residuo','Z è la chiusura in euro per azione. Il costo opportunità (opportunity cost) M in euro copre tutto il percorso da P a Z per le azioni rimaste. Includerle anche nel ritardo conterebbe due volte il primo tratto. Un ribasso è vantaggioso se hai evitato un acquisto e dannoso se aspettavi di vendere.',tex84`M=sU(Z-P)`],
  ['Chiudi i conti','Ogni commissione fᵢ è un addebito in euro. Il totale F si aggiunge anche in vendita. Esprimi il costo C in euro e quello relativo c in punti base (basis points, bps) sul valore iniziale QP. Un punto base vale lo 0,01%. La misura riguarda un ordine nella seduta, senza annualizzazione.',tex84`F=\sum_{i=1}^{3}f_i,\quad C=D+E+M+F,\quad c=10000\frac{C}{QP}`]],
 limite:'Il prezzo di riferimento potrebbe valere solo per poche azioni. Per stabilire se l’ordine era eseguibile per intero a quel prezzo servirebbero le quantità disponibili. Inoltre lo scarto dall’arrivo mescola i movimenti del mercato e l’effetto dell’ordine stesso.',
 esperimento:'Alza il prezzo all’arrivo di 0,10 € e confronta ritardo, esecuzione e totale. Inverti poi il lato e cerca la voce che mantiene il segno. Porta il terzo scambio a 400 azioni e cambia la chiusura. Perché il totale resta fermo?',
 esempio:{s:1,q:1200,p:30,r:30.12,z:30.40,n:[300,500,200],b:[30.18,30.06,30.09],f:[2.50,4,2.50]},
 leve:[['r','Prezzo all’arrivo',29.8,30.24,.02,'€/azione'],['s','Lato (−1 vendi, 1 compri)',-1,1,2,''],['n.2','Terzo scambio',100,400,100,'azioni'],['z','Chiusura',29.4,30.6,.1,'€/azione']],
 prove:[
  {s:-1,q:1500,p:42,r:41.80,z:41.20,n:[400,500,200],b:[41.90,41.83,41.79],f:[3.50,4.25,2.25]},
  {s:1,q:1800,p:18.50,r:18.46,z:18.32,n:[300,600,300],b:[18.49,18.55,18.53],f:[2,4,2]},
  {s:-1,q:900,p:25,r:25.06,z:24.50,n:[200,400,300],b:[25.15,24.99,24.92],f:[2.40,3.60,3]}],
 dibattiti:[
  ['Vendendo in tre riprese il fondo ha incassato 53 € in più di quanto avrebbe ottenuto al prezzo all’arrivo. L’attesa era già costata 220 €. Altri 320 € dipendono dalle 400 azioni rimaste durante il calo.',
   'Una verifica corregge il prezzo all’arrivo da 41,80 a 41,90 €. A scambi identici, l’esecuzione resta favorevole rispetto all’arrivo? Cambia il costo totale?',
   'Con il nuovo riferimento il ricavo atteso sulle 1100 azioni sale di 110 €. Il costo di esecuzione passa da −53 a +57 € e il ritardo scende a 110 €. Il loro totale resta 167 €. Residuo e commissioni restano invariati. Il costo dell’ordine è sempre 497 €.'],
  ['Il risparmio di 48 € durante l’attesa copre solo una parte degli 84 € di costo successivi. La discesa ha evitato una perdita di 108 € sulle 600 azioni mai comprate. È questo beneficio a rendere negativo il totale.',
   'Se la chiusura fosse stata 18,45 €, ancora sotto la decisione, il portafoglio reale avrebbe conservato il vantaggio?',
   'Le azioni non comprate avrebbero evitato solo 30 € di perdita. Scambi e spese costano insieme 44 €, quindi il fondo finirebbe 14 € sotto il portafoglio teorico. Per giudicare il processo servirebbero anche i limiti concordati e la liquidità disponibile.'],
  ['Tutte le 900 azioni sono state vendute. Gli incassi lordi superano di 2 € quelli teorici, anche se il prezzo medio arrotondato sembra uguale al prezzo iniziale. Le spese di 9 € trasformano il vantaggio in un costo di 7 €.',
   'Un collega ricava il controvalore moltiplicando per 900 il prezzo medio arrotondato ai centesimi. Quale costo troverebbe? A quanto dovrebbero scendere le spese per il pareggio effettivo?',
   'Usando 25 € ricava 22500 € anziché 22502 € e indica un costo di 9 €. I ricavi esatti coprono fino a 2 € di spese. A quella soglia il portafoglio reale e quello teorico hanno lo stesso valore, qualunque sia la chiusura.']]
};

// Espone alla ricerca anche i titoli dei laboratori, senza modificare gli ID dei casi.
function ricercaLaboratori85(){
 for(const [id,l] of Object.entries(laboratori84)){
  const i=tutte84.indexOf(perId84.get(origine85(id)));
  if(i>=0)etichette84[i]+=' '+normalizza84(id+' '+l.titolo);
 }
}
if(typeof etichette84!=='undefined')ricercaLaboratori85();
