"""Il banco di un capitolo solo: chi scrive un capitolo lo controlla, lo gioca e lo fotografa da qui, senza toccare quelli degli altri.

  python3 capitolo.py Ob1 2            conti, regole, numeri senza il conto, leggibilità, leve
  python3 capitolo.py Ob1 2 gioca [3]  e poi lo gioca sul telefono (bene e male, grande e piccolo): errori, scritte sovrapposte o tagliate, passi troppo alti
  python3 capitolo.py Ob1 2 foto 3     le foto della lezione 3: tutta la pagina in colonne, e le schermate come le vede chi studia
  python3 capitolo.py Ob1 2 testo      il capitolo come testo, nell'ordine in cui si legge (per le riletture)
  python3 capitolo.py Ob1 2 parole     ogni parola tecnica accanto alla definizione comune di mappe/parole-mercati.md
  python3 capitolo.py Ob1 2 esercizi   palestra, caso, appello e compiti delle lezioni: 3.000 varianti l'uno, ogni risposta rifatta per un'altra strada
  python3 capitolo.py Ob1 2 scheda     che cosa c'è da insegnare: da leggere prima di scrivere

Il banco sta in /home/claude/banchi/<capitolo> (o in $CENTCRAFT_BANCHI) e si rifà ogni volta. Esce con 1 se c'è un guaio."""
import glob,io,json,os,re,shutil,socket,subprocess,sys
Q=os.path.dirname(os.path.realpath(__file__)); A=os.path.join(Q,'..','sito'); B=os.path.join(Q,'banco')
K,C=sys.argv[1],int(sys.argv[2]); CHE=sys.argv[3] if len(sys.argv)>3 else 'controlla'; NOME=f'{K.lower()}_{C}'
D=os.path.join(os.environ.get('CENTCRAFT_BANCHI','/home/claude/banchi'),f'{K}-{C}'); SITO=D+'/sito'; FOTO=D+'/foto'
if CHE=='scheda': sys.exit(subprocess.run([sys.executable,Q+'/scheda.py',K,str(C)]).returncode)
def lega(da,a):
    a=os.path.join(D,a)
    if os.path.lexists(a): os.remove(a)
    os.symlink(os.path.realpath(da),a)
def monta():
    shutil.rmtree(D,ignore_errors=True)
    for x in('officina/testi','officina/chiare','officina/palestra','sito/testi','sito/katex','foto'): os.makedirs(os.path.join(D,x))
    for f in sorted(os.listdir(Q)):
        if f not in('banco','__pycache__','testi','chiare','palestra','controlli'): lega(os.path.join(Q,f),'officina/'+f)
    lega(os.path.join(Q,'controlli'),'officina/controlli')
    # CENTCRAFT_BOZZA=cartella: prova una bozza (testi/…, chiare/…, palestra/…) senza toccare i file veri, che altri possono stare leggendo
    Z=os.environ.get('CENTCRAFT_BOZZA'); vero=lambda d: next((f for f in(Z and f'{Z}/{d}/{NOME}.py',f'{Q}/{d}/{NOME}.py') if f and os.path.exists(f)),None)
    for d in('testi','chiare','palestra'):
        if vero(d): lega(vero(d),f'officina/{d}/{NOME}.py')
    if not vero('testi'): sys.exit(f'Manca testi/{NOME}.py')
    if os.path.exists(f'{Q}/prime7.json'): lega(f'{Q}/prime7.json','officina/prime7.json')
    # tutto quello che il motore delle lezioni può chiedere: moduli, stili, disegni di Rally e degli oggetti
    for f in sorted(os.listdir(A)):
        if f.endswith(('.js','.css','.woff2')) or f in('rally','resi'): lega(os.path.join(A,f),'sito/'+f)
    for f in('index.html','fili.json','prova.js','scritte.json'): lega(os.path.join(B,f),'sito/'+f)
    for f in('lezioni.json','corsi.json'): shutil.copy(os.path.join(B,f),f'{SITO}/{f}')
    lega(os.path.join(A,'katex','katex.min.js'),'sito/katex/katex.min.js')
    for f in('katex.min.css','fonts'): lega(os.path.join(B,'katex',f),'sito/katex/'+f)
def costruisci():
    r=subprocess.run([sys.executable,D+'/officina/costruisci.py',f'{K}.{C}.'],capture_output=True,text=True,env={**os.environ,'CENTCRAFT_SOLO':f'{K}-{C}','PYTHONDONTWRITEBYTECODE':'1'})
    out='\n'.join(x for x in (r.stdout+r.stderr).split('\n') if x.strip()); print(out); return r.returncode
