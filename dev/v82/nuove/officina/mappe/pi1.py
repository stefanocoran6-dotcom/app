#!/usr/bin/env python3
"""Pi1 «Il mio primo investimento»: tutta la fila dei numeri, dal conto aperto al rendiconto.

  python3 pi1.py              stampa ogni risultato con la sua etichetta
  python3 pi1.py controlla    in piu' rilegge le due pagine qui accanto, Pi1-conti.md e Pi1.md
                              (parte 3): ogni conto scritto deve tornare, ogni cifra in euro
                              e ogni numero con i centesimi deve uscire da questo script
Nomi, prezzi e rendimenti sono INVENTATI. Le ipotesi stanno tutte qui in cima.
"""
import math, os, re, sys
from datetime import date, timedelta
from decimal import Decimal as D, ROUND_HALF_UP, ROUND_FLOOR, getcontext
getcontext().prec = 40
QUI = os.path.dirname(os.path.abspath(__file__))
MD, MAPPA = os.path.join(QUI, 'Pi1-conti.md'), os.path.join(QUI, 'Pi1.md')

# ---------------------------------------------------------------- 1. LE IPOTESI
CONTO        = D('6000')                        # sul conto corrente, a fine dicembre 2025
PREVISTE     = {'assicurazione auto': D('480'), 'dentista': D('350'), 'vacanza': D('370')}
SPESE_MESE   = D('1100'); MESI_RISERVA = 3
RISPARMIO    = D('200')                         # al mese, da febbraio 2026
CORSO        = D('1300')                        # il corso deciso in primavera, si paga a giugno
DEBITO, TASSO_DEB, REND_IPOTESI = D('1000'), D('0.09'), D('0.06')   # solo Pi1-1-2: caso a parte
CALO, SOPPORTO = D('0.30'), D('300')            # solo Pi1-1-3

PROVA, SALDO_VERS = D('100'), D('1400')
VERS2        = D('800')
TASSA, BOLLO = D('0.26'), D('0.002')            # in vigore nel 2026: regole-mercati.md, parti 1 e 3
NESPOLA      = dict(perc=D('0.002'), minimo=D('5'), canone=D('0'))
CORNIOLO     = dict(perc=D('0'), minimo=D('0'), canone=D('1.50'))   # canone al mese
TER, TRANS   = D('0.0020'), D('0.0002')

LIMITE       = D('38.40')
PEZZI        = [(19, D('38.36')), (19, D('38.40'))]
CHIUS_G1     = D('38.34')                       # chiusura del giorno dell'acquisto
P_VEND, Q_VEND, NETTO_SERVE = D('41.80'), 13, D('500')
DIV          = D('0.56')
P_SET        = D('39.16')                       # chiusura del 30 settembre
P_ACQ2, Q_ACQ2 = D('39.28'), 20
P_FINE       = D('41.63')                       # chiusura del 30 dicembre
P_MALE       = D('30.70')                       # la storia andata male: prezzo dell'8 giugno

G = dict(domanda=date(2025,12,29), apertura=date(2026,1,1), prova=date(2026,1,7), prova_ok=date(2026,1,8),
         vers=date(2026,1,9), vers_ok=date(2026,1,12), ordine=date(2026,1,19), regol=date(2026,1,21),
         vendita=date(2026,6,8), regol_v=date(2026,6,10), prelievo=date(2026,6,11), prelievo_ok=date(2026,6,12),
         stacco=date(2026,9,14), dividendo=date(2026,9,24), trim=date(2026,9,30), vers2=date(2026,9,30),
         vers2_ok=date(2026,10,1), ordine2=date(2026,10,5), regol2=date(2026,10,7), ultima=date(2026,12,30),
         fine=date(2026,12,31))
# Giorni feriali con Borsa di Milano chiusa nel 2026, e giorni di chiusura di TARGET (regolamento e bonifici)
BORSA_CHIUSA = {date(2026,1,1),date(2026,4,3),date(2026,4,6),date(2026,5,1),date(2026,12,24),date(2026,12,25),date(2026,12,31)}
TARGET_CHIUSO = {date(2026,1,1),date(2026,4,3),date(2026,4,6),date(2026,5,1),date(2026,12,25)}
FESTE_IT = {date(2026,1,1),date(2026,1,6),date(2026,4,6),date(2026,5,1),date(2026,6,2),date(2026,12,8),date(2026,12,25)}

# prodotti: nome, prezzo a cui compri, costo annuo, codice senza l'ultima cifra
PRODOTTI = [('USD Dist', D('38.36'), D('0.0020'), 'ZZ00TL4M0D1'),
            ('USD Acc',  D('44.15'), D('0.0020'), 'ZZ00TL4M0A1'),
            ('EUR Hedged Dist', D('37.90'), D('0.0030'), 'ZZ00TL4M0H1'),
            ('Tecnologia UCITS ETF USD Dist', D('61.30'), D('0.0035'), 'ZZ00TL4T0D1')]
IBAN_VERO  = 'IT00N9999900000000000260101'
IBAN_FALSO = 'LT009999900002601017'

KID = {'stress': (D('4350'), D('3980')), 'sfavorevole': (D('8240'), D('10150')),
       'moderato': (D('10870'), D('14690')), 'favorevole': (D('13900'), D('19250'))}

