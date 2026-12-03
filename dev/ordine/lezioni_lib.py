# Attrezzi per scrivere le lezioni dei corsi nuovi (Azioni e i prossimi): stessi pezzi di basi_src.py, più quelli nati con i capitoli a domanda.
# basi_src.py resta com'è, con le sue copie: qui si aggiunge senza toccare le Basi.
# Nel testo: **grassetto**, righe che iniziano con "• ", tabelle con |, formule tra $$ ... $$ (su una riga a sé) o \( ... \).
import re, collections

def Q(q, options, ans, exp, no=None, mossa=None):
    # no = il «perché no»: una riga per ogni risposta sbagliata, nell'ordine delle risposte (None al posto di quella giusta).
    # Dice quale idea c'è dietro quell'errore; l'app la mostra prima della spiegazione a chi ha scelto proprio quella risposta.
    d = dict(type='mcq', q=q.strip('\n'), options=options, ans=ans, exp=exp.strip('\n'))
    if no: d['note'] = list(no)
    if mossa: d['mossa'] = mossa
    return d
def M(*pairs): return dict(type='match', pairs=[list(p) for p in pairs])

def P(t, x, fig=None, deep=None, mossa=None, fonte=None):   # pagina di spiegazione; "[fig]" su una riga a sé dice dove va il disegno; deep = (titolo, testo) del riquadro «Per andare a fondo»
    d = dict(type='page', t=t, x=x.strip('\n'))   # mossa = che lavoro fa la pagina nello standard di dev/SCRITTURA.md; fonte = la sigla del fatto vero in FONTI_AZIONI.md
    if mossa: d['mossa'] = mossa
    if fonte: d['fonte'] = fonte
    if fig: d['fig'] = fig
    if deep: d['deep'] = dict(t=deep[0], x=deep[1].strip('\n'))
    return d
# ---- disegni ----
def F(rows, cap=None):                         # barre: righe (etichetta, valore, pezzi); ogni pezzo è (peso, nome, colore, cifra)
    d = dict(rows=[dict(lab=l, val=v, segs=[list(x) for x in segs]) for (l, v, segs) in rows])
    if cap: d['cap'] = cap
    return d
def SCHEDA(name, sub, rows, hl=(), cap=None):  # la scheda dell'azienda: righe (voce, cifra); hl = le voci da mettere in evidenza in questa pagina
    assert all(h in [r[0] for r in rows] for h in hl), ('voce in evidenza che non esiste', hl)
    d = dict(kind='card', name=name, sub=sub, rows=[[r[0], r[1], 1 if r[0] in hl else 0] for r in rows])
    if cap: d['cap'] = cap
    return d
def PONTE(rows, unit, cap=None, uno=None):     # ponte: (voce, valore, tipo) con tipo base | plus | minus | tot; ogni barra parte dove finisce quella prima; uno = l'unità al singolare ("milione")
    d = dict(kind='bridge', unit=unit, rows=[list(r) for r in rows])
    if uno: d['unit1'] = uno
    if cap: d['cap'] = cap
    return d
def TACCHE(n, lab, val, each, cap=None):       # una barra divisa in n tacche uguali (il prezzo come tanti anni di utili)
    d = dict(kind='ticks', n=n, lab=lab, val=val, each=each)
    if cap: d['cap'] = cap
    return d
def CAMPO(rows, segno, cap=None):                # il campo delle stime: righe (voce, da, a, scritta, colore), con una riga verticale sul prezzo; segno = (valore, scritta)
    d = dict(kind='range', rows=[list(r) for r in rows], mark=list(segno))
    if cap: d['cap'] = cap
    return d
# ---- passi da fare ----
def G(q, after, lo=None, hi=None, step=None, truth=None, near=None, unit='€', options=None, ans=None, mossa=None):   # stima prima di leggere: cursore, oppure scelta tra risposte
    d = dict(type='guess', q=q.strip('\n'), after=after.strip('\n'))
    if options: d.update(options=options, ans=ans)
    else: d.update(min=lo, max=hi, step=step, truth=truth, near=near, unit=unit)
    if mossa: d['mossa'] = mossa
    return d
