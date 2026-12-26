"""costruisci.py: mette insieme testi/*.py, controlla ogni lezione e scrive sito/testi/<corso>.json. Uso: python3 costruisci.py [filtro]"""
import json,re,sys,glob,os,random,runpy,collections
Q=os.path.dirname(os.path.abspath(__file__)); SITO=os.path.join(Q,'..') if os.path.exists(os.path.join(Q,'..','index.html')) else os.path.join(Q,'..','sito'); sys.path.insert(0,Q)
import scrivi
prog=json.load(open(f'{SITO}/lezioni.json')); PR={(l['k'],l['c'],l['i']):l for l in prog}
OGG=set(re.findall(r'"(\w+)":\[',open(f'{SITO}/resi.js',encoding='utf-8').read())); guai=[]; avvisi=[]
def guaio(l,t): guai.append(f"{l['corso']}.{l['cap']}.{l['i']}: {t}")
def avviso(l,t): avvisi.append(f"{l['corso']}.{l['cap']}.{l['i']}: {t}")
CORSI=[k.lower() for k in os.environ.get('CENTCRAFT_CORSI','').split(',') if k]  # se c'è, legge solo questi corsi: gli altri possono essere a metà
for f in sorted(glob.glob(f'{Q}/testi/*.py')):
    if CORSI and os.path.basename(f).split('_')[0] not in CORSI: continue
    try: runpy.run_path(f)
    except Exception as e: guai.append(f"{os.path.basename(f)}: {type(e).__name__}: {e}")
LEZ=scrivi.LEZ
# le spiegazioni, un passo alla volta (spiega.py e la cartella chiare/)
import spiega; spiega.carica(); SPIEGATE={f"{l['corso']}-{l['cap']}-{l['i']}" for l in LEZ if spiega.applica(l,scrivi.T)}
# ogni riga di conto si rifà da capo, e così ogni riga delle dimostrazioni (ateneo.py)
guai+=scrivi.controlla_righe(); guai+=getattr(sys.modules.get('ateneo'),'GUAI',[])
# le consegne degli esercizi e il racconto d'ingresso stanno nel file del capitolo: consegna(), secchi_di(), racconto()
C,RIGHE=scrivi.CONSEGNE,scrivi.SECCHI
for l in LEZ:
    s=f"{l['corso']}-{l['cap']}-{l['i']}"; m=next((p for p in l['passi'] if p['k']=='mani'),None)
    if not m: continue  # la stanza diversa non ha un esercizio come le altre
    for z,v in [(m,C.get(s))]+[(z,C.get((s,n))) for n,z in enumerate(m.get('parti',[]))]:
        if v:
            z['meta']=scrivi.T(v[0])
            if v[1]: z['x']=scrivi.T(v[1])
            if v[2]: z['ob']=scrivi.T(v[2])
            if v[3]: z['obc']=v[3]
    if 'parti' in m and not m.get('meta'): guaio(l,f"l'esercizio ha {len(m['parti'])} prove ma in cima manca la frase grande che dice che cosa si fa in tutto: aggiungi nel file del capitolo consegna('{s}',\"…\"), con un verbo (compila, trova, scegli) e senza punto finale")
    if re.match(r'(Quant|Qual|Come |Dove )',m.get('meta') or ''): guaio(l,f"la frase in cima all'esercizio è una domanda («{m['meta'][:60]}»): deve dire che cosa fare, con un verbo (trova, scegli, sposta, compila)")
    if s in RIGHE: m['secchi']=RIGHE[s][0]; m['scene']=[[scrivi.T(RIGHE[s][1][r[0]]),*r[1:]] for r in m['scene']]
