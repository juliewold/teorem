import type { ReactNode } from "react";
import { Oppgavekort } from "../../shared/oppgavekort";
import { LosningSteg, Steg } from "../../shared/eksamenskort";
import { EksamenMestring } from "./mestring";

// Felles oppsett for eksamenskortene i TDT4160 (K24, H24, K25, H25 og K26).
// Hvert deloppgave er ett sammenleggbart Oppgavekort, lukket som standard.
// Oppgaveteksten gjengis nøyaktig fra oppgavesettet. Løsningen, svaret og kilden er våre egne, med mindre kildenoten sier noe annet.

export const ORIGINAL_MERKE = "Original oppgavetekst";

export type EksamensSett = "K24" | "H24" | "K25" | "H25" | "K26";

// Ett deloppgavekort. `finne` sier hva studenten skal finne. `kildenote` forteller om løsningen følger
// løsningsforslaget, eller om vi har gjort en egen vurdering der det offisielle forslaget avviker.
// `bankId` kobler kortet til mestringsvurderingen i eksamensbanken.
export function EksamenKort({ sett, del, tittel, poeng, oppgave, finne, kunne = [], kildenote, steg, svar, bankId }: {
  sett: EksamensSett;
  del: string;
  tittel: string;
  poeng: number;
  oppgave: ReactNode;
  finne: ReactNode;
  kunne?: string[];
  kildenote: ReactNode;
  steg: ReactNode;
  svar: ReactNode;
  bankId?: string;
}) {
  return (
    <Oppgavekort
      kilde={`${sett} oppgave ${del}`}
      tittel={tittel}
      merke={ORIGINAL_MERKE}
      oppgave={
        <div className="eks-oppgavetekst">
          {oppgave}
          <p className="eks-poengbolk">Maks poeng: {poeng}</p>
        </div>
      }
      kunne={kunne}
      losning={
        <div className="eks-losning">
          <div className="eks-finne"><span>Hva skal vi finne?</span><div>{finne}</div></div>
          {kildenote && <p className="eks-kildenote">{kildenote}</p>}
          {steg}
          {bankId && <EksamenMestring id={bankId} />}
        </div>
      }
      svar={svar}
    />
  );
}

// Kortene for K26 er skrevet mot K26-navnet. Aliaset holder dem uendret.
export function K26Kort(props: Omit<Parameters<typeof EksamenKort>[0], "sett">) {
  return EksamenKort({ ...props, sett: "K26" });
}

// Nummererte steg i løsningen. Hvert steg har en tittel og en begrunnelse, så studenten ser hvorfor det gjøres.
export function Losning({ children }: { children: ReactNode }) {
  return <LosningSteg>{children}</LosningSteg>;
}

export { Steg };

// Id-en til en oppgavegruppe, for eksempel «k24-oppgave-3». Brukes både som anker og i oversikten.
export function oppgaveAnker(sett: EksamensSett, nummer: number | string) {
  return `${sett.toLowerCase()}-oppgave-${nummer}`;
}

// Gruppe av deloppgaver med felles oppgavetekst eller figur, for eksempel tabellen i oppgave 1.
export function OppgaveGruppe({ sett, nummer, tittel, children }: { sett: EksamensSett; nummer: number; tittel: string; children?: ReactNode }) {
  const anker = oppgaveAnker(sett, nummer);
  return (
    <section className="eks-gruppe" id={anker} aria-labelledby={`${anker}-tittel`}>
      <h2 id={`${anker}-tittel`} className="eks-gruppe-tittel">Oppgave {nummer} · {tittel}</h2>
      {children}
    </section>
  );
}

// Svarlinje som gjengir feltene i oppgavesettet, for eksempel «opcode: 0110011».
export function Svarliste({ rader }: { rader: { felt: string; verdi: string }[] }) {
  return (
    <ul className="eks-svarliste">
      {rader.map(r => (
        <li key={r.felt}><strong>{r.felt}:</strong> <code>{r.verdi}</code></li>
      ))}
    </ul>
  );
}
