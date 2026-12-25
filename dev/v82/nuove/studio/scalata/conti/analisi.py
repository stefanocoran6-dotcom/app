#!/usr/bin/env python3
# Leva (equilibrio fra due giocatori pari), effetto delle opzioni sulla vittoria, quote fisse, casi non previsti
import numpy as np, math, sys, time
from partite import *
t0=time.time(); cosa=sys.argv[1]; M=int(sys.argv[2]) if len(sys.argv)>2 else 200000
def giochi(P,it):                                 # P [B,n,m]: chi sceglie la riga massimizza. Rimpianto positivo con media pesata
    B,n,m=P.shape; PT=P.transpose(0,2,1).copy(); Ra=np.zeros((B,n,1)); Rb=np.zeros((B,m,1)); X=np.zeros((B,n,1)); Y=np.zeros((B,m,1))
    a=np.full((B,n,1),1/n); b=np.full((B,m,1),1/m)
    for k in range(1,it+1):
        u=P@b; Ra=np.maximum(Ra+u-(a*u).sum(1,keepdims=True),0); s=Ra.sum(1,keepdims=True); a=np.where(s>0,Ra/np.where(s>0,s,1),1/n)
        v=PT@a; Rb=np.maximum(Rb-v+(b*v).sum(1,keepdims=True),0); s=Rb.sum(1,keepdims=True); b=np.where(s>0,Rb/np.where(s>0,s,1),1/m)
        X+=k*a; Y+=k*b
    X/=X.sum(1,keepdims=True); Y/=Y.sum(1,keepdims=True); hi=(P@Y).max(1)[:,0]; lo=(PT@X).min(1)[:,0]
    return (hi+lo)/2,X[:,:,0],Y[:,:,0],float((hi-lo).max())
