"""Costruisce sito/palazzi.json (che cosa c'è in ogni lezione già scritta), sito/strade.json (una frase per ogni capitolo) e programma.json. Legge programma e testi, non inventa niente.
uso: python3 prepara.py <cartella con lezioni.json, corsi.json e testi/>"""
import json,sys,os,re
S=sys.argv[1].rstrip('/')+'/'; QUI=os.path.dirname(os.path.abspath(__file__))+'/'
L=json.load(open(S+'lezioni.json',encoding='utf-8')); C={c['k']:c for c in json.load(open(S+'corsi.json',encoding='utf-8'))}
# «900 €» non si spezza a fine riga: vale per titoli e frasi, non per 'd', che sono i titoli delle lezioni di prima e servono a ritrovarle
unito=lambda o:re.sub(r'(?<=\d) (?=[€%])','\u00a0',o) if isinstance(o,str) else [unito(x) for x in o] if isinstance(o,list) else o
for r in [*L,*(x for c in C.values() for x in c['cap'])]:
    for q in('t','p','s','q','f','storia','sai'):
        if q in r: r[q]=unito(r[q])
# Entra nell'app un corso intero, in cui ogni lezione del programma ha il suo testo, oppure un capitolo solo, se è scritto in officina/capitoli.txt.
SOLI={(r.split()[0],int(r.split()[1])) for r in open(QUI+'officina/capitoli.txt',encoding='utf-8') if r.strip() and r[0]!='#'}
# i capitoli di livello università, e il capitolo da zero che li prepara (officina/livelli.txt)
UNI={(a.split()[0],int(a.split()[1])):[b.split()[0],int(b.split()[1])] for a,b in (r.split('<') for r in open(QUI+'officina/livelli.txt',encoding='utf-8') if r.strip() and r[0]!='#')}
def pronti(k):
    "i capitoli del corso che entrano nell'app: tutti, solo quelli di capitoli.txt, o nessuno"
    f=S+f'testi/{k}.json'
    if not os.path.exists(f): return []
    fatte={(l['cap'],l['i']) for l in json.load(open(f,encoding='utf-8'))}; pieni=[x['n'] for x in C[k]['cap'] if all((l['c'],l['i']) in fatte for l in L if l['k']==k and l['c']==x['n'])]
    if len(pieni)==len(C[k]['cap']): return pieni
    for n in sorted(n for q,n in SOLI if q==k):
        if n not in pieni: sys.exit(f'capitoli.txt: {k} {n} non è finito')
    return [n for n in pieni if (k,n) in SOLI]
PRONTI={k:pronti(k) for k in C}; BASI=[k for k in C if PRONTI[k]]
def nome(l):
    n=next((p for p in l['passi'] if p.get('k')=='formula'),None)
    if not n: return None
    r=[x for x in n.get('righe',[]) if x[1]]
    return {'n':n['nome'],'f':r[-1][1] if r else None}
out=[]
for k in BASI:
    f=S+f'testi/{k}.json'; T={(l['cap'],l['i']):l for l in json.load(open(f,encoding='utf-8'))} if os.path.exists(f) else {}
    c=C[k]; caps=[]
    for x in [x for x in c['cap'] if x['n'] in PRONTI[k]]:
        lez=[]
        for l in [l for l in L if l['k']==k and l['c']==x['n']]:
            t=T.get((l['c'],l['i'])); v={'i':l['i'],'t':l['t'],'p':l['p'],'da':l['d']}
            s=next((p for p in t['passi'] if p['k']=='stima'),None) if t else None
            if t: v['dom']=re.sub(r'\\\(.*?\\\)|\*\*','',((s.get('x') or '')+' '+s['q']).strip()) if s else t['invito']
            if t: v.update(scena=[s[:2] for s in t['scena'] if s[0]!='freccia'],adesso=t['adesso'],vero=t.get('vero'),sotto=nome(t))
            if t and t.get('minuti'): v['m']=t['minuti']
            lez.append(v)
        caps.append({'n':x['n'],'q':x['q'],'storia':x.get('storia'),'sai':x.get('sai'),'lez':lez})
        # la palestra, il caso lungo e le letture: ci sono solo nei capitoli finiti
        g=QUI+f"sito/palestra/{k}-{x['n']}.json"
        if os.path.exists(g):
            d=json.load(open(g,encoding='utf-8')); caps[-1]['extra']={'stampi':len(d['stampi']),'caso':d['caso']['t'],'domande':len(d['caso']['domande']),'leggi':d['leggi'],**({'appello':d['appello']['titolo']} if 'appello' in d else {})}
    out.append({'k':k,'t':c['t'],'cap':caps})
# il programma: titoli, idea di partenza e lezioni di origine, solo per i corsi già scritti
P={}
for c in out:
    if not all('scena' in l for x in c['cap'] for l in x['lez']): continue
    M={(x['n'],l['i']):l['m'] for x in c['cap'] for l in x['lez']}  # i minuti veri: li scrive la strada
    P[c['k']]={'area':C[c['k']]['area'],'cap':{str(x['n']):{**{k:x[k] for k in('q','storia','sai')},**({'uni':UNI[c['k'],x['n']]} if (c['k'],x['n']) in UNI else {})} for x in c['cap']},
        'lez':[{'id':l['id'],'c':l['c'],'i':l['i'],'t':l['t'],'p':l['p'],'s':l['s'],'da':l['d'],'m':M[l['c'],l['i']]} for l in L if l['k']==c['k'] and l['c'] in PRONTI[c['k']]]}
json.dump(P,open(QUI+'programma.json','w',encoding='utf-8'),ensure_ascii=False,indent=1)
for c in out:
    for x in c['cap']:
        for l in x['lez']: l.pop('da')
json.dump(out,open(QUI+'sito/palazzi.json','w',encoding='utf-8'),ensure_ascii=False,separators=(',',':'))
# le strade: la frase con cui Rally racconta un posto e che cosa sai alla fine, per tutti i corsi
strade={k:{'area':c['area'],'fine':c.get('fine'),'cap':{str(x['n']):{y:x[y] for y in('f','storia','sai') if x.get(y)} for x in c['cap']}} for k,c in C.items()}
json.dump(strade,open(QUI+'sito/strade.json','w',encoding='utf-8'),ensure_ascii=False,separators=(',',':'))
print(len(json.dumps(out,ensure_ascii=False)),'caratteri',[(c['k'],sum(len(x['lez']) for x in c['cap']),sum('scena' in l for x in c['cap'] for l in x['lez'])) for c in out])
