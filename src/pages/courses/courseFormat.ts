const krFormatter = new Intl.NumberFormat("nb-NO", { style: "currency", currency: "NOK", maximumFractionDigits: 0 });

/** Price in øre, shown in kroner. Zero is shown as free. */
export function formatPrice(priceOre: number): string {
  return priceOre > 0 ? krFormatter.format(priceOre / 100) : "Gratis";
}

const messages: Record<string, string> = {
  COURSE_ACCESS_DENIED: "Du har ikke tilgang til dette kurset ennå.",
  COURSE_NOT_FOUND: "Fant ikke kurset.",
  NOT_ADMIN: "Bare administratorer kan gjøre dette.",
  USER_NOT_FOUND: "Fant ingen bruker med det brukernavnet.",
  GRANT_NOT_FOUND: "Fant ikke tilgangen. Den kan allerede være fjernet.",
  ALREADY_HAS_ACCESS: "Du har allerede tilgang til dette kurset.",
  FREE_COURSE: "Dette kurset er gratis, så det kan ikke kjøpes.",
  REGISTERED_ACCOUNT_REQUIRED: "Logg inn med en vanlig konto for å kjøpe kurs.",
  CHECKOUT_UNAVAILABLE: "Betalingen kunne ikke startes. Prøv igjen om litt.",
  NOT_AVAILABLE: "Kjøp er ikke tilgjengelig akkurat nå.",
  UNAUTHENTICATED: "Logg inn på nytt for å fortsette.",
};

/** The message a reader sees for a server code. Anything unknown gets a neutral text. */
export function courseMessage(code: string): string {
  return messages[code] ?? "Noe gikk galt. Prøv igjen.";
}