def LV(t, x, model, params, sliders, goals, after, mossa=None):   # leve da muovere fino a un obiettivo; il conto sta nell'app (LEVERS in p35_steps.js)
    d = dict(type='lever', t=t, x=x, model=model, params=params, sliders=sliders, goals=goals, after=after)
    if mossa: d['mossa'] = mossa
    return d
def BK(t, buckets, items, after=None, mossa=None):    # metti ogni voce al posto giusto: (testo, numero del contenitore, perché)
    d = dict(type='bucket', t=t, buckets=buckets, items=[list(i) for i in items])
    if after: d['after'] = after
    if mossa: d['mossa'] = mossa
    return d
def OR(t, items, x=None, after=None):                 # metti in ordine: le voci sono scritte già nell'ordine giusto
    d = dict(type='order', t=t, items=items)
    if x: d['x'] = x
    if after: d['after'] = after
    return d
def N(q, ans, unit, exp, tol=0.5, dec=0):             # calcola tu: risposta con il tastierino, entro una tolleranza
    return dict(type='num', q=q.strip('\n'), ans=ans, unit=unit, tol=tol, dec=dec, exp=exp.strip('\n'))
def LF(key, sym, title, minutes, flow, note, idea=None):   # lezione a passi: domande e abbinamenti finiscono anche in "ex", che serve a verifiche e allenamento
    # idea = l'idea sbagliata che la lezione rovescia. Chi la dichiara segue lo standard «semplice, non banale» (dev/SCRITTURA.md) e controlla() lo verifica.
    ex = []; fl = []
    for s in flow:
        if s['type'] in ('mcq', 'match'): fl.append(dict(type='ex', i=len(ex))); ex.append(s)
        else: fl.append(s)
    d = dict(key=key, sym=sym, title=title, minutes=minutes, flow=fl, note=note, ex=ex, pages=[])
    if idea: d['idea'] = idea
    return d

COLORI = ('az', 'pesca', 'menta', 'giallo', 'lilla', 'rosa', 'bianco')
UNITA_NUM = ('€', '%', '', 'anni', 'mln €')
PAGINA_MAX = 1000   # caratteri: una pagina si legge senza perdere il filo
MOSSE = ('trappola', 'perche', 'rovescio', 'mondo', 'decisione')   # le cinque mosse di una lezione che non è banale (dev/SCRITTURA.md)
FONDO_MAX = 900

# ---- controlli di forma: stesse regole delle Basi, più i pezzi nuovi ----
def lezioni(u):                                   # le lezioni di un capitolo, che sia diviso in parti oppure no
    return [l for p in u['parts'] for l in p['lessons']] if 'parts' in u else u['lessons']
