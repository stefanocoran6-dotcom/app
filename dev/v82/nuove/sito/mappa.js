// La mappa della città: ogni corso è un quartiere, ogni capitolo un edificio con il suo mestiere.
// Una riga per capitolo: nome | forma | insegna | costume di Rally | fondale [| tinta]
// Le prime sette di Ba1 e la seconda di De2 sono disegnate a mano in mondi.js, qui c'è solo un trattino.
export const QUARTIERI={Ba1:'Il centro',So1:'Il rione delle botteghe',Ba2:'Il porto vecchio',Nu1:'Il colle dei numeri',Az1:'La piazza della Borsa',Ob1:'La via dei prestiti',Fo1:'I mercati generali',Pi1:'La strada del primo passo',De1:'Il molo dei patti',Al1:'L’altra riva',Bi1:'La strada di Velonda',Fi1:'La sala di comando',Po1:'I giardini',Ec1:'La città che gira',Ca1:'L’aeroporto',As1:'Il borgo degli ombrelli',IT1:'La piazza del municipio',Et1:'Il palazzo di vetro',Nu2:'La fabbrica dei modelli',Az2:'La via degli orafi',Ob2:'L’orologeria dei tassi',Fo2:'La sala motori',De2:'La città di notte',Al2:'La riva alta',Bi2:'Gli archivi',Fi2:'I cantieri',Mi1:'La valle dei cronometri',Ec2:'Il colle dei venti',Ca2:'Le rotte',As2:'Il palazzo delle promesse',Az3:'La scuderia',Ob3:'Il canale',De3:'I teatri',Po2:'Il parco grande',Mi2:'La cinta delle torri',Sa1:'Il viale dei palazzi',As3:'La fortezza'};
const T=s=>s.trim().split('\n').map(r=>r.trim());
export const MAPPA={
Ba1:['-','-','-','-','-','-','-'],
So1:T(`Lo studio sopra il porto|palazzo|cassetto|pittore|mare
La cisterna sul tetto|torrione|torreAcqua|guardiano|colline
La via delle vetrine|mercato|offerte|cassiere|stelle
La stazione delle prime volte|stazione|cappelloLaurea|laureato|binari`),
Ba2:T(`Il mercato coperto|mercato|barattoli|cuoco|mare
La ruota panoramica|ruota|dadi|arbitro|nuvole
Il rifugio|rifugio|scarpe|sciatore|monti
La casa degli specchi|tendone|specchio|mago|sipario
La grande serra|serra|pianta|giardiniere|colline
L’officina|officina|ruota|meccanico|citta
La diga|diga|rubinetto|capocantiere|campi
L’edicola|edicola|giornale|giornalista|pioggia`),
Nu1:T(`La stazione di domani|stazione|clessidra|ferroviere|binari
Il treno delle rate|treno|calendario|capocantiere|campi
La pesa pubblica|granaio|bilancia|bottegaio|colline
Lo stadio delle medie|stadio|gara|arbitro|citta
La giostra a due posti|giostra|palloncino|ballerino|nuvole
Il tendone dei dadi|tendone|dadi|mago|sipario
La fonderia delle campane|fabbrica|campana|meccanico|macchine
La cucina grande|palazzo|tazza|cuoco|finestra
Il tiro a segno|edicola|bersaglio|esploratore|deserto
La funivia|funivia|grafico|scienziato|monti`),
Az1:T(`La pasticceria|palazzo|torta|cuoco|citta
L’officina delle bici|officina|bici|meccanico|colline
Il campo da gioco|stadio|gara|arbitro|campi
Il castello|castello|scudo|re|monti
La pesa dell’oro|tempio|bilancia|detective|grafico
La sala delle grida|cupola|megafono|cassiere|sipario
La sala dei soci|teatro|contratto|impiegato|finestra
La torre dei cronometristi|torrione|cronometro|pilota|nuvole
Le montagne russe|giostra|molla|pompiere|stelle
L’osservatorio|osservatorio|binocolo|astronauta|spazio`),
Ob1:T(`L’ufficio postale|palazzo|raccomandata|impiegato|citta
La stazione di posta|stazione|calendario|ferroviere|binari
Il mulino|mulino|spiga|cuoco|campi
L’altalena|giostra|bilancia|ballerino|nuvole
Il ponte levatoio|castello|scudo|guardiano|pioggia
La ferrovia di montagna|funivia|trenino|sciatore|monti
L’orto botanico|serra|pianta|giardiniere|foresta
Lo scalo delle emissioni|porto|sacco|marinaio|mare
La fabbrica dei pacchi|fabbrica|puzzle|meccanico|scaffali
Lo studio sull’albero|casaalbero|contratto|detective|finestra`),
Fo1:T(`Il mercato all’ingrosso|mercato|carrello|bottegaio|citta
Il pilota automatico|hangar|pc|pilota|nuvole
Il granaio|granaio|uova|cuoco|campi
La casa del rubinetto|diga|rubinetto|meccanico|pioggia
La sala delle etichette|biblioteca|targhetta|detective|scaffali
L’orchestra|teatro|campana|musicista|sipario
Il pronto intervento|officina|martello|pompiere|macchine
Il balcone di Nora|casaalbero|salvadanaio|pittore|colline`),
Pi1:T(`Il treno lungo|treno|biglietto|ferroviere|campi
La portineria|palazzo|tessera|guardiano|citta
I quattro libri uguali|biblioteca|lente|detective|scaffali
La cabina di comando|nave|volante|marinaio|mare
Il banco dei pacchi|edicola|raccomandata|impiegato|finestra
Il frutteto|serra|albero|giardiniere|colline
Il belvedere|osservatorio|binocolo|esploratore|monti`),
De1:T(`Il mugnaio e il fornaio|mulino|spiga|cuoco|campi
La stanza dei pegni|castello|cassaforte|guardiano|scaffali
L’ombrellaio|edicola|ombrello|giardiniere|pioggia
Lo scambio dei binari|stazione|trenino|ferroviere|binari
La nave che parte domani|nave|clessidra|marinaio|mare
La casa del bivio|rifugio|bivio|esploratore|foresta
La caserma|torrione|scudo|pompiere|citta
Il ballo in maschera|teatro|maschera|ballerino|sipario
La fabbrica di Velonda|fabbrica|bici|meccanico|macchine`),
Al1:T(`Il palazzo in costruzione|palazzo|muro|capocantiere|citta
La miniera|miniera|lingotto|minatore|monti
La centrale|diga|lampadina|meccanico|colline
Il circolo privato|cupola|chiavi|mago|finestra
Il laboratorio segreto|laboratorio|maschera|scienziato|macchine
La base lunare|planetario|pc|astronauta|spazio
Il casello|edicola|biglietto|cassiere|deserto
Il fondo del mare|sottomarino|termometro|marinaio|fondale
Il banco delle spezie|mercato|barattoli|cuoco|scaffali`),
Bi1:T(`Il banco delle vendite|mercato|cassetto|bottegaio|citta
L’acquedotto|diga|rubinetto|giardiniere|colline
La grande bilancia|tempio|bilancia|impiegato|finestra
La pista di atletica|stadio|gara|arbitro|campi
Il magazzino|granaio|sacco|capocantiere|scaffali
La sala macchine|fabbrica|ruota|meccanico|macchine
L’ufficio dei timbri|palazzo|contratto|cassiere|pioggia
La soffitta|casaalbero|valigia|esploratore|foresta
La stanza degli indizi|biblioteca|lente|detective|mappa
Il palazzo di Velonda|cupola|libro|laureato|lavagna`),
Fi1:T(`Lo stabilimento nuovo|fabbrica|martello|capocantiere|colline
La cassa comune|tempio|salvadanaio|cassiere|finestra
Il distributore|officina|barile|meccanico|deserto
Il ristorante|palazzo|caffettiera|cuoco|citta
La sala della torta|giostra|torta|pittore|nuvole
Il ponte di comando|nave|corona|marinaio|mare
La pista di prova|stadio|bici|pilota|campi`),
Po1:T(`Il giardino a due|giostra|bilancia|ballerino|colline
L’erboristeria|laboratorio|pianta|scienziato|lavagna
La seggiovia del rischio|funivia|grafico|sciatore|monti
Il trampolino|torrione|termometro|velista|mare
L’orto diviso|serra|puzzle|giardiniere|campi
La casa del potatore|rifugio|forbici|apicoltore|foresta
La mongolfiera di Nora|mongolfiera|mappaCarta|esploratore|nuvole`),
Ec1:T(`Il quadro dei comandi|antenna|termometro|scienziato|citta
La scuola di vela|nave|barca|velista|mare
Il forno|mercato|pizza|cuoco|campi
La sala dei rubinetti|diga|rubinetto|meccanico|macchine
Il municipio|cupola|bandiera|re|colline
L’asta del pesce|porto|megafono|marinaio|pioggia
La via dei gelatai|edicola|gelato|ballerino|finestra
La dogana|stazione|mondo|ferroviere|mappa
La redazione|palazzo|giornale|giornalista|lavagna`),
Ca1:T(`Lo sportello dei cambi|edicola|cento|cassiere|citta
La pista di notte|hangar|mondo|pilota|stelle
La torre di controllo|torrione|binocolo|guardiano|nuvole
Il negozio di souvenir|mercato|valigia|esploratore|mare
Il volo in pallone|mongolfiera|mappaCarta|velista|monti`),
As1:T(`La bottega degli ombrelli|edicola|ombrello|bottegaio|pioggia
Lo studio del notaio|palazzo|contratto|impiegato|finestra
Il laboratorio dei dadi|laboratorio|dadi|scienziato|lavagna
L’anagrafe|biblioteca|targhetta|detective|scaffali
L’autorimessa|officina|auto|meccanico|citta
La baita|rifugio|scudo|guardiano|neve
L’ambulatorio|cupola|medico|pompiere|colline
La torre della sirena|torrione|campana|giornalista|stelle
La casa di Nora|casaalbero|polizza|pittore|foresta`),
IT1:T(`L’ufficio delle imposte|tempio|forbici|impiegato|citta
La bottega tipica|mercato|pizza|cuoco|colline
La dispensa|granaio|barattoloTfr|apicoltore|campi
Lo studio del geometra|palazzo|casetta|capocantiere|grafico
Il corpo di guardia|castello|scudo|guardiano|stelle
L’albero di famiglia|casaalbero|albero|giardiniere|foresta`),
Et1:T(`Il tribunale|tempio|bilancia|laureato|finestra
La stanza chiusa|castello|chiavi|guardiano|sipario
La sala d’attesa|stazione|biglietto|ferroviere|binari
Il chiosco dei regali|edicola|sacco|detective|citta
Il laboratorio delle prove|laboratorio|microscopio|scienziato|lavagna
Il campanile|torrione|campana|impiegato|colline
La vetrina|mercato|grafico|pittore|scaffali
Il sottomarino|sottomarino|termometro|marinaio|fondale`),
Nu2:T(`La sala dei pesi|granaio|bilancia|scienziato|macchine
Il tendone delle illusioni|tendone|specchio|mago|sipario
La sbarra|edicola|bivio|arbitro|pioggia
L’osservatorio delle maree|osservatorio|bussola|velista|mare
La scuola dei robot|fabbrica|pc|meccanico|lavagna
La miniera dei dati|miniera|lingotto|minatore|monti
Il simulatore di volo|hangar|razzo|pilota|nuvole`),
Az2:T(`Il negozio di antichità|palazzo|lente|detective|scaffali
Il giardino d’inverno|serra|pianta|giardiniere|colline
La sorgente|diga|goccia|esploratore|monti
La stazione meteo|antenna|termometro|scienziato|pioggia
La grande scalinata|piramide|scala|re|deserto
La fonderia|fabbrica|lingotto|meccanico|macchine
Il capolinea|treno|trenino|ferroviere|binari
La passerella|teatro|specchio|ballerino|sipario
L’apiario|granaio|goccia|apicoltore|campi
Il deposito|mercato|cassaforte|guardiano|citta
La porta senza targa|castello|chiavi|mago|stelle
La casa d’aste|cupola|martello|giornalista|finestra`),
Ob2:T(`La piramide dei tassi|piramide|scala|scienziato|lavagna
Il grande albero|casaalbero|albero|giardiniere|foresta
L’uscita di sicurezza|palazzo|chiavi|pompiere|citta
Il cantiere del tetto|rifugio|casetta|capocantiere|neve
L’ottovolante|giostra|grafico|pilota|nuvole
Il ponte sospeso|funivia|assi|esploratore|monti
L’armeria|castello|scudo|guardiano|stelle
La stanza del richiamo|cupola|contratto|laureato|finestra`),
Fo2:T(`La zecca|tempio|cento|cassiere|macchine
Lo studio del ritrattista|teatro|specchio|pittore|finestra
Il pedaggio|edicola|biglietto|arbitro|deserto
La rimessa degli attrezzi|officina|martello|meccanico|scaffali
Il porto dei mestieri|porto|bussola|marinaio|mare`),
De2:T(`Il bosco dei bivi|casaalbero|bivio|esploratore|foresta
-
La pista di collaudo|hangar|ruota|pilota|macchine
Il barometro|antenna|termometro|scienziato|pioggia
Il molo dei futuri|porto|clessidra|marinaio|mare
Il magazzino di domani|granaio|sacco|bottegaio|campi
La sala degli scambi|stazione|trenino|ferroviere|binari
La sala operativa|grattacielo|pc|giornalista|stelle`),
Al2:T(`Il palazzo all’asta|palazzo|martello|impiegato|citta
La torre degli uffici|grattacielo|muro|capocantiere|nuvole
La rampa di lancio|hangar|razzo|astronauta|spazio
Il pozzo di petrolio|miniera|barile|minatore|deserto
La tana dei fondi|laboratorio|cappello|mago|sipario
Il battello delle trattative|nave|contratto|marinaio|mare`),
Bi2:T(`La casa delle scatole|pagoda|puzzle|pittore|colline
La mensa|palazzo|cedolino|cuoco|citta
Lo scalo merci|porto|mondo|marinaio|mare
Il palazzo doppio|cupola|cassaforte|cassiere|finestra
Il teatro dei trucchi|tendone|cappello|mago|sipario
La bottega del restauro|teatro|martello|imbianchino|scaffali
Le due vetrine|mercato|specchio|detective|pioggia`),
Fi2:T(`La stazione di pompaggio|diga|barile|meccanico|colline
Il castello assediato|castello|corona|re|monti
La falegnameria|officina|forbici|capocantiere|scaffali
Il campo base|rifugio|mappaCarta|sciatore|neve
La sala del consiglio|tempio|bilancia|laureato|finestra
La pista del sorpasso|stadio|bici|arbitro|campi`),
Mi1:T(`La linea del traguardo|stadio|cronometro|arbitro|campi
Il percorso a ostacoli|castello|scudo|pompiere|colline
La cabina di regia|teatro|puzzle|detective|sipario
L’officina dei fattori|officina|ruota|meccanico|macchine
La cucina dello chef|palazzo|pizza|cuoco|finestra
Il tendone del prestigiatore|tendone|dadi|mago|stelle
La ruota dei due corridori|ruota|gara|velista|nuvole`),
Ec2:T(`Il vivaio|serra|pianta|giardiniere|campi
Il chiosco delle regole|edicola|forbici|arbitro|citta
La torre dei venti|antenna|bussola|scienziato|pioggia
Il mulino delle stagioni|mulino|mesi|apicoltore|colline
Il grande telescopio|osservatorio|binocolo|astronauta|spazio
La sala delle mappe|biblioteca|mappaCarta|esploratore|mappa`),
Ca2:T(`Il volo di domani|hangar|calendario|pilota|nuvole
I due banchi|mercato|bilancia|bottegaio|colline
La rotta dei mercanti|nave|sacco|marinaio|stelle
L’isola alla deriva|isola|bussola|velista|mare
La diga in piena|diga|goccia|pompiere|pioggia
La banchina per New York|porto|mondo|capocantiere|citta`),
As2:T(`La cisterna|diga|goccia|meccanico|colline
La cucina dei conti|palazzo|bilancia|cuoco|citta
La ghiacciaia|rifugio|barattoli|sciatore|neve
La capsula del tempo|planetario|clessidra|astronauta|spazio
Il gabinetto delle carte|cupola|mappaCarta|laureato|mappa
La flotta|nave|ombrello|marinaio|mare
L’archivio|biblioteca|libro|detective|scaffali
Il banco dell’orafo|tempio|lingotto|cassiere|finestra
Le due torri|castello|gara|arbitro|campi`),
Az3:T(`La sala dei motori|officina|razzo|meccanico|macchine
La bottega delle copie|teatro|specchio|pittore|finestra
Il campo di tiro|stadio|bersaglio|arbitro|campi
Lo spogliatoio|granaio|puzzle|capocantiere|lavagna
Le tre bandiere|castello|bandiera|re|colline`),
Ob3:T(`Il porto calmo|porto|salvagente|marinaio|mare
La biglietteria|stazione|biglietto|ferroviere|binari
La copisteria|palazzo|puzzle|pittore|citta
La scuola di surf|isola|molla|velista|nuvole
La stanza dei sospetti|castello|lente|detective|stelle
Il battello di linea|nave|bussola|guardiano|mare`),
De3:T(`La sartoria|palazzo|forbici|pittore|finestra
L’isola del vento|isola|palloncino|velista|mare
Il termostato|fabbrica|termometro|meccanico|macchine
La discesa|funivia|scarpe|sciatore|neve
Il controllo passaporti|stazione|mondo|ferroviere|mappa
La torre dei temporali|antenna|molla|scienziato|pioggia
I tre camerini|teatro|maschera|ballerino|sipario`),
Po2:T(`Il cancello|castello|bussola|esploratore|colline
Il labirinto|serra|pc|scienziato|lavagna
I canali|diga|goccia|capocantiere|campi
Il recinto|granaio|forbici|giardiniere|foresta
La credenza|mercato|barattoli|cuoco|scaffali
Le due case|casaalbero|casetta|imbianchino|nuvole`),
Mi2:T(`La torre di guardia|torrione|binocolo|guardiano|monti
Il sismografo|antenna|grafico|scienziato|deserto
Il rifugio sotto la neve|rifugio|domino|sciatore|neve
La centralina|diga|rubinetto|meccanico|macchine
Il mercato del pesce|mercato|forbici|marinaio|mare
L’ufficio rischi|grattacielo|mesi|impiegato|citta`),
Sa1:T(`Il salotto|palazzo|tazza|laureato|finestra
La riserva d’acqua|diga|goccia|giardiniere|colline
La bottega del maestro|officina|martello|meccanico|scaffali
Il passaggio a livello|edicola|forbici|ferroviere|pioggia
Il paniere unico|granaio|uova|apicoltore|campi
La quercia del nonno|casaalbero|albero|pittore|foresta
Il labirinto degli specchi|tendone|specchio|mago|sipario
Il transatlantico|nave|barattoloTfr|marinaio|mare
La fondazione|tempio|corona|re|monti
I grattacieli gemelli|grattacielo|cassaforte|cassiere|citta
La villa e il collegio|cupola|contratto|detective|mappa`),
As3:T(`Le mura|castello|scudo|re|stelle
La sala delle bilance|tempio|bilancia|laureato|finestra
La stanza dei pericoli|biblioteca|lente|esploratore|mappa
La sartoria dei modelli|officina|puzzle|meccanico|lavagna
Le scorte|granaio|sacco|bottegaio|scaffali
Il tendone dell’equilibrista|tendone|palloncino|ballerino|sipario
La vedetta|torrione|binocolo|guardiano|monti
Il pozzo|mulino|secchio|giardiniere|deserto
La plancia|nave|mesi|marinaio|mare`)
};
