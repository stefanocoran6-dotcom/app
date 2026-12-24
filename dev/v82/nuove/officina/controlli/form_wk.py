# la lezione nella prova con il motore di Safari, senza rete: le formule devono usare la libreria e i caratteri dell'app
import sys,os,json; os.environ['CARTELLA']='/home/claude/anteprima'; os.environ['PORTA']='8868'; sys.path.insert(0,"/home/claude/cc/officina/controlli")
s=open('/home/claude/cc/officina/controlli/wk.py').read(); s=s[:s.index('\nif __name__')] if '\nif __name__' in s else s
s=s.replace("""b.replace(b'https://cdn.jsdelivr.net/npm/katex@0.16.9/',b'/_katex/')""","b"); exec(s)
VEDI="(()=>{const o=[...document.querySelectorAll('.o-app *')].filter(e=>e.shadowRoot);const e=o.at(-1);return e?e.shadowRoot:null})()"
t=open('/home/claude/cc/officina/schermi.py',encoding='utf-8').read(); i=t.index('s=g.evaluate(r"""')+len('s=g.evaluate(r"""'); PASSO=t[i:t.index('""",sbaglia)',i)]
T=Telefono(393,634); U='http://127.0.0.1:8868/'; T.vai(U); T.aspetta(3500)
T.js("(window.__err=[],window.onerror=m=>{window.__err.push(String(m).slice(0,160))},1)")
def premi(x): return T.js("(()=>{const b=[...document.querySelectorAll('button')].find(e=>e.textContent.trim()==="+json.dumps(x)+");b&&b.click();return !!b})()")
print('Conferma',premi('Conferma')); T.aspetta(1500); print('Continua',premi('Continua')); T.aspetta(3000)
print('apre',T.js("(()=>{const R="+VEDI+";const b=R.querySelector('.piede .vai,.piede button');b.click();return b.textContent.slice(0,60)})()")); T.aspetta(2500)
print('katex',T.js("performance.getEntriesByType('resource').map(e=>e.name).filter(x=>/katex/i.test(x)).map(x=>x.replace(/^.*\\/(?=[^/]*\\/[^/]*$)/,''))"),T.js("typeof self.katex"))
k=0; visti=[]
for n in range(160):
    w=T.js("(()=>{const R="+VEDI+";const f=function(document){return ("+PASSO+")(false)};return f(R)})()"); visti.append(w); T.aspetta(120)
    c=T.js("(()=>{const R="+VEDI+";const q=R&&R.querySelector('.lz-c');return q?[q.className,!!R.querySelector('.katex'),R.querySelector('.lz .lz-b')?.innerText?.slice(0,40)]:null})()")
    if c and c[1] and k<4: T.aspetta(700); T.foto(f'/tmp/fw{k}.png'); print(n,c); k+=1
    if w in('fine','uscito') or str(w).startswith(('fermo','ERR')): break
print(visti[-3:],len(visti)); print('caratteri',T.js("[...document.fonts].filter(f=>/KaTeX/.test(f.family)).map(f=>f.family+' '+f.status)")); print('errori',T.js("window.__err"))
