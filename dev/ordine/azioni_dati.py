# I numeri della storia di «Azioni» e gli attrezzi comuni a tutti i capitoli (la scheda di Velonda, le tabelle delle tre aziende).
# Ogni cifra delle lezioni esce da qui: se ne cambia una, i controlli sotto dicono dove i conti non tornano. La storia a parole è in AZIONI.md.
from fractions import Fraction as Fr
from lezioni_lib import SCHEDA

# =====================================================================================================
# I CONTI DELLE TRE AZIENDE (milioni di euro, tranne prezzo e azioni)
# AMM = ammortamenti · CFO = flusso di cassa operativo · DIV = dividendi pagati in tutto · G = crescita degli utili attesa dagli analisti per i prossimi anni (%)
# =====================================================================================================
AZ = dict(
    velonda=dict(P=12, N=20, R=300, EBIT=24, AMM=6, INT=4, U=15, PN=120, D=80, C=20, CFO=20, DIV=9, G=8),
    pedalta=dict(P=45, N=4, R=120, EBIT=12.5, AMM=2.5, INT=0.5, U=9, PN=45, D=10, C=20, CFO=10, DIV=2.25, G=15),
    nordciclo=dict(P=4.2, N=50, R=525, EBIT=38, AMM=9.5, INT=10, U=21, PN=300, D=200, C=30, CFO=30, DIV=15, G=2))
def conti(a):
    cap = a['P'] * a['N']; ev = cap + a['D'] - a['C']; eps = a['U'] / a['N']; ebitda = a['EBIT'] + a['AMM']
    return dict(cap=cap, eps=eps, pe=cap / a['U'], bvps=a['PN'] / a['N'], pb=cap / a['PN'], ps=cap / a['R'], ev=ev, evebit=ev / a['EBIT'], roe=a['U'] / a['PN'], marg=a['U'] / a['R'],
                ebitda=ebitda, evebitda=ev / ebitda, evs=ev / a['R'], pcf=cap / a['CFO'], cfps=a['CFO'] / a['N'], dps=a['DIV'] / a['N'], pay=a['DIV'] / a['U'], dy=a['DIV'] / cap,
                eps1=eps * (1 + a['G'] / 100), pe1=a['P'] / (eps * (1 + a['G'] / 100)), gsost=(1 - a['DIV'] / a['U']) * a['U'] / a['PN'])
K = {k: conti(v) for k, v in AZ.items()}
vicino = lambda a, b, e=1e-9: abs(a - b) < e
for k, a in AZ.items():   # il conto economico torna: (risultato operativo - interessi) meno il 25% di imposte = utile netto; interessi = 5% dei debiti
    assert vicino((a['EBIT'] - a['INT']) * 0.75, a['U']), k
    assert vicino(a['INT'], 0.05 * a['D']), k
    assert vicino(K[k]['pb'], K[k]['pe'] * K[k]['roe']) and vicino(K[k]['ps'], K[k]['pe'] * K[k]['marg']), k
