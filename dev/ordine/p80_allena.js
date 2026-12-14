
/* IT78 */
// Allenati · gli ID delle domande del corso rimangono identici in lezione,
// ripasso, correzione e verifica. I casi e i calcoli hanno un ID per obiettivo,
// indipendente dai numeri generati. Nessun dato del profilo viene inviato in rete.
const euro80 = n => fmt80(n)+' €';
const fmt80 = n => Number(n).toLocaleString('it-IT',{maximumFractionDigits:2});
const nEs80 = n => plural(n,'esercizio','esercizi');
const nErr80 = n => plural(n,'errore','errori');
const permuta80 = q => {
  const pos=K.flShuffle(q.options.map((_,i)=>i));
  return {...q,options:pos.map(i=>q.options[i]),ans:pos.indexOf(q.ans),
    note:q.note&&pos.map(i=>q.note[i])};
};
function scelta80(title,q,options,ans,exp,extra={}){
  return {title,q,options,ans,exp,...extra};
}
function dueMutui80(seed) {
  // Si permutano le due offerte tra partite, ma non tra le due decisioni dello stesso caso.
  const passo=seed%9, a=690+10*passo, b=590+10*passo, limite=b+30;
  const offerte=[{r:a,y:20},{r:b,y:25}];
  if(seed%2) offerte.reverse();
  const economica=seed%2, leggera=1-economica;
  const v=offerte.map(o=>o.r*o.y*12), delta=v[leggera]-v[economica];
  const op=offerte.map(o=>euro80(o.r)+' al mese · '+o.y+' anni');
  const base={offerte,v,delta,limite,economica,leggera,scelta:true};
  return [
    scelta80('Nora compra casa','Nora chiede 120.000 €. Le spese sono uguali. Con quale mutuo pagherà meno in totale?',op,economica,
      'La rata '+L3[leggera]+' è più bassa di 100 €, ma Nora la paga per 5 anni in più.',
      {...base,fig:'mutui',hint:'Moltiplica la rata per il numero totale di mesi. Se le spese cambiano, aggiungile prima del confronto.'}),
    scelta80('Il limite di Nora','Nora può spendere al massimo '+euro80(limite)+' al mese per la rata. Quale mutuo rispetta questo limite?',op,leggera,
      'Il mutuo '+L3[economica]+' costa meno in totale. Solo il mutuo '+L3[leggera]+' rientra nel budget mensile di Nora.',
      {...base,fig:'limite',hint:'Confronta il limite mensile con ciascuna rata.'})
  ];
}
function caso80(id,s=0){
  const k=s%9;
  if(id==='mutuo'){
    const years=[20,15,25,30,18,22,10,12,16][k], mesi=years*12;
    const rate=690+10*k, totale=rate*mesi, anticipo=20000+k*1000, interessi=30000+500*k;
    return [
      scelta80('Quante rate pagherà Nora in tutto?','Il mutuo dura '+years+' anni. Nora paga una rata al mese, senza interruzioni.',
        [years+' rate',years*10+' rate',mesi+' rate'],2,'Ogni anno Nora paga 12 rate. In '+years+' anni ne paga 12 × '+years+' = '+mesi+'.',
        {fig:'mesi',years,hint:'Conta quanti mesi ci sono in un anno.'}),
      scelta80('Quanto restituisce?','Nora paga '+mesi+' rate da '+euro80(rate)+'. Non ci sono altre spese. Quanto paga in tutto?',
        [euro80(totale),euro80(rate*years),euro80(rate*(years===12?10:12))],0,euro80(rate)+' × '+mesi+' = '+euro80(totale)+'. Moltiplica per i mesi, non per gli anni.'),
      scelta80('Quanto paga di interessi?','Nora riceve '+euro80(totale-interessi)+' e restituisce '+euro80(totale)+' in tutto. Non ci sono altre spese.',
        [euro80(totale),euro80(interessi),euro80(totale-interessi)],1,'La differenza fra totale delle rate e somma ricevuta è '+euro80(interessi)+'.'),
      scelta80('Quanto deve chiedere?','Per un’altra casa da 180.000 €, Nora verserebbe subito '+euro80(anticipo)+'. Il mutuo coprirebbe il resto.',
        [euro80(180000-anticipo),euro80(180000),euro80(180000+anticipo)],0,'Sottrai l’anticipo dal prezzo. La banca dovrebbe prestarle '+euro80(180000-anticipo)+'.'),
      ...dueMutui80(s)
    ];
  }
  if(id==='budget'){
    const durata=5+k%4, paga=1600+k*50, fissi=850+k*10, altre=450+k*10, resta=paga-fissi-altre;
    const voci=[['Voce','Importo'],['Stipendio','+'+euro80(paga)],['Affitto e bollette','−'+euro80(fissi)],['Altre spese','−'+euro80(altre)]];
    return [
      scelta80('Cosa resta a fine mese?','Nora non ha altre entrate o uscite questo mese. Quanto può mettere da parte?',
        [euro80(resta-100),euro80(resta),euro80(paga-fissi)],1,
        'Sottrai entrambe le uscite. '+euro80(paga)+' − '+euro80(fissi)+' − '+euro80(altre)+' = '+euro80(resta)+'.',
        {table:voci,hint:'Somma prima tutte le spese.'}),
      scelta80('Arriva un imprevisto','A Nora restano '+euro80(resta)+'. La riparazione della bici costa 120 €. Quanto rimane?',
        [euro80(resta+120),euro80(resta-120),euro80(resta)],1,'La riparazione si paga con quello che resta. '+euro80(resta)+' − 120 € = '+euro80(resta-120)+'.'),
      scelta80('Quanto tempo serve?','Nora mette da parte '+euro80(resta-120)+' ogni mese. Parte da zero e vuole raggiungere '+euro80((resta-120)*durata)+', senza interessi.',
        [(durata-1)+' mesi',durata+' mesi',(durata+1)+' mesi'],1,'Dividi la cifra che vuole raggiungere per il risparmio mensile. '+fmt80((resta-120)*durata)+' ÷ '+fmt80(resta-120)+' = '+durata+' mesi.')
    ];
  }
  if(id==='riserva'){
    const d=10*k, pag=500+d, fin=600+2*d, ris=fin-pag, tab=[['Anno','Costo finale','Pagato'],['2023',150,140],['2024',210,180],['2025',240+2*d,180+d]];
    return [
      scelta80('Quanto resta da pagare?','Per ogni anno conosci il costo finale stimato e quanto è già stato pagato. Valori in migliaia di euro. Stima la riserva senza attualizzare.',
        [ris,pag,fin].map(n=>euro80(n*1000)),0,'Sottrai i pagamenti dal costo finale anno per anno. (10 + 30 + '+(60+d)+') × 1.000 € = '+euro80(ris*1000)+'.',
        {table:tab,hint:'La parte già pagata è uscita dalla cassa.'}),
      scelta80('Arriva una nuova stima','Il costo finale aumenta di 20.000 €. La riserva prima era '+euro80(ris*1000)+'. I pagamenti non cambiano. Quanto accantoni in tutto?',
        [ris,ris-20,ris+20].map(n=>euro80(n*1000)),2,'A parità di pagamenti, ogni euro in più di costo stimato aumenta la riserva di un euro.'),
      scelta80('Un sinistro viene liquidato','La riserva è di '+euro80((ris+20)*1000)+'. Oggi la compagnia paga 15.000 € già previsti. Il costo finale stimato resta invariato. Quanto resta in riserva?',
        [ris+35,ris+5,ris+20].map(n=>euro80(n*1000)),1,'Il pagamento riduce di 15.000 € la parte ancora da liquidare.'),
      scelta80('Basta la vecchia riserva?','Un anno fa erano stati accantonati '+euro80(ris*1000)+'. Da allora sono stati pagati 40.000 € e oggi si stimano altri '+euro80((ris-50)*1000)+' da pagare. Senza sconto, come è cambiata la stima complessiva?',
        ['È salita di 10.000 €','È invariata','È scesa di 10.000 €'],2,'Pagamenti più riserva residua fanno '+euro80((ris-10)*1000)+', cioè 10.000 € in meno della vecchia stima.')
    ];
  }
  return [];
}
const STORIE80={
  mutuo:{title:'Il costo del mutuo',desc:'Conta le rate, poi confronta due offerte per la casa di Nora.',icon:Wallet,bg:T_GIALLO,min:4,n:6,scope:'Ba1.5 Ba1.6 IT1.4'},
  budget:{title:'Il budget di Nora',desc:'Dividi lo stipendio di Nora tra spese e risparmio.',icon:Wallet,bg:AZ,min:2,n:3,scope:'Ba1.2'},
  riserva:{title:'Le riserve sinistri',desc:'Stima quanto resta da pagare per i sinistri degli ultimi tre anni.',icon:Shield,bg:LILLA,min:6,n:4,scope:'As2.3'}
};
const ambito80=(r,scope)=>scope.split(' ').some(k=>r.caps.some(x=>k===x.corso.code||k===x.corso.code+'.'+x.n));
const storie80=r=>Object.keys(STORIE80).filter(id=>ambito80(r,STORIE80[id].scope));

