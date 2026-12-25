#!/usr/bin/env python3
# Partite a due: simulatore con le regole esatte (euro interi) + strategia migliore con programmazione dinamica. Serve numpy.
import numpy as np, math, sys, time, os
f32=np.float32
START=100000; LOAN=10000
K=int(os.environ.get('K','16')); H=1.0/K         # griglie in decadi, passo 1/16 (K=32 per il controllo fine)
LO=2.0; N=int(7.25*K)+1; G=10.0**(LO+H*np.arange(N)); I0=2*K   # capitale 100 euro ... 178 milioni; I0 = 10.000 euro
C_LO,C_STEP,NC=3.0,0.75,8;  GC=10.0**(C_LO+C_STEP*np.arange(NC))   # capitale prima della 7
R_LO,NR=-2.5,int(3.75*K)+1;  GR=10.0**(R_LO+H*np.arange(NR))                  # mio capitale / capitale prima della 7
Q_LO,NQ=-3.5,7*K+1; GQ=10.0**(Q_LO+H*np.arange(NQ))                  # capitale altro / mio capitale prima della 7
PR={'P':.55,'S':.70,'R':.85,'N':.70}
NOMI={'P':'Prudente','S':'Sveglio','R':'Spericolato','N':'Neutro 40%'}
PCT=np.array([0,10,5,5])                         # premi: niente, call su di se', put su di se', put sull'altro
def mult(f,lev,ok):
    m=(1+2.9*f if ok else 1-3.1*f) if lev else (1+f if ok else 1-f)
    return 0.0 if m<1e-9 else m
def dl(m): return math.log10(m)*K
def prob(p,l,spread):
    return np.clip(p+(1-l)*spread,.02,.98) if spread else (p if np.isscalar(l) else np.full(len(l),p))

# ------------------------------------------------------------------ simulatore
class Lato:
    def __init__(s,M):
        z=lambda d:np.zeros(M,d)
        s.cap=np.full(M,START,np.int64); s.loan=z(bool); s.out=z(bool); s.lev=z(bool); s.opt=z(np.int64)
        s.base=z(np.int64); s.prem=z(np.int64); s.cnt=z(np.int64); s.loan3=z(bool); s.zero=z(bool); s.zero9=z(bool)
        s.uso=np.zeros((M,3),bool); s.tout=z(np.int64); s.basso=z(bool); s.falli=z(np.int64)
