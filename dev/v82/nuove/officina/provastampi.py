"""Prova ogni stampo su migliaia di varianti. uso: provastampi.py [quante=5000] [stampo] [capitolo, per esempio az2_2]
Con il capitolo prova la sua palestra, il suo caso, il suo appello e i compiti dentro le sue lezioni.
Gli esercizi li crea il motore vero (sito/stampi.js, con node). Qui ogni risposta si rifà da capo per un'altra strada: mese per mese, senza formule.
Poi si controllano le righe della soluzione, chi arrotonda a ogni passaggio, le risposte sbagliate e i testi."""
import json,math,os,re,subprocess,sys,collections,tempfile
QUI=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,QUI)
# CENTCRAFT_BOZZA=cartella: una bozza (testi/…, palestra/…) prende il posto dei file veri, come in capitolo.py
BOZZA=os.environ.get('CENTCRAFT_BOZZA')
# CENTCRAFT_FETTA=0/3: un esercizio ogni tre, a partire dal primo. Così capitolo.py ne prova tre gruppi insieme
PARTE,DI=map(int,os.environ.get('CENTCRAFT_FETTA','0/1').split('/'))
def dove(d,f): b=os.path.join(BOZZA or '',d,f); return b if BOZZA and os.path.exists(b) else os.path.join(QUI,d,f)
def elenco(d): return sorted({*os.listdir(os.path.join(QUI,d)),*(os.listdir(os.path.join(BOZZA,d)) if BOZZA and os.path.isdir(os.path.join(BOZZA,d)) else [])})
SITO=os.path.normpath(os.path.join(os.path.dirname(os.path.realpath(__file__)),'..','sito'))
N=int(sys.argv[1]) if len(sys.argv)>1 else 5000; SOLO=sys.argv[2] if len(sys.argv)>2 else ''; CAPIT=sys.argv[3] if len(sys.argv)>3 else ''; TM=tempfile.mkdtemp()
NODE="""import {readFileSync,createWriteStream} from 'node:fs';import {esercizio,giudica} from 'SITO/stampi.js';import {calcola} from 'SITO/conti.js';
const S=JSON.parse(readFileSync(process.argv[2],'utf8')),N=+process.argv[3],o=createWriteStream(process.argv[4]);
for(const s of S)for(let k=0;k<N;k++){const E=esercizio(s,k,s.gemelle??[s]);E.inganna=(s.errori??[]).filter(([e])=>Math.abs(calcola(e,E.num)-E.ris)<=E.tol*1.5).length;if(!k)E.primi=(s.se??[]).filter(e=>!calcola(e,E.num));E.g=[giudica(E,E.ris).ok,...E.errori.map(e=>{const g=giudica(E,+e.v.toFixed(2));return g.ok?'giusto':g.x===e.x?'':'altro'})];o.write(JSON.stringify(E)+'\\n')}o.end();"""
# ---- l'altra strada: si vive il problema, un periodo alla volta
def lineare(f):
    "f(x) è una retta: con due prove si trova dove vale zero"
    a=f(0.0); b=f(1.0); return a/(a-b)
def resta(D,i,R,n):
    for _ in range(n): D=D*(1+i)-R
    return D
def cresce(i,C,n):
    F=0.0
    for _ in range(n): F=F*(1+i)+C
    return F
def oggi(i,P):
    V=0.0
    for x in reversed(P): V=(V+x)/(1+i)
    return V
def giu(x): return math.floor(x)
def fila(D,r,g,n=4000,da=1):
    "i pagamenti che crescono del g% l'anno, portati a oggi uno per uno con il tasso r%: il primo, D, arriva tra «da» anni. 4.000 anni bastano per dire «per sempre»"
    # a blocchi che raddoppiano (1 anno, poi 2, 4, 8…): sono sempre tutte le somme, senza la formula della somma infinita, ma dodici passi invece di quattromila
    q=(1+g/100)/(1+r/100); blocco=1.0; posto=1.0; S=0.0; n=round(n)
    while n:
        if n&1: S+=posto*blocco; posto*=q
        blocco*=1+q; q*=q; n>>=1
    return D*S/(1+r/100)**da
