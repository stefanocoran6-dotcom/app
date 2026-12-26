"""Gioca la palestra e il caso lungo come uno studente, nell'app vera (apri.js), e segnala errori.
uso: collauda_palestra.py [larghezza=390] [altezza=664] [motore=chromium|webkit] [semi=0,7,99] [foto]
Per ogni esercizio: scrive ogni errore riconosciuto e controlla che la frase sia quella giusta, chiede tutti i passi, scrive la risposta, apre la soluzione."""
import json,os,sys,subprocess
QUI=os.path.dirname(os.path.realpath(__file__)); sys.path.insert(0,QUI); SITO=os.path.normpath(os.path.join(QUI,'..','sito'))
from concurrent.futures import ProcessPoolExecutor
from foto import server; from playwright.sync_api import sync_playwright
A=sys.argv[1:]; W=int(A[0]) if A else 390; H=int(A[1]) if len(A)>1 else 664; MOT=A[2] if len(A)>2 else 'chromium'; SEMI=[int(x) for x in (A[3] if len(A)>3 else '0,7,99').split(',')]
PORTA=8300+W%97*4+(400 if MOT=='webkit' else 0)
PAG="""<!doctype html><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"><style>html,body{margin:0;height:100%}</style><div id=o></div><script type=module>
import {allena} from './apri.js';import {esercizio} from './stampi.js';window.esercizio=esercizio;window.S={};const q=new URLSearchParams(location.search);window.D=await(await fetch('palestra/'+q.get('k')+'.json')).json();const[k,c]=q.get('k').split('-');
allena(document.getElementById('o'),{corso:k,area:'basi',capitolo:+c,che:q.get('che'),stato:q.get('seme')>0&&q.get('apri')?{[q.get('apri')]:{n:0,s:0,p:1}}:{},seme:()=>+q.get('seme'),apri:q.get('apri')||undefined,segna:(id,x)=>S[id??'caso']=x,chiedi:c=>window.CHIEDI=c,esci:()=>window.USCITO=1});
</script>"""
JS="s=>document.getElementById('o').shadowRoot.querySelector(s)"
# il lavoro si divide in mazzi, uno per processo: ognuno ha il suo browser e la sua porta
def lavori(): return [(K,id,n) for K in sorted(f[:-5] for f in os.listdir(SITO+'/palestra')) for id,n in [(s['id'],n) for s in json.load(open(f'{SITO}/palestra/{K}.json',encoding='utf-8'))['stampi'] for n in SEMI]+[(None,0)]]
def gioca(k,mazzo):
    P=PORTA+k; guai=[]; giocati=0; sv=server(P,SITO)
    with sync_playwright() as p:
        b=getattr(p,MOT).launch()
        if True:
            for K,id,seme in mazzo:
                D=json.load(open(f'{SITO}/palestra/{K}.json',encoding='utf-8'))
                c=b.new_context(viewport={'width':W,'height':H},reduced_motion='reduce',locale='it-IT',has_touch=True); g=c.new_page(); g.set_default_timeout(3000); err=[]
                g.on('pageerror',lambda e:err.append('ERR '+str(e)[:200])); g.on('console',lambda m:err.append('CON '+m.text[:200]) if m.type=='error' else None)
                g.route('**/prova.html*',lambda r:r.fulfill(body=PAG,content_type='text/html'))
                def no(*a): guai.append((K,id or 'caso',seme,*a))
                q=lambda s,**k:g.locator(s,**k)
                def guarda(dove):
                    x=g.evaluate("""()=>{const r=document.getElementById('o').shadowRoot,c=r.querySelector('.lz-c'),L=[];if(c.scrollWidth-c.clientWidth>1)L.push('largo '+(c.scrollWidth-c.clientWidth));
                      const f=r.querySelector('.lz-f');if(f&&f.scrollWidth-f.clientWidth>1)L.push('piede largo');for(const e of r.querySelectorAll('.katex-error'))L.push('KATEX '+e.textContent);
                      for(const e of r.querySelectorAll('.calcolo,.forme dd,.lettere dt,.lettere dd')){const b=e.getBoundingClientRect();for(const k of e.querySelectorAll('.base')){const z=k.getBoundingClientRect();if(z.right>b.right+3||z.right>innerWidth-6){L.push('formula fuori '+Math.round(z.right-b.right)+' '+e.className+' '+(k.closest('.katex').querySelector('annotation')?.textContent??'').slice(0,60));break}}}
                      const t=c.innerText;if(/undefined|NaN|\\[object|\\{[A-Za-z]/.test(t))L.push('testo '+t.match(/.{0,30}(undefined|NaN|\\[object|\\{[A-Za-z]).{0,30}/)[0]);return L}""")
                    for y in x: no(dove,y)
                def scrivi(v):
                    # la tastiera a schermo, un tasto alla volta
                    if g.evaluate("document.getElementById('o').shadowRoot.querySelector('.tas-t')?.hidden"): q('.tas-c').click()
                    q('.tas-t button[aria-label="Cancella tutto"]').click()
                    for ch in f'{v:.2f}'.rstrip('0').rstrip('.'): q('.tas-t').get_by_role('button',name=',' if ch=='.' else ch,exact=True).click()
                def cta(): q('.lz-f .cta').click(timeout=4000); g.wait_for_timeout(40)
                def quieto(t): q('.lz-f .quieti button',has_text=t).first.click(timeout=4000); g.wait_for_timeout(40)
                pul=lambda t:' '.join(t.replace('\u00a0',' ').split())
                def esame(E):
                    guarda('testo'); 
                    for e in E['errori']:
                        if abs(round(e['v'],2)-E['ris'])<=E['tol']: continue
                        scrivi(e['v']); cta(); t=pul(q('.lz-f').inner_text())
                        if 'Non ancora' not in t: no('errore preso per giusto',e['v'])
                        elif pul(e['x']) not in t and not any(pul(o['x']) in t for o in E['errori']): no('errore non riconosciuto',e['v'],t[:120])
                        guarda('sbagliata'); cta()
                    scrivi(E['ris']*3.217+11); cta(); t=q('.lz-f').inner_text(); 
                    if 'Non ancora' not in t: no('numero a caso preso per giusto')
                    cta(); n=len(E['passi'])
                    for i in range(n-1): quieto('passo'); guarda('passo')
                    if q('.lz-c .passetti li').count()!=n-1: no('passi visti',q('.lz-c .passetti li').count(),n-1)
                    scrivi(E['ris']); cta(); t=q('.lz-f').inner_text()
                    if 'Adesso sì' not in t: no('la risposta giusta non passa',E['ris'],t[:100])
                    guarda('giusta'); quieto('Guarda il conto'); guarda('soluzione')
                    if E['detto'] not in q('.lz-c').inner_text(): no('la soluzione non dice',E['detto'])
                try:
                    g.goto(f'http://127.0.0.1:{P}/prova.html?k={K}&che={"palestra" if id else "caso"}&apri={id or ""}&seme={seme}'); q('.lz .lz-c .pagina').wait_for(timeout=9000); g.wait_for_timeout(120)
                    if id:
                        E=g.evaluate("([id,n])=>esercizio(D.stampi.find(s=>s.id===id),n)",[id,seme])
                        if pul(E['q']) not in pul(q('.lz-c').inner_text()): no('non è l’esercizio atteso')
                        if E['liv']==1:
                            guarda('testo'); q('.lz-f .tas-c').click(); guarda('calcolatrice')
                            d=g.evaluate("()=>{const r=document.getElementById('o').shadowRoot,d=r.querySelector('.lz-c .dom').getBoundingClientRect(),c=r.querySelector('.lz-c').getBoundingClientRect();return[d.top-r.querySelector('.lz-b').getBoundingClientRect().bottom,c.bottom-d.bottom]}")
                            if min(d)<-1: no('con la calcolatrice aperta la domanda non si vede tutta',d)
                            quieto('Dammi un passo'); guarda('passo')
                            for o in [o for o in E['opz'] if not o[1]]:
                                q('.opz',has_text=o[0]).first.click(); cta(); 
                                if pul(o[2]) not in pul(q('.lz-f').inner_text()): no('spiegazione diversa',o[0])
                                cta()
                            q('.opz:not(:disabled)').first.click(); cta(); guarda('giusta'); quieto('Guarda il conto'); guarda('soluzione')
                        else: esame(E)
                        s=g.evaluate("S"); 
                        if s.get(id,{}).get('n')!=1 or s[id]['s']!=0: no('stato',s)
                        quieto('Torna agli esercizi'); guarda('elenco')
                        if q('.eserc i.meta').count()!=1: no('elenco: segni',q('.eserc i.meta').count())
                    else:
                        guarda('copertina'); cta()
                        for i,s in enumerate(D['caso']['domande']): E=g.evaluate("i=>esercizio(D.caso.domande[i],0)",i); esame(E); cta()
                        guarda('fine')
                        if g.evaluate("S.caso.n")!=len(D['caso']['domande']): no('stato del caso',g.evaluate("S"))
                    giocati+=1
                except Exception as e: no('ECCEZIONE',str(e)[:260])
                if err: no('errori',sorted(set(err))[:3])
                c.close()
        b.close()
    return giocati,guai
def main(N=4):
    L=lavori(); L.sort(key=lambda x:x[1] is not None) # il caso lungo è il più lento: parte per primo
    with ProcessPoolExecutor(N) as E: R=[f.result() for f in [E.submit(gioca,k,L[k::N]) for k in range(N)]]
    guai=[g for _,G in R for g in G]
    for x in guai[:40]: print('GUAIO',*x)
    print(f'{sum(n for n,_ in R)} giocati su {len(L)}, {len(guai)} guai, {W}x{H} {MOT}'); return bool(guai)
if __name__=='__main__': sys.exit(main())