V, PD, NC = K['velonda'], K['pedalta'], K['nordciclo']
assert (V['cap'], PD['cap'], NC['cap']) == (240, 180, 210)
assert (V['eps'], PD['eps'], round(NC['eps'], 2)) == (0.75, 2.25, 0.42)
assert [round(x['pe'], 6) for x in (V, PD, NC)] == [16, 20, 10]
assert [round(x['pb'], 6) for x in (V, PD, NC)] == [2, 4, 0.7]
assert [round(x['ps'], 6) for x in (V, PD, NC)] == [0.8, 1.5, 0.4]
assert (V['ev'], PD['ev'], NC['ev']) == (300, 170, 380)
assert [round(x['evebit'], 6) for x in (V, PD, NC)] == [12.5, 13.6, 10]
assert [round(x['roe'], 6) for x in (V, PD, NC)] == [0.125, 0.2, 0.07]
assert [round(x['marg'], 6) for x in (V, PD, NC)] == [0.05, 0.075, 0.04]
# ---- i numeri nati con la seconda stesura del capitolo 5 ----
assert (V['ebitda'], PD['ebitda'], NC['ebitda']) == (30, 15, 47.5)
assert [round(x['evebitda'], 2) for x in (V, PD, NC)] == [10, 11.33, 8]
assert [round(x['evs'], 1) for x in (V, PD, NC)] == [1.0, 1.4, 0.7]
assert [round(x['pcf'], 6) for x in (V, PD, NC)] == [12, 18, 7]                       # prezzo su flusso di cassa operativo
assert [round(x['cfps'], 6) for x in (V, PD, NC)] == [1, 2.5, 0.6]
assert [round(x['dps'], 4) for x in (V, PD, NC)] == [0.45, 0.5625, 0.3]               # dividendo per azione
assert [round(x['pay'], 4) for x in (V, PD, NC)] == [0.6, 0.25, 0.7143]               # payout
assert [round(x['dy'] * 100, 2) for x in (V, PD, NC)] == [3.75, 1.25, 7.14]           # rendimento del dividendo
assert [round(x['gsost'], 6) for x in (V, PD, NC)] == [0.05, 0.15, 0.02]              # crescita sostenibile = quota trattenuta x ROE
assert [round(x['eps1'], 4) for x in (V, PD, NC)] == [0.81, 2.5875, 0.4284]           # utile per azione atteso tra un anno
assert [round(x['pe1'], 1) for x in (V, PD, NC)] == [14.8, 17.4, 9.8]                 # P/E atteso
# il flusso di cassa di Velonda: utile 15 + ammortamenti 6 - 1 di magazzino e crediti in più = 20; meno 14 di investimenti, più 3 di debiti nuovi = 9, cioè i dividendi
VCASSA = dict(ccn=1, inv=14, debiti=3)
assert AZ['velonda']['U'] + AZ['velonda']['AMM'] - VCASSA['ccn'] == AZ['velonda']['CFO'] == 20
assert AZ['velonda']['CFO'] - VCASSA['inv'] + VCASSA['debiti'] == AZ['velonda']['DIV'] == 9
assert AZ['pedalta']['U'] + AZ['pedalta']['AMM'] - 1.5 == AZ['pedalta']['CFO'] and AZ['nordciclo']['U'] + AZ['nordciclo']['AMM'] - 0.5 == AZ['nordciclo']['CFO']
# tutto cresce del 5%: utili trattenuti 6 su 120 di patrimonio; debito netto da 60 a 63
assert vicino((15 - 9) / 120, 0.05) and vicino((80 + 3 - 20) / 60, 1.05)
# ---- la prima strada (i soldi che arriveranno): Nora chiede il 9% (3% senza rischio + 6% per il rischio) ----
R9 = Fr(9, 100); G5 = Fr(5, 100)
DIVN = [Fr(48, 100), Fr(51, 100), Fr(54, 100)]                                          # i dividendi annunciati per i prossimi tre anni
assert (DIVN[0] + Fr(1260, 100)) / (1 + R9) == 12                                       # un anno: dividendo 0,48 e rivendita a 12,60
PVD = [DIVN[k] / (1 + R9) ** (k + 1) for k in range(3)]
assert [round(float(x), 2) for x in PVD] == [0.44, 0.43, 0.42] and round(float(sum(PVD)), 2) == 1.29
assert round(float(sum(PVD) + 14 / (1 + R9) ** 3), 2) == 12.10                          # tre anni, rivendita a 14
assert round(float((DIVN[2] + 14) / (1 + R9) ** 3), 2) == 11.23
assert DIVN[0] / (R9 - G5) == 12                                                        # Gordon: 0,48 / (9% - 5%)
assert [float(DIVN[0] / (R9 - Fr(g, 100))) for g in (4, 5, 6, 7)] == [9.6, 12, 16, 24]
assert [float(DIVN[0] / (Fr(r, 100) - G5)) for r in (8, 9, 10, 11)] == [16, 12, 9.6, 8]
assert DIVN[0] / 12 + G5 == R9                                                          # il rendimento nascosto nel prezzo: 4% + 5%
P3 = DIVN[2] * (1 + G5) / (R9 - G5)                                                     # due fasi: il valore finale tra tre anni
assert P3 == Fr(14175, 1000) and round(float(P3 / (1 + R9) ** 3), 2) == 10.95 and round(float(sum(PVD) + P3 / (1 + R9) ** 3), 2) == 12.23
assert Fr(60, 100) / (R9 - G5) == 15                                                    # il P/E giusto di Velonda sugli utili attesi
assert round(0.30 * 1.02 / (0.10 - 0.02), 3) == 3.825 and round((15 / 21) / (0.10 - 0.02), 1) == 8.9   # Nordciclo, per cui Nora chiede il 10%
assert round(0.306 / 4.2 * 100, 1) == 7.3
# ---- la seconda strada (il confronto) ----
media = lambda a, b: (a + b) / 2
assert vicino(media(PD['pe'], NC['pe']) * V['eps'], 11.25)
assert vicino(media(PD['pcf'], NC['pcf']) * V['cfps'], 12.5)
assert vicino(media(PD['pb'], NC['pb']) * V['bvps'], 14.1) and vicino(media(PD['ps'], NC['ps']) * 15, 14.25)
assert vicino(media(PD['evebitda'], NC['evebitda']) * V['ebitda'], 290) and vicino((290 - 60) / 20, 11.5)
assert vicino(14 * V['eps'], 10.5)                                                      # contro la sua storia: P/E medio di dieci anni 14
# ---- la terza strada (i pezzi) e la liquidazione ----
PEZZI = [('Fabbriche e terreni', 110, 140), ('Marchio', 0, 20), ('Magazzino', 70, 62), ('Crediti verso i clienti', 50, 48), ('Cassa', 20, 20)]
assert sum(p[1] for p in PEZZI) == 250 and sum(p[2] for p in PEZZI) == 290 and 250 - 130 == AZ['velonda']['PN']
assert vicino((290 - 130) / 20, 8) and vicino((200 - 130) / 20, 3.5)
# ---- l'utile per azione diluito (ipotesi di scuola: Velonda non ha né convertibili né opzioni) ----
assert vicino((15 + 20 * 0.05 * 0.75) / (20 + 2.5), 0.70)                               # prestito convertibile da 20 milioni al 5%, in 2,5 milioni di azioni
assert vicino(3 - 3 * 8 / 12, 1) and round(15 / 21, 2) == 0.71                          # 3 milioni di opzioni a 8 euro, con l'azione a 12
assert vicino(15 / 22, 0.6818181818181818)                                              # media pesata: 20 milioni per sei mesi, 24 per gli altri sei

