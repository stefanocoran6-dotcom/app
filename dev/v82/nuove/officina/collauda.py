# collauda.py: gioca tutte le lezioni scritte (o quelle che contengono il filtro) senza foto e segnala errori. uso: collauda.py [filtro] [larghezza] [sbaglia]
import os,sys
QUI=os.path.dirname(os.path.abspath(__file__)); SITO=os.path.normpath(os.path.join(QUI,'..')) if os.path.exists(os.path.join(QUI,'..','index.html')) else os.path.normpath(os.path.join(QUI,'..','sito')); sys.path.insert(0,QUI)
import sys,json,glob
import schermi; from foto import server; from playwright.sync_api import sync_playwright
filtro=sys.argv[1] if len(sys.argv)>1 else ''; W=int(sys.argv[2]) if len(sys.argv)>2 else 390; sb=len(sys.argv)>3 and sys.argv[3]=='sbaglia'
schermi.PORTA=8790+W%97; sv=server(schermi.PORTA); L=[]
for f in sorted(glob.glob(SITO+'/testi/*.json')):
    for l in json.load(open(f)): L.append(f"{l['corso'].lower()}-{l['cap']}-{l['i']}")
L=[l for l in L if filtro in l]
with sync_playwright() as p:
    b=p.chromium.launch(); bene=0
    for l in L:
        c=b.new_context(viewport={'width':W,'height':844 if W<700 else 900},reduced_motion='reduce'); g=c.new_page(); err=[]
        g.on('pageerror',lambda e:err.append(str(e)[:200])); g.on('console',lambda m:err.append(m.text[:200]) if m.type=='error' else None)
        try: v=schermi.gioca(g,l,None,sb,limite=260)
        except Exception as e: v=['ECCEZIONE '+str(e)[:160]]
        if v[-1]=='fine' and not err: bene+=1
        else: print(l,v[-1],len(v),sorted(set(err))[:4])
        c.close()
    print(f'{bene} su {len(L)} a posto, larghezza {W}',sb and 'sbagliando' or ''); b.close()
