#!/usr/bin/env python3
"""La mappa in inglese: da dev/ordine/mappa.json (italiano) e dev/en/mappa_en.txt (le traduzioni) a dev/en/mappa_en.json.
Prima controlla che la mappa italiana stia in piedi (vedi forma): gira a ogni costruzione, anche per chi non ha la mappa intera.

  python3 dev/en/mappa_en.py              scrive mappa_en.json e dice quante frasi mancano
  python3 dev/en/mappa_en.py --scheletro  scrive anche dev/en/lavoro/mappa_da_tradurre.txt (le frasi che mancano, pronte da riempire)

mappa_en.txt ha una frase per riga: «italiano ⇒ English». Le righe che cominciano con # sono appunti.
Si traducono i nomi dei gradini e delle categorie, e per ogni materia nome, frase, titolo dei corsi, «alla fine», parti e domande dei capitoli.
I codici (Az1, basi…) non si toccano. Una frase senza traduzione resta in italiano e viene contata: build.sh lo dice forte.
La stessa frase italiana ha sempre la stessa traduzione (per esempio «Il rischio» come nome di una parte): se serve diversa, va cambiata la frase italiana.
"""
import json, pathlib, re, sys

QUI = pathlib.Path(__file__).resolve().parent
FONTE = QUI.parent / 'ordine' / 'mappa.json'
TAB = QUI / 'mappa_en.txt'
OUT = QUI / 'mappa_en.json'


def tabella():
    t, guai = {}, []
    if not TAB.exists(): return t, ['manca ' + TAB.name]
    for n, r in enumerate(TAB.read_text(encoding='utf-8').splitlines(), 1):
        if not r.strip() or r.lstrip().startswith('#'): continue
        if ' ⇒ ' not in r: guai.append('riga %d senza «⇒»: %s' % (n, r[:60])); continue
        it, en = [x.strip() for x in r.split(' ⇒ ', 1)]
        if not it or not en: guai.append('riga %d: manca un pezzo' % n); continue
        if it in t and t[it] != en: guai.append('riga %d: «%s» ha due traduzioni diverse' % (n, it))
        t[it] = en
    return t, guai


def forma(d):
    """La mappa italiana deve stare in piedi da sola: quattro gradini, codici unici, un corso per gradino in ogni materia, «serve prima» che esiste,
    e i corsi che l'app dice di avere già (MAPPA_APP in p10_data.js) devono esserci davvero."""
    guai, codici = [], {}
    if len(d.get('gradini', [])) != 4: guai.append('i gradini devono essere quattro')
    cat = {c['id'] for c in d.get('cats', [])}
    for m in d.get('mat', []):
        if m['c'] not in cat: guai.append('%s: categoria sconosciuta %s' % (m['s'], m['c']))
        visti = set()
        for c in m['corsi']:
            if c['k'] in codici: guai.append('codice doppio: ' + c['k'])
            codici[c['k']] = c
            if not c['k'].startswith(m['s']): guai.append('%s non comincia con la sigla della materia %s' % (c['k'], m['s']))
            if not 0 <= c['g'] <= 3 or c['g'] in visti: guai.append('%s: gradino sbagliato o già usato nella materia' % c['k'])
            visti.add(c['g'])
            if not c['ch'] and not c.get('vivo'): guai.append('%s: nessun capitolo' % c['k'])
    for c in codici.values():
        for x in c['pre']:
            if x[0] not in codici: guai.append('%s: serve prima %s, che non esiste' % (c['k'], x[0]))
            elif len(x) == 3 and not 1 <= x[1] <= x[2] <= max(len(codici[x[0]]['ch']), codici[x[0]].get('vivo', 0)): guai.append('%s: capitoli %s-%s di %s fuori misura' % (c['k'], x[1], x[2], x[0]))
    dati = QUI.parent / 'ordine' / 'p10_data.js'
    m = re.search(r'const MAPPA_APP = \{([^}]*)\}', dati.read_text(encoding='utf-8')) if dati.exists() else None
    for k in re.findall(r'(\w+)\s*:', m.group(1)) if m else []:
        if k not in codici: guai.append('MAPPA_APP in p10_data.js parla del corso %s, che nella mappa non c\'è' % k)
    return guai, len(d.get('mat', [])), len(codici), sum(len(c['ch']) + c.get('vivo', 0) for c in codici.values())


def main():
    d = json.loads(FONTE.read_text(encoding='utf-8'))
    guai_forma, nm, nc, nq = forma(d)
    t, guai = tabella()
    guai = guai_forma + guai
    usate, mancano = set(), []
    def tr(s):
        if not s: return s
        if s in t: usate.add(s); return t[s]
        if s not in mancano: mancano.append(s)
        return s
    for g in d['gradini']: g['n'], g['f'] = tr(g['n']), tr(g['f'])
    for c in d['cats']: c['n'], c['f'] = tr(c['n']), tr(c['f'])
    for m in d['mat']:
        m['n'], m['f'] = tr(m['n']), tr(m['f'])
        for c in m['corsi']:
            c['t'], c['fine'] = tr(c['t']), tr(c['fine'])
            c['ch'] = [[tr(x) for x in ch] for ch in c['ch']]
    # una domanda tradotta non deve essere vuota né uguale a un'altra dello stesso corso
    for m in d['mat']:
        for c in m['corsi']:
            dom = [ch[0] for ch in c['ch']]
            if len(set(dom)) != len(dom): guai.append('%s: in inglese due capitoli hanno la stessa domanda' % c['k'])
    inutili = [k for k in t if k not in usate]
    testo = json.dumps(d, ensure_ascii=False, separators=(',', ':')) + '\n'
    if not OUT.exists() or OUT.read_text(encoding='utf-8') != testo: OUT.write_text(testo, encoding='utf-8')
    if '--scheletro' in sys.argv:
        (QUI / 'lavoro').mkdir(exist_ok=True)
        (QUI / 'lavoro' / 'mappa_da_tradurre.txt').write_text(''.join(x + ' ⇒ \n' for x in mancano), encoding='utf-8')
    for g in guai: print('  GUAIO: ' + g)
    if inutili: print('  nella tabella ci sono %d frasi che la mappa non usa più: %s' % (len(inutili), ' | '.join(inutili[:5])))
    print('mappa: %d materie · %d corsi · %d capitoli · in inglese %d frasi tradotte, ancora da tradurre: %d · guai %d' % (nm, nc, nq, len(usate), len(mancano), len(guai)))
    if mancano: print('ATTENZIONE: la mappa ha frasi senza traduzione inglese (python3 dev/en/mappa_en.py --scheletro, poi dev/en/mappa_en.txt)')
    return 1 if guai else 0


if __name__ == '__main__':
    sys.exit(main())
