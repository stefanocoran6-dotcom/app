"""Gli attrezzi per scrivere una lezione. Un file per capitolo in testi/, costruisci.py li trasforma nei dati che il motore suona.

Nei testi: [[E(1000*1.05**30)]] è un conto fatto da Python, quindi il numero stampato è sempre quello vero.
Formule tra \\( e \\), parole nuove tra ** e **. L'apostrofo dritto diventa curvo da solo.
Una risposta giusta è ("testo",1), una sbagliata è ("testo","perché qualcuno la sceglie e che cosa gli sfugge").
"""
import math,re
LEZ=[]; DATI={}; RACCONTI={}; CONSEGNE={}; SECCHI={}
def consegna(l,meta,x=None,ob=None,obc=None):
    """la frase grande dell'esercizio (che cosa fare con le mani, e quando hai finito), quello che serve sapere, l'obiettivo da tenere d'occhio.
    l = 'Ba2-8-5', oppure ('Ba2-8-5',0) per il primo pezzo di un esercizio a pezzi. Vale più di quello che c'è in fai()"""
    assert l not in CONSEGNE,l; CONSEGNE[l]=(meta,x,ob,obc)
def secchi_di(l,nomi,frasi): SECCHI[l]=(nomi,frasi)
def racconto(corso,cap,testo,sai):
    "l'ingresso del capitolo: due o tre frasi, e le tre cose che si sanno fare all'uscita"
    assert len(sai)==3,(corso,cap,'servono tre cose'); RACCONTI[corso,cap]=(testo,list(sai))
    # la pagina dice «Alla fine sai»: ogni riga continua la frase, quasi sempre con un verbo all'infinito
    for x in sai: assert x[:1].islower(),(corso,cap,'«Alla fine sai …»: la riga continua la frase, senza maiuscola',x)
def E(x,d=None):
    x=round(x+0.0,10); d=(0 if abs(x-round(x))<.005 else 2) if d is None else d
    return N_(x,d)+' €'
def N_(x,d=0):
    s=f"{abs(round(x,d) if d else round(x)):,.{d}f}".replace(',','_').replace('.',',').replace('_','.')
    return ('−' if round(x,d)<0 else '')+s
def P(x,d=None):
    x=x*100; d=(0 if abs(x-round(x))<.005 else 2) if d is None else d
    return N_(x,d)+'%'
def rata(C,i,n): return C*i/(1-(1+i)**-n) if i else C/n
def residuo(C,i,n,k): return C*((1+i)**n-(1+i)**k)/((1+i)**n-1) if i else C*(1-k/n)
def va(i,n): return (1-(1+i)**-n)/i if i else n
def tir(f,a=-.9,b=5.0):
    g=lambda r:sum(c/(1+r)**t for t,c in f)
    for _ in range(200):
        m=(a+b)/2
        if (g(a)>0)==(g(m)>0): a=m
        else: b=m
    return (a+b)/2
def Phi(x): return .5*math.erfc(-x/math.sqrt(2))
def bs(S,K,r,s,T,put=False):
    a=(math.log(S/K)+(r+s*s/2)*T)/(s*math.sqrt(T)); b=a-s*math.sqrt(T)
    return K*math.exp(-r*T)*Phi(-b)-S*Phi(-a) if put else S*Phi(a)-K*math.exp(-r*T)*Phi(b)
AMB={k:v for k,v in globals().items() if k in('E','P','rata','residuo','va','tir','Phi','bs','math')}; AMB['N']=N_
AMB.update({k:getattr(math,k) for k in('exp','log','sqrt','ceil','floor')}); AMB.update(round=round,max=max,min=min,sum=sum,range=range,abs=abs,len=len)
def dati(**k): DATI.clear(); DATI.update(k)
def ck(a,b,tol=.006):
    "ferma tutto se un numero scritto a mano non torna"
    a=eval(a,{**AMB,**DATI}) if isinstance(a,str) else a
    assert abs(a-b)<=tol,f"il conto dà {a}, nel testo c'è {b}"
# ---- i conti dentro i testi: «#che cos'è|il conto|il risultato», una riga per ogni operazione. #+ è un totale, il solo testo è un salto («e così via»)
RIGHE=[]
def _chiude(s,i):
    n=0
    for j in range(i,len(s)):
        n+={'(':1,')':-1}.get(s[j],0)
        if n==0: return j
    raise AssertionError(('parentesi',s))
