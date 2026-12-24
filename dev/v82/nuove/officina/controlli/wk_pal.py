# gioca la palestra e il caso con il motore di Safari. uso: xvfb-run /usr/bin/python3 controlli/wk_pal.py [larghezza=390] [altezza=664] [seme=7]
import sys,os,json; QUI=os.path.dirname(os.path.realpath(__file__)); SITO=os.path.normpath(os.path.join(QUI,'../../sito')); os.environ['CARTELLA']=SITO; os.environ['PORTA']='8871'; sys.path.insert(0,QUI); import wk; from wk import *
A=sys.argv[1:]; W=int(A[0]) if A else 390; ALT=int(A[1]) if len(A)>1 else 664; SEME=int(A[2]) if len(A)>2 else 7
s=open(os.path.join(QUI,'../collauda_palestra.py'),encoding='utf-8').read(); i=s.index('PAG="""')+7; PAG=s[i:s.index('"""',i)]
def pagina(self,vecchio=wk.H.do_GET):
    if not self.path.startswith('/prova.html'): return vecchio(self)
    b=PAG.encode(); self.send_response(200); self.send_header('Content-Type','text/html; charset=utf-8'); self.send_header('Content-Length',str(len(b))); self.end_headers(); self.wfile.write(b)
wk.H.do_GET=pagina
PRONTO="""(window.R=document.getElementById('o').shadowRoot,window.q=s=>R.querySelector(s),window.A=s=>[...R.querySelectorAll(s)],window.__err=window.__err??[],
 window.larga=()=>{const c=q('.lz-c'),L=[];if(c.scrollWidth-c.clientWidth>1)L.push('largo '+(c.scrollWidth-c.clientWidth));for(const e of A('.calcolo,.forme dd'))for(const k of e.querySelectorAll('.base'))if(k.getBoundingClientRect().right>e.getBoundingClientRect().right+3){L.push('formula fuori '+(k.closest('.katex').querySelector('annotation')?.textContent??'').slice(0,60));break}if(/undefined|NaN/.test(c.innerText))L.push('testo');return L},
 window.scrivi=v=>{if(q('.tas-t').hidden)q('.tas-c').click();const B=A('.tas-t button');B.find(b=>b.getAttribute('aria-label')==='Cancella tutto').click();for(const c of String(+v.toFixed(2)).replace('.',','))B.find(b=>b.textContent===c).click()},
 window.premi=t=>{const b=A('.lz-f button').find(b=>b.textContent.includes(t));b?.click();return !!b},1)"""
t=Telefono(W,ALT); bene=guai=0
def dici(*a):
    global guai; guai+=1; print('GUAIO',*a,flush=True)
for K in sorted(f[:-5] for f in os.listdir(SITO+'/palestra')):
    D=json.load(open(f'{SITO}/palestra/{K}.json',encoding='utf-8'))
    for id in [x['id'] for x in D['stampi']]+[None]:
        t.vai(U+f'prova.html?k={K}&che={"palestra" if id else "caso"}&apri={id or ""}&seme={SEME}')
        for _ in range(60):
            if t.js("!!document.getElementById('o')?.shadowRoot?.querySelector('.lz .lz-c .pagina')") is True: break
            t.aspetta(100)
        t.js(PRONTO); t.aspetta(250); n0=guai
        def giu(dove):
            for x in t.js('larga()') or []: dici(id or 'caso',dove,x)
        def risolvi(E):
            giu('testo'); t.js(f"(scrivi({E['ris']}),1)"); t.aspetta(80); giu('tastiera'); t.js("(q('.lz-f .cta').click(),1)"); t.aspetta(200); x=t.js("q('.lz-f').innerText")
            if 'Giusto' not in str(x): dici(id,'non passa',E['ris'],str(x)[:90])
            t.js("premi('Guarda il conto')"); t.aspetta(500); giu('soluzione')
        if id:
            E=t.js(f"esercizio(D.stampi.find(s=>s.id==='{id}'),{SEME})")
            if E['liv']==1:
                giu('testo'); k=[o[1] for o in E['opz']].index(1); t.js(f"(A('.opz').find(b=>b.innerText.includes({json.dumps(E['opz'][k][0])})).click(),1)"); t.aspetta(80); t.js("(q('.lz-f .cta').click(),1)"); t.aspetta(200); giu('giusta'); t.js("premi('Guarda il conto')"); t.aspetta(250); giu('soluzione')
            else: risolvi(E)
            if t.js(f"S['{id}']?.s")!=1: dici(id,'stato',t.js('S'))
        else:
            giu('copertina'); t.js("(q('.lz-f .cta').click(),1)"); t.aspetta(500)
            for i in range(len(D['caso']['domande'])): risolvi(t.js(f"esercizio(D.caso.domande[{i}],0)")); t.js("(q('.lz-f .cta').click(),1)"); t.aspetta(500)
            giu('fine')
            if t.js('S.caso?.n')!=len(D['caso']['domande']): dici('caso','stato',t.js('S'))
        if os.environ.get('FOTO'): t.foto(f"/tmp/wkp_{id or 'caso'}.png")
        bene+=guai==n0
print(bene,'a posto,',guai,'guai nel motore di Safari,',f'{W}x{ALT}',flush=True)