def strada(id,c):
    g=lambda k:c[k]
    if id=='tre-gennaio':
        s=0.0
        for _ in range(3): s=(s+c['C'])*(1+c['r']/100)
        return s
    if id=='per-sempre':
        V=0.0;C=c['C'];q=1.0
        for t in range(1,3000): q/=1+c['r']/100; V+=C*q; C*=1+c['g']/100
        return V
    if id=='tre-da-oggi': return lineare(lambda V:resta(V*1e5,c['r']/100,c['C'],3))*1e5
    if id=='una-rata': return c['D']+c['D']*c['j']/100/12-c['R']
    if id=='la-rata': return lineare(lambda R:resta(c['D'],c['j']/1200,R,round(c['A']*12)))
    if id=='quanto-devi':
        return resta(c['D'],c['j']/1200,c['R'],round(c['k']))
    if id=='metti-via': return c['F']/cresce(c['t']/100,1,round(c['A']*12))
    if id=='rata-che-scende':
        D=c['c']*c['n']
        for _ in range(round(c['k'])): r=c['c']+D*c['j']/1200; D-=c['c']
        return r
    if id=='cambiare-mutuo':
        i,z=c['j']/1200,c['h']/1200;n=round(c['A']*12);k=round(c['a']*12);R=lineare(lambda R:resta(c['D'],i,R,n));E=resta(c['D'],i,R,k);M=lineare(lambda R:resta(E,z,R,n-k))
        return oggi(z,[R-M]*(n-k))-c['S']
    if id=='prima-poi':
        F=0.0;C=c['C']
        for _ in range(round(c['a'])): F=F*(1+c['r']/100)+C; C*=1+c['g']/100
        return lineare(lambda P:resta(F,c['s']/100,P,round(c['b'])))
    if id=='tasso-vero':
        n=round(c['n']);R=round(lineare(lambda R:resta(c['D'],c['j']/1200,R,n)),2);a,b=0.0,.2
        for _ in range(50):
            m=(a+b)/2
            if oggi(m,[R]*n)>c['D']-c['S']: a=m
            else: b=m
        return ((1+a)**12-1)*100
    if id=='ultima-rata':
        D=c['D'];i=c['j']/1200
        while D*(1+i)>=c['R']: D=D*(1+i)-c['R']
        return D*(1+i)
    import stampi
    if id in stampi.ALTRE: return eval(stampi.ALTRE[id],{**c,'math':math,'lineare':lineare,'resta':resta,'cresce':cresce,'oggi':oggi,'fila':fila})
    raise KeyError(id)
CIFRE={'e0':0,'e2':2,'p0':0,'p1':1,'p2':2,'n0':0,'n1':1,'n2':2}
# ---- chi fa i conti a mano: centesimi a ogni passaggio, quattro cifre nei fattori
def va(i,n): return (1-(1+i)**-n)/i
def mano(id,c):
    r2=lambda x:round(x,2); f4=lambda x:round(x,4)
    if id=='la-rata': return r2(c['D']/f4(va(c['j']/1200,c['A']*12)))
    if id=='quanto-devi': return r2(c['R']*f4(va(c['j']/1200,c['m'])))
    if id=='metti-via': return r2(c['F']/round(((1+c['i'])**c['n']-1)/c['i'],2))
    if id=='rata-che-scende': return r2(c['c']+r2(c['e']*c['i']))
    if id=='cambiare-mutuo':
        R=r2(c['D']/f4(va(c['i'],c['n'])));E=r2(R*f4(va(c['i'],c['m'])));M=r2(E/f4(va(c['z'],c['m'])));return r2(r2(R-M)*f4(va(c['z'],c['m'])))-c['S']
    if id=='prima-poi': F=r2(c['C']*(f4((1+c['x'])**c['a'])-f4((1+c['y'])**c['a']))/(c['x']-c['y']));return r2(F/f4(va(c['z'],c['b'])))
    if id=='tasso-vero': return round(((1+round(c['x'],5))**12-1)*100,1)
    if id=='ultima-rata':
        q=round((1+c['i'])**c['k'],7);return r2(r2(c['D']*q-c['R']*(q-1)/c['i'])*(1+c['i']))
    return None
