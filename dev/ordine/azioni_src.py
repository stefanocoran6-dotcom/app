# Contenuti della materia "Azioni". Scrive azioni.json, che build.sh inserisce in ordine.js come AZIONI_UNITS.
# Ogni capitolo è una domanda che si fa Nora, che vuole investire in Velonda (azienda inventata): la storia, i numeri e le regole di scrittura stanno in AZIONI.md.
# I testi sono scritti da zero. Gli argomenti sono quelli di ogni manuale di valutazione; esempi, numeri, ordine e parole sono nostri.
# Un capitolo è diviso in parti, e ogni parte ha il suo file: azioni_c1a.py ... azioni_c1c.py, azioni_c2a.py e azioni_c2b.py, azioni_c3a.py e azioni_c3b.py, azioni_c4a.py e azioni_c4b.py, azioni_c5a.py ... azioni_c5f.py, azioni_c6a.py ... azioni_c6c.py, azioni_c7a.py ... azioni_c7c.py, azioni_c8a.py e azioni_c8b.py, azioni_c9a.py e azioni_c9b.py, azioni_c10a.py e azioni_c10b.py. I numeri della storia e i loro controlli sono in azioni_dati.py.
# Uso: python3 dev/ordine/azioni_src.py   (lo lancia build.sh)
import json, os
from lezioni_lib import controlla, bilancia, nb
import azioni_dati   # all'import controlla che tutti i numeri della storia tornino
import azioni_c5a as A, azioni_c5b as B, azioni_c5c as C, azioni_c5d as D, azioni_c5e as E, azioni_c5f as F
import azioni_c1a as A1, azioni_c1b as B1, azioni_c1c as C1c
import azioni_c2a as A2, azioni_c2b as B2
import azioni_c3a as A3, azioni_c3b as B3
import azioni_c4a as A4, azioni_c4b as B4
import azioni_c6a as A6, azioni_c6b as B6, azioni_c6c as C6c
import azioni_c7a as A7, azioni_c7b as B7, azioni_c7c as C7c
import azioni_c8a as A8, azioni_c8b as B8
import azioni_c9a as A9, azioni_c9b as B9
import azioni_c10a as A10, azioni_c10b as B10
H = os.path.dirname(os.path.abspath(__file__))

# =====================================================================================================
# CAPITOLO 5 · COSTA TANTO O POCO?  (18 lezioni in 5 parti; due laboratori di calcolo, alla fine della parte 3 e della parte 4)
# Le chiavi delle lezioni (az-5-01 ... az-5-18) non cambiano più: i progressi di chi studia sono legati a quelle.
# =====================================================================================================
C5 = dict(id='az-c5', name='Costa tanto o poco?', num=5,
  pre=[dict(course='basi', unit='basi-u5', name="Leggere un'azienda"), dict(course='basi', unit='basi-u1', name='I soldi nel tempo')],
  parts=[
    dict(sid='az-5-p1', name='Prezzo e valore', lessons=A.LEZIONI),
    dict(sid='az-5-p2', name='I multipli', lessons=B.LEZIONI + C.LEZIONI),
    dict(sid='az-5-p3', name="Il valore d'impresa", lab='multipli', lessons=D.LEZIONI),
    dict(sid='az-5-p4', name='I soldi che arriveranno', lab='flussi', lessons=E.LEZIONI),
    dict(sid='az-5-p5', name='I pezzi, e il verdetto', lessons=F.LEZIONI)])

# =====================================================================================================
# CAPITOLO 1 · COS'È UN PEZZO DI AZIENDA?  (8 lezioni in 3 parti, tutte allo standard di dev/SCRITTURA.md; nessun laboratorio)
# Le chiavi (az-1-01 ... az-1-08) non cambiano più.
# =====================================================================================================
C1 = dict(id='az-c1', name="Cos'è un pezzo di azienda?", num=1,
  pre=[dict(course='basi', unit='basi-u2', name='Gli strumenti')],
  parts=[
    dict(sid='az-1-p1', name='Che cosa compri', lessons=A1.LEZIONI),
    dict(sid='az-1-p2', name='Come nascono e dove si scambiano', lessons=B1.LEZIONI),
    dict(sid='az-1-p3', name='Lontano da casa, e nel tempo', lessons=C1c.LEZIONI)])

