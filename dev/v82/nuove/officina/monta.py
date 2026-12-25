"""Monta il banco di lavoro: una cartella con officina/ e sito/ fatta di collegamenti ai file di questo ramo.
uso: python3 monta.py [cartella, di solito /home/claude/cc]
I testi dei corsi interi che costruisci.py scrive finiscono direttamente in dev/v82/nuove/sito/testi; quelli a metà restano nel banco."""
import os,sys,json
Q=os.path.dirname(os.path.realpath(__file__)); A=os.path.join(Q,'..','sito'); B=os.path.join(Q,'banco'); D=os.path.abspath(sys.argv[1] if len(sys.argv)>1 else '/home/claude/cc')
if os.path.exists(D): sys.exit(D+' esiste già: scegli un\'altra cartella')
for x in('officina','sito/testi','sito/katex'): os.makedirs(os.path.join(D,x))
def lega(da,a): os.symlink(os.path.realpath(da),os.path.join(D,a))
for f in sorted(os.listdir(Q)):
    if f not in('banco','__pycache__'): lega(os.path.join(Q,f),'officina/'+f)
for f in sorted(os.listdir(A)):
    if f.endswith(('.js','.css','.woff2')) or f in('rally','resi','palestra'): lega(os.path.join(A,f),'sito/'+f)
for f in('index.html','lezioni.json','corsi.json','fili.json','prova.js','scritte.json'): lega(os.path.join(B,f),'sito/'+f)
# un corso è intero quando ogni capitolo del programma ha i suoi due file, o il solo testo per i capitoli di vecchi.txt
VECCHI={tuple(r.split()) for r in open(os.path.join(Q,'vecchi.txt'),encoding='utf-8') if r.strip() and r[0]!='#'}
def finito(k,n): return all(os.path.exists(os.path.join(Q,d,f"{k.lower()}_{n}.py")) for d in(('testi',) if (k,str(n)) in VECCHI else('testi','chiare')))
corsi=json.load(open(os.path.join(B,'corsi.json'),encoding='utf-8')); interi=[c['k'] for c in corsi if all(finito(c['k'],x['n']) for x in c['cap'])]
# e i corsi che hanno almeno un capitolo pronto da solo (capitoli.txt)
SOLI=[tuple(r.split()) for r in open(os.path.join(Q,'capitoli.txt'),encoding='utf-8') if r.strip() and r[0]!='#']
interi+=sorted({k for k,n in SOLI if k not in interi})
for k in interi:
    f=os.path.join(A,'testi',k+'.json')
    if not os.path.exists(f): open(f,'w').write('[]\n')
    lega(f,f'sito/testi/{k}.json')
lega(os.path.join(B,'testi','De2.json'),'sito/testi/De2.json')
lega(os.path.join(A,'katex','katex.min.js'),'sito/katex/katex.min.js')
for f in('katex.min.css','fonts'): lega(os.path.join(B,'katex',f),'sito/katex/'+f)
open(os.path.join(D,'interi.txt'),'w').write(','.join(interi)); print('pronto:',D,'· corsi interi:',','.join(interi),'\npoi, da',D+'/officina:  CENTCRAFT_CORSI='+','.join(interi),'python3 costruisci.py')
