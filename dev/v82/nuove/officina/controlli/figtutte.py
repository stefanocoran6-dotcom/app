import sys,io,json; sys.path.insert(0,'/home/claude/cc/officina')
import schermi; from foto import server; from playwright.sync_api import sync_playwright; from PIL import Image,ImageDraw
schermi.PORTA=8880; server(8880)
L=[f"{l['corso'].lower()}-{l['cap']}-{l['i']}" for k in('Ba1','Ba2','Nu1','Nu2') for l in json.load(open(f'/home/claude/cc/sito/testi/{k}.json')) if 'cap' in l]
F=[]
with sync_playwright() as p:
    b=p.chromium.launch()
    for l in L:
        c=b.new_context(viewport={'width':393,'height':634},reduced_motion='reduce',device_scale_factor=1.3); g=c.new_page(); g.on('pageerror',lambda e:print('ERR',l,e))
        class R(list):
            def append(s,x):
                if g.evaluate("!!document.querySelector('.lz-c.guarda')"): raise StopIteration
        try: schermi.gioca(g,l,R(),False,limite=12)
        except StopIteration: pass
        except Exception as e: print('NO',l,str(e)[:80]); c.close(); continue
        g.wait_for_timeout(120)
        q=g.locator('.lz-c .fig').first
        if q.count(): F.append((l,Image.open(io.BytesIO(q.screenshot(type='jpeg',quality=88))).convert('RGB')))
        else: print('senza figura',l)
        c.close()
    b.close()
N=20
for s in range(0,len(F),N):
    P=F[s:s+N]; w=max(x.width for _,x in P); h=max(x.height for _,x in P); o=Image.new('RGB',((w+8)*5,(h+22)*4),'#777'); d=ImageDraw.Draw(o)
    for i,(l,x) in enumerate(P):
        X,Y=(i%5)*(w+8),(i//5)*(h+22); o.paste(x,(X,Y+14)); d.text((X+4,Y+1),l,fill='#fff')
    o.save(f'/tmp/figt{s//N}.jpg',quality=86); print(f'/tmp/figt{s//N}.jpg',o.size)
