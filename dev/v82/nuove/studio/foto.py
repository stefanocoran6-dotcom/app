# Fotografa gli oggetti.  python foto.py [-o cartella] file:nome,nome … | file (tutti i suoi oggetti)      BOZZA=1 = prova veloce (circa 5 secondi l'uno)
import sys,os,json,importlib,traceback
from dove import *
sys.path[:0]=[QUI,QUI+'/oggetti']
import studio
arg=sys.argv[1:]; dove=LAVORO+('/bozze' if studio.BOZZA else '/resi')
if arg[:1]==['-o']: dove=arg[1]; arg=arg[2:]
os.makedirs(dove,exist_ok=True)
def nomi_di(M,f): return [k for k,v in vars(M).items() if callable(v) and getattr(v,'__module__','')==f and not k.startswith('_') and v.__code__.co_argcount==0]
for a in arg:
    f,_,n=a.partition(':'); M=importlib.import_module(f); nomi=n.split(',') if n else nomi_di(M,f)
    for k in nomi:
        try:
            studio.pulisci(); r=getattr(M,k)() or {}; w,h,p=studio.rendi(f'{dove}/{k}',**(r if isinstance(r,dict) else {})); json.dump([w,h,p],open(f'{dove}/{k}.json','w'))
        except Exception: print('GUAIO',k); traceback.print_exc()
