# fondo.py: come schermi.py ma parte da 'leggi' e fotografa la lezione tutta di fila
import os,sys
QUI=os.path.dirname(os.path.abspath(__file__)); SITO=os.path.normpath(os.path.join(QUI,'..')) if os.path.exists(os.path.join(QUI,'..','index.html')) else os.path.normpath(os.path.join(QUI,'..','sito')); sys.path.insert(0,QUI)
import sys
from foto import server; from playwright.sync_api import sync_playwright; from PIL import Image; import io
sv=server(8771); err=[]
with sync_playwright() as p:
    b=p.chromium.launch(); c=b.new_context(viewport={'width':390,'height':844},device_scale_factor=1,reduced_motion='reduce'); g=c.new_page(); g.on('pageerror',lambda e:err.append(str(e))); g.on('console',lambda m:err.append(m.text) if m.type=='error' else None)
    g.goto('http://127.0.0.1:8771/index.html#leggi-'+sys.argv[1]); g.wait_for_selector('.lungo .fine',timeout=9000); g.wait_for_timeout(400)
    H=g.evaluate("(()=>{const l=document.querySelector('.lungo-v');l.style.position='static';l.style.overflow='visible';document.body.replaceChildren(l);document.documentElement.style.overflow='';return l.scrollHeight})()"); g.wait_for_timeout(200)
    im=Image.open(io.BytesIO(g.screenshot(type='jpeg',quality=85,full_page=True))); col=int(sys.argv[2]) if len(sys.argv)>2 else 6; h=im.size[1]//col+1; out=Image.new('RGB',(col*300,int(h*300/390)),'#888')
    for i in range(col): t=im.crop((0,i*h,390,min(im.size[1],(i+1)*h))); out.paste(t.resize((294,int(t.size[1]*294/390))),(i*300+3,0))
    out.save('/tmp/l.jpg',quality=84); print(im.size,out.size,'errori',err[:6]); b.close()
