"""Il livello università. Gli attrezzi in più per una lezione che porta all'esame: chi la scrive comincia il file con «from ateneo import *».

Una lezione universitaria si scrive con U(...) invece di L(...). Restano la domanda d'apertura (stima, scommetti), la spiegazione da zero (capisci), il grafico (fai) e il nome (nome).
In più ci sono le schermate di un esame:
  ipotesi   che cosa deve essere vero, e un gioco: quale ipotesi salta?
  dimostra  la dimostrazione, una riga alla volta: la formula, la regola che la permette, la frase che la spiega, la stessa riga con i numeri
  svolto    un compito svolto come sul foglio
  tocca     un compito da fare, con le domande legate e i numeri sempre nuovi
  limiti    dove si rompe, e che cosa hanno trovato quelli che l'hanno controllata sui dati
  orale     le domande dell'orale, con i punti che servono per 18, per 27 e per 30

Ogni riga di una dimostrazione porta con sé la sua prova: «vale» si calcola con tutti i numeri di «con», e se non torna la lezione non si costruisce.
Ogni uguaglianza con i numeri, scritta in LaTeX, si rifà da capo."""
import math,re
import scrivi as SCR,stampi
from scrivi import *
from scrivi import _p,T,giu
from stampi import veste
_T=T
def T(t): return re.sub(r'(?<![\w,.]) ?\b1 ([+−]) ([a-z]|qⁿ)\b',lambda m:m[0][:len(m[0])-len(m[0].lstrip())]+f'1\u00a0{m[1]}\u00a0{m[2]}',_T(t)) if t else t
GUAI=[]      # quello che non torna: lo legge costruisci.py
ALTRE=stampi.ALTRE   # le risposte rifatte per un'altra strada: le leggono i controlli
def guaio(dove,t): GUAI.append(f'{dove}: {t}')

# ---------- leggere i numeri dentro una formula in LaTeX
def _pari(s,i,a='{',b='}'):
    "s[i] apre: dove si chiude?"
    n=0
    for j in range(i,len(s)):
        n+=(s[j]==a)-(s[j]==b)
        if n==0: return j
    raise ValueError('graffe: '+s)
def _pezzi(s):
    "spacca una catena «a = b ≈ c < d» nei suoi pezzi: [(segno che lo precede, pezzo)]. I segni dentro le graffe non contano"
    o=[];n=0;i=0;da=0;segno=''
    while i<len(s):
        c=s[i]
        if c=='{': n+=1
        elif c=='}': n-=1
        elif n==0:
            m=re.match(r'(\\approx|\\simeq|\\leq?(?![a-z])|\\geq?(?![a-z])|\\Rightarrow|\\iff|\\Leftrightarrow|\\qquad|\\quad|\\neq?(?![a-z])|\\to(?![a-z])|=|<|>|;(?!\w*}))',s[i:])
            if m and not(m[1]==';' and s[i-1:i]=='\\'): o.append((segno,s[da:i])); segno=m[1]; i+=len(m[1]); da=i; continue
        i+=1
    return o+[(segno,s[da:])]
