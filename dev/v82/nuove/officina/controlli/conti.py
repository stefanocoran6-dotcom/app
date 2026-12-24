# controlla che ogni conto scritto nelle spiegazioni torni davvero
import json,re,math,os,sys
sys.path.insert(0,os.path.join(os.path.dirname(os.path.realpath(__file__)),'..')); from provastampi import riga  # i conti scritti in LaTeX
def pul(t): return t.replace('\xa0',' ').replace('\u202f',' ').replace('−','-').replace('–','-')
def num(x): return float(x.replace('.','').replace(',','.'))
n=0; bad=0; salt=[]
for k in ('Ba1','Ba2','Nu1','Nu2'):
    for l in json.load(open(f'/home/claude/cc/sito/testi/{k}.json')):
        if 'cap' not in l: continue
        d=next((p for p in l['passi'] if p['k']=='disegno'),{'passi':[]}); T=[(x[0],x[2]) for x in d['passi'] if len(x)>2 and x[2]]
        # anche i conti dentro i testi
        def dentro(o):
            if isinstance(o,str): return [('testo',m) for m in re.findall(r'(?:[\d√(−-][\d.,]*%?(?: ?€)?[ )]*(?: ?[×÷+−] ?\(?√?[\d.,]+%?(?: ?€)?\)?)+ ?= ?(?:circa )?−?[\d.,]+%?)',o.replace('\xa0',' '))]
            if isinstance(o,list): return [y for x in o for y in dentro(x)]
            if isinstance(o,dict): return [y for a,x in o.items() if a not in('fig','calc','leva','simula','lancia','righe','fondo') for y in dentro(x)]
            return []
        T+=dentro([d,[p for p in l['passi'] if p['k']=='domanda'],l.get('tosta'),l.get('piana')])
        for t,c in T:
            if '\\(' in c:
                try: n+=sum(riga(c)); continue
                except AssertionError as x: bad+=1; print('NO',l['corso'],l['cap'],l['i'],t,'|',c,x.args[0][1:]); continue
            s=pul(c); 
            if s.count('=')!=1: salt.append((l['corso'],l['cap'],l['i'],c)); continue
            a,b=s.split('='); a=re.sub(r'\b(mesi|anni|quote|persone|caffè|volte|€|milioni|milione|miliardi|punti|l’anno|al mese|persi|in più|punto)\b|€|l.anno|al mese','',a); 
            mb=re.search(r'-?[\d.]+(?:,\d+)?',b)
            if not mb or re.search(r'[a-zA-Zàèéìòù]',a): salt.append((l['corso'],l['cap'],l['i'],c)); continue
            v=num(mb.group().rstrip('.')); pct='%' in b
            e=re.sub(r'(\d[\d.]*(?:,\d+)?)',lambda m:str(num(m.group(1).rstrip('.'))),a); e=re.sub(r'([\d.]+) ?%',r'(\1/100)',e).replace('×','*').replace('÷','/').replace('²','**2'); e=re.sub(r'√ ?\(',r'math.sqrt(',e); e=re.sub(r'√ ?([\d.]+)',r'math.sqrt(\1)',e)
            try: r=eval(e)
            except Exception as x: salt.append((l['corso'],l['cap'],l['i'],c)); continue
            n+=1; cand=[r,r*100,r-1,(r-1)*100] if pct else [r]
            if not any(abs(q-v)<=max(.006*abs(v),.051 if abs(v)<20 else .6) for q in cand): bad+=1; print('NO',l['corso'],l['cap'],l['i'],t,'|',c,'→',round(r,4))
print(n,'conti controllati,',bad,'da guardare,',len(salt),'non leggibili')
for x in salt[:70]: print('  ',x)
