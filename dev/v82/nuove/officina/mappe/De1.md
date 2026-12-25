# Mappa di De1 · «Derivati · A cosa servono»

Aggiornata al 25 dicembre 2026. Si legge dopo `AUTORI.md` e `PROMPT-MERCATI.md`.

- **Numeri delle lezioni.** Qui valgono quelli nuovi, con le tre lezioni aggiunte e approvate dal direttore dell'area (tabella qui sotto). Il corso passa da 19 a 22 lezioni.
- **Come ho controllato i fatti.** In questa sessione le pagine web non si aprivano. Ho letto i brani riportati dal motore di ricerca, su siti ufficiali o su almeno due fonti. Chi mette un fatto in `fonti=` apra il link, se può.
- **Conti**: tutti rifatti in Python. I prezzi di grano, alluminio e azioni nelle lezioni sono **inventati**: dillo.

| Nuovo | Prima | Lezione |
|---|---|---|
| **1-1** | nuova | Lui ha paura che salga, lei che scenda |
| 1-2, 1-3 | 1-1, 1-2 | hai bloccato 2.000; un obbligo o una scelta? |
| **2-3** | nuova | 3.500 € per muoverne 50.000 |
| **3-3** | nuova | Incassi 200 € e speri che non succeda niente |
| tutte le altre | uguali | |

## 1. Alla fine sai fare

| Davanti a… | …so… | Lezione |
|---|---|---|
| la parola «derivato» in un articolo | dire quale prezzo segue, chi ha firmato e di che cosa aveva paura ognuno | 1-1 |
| un'azienda che «ha perso» con una copertura | sommare spesa vera e risultato del contratto, prima di dire se ha sbagliato | 1-2 |
| un prezzo bloccato e un'opzione | dire quale obbliga, quale lascia scegliere, e quanto costa la scelta | 1-3 |
| un messaggio che chiede altri soldi per il margine | calcolare quanto versare e capire che cosa succede se non verso | 2-1 |
| una pagina che offre CFD o future | trovare il valore vero del contratto, il deposito, e se posso perdere più di quello che ho messo | 2-3 |
| una put comprata per proteggere un'azione | calcolare la perdita più grande, con il premio dentro e fino a quale data | 3-2 |
| un prestito a tasso variabile con uno scambio di tassi | calcolare quanto si paga in tutto e quale parte resta variabile | 4-1 |
| un prezzo «per consegna tra un anno» | controllare se è solo il prezzo di oggi più il costo di tenere la cosa | 5-1, 5-2 |
| la frase «il CDS sull'Italia è a 65 punti» | tradurla in euro l'anno, e dire che cosa si incassa se va male | 7-1 |
| un piano di copertura | vedere se copre, se lascia scoperto o se scommette | 8-1, 9-2 |

## 2. Capitolo per capitolo

Ogni capitolo ha tre righe: **Si entra da** · **Risponde a** (le sei domande di `PROMPT-MERCATI.md`) · **Dove ci si perde**.

### 1. Posso bloccare oggi il prezzo di domani?
- **Si entra da**: un mulino deve comprare grano e teme che salga. Chi lo coltiva teme che scenda. Si parlano (1-1). Poi Velonda e l'alluminio (1-2).
- **Risponde a**: 1, che cosa ho in mano (una promessa firmata, non una cosa comprata); 6, chi c'è dall'altra parte (uno con la paura opposta).
- **Dove ci si perde**: si crede che alla firma si paghi la merce. Mostra due date: *oggi* si firma e non si paga il grano; *tra sei mesi* si paga e si riceve. Poi due colonne, prezzo salito e prezzo sceso, alla stessa scala.
- **Da spiegare qui**: che cos'è un derivato, in 1-1. In 1-2 «coprirsi» va definito nei primi due passi.
- 1-2: aggiungi il caso in cui il contratto si chiude solo in soldi: compri l'alluminio al prezzo del giorno e con l'altra parte ti scambi la differenza. Serve in 1-2 «A fondo», 2-1, 8-2.
- 1-3: «aziende con **margini** diversi» vuol dire guadagno su ogni bici. In 2-1 «margine» sarà un deposito. Qui scrivi «quanto guadagnano su ogni bici».

### 2. E se l'altro non paga?
- **Si entra da**: hai promesso un prezzo a uno che non conosci. Se il prezzo gli va contro, può sparire. Come fai a fidarti? Gli chiedi un deposito.
- **Risponde a**: 3, quanto posso perdere; 5, quando servono i soldi (ogni giorno, non alla fine).
- **Dove ci si perde**: «Il grano sale, quindi il contadino è contento». Sul raccolto sì, e lo incasserà a luglio. Sul contratto no: ha **venduto** a un prezzo fisso, e paga oggi. Due conti separati nella stessa figura: campo e deposito.
- **Il conto di 2-1 per intero** (chi ha venduto 50 tonnellate, deposito 1.200 €, soglia 900): prezzo +4 € → 1.200 − 200 = 1.000. Ancora +3 € → 1.000 − 150 = 850. Sotto 900 si torna a 1.200: versa 350. Il segno conta: chi aspetta il raccolto ha **venduto**, quindi perde quando il prezzo **sale**.
- **Da spiegare qui**: la parola *future*, in 2-1 in tre passi: contratto fatto a mano tra due persone (forward) → contratto uguale per tutti, scambiato in Borsa (future) → deposito e conti ogni giorno.
- **Da spiegare qui**: chi tiene il deposito. In 2-1 basta mezza frase («una società che sta in mezzo e garantisce»). Il nome arriva in 8-3.
- 2-2 è la più difficile del capitolo. Prima fai incassare 200 € a gennaio e poi a luglio. Solo dopo parla di tassi che salgono insieme al prezzo. Con tassi fermi e noti forward e future valgono uguale: dillo.

