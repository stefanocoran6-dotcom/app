"""La scheda di un capitolo: tutto quello che serve sapere prima di scriverlo.  python3 scheda.py Ob1 2"""
import glob,json,os,re,subprocess,sys
Q=os.path.dirname(os.path.realpath(__file__)); K,C=sys.argv[1],int(sys.argv[2]); leggi=lambda p:json.load(open(os.path.join(Q,p),encoding='utf-8'))
corsi={c['k']:c for c in leggi('banco/corsi.json')}; lez=leggi('banco/lezioni.json'); x=corsi[K]; n=len(x['cap']); cap=next(c for c in x['cap'] if c['n']==C)
print(f"# {K}, capitolo {C} di {n}: «{cap['q']}»\nMateria: {x['m']}. Corso: {x['t']}. Alla fine del corso: {x['fine']}\nIl filo del corso: {x['filo']}")
print('Prima di questo corso si fanno:',', '.join(f"{p[0]} {('capitoli '+', '.join(map(str,p[1:]))) if len(p)>1 else ''}".strip()+f" ({corsi[p[0]]['t']})" for p in x['pre']) or 'niente: si parte da zero')
print(f"In breve: {cap['f']}"); 
for d,m in((-1,'Il capitolo prima'),(1,'Il capitolo dopo')):
    v=next((c for c in x['cap'] if c['n']==C+d),None)
    if v: print(f"{m} ({v['n']}): «{v['q']}» {v['f']}  Lezioni: "+'; '.join(l['t'] for l in lez if l['k']==K and l['c']==C+d))
riga=re.search(r'\b'+K+r':T\(`(.*?)`',open(os.path.join(Q,'..','sito','mappa.js'),encoding='utf-8').read(),re.S); riga=riga[1].strip().split('\n')[C-1].split('|') if riga else []
if len(riga)<5:
    m=json.loads(subprocess.run(['node','--input-type=module','-e',f"import{{mondo}}from{json.dumps(os.path.realpath(os.path.join(Q,'..','sito','mondi.js')))};const w=mondo('{K}',{C});console.log(JSON.stringify([w.nome,w.edificio,w.insegna??'-',w.costume,w.id]))"],capture_output=True,text=True,check=True).stdout); riga=m
print(f"Il luogo: {riga[0].strip()} (forma {riga[1]}, insegna {riga[2]}, costume di Rally {riga[3]}, fondale {riga[4]}). La scena della lezione usa gli oggetti di ../sito/oggetti.js: "+', '.join(re.findall(r"^\s*'?([a-z]\w*)'?:",open(os.path.join(Q,'..','sito','oggetti.js'),encoding='utf-8').read(),re.M)))
print('\n## Le lezioni da scrivere')
for l in lez:
    if l['k']==K and l['c']==C: print(f"\n{K}-{C}-{l['i']}  «{l['t']}»\n  gioco: {l['a']}\n  l'idea sbagliata da smontare: {l['p']}\n  il numero che sorprende: {l['s']}\n  che cosa si fa con le mani: {l['b']}\n  a fondo: {l['u']}\n  nasce dalle lezioni di prima: {'; '.join(l['d']) or 'nuova'}")
# che cosa è già stato spiegato, per usare le stesse parole
def nomi(k):
    f=os.path.join(Q,'..','sito','testi',k+'.json')
    if not os.path.exists(f): return []
    return [f"{k}-{l['cap']}-{l['i']} {p['nome']}: {re.sub(r'[*]','',p['x']).split(chr(10))[0]}" for l in json.load(open(f,encoding='utf-8')) if (k,l['cap'])!=(K,C) for p in l['passi'] if p['k']=='formula']
gia=[r for k in dict.fromkeys([p[0] for p in x['pre']]+['Ba1','Ba2',K]) for r in nomi(k)]
if gia: print('\n## Parole già spiegate altrove (usa le stesse definizioni; nella tua lezione vanno comunque rispiegate in mezza frase)\n'+'\n'.join('- '+r for r in gia))
v=f'/tmp/claude-0/s/197548540600/scratchpad/vecchie/{K}-{C}.md'
if os.path.exists(v): print(f'\n## Le lezioni di prima, come materiale di partenza (da non copiare: erano troppo veloci)\n{v}')
