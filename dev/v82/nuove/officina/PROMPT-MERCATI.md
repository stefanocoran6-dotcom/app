# Il prompt di Mercati

Vale per tutti i corsi dell'area «Mercati»: Azioni (Az), Obbligazioni (Ob), Fondi ed ETF (Fo), Derivati (De), Alternativi (Al). Si legge **dopo** `AUTORI.md`, che resta il metodo. Qui c'è quello che serve in più quando si parla di investimenti.

> «Sempre spiegazioni dettagliate e fatte bene. La gente deve imparare, e devi pensare che non tutti conoscono le cose.»

È la regola che vince su tutte le altre. Se devi scegliere tra una lezione più corta e una più chiara, scegli la più chiara. Nel dubbio c'è un passo in più.

---

## 1. Per chi scrivi

Una persona sveglia che ha dei risparmi e un po' di paura. In banca le hanno detto «fondo bilanciato», alla radio «spread», un amico «opzioni», un video «cripto». Ha annuito e non ha capito. Non ha mai comprato niente, oppure ha comprato qualcosa senza sapere che cosa.

Non vuole una definizione. Vuole tre cose:

1. **capire che cosa ha davanti** (che cosa compro, da chi, perché esiste);
2. **sapere che cosa può succedere ai suoi soldi**, nel caso buono e in quello cattivo;
3. **saper leggere** la pagina vera: la schermata della banca, la scheda di un BTP, il documento di un fondo, un titolo di giornale.

Ogni lezione finisce con una frase che deve essere vera: **«Adesso, davanti a …, so …»**. Per esempio: «davanti alla scheda di un'obbligazione so quanto mi rende davvero». Scrivila per prima, nel tuo foglio di appunti. Se non riesci a scriverla, la lezione non ha ancora uno scopo.

---

## 2. Che cosa non va nelle lezioni di oggi

Righe vere, prese dall'app com'è adesso.

| Oggi si legge | Perché chi parte da zero si perde |
|---|---|
| «ETF comprabile a 101 con patrimonio netto stimato per quota di 100. A che premio compri?» | Tre parole nuove nella prima riga, e la domanda arriva prima di qualunque spiegazione |
| «Il forward obbliga entrambe le parti. Moltiplica la differenza di 200 per dieci.» | È tutta la spiegazione. Non dice che cos'è un forward, chi lo firma, perché |
| «Il contratto più caro del prezzo corrente può perdere valore avvicinandosi alla consegna. Questa curva è in contango.» | Il perché manca, e il nome difficile sta al posto del perché |
| «Il contratto obbligazionario, o indenture, identifica debitore, importo, scadenze, pagamenti, eventuali garanzie e rimedi.» | Un elenco non è una spiegazione: nessun esempio, nessuna persona, nessun euro |

I cinque difetti, in una riga: **domanda a freddo, spiegazione dopo e in due righe, parole usate prima di essere dette, nessun «a che serve», nessun legame con quello che si vede davvero.** Nelle lezioni nuove non ne deve restare neanche uno.

---

## 3. Le sei domande

Sono il filo di tutta l'area. Chi le impara può giudicare da solo qualunque cosa gli propongano, anche una che nell'app non c'è.

1. **Che cosa ho in mano?** Che diritto compro, scritto su quale contratto, verso chi.
2. **Da dove vengono i soldi che posso guadagnare?** Chi me li paga, e perché dovrebbe.
3. **Quanto posso perdere?** Nel caso peggiore che è già successo a qualcuno, in euro.
4. **Quanto mi costa, tutto compreso?** Commissioni, differenza tra prezzo di acquisto e di vendita, costi ogni anno, tasse.
5. **Quando e come riprendo i soldi?** Una data, un mercato, un permesso da chiedere.
6. **Chi c'è dall'altra parte, e che cosa ci guadagna?**

Come si usano:

- **Ogni lezione risponde per intero ad almeno una** delle sei, con parole e numeri. Non serve nominarla: serve che la risposta ci sia.
- **La prima volta che uno strumento compare in un corso** (azione, obbligazione, quota di un fondo, ETF, contratto a termine, opzione, quota di un fondo privato, token) le sei domande hanno tutte una risposta corta entro la fine di quel capitolo.
- Il **caso finale** del corso le fa usare a chi studia, su una proposta che non ha mai visto.