# le risposte cambiano posto, sempre allo stesso modo. Dai Fondi in poi, dentro un capitolo nessun posto esce molto più degli altri; Ba1, Ba2, Nu1 e Nu2 sono già online così e non si toccano
POSTI=collections.defaultdict(lambda:[0,0,0])
def sparge(l,q,n):
    o=q['opz']; assert len(o)==3
    if sum(1 for x in o if x[1])!=1: guaio(l,f"una domanda ha {sum(x[1] for x in o)} risposte giuste: {q['q'][:40]}")
    r=random.Random(f"{l['corso']}{l['cap']}{l['i']}{n}"); r.shuffle(o)
    if l['corso'] in('Ba1','Ba2','Nu1','Nu2'): return
    c=POSTI[l['corso'],l['cap']]; i=next((j for j,x in enumerate(o) if x[1]),0)
    if c[i]-min(c)>1: k=r.choice([j for j in range(3) if c[j]==min(c)]); o[i],o[k]=o[k],o[i]; i=k
    c[i]+=1
# le lezioni universitarie hanno più cose da leggere: le frasi restano corte, i passi possono essere un po' più lunghi
UNI=dict(frase=32,passo=48,parole=2600,gulp=60)
LIM=dict(stima=dict(x=260,q=130,dopo=230),disegno=dict(x=290,altro=270),mani=dict(x=260,meta=120,fatto=250),domanda=dict(q=290,indizio=130,giusto=260),formula=dict(x=280,ritorno=170))
VIETATE=r'\bCFA\b|\bFRM\b|\bCAIA\b|learning outcome|\bcandidat[oi] all|semplicemente|ovviamente|banalmente|in altre parole|ricorda che|è importante|scopri(amo)? insieme|in conclusione|non solo .{3,40} ma anche|—|\bfondamentale\b|\bcruciale\b|andiamo a vedere|vediamo insieme|Bravo!|Ottimo!'
def testi(x,p=''):
    if isinstance(x,str): yield p,x
    elif isinstance(x,list):
        for i,y in enumerate(x): yield from testi(y,f'{p}[{i}]')
    elif isinstance(x,dict):
        for k,y in x.items():
            if k not in('calc','ok','k','att','t','corso','serve','fonti','url','scena'): yield from testi(y,f'{p}.{k}')
def frasi(t): return '\n'.join(r for r in t.split('\n') if r[:1]!='#')  # senza le righe di conto
def parole(t): return len(re.sub(r'\\\(.*?\\\)','x',frasi(t)).split())
def strada(l):
    "le parole e i numeri che legge chi va dritto, conti compresi: la stima, la spiegazione senza l'altro esempio, l'esercizio, la domanda con i passaggi, il nome. Senza «A fondo»"
    T=[]
    for p in l['passi']:
        T+=[t for d,t in testi({k:v for k,v in p.items() if k not in('facile','indizio','fig','limiti','dice','andato','occhio')}) if len(t)>1]
        if p['k']=='domanda': T=[t for t in T if t not in[o[2] for o in p['opz'] if not o[1]]]
    return sum(len(re.findall(r'[A-Za-zÀ-ÿ]{2,}|\d[\d.,]*',re.sub(r'\\[a-zA-Z]+',' ',t))) for t in T)
# ogni capitolo è spiegato fino all'ultimo passaggio: nessun numero dal nulla, titoletti che dicono il contenuto, soluzione completa dopo ogni domanda, nomi d'esame.
# vecchi.txt elenca quelli scritti prima di questa regola: quando uno viene rifatto si toglie da lì. Nel banco di un capitolo solo la regola vale sempre
SOLO=os.environ.get('CENTCRAFT_SOLO'); GULP=[]; import gulpease
VECCHI=set() if SOLO else {(r.split()[0],int(r.split()[1])) for r in open(f'{Q}/vecchi.txt',encoding='utf-8') if r.strip() and r[0]!='#'}
SENZA_ESAME={('Nu1',1)}  # spiegato bene, ma senza i nomi d'esame
class Tutti(set):
    def __contains__(self,k): return k not in VECCHI
