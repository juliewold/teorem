// Forklaringer på norsk av de vanligste Python-feilene. Den tekniske meldingen vises alltid under forklaringen.

const FORKLARINGER: Record<string, (melding: string) => string> = {
  SyntaxError: () => "Python forstår ikke skrivemåten. Sjekk kolon, parenteser, anførselstegn og at alt er skrevet riktig.",
  IndentationError: () => "Innrykket stemmer ikke. Linjer i samme blokk skal ha samme innrykk.",
  NameError: (melding) => {
    const navn = /'(.+?)'/.exec(melding)?.[1];
    return navn
      ? `Navnet «${navn}» finnes ikke. Sjekk stavingen, og at variabelen eller funksjonen er laget før du bruker den.`
      : "Et navn finnes ikke. Sjekk stavingen, og at det er laget før du bruker det.";
  },
  TypeError: () => "Verdien har feil type for det du gjør, eller funksjonen fikk feil antall verdier.",
  IndexError: () => "Du prøver å hente en plass som ikke finnes i listen eller teksten.",
  KeyError: () => "Nøkkelen finnes ikke i ordboken.",
  ValueError: () => "Verdien har riktig type, men passer ikke for det du prøver å gjøre.",
  ZeroDivisionError: () => "Du deler på null.",
  AttributeError: () => "Objektet har ikke metoden eller egenskapen du prøver å bruke.",
  RecursionError: () => "Funksjonen kaller seg selv uendelig mange ganger. Mangler den en stoppbetingelse?",
  EOFError: () => "Programmet ba om mer input enn det oppgaven har forhåndsdefinert.",
  ConnectionError: () => "Programmet prøvde å hente noe fra nettet. I denne oppgaven finnes bare adressene oppgaven har definert.",
  HTTPError: () => "Svaret fra adressen har en feilstatus.",
  ImportError: () => "Modulen kan ikke brukes i denne oppgaven.",
  ModuleNotFoundError: () => "Modulen kan ikke brukes i denne oppgaven.",
};

/** Forklarer en feil på norsk. Ukjente feiltyper får en generell forklaring. */
export function forklarFeil(type: string, melding: string): string {
  return FORKLARINGER[type]?.(melding) ?? "Python ga en feil. Les den tekniske meldingen under for detaljer.";
}