# =====================================================================================================
# CAPITOLO 1 · COS'È UN PEZZO DI AZIENDA?  La storia di Velonda in Borsa e i conti di Nora
# Dodici anni fa: 15 milioni di azioni, tutte della famiglia Rinaldi. Alla quotazione, a 8 €, 5 milioni di azioni nuove e 3 milioni vendute dalla famiglia.
# =====================================================================================================
QUOT = dict(anni=12, prezzo=8, prima=15, nuove=5, vendute=3)
assert QUOT['prima'] + QUOT['nuove'] == AZ['velonda']['N'] == 20
assert QUOT['nuove'] * QUOT['prezzo'] == 40 and QUOT['vendute'] * QUOT['prezzo'] == 24 and (QUOT['nuove'] + QUOT['vendute']) * QUOT['prezzo'] == 64
FAMIGLIA = QUOT['prima'] - QUOT['vendute']                                              # i Rinaldi hanno 12 milioni di azioni: il 60%. Il flottante è il 40%, 8 milioni (come nel capitolo 5)
assert FAMIGLIA == 12 and vicino(FAMIGLIA / 20, 0.6) and 20 - FAMIGLIA == QUOT['nuove'] + QUOT['vendute'] == 8
NORA = 3000 / AZ['velonda']['P']                                                        # 250 azioni: lo 0,00125% di Velonda
assert NORA == 250 and vicino(NORA / 20e6 * 100, 0.00125)
assert (NORA * V['eps'], NORA * V['dps'], NORA * (V['eps'] - V['dps'])) == (187.5, 112.5, 75)
# chi presta e chi è socio: interessi 4 in ogni caso; ai soci quello che resta dopo il 25% di imposte
assert [(x - 4) * 0.75 for x in (6, 24, 48)] == [1.5, 15, 33] and vicino(1 - 1.5 / 15, 0.9) and vicino(1 - 6 / 24, 0.75)
assert AZ['velonda']['EBIT'] - AZ['velonda']['INT'] - 5 == AZ['velonda']['U']            # il ponte: 24 - 4 di interessi - 5 di imposte = 15
assert vicino((200 - 130) / 20, 3.5) and (90 - 60) / 10 == 3                             # in liquidazione: prima i debiti (130 in tutto), poi i soci
# le classi di azioni: 14 azioni su 100 con dieci voti l'una
assert round(140 / 226 * 100) == 62 and round(100 / 190 * 100) == 53
# aumento di capitale (ipotesi di scuola): 4 milioni di azioni nuove, una ogni cinque
assert vicino(250 / 24e6 * 100, 0.00104, 1e-5) and vicino(300 / 24e6, 250 / 20e6) and vicino(1 - 20 / 24, 1 / 6)
assert (36 / 12, 36 / 6) == (3, 6) and round(3 / 23 * 100) == 13 and round(6 / 26 * 100) == 23
# i fatti veri del capitolo: i conti fatti sulle cifre delle fonti (FONTI_AZIONI.md)
assert round(0.906 * (130.38 / 140.66), 3) == 0.840 and round((130.38 / 140.66 - 1) * 100, 1) == -7.3     # Tokyo 2022 vista in euro
assert [round(1.052 ** 125), round(1.017 ** 125, 1), round(1.005 ** 125, 2)] == [565, 8.2, 1.87]           # 125 anni di interesse composto
assert round((7054.98 / 38915.87 - 1) * 100) == -82                                                       # il Nikkei dal 1989 al 2009
assert round(180 * 38) == 6840 and round(241.233615 * 38) == 9167 and 17 < 38 * 0.47 < 18                  # Facebook: a chi sono andati i soldi
assert round((551 + 1126) / 17.25, 1) == 97.2 and round(347.51 / 17.25, 1) == 20.1 and (round(551 / 3.5), round(1126 / 5)) == (157, 225)   # GameStop
assert round((141000 + 342606985) / (2181270402 + 343179151) * 100, 1) == 13.6                             # Meta: le azioni del fondatore
assert round(18400 / AZ['velonda']['R']) == 61                                                             # Ferrero contro Velonda

# =====================================================================================================
# CAPITOLO 6 · COME LA COMPRO?  Il libro degli ordini di Velonda, l'asta di apertura, i costi di Nora
# Il libro è una fotografia di scuola: tre livelli per parte, intorno a un prezzo di mezzo di 12,00 €.
# =====================================================================================================
LETTERA = [(12.02, 100), (12.05, 100), (12.10, 300)]                                     # chi vende: prezzo, azioni in attesa
DENARO = [(11.98, 150), (11.95, 200), (11.90, 400)]                                      # chi compra
def a_mercato(q, lato):                                                                  # un ordine a mercato sale (o scende) nel libro, un livello dopo l'altro
    pezzi = []
    for p, n in lato:
        k = min(q, n); q -= k
        if k: pezzi.append((p, k, round(p * k, 2)))
    assert q == 0, 'il libro non basta'
    return round(sum(x[2] for x in pezzi), 2), pezzi
SPESA, PEZZI = a_mercato(int(NORA), LETTERA)
assert SPESA == 3012 and [x[1:] for x in PEZZI] == [(100, 1202), (100, 1205), (50, 605)] and round(SPESA / NORA, 3) == 12.048
assert round(LETTERA[0][0] - DENARO[0][0], 2) == 0.04 and round(0.04 / 12 * 100, 2) == 0.33 and round(0.04 * NORA, 2) == 10    # la differenza denaro-lettera; i 10 € di chi compra e rivende subito
assert round((20.10 - 19.90) / 20 * 100, 6) == 1 and (round(0.02 * 500), round(0.20 * 500)) == (10, 100) and round(90 / 5000 * 100, 1) == 1.8
assert 200 * 5.00 + 200 * 5.10 == 2020 and 2020 / 400 == 5.05                                                                 # l'esercizio sull'ordine a mercato
assert round(300 * 3.00 + 500 * 3.20 + 1200 * 3.60) == 6820 and round(6820 / 2000, 2) == 3.41 and round((3.41 / 3 - 1) * 100) == 14 and round((3.60 / 3 - 1) * 100) == 20
assert round(0.02 * NORA) == 5 and round((12.30 - 12.02) * NORA) == 70                                                         # il limite troppo stretto: 5 € da risparmiare, 70 € persi
# lo stop: 2 € messi in conto, 3,50 € persi
assert (NORA * 2, NORA * 3.5) == (500, 875) and (400 * (25 - 22), 400 * (25 - 18)) == (1200, 2800) and (300 * 9, 300 * 7) == (2700, 2100)
# l'asta di apertura: gli ordini con limite arrivati prima delle 9:00 (ipotesi di scuola: una buona notizia nella notte)
ASTA_C = {12.40: 200, 12.30: 300, 12.20: 300, 12.10: 400}                                # comprano, fino a questo prezzo
ASTA_V = {12.00: 100, 12.10: 300, 12.20: 300, 12.30: 500}                                # vendono, da questo prezzo
def asta(p):
    c = sum(n for q, n in ASTA_C.items() if q >= p - 1e-9); v = sum(n for q, n in ASTA_V.items() if q <= p + 1e-9)
    return c, v, min(c, v)