# =====================================================================================================
# CAPITOLO 2 · COSA FA E COME GUADAGNA?  (5 lezioni in 2 parti, tutte allo standard di dev/SCRITTURA.md; nessun laboratorio)
# Le chiavi (az-2-01 ... az-2-05) non cambiano più.
# =====================================================================================================
C2 = dict(id='az-c2', name='Cosa fa e come guadagna?', num=2,
  pre=[dict(course='basi', unit='basi-u5', name="Leggere un'azienda")],
  parts=[
    dict(sid='az-2-p1', name='Chi paga, e quanto resta', lessons=A2.LEZIONI),
    dict(sid='az-2-p2', name='Vendere di più, o di meno', lessons=B2.LEZIONI)])

# =====================================================================================================
# CAPITOLO 3 · IN CHE CAMPO GIOCA?  (4 lezioni in 2 parti, tutte allo standard di dev/SCRITTURA.md; nessun laboratorio)
# Le chiavi (az-3-01 ... az-3-04) non cambiano più.
# =====================================================================================================
C3 = dict(id='az-c3', name='In che campo gioca?', num=3,
  pre=[dict(course='basi', unit='basi-u5', name="Leggere un'azienda")],
  parts=[
    dict(sid='az-3-p1', name='Il campo da gioco', lessons=A3.LEZIONI),
    dict(sid='az-3-p2', name='Chi vince, e chi può entrare', lessons=B3.LEZIONI)])

# =====================================================================================================
# CAPITOLO 4 · È PIÙ FORTE DELLE ALTRE?  (4 lezioni in 2 parti, tutte allo standard di dev/SCRITTURA.md; nessun laboratorio)
# Le chiavi (az-4-01 ... az-4-04) non cambiano più.
# =====================================================================================================
C4 = dict(id='az-c4', name='È più forte delle altre?', num=4,
  pre=[dict(course='basi', unit='basi-u5', name="Leggere un'azienda")],
  parts=[
    dict(sid='az-4-p1', name='Da dove viene la forza', lessons=A4.LEZIONI),
    dict(sid='az-4-p2', name='Nei conti, e nel tempo', lessons=B4.LEZIONI)])

# =====================================================================================================
# CAPITOLO 6 · COME LA COMPRO?  (8 lezioni in 3 parti, tutte allo standard di dev/SCRITTURA.md; nessun laboratorio)
# Le chiavi (az-6-01 ... az-6-08) non cambiano più.
# =====================================================================================================
C6 = dict(id='az-c6', name='Come la compro?', num=6,
  pre=[dict(course='basi', unit='basi-u2', name='Gli strumenti')],
  parts=[
    dict(sid='az-6-p1', name='La strada di un ordine', lessons=A6.LEZIONI),
    dict(sid='az-6-p2', name='Ordini, orari e costi', lessons=B6.LEZIONI),
    dict(sid='az-6-p3', name='Le regole, e dopo il clic', lessons=C6c.LEZIONI)])

# =====================================================================================================
# CAPITOLO 7 · COSA MI SPETTA DA SOCIO?  (6 lezioni in 3 parti, tutte allo standard di dev/SCRITTURA.md; nessun laboratorio)
# Le chiavi (az-7-01 ... az-7-06) non cambiano più.
# =====================================================================================================
C7 = dict(id='az-c7', name='Cosa mi spetta da socio?', num=7,
  pre=[dict(course='basi', unit='basi-u2', name='Gli strumenti')],
  parts=[
    dict(sid='az-7-p1', name='Il dividendo', lessons=A7.LEZIONI),
    dict(sid='az-7-p2', name='Le altre strade', lessons=B7.LEZIONI),
    dict(sid='az-7-p3', name='Quando ti chiedono di scegliere', lessons=C7c.LEZIONI)])

