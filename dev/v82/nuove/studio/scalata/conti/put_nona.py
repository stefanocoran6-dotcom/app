# Con la put su di te, alla nona domanda conviene mai sbagliare apposta? Regola del documento e rimedio, tutte le combinazioni.
from itertools import product
Q=[i/10 for i in range(1,11)]
def passo(c,q,ok,leva):
    inv=c*q
    if leva: c=c+(3*inv if ok else -3*inv)-2*inv*.05
    else: c=c+(inv if ok else -inv)
    return max(0,c)
def paga_doc(C7,dopo,fin,giuste): return min({0:.30,1:.15}.get(giuste,0)*C7,max(0,dopo-fin))
def paga_rim(C7,dopo,fin,giuste): return min(.30*C7,.5*max(0,dopo-fin))
def conta(paga,tetto=1.0):
    storte=tot=0; peggio=(0,None)
    for q7,q8,q9 in product(Q,Q,Q):
        for a,b in product((0,1),(0,1)):
            for leva in(None,7,8,9):
                if leva and {7:q7,8:q8,9:q9}[leva]>tetto+1e-9: continue
                C7=1.0; dopo=.95; c=passo(passo(dopo,q7,a,leva==7),q8,b,leva==8)
                if c<=0: continue
                fin=[passo(c,q9,ok,leva==9) for ok in(0,1)]; R=[fin[ok]+paga(C7,dopo,fin[ok],a+b+ok) for ok in(0,1)]
                tot+=1
                if R[0]>R[1]+1e-12:
                    storte+=1
                    if R[0]-R[1]>peggio[0]: peggio=(R[0]-R[1],(q7,q8,q9,a,b,leva,round(R[1],4),round(R[0],4)))
    return storte,tot,round(100*storte/tot,1),peggio
def senza_leva(paga):
    storte=tot=0
    for q7,q8,q9 in product(Q,Q,Q):
        for a,b in product((0,1),(0,1)):
            c=passo(passo(.95,q7,a,0),q8,b,0)
            if c<=0: continue
            fin=[passo(c,q9,ok,0) for ok in(0,1)]; R=[fin[ok]+paga(1.0,.95,fin[ok],a+b+ok) for ok in(0,1)]
            tot+=1; storte+=R[0]>R[1]+1e-12
    return storte,tot,round(100*storte/tot,1)
print('regola del documento, senza leva:',senza_leva(paga_doc)); print('rimedio, senza leva:             ',senza_leva(paga_rim))
print('regola del documento, con la leva:',conta(paga_doc)); print('rimedio, con la leva:             ',conta(paga_rim)); print('rimedio e leva al massimo sul 40%: ',conta(paga_rim,.4))
