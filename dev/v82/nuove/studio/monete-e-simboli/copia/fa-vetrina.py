# vetrina.json dagli archivi veri (simboli/testi.json e schede.json).  python3 fa-vetrina.py
import json,os,subprocess
S=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/'
T=json.load(open(S+'simboli/testi.json',encoding='utf-8')); D=json.load(open(S+'copia/schede.json',encoding='utf-8')); G=json.load(open(S+'copia/strade.json',encoding='utf-8'))
mon=D['ORDINE']
V=dict(monete=mon,data='aquila' if 'aquila' in mon else mon[-1],
 testoSimboli='Ce ne sono %d, uno per ogni strada gratuita. Nascono bianchi e prendono un pezzo di colore a ogni posto finito. Sposta la barra e guardali cambiare.'%len(T),
 testoMonete='Sono %d disegni nostri. Quasi tutte vengono da storie vere, una da Pinocchio, e qualcuna non era nemmeno una moneta. Toccane una per girarla e leggerla.'%len(mon),
 simboli=[dict(id=t['id'],nome=t['nome'],riga=t['dove'],storia=t['riga'],tinta=t['tinta']) for t in T])
if os.path.exists(S+'copia/vetrina/diritti.html'): V['diritti']=open(S+'copia/vetrina/diritti.html',encoding='utf-8').read()
F=json.load(open(S+'copia/fonti-scelte.json',encoding='utf-8')); N={t['id']:t['nome'] for t in T}
riga=lambda n,f:f'<li>{n}: '+' e '.join(f'<a href="{f[i+1]}">{f[i]}</a>' for i in range(0,len(f),2))+'</li>'
V['storie']='<details class="storie"><summary>Le storie, una per una</summary><h3>I simboli</h3><ul>'+''.join(riga(N[k['id']],F['simboli'][k['id']]) for k in V['simboli'])+'</ul><h3>Le monete</h3><ul>'+''.join(riga(D['SCHEDE'][k]['nome'],F['monete'][k]) for k in mon)+'</ul></details><h3 class="perm">I permessi</h3><ul><li><a href="https://www.brocardi.it/codice-dei-beni-culturali-e-del-paesaggio/parte-seconda/titolo-ii/capo-i/sezione-ii/art108.html">Codice dei beni culturali, articolo 108</a></li><li><a href="https://www.toureiffel.paris/en/business/use-image-of-eiffel-tower">Le luci della Torre Eiffel</a></li><li><a href="https://www.open.online/2026/11/28/battuta-pene-david-michelangelo-costa-netflix-420mila-euro-perche-giudici-sanzionato-film-6-underground/">Netflix e il David, la sentenza</a> (Open, novembre 2026)</li><li><a href="https://www.bankofengland.co.uk/legal">Il marchio «Bank of England»</a></li><li><a href="https://www.hrp.org.uk/terms-of-use/">Il marchio della Torre di Londra</a></li></ul>'
json.dump(V,open(S+'copia/vetrina/vetrina.json','w',encoding='utf-8'),ensure_ascii=False,indent=1); print(len(V['simboli']),'simboli',len(mon),'monete')