# =====================================================================================================
# CAPITOLO 8 · COME MISURO COM'È ANDATA?  (5 lezioni in 2 parti, tutte allo standard di dev/SCRITTURA.md; nessun laboratorio)
# Le chiavi (az-8-01 ... az-8-05) non cambiano più.
# =====================================================================================================
C8 = dict(id='az-c8', name="Come misuro com'è andata?", num=8,
  pre=[dict(course='basi', unit='basi-u2', name='Gli strumenti')],
  parts=[
    dict(sid='az-8-p1', name='Che cosa misura un indice', lessons=A8.LEZIONI),
    dict(sid='az-8-p2', name='Il confronto giusto', lessons=B8.LEZIONI)])

# =====================================================================================================
# CAPITOLO 9 · A LEVA E AL RIBASSO: PERCHÉ FA MALE  (4 lezioni in 2 parti, tutte allo standard di dev/SCRITTURA.md; nessun laboratorio)
# Le chiavi (az-9-01 ... az-9-04) non cambiano più.
# =====================================================================================================
C9 = dict(id='az-c9', name='A leva e al ribasso: perché fa male', num=9,
  pre=[dict(course='basi', unit='basi-u4', name='Debiti e prestiti'), dict(course='basi', unit='basi-u3', name='Rischio, tempo e costi')],
  parts=[
    dict(sid='az-9-p1', name='Al ribasso', lessons=A9.LEZIONI),
    dict(sid='az-9-p2', name='A leva', lessons=B9.LEZIONI)])

# =====================================================================================================
# CAPITOLO 10 · POSSO BATTERE IL MERCATO?  (5 lezioni in 2 parti, tutte allo standard di dev/SCRITTURA.md; nessun laboratorio)
# Le chiavi (az-10-01 ... az-10-05) non cambiano più.
# =====================================================================================================
C10 = dict(id='az-c10', name='Posso battere il mercato?', num=10,
  pre=[dict(course='basi', unit='basi-u10', name="La testa dell'investitore"), dict(course='basi', unit='basi-u9', name='Investire passo passo')],
  parts=[
    dict(sid='az-10-p1', name='Il mercato sa già?', lessons=A10.LEZIONI),
    dict(sid='az-10-p2', name='Regole, errori e grafici', lessons=B10.LEZIONI)])

# Ogni capitolo distribuisce le sue risposte giuste tra A, B e C per conto suo, con il suo seme: aggiungere un capitolo non sposta le risposte degli altri.
# Nel file i capitoli stanno in ordine di numero: è l'ordine in cui l'app li propone.
CAPITOLI = [(C5, 'finlearn'), (C1, 'finlearn-az-c1'), (C2, 'finlearn-az-c2'), (C3, 'finlearn-az-c3'), (C4, 'finlearn-az-c4'), (C6, 'finlearn-az-c6'), (C7, 'finlearn-az-c7'), (C8, 'finlearn-az-c8'), (C9, 'finlearn-az-c9'), (C10, 'finlearn-az-c10')]
UNITS = sorted([c for c, _ in CAPITOLI], key=lambda c: c['num'])
# cursori e risultati dei modelli delle leve (il conto è in LEVERS, dentro p35_steps.js)
LEVE = dict(pecresc=(('g', 'anni'), ('g', 'anni', 'pe10')), leva=(('D',), ('D', 'pe10')), unanno=(('p1', 'rr'), ('Vc', 'rr')),
            gordon=(('g', 'rr'), ('Vc', 'g10', 'r10')), sostenibile=(('pay', 'roe'), ('pay', 'roe10', 'g10', 'pe10')))
