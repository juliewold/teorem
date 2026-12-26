// Meldingene mellom Teorem og kjøremiljøet i iframen. Alt som kommer fra iframen er ikke pålitelig, og valideres
// her før det brukes. Det som sendes inn, valideres også, så oppgaver og kode har faste grenser.
import type { Feil, Kodeoppgave, Testsvar } from "./types";

/** Grensen for utskrift. Må være lik UTSKRIFTSGRENSE i kjoremiljo.js, som ikke kan importere fra denne filen. */
export const UTSKRIFTSGRENSE_TEGN = 4000;
export const MAKS_KODE_TEGN = 50_000;
export const MAKS_FILER = 20;
export const MAKS_FIL_TEGN = 100_000;
export const MAKS_INNDATA = 100;
export const MAKS_NETTSVAR = 50;

const FILNAVN = /^[A-Za-z0-9_.-]{1,80}$/;
const PAKKER = ["numpy"] as const;

export type Ut =
  | { type: "klar" }
  | { type: "lastefeil"; melding: string }
  | { type: "oppsett-klar" }
  | { type: "utskriftsgrense" }
  | { type: "resultat"; utskrift: string; feil: Feil | null; tester: Testsvar[] };

function tekst(verdi: unknown, grense: number): string {
  return typeof verdi === "string" ? verdi.slice(0, grense) : "";
}

function validerFeil(verdi: unknown): Feil | null {
  if (!verdi || typeof verdi !== "object") return null;
  const f = verdi as Record<string, unknown>;
  return {
    type: tekst(f.type, 80) || "Feil",
    melding: tekst(f.melding, 400),
    linje: typeof f.linje === "number" ? f.linje : null,
  };
}

function validerTest(verdi: unknown): Testsvar | null {
  if (!verdi || typeof verdi !== "object") return null;
  const t = verdi as Record<string, unknown>;
  return {
    kall: tekst(t.kall, 500),
    forventet: typeof t.forventet === "string" ? t.forventet.slice(0, 300) : null,
    fikk: typeof t.fikk === "string" ? t.fikk.slice(0, 300) : null,
    ok: t.ok === true,
    feil: validerFeil(t.feil),
  };
}

/**
 * Gjør en melding fra iframen om til en kjent type. Ukjente eller ugyldige meldinger gir null.
 * Før oppsettet er sendt, er `token` null, og bare `klar` og `lastefeil` godtas. Etterpå må hver melding
 * bære den tilfeldige tokenen for kjøringen. Elevkoden kan ikke lese tokenen, så den kan ikke forfalske svar.
 */
export function validerUt(data: unknown, token: string | null): Ut | null {
  if (!data || typeof data !== "object") return null;
  const d = data as Record<string, unknown>;
  if (token === null) {
    if (d.type !== "klar" && d.type !== "lastefeil") return null;
  } else if (d.token !== token) {
    return null;
  }
  switch (d.type) {
    case "klar":
    case "oppsett-klar":
    case "utskriftsgrense":
      return { type: d.type };
    case "lastefeil":
      return { type: "lastefeil", melding: tekst(d.melding, 300) };
    case "resultat": {
      const tester = Array.isArray(d.tester)
        ? d.tester.map(validerTest).filter((t): t is Testsvar => t !== null)
        : [];
      return {
        type: "resultat",
        utskrift: tekst(d.utskrift, UTSKRIFTSGRENSE_TEGN),
        feil: validerFeil(d.feil),
        tester,
      };
    }
    default:
      return null;
  }
}

/** Finner pakker som koden importerer. Bare pakker i PAKKER lastes, og bare når koden trenger dem. */
export function finnPakker(kode: string): string[] {
  return PAKKER.filter(pakke => new RegExp(`\\b(import\\s+${pakke}|from\\s+${pakke})\\b`).test(kode));
}

export type Oppsett = { pakker: string[]; konfig: string };

/**
 * Bygger konfigurasjonen for kjøringen. Kaster en feil hvis oppgaven eller koden er utenfor grensene,
 * så kjøringen aldri starter med ugyldige data.
 */
export function byggOppsett(oppgave: Kodeoppgave, kode: string): Oppsett {
  if (kode.length > MAKS_KODE_TEGN) throw new Error(`Koden er for lang. Grensen er ${MAKS_KODE_TEGN} tegn.`);

  const filer = Object.entries(oppgave.filer ?? {});
  if (filer.length > MAKS_FILER) throw new Error(`Oppgaven har for mange filer. Grensen er ${MAKS_FILER}.`);
  for (const [navn, innhold] of filer) {
    if (!FILNAVN.test(navn)) throw new Error(`Ugyldig filnavn i oppgaven: ${navn}`);
    if (innhold.length > MAKS_FIL_TEGN) throw new Error(`Filen ${navn} er for stor.`);
  }

  const inndata = [...(oppgave.inndata ?? [])];
  if (inndata.length > MAKS_INNDATA) throw new Error(`Oppgaven har for mange input-verdier.`);

  const nettsvar = Object.entries(oppgave.nettsvar ?? {});
  if (nettsvar.length > MAKS_NETTSVAR) throw new Error(`Oppgaven har for mange nettadresser.`);
  const nettsvarKonfig: Record<string, { status: number; tekst: string }> = {};
  for (const [url, svar] of nettsvar) {
    const tekstSvar = "json" in svar ? JSON.stringify(svar.json) : (svar.tekst ?? "");
    nettsvarKonfig[url] = { status: svar.status ?? 200, tekst: tekstSvar };
  }

  const konfig = JSON.stringify({
    filer: Object.fromEntries(filer),
    inndata,
    nettsvar: nettsvarKonfig,
  });
  return { pakker: finnPakker(kode), konfig };
}
