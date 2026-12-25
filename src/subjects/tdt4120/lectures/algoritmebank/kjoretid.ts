import type { Runtime } from "../../bibliotek/algoritmer/fakta";

// Kjøretider for algoritmene som ikke er flyttet til fagbiblioteket ennå (se fakta.ts). Kildene er CLRS 4. utgave, forelesningslysarkene 2026 og pensumheftet 2026.
// Der kildene ikke oppgir en grense, er den utledet fra pseudokoden som vises for oppføringen.
//
// Terminologi og notasjon som i undervisningen:
//   Beste / Gjennomsnittlig / Verste  – tre tilfeller for deterministiske algoritmer (forelesning 1, 3, 4, 5).
//   Gjennomsnittlig                   – snitt over tilfeldig input (forelesning 1).
//   Forventet                         – snitt over algoritmens egne tilfeldige valg, eller hashing med uniform hashing.
//   Amortisert                        – snitt over en følge av operasjoner (forelesning 2a, 9).
//   Alle tilfeller                    – samme kjøretid i alle tilfeller.
//   Θ brukes der kildene bruker Θ, for eksempel Bellman-Ford med Θ(VE). O brukes der kildene bruker O,
//   for eksempel heap-operasjoner og union-find. Ω brukes der lysarkene bare gir en nedre grense.
//
// Rader: [tilfelle, kjøretid, hvorfor]. Fargen settes etter tilfellet, se FARGE nedenfor.
// Problemer uten kjent polynomisk algoritme får ingen kunstig kjøretid: der står «Ingen kjent polynomisk».

const RANG: Record<string, number> = { "Beste": 1, "Alle tilfeller": 2, "Forventet": 3, "Gjennomsnittlig": 3, "Amortisert": 4, "Verste": 5 };
const FARGE: Record<string, string> = { "Beste": "green", "Alle tilfeller": "blue", "Forventet": "teal", "Gjennomsnittlig": "purple", "Amortisert": "orange", "Verste": "red" };

export const KT: Record<string, string[][]> = {
  "Reduksjoner (Karp, Cook og Levin)": [
    ["Ikke en algoritme", "Ingen kjøretid", "en reduksjon må være polynomisk, og det er det som gjør beviset gyldig"]],
  "CIRCUIT-SAT": [
    ["Ingen kjent polynomisk", "NP-komplett", ""]],
  "Søk vha. beslutning (FIND-PATH)": [
    ["HAS-SHORT-PATH", "$O(V+E)$", "Ett BFS-søk med nabolister, deretter ett oppslag."],
    ["FIND-SHORTEST-PATH", "$O(V\\cdot T)$", "Opptil $V$ terskler med ett kall i tid $T$ per terskel. Pensumheftet skriver $\\Theta(V)$ ganger $T$ for verste tilfelle."],
    ["FIND-SHORTEST-WEIGHTED-PATH", "$O(\\lg w)$ kall", "Binærsøk over ikke-negative heltallsvekter fra 0 til vekten $w$ av den første stien."],
    ["FIND-PATH rekursivt", "Polynomisk", "Hvis beslutningen kan tas i polynomisk tid. Hvert nivå fjerner $s$ og prøver bare kantene ut fra den, så en rettet graf gir høyst $E$ beslutningskall og $V-1$ rekursive kall. Å lage $G-s$ tar polynomisk tid."]],
  "VERIFY-SHORT-PATH": [
    ["Verste (konstant kantoppslag)", "$\\Theta(n)$", "$n-1$ kantoppslag når sertifikatet består alle testene. Med nabomatrise eller hashtabell over kantene er hvert oppslag konstant tid. Med nabolister blir hvert oppslag $O(V)$, og hele sjekken $O(nV)$."]],
  "VERIFY-LONG-PATH": [
    ["Verste (konstant kantoppslag)", "$\\Theta(n^2)$", "Lysark 115 sjekker bare lengde, endepunkter og kanter, som tar $\\Theta(n)$ med konstant tid per oppslag. Utvidelsen vår sammenligner alle $\\binom{n}{2}$ nodepar for å sikre en enkel sti, og det gir $\\Theta(n^2)$."]],
  "CLIQUE (klikk)": [
    ["Ingen kjent polynomisk", "NP-komplett", ""],
    ["Sjekke sertifikatet", "$\\binom{k}{2}$ kantoppslag", "en klikk med $k$ noder har $\\binom{k}{2}$ kanter"]],
  "SUBSET-SUM": [
    ["Ingen kjent polynomisk", "NP-komplett", ""],
    ["Tabell (pseudopolynomisk)", "$\\Theta(nt)$", "Lysark (forelesning 14): reduksjonen til binær ryggsekk, med vekt lik verdi, gir en pseudopolynomisk løsning. Én rad per tall og én kolonne per sum til $t$."]],
  "VERTEX-COVER": [
    ["Ingen kjent polynomisk", "NP-komplett", ""],
    ["Sjekke sertifikatet", "polynomisk", "Skann kantlista i $\\Theta(E)$ tid etter at de valgte nodene er markert."]],
  "HAM-CYCLE": [
    ["Ingen kjent polynomisk", "NP-komplett", ""],
    ["Sjekke sertifikatet", "polynomisk", "$\\Theta(V)$ med nabomatrise og en tabell for besøkte noder."]],
  "SAT": [
    ["Ingen kjent polynomisk", "NP-komplett", ""],
    ["Sjekke sertifikatet", "polynomisk", "tilordningen evalueres"]],
  "3-CNF-SAT": [
    ["Ingen kjent polynomisk", "NP-komplett", ""],
    ["Sjekke sertifikatet", "polynomisk", "tilordningen evalueres"]],
  "TSP": [
    ["Ingen kjent polynomisk", "NP-komplett", ""],
    ["Sjekke sertifikatet", "polynomisk", "$\\Theta(V)$ oppslag og addisjoner med vektmatrise, inkludert returkanten. Heltallsaritmetikken tar polynomisk tid i bitlengden."]],
  "Binært ryggsekkproblem": [
    ["Ingen kjent polynomisk", "NP-hardt", ""],
    ["Tabell (pseudopolynomisk)", "$\\Theta(nW)$", "ikke polynomisk når $W$ er skrevet i binær"]],
  "Lengste enkle vei": [
    ["Ingen kjent polynomisk", "NP-hardt", "korteste vei er derimot polynomisk"]]
};