# ---- le righe della soluzione: il conto scritto, rifatto con i numeri che si vedono
def chiusa(s,i):
    "s[i] è una graffa aperta: dove si chiude?"
    n=0
    for j in range(i,len(s)):
        n+={'{':1,'}':-1}.get(s[j],0)
        if n==0: return j
def conto(t):
    s=t.replace('{,}','§'); s=re.sub(r'(?<=\d)\.(?=\d{3}(?!\d))','',s).replace('§','.')
    while True:
        m=re.search(r'\\d?frac\{',s)
        if not m: break
        a=chiusa(s,m.end()-1); b=chiusa(s,a+1); s=s[:m.start()]+'(('+s[m.end():a]+')/('+s[a+2:b]+'))'+s[b+1:]
    while '^{' in s: i=s.index('^{'); j=chiusa(s,i+1); s=s[:i]+'**('+s[i+2:j]+')'+s[j+1:]
    s=re.sub(r'\\ln\\left\(|\\ln\(',r'log(',s).replace('\\left','').replace('\\right',''); s=re.sub(r'\\ln\s*([\d.]+)',r'log(\1)',s)
    s=re.sub(r'(\d+(?:\.\d+)?)\\%',r'(\1/100)',s)   # 2 ÷ 5% è 2 diviso 0,05
    s=s.replace('\\times','*').replace('\\div','/').replace('\\%','/100').replace('\\,','')
    assert not re.search(r'[\\{}a-km-z]',s.replace('log','')),('non leggo',t,s); return eval(s,{'log':math.log})
def riga(t):
    f=re.findall(r'\\\((.*?)\\\)',t)
    for x in f:
        if '<' in x: a=[conto(p) for p in x.split('<')]; assert a==sorted(a) and len(set(a))==len(a),('ordine',x); continue
        a,b=x.split('='); p='%' in b; v=conto(b); d=len(b.split('{,}')[1].rstrip('\\%')) if '{,}' in b else 0; giro=10**-d/(100 if p else 1)
        assert abs(conto(a)-v)<=giro*.5000001+1e-9*abs(v),('non torna',x,conto(a),v)
        yield 1
VIETATE=re.compile(r'undefined|NaN|Infinity|null|[@{}]|\b1 (?:anni|rate|mesi|volte|versamenti)\b|\bil (?:8|11|1)(?:,\d+)?%|\ball’(?!8|11|1|a|e|i|o|u)|  |\bCFA\b| ,| \.')
def caso_nu1_2(c):
    "il foglio dell'auto a 199 € al mese, vissuto un mese alla volta"
    debito=c['P']-c['A']+c['S']; d=debito
    for _ in range(35): d=d*(1+c['i'])-c['R']
    maxi=d*(1+c['i']); conto=c['K']-c['A']
    for _ in range(35): conto=conto*(1+c['y'])-c['R']-c['s']
    conto=conto*(1+c['y'])-maxi-c['s']; P=[c['R']+c['s']]*35+[maxi+c['s']]; a,b=0.0,.1
    for _ in range(60):
        m=(a+b)/2
        if oggi(m,P)>c['K']-c['A']: a=m
        else: b=m
    return [debito,maxi,c['A']+sum(P),-conto/(1+c['y'])**36,((1+a)**12-1)*100]
CASI={'nu1_2':(caso_nu1_2,[.01,.05,.05,.05,.01])}
def costruisci():
    import stampi
    return {f[:-3]:json.loads(json.dumps(stampi.costruisci(dove('palestra',f)))) for f in elenco('palestra') if f[0]!='_' and f.endswith('.py') and CAPIT in('',f[:-3])}
