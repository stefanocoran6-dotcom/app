import os
# I sedici argomenti della città: che cosa esce toccando un simbolo bianco.  python3 argomenti.py → argomenti.json
# Titoli, capitoli, minuti e prerequisiti vengono dall'app (corsi.json); luoghi e storie da simboli/testi.py; qui si scrivono solo cartello, domanda e «Alla fine sai».
import json,sys
S=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/'
sys.path.insert(0,S+'simboli')
from testi import T
A=json.load(open(S+'lavoro/corsi.json',encoding='utf-8'))
C={c['k']:{**c,'materia':m['nome']} for a in A for m in a['mat'] for c in m['corsi']}
# corso: cartello, domanda di tutti i giorni, tre cose che alla fine sai
X={
'Ba1':('I miei soldi','Perché a fine mese non resta mai niente?',['Dove vanno i tuoi soldi, e come metterne via un po’','Quanto costa davvero un prestito o un mutuo','Come difenderti da imprevisti e truffe']),
'Ba2':('Prima di investire','Ho qualche risparmio fermo: e adesso?',['Che cosa sono azioni, obbligazioni e fondi','Quanto rischi, e quanto ti costa investire','Perché le notizie di economia toccano i tuoi soldi']),
'Nu1':('Numeri','Meglio 100 euro oggi o 110 fra un anno?',['Quanto vale oggi un euro che arriva domani','Quanto hai guadagnato, e con quanto rischio','Come capire se chi ha guadagnato è bravo o fortunato']),
'Az1':('Azioni','Compro un’azione: che cosa diventa mio?',['Che cosa ti spetta da socio, e che cosa no','Come capire se un’azione costa tanto o poco','Come si compra, e come vedere se è andata bene']),
'Ob1':('Obbligazioni','Se presto mille euro, quanti me ne tornano?',['Che cos’è un’obbligazione, e quanto ti rende','Perché il suo prezzo sale e scende nel tempo','Che cosa rischi se chi ti deve i soldi non paga']),
'Fo1':('Fondi ed ETF','Come compro cento aziende in una volta sola?',['Che cos’è un ETF, e che cosa c’è dentro','Quanto costa un fondo, spese nascoste comprese','Come sceglierlo, e che cosa può andare storto']),
'De1':('Derivati','Posso bloccare oggi il prezzo di domani?',['Che cos’è un derivato: un patto di oggi sul prezzo di domani','Come ci si protegge da un prezzo che cambia','Quanto costa farlo, e perché']),
'Al1':('Altri investimenti','Case, grano, cripto: che cosa sto comprando?',['Da dove arrivano i soldi che ti promettono','Come puoi investirci, e quanto ti costa','Quanti soldi puoi permetterti di bloccare']),
'Bi1':('Bilanci','Un’azienda dice che guadagna: è vero?',['Quanto resta all’azienda, tolte tutte le spese','Perché si può guadagnare e restare senza soldi','Dove guardare quando i numeri non tornano']),
'Fi1':('Aziende','Una fabbrica nuova: come si decide se conviene?',['Quando un investimento conviene all’azienda','Se è meglio fare debiti o cercare soci','Quanta parte dei guadagni dare ai soci']),
'Po1':('Portafoglio','Perché non mettere tutto in una sola azienda?',['Perché avere aziende diverse abbassa il rischio','Quanto rischio puoi e vuoi prendere','Come dividere i soldi, e tenerli in ordine']),
'Ec1':('Economia','L’inflazione cala: perché la spesa costa di più?',['Perché ci sono anni buoni e anni di crisi','Che cosa possono fare la banca centrale e lo Stato','Che cosa vuol dire una notizia per chi investe']),
'Ca1':('Cambi','Quanto vale un euro in dollari?',['Come si legge il prezzo di una moneta straniera','Se una moneta debole aiuta un Paese','Che cosa succede ai tuoi investimenti all’estero']),
'As1':('Assicurazioni','Perché pagare per un guaio che forse non arriva?',['Che cosa c’è scritto in una polizza','Come nasce il prezzo che paghi','Che cosa conviene assicurare, e che cosa no']),
'IT1':('Tasse','Se investo e guadagno, quanto mi resta in tasca?',['Quante tasse paghi sui tuoi investimenti','Come farti una pensione di scorta','A chi ti rivolgi se la banca sbaglia']),
'Et1':('Etica','Chi gestisce i soldi degli altri, a chi risponde?',['Come riconoscere un conflitto d’interessi','Che cosa può e non può fare chi ti consiglia','Quando i numeri veri ingannano']),
}
POI=dict(Nu1=['Nu2'],Az1=['Az2','Az3'],Ob1=['Ob2','Ob3'],Fo1=['Fo2'],De1=['De2','De3'],Al1=['Al2'],Bi1=['Bi2'],Fi1=['Fi2'],Po1=['Mi1','Po2','Mi2','Sa1'],Ec1=['Ec2'],Ca1=['Ca2'],As1=['As2','As3'])
# il corso di partenza insegna a leggere un cambio; perché si muove lo spiega quello dopo
ALTRO={'Quelle regole crollarono fra il 1971 e il 1973. Oggi il cambio fra euro e dollaro si muove ogni giorno: qui impari perché.':'Quelle regole crollarono fra il 1971 e il 1973. Oggi il cambio fra euro e dollaro si muove ogni giorno: qui impari a leggerlo.'}
VIA='rocca londra pisa borsa sangiorgio canale dojima fortknox urbino eiffel rialto inghilterra bretton monument saturno bocca'.split()
t={x['id']:x for x in T}; out=[]
# di notte: la domanda dei corsi avanzati. Ognuna viene da quello che l'app dice che si sa alla fine del corso
NOTTE=dict(Nu1='Un risultato così bello può essere vero?',Az1='Quanto vale davvero un’azienda?',Ob1='Quanto vale un’obbligazione, e quanto rischio?',Fo1='Che cosa succede dentro un ETF?',De1='Quale derivato mi protegge, e quanto deve costare?',Al1='Quanto vale una casa, o una startup?',Bi1='Come leggo i conti di un gruppo complicato?',Fi1='Questa fusione conviene davvero?',Po1='Come si gestisce il patrimonio di una famiglia?',Ec1='Se l’economia cambia, che cosa succede agli investimenti?',Ca1='Come riconosco una moneta in crisi?',As1='La compagnia avrà i soldi per pagare tutti?')
assert set(NOTTE)==set(POI)
NOTA={'Et1':'È pensato per chi lavora nella finanza.'}
# «Alla fine…» dei corsi avanzati, con parole di tutti: valgono solo qui, i testi dell'app non cambiano
FINE=dict(Ob2='sai quanto vale un’obbligazione che può essere rimborsata prima, o che rischia di non essere ripagata.',Ob3='gestisci tante obbligazioni insieme, per pagare una spesa futura o per seguire un indice.',
 De2='calcoli il prezzo di un’opzione e di uno swap (uno scambio di pagamenti), e sai ridurre il rischio.',De3='sai quali derivati tolgono un rischio e quali servono a scommettere.',Bi2='rendi confrontabili i conti di un gruppo complicato, e costruisci un modello con guadagni, patrimonio e cassa.',
 Po2='dividi i soldi di una famiglia o di un fondo fra gli investimenti, con i limiti del mondo vero.',Ca2='sai come si fissa oggi il cambio di domani, che cosa lo muove negli anni e come si riconosce una crisi.',As2='leggi i conti di una compagnia, capisci come guadagna e sai dire se quello che ha messo da parte basta.')