# ---------------------------------------------------------------- 2. GLI ATTREZZI
def c(x, q='0.01'): return D(x).quantize(D(q), rounding=ROUND_HALF_UP)       # arrotonda come una banca
def it(x, n=2):
    s = f'{c(x, D(1).scaleb(-n)):,.{n}f}'
    return s.replace(',', '§').replace('.', ',').replace('§', '.').replace('-', '−')
def intero(x): return int(D(x).to_integral_value(rounding=ROUND_FLOOR))
VALORI = {}                                                                  # tutto quello che si puo' citare
def r(nome, x, u='€', n=2, nota=''):
    VALORI[f'{len(VALORI)+1}. {nome}'] = c(x, D(1).scaleb(-n))
    print(f'  {nome:<62}{it(x,n):>12} {u}  {nota}')
    return D(x)
def titolo(t): print(f'\n== {t}')
def deve(cond, che):
    if not cond: print('NON TORNA:', che); GUAI.append(che)
GUAI = []
def comm(o, valore): return c(max(valore*o['perc'], o['minimo']))
def perc(x): return D(x)*100
def pari_luhn(codice):
    cifre = ''.join(str(int(ch, 36)) for ch in codice)
    s = 0
    for i, ch in enumerate(reversed(cifre)):
        n = int(ch)
        if i % 2 == 0: n = n*2 - 9 if n*2 > 9 else n*2
        s += n
    return (10 - s % 10) % 10
def resto97(iban):
    g = iban[4:] + iban[:4]
    return int(''.join(str(int(ch, 36)) for ch in g)) % 97
def lavorativo(g, chiusi): return g.weekday() < 5 and g not in chiusi
def dopo(g, n, chiusi):
    while n:
        g += timedelta(1)
        if lavorativo(g, chiusi): n -= 1
    return g
SETT = ['lunedì','martedì','mercoledì','giovedì','venerdì','sabato','domenica']

# ---------------------------------------------------------------- 3. DATE
titolo('Le date (vere)')
for k, g in G.items(): print(f'  {k:<14}{SETT[g.weekday()]:<11}{g:%d/%m/%Y}')
for k in ('ordine','vendita','stacco','trim','ordine2','ultima'): deve(lavorativo(G[k], BORSA_CHIUSA), f'Borsa chiusa: {k}')
deve(not lavorativo(G['fine'], BORSA_CHIUSA), 'il 31/12/2026 la Borsa è chiusa')
deve(dopo(G['ultima'],1,BORSA_CHIUSA).year == 2027, 'il 30/12 è l\'ultima seduta')
for a, b in (('ordine','regol'),('vendita','regol_v'),('ordine2','regol2')): deve(dopo(G[a],2,TARGET_CHIUSO)==G[b], f'due giorni: {a}')
for a, b in (('prova','prova_ok'),('vers','vers_ok'),('prelievo','prelievo_ok'),('vers2','vers2_ok')):
    deve(lavorativo(G[a], FESTE_IT) and dopo(G[a],1,TARGET_CHIUSO|FESTE_IT)==G[b], f'un giorno di bonifico: {a}')
deve((G['fine']-G['apertura']).days+1 == 365, 'il conto è aperto tutto l\'anno: bollo intero')

# ---------------------------------------------------------------- 4. QUANTO IMPEGNARE (Pi1-1)
titolo('Pi1-1 · quanto impegnare')
prev = r('spese già previste', sum(PREVISTE.values()))
ris = r('riserva: tre mesi', SPESE_MESE*MESI_RISERVA)
imp = r('da impegnare', CONTO-prev-ris)
deve(imp == PROVA+SALDO_VERS, 'i due bonifici fanno la cifra da impegnare')
r('caso a parte: con il debito ne resterebbero', imp-DEBITO)
i1 = r('interessi di un anno sul debito', DEBITO*TASSO_DEB)
g1 = r('guadagno ipotetico in un anno', DEBITO*REND_IPOTESI)
t1 = r('… tassa', c(g1*TASSA)); n1 = r('… dopo la tassa', g1-t1)
r('… chiudere il debito vale in più', i1-n1)
r('… e senza contare la tassa', i1-g1)
r('−30% sulla cifra da impegnare', imp*CALO)
r('quanto impegnare per non perdere più di 300', SOPPORTO/CALO)
r('messi via da febbraio a maggio', RISPARMIO*4); r('mancano per il corso', CORSO-RISPARMIO*4)
r('messi via da giugno a settembre', RISPARMIO*4)
deve(CORSO-RISPARMIO*4 == NETTO_SERVE and RISPARMIO*4 == VERS2, 'corso e risparmi')

# ---------------------------------------------------------------- 5. LE DUE OFFERTE (Pi1-2)
titolo('Pi1-2 · le due offerte')
SPESA = sum(q*p for q, p in PEZZI)
r('Nespola: lo 0,20% del primo ordine', SPESA*NESPOLA['perc'])
r('… sotto il minimo, quindi paghi', comm(NESPOLA, SPESA))
r('… il minimo conta fino a ordini da', NESPOLA['minimo']/NESPOLA['perc'])
can = r('Corniolo: canone di un anno', CORNIOLO['canone']*12)
r('Corniolo in più, con un ordine solo', can-5)
r('Nespola con tre ordini', 3*5); r('Nespola con quattro ordini', 4*5); r('Nespola con dodici ordini', 12*5)
deve(3*5 < can < 4*5, 'Corniolo conviene dal quarto ordine')
r('tassa su un guadagno di 100', 100*TASSA)
r('di 100 restano', 100-100*TASSA)

