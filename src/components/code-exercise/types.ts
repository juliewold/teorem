/** Ett testkall: uttrykket som kjøres, og uttrykket for svaret som er ventet. */
export type Kodetest = { kall: string; forventet: string };

/**
 * En kodeoppgave. Gjenbrukes på tvers av fag: innholdet ligger i en fil ved siden av forelesningen,
 * og komponenten `KodeOppgave` tegner den.
 */
export type Kodeoppgave = {
  id: string;
  tittel: string;
  /** Oppgaveteksten, som står over kodefeltet. */
  oppgave: string;
  startkode: string;
  tester: readonly Kodetest[];
  hint: readonly string[];
  losning: string;
};

export type Feil = { type: string; melding: string; linje: number | null };

export type Testsvar = {
  kall: string;
  forventet: string | null;
  fikk: string | null;
  ok: boolean;
  feil: Feil | null;
};
