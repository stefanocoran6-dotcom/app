# formule.py: cerca le formule che vanno a capo o escono dal riquadro sul telefono. uso: formule.py [filtro] [larghezza]
import os,sys,json,glob
QUI=os.path.dirname(os.path.abspath(__file__)); SITO=os.path.normpath(os.path.join(QUI,'..')) if os.path.exists(os.path.join(QUI,'..','index.html')) else os.path.normpath(os.path.join(QUI,'..','sito')); sys.path.insert(0,QUI)
from foto import server; from playwright.sync_api import sync_playwright
filtro=sys.argv[1] if len(sys.argv)>1 else ''; W=int(sys.argv[2]) if len(sys.argv)>2 else 390; P=8901; sv=server(P); n=0
L=[f"{l['corso'].lower()}-{l['cap']}-{l['i']}" for f in sorted(glob.glob(SITO+'/testi/*.json')) for l in json.load(open(f))]
with sync_playwright() as p:
    b=p.chromium.launch(); g=b.new_page(viewport={'width':W,'height':844}); g.goto(f'http://127.0.0.1:{P}/index.html#corsi')
    for l in L:
        if filtro not in l: continue
        g.goto(f'http://127.0.0.1:{P}/index.html#leggi-{l}'); g.wait_for_timeout(350)
        for x in g.evaluate("""()=>[...document.querySelectorAll('.lungo .katex-html')].map(k=>{const B=[...k.querySelectorAll(':scope>.base')].map(b=>b.getBoundingClientRect()),c=k.closest('dd,li,div').getBoundingClientRect(),z=k.closest('.forme')?'nome':k.closest('.lettere')?'legenda':'altrove';
          let righe=1;B.forEach((r,i)=>{if(i&&r.left<B[i-1].right-5)righe++});const fuori=B.length?Math.max(...B.map(r=>r.right))-c.right:0;return[z,righe,Math.round(fuori),k.closest('.katex').querySelector('annotation')?.textContent??k.textContent]}).filter(x=>x[1]>1&&x[0]==='nome'||x[2]>4)"""):
            n+=1; print(l,x[0],'righe',x[1],'fuori',x[2],x[3][:110])
    print(n,'da guardare, larghezza',W); b.close()
