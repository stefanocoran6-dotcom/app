# Il prompt del livello università

Si legge **dopo** `AUTORI.md` (e dopo `PROMPT-MERCATI.md` se il capitolo è di Mercati). Quelle regole restano tutte. Qui c'è quello che serve in più per portare chi studia fino a un esame.

> «I capitoli non mi sembra che diano nozioni a livello universitario. Questa deve diventare un'app di riferimento per la finanza scolastica, qua si fanno solo cose troppo semplici.»

È il giudizio di chi ha voluto l'app, e ha ragione: fino a dicembre 2026 un capitolo solo su 269 arrivava al livello di un esame intero. La regola nuova è una:

**Si parte da zero e si arriva al compito d'esame, dentro la stessa lezione. Senza saltare un gradino.**

Non vuol dire scrivere difficile. Vuol dire andare più in alto con le stesse frasi corte. Il modello da copiare è `testi/az2_2.py` con `palestra/az2_2.py`: leggili prima di cominciare.

---

## 1. Per chi scrivi

La stessa persona di prima, qualche mese dopo. Ha fatto il corso base, oppure è iscritta a Economia e tra tre settimane ha l'esame. Il libro dice «si dimostra facilmente che». A lezione la dimostrazione è passata in quattro minuti. Vuole tre cose:

1. **capire da dove viene la formula**, riga per riga, e saperla rifare su un foglio bianco;
2. **risolvere il compito**, anche quando il testo cambia le carte: il dividendo già pagato, il dato in un'altra unità, la domanda al contrario;
3. **rispondere all'orale** quando il professore chiede «e se questa ipotesi non fosse vera?».

Prima di scrivere apri `mappe/esami/mappa-esami.md` e il file dei programmi del tuo esame. Per ogni argomento c'è il livello di oggi e quello che serve:

| Livello | Che cosa sa fare chi ha finito |
|---|---|
| 3 | usa la formula e dice quando non vale |
| 4 | la dimostra passo per passo e risolve un compito con le domande legate |
| 5 | in più confronta i modelli, cita chi li ha controllati sui dati, regge l'orale |

Per la triennale servono 4 quasi ovunque, per la magistrale 4 e 5.

---

## 2. Il capitolo

Da quattro a sei lezioni, poi l'esame. Ogni lezione fa salire di un gradino solo, e la formula di una serve in quella dopo.

1. **L'idea**: perché quella formula esiste, con la dimostrazione più semplice.
2. **La formula centrale**, dimostrata per intero, con le ipotesi dette prima.
3. **I tranelli del testo**: un compito svolto, con dove si perdono i punti.
4. **Da dove vengono i dati** che la formula prende per buoni.
5. **Che cosa dice al contrario**: dal prezzo alle attese, dal risultato alle ipotesi.
6. **Dove si rompe**: quanto è sensibile, che cosa hanno trovato gli studi, con la data.

Alla fine: **palestra** (da dodici a diciotto esercizi, da quattro a sei per livello), **caso** (un documento e cinque domande collegate) e **appello** (tre esercizi e due domande di teoria, con il tempo e il voto).

Una storia sola tiene insieme il capitolo. Per la finanza d'azienda è Velonda: i suoi numeri stanno in `PERSONAGGI.md` e nella mappa degli esami, e non si cambiano. Gli esercizi invece hanno sempre aziende e numeri diversi.

---

## 3. Una lezione alla volta

Dal 26 dicembre 2026 si lavora così: una lezione, la si mostra a chi ha voluto l'app, e si passa alla successiva solo quando convince. Il modello è la lezione 1 di `testi/az2_2.py`.

1. **Leggila come la vede chi studia**, schermata per schermata, e segna dove ti fermi: `capitolo.py Az2 2 foto 1`.
2. **Di' l'idea in una frase.** Se ne servono due, sono due lezioni. «Dentro ogni prezzo ci sono un dividendo e il prezzo dopo.»
3. **Trova la figura che è quell'idea**, non un grafico messo accanto. Un prezzo dentro l'altro è una matriosca: si apre, e dentro c'è un'altra bambola.
4. **La stessa figura torna in ogni schermata**: la apri nella spiegazione, la muovi nella prova, la ritrovi disegnata sopra ogni riga della dimostrazione, è nel testo del compito.
5. **I colori della figura sono quelli delle lettere.** In questa lezione P₀ è corallo, P₁ viola, i prezzi dopo blu, i dividendi gialli. Nelle formule si scrivono con `\E{…}`, `\C{…}`, `\A{…}`, `\B{…}`.
6. **Togli.** Quello che non serve all'idea va in palestra o in un'altra lezione.