SPIEGATI=Tutti(); FINITI=type('F',(Tutti,),{'__contains__':lambda s,k:k not in VECCHI and k not in SENZA_ESAME})(); sys.path.insert(0,Q+'/controlli'); import orfani
visti=set(); conta=collections.Counter()
for l in LEZ:
    k=(l['corso'],l['cap'],l['i'])
    if k not in PR: guaio(l,'non è nel programma'); continue
    if k in visti: guaio(l,'scritta due volte')
    visti.add(k); pr=PR[k]
    kk=[p['k'] for p in l['passi']]; diversa=l.get('diversa')
    if diversa:
        if not (l.get('domanda') and l.get('invito','').endswith('?')): guaio(l,'la stanza diversa deve avere una domanda per i ripassi e un invito che finisce con ?')
    elif l.get('uni'):
        if kk[0]!='stima' or kk[-1]!='formula' or 'disegno' not in kk: guaio(l,f'una lezione universitaria comincia con la domanda, ha la spiegazione da zero e finisce con il formulario: {kk}')
        if not {'dimostra','svolto','limiti'}&set(kk): guaio(l,'manca quello che si spiega all’esame: una dimostrazione, un compito svolto o «dove si rompe»')
        if not {'tocca','orale'}&set(kk): guaio(l,'manca quello che fa chi studia: il compito o l’orale')
        if not 5<=len(kk)<=9: guaio(l,f'{len(kk)} schermate: da cinque a nove')
    else:
        if kk[-1]!='formula' or 'mani' not in kk or 'domanda' not in kk or 'disegno' not in kk: guaio(l,f'passi: {kk}')
        if [p['k'] for p in l['fondo']]!=['perche','quandono','spiega']: guaio(l,'attico incompleto')
    m=next((p for p in l['passi'] if p['k']=='mani'),{})
    if m and m['att']!=pr['a']: avviso(l,f"attività cambiata: {pr['a']} → {m['att']}"); pr['a']=m['att']
    # un numero già in punti (20) con il formato % diventerebbe 2.000%
    for z in ([m] if m else [])+m.get('parti',[]):
        for k in (z.get('leva') or {}).get('comandi',[z.get('leva') or {}]):
            if str(k.get('u','')).startswith('%') and k.get('max',0)>1.5: guaio(l,f"cursore «{k['nome']}»: {k['u']} con numeri fino a {k['max']}")
    n=0
    for q in [p for p in l['passi'] if p['k']=='domanda']+([l['domanda']] if l.get('domanda') else [])+[l[x] for x in('piana','tosta') if l.get(x)]+([m['scelte']['difendi']] if m.get('scelte',{}).get('difendi') else [])+[z for z in m.get('parti',[]) if z.get('opz')]:
        sparge(l,q,n); n+=1
        g=max(len(o[0]) for o in q['opz'] if o[1]); s=max(len(o[0]) for o in q['opz'] if not o[1])
        if g>s*1.45 and g>28: avviso(l,f"la risposta giusta è la più lunga ({g} contro {s}): «{q['q'][:45]}»")
        conta[[o[1] for o in q['opz']].index(1)]+=1
    for p in l['passi']:
        for c,mx in LIM.get(p['k'],{}).items():
            if c in p and len(p[c])>mx: avviso(l,f"{p['k']}.{c} lungo {len(p[c])} (limite {mx})")
    tutto=0
    for dove,t in testi({k:v for k,v in l.items() if k!='fonti'}):
        if re.search(VIETATE,t,re.I): guaio(l,f"parola vietata in {dove}: «{re.search(VIETATE,t,re.I)[0]}»")
        if t.count('\\(')!=t.count('\\)') or t.count('**')%2: guaio(l,f'formula o grassetto aperti in {dove}: {t[:60]}')
        if '[[' in t or ']]' in t: guaio(l,f'conto non risolto in {dove}')
        if dove.startswith(('.passi','.piana')) and 'righe' not in dove and 'simboli' not in dove:
            tutto+=parole(t)
            for fr in re.split(r'(?<=[.?!:])\s',frasi(t)):
                if parole(fr)>(UNI['frase'] if l.get('uni') else 27): avviso(l,f"frase di {parole(fr)} parole in {dove}: «{fr[:60]}…»")
    if tutto>(UNI['parole'] if l.get('uni') else 1300): avviso(l,f'{tutto} parole prima dell’attico: sopra le 1.300 chi legge si stanca. Dividi i passi che ripetono, non togliere conti')
    if (l['corso'],l['cap']) in FINITI:
        f=next((p for p in l['passi'] if p['k']=='formula'),None)
        if f and not f.get('esame'): guaio(l,"mancano i nomi d'esame")
    # all'università si legge più piano, ogni riga di una dimostrazione si rifà, un conto scritto prende un paio di minuti, l'orale tre
    if l.get('uni'): l['minuti']=3+round(strada(l)/170+sum(.4*len(p['passaggi']) if p['k']=='dimostra' else 2*len(p['parti']) if p['k']=='tocca' else 3 if p['k']=='orale' else 0 for p in l['passi']))
    else: l['minuti']=7 if diversa else 3+round(strada(l)/180)  # 180 parole al minuto, più tre minuti per giocare e per i tasti (misurato): è quello che promette la strada
    if (l['corso'],l['cap']) in SPIEGATI:
        for q in (p['q'] for p in l['passi'] if p['k']=='stima'):
            if not q.strip().endswith('?'): guaio(l,f"la domanda d'inizio non finisce con il punto interrogativo: «{q[-60:]}»")
        for d in (p for p in l['passi'] if p['k']=='disegno'):
            for t in d['passi']:
                if t[0] in('Di che cosa parliamo','Il conto','La differenza','Perché succede'): guaio(l,f'titoletto che non dice il contenuto: «{t[0]}»')
                mx=UNI['passo'] if l.get('uni') else 35
                if parole(t[1])>mx: guaio(l,f'passo di {parole(t[1])} parole, oltre al conto (al massimo {mx}): «{t[0]}»')
        for dove,n in orfani.lezione(l).items():
            if n: guaio(l,f"numeri senza il conto che li fa nascere in «{dove}»: {', '.join(n)}")
        for q in [next((p for p in l['passi'] if p['k']=='domanda'),None) or l.get('domanda'),*(l[x] for x in('piana','tosta') if l.get(x))]:
            if not q.get('passi'): guaio(l,f"domanda senza i passaggi della soluzione: «{q['q'][:50]}»")
        g=gulpease.lezione(l); GULP.append((g,l))
        if g<(UNI['gulp'] if l.get('uni') else 70): avviso(l,f"indice Gulpease {g:.0f}: sotto {UNI['gulp'] if l.get('uni') else 70}")
    if len(l.get('vero') or '')<20: avviso(l,'manca «portala fuori»')
    if len(l.get('adesso',''))>95: avviso(l,'«adesso» troppo lungo')
    # il cursore dell'apertura resta incollato in basso, così si risponde sempre: su un telefono la domanda copre la figura che ha sopra
    ap=next((p for p in l['passi'] if p['k']=='stima'),None)
    if ap and ap.get('fig') and not ap.get('opz'): guaio(l,'figura in apertura insieme al cursore: su un telefono la domanda la copre. Toglila da lì: quello che serve per rispondere sta nel testo, la figura va nella spiegazione')
    for o in l.get('scena',[]):
        o=[o] if isinstance(o,str) else o
        if o[0] not in OGG: guaio(l,f'oggetto di scena sconosciuto: {o[0]}')
        if len(o)>1 and len(o[1])>19: avviso(l,f'cartellino lungo: {o[1]}')
