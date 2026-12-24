"""Numeri orfani: i numeri che compaiono in una spiegazione senza il conto che li fa nascere.
uso: orfani.py [corso] [capitolo] [-v]
Un numero ha una casa se sta nei dati della situazione, oppure se è il risultato di un conto scritto lì (a sinistra dell'uguale c'è un'operazione, e i numeri dentro hanno già una casa).
Non si guardano le date, i posti (1°, 30°) e i conteggi piccoli di anni, mesi, rate e volte."""
import json,os,re,sys,collections
QUI=os.path.dirname(os.path.realpath(__file__)); SITO=os.path.normpath(os.path.join(QUI,'../../sito'))
N=re.compile(r'(?<![\w,.])(\d{1,3}(?:\.\d{3})+(?:,\d+)?|\d+(?:,\d+)?)(?![\d])\s*(milioni|miliardi|°|%|€|\$)?',re.I)
def piano(t):
    "toglie il LaTeX e lascia un conto leggibile"
    t=str(t or '').replace('\u00a0',' ').replace('{,}',',').replace('\\%','%').replace('\\,',' ')
    while re.search(r'\\d?frac\{',t):
        m=re.search(r'\\d?frac\{',t); i=m.end()-1
        def chiusa(i):
            n=0
            for j in range(i,len(t)):
                n+={'{':1,'}':-1}.get(t[j],0)
                if n==0: return j
        a=chiusa(i); b=chiusa(a+1) if a is not None and t[a+1:a+2]=='{' else None
        if b is None: break
        t=t[:m.start()]+'('+t[i+1:a]+') ÷ ('+t[a+2:b]+')'+t[b+1:]
    return re.sub(r'\\left|\\right|\\\(|\\\)','',t).replace('\\times','×').replace('\\div','÷').replace('\\cdot','×')
def numeri(t):
    r=[]
    for m in N.finditer(piano(t)):
        s,u=m[1],(m[2] or ''); v=float(s.replace('.','').replace(',','.')); d=len(s.split(',')[1]) if ',' in s else 0; r.append((v,d,u.lower(),m[0].strip(),m.start()))
        if u.lower()=='milioni': r.append((v*1e6,0,'','',m.start()))   # 5,9 milioni e 5.900.000 sono lo stesso numero
    return r
def futile(v,d,u,s,t,pos):
    if u=='°' or (1500<=v<=2100 and d==0 and '.' not in s and u not in('€','%')): return True
    dopo=piano(t)[pos+len(s):pos+len(s)+14].strip().lower()
    return d==0 and v<=60 and not u and (re.match(r'(gennaio|dicembre|giugno|luglio|marzo|ann|mes|rat|volt|giorn|settiman|person|or[ae]|minut|su \d|°)',dopo) is not None or v<=12)
def stesso(a,b):
    """lo stesso numero, scritto con più o meno cifre: 3.322 e 3.321,94 sì, 5 e 5,02 no"""
    d=min(a[1],b[1]); giro=lambda x,y,dx,dy:abs(x-y)<1e-9 or (abs(x-y)<=.51*10**-min(dx,dy) and (min(dx,dy)>=1 or min(x,y)>=100))
    return giro(a[0],b[0],a[1],b[1]) or (a[2]=='%' and b[2]=='' and giro(a[0]/100,b[0],a[1]+2,b[1])) or (b[2]=='%' and a[2]=='' and giro(b[0]/100,a[0],b[1]+2,a[1]))
def in_casa(x,casa,circa=False):
    if any(stesso(x,c) for c in casa): return True
    if 1<x[0]<2 and not x[2] and any(c[2]=='%' and abs(x[0]-1-c[0]/100)<=.51*10**-min(x[1],c[1]+2)+1e-9 for c in casa): return True   # 1,05 nasce dal 5%
    return circa and any(c[0] and abs(x[0]/c[0]-1)<=.05 for c in casa)
