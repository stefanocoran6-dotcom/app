"""Un capitolo intero come testo, per le tre riletture: quello che legge chi studia, nell'ordine in cui lo legge. uso: testo.py Nu1 2 [file]
Con la palestra, il caso lungo e l'appello, se ci sono: ogni esercizio con i numeri della prima volta e poi con altri due."""
import json,os,re,subprocess,sys
QUI=os.path.dirname(os.path.realpath(__file__)); SITO=os.environ.get('CENTCRAFT_SITO') or os.path.normpath(os.path.join(QUI,'..','..','sito')); K,C=sys.argv[1],int(sys.argv[2]); out=[]
from orfani import piano
def piatto(t):
    "le righe di conto come le vede chi legge: che cos'è: il conto = il risultato"
    R=[]
    for r in str(t).split('\n'):
        if not re.match(r'#[^# ]',r): R.append(r); continue
        a,c,v=(r[1:].split('|')+['',''])[:3] if '|' in r else (r[1:],'',''); R.append('     · '+(a.lstrip('+')+(': ' if a and (c or v) else ''))+(piano(c).replace('-',' − ').replace('+',' + ')+' = ' if c else '')+v)
    return '\n'.join(R)
P=lambda *a:out.append(' '.join(piatto(x) for x in a if x not in(None,'')).replace('\u00a0',' '))
capo=lambda x:('\n' if str(x).startswith('#') else ' ')+str(x)
def svolta(passi):
    for i,(t,x) in enumerate(passi or [],1): P(f'   {i}) {t}.'+capo(x))
def domanda(t,q):
    if not q: return
    P(f'\n**{t}.**',q.get('x') or '',q['q'])
    for i,o in enumerate(q['opz']): P(f"- {'ABC'[i]}) {o[0]}",'✓' if o[1] else f'✗ → {o[2]}')
    if q.get('indizio'): P('Indizio:',q['indizio'])
    P('Quando è giusta:'+capo(q['giusto']))
    if q.get('passi'): P('I passaggi, dopo la risposta:'); svolta(q['passi'])
def gioco(m):
    z={a:b for a,b in m.items() if a not in('k','att','fatto','x','ob','obc','meta','fig','passi')}
    for a,b in z.items():
        if a=='leva': P('Leva:',json.dumps({x:y for x,y in b.items() if x!='fig'},ensure_ascii=False))
        elif a=='conto':
            for s in b: P('-',s['q'],f"[numero: {s['num']} {s.get('u') or ''}]" if 'num' in s else ' / '.join(o[0]+(' ✓' if o[1] else f' (✗ {o[2]})') for o in s['opz']),'| se giusto:',s.get('ok'),'| se no:' if s.get('no') else '',s.get('no'))
        elif a=='stime':
            for s in b: P('-',s['q'],'→',s['giusto'],s['unita'],'|',s['dopo'])
        elif a=='coppie':
            for s in b: P('-',s[0],'↔',s[1],'|',s[2] if len(s)>2 else '')
        elif a=='scene':
            for s in b: P('-',s[0],'→',z['secchi'][s[1]],'|',s[2])
        elif a=='simula':
            for s in b['turni']: P('-',s['t']+':',s['x'],'|',' // '.join(o[0]+' → '+o[2] for o in s['opz']))
            P('Se non riesce:',b['no'])
        elif a=='disegna': P('Disegno:',dict(zip(b['x'],b['veri'])))
        elif a not in('secchi','titolo'): P(a+':',json.dumps(b,ensure_ascii=False)[:900])
def esercizio(E,intero=True):
    P(E['x'],'**'+E['q']+'**'); 
    if E.get('opz'): P('Risposte:',' / '.join(o[0]+(' ✓' if o[1] else '') for o in E['opz']))
    P(f"Risposta: {E['detto']} (tolleranza {E['tol']})")
    if not intero: return
    for i,p in enumerate(E['passi'],1): P(f"{i}. **{p[0]}.** {p[1]}"); [P('     ·',(p[3][j]+': ' if len(p)>3 and p[3] else '')+piano(f).replace('-',' − ').replace('=',' = ')) for j,f in enumerate(p[2])]
    P('La prova:',E['prova']); [P('     ·',E['provaL'][j]+':',piano(f).replace('-',' − ').replace('=',' = ')) for j,f in enumerate(E.get('provaF') or [])]; P('Trucco:',E['trucco']); P('Indizio:',E.get('ind')); P('Errori riconosciuti:')
    for o in E['errori']: P(f"  - se scrive {o['v']:.2f}: {o['x']}")
    for a,t in E.get('forma') or []: P(f'- {a}: ${t}$')
    P('Legenda:','; '.join(f'{a} = {b}' for a,b in E.get('legenda') or [])); P("All'università:",E.get('esame')); P('Quando è giusta:',E.get('poi'))
    if E.get('nota'): P('Nella vita vera:',E['nota'][0],'('+E['nota'][1]+')')