# ---------------------------------------------------------------- 6. LA FILA
titolo('La fila: contanti e quote dopo ogni evento (data dell\'evento)')
FILA = []; cassa = D(0); quote = 0
def ev(g, che, soldi=0, q=0):
    global cassa, quote
    cassa += D(soldi); quote += q; FILA.append((g, che, D(soldi), cassa, quote))
    VALORI[f'contanti dopo: {che}'] = cassa
    print(f'  {G[g]:%d/%m} {che:<44}{it(soldi):>11}{it(cassa):>12}{quote:>5}')
ev('prova_ok','arriva il bonifico di prova',PROVA); ev('vers_ok','arriva il resto',SALDO_VERS)
C5 = comm(NESPOLA, SPESA)
ev('ordine','eseguite 19 quote a 38,36',-PEZZI[0][0]*PEZZI[0][1],PEZZI[0][0])
ev('ordine','eseguite 19 quote a 38,40',-PEZZI[1][0]*PEZZI[1][1],PEZZI[1][0])
ev('ordine','commissione di acquisto',-C5)
Q1 = quote; PM1 = SPESA/Q1; contanti1 = cassa
lordo_v = Q_VEND*P_VEND; guad = Q_VEND*(P_VEND-PM1); tax_v = c(guad*TASSA); CV = comm(NESPOLA, lordo_v)
ev('vendita','vendute 13 quote a 41,80',lordo_v,-Q_VEND); ev('vendita','commissione di vendita',-CV); ev('vendita','imposta sul guadagno',-tax_v)
ev('prelievo','bonifico verso il tuo conto',-NETTO_SERVE)
div_l = quote*DIV; div_t = c(div_l*TASSA)
ev('dividendo','dividendo',div_l); ev('dividendo','imposta sul dividendo',-div_t)
cassa_set, quote_set = cassa, quote
ev('vers2_ok','arriva il secondo versamento',VERS2)
C2 = comm(NESPOLA, Q_ACQ2*P_ACQ2)
ev('ordine2','eseguite 20 quote a 39,28',-Q_ACQ2*P_ACQ2,Q_ACQ2); ev('ordine2','commissione di acquisto (2)',-C2)
val_fine = quote*P_FINE; bollo = c(val_fine*BOLLO)
ev('fine','imposta di bollo',-bollo)

titolo('Pi1-4 · l\'ordine')
r('1.500 ÷ 38,40', imp/LIMITE, 'quote', 4)
r('39 quote a 38,40', 39*LIMITE); r('… con la commissione', 39*LIMITE+C5); r('… mancano', 39*LIMITE+C5-imp)
r('38 quote a 38,40', 38*LIMITE); r('… con la commissione: soldi bloccati', 38*LIMITE+C5); r('… avanzano', imp-38*LIMITE-C5)
r('quote con la strada giusta: (1.500 − 5) ÷ 38,40', (imp-C5)/LIMITE, 'quote', 4)
deve(intero((imp-C5)/LIMITE) == Q1, '38 quote')

titolo('Pi1-5 · la conferma')
r('primo pezzo: 19 × 38,36', PEZZI[0][0]*PEZZI[0][1]); r('secondo pezzo: 19 × 38,40', PEZZI[1][0]*PEZZI[1][1])
r('le 38 quote', SPESA); usc = r('esce dal conto', SPESA+C5)
r('prezzo medio di carico (senza commissione)', PM1); deve(PM1 == c(PM1), 'prezzo medio esatto')
r('costo di una quota con la commissione dentro', usc/Q1)
r('… commissione su ogni quota', C5/Q1)
r('commissione sulla spesa', perc(C5/SPESA), '%')
r('avanza in più rispetto al previsto', contanti1-(imp-38*LIMITE-C5))
r('le 38 quote alla chiusura del 19 gennaio', Q1*CHIUS_G1); r('… il prezzo ha tolto', SPESA-Q1*CHIUS_G1)
r('… quote meno tutto quello che hai speso', Q1*CHIUS_G1-usc); r('… in percentuale', perc((Q1*CHIUS_G1-usc)/usc), '%')
r('… saldo del conto quella sera', Q1*CHIUS_G1+contanti1)
r('prezzo per uscire in pari con due commissioni, senza tassa (arrotondato in su)', ((usc+CV)/Q1).quantize(D('0.01'), rounding='ROUND_UP'))

def netto_vendita(q, p, carico, commis):
    l = D(q)*D(p); t = c(max(D(0), D(q)*(D(p)-D(carico)))*TASSA); return l, t, l-t-commis
r('… vendendo a 38,65 arrivano', netto_vendita(Q1, '38.65', PM1, CV)[2])
pari = (PM1+(C5+CV)/(Q1*(1-TASSA))).quantize(D('0.01'), rounding='ROUND_UP')
r('prezzo per uscire in pari, tassa compresa', pari); deve(netto_vendita(Q1, pari, PM1, CV)[2] >= usc > netto_vendita(Q1, pari-D('0.01'), PM1, CV)[2], 'pari con la tassa')

titolo('Pi1-6 · la vendita')
r('500 ÷ 41,80', NETTO_SERVE/P_VEND, 'quote', 4)
for q in (12, Q_VEND):
    l = q*P_VEND; g = q*(P_VEND-PM1); t = c(g*TASSA)
    r(f'{q} quote: incasso lordo', l); r(f'{q} quote: guadagno', g); r(f'{q} quote: imposta', t); netto = r(f'{q} quote: netto', l-CV-t)
    r(f'{q} quote: rispetto a 500', netto-NETTO_SERVE)
