// Che cosa c'è in ogni isola: i posti veri, il fatto da raccontare con la sua fonte, il disegno della moneta.
// Per aggiungere un'isola servono una voce qui, un modello in ../../isola/modelli e la sua riga in cuoci.mjs. Il resto non cambia.
export const ISOLE={
  sardi:{nome:'La zecca di Sardi',anno:'550 a.C.',dove:'Lidia, oggi in Turchia',materia:0,
    centro:['Il maglio della zecca','Qui Creso faceva battere le prime monete d’oro e d’argento. Sopra c’erano un leone e un toro.'],
    facce:{Ba1:{nome:'Davanti, la zecca',metallo:0,giro:'I MIEI SOLDI',speciale:'La moneta della zecca',alba:'È l’alba su Sardi',cosa:'Hai acceso tutta la parte davanti dell’isola.'},
           Ba2:{nome:'Dietro, il mercato',metallo:1,giro:'PRIMA DI INVESTIRE',speciale:'La moneta del mercato',alba:'È giorno su Sardi',cosa:'L’isola è tutta accesa, davanti e dietro.'}},
    posti:[
      {k:'Ba1',c:1,moneta:'cronometro',nome:'Il Pattolo',fatto:'Il fiume di Sardi portava polvere d’oro dalla montagna e passava in mezzo al mercato.',fonte:'Erodoto, Storie V, 101'},
      {k:'Ba1',c:2,moneta:'salvadanaio',nome:'La raffineria',fatto:'L’oro di qui si trovava mescolato all’argento. In questi forni entrava un metallo solo e ne uscivano due, separati.',fonte:'Scavi di Sardi, VI secolo a.C.'},
      {k:'Ba1',c:3,moneta:'cedolino',nome:'La paga dei soldati',fatto:'Perché inventare le monete? Secondo alcuni storici servivano a pagare i soldati. È un’ipotesi: nessuno lo sa di sicuro.',fonte:'R. M. Cook, 1958'},
      {k:'Ba1',c:4,moneta:'bancomat',nome:'Il tempio',fatto:'Nei templi si lasciavano i soldi in custodia. Senofonte, prima di una guerra, affidò una somma al tempio di Artemide a Efeso: se tornava vivo, la riaveva.',fonte:'Senofonte, Anabasi V, 3'},
      {k:'Ba1',c:5,moneta:'bilancia',nome:'Il muro del debito',fatto:'Mnesimaco prese in prestito 1.325 monete d’oro dal tempio di Artemide. Il contratto è inciso sul muro, e si legge ancora.',fonte:'Tempio di Artemide a Sardi, circa 300 a.C.'},
      {k:'Ba1',c:6,moneta:'casetta',nome:'Le case di canne',fatto:'A Sardi quasi tutte le case erano di canne. Un soldato ne incendiò una, e il fuoco si prese tutta la città.',fonte:'Erodoto, Storie V, 101'},
      {k:'Ba1',c:7,moneta:'ombrello',nome:'Le mura e il leone',fatto:'Per rendere sicure le mura, un re ci portò intorno un leone. Saltò un punto solo, perché era troppo ripido. I Persiani salirono da lì.',fonte:'Erodoto, Storie I, 84'},
      {k:'Ba2',c:1,moneta:'torta',nome:'Il mercato',fatto:'I Lidi furono i primi a battere monete d’oro e d’argento, e i primi a vendere al dettaglio.',fonte:'Erodoto, Storie I, 94'},
      {k:'Ba2',c:2,moneta:'dadi',nome:'Il tavolo dei dadi',fatto:'I Lidi dicevano di aver inventato i dadi durante una carestia. Un giorno giocavano, per non pensare alla fame. Il giorno dopo mangiavano.',fonte:'Erodoto, Storie I, 94'},
      {k:'Ba2',c:3,moneta:'pianta',nome:'La collina di Aliatte',fatto:'La tomba del padre di Creso è una collina costruita a mano, alta più di 60 metri. In cima, cinque pietre dicevano quanto aveva lavorato ogni gruppo.',fonte:'Erodoto, Storie I, 93'},
      {k:'Ba2',c:4,moneta:'specchio',nome:'L’oracolo',fatto:'Creso chiese se attaccare i Persiani. La risposta: distruggerai un grande impero. Attaccò, sicuro di vincere. L’impero era il suo.',fonte:'Erodoto, Storie I, 53 e 91'},
      {k:'Ba2',c:5,moneta:'albero',nome:'Il platano di Serse',fatto:'Sulla strada per Sardi il re Serse trovò un platano bellissimo. Lo ornò d’oro e gli lasciò un custode.',fonte:'Erodoto, Storie VII, 31'},
      {k:'Ba2',c:6,moneta:'negozio',nome:'La bottega dei vasetti',fatto:'I vasetti di Sardi, forse da profumo, avevano una forma tutta loro. Si trovano in tutto il Mediterraneo, anche imitati.',fonte:'Metropolitan Museum of Art'},
      {k:'Ba2',c:7,moneta:'mondo',nome:'La Strada Reale',fatto:'Da qui partiva la strada per Susa, in Persia: 111 stazioni e tre mesi di cammino.',fonte:'Erodoto, Storie V, 52 e 53'},
      {k:'Ba2',c:8,moneta:'giornale',nome:'La posta a cavallo',fatto:'I messaggeri del re si davano il cambio lungo la strada. Non li fermavano né la neve né la notte.',fonte:'Erodoto, Storie VIII, 98'}]}};
// un corso ha già la sua isola?
export const isolaDi=k=>Object.keys(ISOLE).find(n=>ISOLE[n].posti.some(p=>p.k===k));