for c, seme in CAPITOLI: bilancia([c], seme)
r = controlla(UNITS, LEVE, open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'FONTI_AZIONI.md'), encoding='utf-8').read())
print('azioni: lezioni allo standard «semplice, non banale»:', len(r['nuove']), 'su', r['lezioni'], r['nuove'])
assert [l['key'] for p in C5['parts'] for l in p['lessons']] == ['az-5-%02d' % k for k in range(1, 19)], 'le chiavi devono essere az-5-01 ... az-5-18, in ordine'
assert [l['key'] for p in C1['parts'] for l in p['lessons']] == ['az-1-%02d' % k for k in range(1, 9)], 'le chiavi devono essere az-1-01 ... az-1-08, in ordine'
assert all(l.get('idea') for p in C1['parts'] for l in p['lessons']), 'il capitolo 1 è tutto allo standard nuovo'
assert [l['key'] for p in C2['parts'] for l in p['lessons']] == ['az-2-%02d' % k for k in range(1, 6)], 'le chiavi devono essere az-2-01 ... az-2-05, in ordine'
assert all(l.get('idea') for p in C2['parts'] for l in p['lessons']), 'il capitolo 2 è tutto allo standard nuovo'
assert [l['key'] for p in C3['parts'] for l in p['lessons']] == ['az-3-%02d' % k for k in range(1, 5)], 'le chiavi devono essere az-3-01 ... az-3-04, in ordine'
assert all(l.get('idea') for p in C3['parts'] for l in p['lessons']), 'il capitolo 3 è tutto allo standard nuovo'
assert [l['key'] for p in C4['parts'] for l in p['lessons']] == ['az-4-%02d' % k for k in range(1, 5)], 'le chiavi devono essere az-4-01 ... az-4-04, in ordine'
assert all(l.get('idea') for p in C4['parts'] for l in p['lessons']), 'il capitolo 4 è tutto allo standard nuovo'
assert [l['key'] for p in C6['parts'] for l in p['lessons']] == ['az-6-%02d' % k for k in range(1, 9)], 'le chiavi devono essere az-6-01 ... az-6-08, in ordine'
assert all(l.get('idea') for p in C6['parts'] for l in p['lessons']), 'il capitolo 6 è tutto allo standard nuovo'
assert [l['key'] for p in C7['parts'] for l in p['lessons']] == ['az-7-%02d' % k for k in range(1, 7)], 'le chiavi devono essere az-7-01 ... az-7-06, in ordine'
assert all(l.get('idea') for p in C7['parts'] for l in p['lessons']), 'il capitolo 7 è tutto allo standard nuovo'
assert [l['key'] for p in C8['parts'] for l in p['lessons']] == ['az-8-%02d' % k for k in range(1, 6)], 'le chiavi devono essere az-8-01 ... az-8-05, in ordine'
assert all(l.get('idea') for p in C8['parts'] for l in p['lessons']), 'il capitolo 8 è tutto allo standard nuovo'
assert [l['key'] for p in C9['parts'] for l in p['lessons']] == ['az-9-%02d' % k for k in range(1, 5)], 'le chiavi devono essere az-9-01 ... az-9-04, in ordine'
assert all(l.get('idea') for p in C9['parts'] for l in p['lessons']), 'il capitolo 9 è tutto allo standard nuovo'
assert [l['key'] for p in C10['parts'] for l in p['lessons']] == ['az-10-%02d' % k for k in range(1, 6)], 'le chiavi devono essere az-10-01 ... az-10-05, in ordine'
assert all(l.get('idea') for p in C10['parts'] for l in p['lessons']), 'il capitolo 10 è tutto allo standard nuovo'
# il caso deve stare sotto le due linguette: testo lungo, con la domanda nell'ultimo capoverso
for e in F.LEZIONI[-1]['ex']: assert len(e['q']) > 260 and e['q'].startswith(F.CASO), 'domanda del caso senza i dati'
with open(H + '/azioni.json', 'w', encoding='utf-8') as f: json.dump(nb(UNITS), f, ensure_ascii=False, separators=(',', ':'))
print('azioni: capitoli', len(UNITS), '| parti', sum(len(u['parts']) for u in UNITS), '| lezioni', r['lezioni'], '| domande', r['domande'], '| risposta giusta in A/B/C:', r['giusta'], '| minuti', r['minuti'], '| passi nuovi:', r['passi'])
