#!/bin/bash
# Tutte le prove della scalata, due alla volta: un file per prova in foto/finali, poi FINE.  bash prove.sh
cd "$(dirname "$0")"; mkdir -p foto/finali; rm -f foto/finali/*.txt foto/finali/FINE; cp gioco.js gioco.cjs
fai(){ timeout 100 "${@:2}" > foto/finali/$1.txt 2>&1; echo "uscita $?" >> foto/finali/$1.txt; }
coppia(){ fai "$1" $2 & [ -n "$3" ] && fai "$3" $4 & wait; }
coppia conti "node prova-conti.mjs" racconto "node prova-racconto.mjs"
coppia due402 "node prova-partite.mjs due 7 402 874 71 90" due320 "node prova-partite.mjs due 7 320 568 72 90"
coppia due375 "node prova-partite.mjs due 7 375 667 73 90" uno320 "node prova-partite.mjs uno 5 320 568 74 90"
coppia uno375 "node prova-partite.mjs uno 5 375 667 75 90" uno402 "node prova-partite.mjs uno 5 402 874 76 90"
fai ricontrolla python3 ricontrolla.py
coppia doppi60 "node dita/prova.mjs doppi 60" doppi180 "node dita/prova.mjs doppi 180"
coppia doppi300 "node dita/prova.mjs doppi 300" ics "node dita/prova.mjs ics"
coppia gira "node dita/prova.mjs gira" mezzo "node dita/prova.mjs mezzo"
coppia calmo "node dita/prova.mjs calmo meta" esci "node prova-esci.mjs 41"
coppia testo874 "node dita/testo130.mjs 874" tasti "node dita/tasti.mjs"
coppia testo667 "node dita/testo130.mjs 667" esciquadro "node prova-esci.mjs 42 cornice"
echo finito > foto/finali/FINE
