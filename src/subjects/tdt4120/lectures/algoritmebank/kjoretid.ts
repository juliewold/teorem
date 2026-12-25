import type { Runtime } from "../../bibliotek/algoritmer/fakta";

// Visningen av kjøretidene i algoritmebanken. Kjøretidene selv står i fagbiblioteket. Kildene er CLRS 4. utgave, forelesningslysarkene 2026 og pensumheftet 2026.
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
// Fargen settes etter tilfellet, se FARGE nedenfor.
// Problemer uten kjent polynomisk algoritme får ingen kunstig kjøretid: der står «Ingen kjent polynomisk».

const RANG: Record<string, number> = { "Beste": 1, "Alle tilfeller": 2, "Forventet": 3, "Gjennomsnittlig": 3, "Amortisert": 4, "Verste": 5 };
const FARGE: Record<string, string> = { "Beste": "green", "Alle tilfeller": "blue", "Forventet": "teal", "Gjennomsnittlig": "purple", "Amortisert": "orange", "Verste": "red" };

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