def numeri(parti,giri=(0,11,23)):
    "le domande legate di un compito, con i numeri: la prima volta e poi altri due"
    open('/tmp/_te2.mjs','w').write(f"import {{readFileSync}} from 'node:fs';import {{esercizio}} from '{SITO}/stampi.js';const D=JSON.parse(readFileSync(0,'utf8'));console.log(JSON.stringify(D.map(s=>{json.dumps(giri)}.map(n=>esercizio(s,n,D)))))")
    return json.loads(subprocess.run(['node','/tmp/_te2.mjs'],input=json.dumps(parti),capture_output=True,text=True,check=True).stdout)
def compito(parti):
    for j,V in enumerate(numeri(parti)): P(f"\n**Domanda {'abcdef'[j]}: {V[0]['t']}**"); esercizio(V[0])
    for z in(1,2):
        P('\nAltri numeri:'); [esercizio(V[z],False) for V in numeri(parti)]
def aperta(d):
    P(f"\n- **{d['q']}**"); P('Da dove partire:',d.get('traccia'))
    for a,n in d['punti']: P(f'  - per il {n}: {a}')
    P('  Risposta da 30:',d['risposta']); d.get('incalza') and P('  Se incalza:',d['incalza'][0],'→',d['incalza'][1])
L=[l for l in json.load(open(f'{SITO}/testi/{K}.json',encoding='utf-8')) if l['cap']==C]; 
if os.path.exists(f'{SITO}/corsi.json'):
    PR={(l['c'],l['i']):l for l in json.load(open(f'{SITO}/lezioni.json',encoding='utf-8')) if l['k']==K}; CAP=next(x for c in json.load(open(f'{SITO}/corsi.json',encoding='utf-8')) if c['k']==K for x in c['cap'] if x['n']==C)
else:
    G=json.load(open(os.path.join(QUI,'..','..','programma.json'),encoding='utf-8'))[K]; PR={(l['c'],l['i']):l for l in G['lez']}; CAP=G['cap'][str(C)]