Gli attrezzi: `fig('matrioska',…)` si apre un tocco alla volta, `fig('anni',…)` è la stessa con un cursore, `fig='A=o+B'` disegna una riga di dimostrazione, `tempo=dict(qui=…,vuoi='{r|p}',date=[…])` è la linea del tempo di un compito, `segni=[…]` spiega i simboli prima di cominciare, `dn="…"` è la frase che accompagna una riga con i numeri.

---

## 4. Le schermate

Una lezione si scrive con `U(...)` (gli attrezzi sono spiegati in cima a `ateneo.py`). Da cinque a nove schermate: comincia con la domanda, ha la spiegazione da zero, finisce con il formulario. Almeno una fra dimostrazione, compito svolto e limiti. Almeno una fra compito da fare e orale.

| Schermata | Attrezzo | Che cosa deve fare |
|---|---|---|
| Indovina | `stima`, `scommetti` | Una situazione con tutti i dati e una domanda che l'intuito sbaglia. Si capisce anche senza aver mai studiato |
| Capisci | `capisci` | La spiegazione da zero, con la figura. Vale tutto quello che c'è in `AUTORI.md`. Qui i passi possono arrivare a 48 parole |
| Supponi | `ipotesi` | Da due a cinque ipotesi. Di ognuna: che cosa dice e che cosa succede se è falsa. Poi il gioco: situazioni verosimili, quale ipotesi salta? |
| Dimostra | `dimostra` | Una riga alla volta: la formula, la regola che la permette, la frase che la spiega, la stessa riga con i numeri |
| Guarda | `svolto` | Un compito svolto come sul foglio, con le domande legate e «dove si perdono i punti» |
| Prova tu | `fai` | Un grafico da muovere, quando fa vedere una cosa che la formula nasconde |
| Svolgi | `tocca` | Un compito da fare: due o tre domande legate, numeri nuovi ogni volta |
| Critica | `limiti` | Le situazioni in cui la formula si rompe, e gli studi che l'hanno controllata, con anno e fonte |
| Esponi | `orale` | Due domande d'orale con i punti da 18, da 27 e da 30, una risposta da leggere e la domanda in più |
| Ricorda | `nome` | Il formulario: formula, simboli, i nomi d'esame in italiano e in inglese |

### La dimostrazione

- **Una riga fa una cosa sola.** Sostituire e raccogliere sono due righe. Se la frase ha bisogno di «e quindi», sono due righe.
- **La frase dice perché si può fare**, non che cosa si vede. «Divido per 1 − q. Posso farlo perché q non è 1: lo garantisce H3.»
- **Ogni riga ha la sua copia con i numeri.** Chi si perde con le lettere tocca «Con i numeri» e ritrova la stessa riga con 0,48 e 1,09.
- **Due o tre righe le sceglie chi studia** (`scegli`). Le sbagliate sono errori veri, e la risposta dice dove nasce lo sbaglio.
- **Ogni riga porta la sua prova** (`vale`): si calcola con almeno tre insiemi di numeri. Se non torna, la lezione non si costruisce.
- **Un'ipotesi non è una conseguenza.** Dove il ragionamento ne usa una, la riga lo dice: «per H3».
- **`ricorda`** è la dimostrazione in due o tre frasi: quello che uno si ripete prima di entrare in aula.

### Il compito

- Il testo si legge da solo: chi, quando, quanto, in che unità, prima o dopo le imposte, tra un anno o già pagato.
- **Le domande sono legate**, come all'esame: la risposta di una entra nell'altra. Se la prima è sbagliata, il motore riconosce il ragionamento giusto nelle altre.
- Ogni domanda riconosce **almeno due errori veri**, con il numero che ne esce e una frase che dice dove si è perso.
- Ogni risposta è rifatta per un'altra strada (`altra=`), di solito vivendo il problema anno per anno. `capitolo.py … esercizi` la controlla su 3.000 varianti.
- Con qualunque variante i numeri devono restare credibili: niente crescita sopra il rendimento, niente prezzi da 3.000 €, niente risposte che coincidono con un errore riconosciuto.

### La calcolatrice

È una sola per tutta l'app, quella di Rally, e la mette il motore. Chi scrive deve sapere quattro cose:

