# L'officina delle lezioni

Qui nascono le lezioni di Centcraft. Il sito sta nella cartella sopra questa, le lezioni si scrivono in `testi/`, un file per capitolo.

## Come si lavora

1. Scarica tutti i file dell'artifact «Programma Centcraft» in una cartella, con la stessa struttura. `lezioni.json` ha una riga per lezione: `k` corso, `c` capitolo, `i` numero, `t` titolo, `p` idea sbagliata, `s` numero che sorprende, `b` gioco, `u` parte a fondo, `w` se è già scritta.
2. Leggi `PROMPT.md`, poi un capitolo già fatto: `testi/ba2_4.py` è un buon modello.
3. Scrivi `testi/<corso>_<capitolo>.py` (con `racconto(…)`, l'ingresso del capitolo) e `chiare/<corso>_<capitolo>.py`.
4. `python3 costruisci.py Ba2` controlla e scrive `../testi/<corso>.json`. Finché ci sono «GUAIO» non va avanti. Gli «avviso» si guardano uno per uno.
5. `python3 leve.py` controlla che ogni leva parta falsa e abbia un punto d'arrivo vero.
6. `python3 collauda.py ba2-3 390` gioca le lezioni come uno studente. Aggiungi `sbaglia` per rispondere male. Prova anche 320 di larghezza.
7. `python3 formule.py ba2 390` cerca le formule troppo larghe per il telefono.
8. `python3 schermi.py ba2-3-1 giusto 14` e `python3 fondo.py ba2-3-1 5` fanno le foto da guardare, in `/tmp/s.jpg` e `/tmp/l.jpg`.
9. Pubblica solo i file cambiati: `testi/<corso>.json`, `lezioni.json`, `corsi.json`, i file nuovi in `officina/`.

Servono Python 3 con `playwright` e `pillow`.

## Gli attrezzi (`scrivi.py`)

`L(corso, capitolo, numero, passi..., piana=, tosta=, fondo=[perche, quandono, spiega], adesso=, scena=, vero=, serve=, fonti=[(testo, link)])`

- `stima(x, q, min, max, passo, giusto, vicino, unità, dopo, esito=)` scommessa con la barra
- `scommetti(x, q, [tre risposte], indice giusto, dopo, esito=)` scommessa a scelta
- `guarda(figura, x, altro, rally)`
- `fai(attività, x, meta, fatto, <gioco>)`
- `domanda(q, [(giusta,1),(sbagliata,perché)…], indizio, giusto)`; `d3(q, risposte, giusto, indizio)` per piana, tosta e «difendi»
- `nome(nome, x, [(etichetta, formula)], [(simbolo, spiegazione)], ritorno)` oppure `conto=` per mostrare la scommessa accanto al risultato
- `perche(titolo, [condizioni], [(formula, spiegazione) ×4], prova, limite)`, `quandono(titolo, x, [(caso, esito)], nota)`, `spiega(tre domande…, (domanda, formula, risultato, commento))`
- `ck(conto, numero)` ferma tutto se un numero scritto a mano non torna. Mettilo per ogni numero.

## I conti riga per riga

In qualsiasi testo una riga che comincia con `#` è un'operazione: `#che cos'è|il conto|il risultato`. Esempio:

    Il secondo anno il 5% si prende anche sugli interessi.
    #dopo un anno|1.000 × 1,05|1.050 €
    #dopo due anni|1.000 × 1,05^2|1.102,50 €
    #+in tutto|somma|2.152,50 €

- Nel conto si scrive come sul quaderno: `×  ÷  +  −  ^  %  ( )  ln( )  e^`. Diventa LaTeX da solo. L'esponente con un'operazione va tra parentesi: `1,03^(1 ÷ 12)`.
- `#+` è un totale; con `somma` al posto del conto somma le righe sopra, dall'ultimo totale in poi. Senza conto (`#il terzo, appena versato||1.000 €`) è un dato. Il solo testo (`#… e così via`) è un salto.
- `costruisci.py` rifà ogni riga con i numeri che si vedono, cifra per cifra. Se non torna si ferma.
- Con più di tre righe e nomi corti («tra 3 anni») nome, conto e risultato vanno su una riga sola.

Le spiegazioni stanno in `chiare/`. Oltre ai campi descritti in cima a `spiega.py` ci sono: `ft` il titolo del disegno, `dp`, `tp`, `pp` i passaggi della soluzione della domanda, di quella difficile e di quella corta, `fp` da dove escono i numeri dell'esercizio. Sono liste di (titolo, testo).

`python3 controlli/orfani.py Nu1 2 -v` elenca i numeri orfani: quelli che compaiono senza il conto che li fa nascere. Per i capitoli in `SPIEGATI` (in `costruisci.py`) devono essere zero, se no la costruzione si ferma. Senza argomenti conta tutto il corso: al 24 dicembre 2026 ne restano circa mille negli altri capitoli.

Negli stampi della palestra un passo può avere più righe: `(titolo, testo, [(che cos'è, formula, unità), …])`. `uno(tasso, volte)` e `fattore(tasso, volte)` scrivono da soli le tre operazioni di «1 € al mese per n mesi».

Le consegne degli esercizi si scrivono in `fai(att, x, meta, …)`: `meta` è la frase grande, `x` quello che serve sapere, `ob='più di 4 mesi'` l'obiettivo da tenere d'occhio. I capitoli di prima le hanno in fondo al file, con `consegna(…)`, che vale più di `fai`.

Nei testi: `**parola nuova**`, formule tra `\( \)`, `\A{} \B{} \C{} \D{}` colorano un numero come la lettera che gli corrisponde. Niente € dentro le formule.

## Un capitolo a livello d'esame

Modello: Nu1, 2. Quando è finito si aggiunge a `FINITI` in `costruisci.py`: da lì in poi i nomi d'esame sono obbligatori, i titoletti generici sono un errore e l'indice Gulpease deve stare sopra 70 (`gulpease.py`).

- `mappe/<corso>-<capitolo>.md`: tre programmi universitari, che cosa chiedono, che cosa mancava, dove l'abbiamo messo.
- `nome(…, esame=[(italiano, inglese)], libri=(formula, come si legge), regole=dict(anno, x=[frasi], fonti))`: i nomi d'esame, la notazione dei libri, le regole italiane con l'anno in cui valgono.
- `L(…, storia="Storia vera, dal 2000 al 2035")` mette la targhetta sulla prima schermata.
- `L(…, diversa="La trattativa", domanda=…, invito="…?")`: la stanza che esce dai cinque passi. Ha un passo solo, una domanda per i ripassi e un invito da mandare a un amico. Se serve un gioco nuovo ha un file suo in `../sito/`, come `patto.js`.
- `palestra/<corso>_<capitolo>.py`: dodici `stampo(…)`, un `caso(…)` con cinque domande e due `leggi(…)`. Come si scrivono è spiegato in cima a `stampi.py`. `costruisci.py` li trasforma in `../sito/palestra/`.

Prima di darlo a qualcuno:

1. `python3 provastampi.py` crea 5.000 varianti di ogni stampo con il motore vero, rifà ogni risposta vivendo il problema mese per mese, ricalcola ogni riga scritta, prova chi arrotonda a mano. Il numero scritto deve essere lo stesso, cifra per cifra, per le due strade: per questo negli stampi c'è `vero`, il conto senza arrotondamenti in mezzo, e una condizione in `se` che scarta i numeri dove non torna. Un capitolo nuovo aggiunge le sue strade a `strada()`, `mano()` e `CASI`.
2. `python3 collauda.py nu1-2 390` e `320`, anche con `sbaglia`; `python3 collauda_palestra.py 390 664` e `320 568` giocano tutto, compresi gli errori.
3. `python3 controlli/conti.py` rifà i conti scritti nelle lezioni, anche quelli in LaTeX.
4. `python3 formule.py nu1-2 390` (e 360, 320) trova le formule tagliate. `xvfb-run /usr/bin/python3 controlli/wk_lez.py nu1-2- 390` e `controlli/wk_pal.py 390 664` rifanno tutto con il motore di Safari.
5. `python3 controlli/alti.py nu1-2- 390 664` dice se ogni passo della spiegazione sta intero in una schermata (anche 360 640 e 756 1158, l'iPad). `python3 controlli/vedi_spiega.py nu1-2-1 390 664` fotografa la spiegazione intera e una domanda con i passaggi.
6. `python3 controlli/testo.py Nu1 2 file.md` scrive il capitolo intero come testo. Su quello si fanno le tre riletture: chi parte da zero, il professore (un agente separato), chi si annoia.

## Una lezione di livello università

Il prompt per chi scrive è `UNIVERSITA.md`. Modello: `testi/az2_2.py` con `palestra/az2_2.py`. Gli attrezzi sono spiegati in cima a `ateneo.py`.

- `U(corso, cap, i, *schermate, …)` al posto di `L(…)`. Le schermate nuove: `ipotesi`, `dimostra` (fatta di `riga`), `svolto`, `tocca` (fatto di `parte`), `limiti`, `orale` (fatto di `chiede`). In `chiare/` queste lezioni non hanno niente: la spiegazione da zero sta in `capisci(…)`, nel testo.
- Ogni riga di una dimostrazione porta `vale=`: `costruisci.py` la calcola con almeno tre insiemi di numeri (`con=`). Se due pezzi che dovrebbero essere uguali non lo sono, è un «GUAIO». Vale anche per le righe sbagliate di `scegli=`: devono essere sbagliate davvero.
- `palestra/…` ha in più `appello(titolo, x, esercizi, teoria, minuti=40)`: la prova d'esame. Tre `tocca` e due `chiede`. In `parte(…, da=3)` e `chiede(…, da=3)` si scrive la lezione da riguardare se la risposta è sbagliata.
- Un nodo di `fig('schema')` può avere due righe: `"prima|seconda"`.

Come si comportano sul telefono (`../sito/motore.js`, `../sito/appello.js`):

- Una lezione lunga ricorda dove sei: si riprende dalla pagina lasciata. Toccando il nome del passo, in alto, si rileggono le pagine già fatte senza perdere il segno.
- Nell'appello Rally non risponde, gli esiti arrivano dopo la consegna, e un errore si paga una volta sola: se una domanda parte da un numero sbagliato ma il ragionamento è giusto, i suoi punti ci sono tutti (`correggi` in `../sito/stampi.js`). Da 18 in su vale come prova del capitolo. Chi esce a metà ritrova il compito e il tempo che restava.

Per lavorare su un capitolo:

- `python3 capitolo.py Az2 2 esercizi`: palestra, caso, appello e compiti delle lezioni, 3.000 varianti l'uno. Ogni risposta è rifatta per un'altra strada (`altra=`). Gira in tre processi (`CENTCRAFT_FETTA=0/3`, `1/3`, `2/3`).
- `CENTCRAFT_BOZZA=/una/cartella` fa leggere `testi/`, `chiare/` e `palestra/` da lì, quando ci sono: si prova una bozza senza toccare i file veri. `CENTCRAFT_BANCHI=/un'altra` dice dove montare i banchi.

Quando è pronto:

- `capitoli.txt`: una riga (`Az2 2`) e il capitolo entra nell'app da solo, anche se il resto del corso è ancora quello di prima.
- `livelli.txt`: una riga (`Az2 2 < Az1 5`) lo collega al capitolo da zero che lo prepara. Sulla pagina dei due capitoli compare la scheda «Livello università», nei due sensi.
- `mappe/esami/mappa-esami.md` dice che cosa chiedono gli esami, a che livello è ogni capitolo di oggi e in che ordine conviene lavorare.

## I giochi

- leva: `leva=dict(nome,min,max,step,da,u,calc=dict(…),val=[[etichetta,conto,formato]],ok="condizione",a=punto d'arrivo,fig=…)`, oppure `comandi=[dict(id,nome,min,max,step,da)|dict(id,nome,opz=[[testo,valore]],da)]`
- secchi: `secchi=[nomi], scene=[[testo, indice, perché]]`
- fila: `fila=[[testo, perché]]` già in ordine
- conto: `titolo, conto=[passo(q,risposte,r=)|scrivi(q,numero,unità,r=,ok=,no=,tol=)]`
- indagine: `indizi=dict(titolo,tipo='chat' o niente,righe=[[testo, valore, 1 o 0, perché]])`
- trattativa: `tratta=dict(chi,metro=dict(nome,da,u),ok="m<=61",no,giri=[dict(dice,opz=[[frase, spostamento, risposta]])])`
- simulazione: `simula=dict(stato,mostra,fig=dict(v,u,min,max),cade=[condizione,messaggio],ok,no,turni=[dict(t,b,prima,x,opz=[[testo,{effetti},commento]])])`
- scelta: `scelte=dict(opz=[[nome,descrizione,esito,1 o 0]],difendi=d3(…))`
- abbinamento: `coppie=[[a,b,perché]]`; disegno: `disegna=dict(x,veri,noti,min,max,step,u,vicino)`; stime: `stime=[dict(q,min,max,step,giusto,vicino,unita,dopo)]`
- lancio: `lancia=dict(nomi=[…],esito="quale colonna, da 0",vale="quanto vale u",quanti=[1,10,100],forti=[colonne arancioni],val=[…con n, s, f0, f1…],ok="n>=200",attesi=[quante volte in media])`; con `vero`, `mezzo`, `x` e `attesi` = i centri, al posto delle colonne ci sono gli intervalli. Il caso è `caso()` (da 0 a 1) o `gauss()`
- prova finale: `parti=[…giochi con x, meta e fatto, oppure d3]`. Anche un esercizio a pezzi ha la sua `meta` in cima: dice in una riga che cosa si fa in tutto («Compra un ETF: compila l'ordine, poi trova l'errore»). Senza, il controllo si ferma

Conti nei giochi: `+ - * / ^`, confronti (`==` per l'uguale), `& |`, `se(c,a,b)`, `min max abs giu su arr ln exp rad N rata residuo va`. Formati: `e0 e2 %0 %1 n0 n1`, con `+` davanti per il segno.

Figure: `barre`, `colonne`, `linee`, `griglia`, `foglio`, `tempo`, `chat`, `tabella`, `cascata`, `bicchieri`, `flussi`, `campana`, `albero`, `schema`, `nuvola` (punti sparsi e rette), `intervalli`, `quadro` (figure piccole affiancate). In `griglia`, `gruppi=[[quanti, colore]]` colora a blocchi. Colori: m verde, g giallo, l lilla, c arancione, a azzurro, n grigio.

Figure nate per i mercati (la parte da accendere nei passi è il numero della riga, contando da 1 e dall'alto):

- **Guadagno e perdita**: `fig('linee', x=[60,140], s=[["Il tuo risultato",'l',"max(x-100,0)-6"]], zero=1, xl=[[60,"60 €"],[100,"100 €"],[140,"140 €"]], punti=[[106,0,"pari a 106 €"],[80,0,"−6 €"]])`. Con `zero=1` la prima linea è un risultato: verde e «guadagni» sopra lo zero, arancione e «perdi» sotto. In orizzontale il prezzo, in verticale i tuoi euro. Una seconda serie può fare da confronto (`["Solo l'azione",'n',"x-100"]`, con la sua `leg`).
- **Il libro degli ordini**: `fig('ordini', vende=[[12.10,900],[12.05,400],[12.02,100]], compra=[[11.98,250],[11.95,600],[11.90,1200]], presi=300, leg=[['g',"quelle che compri tu"]])`. Chi vende sta sopra, dal prezzo più alto; chi compra sotto. `presi` è quante ne prende un ordine che non aspetta (con il meno, quante ne vende): si colorano di giallo. Le parole si cambiano con `nv`, `nc`, `nq`, `nm`; `u` è il formato del prezzo. Righe: prima chi vende, poi la differenza, poi chi compra.
- **La pagina di un'app o la scheda di un titolo**: `fig('foglio', titolo="BTP a dieci anni", schermo=["Scade l'1 agosto 2036","98,40","ultimo prezzo"], righe=[["Cedola","4% l'anno"],["Taglio minimo","1.000 €"]], tasti=["Compra","Vendi"])`. `schermo` è [riga piccola, numero grande, che cos'è il numero]; `c` è il colore della testa. Senza `schermo` resta un foglio normale (conto economico, estratto conto). In tutti e due la riga accesa diventa gialla.

## La città

`../mappa.js` ha una riga per ognuno dei 269 capitoli: nome del posto, forma dell'edificio, insegna, costume di Rally, fondale. `../citta.js` ne fa un mondo intero: edificio, fondale, colori, tavolo, cornice, cursore, targa, passaggio. Per cambiare un posto si cambia la sua riga. Gli oggetti di scena sono in `../oggetti.js`. `python3 provini.py mondi 0 60` li fotografa.

## Da riguardare

Ogni gennaio: IRPEF, contributi, TFR, limiti dei fondi pensione, imposte sulla casa. Ogni trimestre: tassi medi dei prestiti, PIL, prezzi. Dopo ogni riunione della BCE: `testi/ba2_7.py`. Ogni file dice in cima che cosa invecchia.

## In questo ramo

Qui l'officina sta dentro l'app. `python3 monta.py` prepara il banco di lavoro in `/home/claude/cc`: da lì (`cd /home/claude/cc/officina`) funzionano i comandi scritti sopra, senza scaricare niente dall'artifact. I testi costruiti finiscono in `dev/v82/nuove/sito/testi`.

- `testi/`: le lezioni, un file per capitolo.
- `chiare/`: le spiegazioni passo per passo, un file per capitolo. Le applica `spiega.py`.
- `AUTORI.md`: il prompt per chi scrive o riscrive un capitolo. Vale più di `PROMPT.md` dove i due non vanno d'accordo.
- `UNIVERSITA.md`: che cosa serve in più per portare un capitolo al livello di un esame.
- `capitolo.py`: il banco di un capitolo solo. Più autori lavorano insieme, ognuno sui due file del suo capitolo.
- `scheda.py`: che cosa c'è da insegnare in un capitolo.
- `vecchi.txt`: i capitoli scritti prima della regola «spiegato fino all'ultimo passaggio». Quando uno è rifatto si toglie la sua riga.
- `banco/`: il programma e la pagina su cui girano i controlli.
- `controlli/`: i controlli. `orfani.py` cerca i numeri senza conto, `alti.py` i passi più alti dello schermo, `vedi_spiega.py` fa le foto delle spiegazioni, `conti.py` rifà i conti scritti nei testi, `testo.py` scrive un capitolo intero come testo, `leggi2.py` legge una lezione, `spv.py`, `dock.py`, `copre.py` e `figtutte.py` fanno le foto, `wk.py`, `wk_lez.py` e `form_wk.py` usano il motore di Safari, `b3.py` prova la pagina del link (prende le regole da `b1.py`), `tuttitest.sh` lancia i test dell'app. Aspettano il repo in `/home/claude/app`, il banco in `/home/claude/cc` e le librerie in `/tmp/libs`.

Lo script del link di prova è in `../prova/`.