def valore(t):
    "il numero che vale un pezzo di formula, oppure None se dentro c'è una lettera"
    s=t.strip()
    s=re.sub(r'\\[A-E](?=\{)','',s)                                  # i colori delle lezioni
    while True:                                                        # un'accolade sotto vale quello che abbraccia
        m=re.search(r'\\(under|over)brace\{',s)
        if not m: break
        j=_pari(s,m.end()-1); d=s[j+1:]; s=s[:m.start()]+'('+s[m.end():j]+')'+(d[_pari(d,1)+1:] if d[:2] in('_{','^{') else d)
    s=re.sub(r'\\text\{\s*(?:€|euro|milioni|anni|punti|volte|milioni di €|€ per azione)\s*\}|€','',s)
    s=s.replace('{,}','§'); s=re.sub(r'(?<=\d)\.(?=\d{3}(?!\d))','',s).replace('§','.')
    s=re.sub(r'\\[,;:! ]|~','',s).replace('\\left','').replace('\\right',''); s=re.sub(r'\\[bB]igg?[lr]?','',s).replace('\\{','(').replace('\\}',')').replace('[','(').replace(']',')')
    s=re.sub(r'(\d+(?:\.\d+)?)\\%',r'(\1/100)',s)
    while True:
        m=re.search(r'\\[dt]?frac\{',s)
        if not m: break
        a=_pari(s,m.end()-1); b=_pari(s,a+1); s=s[:m.start()]+'(('+s[m.end():a]+')/('+s[a+2:b]+'))'+s[b+1:]
    while '\\sqrt{' in s: i=s.index('\\sqrt{'); j=_pari(s,i+5); s=s[:i]+'(('+s[i+6:j]+')**0.5)'+s[j+1:]
    s=s.replace('\\times','*').replace('\\cdot','*').replace('\\div','/').replace('\\ln','LN').replace('\\exp','EXP')
    while '^{' in s: i=s.index('^{'); j=_pari(s,i+1); s=s[:i]+'**('+s[i+2:j]+')'+s[j+1:]
    s=re.sub(r'\^(\d)',r'**\1',s); s=re.sub(r'\be\*\*',f'{math.e}**',s); s=re.sub(r'\s+','',s)
    s=re.sub(r'(LN|EXP)(\d+(?:\.\d+)?)',r'\1(\2)',s)
    s=s.replace('{','(').replace('}',')')
    if not s or re.search(r'[A-Za-z\\{}_&|]',s.replace('LN','').replace('EXP','')): return None
    s=re.sub(r'(?<=[\d)])\((?!\))','*(',s); s=re.sub(r'\)(?=[\d.])',')*',s); s=re.sub(r'(?<=\d)(?=LN|EXP)','*',s); s=re.sub(r'(?<![\d.])0+(?=\d)','',s)
    try: return float(eval(s,{'LN':math.log,'EXP':math.exp}))
    except Exception: return None
def _giro(t):
    "di quanto può sbagliare un numero scritto: mezza unità dell'ultima cifra. None se non è un numero da solo"
    m=re.fullmatch(r'\s*-?\s*((?:\d{1,3}(?:\.\d{3})+|\d+)(?:\{,\}(\d+))?)\s*(\\%)?\s*(?:\\[,;]|~|\s)*(?:\\text\{[^}]*\}|€)?\s*[.,;]?\s*',t)
    return None if not m else .5*10**-len(m[2] or '')/(100 if m[3] else 1)
def controlla_tex(t,dove):
    "rifà ogni uguaglianza fra numeri che trova in una formula. Restituisce quante ne ha rifatte"
    P=[(s,p,valore(p)) for s,p in _pezzi(t)]; n=0; prima=None
    for s,p,v in P:
        if s in('\\Rightarrow','\\iff','\\Leftrightarrow','\\qquad','\\quad',';','\\to'): prima=None
        if v is not None and prima is not None:
            q,w=prima; n+=1; g=max(_giro(p) or 0,_giro(q) or 0); d=abs(v-w); z=1e-9*max(1,abs(v))
            if s in('=','\\approx','\\simeq'):
                if d>g*1.0001+z and d>(6e-4*max(abs(v),abs(w)) if not g else 0): guaio(dove,f'non torna: {q.strip()} {s} {p.strip()} (a sinistra {w:.6g}, a destra {v:.6g})')
            elif s in('<','\\le','\\leq') and not w<=v+z: guaio(dove,f'ordine sbagliato: {q.strip()} {s} {p.strip()}')
            elif s in('>','\\ge','\\geq') and not w>=v-z: guaio(dove,f'ordine sbagliato: {q.strip()} {s} {p.strip()}')
        prima=(p,v) if v is not None else None
    return n

# ---------- la dimostrazione
MATE={k:v for k,v in SCR.AMB.items() if k not in('E','P','N')}; MATE.update(all=all,any=any,abs=abs,pow=pow,Phi=SCR.Phi)
def _prova(e,c,dove):
    try: return eval(e,{'__builtins__':{},**MATE},dict(c)) if not re.search(r'\b(?:for|lambda)\b',e) else eval(e,{'__builtins__':{},**MATE,**c})
    except Exception as x: guaio(dove,f'non riesco a calcolare «{e}»: {type(x).__name__} {x}')
