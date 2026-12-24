"""Nu1, capitolo 3, «Quanto ho guadagnato davvero?». La pesa pubblica."""
from scrivi import *
ck(100*1.5*.6,90); ck(100*.95**2,90.25); ck(1/.6-1,.6667,.0001); ck(math.sqrt(.9)-1,-.0513,.0001); ck(1000*1.6*.6*1.6*.6,921.6); ck(1.1**4,1.4641); ck(.08-.5*.2**2,.06); ck(.05-.45**2/2,-.05125,.00001)
ck(math.log(1.5),.405,.001); ck(math.log(.6),-.511,.001); ck(math.exp(math.log(1.5)+math.log(.6)),.9)
P20=[math.comb(20,k)/2**20 for k in range(21)]; F20=[100*1.5**k*.6**(20-k) for k in range(21)]
ck(sum(p for p,f in zip(P20,F20) if f<100),.748,.001); ck(100*1.05**20,265.33); ck(sum(p for p,f in zip(P20,F20) if f<10),.2517,.0001); ck(sum(p for p,f in zip(P20,F20) if 10<=f<50),.3364,.0001); ck(sum(p for p,f in zip(P20,F20) if 50<=f<100),.1602,.0001); ck(sum(p for p,f in zip(P20,F20) if 100<=f<500),.1201,.0001); ck(sum(p for p,f in zip(P20,F20) if f>=500),.1316,.0001)
L('Nu1',3,1,
 scommetti("Due fondi, due anni, 100 € in ognuno. Il primo fa +50% e poi −40%: in media +5% l'anno. Il secondo fa −5% tutti e due gli anni.","Dove ti restano più soldi?",
  ["Nel primo, ha la media più alta","Nel secondo","Sono pari"],1,
  "Nel secondo, di poco: 90,25 € contro 90. Una media di +5% ha perso più di una media di −5%.",esito="Restano di più"),
 guarda(fig('linee',x=[0,2],s=[["","c",[[0,100],[1,150],[2,90]]],["","a",[[0,100],[1,95],[2,90.25]]]],y=[70,160],punti=[["0",0,"100 €"],["1",0,"150 €"],["2",0,"90 €"]],xl=[["0","oggi"],["1","1 anno"],["2","2 anni"]],leg=[['c','+50% e −40%'],['a','−5% e −5%']]),
  "Le percentuali non si sommano: si moltiplicano. 100 per 1,50 per 0,60 fa 90. Il −40% arriva su una cifra più grande, e si porta via più di quello che il +50% aveva aggiunto.",
  "Prova a girare gli anni: prima −40, poi +50. 100 diventa 60, poi 90. Stesso finale. Non è colpa dell'ordine: per ripagare un −40% ci vuole un +67%, e il 50 non basta.",
  "Più 50, meno 40. Io avevo già brindato."),
 fai('lancia',"Il primo fondo, ogni anno, fa +50% o −40%, come una moneta. In media +5%. Ci lasci 100 € per vent'anni. Ogni tocco è una vita intera.","Quante volte, su cento, finisci sotto i 100 €?",
  "Circa 75 volte su cento. La media di tutte le vite è alta, 265 €, ma la fanno in poche, fortunatissime. La media non è quello che succede a te.",
  lancia=dict(nomi=["< 10 €","10–50","50–100","100–500","> 500 €"],calc=dict(k="somma(i,1,20,caso()<0.5)"),esito="se(k<=8,0,se(k<=10,1,se(k==11,2,se(k==12,3,4))))",vale="100*1.5^k*0.6^(20-k)",quanti=[1,10,100],verbo="Gioca",forti=[0,1,2],
   val=[["Vite","n","n0"],["Finite sotto 100 €","(f0+f1+f2)/n","%0"]],ok="n>=200",attesi=[252,336,160,120,132],leg=[['c','hai meno di prima'],['a','hai di più']])),
 domanda("Un gestore scrive: «Rendimento medio degli ultimi quattro anni: +10%». Gli anni sono +60, −40, +60 e −40%. Avevi messo 1.000 €. Quanto hai?",
  [("922 €",1),("1.464 €, cioè +10% per quattro anni","È quello che il numero ti fa credere. Prova a moltiplicare gli anni veri."),("1.400 €","Hai sommato le percentuali: +60 −40 +60 −40 fa +40. Ma si moltiplicano.")],
  "Moltiplica, un anno alla volta.","1.000 × 1,60 × 0,60 × 1,60 × 0,60. La media era giusta, ed era quella sbagliata da raccontare."),
 nome("Media geometrica","Il tasso fisso che ti porta allo stesso risultato si chiama **media geometrica**, o rendimento annuo composto. La media normale è quella **aritmetica**, e non è mai più bassa.",
  [("i due anni",r"1\A{-5{,}13\%}=\sqrt{\B{1{,}50}\times\C{0{,}60}}"),("con le lettere, per n anni",r"1+\A{g}=\sqrt[n]{\B{(1+r_1)}\cdots\C{(1+r_n)}}")],
  [("g","il rendimento annuo composto"),("(1+r_1)","quello che ha fatto il primo anno"),("(1+r_n)","quello che ha fatto l'ultimo"),("n","quanti anni")],"+50 e −40 sono come due anni da −5,13%. Per questo perde contro −5 e −5."),
 piana=d3("100 € fanno +20%, poi −20%. Quanto hai?",[("96 €",1),("100 €, si annullano","Il +20 si calcola su 100, il −20 su 120. Non sono gli stessi venti euro."),("104 €","Il calo arriva su una cifra più grande: togli di più di quanto avevi aggiunto.")],"120, poi 24 in meno."),
 tosta=d3("Un fondo rende in media l'8% l'anno, ma oscilla del 20%. Più o meno, quanto cresce davvero ogni anno, sul lungo periodo?",[("Circa il 6%",1),("L'8%: è la media","È la media degli anni, non della strada. Le oscillazioni se ne mangiano un pezzo."),("Il −12%","Hai tolto tutta l'oscillazione. Se ne perde solo la metà del suo quadrato.")],
  "8% meno la metà di 0,20 al quadrato: due punti. Più un fondo balla, più la crescita vera sta sotto la media.","Si perde circa metà dell'oscillazione al quadrato."),
 fondo=[perche("Quanto si mangiano le oscillazioni?",["rendimenti non enormi, con media μ","oscillazione σ"],
   [(r"\ln(1+r)\approx r-\tfrac12 r^2","il logaritmo di una crescita, se r non è troppo grande"),(r"\text{in media: }\mu-\tfrac12(\sigma^2+\mu^2)","il quadrato porta dentro l'oscillazione"),(r"\ln(1+g)\approx g-\tfrac12 g^2","la media geometrica è la media dei logaritmi"),(r"g\approx\mu-\tfrac12\sigma^2","metti insieme: i pezzi piccoli si cancellano")],
   "+50 e −40: μ = 5%, σ = 45%. La regola dà −5,1%, il conto vero −5,13.","Se σ = 0 le due medie sono uguali."),
  quandono("Quale media, per quale domanda","Nessuna delle due è sbagliata. Rispondono a domande diverse.",
   [("Quanto ho guadagnato fin qui?","geometrica"),("Che cosa mi aspetto l'anno prossimo?","aritmetica: +50 o −40, metà e metà, fa +5%"),("Voglio sommare gli anni","usa i logaritmi: +0,405 e −0,511 fanno −0,105, cioè 90 €"),("Due fondi con la stessa media","quello che oscilla meno cresce di più")],
   "Un rendimento «medio» senza aggettivi quasi sempre è quello aritmetico, cioè il più bello dei due."),
  spiega(("Che cos'è la media geometrica?",["il tasso fisso che dà lo stesso risultato finale","si ottiene moltiplicando e facendo la radice"]),
   ("Perché +50 e −40 fanno perdere?",["il calo arriva su una cifra più grande","1,50 × 0,60 è meno di 1"]),
   ("Quando le due medie sono uguali?",["quando tutti gli anni rendono uguale"]),
   ("+30% e poi −10%. Quanto fa l'anno, composto?",r"\sqrt{1{,}30\times0{,}90}-1","8,17%","La media normale direbbe 10."))],
 adesso="La media degli anni non è la strada che ho fatto.",scena=[['grafico','+50%, −40%'],['bilancia','media +5%',1]],serve="Ba2.2.1",
 vero="Apri la scheda di un fondo e cerca il rendimento. C'è scritto «medio» o «annuo composto»? Se non lo dice, è una domanda da fare.")