SOPRA={q:k for k,v in POI.items() for q in v}; assert set(FINE)<=set(SOPRA)
# un corso avanzato citato da un altro argomento: si dice anche dove sta
def dove(k,qui): return X[k][0] if k in X else '«'+C[k]['t']+'»'+('' if SOPRA[k]==qui else ', in '+X[SOPRA[k]][0])
def pre(p):
    k=p[0]; n=len(C[k]['caps'])
    if len(p)<3 or (p[1]==1 and p[2]==n): return dict(k=k,t=C[k]['t'])
    return dict(k=k,t=C[k]['t'],cap=(f"capitolo {p[1]}" if p[1]==p[2] else f"capitoli {p[1]} e {p[2]}" if p[2]==p[1]+1 else f"capitoli da {p[1]} a {p[2]}"))
for i,n in enumerate(VIA):
    s=t[n]; k=s['strada']; c=C[k]; nome,dom,sai=X[k]; lez=sum(len(x['tit']) for x in c['caps']); mn=sum(x['min'] for x in c['caps'])
    out.append(dict(id=n,k=k,n=i+1,cartello=nome,materia=c['materia'],t=c['t'],domanda=dom,sai=sai,cap=len(c['caps']),capitoli=[x['q'] for x in c['caps']],lez=[[q for q in dict.fromkeys(x['tit']) if q!=x['q']] for x in c['caps']],lezioni=lez,min=5 if k in('Ba1','Ba2','Nu1') else round(mn/lez), # le lezioni nuove: l'app dice 5 minuti
     
      prima=[pre(p) for p in c['pre']],notte=NOTTE.get(k,''),nota=NOTA.get(k,''),poi=[dict(k=q,t=C[q]['t'],cap=len(C[q]['caps']),fine=FINE.get(q) or C[q]['altro']['fine'],prima=[dove(p[0],k) for p in C[q]['pre'] if p[0]!=k],capitoli=[x['q'] for x in C[q]['caps']]) for q in POI.get(k,[])],luogo=s['nome'],dove=s['dove'],storia=[ALTRO.get(q,q) for q in s['storia']],tinta=s['tinta'],costume=s['costume'],moneta=s['moneta']))
assert sum(len(x['poi']) for x in out)==19 and len({q['k'] for x in out for q in x['poi']})==19
# un apostrofo solo, quello curvo, in tutti i testi che si leggono
def curvo(x): return x.replace("'",'’') if isinstance(x,str) else [curvo(y) for y in x] if isinstance(x,list) else {k:curvo(v) for k,v in x.items()} if isinstance(x,dict) else x
out=curvo(out)
json.dump(out,open(S+'percorso/argomenti.json','w',encoding='utf-8'),ensure_ascii=False,indent=1)
print(len(out),'argomenti · avanzati',sum(len(x['poi']) for x in out),'· domanda più lunga',max(len(x['domanda']) for x in out),'· riga più lunga',max(len(r) for x in out for r in x['sai']),'· cartello più lungo',max(len(x['cartello']) for x in out),'· minuti per lezione',sorted({x['min'] for x in out}))
