# foto.py: apre il sito locale e fotografa una pagina. uso: foto.py '#hash' out.png [larghezza] [azione js]
import os,sys
QUI=os.path.dirname(os.path.abspath(__file__)); SITO=os.path.normpath(os.path.join(QUI,'..')) if os.path.exists(os.path.join(QUI,'..','index.html')) else os.path.normpath(os.path.join(QUI,'..','sito')); sys.path.insert(0,QUI)
import sys,asyncio,http.server,threading,functools
from playwright.sync_api import sync_playwright
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a): pass
def server(porta=8765,cartella=SITO):
    s=http.server.ThreadingHTTPServer(('127.0.0.1',porta),functools.partial(Q,directory=cartella)); threading.Thread(target=s.serve_forever,daemon=True).start(); return s
if __name__=='__main__':
    s=server(); h=sys.argv[1]; out=sys.argv[2]; w=int(sys.argv[3]) if len(sys.argv)>3 else 390; js=sys.argv[4] if len(sys.argv)>4 else None
    with sync_playwright() as p:
        b=p.chromium.launch(); c=b.new_context(viewport={'width':w,'height':844},device_scale_factor=1.5); g=c.new_page()
        err=[]; g.on('pageerror',lambda e:err.append(str(e))); g.on('console',lambda m:err.append(m.text) if m.type=='error' else None)
        g.goto('http://127.0.0.1:8765/index.html'+h); g.wait_for_timeout(900)
        if js: print(g.evaluate(js)); g.wait_for_timeout(500)
        g.screenshot(path=out,full_page=True); print('errori',err,'alta',g.evaluate('document.body.scrollHeight')); b.close()