def riga(tex,regola,x,num=None,scegli=None,vale=None,chiede=None,fig=None,dn=None):
    """una riga della dimostrazione.
    tex    la riga, in LaTeX. Se le formule sono due ([prima, seconda]) stanno una sotto l'altra; anche num può averne due
    regola che cosa la permette: «per H1», «definizione», «sostituzione», «algebra», «limite», «derivata»
    x      la frase che la spiega: che cosa ho fatto e perché posso farlo
    num    la stessa riga con i numeri dell'esempio, in LaTeX
    dn     due parole sotto i numeri: quanto vale n, da dove viene un totale
    vale   la prova: una tupla di espressioni Python che devono valere uguale, oppure una condizione vera. Si calcola con tutti i numeri di «con»
    scegli le righe sbagliate fra cui scegliere: [(tex, perché no), …] oppure [(tex, perché no, espressione che NON deve valere come quella giusta), …]
    chiede la domanda da fare quando si sceglie, se «Quale riga viene adesso?» non basta
    fig    la stessa riga, disegnata: A il prezzo di oggi, B tra un anno, C l'ultimo prezzo, o un dividendo, * tutta la fila, C>0 il prezzo che sparisce. Per esempio A=o+B"""
    if fig: assert re.fullmatch(r'[ABCo*+=>0]+',fig),f'disegno della riga: «{fig}»'
    return dict(tex=tex,regola=regola,x=x,num=num,scegli=scegli,vale=vale,chiede=chiede,fig=fig,dn=dn)
def dimostra(titolo,tesi,dice,righe,ricorda,x=None,sotto=(),prova=None,con=(),calc=None,segni=None):
    """titolo  che cosa si dimostra, detto a parole
    tesi, dice la formula da dimostrare e come si legge
    segni      [(segno, che cosa vuol dire)]: i segni della tesi che chi parte da zero non ha mai visto
    sotto      le ipotesi che servono, in due o tre parole l'una: «H1: tasso costante»
    con        i numeri con cui si controlla ogni riga: una lista di dizionari, almeno tre, il primo è quello dell'esempio
    calc       quello che si ricava dai numeri di «con»: {nome: espressione}, in ordine
    prova      la verifica con i numeri, con le righe «#che cos'è|conto|risultato»
    ricorda    l'idea della dimostrazione in una frase: è quella che si porta all'esame"""
    dove=f'dimostrazione «{titolo[:40]}»'; C=[]
    if len(con)<3 and any(r['vale'] for r in righe): guaio(dove,'servono almeno tre insiemi di numeri in «con», diversi fra loro')
    for c in con:
        c=dict(c)
        for k,e in (calc or {}).items(): c[k]=_prova(e,c,dove)
        C.append(c)
    if len(righe)<3: guaio(dove,'meno di tre righe: è un passaggio, non una dimostrazione')
    if not any(r['scegli'] for r in righe): guaio(dove,'almeno una riga la deve scegliere chi studia (scegli=…)')
    senza=[i+1 for i,r in enumerate(righe) if not r['vale']]
    if senza: guaio(dove,f'righe senza la prova «vale»: {senza}')
    for i,r in enumerate(righe):
        d=f'{dove}, riga {i+1}'
        for c in C:
            v=r['vale']
            if not v: continue
            if isinstance(v,str):
                if not _prova(v,c,d): guaio(d,f'la condizione «{v}» non è vera con {_corto(c)}')
                continue
            V=[_prova(e,c,d) for e in v]
            if None in V: break
            if max(V)-min(V)>1e-7*max(1,*map(abs,V)): guaio(d,f'non torna con {_corto(c)}: '+' ; '.join(f'{e} = {z:.8g}' for e,z in zip(v,V)))
        for o in r['scegli'] or []:
            if len(o)>2 and v and not isinstance(v,str) and C and all(abs(_prova(o[2],c,d)-_prova(v[-1],c,d))<1e-7*max(1,abs(_prova(v[-1],c,d))) for c in C): guaio(d,f'la riga sbagliata «{o[0]}» in realtà è giusta')
        for t in [r['tex'],r['num']]:
            for f in (t if isinstance(t,(list,tuple)) else [t]) if t else (): controlla_tex(f,d)
    return dict(k='dimostra',_uni=1,**_p(titolo=T(titolo),x=T(x) if x else None,tesi=_p(tex=tesi,dice=T(dice)),segni=[[a,T(b)] for a,b in segni] if segni else None,vale=[T(v) for v in sotto] or None,
        passaggi=[_p(tex=r['tex'],regola=T(r['regola']),x=T(r['x']),num=r['num'],dn=T(r['dn']) if r['dn'] else None,chiede=T(r['chiede']) if r['chiede'] else None,fig=r['fig'],scegli=[dict(tex=o[0],x=T(o[1])) for o in r['scegli']] if r['scegli'] else None) for r in righe],
        verifica=T(prova) if prova else None,ricorda=T(ricorda)))