r('guadagno su una quota', P_VEND-PM1); r('… in percentuale', perc(P_VEND/PM1-1), '%')
r('costo di carico delle 13', Q_VEND*PM1)
r('guadagno sulla carta prima di vendere, 38 quote', Q1*(P_VEND-PM1)); r('guadagno preso con le 13', guad)
r('guadagno rimasto sulla carta, 25 quote', 25*(P_VEND-PM1)); r('errore: 26% su tutto l\'incasso', c(lordo_v*TASSA))
r('costo di uscita: commissione e imposta', CV+tax_v)
r('le 25 quote valgono', 25*P_VEND)
deve(12*P_VEND >= NETTO_SERVE and 12*P_VEND-CV-c(12*(P_VEND-PM1)*TASSA) < NETTO_SERVE, 'con 12 non bastano')

titolo('Pi1-6 · la stessa storia andata male')
r('prezzo sceso del', perc(P_MALE/PM1-1), '%'); r('perdita su una quota', PM1-P_MALE)
lm = r('13 quote: incasso lordo', Q_VEND*P_MALE, nota='(male)'); r('13 quote: netto (male)', lm-CV); r('13 quote: mancano a 500 (male)', NETTO_SERVE-(lm-CV))
minus = r('minusvalenza delle 13', Q_VEND*(PM1-P_MALE)); r('… quanto fa risparmiare al massimo', minus*TASSA)
r('… ultimo anno per usarla', 2026+4, '', 0)
r('… soldi persi davvero, con le due commissioni', minus+CV+C5*Q_VEND/Q1)
for q in (16, 17): r(f'{q} quote: netto (male)', q*P_MALE-CV)
r('17 quote: perdita segnata (male)', 17*(PM1-P_MALE)); r('dopo averne vendute 17, quote rimaste (male)', Q1-17, 'quote', 0)
r('38 quote: perdita sulla carta (male)', Q1*(PM1-P_MALE))
tot_m = r('saldo dopo la vendita delle 13 (male)', 25*P_MALE+contanti1+lm-CV); r('… persi sui 1.500 (male)', imp-tot_m); r('… in percentuale (male)', perc((imp-tot_m)/imp), '%')
r('per tornare al prezzo di carico deve salire del', perc(PM1/P_MALE-1), '%')
r('un azione poi guadagna 150: imponibile', 150-minus); r('… imposta', c((150-minus)*TASSA)); r('… imposta senza la minusvalenza', 150*TASSA)
r('un ETF poi guadagna 150: imposta', 150*TASSA)

titolo('Settembre-ottobre · dividendo e secondo acquisto')
r('dividendo lordo, 25 quote', div_l); r('imposta sul dividendo', div_t); r('dividendo netto', div_l-div_t)
r('(800 − 5) ÷ 39,28', (VERS2-C2)/P_ACQ2, 'quote', 4)
r('20 quote a 39,28', Q_ACQ2*P_ACQ2); r('… con la commissione', Q_ACQ2*P_ACQ2+C2); r('… degli 800 avanzano', VERS2-Q_ACQ2*P_ACQ2-C2)
costo25 = r('costo di carico delle 25 rimaste', 25*PM1); costo45 = r('costo di carico delle 45', costo25+Q_ACQ2*P_ACQ2)
PM2 = r('nuovo prezzo medio di carico', costo45/quote); deve(PM2 == c(PM2), 'secondo prezzo medio esatto')
r('errore: la media dei due prezzi', (PM1+P_ACQ2)/2)

titolo('Pi1-7 · il trimestre (30 settembre – 31 dicembre)')
S_set = r('quote al 30 settembre', quote_set*P_SET); S_set += cassa_set; r('contanti al 30 settembre', cassa_set); r('saldo al 30 settembre', S_set)
r('quote al 31 dicembre', val_fine); r('bollo', bollo); r('contanti al 31 dicembre', cassa); S_fin = r('saldo al 31 dicembre', val_fine+cassa)
r('il saldo è salito di', S_fin-S_set); r('versati nel trimestre', VERS2); r('guadagnati nel trimestre', S_fin-S_set-VERS2)
a = r('… prezzo delle 25 quote di prima', 25*(P_FINE-P_SET)); b = r('… prezzo delle 20 comprate a ottobre', 20*(P_FINE-P_ACQ2)); r('… prezzi in tutto', a+b)
r('… commissione e bollo', C2+bollo)
deve(a+b-C2-bollo == S_fin-S_set-VERS2, 'trimestre')

