import os
# Gli obiettivi veri dell'app, tradotti in tappe sulla città.  → obiettivi.json
# I codici (Ba1.5-6 = corso Ba1, capitoli 5 e 6) sono quelli dei programmi in ordine.js; il nome è quello che si legge nella scelta dell'obiettivo.
import json,re
Q=os.path.join(os.path.dirname(os.path.abspath(__file__)),'./')
A=json.load(open(Q+'argomenti.json',encoding='utf-8')); P={a['k']:a for a in A}; POI={x['k']:(a,x) for a in A for x in a['poi']}
s=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../../../../../sfide/sito/ordine.js'),encoding='utf-8').read()
i=s.index('["Casa e mutuo", "Valutare l'); a=s.rfind('[[',0,i); T=json.loads(s[a:s.index(']]',i)+2])
SCELTI=[('Casa e mutuo',3),('Preparare la pensione',4),('Il mio primo investimento',1),('Capire le notizie',2),('Difendermi dall’inflazione',5)]
# il nome corto per la pillola, e le parole con cui si trova nella ricerca
CORTI={'Casa e mutuo':('Casa e mutuo','comprare compro affitto prestito rata notaio'),'Preparare la pensione':('Pensione','fondo pensione vecchiaia'),'Il mio primo investimento':('Primo investimento','investire iniziare cominciare'),'Capire le notizie':('Notizie','giornale telegiornale news'),'Difendermi dall’inflazione':('Inflazione','prezzi carovita aumenti')}
# le tappe che da sole non si capiscono: una riga dice perché ci sono
PERCHE={('Casa e mutuo','Ob1'):'capire perché il tasso cambia con la durata',('Casa e mutuo','Ec1'):'capire chi muove la rata',('Capire le notizie','Az1'):'capire che cosa misura un indice di Borsa',('Difendermi dall’inflazione','Az1'):'capire che cosa resta a un’azienda quando i costi salgono'}
def tratti(n):
    n=sorted(n); R=[]
    for x in n:
        if R and x==R[-1][1]+1: R[-1][1]=x
        else: R.append([x,x])
    return R
def dice(n,tot):
    n=sorted(set(n))
    if len(n)==tot: return 'tutto'
    if len(n)==1: return f'capitolo {n[0]}'
    t=[(f'{a}' if a==b else f'{a} e {b}' if b==a+1 else f'da {a} a {b}') for a,b in tratti(n)]
    return 'capitoli '+(', '.join(t) if len(t)>1 and ' e ' in t[-1] else ', '.join(t[:-1])+' e '+t[-1] if len(t)>1 else t[0])
out=[]
for nome,k in SCELTI:
    assert nome in s, nome
    tappe={}; 
    for pezzo in T[k][3].split():
        c,_,n=pezzo.partition('.'); a,x=(P[c],None) if c in P else POI[c]; tot=len(a['capitoli']) if x is None else x['cap']
        r=range(1,tot+1) if not n else range(int(n.split('-')[0]),int(n.split('-')[-1])+1); assert max(r)<=tot,(pezzo,tot)
        t=tappe.setdefault(a['id'],dict(id=a['id'],cap=[],poi=[])); (t['cap'].extend(r) if x is None else t['poi'].append(f"«{x['t']}», {dice(r,tot)}"))
    L=[dict(id=t['id'],cap=sorted(set(t['cap'])),dice=dice(t['cap'],len(next(a for a in A if a['id']==t['id'])['capitoli'])) if t['cap'] else '',poi=t['poi'],perche=PERCHE.get((nome,next(a for a in A if a['id']==t['id'])['k']),'')) for t in tappe.values()]
    out.append(dict(nome=nome,corto=CORTI[nome][0],parole=CORTI[nome][1],codici=T[k][3],tappe=L))
    print(nome,'|',' → '.join(f"{next(a for a in A if a['id']==t['id'])['cartello']} ({t['dice']}{'; poi '+'; '.join(t['poi']) if t['poi'] else ''})" for t in L))
json.dump(out,open(Q+'obiettivi.json','w',encoding='utf-8'),ensure_ascii=False,indent=1)
