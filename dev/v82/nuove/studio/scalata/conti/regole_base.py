#!/usr/bin/env python3
# Conti esatti sulle regole (solo libreria standard, frazioni: niente caso, niente virgola mobile)
from fractions import Fraction as F
from math import comb
import itertools

def pc(x, n=1): return f"{float(x)*100:+.{n}f}%"

print("== a) scalata da solo, arrotondando a ogni passo")
def scala(modo):
    c = 100000; out = {}; mezzi = []
    for i in range(1, 28):
        pct = 10 if i <= 9 else 20 if i <= 18 else 30
        if modo == "guadagno_su":          # arrotonda il guadagno, mezzo all'insu'
            c = c + (c*pct*2 + 100)//200
        elif modo == "float_python":
            c = round(c*(1+pct/100))
        else:
            q, r = divmod(c*(100+pct), 100)
            if r == 50: mezzi.append(i)
            if modo == "mezzo_su": c = q + (r >= 50)
            elif modo == "mezzo_pari": c = q + (1 if r > 50 or (r == 50 and q % 2) else 0)
            elif modo == "tronca": c = q
        out[i] = c
    return out, mezzi
detto = {9:235795, 16:844897, 17:1013876, 18:1216651, 26:9924596, 27:12901975}
for modo in ("mezzo_su", "mezzo_pari", "tronca", "guadagno_su", "float_python"):
    o, mezzi = scala(modo)
    print(f"  {modo:13s}", {k:(o[k], 'ok' if o[k]==v else f'NO {o[k]-v:+d}') for k,v in detto.items()}, "passi con ,50 esatto:", mezzi)
x = F(100000)
for i in range(1,28):
    x *= F(110 if i<=9 else 120 if i<=18 else 130, 100)
    if i in detto: print(f"   senza arrotondare, {i} giuste: {float(x):.2f}")

print("== b) opzioni, valore medio in % del capitale prima della 7 (senza tetto)")
def dist3(p): return [comb(3,k)*p**k*(1-p)**(3-k) for k in range(4)]
for p in (F(1,4),F(40,100),F(1,2),F(55,100),F(60,100),F(70,100),F(80,100),F(85,100)):
    d = dist3(p)
    call = d[3]*F(30,100)-F(10,100); put = d[1]*F(15,100)+d[0]*F(30,100)-F(5,100)
    print(f"  p={float(p):.2f}  call {pc(call,2)}  put (su di se' senza tetto / sull'altro) {pc(put,2)}   P(call paga)={pc(d[3])} P(put paga)={pc(d[0]+d[1])}")
# p di pareggio
def zero(fun, a, b):
    a, b = float(a), float(b)
    for _ in range(80):
        m = (a+b)/2
        if (fun(a) > 0) == (fun(m) > 0): a = m
        else: b = m
    return a
print("  pareggio call a p =", round(zero(lambda p:.3*p**3-.1,.1,.99)*100,1), "%; pareggio put a p =", round(zero(lambda p:.15*3*p*(1-p)**2+.3*(1-p)**3-.05,.3,.95)*100,1), "%")

print("== b2) put su di se' con il tetto, per quota (tetto = perdita netta del blocco, premio escluso)")
for f in (10,20,30,40,60,100):
    q = F(f,100); r = []
    base = F(95,100)
    fin = [base*(1+q)**k*(1-q)**(3-k) for k in range(4)]
    pay = [min(F(30,100),base-fin[0]), min(F(15,100),max(0,base-fin[1])), F(0), F(0)]
    for p in (F(55,100),F(70,100),F(85,100)):
        d = dist3(p); r.append(pc(sum(d[k]*pay[k] for k in range(4))-F(5,100),2))
    print(f"  quota {f}%: paga con 0 giuste {pc(pay[0])}, con 1 giusta {pc(pay[1])}; fine blocco 0/1/2/3 giuste:", [f"{float(fin[k]+pay[k])*100:.1f}" for k in range(4)], " medio 55/70/85:", r)

print("== c) capitale tipico al 70%, stessa quota sempre")
p = F(7,10); dist = [comb(9,k)*p**k*(1-p)**(9-k) for k in range(10)]
cum = F(0)
for k in range(10):
    cum += dist[k]
    if cum >= F(1,2): med = k; break
print("  giuste mediane su 9:", med, " P(meno di 6)=",pc(sum(dist[:6]))," P(6)=",pc(dist[6]))
for f in (10,20,25,30,40,50,60,70,100):
    q = F(f,100); val = [100000*(1+q)**k*(1-q)**(9-k) for k in range(10)]
    print(f"  quota {f}%: mediano {float(val[med]):,.0f}  medio {float(sum(d*v for d,v in zip(dist,val))):,.0f}  P(sotto 100.000)={pc(sum(d for d,v in zip(dist,val) if v<100000))}  P(zero)={pc(sum(d for d,v in zip(dist,val) if v==0),2)}")

