"""I passi delle spiegazioni stanno interi in una schermata? Misura ogni passo e dice quali sono più alti dello spazio che c'è.
uso: alti.py nu1-2- [larghezza] [altezza]"""
import os,sys,json
QUI=os.path.dirname(os.path.realpath(__file__)); sys.path.insert(0,QUI); sys.argv=[sys.argv[0]]+(sys.argv[1:] or ['nu1-2-']); FILTRO=sys.argv[1]; W=int(sys.argv[2]) if len(sys.argv)>2 else 390; H=int(sys.argv[3]) if len(sys.argv)>3 else 664
sys.argv=[sys.argv[0],'x',str(W),str(H)]
import vedi_spiega as v
from playwright.sync_api import sync_playwright
v.server(v.P,v.BANCO); male=0; n=0
with sync_playwright() as p:
    L=[]
    for f in sorted(os.listdir(v.BANCO+'/testi')):
        for l in json.load(open(f'{v.BANCO}/testi/{f}',encoding='utf-8')):
            k=f"{l['corso'].lower()}-{l['cap']}-{l['i']}"
            if k.startswith(FILTRO) and any(q['k']=='disegno' and q.get('passi') for q in l['passi']): L.append(k)
    for les in L:
        v.les=les; b,g=v.apri(p,H); v.alla_spiegazione(g)
        fermo=g.evaluate("()=>!!document.querySelector('.posto-fig.tieni')"); g.locator('.lz-f .quieti button',has_text='Mostra tutto').click(); g.wait_for_timeout(150)
        R=g.evaluate("()=>{const c=document.querySelector('.lz-c'),b=document.querySelector('.lz-b');return{spazio:c.clientHeight-b.offsetHeight-14,alti:[...c.querySelectorAll('.passetti>li')].map(e=>e.offsetHeight),fig:document.querySelector('.posto-fig').offsetHeight}}")
        troppo=[(i+1,a) for i,a in enumerate(R['alti']) if a>R['spazio']]; n+=len(R['alti']); male+=len(troppo)
        print(les,'spazio',R['spazio'],'disegno',R['fig'],'fermo' if fermo else 'scorre','| passi',R['alti'],'TROPPO ALTI '+str(troppo) if troppo else ''); b.close()
print(f'{n} passi a {W}×{H}, {male} non stanno in una schermata')
