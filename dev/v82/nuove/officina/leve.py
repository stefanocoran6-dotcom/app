# leve.py: ogni leva deve partire falsa, diventare vera nel punto scritto e non esserlo quasi ovunque
import os,sys
QUI=os.path.dirname(os.path.abspath(__file__)); SITO=os.path.normpath(os.path.join(QUI,'..')) if os.path.exists(os.path.join(QUI,'..','index.html')) else os.path.normpath(os.path.join(QUI,'..','sito')); sys.path.insert(0,QUI)
import json,glob,sys; from foto import server; from playwright.sync_api import sync_playwright
sv=server(8799); T=[]
for f in sorted(glob.glob(SITO+'/testi/*.json')): T.append(f.split('/')[-1])
with sync_playwright() as p:
    b=p.chromium.launch(); g=b.new_page(); g.goto('http://127.0.0.1:8799/index.html'); 
    for t in T:
        r=g.evaluate("""async t=>{const{calcola}=await import('./motore.js');const D=await(await fetch('testi/'+t)).json(),out=[];
          const giro=(l,L)=>{const C=L.comandi??[{id:'x',min:L.min,max:L.max,step:L.step,da:L.da}];const calc=L.calc??{};const val=v=>{const c={...v};for(const[k,e]of Object.entries(calc))c[k]=calcola(e,c);return calcola(L.ok,c)};
            const da=Object.fromEntries(C.map(c=>[c.id??'x',c.da??c.opz?.[0]?.[1]??c.min]));const nome=l.corso+'.'+l.cap+'.'+l.i;
            if(val(da))out.push(nome+': vera già alla partenza');
            const a=typeof L.a==='object'?{...da,...L.a}:{...da,x:L.a,[C[0].id??'x']:L.a};if(!val(a))out.push(nome+': falsa nel punto scritto '+JSON.stringify(a));
            let v=0,n=0;const prova=(i,s)=>{if(i===C.length){n++;if(val(s))v++;return}const c=C[i];const P=c.opz?c.opz.map(o=>o[1]):Array.from({length:Math.round((c.max-c.min)/c.step)+1},(_,k)=>c.min+k*c.step);for(const x of P.length>60?P.filter((_,k)=>k%Math.ceil(P.length/60)===0):P)prova(i+1,{...s,[c.id??'x']:x})};
            try{prova(0,{})}catch(e){out.push(nome+': '+e.message)}
            if(n&&v/n>.6)out.push(nome+': vera in '+v+' posizioni su '+n)};
          for(const l of D)for(const p of l.passi)for(const q of[p,...(p.parti??[])])if(q.leva&&typeof q.leva==='object'&&q.leva.ok)try{giro(l,q.leva)}catch(e){out.push(l.corso+'.'+l.cap+'.'+l.i+': '+e.message)}
          return out}""",t)
        for x in r: print(x)
    b.close()
print('leve controllate')