def _corto(c): return ', '.join(f'{k}={v:.4g}' if isinstance(v,(int,float)) else f'{k}=…' for k,v in list(c.items())[:7])

# ---------- le altre schermate
def ipotesi(titolo,righe,casi,x=None):
    """righe: (nome, la frase, che cosa succede se non è vera[, formula]). Diventano H1, H2, …
    casi:  (una situazione vera o verosimile, il numero dell'ipotesi che salta, perché)"""
    dove=f'ipotesi «{titolo[:40]}»'
    if not 2<=len(righe)<=5: guaio(dove,f'{len(righe)} ipotesi: da due a cinque')
    if len(casi)<3: guaio(dove,'servono almeno tre casi')
    for c in casi:
        if not 1<=c[1]<=len(righe): guaio(dove,f'il caso «{c[0][:30]}» parla di un’ipotesi che non c’è')
    return dict(k='ipotesi',_uni=1,**_p(titolo=T(titolo),x=T(x) if x else None,righe=[[T(r[0]),T(r[1]),T(r[2]),*r[3:]] for r in righe],casi=[[T(a),n,T(b)] for a,n,b in casi]))
def capisci(titolo,fig,passi,quindi,errore=None,trucco=None,esempio=None):
    """la spiegazione da zero. passi: (titoletto che dice il contenuto, frasi e conti[, parte del disegno da accendere[, che cosa dice il tasto]]).
    Le figure che si muovono (matrioska) al posto della parte vogliono lo stato: 0 chiusa, 1 aperta, 2 portata a oggi, 3 aperta la seconda, 4 portata a oggi, …"""
    return dict(k='disegno',_uni=1,**_p(fig=giu(fig),titolo=T(titolo),passi=[[T(p[0]),T(p[1]),None,*([p[2]] if len(p)>2 and p[2] is not None else []),*([T(p[3])] if len(p)>3 else [])] for p in passi],quindi=T(quindi),errore=T(errore) if errore else None,trucco=T(trucco) if trucco else None,facile=T(esempio) if esempio else None))
def svolto(titolo,testo,dati,domande,punti=(),da='Dal compito'):
    """un compito svolto. dati: (nome, valore).  domande: (la domanda, [(titoletto, frase e conti), …]).  punti: (dove si perdono i punti, perché)"""
    dove=f'svolto «{titolo[:40]}»'
    if len(domande)<2: guaio(dove,'una domanda sola: un compito ne ha almeno due, legate')
    if not punti: guaio(dove,'manca «dove si perdono i punti»')
    return dict(k='svolto',_uni=1,**_p(titolo=T(titolo),da=T(da),testo=T(testo),dati=[[T(a),T(b)] for a,b in dati],domande=[dict(q=T(q),passi=[[T(a),T(b)] for a,b in P]) for q,P in domande],punti=[[T(a),T(b)] for a,b in punti] or None))
def parte(id,t,q,calc,passi,errori,prova,trucco,u='€',fm='e2',tol='0.02',ind=None,poi=None,esame=None,forma=(),legenda=(),altra=None,da='',segno=False,nuova=False,tempo=None):
    "tempo: la linea del tempo, dict(qui=0, date=[(quando, [(chi, scritta), …]), …]), con chi = o un dividendo, A B C un prezzo, e «?» la cosa da trovare. da: nell'appello, il numero della lezione che lo spiega. Una domanda del compito da fare: come uno stampo della palestra, senza il testo e senza i numeri, che stanno in tocca(). altra: la risposta rifatta per un'altra strada, in Python: si può vivere il problema anno per anno con fila(D,r,g,n), resta, cresce, oggi, lineare (stanno in provastampi.py)"
    return dict(id=id,t=t,q=q,calc=calc,passi=passi,errori=errori,prova=prova,trucco=trucco,u=u,fm=fm,tol=tol,ind=ind,poi=poi,esame=esame,forma=forma,legenda=legenda,altra=altra,da=da,segno=segno,nuova=nuova,tempo=tempo)
