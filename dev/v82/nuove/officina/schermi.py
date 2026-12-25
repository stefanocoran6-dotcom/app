# schermi.py: gioca una lezione come uno studente e fotografa ogni schermata. uso: schermi.py ba1-1-3 [sbaglia]
import os,sys
QUI=os.path.dirname(os.path.abspath(__file__)); SITO=os.path.normpath(os.path.join(QUI,'..')) if os.path.exists(os.path.join(QUI,'..','index.html')) else os.path.normpath(os.path.join(QUI,'..','sito')); sys.path.insert(0,QUI)
import sys
from foto import server; from playwright.sync_api import sync_playwright; from PIL import Image
import io,json
def gioca(g,les,foto=None,sbaglia=False,pulito=True,limite=60):
    base='http://127.0.0.1:%d/index.html'%PORTA
    if pulito: g.goto(base); g.evaluate("localStorage.clear()")
    g.goto(base+'#corsi'); g.wait_for_timeout(120); g.goto(base+'#prova-'+les); g.wait_for_selector('.lz .lz-f .cta,.lz .tessera',timeout=8000)
    g.evaluate("async l=>{const[k,c,i]=l.split('-');const K=k[0].toUpperCase()+k.slice(1);const D=await(await fetch('testi/'+K+'.json')).json();const N=[];const v=o=>{if(o&&typeof o==='object'){if(typeof o.num==='number')N.push(o.num);Object.values(o).forEach(v)}};const les=D.find(x=>x.cap==c&&x.i==i);v(les);window.__num=N;window.__patto=les.passi.find(p=>p.k==='patto');window.__n=window.__k=window.__j=window.__m=0;window.__tv={};const t=les.passi.find(p=>p.k==='tocca');if(t){const{esercizio}=await import('./stampi.js');window.__tocca=t.parti.map(x=>{const E=esercizio(x,0);return{ris:E.ris,no:E.errori[0]?.v}})}}",les)
    visti=[]; k=0
    while k<limite:
        k+=1; g.wait_for_timeout(60)
        if foto is not None: foto.append(g.screenshot(type='jpeg',quality=80))
        s=g.evaluate(r"""(sb)=>{const q=s=>document.querySelector(s),A=s=>[...document.querySelectorAll(s)];const c=q('.lz-c'),f=q('.lz-f');if(!c)return'uscito';
          const larga=c.scrollWidth-c.clientWidth;if(larga>1)console.error('LARGA '+larga+' '+c.className);
          const strane=c.innerText.match(/(?<![\d,.])(?:\d{1,3}(?:\.\d{3})+|\d{4,})(?:,\d+)?\s?%/);if(strane)console.error('PERCENTO '+strane[0]);
          for(const e of A('.lz .katex-error'))console.error('KATEX '+e.textContent);
          const cta=f.querySelector('.cta'),stato=c.className+' | '+(cta?cta.textContent:'')+' | '+f.className;
          if(c.classList.contains('fine'))return'fine';
          for(const k of A('.lz-c .tessera .katex-html,.lz-c .dm .katex-html,.lz-c .tesi-f .katex-html,.lz-c .ip-f .katex-html')){const B=[...k.querySelectorAll(':scope>.base')].map(b=>b.getBoundingClientRect()).filter(r=>r.width),v=k.closest('.tessera,.dm,.tesi-f,.ip-f').getBoundingClientRect();if(B.length&&Math.max(...B.map(r=>r.right))-v.right>3)console.error('TAGLIATA '+Math.round(Math.max(...B.map(r=>r.right))-v.right)+' px: '+(k.closest('.katex').querySelector('annotation')?.textContent??'').slice(0,80))}
          // il compito rifatto con altri numeri non finisce mai: un giro basta
          if(cta&&/^Rifallo con altri numeri/.test(cta.textContent)){[...f.querySelectorAll('.quieti button')].find(b=>/Vai avanti/.test(b.textContent)).click();return'vado avanti'}
          // il numero si scrive con la tastiera; chi sbaglia scrive prima un errore vero
          if(f.querySelector('.tast')&&cta?.disabled){const k=Math.max(0,'abcdefgh'.indexOf((/Domanda (\w) /.exec(c.querySelector('.cartello')?.textContent??'')??[])[1]??'a')),R=window.__tocca[k],n=window.__tv[k]=(window.__tv[k]??0)+1,v=sb&&n===1&&R.no!=null?R.no:R.ris;for(const x of String(+v.toFixed(6)))document.dispatchEvent(new KeyboardEvent('keydown',{key:x,bubbles:true}));return'scrivo '+k}
          // l'orale: prima si spunta quello che si è detto, poi si legge la risposta
          const sp=A('.lz-c .scala input:not(:checked)');if(sp.length&&cta&&/^Leggi una risposta/.test(cta.textContent)&&(!sb||!A('.lz-c .scala input:checked').length)){sp[0].click();return'spunto'}
          const L=window.__l;
          if(cta&&!cta.disabled&&!/Controlla|Conferma/.test(cta.textContent)){cta.click();return stato}
          // stima
          const r=c.querySelector('.stima input:not(:disabled)');if(r&&cta&&/Conferma/.test(cta.textContent)){if(cta.disabled){r.value=(+r.min+ +r.max)/2;r.dispatchEvent(new Event('input',{bubbles:true}));return'muovo'}cta.click();return stato}
          if(cta&&/Controlla|Conferma/.test(cta.textContent)){if(!cta.disabled){cta.click();return stato}const O=A('.lz-c .opz:not(:disabled)');const n=window.__n=(window.__n||0)+1;O[sb?n%O.length:0].click();return'scelgo'}
          // giochi
          const te=c.querySelector('.tela');if(te&&cta&&cta.disabled){Element.prototype.setPointerCapture=()=>{};const z=(te.querySelector('svg')??te).getBoundingClientRect(),o={clientX:z.left+z.width*.9,clientY:z.top+z.height*.45,pointerId:1,bubbles:true};te.dispatchEvent(new PointerEvent('pointerdown',o));te.dispatchEvent(new PointerEvent('pointerup',o));return'sposto'}
          // la trattativa: chi sbaglia prima fa perdere la pazienza a Marco, poi arriva al suo limite
          const pt=c.querySelector('[data-patto]');if(pt){const P=window.__patto,L=P.limiti[+pt.dataset.patto],n=window.__m=(window.__m||0)+1,ok=!sb||n>P.pazienza+2,leva=(k,v)=>{const x=c.querySelector(`input[aria-label="${P.leve[k].nome}"]`);x.value=v;x.dispatchEvent(new Event('input',{bubbles:true}))},tasto=(k,v)=>{const B=[...c.querySelectorAll(`[aria-label="${P.leve[k].nome}"] button`)][P.leve[k].opz.indexOf(v)];B.disabled||B.click()};
            if(ok){leva('a',L.a);leva('r',L.r);tasto('n',L.n);tasto('q',L.q)}else{leva('r',P.leve.r.min+P.leve.r.step*n*3);tasto('n',P.leve.n.opz[n%4]);tasto('q',P.leve.q.opz[n%3])}return'tratto'}
          const lev=c.querySelector('.leva input[type=range]');const sg=A('.lz-c .segmenti:not(.lettere-n) button');
          if(lev||sg.length){const R=A('.lz-c .leva input[type=range]');const n=window.__k=(window.__k||0)+1;for(const x of R){const p=(n%41)/40;x.value=+x.min+Math.round(p*(x.max-x.min)/x.step)*x.step;x.dispatchEvent(new Event('input',{bubbles:true}))}if(sg.length)sg[Math.floor(n/ (R.length?41:1))%sg.length].click();return'leva'}
          const la=A('.lz-c .lanci button');if(la.length){la.at(-1).click();return'lancio'}
          const ns=A('.lz-c input.scrivi:not(:disabled)');if(ns.length){const x=ns.at(-1);window.__j=(window.__j||0)+1;x.value=String(window.__num[window.__j%window.__num.length]).replace('.',',');x.dispatchEvent(new Event('input',{bubbles:true}));const bt=x.parentElement.querySelector('button')||x.closest('div').querySelector('button');bt&&bt.click();return'scrivo'}
          const b=A('.lz-c .scene button:not(:disabled),.lz-c .tessera:not(:disabled),.lz-c .chips button:not(:disabled),.lz-c .indizi button:not(:disabled),.lz-c .ip:not(:disabled),.lz-c .busta:not(.via):not(.aperta),.lz-c .piccolo');
          if(b.length){window.__r=((window.__r||12345)*48271)%2147483647;b[window.__r%b.length].click();return'gioco '+b.length}
          return'fermo '+stato}""",sbaglia)
        visti.append(s)
        if s in('fine','uscito') or s.startswith('fermo'): break
        if s=='leva' and foto is not None and len(visti)>1 and visti[-2]=='leva': foto.pop()
    return visti
