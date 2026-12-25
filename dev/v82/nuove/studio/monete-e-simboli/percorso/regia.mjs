// La regia del filmato: per ogni scena lo stato di partenza, le riprese [secondi, tocco] e le didascalie [dal secondo, testo].
const PRONTI="for(const c of[1,2,3,4,5,6,7,8])if(c<=__prova.P.borsa.cap)__prova.F.borsa.add(c);for(let c=1;c<=__prova.P.borsa.cap;c++)__prova.F.borsa.add(c);";
export const SCENE={
 a:{dida:[[0,'La città è il tuo percorso'],[2.3,'Tocchi un simbolo bianco ed esce l’argomento'],[5.7,'Con le frecce passi a quello dopo']],
    gira:[[2.5],[3.2,'.posto[data-id=sangiorgio]'],[1.75,'#dopo'],[1.75,'#dopo']]},
 b:{prima:"__prova.scegli('dojima')",attesa:4200,dida:[[0,'Torni alla città quando vuoi'],[1.7,'Ogni argomento ha il suo posto vero'],[4.5,'«Comincia» porta alle lezioni di oggi']],
    gira:[[1.7,'#indietro'],[2.8,'.posto[data-id=fortknox]'],[1.9,'[data-entra]'],[1.3,'#mappa']]},
 c:{dida:[[0,'Finisci l’argomento…'],[2.5,'…e il suo simbolo prende colore'],[5.1,'Arriva anche la sua moneta']],
    gira:[[2.1,'.posto[data-id=borsa]'],[4.9,'[data-colora]'],[1.9,'[data-citta]']]},
 d:{prima:PRONTI+"__prova.torna()",attesa:1500,dida:[[0,'Hai un obiettivo?'],[1.6,'Le tue tappe si numerano'],[4.2,'E sai già quale capitolo ti serve']],
    gira:[[1.7,'#dove'],[2.6,'[data-scopo="0"]'],[2.7,'.posto[data-id=inghilterra]'],[1.2,'#indietro']]},
 e:{prima:PRONTI+"__prova.torna()",attesa:1500,notte:1,dida:[[0,'Tocchi la luna e scende la notte'],[1.9,'Qui ci sono i corsi avanzati',1],[4.0,'Li finisci e si accendono le finestre',1]],
    gira:[[1.9,'#luna'],[2.2,'.posto[data-id=borsa]'],[4.7,'[data-accendi]'],[1.7,'[data-citta]']]},
 f:{prima:"for(const a of __prova.A){for(let c=1;c<=a.cap;c++)__prova.F[a.id].add(c);if(a.poi.length)__prova.luci.add(a.id)}__prova.torna()",attesa:1500,notte:1,dida:[[0,'E alla fine è tutta a colori'],[1.9,'Di giorno e di notte',1]],
    gira:[[1.6],[3.2,'#luna']]}};
