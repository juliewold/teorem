import { useState, type ReactNode } from "react";
import { ROLLE_FOR, rolleStil } from "./farger";
import { ReferansekortKnapp } from "./referansekort";

// Felles struktur for eksamenskort i TDT4160. Fire faste deler, i denne rekkefølgen:
// 1. Oppgave: kilde og oppgavenummer, oppgaveteksten, og hva som er gitt, hva som står på referansekortet og hva du må kunne selv.
// 2. Hva skal vi finne? Det oppgaven spør om, med enkle ord.
// 3. Løsning: nummererte steg. Hvert steg har en mellomregning eller figur og en forklaring på hvorfor. Kan skjules.
// 4. Dette kan du skrive på eksamen: kort svar, i samme form som sensorveiledningen der den er tilgjengelig.

type Referanse = { hva: string; sted?: string };

export function Eksamenskort({ kilde, type = "eksamen", merke, del, oppgave, gitt = [], referanse = [], kunne = [], ikkeNodvendig = [], merk, finne, kildenote, losning, svar, startApen = true }: {
  kilde: string;
  type?: "eksamen" | "illustrasjon";
  // Valgfri merkelapp som erstatter standardteksten, for eksempel for tilpassede øvingsoppgaver.
  merke?: string;
  del?: string;
  oppgave: ReactNode;
  gitt?: string[];
  referanse?: Referanse[];
  kunne?: string[];
  ikkeNodvendig?: string[];
  merk?: ReactNode;
  finne?: ReactNode;
  // Hvor løsningen kommer fra: følger sensorveiledningen, eller er vår egen forklaring der kilden er mangelfull.
  kildenote?: ReactNode;
  losning: ReactNode;
  svar: ReactNode;
  // Om løsningen er åpen ved første visning. Standard er åpen, slik de eldre forelesningene har den.
  startApen?: boolean;
}) {
  const [aapen, setAapen] = useState(startApen);
  const illustrasjon = type === "illustrasjon";
  return (
    <article className={`t4160-ek${illustrasjon ? " t4160-ek-illustrasjon" : ""}`} aria-label={kilde}>
      <section className="t4160-ek-blokk">
        <div className="t4160-ek-hode">
          <span className="t4160-ek-kilde">{kilde}</span>
          {merke
            ? <span className="t4160-ek-merke t4160-ek-merke-ill">{merke}</span>
            : illustrasjon
              ? <span className="t4160-ek-merke t4160-ek-merke-ill">Illustrasjon, ikke eksamensoppgave</span>
              : <span className="t4160-ek-merke">Parafrasert eksamensoppgave</span>}
          {del && <span className="t4160-ek-merke">{del}</span>}
        </div>
        <h4 className="t4160-ek-etikett">1 · Oppgave</h4>
        <div className="t4160-ek-oppgave">{oppgave}</div>
        {merk && <div className="t4160-ek-merk-blokk">{merk}</div>}
        {gitt.length > 0 && (
          <p className="t4160-ek-opplysning t4160-ek-gitt">
            <span className="t4160-ek-opplysning-tittel">Oppgaven gir:</span> {gitt.join(" · ")}
          </p>
        )}
        {referanse.length > 0 && (
          <div className="t4160-ek-opplysning t4160-ek-ref">
            <span className="t4160-ek-opplysning-tittel">Referansekortet:</span>
            <ul>
              {referanse.map((r, n) => (
                <li key={n}>{r.hva}{r.sted && <> — <em>{r.sted}</em></>}</li>
              ))}
            </ul>
            <ReferansekortKnapp sted={referanse.map(r => r.sted).filter(Boolean).join(" · ") || undefined} />
          </div>
        )}
        {kunne.length > 0 && (
          <p className="t4160-ek-opplysning t4160-ek-kunne">
            <span className="t4160-ek-opplysning-tittel">Må kunne selv:</span> {kunne.join(" · ")}
          </p>
        )}
        {ikkeNodvendig.length > 0 && (
          <p className="t4160-ek-opplysning t4160-ek-opplysning-ikke">
            <span className="t4160-ek-opplysning-tittel">Trenger du ikke:</span> {ikkeNodvendig.join(" · ")}
          </p>
        )}
      </section>

      {finne && (
        <section className="t4160-ek-blokk">
          <h4 className="t4160-ek-etikett">2 · Hva skal vi finne?</h4>
          <div>{finne}</div>
        </section>
      )}

      <section className="t4160-ek-blokk">
        <div className="t4160-ek-losning-hode">
          <h4 className="t4160-ek-etikett">3 · Løsning</h4>
          <button type="button" className="t4160-ek-knapp" aria-expanded={aapen} onClick={() => setAapen(!aapen)}>
            {aapen ? "Skjul løsning" : "Vis løsning"}
          </button>
        </div>
        {aapen ? (
          <div>
            {kildenote && <p className="t4160-ek-kildenote">{kildenote}</p>}
            {losning}
          </div>
        ) : (
          <p className="t4160-ek-skjult">Løsningen er skjult. Prøv selv, og vis den når du vil sjekke.</p>
        )}
      </section>

      {aapen && (
        <section className="t4160-ek-blokk t4160-ek-svarblokk">
          <h4 className="t4160-ek-etikett">4 · Dette kan du skrive på eksamen</h4>
          <div className="t4160-ek-svar">{svar}</div>
        </section>
      )}
    </article>
  );
}

// Nummererte løsningssteg. Hvert steg har en tittel, en mellomregning eller figur, og en forklaring på hvorfor.
export function LosningSteg({ children }: { children: ReactNode }) {
  return <ol className="t4160-ek-steg">{children}</ol>;
}

export function Steg({ tittel, hvorfor, children }: { tittel: string; hvorfor: string; children?: ReactNode }) {
  return (
    <li className="t4160-ek-steg-rad">
      <div className="t4160-ek-steg-tittel">{tittel}</div>
      {children && <div className="t4160-ek-steg-mellom">{children}</div>}
      <p className="t4160-ek-hvorfor"><span>Hvorfor:</span> {hvorfor}</p>
    </li>
  );
}

// Mellomverdi med rollefarge. Samme rolle har samme farge som i figurene. Rollen velges med nøkkelen fra ROLLE_FOR.
export function Tall({ rolle, children }: { rolle: keyof typeof ROLLE_FOR; children: ReactNode }) {
  const s = rolleStil(ROLLE_FOR[rolle]);
  return (
    <span className="t4160-ek-tall" style={{ background: s.bg, color: s.tekst, borderColor: s.c }}>
      {children}
    </span>
  );
}
