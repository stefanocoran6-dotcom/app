// Una riga per identità matematica. Gli esempi sono indipendenti dai quiz.
// I riferimenti sono le schede stesse, così i ripassi condividono la notazione.
const tex82=String.raw;
const modelliTeoria82=new Map(), regoleTex82=new Map(), esempiPerFormula82=new Map();
for(const [schede,regola,esempio,legenda] of [
  [[ideeBase82["1-1"]], tex82`Q=\frac{B}{p}`, tex82`Q=\frac{12}{2}=6\\Q=\frac{12}{3}=4`, "Q è la quantità, B il denaro disponibile e p il prezzo di un pezzo."],
  [[ideeBase82["1-2"]], tex82`I=C\times i\times n`, tex82`I=200\times 0{,}04\times 2=16\,\text{€}`, "I indica gli interessi e n il numero di anni."],
  [[ideeBase82["1-3"]], tex82`M=C\times (1+i)^n`, tex82`M=100\times (1+0{,}10)^2=121\,\text{€}`, ""],
  [[ideeBase82["1-4"]], tex82`V=\frac{S}{(1+i)^n}`, tex82`V=\frac{121}{(1+0{,}10)^2}=100\,\text{€}`, "V è il valore in euro di oggi di una somma futura S. i è l’inflazione annua costante e n conta gli anni."],
  [[ideeBase82["1-5"]], tex82`r=\frac{1+i}{1+\pi}-1\\r\approx i-\pi`, tex82`r=\frac{1+0{,}04}{1+0{,}03}-1\approx0{,}97\%\\r\approx4\%-3\%=1\%`, "r indica il rendimento reale, i quello nominale e π l’inflazione. La seconda formula è una stima."],
  [[ideeBase82["7-1"]], tex82`S=p\times n`, tex82`S=8\times 15=120\,\text{€}`, "La spesa totale S dipende dal prezzo p e dal numero di acquisti n."],
  [[ideeBase82["7-2"]], tex82`Q=N\times \frac{p}{100}`, tex82`Q=1.200\times \frac{15}{100}=180\,\text{€}`, "Q è la quota in euro, N il reddito netto. Inserisci in p il numero davanti al segno %."],
  [[ideeBase82["7-3"]], tex82`F=S\times m`, tex82`F=800\times 2=1.600\,\text{€}`, "F è la riserva, S la spesa essenziale mensile e m i mesi da coprire."],
  [[ideeBase82["7-4"]], tex82`Q=\frac{T-S}{m}`, tex82`Q=\frac{900-300}{6}=100\,\text{€}`, "Dal traguardo T sottrai i risparmi S. Dividi per i mesi m per trovare la quota mensile Q."],
  [[ideeBase82["12-1"]], tex82`N_m=\frac{N}{m}`, tex82`N_m=\frac{19.500}{13}=1.500\,\text{€}`, "N è il netto annuo, m il numero di mensilità e Nₘ il netto medio per mensilità."],
  [[ideeBase82["12-2"]], tex82`C=L+O+T`, tex82`C=24.000+7.000+1.700=32.700\,\text{€}`, "Al lordo L aggiungi gli oneri aziendali O e la quota T di TFR per stimare il costo C."],
  [[ideeBase82["12-3"]], tex82`I=\sum_j B_j\times a_j`, tex82`I=100\times 0{,}10+50\times 0{,}20=20\,\text{€}`, "Il simbolo Σ dice di sommare le imposte. Per ogni fascia j moltiplica la parte di reddito B per la sua aliquota a."],
  [[ideeBase82["12-4"]], tex82`R=D\times a`, tex82`R=100\times 0{,}30=30\,\text{€}`, "R è il risparmio, D la deduzione e a l’aliquota. Vale se la deduzione resta nella stessa fascia."],
  [[ideeBase82["12-5"]], tex82`Q=\frac{L}{13{,}5}`, tex82`Q=\frac{27.000}{13{,}5}=2.000\,\text{€}`, "Q è la quota base annua di TFR, L la retribuzione utile per il calcolo."],
  [[ideeBase82["11-1"]], tex82`C=12\times c+n\times p`, tex82`C=12\times 3+8\times 1=44\,\text{€}`, "C è il costo annuo. c è il canone mensile, n il numero di operazioni e p il costo di ciascuna."],
  [[ideeBase82["11-4"]], tex82`G=\min(S,L)`, tex82`G=\min(8.000+7.000,\,100.000)=15.000\,\text{€}`, "Per la garanzia ordinaria G prendi il minore tra saldo ammissibile complessivo S e limite L."],
  [[ideeBase82["4-1"]], tex82`Q=R-D\times i`, tex82`Q=300-1.000\times 0{,}05=250\,\text{€}`, "La quota capitale Q è la rata R meno gli interessi. Questi dipendono dal debito iniziale del periodo D e dal tasso i."],
  [[ideeBase82["4-2"]], tex82`C=P-S`, tex82`C=(1.040+30)-1.000=70\,\text{€}`, "Per trovare il costo C sottrai la somma ricevuta S dal totale dei pagamenti P."],
  [[ideeBase82["4-3"]], tex82`I=D\times \frac{i}{12}`, tex82`I=60.000\times \frac{0{,}03}{12}=150\,\text{€}`, "I sono gli interessi del mese, D il debito residuo. Qui il tasso nominale annuo i si divide per 12."],
  [[ideeBase82["4-4"]], tex82`Q=R-D\times i`, tex82`Q=60-500\times 0{,}12=0\,\text{€}`, "La quota rimborsata Q è ciò che resta del pagamento R dopo gli interessi sul debito D al tasso i."],
  [[ideeBase82["4-5"]], tex82`T=A+n\times (R+c)`, tex82`T=5+6\times (20+1)=131\,\text{€}`, "T è il totale e A la spesa di apertura. Le n rate comprendono ciascuna l’importo R e la commissione c."],
  [[ideeBase82["4-6"]], tex82`U=\sum_j R_j`, tex82`U=\frac{90}{3}+25=55\,\text{€}`, "Σ significa somma. Per l’uscita U conta ogni rata R che scade nel mese, una volta sola."],
  [[ideeBase82["4-7"]], tex82`Q=\frac{N}{5}`, tex82`Q=\frac{1.250}{5}=250\,\text{€}`, "N è il netto mensile di riferimento e Q la sua quinta parte."],
  [[ideeBase82["13-1"]], tex82`A=12\times c`, tex82`A=12\times 600=7.200\,\text{€}`, "A è l’affitto annuo, c il canone mensile costante."],
  [[ideeBase82["13-2"]], tex82`R=\frac{N}{3}-A`, tex82`R=\frac{2.400}{3}-150=650\,\text{€}`, "In questa stima indicativa N è il netto mensile, A le altre rate mensili e R il margine per la nuova rata."],
  [[ideeBase82["13-3"]], tex82`A=P-V\times q`, tex82`A=150.000-140.000\times 0{,}75=45.000\,\text{€}`, "A è l’anticipo, P il prezzo di acquisto, V il valore di perizia e q la parte finanziata di quel valore."],
  [[ideeBase82["13-4"]], tex82`L=P-M+S`, tex82`L=100.000-80.000+6.000=26.000\,\text{€}`, "L è la liquidità necessaria. Al prezzo P togli il mutuo M e aggiungi le spese S."],
  [[ideeBase82["13-5"]], tex82`T=R\times n`, tex82`T=500\times 60=30.000\,\text{€}\\T=400\times 80=32.000\,\text{€}`, "T è il totale da versare, R la rata costante e n il numero di pagamenti rimasti."],
  [[ideeBase82["8-1"]], tex82`P=\frac{n\times d}{N}`, tex82`P=\frac{4\times 1.500}{200}=30\,\text{€}`, "P è il premio puro per assicurato. n è il numero atteso di danni, d il danno medio, N gli assicurati."],
  [[ideeBase82["8-2"]], tex82`R=\min(M,\max(0,D-F))`, tex82`R=\min(600,\max(0,\,900-200))=600\,\text{€}`, "Dal danno D togli la franchigia F. Il rimborso R ha un minimo di zero e un tetto pari al massimale M."],
  [[ideeBase82["8-3"]], tex82`L=p\times D`, tex82`L=0{,}01\times 10.000=100\,\text{€}`, "L è la perdita media, p la probabilità di subire il danno D. Nell’altro caso la perdita è zero."],
  [[ideeBase82["8-4"]], tex82`P=C\times i`, tex82`P=10.000\times 0{,}03=300\,\text{€}`, "P è il pagamento promesso per periodo, C la somma raccolta e i il tasso per quel periodo."],
  [[ideeBase82["9-1"]], tex82`M=\sum_{t=1}^{n}V_t(1+i)^{n-t}`, tex82`M=50(1+0{,}04)^1+50(1+0{,}04)^0=102\,\text{€}`, "M è il saldo dopo n anni. Σ somma i versamenti V fatti a fine anno t, ciascuno al tasso i per gli anni che restano."],
  [[ideeBase82["9-2"]], tex82`\bar P=\frac{S}{Q}`, tex82`\bar P=\frac{60+60}{60/6+60/3}=4\,\text{€}`, "La barra su P indica il prezzo medio pagato. S è la spesa totale e Q il numero complessivo di quote."],
  [[ideeBase82["9-3"]], tex82`n\approx\frac{72}{p}`, tex82`n\approx\frac{72}{8}=9\ \text{anni}`, "n stima gli anni per raddoppiare. In p inserisci il tasso percentuale annuo, per esempio 8 per l’8%."],
  [[ideeBase82["9-4"]], tex82`w=\frac{V}{T}`, tex82`w=\frac{60}{60+60}=50\%`, "Il peso w è la quota del valore totale T rappresentata dalla parte V."],
  [[ideeBase82["10-1"]], tex82`E(X)=\sum_j p_j x_j`, tex82`E(X)=0{,}5\times 40+0{,}5\times (-20)=10\,\text{€}`, "Il valore atteso E(X) somma tutti i possibili risultati x, ciascuno moltiplicato per la sua probabilità p."],
  [[ideeBase82["10-2"]], tex82`r=\frac{P_f-P_0}{P_0}`, tex82`r=\frac{15-20}{20}=-25\%`, "r è il rendimento del prezzo. Confronta il prezzo finale con quello d’acquisto P₀."],
  [[ideeBase82["10-3"]], tex82`M=C(1+r_1)(1+r_2)`, tex82`M=100(1-0{,}20)(1+0{,}25)=100\,\text{€}`, "C è il capitale iniziale, M il saldo finale. I due rendimenti si applicano in successione, ciascuno al saldo aggiornato."],
  [[ideeBase82["10-4"]], tex82`C=c\times n`, tex82`C=3\times 20=60\,\text{€}`, "C è il costo totale, c quello di ogni ordine e n il numero di ordini."],
  [[ideeBase82["14-2"]], tex82`P=M\times k`, tex82`P=260.000\times 0{,}05=13.000\,\text{€}`, "P è la pensione annua lorda, M il montante contributivo e k il coefficiente di trasformazione."],
  [[ideeBase82["14-3"]], tex82`G=S_f-S_0-V`, tex82`G=1.260-1.000-200=60\,\text{€}`, "G è il risultato in euro. Al saldo finale togli il saldo iniziale e i nuovi versamenti V. Qui non ci sono prelievi."],
  [[ideeBase82["14-4"]], tex82`r=1{,}5\%+0{,}75\times \pi`, tex82`r=1{,}5\%+0{,}75\times 2\%=3\%`, "r è la rivalutazione ordinaria lorda annua e π l’inflazione di riferimento."],
  [[ideeBase82["15-1"]], tex82`u=\frac{D}{O+D}`, tex82`u=\frac{8}{72+8}=10\%`, "Il tasso u confronta i disoccupati D con la forza lavoro, formata da occupati O e disoccupati."],
  [[ideeBase82["15-2"]], tex82`d=\frac{S-E}{\mathrm{\mathrm{PIL}}}`, tex82`d=\frac{105-100}{250}=2\%`, "d indica il deficit rispetto al PIL. S sono le spese ed E le entrate dello stesso periodo."],
  [[ideeBase82["15-3"]], tex82`s=(a-b)\times 100`, tex82`s=(3{,}8-2{,}5)\times 100=130\ \text{pb}`, "Per lo spread s in punti base (pb), inserisci in a e b i rendimenti in percentuale, per esempio 3,8 per il 3,8%."],
  [[ideeBase82["15-4"]], tex82`r=\frac{P_f-P_0}{P_0}`, tex82`r=\frac{2.060-2.000}{2.000}=3\%`, "r è la variazione relativa fra il livello iniziale P₀ e quello finale dell’indice."],
  [[ideeCasi82["spesa"]], tex82`P_{kg}=\frac{P}{g}\times 1.000`, tex82`P_{kg}=\frac{4}{250}\times 1.000=16\,\text{€}\\P_{kg}=\frac{4}{200}\times 1.000=20\,\text{€}`, "P è il prezzo della confezione e g il peso in grammi. In un chilo ci sono 1.000 grammi."],
  [[ideeCasi82["sconto"]], tex82`P_f=P_0(1-a)(1-b)`, tex82`P_f=80(1-0{,}25)(1-0{,}10)=54\,\text{€}`, "P₀ è il prezzo iniziale. Per trovare il prezzo finale applica gli sconti a e b, uno dopo l’altro."],
  [[ideeCasi82["scadenze"]], tex82`S_f=S_0+E-U`, tex82`S_f=90+100-70=120\,\text{€}`, "Parti dal saldo S₀. Aggiungi le entrate E e togli le uscite U già avvenute per trovare il saldo alla data scelta."],
  [[ideeCasi82["riserva"]], tex82`m=\frac{F-I}{S}`, tex82`m=\frac{2.000-400}{800}=2`, "m conta i mesi. Dal fondo F sottrai l’imprevisto I, poi confronta ciò che resta con la spesa mensile S."],
  [[ideeCasi82["abbonamento"]], tex82`m=\frac{A}{C}`, tex82`m=\frac{150}{25}=6`, "Al pareggio, il prezzo annuale A equivale a m pagamenti mensili da C euro."],
  [[ideeCasi82["stipendio"]], tex82`L=R\times m`, tex82`L=2.100\times 12=25.200\,\text{€}\\L=1.800\times 14=25.200\,\text{€}`, "L è il lordo annuo. R è il lordo di ciascuna delle m mensilità, qui tutte uguali."],
  [[ideeCasi82["prenotazione"]], tex82`D=S-B-P`, tex82`D=800-200-40=560\,\text{€}`, "Dal saldo iniziale S togli i blocchi attivi B e i pagamenti P per sapere quanto hai disponibile D."],
  [[ideeCasi82["rate"]], tex82`E=A+n(R+c)-P`, tex82`E=10+5(40+2)-200=20\,\text{€}`, "L’extra E è la differenza tra i due prezzi. A è l’apertura, n il numero di rate da R euro, c la commissione su ciascuna e P il prezzo subito."],
  [[ideeCasi82["casa"]], tex82`L=C+D+S`, tex82`L=500+1.000+0=1.500\,\text{€}`, "La liquidità L comprende canone C, deposito D e altre spese iniziali S. Qui non ci sono altre spese."],
  [[ideeCasi82["franchigia"]], tex82`R=\max(0,D-F)`, tex82`R=\max(0,\,80-100)=0\,\text{€}\\R=\max(0,\,450-100)=350\,\text{€}`, "R è il rimborso. Se dal danno D togli la franchigia F e ottieni un numero negativo, scegli zero."],
  [[ideeCasi82["quota"], ideeRipasso82["2-4"]], tex82`V=\frac{A-D}{N}`, tex82`V=\frac{17.000-2.000}{1.000}=15\,\text{€}`, "A sono le attività e D i debiti. Dividi la differenza tra le N quote per trovare il valore V di ciascuna."],
  [[ideeCasi82["commissioni"]], tex82`c=\frac{C}{V}`, tex82`c=\frac{3}{100}=3\%\\c=\frac{3}{300}=1\%`, "C è la commissione in euro e V il valore dell’ordine. Il rapporto c indica quanto pesa il costo."],
  [[ideeCasi82["ribilancia"]], tex82`V=T\times w`, tex82`V=500\times 0{,}40=200\,\text{€}`, "V è il valore desiderato, T il totale aggiornato e w il peso scelto."],
  [[ideeCasi82["ancora"], ideeRipasso82["3-3"]], tex82`r=\frac{T-P}{P}`, tex82`r=\frac{60-40}{40}=50\%`, "r indica il recupero richiesto. Confronta la distanza dal traguardo T con il prezzo attuale P."],
  [[ideeCasi82["pensione"]], tex82`D=S-E`, tex82`D=1.000\times 12-900\times 13=300\,\text{€}`, "Il divario D confronta le spese annue S con le entrate annue E."],
  [[ideeCasi82["fattura"], ideeRipasso82["5-3"]], tex82`\Delta C=I-P`, tex82`\Delta C=100-150=-50\,\text{€}`, "Δ indica una variazione. La cassa C aumenta con gli incassi I e diminuisce con i pagamenti P."],
  [[ideeCasi82["cambio"], ideeRipasso82["6-2"]], tex82`E=\frac{D}{c}`, tex82`E=\frac{60}{1{,}20}=50\,\text{€}`, "D è la cifra in dollari e c indica quanti dollari vale un euro. La divisione restituisce gli euro E."],
  [[ideeCasi82["titolo"]], tex82`r=\frac{b-a}{a}`, tex82`r=\frac{5\%-4\%}{4\%}=25\%`, "a è il tasso iniziale, b il nuovo tasso e r la variazione relativa."],
  [[ideeCasi82["sconto-tempo"]], tex82`C=\frac{M}{(1+i)^n}`, tex82`C=\frac{441}{(1+0{,}05)^2}=400\,\text{€}`, "C è il valore di oggi, M l’incasso futuro, i il tasso annuo costante e n gli anni di attesa."],
  [[ideeCasi82["effettivo"]], tex82`i_a=(1+i_s)^2-1`, tex82`i_a=(1+0{,}03)^2-1=6{,}09\%`, "Il tasso annuo effettivo si ricava da quello semestrale. L’esponente 2 conta i semestri. Togliendo 1 escludi il capitale di partenza."],
  [[ideeCasi82["rendita"]], tex82`M=V\frac{(1+i)^n-1}{i}`, tex82`M=80\frac{(1+0{,}05)^3-1}{0{,}05}=252{,}20\,\text{€}`, "Versi V a fine periodo per n periodi al tasso costante i. M è il saldo dopo l’ultimo versamento. Se il tasso è zero, sommi i versamenti."],
  [[ideeCasi82["perpetua"]], tex82`V=\frac{R}{i}`, tex82`V=\frac{80}{0{,}04}=2.000\,\text{€}`, "V è il valore attuale di un incasso annuo costante R, a partire da fra un anno, con tasso i positivo."],
  [[ideeCasi82["montagne"], ideeStudio82["Nu1-3"]], tex82`M=C(1+r_1)(1+r_2)`, tex82`M=200(1+0{,}20)(1-0{,}20)=192\,\text{€}`, "C è il capitale iniziale, M il saldo finale. Inserisci ciascun rendimento con il suo segno."],
  [[ideeCasi82["flussi"]], tex82`G=S_f-S_0-V+P`, tex82`G=415-300-100+0=15\,\text{€}`, "Dal saldo finale togli il saldo iniziale e i versamenti V. Riaggiungi i prelievi P per trovare il guadagno G."],
  [[ideeCasi82["mediana"], ideeStudio82["Nu1-4"]], tex82`k=\frac{n+1}{2}`, tex82`k=\frac{3+1}{2}=2`, "Con n dati in numero dispari, k indica la posizione centrale nella lista ordinata. La mediana è il valore in quella posizione."],
  [[ideeCasi82["dispersione"]], tex82`\sigma=\sqrt{\frac{\sum_j(x_j-\mu)^2}{N}}`, tex82`\sigma=\sqrt{\frac{(8-10)^2+(12-10)^2}{2}}=2\ \text{min}`, "Per N valori equiprobabili, somma con Σ i quadrati delle distanze dalla media μ. La radice riporta la deviazione standard σ all’unità di partenza."],
  [[ideeCasi82["correlazione"]], tex82`\rho=\frac{\operatorname{Cov}(A,B)}{\sigma_A\sigma_B}`, tex82`\rho=\frac{3}{3\times 4}=0{,}25`, "La covarianza misura il movimento comune. Le due deviazioni standard σ misurano la dispersione delle serie e devono essere positive."],
  [[ideeCasi82["coppia"], ideeRipasso82["3-2"]], tex82`r=w_A r_A+w_B r_B`, tex82`r=0{,}60\times 5\%+0{,}40\times (-5\%)=1\%`, "w indica il peso iniziale di ciascuna parte, r il rendimento. Il pedice identifica la parte A o B."],
  [[ideeCasi82["atteso"]], tex82`E(X)=\sum_j p_j x_j`, tex82`E(X)=0{,}25\times 20+0{,}75\times 0=5\,\text{€}`, "E(X) è il premio medio atteso. Σ somma i premi x moltiplicati per le rispettive probabilità p."],
  [[ideeCasi82["bayes"], ideeStudio82["Nu1-6"]], tex82`P(V\mid S)=\frac{N_V}{N_S}`, tex82`P(V\mid S)=\frac{7}{20}=35\%`, "Tra le segnalazioni S conta quelle vere V. Dividi il loro numero per il totale delle segnalazioni."],
  [[ideeCasi82["binomiale"], ideeStudio82["Nu1-7"]], tex82`p=\frac{F}{2^n}`, tex82`p=\frac{5}{2^5}=15{,}625\%`, "F conta le sequenze favorevoli. Con n prove indipendenti e due esiti equiprobabili, le sequenze possibili sono due elevato a n."],
  [[ideeCasi82["coda"]], tex82`z=\frac{x-\mu}{\sigma}`, tex82`z=\frac{13-10}{2}=1{,}5`, "x è il dato, μ la media e σ la deviazione standard. z conta quante deviazioni separano il dato dalla media."],
  [[ideeCasi82["campione"], ideeStudio82["Nu1-8"]], tex82`\mathrm{SE}=\frac{\sigma}{\sqrt{n}}`, tex82`\mathrm{SE}=\frac{18}{\sqrt{9}}=6\,\text{€}`, "SE è l’errore standard della media. σ indica la deviazione standard della popolazione e n le osservazioni indipendenti."],
  [[ideeCasi82["intervallo"]], tex82`\mathrm{IC}=[m-e,\,m+e]`, tex82`\mathrm{IC}=[80-6,\,80+6]=[74,\,86]`, "L’intervallo IC è centrato sulla stima m e si estende del margine e in entrambe le direzioni."],
  [[ideeCasi82["test"]], tex82`p=\frac{F}{N}`, tex82`p=\frac{1}{2^3}=12{,}5\%`, "F conta gli esiti almeno altrettanto estremi nella direzione scelta. N è il numero di esiti equiprobabili."],
  [[ideeCasi82["potenza"]], tex82`T=\frac{V}{N}`, tex82`T=\frac{30}{40}=75\%`, "T è il tasso di rilevamento osservato. V sono le anomalie individuate e N tutte le anomalie reali."],
  [[ideeCasi82["retta"], ideeStudio82["Nu1-10"]], tex82`\hat y=a+b\times x`, tex82`\hat y=5+2\times 4=13\,\text{€}`, "Il cappello su y indica una previsione. a è il costo di partenza, b quello per unità e x il numero di unità."],
  [[ideeCasi82["rquadro"]], tex82`R^2=1-\frac{S_{\text{modello}}}{S_{\text{media}}}`, tex82`R^2=1-\frac{80}{200}=60\%`, "Le due S sommano gli errori al quadrato del modello e della previsione che usa sempre la media."],
  [[ideeCasi82["multipla"]], tex82`\hat y=a+b_1 x_1+b_2 x_2`, tex82`\hat y=1+2\times 4+3\times (-1)=6`, "a è la base. Ciascun coefficiente b moltiplica il dato x con lo stesso indice. Il cappello segnala una previsione."],
  [[ideeCasi82["corretto"], ideeStudio82["Nu2-1"]], tex82`\bar R^2=1-(1-R^2)\frac{n-1}{n-k-1}`, tex82`\bar R^2=1-(1-0{,}55)\frac{11-1}{11-1-1}=0{,}50`, "La barra distingue il valore corretto. n conta le osservazioni, k le variabili esplicative esclusa l’intercetta."],
  [[ideeCasi82["ventaglio"]], tex82`e=y-\hat y`, tex82`e=25-20=5`, "e è il residuo. y è il dato osservato, il cappello indica la previsione."],
  [[ideeCasi82["gemelle"], ideeStudio82["Nu2-2"]], tex82`\mathrm{VIF}_j=\frac{1}{1-R_j^2}`, tex82`\mathrm{VIF}_j=\frac{1}{1-0{,}80}=5`, "Il fattore VIF riguarda la variabile j. Il suo R² misura quanto le altre variabili riescono a spiegarla."],
  [[ideeCasi82["odds"], ideeStudio82["Nu2-3"]], tex82`o=\frac{p}{1-p}\\p=\frac{o}{1+o}`, tex82`o=\frac{0{,}30}{1-0{,}30}=\frac{3}{7}\\p=\frac{3/7}{1+3/7}=30\%`, "p è la probabilità. Gli odds o confrontano i casi in cui l’evento accade con quelli in cui non accade."],
  [[ideeCasi82["soglia"]], tex82`B=p\times D`, tex82`B=0{,}10\times 40=4\,\text{€}`, "B è il beneficio medio del controllo. p è la probabilità del danno evitabile D."],
  [[ideeCasi82["autoregressione"]], tex82`\hat y_{t+1}=a+b y_t`, tex82`\hat y_{t+1}=5+0{,}5\times 30=20`, "Per prevedere il nuovo valore, aggiungi alla base a l’ultimo dato disponibile al tempo t moltiplicato per b."],
  [[ideeCasi82["stagionale"]], tex82`\hat y_t=y_{t-12}`, tex82`\hat y_{\text{marzo}}=y_{\text{marzo precedente}}=240`, "t conta i mesi. Per prevedere le vendite del mese t riprendi quelle osservate dodici mesi prima."],
  [[ideeCasi82["alberi"], ideeStudio82["Nu2-5"]], tex82`A=\frac{C}{N}`, tex82`A=\frac{95}{100}=95\%\\A=\frac{65}{100}=65\%`, "L’accuratezza A è la quota di previsioni corrette C su tutti i casi valutati N."],
  [[ideeCasi82["cluster"]], tex82`d=\sqrt{(\Delta x)^2+(\Delta y)^2}`, tex82`d=\sqrt{6^2+8^2}=10`, "d è la distanza. Δx e Δy indicano di quanto cambiano rispettivamente la coordinata orizzontale e quella verticale."],
  [[ideeCasi82["matrice"], ideeStudio82["Nu2-6"]], tex82`A=\frac{C}{N}\\R=\frac{V}{P}`, tex82`A=\frac{96}{100}=96\%\\R=\frac{0}{4}=0\%`, "L’accuratezza A misura le decisioni corrette C sul totale N. Il richiamo R conta le frodi trovate V sulle frodi reali P."],
  [[ideeCasi82["sopravvissuti"]], tex82`\bar r=\frac{\sum_j r_j}{N}`, tex82`\bar r=\frac{6\%+6\%-12\%}{3}=0\%`, "La barra indica la media. Σ somma i rendimenti r di tutti gli N fondi presenti all’inizio."],
  [[ideeCasi82["backtest"], ideeStudio82["Nu2-7"]], tex82`E(F)=N\times \alpha`, tex82`E(F)=40\times 0{,}05=2`, "E(F) è il numero atteso di falsi successi. N è il numero di test senza effetto reale, α la probabilità di falso allarme per prova."],
  [[ideeStudio82["Nu1-1"]], tex82`M=C\times (1+i)`, tex82`M=50\times (1+0{,}04)=52\,\text{€}`, "C è il capitale di oggi. i è il tasso annuo e M il saldo tra un anno."],
  [[ideeStudio82["Nu1-2"]], tex82`V=\frac{R_1}{1+i}+\frac{R_2}{(1+i)^2}`, tex82`V=\frac{441}{1+0{,}05}+\frac{441}{(1+0{,}05)^2}=820\,\text{€}`, "V è il valore di oggi. Le rate R₁ e R₂ arrivano tra uno e due anni. i è il tasso annuo costante."],
  [[ideeStudio82["Nu1-5"]], tex82`\sigma_p=\sqrt{(w_A\sigma_A)^2+(w_B\sigma_B)^2}`, tex82`\sigma_p=\sqrt{(0{,}5\times 12\%)^2+(0{,}5\times 16\%)^2}=10\%`, "La formula vale per correlazione zero. w indica il peso, σ la volatilità e il pedice distingue il portafoglio p dalle due attività A e B."],
  [[ideeStudio82["Nu2-4"]], tex82`\hat P_{t+1}=P_t+E(\Delta P)`, tex82`\hat P_{t+1}=42+\frac{2+(-2)}{2}=42\,\text{€}`, "Al prezzo attuale P aggiungi la variazione media attesa E(ΔP). Il cappello segnala che si tratta di una previsione."],
  [[ideeRipasso82["2-1"]], tex82`q=\frac{n}{N}`, tex82`q=\frac{12}{600}=2\%`, "q è la quota, n le azioni che possiedi e N quelle totali, qui tutte della stessa categoria."],
  [[ideeRipasso82["2-2"]], tex82`C=N\times i`, tex82`C=500\times 0{,}03=15\,\text{€}`, "C è la cedola annua, N il valore nominale del titolo e i il tasso cedolare annuo."],
  [[ideeRipasso82["2-5"]], tex82`F=S\times m`, tex82`F=900\times 3=2.700\,\text{€}`, "F è il fondo per gli imprevisti, S la spesa essenziale mensile e m i mesi che vuoi coprire."],
  [[ideeRipasso82["3-4"]], tex82`r_n\approx r_l-c`, tex82`r_n\approx5\%-1\%=4\%`, "Stimi il rendimento netto togliendo al rendimento lordo il costo c riferito alla stessa base e allo stesso periodo."],
  [[ideeRipasso82["5-1"]], tex82`\mathrm{PN}=A-P`, tex82`\mathrm{PN}=900-700=200\,\text{€}`, "Il patrimonio netto PN è ciò che resta delle attività A dopo aver sottratto le passività P."],
  [[ideeRipasso82["5-2"]], tex82`m=\frac{R-C}{R}`, tex82`m=\frac{400-360}{400}=10\%`, "Il margine netto m confronta l’utile con i ricavi R. Nei costi C includiamo tutte le spese e le imposte."],
  [[ideeRipasso82["5-4"]], tex82`P/E=\frac{P}{\mathrm{EPS}}`, tex82`P/E=\frac{30}{2}=15`, "P è il prezzo di un’azione. EPS è l’utile per azione dello stesso periodo di riferimento."],
]){
 for(const scheda of schede){
  modelliTeoria82.set(scheda,{regola,esempio,legenda});
  regoleTex82.set(scheda[2],regola);
 }
}
// I metodi in parole rimangono disponibili come spiegazione accessibile.
for(const [k,regola] of Object.entries({
  "1-2/3": tex82`I=C\times i\times n`,
  "1-2/4": tex82`M=C+C\times i\times n`,
  "1-4/4": tex82`P_f=P_0\times (1+i)`,
  "1-5/3": tex82`r\approx i-\pi`,
  "7-1/4": tex82`S=E-U`,
  "7-2/5": tex82`D=N\times 30\%`,
  "7-3/3": tex82`F=S\times m`,
  "7-4/3": tex82`Q=\frac{T-S}{m}`,
  "12-2/3": tex82`m\approx\frac{m_u}{2}`,
  "12-3/3": tex82`I=\sum_j B_j a_j`,
  "12-4/5": tex82`D=\max(0,S-F)\times 19\%`,
  "12-5/5": tex82`A=\mathrm{TFR}\times 70\%`,
  "11-1/4": tex82`\bar S=\frac{\sum_j S_j}{m}`,
  "11-2/5": tex82`R=P-C`,
  "4-1/3": tex82`I=D\times i`,
  "4-1/4": tex82`Q=R-I`,
  "4-2/3": tex82`\mathrm{TAEG}_{\%}=\frac{C}{P}\times 100`,
  "4-4/5": tex82`I=\Delta D\times i`,
  "4-6/2": tex82`U=\sum_j R_j`,
  "4-7/5": tex82`s=n\times \frac{2}{5}`,
  "13-1/4": tex82`w_{\%}=\frac{A}{P}\times 100`,
  "13-2/4": tex82`R=\frac{N}{3}-A`,
  "13-3/2": tex82`A=P-M`,
  "13-4/2": tex82`I=V\times 2\%`,
  "8-1/3": tex82`P=\frac{D}{N}`,
  "8-2/2": tex82`R=\max(0,D-F)`,
  "8-2/4": tex82`C=D-R`,
  "8-4/3": tex82`P=C\times i`,
  "8-6/3": tex82`C=D+S\times n`,
  "9-1/4": tex82`V=R\times m`,
  "9-2/2": tex82`Q=\sum_j q_j`,
  "9-2/4": tex82`V=Q\times P`,
  "9-3/2": tex82`n\approx\frac{72}{i_{\%}}`,
  "9-3/4": tex82`n\approx\frac{72}{\pi_{\%}}`,
  "9-4/4": tex82`V=A-T\times w`,
  "10-1/3": tex82`E(X)=\sum_j p_j x_j`,
  "10-2/4": tex82`r_{\%}=\left(\frac{T}{P}-1\right)\times 100`,
  "10-3/3": tex82`M=C(1-d)(1+r)`,
  "10-4/3": tex82`c_{\%}=\frac{S}{C}\times 100`,
  "14-2/3": tex82`P=M\times k`,
  "14-3/3": tex82`R=D\times a`,
  "15-1/2": tex82`g_r\approx g_n-\pi`,
  "15-2/5": tex82`q_{\%}=d_{\%}\times i`,
  "15-3/2": tex82`s=(a-b)\times 100`,
  "15-4/2": tex82`r_{\%}=\frac{P_f-P_0}{P_0}\times 100`,
})) regoleTex82.set(regoleBase82[k][0],regola);
for(const [k,regola] of Object.entries({
  "rate": tex82`E=A+n\times c`,
  "scadenze": tex82`D=U-S`,
  "riserva": tex82`m=\frac{F-I}{S}`,
  "abbonamento": tex82`m=\frac{A}{C}`,
  "spesa": tex82`P_{kg}=\frac{P}{g}\times 1.000`,
  "casa": tex82`S_f=S_0-U`,
  "stipendio": tex82`L_m=\frac{L}{m}`,
  "prenotazione": tex82`D=S-B-P`,
  "franchigia": tex82`R=\sum_j\max(0,D_j-F)`,
  "sconto": tex82`P_f=P_0(1-a)(1-b)`,
  "quota": tex82`V=\frac{A-D}{N}`,
  "commissioni": tex82`c_{\%}=\frac{C}{V}\times 100`,
  "ribilancia": tex82`\Delta V=T\times w-V`,
  "ancora": tex82`r_{\%}=\frac{T-P}{P}\times 100`,
  "pensione": tex82`D=S-E`,
  "fattura": tex82`C=F\times (1-q)`,
  "cambio": tex82`E=\frac{D}{c}`,
  "titolo": tex82`s=(a-b)\times 100`,
  "sconto-tempo": tex82`C=\frac{M}{(1+i)^n}`,
  "effettivo": tex82`I=C[(1+i)^n-1]`,
  "rendita": tex82`M=V_1\times (1+i)+V_2`,
  "perpetua": tex82`V=\frac{R_1}{i-g}`,
  "montagne": tex82`M=C(1+r_1)(1+r_2)`,
  "flussi": tex82`r_{\%}=[(1+r_1)(1+r_2)-1]\times 100`,
  "mediana": tex82`Me=\frac{x_{n/2}+x_{n/2+1}}{2}`,
  "dispersione": tex82`\sigma=\sqrt{\frac{\sum_j(x_j-\mu)^2}{N}}`,
  "correlazione": tex82`\rho=\frac{\operatorname{Cov}(A,B)}{\sigma_A\sigma_B}`,
  "coppia": tex82`\sigma_p=\sqrt{(w_A\sigma_A)^2+(w_B\sigma_B)^2}`,
  "atteso": tex82`E(X)=\sum_j p_j x_j`,
  "bayes": tex82`p_{\%}=\frac{V}{S}\times 100`,
  "binomiale": tex82`p_{\%}=\frac{F}{N}\times 100`,
  "coda": tex82`z=\frac{x-\mu}{\sigma}`,
  "campione": tex82`\mathrm{SE}=\frac{\sigma}{\sqrt{n}}`,
  "intervallo": tex82`L=m+z\times \mathrm{SE}`,
  "test": tex82`p_{\%}=\frac{F}{N}\times 100`,
  "potenza": tex82`T_{\%}=\frac{V}{N}\times 100`,
  "retta": tex82`e=y-\hat y`,
  "rquadro": tex82`R^2_{\%}=\left(1-\frac{S_{res}}{S_{tot}}\right)\times 100`,
  "multipla": tex82`\hat y=a+\sum_j b_j x_j`,
  "corretto": tex82`\bar R^2=1-(1-R^2)\frac{n-1}{n-k-1}`,
  "ventaglio": tex82`q=\frac{\overline{e_B^2}}{\overline{e_A^2}}`,
  "gemelle": tex82`\mathrm{VIF}_j=\frac{1}{1-R_j^2}`,
  "odds": tex82`p=\frac{o}{1+o}`,
  "soglia": tex82`p_{\%}=\frac{C}{D}\times 100`,
  "autoregressione": tex82`\hat y_{t+1}=a+b y_t`,
  "stagionale": tex82`\mathrm{MAE}=\frac{\sum_j\lvert e_j\rvert}{n}`,
  "alberi": tex82`D=A_{1,\%}-A_{2,\%}`,
  "cluster": tex82`d=\sqrt{(\Delta x)^2+(\Delta y)^2}`,
  "matrice": tex82`R_{\%}=\frac{V}{P}\times 100`,
  "futuro": tex82`\bar x=\frac{\sum_j x_j}{n}`,
  "sopravvissuti": tex82`L=C-V_f`,
  "backtest": tex82`p=1-(1-\alpha)^n`,
})) regoleTex82.set(regoleCasi82[k][0],regola);
for(const [k,regola] of Object.entries({
  "1-1": tex82`Q=\frac{B}{p}`,
  "1-2": tex82`I=C\times i\times n`,
  "1-4": tex82`V=\frac{S}{(1+i)^n}`,
  "7-1": tex82`S=p\times n`,
  "7-2": tex82`R=N\times q`,
  "7-3": tex82`m=\frac{F}{R}`,
  "7-4": tex82`Q=\frac{T}{m}`,
  "12-1": tex82`N_m=\frac{L-T}{13}`,
  "12-2": tex82`C\approx L+O+T`,
  "12-5": tex82`Q=\frac{L}{13{,}5}-C`,
  "4-1": tex82`I=nR-C\\R=\frac{Ci}{1-(1+i)^{-n}}`,
  "4-3": tex82`\Delta R=R_{5\%}-R_{3\%}\\R=\frac{Ci}{1-(1+i)^{-n}}`,
  "4-4": tex82`I=D\times i\times n`,
  "4-5": tex82`T=P+A+n\times c`,
  "4-7": tex82`Q=\frac{N}{5}`,
  "13-2": tex82`C=R\frac{1-(1+i)^{-n}}{i}`,
  "13-3": tex82`A=P-M`,
  "13-4": tex82`S=I+A+N+M`,
  "8-1": tex82`P=\frac{D}{N}`,
  "8-2": tex82`R=\max(0,D-F)`,
  "9-1": tex82`M=V\frac{(1+i)^n-1}{i}`,
  "9-3": tex82`n\approx\frac{72}{i_{\%}}`,
  "9-4": tex82`w_{\%}=\frac{V}{T}\times 100`,
  "10-1": tex82`E(X)=\sum_j p_j x_j`,
  "10-2": tex82`L_{\%}=\frac{P_0-P_f}{P_0}\times 100`,
  "10-3": tex82`D=M-V`,
  "10-4": tex82`C=n\times c\times a`,
  "14-2": tex82`P_m\approx\frac{M\times k}{13}`,
})) regoleTex82.set(stime82[k][0],regola);
for(const [k,regola] of Object.entries({
  "basi-1-2": tex82`I=C\times i\times n`,
  "basi-1-4": tex82`r\approx i-\pi`,
  "basi-1-5": tex82`r\approx i-\pi`,
  "basi-1-5#1": tex82`r\approx i-\pi`,
  "basi-7-1": tex82`S=E-U`,
  "basi-7-2": tex82`R=N\times q`,
  "basi-7-3": tex82`F=S\times m`,
  "basi-7-4": tex82`Q=\frac{T-S}{m}`,
  "basi-12-2": tex82`C=B\times a`,
  "basi-12-3": tex82`I=\sum_j B_j a_j`,
  "basi-12-4": tex82`R=D\times a`,
  "basi-12-5#1": tex82`r=1{,}5\%+0{,}75\times \pi`,
  "basi-4-1": tex82`I=D\times i`,
  "basi-13-2": tex82`R=\frac{N}{3}-A`,
  "basi-8-2#1": tex82`R=\max(0,D-F)`,
  "basi-2-1": tex82`q_{\%}=\frac{n}{N}\times 100`,
  "basi-2-4": tex82`V=\frac{A-D}{N}`,
  "basi-2-5": tex82`F=S\times m`,
  "basi-3-2": tex82`r=\sum_j w_j r_j`,
  "basi-3-3": tex82`r_{\%}=\left(\frac{P_0}{P}-1\right)\times 100`,
  "basi-3-4": tex82`r_n\approx r_l-c`,
  "basi-9-2": tex82`\bar P=\frac{S}{Q}`,
  "basi-9-3": tex82`i_{\%}\approx\frac{72}{n}`,
  "basi-9-3#1": tex82`n\approx\frac{72}{i_{\%}}`,
  "basi-5-1": tex82`\mathrm{PN}=A-P`,
  "basi-5-2": tex82`m_{\%}=\frac{R-C}{R}\times 100`,
  "basi-5-3": tex82`\Delta C=U-V`,
  "basi-5-4": tex82`P/E=\frac{P}{\mathrm{EPS}}`,
  "basi-6-2": tex82`E=\frac{D}{c}`,
  "studio-Nu1-1": tex82`M=C\times (1+i)`,
  "studio-Nu1-2": tex82`V=\frac{R_1}{1+i}+\frac{R_2}{(1+i)^2}`,
  "studio-Nu1-3": tex82`M=C(1+r)(1-d)`,
  "studio-Nu1-4": tex82`k=\frac{n+1}{2}`,
  "studio-Nu1-5": tex82`\sigma_p=\sqrt{(w_A\sigma_A)^2+(w_B\sigma_B)^2}`,
  "studio-Nu1-6": tex82`p_{\%}=\frac{V}{S}\times 100`,
  "studio-Nu1-10": tex82`\hat y=a+b\times x`,
  "studio-Nu2-3": tex82`o=\frac{p}{1-p}\\p'=\frac{o'}{1+o'}`,
  "studio-Nu2-6": tex82`R_{\%}=\frac{V}{P}\times 100`,
  "studio-Nu2-7": tex82`E(F)=N\times \alpha`,
  "pratica-rate": tex82`E=A+n\times c`,
  "pratica-scadenze": tex82`S_f=S_0+E-U`,
  "pratica-riserva": tex82`m=\frac{F}{S}`,
  "pratica-abbonamento": tex82`m=\frac{A}{C}`,
  "pratica-spesa": tex82`P_{kg}=\frac{P}{g}\times 1.000`,
  "pratica-spesa#1": tex82`P_L=\frac{P}{ml}\times 1.000`,
  "pratica-abbonamento#1": tex82`R=A-m\times C`,
  "pratica-casa": tex82`L=C+D`,
  "pratica-casa#1": tex82`S=D-R`,
  "pratica-stipendio": tex82`L=R\times m`,
  "pratica-prenotazione": tex82`D=S-B`,
  "pratica-franchigia": tex82`R=\max(0,D-F)`,
  "pratica-franchigia#1": tex82`R=\max(0,D-F)`,
  "pratica-sconto": tex82`P_f=P_0(1-a)(1-b)`,
  "pratica-sconto#1": tex82`P_f=P_0(1+r)(1-d)`,
  "pratica-quota": tex82`V=\frac{A-D}{N}`,
  "pratica-commissioni#1": tex82`C=12\times c+n\times p`,
  "pratica-commissioni": tex82`c_{\%}=\frac{C}{V}\times 100`,
  "pratica-ribilancia": tex82`V=A-T\times w`,
  "pratica-ancora": tex82`r_{\%}=\left(\frac{T}{P}-1\right)\times 100`,
  "pratica-pensione": tex82`D=S-E`,
  "pratica-fattura": tex82`\Delta C=I-P`,
  "pratica-cambio": tex82`E=\frac{D}{c}`,
  "pratica-titolo": tex82`r_{\%}=\frac{b-a}{a}\times 100`,
  "pratica-titolo#1": tex82`i_{1,\%}=i_{0,\%}-\frac{s}{100}`,
  "pratica-sconto-tempo": tex82`C=\frac{M}{(1+i)^2}`,
  "pratica-effettivo#1": tex82`i_a=(1+i_s)^2-1`,
  "pratica-rendita": tex82`M=V_1(1+i)^2+V_2(1+i)+V_3`,
  "pratica-perpetua": tex82`V=\frac{R}{i}`,
  "pratica-montagne": tex82`M=C(1+r_1)(1+r_2)`,
  "pratica-montagne#1": tex82`i=\sqrt{\frac{M}{C}}-1`,
  "pratica-flussi": tex82`G=S_f-S_0-V`,
  "pratica-mediana": tex82`k=\frac{n+1}{2}`,
  "pratica-atteso": tex82`E(X)=\sum_j p_j x_j`,
  "pratica-bayes": tex82`p_{\%}=\frac{F}{S}\times 100`,
  "pratica-binomiale": tex82`N=\binom{n}{1}=n`,
  "pratica-coda": tex82`z=\frac{x-\mu}{\sigma}`,
  "pratica-campione": tex82`\mathrm{SE}=\frac{\sigma}{\sqrt{n}}`,
  "pratica-intervallo": tex82`\mathrm{IC}=m\pm e`,
  "pratica-test": tex82`p_{\%}=\frac{F}{N}\times 100`,
  "pratica-potenza#1": tex82`P=1-\beta`,
  "pratica-retta#1": tex82`y=\hat y+e`,
  "pratica-rquadro": tex82`R^2=1-\frac{S_{res}}{S_{tot}}`,
  "pratica-multipla": tex82`\hat y=0{,}2+1{,}2M+0{,}5S`,
  "pratica-multipla#1": tex82`\Delta\hat y=b_S\Delta S`,
  "pratica-odds": tex82`o=\frac{V}{N-V}`,
  "pratica-odds#1": tex82`p=\frac{o}{1+o}`,
  "pratica-autoregressione": tex82`\hat y_{t+1}=a+b y_t`,
  "pratica-autoregressione#1": tex82`y^{\ast}=\frac{a}{1-b}`,
  "pratica-matrice": tex82`A_{\%}=\frac{C}{N}\times 100`,
  "pratica-sopravvissuti": tex82`\bar r=\frac{\sum_j r_j}{N}`,
  "pratica-backtest": tex82`E(F)=N\times \alpha`,
})) regoleTex82.set(regoleScelta82[k],regola);
for(const [k,regola] of Object.entries({
  "semplice": tex82`I=C\times i\times n`,
  "attuale": tex82`C=\frac{M}{(1+i)^n}`,
  "reale": tex82`r_{\%}=\left(\frac{1+i}{1+\pi}-1\right)\times 100`,
  "variazione": tex82`r_{\%}=\frac{P_f-P_0}{P_0}\times 100`,
  "recupero": tex82`r_{\%}=\left(\frac{P_0}{P}-1\right)\times 100`,
  "raddoppio": tex82`n\approx\frac{72}{i_{\%}}\\n=\frac{\ln(2)}{\ln(1+i)}`,
  "dividendo": tex82`r_{\%}=\frac{D}{P}\times 100`,
  "cedola": tex82`r_{\%}=\frac{C}{P}\times 100`,
  "portafoglio": tex82`r=w_A r_A+w_B r_B`,
  "totale": tex82`r_{\%}=\frac{P_f-P_0+D}{P_0}\times 100`,
  "margine": tex82`m_{\%}=\frac{R-C}{R}\times 100`,
  "capz": tex82`V=P\times N`,
  "eps": tex82`\mathrm{EPS}=\frac{U}{N}`,
  "pe": tex82`P/E=\frac{P}{\mathrm{EPS}}`,
  "petot": tex82`P/E=\frac{P\times N}{U}`,
  "ey": tex82`\mathrm{EY}_{\%}=\frac{\mathrm{EPS}}{P}\times 100`,
  "pb": tex82`P/B=\frac{P\times N}{B}`,
  "ps": tex82`P/S=\frac{P\times N}{R}`,
  "ev": tex82`\mathrm{EV}=V+D-C`,
  "confronto": tex82`P=\overline{P/E}\times \mathrm{EPS}`,
  "evebit": tex82`\frac{\mathrm{EV}}{\mathrm{EBIT}}=\frac{V+D-C}{\mathrm{EBIT}}`,
  "margsic": tex82`m_{\%}=\frac{V-P}{V}\times 100`,
  "epsdil": tex82`\mathrm{EPS}_d=\frac{U}{N+N_o-N_r}`,
  "peatt": tex82`P/E_f=\frac{P}{\mathrm{EPS}_0(1+g)}`,
  "pcf": tex82`P/\mathrm{CF}=\frac{V}{U+A-\Delta \mathrm{CCN}}`,
  "fcfe": tex82`\mathrm{FCFE}=\mathrm{CFO}-I+\Delta D`,
  "evpieno": tex82`\mathrm{EV}=V+D+P+T-C`,
  "evebitda": tex82`\frac{\mathrm{EV}}{\mathrm{EBITDA}}=\frac{V+D-C}{\mathrm{EBIT}+A}`,
  "evprezzo": tex82`P=\frac{m\times \mathrm{EBITDA}-D+C}{N}`,
  "unanno": tex82`V=\frac{D_1+P_1}{1+r}`,
  "dueanni": tex82`V=\frac{D_1}{1+r}+\frac{D_2+P_2}{(1+r)^2}`,
  "gordon": tex82`V=\frac{D_1}{r-g}`,
  "gordon0": tex82`V=\frac{D_0(1+g)}{r-g}`,
  "rimpl": tex82`r=\frac{D_1}{P}+g`,
  "gsost": tex82`g=\mathrm{ROE}\times (1-q)`,
  "pegiusto": tex82`P/E_f=\frac{q}{r-g}`,
  "priv": tex82`V=\frac{D}{r}`,
  "duefasi": tex82`V=\frac{D_1}{1+r}+\frac{D_2+V_2}{(1+r)^2}\\V_2=\frac{D_3}{r-g}`,
})) regoleTex82.set(regolePartita82[k],regola);
for(const [nome,regola,esempio] of [
  [regoleAllenati82["rate"][0], tex82`T=R\times 12\times a`, tex82`T=80\times 12\times 2=1.920\,\text{€}`],
  [regoleAllenati82["rate"][1], tex82`R=\frac{T}{12a}`, tex82`R=\frac{2.400}{12\times 2}=100\,\text{€}`],
  [regoleAllenati82["rate"][2], tex82`C=nR+S-P`, tex82`C=10\times 95+20-900=70\,\text{€}`],
  [regoleAllenati82["budget"][0], tex82`S=E-U`, tex82`S=1.400-(600+500)=300\,\text{€}`],
  [regoleAllenati82["budget"][1], tex82`Q=\frac{T-S}{m}`, tex82`Q=\frac{700-200}{5}=100\,\text{€}`],
  [regoleAllenati82["budget"][2], tex82`S=E-U-\frac{A}{12}`, tex82`S=300-\frac{600}{12}=250\,\text{€}`],
  [regoleAllenati82["tempo"][0], tex82`I=C\times i`, tex82`I=500\times 0{,}03=15\,\text{€}`],
  [regoleAllenati82["tempo"][1], tex82`M=C\times (1+i)^n`, tex82`M=100\times (1+0{,}10)^2=121\,\text{€}`],
  [regoleAllenati82["tempo"][2], tex82`C=\frac{M}{(1+i)^n}`, tex82`C=\frac{484}{(1+0{,}10)^2}=400\,\text{€}`],
  [regoleAllenati82["reale"][0], tex82`P_f=P_0\times (1+i)`, tex82`P_f=80\times (1+0{,}05)=84\,\text{€}`],
  [regoleAllenati82["reale"][1], tex82`P_f=P_0\times (1+i)^n`, tex82`P_f=80\times (1+0{,}05)^2=88{,}20\,\text{€}`],
  [regoleAllenati82["reale"][2], tex82`r=\frac{1+i}{1+\pi}-1`, tex82`r=\frac{1+0{,}12}{1+0{,}06}-1\approx5{,}66\%`],
  [regoleAllenati82["premio"][0], tex82`f=\frac{n}{N}\times 100`, tex82`f=\frac{8}{400}\times 100=2`],
  [regoleAllenati82["premio"][1], tex82`P=\frac{n\times d}{N}`, tex82`P=\frac{8\times 500}{400}=10\,\text{€}`],
  [regoleAllenati82["premio"][2], tex82`P=\frac{n\times d(1+i)}{N}`, tex82`P=\frac{8\times 500(1+0{,}10)}{400}=11\,\text{€}`],
  [regoleAllenati82["riserva"][0], tex82`R=C-P`, tex82`R=8.000-3.000=5.000\,\text{€}`],
  [regoleAllenati82["riserva"][1], tex82`R=P\times (f-1)`, tex82`R=4.000\times (1{,}5-1)=2.000\,\text{€}`],
  [regoleAllenati82["riserva"][2], tex82`\Delta C=P+R_f-R_0`, tex82`\Delta C=250+400-600=50\,\text{€}`],
  [regoleAllenati82["margini"][0], tex82`U=R-C`, tex82`U=500-400=100\,\text{€}`],
  [regoleAllenati82["margini"][1], tex82`m=\frac{U}{R}`, tex82`m=\frac{100}{500}=20\%`],
  [regoleAllenati82["margini"][2], tex82`m=\frac{n(p-c)-F}{np}`, tex82`m=\frac{20(10-6)-30}{20\times 10}=25\%`],
  [regoleAllenati82["costi"][0], tex82`C=V\times a`, tex82`C=600\times 0{,}005=3\,\text{€}`],
  [regoleAllenati82["costi"][1], tex82`S=V\times (a-b)`, tex82`S=500\times (0{,}01-0{,}004)=3\,\text{€}`],
  [regoleAllenati82["costi"][2], tex82`M=C(1+r)(1-c)`, tex82`M=500(1+0{,}10)(1-0{,}004)=547{,}80\,\text{€}`],
  [regoleAllenati82["titoli"][0], tex82`C=N\times i`, tex82`C=500\times 0{,}04=20\,\text{€}`],
  [regoleAllenati82["titoli"][1], tex82`r=\frac{C}{P}`, tex82`r=\frac{20}{400}=5\%`],
  [regoleAllenati82["titoli"][2], tex82`P=\frac{F_1}{1+i}+\frac{F_2}{(1+i)^2}`, tex82`P=\frac{121}{1+0{,}10}+\frac{121}{(1+0{,}10)^2}=210\,\text{€}`],
  [regoleAllenati82["azioni"][0], tex82`\mathrm{EPS}=\frac{U}{N}`, tex82`\mathrm{EPS}=\frac{600}{200}=3\,\text{€}`],
  [regoleAllenati82["azioni"][1], tex82`P/E=\frac{P}{\mathrm{EPS}}`, tex82`P/E=\frac{36}{3}=12`],
  [regoleAllenati82["azioni"][2], tex82`V=\mathrm{EPS}\times m`, tex82`V=\frac{600}{200}\times 12=36\,\text{€}`],
  [regoleAllenati82["portafoglio"][0], tex82`V=P\times w`, tex82`V=500\times 0{,}30=150\,\text{€}`],
  [regoleAllenati82["portafoglio"][1], tex82`r=w_A r_A+w_B r_B`, tex82`r=0{,}5\times 6\%+0{,}5\times 2\%=4\%`],
  [regoleAllenati82["portafoglio"][2], tex82`M=C[w_A(1+r_A)+w_B(1+r_B)]`, tex82`M=200[0{,}5(1+0{,}10)+0{,}5(1-0{,}05)]=205\,\text{€}`],
  [regoleAllenati82["valuta"][0], tex82`D=E\times c`, tex82`D=50\times 1{,}20=60\ \mathrm{\mathrm{USD}}`],
  [regoleAllenati82["valuta"][1], tex82`E=\frac{D}{c}`, tex82`E=\frac{60}{1{,}20}=50\,\text{€}`],
  [regoleAllenati82["valuta"][2], tex82`L=\frac{D}{c_0}-\frac{D}{c_1}`, tex82`L=\frac{120}{1{,}20}-\frac{120}{1{,}50}=20\,\text{€}`],
  [regoleAllenati82["dati"][0], tex82`\bar r=\frac{\sum_j r_j}{n}`, tex82`\bar r=\frac{3\%+5\%+10\%}{3}=6\%`],
  [regoleAllenati82["dati"][1], tex82`r=(1+r_1)(1+r_2)-1`, tex82`r=(1+0{,}10)(1+0{,}20)-1=32\%`],
  [regoleAllenati82["dati"][2], tex82`i=\sqrt{1+r}-1`, tex82`i=\sqrt{1+0{,}21}-1=10\%`],
  [regoleAllenati82["opzioni"][0], tex82`V=\max(0,S-K)`, tex82`V=\max(0{,}58-50)=8\,\text{€}`],
  [regoleAllenati82["opzioni"][1], tex82`G=\max(0,S-K)-p`, tex82`G=\max(0{,}58-50)-3=5\,\text{€}`],
  [regoleAllenati82["opzioni"][2], tex82`G=N[\max(0,K-S)-p]`, tex82`G=200[\max(0{,}50-44)-2]=800\,\text{€}`],
  [regoleAllenati82["immobili"][0], tex82`A=m\times 12`, tex82`A=400\times 12=4.800\,\text{€}`],
  [regoleAllenati82["immobili"][1], tex82`R=A-S`, tex82`R=4.800-800=4.000\,\text{€}`],
  [regoleAllenati82["immobili"][2], tex82`V=\frac{R}{i}`, tex82`V=\frac{4.000}{0{,}05}=80.000\,\text{€}`],
  [regoleAllenati82["imposta"][0], tex82`T=I\times a`, tex82`T=500\times 0{,}10=50\,\text{€}`],
  [regoleAllenati82["imposta"][1], tex82`N=L\times (1-a)`, tex82`N=500\times (1-0{,}10)=450\,\text{€}`],
  [regoleAllenati82["imposta"][2], tex82`L=\frac{N}{1-a}`, tex82`L=\frac{450}{1-0{,}10}=500\,\text{€}`],
  [confrontoMutui82[2], tex82`T=R\times 12\times a`, tex82`T=300\times 12\times 10=36.000\,\text{€}\\T=250\times 12\times 13=39.000\,\text{€}`],
  ["Margine = limite mensile − rata", tex82`M=L-R`, tex82`M=500-450=50\,\text{€}\\M=500-520=-20\,\text{€}`],
]){
 regoleTex82.set(nome,regola);
 esempiPerFormula82.set(nome,{regola,esempio,legenda:nome});
}
regoleTex82.set('Margine mensile = limite − rata',tex82`M=L-R`);
regoleTex82.set('I = C × i × n',tex82`I=C\times i\times n`);

