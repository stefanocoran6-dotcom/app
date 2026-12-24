import json,sys
def c(o,n):
    s=json.dumps(o,ensure_ascii=False).replace('\xa0',' ').replace('\u202f',' ').replace('\\\\','\\').replace('"',''); return s if len(s)<n else s[:n]+'…'
for k in ('Ba1','Ba2','Nu1','Nu2'):
    for l in json.load(open(f'/home/claude/app/dev/v82/nuove/sito/testi/{k}.json')):
        s=f"{k}-{l['cap']}-{l['i']}"
        if not any(s==f or s.startswith(f+'-') for f in sys.argv[1:]): continue
        P={p['k']:p for p in l['passi']}; a,d,m,q,f=P['stima'],P['disegno'],P['mani'],P['domanda'],P['formula']; T=lambda t:(t or '').replace('\xa0',' ')
        print(f"\n===== {s}\nSTIMA: {T(a.get('x'))} | {T(a['q'])} | {T(c([o if isinstance(o,str) else o for o in a['opz']],400)) if a.get('opz') else ''} → {a['giusto']} {a.get('unita') or ''} | {T(a.get('dopo'))}")
        print('FIG:',c(d['fig'],620)); print('GUARDA:',T(d.get('x')),'//',T(d.get('altro')))
        z={x:y for x,y in m.items() if x not in('k','att','fatto','x','ob','meta')}
        print('MANI:',m['meta'],'|',c(z,900)); print('FATTO:',T(m['fatto']))
        for n,z in (('DOM',q),('TOSTA',l.get('tosta')),('PIANA',l.get('piana'))):
            if z: print(n+':',T(z['q']),'|',' / '.join(('✓ ' if o[1] else '')+T(o[0])+('' if o[1] else ' ('+T(o[2])+')') for o in z['opz']),'| ok:',T(z.get('giusto')))
        print('NOME:',f['nome'],'|',T(f['x']),'|',c([r[1] for r in f.get('righe',[])],260))
