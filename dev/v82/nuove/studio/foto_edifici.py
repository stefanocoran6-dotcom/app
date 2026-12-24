# Fotografa i palazzi.  python foto_edifici.py [-o cartella] file:nome,nome …      BOZZA=1 = prova veloce
# Accanto alla foto a colori nasce il modellino di gesso (NOME-gesso): è il palazzo prima che lo studio lo colori.
import sys,os,json,importlib,traceback
from dove import *
sys.path[:0]=[QUI,QUI+'/edifici']
import studio,numpy as np
from PIL import Image
arg=sys.argv[1:]; dove=LAVORO+('/bozze' if studio.BOZZA else '/edifici-foto')
if arg[:1]==['-o']: dove=arg[1]; arg=arg[2:]
os.makedirs(dove,exist_ok=True)
def gesso(im):
    a=np.asarray(im.convert('RGBA')).astype(float)/255; l=(a[...,:3]*(.35,.5,.15)).sum(-1); f=np.interp(l,(0,.12,.30,.55,1),(.09,.20,.72,.88,1.0)); q=np.stack([f*.985+.0,f*.99,np.minimum(1,f*1.0+.012)],-1); return Image.fromarray((np.dstack([q,a[...,3]])*255).round().clip(0,255).astype('uint8'))
for a in arg:
    f,_,n=a.partition(':'); M=importlib.import_module(f)
    for k in n.split(','):
        try:
            studio.pulisci(); r=getattr(M,k)() or {}; w,h,p=studio.rendi(f'{dove}/{k}',**{'lato':600,'alza':9,'margine':.10,'linea':.031,**r}); S=dict(studio.SEGNI); im=Image.open(f'{dove}/{k}.png'); gesso(im).save(f'{dove}/{k}-gesso.png'); json.dump(dict(w=w,h=h,terra=round(S['centro'][1]/h,4),cx=round(S['centro'][0]/w,4),insegna=S.get('insegna')),open(f'{dove}/{k}.json','w'))
        except Exception: print('GUAIO',k); traceback.print_exc()
