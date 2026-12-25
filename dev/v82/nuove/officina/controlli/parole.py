"""Le parole tecniche di un corso (o di un capitolo) contro mappe/parole-mercati.md: una parola, una definizione, un nome inglese.
  python3 parole.py Fo1 [3] [-v]      legge i file finiti di <sito>/testi (CENTCRAFT_SITO); -v fa vedere anche quelle che tornano
Non decide: mette vicine le due frasi. Se dicono la stessa cosa va bene; se dicono due cose diverse vale il vocabolario."""
import json,os,re,sys,unicodedata
Q=os.path.dirname(os.path.realpath(__file__)); K=sys.argv[1]; N=[int(a) for a in sys.argv[2:] if a.isdigit()]; V='-v' in sys.argv
SITO=os.environ.get('CENTCRAFT_SITO',os.path.join(Q,'..','..','sito'))
piano=lambda s:unicodedata.normalize('NFKD',s.lower().replace('’',"'")).encode('ascii','ignore').decode()
pulita=lambda s:re.sub(r'\s+',' ',re.sub(r'\([^)]*\)','',s)).strip(' .:,;*')
VUOTE=set("il lo la i gli le un uno una di del dello della dei degli delle a al allo alla ai agli alle da dal dallo dalla dai dagli dalle in nel nello nella nei negli nelle con su sul sullo sulla sui sugli sulle per tra fra e ed o che chi cui si ti mi ci ne non piu come quando dove quanto quanta quanti quante quello quella quelli quelle questo questa sono sei ha hai hanno dice cioe se ogni puo puoi suo sua suoi loro tuo tua tuoi anche ma poi viene fa c'e l un' d all dell nell".split())
def parole(s): return {re.sub(r'(i|e|a|o)$','',w) for w in re.findall(r'[a-z0-9]+',piano(s).replace("'"," ")) if w not in VUOTE and len(w)>2}
def simile(a,b):
    A,B=parole(a),parole(b); return len(A&B)/max(1,min(len(A),len(B)))
VOC={}
for r in open(os.path.join(Q,'..','mappe','parole-mercati.md'),encoding='utf-8'):
    if not r.startswith('| ') or r.startswith('| Parola') or r.startswith('|---'): continue
    c=[x.strip() for x in r.strip().strip('|').split('|')]
    if len(c)<4: continue
    for n in re.split(r',| o ',pulita(c[0])):
        if n.strip(): VOC.setdefault(piano(n.strip()),(pulita(c[0]),c[1],c[2]))
def voce(n):
    p=piano(pulita(n)); return VOC.get(p) or VOC.get(re.sub(r"^(il|lo|la|i|gli|le|l'|un|uno|una)\s*",'',p))
def ingl(s): return {piano(x).strip() for x in re.split(r',|;|/',re.sub(r'[()]',',',s)) if x.strip() and x.strip()!='—'}
L=json.load(open(f'{SITO}/testi/{K}.json',encoding='utf-8')); viste=male=0
def testi(x):
    if isinstance(x,str): yield x
    elif isinstance(x,dict):
        for k,v in x.items():
            if k not in('fonti','fig','da','esame'): yield from testi(v)
    elif isinstance(x,list):
        for v in x: yield from testi(v)
for l in L:
    if N and l['cap'] not in N: continue
    id=f"{K} {l['cap']}-{l['i']}"; f=next((p for p in l['passi'] if p['k']=='formula'),None)
    for it,en in (f or {}).get('esame') or []:
        n,_,d=it.partition(':'); v=voce(n)
        if not v: continue
        viste+=1; g=[]
        if ingl(v[1]) and ingl(en) and not ingl(v[1])&ingl(en) and not any(a in b or b in a for a in ingl(v[1]) for b in ingl(en)): g.append(f"inglese «{en}», nel vocabolario «{v[1]}»")
        if d.strip() and simile(d,v[2])<.5: g.append(f"definizione «{d.strip()}»\n        vocabolario «{v[2]}»")
        if g: male+=1; print(f"{id} · {pulita(n)}: "+'\n        '.join(g))
        elif V: print(f"{id} · {pulita(n)}: torna")
    gia=set()
    for t in testi({'passi':[p for p in l['passi'] if p['k'] in('disegno','formula')]}):
        for m in re.finditer(r'\*\*([^*]{3,60})\*\*',t):
            v=voce(m[1])
            if not v or v[0] in gia: continue
            gia.add(v[0]); viste+=1
            i=t.rfind('. ',0,m.start())+1; j=t.find('. ',m.end()); j=t.find('. ',j+2) if 0<=j<m.end()+140 else j; frase=t[max(0,i):j+1 if j>0 else None].strip()
            if simile(frase,v[2])<.4: male+=1; print(f"{id} · {v[0]} (in grassetto): «{frase[:260]}»\n        vocabolario «{v[2]}»")
            elif V: print(f"{id} · {v[0]} (in grassetto): torna")
print(f"{K}{' '+str(N) if N else ''}: {viste} parole del vocabolario usate, {male} da guardare")