titolo('Pi1-7 · l\'anno intero')
vers = r('versati nell\'anno', imp+VERS2); r('prelevati', NETTO_SERVE); r('versati meno prelevati', vers-NETTO_SERVE)
ris_a = r('risultato dell\'anno', S_fin+NETTO_SERVE-vers)
r('guadagno preso vendendo', guad); lat = r('guadagno sulla carta al 31 dicembre', val_fine-costo45); r('variazione di prezzo in tutto', guad+lat)
r('dividendo lordo', div_l); lord = r('risultato prima di costi e imposte', guad+lat+div_l)
cm = r('commissioni di tre ordini', C5+CV+C2); im = r('imposte trattenute', tax_v+div_t); r('imposta di bollo', bollo); r('costi e imposte in tutto', cm+im+bollo)
deve(lord-cm-im-bollo == ris_a, 'rendiconto annuale')
r('errore: saldo meno versati', S_fin-vers)
r('imposta futura se vendi tutto a quel prezzo', c(lat*TASSA))
r('il prezzo della quota nell\'anno', perc(P_FINE/PM1-1), '%'); r('… con il dividendo', perc((P_FINE+DIV)/PM1-1), '%')
deve((P_FINE+DIV)/PM1-1 <= D('0.10'), 'un anno buono non supera il 10%')
fl = [(G['prova_ok'],PROVA),(G['vers_ok'],SALDO_VERS),(G['prelievo'],-NETTO_SERVE),(G['vers2_ok'],VERS2)]
medio = sum(x*D((G['fine']-g).days)/365 for g, x in fl)
r('soldi che c\'erano in media nell\'anno', medio, nota='ogni versamento pesato per i giorni'); r('… risultato su quella cifra', perc(ris_a/medio), '%')
def gg(a, b): return D((G[b]-G[a]).days)
ter = (38*(PM1+P_VEND)/2*gg('ordine','vendita')+25*(P_VEND+P_ACQ2)/2*gg('vendita','ordine2')+45*(P_ACQ2+P_FINE)/2*gg('ordine2','ultima'))/365*TER
r('costo annuo del fondo, già dentro il prezzo (stima)', ter); r('costi in tutto, senza imposte', cm+c(ter))
r('la vendita di giugno è costata', CV+tax_v); r('… commissione per ricomprare a ottobre', C2)
r('ricomprare 13 quote a ottobre: 13 × 39,28', 13*P_ACQ2)

# ---------------------------------------------------------------- 7. PRODOTTI, KID, CAMBIO (Pi1-3)
titolo('Pi1-3 · codici, IBAN, cambio')
CODICI = []
for nome, p, t, b11 in PRODOTTI:
    giusta = pari_luhn(b11); sbagliata = (giusta+5) % 10; cod = b11+str(sbagliata); CODICI.append(cod)
    deve(len(cod) == 12 and pari_luhn(b11) != sbagliata, 'codice inventato')
    print(f'  {cod}  {nome:<22} la cifra di controllo giusta sarebbe {giusta}: sbagliata apposta')
    r(f'prezzo {nome}', p); r(f'costo annuo {nome}', perc(t), '%'); r(f'costo annuo su 1.500 € · {nome}', 1500*t)
deve(pari_luhn('US037833100') == 5, 'la formula del codice titolo, provata su uno vero')
deve(resto97('GB82WEST12345698765432') == 1, 'la formula dell\'IBAN, provata sull\'esempio dei manuali')
for nome, i, n in (('IBAN giusto', IBAN_VERO, 27), ('IBAN del messaggio', IBAN_FALSO, 20)):
    deve(len(i) == n and resto97(i) != 1 and i[2:4] == '00', nome)
    print(f'  {nome}: {" ".join(i[k:k+4] for k in range(0,len(i),4))}  resto {resto97(i)} (vero = 1); le cifre 00 non esistono: si va da 02 a 98')
x = r('100 € con titoli +5% e dollaro −5%', 100*D('1.05')*D('0.95')); r('… in percentuale', x-100, '%')
r('… su 1.500 €', 1500*x/100-1500)
r('100 € con titoli +5% e dollaro +5%', 100*D('1.05')**2); r('100 € con titoli fermi e dollaro −5%', 100*D('0.95'))
titolo('Pi1-3 · il KID')
for s, (u, cinque) in KID.items():
    for anni, v in ((1, u), (5, cinque)):
        r(f'{s}, {anni} ann{"o" if anni==1 else "i"}: rendimento medio ogni anno', perc((v/10000)**(D(1)/anni)-1), '%', 1)
        r(f'{s}, {anni} ann{"o" if anni==1 else "i"}: con 1.500 €', v*D('0.15'))
        VALORI[f'KID {s} {anni}'] = v
r('stress a 1 anno: persi su 1.500 €', 1500-KID['stress'][0]*D('0.15'))
k1 = r('KID: costi del primo anno su 10.000 €', 10000*(TER+TRANS)); r('… gestione', 10000*TER); r('… operazioni del fondo', 10000*TRANS)
g = (KID['moderato'][1]/10000)**(D(1)/5)
r('KID: costi in 5 anni su 10.000 €', sum(k1*g**k for k in range(5)), n=0); r('costi di un anno su 1.500 €', 1500*(TER+TRANS))

# ---------------------------------------------------------------- 8. IL RIEPILOGO SBAGLIATO (Pi1-4-3)
titolo('Pi1-4-3 · tre errori: vendita, codice Hedged, limite 38,04')
LIM_SB = D('38.04'); r('limite sbagliato', LIM_SB); e = r('38 quote a 38,04', 38*LIM_SB); r('… «ti entrano», tolti 5 €', e-comm(NESPOLA, e)); r('… limite più basso di', LIMITE-LIM_SB)
deve(LIM_SB < PEZZI[0][1], 'a 38,04 nessuno vende')
h = PRODOTTI[2][1]; r('38 quote della classe Hedged', 38*h); r('… con la commissione', 38*h+C5); deve(h <= LIMITE and 38*h+C5 <= imp, 'il codice sbagliato passa')
r('… forbice su 38 quote', 38*D('0.04')); r('… per tornare indietro: due commissioni e la forbice', 2*C5+38*D('0.04'))
r('… costo annuo in più su 1.500 €', 1500*(D('0.0030')-TER))
titolo('Pi1-4-2 · il limite più basso che prende tutte le 38 quote')
LIBRO = [(19, D('38.36')), (50, D('38.42')), (120, D('38.44'))]
def compra(lim, q=38):
    presi, spesa_ = 0, D(0)
    for n, p in LIBRO:
        if p <= lim: k = min(n, q-presi); presi += k; spesa_ += k*p
    return presi, spesa_
