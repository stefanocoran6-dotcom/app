"""costruisci.py: mette insieme testi/*.py, controlla ogni lezione e scrive sito/testi/<corso>.json. Uso: python3 costruisci.py [filtro]"""
import json,re,sys,glob,os,random,runpy,collections
Q=os.path.dirname(os.path.abspath(__file__)); SITO=os.path.join(Q,'..') if os.path.exists(os.path.join(Q,'..','index.html')) else os.path.join(Q,'..','sito'); sys.path.insert(0,Q)
import scrivi
prog=json.load(open(f'{SITO}/lezioni.json')); PR={(l['k'],l['c'],l['i']):l for l in prog}
OGG=set(re.findall(r'^  (\w+):\[',open(f'{SITO}/oggetti.js',encoding='utf-8').read(),re.M)); guai=[]; avvisi=[]
def guaio(l,t): guai.append(f"{l['corso']}.{l['cap']}.{l['i']}: {t}")
def avviso(l,t): avvisi.append(f"{l['corso']}.{l['cap']}.{l['i']}: {t}")
for f in sorted(glob.glob(f'{Q}/testi/*.py')):
    try: runpy.run_path(f)
    except Exception as e: guai.append(f"{os.path.basename(f)}: {type(e).__name__}: {e}")
LEZ=scrivi.LEZ
# le spiegazioni, un passo alla volta (spiega.py e la cartella chiare/)
import spiega; spiega.carica(); SPIEGATE={f"{l['corso']}-{l['cap']}-{l['i']}" for l in LEZ if spiega.applica(l,scrivi.T)}
# le consegne degli esercizi stanno tutte in un posto solo (consegne.py)
from consegne import C,RIGHE
for l in LEZ:
    s=f"{l['corso']}-{l['cap']}-{l['i']}"; m=next(p for p in l['passi'] if p['k']=='mani')
    for z,v in [(m,C.get(s))]+[(z,C.get((s,n))) for n,z in enumerate(m.get('parti',[]))]:
        if v:
            z['meta']=scrivi.T(v[0])
            if v[1]: z['x']=scrivi.T(v[1])
            if len(v)>2: z['ob']=scrivi.T(v[2])
            if len(v)>3: z['obc']=v[3]
    if s in RIGHE: m['secchi']=RIGHE[s][0]; m['scene']=[[scrivi.T(RIGHE[s][1][r[0]]),*r[1:]] for r in m['scene']]
# le risposte cambiano posto, sempre allo stesso modo
def sparge(l,q,n):
    o=q['opz']; assert len(o)==3
    if sum(1 for x in o if x[1])!=1: guaio(l,f"una domanda ha {sum(x[1] for x in o)} risposte giuste: {q['q'][:40]}")
    r=random.Random(f"{l['corso']}{l['cap']}{l['i']}{n}"); r.shuffle(o)
LIM=dict(stima=dict(x=260,q=130,dopo=230),disegno=dict(x=290,altro=270),mani=dict(x=260,meta=120,fatto=250),domanda=dict(q=290,indizio=130,giusto=260),formula=dict(x=280,ritorno=170))
VIETATE=r'\bCFA\b|\bFRM\b|\bCAIA\b|learning outcome|\bcandidat[oi] all|semplicemente|ovviamente|banalmente|in altre parole|ricorda che|è importante|scopri(amo)? insieme|in conclusione|non solo .{3,40} ma anche|—|\bfondamentale\b|\bcruciale\b|andiamo a vedere|vediamo insieme|Bravo!|Ottimo!'
def testi(x,p=''):
    if isinstance(x,str): yield p,x
    elif isinstance(x,list):
        for i,y in enumerate(x): yield from testi(y,f'{p}[{i}]')
    elif isinstance(x,dict):
        for k,y in x.items():
            if k not in('calc','ok','k','att','t','corso','serve','fonti','url','scena'): yield from testi(y,f'{p}.{k}')
def parole(t): return len(re.sub(r'\\\(.*?\\\)','x',t).split())
visti=set(); conta=collections.Counter()
for l in LEZ:
    k=(l['corso'],l['cap'],l['i'])
    if k not in PR: guaio(l,'non è nel programma'); continue
    if k in visti: guaio(l,'scritta due volte')
    visti.add(k); pr=PR[k]
    kk=[p['k'] for p in l['passi']]
    if kk[-1]!='formula' or 'mani' not in kk or 'domanda' not in kk or 'disegno' not in kk: guaio(l,f'passi: {kk}')
    if [p['k'] for p in l['fondo']]!=['perche','quandono','spiega']: guaio(l,'attico incompleto')
    m=next(p for p in l['passi'] if p['k']=='mani')
    if m['att']!=pr['a']: avviso(l,f"attività cambiata: {pr['a']} → {m['att']}"); pr['a']=m['att']
    # un numero già in punti (20) con il formato % diventerebbe 2.000%
    for z in [m]+m.get('parti',[]):
        for k in (z.get('leva') or {}).get('comandi',[z.get('leva') or {}]):
            if str(k.get('u','')).startswith('%') and k.get('max',0)>1.5: guaio(l,f"cursore «{k['nome']}»: {k['u']} con numeri fino a {k['max']}")
    n=0
    for q in [p for p in l['passi'] if p['k']=='domanda']+[l['piana'],l['tosta']]+([m['scelte']['difendi']] if m.get('scelte',{}).get('difendi') else [])+[z for z in m.get('parti',[]) if z.get('opz')]:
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
            for fr in re.split(r'(?<=[.?!:])\s',t):
                if parole(fr)>27: avviso(l,f"frase di {parole(fr)} parole in {dove}: «{fr[:60]}…»")
    if tutto>560: avviso(l,f'{tutto} parole prima dell’attico')
    if len(l.get('vero') or '')<20: avviso(l,'manca «portala fuori»')
    if len(l.get('adesso',''))>95: avviso(l,'«adesso» troppo lungo')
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
        g=lambda l:next(next((k for k in('leva','scene','fila','conto','indizi','tratta','simula','scelte','coppie','disegna','stime','lancia','parti') if k in p),'') for p in l['passi'] if p['k']=='mani')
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
from capitoli import STORIE
CO=json.load(open(f'{SITO}/corsi.json',encoding='utf-8'))
for c in CO:
    for x in c['cap']:
        if (c['k'],x['n']) in STORIE: a,b=STORIE[c['k'],x['n']]; x['storia']=scrivi.T(a); x['sai']=[scrivi.T(z) for z in b]
        if any(k[0]==c['k'] and k[1]==x['n'] for k in visti) and not x.get('storia'): print('manca il racconto di',c['k'],x['n'])
open(f'{SITO}/corsi.json','w',encoding='utf-8').write('[\n'+',\n'.join(json.dumps(c,ensure_ascii=False,separators=(',',':')) for c in CO)+'\n]\n')
if not guai: open(f'{SITO}/lezioni.json','w',encoding='utf-8').write('[\n'+',\n'.join(json.dumps(l,ensure_ascii=False,separators=(',',':')) for l in prog)+'\n]\n')
print(f"{len(visti)} lezioni scritte, risposte giuste per posto {dict(sorted(conta.items()))}, guai {len(guai)}, avvisi {len(avvisi)}"); sys.exit(bool(guai))
