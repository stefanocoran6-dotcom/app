#!/bin/bash
# Ricostruisce tutta la prova dagli archivi: testi, schede, copia dell'app, monete, sequenza dei simboli, pagina da toccare
set -e
cd "$(dirname "$0")"
python3 ../simboli/testi.py | tail -1
python3 fa-schede.py
node monta.mjs | tail -1
node fa-perni.mjs | cut -c1-60
node fa-monete.mjs | tail -1
node fa-simboli-film.mjs rialto,fortknox,eiffel,dojima,bocca,inghilterra
python3 fa-vetrina.py
(cd vetrina && node fa.mjs | cut -c1-20)
node pezzi/panorama.mjs gradini vetrina/esce/citta