for lim, atteso in (('38.35',0),('38.36',19),('38.40',19),('38.41',19),('38.42',38),('38.60',38)): deve(compra(D(lim))[0] == atteso, f'libro a {lim}')
r('19 quote a 38,42', 19*D('38.42')); r('tutte subito, con limite 38,42', compra(D('38.42'))[1]); r('… in più che a 38,40', compra(D('38.42'))[1]-SPESA)

# ---------------------------------------------------------------- 9. CHE COSA SUCCEDE SE
titolo('Che cosa succede se')
libro = [(10, D('38.36')), (15, D('38.60')), (13, D('39.05'))]
for q, p in libro: r(f'a mercato: {q} × {it(p)}', q*p)
m = r('a mercato: le 38 quote', sum(q*p for q, p in libro)); r('… in media', m/38); r('… se fossero tutte a 38,36', 38*D('38.36')); r('… in più', m-38*D('38.36'))
r('limite 37,50 mai toccato: guadagno mancato a fine anno', 38*(P_FINE-PM1)); r('… bastavano, sopra il minimo di giornata di 37,62', D('37.62')-D('37.50'))
r('eseguite solo 19: spesa', 19*D('38.36')); r('… con la commissione', 19*D('38.36')+C5); r('… restano fermi', imp-19*D('38.36')-C5)
r('… e il giorno dopo un altro ordine: commissioni', 2*C5); r('… sulla spesa', perc(2*C5/SPESA), '%')
ap = D('38.40')*D('1.05'); r('apre a +5%', ap); r('… 38 quote', 38*ap); r('… con la commissione', 38*ap+C5); r('… mancano', 38*ap+C5-imp); r('… in più del previsto', 38*(ap-LIMITE))
r('ordine piccolo: 2 quote a 38,40', 2*LIMITE); r('… commissione sulla spesa', perc(C5/(2*LIMITE)), '%'); r('… deve salire a, per andare in pari senza tassa', LIMITE+2*C5/2); r('… e con la tassa (arrotondato in su)', (LIMITE+2*C5/(2*(1-TASSA))).quantize(D('0.01'), rounding='ROUND_UP'))
r('800 € in otto ordini: commissioni', 8*C5); r('800 € in un ordine', C2)
titolo('Pi1-7-3 · le scelte dell\'anno')
r('tre ordini con Nespola', 3*5); r('… Corniolo in più', can-15); r('mesi per rimettere 500 €', NETTO_SERVE/RISPARMIO, 'mesi', 1)

# ---------------------------------------------------------------- 9b. LE RISERVE E I CONTI «+» DI Pi1.md
titolo('Pi1.md · conti aggiunti e riserve, lezione per lezione')
def rr(l, *x):                                                               # piu' risultati di una lezione
    for k, v in enumerate(x, 1): r(f'{l} · {k}', D(v))
T26 = lambda g_: c(max(D(0), D(g_))*TASSA)
rr('1-1', CONTO*(1-CALO), prev+ris, prev+ris-CONTO*(1-CALO), 4200-650-2*850, 9500-2300-3*1300)
rr('1-2', TASSO_DEB*100/(1-TASSA), 20*D(10), 200+90, 2000*D('.12'), 2000*D('.07')*(1-TASSA), 12/(1-TASSA), 500*D('.07'), 25*(1-TASSA), 7/(1-TASSA))
rr('1-3', imp/2, D('33.76'), imp*D('.3376'), imp*(1-D('.3376')), 240/D('.4'), 600/D('.5'))
rr('1-4', imp*(1-CALO), 1050*D('1.05')**7, 1050*D('1.05')**8, 1050*D('1.05')**2, 1500-c(1050*D('1.05')**2))
for nome, x_, a in (('−30%, 5%', math.log(1/.7)/math.log(1.05), 7.3), ('−20%, 4%', math.log(1/.8)/math.log(1.04), 5.7), ('−50%, 5%', math.log(2)/math.log(1.05), 14.2)):
    r(f'1-4 · anni per tornare: {nome}', D(str(x_)), 'anni', 1); deve(round(x_, 1) == a, nome)
deve(1050*D('1.05')**7 < 1500 < 1050*D('1.05')**8, 'tra 7 e 8 anni')
rr('2-1', 2*comm(NESPOLA, D(750)), comm(NESPOLA, D(4000)))
rr('2-2', 50000*D('.10'), 6000*D('.10'), D(5000)/6000*100, 30000*D('.20'), 20000*D('.15'), imp/CONTO*100, imp/50000*100)
rr('2-3', 250-T26(250), T26(250), 60-T26(60), T26(60), T26(200-80), T26(200))
rr('2-4', PROVA/imp*100, D(400)/((date(2026,12,23)-date(2025,12,31)).days), D(50)/800*100, D(20)/300*100)
rr('3-1', 2000*D('.0018'), 2000*D('.0045'))
def somma_luhn(b):
    t = 0
    for k, ch in enumerate(reversed(''.join(str(int(y, 36)) for y in b))): n = int(ch)*(2-k%2); t += n//10+n%10
    return t
