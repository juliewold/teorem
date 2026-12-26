import { createContext, useCallback, useContext, useState } from "react";

// Prøv selv med svar. Oppgaven og svaret deler kodeblokkene: en kode som står i oppgaven, vises ikke en gang til i svaret.
// Når svaret åpnes, kommer utskriften inn i den kodeblokken som allerede står på siden.

export type SvarKontekst = {
  /** Svaret er åpent. Utskriften til en kode i oppgaven vises da i kodeblokken. */
  vis: boolean;
  /** Er vi i svardelen, eller i selve oppgaven. */
  svarDel: boolean;
  /** Kodene som står i oppgaven. */
  kjente: readonly string[];
  /** Kalles av kodeblokkene i oppgaven, så svardelen vet hva som allerede er vist. */
  registrer: (kode: string) => void;
};

export const SvarKontekstCtx = createContext<SvarKontekst | null>(null);

export function useSvarKontekst() {
  return useContext(SvarKontekstCtx);
}

/** Holder styr på kodene i oppgaven. Svardelen får tilgang til den samme oversikten. */
export function useSvarTilstand(vis: boolean) {
  const [kjente, setKjente] = useState<readonly string[]>([]);
  const registrer = useCallback((kode: string) => setKjente(gammel => gammel.includes(kode) ? gammel : [...gammel, kode]), []);
  const oppgave: SvarKontekst = { vis, svarDel: false, kjente, registrer };
  const svar: SvarKontekst = { ...oppgave, svarDel: true };
  return { oppgave, svar };
}