def tex(c):
    "1.000 × 1,05^2 diventa LaTeX"
    o='';i=0
    while i<len(c):
        if c[i]=='^':
            if c[i+1]=='(': j=_chiude(c,i+1); d=c[i+2:j]; i=j+1
            else: m=re.match(r'−?\d+(?:,\d+)?',c[i+1:]); assert m,('esponente',c); d=m[0]; i+=1+len(d)
            o+='^{'+tex(d.replace(' ÷ ','/'))+'}'; continue
        o+=c[i]; i+=1
    return re.sub(r'(?<=\d),(?=\d)','{,}',o).replace(' × ','\\times ').replace(' ÷ ','\\div ').replace(' + ','+').replace(' − ','-').replace('−','-').replace('%','\\%').replace('…','\\dots').replace('ln(','\\ln(')
def conto(c):
    "il valore di un conto scritto come sul quaderno"
    c=re.sub(r'(?<=\d)\.(?=\d{3}(?!\d))','',c).replace(',','.').replace('×','*').replace('÷','/').replace('−','-').replace('^','**').replace('%','/100').replace('ln(','log(')
    c=re.sub(r'(\d+(?:\.\d+)?)/100',r'(\1/100)',c); c=re.sub(r'\be\b','(2.718281828459045)',c); assert not re.search(r'[A-Za-z]',c.replace('log','')),('non leggo il conto',c); return eval(c,{'log':math.log})
def controlla_righe():
    """ogni riga si rifà da capo con i numeri che si vedono: il risultato scritto deve essere quello, cifra per cifra"""
    guai=[]
    for testo_,righe in RIGHE:
        fatte=[]
        for a,c,v in righe:
            if '{' in c+v or not v: continue
            m=re.match(r'^(−?[\d.]*\d(?:,\d+)?)\s*(%)?',v.replace('\u00a0',' ')); assert m,('risultato',v); s=m[1]; x=float(s.replace('.','').replace(',','.').replace('−','-')); d=len(s.split(',')[1]) if ',' in s else 0
            if c:
                y=sum(fatte) if c=='somma' else conto(c)*(100 if m[2] else 1)
                if abs(y-x)>.5*10**-d+1e-9*max(1,abs(y)): guai.append(f'riga che non torna: {a} | {c} = {v}, ma fa {y:.6f}')
            fatte=[] if a[:1]=='+' else fatte+[x]
    return guai
def _righe(s):
    "una riga di conto: il conto diventa LaTeX, il resto resta testo"
    blocco=[];o=[]
    for r in s.split('\n'):
        if r[:1]!='#': blocco=[]; o.append(T(r)); continue
        z=re.split(r'\|(?![^{]*\})',r[1:]); z+=['']*(3-len(z)); assert len(z)==3,r
        if not blocco: RIGHE.append((r,blocco:=[]))
        blocco.append(tuple(z)); c=z[1]
        o.append('#'+'|'.join([T(z[0]),'' if not c else 'sommi le righe' if c=='somma' else '\\('+tex(c)+'\\)' if '{' not in c else c,T(z[2])]) if z[1] or z[2] else '#'+T(z[0]))
    return '\n'.join(o)
def T(s):
    if not isinstance(s,str): return s
    if re.search(r'(^|\n)#',s): return _righe(re.sub(r'\[\[(.+?)\]\]',lambda m:str(eval(m[1],{**AMB,**DATI})),s))
    s=re.sub(r'\[\[(.+?)\]\]',lambda m:str(eval(m[1],{**AMB,**DATI})),s)
    parti=re.split(r'(\\\(.*?\\\))',s)
    for i in range(0,len(parti),2):
        p=parti[i].replace("'","’"); p=re.sub(r'(\d) (€|%|g\b|kg\b)','\\1\u00a0\\2',p); p=re.sub(r'(?<![\w])-(\d)',r'−\1',p); parti[i]=p
    return ''.join(parti)
def giu(x):
    "applica T a tutto quello che si legge, lascia stare i conti del motore"
    if isinstance(x,str): return T(x)
    if isinstance(x,(list,tuple)): return [giu(y) for y in x]
    if isinstance(x,dict): return {k:(v if k in('calc','ok','k','t_','tex_','url','ris','tol','se','num','prova') else giu(v)) for k,v in x.items()}
    return x