for (nome, _, _, b11), (s_, cif) in zip(PRODOTTI, ((61,9),(58,2),(65,5),(66,4))): deve(somma_luhn(b11) == s_ and pari_luhn(b11) == cif, 'cifra '+nome)
for b in ('ZZ00QRTX5171','ZZ00QRTX5711'): deve(len(b) == 12 and pari_luhn(b[:-1]) != int(b[-1]), 'riserva '+b)
CAMBIO = D('.003')
rr('3-2', imp*D('.05'), imp*CAMBIO, imp*D('1.05')*D('.95'), 100*D('1.05')*D('.95'), imp*D('1.08')*D('.9'), imp-imp*D('1.08')*D('.9'), imp*D('.95')*D('1.1'), imp*D('1.05')*D('.952'), 2000*CAMBIO, 800*D('.10'))
rr('3-3', 5+imp*CAMBIO, 2*(5+imp*CAMBIO), 2*5, 5*imp/1000, 125*CAMBIO, 12*(5+125*CAMBIO), 5+600*CAMBIO, 2*600*CAMBIO, 5+2400*CAMBIO, 2*2400*CAMBIO)
VALORI['3-3 cambio su 125'] = D('0.375')
rr('3-4', 1500*D('.0022'), C5+imp*BOLLO, imp*BOLLO, 2000*D('.52'), 2000*D('.0018'), 800*D('.38'), 800*D('.0042'))
def quante(soldi, p, co): return intero((D(soldi)-co)/D(p))
for soldi, p, co, q in ((100,'30',4,3),(800,'27.35',4,29),(1970,'53.10',7,36)):
    deve(quante(soldi, p, co) == q, f'4-1 riserva {soldi}'); rr(f'4-1 su {soldi}', D(p), q*D(p), q*D(p)+co, soldi-q*D(p)-co)
rr('4-1 una di troppo', 37*D('53.1'), 37*D('53.1')+7)
rr('4-2', D('28.05'), 29*D('.70'), D('.90'), 36*D('.90'))
rr('4-3', D('27.53'), 29*D('27.53'), 29*D('27.53')+4, 29*D('27.53')+4-800, D('51.30')); deve(D('51.30') < D('53.10'), '51,30')
rr('5-1', 12*D('27.35'), 17*D('27.35'), 25*D('53.10'), 11*D('53.10'))
rr('5-2', D(203)/10, SPESA+9, 38*LIMITE+C5-usc, 797+D('.15'), D('797.15')/29, D('1918.60')/36)
rr('5-4', D('27.60'), 29*D('27.60')+D('2.85'), 29*D('27.60')+D('2.85')-800, 29*D('.25'), D('52.40'), 36*D('52.40')+D('51.40'), 1970-36*D('52.40')-D('51.40'), 36*D('.70'))
rr('6-1', 5*D(24), T26(20), netto_vendita(5,24,20,2)[2], netto_vendita(17,P_MALE,PM1,CV)[2], *(netto_vendita(q_, p_, k_, co)[2] for q_, p_, k_, co in ((10,31,'27.35',4),(11,31,'27.35',4),(17,58,'53.10',7),(18,58,'53.10',7))))
deve(netto_vendita(10,31,'27.35',4)[2] < 300 <= netto_vendita(11,31,'27.35',4)[2] and netto_vendita(17,58,'53.10',7)[2] < 1000 <= netto_vendita(18,58,'53.10',7)[2], '6-1 riserve')
rr('6-2', D('38.90'), 25*(D('38.90')-PM1), 25*(36-PM1), D('3.65'), 29*D('3.65'), 11*D('3.65'), 18*D('3.65'), D('4.90'), 36*D('4.90'), 18*D('4.90'))
rr('6-3', 38*P_MALE, 38*P_MALE-CV, D('24.35'), 29*3, 29*D('24.35')-4, (D('27.35')/D('24.35')-1)*100, 47, 36*D('6.10'), 36*47-7, (D('53.10')/47-1)*100)
rr('7-1', 80-50-25, 3150-2000-1000, 1720-2200+600)
rr('7-2', T26(14), 62+14-T26(14)-8-D('2.10'), T26(22), -95+22-T26(22)-12-D('3.81'), (cm+im+bollo)/lord*100)
def passa(valore, guadagno, co, ingresso):
    t = T26(guadagno); resto = D(valore)-t-co; return t, resto, c(resto*D(ingresso)), t+co+c(resto*D(ingresso)), resto-c(resto*D(ingresso))
rr('7-3', *passa(val_fine, lat, 5, '.02'), passa(val_fine, lat, 5, '.02')[4]*(D('.0180')-D('.0022')), *passa(5000, 600, 5, '.01'), *passa(1200, 0, 5, '.03'))
r('7-3 · il nuovo fondo costa in più ogni anno', D('1.80')-D('0.22'), 'punti')
# dati di partenza delle riserve: non sono risultati, ma si possono citare
for k, x_ in enumerate('0.74 2000 0.40 0.50 1.05 0.95 100000 50000 125 2400 4 7 38.41 2.10 3.81'.split()): VALORI[f'dato di riserva {k}'] = D(x_)
VALORI['7-3 circa, in piu ogni anno'] = c(passa(val_fine, lat, 5, '.02')[4]*(D('.0180')-D('.0022')), '1')
titolo('Pi1-5-3 e 6-1 · il giorno in cui è tuo')
for g_, t_ in ((date(2026,1,19),date(2026,1,21)),(date(2026,4,2),date(2026,4,8)),(date(2026,4,1),date(2026,4,7)),(date(2026,1,22),date(2026,1,26)),(date(2026,6,9),date(2026,6,11)),(date(2026,6,10),date(2026,6,12))):
    f_ = dopo(g_, 2, TARGET_CHIUSO); deve(f_ == t_, f'regolamento {g_}'); print(f'  {SETT[g_.weekday()]:<10}{g_:%d/%m}  ->  {SETT[f_.weekday()]} {f_:%d/%m}  ({(f_-g_).days} giorni sul calendario)')