PORTA=8770
if __name__=='__main__':
    sv=server(PORTA); err=[]
    with sync_playwright() as p:
        b=p.chromium.launch(); c=b.new_context(viewport={'width':390,'height':844},device_scale_factor=1,reduced_motion='reduce'); g=c.new_page(); g.on('pageerror',lambda e:err.append(str(e))); g.on('console',lambda m:err.append(m.text) if m.type=='error' else None)
        F=[]; v=gioca(g,sys.argv[1],F,len(sys.argv)>2 and sys.argv[2]=='sbaglia'); print(v[-3:],len(F)); print('errori',err[:8])
        im=[Image.open(io.BytesIO(x)) for x in F]; pr=[]; 
        for x in im:
            if not pr or x.resize((40,80)).tobytes()!=pr[-1].resize((40,80)).tobytes(): pr.append(x)
        MAXF=int(sys.argv[3]) if len(sys.argv)>3 else 14
        if len(pr)>MAXF: pr=pr[:MAXF//2]+pr[-(MAXF-MAXF//2):]
        n=len(pr); col=7; W,H=300,649; out=Image.new('RGB',(col*W,((n+col-1)//col)*H),'#888')
        for i,x in enumerate(pr): out.paste(x.resize((W-6,H-6)),((i%col)*W+3,(i//col)*H+3))
        out.save('/tmp/s.jpg',quality=84); print(out.size,n); b.close()
