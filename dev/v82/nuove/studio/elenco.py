# dalle foto definitive al sito: copia i webp e scrive resi.js e luoghi.js.  python3 elenco.py
import json,shutil,sys
from PIL import Image,ImageFilter,ImageChops
from pathlib import Path
from dove import *
Q=Path(LAVORO); S=Path(SITO); D=S/'resi'; D.mkdir(exist_ok=True); (D/'p').mkdir(exist_ok=True); R={}
for f in sorted((Q/'resi').glob('*.json')):
    n=f.stem; w=(Q/'resi'/(n+'.webp'))
    if not w.exists(): continue
    if not (D/w.name).exists() or (D/w.name).read_bytes()!=w.read_bytes(): shutil.copy(w,D/w.name); (D/'p'/w.name).unlink(missing_ok=True)
    if not (D/'p'/w.name).exists():     # la stessa foto in piccolo, per le righe e le tegole
        i=Image.open(w).convert('RGBA'); k=156/max(i.size); i.resize((max(1,round(i.width*k)),max(1,round(i.height*k))),Image.LANCZOS).save(D/'p'/w.name,quality=84,method=6,alpha_quality=88)
    R[n]=json.loads(f.read_text())
(S/'resi.js').write_text('// Gli oggetti modellati in 3D: larghezza, altezza, dove toccano terra. Lo scrive dev/v82/nuove/studio/elenco.py\nexport const RESI='+json.dumps(R,separators=(',',':'))+';\n',encoding='utf-8')
print(len(R),'oggetti,',round(sum((D/(n+'.webp')).stat().st_size for n in R)/1024),'KB')
# i luoghi: luogo-<id>.webp e i suoi strati luogo-<id>-<nome>.webp
Q2=Q/'luoghi-foto'; L={}; DL=S/'luoghi'; DL.mkdir(exist_ok=True)
for f in sorted(Q2.glob('luogo-*.json')):
    n=f.stem[6:]; J=json.loads(f.read_text()); d=J['strati']; SERIE={'mare':'mare.sole','monti':'monti.menta','pioggia':'pioggia.cielo','campi':'campi.sole','casa_':'casa'}
    nel=lambda x:SERIE.get(n,n)+x[6+len(n):]     # la luce di serie ha un nome anche lei
    for x in [f.stem]+[s['f'] for s in d]: shutil.copy(Q2/(x+'.webp'),DL/(nel(x)+'.webp'))
    L[SERIE.get(n,n)]={'s':[{**s,'f':nel(s['f'])} for s in d],'p':J.get('punti',{})}
(S/'luoghi.js').write_text('// I luoghi modellati in 3D: gli strati che si muovono sopra la foto di fondo. Lo scrive dev/v82/nuove/studio/elenco.py\nexport const LUOGHI='+json.dumps(L,separators=(',',':'))+';\n',encoding='utf-8')
print(len(L),'luoghi,',round(sum(p.stat().st_size for p in DL.glob('*.webp'))/1024),'KB')

# ---- i palazzi: due foto l'uno, a colori (senza ombra) e di gesso (con l'ombra). L'app mette il gesso sotto e scopre il colore dal basso, una lezione alla volta.
# In più un foglio solo con tutti i palazzi in piccolo, per la mappa della città: un file invece di cento
Q3=Q/'edifici-foto'; DE=S/'edifici'; DE.mkdir(exist_ok=True); P={}; piccoli=[]
def pieno(im):
    """toglie l'ombra a terra: resta solo quello che è pieno, con il suo bordo morbido"""
    a=im.getchannel('A'); m=a.point(lambda v:255 if v>232 else 0).filter(ImageFilter.MaxFilter(3)); im=im.copy(); im.putalpha(ImageChops.multiply(a,m)); return im
def salva(im,dove,q):
    if not dove.exists() or dove.stat().st_mtime<f.stat().st_mtime: im.save(dove,quality=q,method=6,alpha_quality=88)
for f in sorted(Q3.glob('*.json')):
    n=f.stem; J=json.loads(f.read_text()); c=pieno(Image.open(Q3/(n+'.png')).convert('RGBA')); g=Image.open(Q3/(n+'-gesso.png')).convert('RGBA')
    salva(c,DE/(n+'.webp'),84); salva(g,DE/(n+'-gesso.webp'),78); P[n]=[J['w'],J['h'],J['terra'],J['cx'],J['insegna'] or 0]
    k=236/max(c.size); piccoli+=[(n+z,i.resize((max(1,round(i.width*k)),max(1,round(i.height*k))),Image.LANCZOS)) for z,i in(('',c),('-gesso',g))]
if P:
    L0=1920; x=y=alta=0; T=[]; piccoli.sort(key=lambda t:-t[1].height)
    for n,i in piccoli:
        if x+i.width+4>L0: x=0; y+=alta+4; alta=0
        T.append((n,i,x,y)); x+=i.width+4; alta=max(alta,i.height)
    F=Image.new('RGBA',(L0,y+alta)); [F.paste(i,(x,y)) for _,i,x,y in T]; F.save(DE/'tutti.webp',quality=82,method=6,alpha_quality=86)
    for n,i,x,y in T: P[n.replace('-gesso','')]+=[[x,y]]     # …, [x,y] di uno e poi dell'altro: li riordino qui sotto
    pos={n:[x,y] for n,_,x,y in T}; P={n:v[:5]+[pos[n],pos[n+'-gesso'],round(236/max(v[0],v[1]),5)] for n,v in P.items()}
    (S/'palazzi.js').write_text("// I palazzi modellati in 3D: larghezza, altezza, dove sta la terra, dove sta il centro, il tondo dell'insegna [x,y,raggio]; poi il posto nel foglio dei piccoli (a colori, di gesso) e la scala. Lo scrive dev/v82/nuove/studio/elenco.py\nexport const FOGLIO=["+f'{L0},{F.height}'+'];\nexport const PALAZZI='+json.dumps(P,separators=(',',':'))+';\n',encoding='utf-8')
    print(len(P),'palazzi,',round(sum(p.stat().st_size for p in DE.glob('*.webp'))/1024),'KB, foglio dei piccoli',F.size,round((DE/'tutti.webp').stat().st_size/1024),'KB')
