"""Gli attrezzi della palestra. Uno stampo è un esercizio con i numeri vuoti: li riempie il motore (sito/stampi.js), con lo stesso linguaggio dei conti delle lezioni.

Nei testi {conto|formato}, nelle formule @conto|formato@. Formati in più per le percentuali: {r|il} {r|al} {r|del} mettono l'articolo giusto (il 4%, l'8%, lo 0,5%).
I conti intermedi si arrotondano come li scrive uno studente (arr), così ogni riga della soluzione torna anche con la calcolatrice in mano.

num:    lettera=(da, a, passo) oppure lettera=[valori possibili]
primo:  i numeri della prima volta, scelti a mano
se:     condizioni che i numeri devono rispettare
calc:   i conti, in ordine. L'ultimo si chiama ris: è la risposta
tol:    quanto può sbagliare chi scrive il numero e ha arrotondato
passi:  (titolo, testo, formula, unità dopo la formula) oppure (titolo, testo, [(che cos'è, formula, unità), ...]): una riga per ogni operazione
prova:  una frase, oppure (frase, righe) con le righe come nei passi
aiuto:  dict(conto, dice): dove non c'è una formula si prova un tasso (la x del conto) e si vede che cosa viene
altra:  la risposta rifatta per un'altra strada (in Python, senza la formula della soluzione): serve ai controlli, non arriva nell'app
u:      '€', '%' oppure 'volte' (con fm='n2': 15 volte, per P/E e P/B)
segno:  True se la risposta può essere negativa: allora si riconoscono anche gli errori con il segno meno
nuova:  True se la domanda cambia azienda: i conti delle domande prima non si vedono più
poi:    una frase da dire quando la risposta è giusta (nel caso lungo porta alla domanda dopo)
errori: (conto sbagliato, che cosa hai fatto e perché non va). Nei facili diventano le altre due risposte
"""
import json,os,re,sys
QUI=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,QUI)
from scrivi import T,ck,rata,residuo,va,tir
import math
STAMPI=[]; CASI=[]; LEGGI=[]; APPELLI=[]; DOVE=STAMPI
ALTRE={}   # la risposta di uno stampo rifatta per un'altra strada, in Python: la legge provastampi.py
def _n(v): return dict(da=v[0],a=v[1],ogni=v[2]) if isinstance(v,tuple) else list(v)
def _passi(P): return [[T(p[0]),T(p[1]),[[T(r[0]),r[1],r[2] if len(r)>2 else ''] for r in p[2]] if len(p)>2 and isinstance(p[2],list) else p[2] if len(p)>2 else None,p[3] if len(p)>3 else ''] for p in P]
# quanto vale oggi 1 € al mese (o all'anno) per n volte: la fila senza fine, meno la parte che viene dopo. Tre operazioni, una per riga, come nelle lezioni
def fattore(i,n,P='p',H='h',F='f'): return {P:f"arr(1/{i},6)",H:f"arr({P}/(1+{i})^{n},6)",F:f"arr({P}-{H},6)"}
def uno(i,n,P='p',H='h',F='f',che='al mese',per='mesi'):
    return [(f"1 € {che}, senza fine",rf"1\div@{i}|x@=@{P}|x@","€"),(f"la parte dopo {{{n}|n0}} {per}",rf"@{P}|x@\div@1+{i}|x@^{{@{n}|n0@}}=@{H}|x@","€"),(f"restano {{{n}|n0}} {per}",rf"@{P}|x@-@{H}|x@=@{F}|x@","€")]
