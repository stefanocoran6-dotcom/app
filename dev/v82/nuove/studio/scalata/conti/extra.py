#!/usr/bin/env python3
# Profilo della strategia migliore, Rally ritoccati, Sveglio con e senza leva, casi con la put in tasca
import numpy as np, sys, time
import partite
from partite import *
from buchi_lib import *
t0=time.time(); cosa=sys.argv[1]
def spia(pol,reg):
    def g(t,A,B,lab,rng):
        o,f,l,x=pol(t,A,B,lab,rng); viv=~(A.out|B.out)
        for n,m in(('avanti',A.cap>B.cap),('dietro',A.cap<B.cap),('pari',A.cap==B.cap)):
            m=m&viv
            if m.sum()>50: reg[(t,n)]=(m.mean(),f[m].mean(),np.median(f[m]),l[m].mean())
        return o,f,l,x
    return g
if cosa=='profilo':
    k,p,M=sys.argv[2],float(sys.argv[3]),int(sys.argv[4]); s=Migliore(k,p); reg={}
    A,B,w=gioca(spia(s,reg),rally(k),p,PR[k],M,21); print(f"  strategia migliore {p} contro {NOMI[k]}: vince {w.mean()*100:.1f}%")
    for n in('pari','dietro','avanti'):
        print("    "+n+": "+" | ".join(f"dom {t}: investo {reg[(t,n)][1]:.0f}% (mediana {reg[(t,n)][2]:.0f}), leva {reg[(t,n)][3]*100:.0f}%" for t in range(1,10) if (t,n) in reg))
    for n in('dietro','avanti'):
        tot=sum(reg[(t,n)][0]*reg[(t,n)][3] for t in range(4,10) if (t,n) in reg); print(f"    leva usata quando sono {n}: {tot:.2f} volte a partita")
if cosa=='ritocco':
    k,pr,p,M=sys.argv[2],float(sys.argv[3]),float(sys.argv[4]),int(sys.argv[5]); partite.PR[k]=pr
    s=Migliore(k,p); A,B,w=gioca(s,rally(k),p,pr,M,22); A2,B2,w2=gioca(fissa(40),rally(k),p,pr,M,23)
    print(f"  {NOMI[k]} portato al {pr*100:.0f}%: io {p} con la strategia migliore {w.mean()*100:.1f}%, con 40% fisso {w2.mean()*100:.1f}%, mediana sua {np.median(B2.res):,.0f}")
if cosa=='sveglio':
    for n,kw in(('con leva sulle facili (facili come le altre)',{}),('senza leva',dict(leva=False)),('facili al 85%, altre al 62,5%',dict(pf=.85,pn=.625)),('investe 10-20% quando usa la leva',dict(fl=(10,20)))):
        print(f"  Sveglio {n}:",[tuple(round(v*100,1) if i!=1 else int(v) for i,v in enumerate(sveglio2(p,**kw))) for p in(.6,.7,.8)],"(vinco %, suo mediano, a zero %)")
if cosa=='put':
    M=int(sys.argv[2])
    def sempre(t,s,o,lab,rng):
        m=len(s.cap); return np.full(m,2),np.full(m,100),np.full(m,t in(4,7)),np.zeros(m,bool)
    for p in(.55,.7):
        A,B,w=gioca(sempre,sempre,p,p,M,13); f=A.out&(A.opt==2); val=np.where(A.cnt==0,.30,np.where(A.cnt==1,.15,0.))*A.base-LOAN; rb=np.where(B.out,-1e9,B.cap+B.pay-LOAN*B.loan)
        print(f"  due al {p}, sempre tutto + put su di se': eliminato con la put in tasca {np.mean(f|(B.out&(B.opt==2)))*100:.1f}% delle partite; la put avrebbe pagato in media {np.mean(val[f]+LOAN):,.0f} euro; pagandola cambierebbe il vincitore nel {2*np.mean(f&(val>rb)&~B.out)*100:.1f}%")
print(f"-- {cosa} {time.time()-t0:.1f}s",flush=True)