- **I numeri del testo, della domanda e della linea del tempo si toccano** e vanno nel conto. Quindi si scrivono in cifre, con la loro unità. Gli anni come 2026 non si toccano.
- **Aperta copre mezza pagina.** La domanda resta sempre intera, il testo sopra no: i dati che servono al conto stanno anche nel disegno, compreso quello che chi compra vuole guadagnare (`vuoi=`).
- **Un passo regalato e una risposta trovata diventano etichette** sopra lo schermo, con il loro nome. Nomi corti, al massimo cinque parole: «Il prezzo tra un anno».
- **√x, eˣ e ln prendono il numero appena scritto**, come sulla calcolatrice grande: 9 e poi √x dà √(9). Se davanti non c'è un numero aprono la parentesi, come sulla carta. Nei passi vanno bene tutti e due i modi.

### I limiti e gli studi

- Solo studi che esistono, con anno, autori e fonte. Si dice che cosa hanno trovato e su quali dati.
- **Se hai letto solo il riassunto, scrivi solo quello che c'è nel riassunto.** Niente percentuali prese da chi li cita.
- Dopo ogni studio: che cosa cambia per chi usa la formula.
- Se gli studiosi non sono d'accordo, si dice, con tutte e due le posizioni.

### L'orale

- La domanda è quella che farebbe un professore, non «parlami di».
- I punti sono frasi da dire, non titoli: «Se g raggiunge r, la somma non si ferma».
- La risposta da 30 si legge ad alta voce in meno di due minuti e tocca tutti i punti.
- La domanda in più è quella che divide un 27 da un 30, e ha la sua risposta.

---

## 5. Lo stile non cambia

Il livello sale, le parole no.

- Frasi fino a 32 parole, meglio 15. Indice Gulpease sopra 60 (il modello sta fra 76 e 84).
- Ogni simbolo si presenta prima di usarlo: «q, cioè quanto è grande ogni pezzo rispetto a quello prima». Ogni lettera vuol dire una cosa sola in tutto il capitolo.
- La stessa notazione dei libri italiani, e accanto il nome inglese che si trova sui testi della magistrale.
- Mai «si dimostra facilmente», «è ovvio», «banalmente», «come noto». Se è ovvio, ci vuole una riga sola: scrivila.
- L'esempio in piccolo resta anche qui, prima della formula.
- Una parola come «convergenza», «covarianza», «perpetuità» arriva **dopo** la cosa che descrive.

### Prima e dopo

**Com'era:**

> Il modello a crescita costante attualizza i dividendi con \(P_0=D_1/(r-g)\). Se r = 9%, g = 5% e il dividendo atteso è 0,48, il valore è 12.

**Com'è adesso:** nove righe di dimostrazione con lettere e numeri, quattro ipotesi da smontare, un compito con due domande legate, e solo alla fine la formula con il suo nome.

---

## 6. Quello che i lettori correggono sempre

1. **Il numero che spunta.** Anche in una dimostrazione: se scrivi ≈ 0,9633, la divisione sta nella riga prima.
2. **La data.** Un dividendo «pagato» o «da pagare», un valore di oggi o di tra un anno. È l'errore più comune dei compiti, e anche di chi li scrive.
3. **L'ipotesi nascosta.** Tasso uguale per tutti gli anni, debito senza rischio, imposte zero, utile reinvestito allo stesso rendimento. Se il conto la usa, la lezione la dice.
4. **Pesi e tassi che non vanno insieme.** Pesi a valori di mercato, tassi dopo le imposte, beta del debito quando il debito non è sicuro.
5. **La formula fuori dal suo caso.** Ogni volta che la usi, le ipotesi devono essere vere in quell'esempio.
6. **La risposta giusta più lunga delle altre**, oppure l'unica con la virgola.
7. **L'esercizio che ripete la spiegazione** con gli stessi numeri: si risponde a memoria.
8. **Lo studio citato per sentito dire.**

---

## 7. Come si consegna

```
python3 capitolo.py Az2 2             regole, conti, parole vietate, leggibilità
python3 capitolo.py Az2 2 gioca       lo gioca sul telefono, bene e male
python3 capitolo.py Az2 2 esercizi    ogni esercizio su 3.000 varianti
python3 capitolo.py Az2 2 testo       il capitolo intero da rileggere
python3 capitolo.py Az2 2 foto 3      le schermate della lezione 3
```

Si lavora in una bozza, senza toccare i file veri: `CENTCRAFT_BOZZA=<cartella con testi/, chiare/, palestra/>`. Si consegna quando i primi tre comandi finiscono con **0 guai**.

Poi il capitolo passa a quattro lettori: chi ha fatto solo il corso base, un professore che rifà ogni conto e ogni dimostrazione, uno studente che fa l'appello con carta e penna, chi controlla fonti e parole. Quando le correzioni sono dentro, il capitolo entra nell'app: una riga in `capitoli.txt`.
