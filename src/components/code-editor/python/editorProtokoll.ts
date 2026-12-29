// Meldingene fra kodeeditorens kjøremiljø. Alt som kommer fra iframen er ikke pålitelig, og valideres her før
// det brukes.

/** Må være lik UTSKRIFTSGRENSE i arbeider.js, som ikke kan importere fra denne filen. */
export const UTSKRIFTSGRENSE_TEGN = 50_000;

export type KodeFeil = { type: string; melding: string; linje: number | null; sporing: string };

export type EditorMelding =
  | { type: "klar" }
  | { type: "lastefeil" }
  | { type: "ut"; tekst: string }
  | { type: "inndata" }
  | { type: "grense" }
  | { type: "krasj"; melding: string }
  | { type: "ferdig"; feil: KodeFeil | null };

function tekst(verdi: unknown, grense: number): string {
  return typeof verdi === "string" ? verdi.slice(0, grense) : "";
}

function lesFeil(verdi: unknown): KodeFeil | null {
  if (!verdi || typeof verdi !== "object") return null;
  const f = verdi as Record<string, unknown>;
  return {
    type: tekst(f.type, 80) || "Feil",
    melding: tekst(f.melding, 400),
    linje: typeof f.linje === "number" ? f.linje : null,
    sporing: tekst(f.sporing, 4000),
  };
}

/** Gjør en melding fra iframen om til en kjent type. Ukjente eller ugyldige meldinger gir null. */
export function lesMelding(data: unknown): EditorMelding | null {
  if (!data || typeof data !== "object") return null;
  const d = data as Record<string, unknown>;
  switch (d.type) {
    case "klar":
    case "lastefeil":
    case "inndata":
    case "grense":
      return { type: d.type };
    case "ut":
      return { type: "ut", tekst: tekst(d.tekst, UTSKRIFTSGRENSE_TEGN) };
    case "krasj":
      return { type: "krasj", melding: tekst(d.melding, 300) };
    case "ferdig":
      return { type: "ferdig", feil: lesFeil(d.feil) };
    default:
      return null;
  }
}
