/**
 * Ett testkall: uttrykket som kjøres, og uttrykket for svaret som er ventet.
 * Med `beskrivelse` vises en forklaring til studenten i stedet for uttrykket.
 */
export type Kodetest = { kall: string; forventet: string; beskrivelse?: string };

/** Forhåndsdefinert svar for `requests.get(adresse)`. Enten ren tekst, eller et JSON-objekt som gjøres om til tekst. */
export type Nettsvar = { status?: number } & ({ tekst: string } | { json: unknown });

/**
 * En kodeoppgave. Gjenbrukes på tvers av fag: innholdet ligger i en fil ved siden av forelesningen,
 * og komponenten `KodeOppgave` tegner den. Valgfrie felt gir oppgaven filer, input() og nettsvar.
 */
export type Kodeoppgave = {
  id: string;
  tittel: string;
  /** Oppgaveteksten, som står over kodefeltet. Kode skrives mellom bakhermer, for eksempel `minst`. */
  oppgave: string;
  startkode: string;
  tester: readonly Kodetest[];
  hint: readonly string[];
  losning: string;
  /** Virtuelle filer i arbeidsmappen. Nøkkelen er filnavnet, verdien er innholdet (tekst, CSV eller JSON). */
  filer?: Record<string, string>;
  /** Verdiene som input() gir, i rekkefølge. Brukes når oppgaven ber om input. */
  inndata?: readonly string[];
  /** Forhåndsdefinerte svar for requests. Adresser som ikke står her, gir en tydelig feil. */
  nettsvar?: Record<string, Nettsvar>;
};

export type Feil = { type: string; melding: string; linje: number | null };

export type Testsvar = {
  kall: string;
  forventet: string | null;
  fikk: string | null;
  ok: boolean;
  feil: Feil | null;
};
