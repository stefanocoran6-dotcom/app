#!/usr/bin/env python3
# Ultime verifiche esatte: ordine dei Rally per quota, ritocchi, put monotona, partite chiuse prima della 9
import sys; sys.argv=['x','niente']
import numpy as np, itertools, time
from buchi import solo,mio,duello,quant,sveglio
from buchi_lib import sveglio2
from partite import *
t0=time.time()
P=solo(.55,(10,20),(),(5,'ps')); R=solo(.85,(60,70,80),(4,7),(10,'call'))
print("quota fissa, conto esatto: vinco contro Prudente / Sveglio / Spericolato")
for p in(.6,.7,.8):
    for f in(20,30,40,50,60,70): c,w=mio(p,f); print(f"  io {p} quota {f}%: {duello(c,w,P)*100:.1f} / {sveglio(p,f=f)[0]*100:.1f} / {duello(c,w,R)*100:.1f}")
print("Rally ritoccati (40% fisso, io 60/70/80):")
for n,S in(('Prudente 45%',solo(.45,(10,20),(),(5,'ps'))),('Spericolato 80%',solo(.80,(60,70,80),(4,7),(10,'call'))),('Spericolato 75%',solo(.75,(60,70,80),(4,7),(10,'call')))): print("  ",n,[round(duello(*mio(p),S)*100,1) for p in(.6,.7,.8)],"mediano",int(quant(np.where(S['o'],0,S['res']),S['pr'],.5)),"a zero",round((S['pr']*S['z']).sum()*100,1))
print("   Sveglio che con la leva investe 10-20%",[round(sveglio2(p,fl=(10,20))[0]*100,1) for p in(.6,.7,.8)])
from math import comb
d=[comb(9,k)*.85**k*.15**(9-k) for k in range(10)]; med=next(k for k in range(10) if sum(d[:k+1])>=.5)
print("capitale tipico all'85% per quota (giuste mediane",med,"):",{f:int(100000*(1+f/100)**med*(1-f/100)**(9-med)) for f in range(10,101,10)})
viol={'regola':0,'meta':0}; tot=0
for a,b,c in itertools.product(range(10,101,10),repeat=3):
    for r1 in(1,0):
        for r2 in(1,0):
            k=.95*(1+a/100*(1 if r1 else -1))*(1+b/100*(1 if r2 else -1))
            if k<=1e-9: continue
            tot+=1; g=k*(1+c/100); s=k*(1-c/100); n=r1+r2; P3={0:.3,1:.15}
            f1=lambda cap,cnt:cap+min(P3.get(cnt,0),max(0,.95-cap)); f2=lambda cap:cap+min(.3,max(0,.95-cap)/2)
            viol['regola']+=f1(s,n)>f1(g,n+1)+1e-9; viol['meta']+=f2(s)>f2(g)+1e-9
print("put su di se': casi (quote ed esiti di 7 e 8, quota della 9) in cui sbagliare la 9 rende di piu':",viol,"su",tot)
def sempre(t,s,o,lab,rng):
    m=len(s.cap); return np.zeros(m,int),np.full(m,100),np.full(m,t in(4,7)),np.zeros(m,bool)
for n,pol in(('sempre tutto',sempre),('40% e leva 100% alla 4 e 7',fissa(40,((4,7),100)))):
    A,B,w=gioca(pol,pol,.7,.7,300000,31); f=np.where(A.out|B.out,np.maximum(A.tout,B.tout),0)
    print(f"  due al 70%, {n}: partita chiusa prima della 9 {np.mean((f>0)&(f<9))*100:.1f}%, prima della 7 {np.mean((f>0)&(f<7))*100:.1f}%, nessun vincitore (eliminati insieme) {np.mean(A.out&B.out)*100:.1f}%")
print(f"-- {time.time()-t0:.1f}s")
