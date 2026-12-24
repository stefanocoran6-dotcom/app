# la prova come la vede lui, con il palazzo: regole dell'artefatto, telefono dentro l'app, Claude finto che risponde. uso: b3.py [WxH]
import sys,io,json,http.server,threading,functools; sys.path.insert(0,"/home/claude/cc/officina/controlli")
from playwright.sync_api import sync_playwright
from PIL import Image
src=open('/home/claude/cc/officina/controlli/b1.py',encoding='utf-8').read(); CSP=src.split('CSP="')[1].split('"\n')[0]
W,H_=(int(a) for a in (sys.argv[1] if len(sys.argv)>1 else '393x634').split('x'))
class H(http.server.SimpleHTTPRequestHandler):
    extensions_map={**http.server.SimpleHTTPRequestHandler.extensions_map,'.js':'text/javascript','.woff2':'font/woff2','.svg':'image/svg+xml','.json':'application/json'}
    def log_message(self,*a): pass
    def end_headers(self): self.send_header('Content-Security-Policy',CSP); super().end_headers()
P=8861+W%60; s=http.server.ThreadingHTTPServer(('127.0.0.1',P),functools.partial(H,directory='/home/claude/anteprima')); threading.Thread(target=s.serve_forever,daemon=True).start()
L='/tmp/libs/'; F=[]
VEDI="(()=>{const o=[...document.querySelectorAll('.o-app *')].filter(e=>e.shadowRoot);const e=o.at(-1);return e?e.shadowRoot:null})()"
FINTO="""window.__chieste=[];window.claude={use:async n=>{await new Promise(r=>setTimeout(r,400));if(n!=='sample'||window.__come==='niente')return null;return async(m,o)=>{window.__chieste.push({m,o:Object.keys(o)});if(sessionStorage.come==='nega')throw{code:'not_granted',message:'no'};const t='Partiamo da quello che sai già.\\n\\nHai **100 €** e un caffè costa **2 €**.\\n\\n100 ÷ 2 = 50 caffè.\\n\\nTi torna?';for(let i=8;i<t.length;i+=9){o.onText({text:t.slice(0,i),delta:''});await new Promise(r=>setTimeout(r,25))}return{text:t,truncated:false}}}}"""
with sync_playwright() as p:
    b=p.chromium.launch(); c=b.new_context(viewport={'width':W,'height':H_},locale='en-US',timezone_id='Europe/Rome',device_scale_factor=1.5,has_touch=True)
    def via(r):
        u=r.request.url
        if '127.0.0.1' in u: return r.continue_()
        if 'cdn.jsdelivr.net/npm/katex@0.16.9/' in u: return r.fulfill(path=L+'node_modules/katex/'+u.split('0.16.9/')[1],headers={'access-control-allow-origin':'*'})
        if 'tailwindcss' in u: return r.fulfill(body='',content_type='text/javascript')
        print('FUORI',u[:120]); r.abort()
    c.route('**/*',via); c.add_init_script(FINTO); g=c.new_page(); g.on('pageerror',lambda e:print('ERR',str(e)[:300])); g.on('response',lambda r:print('404',r.url) if r.status==404 else None); g.on('console',lambda m:print('CON',m.text[:260]) if m.type=='error' and 'ERR_FAILED' not in m.text else None)
    foto=lambda:F.append(Image.open(io.BytesIO(g.screenshot())).convert('RGB'))
    g.goto(f'http://127.0.0.1:{P}/'); g.evaluate("()=>{localStorage.setItem('prova-versione','2');localStorage.fl2_state=JSON.stringify({v:1,basi:['basi-1-1'],tetti100:{'Ba1-1':1},caffe95:{conclusa:true}})}"); g.reload()
    g.get_by_text('Conferma',exact=True).wait_for(timeout=9000); g.wait_for_timeout(700); foto(); g.locator('#striscia').click(); g.wait_for_timeout(300); foto(); g.locator('#striscia').click()
    g.get_by_text('Conferma',exact=True).click(); g.wait_for_timeout(1300); foto(); g.get_by_text('Continua',exact=True).click(); g.wait_for_timeout(2600); foto()
    g.evaluate(VEDI+".querySelector('.piede .vai,.piede button').click()"); g.wait_for_timeout(1500); foto()
    g.evaluate(VEDI+".querySelector('.lz-q').click()"); g.wait_for_timeout(1000)
    ta=g.locator('input[aria-label^=Scrivi],input[aria-label^=Write]').last; print('casella:',ta.get_attribute('placeholder'),ta.is_disabled()); ta.fill('Non ho capito, me lo rispieghi?'); ta.press('Enter'); g.wait_for_timeout(250); foto(); g.wait_for_timeout(1800); foto()
    Q=g.evaluate("window.__chieste"); print('chieste',len(Q),Q[0]['o'],[ (m['role'],len(m['content'])) for m in Q[0]['m']]); print(Q[0]['m'][0]['content'][-420:])
    ta.fill('E se costasse 4 €?'); ta.press('Enter'); g.wait_for_timeout(1800); Q=g.evaluate("window.__chieste"); print('seconda:',[(m['role'],m['content'][-60:]) for m in Q[-1]['m']])
    g.evaluate("sessionStorage.come='nega'"); ta.fill('Ancora'); ta.press('Enter'); g.wait_for_timeout(1200); foto(); g.evaluate("sessionStorage.removeItem('come')")
    for t in('Al primo tetto','Al primo ripasso','Dopo un mese','Di notte','Alla fine'):
        g.locator('#striscia').click(); g.get_by_text(t,exact=True).click(); g.wait_for_timeout(3600); foto(); print(t,'|',(g.evaluate(VEDI+"?.querySelector('.tit')?.innerText") or '?').replace('\n',' | '),'|',(g.evaluate(VEDI+"?.querySelector('.piede')?.innerText") or '?').replace('\n',' | '))
    g.evaluate(VEDI+".querySelector('.citta-b').click()"); g.wait_for_timeout(1200); foto()
    g.locator('#striscia').click(); g.get_by_text('Da capo',exact=True).click(); g.wait_for_timeout(2500); print('da capo:',g.get_by_text('Conferma',exact=True).count())
    h=560; a=[i.resize((int(i.width*h/i.height),h),Image.LANCZOS) for i in F]; w=a[0].width+8; o=Image.new('RGB',(6*w,((len(a)+5)//6)*(h+8)),'#777')
    for n,i in enumerate(a): o.paste(i,((n%6)*w,(n//6)*(h+8)))
    o.save('/tmp/b3.jpg',quality=87); print(o.size); b.close()