// Variabler i kjøretidsuttrykkene. Vises under tabellen på detaljsiden.
export const VARIABLER: Record<string, string> = {
  "Søk vha. beslutning (FIND-PATH)": "$V$ = antall noder, $E$ = antall kanter, $T$ = tid per beslutningskall",
  "VERIFY-SHORT-PATH": "$n$ = antall noder i stien",
  "VERIFY-LONG-PATH": "$n$ = antall noder i stien",
  "CLIQUE (klikk)": "$k$ = størrelsen på klikken",
  "SUBSET-SUM": "$n$ = antall tall, $t$ = summen vi leter etter",
  "VERTEX-COVER": "$k$ = størrelsen på dekket, $E$ = antall kanter",
  "HAM-CYCLE": "$V$ = antall noder",
  "TSP": "$V$ = antall noder",
  "Binært ryggsekkproblem": "$n$ = antall gjenstander, $W$ = kapasiteten"
};

// Overskrifter kan presisere tilfellet, som «Beste (ulike nøkler)» eller «Nabolister, verste».
const TYPER = Object.keys(FARGE);
const iStarten = (tekst: string) => TYPER.find(t => tekst === t || tekst.startsWith(t + " ("));
const tilfelleType = (tekst: string) => iStarten(tekst) || TYPER.find(t => tekst.endsWith(", " + t.toLowerCase())) || "";
// Rader som starter med et tilfelle sorteres. Andre rader beholder rekkefølgen sin etter dem.
const rang = (tekst: string) => RANG[iStarten(tekst) || ""] || 6;

// Kjøretidsradene for én oppføring, i fast rekkefølge og med fast farge per tilfelle, både på forsiden og detaljsiden.
export function kjoretidRader(runtimes: readonly Runtime[]) {
  return runtimes
    .map(({ case: tilfelle, time, why }) => ({ tilfelle, formel: time, hvorfor: why, farge: FARGE[tilfelleType(tilfelle)] || "red" }))
    .sort((a, b) => rang(a.tilfelle) - rang(b.tilfelle));
}