**Che cosa rischia un privato (2-3).** Da dire prima di ogni guadagno.

| Che cosa fa | Al peggio perde | Perché |
|---|---|---|
| Compra un'opzione | il premio, tutto | ha un diritto, non un obbligo |
| Vende un'opzione call senza avere le azioni | non c'è un massimo | deve dare le azioni a qualunque prezzo |
| Compra un future | molto più del deposito, fino al valore intero del contratto o oltre se il prezzo va sotto zero | il deposito non è il prezzo |
| Vende un future | non c'è un massimo | il prezzo può salire senza limite |
| Compra o vende un CFD, da cliente al dettaglio nell'UE | tutti i soldi del conto CFD, non di più | c'è una regola che ferma il saldo a zero |

Conto di 2-3, con un future piccolo sull'indice italiano (1 € al punto), indice a 50.000 e deposito d'esempio 7%:
valore 50.000 × 1 = 50.000 € · deposito 50.000 × 7% = 3.500 € · giornata come il 12 marzo 2020: 50.000 × 16,92% = 8.460 € persi · oltre il deposito 8.460 − 3.500 = 4.960 € ancora da versare.
Di' che il broker prova a chiudere prima, e che in una caduta veloce può non riuscirci al prezzo sperato. Il deposito vero lo decide il broker e cambia spesso.

### 3. Voglio proteggermi ma tenermi il bello
- **Si entra da**: Nora ha un'azione da 60 € (caso in piccolo: non è Velonda, che costa 12 €). Vuole dormire, ma se sale vuole guadagnare. Paga qualcosa per poter dire «no, grazie».
- **Risponde a**: 3, quanto posso perdere (comprando: il premio); 6, chi c'è dall'altra parte (3-3: chi incassa il premio e si prende il rischio).
- **Dove ci si perde**: si mescolano due domande. *Mi conviene usare il diritto oggi?* guarda solo prezzo e prezzo scritto. *Ho guadagnato in tutto?* conta anche il premio. Due righe separate, sempre.
- 3-1: «esercitare» vuol dire usare il diritto. Prima «uso il diritto», poi il termine. Al pareggio serve 45 = 40 + 5.
- 3-2: la perdita massima è 60 − 57 + 4 = 7. Vale **solo alla scadenza** e solo fino a quella data. L'equivalenza con «call più liquidità» serve in 6-1: qui solo in «A fondo».
- **Da spiegare qui**: chi vende l'opzione. Incassa poco e può perdere molto: è il lato più rischioso. Sta in 3-3.
- 3-3 usa 100 azioni per contratto (vedi Fatti): call a 50 venduta a 2 € → incassa 200 €. A 70 € deve 20 × 100 = 2.000 → perde 1.800 €. A 45 € tiene i 200 €. Pareggio 52 €.

### 4. Il mio debito è a tasso variabile: posso cambiarlo?
- **Si entra da**: la rata di un prestito variabile sale. Per una famiglia la strada è la surroga (Ba1-6-4). Per un'azienda c'è anche lo scambio di tassi. **Dillo subito**: un privato non firma uno swap per il mutuo.
- **Risponde a**: 4, quanto mi costa tutto compreso; 1, che cosa ho in mano (due contratti, non uno).
- **Dove ci si perde**: tre frecce insieme. Una per volta: alla banca «indice + 2», dallo scambio arriva «indice», allo scambio va «3». Poi si cancella l'indice, perché entra ed esce. Resta 2 + 3 = 5.
- Metti accanto il caso in cui l'indice **scende** all'1%: senza scambio pagheresti 3%, con lo scambio 5%. È il prezzo della tranquillità.
- 4-2: «fattore di sconto» non è spiegato in nessuna lezione prima. Parti da «1 € tra un anno, quanto vale oggi?» (Nu1-1-1): 1 ÷ 1,02 = 0,98.
- 4-2: con i fattori del programma (0,97 · 0,935 · 0,90) la media dei tassi fa 3,575% e il tasso giusto 3,565%. La differenza non si vede. Con 2%, 4%, 6% si vede: media 4%, giusto 3,935%. Pesa di più il primo anno, perché arriva prima.

### 5. Qual è il prezzo giusto di un forward?
- **Si entra da**: ti serve una cosa tra un anno. O la compri oggi con soldi presi a prestito e la tieni, o firmi per comprarla dopo. Le due strade devono costare uguale.
- **Risponde a**: 2, da dove vengono i soldi (dal costo di tenere la cosa, non da una previsione); 4, quanto mi costa.
- **Dove ci si perde**: «110 perché pensano che salga». Fai il giro completo a 110: prendi 100 a prestito, compri, tieni, consegni, incassi 110, restituisci 104, paghi 3 di magazzino. Restano 3 qualunque sia il prezzo finale.
- A 105 l'affare va al contrario: serve vendere una cosa che non hai (Az1-9-1). Ricordalo in mezza frase, oppure spiega solo il lato di 110.
- Di' quando **non** vale: cose che non si conservano, e casi in cui averle subito ha un valore. Ne parla Al2-4-1.
- 5-2: due passi prima della formula. 1 € incassato a metà anno riduce il debito, e quel 1 € smette di produrre interessi: 1 × 1,04 elevato a mezzo = 1,02. Poi 52 − 1,02 = 50,98. **Il tasso, 4%, va detto.**