# un numero che scegliamo noi è un dato, se lo si dice: «se metti 105 €», «immagina 1.000 €». «Se li sommi viene 66.439 €» invece è un numero dal nulla
IPOTESI=re.compile(r'\b(se metti|se rend\w+|se i tuoi soldi rend\w+|se i prezzi|se avessi|se hai|se fosse\w*|se scrivesse|se paghi|se versi|se versassi|se il tasso|se lo|immagina|mettiamo|supponi|per esempio|prova con|chied\w+ il|chied\w+ l’|prov\w+ con|l’uno|ogni 100)\b',re.I)
NOTI={(136.2,'€'),(365,''),(360,''),(12,''),(52,''),(2.71828,''),(2.71828,'€')}   # un fatto con la sua fonte (il titolo olandese), i giorni, i mesi, le settimane, il numero e
CIRCA=re.compile(r'(circa|quasi|poco (?:più|meno) di|meno di|più di|oltre|scars[ie]|appena)\s*(?:il |l’|lo |i |gli |a |al )?$',re.I)
def conti(t):
    "le uguaglianze scritte: (numeri a sinistra, numeri a destra)"
    for pezzo in re.split(r'[;\n]|(?<=[€%])\s*\.\s|(?<=\d)\.\s',piano(t)):
        L=pezzo.split('=')
        for a,b in zip(L,L[1:]):
            if re.search(r'[×÷+−^²³]|ln\(|\bper\b|\bmeno\b|\bpiù\b',a) and numeri(b): yield numeri(a),numeri(b)[:1]
def spacca(t):
    """un testo con le righe di conto diventa: frasi, e conti nell'ordine in cui si leggono: («a = b» da controllare, oppure un risultato che nasce da una somma), con i numeri dell'etichetta"""
    F=[];R=[]
    for r in str(t or '').split('\n'):
        if r[:1]!='#': F.append(r); continue
        a,c,v=(r[1:].split('|')+['',''])[:3]; c=piano(c).replace('-','−')
        if v and re.search(r'\d',c): R.append((a,f'{c} = {v}',None))
        elif v and c: R.append((a,None,v))          # la somma delle righe sopra
        elif v: F.append(v); F.append(a.lstrip('+'))
        else: F.append(a)
        if v and c: F.append(a.lstrip('+'))
    return F,R
# un tentativo è un dato: «con il 10%», «dopo 7 anni», «277 volte»
TENTATIVO=re.compile(r'^\+?((?:con|se cresce) (il |l’|del )?[\d.,]+\s?%|(tra|dopo) \d+ (ann|mes)|\d+ volte)',re.I)
def blocco(casa,pezzi):
    "pezzi: i testi, nell'ordine in cui si leggono. Restituisce gli orfani e allarga la casa. Dentro un pezzo il conto può stare prima o dopo la frase che usa il suo risultato"
    O=[]
    for p in pezzi:
        F,R=spacca(p)
        for t in F:
            for z in re.split(r'(?<=[.:?!])\s',t):
                if IPOTESI.search(z): casa+=[x[:4] for x in numeri(z)]
        for a,r,v in R+[('',f,None) for f in F]:
            if TENTATIVO.match(a.replace('\u00a0',' ')): casa+=[x[:4] for x in numeri(a)]
            if v: casa+=[x[:4] for x in numeri(v)]; continue
            for sx,dx in conti(r):
                for x in sx:
                    if x[3] and not in_casa(x,casa) and not (x[1]==0 and x[0]<=100 and not x[2]) and x[0]!=1 and (x[0],x[2]) not in NOTI: O.append(x[3])
                casa+=sx+dx
        for t in F:
            for x in numeri(t):
                if (x[0],x[2]) in NOTI or not x[3]: continue
                if not futile(*x[:4],t,x[4]) and not in_casa(x,casa,CIRCA.search(piano(t)[:x[4]])): O.append(x[3]); casa.append(x)
    return O