P(f"# {CAP['q']}\n\nIngresso: {CAP.get('storia','(manca)')}\nAlla fine sai: {'; '.join(CAP.get('sai',['(manca)']))}")
for l in L:
    pr=PR[C,l['i']]; P(f"\n\n## Lezione {l['i']}. {pr['t']}\n\nRally all'inizio: «{pr['p']}»  ·  cartellini: {', '.join(o[1] for o in l['scena'] if len(o)>1)}",'· '+l['storia'] if l.get('storia') else '')
    for p in l['passi']:
        k=p['k']
        if k=='stima': P('\n### 1. Indovina\n',p.get('x'),'**'+p['q']+'**',' / '.join(p['opz']) if p.get('opz') else f"[da {p['min']} a {p['max']} {p['unita']}]"); P('Risposta:',p['opz'][p['giusto']] if p.get('opz') else f"{p['giusto']} {p['unita']}")
        elif k=='disegno':
            P('\n### 2. Capisci:',p['titolo']); P('(figura:',json.dumps(p['fig'],ensure_ascii=False)[:420]+')')
            for i,s in enumerate(p['passi'],1): P(f"{i}. **{s[0]}.**"+capo(s[1]),f"[{s[2]}]" if len(s)>2 and s[2] else '')
            P('Quindi:',p['quindi']); P("L'errore più comune:",p.get('errore')); P('Per ricordarlo:',p.get('trucco')); P('Un altro esempio:',p.get('facile'))
        elif k=='mani': P('\n### 3. Prova tu:',p['meta']); P(p.get('x'),'Obiettivo: '+p['ob'] if p.get('ob') else ''); gioco(p); P('Alla fine:',p['fatto']); svolta(p.get('passi'))
        elif k=='domanda': P('\n### 4. Rispondi'); domanda('Domanda',p)
        elif k=='formula':
            P(f"\n### 5. Ricorda: {p['nome']}\n",p['x'])
            for a,t in p.get('righe') or []: P(f'- {a}: ${t}$')
            for a,t in p.get('simboli') or []: P(f'  - {a} = {t}')
            P('Ritorno:',p.get('ritorno') or p.get('conto')); P("All'università:",'; '.join(f'{a} = {b}' for a,b in p.get('esame') or []))
            if p.get('libri'): P('Nei libri:',p['libri'][0],p['libri'][1])
            if p.get('regole'): P(f"In Italia, nel {p['regole']['anno']}:",' '.join(p['regole']['x']),'Fonti:','; '.join(a for a,_ in p['regole']['fonti']))
        elif k=='ipotesi':
            P('\n### Supponi:',p['titolo']); P(p.get('x'))
            for i,r in enumerate(p['righe'],1): P(f"- H{i} {r[0]}: {r[1]}",f'${r[3]}$' if len(r)>3 else '','| se non è vera:',r[2])
            for a,n,b in p['casi']: P(f'- gioco: «{a}» → salta H{n}: {b}')
        elif k=='dimostra':
            P('\n### Dimostra:',p['titolo']); P(p.get('x')); P(f"Tesi: ${p['tesi']['tex']}$",p['tesi']['dice']); P('Ipotesi usate:','; '.join(p.get('vale') or []))
            for i,r in enumerate(p['passaggi'],1):
                P(f"{i}. ",' ; '.join(f'${t}$' for t in ([r['tex']] if isinstance(r['tex'],str) else r['tex'])),f"[{r['regola']}]",r['x']); r.get('num') and P('   con i numeri:',' ; '.join(f'${t}$' for t in ([r['num']] if isinstance(r['num'],str) else r['num'])))
                if r.get('scegli'): P('   qui sceglie:',r.get('chiede') or 'Quale riga viene adesso?'); [P(f"   ✗ ${o['tex']}$ → {o['x']}") for o in r['scegli']]
            P('Verifica:'+capo(p['verifica'])) if p.get('verifica') else 0; P('Da portare all’esame:',p['ricorda'])
        elif k=='svolto':
            P('\n### Guarda, un compito svolto:',p['titolo'],f"({p.get('da')})"); P(p['testo']); [P(f'- {a}: {b}') for a,b in p['dati']]
            for j,d in enumerate(p['domande']): P(f"\n**{'abcdef'[j]}) {d['q']}**"); svolta(d['passi'])
            for a,b in p.get('punti') or []: P('Dove si perdono i punti:',a+'.',b)
        elif k=='tocca': P('\n### Svolgi:',p['titolo']); compito(p['parti']); P('Alla fine:',p.get('fine'))
        elif k=='limiti':
            P('\n### Critica, dove si rompe:',p['titolo']); P(p.get('x')); [P(f'- {a} → {b}') for a,b in p['righe']]
            for a,chi,che,segue,f in p.get('prove') or []: P(f'- {a}, {chi}: {che}',segue,f'[fonte: {f[0]}, {f[1]}]')
            P(p.get('nota'))
        elif k=='orale': P('\n### Esponi, l’orale'); [aperta(d) for d in p['domande']]
        elif k=='patto':
            P('\n### La trattativa\n',p['x']); P(p['chi']+':',p['apre']); P('Scelte:',p['firma'],'→',p['dopofirma'],'//',p['conta'],'→',p['dopoconta']); P(p.get('conto')); P('Consegna:',p['consegna'],'| prima offerta',p['offerta'],'| limiti nascosti',p['limiti'],'| pazienza',p['pazienza'])
            for a,b in p['dice'].items(): P(f'- {a}: «{b}»')
            P('Se accetta sotto il prezzo:',p['occhio']); P('Se finisce la pazienza:',p['andato']); P('Quindi:',p['quindi']); P('Errore:',p['errore']); P('Per ricordarlo:',p['trucco'])
    if l.get('domanda'): domanda('La domanda per i ripassi',l['domanda'])
    domanda('Una più corta, per chi si è perso',l.get('piana')); domanda('Quella difficile',l.get('tosta'))
    for p in l['fondo']:
        if p['k']=='perche':
            P('\n### A fondo, perché è vero:',p['titolo'],'(vale se:','; '.join(p['vale'])+')')
            for i,(t,x) in enumerate(p['passaggi'],1): P(f'{i}. ${t}$ — {x}')
            P('Controllo:',p['prova']); P('Caso limite:',p['limite']); P(p.get('anche'))
        elif p['k']=='quandono':
            P('\n### A fondo, quando non vale:',p['titolo']); P(p['x'])
            for a,b in p['righe']: P(f'- {a} → {b}')
            P(p['nota'])
        else:
            P('\n### A fondo, spiegalo a Rally')
            for a,q,g in p['d']: P(f'- {q} → deve dire:','; '.join(g))
            P('Ultimo conto:',p['es']['q'],f"${p['es']['tex']}$",'=',p['es']['ris'],p['es']['x'])
    P('\nAlla fine Rally dice:',l['adesso']); P('Nella vita vera:',l.get('vero'))
    if l.get('fonti'): P('Fonti:','; '.join(f'{a} ({b})' for a,b in l['fonti']))
