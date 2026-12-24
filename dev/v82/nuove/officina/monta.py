"""Monta il banco di lavoro: una cartella con officina/ e sito/ fatta di collegamenti ai file di questo ramo.
uso: python3 monta.py [cartella, di solito /home/claude/cc]
I testi dei quattro corsi che costruisci.py scrive finiscono direttamente in dev/v82/nuove/sito/testi."""
import os,sys
Q=os.path.dirname(os.path.realpath(__file__)); A=os.path.join(Q,'..','sito'); B=os.path.join(Q,'banco'); D=os.path.abspath(sys.argv[1] if len(sys.argv)>1 else '/home/claude/cc')
if os.path.exists(D): sys.exit(D+' esiste già: scegli un\'altra cartella')
for x in('officina','sito/testi','sito/katex'): os.makedirs(os.path.join(D,x))
def lega(da,a): os.symlink(os.path.realpath(da),os.path.join(D,a))
for f in sorted(os.listdir(Q)):
    if f not in('banco','__pycache__'): lega(os.path.join(Q,f),'officina/'+f)
for f in('citta.js','conti.js','disegni.js','mappa.js','mondi.js','motore.js','motore.css','oggetti.js','palestra.js','patto.js','stampi.js','bricolage.woff2','rally','palestra'): lega(os.path.join(A,f),'sito/'+f)
for f in('index.html','lezioni.json','corsi.json','fili.json','prova.js','scritte.json'): lega(os.path.join(B,f),'sito/'+f)
for k in('Ba1','Ba2','Nu1','Nu2'): lega(os.path.join(A,'testi',k+'.json'),f'sito/testi/{k}.json')
lega(os.path.join(B,'testi','De2.json'),'sito/testi/De2.json')
lega(os.path.join(A,'katex','katex.min.js'),'sito/katex/katex.min.js')
for f in('katex.min.css','fonts'): lega(os.path.join(B,'katex',f),'sito/katex/'+f)
print('pronto:',D)