// Il livello cambia il calcolo richiesto. Per un recupero si mantiene il livello
// e si cambia il seme. Si accettano sia la virgola italiana sia il punto decimale.
const CONTI80={
  rate:['Durata e rate','Ba1.5 Ba1.6 Nu1.2 IT1.4'],
  budget:['Entrate e spese','Ba1.2 Ba1.3 Ba1.4 Sa1'],
  tempo:['Interessi e tempo','Ba1.1 Nu1.1 Nu1.2 Fi1.1'],
  reale:['Prezzi e inflazione','Ba1.1 Ec1 Ec2'],
  premio:['Premio puro','As1 As2.1 As2.2 Ba1.7'],
  riserva:['Riserve sinistri','As2 As3'],
  margini:['Margine operativo','Bi1 Bi2 Fi1 Fi2 Az1.2 Ba2.6'],
  costi:['Costi dei fondi','Fo1 Fo2 Ba2.2'],
  titoli:['Prezzo e cedola','Ob1 Ob2 Ob3 Ba2.1'],
  azioni:['Utile e prezzo','Az1 Az2 Az3'],
  portafoglio:['Rendimento del portafoglio','Po1 Po2 Mi1 Mi2 Ba2.3'],
  valuta:['Cambio euro e dollaro','Ca1 Ca2 Ba2.7'],
  dati:['Media dei rendimenti','Nu1 Nu2 Mi1'],
  opzioni:['Opzioni a scadenza','De1 De2 De3'],
  immobili:['Reddito di un immobile','Al1 Al2'],
  imposta:['Lordo e netto','IT1 Ba2.5'],
};
function numeri80(id,liv,s){
  const x=s%31, y=Math.floor(s/31)%17;
  const a=1000+100*x, p=2+y%6, n=2+y%4, u=10+x, v=20+y;
  const m=(q,ans,formula,unita='€',extra={})=>({q,ans:Math.round((ans+1e-10)*100)/100,formula,unita,...extra});
  switch(id){
    case 'rate':{
      const anni=10+(s%21), mesi=anni*12, rata=400+10*y+5*x, sum=mesi*rata;
      if(!liv)return m('Nora paga '+euro80(rata)+' al mese per '+anni+' anni. Quanto paga in totale?',sum,fmt80(rata)+' × 12 × '+anni);
      if(liv===1)return m('In '+anni+' anni Nora rimborserà in tutto '+euro80(sum)+', interessi inclusi. Le rate sono mensili e tutte uguali. Quanto paga ogni mese?',rata,fmt80(sum)+' ÷ ('+anni+' × 12)','€ al mese',{hint:'Calcola prima il numero di rate mensili.'});
      const anticipo=1000+100*y;
      return m('Nora riceve '+euro80(sum-10000-200*x)+' e paga '+euro80(rata)+' al mese per '+anni+' anni, più '+euro80(anticipo)+' di spese iniziali. Quanto costano interessi e spese in tutto?',10000+200*x+anticipo,fmt80(rata)+' × 12 × '+anni+' + '+fmt80(anticipo)+' − '+fmt80(sum-10000-200*x));
    }
    case 'budget':{
      const paga=1500+30*x,spesa=700+y*10;
      if(!liv)return m('Su uno stipendio di '+euro80(paga)+' spendi '+euro80(spesa)+' per la casa e 350 € per il resto. Quanto rimane?',paga-spesa-350,paga+' − '+spesa+' − 350');
      if(liv===1)return m('Hai già 300 €. Vuoi arrivare a '+euro80(300+u*n*10)+' in '+n+' mesi, senza interessi. Quanto metti da parte ogni mese?',u*10,'('+fmt80(300+u*n*10)+' − 300) ÷ '+n);
      return m('Guadagni '+euro80(paga)+' al mese per 12 mesi. Spendi '+euro80(spesa)+' al mese e '+euro80(a)+' una volta l’anno. Quanto risparmi al mese in media?',paga-spesa-a/12,'('+paga+' − '+spesa+') − '+a+' ÷ 12');
    }
    case 'tempo':
      if(!liv)return m('Su '+euro80(a)+' al '+p+'% per un anno, quanti interessi lordi maturi?',a*p/100,a+' × '+p+'%');
      if(liv===1)return m('Investi '+euro80(a)+' al '+p+'% annuo per '+n+' anni. Reinvesti gli interessi ogni anno. Quanto hai alla fine, senza imposte o costi?',a*(1+p/100)**n,a+' × (1 + '+p+'%)^'+n);
      return m('Riceverai '+euro80(a)+' tra '+n+' anni. A un tasso composto annuo del '+p+'%, qual è il valore di oggi?',a/(1+p/100)**n,a+' ÷ (1 + '+p+'%)^'+n);
    case 'reale':{
      const f=1+p/100;
      if(!liv)return m('Un paniere costa '+euro80(a)+'. Il suo prezzo sale del '+p+'%. Quanto costa ora?',a*f,a+' × (1 + '+p+'%)');
      if(liv===1)return m('Un paniere costa oggi '+euro80(a)+'. Dopo '+n+' anni di rincari del '+p+'% annuo, quanto costerà?',a*f**n,a+' × (1 + '+p+'%)^'+n);
      return m('Il rendimento nominale è '+u+'% e l’inflazione è '+p+'% nello stesso anno. Calcola il rendimento reale esatto in percentuale.',100*((1+u/100)/f-1),'[(1 + '+u+'%) ÷ (1 + '+p+'%) − 1] × 100','%');
    }
    case 'riserva':{
      const pag=10000+500*x, tot=pag+v*500;
      if(!liv)return m('Sinistri stimati per '+euro80(tot)+', di cui '+euro80(pag)+' già pagati. Quanto resta da pagare, senza sconto?',tot-pag,tot+' − '+pag);
      if(liv===1)return m('I pagamenti cumulati sono '+euro80(pag)+'. Il fattore dal pagato al costo finale è '+fmt80(1+v/100)+'. Stima la riserva senza sconto.',pag*v/100,pag+' × ('+fmt80(1+v/100)+' − 1)');
      return m('Riserva iniziale '+euro80(tot)+'. Sui medesimi sinistri si pagano '+euro80(pag)+' e restano '+euro80(v*500+100*x+50*y+100)+' di riserva. Senza sconto, quanto è aumentato il costo stimato?',100*x+50*y+100,pag+' + '+(v*500+100*x+50*y+100)+' − '+tot);
    }
    case 'premio':{
      const sin=20+x, pol=1000+100*y;
      if(!liv)return m('Su '+pol+' polizze annuali si osservano '+sin+' sinistri. Qual è la frequenza per 100 polizze?',100*sin/pol,sin+' ÷ '+pol+' × 100','sinistri');
      if(liv===1)return m('Su '+pol+' polizze annuali si prevedono '+sin+' sinistri da '+euro80(a)+' in media. Stima il premio puro per polizza.',sin*a/pol,sin+' × '+a+' ÷ '+pol);
      return m('Prevedi '+sin+' sinistri da '+euro80(a)+' su '+pol+' polizze annuali. Il costo medio salirà del '+p+'%. Stima il nuovo premio puro per polizza.',sin*a*(1+p/100)/pol,sin+' × '+a+' × (1 + '+p+'%) ÷ '+pol);
    }
    case 'margini':{
      const c=100+u, ric=c*v;
      if(!liv)return m('Velonda incassa '+euro80(ric)+' di ricavi e ha costi operativi per '+euro80(ric-a/2)+'. Calcola il risultato operativo.',a/2,ric+' − '+(ric-a/2));
      if(liv===1)return m('Velonda fattura '+euro80(ric)+' e ha costi operativi per '+euro80(ric-c)+'. Calcola il margine operativo in percentuale sui ricavi.',100*c/ric,'('+ric+' − '+(ric-c)+') ÷ '+ric+' × 100','%');
      return m('Velonda vende '+u+' bici a 600 € ciascuna. I costi sono '+(350+y)+' € per bici più 1.200 € fissi. Qual è il margine operativo percentuale?',100*(u*(250-y)-1200)/(600*u),'[('+u+' × (600 − '+(350+y)+') − 1.200] ÷ ('+u+' × 600) × 100','%');
    }
    case 'costi':
      if(!liv)return m('Costo annuo del '+fmt80(p/10)+'% su un patrimonio medio di '+euro80(a)+'. A quanto ammontano i costi in euro?',a*p/1000,a+' × '+fmt80(p/10)+'%');
      if(liv===1)return m('Due fondi costano lo 0,1% e lo '+fmt80(p/10)+'% annuo. A parità di patrimonio medio di '+euro80(a)+', quanto risparmi in un anno con il primo?',a*(p-1)/1000,a+' × ('+fmt80(p/10)+'% − 0,1%)');
      return m('Un fondo vale '+euro80(a)+' e guadagna il '+p+'%. Sul valore finale si applica un costo dello 0,4%. Quanto rimane?',a*(1+p/100)*.996,a+' × (1 + '+p+'%) × (1 − 0,4%)');
    case 'titoli':
      if(!liv)return m('Un’obbligazione di nominale '+euro80(a)+' ha una cedola annua del '+p+'%. Quanto paga in un anno?',a*p/100,a+' × '+p+'%');
      if(liv===1)return m('Un titolo costa '+euro80(a-50)+' e paga una cedola annua di '+euro80(u)+'. Calcola il rendimento immediato in percentuale.',100*u/(a-50),u+' ÷ '+(a-50)+' × 100','%');
      return m('Un titolo paga '+euro80(u)+' fra un anno e '+euro80(a+u)+' fra due anni. Con un tasso annuo costante del '+p+'%, qual è il suo valore attuale?',u/(1+p/100)+(a+u)/(1+p/100)**2,u+' ÷ (1 + '+p+'%) + '+(a+u)+' ÷ (1 + '+p+'%)²');
    case 'azioni':
      if(!liv)return m('Velonda ha '+euro80(a)+' di utile disponibile per i soci ordinari e '+(100+y)+' azioni ordinarie per tutto l’anno. Quanto utile per azione?',a/(100+y),a+' ÷ '+(100+y));
      if(liv===1)return m('Un’azione costa '+euro80(u)+' e ha utili per azione di '+euro80(p)+'. Quanto vale il rapporto prezzo/utile?',u/p,u+' ÷ '+p,'volte');
      return m('L’utile destinato alle azioni ordinarie è '+euro80(a)+', le azioni sono '+(100+y)+' da inizio anno. Applica un multiplo prezzo/utile di '+u+' per stimare il valore di una singola azione.',a*u/(100+y),a+' ÷ '+(100+y)+' × '+u);
    case 'portafoglio':{
      const w=u/100;
      if(!liv)return m('Il '+u+'% di '+euro80(a)+' è in azioni. Quanto vale la parte azionaria?',a*w,a+' × '+u+'%');
      if(liv===1)return m('Investi il '+u+'% in un fondo al +8% e il resto in uno al +'+p+'%. Quanto rende in percentuale il portafoglio nel periodo?',w*8+(1-w)*p,u+'% × 8 + '+(100-u)+'% × '+p,'%');
      return m('Su '+euro80(a)+' investi il '+u+'% in azioni che guadagnano il 9% e il resto in titoli che perdono il 2%. Qual è il valore finale?',a*(w*1.09+(1-w)*.98),a+' × ('+u+'% × 1,09 + '+(100-u)+'% × 0,98)');
    }
    case 'valuta':{
      const rate=1+u/100;
      if(!liv)return m('Un euro vale '+fmt80(rate)+' dollari. Quanti dollari ottieni con '+euro80(a)+' senza spese?',a*rate,a+' × '+fmt80(rate),'$');
      if(liv===1)return m('Un euro vale '+fmt80(rate)+' dollari. Converti '+a+' dollari in euro senza commissioni.',a/rate,a+' ÷ '+fmt80(rate));
      return m('Compri '+a+' dollari a '+fmt80(rate)+' dollari per euro. Li rivendi a '+fmt80(rate+.05)+' dollari per euro, senza costi. Quanti euro perdi?',a/rate-a/(rate+.05),a+' ÷ '+fmt80(rate)+' − '+a+' ÷ '+fmt80(rate+.05));
    }
    case 'dati':
      if(!liv)return m('Tre rendimenti sono '+u+'%, '+p+'% e '+v+'%. Calcola la media aritmetica in percentuale.',(u+v+p)/3,'('+u+' + '+p+' + '+v+') ÷ 3','%');
      if(liv===1)return m('Un anno a +'+u+'%, il successivo a +'+p+'%. Quanto hai guadagnato in percentuale nei due anni insieme?',100*((1+u/100)*(1+p/100)-1),'[(1 + '+u+'%) × (1 + '+p+'%) − 1] × 100','%');
      return m('Un anno a +'+u+'% e uno a +'+p+'%. Quanto vale il rendimento annuo composto in percentuale?',100*(Math.sqrt((1+u/100)*(1+p/100))-1),'[√((1 + '+u+'%) × (1 + '+p+'%)) − 1] × 100','%');
    case 'opzioni':{
      const S=100+u;
      if(!liv)return m('A scadenza una call permette di comprare a 100 € un’azione che vale '+euro80(S)+'. Quanto vale il diritto su una azione?',u,S+' − 100');
      if(liv===1)return m('Hai pagato '+p+' € per una call con prezzo di esercizio di 100 €. A scadenza il titolo vale '+euro80(S)+'. Quanto guadagni su una azione al netto del premio?',u-p,S+' − 100 − '+p);
      return m('Hai comprato '+n+' opzioni put, ciascuna su 100 azioni, con esercizio a '+euro80(S)+'. Premio per azione '+p+' €. A scadenza il titolo vale 100 €. Calcola il profitto totale al netto dei premi.',n*100*(u-p),n+' × 100 × ('+S+' − 100 − '+p+')');
    }
    case 'immobili':{
      const rent=500+10*x;
      if(!liv)return m('Un affitto di '+euro80(rent)+' al mese viene incassato per 12 mesi. Quanto incassi in un anno?',12*rent,rent+' × 12');
      if(liv===1)return m('Affitto mensile '+euro80(rent)+', dodici mensilità incassate e '+euro80(a)+' di spese operative annue. Calcola il reddito operativo netto annuo.',12*rent-a,rent+' × 12 − '+a);
      return m('Incassi '+euro80(rent)+' per 12 mesi. Spese operative annue '+euro80(a)+'. Stima il valore con un tasso di capitalizzazione del '+p+'%.',(12*rent-a)/(p/100),'('+rent+' × 12 − '+a+') ÷ '+p+'%');
    }
    case 'imposta':{
      const t=10+p;
      if(!liv)return m('Esempio ipotetico. Aliquota del '+t+'% su '+euro80(a)+' di interessi. Quanta imposta paghi?',a*t/100,a+' × '+t+'%');
      if(liv===1)return m('Guadagno lordo di '+euro80(a)+'. Con un’imposta ipotetica del '+t+'%, quanto resta?',a*(1-t/100),a+' × (1 − '+t+'%)');
      return m('Guadagno netto di '+euro80(a)+'. Con un’imposta ipotetica del '+t+'% sul lordo, quanto era il guadagno prima delle imposte?',a/(1-t/100),a+' ÷ (1 − '+t+'%)');
    }
  }
}

