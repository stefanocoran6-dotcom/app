# I simboli veri: la guida per chi disegna

Centcraft insegna la finanza a chi parte da zero. In ogni strada i palazzi sono inventati e si colorano una lezione alla volta. In fondo alla strada sta nascendo un **simbolo vero dell'economia** (un edificio, un ponte, una macchina che esiste o è esistita davvero): anche lui nasce bianco e si colora un capitolo alla volta. È una prova da mostrare a chi ha voluto l'app: deve far dire «figata, lo riconosco!».

## Prima guarda (strumento Read)
- `simboli/foto/rialto.png`: **il modello**. Il tuo deve starci accanto senza sfigurare.
- `simboli/foto/pisa.png`: il secondo modello, la Torre di Pisa con i conigli di Fibonacci. Guarda come le logge si stringono ai lati perché la torre è tonda, e come il dettaglio che fa sorridere racconta la storia.
- `rally/modello-scelto.jpg`: lo stile che ha scelto («fighissimo»).
- `rally/esempio-palazzi.png`: i palazzi inventati, più semplici.
Poi leggi per intero `simboli/mod-rialto.mjs` (il codice del modello; c'è anche `mod-pisa.mjs`), `dev/v82/nuove/sito/mano.js` (i ferri) e le sezioni «Le regole della mano» e «Che cosa rende brutto un disegno» di `dev/v82/nuove/studio/come-rally/GUIDA.md`.

## Le regole, oltre a quelle della mano
1. **È quello vero.** Prima di disegnare fai la lista delle quattro o cinque cose che lo rendono riconoscibile (quante colonne, che tetto, che proporzioni, che materiale) e mettile tutte, col numero giusto. La scheda dei fatti è la tua fonte: se una cosa non c'è scritta e non ne sei sicuro, non inventarla come se fosse vera.
2. **Ma cicciotto.** Proporzioni un po' accorciate, pezzi grossi, angoli tondi. Riconoscibile come un giocattolo di quel posto, non come un progetto d'architetto. Se ha cinquanta finestre, disegnane quante bastano a dirlo.
3. **I colori sono i suoi** (pietra, mattone, rame verde…), presi dalle tinte `T` di mano.js o da tre tinte scritte a mano `[luce, ombra, lampo]`. Ricco di colore: almeno un accento vivo (una bandiera, una tenda, l'acqua, il cielo nelle finestre). Il bianco ha l'ombra lilla.
4. **Un dettaglio che fa sorridere**, uno solo, coerente con la storia (nel modello: il gatto in gondola). Gli occhi solo agli animali. Niente persone vere, niente facce sugli oggetti, niente Rally.
5. **Niente scritte, loghi, marchi, stemmi di aziende.** Le bandiere nazionali vanno bene se sull'edificio vero ci sono. Statue di autori moderni: mai.
6. Terra a **y=300**, centro a **x=150**. Riquadro largo fino a 400 e alto fino a 340 (può uscire a sinistra di 0 e a destra di 300). `S.nome=()=>({box:[x,y,w,h], terra:[cx,cy,rx,ry], d:'…'})`, come nel modello. L'ombra per terra va in `terra`, non in `d`.
7. Tra 90 e 260 pezzi, al massimo 45 KB. I dettagli che in piccolo sporcano vanno dentro `fino(…)`.
8. Deve funzionare in quattro modi: a colori, tutto bianco di carta, colorato a metà, piccolo (84 e 56 pixel). Il banco li mostra tutti.
9. Niente sfumature, filtri, `<text>`, contorni neri.

## Il banco
    cd simboli && DPR=2 node banco.mjs tuo-file.mjs foto/tuo-nome.png nome1,nome2

Dice anche se il disegno esce dal riquadro. Il riquadro deve stare aderente (al massimo 10 di vuoto per lato).

## Metodo
Un simbolo alla volta: disegna → fotografa → **guardalo davvero con Read** → correggi. Almeno tre giri per ognuno: il primo per la sagoma, il secondo per proporzioni e colori, il terzo per togliere e lucidare. Alla fine guardali tutti insieme accanto a `foto/rialto.png` e rifai il più debole. Chiediti: chi non sa che cos'è, in mezzo secondo, capirebbe almeno «è quel posto famoso» o «che bello, che cos'è?».

## Regole di lavoro
Scrivi **solo** nel tuo file e nelle tue foto dentro `foto/`. Non toccare altri file, niente git, niente rete, niente file dentro `il repository`. Se ti serve un pezzo nuovo definiscilo in cima al tuo file.