---

## 4. La scala di una lezione

`AUTORI.md` dice come si scrive un passo. Questo è l'ordine in cui le cose arrivano, in «Capisci». Gradini saltati = lezione da rifare. Un gradino può essere un passo o due, mai mezzo.

1. **Il problema.** C'era qualcuno che voleva una cosa e non poteva averla. Velonda deve pagare un capannone; Nora ha 100 € al mese; il contadino ha paura che il prezzo scenda. Lo strumento esiste perché risolve quel problema: dillo prima di dire come si chiama.
2. **Chi dà che cosa a chi, e quando.** Segui i soldi: oggi esce questo, tra un anno torna quello. Se i soldi li prende qualcuno nel mezzo, si vede.
3. **In piccolo.** 100 €, un anno, una persona. Tutte le righe.
4. **Il nome.** Solo ora la parola tecnica, con la sua definizione corta. Poi l'inglese, se è quello che si legge sugli schermi.
5. **Il caso vero.** Gli stessi passaggi, con i numeri del titolo.
6. **Che cosa può andare male.** Quanto, a chi, e chi se n'è già accorto a sue spese. Mai una lezione in cui si vede solo il caso buono.
7. **Dove lo vedi.** La riga della schermata o del documento, con le parole che ci sono scritte lì.
8. **La risposta alla domanda d'inizio**, con il numero.

---

## 5. Prima e dopo

**Oggi:**

> Velonda si impegna a comprare 10 tonnellate a 2.000 € ciascuna. A scadenza il prezzo è 1.800. Differenza rispetto al mercato?
> Il forward obbliga entrambe le parti. Moltiplica la differenza di 200 per dieci.

**Come si fa:**

> **Le bici sono di alluminio, e l'alluminio cambia prezzo.** Velonda, la nostra azienda inventata, fa biciclette. Tra sei mesi le serviranno 10 tonnellate di alluminio. Oggi una tonnellata costa 2.000 €. Quanto costerà allora non lo sa nessuno.
> `#se il prezzo resta uguale|10 × 2.000|20.000 €`
>
> **Se il prezzo sale, il guadagno sulle bici sparisce.** Velonda ha già promesso ai negozi quanto costeranno le bici. Non può chiedere di più. Se una tonnellata va a 2.600 €, paga la differenza lei.
> `#a 2.600 € la tonnellata|10 × 2.600|26.000 €`
> `#in più|26.000 − 20.000|6.000 €`
>
> **Dall'altra parte c'è chi ha la paura opposta.** Un'azienda produce alluminio e lo deve vendere. Teme che il prezzo scenda. Le due si trovano e scrivono: tra sei mesi, 10 tonnellate, 2.000 € l'una.
>
> **Un prezzo deciso oggi, uno scambio che si fa dopo: è un contratto a termine.** In inglese è *forward*. È uno dei **derivati**: contratti che valgono di più o di meno secondo il prezzo di un'altra cosa. Qui l'altra cosa è l'alluminio.
>
> **Sei mesi dopo il prezzo è sceso a 1.800 €.** Chi compra oggi al mercato paga meno. Velonda no: ha firmato, e la firma vale per tutti e due.
> `#con il contratto|10 × 2.000|20.000 €`
> `#al mercato|10 × 1.800|18.000 €`
> `#Velonda paga in più|20.000 − 18.000|2.000 €`
>
> **Ha sbagliato? No.** Non voleva indovinare il prezzo. Voleva sapere sei mesi prima quanto avrebbe speso, per non rischiare quei 6.000 €. I 2.000 € sono il risparmio a cui ha rinunciato in cambio.

Sono sei passi al posto di uno. È la misura giusta.

---

## 6. Regole che valgono solo qui

**Soldi veri**

- Ogni guadagno dice se è **prima o dopo** costi e tasse. Se una lezione parla di quanto rende qualcosa a una persona, almeno una volta si arriva a quello che resta in tasca.
- Ogni rendimento dice **in quanto tempo** e **in che moneta**.
- Accanto a un risultato buono ce n'è uno cattivo con la stessa cura: stessi passaggi, stesso spazio nella figura.
- I dati del passato hanno chi li ha misurati, da quando a quando, e la frase che dice che cosa **non** promettono.
- Mai «conviene comprare», mai il nome di un prodotto in vendita. Si insegna a giudicare, la scelta è di chi legge.
- Leva, derivati, vendite allo scoperto, cripto: la perdita più grande possibile si dice **prima** del guadagno.

