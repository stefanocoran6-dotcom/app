import sys,io,http.server,threading,functools; sys.path.insert(0,"/home/claude/cc/officina/controlli")
from playwright.sync_api import sync_playwright
from PIL import Image
CSP="default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval' blob: https://cdn.jsdelivr.net/npm/ https://cdn.tailwindcss.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://cdn.jsdelivr.net/npm/; font-src 'self' data: https://fonts.gstatic.com https://cdn.jsdelivr.net/npm/; img-src 'self' data: blob:; media-src 'self' data: blob:; connect-src 'self' data: blob:"
class H(http.server.SimpleHTTPRequestHandler):
    extensions_map={**http.server.SimpleHTTPRequestHandler.extensions_map,'.js':'text/javascript','.woff2':'font/woff2','.svg':'image/svg+xml','.json':'application/json'}
    def log_message(self,*a): pass
    def end_headers(self): self.send_header('Content-Security-Policy',CSP); super().end_headers()
s=http.server.ThreadingHTTPServer(('127.0.0.1',8840),functools.partial(H,directory='/home/claude/anteprima')); threading.Thread(target=s.serve_forever,daemon=True).start()
L='/tmp/libs/'; F=[]
VEDI="(()=>{const o=[...document.querySelectorAll('.o-app *')].filter(e=>e.shadowRoot);const e=o.at(-1);return e?e.shadowRoot:null})()"
with sync_playwright() as p:
    b=p.chromium.launch(); c=b.new_context(viewport={'width':390,'height':790},locale='en-US',timezone_id='Europe/Rome')
    def via(r):
        u=r.request.url
        if '127.0.0.1' in u: return r.continue_()
        if 'cdn.jsdelivr.net/npm/katex@0.16.9/' in u: return r.fulfill(path=L+'node_modules/katex/'+u.split('0.16.9/')[1],headers={'access-control-allow-origin':'*'})
        if 'tailwindcss' in u: return r.fulfill(body='',content_type='text/javascript')
        r.abort()
    c.route('**/*',via); g=c.new_page(); g.on('pageerror',lambda e:print('ERR',str(e)[:300])); g.on('response',lambda r:print('404',r.url) if r.status==404 else None); g.on('console',lambda m:print('CON',m.text[:260]) if m.type=='error' and 'ERR_FAILED' not in m.text else None)
    foto=lambda:F.append(Image.open(io.BytesIO(g.screenshot())).convert('RGB'))
    g.goto('http://127.0.0.1:8840/'); g.get_by_text('Blocca la stima').wait_for(timeout=9000); g.wait_for_timeout(500); foto()
    for t in('Dopo un mese','Finito'):
        g.get_by_text(t,exact=True).click(); g.wait_for_timeout(3600); foto(); print(t,g.evaluate(VEDI+"?.querySelector('.testa')?.innerText").replace('\n',' | '),g.evaluate(VEDI+"?.querySelector('.piede')?.innerText").replace('\n',' | '))
        g.evaluate(VEDI+".querySelector('.citta-b').click()"); g.wait_for_timeout(700); foto()
    g.get_by_text('Notte',exact=True).click(); g.wait_for_timeout(3600); foto(); g.evaluate(VEDI+".querySelector('.scorri').scrollTop=0"); g.wait_for_timeout(300); foto()
    g.evaluate(VEDI+".querySelector('.citta-b').click()"); g.wait_for_timeout(700); foto()
    g.get_by_text('Dopo un mese',exact=True).click(); g.wait_for_timeout(3600); foto(); g.evaluate(VEDI+".querySelector('.vai').click()"); g.wait_for_timeout(1500); foto()
    g.get_by_text('Primo giorno',exact=True)
    W=300;H_=int(W*790/390);o=Image.new('RGB',(6*W,((len(F)+5)//6)*H_),'#888')
    for i,x in enumerate(F): o.paste(x.resize((W-6,H_-6),Image.LANCZOS),((i%6)*W+3,(i//6)*H_+3))
    o.save('/tmp/b1.jpg',quality=86); print(o.size); b.close()