monta(); male=costruisci()
LEZ=[l for l in json.load(open(f'{SITO}/testi/{K}.json',encoding='utf-8')) if l['cap']==C] if os.path.exists(f'{SITO}/testi/{K}.json') else []
prog=[l for l in json.load(open(f'{B}/lezioni.json',encoding='utf-8')) if l['k']==K and l['c']==C]
# anche una bozza con dei guai si può fotografare: per il banco le lezioni che ci sono contano come scritte
_L=json.load(open(f'{SITO}/lezioni.json',encoding='utf-8')); _F={(K,C,x['i']) for x in LEZ}
for l in _L:
    if (l['k'],l['c'],l['i']) in _F: l['w']=1
json.dump(_L,open(f'{SITO}/lezioni.json','w',encoding='utf-8'),ensure_ascii=False)
manca=[f"{l['i']} «{l['t']}»" for l in prog if l['i'] not in[x['i'] for x in LEZ]]
solo_manca=bool(manca) and not male and len(LEZ)>0   # capitolo a metà: chi ne ha scritto un pezzo può comunque giocarlo e fotografarlo
if manca: print('MANCANO le lezioni:',', '.join(manca)); male=1
if CHE=='esercizi':
    G=[subprocess.Popen([sys.executable,Q+'/provastampi.py','3000','',NOME],env={**os.environ,'CENTCRAFT_FETTA':f'{i}/3'},stdout=subprocess.PIPE,stderr=subprocess.STDOUT,text=True) for i in range(3)]
    for g in G: print(g.communicate()[0].strip())
    sys.exit(max(g.returncode for g in G) or bool(male and not solo_manca))
if CHE in('testo','parole'):
    sys.exit(subprocess.run([sys.executable,Q+f'/controlli/{CHE}.py',K,str(C)],env={**os.environ,'CENTCRAFT_SITO':SITO}).returncode or male)
if CHE=='controlla': sys.exit(bool(male))
if male and CHE!='foto' and not solo_manca: print('Prima si sistemano i guai qui sopra.'); sys.exit(1)
if not LEZ: sys.exit(1)

# ---- da qui serve il browser. Al massimo quattro banchi alla volta: gli altri aspettano il turno, così la macchina regge
def turno(n=4):
    import fcntl,time
    while True:
        for i in range(n):
            f=open(os.path.join(os.path.dirname(D),f'.turno{i}'),'w')
            try: fcntl.flock(f,fcntl.LOCK_EX|fcntl.LOCK_NB); return f
            except BlockingIOError: f.close()
        time.sleep(1)
TURNO=turno()
sys.path.insert(0,Q); from foto import server; from playwright.sync_api import sync_playwright
with socket.socket() as s: s.bind(('127.0.0.1',0)); PORTA=s.getsockname()[1]
server(PORTA,SITO); BASE=f'http://127.0.0.1:{PORTA}/index.html'; sigla=lambda l:f"{K.lower()}-{C}-{l['i']}"; guai=[]
def guaio(l,t): guai.append(f"{sigla(l)}: {t}")
# le leve partono false, diventano vere nel punto scritto e non lo sono quasi ovunque
LEVE=open(Q+'/leve.py',encoding='utf-8').read().split('g.evaluate("""')[1].split('""",t)')[0]
# scritte sopra altre scritte, o fuori dal disegno; caselle più larghe della pagina; formule tagliate
SCRITTE=r"""()=>{const out=[],q=(a,b)=>Math.min(a.right,b.right)-Math.max(a.left,b.left),z=(a,b)=>Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top);
  for(const s of document.querySelectorAll('.lungo .fig svg')){const S=s.getBoundingClientRect(),T=[...s.querySelectorAll('text')].filter(t=>t.textContent.trim()).map(t=>[t.textContent.trim(),t.getBoundingClientRect()]).filter(t=>t[1].width);
    T.forEach(([a,r],i)=>{if(r.left<S.left-3||r.right>S.right+3||r.top<S.top-4||r.bottom>S.bottom+4)out.push('scritta fuori dal disegno: «'+a+'»');
      for(const[b,p]of T.slice(i+1))if(q(r,p)>3&&z(r,p)>5)out.push('scritte sovrapposte: «'+a+'» e «'+b+'»')})}
  for(const e of document.querySelectorAll('.lungo .fig td,.lungo .fig th,.lungo .fig b,.lungo .fig span,.lungo .opz,.lungo .tessera,.lungo .indizi button,.lungo .valori div'))if(e.scrollWidth>e.clientWidth+3&&e.clientWidth&&getComputedStyle(e).display!=='inline')out.push('testo più largo della sua casella: «'+e.textContent.trim().slice(0,50)+'»');
  for(const k of document.querySelectorAll('.lungo .katex-html')){const B=[...k.querySelectorAll(':scope>.base')].map(b=>b.getBoundingClientRect()),c=k.closest('dd,li,div').getBoundingClientRect();let righe=1;B.forEach((r,i)=>{if(i&&r.left<B[i-1].right-5)righe++});
    const f=B.length?Math.max(...B.map(r=>r.right))-c.right:0,t=(k.closest('.katex').querySelector('annotation')?.textContent??k.textContent).slice(0,90);if(f>4)out.push('formula tagliata di '+Math.round(f)+' px: '+t);else if(righe>1&&k.closest('.forme'))out.push('formula su due righe: '+t)}
  const w=document.documentElement;if(w.scrollWidth>w.clientWidth+1)out.push('la pagina scorre di lato');return[...new Set(out)]}"""
