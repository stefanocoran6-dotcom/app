# Sveglio: tutti i percorsi, con varianti (serve a extra.py)
import numpy as np
from partite import START,LOAN
def passo_e(c,f,lev,ok):
    inv=(c*f+50)//100; g=np.where(lev,3*inv,inv); i=np.where(lev,(inv+5)//10,0)
    return np.maximum(0,c+(g if ok else -g)-i)
def sveglio2(pme,pf=.70,pn=.70,leva=True,fl=None,f=40):
    tot=0; R=[]
    for e1 in(1,2,3):
        for e2 in(4,5,6):
            for e3 in(7,8,9):
                x=np.array([START]); y=x.copy(); w=np.array([1.]); l=np.array([False]); o=l.copy(); zz=l.copy()
                for t in range(1,10):
                    fac=t in(e1,e2,e3); lev=leva and fac and t>3; pr=pf if fac else pn
                    fs=np.where(y<x,40,30) if not(lev and fl) else np.where(y<x,fl[1],fl[0]); X=[];Y=[];Wt=[];Ln=[];O=[];Z=[]
                    for a in(1,0):
                        for b in(1,0):
                            ny=np.where(o,y,passo_e(y,fs,lev,b)); z=~o&(ny==0); pri=z&~l; sec=z&l
                            X.append(np.where(o,x,passo_e(x,f,False,a))); Wt.append(w*(pme if a else 1-pme)*(pr if b else 1-pr)); O.append(o|sec); Z.append(zz|z)
                            Y.append(np.where(pri,LOAN,ny) if t<9 else ny); Ln.append(l|pri if t<9 else l)
                    x,y,w,l,o,zz=map(np.concatenate,(X,Y,Wt,Ln,O,Z))
                r=y-LOAN*l; tot+=(w*np.where(o,1.,np.where(x>r,1.,np.where(x==r,.5,0.)))).sum()/27; R.append((np.where(o,0,r),w/27,zz))
    r,w,z=map(np.concatenate,zip(*R)); i=np.argsort(r); c=np.cumsum(w[i]); return tot,r[i][np.searchsorted(c,.5*c[-1])],(w*z).sum()