print("== 1) leva")
def L(q, ok): return max(F(0), 1+3*q-F(1,10)*q) if ok else max(F(0), 1-3*q-F(1,10)*q)
print("  esempio 40%:", float(L(F(4,10),1)*100000), float(L(F(4,10),0)*100000), "grezzo se sbagli:", float((1-F(31,10)*F(4,10))*100000))
print("  quota oltre cui un errore azzera:", float(F(10,31))*100)
for f in range(10,101,10):
    q = F(f,100); g, b = L(q,1), L(q,0); t = min(F(1),3*q)
    ev = [pc(p*g+(1-p)*b-1) for p in (F(55,100),F(70,100),F(85,100))]
    evt = [pc(p*(1+t)+(1-p)*(1-t)-1) for p in (F(55,100),F(70,100),F(85,100))]
    evs = [pc(q*(2*p-1)) for p in (F(55,100),F(70,100),F(85,100))]
    par = (1-b)/(g-b)
    print(f"  leva al {f}%: giusta {pc(g-1)}, sbagliata {pc(b-1)} | senza leva al {float(t)*100:.0f}%: +/-{float(t)*100:.0f}% | medio leva 55/70/85 {ev} | medio 3x senza {evt} | stessa quota senza leva {evs} | pareggio a p={float(par)*100:.1f}%")

print("== 2) sbagliare apposta con la put su di se': ricerca completa delle quote e della leva")
def blocco(C0, piano, esiti, tetto):
    """piano: 3 (quota%, leva); esiti 1/0; ritorna risultato finale (capitale+put-prestito) o None se fuori"""
    C0 = F(C0); cap = C0*F(95,100); lordo = F(0); prest = 0
    for n,((f,l),e) in enumerate(zip(piano,esiti)):
        q = F(f,100); new = cap*(L(q,e) if l else (1+q if e else 1-q))
        if not e: lordo += cap-new
        cap = new
        if cap == 0:
            if prest: return None
            if n < 2: cap = F(10000)
            prest = 1 if n < 2 else 0
    k = sum(esiti); pct = {0:F(30,100),1:F(15,100)}.get(k,F(0))
    netto = {"netto":C0*F(95,100)-(cap-10000*prest), "netto+premio":C0-(cap-10000*prest), "lordo":lordo}[tetto]
    return cap - 10000*prest + min(pct*C0, max(F(0),netto))
quote = range(10,101,10)
piani = [((a,x),(b,y),(c,z)) for a in quote for b in quote for c in quote for x,y,z in ((0,0,0),(1,0,0),(0,1,0),(0,0,1))]
for C0 in (20000,100000,1000000):
    for tetto in ("netto","netto+premio","lordo"):
        best = max(((blocco(C0,pl,(0,0,0),tetto),pl) for pl in piani if blocco(C0,pl,(0,0,0),tetto) is not None), key=lambda z:z[0])
        conleva = max(((blocco(C0,pl,(0,0,0),tetto),pl) for pl in piani if any(l for _,l in pl) and blocco(C0,pl,(0,0,0),tetto) is not None), key=lambda z:z[0])
        print(f"  C0={C0}, tetto {tetto}: 3 sbagliate apposta, meglio {float(best[0])/C0*100:.2f}% del capitale {best[1]}; con la leva al massimo {float(conleva[0])/C0*100:.2f}% {conleva[1]}")
print("  100.000 euro, tutto con leva alla 7 e sbagliata, poi due errori apposta al 10%:", float(blocco(100000,((100,1),(10,0),(10,0)),(0,0,0),"netto")))
print("  dopo due sbagliate alla stessa quota, alla 9 con il 10%: finale se giusta / se sbagli apposta (% di C0)")
for f in quote:
    if f == 100: continue
    k = F(95,100)*(1-F(f,100))**2
    g = k*F(11,10); s = k*F(9,10)
    fg = g+min(F(15,100),max(0,F(95,100)-g)); fs = s+min(F(30,100),F(95,100)-s)
    print(f"    quota {f}%: giusta {float(fg)*100:.1f}  sbagliata {float(fs)*100:.1f}  differenza {float(fs-fg)*100:+.1f} punti")
print("  dopo una giusta e una sbagliata alla stessa quota, alla 9 con il 10%")
for f in quote:
    if f == 100: continue
    k = F(95,100)*(1-F(f,100))*(1+F(f,100)); g = k*F(11,10); s = k*F(9,10); fs = s+min(F(15,100),max(0,F(95,100)-s))
    print(f"    quota {f}%: giusta {float(g)*100:.1f}  sbagliata {float(fs)*100:.1f}  differenza {float(fs-g)*100:+.1f} punti")
print("== rimedio possibile: la put rimborsa meta' della perdita netta del blocco (max 30%): valore medio per quota")
for f in (10,20,30,40,60,80):
    q=F(f,100); base=F(95,100); r=[]
    fin=[base*(1+q)**k*(1-q)**(3-k) for k in range(4)]; pay=[min(F(30,100),max(F(0),base-z)/2) for z in fin]
    for p in (F(55,100),F(70,100),F(85,100)):
        d=dist3(p); r.append(pc(sum(d[k]*pay[k] for k in range(4))-F(5,100)))
    print(f"  quota {f}%: paga {[round(float(z)*100,1) for z in pay]} medio 55/70/85 {r}")
