# negli esercizi con il cursore: i numeri che cambiano si vedono, o il comando li copre? uso: copre.py WxH
import sys,json,glob; sys.path.insert(0,'/home/claude/cc/officina')
import schermi; from foto import server; from playwright.sync_api import sync_playwright
W,H=(int(x) for x in sys.argv[1].split('x')); schermi.PORTA=8941+W%50; server(schermi.PORTA)
L=[]
for f in sorted(glob.glob('/home/claude/cc/sito/testi/*.json')):
    for l in json.load(open(f)):
        if 'cap' not in l: continue
        m=[p for p in l['passi'] if p['k']=='mani'][0]
        if m.get('leva') or m.get('lancia'): L.append(f"{l['corso'].lower()}-{l['cap']}-{l['i']}")
with sync_playwright() as p:
    b=p.chromium.launch(); male=0
    for l in L:
        c=b.new_context(viewport={'width':W,'height':H},reduced_motion='reduce'); g=c.new_page()
        class R(list):
            def append(s,x):
                if g.evaluate("!!document.querySelector('.lz-c.prova')"): raise StopIteration
        try: schermi.gioca(g,l,R(),False,limite=40)
        except StopIteration: pass
        g.wait_for_timeout(150)
        r=g.evaluate("""(()=>{const q=s=>document.querySelector('.lz-c.prova '+s)?.getBoundingClientRect(),v=q('.valori'),d=q('.comandi')??q('.leva')??q('.lanci'),f=q('.fig'),c=document.querySelector('.lz-c');return v&&d?{copre:Math.round(f.bottom-d.top),dock:Math.round(d.height),fig:Math.round(f.height),scorre:c.scrollHeight-c.clientHeight,titolo:Math.round(q('h1').height)}:null})()""")
        if r and r['copre']>2: male+=1; print(l,r)
        c.close()
    print(len(L),'esercizi, coperti',male); b.close()
