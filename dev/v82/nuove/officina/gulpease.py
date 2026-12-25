"""Indice Gulpease: quanto è facile un testo italiano. 89 + (300 × frasi − 10 × lettere) ÷ parole.
Sopra 80 lo legge bene chi ha la licenza elementare, sopra 60 chi ha la terza media. Qui si chiede più di 70.
Le formule, i conti e le righe con «#» non sono frasi: si tolgono. I due punti non chiudono la frase, e i pezzi con meno di quattro parole non contano: così l'indice non si gonfia."""
import re
def pulisci(t):
    t=re.sub(r'\\\(.*?\\\)',' ',t).replace('**','').replace('\u00a0',' ')
    t=re.sub(r'[\d.,]*\d(?:\s?(?:€|%|\$))?(?:\s?[×÷+−=]\s?[\d.,(−]*\d[\d.,)]*(?:\s?(?:€|%|\$))?)+',' numero ',t)  # un conto intero vale una parola
    return re.sub(r'(?<=\d)[.](?=\d)','',t)
def misura(testi):
    fr=pa=le=0
    for t in testi:
        t=pulisci('\n'.join(r for r in t.split('\n') if r[:1]!='#'))
        for f in re.split(r'(?<=[.?!])\s+|\n',t):
            w=re.findall(r"[A-Za-zÀ-ÿ]+|\d+(?:,\d+)?",f)  # anche le cifre contano come lettere: un numero lungo si legge piano
            if len(w)<4: continue
            fr+=1; pa+=len(w); le+=sum(len(x) for x in w)
    return 89+(300*fr-10*le)/pa if pa else 100
# le lezioni universitarie: si leggono anche le frasi delle dimostrazioni, ma non le formule e gli stampi del compito
SALTA={'tesi','num','scegli','parti','prove','calc','ok','k','att','t','corso','serve','fonti','url','scena','righe','simboli','esame','libri','fig','tex','passaggi','ris','lettere'}
def raccogli(o,chiave=''):
    if isinstance(o,str): yield o
    elif isinstance(o,list):
        for x in o: yield from raccogli(x,chiave)
    elif isinstance(o,dict):
        for k,x in o.items():
            if k not in SALTA or k=='passaggi' and x and isinstance(x[0],dict): yield from raccogli(x,k)
def lezione(l):
    """la parte che leggono tutti: i passi, la domanda corta e quella difficile (non «A fondo»)"""
    T=[x for x in raccogli([p for p in l['passi']]+[l.get('piana'),l.get('tosta'),l.get('domanda')]) if len(x.split())>3]
    return misura(T)
if __name__=='__main__':
    import sys,json
    for f in sys.argv[1:]:
        for l in json.load(open(f,encoding='utf-8')): print(l['corso'],l['cap'],l['i'],round(lezione(l),1))
