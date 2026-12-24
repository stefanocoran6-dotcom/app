"""Fotografa una spiegazione per intero: tutti i passi, poi le tre domande con la risposta sbagliata e con i passaggi della soluzione.
uso: vedi_spiega.py nu1-2-1 [larghezza] [altezza] [uscita.jpg]   (la prima foto è lo schermo com'è, le altre sono pagine intere)"""
import io,os,sys
QUI=os.path.dirname(os.path.realpath(__file__)); sys.path.insert(0,os.path.join(QUI,'..')); from foto import server
from playwright.sync_api import sync_playwright; from PIL import Image
les=sys.argv[1]; W=int(sys.argv[2]) if len(sys.argv)>2 else 390; H=int(sys.argv[3]) if len(sys.argv)>3 else 664; USCITA=sys.argv[4] if len(sys.argv)>4 else '/tmp/spiega.jpg'
P=8700+W%89; BANCO='/home/claude/cc/sito'
def apri(p,h):
    b=p.chromium.launch(); c=b.new_context(viewport={'width':W,'height':h},device_scale_factor=1.5,has_touch=True,reduced_motion='reduce',locale='it-IT'); g=c.new_page()
    g.on('pageerror',lambda e:print('ERRORE',str(e)[:300])); g.on('console',lambda m:print('CONSOLE',m.text[:200]) if m.type=='error' and 'ERR_FAILED' not in m.text else None)
    g.goto(f'http://127.0.0.1:{P}/index.html'); g.evaluate('localStorage.clear()'); g.goto(f'http://127.0.0.1:{P}/index.html#corsi'); g.wait_for_timeout(120); g.goto(f'http://127.0.0.1:{P}/index.html#prova-{les}'); g.wait_for_selector('.lz .lz-c',timeout=9000); g.wait_for_timeout(350)
    if g.locator('.lz-f .cta').inner_text()=='Entra': g.locator('.lz-f .cta').click(); g.wait_for_timeout(200)
    return b,g
foto=lambda g:Image.open(io.BytesIO(g.screenshot())).convert('RGB')
def intera(g):
    alto=g.evaluate("()=>{const c=document.querySelector('.lz-c');return c.scrollHeight+document.querySelector('.lz-f').offsetHeight}"); g.set_viewport_size({'width':W,'height':min(int(alto)+4,9000)}); g.wait_for_timeout(200); f=foto(g); g.set_viewport_size({'width':W,'height':H}); g.wait_for_timeout(100); return f
cta=lambda g:(g.locator('.lz-f .cta').click(),g.wait_for_timeout(160))
def alla_spiegazione(g):
    r=g.locator('.lz-c .stima input')
    if r.count(): g.evaluate("()=>{const r=document.querySelector('.lz-c .stima input');r.value=(+r.min+ +r.max)/2;r.dispatchEvent(new Event('input',{bubbles:true}))}")
    else: g.locator('.lz-c .opz').first.click()
    cta(g); g.wait_for_timeout(250)
def domanda(p,quale,F):
    "quale: tosta, piana, domanda. Prima sbaglia, poi chiede i passaggi"
    b,g=apri(p,H); k,c,i=les.split('-')
    g.evaluate("async([k,c,i,q])=>{const K=k[0].toUpperCase()+k.slice(1),D=await(await fetch('testi/'+K+'.json')).json(),l=D.find(x=>x.cap==c&&x.i==i);window.__q=q==='domanda'?l.passi.find(x=>x.k==='domanda'):l[q];return !!window.__q}",[k,c,i,quale])
    if not g.evaluate("()=>!!window.__q"): b.close(); return
    if quale=='tosta': g.locator('.quieti button',has_text='Lo so già').click(); g.wait_for_timeout(250)
    else:
        # si gioca fino alla domanda giusta
        import schermi; schermi.PORTA=P; n=0
        while n<120:
            n+=1; t=g.evaluate("()=>document.querySelector('.lz-c h1.dom')?.textContent??''"); q=g.evaluate("()=>window.__q.q")
            if t and g.evaluate("()=>{const a=document.querySelectorAll('.lz-c .opz').length,s=document.querySelector('.lz-c h1.dom').textContent.replace(/\\W/g,'').slice(0,30);return a>0&&window.__q.q.replace(/\\W/g,'').slice(0,30)===s}"): break
            b.close(); return   # la domanda vera e quella corta si vedono dalla pagina «leggi»
    ok=g.evaluate("()=>window.__q.opz.findIndex(o=>o[1])"); no=[j for j in range(3) if j!=ok]
    g.locator('.lz-c .opz').nth(no[0]).click(); cta(g); F.append(foto(g))
    s=g.locator('.lz-f .quieti button',has_text='Fammi vedere')
    if s.count(): s.click(); g.wait_for_timeout(250); F.append(foto(g)); F.append(intera(g))
    b.close()
if __name__=='__main__':
    server(P,BANCO); F=[]
    with sync_playwright() as p:
        b,g=apri(p,H); alla_spiegazione(g); F.append(foto(g)); n=0
        while n<14 and g.locator('.lz-f .cta').inner_text()!='Ho capito': n+=1; cta(g); n in(2,4) and F.append(foto(g))
        s=g.locator('.lz-f .quieti button',has_text='Un altro esempio')
        if s.count(): s.click(); g.wait_for_timeout(150)
        F.append(intera(g)); b.close(); domanda(p,'tosta',F)
    h=max(f.height for f in F); o=Image.new('RGB',(sum(f.width+16 for f in F),h),'#8a93a5'); x=0
    for f in F: o.paste(f,(x,0)); x+=f.width+16
    o.save(USCITA,quality=86); print(USCITA,o.size,len(F))
