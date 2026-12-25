#!/usr/bin/env python3
# Conti esatti (tutti i percorsi, euro interi) su Rally e 40% fisso; frequenza dei casi non previsti; prova a forza bruta della strategia migliore
import numpy as np, math, sys, time
from partite import *
t0=time.time(); cosa=sys.argv[1]
def passo_e(c,f,lev,ok):                           # capitale dopo la domanda, euro interi
    inv=(c*f+50)//100
    if lev: return np.maximum(0,c+(3*inv if ok else -3*inv)-(inv+5)//10)
    return np.maximum(0,c+(inv if ok else -inv))
def solo(p,quote,leva,opz):                        # tutti i percorsi di un Rally che non guarda l'avversario
    S=dict(c=np.array([START]),pr=np.array([1.]),l=np.array([False]),o=np.array([False]),z=np.array([False]),b=np.array([0]),pm=np.array([0]),k=np.array([0]),l3=np.array([False]))
    for t in range(1,10):
        if t==7: S['b']=S['c'].copy(); S['pm']=(S['b']*opz[0]+50)//100; S['c']=S['c']-S['pm']
        L=[]
        for f in quote:
            for ok in(1,0):
                n={k:v.copy() for k,v in S.items()}; q=(p if ok else 1-p)/len(quote); viva=~S['o']
                c=np.where(viva,passo_e(S['c'],f,t in leva,ok),S['c']); z=viva&(c==0); primo=z&~S['l']; sec=z&S['l']
                n['pr']=S['pr']*q; n['z']=S['z']|z; n['o']=S['o']|sec
                if t<9: c=np.where(primo,LOAN,c); n['l']=S['l']|primo; n['l3']=S['l3']|(primo&(t>=7))
                n['c']=c; n['k']=S['k']+(ok if t>=7 else 0); L.append(n)
        S={k:np.concatenate([n[k] for n in L]) for k in S}
        if t<=6:                                   # unisce i percorsi uguali
            key=S['c']*8+S['l']*4+S['o']*2+S['z']; u,i,j=np.unique(key,return_index=True,return_inverse=True); w=np.bincount(j,S['pr']); S={k:v[i] for k,v in S.items()}; S['pr']=w
    b=S['b']; q30=(30*b+50)//100; q15=(15*b+50)//100; pay=0
    if opz[1]=='call': pay=np.where(S['k']==3,q30,0)
    if opz[1]=='ps': pay=np.minimum(np.where(S['k']==0,q30,np.where(S['k']==1,q15,0)),np.maximum(0,b-S['pm']-(S['c']-LOAN*S['l3'])))
    S['pay']=pay; S['res']=S['c']+pay-LOAN*S['l']; return S
def quant(v,w,q):
    i=np.argsort(v); c=np.cumsum(w[i]); return v[i][np.searchsorted(c,q*c[-1])]
def mio(p,f=40):
    c=np.array([START]); w=np.array([1.])
    for t in range(9): c=np.concatenate([passo_e(c,f,0,1),passo_e(c,f,0,0)]); w=np.concatenate([w*p,w*(1-p)])
    return c,w
def duello(c,w,S):
    v=np.where(S['o'],-10**9,S['res']); i=np.argsort(v); v=v[i]; cu=np.concatenate([[0],np.cumsum(S['pr'][i])])
    a=cu[np.searchsorted(v,c,'left')]; b=cu[np.searchsorted(v,c,'right')]; return float((w*(a+b)/2).sum()/w.sum()/cu[-1])
def sveglio(pme,pr=.70,f=40):                      # tutti i percorsi dei due insieme: 4^9 per ogni posizione della facile nei blocchi 2 e 3
    tot=0; R=[]
    for e2 in(4,5,6):
        for e3 in(7,8,9):
            x=np.array([START]); y=np.array([START]); w=np.array([1.]); l=np.array([False]); o=l.copy(); zz=l.copy()
            for t in range(1,10):
                fs=np.where(y<x,40,30); lev=t in(e2,e3); X=[];Y=[];Wt=[];Ln=[];O=[];Z=[]
                for a in(1,0):
                    for b in(1,0):
                        ny=np.where(o,y,passo_e(y,fs,lev,b)); z=~o&(ny==0); pri=z&~l; sec=z&l
                        X.append(np.where(o,x,passo_e(x,f,0,a))); Wt.append(w*(pme if a else 1-pme)*(pr if b else 1-pr)); O.append(o|sec); Z.append(zz|z)
                        Y.append(np.where(pri,LOAN,ny) if t<9 else ny); Ln.append(l|pri if t<9 else l)
                x,y,w,l,o,zz=map(np.concatenate,(X,Y,Wt,Ln,O,Z))
            r=y-LOAN*l; tot+=(w*np.where(o,1.,np.where(x>r,1.,np.where(x==r,.5,0.)))).sum()/9; R.append((np.where(o,0,r),w/9,zz,o))
    r,w,z,o=map(np.concatenate,zip(*R)); return tot,quant(r,w,.5),(w*z).sum(),(w*o).sum(),(w*(r<=0)).sum()
if cosa=='esatti':
    P=solo(.55,(10,20),(),(5,'ps')); R=solo(.85,(60,70,80),(4,7),(10,'call'))
    for n,S in(('Prudente',P),('Spericolato',R)):
        w=S['pr']; r=np.where(S['o'],0,S['res'])
        print(f"  {n} da solo: percorsi {len(w)}, risultato mediano {quant(r,w,.5):,.0f}, 10% {quant(r,w,.1):,.0f}, 25% {quant(r,w,.25):,.0f}, 75% {quant(r,w,.75):,.0f}, 90% {quant(r,w,.9):,.0f}, medio {(r*w).sum():,.0f} | a zero almeno una volta {(w*S['z']).sum()*100:.2f}%, eliminato {(w*S['o']).sum()*100:.2f}%, risultato <=0 {(w*(r<=0)).sum()*100:.1f}%, negativo {(w*(r<0)).sum()*100:.1f}%, sotto 100.000 {(w*(r<START)).sum()*100:.1f}% | valore medio dell'opzione {(w*(S['pay']-S['pm'])/np.maximum(S['b'],1)).sum()*100:+.1f}% del capitale")
    for p in(.6,.7,.8):
        c,w=mio(p); s=sveglio(p)
        print(f"  40% fisso, io {p}: mediana mia {quant(c,w,.5):,.0f} | vinco contro Prudente {duello(c,w,P)*100:.1f}% Sveglio {s[0]*100:.1f}% (suo mediano {s[1]:,.0f}, a zero {s[2]*100:.1f}%, eliminato {s[3]*100:.1f}%, risultato<=0 {s[4]*100:.1f}%) Spericolato {duello(c,w,R)*100:.1f}%")
    print("  ritocchi possibili ai Rally (40% fisso, io 60/70/80%)")
    for n,S in [('Prudente al 40%',solo(.40,(10,20),(),(5,'ps'))),('Prudente al 45%',solo(.45,(10,20),(),(5,'ps'))),('Prudente al 50%',solo(.50,(10,20),(),(5,'ps'))),('Spericolato all 85% senza leva',solo(.85,(60,70,80),(),(10,'call'))),('Spericolato al 75%',solo(.75,(60,70,80),(4,7),(10,'call'))),('Spericolato al 70%',solo(.70,(60,70,80),(4,7),(10,'call'))),('Spericolato all 85% che investe 30-40-50%',solo(.85,(30,40,50),(4,7),(10,'call')))]:
        print(f"    {n}: {[round(duello(*mio(p),S)*100,1) for p in (.6,.7,.8)]} mediano {quant(np.where(S['o'],0,S['res']),S['pr'],.5):,.0f}")
    print("  arrotondamento e parita': due giocatori che investono sempre 40%")
    for p in(.55,.7,.85):
        c,w=mio(p); d=np.abs(c[:,None]-c[None,:]); W=w[:,None]*w[None,:]; k=np.round(np.log(c/1e5/.6**9)/np.log(1.4/.6)); ug=k[:,None]==k[None,:]
        print(f"    p={p}: stesso numero di giuste {(W*ug).sum()*100:.1f}% | capitale identico {(W*(d==0)).sum()*100:.1f}% | differenza 1-10 euro solo per l'arrotondamento {(W*((d>0)&(d<=10))).sum()*100:.1f}% (differenza massima a pari giuste {d[ug].max()} euro)")
if cosa=='casi':
    M=int(sys.argv[2]); tutto=fissa(100); ag=fissa(40,((4,7),100))
    def sempre(t,s,o,lab,rng):
        m=len(s.cap); return np.full(m,2),np.full(m,100),np.full(m,t in(4,7)),np.zeros(m,bool)
    def rep(tit,A,B,w):
        any_=lambda f:np.mean(f(A)|f(B))*100
        put=lambda s:s.out&(s.opt==2)&(s.tout>=8)
        print(f"  {tit}: tutti e due eliminati alla stessa domanda {np.mean(A.out&B.out)*100:.1f}% | almeno uno eliminato {np.mean(A.out|B.out)*100:.1f}% | qualcuno al primo zero proprio alla 9 {any_(lambda s:s.zero9):.1f}% (io {A.zero9.mean()*100:.1f}%) | risultato negativo per il prestito {any_(lambda s:~s.out&(s.res<0)):.1f}% | parita' esatta {np.mean(A.pari)*100:.1f}% di cui a risultato 0 {np.mean(A.pari&(A.res==0))*100:.1f}% | fra 1 e 9.999 euro senza prestito {any_(lambda s:s.basso):.1f}% | eliminato con la put su di se' in tasca {any_(put):.1f}% | opzione comprata su un capitale con dentro il prestito {any_(lambda s:(s.opt>0)&s.loan&~s.loan3):.1f}% | prestito preso in tutto {any_(lambda s:s.loan):.1f}%",flush=True)
        for n,s,o in(('io',A,B),):
            z=s.loan&~s.out&~o.out
            if z.sum()>200: print(f"      chi ha preso il prestito (io) vince alla fine {w[s.loan].mean()*100:.1f}%; se resta fra 1 e 9.999 senza prestito {w[s.basso].mean()*100 if s.basso.sum()>200 else float('nan'):.1f}%")
    for k in 'PSR': rep(f"40% fisso 70% contro {NOMI[k]}",*gioca(fissa(40),rally(k),.7,PR[k],M,11))
    rep("due al 70%: 40% e leva al 100% alla 4 e 7",*gioca(ag,ag,.7,.7,M,12)); rep("due al 70%: sempre tutto, leva alla 4 e 7, put su di se'",*gioca(sempre,sempre,.7,.7,M,13)); rep("due al 55%: sempre tutto, leva alla 4 e 7, put su di se'",*gioca(sempre,sempre,.55,.55,M,14))
    for k in sys.argv[3]:
        s=Migliore(k,.7); A,B,w=gioca(s,rally(k),.7,PR[k],M,15); rep(f"strategia migliore 70% contro {NOMI[k]}",A,B,w)
        f=A.out&(A.opt==2)&(A.tout>=8); val=np.where(A.cnt==0,.30,np.where(A.cnt==1,.15,0.))*A.base-LOAN; rb=np.where(B.out,-1e9,B.cap+B.pay-LOAN*B.loan)
        print(f"      se la put pagasse anche dopo il secondo zero: cambierebbe il vincitore nel {np.mean(f&(val>rb))*100:.2f}% delle partite; put pagata in media {np.mean(val[f]+LOAN) if f.any() else 0:,.0f} euro")
if cosa=='settemila':
    for k in sys.argv[2]:
        s=Migliore(k,.7,opz=False)
        for t,ys in((5,(100000,200000,500000)),(8,(100000,200000,500000))):
            for y in ys:
                jy=(math.log10(y)-LO)*K; us=s.attivi(t); f=lambda x,mL:np.mean([float(bil(s.W[t][u],mL,1,0,np.array([(math.log10(x)-LO)*K]),np.array([jy]))[0]) for u in us])*100
                print(f"  {NOMI[k]} con {y:,}, prima della domanda {t}, leva gia' usata: vinco con 7.000 euro rimasti {f(7000,0):.1f}% | con zero e prestito da 10.000 {f(10000,1):.1f}% | con 10.000 miei {f(10000,0):.1f}% | con 3.000 rimasti {f(3000,0):.1f}%",flush=True)
if cosa=='forza':                                  # controllo indipendente: albero completo delle ultime 3 domande, tutte le quote e tutte le leve, 4 opzioni
    kind,p,x0,y0=sys.argv[2],float(sys.argv[3]),float(sys.argv[4]),float(sys.argv[5]); pr=PR[kind]
    Q=[(q/10,0) for q in range(1,11)]; QL=[(q/10,1) for q in range(1,11)]
    def dopo(c,f,l,ok): return max(0.,c*(1+(2.9*f if ok else -3.1*f))) if l else max(0.,c*(1+(f if ok else -f)))
    P3={0:.30,1:.15}
    def altri(t,y,oL,oc):                          # esiti di Rally: prob, capitale, prestito, eliminato, giuste
        mv={'P':[(.5,.1,0),(.5,.2,0)],'R':[(1/3,.6,int(t==7)),(1/3,.7,int(t==7)),(1/3,.8,int(t==7))]}[kind]; out=[]
        for q,f,l in mv:
            for ok in(1,0):
                c=dopo(y,f,l,ok); e=False; L=oL
                if c<1e-6:
                    if oL: e=True
                    elif t<9: c=1e4; L=1
                    else: c=0.
                out.append((q*(pr if ok else 1-pr),c,L,e,oc+ok))
        return out
    def fine(x,mL,o,b,c,m3,al,yb):                 # P(vinco) dato il mio stato finale
        v=0.
        for q,cy,L,e,oc in al:
            if e: v+=q; continue
            ry=cy-1e4*L
            if kind=='P': ry+=min(P3.get(oc,0.)*yb,max(0.,.95*yb-cy))
            elif oc==3: ry+=.30*yb
            rx=x-1e4*mL
            if o==1 and c==3: rx+=.30*b
            elif o==2: rx+=min(P3.get(c,0.)*b,max(0.,.95*b-(x-1e4*m3)))
            elif o==3: rx+=P3.get(oc,0.)*b
            v+=q*(1. if rx>ry+1e-6 else .5 if abs(rx-ry)<=1e-6 else 0.)
        return v
    def gioco(t,x,y,mL,oL,mV,o,b,c,oc,m3,yb):
        al=altri(t,y,oL,oc); best=(-1,None); pout=sum(a[0] for a in al if a[3])
        for f,l in (Q if mV else Q+QL):
            tot=0.
            for ok in(1,0):
                w=p if ok else 1-p; cx=dopo(x,f,l,ok); L=mL; n3=m3
                if cx<1e-6:
                    if mL: tot+=w*.5*pout; continue
                    if t<9: cx=1e4; L=1; n3=1
                    else: cx=0.
                if t==9: tot+=w*fine(cx,L,o,b,c+ok,n3,al,yb); continue
                for a in al: tot+=w*a[0]*(1. if a[3] else gioco(t+1,cx,a[1],L,a[2],mV or l,o,b,c+ok,a[4],n3,yb)[0])
            if tot>best[0]+1e-12: best=(tot,(int(f*100),'leva' if l else ''))
        return best
    yy=y0*(.95 if kind=='P' else .90); ris={}
    for o,(n,pm) in enumerate((('niente',0),('call',.10),('put mia',.05),('put altro',.05))): ris[n]=gioco(7,x0*(1-pm),yy,0,0,0,o,x0,0,0,0,y0)
    s=Migliore(kind,p); j=lambda v:np.array([(math.log10(v)-LO)*K]); dp=float(bil(s.W[7][0],0,0,0,j(x0),j(y0))[0])
    print(f"  forza bruta {NOMI[kind]} io {p}, prima della 7: io {x0:,.0f} altro {y0:,.0f}: "+", ".join(f"{n} {v[0]*100:.1f}% {v[1]}" for n,v in ris.items())+f" | programmazione dinamica {dp*100:.1f}%")
print(f"-- {cosa} {time.time()-t0:.1f}s",flush=True)