def tocca(titolo,testo,num,primo,parti,base=None,se=(),fine=None):
    """il compito da fare: un testo, le domande a, b, c legate. I numeri sono gli stessi per tutte le domande e cambiano a ogni giro.
    num, primo, se: come negli stampi.  base: i conti che servono a più domande"""
    dove=f'compito «{titolo[:40]}»'; prima=stampi.DOVE; stampi.DOVE=[]
    try:
        for p in parti:
            if len(p['errori'])<2: guaio(dove,f"la domanda «{p['t']}» riconosce meno di due errori")
            if p['altra']: ALTRE[p['id']]=p['altra']
            else: guaio(dove,f"la domanda «{p['t']}» non ha la risposta rifatta per un'altra strada (altra=…)")
            z={k:v for k,v in p.items() if k not in('id','t','q','calc','altra','da','tempo')}
            stampi.stampo(p['id'],3,p['t'],p['da'],z.pop('esame'),[veste(testo,p['q'])],num,primo,{**(base or {}),**p['calc']},se=se,**z)
        D=stampi.DOVE
    finally: stampi.DOVE=prima
    tempi=[{**p['tempo'],'date':[[T(q),[[a,b] for a,b in C]] for q,C in p['tempo']['date']]} if p['tempo'] else None for p in parti]
    return dict(k='tocca',_uni=1,**_p(titolo=T(titolo),parti=D,tempi=tempi if any(tempi) else None,fine=T(fine) if fine else None))
def limiti(titolo,righe,prove=(),x=None,nota=None):
    """righe: (la situazione, che cosa succede alla formula).
    prove: (anno, chi, che cosa ha trovato, che cosa ne segue, (fonte, link)): solo fatti controllati, con la loro fonte"""
    for p in prove:
        if len(p)<5 or not str(p[4][1]).startswith('http'): guaio(f'limiti «{titolo[:40]}»',f'la prova del {p[0]} non ha la fonte')
    return dict(k='limiti',_uni=1,**_p(titolo=T(titolo),x=T(x) if x else None,righe=[[T(a),T(b)] for a,b in righe],prove=[[str(a),T(b),T(c),T(d) if d else None,[T(f[0]),f[1]]] for a,b,c,d,f in prove] or None,nota=T(nota) if nota else None))
def chiede(q,punti,risposta,incalza=None,traccia=None,da=None,falsa=None):
    """una domanda d'orale. punti: (che cosa devi dire, 18 | 27 | 30).  risposta: come risponde chi prende 30, da leggere ad alta voce.
    incalza: (la domanda in più, la risposta).  traccia: da dove partire se ti blocchi.
    falsa: solo nell'appello, la cosa sbagliata che si scrive più spesso: chi l'ha scritta perde un punto"""
    dove=f'orale «{q[:40]}»'; n=[p[1] for p in punti]
    if set(n)-{18,27,30} or n.count(18)<2 or not n.count(27) or not n.count(30): guaio(dove,f'servono almeno due punti da 18, uno da 27 e uno da 30: ce ne sono {n}')
    if not incalza: guaio(dove,'manca la domanda in più')
    return _p(q=T(q),punti=[[T(a),b] for a,b in punti],risposta=T(risposta),incalza=[T(z) for z in incalza] if incalza else None,traccia=T(traccia) if traccia else None,da=da,falsa=T(falsa) if falsa else None)
def orale(*domande,tempo=None): return dict(k='orale',_uni=1,**_p(domande=list(domande),tempo=tempo))

# ---------- la lezione
def U(corso,cap,i,*passi,domanda,tosta,adesso,scena,piana=None,fondo=(),**altro):
    """una lezione universitaria. Come L(), ma la domanda e quella difficile stanno fuori dal percorso: servono alla prova del capitolo, ai ripassi e a chi dice «lo so già»"""
    L(corso,cap,i,*passi,piana=piana or {},tosta=tosta,fondo=list(fondo),adesso=adesso,scena=scena,domanda=domanda,**altro)
    l=SCR.LEZ[-1]; l['uni']=1
    if not piana: l.pop('piana')
    for p in l['passi']:
        for k,v in list(p.items()):
            if k=='righe' and p['k']=='formula':
                for a,t in v: controlla_tex(t,f'{corso}.{cap}.{i}, formulario')
