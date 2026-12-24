# L'officina delle lezioni

Qui nascono le lezioni di Centcraft. Il sito sta nella cartella sopra questa, le lezioni si scrivono in `testi/`, un file per capitolo.

## Come si lavora

1. Scarica tutti i file dell'artifact «Programma Centcraft» in una cartella, con la stessa struttura. `lezioni.json` ha una riga per lezione: `k` corso, `c` capitolo, `i` numero, `t` titolo, `p` idea sbagliata, `s` numero che sorprende, `b` gioco, `u` parte a fondo, `w` se è già scritta.
2. Leggi `PROMPT.md`, poi un capitolo già fatto: `testi/ba2_4.py` è un buon modello.
3. Scrivi `testi/<corso>_<capitolo>.py` e il racconto d'ingresso in `capitoli.py`.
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

Nei testi: `**parola nuova**`, formule tra `\( \)`, `\A{} \B{} \C{} \D{}` colorano un numero come la lettera che gli corrisponde. Niente € dentro le formule.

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
- prova finale: `parti=[…giochi con x, meta e fatto, oppure d3]`

Conti nei giochi: `+ - * / ^`, confronti (`==` per l'uguale), `& |`, `se(c,a,b)`, `min max abs giu su arr ln exp rad N rata residuo va`. Formati: `e0 e2 %0 %1 n0 n1`, con `+` davanti per il segno.

Figure: `barre`, `colonne`, `linee`, `griglia`, `foglio`, `tempo`, `chat`, `tabella`, `cascata`, `bicchieri`, `flussi`, `campana`, `albero`, `schema`, `nuvola` (punti sparsi e rette), `intervalli`, `quadro` (figure piccole affiancate). In `griglia`, `gruppi=[[quanti, colore]]` colora a blocchi. Colori: m verde, g giallo, l lilla, c arancione, a azzurro, n grigio.

## La città

`../mappa.js` ha una riga per ognuno dei 269 capitoli: nome del posto, forma dell'edificio, insegna, costume di Rally, fondale. `../citta.js` ne fa un mondo intero: edificio, fondale, colori, tavolo, cornice, cursore, targa, passaggio. Per cambiare un posto si cambia la sua riga. Gli oggetti di scena sono in `../oggetti.js`. `python3 provini.py mondi 0 60` li fotografa.

## Da riguardare

Ogni gennaio: IRPEF, contributi, TFR, limiti dei fondi pensione, imposte sulla casa. Ogni trimestre: tassi medi dei prestiti, PIL, prezzi. Dopo ogni riunione della BCE: `testi/ba2_7.py`. Ogni file dice in cima che cosa invecchia.

## In questo ramo

Qui l'officina sta dentro l'app. `python3 monta.py` prepara il banco di lavoro in `/home/claude/cc`: da lì (`cd /home/claude/cc/officina`) funzionano i comandi scritti sopra, senza scaricare niente dall'artifact. I testi costruiti finiscono in `dev/v82/nuove/sito/testi`.

- `testi/`: le lezioni, un file per capitolo.
- `chiare/`: le spiegazioni passo per passo, un file per capitolo. Le applica `spiega.py`.
- `consegne.py`: le consegne degli esercizi.
- `banco/`: il programma e la pagina su cui girano i controlli.
- `controlli/`: i controlli fatti a mano. `conti.py` rifà i conti scritti nei testi, `leggi2.py` legge una lezione come testo, `spv.py`, `dock.py`, `copre.py` e `figtutte.py` fanno le foto, `wk.py`, `wk_lez.py` e `form_wk.py` usano il motore di Safari, `b3.py` prova la pagina del link (prende le regole da `b1.py`), `tuttitest.sh` lancia i test dell'app. Aspettano il repo in `/home/claude/app`, il banco in `/home/claude/cc` e le librerie in `/tmp/libs`.

Lo script del link di prova è in `../prova/`.
