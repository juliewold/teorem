// Læringsmålene for TDT4109. Emnet har ingen nummerert målliste, så Teorem har formulert målene ut fra pensumnotatbøkene,
// øvingsforelesningen og øvingene for 2026. `kilder` viser hvor målet kommer fra, og `temaer` hvor det undervises.
// Kodene (H-1, I-4 …) er navnene på pensumnotatbøkene. ØF er øvingsforelesning.
import { LAERINGSMAL_F1 } from "./forelesning-01/laeringsmal.ts";
import { LAERINGSMAL_F2 } from "./forelesning-02/laeringsmal.ts";
import { LAERINGSMAL_F3 } from "./forelesning-03/laeringsmal.ts";
import { LAERINGSMAL_F4 } from "./forelesning-04/laeringsmal.ts";
import { LAERINGSMAL_F5 } from "./forelesning-05/laeringsmal.ts";
import { LAERINGSMAL_F6 } from "./forelesning-06/laeringsmal.ts";
import { LAERINGSMAL_F7 } from "./forelesning-07/laeringsmal.ts";
import { LAERINGSMAL_F8 } from "./forelesning-08/laeringsmal.ts";
import { LAERINGSMAL_F9 } from "./forelesning-09/laeringsmal.ts";

export type Laeringsmal = {
  kode: string;
  tekst: string;
  temaer: number[];
  kilder: string[];
  kunnskap: "maa" | "slaa" | "grunn";
  merknad?: string;
};

