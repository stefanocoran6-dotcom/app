# esercizi con i comandi in basso: appena arrivi, dopo il primo tocco, a obiettivo preso. uso: dock.py lezioni WxH
import sys,io; sys.path.insert(0,'/home/claude/cc/officina')
import schermi; from foto import server; from playwright.sync_api import sync_playwright; from PIL import Image
L=sys.argv[1].split(','); W,H=(int(x) for x in sys.argv[2].split('x')); schermi.PORTA=8951+W%40; server(schermi.PORTA); G=[]
with sync_playwright() as p:
    b=p.chromium.launch()
    for l in L:
        c=b.new_context(viewport={'width':W,'height':H},reduced_motion='reduce',device_scale_factor=1.5); g=c.new_page(); g.on('pageerror',lambda e:print('ERR',l,e)); F=[]
        foto=lambda:F.append(Image.open(io.BytesIO(g.screenshot(type='jpeg',quality=88))).convert('RGB'))
        class R(list):
            def append(s,x):
                if g.evaluate("!!document.querySelector('.lz-c.prova')"): raise StopIteration
        try: schermi.gioca(g,l,R(),False,limite=40)
        except StopIteration: pass
        g.wait_for_timeout(200); foto()
        s=g.locator('.lz-c.prova input[type=range]:not(:disabled)')
        if s.count(): s.first.focus(); [g.keyboard.press('ArrowRight') for _ in range(2)]
        elif g.locator('.lz-c.prova .lanci button').count(): g.locator('.lz-c.prova .lanci button').nth(1).click()
        g.wait_for_timeout(300); foto()
        for i in range(260):
            if g.locator('.lz-f .cta').count(): break
            if s.count(): g.keyboard.press('ArrowRight')
            elif g.locator('.lz-c.prova .lanci button').count(): g.locator('.lz-c.prova .lanci button').last.click()
        g.wait_for_timeout(300); foto(); G.append(F); c.close()
    b.close()
h=560; w=int(W*h/H)+8; n=max(len(F) for F in G); per=max(1,6//n); o=Image.new('RGB',(per*n*w,((len(G)+per-1)//per)*(h+8)),'#777')
for j,F in enumerate(G):
    for i,x in enumerate(F): o.paste(x.resize((w-8,h),Image.LANCZOS),(((j%per)*n+i)*w,(j//per)*(h+8)))
o.save('/tmp/dock.jpg',quality=87); print(o.size)