def _v(k): return {a:b for a,b in k.items() if b is not None}
def veste(x,q,num=None,primo=None,se=None,calc=None): return _v(dict(x=T(x),q=T(q),num={a:_n(b) for a,b in num.items()} if num else None,primo=primo,se=se,calc=calc))
def stampo(id,liv,t,da,esame,vesti,num,primo,calc,passi,errori,prova,trucco,u='€',fm='e2',tol='0.02',se=(),forma=(),legenda=(),ind=None,aiuto=None,nota=None,poi=None,altra=None,segno=False,nuova=False):
    assert u in('€','%','volte'),f'{id}: la risposta può essere in €, in % o in volte'
    if altra: ALTRE[id]=altra
    DOVE.append(_v(dict(id=id,liv=liv,t=T(t),da=da,esame=T(esame) if esame else None,vesti=vesti,num={a:_n(b) for a,b in num.items()},primo=primo,se=list(se),calc=calc,u=u,fm=fm,tol=tol,passi=_passi(passi),
        forma=[[T(a),b] for a,b in forma],legenda=[[a,T(b)] for a,b in legenda],errori=[[a,T(b)] for a,b in errori],prova=T(prova) if isinstance(prova,str) else [T(prova[0]),[[T(r[0]),r[1],r[2] if len(r)>2 else ''] for r in prova[1]]],trucco=T(trucco),ind=T(ind) if ind else None,aiuto=dict(conto=aiuto['conto'],dice=T(aiuto['dice'])) if aiuto else None,poi=T(poi) if poi else None,nota=[T(nota[0]),*nota[1:]] if nota else None,segno=True if segno else None,nuova=True if nuova else None)))
def caso(t,x,foglio,parole,base,calc,domande,fine):
    """un documento e cinque domande collegate. base: i numeri del foglio; calc: i conti che servono a tutte le domande.
    domande: funzioni senza argomenti che chiamano stampo(...); fine: titolo, righe (voce, valore), schede (stile, titolo, testo)"""
    global DOVE
    DOVE=[]
    for d in domande: d()
    D,DOVE=DOVE,STAMPI
    for d in D: d['primo']=base; d['calc']={**calc,**d['calc']}
    CASI.append(dict(t=T(t),x=T(x),foglio=dict(finto=T(foglio['finto']),titolo=T(foglio['titolo']),numero=T(foglio['numero']),sotto=T(foglio['sotto']),righe=[[T(r[0]),T(r[1]),*r[2:]] for r in foglio['righe']],piccolo=T(foglio['piccolo'])),parole=[[T(a),T(b)] for a,b in parole],base=base,calc=calc,domande=D,
        fine=dict(titolo=T(fine['titolo']),righe=[[T(a),T(b)] for a,b in fine['righe']],schede=[[c,T(a),T(b)] for c,a,b in fine['schede']])))
def leggi(titolo,dove,x,url): LEGGI.append([T(titolo),T(dove),T(x),url])
def appello(titolo,x,esercizi,teoria,minuti=40):
    """la prova d'esame del capitolo: numeri nuovi ogni volta, un orologio, nessun aiuto, il voto in trentesimi.
    esercizi: da due a otto tocca(…) di ateneo.py, con due o tre domande legate ciascuno. A ogni compito ne escono tre, 8 punti l'uno: la prima volta i primi tre, poi a caso
    teoria:   da due a dieci chiede(…) di ateneo.py, da lezioni diverse. A ogni compito ne escono due, 3 punti l'una: chi studia le corregge da solo con l'elenco dei punti"""
    assert 2<=len(esercizi)<=8 and 2<=len(teoria)<=10 and all(2<=len(e['parti'])<=4 for e in esercizi),'appello: da due a otto esercizi con due-quattro domande, e da due a dieci domande di teoria'
    assert all(d.get('da') for d in teoria) and len({d['da'] for d in teoria})>1,'appello: ogni domanda di teoria dice da quale lezione viene (da=…), e le lezioni sono almeno due'
    APPELLI.append(dict(titolo=T(titolo),x=T(x),minuti=minuti,esercizi=[dict(titolo=e['titolo'],parti=e['parti']) for e in esercizi],teoria=list(teoria)))
def costruisci(f):
    "legge un file della palestra e restituisce i dati per il sito"
    global DOVE
    STAMPI.clear(); CASI.clear(); LEGGI.clear(); APPELLI.clear(); DOVE=STAMPI
    exec(compile(open(f,encoding='utf-8').read(),f,'exec'),{'__name__':'palestra'})
    liv=[s['liv'] for s in STAMPI]; assert [liv.count(k) for k in(1,2,3)]==[4,4,4],liv; assert len(CASI)==1 and len(CASI[0]['domande'])==5 and len(LEGGI)==2
    return dict(stampi=list(STAMPI),caso=CASI[0],leggi=list(LEGGI),**({'appello':APPELLI[0]} if APPELLI else {}))
