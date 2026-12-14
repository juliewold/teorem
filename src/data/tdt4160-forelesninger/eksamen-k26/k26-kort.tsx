import type { ReactNode } from "react";
import { Oppgavekort } from "../shared/oppgavekort";
import { LosningSteg, Steg } from "../shared/eksamenskort";

// Felles oppsett for K26-kortene. Hvert deloppgave er ett sammenleggbart Oppgavekort, lukket som standard.
// Oppgaveteksten gjengis nøyaktig fra oppgavesettet. Løsningen, svaret og kilden er våre egne, med mindre kildenoten sier noe annet.

export const K26_MERKE = "Original oppgavetekst";

// Ett deloppgavekort. `finne` sier hva studenten skal finne. `kildenote` forteller om løsningen følger
// løsningsforslaget, eller om vi har gjort en egen vurdering der det offisielle forslaget avviker.
export function K26Kort({ del, tittel, poeng, oppgave, finne, kunne = [], kildenote, steg, svar }: {
  del: string;
  tittel: string;
  poeng: number;
  oppgave: ReactNode;
  finne: ReactNode;
  kunne?: string[];
  kildenote: ReactNode;
  steg: ReactNode;
  svar: ReactNode;
}) {
  return (
    <Oppgavekort
      kilde={`K26 oppgave ${del}`}
      tittel={tittel}
      merke={K26_MERKE}
      oppgave={
        <div className="k26-oppgavetekst">
          {oppgave}
          <p className="k26-poengbolk">Maks poeng: {poeng}</p>
        </div>
      }
      kunne={kunne}
      losning={
        <div className="k26-losning">
          <div className="k26-finne"><span>Hva skal vi finne?</span><div>{finne}</div></div>
          {kildenote && <p className="k26-kildenote">{kildenote}</p>}
          {steg}
        </div>
      }
      svar={svar}
    />
  );
}

// Nummererte steg i løsningen. Hvert steg har en tittel og en begrunnelse, så studenten ser hvorfor det gjøres.
export function Losning({ children }: { children: ReactNode }) {
  return <LosningSteg>{children}</LosningSteg>;
}

export { Steg };

// Gruppe av deloppgaver med felles oppgavetekst eller figur, for eksempel tabellen i oppgave 1.
export function OppgaveGruppe({ nummer, tittel, children }: { nummer: number; tittel: string; children?: ReactNode }) {
  return (
    <section className="k26-gruppe" id={`k26-oppgave-${nummer}`} aria-labelledby={`k26-gruppe-${nummer}`}>
      <h2 id={`k26-gruppe-${nummer}`} className="k26-gruppe-tittel">Oppgave {nummer} · {tittel}</h2>
      {children}
    </section>
  );
}

// Svarlinje som gjengir feltene i oppgavesettet, for eksempel «opcode: 0110011».
export function Svarliste({ rader }: { rader: { felt: string; verdi: string }[] }) {
  return (
    <ul className="k26-svarliste">
      {rader.map(r => (
        <li key={r.felt}><strong>{r.felt}:</strong> <code>{r.verdi}</code></li>
      ))}
    </ul>
  );
}