assert [asta(p) for p in (12.00, 12.10, 12.20, 12.30, 12.40)] == [(1200, 100, 100), (1200, 400, 400), (800, 700, 700), (500, 1200, 500), (200, 1200, 200)]
assert max((asta(p)[2], p) for p in (12.00, 12.10, 12.20, 12.30, 12.40)) == (700, 12.20)   # vince 12,20 €: 700 azioni, e 100 richieste restano senza venditore
# i costi di Nora: 5 € di commissione (la sua banca) + 12 € tra differenza denaro-lettera e impatto = 17 €
COSTO = 5 + (SPESA - 3000)
assert COSTO == 17 and round(COSTO / 3000 * 100, 2) == 0.57 and round(2 * COSTO / 3000 * 100, 1) == 1.1 and round(1.1 * 12) == 13 and round(1.1 / 10, 1) == 0.1
assert V['cap'] == 240 < 500                                                            # Velonda sta sotto la soglia dell'imposta italiana sugli acquisti di azioni
assert [round(0.03 * n, 2) for n in (10, 250, 2000)] == [0.3, 7.5, 60] and 8 + round(0.03 * 200, 2) == 14
assert (12 * 2.50, round(30 / 1200 * 100, 1), round(5 / 1200 * 100, 1)) == (30, 2.5, 0.4) and round(1.2 / 6, 1) == 0.2 and round(1.2 * 6, 1) == 7.2
assert (24 * 16, round(384 / 2000 * 100), 24 * 2 * 1, 384 // 2) == (384, 19, 48, 192) and round(16 / 2000 * 100, 1) == 0.8
# dopo il clic: il dividendo di Nora e il prezzo dopo lo stacco
assert NORA * V['dps'] == 112.5 and round(20 - 0.80, 2) == 19.2 and round(0.80 / 20 * 100) == 4 and 10000 - 9200 == 800
# i fatti veri del capitolo: i conti fatti sulle cifre delle fonti (FONTI_AZIONI.md)
assert 100 / 16 == 6.25                                                                 # un sedicesimo di dollaro, in centesimi
assert round(7.8 / 4.2, 1) == 1.9                                                       # 24 agosto 2015: il punto più basso contro la chiusura
assert round(53.8 + 10 + 92.805705, 1) == 156.6                                         # Galleon: confisca, multa e sanzione

# =====================================================================================================
# CAPITOLO 7 · COSA MI SPETTA DA SOCIO?  Dividendo, riacquisto, frazionamenti, aumento di capitale, voto
# Ipotesi di scuola del capitolo: il dividendo straordinario da 0,50 €, il riacquisto da 9 milioni, il raggruppamento e il frazionamento,
# l'aumento di capitale da 36 milioni (una azione nuova ogni cinque, a 9 €: le stesse 4 milioni di azioni del capitolo 1), il consiglio di 9 membri.
# =====================================================================================================
DPS = V['dps']
IMP = 0.26                                                                                # l'imposta italiana sui dividendi di oggi (FONTI_AZIONI.md, capitolo 7)
assert DPS == 0.45 and round(12 - DPS, 2) == 11.55 and NORA * 11.55 + NORA * DPS == 3000   # lo stacco: il valore passa dalle azioni al conto
assert AZ['velonda']['C'] - AZ['velonda']['DIV'] == 11 and V['cap'] - AZ['velonda']['DIV'] == 231 and round(231 / 20, 2) == 11.55
assert round(NORA * DPS * IMP, 2) == 29.25 and round(NORA * DPS * (1 - IMP), 2) == 83.25 and round(NORA * 11.55 + 83.25, 2) == 2970.75
assert 400 * 24 + round(400 * 1 * (1 - IMP)) == 9896 and 10000 - 9896 == 104
assert 0.50 * 20 == 10 and NORA * 0.50 == 125 and round(125 * IMP, 2) == 32.5              # lo straordinario da 0,50 €: metà della cassa
assert round(29.97 - 27.45, 2) == 2.52 and round(2.52 / 29.97 * 100, 1) == 8.4 and round(2.52 / 3.08 * 100) == 82   # Microsoft 2004
# rendimento del dividendo e payout
assert round(V['dy'] * 100, 2) == 3.75 and round(NC['dy'] * 100, 1) == 7.1 and round(0.30 / 3 * 100) == 10
assert round(AZ['nordciclo']['DIV'] / AZ['nordciclo']['U'] * 100) == 71 and round(15 / 12 * 100) == 125 and round(12 / 10 * 100) == 120
assert AZ['nordciclo']['INT'] == 10 and AZ['nordciclo']['D'] == 200 and round(1 - PD['pay'], 2) == 0.75   # Nordciclo: interessi e debiti; Pedalta tiene tre quarti
assert round(2.60 / 20 * 100) == 13 and round(0.60 / 20 * 100) == 3 and round(0.50 / 25 * 100) == 2 and round(2.50 / 25 * 100) == 10
assert round((47 - 16) / 47 * 100) == 66                                                  # Shell 2020: due terzi in meno
# il riacquisto: gli stessi 9 milioni, a 12 €
RIA = AZ['velonda']['DIV'] / 12                                                           # 0,75 milioni di azioni
assert RIA == 0.75 and 20 - RIA == 19.25 and round(231 / 19.25, 2) == 12.0 and round(15 / 19.25, 2) == 0.78
assert round(RIA / 20 * 100, 2) == 3.75 and round((20 / 19.25 - 1) * 100, 1) == 3.9
assert round((200 - 9) / 19.25, 2) == 9.92 and round((200 - 9) / 20, 2) == 9.55 and round((200 - 9) / 20 + 0.45, 2) == 10.0   # ricomprare caro
assert round((280 - 9) / 19.25, 2) == 14.08 and round((280 - 9) / 20 + 0.45, 2) == 14.0     # ricomprare a buon prezzo: il contrario
assert round(100 / 45, 2) == 2.22 and round((100 / 45) / (100 / 50) * 100 - 100, 1) == 11.1
assert round(1020 / 665, 2) == 1.53 and 1020 + 665 == 1685                               # S&P 500: riacquisti e dividendi
# frazionamenti, raggruppamenti, azioni gratuite: la torta resta 240
assert [240 / n for n in (20, 40, 2, 24)] == [12, 6, 120, 10] and [NORA * 2, NORA // 10, NORA + NORA // 5] == [500, 25, 300]
assert 500 * 6 == 25 * 120 == 300 * 10 == 3000 and 360 // 20 == 18 and 18 * 60 == 360 * 3 == 1080
assert 5 * 12 / 6 == 10 and round(12 * 1.2, 2) == 14.4 and 40 * 5 == 200
# l'aumento di capitale: una azione nuova ogni cinque, a 9 €
TERP = (5 * 12 + 9) / 6
assert TERP == 11.5 and (240 + 36) / 24 == 11.5 and 4 * 9 == 36 and 12 - TERP == 0.5 and 5 * (12 - TERP) == 2.5
assert NORA // 5 * 9 == 450 and (NORA + NORA // 5) * TERP == 3450 and NORA * 0.5 + NORA * TERP == 3000 and NORA * TERP == 2875
assert round(1 - 20 / 24, 4) == round(1 / 6, 4) and round(9 / 12 * 100) == 75
assert (4 * 20 + 10) / 5 == 18 and round((20 - 18) / 20 * 100) == 10
assert round(5 / 18 * 100, 1) == 27.8 and round(1 - 5 / (5 + 13 * 0.38), 3) == 0.497    # UniCredit 2017: la fetta di chi non fa niente, e il valore del diritto con lo sconto del 38%
assert 1606876817 * 809 == 1299963344953                                                   # UniCredit: azioni nuove per 8,09 € = l'importo massimo del comunicato, in centesimi

# =====================================================================================================
# CAPITOLO 8 · COME MISURO COM'È ANDATA?  Prezzo e rendimento totale, pesi degli indici, chi entra e chi esce, il paragone, l'anno di Nora
# Ipotesi di scuola del capitolo: i trent'anni al 5% e al 9%, l'indice di due aziende, Velonda a 12,10 € dopo un anno, l'indice delle piccole
# aziende italiane a +14%, l'anno di Nordciclo (−15%, utile da 21 a 12 milioni), Marco, Ivo e il portafoglio metà e metà.
# =====================================================================================================
# 8-01 · prezzo e rendimento totale: 4 punti l'anno di dividendi, reinvestiti, fanno tre volte tanto
assert round(1000 * 1.05 ** 30) == 4322 and round(1000 * 1.09 ** 30) == 13268 and 13268 - 4322 == 8946 and round(13268 / 4322, 1) == 3.1
assert round(0.48 / AZ['velonda']['P'] * 100) == 4                                           # il dividendo dell'anno prossimo è il 4% del prezzo (capitolo 5)
assert round(111445 / 50850, 2) == 2.19 and 2026 - 2000 == 26                                # FTSE MIB Total Return, agosto 2025 contro luglio 2000; il record del 2000 superato nel 2026
assert round((42000 / 40000 - 1) * 100) == 5 and round((109000 / 100000 - 1) * 100) == 9      # calcola tu: 4 punti di dividendi
assert round(12 + 4 - 0.3, 1) == 15.7                                                        # il fondo che copia il FTSE MIB: prezzo, più dividendi, meno costi
# 8-02 · tre modi di pesare lo stesso giorno: +8%, 0%, −8,2%
assert round(0.9 * 10 + 0.1 * -10, 6) == 8 and (10 + -10) / 2 == 0 and 900 / 100 == 9
assert 50 + 500 == 550 and round(50 * 1.1 + 500 * 0.9, 6) == 505 and round((505 / 550 - 1) * 100, 1) == -8.2
assert V['cap'] * (20 - FAMIGLIA) / 20 == 96                                                 # Velonda a flottante: 96 milioni su 240
assert round(26.3 - 13.9, 1) == 12.4                                                         # S&P 500 nel 2023: capitalizzazione contro pesi uguali, «12 punti»
assert round(0.6 * 5 + 0.3 * -10 + 0.1 * 20, 6) == 2 and (5 - 10 + 20) / 3 == 5               # calcola tu
# 8-03 · Tesla: quanto devono comprare i fondi che copiano l'S&P 500
assert round(4600 * 0.016, 1) == 73.6
# 8-04 · il paragone
assert round(100 - 72.85 - 5.67 - 3.52, 2) == 17.96 and round(100 - 72.09 - 5.68 - 3.63, 2) == 18.6   # MSCI World: «tutti gli altri», meno del 20%
assert round((1.30 * 0.75 - 1) * 100, 1) == -2.5 and round((1.20 * 0.90 - 1) * 100) == 8              # Ivo contro l'indice, in due anni
assert 0.5 * 10 + 0.5 * 4 == 7 and 42 - 30 == 12 and 28 - 22 == 6                                     # il paragone metà e metà; Marco
# 8-05 · l'anno di Nora: Velonda da 12 € a 12,10 €, con il dividendo di 0,45 € del capitolo 7
P1 = 12.10
assert SPESA + 5 == 3017 and NORA * P1 == 3025 and round(NORA * DPS * (1 - IMP), 2) == 83.25
assert round((P1 / 12 - 1) * 100, 1) == 0.8 and round((P1 - 12 + DPS) / 12 * 100, 1) == 4.6
assert round((NORA * P1 + 83.25 - 3017) / 3017 * 100, 1) == 3.0 and round(NORA * P1 + 83.25 - 3017, 2) == 91.25
assert round((COSTO + 29.25) / 3000 * 100, 1) == 1.5                                       # il punto e mezzo che manca: costi dell'acquisto e imposte sul dividendo
assert round(V['eps'] * 1.05, 4) == 0.7875 and round(P1 / (V['eps'] * 1.05), 1) == 15.4 and round(V['pe']) == 16   # il P/E scende da 16 a 15,4
assert round(4.6 - 14, 1) == -9.4                                                          # «9 punti» sotto l'indice
assert round(21.0 - -19.9, 1) == 40.9                                                      # Berkshire 1999 contro l'S&P 500: «40 punti»
assert round(15 / 12 * 100) == 125                                                         # Nordciclo con 12 milioni di utile: darebbe più di quanto guadagna
assert 100 * 20 + 10 == 2010 and 100 * 20.60 == 2060 and round(100 * 1 * (1 - IMP)) == 74 and round(2060 + 74 - 2010) == 124   # calcola tu
assert round(124 / 2010 * 100, 1) == 6.2 and round((20.60 - 20) / 20 * 100) == 3 and 1 / 20 * 100 == 5

# =====================================================================================================
# CAPITOLO 2 · COSA FA E COME GUADAGNA?  Modello d'impresa, margini, costi fissi e variabili, punto di pareggio, una prima previsione
# I costi di Velonda divisi in variabili e fissi (sono i numeri della storia, da qui in avanti): 80.000 bici a 3.000 €, con 2.100 € di pezzi
# e montaggio; 60 milioni di ricambi, batterie e riparazioni, che costano il 20%; 96 milioni di costi fissi (54 persone, 20 fabbrica e uffici,
# 16 pubblicità e negozi, 6 ammortamenti). Ipotesi di scuola: la bici da corsa di Pedalta, gli scenari, il montaggio fatto fuori, le aziende A e B.
# =====================================================================================================
BICI, PREZZO_BICI, CV_BICI, RICAMBI = 80000, 3000, 2100, 60
CF = 54 + 20 + 16 + AZ['velonda']['AMM']
assert CF == 96 and BICI * PREZZO_BICI / 1e6 + RICAMBI == AZ['velonda']['R'] == 300
MC_BICI = BICI * (PREZZO_BICI - CV_BICI) / 1e6; MC_RIC = RICAMBI * 0.8; MC = MC_BICI + MC_RIC
assert (MC_BICI, MC_RIC, MC) == (72, 48, 120) and MC / 300 == 0.4 and MC - CF == AZ['velonda']['EBIT'] == 24
assert BICI * CV_BICI / 1e6 + RICAMBI * 0.2 == 180 and (PREZZO_BICI - CV_BICI) / PREZZO_BICI == 0.3
assert MC_RIC / MC == 0.4 and RICAMBI / 300 == 0.2                                         # un quinto dei ricavi, due quinti del margine
assert 900 + round(750 * 0.8) == 1500                                                     # calcola tu: quanto vale una bici venduta
assert round(5323 / 10383 * 100) == 51 and round((269912 - 239886) / 269912 * 100, 1) == 11.1   # Costco, anno fiscale 2025
ro = lambda r, m=0.4, cf=CF: round(r * m - cf, 6)
# 2-02 · margini e utile
assert 300 - 180 - 96 - 4 - 5 == 15 == AZ['velonda']['U'] and round(24 / 300 * 100) == 8 and round(15 / 300 * 100) == 5
assert [round(AZ[k]['U'] / AZ[k]['R'] * 100, 1) for k in ('pedalta', 'velonda', 'nordciclo')] == [7.5, 5.0, 4.0]
assert round(153508 / 7146, 1) == 21.5 and round(5484000 / 13640) == 402                   # Stellantis contro Ferrari, 2025
assert 200 * 0.06 == 12 and 50 * 0.20 == 10 and round(200 * 0.01, 6) == 2                  # calcola tu
assert 500 * 0.03 - 500 * 0.05 == -10 and round(150 * 0.15 - 150 * 0.05, 6) == 15           # la guerra dei prezzi
# 2-03 · leva operativa
assert [ro(r) for r in (270, 300, 330, 360, 255, 240)] == [12, 24, 36, 48, 6, 0] and MC / 24 == 5
assert ro(300, 0.3, 66) == 24 and 90 / 24 == 3.75 and ro(270, 0.3, 66) == 15 and round((15 / 24 - 1) * 100, 1) == -37.5   # il montaggio fatto fuori
assert ro(200, 0.3, 50) == 10 and ro(220, 0.3, 50) == 16 and 60 / 10 == 6                   # calcola tu: +60%
assert round(24 * (1 - 0.15 * 1.5), 1) == 18.6 and round(0.15 * 1.5 * 100, 1) == 22.5       # il concorrente con la leva corta
assert round(13.6 / 36.4 - 1, 2) == -0.63                                                   # Lufthansa 2020
# 2-04 · punto di pareggio
assert 8_000_000 / (4000 - 2400) == 5000 and 3000 * 1600 - 8_000_000 == -3_200_000 and round(8_000_000 / (3600 - 2400)) == 6667
assert CF / 0.4 == 240 and round(1 - 240 / 300, 6) == 0.2 and 12_000_000 / (50 - 30) == 600000
# 2-05 · la prima previsione
assert [ro(r) for r in (270, 315, 345)] == [12, 30, 42] and 30 / 24 == 1.25 and round(300 * 0.1 * 0.4, 6) == 12

# =====================================================================================================
# CAPITOLO 3 · IN CHE CAMPO GIOCA?  Settori, cicliche e difensive, la vita di un settore, le cinque forze, le barriere
# Ipotesi di scuola: l'azienda ciclica con leva 4, il paese con 2,4 milioni di bici preparate, il prodotto da 50 € dopo il brevetto,
# il settore a tre aziende, il farmaco che perde il brevetto tra tre anni. Velonda compra i motori da pochi fornitori asiatici.
# =====================================================================================================
assert 20 * 4 == 80 and 3 * 4 == 12 and 20 * 5 == 100                                       # la leva nelle crisi; Velonda con vendite −20%
assert round(2.4 - 1.8, 6) == 0.6 and round(1.20 * 0.85, 6) == 1.02                          # i magazzini pieni; il settore che cresce con i prezzi che scendono
assert round((1.3 / 2.01 - 1) * 100) == -35 and round((273 / 280 - 1) * 100, 1) == -2.5       # Italia, bici vendute: 2023 contro 2020
assert round(1610 / 200, 2) == 8.05 and 8.05 < 9                                              # Ryanair: utile per passeggero
assert (35 - 20) / (50 - 20) - 1 == -0.5 and round(1 - 35 / 50, 6) == 0.3                     # il brevetto scaduto: prezzo −30%, guadagno a pezzo −50%
assert round(766 / 348, 1) == 2.2                                                             # Airbus contro Boeing, consegne 2024

# =====================================================================================================
# CAPITOLO 4 · È PIÙ FORTE DELLE ALTRE?  Vantaggio competitivo, costi bassi o differenziazione, il ROE in tre pezzi, quanto dura un vantaggio
# Ipotesi di scuola: le attività di Velonda (250), Pedalta (80) e Nordciclo (600); il telaio di Pedalta; Velonda che prende 60 milioni
# in prestito per ricomprare azioni; le due aziende con lo stesso ROE; l'azienda al 30% che i concorrenti copiano.
# =====================================================================================================
ATT = dict(velonda=250, pedalta=80, nordciclo=600)                                            # le attività, in milioni
for k, att in ATT.items():                                                                    # ROE = margine netto x rotazione x leva
    a = AZ[k]
    assert vicino((a['U'] / a['R']) * (a['R'] / att) * (att / a['PN']), a['U'] / a['PN']), k
assert [round(AZ[k]['R'] / ATT[k], 3) for k in ('velonda', 'pedalta', 'nordciclo')] == [1.2, 1.5, 0.875]     # rotazione
assert [round(ATT[k] / AZ[k]['PN'], 2) for k in ('velonda', 'pedalta', 'nordciclo')] == [2.08, 1.78, 2.0]    # leva
assert ATT['velonda'] - AZ['velonda']['PN'] - AZ['velonda']['D'] == 50                        # 120 dei soci, 80 delle banche, 50 di fornitori e altri
# 4-01 · i documenti del processo: 20 miliardi = 36% dei ricavi da Safari (ipotesi dichiarata nell'esercizio)
assert round(20 / 0.36, 1) == 55.6 and round(20 / 0.36 - 20, 1) == 35.6
# 4-02 · due strade; il 10% in meno su pezzi e montaggio
assert (3000 - 2100, 3000 - 1800, 4000 - 2400) == (900, 1200, 1600)
assert round(2100 * 0.9) == 1890 and 3000 - 1890 == 1110 and round(1110 / 900 - 1, 2) == 0.23
# 4-03 · Apple: 112,0 su 73,7; riacquisti autorizzati dal 2018 al 2025
assert round(112.010 / 73.733 * 100) == 152 and 100 + 75 + 50 + 90 * 3 + 110 + 100 == 705
# il rovescio: 60 milioni di debiti in più al 5% = 3 di interessi; utile (24 - 4 - 3) x 0,75 = 12,75; patrimonio 60; nell'anno magro 6 < 7
assert vicino(0.05 * 60, 3) and vicino((AZ['velonda']['EBIT'] - AZ['velonda']['INT'] - 3) * 0.75, 12.75) and vicino(12.75 / 60, 0.2125)
assert 6 < AZ['velonda']['INT'] + 3
assert vicino(0.06 * 1.5 * 2, 0.18) and vicino(0.06 * 1.5, 0.09) and vicino(0.20 * 1 * 1, 0.04 * 1 * 5)   # l'esercizio e le due aziende al 20%
# 4-04 · la distanza dai concorrenti che si dimezza ogni anno; Nokia da 65 a 1,33 euro
assert 10 + 20 / 2 ** 3 == 12.5 and round((1 - 1.33 / 65) * 100) == 98

# =====================================================================================================
# CAPITOLO 9 · A LEVA E AL RIBASSO: PERCHÉ FA MALE  Lungo e corto, prestito titoli, margine e richiamo, la leva nei due sensi
# Ipotesi di scuola: Ivo corto su 1.000 Nordciclo a 4,20 €; Nora che compra 1.000 Velonda a 12 € metà a debito (50% iniziale,
# 25% di mantenimento, prestito al 5%); il fondo lungo Velonda e corto Nordciclo; Ugo, Lia, la casa da 200.000 €.
# =====================================================================================================
assert AZ['nordciclo']['P'] == 4.2 and round(K['nordciclo']['dps'], 2) == 0.30 and AZ['velonda']['P'] == 12       # i prezzi e il dividendo della storia
# 9-01 · lungo e corto: Ivo vende a 4,20 €
assert [round(1000 * (4.20 - p)) for p in (0, 3, 8.40, 12)] == [4200, 1200, -4200, -7800]
assert round(1000 * (4.20 - 3.50)) == 700 and round(700 / 4200 * 100) == 17 and (25 - 10) / 10 == 1.5
assert round(1005 / 211, 1) == 4.8 and 12 / 6 == 2                                                # Volkswagen: da 211 a 1.005 euro; corti al 12%, sul mercato meno del 6%
# 9-02 · stare corti costa: commissione 1% su 4.200 e dividendo 0,30 su 1.000 azioni; l'esercizio di Ugo
assert round(0.01 * 4200) == 42 and round(1000 * 0.30) == 300 and 42 + 300 == 342
assert round(0.02 * 2000 * 5 + 2000 * 0.20) == 600
# 9-03 · il margine: P* = P0 (1 - mi) / (1 - mm)
pstar = lambda p0, mi, mm: p0 * (1 - mi) / (1 - mm)
assert vicino(pstar(12, 0.5, 0.25), 8) and vicino(pstar(12, 0.5, 0.40), 10) and round(1 - pstar(1, 0.2, 0.15), 3) == 0.059
quota = lambda p: (1000 * p - 6000) / (1000 * p)                                                   # i soldi di Nora sul valore delle azioni
assert [round(quota(p), 3) for p in (10, 8.5, 7.5)] == [0.4, 0.294, 0.2] and 1000 * 5 - 6000 == -1000
assert round(7000 * 0.25 - 1000) == 750 and round(7500 * 0.25 - 1500) == 375 and 6000 - (7000 - 6000) == 5000
assert round(36 / 160 * 100, 1) == 22.5                                                            # Archegos: 36 miliardi propri, 160 di posizioni
# 9-04 · la leva nei due sensi: 6.000 propri, 6.000 al 5%
lev = lambda r: (12000 * r - 0.05 * 6000) / 6000
assert [round(lev(r) * 100) for r in (0.20, 0.10, 0, -0.10, -0.20)] == [35, 15, -5, -25, -45]
assert round(lev(-0.25) * 100) == -55 and 12000 * 0.25 == 3000                                     # leva 2: più della metà; leva 4 (3.000 propri): tutto
assert round((1 / 0.75 - 1) * 100) == 33 and round((1 / 0.5 - 1) * 100) == 100                     # per tornare pari
assert round((20000 * 0.15 + 10000 * 0.04) / 10000 * 100) == 34 and round(2 * 0.06 * 100) == 12     # Ugo; leva 3 al 6%
assert 5000 * 0.10 == 500 and 5000 * 0.20 * 0.5 == 500 and 40000 + 160000 == 200000                 # CFD con leva 5: chiusura a metà del margine; la casa

# =====================================================================================================
# CAPITOLO 10 · POSSO BATTERE IL MERCATO?  Efficienza, fondi attivi e costi, anomalie, errori della testa, analisi tecnica
# Ipotesi di scuola: la notizia da 0,60 € per azione; i due fondi al 7% con costi del 2% e dello 0,2%; la regola al 6% l'anno;
# il mese a −30%; gli ultimi cinque prezzi di Velonda; il programma di Ivo da dieci operazioni al mese.
# =====================================================================================================
# 10-01 · la notizia nel prezzo; Velonda +8%; il Nasdaq dal record del 2000 al minimo del 2002
assert round(12 + 0.60, 2) == 12.6 and round(12 * 1.08, 2) == 12.96 and round((1 - 1114.11 / 5048.62) * 100) == 78 and 2015 - 2000 == 15
# 10-02 · costi: 7% prima dei costi, 2% contro 0,2%, 10.000 € per 10 anni; i dati di S&P arrotondati
assert round(10000 * 1.068 ** 10) == 19307 and round(10000 * 1.05 ** 10) == 16289 and round(10000 * 1.068 ** 10 - 10000 * 1.05 ** 10) == 3018
assert [round(x) for x in (81.83, 97.02, 70.55, 98.44, 89.58, 93.48)] == [82, 97, 71, 98, 90, 93] and round(2 - 0.2, 1) == 1.8
# 10-03 · le 97 regole: −26% fuori dal campione, −58% dopo la pubblicazione; la regola al 6%
assert (100 - 26, 100 - 58) == (74, 42) and round(6 * (1 - 0.58), 2) == 2.52
# 10-04 · Barber e Odean: 17,9% contro 11,4% l'anno, 10.000 € per 5 anni
assert round(10000 * 1.179 ** 5) == 22781 and round(10000 * 1.114 ** 5) == 17156 and round(10000 * 1.179 ** 5 - 10000 * 1.114 ** 5) == 5624
# 10-05 · la media mobile a 5 giorni; il programma di Ivo
assert round((11.80 + 12.00 + 12.20 + 12.10 + 12.40) / 5, 2) == 12.10 and 10 * 12 * 5 == 600

# la scheda di Velonda: in ogni pagina si mettono in evidenza le voci che servono lì
RIGHE = [("Prezzo di un'azione", '12 €'), ('Numero di azioni', '20 milioni'), ('Ricavi', '300 milioni'), ('Risultato operativo', '24 milioni'), ('Utile netto', '15 milioni'),
         ('Patrimonio netto', '120 milioni'), ('Debiti finanziari', '80 milioni'), ('Cassa', '20 milioni')]
def scheda(*hl, cap=None, tutta=False):
    d = SCHEDA('Velonda', 'Bici da città ed elettriche', RIGHE, hl, cap)
    if tutta: d['full'] = 1
    return d