// Un solo elemento MathML per equazione. Due relazioni distinte possono
// condividere il riquadro, ma una potenza o una frazione non si spezza mai.
function inChiaro82(tex){
 let t=tex.replaceAll('{,}',',').replaceAll('\\,',' ').replaceAll('\\%','%')
  .replace(/\\(text|mathrm|operatorname)\{([^{}]+)\}/g,'$2')
  .replace(/\\(left|right|lvert|rvert)/g,'')
  .replace(/\\([a-zA-Z]+)/g,(s,m)=>({times:'×',cdot:'·',approx:'≈',bar:'media ',Delta:'Δ',pi:'π',mu:'μ',sigma:'σ',sum:'Σ',rho:'ρ',alpha:'α',hat:'stima ',pm:'±',sqrt:'√',mid:'|',frac:'frac'}[m]||m));
 for(let k=0;k<6&&t.includes('{');k++)t=t.replace(/frac\{([^{}]+)\}\{([^{}]+)\}/g,'($1) ÷ ($2)').replace(/\{([^{}]+)\}/g,'($1)');
 return t.replaceAll('\\ ',' ').replace(/([a-zA-Z0-9])\^([2-3])\b/g,(_,a,n)=>a+(n==='2'?'²':'³')).replaceAll('-', '−');
}
function RigaTex82({tex,alt}){
 const ref=useRef(null);
 useEffect(()=>{
   const el=ref.current;
   if(!el)return;
   let vivo=true, observer;
   function disegna(){
     if(!vivo||!window.katex)return;
     // Il renderer è già in uso nei capitoli dell’app. Senza rete resta
     // visibile l’equazione in chiaro, senza comandi LaTeX.
     try{window.katex.render(tex,el,{displayMode:true,output:'mathml',throwOnError:true,trust:false,strict:(code,msg)=>code==='unknownSymbol'&&msg.includes('€')?'ignore':'warn'})}
     catch{el.textContent=alt;return}
     const k=el.querySelector('.katex');
     let width=0;
     function adatta(){
       if(!k||!el.clientWidth||el.clientWidth===width)return;
       width=el.clientWidth;
       k.style.fontSize='';k.style.letterSpacing='';
       const size=parseFloat(getComputedStyle(k).fontSize);
       const ops=k.querySelectorAll('mo');
       for(const op of ops){op.removeAttribute('lspace');op.removeAttribute('rspace')}
       let need=k.getBoundingClientRect().width;
       if(need*16/size>width-2){
         for(const op of ops)if(['×','⋅','+','−','=','≈',','].includes(op.textContent)){
           op.setAttribute('lspace','0.03em');op.setAttribute('rspace','0.03em');
         }
         need=k.getBoundingClientRect().width;
       }
       if(need>width-2)k.style.fontSize=Math.max(14,Math.floor(size*10*(width-4)/need)/10)+'px';
       if(k.getBoundingClientRect().width>width){
         // Ultima ottimizzazione tipografica su schermi molto stretti.
         k.style.letterSpacing='-0.035em';
         const rapporto=(width-2)/k.getBoundingClientRect().width;
         if(rapporto<1)k.style.fontSize=Math.max(13.5,parseFloat(getComputedStyle(k).fontSize)*rapporto)+'px';
       }
     }
     adatta();
     if(typeof ResizeObserver!=='undefined'){
       observer=new ResizeObserver(adatta);observer.observe(el);
     }
   }
   if(window.katex)disegna();
   else if(K?.ensureKatex)K.ensureKatex().then(disegna).catch(()=>{});
   return ()=>{vivo=false;observer?.disconnect()};
 },[tex,alt]);
 return html`<span class="rigaTex82" ref=${ref}>${alt}</span>`;
}
function equazione82(tex,plain){
 if(!tex)return plain;
 const righe=tex.split('\\\\');
 return righe.map((f,i)=>html`<${RigaTex82} key=${i+':'+f} tex=${f} alt=${righe.length===1&&plain?plain:inChiaro82(f)}/>`);
}
// Solo i dati numerici dell’app entrano nel convertitore. Nessun eval,
// nessun numero viene calcolato a partire dal testo o usato per il voto.
function contoTex82(input){
 if(!input)return '';
 const src=input.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻ⁿˣ]+/g,s=>'^'+Array.from(s,c=>'0123456789-nx'['⁰¹²³⁴⁵⁶⁷⁸⁹⁻ⁿˣ'.indexOf(c)]).join(''))
  .replaceAll('−','-').replaceAll('□','x').replace(/\s+/g,'');
 let i=0;
 function atom(){
   let a;
   const ch=src[i];
   if(ch==='('||ch==='['){
     i++;const inside=sum(),end=ch==='('?')':']';
     if(src[i++]!==end)throw Error('parentesi');
     a='\\left'+ch+inside+'\\right'+end;
   }else if(ch==='√'){
     i++;a='\\sqrt{'+bare(atom())+'}';
   }else if(ch==='-'){
     i++;a='-'+atom();
   }else{
     const match=src.slice(i).match(/^(?:[0-9.]+(?:,[0-9]+)?|[inx])/);
     if(!match)throw Error('valore');
     i+=match[0].length;
     a=match[0].replace(',','{,}');
     if(src[i]==='%'){a+='\\%';i++}
   }
   if(src[i]==='^'){
     const n=src.slice(i+1).match(/^-?(?:\d+|[nx])/);
     if(!n)throw Error('esponente');
     a+='^{'+n[0]+'}';i+=1+n[0].length;
   }
   return a;
 }
 function bare(x){
   // Non togliere le parentesi a termini con un esponente esterno.
   if(!x.startsWith('\\left')||!(/\\right[)\]]$/.test(x)))return x;
   let depth=0;
   for(let j=5;j<x.length-1;j++){
    if('(['.includes(x[j]))depth++;
    if(')]'.includes(x[j])&&--depth===0)return x;
   }
   return x.slice(6,-7);
 }
 function product(){
   let s=atom();
   while(src[i]==='×'||src[i]==='÷'){
     const op=src[i++],r=atom();
     s=op==='×'?s+'\\times '+r:'\\frac{'+bare(s)+'}{'+bare(r)+'}';
   }
   return s;
 }
 function sum(){
   let s=product();
   while(src[i]==='+'||src[i]==='-')s+=src[i++]+product();
   return s;
 }
 try{const s=sum();return i===src.length?s:''}catch{return ''}
}
// I numeri sostituiscono le variabili prima delle semplificazioni.
const sostituzioni82=new Map([
 [regoleCasi82.sconto[1], '200 × (1 − 0,25) × (1 − 0,10)'],
 [regoleCasi82['sconto-tempo'][1], '882 ÷ (1 + 0,05)²'],
 [regoleCasi82.effettivo[1], '2.000 × [(1 + 0,05)² − 1]'],
 [regoleCasi82.rendita[1], '200 × (1 + 0,05) + 200'],
 [regoleCasi82.montagne[1],'400 × (1 + 0,25) × (1 − 0,10)'],
 [regoleCasi82.corretto[1],'[1 − (1 − 0,55) × (21 − 1) ÷ (21 − 2 − 1)] × 100'],
 [regoleCasi82.backtest[1],'[1 − (1 − 0,10)²] × 100'],
 [stime82['1-4'][1],'1.000 ÷ (1 + 0,03)¹⁰'],
 [regoleBase82['10-3/3'][1],'8.000 × (1 − 0,25) × (1 + 0,40)'],
 ['1.210 ÷ 1,10²','1.210 ÷ (1 + 0,10)²']
]);
const speciali82=new Map([
 [regoleBase82['12-3/3'][1],tex82`28.000\cdot23\%+(40.000-28.000)\cdot33\%`],
 [stime82['12-1'][1],tex82`\frac{30.000-\text{trattenute annue}}{13}`],
 [stime82['14-2'][1],tex82`\frac{M\times k}{13}`],
 [stime82['4-1'][1],tex82`3\times\frac{3.310\times0{,}10}{1-(1+0{,}10)^{-3}}-3.310`],
 [stime82['4-3'][1],tex82`R(i)=\frac{150.000i}{1-(1+i)^{-300}}\\\Delta R=R(0{,}05/12)-R(0{,}03/12)`],
 [stime82['13-2'][1],tex82`\frac{3.000}{3}\times\frac{1-(1+0{,}035/12)^{-300}}{0{,}035/12}`],
 [stime82['9-1'][1],tex82`i=(1+0{,}05)^{1/12}-1\\M=200\times\frac{(1+i)^{240}-1}{i}`],
 [regoleCasi82.franchigia[1],tex82`\max(0,\,300-100)+\max(0,\,480-100)`]
]);
function datiMetodo82(metodo){
 const [formula,conto,,c]=metodo;
 const regola=regoleTex82.get(formula)||contoTex82(formula);
 let dati=speciali82.get(conto)||contoTex82(sostituzioni82.get(conto)||conto);
 if(c)dati='M='+dati;
 // Le formule lunghe usano il punto di moltiplicazione nei prodotti.
 if(dati.length>44)dati=dati.replaceAll('\\times ','\\cdot ');
 return {regola,dati};
}
function esitoTex82(metodo,risposta,unita,approx=false){
 const {dati}=datiMetodo82(metodo);
 if(!dati||!Number.isFinite(risposta))return '';
 const u=unita==='%'?'\\%':unita==='$'?'\\,\\mathrm{USD}':unita?'\\,\\text{'+unita+'}':'';
 const rhs=cifraF82(risposta).replace(',','{,}').replace('−','-');
 // Quando il conto è già in punti percentuali l’unità si applica
 // all’intero membro sinistro. Conserva anche l’eventuale fattore 100.
 const pct=unita==='%';
 const base=pct?dati.replace(/\\(?:times|cdot) 100$/,''):dati;
 const punti=pct&&base===dati&&(!dati.includes('\\%')||metodo[0]===regoleAllenati82.portafoglio[1]);
 const dato=punti?'\\left('+base+'\\right)\\%':base;
 return dato+(approx?'\\approx ':'=')+rhs+u;
}
// Dopo la conferma il ragionamento viene prima. Il conto completo
// dell’interesse composto si può aprire senza ripetere la regola generale.
function ContoSuRichiesta82({tex}){
 const [aperto,apri]=useState(false);
 return html`<div>
   <button type="button" class="o-link" aria-expanded=${aperto} onClick=${()=>apri(!aperto)}>${aperto?'Nascondi il calcolo':'Vedi il calcolo'}</button>
   ${aperto&&equazione82(tex)}
 </div>`;
}
function rispostaTex82(q){
 if(q.lesson?.contoCaso82)return equazione82(q.lesson.contoCaso82);
 if(q.conti82&&q.key==='basi-1-3~4')return html`<${ContoSuRichiesta82} tex=${q.conti82}/>`;
 if(q.conti82)return equazione82(q.conti82);
 const metodo=metodoQuiz82(q);
 if(!metodo?.[1])return null;
 const c=metodo[3];
 if(!c){
   if(!['basi-1-2','pratica-sconto-tempo'].includes(q.key))return null;
   const answer=q.options?.[q.ans]?.replace(/[.\s€]/g,'').replace(',','.');
   return equazione82(esitoTex82(metodo,Number(answer),'€')||datiMetodo82(metodo).dati);
 }
 const totale=c.C*(1+c.p/100)**c.n;
 return html`<${ContoSuRichiesta82} tex=${esitoTex82(metodo,totale,'€',Math.abs(totale*100-Math.round(totale*100))>1e-6)}/>`;
}
function stimaFinale82(l,st){
 const m=metodoStima82(l,st);
 if(l.key==='basi-1-3'&&m)return html`<${ContoSuRichiesta82} tex=${esitoTex82(m,st.truth,st.unit,true)}/>`;
 if(!m)return null;
 if(!['basi-12-1','basi-14-2'].includes(l.key)){
   const stima=['1-3','1-4','12-2','12-5','4-3','13-2','13-4','9-1','9-3','9-4'].includes(l.key.slice(5));
   return equazione82(esitoTex82(m,st.truth,st.unit,stima));
 }
 return equazione82(datiMetodo82(m).dati);
}
