// Læringsmålene for forelesning 9. Samme innhold som før, flyttet fra lectures/laeringsmal.ts.
// Kodene og kildene er forklart i lectures/laeringsmal.ts.
import type { Laeringsmal } from "../shared/laeringsmal";

export const LAERINGSMAL_F9: Laeringsmal[] = [
  { kode: "9.1", tekst: "Forklare hva nøkkel og verdi er, og slå opp i en ordbok.", temaer: [1], kilder: ["C-2", "Tidligere eksamener"], kunnskap: "maa" },
  { kode: "9.2", tekst: "Sette inn, endre og fjerne par, og vite hva som kan være en nøkkel.", temaer: [2], kilder: ["C-2", "Øving 6", "Tidligere eksamener"], kunnskap: "maa" },
  { kode: "9.3", tekst: "Slå opp uten feil når nøkkelen kan mangle, med get eller in.", temaer: [3], kilder: ["C-2", "Tidligere eksamener"], kunnskap: "maa" },
  { kode: "9.3", tekst: "Telle og summere med en ordbok.", temaer: [3], kilder: ["C-2", "Øving 6", "ØF uke 41"], kunnskap: "maa" },
  { kode: "9.4", tekst: "Gå gjennom nøkler, verdier og par, og finne nøkkelen med størst verdi.", temaer: [4], kilder: ["C-2", "Øving 6", "Tidligere eksamener"], kunnskap: "maa" },
  { kode: "9.5", tekst: "Slå opp og endre i nøstede ordbøker og i lister med ordbøker.", temaer: [5], kilder: ["C-4", "C-5", "ØF uke 41", "Øving 6", "Tidligere eksamener"], kunnskap: "maa" },
  { kode: "9.6", tekst: "Gruppere data, og bygge en ordbok fra en tabell eller en tekst.", temaer: [6], kilder: ["C-4", "Øving 6", "Tidligere eksamener"], kunnskap: "maa" },
  { kode: "9.6", tekst: "Lese en ordbok-comprehension som {nøkkel: verdi for ... in ...}, og si hva den gir.", temaer: [6], kilder: ["Tidligere eksamener"], kunnskap: "grunn" },
  { kode: "9.7", tekst: "Bruke mengder til å finne unike verdier, og legge til og fjerne.", temaer: [7], kilder: ["C-1", "Øving 6", "Tidligere eksamener"], kunnskap: "maa" },
  { kode: "9.8", tekst: "Finne union, snitt og differanse av mengder.", temaer: [8], kilder: ["C-1", "C-5", "C-6", "Øving 6", "Tidligere eksamener"], kunnskap: "maa" },
  { kode: "9.9", tekst: "Forklare at JSON er tekst, og gå mellom tekst og data med json.dumps og json.loads.", temaer: [9], kilder: ["ØF uke 41", "Tidligere eksamener"], kunnskap: "slaa", merknad: "JSON er ikke med i H25 eller K26. Navnene kan slås opp." },
  { kode: "9.9", tekst: "Si hva som endrer seg når Python-data blir JSON og tilbake.", temaer: [9], kilder: ["ØF uke 41", "Tidligere eksamener"], kunnskap: "grunn" },
  { kode: "9.10", tekst: "Lese, endre og skrive data i en JSON-fil.", temaer: [10], kilder: ["ØF uke 42", "Tidligere eksamener"], kunnskap: "slaa" },
  { kode: "9.10", tekst: "Finne ut hvordan ukjente JSON-data er bygget opp, og hente ut det du trenger.", temaer: [10], kilder: ["ØF uke 41", "ØF uke 42"], kunnskap: "maa" },
  { kode: "9.11", tekst: "Velge mellom liste, tuppel, mengde, ordbok og array, og begrunne valget.", temaer: [11], kilder: ["C-1", "C-4", "Tidligere eksamener"], kunnskap: "maa" },
  { kode: "9.12", tekst: "Lese, rette og skrive kode som bruker ordbøker, mengder og JSON.", temaer: [12], kilder: ["Tidligere eksamener"], kunnskap: "maa" },
];