f=f'{SITO}/palestra/{K}-{C}.json'
if os.path.exists(f):
    js="import {readFileSync} from 'node:fs';import {esercizio} from 'SITO/stampi.js';import {contesto,riempi} from 'SITO/conti.js';const D=JSON.parse(readFileSync(process.argv[2],'utf8')),C=D.caso,c=contesto(C.calc,C.base),r=t=>riempi(t,c);console.log(JSON.stringify({s:D.stampi.map(s=>[0,11,23].map(n=>esercizio(s,n))),c:{...C,foglio:{...C.foglio,righe:C.foglio.righe.map(([a,b])=>[a,r(b)]),piccolo:r(C.foglio.piccolo)},domande:C.domande.map(s=>esercizio(s,0)),fine:{...C.fine,righe:C.fine.righe.map(([a,b])=>[a,r(b)])}},l:D.leggi}))".replace('SITO',SITO)
    open('/tmp/_te.mjs','w').write(js); D=json.loads(subprocess.run(['node','/tmp/_te.mjs',f],capture_output=True,text=True,check=True).stdout)
    P('\n\n# La palestra: dodici esercizi con i numeri che cambiano')
    for V in D['s']:
        P(f"\n## {['','Facile','Medio','Da esame'][V[0]['liv']]}: {V[0]['t']} (dalla lezione {V[0]['da']})\n"); esercizio(V[0])
        for v in V[1:]: P('\nAltri numeri:'); esercizio(v,False)
    c=D['c']; P(f"\n\n# Il caso lungo: {c['t']}\n\n{c['x']}\n\nIL FOGLIO ({c['foglio']['finto']}): {c['foglio']['titolo']} {c['foglio']['numero']} {c['foglio']['sotto']}"); [P('-',a+':',b) for a,b in c['foglio']['righe']]; P(c['foglio']['piccolo']); P('Le parole del foglio:','; '.join(f'{a}: {b}' for a,b in c['parole']))
    for i,E in enumerate(c['domande'],1): P(f"\n## Domanda {i}: {E['t']}\n"); esercizio(E)
    P('\n## Com’è finita:',c['fine']['titolo']); [P('-',a+':',b) for a,b in c['fine']['righe']]; [P(f'**{t}.** {x}') for _,t,x in c['fine']['schede']]
    A=json.load(open(f,encoding='utf-8')).get('appello')
    if A:
        P(f"\n\n# L’appello: {A['titolo']} ({A['minuti']} minuti)\n\n{A['x']}")
        for i,e in enumerate(A['esercizi'],1): P(f"\n## Esercizio {i}: {e['titolo']} ({24//len(A['esercizi'])} punti)"); compito(e['parti'])
        P('\n## Teoria (3 punti l’una)'); [aperta(d) for d in A['teoria']]
    P('\n# Per continuare'); [P('-',t+'.',w,x,u) for t,w,x,u in D['l']]
t='\n'.join(x for x in out if x.strip() or x=='')
open(sys.argv[3],'w',encoding='utf-8').write(t) if len(sys.argv)>3 else print(t)
