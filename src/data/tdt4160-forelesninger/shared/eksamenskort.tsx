import { useState, type ReactNode } from "react";
import { ROLLE_FOR, rolleStil } from "./farger";

// Felles struktur for eksamenskort i TDT4160. Oppgaven, undervisningen, løsningsmetoden og det ferdige svaret er hver sin del.
// 1. Oppgave: kilde, nummer, og om teksten er omskrevet eller bare dekker et delspørsmål.
// 2. Hva skal vi finne? Oppgaven med enkle ord.
// 3. Løsning: nummererte steg med figur og mellomregning. Løsningen kan skjules for å prøve selv, og er åpen som standard.
// 4. Dette kan du skrive på eksamen: kort svar som samsvarer med sensorveiledningen.

export function Eksamenskort({ kilde, omskrevet = true, del, oppgave, relevant = [], ikkeNodvendig = [], finne, losning, svar }: {
  kilde: string;
  omskrevet?: boolean;
  del?: string;
  oppgave: ReactNode;
  relevant?: string[];
  ikkeNodvendig?: string[];
  finne: ReactNode;
  losning: ReactNode;
  svar: ReactNode;
}) {
  const [aapen, setAapen] = useState(true);
  return (
    <article className="t4160-ek" aria-label={kilde}>
      <section className="t4160-ek-blokk">
        <div className="t4160-ek-hode">
          <span className="t4160-ek-kilde">{kilde}</span>
          {omskrevet && <span className="t4160-ek-merke">Omskrevet</span>}
          {del && <span className="t4160-ek-merke t4160-ek-merke-del">{del}</span>}
        </div>
        <h4 className="t4160-ek-etikett">1 · Oppgave</h4>
        <div className="t4160-ek-oppgave">{oppgave}</div>
        {relevant.length > 0 && (
          <p className="t4160-ek-opplysning">
            <span className="t4160-ek-opplysning-tittel">Trenger du:</span> {relevant.join(" · ")}
          </p>
        )}
        {ikkeNodvendig.length > 0 && (
          <p className="t4160-ek-opplysning t4160-ek-opplysning-ikke">
            <span className="t4160-ek-opplysning-tittel">Trenger du ikke:</span> {ikkeNodvendig.join(" · ")}
          </p>
        )}
      </section>

      <section className="t4160-ek-blokk">
        <h4 className="t4160-ek-etikett">2 · Hva skal vi finne?</h4>
        <div>{finne}</div>
      </section>

      <section className="t4160-ek-blokk">
        <div className="t4160-ek-losning-hode">
          <h4 className="t4160-ek-etikett">3 · Løsning</h4>
          <button type="button" className="t4160-ek-knapp" aria-expanded={aapen} onClick={() => setAapen(!aapen)}>
            {aapen ? "Skjul løsning" : "Vis løsning"}
          </button>
        </div>
        {aapen ? (
          <div>{losning}</div>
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