def svolti(P): return [f'{t}\n{x}' for t,x in P or []]
def lezione(l):
    R={}; s=next((p for p in l['passi'] if p['k']=='stima'),None); dati=[x[:4] for k in('x','q') for x in numeri((s or {}).get(k))]
    casa=list(dati); g=next((p for p in l['passi'] if p['k']=='disegno'),None)
    if g:
        T=[]
        for p in g.get('passi') or []:   # i passi vecchi hanno il conto a parte, quelli nuovi lo tengono nel testo
            c=p[2] if len(p)>2 else None; T.append('\n'.join([p[0] or '',p[1] or '']+([c] if isinstance(c,str) else [])))
        R['Capisci']=blocco(casa,T+[g.get('quindi')]); R['Errore']=blocco(list(casa),[g.get('errore')]); R['Altro esempio']=blocco([x[:4] for x in numeri(spacca(g.get('facile'))[0][0])],[g.get('facile')])
    for n,q in [('Rispondi',next((p for p in l['passi'] if p['k']=='domanda'),None) or l.get('domanda')),('Più corta',l.get('piana')),('Difficile',l.get('tosta'))]:
        if not q: continue
        c=[x[:4] for k in('x','q') for x in numeri(q.get(k))]+[x[:4] for o in q['opz'] for x in numeri(o[0])]
        R[n]=blocco(c,svolti(q.get('passi'))+[q.get('giusto')])+[x for o in q['opz'] if not o[1] for x in blocco(list(c),[o[2]])]
    # l'esercizio e «A fondo»: qui si possono usare anche i numeri già trovati nella spiegazione
    noti=lambda *t:list(casa)+[x[:4] for s in t for z in parole(s) for x in numeri(z)]
    m=next((p for p in l['passi'] if p['k']=='mani'),None)
    if m:
        c=noti(m.get('meta'),m.get('x'),m.get('ob'),[s[0] for s in m.get('scene',[])],[s[:2] for s in m.get('coppie',[])]); O=[]
        for s in m.get('stime',[]): O+=blocco(noti(s['q']),[s['dopo']])
        for s in m.get('conto',[]):
            c+=[x[:4] for t in (s['q'],*(o[0] for o in s.get('opz') or [])) for x in numeri(t)]; O+=[x for o in s.get('opz') or [] if not o[1] for x in blocco(list(c),[o[2]])]+blocco(c,[s.get('ok')])
        for s in m.get('scene',[]): O+=blocco(list(c),[s[2]])
        for s in m.get('coppie',[]): O+=blocco(list(c)+([x[:4] for t,z in m.get('passi') or [] for x in numeri(t+' '+z)]),[s[2] if len(s)>2 else ''])
        R['Esercizio']=O+blocco(c,svolti(m.get('passi'))+[m.get('fatto')])
    for p in l.get('fondo') or []:
        if p['k']=='perche': R['Perché è vero']=blocco(noti(p['titolo']),[p.get('prova'),p.get('limite'),p.get('anche')])
        if p['k']=='quandono': R['Quando non vale']=[x for a,b in p['righe'] for x in blocco(noti(a),[b])]+blocco(noti(),[p.get('nota')])
        if p['k']=='spiega': R['L’ultimo conto']=blocco(noti(p['es']['q'],p['es']['ris']),[p['es']['x']])
    return R
def parole(o): return [o] if isinstance(o,str) else [z for x in (o or []) for z in parole(x)]
if __name__=='__main__':
    A=[a for a in sys.argv[1:] if a!='-v']; V='-v' in sys.argv; T=collections.Counter(); n=0
    for f in sorted(os.listdir(SITO+'/testi')):
        k=f[:-5]
        if A and k!=A[0]: continue
        for l in json.load(open(f'{SITO}/testi/{f}',encoding='utf-8')):
            if len(A)>1 and l['cap']!=int(A[1]): continue
            R=lezione(l); n+=1; tot=sum(map(len,R.values())); T[k]+=tot; T['tutti']+=tot; T['con']+=tot>0
            if V: print(f"{k}.{l['cap']}.{l['i']}",' | '.join(f"{a}: {', '.join(b)}" for a,b in R.items() if b) or 'a posto')
    print(n,'lezioni,',T['tutti'],'numeri senza il conto, in',T['con'],'lezioni;',dict(T))