def opz(o): return [[t,1,''] if r==1 else [t,0,r] for t,r in o]
def _p(**k): return {a:b for a,b in k.items() if b is not None}
# ---- i passi
def stima(x,q,mn,mx,step,giusto,vicino,u,dopo,fig=None,esito=None): return _p(k='stima',x=x,q=q,min=mn,max=mx,step=step,giusto=giusto,vicino=vicino,unita=u,dopo=dopo,fig=fig,esito=esito)
def scommetti(x,q,op,giusto,dopo,fig=None,esito='In realtà'): return _p(k='stima',x=x,q=q,opz=list(op),giusto=giusto,dopo=dopo,fig=fig,esito=esito)
def guarda(fig,x,altro,rally=None): return _p(k='disegno',fig=fig,x=x,altro=altro,rally=rally)
def fai(att,x,meta,fatto,**gioco):
    if 'scelte' in gioco and gioco['scelte'].get('difendi'): gioco['scelte']['difendi']=gioco['scelte']['difendi']
    return _p(k='mani',att=att,x=x,meta=meta,fatto=fatto,**gioco)
def domanda(q,o,indizio,giusto,x=None,fig=None,passi=None): return _p(k='domanda',x=x,q=q,opz=opz(o),indizio=indizio,giusto=giusto,fig=fig,passi=passi)
def d3(q,o,giusto,indizio=None,x=None,fig=None,passi=None): return _p(x=x,q=q,opz=opz(o),indizio=indizio,giusto=giusto,fig=fig,passi=passi)
def nome(n,x,righe=None,simboli=None,ritorno=None,fig=None,conto=None,esame=None,libri=None,regole=None):
    """esame=[(nome italiano, nome inglese), …]: come si chiama all'università.  libri=(formula, come si legge): la notazione dei libri.
    regole=dict(anno=2026, x=[frasi], fonte=(testo, link)): le regole italiane stanno solo qui, con l'anno in cui valgono"""
    return _p(k='formula',nome=n,x=x,righe=righe,simboli=simboli,ritorno=ritorno,fig=fig,conto=conto,esame=[list(e) for e in esame] if esame else None,libri=list(libri) if libri else None,regole=regole)
# ---- a fondo
def perche(titolo,vale,passaggi,prova,limite,anche=None): return _p(k='perche',titolo=titolo,vale=vale,passaggi=passaggi,prova=prova,limite=limite,anche=anche)
def quandono(titolo,x,righe,nota): return dict(k='quandono',titolo=titolo,x=x,righe=righe,nota=nota)
def spiega(che,perc,quando,es): return dict(k='spiega',d=[['Che cos’è',*che],['Perché vale',*perc],['Quando no',*quando]],es=dict(zip(('q','tex','ris','x'),es)))
# ---- pezzi di attività
def passo(q,o,r=None,ok=None): return _p(q=q,opz=opz(o),r=r,ok=ok)
def scrivi(q,n,u,r=None,ok=None,no=None,tol=None): return _p(q=q,num=n,u=u,r=r,ok=ok,no=no,tol=tol)
# ---- figure
def barre(r,**k): return dict(t='barre',r=r,**k)
def fig(t,**k): return dict(t=t,**k)
def leggi(p):
    "un passo pronto per il motore: i testi passano da T, le formule restano come sono. Le schermate di ateneo.py sono già pronte"
    if p.get('_uni'): return {k:v for k,v in p.items() if k!='_uni'}
    q={}
    for k,v in p.items():
        if p.get('k')=='formula' and k=='righe': q[k]=[[T(a),t] for a,t in v]
        elif p.get('k')=='formula' and k=='simboli': q[k]=[[s,T(a)] for s,a in v]
        elif p.get('k')=='perche' and k=='passaggi': q[k]=[[t,T(a)] for t,a in v]
        elif p.get('k')=='formula' and k=='libri': q[k]=[v[0],T(v[1])]
        elif k=='fila' and p.get('tex'): q[k]=[[v_[0],T(v_[1])] for v_ in v]
        elif k=='es': q[k]={a:(b if a=='tex' else T(b)) for a,b in v.items()}
        else: q[k]=giu(v) if k not in('k','att') else v
    return q
def L(corso,cap,i,*passi,piana,tosta,fondo,adesso,scena,vero=None,serve=None,fonti=(),storia=None,diversa=None,domanda=None,invito=None):
    LEZ.append(dict(corso=corso,cap=cap,i=i,adesso=T(adesso),scena=giu(scena),passi=[leggi(p) for p in passi],piana=leggi(piana),tosta=leggi(tosta),fondo=[leggi(p) for p in fondo],**_p(vero=T(vero) if vero else None,serve=serve,storia=T(storia) if storia else None,diversa=T(diversa) if diversa else None,domanda=leggi(domanda) if domanda else None,invito=T(invito) if invito else None),fonti=[[T(a),b] for a,b in fonti]))
