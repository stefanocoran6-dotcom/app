# I fotogrammi di Rally per le isole: escono dal suo kit di sempre (dev/video/rally4.js e rally_mosse.js), senza ritocchi.
# Uso: python3 rally.py   → ../sito/isola/rally.webp e rally.json   (serve playwright con Chrome)
import io,json,math,os
from PIL import Image
from playwright.sync_api import sync_playwright
QUI=os.path.dirname(os.path.abspath(__file__))+'/';KIT=os.path.normpath(QUI+'../../../video')+'/';OUT=os.path.normpath(QUI+'../sito/isola')+'/'
ALTO=264      # quanto è alto Rally in piedi, in punti dell'immagine
SC=3.0        # punti per unità del disegno nello scatto
# nome: mossa, da, a (secondi, None = tutta), fotogrammi, si ripete
M=json.load(open(QUI+'rally_mosse.json'))
with sync_playwright() as p:
    b=p.chromium.launch(executable_path=os.environ.get('CHROME','/usr/bin/google-chrome'));g=b.new_page(viewport={'width':1100,'height':1200})
    g.set_content('<body style="margin:0;background:transparent"><div id=x style="position:absolute;left:310px;top:380px"></div></body>')
    for f in['rally4.js','rally_mosse.js']:g.add_script_tag(path=KIT+f)
    def scatta(m,t):
        # l'ombra per terra la disegna l'isola
        g.evaluate("([m,t,w])=>{const x=document.getElementById('x');x.innerHTML=rallyMossa(m,t,{costume:null},w,'z');const s=x.querySelector('svg');s.style.overflow='visible';s.querySelectorAll('ellipse').forEach(e=>{const y=+e.getAttribute('cy');if(y>158&&y<168&&+e.getAttribute('ry')<8&&+e.getAttribute('rx')>20&&(e.getAttribute('opacity')||e.getAttribute('fill-opacity')||/rgba|#000/.test(e.getAttribute('fill')||'')))e.remove()})}",[m,t,160*SC])
        return Image.open(io.BytesIO(g.screenshot(omit_background=True))).convert('RGBA')
    r=g.evaluate("()=>{const x=document.getElementById('x');x.innerHTML=rallyMossa('idle',.6,{costume:null},%d,'z');const s=x.querySelector('svg').getBoundingClientRect();return[s.left,s.top]}"%(160*SC))
    PX,PY=r[0]+80*SC,r[1]+162*SC;bb=scatta('idle',.6).getbbox();H=bb[3]-bb[1];k=ALTO/H;F=[];D={}
    for n,(m,da,a,N,ci) in M.items():
        du=g.evaluate('m=>R4M.clips[m].dur||3',m);da=da or 0;a=a or du;q=[scatta(m,da+(a-da)*i/(N if ci else max(1,N-1))) for i in range(N)];B=[f.getbbox() for f in q]
        x0,y0,x1,y1=max(0,min(z[0] for z in B)-3),max(0,min(z[1] for z in B)-3),max(z[2] for z in B)+3,max(z[3] for z in B)+3;w,h=math.ceil((x1-x0)*k),math.ceil((y1-y0)*k)
        F.append((n,[f.crop((x0,y0,x1,y1)).resize((w,h),Image.LANCZOS) for f in q],w,h));D[n]=dict(n=N,d=round(a-da,3),w=w,h=h,fx=round((PX-x0)/(x1-x0),4),fy=round(1-(PY-y0)/(y1-y0),4),ciclo=ci)
    b.close()
W=2048;x=y=riga=0;posti=[]
for n,q,w,h in F:
    D[n]['p']=[]
    for f in q:
        if x+w>W:x=0;y+=riga;riga=0
        posti.append((f,x,y));D[n]['p'].append([x,y]);x+=w;riga=max(riga,h)
A=y+riga;A+=-A%4;im=Image.new('RGBA',(W,A),(0,0,0,0))
for f,a,c in posti:im.paste(f,(a,c))
os.makedirs(OUT,exist_ok=True);im.save(OUT+'rally.webp',quality=74,alpha_quality=85,method=6);json.dump({'w':W,'h':A,'alto':ALTO,'mosse':D},open(OUT+'rally.json','w'),separators=(',',':'))
print(im.size,len(posti),'fotogrammi',os.path.getsize(OUT+'rally.webp')//1024,'KB')