deve(date(2027,10,11).weekday() == 0, 'l\'11 ottobre 2027 è lunedì')

# ---------------------------------------------------------------- 10. CONTROLLO DEL FILE .md
def numero(s): return D(s.replace('−','-').replace('.','').replace(',','.'))
def controlla(file, tutto):
    testo = open(file, encoding='utf8').read()
    prima = 0
    if not tutto:                                                            # di Pi1.md si guarda la parte 3: i numeri delle lezioni
        a_ = testo.index('## 3. '); prima = testo[:a_].count('\n'); testo = testo[a_:testo.index('## 4. ')]
    righe = testo.split('\n')
    print(f'\n== Controllo di {os.path.basename(file)}: {len(righe)} righe')
    n_conti = 0
    N = r'−?\d[\d.]*(?:,\d+)?%?'
    for i, riga in enumerate(righe, prima+1):
        pulita = re.sub(r'\]\([^)]*\)', ']', riga).replace('**','').replace('ln(','(#').replace('ln 1','#1').replace(' €','').replace(' quote','')
        pulita = re.sub(r'(?<=\d)\. ', ' ; ', pulita)                          # il punto a fine frase non e' delle migliaia
        for m in re.finditer(rf'((?:\(|{N})[\d.,%()×÷+− ]*[×÷+−][\d.,%()×÷+− ]*?)\s*=\s*(circa )?({N})', pulita):
            sin, circa, des = m.group(1).strip(), m.group(2), m.group(3)
            if sin.count('(') != sin.count(')'): continue
            e = re.sub(r'\d[\d.]*(?:,\d+)?%?', lambda k: f"(D('{numero(k.group().rstrip('%'))}')" + ('/100)' if k.group().endswith('%') else ')'), sin)
            e = e.replace('×','*').replace('÷','/').replace('−','-').replace('+','+')
            try: v = eval(e, {'D': D})
            except Exception as err: print('  riga', i, 'non letto:', sin, err); continue
            if not isinstance(v, D): print('  riga', i, 'non letto:', sin); continue
            dec = len(des.rstrip('%').split(',')[1]) if ',' in des else 0
            w = numero(des.rstrip('%'))
            if des.endswith('%'): v *= 100
            n_conti += 1
            deve(c(v, D(1).scaleb(-dec)) == w, f'riga {i}: {sin} = {des} (fa {it(v,4)})')
    noti = {abs(v) for v in VALORI.values()}
    base = [CONTO,*PREVISTE.values(),SPESE_MESE,RISPARMIO,CORSO,DEBITO,SOPPORTO,PROVA,SALDO_VERS,VERS2,LIMITE,D('38.36'),CHIUS_G1,P_VEND,DIV,P_SET,P_ACQ2,P_FINE,P_MALE,
            NETTO_SERVE,CORNIOLO['canone'],D(5),D(0),D(100),D(1200),D(10000),D(150),D('38.32'),D('38.35'),D('38.42'),D('38.44'),D('38.28'),D('38.60'),D('39.05'),D('37.50'),D('37.62'),D('0.04')]
    noti |= {abs(D(x)) for x in base}
    noti |= {c(x) for x in noti}
    ignoti = []
    for i, riga in enumerate(righe, prima+1):
        if '<!--' in riga: continue
        pulita = re.sub(r'\]\([^)]*\)', ']', riga)
        cerca = r'(?<![\w,.])[−+]?(\d[\d.]*(?:,\d+)?) €' if tutto else r'(?<![\w,.])[−+]?(\d[\d.]*,\d\d(?!\d)|\d[\d.]*(?:,\d+)?(?= €))(?!%)'
        for m in re.finditer(cerca, pulita.replace('**','')):
            if numero(m.group(1)) not in noti: ignoti.append((i, m.group()))
    print(f'  conti rifatti: {n_conti}; cifre in euro fuori dallo script: {len(ignoti)}')
    for x in ignoti: print('   riga %d: %s' % x); GUAI.append(str(x))
    for cod in re.findall(r'ZZ[0-9A-Z]{10}', testo): deve(cod in CODICI+['ZZ00QRTX5171','ZZ00QRTX5711'], 'codice '+cod)
    for i in re.findall(r'\b(?:IT|LT)00(?: ?[0-9A-Z]{1,4})+', testo): deve(i.replace(' ','') in (IBAN_VERO, IBAN_FALSO), 'IBAN '+i)
    # righe dei documenti: `etichetta | valore`, al massimo 38 caratteri (schermo da 340 pixel)
    n_doc = 0
    for i, riga in enumerate(righe, 1):
        for x in re.findall(r'`([^`]+ \| [^`]+)`', riga):
            n_doc += 1; deve(len(x.replace(' | ',' ')) <= 38, f'riga {i} troppo lunga ({len(x)}): {x}')
    print(f'  righe di documenti misurate: {n_doc}')
if 'controlla' in sys.argv: controlla(MD, True); controlla(MAPPA, False)
print('\nTUTTO TORNA' if not GUAI else f'\n{len(GUAI)} COSE DA GUARDARE')
sys.exit(1 if GUAI else 0)