def gemelle(parti):
    "le domande dello stesso compito hanno gli stessi numeri: ognuna porta con sé le altre, come nell'app"
    return [{**p,'gemelle':parti} for p in parti]
def compiti():
    "gli esercizi che stanno fuori dalla palestra: quelli delle lezioni universitarie (tocca)"
    import scrivi,ateneo; R=[]
    for f in elenco('testi'):
        if not f.endswith('.py') or CAPIT not in('',f[:-3]): continue
        t=open(dove('testi',f),encoding='utf-8').read()
        if 'from ateneo import' not in t: continue
        prima=len(scrivi.LEZ); exec(compile(t,f,'exec'),{'__name__':'testi'}); R+=[p for l in scrivi.LEZ[prima:] for s in l['passi'] if s['k']=='tocca' for p in gemelle(s['parti'])]
    return json.loads(json.dumps(R))
if __name__=='__main__':
    CAP=costruisci(); S=[s for d in CAP.values() for s in d['stampi']+[p for e in d.get('appello',{}).get('esercizi',[]) for p in gemelle(e['parti'])] if SOLO in s['id']]+[s for s in compiti() if SOLO in s['id']]; doppi=[k for k,n in collections.Counter(s['id'] for s in S).items() if n>1]; assert not doppi,('due esercizi con lo stesso nome',doppi); S=S[PARTE::DI]; json.dump(S,open(TM+'/st.json','w'),ensure_ascii=False); open(TM+'/st.mjs','w').write(NODE.replace('SITO',SITO)); subprocess.run(['node',TM+'/st.mjs',TM+'/st.json',str(N),TM+'/st.jsonl'],check=True)
    C=collections.defaultdict(collections.Counter); diversi=collections.defaultdict(set); scarto=collections.defaultdict(float); guai=[]; amano=collections.Counter(); righe=0; veste=collections.defaultdict(collections.Counter); gap=collections.defaultdict(lambda:9e9)
    for r in open(TM+'/st.jsonl',encoding='utf-8'):
        E=json.loads(r); id=E['id']; c=E['num']; C[id]['n']+=1; diversi[id].add((E['veste'],E['x'],E['q'])); veste[id][E['veste']]+=1
        def no(*a): guai.append((id,E['seme'],*a))
        v=strada(id,c); d=abs(v-E['ris']); scarto[id]=max(scarto[id],d)
        # il numero scritto deve essere lo stesso, cifra per cifra, per tutte e due le strade
        z=10**CIFRE[E['fm']]; scritto=lambda x:math.floor(x*z+.5+1e-7)
        if scritto(v)!=scritto(E['ris']) and scritto(v-2e-6)!=scritto(E['ris']): no('due strade, due numeri',v,E['ris'])
        if E.get('primi'): no('i primi numeri non rispettano le condizioni',E['primi'])
        m=mano(id,c)
        if m is not None:
            C[id]['mano']+=1; amano[id]+=abs(m-E['ris'])<=E['tol']+1e-9
        try:
            for p in E['passi']+[['','',E.get('provaF') or []]]:
                for f in p[2]: righe+=sum(riga(f))
        except AssertionError as e: no('riga',e.args[0])
        for o in E['errori']: gap[id]=min(gap[id],abs(o['v']-E['ris'])/E['tol'])
        if E['inganna']: no('con questi numeri un metodo sbagliato dà la risposta giusta')
        if not E['g'][0]: no('la risposta giusta non passa')
        if 'giusto' in E['g'][1:]: no('un errore passa per giusto')
        C[id]['altro']+=E['g'].count('altro')
        if E['liv']==1:
            o=E['opz']; g=[x for x in o if x[1]]
            if len(o)!=3 or len(g)!=1 or len({x[0] for x in o})!=3: no('risposte',o)
            for x in o:
                n=float(re.sub(r'[^\d,−]','',x[0]).replace(',','.').replace('−','-'))
                if n<=0 or not .45<=n/E['ris']<=2.2: C[id]['a occhio']+=1
            C[id]['posto '+str([x[1] for x in o].index(1))]+=1
        elif not E['errori']: no('pochi errori riconosciuti',len(E['errori']))
        testi=[E['x'],E['q'],E['prova'],E['trucco'],E.get('ind') or '']+[p[0]+'. '+p[1] for p in E['passi']]+[e['x'] for e in E['errori']]
        for t in testi:
            z=VIETATE.search(t)
            if z: no('testo',z.group(),t)
    for id in C: print(f"{id:16} {C[id]['n']} varianti, {len(diversi[id])} diverse, vesti {dict(veste[id])}; le due strade distano al massimo {scarto[id]:.4f}; a mano {amano[id]}/{C[id]['mano']}; errore più vicino {gap[id]:.1f} volte la tolleranza; scambiati {C[id]['altro']}; a occhio {C[id]['a occhio']}; posti {[C[id]['posto '+str(k)] for k in range(3)] if C[id]['posto 0'] or C[id]['posto 1'] else '-'}")
    print(righe,'righe di conto rifatte,',len(guai),'guai')
    # si leggono bene? sopra 70 anche qui
    import gulpease; testi=collections.defaultdict(list)
    for r in open(TM+'/st.jsonl',encoding='utf-8'):
        E=json.loads(r)
        if E['seme']<6: testi[E['id']]+=[E['x'],E['q'],E['prova'],E['trucco'],E.get('ind') or '']+[p[1] for p in E['passi']]+[o['x'] for o in E['errori']]
    G={k:gulpease.misura(v) for k,v in testi.items()}; print('Gulpease:',' '.join(f'{k}={v:.0f}' for k,v in G.items())); guai+=[(k,0,'Gulpease sotto 70',round(v)) for k,v in G.items() if v<70]
    # i casi lunghi: numeri fissi, stesse due strade
    for k,d in CAP.items():
        if SOLO or PARTE: continue
        json.dump(d['caso']['domande'],open(TM+'/st.json','w'),ensure_ascii=False); subprocess.run(['node',TM+'/st.mjs',TM+'/st.json','1',TM+'/ca.jsonl'],check=True); E=[json.loads(r) for r in open(TM+'/ca.jsonl',encoding='utf-8')]; f,tol=CASI.get(k,(lambda c:[strada(e['id'],e['num']) for e in E],[e['tol'] for e in E])); v=f(E[0]['num'])
        for e,x,t in zip(E,v,tol):
            if abs(x-e['ris'])>t: guai.append((k,'caso',e['id'],'due strade, due numeri',x,e['ris']))
            for p in e['passi']+[['','',e.get('provaF') or []]]:
                for q in p[2]:
                    try: righe+=sum(riga(q))
                    except AssertionError as z: guai.append((k,'caso','riga',z.args[0]))
            if 'giusto' in e['g'][1:] or not e['g'][0] or len(e['errori'])<4: guai.append((k,'caso',e['id'],'errori',e['g']))
            for t_ in [e['x'],e['q'],e['prova'],e['trucco'],e['ind'],e['poi']]+[p[0]+'. '+p[1] for p in e['passi']]+[o['x'] for o in e['errori']]:
                if VIETATE.search(t_): guai.append((k,'caso',e['id'],VIETATE.search(t_).group(),t_))
        print(f"caso {k}: "+', '.join(f"{e['detto']} (a mese a mese {x:.2f})" for e,x in zip(E,v)))
    visti=collections.Counter()
    for g in guai:
        visti[(g[0],str(g[2]))]+=1
        if visti[(g[0],str(g[2]))]<=2: print('  GUAIO',*g)
    for k,n in visti.items(): print('  ',k,n)
    sys.exit(bool(guai))