# niente noia: dentro un capitolo mai due attività uguali di fila, mai tre aperture uguali di fila
per=collections.defaultdict(list)
for l in LEZ: per[l['corso'],l['cap']].append(l)
for c,x in per.items():
    x.sort(key=lambda l:l['i']); ap=[(l['passi'][0]['k'],'opz' in l['passi'][0]) for l in x]
    for a,b in zip(x,x[1:]):
        g=lambda l:next((next((k for k in('leva','scene','fila','conto','indizi','tratta','simula','scelte','coppie','disegna','stime','lancia','parti') if k in p),'') for p in l['passi'] if p['k']=='mani'),l.get('diversa',''))
        if g(a)==g(b): avviso(b,f'stesso gioco della lezione prima ({g(b)})')
    for a,b,d in zip(ap,ap[1:],ap[2:]):
        if a==b==d: avvisi.append(f'{c}: tre aperture uguali di fila')
if guai: print('\n'.join('GUAIO '+g for g in guai)); 
print('\n'.join('avviso '+a for a in avvisi if len(sys.argv)<2 or sys.argv[1] in a))
os.makedirs(f'{SITO}/testi',exist_ok=True); corsi=collections.defaultdict(list)
for l in LEZ: corsi[l['corso']].append(l)
for c,x in corsi.items():
    x.sort(key=lambda l:(l['cap'],l['i'])); open(f'{SITO}/testi/{c}.json','w',encoding='utf-8').write('[\n'+',\n'.join(json.dumps(l,ensure_ascii=False,separators=(',',':')) for l in x)+'\n]\n')