def pagina(b,w,h,scala=1,calma='reduce'):
    c=b.new_context(viewport={'width':w,'height':h},device_scale_factor=scala,has_touch=True,reduced_motion=calma,locale='it-IT'); g=c.new_page(); g.err=[]
    g.on('pageerror',lambda e:g.err.append(str(e)[:200])); g.on('console',lambda m:g.err.append(m.text[:200]) if m.type=='error' and 'ERR_FAILED' not in m.text and '404' not in m.text else None); return c,g
def leggi(g,l):
    g.goto(BASE+'#corsi'); g.wait_for_timeout(80); g.goto(f'{BASE}#leggi-{sigla(l)}'); g.wait_for_selector('.lungo .lz-tutto',timeout=12000); g.wait_for_timeout(250)
def spiegazione(g,l):
    "porta la lezione alla prima schermata di «Capisci»"
    g.goto(BASE); g.evaluate('localStorage.clear()'); g.goto(BASE+'#corsi'); g.wait_for_timeout(100); g.goto(f'{BASE}#prova-{sigla(l)}'); g.wait_for_selector('.lz .lz-c',timeout=12000); g.wait_for_timeout(300)
    if g.locator('.lz-f .cta').count() and g.locator('.lz-f .cta').inner_text()=='Entra': g.locator('.lz-f .cta').click(); g.wait_for_timeout(200)
    r=g.locator('.lz-c .stima input')
    if r.count(): g.evaluate("()=>{const r=document.querySelector('.lz-c .stima input');r.value=(+r.min+ +r.max)/2;r.dispatchEvent(new Event('input',{bubbles:true}))}")
    else: g.locator('.lz-c .opz').first.click()
    g.locator('.lz-f .cta').click(); g.wait_for_timeout(300)
def prova(i):
    "una lezione, da sola: si legge a due larghezze, si gioca bene e male, si misura ogni passo. Gira in un processo suo"
    import schermi; schermi.PORTA=PORTA; guai.clear(); l=next(x for x in LEZ if x['i']==i)
    with sync_playwright() as p:
        b=p.chromium.launch()
        for w in(390,320):
            c,g=pagina(b,w,844); leggi(g,l)
            R=g.evaluate(SCRITTE)
            if g.locator('.lungo .lettere-n button').count():   # le dimostrazioni si leggono anche con i numeri: altre formule, altre larghezze
                g.evaluate("()=>document.querySelectorAll('.lungo .lettere-n button:nth-child(2)').forEach(b=>b.click())"); g.wait_for_timeout(120); R+=[x+' (con i numeri)' for x in g.evaluate(SCRITTE) if x not in R]
            for x in R: guaio(l,f'{x} (a {w} px)')
            c.close()
        for w,h,sb in((390,664,False),(320,568,True)):
            c,g=pagina(b,w,h)
            try: v=schermi.gioca(g,sigla(l),None,sb,limite=260)
            except Exception as e: v=['ECCEZIONE '+str(e)[:160]]
            if v[-1]!='fine' or g.err: guaio(l,f"giocata {'male' if sb else 'bene'} a {w}×{h}: si ferma a «{v[-1][:120]}» {sorted(set(g.err))[:3]}")
            c.close()
        if any(p['k']=='disegno' and p.get('passi') for p in l['passi']):
            c,g=pagina(b,390,664); spiegazione(g,l); s=g.locator('.lz-f .quieti button',has_text='Mostra tutto'); s.count() and s.click(); g.wait_for_timeout(150)
            R=g.evaluate("()=>{const c=document.querySelector('.lz-c'),b=document.querySelector('.lz-b');return[c.clientHeight-b.offsetHeight-14,[...c.querySelectorAll('.passetti>li')].map(e=>e.offsetHeight)]}")
            for n,a in enumerate(R[1]):
                if a>R[0]-66: guaio(l,f'il passo {n+1} della spiegazione è alto {a}, sotto la figura ripiegata ce ne stanno {R[0]-66}: dividilo in due passi')
            c.close()
        b.close()
    return list(guai)