### 6. Qual è il prezzo giusto di un'opzione?
- **Si entra da**: due strade che finiscono sempre con gli stessi soldi. Se una costa meno, tutti prendono quella, finché costano uguale.
- **Risponde a**: 2, da dove vengono i soldi; 6, chi vende la call e come si protegge.
- **Dove ci si perde**: 6-2 chiede insieme mezza azione, un prestito e due futuri. Ordine giusto: tabella dei due futuri (120 → la call paga 20; 80 → paga 0) → differenza 20 contro 40 → mezza azione → a 80 mezza azione vale 40, ma la call 0: quei 40 li copre un debito → 50 − 40 = 10.
- Sono dati da scrivere sempre: diritto di comprare **a 100**, **tassi a zero**, si usa **solo alla scadenza**, niente dividendi. Senza questi, 6 e 10 non tornano.
- La probabilità non entra nel prezzo **se conosci già il prezzo dell'azione**. È lì dentro che stanno le opinioni di tutti. Se no sembra una magia.

### 7. Assicurarsi contro un fallimento
- **Si entra da**: hai prestato 500.000 € a un'azienda che scricchiola. Paghi qualcuno ogni anno: se quella fallisce, ti rimborsa quello che manca.
- **Risponde a**: 3, quanto posso perdere; 1, che cosa ho in mano (la promessa di chi vende la protezione: se fallisce anche lui, non vale niente).
- **Dove ci si perde**: «recupera 45» sembra 45 €. Sono 45 € ogni 100 prestati. Quindi ne mancano 55: 500.000 × 55% = 275.000 €.
- Metti il costo vicino al vantaggio: 2% × 500.000 = 10.000 € l'anno, anche se non succede niente. Cinque anni tranquilli: 50.000 €.
- 7-2, i numeri: credito 100.000, protezione 500.000. Se il debitore fallisce perdi 55.000 e incassi 275.000. A te conviene che fallisca.
- 7-2: distingui Stati e aziende. Nell'UE il divieto riguarda chi compra protezione **su uno Stato** senza averne bisogno. Sulle aziende si può.
- Un privato non compra CDS. Il numero però si legge sui giornali: serve a leggerlo.

### 8. Chi c'è dall'altra parte?
- **Si entra da**: Velonda vende bici in America e prenderà dollari. Firma oggi il cambio di domani. E chi è che firma con lei?
- **Risponde a**: 6, per intero; 3, che cosa succede se l'altro salta.
- **Dove ci si perde**: in 8-1 si vendono «dollari a termine» e nessuno l'ha spiegato (il corso sui cambi non è richiesto prima). Due passi in più: Velonda si impegna a dare dollari in quella data a un cambio fisso. Se il dollaro scende, ha fatto bene. Se non ha quei dollari, deve comprarli.
- 8-2: dire «la differenza resta a te» confonde. Il mulino paga il grano 18 in più e incassa 25: gli avanzano 7. Il contadino che si era coperto incassa 18 in più e paga 25: gli mancano 7. Mostra tutti e due.
- 8-2: qui «base» è la differenza tra due prezzi. In Ba1-1-2 è il prezzo su cui si calcola la percentuale. Segnalalo.
- 8-3: qui torna il deposito di 2-1 e prende il nome di chi lo tiene. Ordine di chi paga se uno salta: il suo deposito → la sua quota del fondo comune → soldi della cassa → le quote degli altri.

### 9. Il caso: Velonda copre alluminio, dollari e tasso
- **Si entra da**: tre preoccupazioni sullo stesso foglio. Prima si guarda che cosa si cancella da solo.
- **Risponde a**: tutte e sei, su un piano che chi studia non ha mai visto.
- **Dove ci si perde**: i dollari in entrata e in uscita si cancellano solo se arrivano **nello stesso giorno**. Se l'incasso slitta di un mese, il contratto va pagato lo stesso.
- 9-2, conto intero (caso in piccolo, un solo ordine): con i contratti 100 × 2.000 × 0,92 = 184.000 € di metallo + 500.000 × 4% × 0,5 = 10.000 € di interessi = **194.000 €**. Senza, se tutto sale: 100 × 2.200 × 0,95 = 209.000 + 500.000 × 5% × 0,5 = 12.500 = **221.500 €**.
- Perché «si moltiplicano»: solo metallo +18.400, solo dollaro +6.000, insieme +25.000 e non +24.400. Fai anche il caso in cui tutto scende: con i contratti si paga di più.
- 9-2 è la prova finale: aggiungi una riga «chi può chiederci soldi prima della fine?». Riprende 2-1.

### Confini con gli altri corsi

Lo stesso tema torna in più corsi. Qui il taglio di ognuno, così chi studia non rilegge la stessa lezione.

- **Leva**: 2-3 è valore del contratto diviso deposito, letto sulla pagina di un broker. Il prestito della banca è di Az1 9-2, il fondo a leva di Fo1 7-1.
- **La telefonata**: in Az1 9-2 la riceve chi ha comprato azioni a prestito. In 2-1 la riceve chi si era solo **coperto**, e alla fine guadagnerà: il guaio è avere i soldi quel giorno.
- **Copertura**: qui è un contratto che toglie un rischio. Quante volte bastano i soldi per una rata è un'altra cosa, ed è di Ob1 e Al1 3-2.
- **Cambio**: 8-1 e 9-1 guardano un'azienda che incassa dollari. Il risparmiatore è di Az1 1-5 e Fo1 5-1.
- **Giochi cambiati**: 4-2 diventa «leva» (la 5-1 è già «dimostra») e 7-1 diventa «fila» (la 6-2 è già «conto»).

## 3. Le parole

**Le definizioni sono quelle di `parole-mercati.md`**, uguali per tutti i corsi: se cambi una parola, si cambia prima lì. Prima si capisce la cosa, poi arriva la parola.