for l in prog:
    l.pop('w',None)
    if (l['k'],l['c'],l['i']) in visti: l['w']=1
STORIE=scrivi.RACCONTI
CO=json.load(open(f'{SITO}/corsi.json',encoding='utf-8'))
for c in CO:
    for x in c['cap']:
        if (c['k'],x['n']) in STORIE: a,b=STORIE[c['k'],x['n']]; x['storia']=scrivi.T(a); x['sai']=[scrivi.T(z) for z in b]
        if any(k[0]==c['k'] and k[1]==x['n'] for k in visti) and not x.get('storia'): guai.append(f"manca il racconto di {c['k']} {x['n']}"); print('GUAIO manca il racconto di',c['k'],x['n'])
open(f'{SITO}/corsi.json','w',encoding='utf-8').write('[\n'+',\n'.join(json.dumps(c,ensure_ascii=False,separators=(',',':')) for c in CO)+'\n]\n')
if not guai: open(f'{SITO}/lezioni.json','w',encoding='utf-8').write('[\n'+',\n'.join(json.dumps(l,ensure_ascii=False,separators=(',',':')) for l in prog)+'\n]\n')
# la palestra e il caso lungo dei capitoli finiti
import stampi; os.makedirs(f'{SITO}/palestra',exist_ok=True)
for f in sorted(glob.glob(f'{Q}/palestra/*_*.py')):
    if os.path.basename(f)[0]=='_': continue
    k,n=os.path.basename(f)[:-3].split('_'); G=getattr(sys.modules.get('ateneo'),'GUAI',[]); prima=len(G); d=stampi.costruisci(f)
    for g in G[prima:]: guai.append(f'palestra {k}.{n}: {g}'); print('GUAIO',guai[-1])   # anche i compiti e la teoria dell'appello
    open(f"{SITO}/palestra/{k.capitalize()}-{n}.json",'w',encoding='utf-8').write(json.dumps(d,ensure_ascii=False,separators=(',',':')))
    for dove,t in testi({a:b for a,b in d.items()}):
        if dove.endswith(('.conto','.fm','.id','.tol','.u')): continue
        z=re.search(VIETATE,re.sub('fondamentale','',t) if dove.endswith('.esame') else t,re.I) # «P/E fondamentale» è il nome vero di quel multiplo
        if z: guai.append(f"palestra {k}.{n}: parola vietata in {dove}: «{z[0]}»"); print('GUAIO',guai[-1],'…'+t[max(0,z.start()-40):z.end()+40]+'…')
if GULP: print('Gulpease dei capitoli spiegati:',' '.join(f"{l['cap']}.{l['i']}={g:.0f}" for g,l in GULP))
print(f"{len(visti)} lezioni scritte, risposte giuste per posto {dict(sorted(conta.items()))}, guai {len(guai)}, avvisi {len(avvisi)}"); sys.exit(bool(guai))