ck(math.sqrt(1.3*.9)-1,.0817,.0001)

xx=(-900+math.sqrt(810000+4*100*1010))/200; ck(xx**2-1,.0183,.0001); ck(100*1.1+900,1010); ck(900*1.1+100,1090); ck(1000*1.2,1200); ck((1200+2000)*.9,2880); ck(3000-2880,120); ck(1.2*.9,1.08); ck((1000*.5+1000)*2,3000); ck(1000*1.2+1000,2200)
L('Nu1',3,2,
 stima("Un fondo sale del 10% entro giugno, poi resta fermo. Nora ci mette 100 € a gennaio e 900 a luglio. A dicembre ha guadagnato 10 €.","In un anno, quanto hanno reso i soldi di Nora?",0,12,.1,1.8,.6,"%",
  "Circa l'1,8%. Il fondo ha fatto +10% per tutti. Ma quasi tutti i soldi di Nora sono arrivati a salita finita."),
 guarda(fig('tempo',tappe=[["Gennaio","Nora mette 100 €",'g'],["Giugno","il fondo è salito del 10%: ha 110 €",'m'],["Luglio","ne aggiunge 900: ha 1.010 €",'g'],["Dicembre","il fondo è fermo: ha ancora 1.010 €",'n']]),
  "Ci sono due domande diverse. Quanto ha reso il fondo? Il 10%. Quanto hanno reso i soldi di Nora? Molto meno: 900 € su 1.000 non c'erano, quando il fondo saliva.",
  "Marco ha fatto il contrario: 900 € a gennaio e 100 a luglio. Stesso fondo, stesso totale versato. Lui ha guadagnato 90 €. A cambiare sono solo le date.",
  "Il fondo fa +10, quindi anch'io. Mi pare logico."),
 fai('conto',"Un altro fondo: +20% nel primo semestre, −10% nel secondo. Giada mette 1.000 € a gennaio e 2.000 a luglio.","Quanto ha fatto il fondo? E quanto Giada?",
  "Il gestore ha fatto +8%, Giada ha perso 120 €. Sono veri tutti e due: non è lui che ha deciso quando lei versava.",
  titolo="L'anno di Giada",conto=[
   scrivi("A giugno il fondo è salito del 20%. Quanto valgono i primi 1.000 €?",1200,"€",r=["Giugno","1.200 €"],ok="1.000 per 1,20."),
   scrivi("A luglio ne aggiunge 2.000. Poi il fondo perde il 10%. Quanto ha a dicembre?",2880,"€",r=["Dicembre","2.880 €"],ok="3.200 per 0,90.",no="Prima somma i 2.000 €, poi togli il 10% a tutto."),
   scrivi("Ha versato 3.000 € in tutto. Quanto ha perso?",120,"€",r=["Giada","−120 €","tot"],ok="3.000 meno 2.880."),
   passo("E il fondo, in tutto l'anno?",[("+8%",1),("+10%","Hai sommato +20 e −10. Si moltiplicano: 1,20 × 0,90."),("−4%","Questo è il risultato di Giada: 120 € su 3.000.")],r=["Il fondo","+8%","tot"])]),
 domanda("Il gestore di un fondo chiuso decide lui quando chiamare i soldi dei clienti e quando restituirli. Quale numero racconta meglio il suo lavoro?",
  [("Quello che conta anche date e versamenti",1),("Quello che ignora i versamenti, come sempre","Si ignorano quando li decide il cliente. Qui le date le ha scelte lui: fanno parte del suo lavoro."),("Il guadagno in euro","Un fondo enorme guadagna più euro anche quando rende poco.")],
  "Chi ha deciso le date, questa volta?","Si giudica una persona per quello che decide lei. Se sceglie anche i momenti, i momenti contano."),
 nome("Due rendimenti","Quello del fondo è **pesato per il tempo**: ignora quando versi. Quello dei tuoi soldi è **pesato per il denaro**, e si chiama anche **tasso interno**.",
  [("il fondo",r"\B{1{,}10}\times\B{1{,}00}-1=\A{10\%}"),("i soldi di Nora",r"\C{100}\,x^2+\C{900}\,x=\D{1.010}"),("la soluzione",r"x=1{,}0091\ \Rightarrow\ x^2-1=\A{1{,}8\%}")],
  [("x","la crescita di mezzo anno che fa tornare i conti"),("x^2","la crescita di un anno intero"),(r"\C{100},\ \C{900}","i versamenti: il primo lavora due semestri, il secondo uno"),(r"\D{1.010}","quello che Nora ha alla fine")],conto="Hanno reso"),
 piana=d3("Un fondo fa +10% entro giugno, poi resta fermo. Tu versi 1.000 € a luglio. Quanto hai guadagnato a dicembre?",[("Zero",1),("100 €","La salita c'è stata prima che arrivassi tu."),("50 €, metà anno","Metà anno sì, ma nella metà sbagliata.")],"Il fondo +10%, tu zero. Stesso fondo, stesso anno."),
 tosta=d3("Un fondo fa prima −50%, poi +100%. Nora mette 1.000 € all'inizio e altri 1.000 subito dopo il crollo. Come finisce?",[("Il fondo zero, Nora +1.000 €",1),("Zero tutti e due","Il fondo sì. Ma metà dei soldi di Nora ha preso solo il raddoppio."),("Il fondo +50%, Nora di più","0,50 × 2 fa 1: il fondo è tornato da dove era partito.")],
  "500 € più 1.000 fa 1.500, che raddoppiano: 3.000. Le date possono anche giocare a favore.","Segui i soldi di Nora, un passo alla volta."),
 fondo=[perche("Come fa il fondo a ignorare i versamenti?",["si taglia il tempo ogni volta che entrano o escono soldi","dentro ogni pezzo la somma non cambia"],
   [(r"V_1=V_0\,(1+r_1)","nel primo pezzo i soldi crescono di r₁"),(r"V_2=(V_1+C)\,(1+r_2)","entra un versamento C, e poi tutto cresce di r₂"),(r"\dfrac{V_1}{V_0}\cdot\dfrac{V_2}{V_1+C}","ogni pezzo si divide per quello che c'era quando è cominciato"),(r"=(1+r_1)(1+r_2)","C è sparito: resta solo quello che ha fatto il fondo")],
   "Nora: 110 ÷ 100 per 1.010 ÷ 1.010 fa 1,10. Con un milione versato a luglio farebbe ancora 1,10.","Se nessuno versa e nessuno preleva, i due rendimenti coincidono."),
  quandono("Quando il tasso interno fa i capricci","È il tasso che fa tornare i conti. A volte ne trova due, a volte nessuno.",
   [("Metti, togli, rimetti","i segni cambiano due volte: può avere due soluzioni"),("Un incasso enorme dopo un mese","esplode, anche se in euro è poco"),("Due clienti dello stesso fondo","hanno tassi interni diversi: non si confrontano"),("Giudicare chi non decide le date","usa quello pesato per il tempo")],
   "Quando vedi un rendimento chiediti sempre di chi è: del fondo o dei soldi."),
  spiega(("Che differenza c'è tra i due rendimenti?",["uno giudica il fondo e ignora i versamenti","l'altro racconta i tuoi soldi, con le tue date"]),
   ("Perché Nora ha guadagnato così poco?",["quasi tutti i soldi sono arrivati a salita finita"]),
   ("Quando i due numeri sono uguali?",["quando non ci sono versamenti in mezzo"]),
   ("Versi 1.000 € a gennaio e 1.000 a luglio. Il fondo fa +20%, poi zero. Quanto hai guadagnato in euro, e quanto ha reso il fondo?",r"1.000\times1{,}20+1.000-2.000","200 € e il 20%","Su 2.000 € versati, 200 sembrano il 10. Il fondo ha fatto il doppio."))],
 adesso="Il fondo ha la sua storia. I miei soldi ne hanno un'altra.",scena=[['grafico','il fondo +10%'],['pilina','tu +10 €',1]],serve="Ba2.4.3",
 vero="Apri l'app dove hai un fondo o un piano. Cerca due numeri: quanto ha reso il fondo da inizio anno, e quanto hai guadagnato tu. Se sono diversi, adesso sai perché.")

# ---- l'ingresso del capitolo e le consegne degli esercizi
racconto('Nu1',3,"Alla pesa pubblica si pesa quello che è rimasto, non quello che è scritto sul cartello. Nora ha un foglio con scritto +10%, e 10 € in più in tasca.",
 ["riconoscere una media che racconta bugie", "separare il lavoro del fondo dalle tue date", "moltiplicare le percentuali invece di sommarle"])
consegna('Nu1-3-1',"Gioca almeno 200 vite, e guarda quante finiscono sotto i 100 €","Ogni anno il fondo fa +50% o −40%, come una moneta. In media +5%. Ci lasci 100 € per vent'anni: è una vita.","200 vite")
consegna('Nu1-3-2',"Calcola due numeri: quanto ha fatto il fondo, e quanto Giada","Il fondo fa +20% nel primo semestre e −10% nel secondo. Giada mette 1.000 € a gennaio e 2.000 a luglio.")