def equilibrio(pa,pb,levf,it=2500,passo=32,larg=3.0):
    n=int(2*larg*passo)+1; rho=np.arange(n)-(n-1)//2; att=[(k/10,0) for k in range(1,11)]+([(levf,1)] if levf else [])
    V=None; ris={}
    for rest in(1,2,3):
        nuovo={}
        for la in((0,1) if levf else(0,)):
            for lb in((0,1) if levf else(0,)):
                A=att[:10+la]; Bz=att[:10+lb]; P=np.zeros((n,len(A),len(Bz)))
                for i,(fa,xa) in enumerate(A):
                    for j,(fb,xb) in enumerate(Bz):
                        for ra in(1,0):
                            for rb in(1,0):
                                q=(pa if ra else 1-pa)*(pb if rb else 1-pb); ma,mb=mult(fa,xa,ra),mult(fb,xb,rb)
                                if ma==0 and mb==0: v=.5
                                elif ma==0: v=0.
                                elif mb==0: v=1.
                                else:
                                    r=rho+math.log10(ma/mb)*passo
                                    if rest==1: v=np.where(r>1e-6,1.,np.where(r<-1e-6,0.,.5))
                                    else:
                                        W=V[(la-xa,lb-xb)][0]; rr=np.clip(r,0-(n-1)//2,(n-1)//2)+(n-1)//2; k=np.minimum(rr.astype(int),n-2); w=rr-k; v=W[k]*(1-w)+W[k+1]*w
                                P[:,i,j]+=q*v
                nuovo[(la,lb)]=giochi(P,it)
        V=nuovo; ris[rest]=nuovo
    return rho/passo,ris
if cosa=='equilibrio':
    pa=float(sys.argv[3]); pb=float(sys.argv[4]); R={}
    for nome,lf in(('senza leva',0),('leva 100%',1.),('leva max 40%',.4)):
        rho,ris=equilibrio(pa,pb,lf); R[nome]=ris
        print(nome,'errore massimo',[round(max(g[3] for g in ris[r].values())*100,2) for r in(1,2,3)],f"{time.time()-t0:.0f}s",flush=True)
    for rest,tit in((3,"inizio ultimo blocco (3 domande, leva ancora da usare)"),(1,"ultima domanda (leva ancora da usare)")):
        print(tit,f"io {pa}, altro {pb}")
        for rap in(.1,.25,.33,.5,.75,.9,1.,1.11,1.33,2.,3.,4.,10.):
            i=int(round(math.log10(rap)*32))+(len(rho)-1)//2
            g0=R['senza leva'][rest][(0,0)]; g1=R['leva 100%'][rest]; g4=R['leva max 40%'][rest]
            print(f"  mio/altro {10**rho[i]:.2f}: vinco senza leva {g0[0][i]*100:.1f}% | leva a tutti e due {g1[(1,1)][0][i]*100:.1f}% (la uso subito {g1[(1,1)][1][i][-1]*100:.0f}%, l'altro {g1[(1,1)][2][i][-1]*100:.0f}%) | solo io ce l'ho {g1[(1,0)][0][i]*100:.1f}% | leva max 40% a tutti e due {g4[(1,1)][0][i]*100:.1f}% (io {g4[(1,1)][1][i][-1]*100:.0f}%) | investito medio mio senza leva {sum(g0[1][i][k]*(k+1)*10 for k in range(10)):.0f}%")
if cosa=='leva':
    nn=rally('N')
    strat={'40% sempre':fissa(40),'40% + leva 10% alla 4 e 7':fissa(40,((4,7),10)),'40% + leva 30% alla 4 e 7':fissa(40,((4,7),30)),'40% + leva 40% alla 4 e 7':fissa(40,((4,7),40)),'40% + leva 100% alla 4 e 7':fissa(40,((4,7),100)),
           '40% + leva 40% solo alla 7':fissa(40,((7,),40)),'40% + leva 100% solo alla 7':fissa(40,((7,),100))}
    def tre(q,dom):                              # stessa cosa senza leva: tre volte tanto (max 100%)
        def pol(t,s,o,lab,rng):
            m=len(s.cap); no=np.zeros(m,bool); return np.zeros(m,int),np.full(m,q if t in dom else 40),no,no
        return pol
    strat['40% + 30% senza leva alla 4 e 7']=tre(30,(4,7)); strat['40% + 90% senza leva alla 4 e 7']=tre(90,(4,7)); strat['40% + 100% senza leva alla 4 e 7']=tre(100,(4,7)); strat['40% + 100% senza leva solo alla 7']=tre(100,(7,))
    for p in(.55,.70,.85):
        for n,pol in strat.items():
            A,B,w=gioca(pol,nn,p,p,M,3)
            print(f"  p={p} {n}: medio {A.res.mean():,.0f} mediano {np.median(A.res):,.0f} a zero almeno una volta {A.zero.mean()*100:.1f}% sotto 100.000 {np.mean(A.res<START)*100:.1f}% | vince contro un pari livello che investe 40% fisso {w.mean()*100:.1f}%",flush=True)
if cosa=='opzioni':
    for f in(40,):
        for k in 'PSR':
            for p in(.55,.7,.85):
                b=[gioca(fissa(f,opt=o),rally(k),p,PR[k],M,5) for o in range(4)]
                print(f"  io {p} {f}% fisso contro {NOMI[k]}: vinco senza {b[0][2].mean()*100:.1f}% call {b[1][2].mean()*100:.1f}% put su di me {b[2][2].mean()*100:.1f}% put sull'altro {b[3][2].mean()*100:.1f}% | guadagno medio della put sull'altro {np.mean((b[3][0].pay-b[3][0].prem)/b[3][0].base)*100:+.2f}% del capitale, paga nel {np.mean(b[3][0].pay>0)*100:.1f}%",flush=True)
if cosa=='quote':
    for k in 'PSR':
        for p in(.6,.7,.8): print(f"  {NOMI[k]} io {p}:",{f:round(gioca(fissa(f),rally(k),p,PR[k],M,6)[2].mean()*100,1) for f in range(10,101,10)},f"{time.time()-t0:.0f}s",flush=True)
print(f"-- {cosa} {time.time()-t0:.1f}s",flush=True)