// Le varianti sono collegate a UNA singola domanda del programma, non all'intera lezione.
// Dove non c'è una variante verificata si riprende la domanda esatta, mescolando anche le note.
function variante80(q,seed) {
  const x=1+seed%9, p=2+seed%5, a=(2+x)*1000;
  let v;
  switch(q.key){
    case 'basi-4-1':
      v=scelta80('Interessi di un prestito','Nora ottiene '+euro80(a)+' al '+p+'% annuo e non rimborsa capitale durante il primo anno. Quanto matura di interessi in un anno?',
        [euro80(a*p/100),euro80(a+a*p/100),euro80(a*p/10)],0,'Applica il tasso al capitale iniziale. '+fmt80(a)+' × '+p+'% = '+euro80(a*p/100)+'.'); break;
    case 'basi-4-2':{
      const t=3+x/10, low=seed%2?'Verde':'Blu', high=seed%2?'Blu':'Verde';
      v=scelta80('Confronta due prestiti','Stessa somma, durata e piano di rimborso. Il prestito '+low+' ha TAN '+fmt80(t)+'% e TAEG '+fmt80(t+2)+'%. Il '+high+' ha TAN '+fmt80(t+.5)+'% e TAEG '+fmt80(t+1)+'%. Quale ha il costo annuo complessivo più basso?',
        [low,high,'Si equivalgono'],1,'Il TAEG include gli interessi e le altre spese previste nel calcolo. Per il '+high+' è '+fmt80(t+1)+'%, inferiore al '+fmt80(t+2)+'% del '+low+'.',
        {note:['Il TAN del '+low+' è più basso ma si riferisce ai soli interessi.',null,'Stesso importo e durata non rendono uguali i costi.']}); break;
    }
    case 'basi-1-2':
      v=scelta80('Interesse semplice','Un deposito di '+euro80(a)+' paga il '+p+'% semplice ogni anno per 3 anni. Quanti interessi lordi maturano in totale?',
        [euro80(a*p/100),euro80(a*p*3/100),euro80(a+a*p*3/100)],1,fmt80(a)+' × '+p+'% × 3 = '+euro80(a*p*3/100)+'. Si calcola sempre sul deposito iniziale.');break;
    case 'basi-1-3':
    case 'basi-1-3#1':{
      const n=q.key.endsWith('#1')?3:2, tot=a*(1+p/100)**n;
      v=scelta80('Interesse composto','Investi '+euro80(a)+' al '+p+'% annuo composto per '+n+' anni. Reinvesti tutti gli interessi e non ci sono costi o imposte. Quanto avrai?',
        [euro80(a*(1+n*p/100)),euro80(tot),euro80(tot-a)],1,'Ogni anno anche gli interessi maturano interessi. '+fmt80(a)+' × (1 + '+p+'%)^'+n+' = '+euro80(tot)+'.'); break;
    }
  }
  return permuta80(v?{...q,...v,note:v.note,variant:true,seed}:q);
}
function input80(raw){
  const s=String(raw).trim().replace(/[\s\u00a0]/g,'');
  if(!/^-?(?:\d{1,3}(?:\.\d{3})+(?:,\d{1,2})?|\d+(?:[,.]\d{1,2})?)$/.test(s)) return null;
  const n=Number((s.includes(',')||/\.\d{3}$/.test(s)?s.replace(/\./g,''):s).replace(',','.'));
  return Number.isFinite(n)?n:null;
}
const tail80=a=>a&&a[a.length-1];
function extra80(r){
  // Identificativi circoscritti alle storie e alle competenze del percorso.
  const items=[];
  for(const id of storie80(r)){
    const c=STORIE80[id];
    for(let i=0;i<c.n;i++)items.push({key:'caso80-'+id+'-'+i,topic:c.title,id,i,story:true});
  }
  for(const [id,[topic,scope]] of Object.entries(CONTI80))if(ambito80(r,scope)){
    for(let liv=0;liv<3;liv++)items.push({key:'conto80-'+id+'-'+liv,topic,id,liv,numeric:true});
  }
  return items;
}
// La prima proposta segue l'obiettivo, anche quando due percorsi
// hanno in comune un capitolo propedeutico (per esempio, le rendite).
const focus80={
  0:'budget',1:'costi',2:'reale',3:'rate',4:'tempo',5:'reale',6:'costi',7:'margini',8:'margini',
  9:'azioni',10:'titoli',11:'margini',12:'portafoglio',13:'riserva',14:'budget',15:'premio',
  16:'margini',17:'portafoglio',18:'dati',Ba1:'budget',Ba2:'costi',Az1:'azioni',Fi1:'margini',
  Nu1:'tempo',As2:'riserva',IT1:'imposta',all:'budget'
};
const livelli80=['Facile','Media','Difficile'];
function genera80(entry,seed){
  if(entry.story){
    const q=caso80(entry.id,seed)[entry.i];
    return {...entry,...(q.scelta?q:permuta80(q)),seed};
  }
  if(entry.numeric){
    const gen=numeri80(entry.id,entry.liv,seed);
    return {...entry,...gen,seed,title:entry.topic,exp:gen.formula+' = '+fmt80(gen.ans)+' '+gen.unita};
  }
  return variante80(entry,seed);
}
const gruppo80 = q=>q.lesson?.key||(q.numeric?q.key.split('#')[0]:q.topic);
const nome80=q=>q.lesson?.title||(q.numeric?q.topic+' · '+livelli80[q.liv]:q.topic);
const semi80=()=>s2get().semi80||{};
function prossimo80(q){
  const prev=semi80()[q.key];
  let s=semeNuovo()%50000;
  if(Number.isInteger(prev)){
    if(q.numeric){
      const last=numeri80(q.id,q.liv,prev).q;
      for(let j=0;j<100&&numeri80(q.id,q.liv,s).q===last;j++)s++;
    }else if(s%9===prev%9)s++;
  }
  return s;
}
// Un errore di calcolo ha una chiave separata dalla serie. Un altro
// esercizio giusto nello stesso giro non deve cancellarlo.
function individuale80(q){
  if(!q.numeric||q.key.includes('#'))return q;
  let k=q.seed;
  while(s2get().ans[q.key+'#'+k])k++;
  return {...q,key:q.key+'#'+k};
}
function prepara80(items){
  // Le due offerte di una stessa sessione devono sempre combaciare.
  const seeds=new Map(), seen=new Set();
  return items.map(q=>{
    let s=prossimo80(q);
    if(q.story){
      if(!seeds.has(q.id)){
        const old=items.filter(x=>x.story&&x.id===q.id).map(x=>semi80()[x.key]%9);
        for(let i=0;i<9&&old.includes(s%9);i++)s++;
        seeds.set(q.id,s);
      }
      s=seeds.get(q.id);
    }
    if(q.numeric){
      let fresh=genera80(q,s);
      for(let j=0;j<700&&seen.has(fresh.q);j++)fresh=genera80(q,++s);
      seen.add(fresh.q);
      return individuale80(fresh);
    }
    return genera80(q,s);
  });
}
function serie80(id,liv,n){
  const entry={key:'conto80-'+id+'-'+liv,topic:CONTI80[id][0],id,liv,numeric:true};
  const items=[],seen=new Set();
  for(let i=0;i<n;i++){
    let s=prossimo80(entry), q=genera80(entry,s);
    for(let j=0;j<700&&seen.has(q.q);j++)q=genera80(entry,++s);
    seen.add(q.q);
    const fresh=individuale80(q);
    let k=fresh.seed;
    while(items.some(it=>it.key===fresh.key)||s2get().ans[fresh.key])fresh.key=entry.key+'#'+(++k);
    items.push(fresh);
  }
  return items;
}
function storia80(id,soloScelta=false){
  const meta=STORIE80[id], seed=s2get().giri80?.[id];
  const s=Number.isInteger(seed)?seed%18:0;
  return Array.from({length:meta.n},(_,i)=>genera80({key:'caso80-'+id+'-'+i,topic:meta.title,id,i,story:true},s))
    .slice(soloScelta?-2:0);
}
function registra80(q,ok){
  if(q.lesson){
    recordAnswer(q,ok);
    if(K.albumLoad()[q.lesson.key])K.albumReview(q.lesson.key,ok);
  }else{
    // Domande generate: niente figurine né progressi di lezione fittizi.
    giocata(ok);
    s2set(s=>{
      const key=q.key.split('#')[0], dato=[Date.now(),ok?1:0];
      const ans={...s.ans,[key]:[...(s.ans[key]||[]).slice(-7),dato]};
      const semi80={...s.semi80,[key]:q.seed};
      if(q.numeric){
        if(ok){delete ans[q.key];delete semi80[q.key]}
        else {ans[q.key]=[dato];semi80[q.key]=q.seed}
      }
      return {ans,semi80};
    });
  }
  if(q.lesson&&Number.isInteger(q.seed))s2set(s=>({semi80:{...s.semi80,[q.key]:q.seed}}));
  if(ok)addXp(5);
}
function sparse80(sorted,n){
  // Un esercizio per concetto prima di ripetere una lezione.
  const first=[],more=[],seen=new Set();
  for(const q of sorted){const t=gruppo80(q);(seen.has(t)?more:first).push(q);seen.add(t)}
  return first.concat(more).slice(0,n);
}
function profilo80(r=attiva79(),now=Date.now()){
  const st=s2get(), album=K.albumLoad(), {lessons,next}=stato79(r);
  const completed=new Set(st.basi), qs=allQuestions(lessons), ext=extra80(r);
  const err=[], rip=[], due=[], stats=new Map();
  for(const q of [...qs,...ext]){
    const log=st.ans[q.key]||[], last=tail80(log);
    const l=q.lesson, a=l&&album[l.key], done=l&&(completed.has(l.key)||!!a);
    if(last){
      const g=gruppo80(q);
      if(!stats.has(g))stats.set(g,{name:nome80(q),logs:[],id:g});
      stats.get(g).logs.push(...log);
    }
    // Un test può produrre una correzione, ma non sblocca le altre domande della lezione.
    if(!q.numeric&&last&&!last[1])err.push(q);
    if(!done)continue;
    const age=now-(last?.[0]??a?.t??now);
    const recent=log.slice(-4), misses=recent.filter(t=>!t[1]).length;
    const decayed=a&&stickerState(l,album,now)==='sbiadisce';
    const interval=[1,3,7,14,30][Math.min(4,recent.length-misses)];
    const priority=(decayed?100:0)+(age>=interval*DAY?30:0)+misses*4+Math.min(28,Math.max(0,age/DAY));
    const item={...q,priority};
    rip.push(item);
    if(decayed||age>=interval*DAY)due.push(item);
  }
  const conti=new Map(ext.filter(q=>q.numeric).map(q=>[q.key,q]));
  for(const key of Object.keys(st.ans)){
    if(!/^conto80-[a-z]+-[0-2]#\d+$/.test(key))continue;
    const q=conti.get(key.split('#')[0]);
    if(q&&tail80(st.ans[key])?.[1]===0)err.push({...q,key});
  }
  const lastTime=q=>tail80(st.ans[q.key])?.[0]||0;
  const order=(x,y)=>y.priority-x.priority||lastTime(x)-lastTime(y);
  err.sort((x,y)=>lastTime(y)-lastTime(x));
  rip.sort(order);due.sort(order);
  const results=Array.from(stats.values()).map(({name,logs,id})=>{
    const recent=logs.sort((a,b)=>b[0]-a[0]).slice(0,8);
    return {name,id,ok:recent.filter(x=>x[1]).length,n:recent.length,t:recent[0][0]};
  }).sort((a,b)=>b.t-a.t);
  return {r,lessons,next,qs,ext,rip,due,err,results};
}
function piano80(p){
  const {r,next,lessons,err,due,rip}=p;
  const storyIds=storie80(r), prefer=r.id===3?'mutuo':focus80[r.id];
  const id=storyIds.includes(prefer)?prefer:null;
  const available=id&&s2get().giorni80?.[id]!==dayKey();
  // Il consiglio segue ciò che la persona ha fatto, anche dopo un cambio di rotta.
  if(err.length){
    const q=err[0],items=err.filter(e=>gruppo80(e)===gruppo80(q)).slice(0,6);
    return {title:nome80(q),desc:items.length===1?'Riprova l’esercizio. Rally ti mostra il passaggio da rivedere.':'Hai '+nErr80(items.length)+' su questo argomento. Riproviamo insieme.',items,icon:Target,color:PESCA,mode:'Correggi'};
  }
  if(due.length||(!available&&rip.length)){
    const items=sparse80(due.length?due:rip,6);
    return {title:due.length?'Da ripassare':'Ripasso mirato',desc:'Riparti da «'+nome80(items[0])+'».'+(items.length>1?' Rally ha scelto le domande tra le lezioni che hai completato.':''),items,icon:History,color:AZ,mode:'Ripassa'};
  }
  if(available)return {...STORIE80[id],id,mode:'Il caso di oggi'};
  const l=next||lessons[0];
  const current=p.qs.filter(q=>q.lesson.unit===l.unit);
  const items=sparse80(current.sort((a,b)=>(tail80(s2get().ans[a.key])?.[0]||0)-(tail80(s2get().ans[b.key])?.[0]||0)),3);
  if(items.length&&!items.every(q=>s2get().ans[q.key]?.length)){
    return {title:l.unit.name,desc:items.length===1?'Prova il caso «'+l.title+'». Rally ti spiega il ragionamento dopo la risposta.':'Prova le domande del capitolo. Rally ti spiega ogni risposta.',items,icon:Play,color:MENTA,mode:'Prova pratica'};
  }
  return {title:l.title,desc:'Parti da questa lezione. Quando la finisci, qui troverai il tuo ripasso.',l,icon:Book79,color:AZ};
}
function avvia80(nav,title,qs,params={}){
  if(!qs.length)return;
  nav.go('giro80',{title,items:prepara80(qs),...params});
}
function ripasso80(nav,p=profilo80()){
  if(p.rip.length)avvia80(nav,'Ripassa',sparse80(p.rip,8));
  else nav.go('rivedi80',{errori:false});
}
function lancio80(nav,id,solo=false){
  nav.go('giro80',{title:STORIE80[id].title,items:storia80(id,solo),id,solo});
}

function CaseImg80({plan}){
  return plan.id==='mutuo'
    ? html`<img class="casa80" src="rally/casa80.webp" alt=""/>`
    : html`<span class="ic80" style=${{background:plan.bg||plan.color||AZ}}>${Ico(plan.icon||Wallet,31)}</span>`;
}
function Piano80({plan,nav}){
  const n=plan.n||plan.items?.length||0, minuti=plan.min||Math.max(1,Math.ceil(n*2/3));
  const go=()=>plan.l?openLesson79(nav,plan.l):plan.id?lancio80(nav,plan.id):avvia80(nav,plan.mode,plan.items);
  return html`<div class="piano80">
    <div class="lead80"><span class="tag80">${plan.mode==='Correggi'?'Da correggere':'Oggi per te'}</span>
      <h2>${plan.title}</h2><${CaseImg80} plan=${plan}/></div>
    <p>${plan.desc}</p>
    <${Btn} cls="sm" bg=${MENTA} onClick=${go}>${Ico(Play,18)}${plan.l?'Apri la lezione':'Inizia · '+nEs80(n)+' in '+minuti+' min'}<//>
  </div>`;
}
function Risultati80({p,nav}){
  const [extended,setExtended]=useState(false);
  if(!p.results.length)return null;
  return html`<section class="scores80">
    <div class="between79"><h2>Ultime risposte</h2>${p.results.length>3&&html`<button class="o-link" onClick=${()=>setExtended(!extended)}>${extended?'Riduci':'Tutte'}</button>`}</div>
    <small>Risposte corrette per argomento. Contano gli ultimi 8 tentativi.</small>
    ${p.results.slice(0,extended?p.results.length:3).map(({id,name,ok,n})=>{
      const list=p.err.filter(q=>gruppo80(q)===id), rip=p.rip.filter(q=>gruppo80(q)===id);
      const old=p.ext.filter(q=>gruppo80(q)===id&&s2get().ans[q.key]?.length);
      const items=list.length?list:rip.length?rip:old;
      return html`<button key=${id} type="button" class="score80" disabled=${!items.length}
        onClick=${()=>avvia80(nav,list.length?'Correggi':'Ripassa',items.slice(0,8))}>
        <span>${name}</span><${Bar} pct=${ok/n*100} bg=${ok/n>=.8?MENTA:ok/n>=.6?AZ:PESCA} h=${12}/><b>${ok}/${n}</b></button>`;
    })}
  </section>`;
}
function Allenati80({nav}){
  useS2();useTick();
  const p=profilo80(), plan=piano80(p), r=p.r;
  const opts=[
    [History,AZ,'Ripassa',p.due.length?plural(p.due.length,'domanda da rivedere','domande da rivedere'):p.rip.length?'Lezioni studiate':'Dopo la prima lezione',()=>nav.go('rivedi80')],
    [Calculator,GIALLO,'Fai i conti','Numeri nuovi',()=>nav.go('conti80')],
    [Target,PESCA,'Correggi',p.err.length?nErr80(p.err.length)+' da rifare':'Nessun errore',()=>nav.go('rivedi80',{errori:true})],
    [Table2,LILLA,'Simula','Casi e laboratori',()=>nav.go('simula80')]
  ];
  const title=r.id===13?'Calcolo attuariale':r.title;
  return html`<div class="o-scr page79 gym80" style=${{background:MENTA}}>
    <div class="o-scroll"><div class="o-col wrap79">
      <header class="o-top h80">
        <${Rally} pose="allena" alt="Rally con la fascia" w=${222}/>
        <h1>Allenati</h1>
        <button type="button" class="path80" onClick=${()=>nav.go('percorso80')} aria-label=${'Cambia percorso, '+title}>
          <span>${title}</span>${Ico(ChevronDown,17,2.7)}</button>
      </header>
      <section class="o-sheet body79 grid80">
        <div class="col80"><${Piano80} plan=${plan} nav=${nav}/>
          ${r.id===3&&html`<button class="quick80" onClick=${()=>lancio80(nav,'mutuo',true)}>
            ${Ico(CalendarDays,19)}<span class="grow79">Nora compra casa</span><small>2 scelte</small>${Ico(ChevronRight,17)}</button>`}
        </div>
        <div class="col80"><h2>Scegli tu</h2>
          <div class="modes80">${opts.map(([I,bg,t,d,click])=>html`<button type="button" key=${t} onClick=${click} style=${{background:bg}}>
            <span class="sym80">${Ico(I,26,2.3)}</span><span class="corner80">${PathIco('M6 18 18 6M7 6H18V17',17,2.6)}</span>
            <strong>${t}</strong><span>${d}</span>
          </button>`)}</div>
          <${Risultati80} nav=${nav} p=${p}/>
          <div class="divider80"><${Item79} icon=${ListChecks} color="#fff" title="Verifiche" sub="Test di livello, capitoli ed esami" click=${()=>nav.go('prove80')}/></div>
        </div>
      </section>
    </div></div><div class="nav79"><${TabBar} tab="allenati" go=${nav.tab}/></div>
  </div>`;
}
function Percorso80({nav}){
  const r=attiva79(),[query,setQuery]=useState('');
  return html`<${Page79} nav=${nav} title="Cambia percorso" color=${MENTA} pose="indica">
    <p class="copy79">La scelta vale anche in Impara. I tuoi risultati restano salvati.</p>
    <input class="search80" type="search" value=${query} aria-label="Cerca percorso o corso" placeholder="Cerca percorso o corso" onInput=${e=>setQuery(e.target.value)}/>
    ${[false,true].map(c=>{
      const list=rotte79().filter(x=>!!x.course===c&&pulisci78([titolo79(x),x.title,x.goal].join(' ')).includes(pulisci78(query)));
      return list.length?html`<section key=${String(c)}><h2 class="gap79">${c?'Singoli corsi':'Percorsi'}</h2>
        ${list.map(x=>html`<${Item79} key=${x.id} title=${titolo79(x)} selected=${x===r} sub=${(c?x.goal+' · ':'')+capitoli79(x.caps.length)}
          click=${()=>{if(x===r)return nav.back(); fissa79(nav,x);nav.tab('allenati')}}/>`)}</section>`:null;
    })}
    ${!rotte79().some(x=>pulisci78([titolo79(x),x.title,x.goal].join(' ')).includes(pulisci78(query)))&&html`<p class="copy79">Nessun risultato. Prova con un’altra parola.</p>`}
  <//>`;
}
function Rivedi80({nav,errori=false}){
  useS2();useTick();
  const p=profilo80(), list=errori?p.err:p.rip, title=errori?'Correggi':'Ripassa', bg=errori?PESCA:AZ;
  const gruppi=new Map();
  for(const q of list){
    const g=gruppo80(q);
    if(!gruppi.has(g))gruppi.set(g,[]);
    gruppi.get(g).push(q);
  }
  const go=items=>avvia80(nav,title,items.slice(0,10));
  const first=errori?list.slice(0,10):sparse80(list,8);
  const cta=first.length?html`<${Btn} bg=${bg} onClick=${()=>go(first)}>${errori?'Correggi':'Ripassa'} · ${nEs80(first.length)}<//>`:null;
  return html`<${Page79} nav=${nav} title=${title} color=${bg} pose="allena2" foot=${cta}>
    <h2>${titolo79(p.r)}</h2>
    ${list.length?html`<p class="copy79">${errori?'Ritrovi le domande ancora sbagliate in questo percorso. Una risposta corretta toglie solo il relativo errore.':'Solo lezioni già fatte. Hanno la precedenza i ripassi in scadenza e le domande su cui hai avuto difficoltà.'}</p>
      ${Array.from(gruppi,([id,group])=>{
        const q=group[0],what=q.numeric?'Calcolo':q.story?'Caso pratico':q.lesson.unit.name;
        const n=Math.min(10,group.length);
        return html`<${Item79} key=${id} title=${nome80(q)} icon=${errori?Target:History} color=${bg}
          sub=${what+' · '+nEs80(n)+(group.length>10?' su '+group.length:'')} click=${()=>go(group)}/>`;
      })}`:html`<div class="empty80">${Ico(errori?Check:Book79,29)}
        <h3>${errori?'Nessun errore da rifare':'Inizia da una lezione'}</h3>
        <p>${errori?'Se sbagli una risposta la ritroverai qui.':'Appena completi una lezione, qui trovi le sue domande.'}</p>
        ${errori&&p.rip.length?html`<${Btn} bg=${MENTA} onClick=${()=>ripasso80(nav,p)}>Ripassa le lezioni<//>`:
          html`<${Btn} bg=${MENTA} onClick=${()=>openLesson79(nav,p.next||p.lessons[0])}>Vai alla lezione<//>`}</div>`}
    ${!errori&&p.rip.length>0&&html`<div class="divider80"><${Item79} title="Quiz misto" sub="Mescola le lezioni completate" icon=${Shuffle} color=${MENTA} click=${()=>go(K.flShuffle(p.rip))}/></div>`}
    ${errori&&html`<div class="divider80"><${Item79} title="Punti deboli" sub=${K.isPro?'Analisi per argomento del corso':'Analisi per argomento del corso · Pro'} icon=${Target} color=${GIALLO} click=${()=>nav.go('deboli')}/></div>`}
    ${errori&&p.r.id!=='all'&&html`<button class="o-link gap79" onClick=${()=>nav.go('percorso80')}>Cambia percorso</button>`}
  <//>`;
}

function Scelte80({title,values,onChange,index,color}){
  return html`<section class="choice80">
    <h2>${title}</h2><div role="group" aria-label=${title}>${values.map((v,i)=>html`<button type="button" key=${v} onClick=${()=>onChange(i)} aria-pressed=${i===index}
      style=${{background:i===index?color:'#fff'}}>${v}</button>`)}</div>
  </section>`;
}
function Conti80({nav}){
  const r=attiva79(), list=Object.keys(CONTI80), dentro=k=>ambito80(r,CONTI80[k][1]), topics=list.filter(dentro);
  const preferred=focus80[r.id];
  const [id,pick]=useState(topics.includes(preferred)?preferred:topics[0]||list[0]);
  const [min,setMin]=useState(1),[liv,setLiv]=useState(r.id===0?0:1);
  const n=[3,8,16][min];
  const op=ids=>ids.map(k=>html`<option key=${k} value=${k}>${CONTI80[k][0]}</option>`);
  const go=()=>nav.go('giro80',{title:CONTI80[id][0],items:serie80(id,liv,n),calcolo:true});
  return html`<${Page79} nav=${nav} title="Fai i conti" pose="allena2" color=${MENTA} foot=${html`<${Btn} cls="lg" bg=${MENTA} onClick=${go}>${Ico(Play,18)} Inizia i conti<//>`}>
    <h2>Su cosa ti alleni?</h2>
    <label class="picker80">${Ico(Calculator,23)}
      <span class="grow79"><b>${dentro(id)?titolo79(r):'Allenamento libero'}</b><small>${CONTI80[id][0]}</small></span>${Ico(ChevronDown,20)}
      <select aria-label="Argomento di calcolo" value=${id} onChange=${e=>pick(e.target.value)}>
        ${topics.length>0&&html`<optgroup label="Nel tuo percorso">${op(topics)}</optgroup>`}
        ${topics.length<list.length&&html`<optgroup label="Altri argomenti">${op(list.filter(x=>!dentro(x)))}</optgroup>`}
      </select>
    </label>
    <${Scelte80} title="Quanto tempo hai?" values=${['2 min','5 min','10 min']} index=${min} onChange=${setMin} color=${GIALLO}/>
    <${Scelte80} title="Difficoltà" values=${livelli80} index=${liv} onChange=${setLiv} color=${AZ}/>
    <div class="info80" aria-live="polite"><h3 class="pair79">${Ico(Calculator,21)}${nEs80(n)}</h3>
      <p class="muted79">Il tempo è indicativo. I numeri cambiano a ogni giro. Puoi usare la calcolatrice.</p>
      ${!dentro(id)&&html`<p class="muted79">Fuori percorso. Troverai gli errori in «Imparare tutto» o nei percorsi di questo argomento.</p>`}
    </div>
    <details class="fold80"><summary>Palestra dei conti</summary>
      ${PALESTRA.map((v,i)=>v.id&&html`<${Item79} key=${v.id} icon=${PALESTRA_VISTA[i][0]} color=${PALESTRA_VISTA[i][1]}
        title=${PALESTRA_VISTA[i][2]} sub=${PALESTRA_VISTA[i][3]} click=${()=>nav.go('pratica',{mode:'lab',lab:v.id,palestra:true})}/>`)}
    </details>
  <//>`;
}
function Simula80({nav}){
  const p=profilo80(),r=p.r, inRoute=storie80(r);
  const card=id=>{
    const a=STORIE80[id], breve=id==='mutuo';
    return html`<${Item79} key=${id} icon=${breve?CalendarDays:a.icon} color=${a.bg}
      title=${breve?'Nora compra casa':a.title} sub=${breve?'Due offerte, due decisioni':nEs80(a.n)+' · '+a.min+' min'}
      click=${()=>lancio80(nav,id,breve)}/>`;
  };
  const labs=Object.keys(LAB78).map(laboratorio79), vicini=labs.filter(z=>r.caps.includes(z.x));
  const lab=({x,l,id})=>html`<${Item79} key=${id} title=${l.title} sub=${x.corso.mat.nome} icon=${SlidersHorizontal} color=${x.corso.mat.color} click=${()=>nav.go('sim79',{id})}/>`;
  const casi=p.qs.filter(q=>q.lesson.breve);
  return html`<${Page79} nav=${nav} title="Simula" pose="insegna" color=${LILLA}>
    <h2>${titolo79(r)}</h2>
    ${inRoute.map(card)}
    ${inRoute.includes('mutuo')&&html`<${Item79} title="Il costo del mutuo" sub="Caso completo · 6 esercizi" icon=${Wallet} color=${MENTA} click=${()=>lancio80(nav,'mutuo')}/>`}
    ${vicini.map(lab)}
    ${casi.length>0&&html`<${Item79} icon=${Briefcase} color=${PESCA} title="Casi del percorso" sub="Prova fino a 5 decisioni, con la spiegazione" click=${()=>avvia80(nav,'Casi pratici',K.flShuffle(casi).slice(0,5))}/>`}
    ${!inRoute.length&&!vicini.length&&!casi.length&&html`<${Item79} icon=${Book79} color=${MENTA} title="Una prova pratica" sub="Fino a 5 domande sul percorso" click=${()=>avvia80(nav,'Prova pratica',K.flShuffle(p.qs).slice(0,5))}/>`}
    ${inRoute.length<3&&html`<h2 class="gap79">Altri casi</h2>${Object.keys(STORIE80).filter(k=>!inRoute.includes(k)).map(card)}`}
    <h2 class="gap79">Laboratori</h2>
    <p class="copy79">Sposta il cursore e osserva cosa cambia.</p>
    <${Item79} title="Tutti i laboratori" icon=${LayoutGrid} color=${LILLA} sub=${labs.length+' simulatori'} click=${()=>nav.go('laboratori78')}/>
    ${labs.filter(z=>!vicini.includes(z)).map(lab)}
  <//>`;
}
function test80(kind,r,x){
  const pool=kind==='cap'?[x]:kind==='fine'?x.caps:r.caps;
  const byChapter=K.flShuffle(pool).map(c=>K.flShuffle(allQuestions(unitLessons(c.u))));
  const max=kind==='cap'?10:kind==='fine'?20:5;
  const qs=[];
  while(qs.length<max&&byChapter.some(a=>a.length)){
    for(const a of byChapter)if(a.length&&qs.length<max)qs.push(permuta80(a.pop()));
  }
  const course=pool[0].corso.app;
  const title=kind==='cap'?x.q:kind==='fine'?'Esame · '+x.title:'Test di livello';
  const id='prova80:'+kind+':'+(kind==='cap'?x.u.id:kind==='fine'?x.code:r.id);
  return {id,kind,course,title,label80:kind==='level'?titolo79(r):kind==='cap'?x.corso.title:x.mat.nome,qs,secs:qs.reduce((s,q)=>s+(q.lesson.course.pace||75),0),pass:Math.ceil(qs.length*(kind==='level'?.6:.7)),timed:true};
}
function RecuperaProva80({nav,test,res}){
  const ans=useS2().ans;
  const items=test.qs.filter((q,i)=>res[i]&&!res[i].ok&&tail80(ans[q.key])?.[1]===0);
  if(!items.length)return null;
  return html`<div style="margin-top:16px"><${Btn} bg=${PESCA} onClick=${()=>avvia80(nav,'Correggi',items)}>
    ${Ico(Target,21)} Correggi · ${nEs80(items.length)}<//></div>`;
}
function Prove80({nav}){
  const state=useS2(),r=attiva79(), [view,setView]=useState(''), [query,setQuery]=useState('');
  const corsi=[...new Set(r.caps.map(x=>x.corso))];
  const open=(kind,x)=>{const test=test80(kind,r,x);if(test.qs.length)nav.go('testInizio',{kind,course:test.course.id,prepared80:test})};
  const filters=pool=>pool.filter(x=>pulisci78(x.q||x.title).includes(pulisci78(query)));
  const last=state.tests._last;
  const sezioni=r.caps.flatMap(x=>x.u.sections).filter(s=>allQuestions(s.lessons).length>=3);
  return html`<${Page79} nav=${nav} title="Verifiche" pose="allena2" color=${MENTA} back=${view?()=>{setView('');setQuery('')}:nav.back}>
    ${view?html`<h2>${view==='cap'?'Scegli un capitolo':'Scegli un corso'}</h2>
      <p class="copy79">${view==='cap'?'Fino a 10 domande del capitolo.':'Fino a 20 domande su tutto il corso, anche sui capitoli fuori percorso.'}</p>
      <input class="search80" type="search" value=${query} aria-label="Cerca" placeholder="Cerca per titolo" onInput=${e=>setQuery(e.target.value)}/>
      ${!filters(view==='cap'?r.caps:corsi).length&&html`<p class="copy79">Nessun risultato.</p>`}
      ${filters(view==='cap'?r.caps:corsi).map(x=>{
        const isCap=view==='cap', id=isCap?x.u.id:x.code, saved=state.tests['prova80:'+view+':'+id];
        const n=Math.min(isCap?10:20,allQuestions((isCap?[x]:x.caps).flatMap(c=>unitLessons(c.u))).length);
        return html`<${Item79} key=${id} icon=${saved?.passedEver?Check:isCap?Book79:GraduationCap} color=${saved?.passedEver?MENTA:AZ}
          title=${x.q||x.title} sub=${(isCap?x.corso.title:x.mat.nome)+' · '+plural(n,'domanda','domande')+(saved?' · Ultima '+saved.ok+'/'+saved.n:'')} click=${()=>open(view,x)}/>`;
      })}`:html`
      <h2>Scegli una prova</h2><p class="copy79">${titolo79(r)}</p>
      <${Item79} icon=${Compass} color=${AZ} title="Test di livello" sub="5 domande sul tuo percorso" click=${()=>open('level')}/>
      <${Item79} icon=${ListChecks} color=${GIALLO} title="Verifica di capitolo" sub="Scegli cosa mettere alla prova" click=${()=>setView('cap')}/>
      <${Item79} icon=${GraduationCap} color=${LILLA} title="Esame di fine corso" sub="Una simulazione a tempo" click=${()=>setView('fine')}/>
      ${last&&html`<div class="info80"><h3>Ultima verifica</h3><p class="copy79">${last.title} · ${last.ok} su ${last.n}</p><${Bar} pct=${100*last.ok/last.n} bg=${MENTA}/></div>`}
      <${Item79} title="Correggi gli errori" sub="Le risposte da rivedere nel percorso" color=${PESCA} icon=${Target} click=${()=>nav.go('rivedi80',{errori:true})}/>
      ${sezioni.length>0&&html`<details class="fold80"><summary>Verifiche per le figurine dorate</summary>
        ${sezioni.map(s=>html`<${Item79} key=${s.id} title=${s.name} icon=${Star} color=${GIALLO}
        sub=${state.tests['unit:'+s.id]?.passedEver?'Superata':'Verifica di unità'} click=${()=>nav.go('testInizio',{kind:'unit',course:s.lessons[0].course.id,section:s.id})}/>`)}
      </details>`}`}
  <//>`;
}

function Figura80({q}){
  if(q.table)return html`<table class="tab80"><tbody>${q.table.map((row,i)=>html`<tr key=${i}>
    ${row.map((v,j)=>i?html`<td key=${j}>${v}</td>`:html`<th key=${j} scope="col">${v}</th>`)}
  </tr>`)}</tbody></table>`;
  if(q.fig==='mesi')return html`<div class="mesi80">
    <div><b>1 anno</b><span aria-hidden="true">${Array.from({length:12},(_,i)=>html`<i key=${i}></i>`)}</span></div>
    ${Ico(X,23)}<strong>${q.years}<small>anni</small></strong></div>`;
  if(q.fig==='limite')return html`<div class="bill80"><img src="rally/casa80.webp" alt=""/><div>Budget<strong>${euro80(q.limite)}</strong>al mese</div></div>`;
  return null;
}
function Decisione80({q,submit}){
  return html`<div class="story80">
    <div class="storyTitle80" style=${{background:q.fig==='mutui'?'#FFF1B7':T_AZ}}>
      <h1>${q.title}</h1><img src="rally/casa80.webp" alt=""/></div>
    <p>${q.q}</p>
    ${q.offerte.map(({r,y},i)=>html`<button class="o-opt offerta80" key=${i} type="button" onClick=${()=>submit(i)}>
      <b style=${{background:i?PESCA:AZ}}>${L3[i]}</b><strong>${euro80(r)} al mese</strong><span>${y} anni</span>${Ico(ChevronRight,18)}
    </button>`)}
  </div>`;
}
function Esito80({nav,q,sel,ok,next,cta}){
  const pair=q.fig==='mutui', budget=q.fig==='limite';
  const lead=pair?'Con '+L3[q.economica]+' risparmi '+euro80(q.delta):budget?'Il limite è '+euro80(q.limite):q.numeric?fmt80(q.ans)+' '+q.unita:ok?'Risposta giusta':'La risposta giusta';
  const correct=q.options?.[q.ans];
  return html`<${Page79} nav=${nav} title=${ok?'Scelta giusta!':pair?'Occhio alla rata!':'Rivediamolo'} pose=${ok?'festeggia':'pensa'} color=${ok?MENTA:PESCA}
    pill=${q.scelta?'Hai scelto '+L3[sel]:ok?'+5 XP':'Riprova in Correggi'}
    foot=${html`<${Btn} cls="lg" bg=${MENTA} onClick=${next}>${PathIco(D_ARROW,19,2.4)} ${cta}<//>`}>
    <div class="feedback80" role="status">
      <h2>${lead}</h2>
      ${!q.scelta&&!q.numeric&&html`<div class="sol80"><${Rich} text=${String(correct)} cls="sm"/></div>`}
      ${!ok&&!q.scelta&&html`<div class="picked80"><b>Hai risposto</b>
        <${Rich} text=${q.numeric?fmt80(sel)+' '+q.unita:String(q.options[sel])} cls="sm"/></div>`}
      ${q.numeric?html`<div class="formula80">${q.exp}</div>`:html`<${Rich} text=${conNota(q,sel).exp||''} cls="sm"/>`}
      ${pair&&q.offerte.map(({r,y},i)=>html`<div key=${i} class="result80">
        <div><b style=${{background:i?PESCA:AZ}}>${L3[i]}</b><span>${euro80(r)} × ${12*y} rate</span><strong>${euro80(q.v[i])}</strong></div>
        <i style=${{width:100*q.v[i]/Math.max(...q.v)+'%',background:i?PESCA:AZ}}></i>
      </div>`)}
      ${budget&&html`<div class="info80"><h3>Margine mensile</h3>
        ${q.offerte.map(({r},i)=>html`<div key=${i} class="between79" style="margin-top:14px">
          <b>${L3[i]}</b><span>${euro80(q.limite)} − ${euro80(r)}</span><strong>${r<=q.limite?'+':''}${euro80(q.limite-r)}</strong>
        </div>`)}
      </div>`}
      ${q.hint&&html`<div class="info80" style=${{background:T_MENTA}}><h3 class="pair79">${Ico(Lightbulb,22)} Il trucco di Rally</h3><p>${q.hint}</p></div>`}
      ${q.lesson&&html`<button class="o-link" onClick=${()=>openLesson79(nav,q.lesson)}>Rivedi «${q.lesson.title}»</button>`}
    </div>
  <//>`;
}
function Numero80({q,value,onValue,submit}){
  const valid=input80(value)!=null;
  return html`<form class="numero80" onSubmit=${e=>{e.preventDefault();if(valid)submit(input80(value))}}>
    <h1 class="o-q">${q.title}</h1><p>${q.q}</p>
    <label htmlFor="valore80">La tua risposta</label>
    <div><input id="valore80" inputMode="decimal" maxLength=${15} autoComplete="off" placeholder="0"
      value=${value} onInput=${e=>onValue(e.target.value)}/><b>${q.unita}</b>
      <button type="button" aria-label="Cancella cifra" onClick=${()=>onValue(value.slice(0,-1))}>${PathIco('M3 12 9 5H21V19H9ZM12 9 18 15M18 9 12 15',22,2.2)}</button></div>
    <small>${!valid&&value?'Scrivi un numero con al massimo due decimali.':'Arrotonda solo il risultato finale a due decimali.'}</small>
    <div class="keys80">${['1','2','3','4','5','6','7','8','9','0',','].map(k=>html`<button key=${k} type="button" onClick=${()=>onValue((value+k).slice(0,15))}>${k}</button>`)}</div>
  </form>`;
}
function Giro80({nav,title,items,id,solo=false,calcolo=false}){
  const [i,setI]=useState(0),[sel,setSel]=useState(null),[num,setNum]=useState(''),[hint,setHint]=useState(false);
  const [res,setRes]=useState([]),locked=useRef(false),q=items[i],last=i===items.length-1, okN=res.filter(x=>x.ok).length;
  function submit(v){
    if(locked.current||v==null)return;
    locked.current=true;
    const ok=q.numeric?Math.abs(v-q.ans)<.00001:v===q.ans;
    registra80(q,ok);
    if(id&&last)s2set(s=>({giri80:{...s.giri80,[id]:(q.seed+1)%18},giorni80:{...s.giorni80,[id]:dayKey()}}));
    setRes(prev=>[...prev,{sel:v,ok}]);
  }
  function next(){setSel(null);setHint(false);setNum('');setI(k=>k+1);locked.current=false}
  if(!q){
    const err=items.filter((it,k)=>!res[k].ok&&tail80(s2get().ans[it.key])?.[1]===0);
    const open=Array.from(new Map(err.map(t=>[t.key,t])).values());
    return html`<${Page79} nav=${nav} color=${MENTA} pose=${okN===items.length?'festa-grad':'allena2'} title="Giro finito" pill=${'+'+okN*5+' XP'}
      foot=${html`<${Btn} bg=${MENTA} onClick=${()=>nav.tab('allenati')}>Torna ad Allenati<//>`}>
      <h2>Risposte giuste · ${okN} su ${items.length}</h2>
      <div style="margin:15px 0"><${Bar} pct=${100*okN/items.length} bg=${MENTA} h=${16}/></div>
      <p class="copy79">${open.length?'Riparti dagli esercizi che hai sbagliato. La correzione resta disponibile anche se esci.':title==='Correggi'?'Hai recuperato gli errori di questo giro.':'Hai completato questo allenamento.'}</p>
      ${open.length>0&&html`<${Btn} bg=${PESCA} onClick=${()=>nav.replace('giro80',{title:'Correggi',items:prepara80(open)})}>${Ico(RotateCcw,19)} Correggi · ${nEs80(open.length)}<//>`}
      ${calcolo&&html`<${Item79} title="Riprova con numeri nuovi" icon=${Repeat} color=${GIALLO} click=${()=>nav.replace('giro80',{title,items:serie80(items[0].id,items[0].liv,items.length),calcolo:true})}/>`}
      ${items.map((it,k)=>html`<details class="fold80" key=${k}><summary>${res[k].ok?'✓':'×'} ${k+1}. ${it.title||nome80(it)}</summary>
        <${Rich} text=${it.q} cls="sm"/>
        ${it.table&&html`<${Figura80} q=${it}/>`}
        ${it.options&&html`<div class="sol80"><${Rich} text=${String(it.options[it.ans])} cls="sm"/></div>`}
        <${Rich} text=${it.exp||''} cls="sm"/>
      </details>`)}
    <//>`;
  }
  if(res[i])return html`<${Esito80} nav=${nav} q=${q} sel=${res[i].sel} ok=${res[i].ok} next=${next}
    cta=${last?'Guarda il risultato':q.fig==='mutui'&&items[i+1]?.fig==='limite'?'E se il budget cambia?':'Avanti'}/>`;
  const val=q.numeric?input80(num):sel, label=q.lesson?q.lesson.title:q.story?(q.scelta?'Il caso di oggi':q.topic):livelli80[q.liv];
  return html`<${Flow} key=${i} top=${html`<${TopBar} n=${items.length} i=${i} onClose=${nav.back}
    right=${html`<b>${i+1} di ${items.length}</b>`}/>`}
    foot=${!q.scelta&&html`<div class="pair79"><${IBtn} lg=${true} icon=${Ico(Calculator,23)} label="Calcolatrice" onClick=${nav.openCalc}/>
      <${Btn} cls="lg" disabled=${val==null} bg=${MENTA} onClick=${()=>submit(val)}>Controlla<//></div>`}>
    <div class="o-pad o-test play80">
      <div class="pair79 label80">${Ico(q.story?CalendarDays:q.numeric?Calculator:Book79,19)}${label}</div>
      ${q.scelta?html`<${Decisione80} q=${q} submit=${submit}/>`:q.numeric?html`<${Numero80} q=${q} value=${num} onValue=${setNum} submit=${submit}/>`:html`
        ${q.title&&html`<h1 class="o-big">${q.title}</h1>`}
        <div class="ask80"><${Rich} text=${q.q} lang=${q.lang} cls=${q.title?'sm':'q'}/></div>
        <${Figura80} q=${q}/>
        <${Options} q=${q} sel=${sel} onSel=${setSel} locked=${false}/>
      `}
      ${q.hint&&!q.scelta&&html`<button class="o-link pair79" aria-expanded=${hint} onClick=${()=>setHint(!hint)}>${Ico(Lightbulb,19)}${hint?'Nascondi indizio':'Un indizio'}</button>
        ${hint&&html`<p class="o-body">${q.hint}</p>`}`}
    </div>
  <//>`;
}
Object.assign(SCREENS,{
  percorso80:p=>html`<${Percorso80} ...${p}/>`,
  rivedi80:p=>html`<${Rivedi80} ...${p}/>`,
  conti80:p=>html`<${Conti80} ...${p}/>`,
  simula80:p=>html`<${Simula80} ...${p}/>`,
  prove80:p=>html`<${Prove80} ...${p}/>`,
  giro80:p=>html`<${Giro80} ...${p}/>`
});
/* /IT78 */
