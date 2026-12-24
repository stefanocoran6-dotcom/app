# Le monete speciali: l'isola vista dall'alto, incisa nel metallo. Le disegna lo stesso motore dell'app.
# Uso: python3 speciali.py   → ../sito/isola/<isola>-<corso>.webp   (serve playwright con Chrome)
import base64,functools,http.server,io,os,threading
from PIL import Image
from playwright.sync_api import sync_playwright
QUI=os.path.dirname(os.path.abspath(__file__))+'/';SITO=os.path.normpath(QUI+'../sito')
class S(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a):pass
S.extensions_map={**S.extensions_map,'.js':'text/javascript'}
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(S,directory=SITO));threading.Thread(target=srv.serve_forever,daemon=True).start()
PAG="""async()=>{const u='http://127.0.0.1:%d/isola/',[{apri,scena,sposta},{ISOLE},{METALLI}]=await Promise.all(['scena.js','posti.js','monete.js'].map(f=>import(u+f))),fuori={};
for(const[nome,I]of Object.entries(ISOLE)){const M=await apri(await(await fetch(u+nome+'.json')).json()),c=document.createElement('canvas'),Q=scena(c,M,{fine:2}),O=Q.O,lin=h=>[1,3,5].map(i=>Math.pow(parseInt(h.slice(i,i+2),16)/255,2.2));Q.misura(520,520,2);
 for(let i=0;i<16;i++)Q.gruppo(i,1);M.lucerne.forEach((l,i)=>Q.gruppo(32+i,1));O.settori.fill(1);for(const n of['barcaA','barcaB','lanterna'])Q.muovi(n,sposta(0,-60,0));for(let i=0;i<3;i++){Q.muovi('fumoA'+i,sposta(0,0,0,0,.001));Q.muovi('vapore'+i,sposta(0,0,0,0,.001))}Q.muovi('corriere',sposta(.42,.05,.66,.15,.92));Q.muovi('carovana',sposta(-.30,.05,.62,.12,.95));
 for(const[k,f]of Object.entries(I.facce)){const q=I.posti.map((p,i)=>p.k===k?M.posti[i].a:null).filter(x=>x!=null);Object.assign(O,{az:q.reduce((a,b)=>a+b,0)/q.length,el:89.9*Math.PI/180,dist:60,centro:[0,0,0],fov:2*Math.atan(17.5/120),sx:0,sy:0,met:1,piatto:.16,tratto:1.2,metD:lin(METALLI[f.metallo].d),metL:lin(METALLI[f.metallo].l),lampo:-.34});Q.ora(1);Q.ombre();Q.disegna();Q.ombre();Q.disegna();fuori[nome+'-'+k]=c.toDataURL('image/png')}}
return fuori}"""%srv.server_address[1]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path=os.environ.get('CHROME','/usr/bin/google-chrome'),args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);g=b.new_page();g.goto(f'http://127.0.0.1:{srv.server_address[1]}/isola/posti.js')
    for n,d in g.evaluate(PAG).items():
        im=Image.open(io.BytesIO(base64.b64decode(d.split(',')[1]))).convert('RGBA');im=im.resize((520,520),Image.LANCZOS);im.save(f'{SITO}/isola/{n}.webp',quality=82,method=6);print(n,os.path.getsize(f'{SITO}/isola/{n}.webp')//1024,'KB')
    b.close()
