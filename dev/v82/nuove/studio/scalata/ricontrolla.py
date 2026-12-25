# Rifà da zero i conti delle partite giocate nel browser, partendo solo dalle scelte e dalle risposte. Regole: documento del 25 dicembre 2026.
import json,glob,math
from fractions import Fraction as F
r=lambda x:math.floor(F(x)+F(1,2))           # arrotonda come l'app: il mezzo euro va in su
def soldi(n):
    s=str(int(n));g=[]
    while s: g.insert(0,s[-3:]);s=s[:-3]
    return '.'.join(g)+'\xa0€'
def gioca(M,opz):
    cap=100000;prestito=0;fuori=False;terza=0;giuste=0;base=dopo=0;leve={1:0,2:0};pp=False
    for m in M:
        n=m['n']
        if n==6 and opz is not False:
            base=cap;cap-=r(cap*{None:F(0),'call':F(10,100),'put':F(5,100),'altro':F(5,100)}[opz]);dopo=cap
        inv=r(F(cap*m['quota'],100));x=3 if m['leva'] else 1
        if x==3: leve[n//3]+=1; assert n>=3 and leve[n//3]==1,'leva di troppo'
        costo=r(F(2*inv*5,100)) if x==3 else 0
        cap2=cap+x*inv-costo if m['ok'] else cap-x*inv-costo
        assert m['prima']==cap,(m['prima'],cap); cap2=max(0,cap2)
        if m['ok']: giuste+=1; terza+=n>=6
        if cap2<=0:
            if prestito: fuori=True;cap=0;break
            if n<8: prestito=10000;cap=10000;pp=pp or n>=6
            else: cap=0
        else: cap=cap2; assert m['dopo']==cap,(m['dopo'],cap)
    return dict(cap=cap,prestito=prestito,fuori=fuori,terza=terza,giuste=giuste,base=base,perso=dopo-cap+(10000 if pp else 0))
def fine(a,opz,b):
    if a['fuori']: return 0
    v=0
    if opz=='call': v=r(F(a['base']*30,100)) if a['terza']==3 else 0
    if opz in('put','altro'):
        k=(a if opz=='put' else b)['terza'];v=r(F(a['base']*{0:30,1:15}.get(k,0),100))
        if opz=='put': v=min(v,max(0,a['perso']))
    return max(0,a['cap']+v-a['prestito'])
tot=0;zeri=0;leve=0;op={};frasi=0
def senza(G):
    M=[];cap=100000;pr=0
    for m in G['mosse']:
        inv=r(F(cap*m['quota'],100));x=3 if m['leva'] else 1;c=r(F(2*inv*5,100)) if x==3 else 0;n=max(0,cap+(x if m['ok'] else -x)*inv-c)
        if n<=0:
            if pr: return 0
            if m['n']<8: pr=10000;n=10000
            else: n=0
        cap=n
    return max(0,cap-pr)
for f in glob.glob('esce/partite-due-*.json'):
    for P in json.load(open(f)):
        A,B=P['io'],P['lui'];a,b=gioca(A['mosse'],A['opz']),gioca(B['mosse'],B['opz']);x,y=fine(a,A['opz'],b),fine(b,B['opz'],a)
        assert [soldi(x),soldi(y)]==P['mostra'],(f,[soldi(x),soldi(y)],P['mostra'],A['opz'],B['opz'],a,b); assert (a['giuste'],b['giuste'])==(A['giuste'],B['giuste']); t=P['racconto']
        if A['opz'] and not a['fuori']:
            s=senza(A);d=(x>y and s<y) or (x<y and s>y);assert d==(t.startswith('Ha deciso la') and ' di Rally' not in t or t.startswith('Il premio della')),(t,x,y,s);frasi+=d
            if d: assert soldi(s) in t
        tot+=1;zeri+=bool(a['prestito'])+bool(b['prestito']);leve+=sum(m['leva'] for m in A['mosse']+B['mosse']);op[str(A['opz'])]=op.get(str(A['opz']),0)+1;op['R '+str(B['opz'])]=op.get('R '+str(B['opz']),0)+1
print('partite in due rifatte da zero:',tot,'· decise da un\'opzione',frasi,'tutte uguali al centesimo · prestiti',zeri,'· leve',leve,'·',op)