def controlla(units, leve, fonti=''):
    """leve: { nome del modello: (id dei cursori, nomi dei risultati usabili negli obiettivi) }; fonti: il testo di FONTI_AZIONI.md"""
    nuove = []
    keys = [l['key'] for u in units for l in lezioni(u)]
    assert len(keys) == len(set(keys)), 'chiavi doppie'
    pos = collections.Counter(); steps = collections.Counter(); nq = 0
    def testo(s, dove):
        assert '—' not in s and '"' not in s, (dove, 'lineetta lunga o virgolette doppie')
        assert s.count('$$') % 2 == 0 and s.count('\\(') == s.count('\\)'), (dove, 'formula non chiusa')
        assert s.count('**') % 2 == 0, (dove, 'grassetto non chiuso')
    def figura(f, dove):
        k = f.get('kind', 'bars')
        if k == 'bars':
            for r in f['rows']: assert r['segs'] and all(x[0] > 0 and x[2] in COLORI for x in r['segs']), dove
        elif k == 'card': assert f['name'] and len(f['rows']) >= 3, dove
        elif k == 'bridge':
            tot = 0
            for (lab, v, tipo) in f['rows']:
                assert tipo in ('base', 'plus', 'minus', 'tot') and v > 0, dove
                if tipo == 'tot': assert abs(tot - v) < 1e-9, (dove, 'il ponte non arriva al totale', tot, v)
                else: tot += -v if tipo == 'minus' else v
        elif k == 'ticks': assert 2 <= f['n'] <= 40, dove
        elif k == 'range':
            assert len(f['rows']) >= 2 and f['mark'][0] > 0 and f['mark'][1], dove
            for (lab, da, a, txt, col) in f['rows']: assert lab and txt and 0 < da <= a and col in COLORI, (dove, lab)
        else: raise AssertionError((dove, 'disegno sconosciuto', k))
    for u in units:
        assert u['id'] and u['name'] and lezioni(u), u.get('id')
        if 'parts' in u:
            sids = [p['sid'] for p in u['parts']]
            assert len(sids) == len(set(sids)) and all(p['sid'] and p['name'] and p['lessons'] for p in u['parts']), (u['id'], 'parti')
        else: assert u['sid'], u['id']
        for l in lezioni(u):
            fl = l['flow']; K = l['key']
            assert fl and l['note'] and l['ex'] and l['sym'] and len(l['sym']) <= 5, K
            assert any(e['type'] == 'mcq' for e in l['ex']), 'manca la domanda in ' + K
            testo(l['note'], (K, 'in breve')); testo(l['title'], (K, 'titolo'))
            for s in fl:
                T = s['type']; assert T in ('page', 'guess', 'lever', 'bucket', 'order', 'num', 'ex'), (K, T); steps[T] += 1
                for k in ('q', 'x', 'after', 'exp', 't'):
                    if isinstance(s.get(k), str): testo(s[k], (K, T, k))
                if T == 'page':
                    assert len(s['x']) < PAGINA_MAX, (K, s['t'], len(s['x']), 'pagina troppo lunga')
                    assert ('[fig]' in s['x']) == bool(s.get('fig')), (K, s['t'], 'disegno e segnaposto non coincidono')
                    if s.get('fig'): figura(s['fig'], (K, s['t']))
                    if s.get('deep'): testo(s['deep']['x'], (K, s['t'], 'a fondo')); assert s['deep']['t'] and len(s['deep']['x']) < FONDO_MAX, (K, s['t'], len(s['deep']['x']), 'riquadro troppo lungo')
                elif T == 'guess' and 'options' in s: assert len(s['options']) == 3 and 0 <= s['ans'] < 3, K
                elif T == 'guess': assert s['min'] < s['truth'] < s['max'] and s['near'] > 0 and (s['max'] - s['min']) % s['step'] == 0, K
                elif T == 'lever':
                    assert s['model'] in leve, (K, s['model'])
                    ids, outs = leve[s['model']]
                    assert [x['id'] for x in s['sliders']] == list(ids), (K, 'cursori diversi da quelli del modello')
                    assert all(x['min'] <= x['start'] <= x['max'] and x['step'] > 0 and x['label'] for x in s['sliders']), K
                    assert s['goals'] and all(g['label'] and g['cond'] and all(c[0] in outs and c[1] in ('<', '<=', '>', '>=') for c in g['cond']) for g in s['goals']), (K, 'obiettivo che usa un risultato sconosciuto')
                elif T == 'bucket': assert 2 <= len(s['buckets']) <= 3 and len(s['items']) >= 3 and set(i[1] for i in s['items']) == set(range(len(s['buckets']))), K
                elif T == 'order': assert len(s['items']) >= 3 and len(set(s['items'])) == len(s['items']), K
                elif T == 'num': assert isinstance(s['ans'], (int, float)) and s['tol'] >= 0 and s['unit'] in UNITA_NUM, K
                elif T == 'ex': assert 0 <= s['i'] < len(l['ex']), K
            assert sorted(s['i'] for s in fl if s['type'] == 'ex') == list(range(len(l['ex']))), K
            for e in l['ex']:
                if e['type'] == 'mcq':
                    assert len(e['options']) == 3 and 0 <= e['ans'] < 3 and len(set(e['options'])) == 3, K
                    testo(e['q'], (K, 'domanda')); testo(e['exp'], (K, 'spiegazione')); [testo(o, (K, 'risposta')) for o in e['options']]
                    pos[e['ans']] += 1; nq += 1
                else: assert len(e['pairs']) == 4, K
                if e['type'] == 'mcq' and e.get('note') is not None:
                    n = e['note']
                    assert len(n) == 3 and n[e['ans']] is None and all(isinstance(x, str) and len(x) >= 30 for i, x in enumerate(n) if i != e['ans']), (K, 'perché no: una riga per ogni risposta sbagliata, niente per quella giusta', e['q'][:50])
                    [testo(x, (K, 'perché no')) for x in n if x]
            if l.get('idea'):   # lo standard «semplice, non banale»: le cinque mosse ci sono tutte
                nuove.append(K); testo(l['idea'], (K, 'idea'))
                assert fl[0]['type'] == 'guess' and 'options' in fl[0] and fl[0].get('mossa') == 'trappola', (K, "si apre con la trappola: una stima a scelta dove l'istinto sbaglia")
                mosse = [s.get('mossa') for s in fl] + [e.get('mossa') for e in l['ex']]
                assert all(m in MOSSE for m in mosse if m), (K, 'mossa sconosciuta', mosse)
                for m in MOSSE: assert m in mosse, (K, 'manca la mossa', m)
                for s in fl:
                    if s.get('mossa') == 'mondo': assert s['type'] == 'page' and s.get('fonte') and ('`' + s['fonte'] + '`') in fonti, (K, 'un fatto vero vuole la sua fonte in FONTI_AZIONI.md', s.get('fonte'))
                assert all(e.get('note') for e in l['ex'] if e['type'] == 'mcq'), (K, 'ogni domanda vuole i suoi perché no')
    def apici(o, dove=''):
        if isinstance(o, str): assert "\\'" not in o, ('barra rovesciata davanti a un apice', dove, o[:60])
        elif isinstance(o, list): [apici(x, dove) for x in o]
        elif isinstance(o, dict): [apici(v, o.get('key') or dove) for v in o.values()]
    apici(units)
    return dict(nuove=nuove, lezioni=len(keys), domande=nq, giusta=[pos[i] for i in range(3)], minuti=sum(l['minutes'] for u in units for l in lezioni(u)), passi=dict((k, v) for k, v in steps.items() if k not in ('page', 'ex')))