export const LAERINGSMAL: Record<string, Laeringsmal[]> = {
  f1: LAERINGSMAL_F1,
  f2: LAERINGSMAL_F2,
  f3: LAERINGSMAL_F3,
  f4: LAERINGSMAL_F4,
  f5: LAERINGSMAL_F5,
  f6: LAERINGSMAL_F6,
  f7: LAERINGSMAL_F7,
  f8: LAERINGSMAL_F8,
  f9: LAERINGSMAL_F9,
  f10: [
    { kode: "10.1", tekst: "Åpne en fil med with og lese innholdet som tekst.", temaer: [1], kilder: ["D-6"], kunnskap: "maa" },
    { kode: "10.2", tekst: "Gå gjennom en fil linje for linje, og velge mellom read, readline og readlines.", temaer: [2], kilder: ["D-6", "Tidligere eksamener"], kunnskap: "maa" },
    { kode: "10.2", tekst: "Forklare hvor linjeskiftet kommer fra, og fjerne det.", temaer: [2], kilder: ["D-6"], kunnskap: "maa" },
    { kode: "10.3", tekst: "Gjøre linjene i en fil om til lister eller ordbøker med riktige typer.", temaer: [3], kilder: ["D-6", "Øving 6", "Tidligere eksamener"], kunnskap: "maa" },
    { kode: "10.4", tekst: "Skrive data til en fil, og velge mellom w og a.", temaer: [4], kilder: ["D-6", "Øving 6", "Tidligere eksamener"], kunnskap: "maa" },
    { kode: "10.5", tekst: "Si hvilke linjer som kjøres når en feil oppstår i en try-blokk.", temaer: [5], kilder: ["D-7", "D-8", "Tidligere eksamener"], kunnskap: "maa" },
    { kode: "10.5", tekst: "Velge mellom if og try.", temaer: [5], kilder: ["D-7"], kunnskap: "grunn" },
    { kode: "10.6", tekst: "Kjenne igjen de vanlige unntakene, og fange dem med riktig except.", temaer: [6], kilder: ["D-7", "D-8", "Tidligere eksamener"], kunnskap: "maa" },
    { kode: "10.7", tekst: "Plassere try riktig i forhold til en løkke, og spørre på nytt etter ugyldig inndata.", temaer: [7], kilder: ["D-7", "D-8", "Tidligere eksamener"], kunnskap: "maa" },
    { kode: "10.7", tekst: "Forklare hva else og finally gjør etter en try.", temaer: [7], kilder: ["D-8"], kunnskap: "grunn" },
    { kode: "10.8", tekst: "Skrive funksjoner som sier fra om feil med raise.", temaer: [8], kilder: ["Tidligere eksamener"], kunnskap: "maa" },
    { kode: "10.9", tekst: "Lese filer med manglende eller ugyldige data, og data som går over flere linjer.", temaer: [9], kilder: ["D-6", "D-7", "Tidligere eksamener"], kunnskap: "maa" },
    { kode: "10.10", tekst: "Hente data med requests.get, og forklare hva status_code, text og json() gir.", temaer: [10], kilder: ["ØF uke 42", "Øving 6"], kunnskap: "maa", merknad: "Automatisk rettede spørsmål kan komme." },
    { kode: "10.11", tekst: "Forklare delene av en adresse, og gi valg med params.", temaer: [11], kilder: ["ØF uke 42", "Øving 7"], kunnskap: "slaa" },
    { kode: "10.11", tekst: "Finne ut hvordan et svar fra et API er bygget opp, og hente ut det du trenger.", temaer: [11], kilder: ["C-5", "Øving 7"], kunnskap: "maa" },
    { kode: "10.12", tekst: "Skille mellom en dårlig statuskode og et unntak, og håndtere begge.", temaer: [12], kilder: ["ØF uke 42", "Øving 7"], kunnskap: "maa", merknad: "Navnene på unntakene kan slås opp." },
    { kode: "10.13", tekst: "Sette sammen henting, utvalg og lagring i egne funksjoner.", temaer: [13], kilder: ["Øving 7"], kunnskap: "grunn" },
    { kode: "10.14", tekst: "Lese, rette og skrive kode som bruker filer, unntak og svar fra nettet.", temaer: [14], kilder: ["Tidligere eksamener"], kunnskap: "maa" },
  ],
  f11: [
    { kode: "11.1", tekst: "Beskrive en algoritme med ord og oversette den til kode.", temaer: [1], kilder: ["Øving 8", "ØF uke 43"], kunnskap: "maa" },
    { kode: "11.1", tekst: "Lese pseudokode og flytskjemaer.", temaer: [1], kilder: ["Emneplanen"], kunnskap: "grunn" },
    { kode: "11.1", tekst: "Prøve alle muligheter med en dobbel løkke.", temaer: [1], kilder: ["Øving 8"], kunnskap: "maa" },
    { kode: "11.2", tekst: "Forklare lineært søk og binærsøk, og følge grensene i et binærsøk.", temaer: [2], kilder: ["Øving 8", "ØF uke 43"], kunnskap: "maa" },
    { kode: "11.3", tekst: "Bytte to plasser i en liste, og følge en enkel sortering steg for steg.", temaer: [3], kilder: ["Øving 6"], kunnskap: "maa" },
    { kode: "11.4", tekst: "Forklare hva som kjøres før og etter et rekursivt kall.", temaer: [4], kilder: ["ØF uke 43", "Tidligere eksamener"], kunnskap: "maa" },
    { kode: "11.5", tekst: "Finne svaret fra en rekursiv funksjon ved å skrive opp kallene.", temaer: [5], kilder: ["Øving 8", "ØF uke 43", "Tidligere eksamener"], kunnskap: "maa" },
    { kode: "11.6", tekst: "Skrive en rekursiv funksjon for tall, lister og tekst.", temaer: [6], kilder: ["Øving 8", "Tidligere eksamener"], kunnskap: "maa" },
    { kode: "11.7", tekst: "Finne feilen i en rekursiv funksjon som ikke stopper eller gir galt svar.", temaer: [7], kilder: ["Øving 8", "Tidligere eksamener"], kunnskap: "maa" },
    { kode: "11.8", tekst: "Tegne kallene når en funksjon kaller seg selv flere ganger, og gå gjennom nøstede lister.", temaer: [8], kilder: ["Øving 8", "ØF uke 43"], kunnskap: "maa" },
    { kode: "11.9", tekst: "Velge mellom løkke og rekursjon, og skrive det samme på begge måter.", temaer: [9], kilder: ["Øving 8"], kunnskap: "grunn" },
    { kode: "11.10", tekst: "Skille mellom en funksjon og svaret den gir.", temaer: [10], kilder: ["B-4"], kunnskap: "maa" },
    { kode: "11.11", tekst: "Skrive og kalle funksjoner som tar inn en annen funksjon.", temaer: [11], kilder: ["B-4", "B-5", "Tidligere eksamener"], kunnskap: "maa" },
    { kode: "11.12", tekst: "Undersøke en matematisk funksjon i en liste med x-verdier.", temaer: [12], kilder: ["B-5", "Tidligere eksamener"], kunnskap: "maa" },
    { kode: "11.13", tekst: "Lese lambda, og sortere etter noe annet enn elementet selv.", temaer: [13], kilder: ["B-4", "Tidligere eksamener"], kunnskap: "slaa" },
    { kode: "11.14", tekst: "Lese, rette og skrive kode med rekursjon og funksjoner som parameter.", temaer: [14], kilder: ["Tidligere eksamener"], kunnskap: "maa" },
  ],
  f12: [
    { kode: "12.1", tekst: "Finne inndata, returverdi, regel og spesielle tilfeller i en oppgavetekst.", temaer: [1], kilder: ["Tidligere eksamener"], kunnskap: "maa" },
    { kode: "12.2", tekst: "Løse et lite eksempel for hånd og oversette stegene til kode.", temaer: [2], kilder: ["Tidligere eksamener"], kunnskap: "maa" },
    { kode: "12.3", tekst: "Bygge en funksjon i små steg, fra skjelett til ferdig løsning.", temaer: [3], kilder: ["Øving 6", "Tidligere eksamener"], kunnskap: "maa" },
    { kode: "12.4", tekst: "Kjenne igjen de seks vanligste mønstrene og sette dem sammen.", temaer: [4], kilder: ["Tidligere eksamener"], kunnskap: "maa" },
    { kode: "12.5", tekst: "Dele et problem i funksjoner og beskrive hva som går inn og ut.", temaer: [5], kilder: ["Øving 5", "Øving 6"], kunnskap: "maa" },
    { kode: "12.6", tekst: "Finne grensetilfellene i en oppgave og håndtere dem.", temaer: [7], kilder: ["Øving 7", "Tidligere eksamener"], kunnskap: "maa" },
    { kode: "12.7", tekst: "Kontrollere og rette kode ved å lese den.", temaer: [8], kilder: ["Tidligere eksamener"], kunnskap: "maa" },
    { kode: "12.8", tekst: "Finne frem i et datasett med flere nivåer.", temaer: [9], kilder: ["Tidligere eksamener"], kunnskap: "maa" },
    { kode: "12.9", tekst: "Skrive funksjoner som slår opp, regner og teller, og bruke dem i nye funksjoner.", temaer: [10], kilder: ["Tidligere eksamener"], kunnskap: "maa" },
    { kode: "12.10", tekst: "Endre et datasett slik at det fortsatt stemmer, og si fra med raise når det ikke går.", temaer: [11], kilder: ["Tidligere eksamener"], kunnskap: "maa" },
    { kode: "12.11", tekst: "Samle verdier per nøkkel og finne den beste, også når flere er like.", temaer: [12], kilder: ["Tidligere eksamener"], kunnskap: "maa" },
    { kode: "12.12", tekst: "Lese et datasett fra fil og sette funksjonene sammen til et program.", temaer: [13], kilder: ["Øving 7", "Tidligere eksamener"], kunnskap: "maa" },
    { kode: "12.13", tekst: "Bruke tiden på eksamen godt og få poeng også når du står fast.", temaer: [14], kilder: ["Tidligere eksamener"], kunnskap: "maa" },
    { kode: "12.14", tekst: "Løse et helt oppgavesett om ett datasett.", temaer: [15], kilder: ["Tidligere eksamener"], kunnskap: "maa" },
    { kode: "12.15", tekst: "Forklare hva Git gjør, og kjenne igjen de vanligste kommandoene.", temaer: [17], kilder: ["Emneplanen", "Git-øving 1", "Git-øving 2", "Tidligere eksamener"], kunnskap: "grunn", merknad: "Git har vært spurt om på eksamen i 2023 og 2024." },
    { kode: "12.16", tekst: "Forklare hva en klasse og et objekt er, og kjenne igjen et metodekall.", temaer: [18], kilder: ["Emneplanen"], kunnskap: "grunn", merknad: "Du skal kjenne til ideen. Å skrive egne klasser er ikke pensum." },
    { kode: "12.17", tekst: "Bruke KI til å lære, og kontrollere koden du får.", temaer: [19], kilder: ["Emneplanen"], kunnskap: "grunn" },
  ],
};

export function laeringsmalForTema(lecKey: string, temaId: number): Laeringsmal[] {
  return (LAERINGSMAL[lecKey] ?? []).filter(mal => mal.temaer.includes(temaId));
}
