# la spiegazione passo per passo. uso: spv.py lezioni WxH [uscita]
import sys,io; sys.path.insert(0,'/home/claude/cc/officina')
import schermi; from foto import server; from playwright.sync_api import sync_playwright; from PIL import Image
import os
PT=int(os.environ.get("PT","8913"))
L=sys.argv[1].split(','); W,H=(int(x) for x in sys.argv[2].split('x')); U=sys.argv[3] if len(sys.argv)>3 else '/tmp/spv.jpg'; schermi.PORTA=PT; server(PT); G=[]
with sync_playwright() as p:
    b=p.chromium.launch()
    for l in L:
        c=b.new_context(viewport={'width':W,'height':H},reduced_motion='reduce',device_scale_factor=1.5); g=c.new_page(); g.on('pageerror',lambda e:print('ERR',l,e)); F=[]
        foto=lambda:F.append(Image.open(io.BytesIO(g.screenshot(type='jpeg',quality=88))).convert('RGB'))
        class R(list):
            def append(s,x):
                if g.evaluate("!!document.querySelector('.lz-c.guarda')"): raise StopIteration
        try: schermi.gioca(g,l,R(),False,limite=12)
        except StopIteration: pass
        g.wait_for_timeout(250)
        for i in range(10):
            foto(); t=g.evaluate("document.querySelector('.lz-f .cta').textContent")
            if not t.startswith(('Avanti','Vediamo perché','La regola','L’errore','Per ricordarlo')): break
            g.locator('.lz-f .cta').click(); g.wait_for_timeout(260)
        if g.locator('.quieti button').count():
            g.locator('.quieti button').first.click(); g.wait_for_timeout(260); foto()
        q=g.evaluate("(()=>{const c=document.querySelector('.lz-c');return [c.scrollHeight,c.clientHeight]})()"); print(l,len(F),q); G.append(F); c.close()
    b.close()
h=int(600*H/634) if len(G)<3 else 470; n=max(len(F) for F in G); w=int(W*h/H)+8; o=Image.new('RGB',(n*w,len(G)*(h+8)),'#777')
for j,F in enumerate(G):
    for i,x in enumerate(F): o.paste(x.resize((w-8,h),Image.LANCZOS),(i*w,j*(h+8)))
for i,x in enumerate(G[0]): x.save(f'/tmp/passo{i}.png')
o.save(U,quality=87); print(o.size)