def muovi(s,t,f,lev,ok,vivo):
    inv=(s.cap*f+50)//100; inter=np.where(lev,(inv+5)//10,0); g=np.where(lev,3*inv,inv)
    nc=np.maximum(np.where(ok,s.cap+g-inter,s.cap-g-inter),0); nc=np.where(vivo,nc,s.cap)
    z=vivo&(nc==0); primo=z&~s.loan; secondo=z&s.loan; s.zero|=z
    if t==9: s.zero9|=primo                      # prestito dato e tolto subito: risultato 0
    else:
        nc=np.where(primo,LOAN,nc); s.loan|=primo
        if t>=7: s.loan3|=primo
    s.out|=secondo; s.tout=np.where(secondo,t,s.tout); s.cap=nc
    s.basso|=vivo&(t<9)&(nc>0)&(nc<LOAN)&~s.loan
    s.uso[:,(t-1)//3]|=lev&vivo; s.lev|=lev&vivo
    if t>=7: s.cnt+=(ok&vivo)
def incassa(s,o):
    b=s.base; q30=(30*b+50)//100; q15=(15*b+50)//100
    p=np.where((s.opt==1)&(s.cnt==3),q30,0)
    perso=np.maximum(0,b-s.prem-(s.cap-LOAN*s.loan3))
    p=np.where(s.opt==2,np.minimum(np.where(s.cnt==0,q30,np.where(s.cnt==1,q15,0)),perso),p)
    return np.where(s.opt==3,np.where(o.cnt==0,q30,np.where(o.cnt==1,q15,0)),p)
def gioca(polA,polB,pA,pB,M,seed,spread=0.,foto=None):
    rng=np.random.default_rng(seed)
    lab=np.argsort(rng.random((M,3,3)),axis=2).reshape(M,9)   # in ogni blocco: 0 facile, 1 media, 2 difficile, ordine a caso
    A,B=Lato(M),Lato(M); chiusa=np.zeros(M,bool)
    for t in range(1,10):
        if t in(4,7): A.lev[:]=False; B.lev[:]=False
        vivo=~chiusa
        if foto is not None: foto(t,A,B,vivo)
        oA,fA,lA,xA=polA(t,A,B,lab,rng); oB,fB,lB,xB=polB(t,B,A,lab,rng)
        if t==7:
            for s,o in((A,oA),(B,oB)):
                s.opt=np.where(vivo,o,0); s.base=s.cap.copy(); s.prem=(s.base*PCT[s.opt]+50)//100; s.cap=s.cap-s.prem
        l=lab[:,t-1]
        okA=(rng.random(M)<prob(pA,l,spread))&~xA; okB=(rng.random(M)<prob(pB,l,spread))&~xB
        A.falli+=xA&vivo
        muovi(A,t,fA,lA,okA,vivo); muovi(B,t,fB,lB,okB,vivo)
        chiusa|=A.out|B.out
    A.pay=incassa(A,B); B.pay=incassa(B,A)
    for s in(A,B): s.res=np.where(s.out,0,s.cap+s.pay-LOAN*s.loan)
    win=np.where(A.res>B.res,1.,np.where(A.res==B.res,.5,0.))
    win=np.where(A.out&B.out,.5,np.where(A.out,0.,np.where(B.out,1.,win)))
    A.pari=(~A.out&~B.out&(A.res==B.res))
    return A,B,win
def rally(kind,var=None):
    def pol(t,s,o,lab,rng):
        M=len(s.cap); no=np.zeros(M,bool)
        if kind=='P': return np.full(M,2),rng.integers(1,3,M)*10,no,no
        if kind=='N': return np.zeros(M,int),np.full(M,40),no,no
        if kind=='S':
            f=np.where(s.cap<o.cap,40,30)
            if var=='audace': f=np.where(s.cap<o.cap,rng.integers(5,7,M),rng.integers(3,5,M))*10
            return np.zeros(M,int),f,(lab[:,t-1]==0)&(t>=4),no
        lev=np.full(M,t in(4,7))
        if var=='caso': lev=(t>=4)&~s.lev&(rng.random(M)<1/(3-(t-1)%3))
        return np.ones(M,int),rng.integers(6,9,M)*10,lev,no
    return pol
def fissa(f,lev=None,opt=0):                     # lev=(domande,quota) oppure ('facile',quota)
    def pol(t,s,o,lab,rng):
        M=len(s.cap); no=np.zeros(M,bool); ff=np.full(M,f); lv=no
        if lev:
            lv=(lab[:,t-1]==0)&(t>=4) if lev[0]=='facile' else np.full(M,t in lev[0]); ff=np.where(lv,lev[1],f)
        return np.full(M,opt),ff,lv,no
    return pol

# ------------------------------------------------------------------ strategia migliore
def shift_last(W,d):
    n=W.shape[-1]; j=np.clip(np.arange(n)+d,0,n-1); k=np.minimum(j.astype(np.int64),n-2); w=(j-k).astype(f32)
    return W[...,k]*(1-w)+W[...,k+1]*w
def take_my(W,j):
    n=W.shape[-2]; j=np.clip(j,0,n-1); k=np.minimum(j.astype(np.int64),n-2); w=(j-k).astype(f32)[:,None]
    return W[...,k,:]*(1-w)+W[...,k+1,:]*w
def spezza(j,n):
    j=np.clip(j,0,n-1); k=np.minimum(j.astype(np.int64),n-2); return k,j-k
def bil(E,a,b,c,jx,jy):
    kx,wx=spezza(jx,E.shape[-2]); ky,wy=spezza(jy,E.shape[-1])
    return (1-wx)*((1-wy)*E[a,b,c,kx,ky]+wy*E[a,b,c,kx,ky+1])+wx*((1-wy)*E[a,b,c,kx+1,ky]+wy*E[a,b,c,kx+1,ky+1])
def tri(E,a,b,c,jc,jr,jq):
    kc,wc=spezza(jc,NC); return (1-wc)*bil5(E,a,b,c,kc,jr,jq)+wc*bil5(E,a,b,c,kc+1,jr,jq)
def bil5(E,a,b,c,kc,jx,jy):
    kx,wx=spezza(jx,NR); ky,wy=spezza(jy,NQ)
    return (1-wx)*((1-wy)*E[a,b,c,kc,kx,ky]+wy*E[a,b,c,kc,kx,ky+1])+wx*((1-wy)*E[a,b,c,kc,kx+1,ky]+wy*E[a,b,c,kc,kx+1,ky+1])
TIPI=('call','ps0','ps1','po0','po1')
C_=np.arange(NC)
IX=np.clip(np.rint((C_LO+C_STEP*C_+R_LO-LO)*K).astype(int)[:,None]+np.arange(NR),0,N-1)
IY=np.clip(np.rint((C_LO+C_STEP*C_+Q_LO-LO)*K).astype(int)[:,None]+np.arange(NQ),0,N-1)
RZ=np.clip(np.rint((4-C_LO-C_STEP*C_-R_LO)*K).astype(int),0,NR-1); QZ=np.clip(np.rint((4-C_LO-C_STEP*C_-Q_LO)*K).astype(int),0,NQ-1)
zp_m=lambda W:W[:,I0:I0+1,:]
zp_o=lambda W:np.take_along_axis(W,RZ[None,:,None,None],axis=-2)
zy_m=lambda W:W[...,I0:I0+1]
zy_o=lambda W:np.take_along_axis(W,QZ[None,None,:,None,None],axis=-1)
class Migliore:
    def __init__(s,kind,pme,spread=0.,opz=True,leva=True,levf=1.0,fallo=False,sotto=False):
        s.kind=kind; s.pme=pme; s.pr=PR[kind]; s.spread=spread; s.opz=opz; s.fallo=fallo
        s.L3=(kind=='S') or spread>0; s.F={'P':3,'R':2}.get(kind,1); s.U=s.F*(3 if s.L3 else 1)
        s.modi=(0,1) if kind=='S' else (0,)
        s.ACT=[(k/10,0) for k in range(1,11)]+([(levf,1)] if leva else [])
        s.E={}; s.EO={}; s.W={}; s.solve(sotto)
    def labs(s,t,ls):
        if not s.L3: return [(1.,1,0)]
        i=(t-1)%3
        if i==0: return [(1/3,l,l) for l in range(3)]
        if i==1: return [(.5,l,3-ls-l) for l in range(3) if l!=ls]
        return [(1.,ls,0)]
    def attivi(s,t):
        lss=[0] if (not s.L3 or (t-1)%3==0) else [0,1,2]
        fls={'P':{8:[0,1],9:[0,1,2]},'R':{8:[0,1],9:[0,1]}}.get(s.kind,{}).get(t,[0])
        return [ls*s.F+fl for ls in lss for fl in fls]
    def rami(s,t,u,lab,ls2,dietro):              # (prob, altro giusta?, moltiplicatore, stato dopo, bonus opzione dell'altro)
        fl=u%s.F; k=s.kind; p=float(prob(s.pr,lab,s.spread)); lv=int(t in(4,7))
        mv={'P':[(.5,.1,0),(.5,.2,0)],'N':[(1.,.4,0)],'S':[(1.,.4 if dietro else .3,int(lab==0 and t>=4))],
            'R':[(1/3,.6,lv),(1/3,.7,lv),(1/3,.8,lv)]}[k]
        pre={'P':.95,'R':.90}.get(k,1.) if t==7 else 1.
        out=[]
        for q,f,lev in mv:
            for r in(1,0):
                fl2=0; bon=0.
                if t>=7 and k=='P':
                    c=(fl if t>7 else 0)+r
                    if t<9: fl2=min(c,2)
                    else: bon={0:.514,1:.19}.get(c,0.)
                if t>=7 and k=='R':
                    al=(fl if t>7 else 1)*r
                    if t<9: fl2=al
                    else: bon=.0381*al
                out.append((q*(p if r else 1-p),r,mult(f,lev,r)*pre,ls2*s.F+fl2,bon))
        return out
    def v9(s,br,p,x,y,C=None,tipo=None):         # ultima domanda, esatta sui punti della griglia
        shp=np.broadcast_shapes(x.shape,y.shape); V=np.empty((2,2,2)+shp,f32); pz=sum(b[0] for b in br if b[2]<=0)
        def pv(z,oL,sel=None):
            T=0.
            for pr,r,m,_,bon in br:
                if sel is not None and r!=sel: continue
                if m<=0 and oL: T=T+pr; continue
                d=z-(y*m*(1+bon)-LOAN*oL); T=T+pr*((d>1.)+.5*(np.abs(d)<=1.))
            return T
        P3={0:.30,1:.15}
        for mL in(0,1):
            for oL in(0,1):
                bu=bl=None
                for f,lev in s.ACT:
                    Q=0.
                    for r in(1,0):
                        m=mult(f,lev,r)
                        if m<=0 and mL: v=.5*pz*oL
                        else:
                            xe=x*m; z=xe-LOAN*mL
                            if tipo is None: v=pv(z,oL)
                            elif tipo=='call': v=pv(z+(.30*C if r else 0.),oL)
                            elif tipo[:2]=='ps': v=pv(z+np.minimum(P3.get(int(tipo[2])+r,0.)*C,np.maximum(0.,.95*C-xe)),oL)
                            else: c=int(tipo[2]); v=pv(z+P3.get(c+1,0.)*C,oL,1)+pv(z+P3.get(c,0.)*C,oL,0)
                        Q=Q+(p if r else 1-p)*v
                    if s.fallo and not lev and f in(.1,1.): Q=np.maximum(Q,v)
                    if lev: bl=Q
                    else: bu=Q if bu is None else np.maximum(bu,Q)
                V[mL,1,oL]=bu; V[mL,0,oL]=bu if bl is None else np.maximum(bu,bl)
        return V
    def integ(s,WR,WW,br,zy):
        E=0.
        for pr,r,m,u2,_ in br:
            W=(WR if r else WW)[u2]
            if m>0: T=shift_last(W,dl(m))
            else: T=np.empty_like(W); T[:,:,0]=zy(W[:,:,1]); T[:,:,1]=1.
            E=E+f32(pr)*T
        return E
    def act(s,ER,EW,p,levok,Eo,zp,J):
        out=np.empty((2,2)+ER.shape[2:-2]+(len(J),ER.shape[-1]),f32); Eo=Eo.reshape((2,)+(1,)*(ER.ndim-3)).astype(f32); p=f32(p)
        for mL in(0,1):
            for mV in(0,1):
                best=None
                for f,lev in s.ACT:
                    if lev and(mV or not levok): continue
                    v=1 if lev else mV; mw=mult(f,lev,0)
                    QR=take_my(ER[mL,v],J+dl(mult(f,lev,1)))
                    QW=take_my(EW[mL,v],J+dl(mw)) if mw>0 else(zp(EW[1,v]) if mL==0 else Eo)
                    Q=p*QR+(1-p)*QW
                    if s.fallo and not lev and f in(.1,1.): Q=np.maximum(Q,QW)
                    best=Q if best is None else np.maximum(best,Q)
                out[mL,mV]=best
        return out
    def passo(s,t,Wn,tieni=True,extra=None):     # una domanda all'indietro, griglia principale
        if t in(3,6): Wn=Wn[:,:,[0,0]]
        W=np.zeros((s.U,2,2,2,N,N),f32); W0=np.zeros_like(W) if extra else None; E_={}
        for u in s.attivi(t):
            for pl,lab,ls2 in s.labs(t,u//s.F):
                p=float(prob(s.pme,lab,s.spread)); Vm=[]; V0=[]
                for d in s.modi:
                    br=s.rami(t,u,lab,ls2,d); Eo=np.array([0.,.5*sum(b[0] for b in br if b[2]<=0)])
                    E=s.integ(Wn,Wn,br,zy_m); E_[(u,lab,d)]=(E,Eo)
                    V=s.act(E,E,p,t>=4,Eo,zp_m,np.arange(N)*1.)
                    V0.append(V); Vm.append(extra(V,u,lab,d,br,p,Eo) if extra else V)
                mix=lambda L:L[0] if len(L)==1 else np.where(MASK,L[1],L[0])
                W[u]+=f32(pl)*mix(Vm)
                if extra: W0[u]+=f32(pl)*mix(V0)
        if tieni: s.E[t]=E_; s.W[t]=W
        return(W,W0) if extra else W
    def solve(s,sotto):
        global MASK
        MASK=G[None,:]<G[:,None]; MO=GQ[None,:]<GR[:,None]; y=G[None,:]; x=G[:,None]
        W=np.zeros((s.U,2,2,2,N,N),f32); Cg=GC[:,None,None]; xo=Cg*GR[None,:,None]; yo=Cg*GQ[None,None,:]
        O={k:np.zeros((s.U,2,2,2,NC,NR,NQ),f32) for k in TIPI} if s.opz else None
        for u in s.attivi(9):
            for pl,lab,ls2 in s.labs(9,u//s.F):
                p=float(prob(s.pme,lab,s.spread)); R=[s.rami(9,u,lab,ls2,d) for d in s.modi]
                V=[s.v9(b,p,x,y) for b in R]; W[u]+=f32(pl)*(V[0] if len(V)==1 else np.where(MASK,V[1],V[0]))
                if s.opz:
                    for k in TIPI:
                        V=[s.v9(b,p,xo,yo,Cg,k) for b in R]; O[k][u]+=f32(pl)*(V[0] if len(V)==1 else np.where(MO,V[1],V[0]))
        s.W[9]=W; W8=s.passo(8,W)
        if not s.opz:
            Wt=W8
            for t in range(7,0,-1): Wt=s.passo(t,Wt)
            s.inizio={'senza opzioni':float(Wt[0,0,0,0,3*K,3*K])}; return
        cat=lambda W:W[...,IX[:,:,None],IY[:,None,:]]
        D=cat(W); O8={k:np.zeros_like(O[k]) for k in TIPI}; s.EO[8]={}; JR=np.arange(NR)*1.
        for u in s.attivi(8):
            for pl,lab,ls2 in s.labs(8,u//s.F):
                p=float(prob(s.pme,lab,s.spread)); VV={k:[] for k in TIPI}
                for d in s.modi:
                    br=s.rami(8,u,lab,ls2,d); Eo=np.array([0.,.5*sum(b[0] for b in br if b[2]<=0)])
                    e={'dead':s.integ(D,D,br,zy_o),'Eo':Eo}
                    for k in('call','ps0','ps1'): e[k]=s.integ(O[k],O[k],br,zy_o)
                    e['po0']=s.integ(O['po1'],O['po0'],br,zy_o); e['po1']=s.integ(D,O['po1'],br,zy_o); s.EO[8][(u,lab,d)]=e
                    for k,(a,b) in {'call':('call','dead'),'ps0':('ps1','ps0'),'ps1':('dead','ps1'),'po0':('po0','po0'),'po1':('po1','po1')}.items():
                        VV[k].append(s.act(e[a],e[b],p,True,Eo,zp_o,JR))
                for k in TIPI: O8[k][u]+=f32(pl)*(VV[k][0] if len(s.modi)==1 else np.where(MO,VV[k][1],VV[k][0]))
        D=cat(W8); s.EO[7]={}; ix=np.arange(N)
        kc,wc=spezza((LO+H*ix-C_LO)/C_STEP,NC); kc=kc[:,None]; wc=wc[:,None].astype(f32); jq=np.clip(ix[None,:]-ix[:,None]+int(-Q_LO*K),0,NQ-1)
        def extra(V,u,lab,d,br,p,Eo,quali=('call','ps','po')):
            if (u,lab,d) not in s.EO[7]:
                e={'dead':s.integ(D,D,br,zy_o),'Eo':Eo}
                for a,b in(('call','call'),('ps1','ps1'),('ps0','ps0')): e[a]=s.integ(O8[b],O8[b],br,zy_o)
                e['po']=s.integ(O8['po1'],O8['po0'],br,zy_o); s.EO[7][(u,lab,d)]=e
            e=s.EO[7][(u,lab,d)]
            for k in quali:
                a,b,R0={'call':('call','dead',.90),'ps':('ps1','ps0',.95),'po':('po','po',.95)}[k]
                v=s.act(e[a],e[b],p,True,Eo,zp_o,np.array([(math.log10(R0)-R_LO)*K]))[...,0,:]
                V=np.maximum(V,(1-wc)*v[...,kc,jq]+wc*v[...,kc+1,jq])
            return V
        s.inizio={}
        def indietro(W7,tieni):
            Wt=W7
            for t in range(6,0,-1): Wt=s.passo(t,Wt,tieni)
            return float(Wt[0,0,0,0,3*K,3*K])
        W7,W70=s.passo(7,W8,True,extra)
        s.inizio['senza opzioni']=indietro(W70,False)
        if sotto:
            for q in('call','ps','po'):
                w,_=s.passo(7,W8,False,lambda *a:extra(*a,quali=(q,))); s.inizio['solo '+q]=indietro(w,False)
        s.inizio['tutte']=indietro(W7,True)
    # ---- uso nella simulazione
    def __call__(s,t,A,B,lab,rng):
        M=len(A.cap); l=lab[:,t-1]; i=(t-1)%3; d=((B.cap<A.cap)&(s.kind=='S')).astype(np.int64)
        if t==9: return s.scelta9(A,B,l,d)
        zr=np.zeros(M,np.int64); ls=zr; lk=zr+1
        if s.L3: lk=l; ls=zr if i==0 else(lab[:,t-2] if i==1 else l)
        fl=zr
        if t==8: fl=np.minimum(B.cnt,2) if s.kind=='P' else((B.cnt==1)*1 if s.kind=='R' else zr)
        u=ls*s.F+fl; r=dict(q=np.full(M,-1.),o=zr.copy(),f=zr.copy()+10,l=np.zeros(M,bool),x=np.zeros(M,bool))
        jx=(np.log10(np.maximum(A.cap,1))-LO)*K; jy=(np.log10(np.maximum(B.cap,1))-LO)*K
        if s.opz and t>=7:
            C=np.log10(np.maximum(A.cap if t==7 else A.base,1)); jc=(C-C_LO)/C_STEP; jq=(np.log10(np.maximum(B.cap,1))-C-Q_LO)*K; jr=(np.log10(np.maximum(A.cap,1))-C-R_LO)*K
        def valuta(idx,ER,EW,Eo,p,o,j0,principale):
            if len(idx)==0: return
            mL=A.loan[idx]*1; mV=A.lev[idx]*1; oL=B.loan[idx]*1; uno=np.ones(len(idx),np.int64)
            if principale: g=lambda W,a,v,j:bil(W,a,v,oL,j,jy[idx]); jz=uno*I0*1.
            else: g=lambda W,a,v,j:tri(W,a,v,oL,jc[idx],j,jq[idx]); jz=(4-C[idx]-R_LO)*K
            for f,lev in s.ACT:
                if lev and t<4: continue
                v=uno if lev else mV; mw=mult(f,lev,0)
                QW=g(EW,mL,v,j0+dl(mw)) if mw>0 else np.where(mL==0,g(EW,uno,v,jz),Eo[oL])
                Q=p*g(ER,mL,v,j0+dl(mult(f,lev,1)))+(1-p)*QW
                if lev: Q=np.where(mV==0,Q,-1.)
                prove=[(Q,False)]+([(QW,True)] if s.fallo and not lev and f in(.1,1.) else [])
                for q,falso in prove:
                    up=q>r['q'][idx]+(1e-3 if falso else 1e-5); ii=idx[up]
                    r['q'][ii]=q[up]; r['o'][ii]=o; r['f'][ii]=round(f*100); r['l'][ii]=bool(lev); r['x'][ii]=falso
        viva=np.zeros(M,bool)
        if s.opz and t==8: viva=((A.opt==1)&(A.cnt==1))|((A.opt==2))|((A.opt==3))
        for key,(E,Eo) in s.E[t].items():
            sel=(u==key[0])&(lk==key[1])&(d==key[2]); p=float(prob(s.pme,key[1],s.spread))
            idx=np.nonzero(sel&~viva)[0]; valuta(idx,E,E,Eo,p,0,jx[idx],True)
            if s.opz and t==7:
                e=s.EO[7][key]
                for o,(a,b,R0) in {1:('call','dead',.90),2:('ps1','ps0',.95),3:('po','po',.95)}.items():
                    valuta(idx,e[a],e[b],Eo,p,o,np.full(len(idx),(math.log10(R0)-R_LO)*K),False)
            if s.opz and t==8:
                e=s.EO[8][key]
                for cond,a,b in(((A.opt==1)&(A.cnt==1),'call','dead'),((A.opt==2)&(A.cnt==0),'ps1','ps0'),((A.opt==2)&(A.cnt==1),'dead','ps1'),
                                ((A.opt==3)&(B.cnt==0),'po0','po0'),((A.opt==3)&(B.cnt==1),'po1','po1')):
                    idx=np.nonzero(sel&viva&cond)[0]; valuta(idx,e[a],e[b],Eo,p,0,jr[idx],False)
        return r['o'],r['f'],r['l'],r['x']
    def scelta9(s,A,B,l,d):                      # ultima domanda: conto esatto partita per partita
        M=len(A.cap); x=A.cap*1.; y=B.cap*1.; p=prob(s.pme,l,s.spread); pr=prob(s.pr,l,s.spread); no=np.zeros(M,bool); un=np.ones(M)
        mv={'P':[(.5,.1*un,no),(.5,.2*un,no)],'N':[(1.,.4*un,no)],'S':[(1.,np.where(d==1,.4,.3),l==0)],'R':[(1/3,q*un,no) for q in(.6,.7,.8)]}[s.kind]
        P3=lambda c:np.where(c==0,.30,np.where(c==1,.15,0.)); es=[]
        for q,f,lv in mv:
            for r in(1,0):
                ye=np.rint(y*np.where(lv,1+2.9*f if r else np.maximum(0,1-3.1*f),1+f if r else 1-f)); c=B.cnt+r; pay=0.
                if s.kind=='P': pay=np.minimum(P3(c)*B.base,np.maximum(0,B.base-B.prem-ye))
                if s.kind=='R': pay=np.where(c==3,.30*B.base,0)
                es.append((q*(pr if r else 1-pr),c,(ye<1)&B.loan,ye+pay-LOAN*B.loan))
        pout=sum(e[0]*e[2] for e in es)
        def pv(xe,r):
            c=A.cnt+r; pay=np.where((A.opt==1)&(c==3),.30*A.base,0.)
            pay=np.where(A.opt==2,np.minimum(P3(c)*A.base,np.maximum(0,A.base-A.prem-(xe-LOAN*A.loan3))),pay); v=0.
            for pp,co,fu,zo in es:
                dz=xe+np.where(A.opt==3,P3(co)*A.base,pay)-LOAN*A.loan-zo; v=v+pp*np.where(fu,1.,(dz>2)+.5*(np.abs(dz)<=2))
            return np.where((xe<1)&A.loan,.5*pout,v)
        bq=np.full(M,-1.); bf=np.full(M,10); bl=no.copy(); bx=no.copy()
        for f,lev in s.ACT:
            QW=pv(np.rint(x*mult(f,lev,0)),0); Q=p*pv(np.rint(x*mult(f,lev,1)),1)+(1-p)*QW
            if lev: Q=np.where(A.lev,-1.,Q)
            for q,falso in [(Q,False)]+([(QW,True)] if s.fallo and not lev and f in(.1,1.) else []):
                up=q>bq+(1e-3 if falso else 1e-6); bq=np.where(up,q,bq); bf=np.where(up,round(f*100),bf); bl=np.where(up,bool(lev),bl); bx=np.where(up,falso,bx)
        return np.zeros(M,int),bf,bl,bx

def riga(tit,A,B,w):
    M=len(w); print(f"{tit}: vince {w.mean()*100:.1f}% (+/-{100*w.std()/M**.5*2:.1f}) pari {A.pari.mean()*100:.1f}% | mediana mia {np.median(A.res):,.0f} altro {np.median(B.res):,.0f} | io: a zero {A.zero.mean()*100:.1f}% fuori {A.out.mean()*100:.1f}% leva bl2 {A.uso[:,1].mean()*100:.0f}% bl3 {A.uso[:,2].mean()*100:.0f}% opz(no/call/put mia/put altro) {[round((A.opt==k).mean()*100) for k in range(4)]} falli {A.falli.astype(bool).mean()*100:.1f}% | altro: a zero {B.zero.mean()*100:.1f}% fuori {B.out.mean()*100:.1f}%",flush=True)
if __name__=='__main__':
    t0=time.time(); c=sys.argv[1]
    if c=='fisse':
        M=int(sys.argv[2])
        for sp in(0.,.15):
            for k in 'PSR':
                for p in(.6,.7,.8): A,B,w=gioca(fissa(40),rally(k),p,PR[k],M,1,sp); riga(f"[diff +/-{sp}] 40% fisso, io {p}, {NOMI[k]}",A,B,w)
        for k,v in(('S','audace'),('R','caso')):
            for p in(.6,.7,.8): A,B,w=gioca(fissa(40),rally(k,v),p,PR[k],M,2); riga(f"[variante {v}] 40% fisso, io {p}, {NOMI[k]}",A,B,w)
    if c=='migliore':
        k,p,M=sys.argv[2],float(sys.argv[3]),int(sys.argv[4]); op=sys.argv[5:]
        sp=.15 if 'diff' in op else 0.
        s=Migliore(k,p,spread=sp,opz='noopz' not in op,leva='noleva' not in op,levf=.4 if 'leva40' in op else 1.,fallo='fallo' in op,sotto='sotto' in op)
        print(f"{NOMI[k]} io {p} {op} valore calcolato {({a:round(b*100,1) for a,b in s.inizio.items()})} tempo soluzione {time.time()-t0:.1f}s",flush=True)
        A,B,w=gioca(s,rally(k),p,PR[k],M,7,sp); riga(f"   simulata",A,B,w)
    print(f"-- {time.time()-t0:.1f}s",flush=True)
