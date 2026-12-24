"""Le spiegazioni: approfondite e semplici, come quando qualcuno te lo spiega bene di persona.
Ordine: di che cosa parliamo (ogni parola tecnica si spiega sul posto), il conto un passo alla volta (ogni numero dice da dove esce),
perché succede, la regola, l'errore più comune, un trucco per ricordarlo, un altro esempio.
Frasi corte e intere. Niente battute, niente domande retoriche, niente paragoni presi da fuori.

S(lezione,
  t  = titolo della spiegazione,
  p  = passi: (titoletto, frasi, conto, parte del disegno da accendere),
  q  = quindi: la regola,
  err, tr = l'errore più comune, un trucco per ricordarlo,
  e  = un altro esempio, con numeri tondi,
  fatto = che cosa hai visto nell'esercizio,
  ok, no, ind        = la domanda: perché è giusta, perché le altre no (chiave: l'inizio della risposta), l'indizio,
  tok, tno, tind     = la domanda difficile,
  pok, pno           = la domanda più corta,
  nome               = la definizione,
  r                  = {numero della riga dell'esercizio: perché})"""
D={}
def S(l,**k):
    assert l not in D,l; D[l]=k
import glob,os,runpy
def carica():
    for f in sorted(glob.glob(os.path.dirname(os.path.abspath(__file__))+'/chiare/*.py')): runpy.run_path(f,init_globals={'S':S})
    return D
def _opz(q,no,s):
    if not no: return
    for a,b in no.items():
        z=[o for o in q['opz'] if not o[1] and o[0].replace('\xa0',' ').startswith(a)]
        assert len(z)==1,(s,a,[o[0] for o in q['opz']]); z[0][2]=b
def applica(l,T):
    s=f"{l['corso']}-{l['cap']}-{l['i']}"; k=D.get(s)
    if not k: return False
    P={p['k']:p for p in l['passi']}; d,m,q,f=P['disegno'],P['mani'],P['domanda'],P['formula']
    d['titolo']=T(k['t']); assert all(len(x) in(3,4) for x in k['p']),s; d['passi']=[[T(z) if isinstance(z,str) else z for z in x] for x in k['p']]; d['quindi']=T(k['q'])
    for a,b in(('e','facile'),('err','errore'),('tr','trucco')):
        if k.get(a): d[b]=T(k[a])
    for c in('rally','x','altro'): d.pop(c,None)
    if k.get('ft'): d['fig']['tit']=T(k['ft'])
    if k.get('fatto'): m['fatto']=T(k['fatto'])
    if k.get('fp'): m['passi']=[[T(t),T(x)] for t,x in k['fp']]  # da dove escono i numeri dell'esercizio
    for a,z in(('',q),('t',l.get('tosta')),('p',l.get('piana'))):
        if not z: continue
        if k.get(a+'ok'): z['giusto']=T(k[a+'ok'])
        if k.get(a+'ind'): z['indizio']=T(k[a+'ind'])
        _opz(z,{x:T(y) for x,y in (k.get(a+'no') or {}).items()},s+' '+a)
        # i passaggi della soluzione: dp per la domanda, tp per quella difficile, pp per quella corta
        if k.get((a or 'd')+'p'): z['passi']=[[T(t),T(x)] for t,x in k[(a or 'd')+'p']]
    if k.get('nome'): f['x']=T(k['nome'])
    for n,t in (k.get('r') or {}).items():
        R=m.get('scene') or (m.get('indizi') or {}).get('righe'); assert R,(s,'righe'); R[n-1][-1]=T(t)
    if k.get('altro'): k['altro'](l,T)
    return True