| Parola | Inglese | Definizione | Esempio o nota | Lezione |
|---|---|---|---|---|
| contratto a termine | forward | Contratto che fissa oggi il prezzo di uno scambio che si farà dopo, e obbliga tutti e due. | 200 € a tonnellata, tra sei mesi | 1-1 |
| derivato | derivative | Contratto il cui valore dipende dal prezzo di un'altra cosa. |  | 1-1 |
| scadenza | maturity, expiry | Il giorno in cui un titolo o un contratto finisce. |  | 1-1 |
| copertura del rischio | hedge | Contratto che guadagna quando il resto dei tuoi affari perde, e perde quando il resto guadagna. |  | 1-2 |
| sottostante | underlying | La cosa di cui un derivato segue il prezzo. | l'alluminio | 1-2 |
| margine di guadagno | profit margin | Quanto resta di ogni 100 € di vendite, tolti i costi. | scrivi «quanto guadagnano su ogni bici» | 1-3 |
| opzione | option | Contratto che dà a chi lo compra il diritto, non l'obbligo, di usare un prezzo scritto. |  | 1-3 |
| premio dell'opzione | option premium | Quello che paghi per avere un'opzione: non torna mai indietro. | 80 € a tonnellata | 1-3 |
| future | futures | Contratto a termine uguale per tutti, scambiato in Borsa, con i conti fatti ogni giorno. |  | 2-1 |
| margine (deposito) | margin | I soldi che devi tenere come garanzia quando compri a debito o firmi certi derivati. | 1.200 €; non è il prezzo | 2-1 |
| regolamento giornaliero | daily settlement, mark to market | Ogni giorno chi ha perso paga chi ha guadagnato, senza aspettare la scadenza. | poi 2-2 | 2-1 |
| richiamo del margine | margin call | La richiesta di versare subito altri soldi in garanzia: se non lo fai, vendono per te. | 350 € | 2-1 |
| CFD | contract for difference | Contratto con un broker: vi scambiate la differenza tra il prezzo d'inizio e quello di fine. |  | 2-3 |
| leva di un derivato | leverage | Il valore del contratto diviso il deposito che hai versato. | 50.000 ÷ 3.500 = circa 14 | 2-3 |
| call | call option | Opzione che dà il diritto di comprare una cosa a un prezzo scritto. | diritto di comprare a 40 € | 3-1 |
| pareggio di un'opzione | break-even price | Il prezzo finale a cui chi ha comprato l'opzione non guadagna e non perde. | 40 + 5 = 45 | 3-1 |
| prezzo di esercizio | strike price | Il prezzo scritto nell'opzione, a cui si può comprare o vendere. | 40 € | 3-1 |
| put | put option | Opzione che dà il diritto di vendere una cosa a un prezzo scritto. | diritto di vendere a 57 € | 3-2 |
| venditore dell'opzione | option writer | Chi incassa il premio e deve fare quello che l'altro sceglie. | 200 € | 3-3 |
| nozionale | notional | La cifra su cui si calcolano i pagamenti di un derivato: di solito non passa di mano. |  | 4-1 |
| rischio di base | basis risk | Il rischio che il tuo prezzo e quello del contratto si muovano in modo diverso. | solo in «A fondo» | 4-1 |
| scambio di tassi (swap) | interest rate swap | Due si scambiano interessi calcolati sulla stessa cifra: uno paga fisso, l'altro variabile. |  | 4-1 |
| fattore di sconto | discount factor | Quanto vale oggi 1 € che arriva in una certa data. | 1 ÷ 1,02 = 0,98 | 4-2 |
| tasso dello scambio (IRS) | swap rate | Il tasso fisso che, il giorno della firma, rende uguali le due parti dello scambio. | 3,935% | 4-2 |
| valore attuale | present value | Quanto vale oggi una somma che arriva dopo. Portarla indietro nel tempo si dice scontare. | richiamo di Nu1-1-1 | 4-2 |
| arbitraggio | arbitrage | Guadagno senza rischio, preso da due prezzi che dovrebbero essere uguali e non lo sono. | a 110 invece di 107: 3 sicuri | 5-1 |
| costo del possesso | cost of carry | Quello che spendi per tenere una cosa fino alla consegna, meno quello che intanto rende. | 4 di interessi + 3 di magazzino | 5-1 |
| prezzo a termine | forward price | Il prezzo fissato oggi per una consegna futura: non è una previsione. | 107 | 5-1 |
| parità put-call | put-call parity | La regola che lega i prezzi di call e put con lo stesso prezzo scritto e la stessa data. |  | 6-1 |
| delta | delta | Quanta azione serve per rifare un'opzione. | mezza | 6-2 |
| replica | replication | Il modo di rifare il risultato di un'altra cosa, per esempio un indice o un'opzione. | mezza azione e un prestito | 6-2 |
| CDS | credit default swap | Contratto in cui paghi ogni anno, e se un certo debitore non paga ricevi quello che manca. | 2% di 500.000 € = 10.000 € l'anno | 7-1 |
| evento di credito | credit event | I casi, scritti nel CDS, che fanno scattare il pagamento. |  | 7-1 |
| quota recuperata | recovery rate | La parte di un prestito che torna indietro dopo l'insolvenza. | 45 ogni 100 | 7-1 |
| CDS scoperto | uncovered (naked) CDS | CDS comprato da chi non ha niente da proteggere. |  | 7-2 |
| cambio a termine | currency forward | Cambio tra due monete fissato oggi, per uno scambio che si farà dopo. |  | 8-1 |
| speculare | speculation | Prendersi un rischio che non avevi, per guadagnare se il prezzo si muove come pensi. | 200 bici coperte di troppo | 8-1 |
| rischio di base | basis risk | Il rischio che il tuo prezzo e quello del contratto si muovano in modo diverso. | +18 e +25 | 8-2 |
| cassa di compensazione | clearing house, CCP | Società che si mette tra chi compra e chi vende, e garantisce i pagamenti. | qui per intero | 8-3 |
| compensazione dei debiti | netting | Cancellare debiti e crediti opposti e pagare solo la differenza. | 100 − 80 = 20 | 8-3 |
| esposizione netta | net exposure | Quello che resta a rischio dopo aver tolto le parti che si compensano. | 800.000 − 300.000 = 500.000 dollari | 9-1 |