**Parole**

- Una sola definizione per parola in tutta l'area: sta in `mappe/parole-mercati.md`. Nella lezione si ridice in mezza frase, con le stesse parole.
- Al massimo **due parole nuove** per lezione (tre nei corsi avanzati). Le altre o sono già state spiegate prima nel corso, e si richiamano in mezza frase, o non servono.
- Prima l'italiano, poi l'inglese che si legge sugli schermi. Se in Italia si usa solo l'inglese (ETF, spread, rating), si spiega che cosa vuol dire.
- Le parole che sembrano normali e qui vogliono dire un'altra cosa si segnalano sempre: *premio*, *base*, *sottostante*, *posizione*, *corto*, *esposizione*, *liquido*, *rischio*, *valore*.

**Numeri**

- Numeri tondi nel caso in piccolo, credibili nel caso vero: tassi, prezzi e commissioni come quelli di oggi. Li trovi con fonte e data in `mappe/<corso>.md`.
- I personaggi hanno i loro numeri in `PERSONAGGI.md`.
- Un conto che nella vita non farebbe nessuno a mano si spiega in piccolo, poi si dice chi lo fa per te e dove si legge il risultato.

**Figure**

- La figura fa vedere **i soldi che si muovono** o **la risposta**: chi paga chi, quanto resta, che cosa succede se il prezzo cambia.
- Quando esiste una pagina vera che chi studia incontrerà (libro degli ordini, scheda di un titolo, documento di un fondo, estratto conto), la si disegna noi, con nomi inventati, e si accende la riga di cui si parla. Ci sono tre figure fatte apposta, spiegate in `LEGGIMI.md` sotto «Figure nate per i mercati»: il libro degli ordini, il grafico di guadagno e perdita, la pagina di un'app o la scheda di un titolo.
- Il caso buono e quello cattivo stanno nella stessa figura, alla stessa scala.

**Capitolo**

- La prima lezione è la più facile: chiunque deve poter rispondere alla prima domanda con il buon senso.
- L'ultima chiude con una decisione o con un documento da leggere.
- Al massimo una storia vera per capitolo: nome, anno, cifra, fonte. Serve a far vedere che è successo davvero, non a fare colore.

---

## 7. Prima di dire «fatto»

Oltre alle cinque voci di `AUTORI.md`, per ogni lezione rispondi sì a tutte:

1. Chi non ha mai sentito questa parola capisce **perché esiste** la cosa, prima di sapere come si chiama?
2. Si vede **chi paga chi e quando**?
3. C'è il caso cattivo, con il numero?
4. Si arriva a **quanto resta in tasca**, o si dice perché qui non serve?
5. C'è il posto vero dove lo si incontra?
6. Riesci a finire la frase «Adesso, davanti a …, so …»?
7. Un amico che non sa niente, letti solo i passi, saprebbe **rispiegarlo** a un altro?

---

## 8. Gli errori che tornano

Li hanno trovati, uno per uno, i lettori «da zero» e i professori sui capitoli dei Fondi e delle Azioni già scritti con questo prompt. Controlla questi per primi: sono quelli che chi scrive non vede.

