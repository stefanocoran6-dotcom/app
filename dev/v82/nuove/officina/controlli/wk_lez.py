# gioca tutte le lezioni con il motore di Safari. uso: wk_lez.py filtro larghezza [sbaglia]
import sys,os,json; os.environ['CARTELLA']='/home/claude/cc/sito'; os.environ['PORTA']=os.environ.get('PORTA','8861'); sys.path.insert(0,"/home/claude/cc/officina/controlli"); from wk import *
F=sys.argv[1]; W=int(sys.argv[2]); SB=len(sys.argv)>3
s=open('/home/claude/cc/officina/schermi.py',encoding='utf-8').read()
i=s.index('s=g.evaluate(r"""')+len('s=g.evaluate(r"""'); PASSO=s[i:s.index('""",sbaglia)',i)]
i=s.index('g.evaluate("async l=>')+len('g.evaluate("'); PREP=s[i:s.index('",les)',i)]
L=[f"{l['corso'].lower()}-{l['cap']}-{l['i']}" for k in('Ba1','Ba2','Nu1','Nu2') for l in json.load(open(f'/home/claude/cc/sito/testi/{k}.json'))]; L=[l for l in L if F in l]
t=Telefono(W,int(os.environ.get('ALTO','790'))); t.vai(U+'index.html'); t.aspetta(1500); bene=0; foto=os.environ.get('FOTO','').split(',')
for l in L:
    t.js("(localStorage.clear(),window.__err=[],window.onerror=(m)=>{window.__err.push(String(m).slice(0,160))},console.error=(...a)=>{window.__err.push(a.join(' ').slice(0,160))},location.hash='#corsi',1)"); t.aspetta(120)
    t.js(f"(location.hash='#prova-{l}',1)"); 
    for _ in range(40):
        t.aspetta(100)
        if t.js("!!document.querySelector('.lz .lz-f .cta')") is True: break
    t.js(f"(({PREP})('{l}'),window.__k=window.__j=window.__n=window.__r=0,1)"); t.aspetta(120); visto=[]
    for k in range(300):
        w=t.js(f"({PASSO})({'true' if SB else 'false'})"); visto.append(w)
        if w in('fine','uscito') or str(w).startswith(('fermo','ERR')): break
        t.aspetta(330 if str(w).startswith('lz-c') else 45)
        if l in foto and k<40: t.foto(f'/tmp/wkl_{k}.png')
    e=t.js("window.__err")
    if visto[-1]=='fine' and not e: bene+=1
    else: print(l,visto[-1],len(visto),sorted(set(e or []))[:4],flush=True)
print(bene,'su',len(L),'a posto nel motore di Safari, larghezza',W,'sbagliando' if SB else '',flush=True)