# La risposta giusta non deve stare sempre allo stesso posto: chi scrive le domande tende a metterla in mezzo.
# Qui i posti si distribuiscono in parti uguali tra A, B e C, in un ordine che dipende solo dal seme: a ogni build esce la stessa cosa.
def bilancia(units, seme='finlearn'):
    import random
    qs = [e for u in units for l in lezioni(u) for e in l['ex'] if e['type'] == 'mcq']
    posti = ([0, 1, 2] * (len(qs) // 3 + 1))[:len(qs)]; random.Random(seme).shuffle(posti)
    for e, k in zip(qs, posti):
        a = e['ans']
        if a != k:
            e['options'][a], e['options'][k] = e['options'][k], e['options'][a]; e['ans'] = k
            if e.get('note'): e['note'][a], e['note'][k] = e['note'][k], e['note'][a]   # il «perché no» segue la sua risposta

# spazio che non va a capo tra la cifra e la valuta ("150 €" resta sulla stessa riga)
FERMI = ('key', 'id', 'sid', 'sym', 'type', 'widget', 'model', 'unit', 'cond', 'params', 'kind', 'lab', 'course', 'mossa', 'fonte')
def nb(o):
    if isinstance(o, str): return re.sub(r'(?<=\\\)) (?=[€$])', ' ', re.sub(r'(?<=\d) (?=[€$])', ' ', o))
    if isinstance(o, list): return [nb(x) for x in o]
    if isinstance(o, dict): return {k: (v if k in FERMI else nb(v)) for k, v in o.items()}
    return o
