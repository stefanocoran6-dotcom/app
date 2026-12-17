const laboratori84={
 'I-006.3':{code:'Nu1',titolo:'Quando arriva una notizia',fn:cov84,frase:'Un appalto può andare a Nord, Centro o Sud, oppure saltare. Scopri che si farà. Velonda e Pedalta, due concorrenti, diventeranno per forza investimenti che si compensano?',
 intuizione:'La notizia elimina uno scenario e modifica il peso di tutti gli altri. Immagina cento biglietti. Scarta quelli che descrivono un esito impossibile e dividi i biglietti di ogni colore per quelli rimasti. Questa è la probabilità condizionata (conditional probability).',
 passi:[
 ['Pesare ciò che resta','Indica con A la notizia e con p le probabilità iniziali dei soli esiti rimasti. La somma S è la probabilità della notizia. Ogni peso w è la quota di quel totale. Se S vale zero questo calcolo non è definito.',tex84`S=\sum_{i\in A}p_i,\quad w_i=\frac{p_i}{S}`],
 ['Trovare il nuovo centro','X e Y rappresentano i due rendimenti annuali in punti percentuali, i identifica lo scenario. Per la media condizionata (conditional mean) ogni rendimento entra secondo il suo nuovo peso. Ripeti per l’altro titolo.',tex84`\mu_X=\frac{\sum_i p_i X_i}{S},\quad\mu_Y=\frac{\sum_i p_i Y_i}{S}`],
 ['Misurare la dispersione','Uno scarto negativo non deve annullarne uno positivo. La varianza condizionata (conditional variance) pesa i quadrati. Usa i valori e la media del titolo Z, che può essere X o Y. Sono punti percentuali al quadrato.',tex84`V_Z=\frac{\sum_i p_i(Z_i-\mu_Z)^2}{S}`],
 ['Capire se si muovono insieme','Per la covarianza condizionata (conditional covariance) moltiplica gli scarti dei due titoli nello stesso scenario. Segni uguali aumentano la somma, segni opposti la diminuiscono. Anche qui le unità sono al quadrato.',tex84`C_{XY}=\frac{\sum_i p_i(X_i-\mu_X)(Y_i-\mu_Y)}{S}`]],
 limite:'Sono scenari esaustivi con probabilità note. Se una fonte è fallibile devi pesare anche la probabilità di ricevere quella notizia in ciascuno scenario. Non basta scartare la riga.',
 esperimento:'Modifica l’esito di Pedalta al Sud. Trova un caso con covarianza negativa e uno con covarianza positiva senza toccare Velonda.',
 esempio:{p:[10,20,10],x:[-2,2,6],y:[8,4,0]},leve:[['y.2','Pedalta al Sud',-6,16,1,'%']],
 prove:[{p:[20,10,10],x:[2,6,10],y:[7,3,-1]},{p:[15,15,30],x:[-4,0,8],y:[-2,6,10]},{p:[5,10,5],x:[-4,2,8],y:[6,-2,6]}]},
 'II-041.3':{code:'Mi2',titolo:'Tre misure del rischio',fn:rischio84,frase:'Un fondo comunica un valore a rischio giornaliero di 180 €. Un collega dice che domani nessuno può perdere più di quella somma. Ti fideresti?',
 intuizione:'Il valore a rischio (Value at Risk, VaR) al 95% è la più bassa soglia che include almeno il 95% della distribuzione delle perdite. Il portafoglio rimane lo stesso. Nei tre metodi cambia il modo di costruire le giornate possibili.',
 passi:[
 ['Storico · ripeti il passato','Ordina n perdite percentuali dalla più piccola alla più grande. Usiamo il rango superiore senza interpolazione. Per la confidenza c arrotondiamo il rango k sempre verso l’alto. E è l’esposizione in euro, L la perdita in punti percentuali.',tex84`k=\lceil cn\rceil,\quad V_H=E\frac{L_{(k)}}{100}`],
 ['Parametrico · ipotizza una forma','Supponi una perdita percentuale normale. Per passare dalla normale standard alla perdita moltiplica il quantile z per la deviazione standard giornaliera σ e aggiungi la media delle perdite μ. Entrambe sono in punti percentuali. Al 95% usiamo z arrotondato a sei decimali.',tex84`V_N=E\frac{\mu+1{,}644854\,\sigma}{100}`],
 ['Monte Carlo · crea giornate','Definisci classi di perdita con probabilità date. Estrai un numero uniforme fra zero e uno. Se la prima classe pesa il 45%, i numeri sotto 0,45 la selezionano. Continua per soglie cumulate. Applica la perdita alla posizione, ripeti N volte e usa i conteggi simulati. Il seme permette di ripetere l’esperimento.',tex84`r=\lceil cN\rceil,\quad V_S=E\frac{L^{sim}_{(r)}}{100}`]],
 limite:'Lo storico può escludere crisi mai osservate e venti giorni sono pochi. La normale può trascurare eventi estremi. Il modello discreto rende il meccanismo visibile e potrebbe essere risolto anche esattamente. Più estrazioni riducono la variabilità delle frequenze. Se però la probabilità cumulata è proprio sul confine del quantile, anche una differenza minima può cambiare la soglia stimata.',
 esperimento:'Aumenta la perdita del giorno peggiore e osserva lo storico. Cambia la probabilità dello shock vicino al 5%. Poi cambia il seme. Quale soglia salta e perché?',
 esempio:{e:10000,sigma:1,media:0,p:4,seed:27,n:1000,coda:4},leve:[['coda','Perdita storica estrema',2,12,.5,'%'],['p','Probabilità dello shock',1,12,1,'%'],['n','Simulazioni',200,5000,200,''],['seed','Seme',1,100,1,'']],
 prove:[{e:20000,sigma:1.2,media:.05,p:9,seed:41,n:200,coda:6},{e:15000,sigma:1.5,media:-.1,p:2,seed:25,n:400,coda:7},{e:25000,sigma:.8,media:.1,p:5,seed:70,n:1000,coda:9}]},
 'PM-007.7':{code:'Mi2',titolo:'Il prezzo di un ordine',fn:esegui84,frase:'La commissione è quasi nulla ma solo metà dell’ordine è stata eseguita prima di un rialzo. Quanto può costare quello che non hai comprato?',
 intuizione:'Il costo di implementazione (implementation shortfall) misura quanto manca rispetto al portafoglio teorico acquistato subito. Confronta la stessa decisione iniziale alla stessa ora finale.',
 passi:[
 ['Ciò che hai acquistato','Q è la quantità desiderata. A sono le azioni acquistate. P è il prezzo alla decisione e B il prezzo medio pagato, in euro per azione. Ogni azione pagata più di P fa salire il costo.',tex84`C_E=A(B-P)`],
 ['Ciò che hai perso o evitato','Z è la quotazione finale. Le azioni escluse hanno mancato il guadagno o evitato la perdita dal prezzo di riferimento. Il segno è quello di un ordine di acquisto.',tex84`C_M=(Q-A)(Z-P)`],
 ['Il confronto complessivo','Somma la commissione f in euro. Dividi per il valore dell’intera decisione iniziale e moltiplica per diecimila per avere punti base. Un punto base è un centesimo di punto percentuale.',tex84`C=A(B-P)+(Q-A)(Z-P)+f,\quad c=10000\frac{C}{QP}`]],
 limite:'Per una vendita cambia il segno delle differenze di prezzo, mentre una commissione versata resta un costo. Il modello aggrega ritardo e impatto del mercato. Per distinguerli serve anche il prezzo all’arrivo dell’ordine.',
 esperimento:'Abbassa il prezzo di chiusura fino a far diventare vantaggiosa una mancata esecuzione. Cambia poi la quantità eseguita.',
 esempio:{q:1000,a:600,p:50,b:50.1,z:51,f:15},leve:[['z','Chiusura',48,53,.1,'€'],['a','Eseguito',100,1000,100,'azioni']],
 prove:[{q:2000,a:1500,p:40,b:40.2,z:39,f:70},{q:800,a:500,p:25,b:24.9,z:26,f:15},{q:1200,a:1200,p:10,b:10.1,z:9,f:12}]},
 'MP-007.4':{code:'Al1',titolo:'Finanziare il ponte',fn:ponte84,frase:'Il ponte genera valore nel tempo ma i creditori chiedono un margine di sicurezza ogni anno. Un valore attuale netto positivo basta per firmare?',
 intuizione:'I finanziatori guardano due aspetti. La copertura del servizio del debito (debt service coverage ratio, DSCR) considera il denaro disponibile a ciascuna scadenza. La valutazione economica considera tutti i flussi attualizzati. Il valore attuale netto (net present value, VAN) misura quanto rimane oggi dopo aver recuperato l’investimento e remunerato il capitale al tasso richiesto.',
 passi:[
 ['Cassa disponibile','Con entrate annue R e uscite operative complessive C costanti in milioni, la differenza F è la cassa disponibile per il debito. Dividila per il pagamento annuo D, capitale più interessi. Ottieni un multiplo.',tex84`F=R-C,\quad DSCR=\frac{R-C}{D}`],
 ['Dalla soglia al fatturato','Imponi che la cassa copra almeno m volte la rata. Moltiplica per D positivo e aggiungi i costi C. Il risultato è il ricavo annuo minimo del contratto.',tex84`\frac{R-C}{D}\ge m\quad\Rightarrow\quad R_*=C+mD`],
 ['Valore economico','Sottrai il costo iniziale I e sconta i due incassi netti annuali al tasso di progetto k. Il costo dei finanziatori è già riflesso nel tasso. Qui gli stessi flussi prefinanziamento sono disponibili per il servizio del debito.',tex84`VAN=-I+\frac{R-C}{1+k}+\frac{R-C}{(1+k)^2}`]],
 limite:'In una concessione vera vanno ricostruiti costruzione, tempi, garanzie, riserve e costi di fine vita. I contratti possono definire diversamente la cassa disponibile. Verifica gli impegni prima di distribuire denaro ai soci.',
 esperimento:'Porta i ricavi sotto la soglia bancaria e cerca un VAN ancora positivo. Poi aumenta il tasso. Quale dei due indicatori cambia?',
 esempio:{i:100,ric:90,c:30,serv:50,k:10,vincolo:1.25},leve:[['ric','Ricavi annui',65,110,1,'milioni €'],['k','Costo del capitale',2,20,1,'%']],
 prove:[{i:120,ric:92,c:24,serv:56,k:8,vincolo:1.25},{i:140,ric:97,c:27,serv:48,k:12,vincolo:1.3},{i:95,ric:83,c:21,serv:49,k:10,vincolo:1.2}]},
 'PW-006.3':{code:'Sa1',titolo:'Famiglia e impresa',fn:famiglia84,frase:'La famiglia Riva lavora nella propria impresa e compra azioni dei concorrenti. Possedere titoli diversi mette al riparo da una crisi del settore?',
 intuizione:'La capacità di guadagnare in futuro è capitale umano (human capital). Se il reddito dipende dallo stesso ciclo delle azioni di famiglia, un unico shock riduce contemporaneamente lo stipendio e il valore del conto.',
 passi:[
 ['Patrimonio spendibile','L è il patrimonio liquido iniziale, S la parte stabile, h la perdita frazionaria sul resto. Scompare solo una frazione della componente esposta. Usiamo migliaia di euro.',tex84`L'=S+(L-S)(1-h)`],
 ['Reddito dopo lo shock','R è il reddito netto prima dello shock e b la quota persa. Qui consideriamo solo il prossimo anno. Non capitalizziamo tutti i redditi futuri per finanziare spese di oggi.',tex84`Y'=R(1-b)`],
 ['Spazio di manovra','Per ricavare il margine M sottrai le spese annue Q e la riserva finale F. Un valore negativo indica una carenza rispetto all’obiettivo.',tex84`M=S+(L-S)(1-h)+R(1-b)-Q-F`]],
 limite:'La partecipazione non vendibile può avere un valore economico alto e nessuna disponibilità immediata. Un piano completo considera imposte, assicurazioni, diversificazione, successione e l’ordine temporale degli esborsi.',
 esperimento:'Cerca la quota stabile che azzera il deficit dei Riva. Poi aumenta la perdita di reddito. Anche risparmi stabili potrebbero non bastare.',
 esempio:{l:100,r:70,s:20,h:40,b:50,q:80,f:30},leve:[['s','Quota stabile',0,100,2.5,'mila €'],['b','Calo di reddito',0,100,5,'%'],['h','Calo delle azioni',0,80,5,'%']],
 prove:[{l:130,r:80,s:30,h:45,b:35,q:110,f:40},{l:110,r:90,s:70,h:30,b:20,q:105,f:45},{l:120,r:75,s:60,h:50,b:40,q:100,f:35}]}
};
function sposta84(d,key,n){
 const [k,i]=key.split('.');
 if(i===undefined)return {...d,[k]:n};
 const a=d[k].slice();a[i]=n;return {...d,[k]:a};
}
function voto84(v,e){
 const a=leggi84(v);
 if(a===null)return false;
 const k=10**e.dec;
 return Math.abs(a-Math.sign(e.y)*Math.round(Math.abs(e.y)*k+1e-8)/k)<1e-7||Math.abs(e.y-a)<(e.dec===0?1e-7:0.5/k-1e-10);
}

