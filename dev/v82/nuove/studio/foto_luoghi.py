# Fotografa i luoghi.  python foto_luoghi.py [-o cartella] file:nome[.tinta],… …      BOZZA=1 = prova veloce (circa 15 secondi l'uno)
# mare.pesca = la funzione mare con TINTE['pesca']; senza tinta usa quella di serie. Il file si chiama luogo-mare.pesca
import sys,os,importlib,traceback
from dove import *
sys.path[:0]=[QUI,QUI+'/luoghi',QUI+'/oggetti']
import studio
arg=sys.argv[1:]; dove=LAVORO+('/bozze' if studio.BOZZA else '/luoghi-foto')
if arg[:1]==['-o']: dove=arg[1]; arg=arg[2:]
os.makedirs(dove,exist_ok=True)
for a in arg:
    f,_,n=a.partition(':'); M=importlib.import_module(f)
    for k in n.split(','):
        try: nome,_,t=k.partition('.'); studio.pulisci(); r=(getattr(M,nome)(M.TINTE[t]) if t else getattr(M,nome)()) or {}; studio.rendi_fondale(f'{dove}/luogo-{k}',**(r if isinstance(r,dict) else {}))
        except Exception: print('GUAIO',k); traceback.print_exc()