def leve():
    with sync_playwright() as p:
        b=p.chromium.launch(); c,g=pagina(b,390,664); g.goto(BASE); r=['leva '+x for x in g.evaluate('('+LEVE.strip()+')',f'{K}.json') if x.startswith(f'{K}.{C}.')]; b.close(); return r
def foto(b,i):
    from PIL import Image
    l=next(x for x in LEZ if x['i']==i); apri=lambda g:Image.open(io.BytesIO(g.screenshot())).convert('RGB')
    # tutta la lezione in una pagina, tagliata in colonne
    c,g=pagina(b,390,844,1.4); leggi(g,l); g.add_style_tag(content='.lungo,.lz,.lungo-v{height:auto!important;max-height:none!important;overflow:visible!important;position:static!important}'); alto=g.evaluate("()=>Math.max(...[...document.querySelectorAll('.lungo')].map(e=>Math.ceil(e.getBoundingClientRect().top+e.scrollHeight)))"); g.set_viewport_size({'width':390,'height':min(alto+10,9000)}); g.wait_for_timeout(300)
    pezzi=[Image.open(io.BytesIO(g.screenshot(full_page=True,clip={'x':0,'y':y,'width':390,'height':min(6000,alto-y)}))).convert('RGB') for y in range(0,alto,6000)]; f=Image.new('RGB',(pezzi[0].width,sum(x.height for x in pezzi))); y=0
    for x in pezzi: f.paste(x,(0,y)); y+=x.height
    c.close()
    H=1900; n=(f.height+H-1)//H; fogli=[]
    for s in range(0,n,4):
        k=min(4,n-s); o=Image.new('RGB',(k*(f.width+14),H),'#8a93a5')
        for j in range(k): o.paste(f.crop((0,(s+j)*H,f.width,min(f.height,(s+j+1)*H))),(j*(f.width+14),0))
        p=f'{FOTO}/{i}-tutta-{s//4+1}.jpg'; o.save(p,quality=80); fogli.append(p)
    # le schermate, come le vede chi studia
    import schermi; schermi.PORTA=PORTA; F=[]; c,g=pagina(b,390,664); schermi.gioca(g,sigla(l),F,False,limite=200); c.close(); im=[]
    for x in F:
        y=Image.open(io.BytesIO(x)).convert('RGB')
        if not im or y.resize((40,70)).tobytes()!=im[-1].resize((40,70)).tobytes(): im.append(y)
    if len(im)>18: im=[im[round(j*(len(im)-1)/17)] for j in range(18)]
    W,Hh=300,511; o=Image.new('RGB',(6*W,((len(im)+5)//6)*Hh),'#8a93a5')
    for j,y in enumerate(im): o.paste(y.resize((W-6,Hh-6)),((j%6)*W+3,(j//6)*Hh+3))
    p=f'{FOTO}/{i}-schermate.jpg'; o.save(p,quality=82); fogli.append(p); print('\n'.join(fogli))
if CHE=='foto':
    with sync_playwright() as p:
        b=p.chromium.launch()
        for i in([int(x) for x in sys.argv[4:]] or [l['i'] for l in LEZ]): foto(b,i)
        b.close()
else:
    from concurrent.futures import ProcessPoolExecutor
    from multiprocessing import get_context
    solo=[int(x) for x in sys.argv[4:]] or [l['i'] for l in LEZ]
    with ProcessPoolExecutor(3,mp_context=get_context('fork')) as X:
        L=X.submit(leve); R=[x for r in X.map(prova,solo) for x in r]+L.result()
    print('\n'.join('GUAIO '+x for x in R)); print(f"{K} {C}: {len(solo)} lezioni giocate, {len(R)} guai"); male=male or R
sys.exit(bool(male))