**Parole che cambiano significato: avvisa sempre.** *Margine* in Ba1-6-2 è quello che avanza a fine mese; qui è un deposito. *Base* in Ba1-1-2 è il prezzo di partenza; qui è una differenza. *Recupero* in Ba2-2-1 è il guadagno per tornare in pari; quanto torna di un debito si dice **quota recuperata**. *Premio* in Ba1-7-1 è quello della polizza: l'idea è la stessa. *Comprare e vendere* un future non vuol dire avere la merce.
**Richiami utili**: valore attuale (Nu1-1-1), tasso di riferimento ed Euribor (Ba2-7-1), tasso di cambio (Ba2-7-2), punti base (Ba2-8-3), indice (Ba2-8-4), vendere allo scoperto (Az1-9-1), telefonata del broker (Az1-9-2).

## 4. Fatti controllati

| Che cosa | Valore | Data | Fonte | Lezioni | Rivedere |
|---|---|---|---|---|---|
| Future sull'indice italiano FTSE MIB: quanto vale un punto | grande (FIB) 5 €, mini 1 €, micro 0,20 € | pagine lette nel dicembre 2026 | [Euronext](https://live.euronext.com/en/resources/contracts-specifications/index-futures-ftse-mib) · [mini](https://www.borsaitaliana.it/derivati/specifichecontrattuali/minifib.en.htm) · [micro](https://www.borsaitaliana.it/derivati/specifichecontrattuali/microfuturesftsemib.en.htm) | 2-3, 2-1 | ogni anno |
| Quanto si muove il prezzo a ogni scatto | 5 punti: 25 € · 5 € · 1 € | come sopra | come sopra | 2-3 «A fondo» | ogni anno |
| Scadenze e chiusura | terzo venerdì del mese di scadenza; si chiude in denaro, non in azioni | come sopra | [Borsa Italiana, mini future](https://www.borsaitaliana.it/borsa/glossario/mini-future-su-indice.html) | 2-3 | ogni anno |
| Livello del FTSE MIB | circa 51.190 punti: un mini vale circa 51.190 €, un micro circa 10.240 €, un FIB circa 256.000 € | chiusura 23/12/2026 | [Money.it](https://www.money.it/piazza-affari-chiude-in-rialzo-ftse-mib-23-12-2026) · [Euroborsa](https://euroborsa.it/borse-rally-natale-piazza-affari-ftse-mib-massimi-novembre-23-dicembre-2026.aspx) | 2-3 | prima di pubblicare |
| Deposito richiesto per tenere il future più giorni | almeno il 7% circa del valore; un broker indica da 7% a 30%. Lo fissa la cassa, il broker può chiedere di più | articolo del 2020; guida di un broker senza data | [Borsa Italiana](https://www.borsaitaliana.it/notizie/sotto-la-lente/i-future-sugli-indici-azionari-di-piazza-affari.htm) · [guida di un broker](https://help.finecobank.com/it/mercati-e-trading/futures.html) | 2-3: chiamalo «deposito d'esempio» | prima di pubblicare |
| Quanto può perdere chi ha un future sull'indice | chi vende: senza limite. Chi compra: fino al valore intero del contratto, più i costi | documento informativo ufficiale | [Borsa Italiana, documento del FIB](https://www.borsaitaliana.it/derivati/kids/kiditakfib-f.pdf) | 2-3 | ogni anno |
| Peggior giornata del FTSE MIB | −16,92% | 12/3/2020 | [Il Sole 24 Ore](https://en.ilsole24ore.com/art/12-march-2020-1692percent-covid-AGTuUPyD) · [Forbes Italia](https://forbes.it/2020/03/12/borsa-italiana-oggi-ftse-mib-azioni-in-calo-del-9-per-cento-per-coronavirus-e-misure-bce/) | 2-3 | se arriva un record |
| Opzioni su azioni italiane: azioni per contratto | cambia da titolo a titolo: 100 (Generali, Ferrari), 500 (Enel, Eni, UniCredit, Stellantis), 1.000 (Intesa Sanpaolo). Il prezzo scritto è per **una** azione | pagina letta nel dicembre 2026 | [lotti opzioni](https://www.borsaitaliana.it/borsa/derivati/specifichecontrattuali/lottiminimiopzionisuazioni.html?lang=en) · [lotti future](https://www.borsaitaliana.it/borsa/derivati/specifichecontrattuali/lottiminimifuturessuazioni.html?lang=en) | 3-1, 3-3 | ogni anno |
| Quando si usa un'opzione su azioni italiane | di tipo americano: in ogni momento, con consegna delle azioni. Di tipo europeo: solo alla fine | come sopra | [Borsa Italiana](https://www.borsaitaliana.it/derivati/specifichecontrattuali/stockoptions.htm) | 3-1, 6-1 | ogni anno |
| Chi garantisce gli scambi in Borsa | Euronext Clearing: è la Cassa di Compensazione e Garanzia con un nome nuovo, stessa società | 2026 | [Euronext](https://www.euronext.com/it/post-trade/ccg) | 8-3, 2-1 | ogni anno |
| Chi paga se un membro della cassa salta | 1 il suo deposito; 2 la sua quota del fondo comune; 3 soldi della cassa; 4 le quote degli altri membri, in proporzione | regolamento 2025, più volte aggiornato nel 2026 | [regolamento](https://www.euronext.com/sites/default/files/2025-10/01%20Regulations_ENX%20CLEARING_27102025_WITH%20EVIDENCE.pdf) · [avviso sui rischi](https://www.euronext.com/sites/default/files/2024-03/Euronext%20Clearing%20-%20Risk%20Disclosure.pdf) | 8-3 «A fondo» | ogni anno |
| Privati che perdono con i CFD | 74–89% dei conti al dettaglio; in media da 1.600 a 29.000 € persi per cliente | analisi delle autorità nazionali UE, **2018**: ultimo dato d'insieme ufficiale trovato | [ESMA](https://www.esma.europa.eu/press-news/esma-news/esma-adopts-final-product-intervention-measures-cfds-and-binary-options) · [decisione UE 2018/796](https://eur-lex.europa.eu/eli/dec/2018/796/oj/eng) | 2-3 | se ESMA o Consob ne pubblicano uno nuovo |
| Limiti ai CFD per i privati | leva massima 30 (cambi principali), 20 (indici principali, oro), 10 (altre materie prime), 5 (azioni), 2 (cripto). Avviso con la % di chi perde, chiusura automatica, saldo mai sotto zero, niente bonus | Consob li ha resi permanenti nel 2019 | [Consob, delibera 20976](https://www.consob.it/documents/1912911/1937993/d20976.pdf/4b9c576d-4b82-4d9a-d008-7aa2c452b57c) · [ESMA](https://www.esma.europa.eu/press-news/esma-news/esma-agrees-prohibit-binary-options-and-restrict-cfds-protect-retail-investors) | 2-3 | ogni anno |
| «Perpetual future» offerti ai privati | ESMA: conta come funzionano, non come si chiamano. Se sono CFD valgono gli stessi limiti | 24/2/2026 | [ESMA](https://www.esma.europa.eu/press-news/esma-news/esma-reminds-firms-their-obligations-under-cfd-product-intervention-measures) | 2-3 «A fondo» | ogni anno |
| Tasse sui guadagni da derivati | 26%. Le perdite si tolgono da guadagni dello stesso tipo, entro il quarto anno dopo (non dai guadagni di fondi ed ETF: vedi `regole-mercati.md`) | in vigore | [Agenzia delle Entrate, circ. 19/E 2014](https://www.agenziaentrate.gov.it/portale/documents/20143/298850/Circolare+n19E+del+27+giugno+2014_Cir19e+del+27+06+14.pdf/429c76f6-6236-4071-79ae-65af4aadd134) · [guida 2026](https://fiscoinvestimenti.it/tassazione-opzioni-derivati-2026/) | 2-3, 3-1 | a ogni legge di bilancio |
| Tassi della BCE | depositi 2,75%, rifinanziamento principale 2,90%, marginale 3,15% (+0,25) | decisione 17/12/2026, dal 23/12 | [BCE](https://www.ecb.europa.eu/press/pr/date/2026/html/ecb.mp261217~97b834c192.it.html) | 4-1 | a ogni riunione |
| Euribor | 3 mesi 2,948% · 6 mesi 3,156% · 12 mesi 3,368% | 23/12/2026 | [MutuiOnline](https://www.mutuionline.it/news/aggiornamento-tassi/00049420-aggiornamento-tassi-mercoledi-23-dicembre-2026.asp); il 22/12 torna con [euribor-rates.eu](https://www.euribor-rates.eu/it/tassi-euribor-aggiornati/) | 4-1, 4-2, 9-2 | prima di pubblicare |
| Tasso fisso per gli scambi (IRS o Eurirs) | 10 anni 3,37% · 20 anni 3,45% · 30 anni 3,34% | 23/12/2026 | [MutuiOnline](https://www.mutuionline.it/news/aggiornamento-tassi/00049420-aggiornamento-tassi-mercoledi-23-dicembre-2026.asp) | 4-1, 4-2. Il 3% delle lezioni è credibile, un po' sotto oggi | prima di pubblicare |
| Dollaro | 1 € = 1,0678 $, cioè 1 $ = 0,9365 € | 23/12/2026 | riferimento BCE riportato da [EFE/Swissinfo](https://www.swissinfo.ch/spa/el-euro-baja-ante-la-publicaci%c3%b3n-de-datos-econ%c3%b3micos-de-ee%2euu%2e-en-v%c3%adspera-de-nochebuena/92590421); conferma [Milano Finanza](https://www.milanofinanza.it/news/euro-sotto-1-07-il-dollaro-attende-il-deflatore-usa-202612230825161918) | 8-1, 9-1, 9-2 | prima di pubblicare |
| Assicurarsi per 5 anni contro il mancato pagamento dell'Italia | circa 65 punti base: 0,65% l'anno, cioè 65 € ogni 10.000. Le due fonti dicono 64 e 66,9 | 20/10/2026 | [Investire Oggi](https://www.investireoggi.it/spread-francia-italia-al-massimo-storico-di-35-punti/) · [finews, dati Bloomberg](https://www.finews.com/news/english-news/74115-credit-default-swaps-cds-france-spain-germany-eurozone-swiss-franc-euro-exchange-rate) | 7-1 | prima di pubblicare |
| Lo stesso, per la Francia | 79–87 punti: più dell'Italia | 20/10/2026 | come sopra | 7-1 | prima di pubblicare |
| CDS su uno Stato senza averne il debito o un rischio legato | vietato nell'UE a chi **compra** protezione | si applica dal 1/11/2012 | [Regolamento UE 236/2012, art. 4 e 14](https://eur-lex.europa.eu/legal-content/IT/ALL/?uri=CELEX:32012R0236) · [ESMA](https://www.esma.europa.eu/sites/default/files/library/2015/11/2012-572.pdf) | 7-2 | ogni anno |
| Enti locali italiani e derivati: quanti | oltre 600 enti, più di 1.000 contratti, 35–37 miliardi di nozionale | fine 2008 | [Benini 2011](https://www.dirittobancario.it/wp-content/uploads/sites/default/files/allegati/benini_n.2011.pdf) · [Canitano e Racca 2019](https://iris.uniroma1.it/retrieve/e3835320-c8cb-15e8-e053-a505fe0a3de9/Canitano-Racca_derivati-di-regioni_2019.pdf) | 4-1 | è storia |
| Enti locali e derivati: la regola di oggi | vietato firmarne di nuovi, con poche eccezioni (per esempio chiuderli prima). Divieto provvisorio dal 2008, definitivo dal 2014 | in vigore | [MEF](https://www.dt.mef.gov.it/it/debito_pubblico/enti_locali/nota_esplicativa/) · art. 62 DL 112/2008, legge 147/2013 comma 572 | 4-1 «A fondo» | ogni anno |
| Chicago | primo contratto a termine conosciuto: 13/3/1851, mais. Regole su depositi e consegna: 13/10/1865 | storia | [CFTC](https://www.cftc.gov/About/HistoryoftheCFTC/history_precftc.html) · [farmdoc](https://farmdoc.illinois.edu/assets/meetings/nccc134/conf_2009/pdf/confp06-09.pdf) | 1-1, 2-1 | no |

## 5. Storie vere

| Cap. | La storia in due righe | Perché serve | Fonte |
|---|---|---|---|
| 1 | Osaka, 1730: il governo giapponese autorizza a Dojima un mercato dove si fissa oggi il prezzo del riso di domani. È considerato il primo mercato organizzato di questo tipo | I contratti a termine nascono dai raccolti, non dalle banche | [Borsa giapponese](https://www.jpx.co.jp/dojima/en/) |
| 2 | Londra, 8/3/2022: il nichel supera i 100.000 $ a tonnellata, più del doppio della sera prima. Un grande produttore che aveva venduto a termine fatica a versare i depositi. La Borsa cancella gli scambi del giorno e chiude il nichel per 8 giorni. Nel 2025 prende 9,2 milioni di sterline di multa | Anche chi ha il metallo può restare senza contanti | [FCA](https://www.fca.org.uk/news/press-releases/first-fca-enforcement-action-and-fine-against-recognised-investment-exchange) · [Mining.com](https://www.mining.com/web/the-18-minutes-of-trading-chaos-that-broke-the-nickel-market/) |
| 3 | Nessuna: basta il conto | | |
| 4 | Cattolica: tra 2003 e 2004 il Comune firma tre swap con una banca, due con soldi subito in cassa. Il 12 maggio 2020 la Cassazione a Sezioni Unite (n. 8770) dice due cose: se il contratto pesa sul debito del Comune serve il voto del consiglio comunale, e chi firma deve conoscere valore di mercato, costi nascosti e scenari | I soldi all'inizio non sono un regalo: sono un debito | [sentenza](https://www.dirittobancario.it/art/le-sezioni-unite-sui-derivati-degli-enti-pubblici-sentenza-n-8770-del-12-maggio-2020) · [commento](https://www.filodiritto.com/gli-swaps-gli-enti-pubblici-costituiscono-una-forma-di-indebitamento) |
| 5 | 20/4/2020: il future sul petrolio americano con consegna a maggio chiude a −37,63 $ al barile, da +17,73. Domanda crollata e paura di non avere dove metterlo | Il magazzino entra nel prezzo a termine. Se non c'è posto, si paga chi porta via il petrolio | [CFTC](https://www.cftc.gov/PressRoom/PressReleases/8315-20) · [EIA](https://www.eia.gov/TodayinEnergy/detail.php?id=43495) |
| 6 | Nessuna: basta il conto | | |
| 7 | Grecia, marzo 2012: il 9 si riconosce l'evento, il 19 l'asta fissa 21,5 ogni 100. Chi aveva protezione riceve 78,5 | Passo per passo: evento, asta, pagamento | [ISDA](https://www.isda.org/2012/03/19/isda-emea-determinations-committee-cds-auction-relating-to-the-hellenic-republic/) · [CNN](https://money.cnn.com/2012/03/19/markets/greece-cds-payouts/) |
| 8 | Barings, 1995: un dipendente a Singapore nasconde perdite su contratti non autorizzati. Al 27 febbraio sono 827 milioni di sterline, 927 dopo aver chiuso tutto. La banca è venduta per 1 sterlina | Chi dice «copro» e chi scommette si distinguono solo dai contratti che hanno in mano | [Banca centrale australiana](https://www.rba.gov.au/publications/bulletin/1995/nov/1.html) · [Parlamento britannico](https://api.parliament.uk/historic-hansard/commons/1995/jul/18/barings) |
| 9 | Ryanair, primavera 2020: aveva bloccato il prezzo del carburante per voli che il Covid ha cancellato. Segna 353 milioni di euro di costo, tolte le tasse | Si copre quello che si userà davvero. Se il volume cala, la copertura diventa scommessa | [Ryanair, conti 2020](https://investor.ryanair.com/wp-content/uploads/2020/05/Ryanair-FY20-Results.pdf) |

## 6. Errori da non scrivere

| Si legge in giro | Perché non va | Scrivi così |
|---|---|---|
| «I derivati sono scommesse» | Dipende da chi firma e che cosa ha già | «Lo stesso contratto toglie un rischio a uno e può darlo a un altro» |
| «Con i derivati si perde al massimo quello che si mette» | Vale solo per chi **compra** un'opzione, e per i CFD dei privati (saldo del conto) | Usa la tabella del capitolo 2 |
| «Il margine è il prezzo del future» | È un deposito | «Con 3.500 € di deposito hai un contratto da 50.000» |
| «Un derivato è sempre a somma zero» | Tra le due parti sì, prima di costi. Nel complesso ognuno può stare meglio | «I 300 € che uno risparmia sono quelli che l'altro non prende. Tutti e due sapevano il prezzo prima» |
| «La copertura ha fatto perdere soldi» | Guarda solo metà dei conti | «Il contratto è costato 2.000, la fornitura è costata 2.000 in meno» |
| «Coprirsi elimina il rischio» | Restano chi non paga, il deposito da versare, la quantità sbagliata, il prezzo diverso | «Toglie *quel* rischio» |
| «Il prezzo a termine è la previsione del mercato» | Per le cose che si conservano viene da interessi e costi | «È il prezzo di oggi più il costo di aspettare» |
| «La put garantisce che non perdi» | Resta la distanza dal prezzo scritto, più il premio, e la data finisce | «Al peggio perdi 7 €, fino a quella data» |
| «Se la eserciti hai guadagnato» | Il premio è già speso | «Usandola recuperi una parte» |
| «Lo swap cambia il prestito» | Il prestito resta com'è. Si aggiunge un secondo contratto | «I due contratti insieme fanno un tasso fisso» |
| «Il CDS è un'assicurazione» | Somiglia, ma non devi avere un danno e non è una polizza | «Funziona come una protezione, con regole diverse» |
| «L'Europa vieta i CDS nudi» | Solo su Stati, e solo a chi compra. Con possibili sospensioni | «Su uno Stato no, su un'azienda sì» |
| «Se il rating scende, il CDS paga» | Paga solo per gli eventi scritti nel contratto | «Un voto più basso cambia il prezzo del CDS, non lo fa pagare» |
| «CDS a 65 punti = 0,65% di probabilità di fallire» | Conta anche quanto si recupera, e chi vende vuole un compenso | «Costa lo 0,65% l'anno» |
| «Con la cassa di compensazione nessuno rischia» | Riduce e concentra il rischio | «Se uno salta, paga prima con i suoi depositi» |
| «Il petrolio nel 2020 era gratis» | Solo il future di maggio 2020 sul greggio americano; il Brent, quello di Londra, chiuse intorno a 26 $ ([Baker Institute](https://www.bakerinstitute.org/research/april-20-wti-at-37-brent-at-26-what-happened-what-comes-next-the-stories-that-will-be-told)) | «Quel contratto, quel giorno» |
| «Il 74–89% perde con i derivati» | Il dato è sui CFD dei privati, raccolto nel 2018 | «Con i CFD, tra 74 e 89 conti su 100 (ESMA, 2018)» |
| «L'avviso dice 75%: ho una probabilità su quattro» | Dice quanti conti di quel broker hanno perso, non la tua probabilità | «75 conti su 100 sono andati in perdita con quel broker» |

Nella vita vera: mai il nome di un broker o di un prodotto da comprare. I nomi in questa mappa servono solo come fonte.

## 7. Non verificato

- **Deposito di oggi per i future sul FTSE MIB.** Nessuna tabella ufficiale con data. Una pagina non datata indica 6.023 € per il mini. Usa «deposito d'esempio».
- **Percentuale nuova di privati che perdono con i CFD.** Nessun dato d'insieme ESMA o Consob dopo il 2018. Gli avvisi dei singoli broker nel 2026 vanno da circa 50% a 82%, ma i siti di confronto si contraddicono: non citarli.
- **CDS di dicembre 2026** su Italia e Francia: il dato più recente è del 20 ottobre.
- **Quanto costa oggi assicurarsi contro un'azienda.** Trovati solo gli indici europei di fine 2025: 51 punti le aziende solide, 244 quelle fragili ([S&P](https://www.spglobal.com/spdji/en/documents/commentary/market-commentary-fixed-income-index-products-annual-report-2025.pdf)), fonte unica. A novembre 2026 S&P scrive che le fragili sono salite, senza la cifra. Il 2% di 7-1 è un esempio inventato per un'azienda fragile.
- **IRS a 2 e 5 anni**: valori non trovati.
- **Alluminio di oggi.** Le fonti di metà dicembre 2026 vanno da 2.693 a 3.071 $ a tonnellata. I 2.000 € delle lezioni sono inventati, più bassi di oggi: scrivilo.
- **Derivati ancora in mano agli enti locali nel 2025–2026**: numero e valore non trovati. Neanche le cifre in euro del caso Cattolica: non scriverle.
- **Imposta sulle transazioni (Tobin tax) sui derivati**: è una cifra fissa a scaglioni, ma gli importi non sono confermati. Vale quello che dice `mappe/regole-mercati.md` (parte sull'imposta sulle transazioni). Non dare importi.
- **Quanti bushel nel contratto di Chicago del 1851**: i 3.000 vengono da una fonte debole. Non scriverli.
- **Nichel**: valore degli scambi cancellati, 12 o 13,4 miliardi di dollari secondo la fonte. Non scriverlo.