| Che cosa succede | Com'era | Com'è adesso |
|---|---|---|
| **Un numero esce dal nulla** | «nel fondo ci sono 105.000 €», due righe dopo 100.000 | «il fondo compra altri 5.000 € di azioni, ancora da pagare», poi 100.000 + 5.000 |
| **Una percentuale salta un passaggio** | 200 × 0,95 | prima quanto si perde: 200 × 5% = 10 €; poi quanto resta: 190 € |
| **Un risultato resta lì** | «21,4% e 3,3%» | «di ogni 100 € guadagnati, il primo se ne tiene più di 21, il secondo poco più di 3» |
| **Una divisione o una media senza il perché** | 11 × 12 ÷ 2 = 66 mesi | in media ogni versamento aspetta 11 ÷ 2 = 5,5 mesi; i versamenti sono 12 |
| **Una parola usata prima di spiegarla**, soprattutto nella domanda d'inizio | commissioni, soci, punti, sottoscrivere | «quello che chiede la banca», «chi ha le loro azioni», «la distanza tra due percentuali» |
| **Due fatti in un passo solo** | il fallimento della banca e due garanzie diverse, insieme | un passo per garanzia, con la sua cifra |
| **Il conto non torna a chi lo rifà** | 9% ÷ 0,08% = 112 | 112,5. Se arrotondi, scrivi «circa», e il numero arrotondato è quello che poi si usa |
| **Un colore senza nome** | la parte arancione della barra | ogni colore ha la sua voce nella legenda, e ogni pezzo il suo numero |
| **L'esempio in più ripete la lezione** | stessi risultati, 10, 2,60 e 7,40 € | altri numeri, altra situazione, conto svolto fino in fondo. Lo stesso vale per «A fondo» e per «Portala fuori» |
| **Gli stessi numeri dappertutto** | gioco, domanda, prova corta e ultimo conto danno tutti 5% | quattro risultati diversi: chi ha capito il primo deve rifare il conto, non ricordarselo. Prima di consegnare mettili in fila e confrontali |
| **Il trucco per ricordare parla d'altro** | la pizza, il taxi | il gesto da fare davvero: «dividi la commissione per quanto metti» |
| **La consegna non dice quando hai vinto** | «Scegli il piano di Nora» | «Scegli il piano che a Nora costa meno, contando la banca e l'attesa» |
| **Manca chi paga anche quando va male** | si vede il costo solo nell'anno buono | «il fondo toglie i costi anche quando scende» |
| **Il finale si ferma prima della tasca** | 20 € di guadagno | tolto il 26% restano 14,80 €, e la commissione è ancora da togliere |
| **Manca il caso cattivo** | si vede solo quanto rende l'azienda con i debiti | un passo suo: «se chiude, i soci perdono tutti i loro 40 €» |
| **Una risposta sbagliata non dice l'errore** | «Guadagna 4,8» mostrava il conto giusto | il conto di chi sbaglia, 3.000 × 1.600, e che cosa ha dimenticato |
| **Alla domanda manca un dato**, o ha due risposte difendibili | «quanti abbonati restano?», senza dire se i nuovi sono rimasti | il dato è scritto nella domanda, e la risposta è una sola |
| **Il titolo svela la risposta** | «Il fatturato cresce e i negozi si svuotano» | «Vendite +18%: stai crescendo davvero?» |
| **La spiegazione non torna alla domanda d'inizio** | finisce parlando del settore | l'ultimo passo la ripete: «il settore vende il 20% in più, tu guadagni il 30% in meno» |
| **Una potenza scritta e basta** | 1,072 con un 20 piccolo | «si moltiplica per 1,072 venti volte», e in piccolo le prime due |
| **Un numero troppo piccolo per dire qualcosa** | lo 0,00125% dell'azienda | «una azione ogni 80.000» |
| **Una regola detta senza eccezioni** | «chi è in Borsa non può creare azioni a voto plurimo» | «di regola non può», con l'eccezione che conta e la fonte. Prima di scrivere sempre, mai, tutti, solo, chiediti chi potrebbe smentirti |
| **Un nome messo sulla grandezza sbagliata** | «30 milioni prima di interessi e tasse», ma erano anche prima degli ammortamenti | si dice che cosa è già stato tolto e che cosa no: ammortamenti, interessi, tasse, inflazione, dividendi |
| **Una data o un paese che manca** | «Buffett scrive nel 2007», «sul dividendo estero restano 62,90 €» | la lettera è sul 2007 e uscì nel 2008; il conto vale con una banca italiana |
| **La morale del gioco promette una strada sola** | «si vince costruendo poco e con il campo coperto», ma si vince anche senza | prova tutte le strade del gioco, poi scrivi la frase finale che resta vera in tutte |

Tre cose sulla forma: le etichette degli oggetti in apertura stanno sotto le 14 lettere, altrimenti gli oggetti si rimpiccioliscono; in apertura niente figura se il testo è già di quattro righe, perché la domanda la copre; una lezione può arrivare a 1.450 parole se ogni passo serve: non si toglie un passaggio per stare più corti.
