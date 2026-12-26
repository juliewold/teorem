import type { ReactNode } from "react";
import { kjorProgram } from "./python";

// Figurer som viser hvordan koden virker. Det som vises, regnes ut av tolken, og figurene kan ikke endres av leseren.
// Fargene følger en fast rolle: blå er funksjonen, grønn er argumentet, lilla er kallet, og rødt er feil.

/**
 * Et funksjonskall, for eksempel print("Hei!"). Koden står som vanlig tekst med vanlig tegnavstand. Markeringene 1–3 festes
 * under delen de forklarer, og klammeren over hele linjen er kallet.
 */
export function Funksjonskall({ navn, argument }: { navn: string; argument: string }) {
  const kode = `${navn}(${argument})`;
  const utskrift = kjorProgram(kode).utskrift.join("\n");
  return (
    <figure className="itgk-kall" aria-label={`Funksjonskallet ${kode}`}>
      <div className="itgk-kall-boks">
        <div className="itgk-kall-klamme" aria-hidden="true"><span className="itgk-kall-nr nr-kall">2</span></div>
        <pre className="itgk-kall-linje"><code>
          <span className="is-funksjon">{navn}<span className="itgk-kall-nr nr-funksjon" aria-hidden="true">1</span></span>
          <span className="is-kall">(</span>
          <span className="is-argument">{argument}<span className="itgk-kall-nr nr-argument" aria-hidden="true">3</span></span>
          <span className="is-kall">)</span>
        </code></pre>
      </div>
      <figcaption className="itgk-kall-forklaring">
        <span className="is-funksjon"><b>1 Funksjonen</b> er navnet på handlingen. <code>{navn}</code> viser noe for brukeren.</span>
        <span className="is-kall"><b>2 Funksjonskallet</b> er hele linjen. Navnet og parentesene betyr at funksjonen skal utføres nå.</span>
        <span className="is-argument"><b>3 Argumentet</b> er det funksjonen bruker. Anførselstegnene viser at <code>Hei!</code> er tekst.</span>
        <span className="itgk-kall-svar"><span>Utskrift</span> <code>{utskrift}</code></span>
      </figcaption>
    </figure>
  );
}

/** Tre trinn fra kode til utskrift. Eksempelet er ett kall, og tolken sier hva den gjør med det. */
export function Kjorflyt({ kode, tolk }: { kode: string; tolk: string }) {
  const utskrift = kjorProgram(kode).utskrift.join("\n");
  return (
    <ol className="itgk-flyt">
      <li className="itgk-flyt-steg is-kode">
        <span className="itgk-flyt-tittel">Kode</span>
        <pre><code>{kode}</code></pre>
        <small>Det du skriver</small>
      </li>
      <li className="itgk-flyt-pil" aria-hidden="true" />
      <li className="itgk-flyt-steg is-tolk">
        <span className="itgk-flyt-tittel">Python-tolken</span>
        <p>{tolk}</p>
      </li>
      <li className="itgk-flyt-pil" aria-hidden="true" />
      <li className="itgk-flyt-steg is-utskrift">
        <span className="itgk-flyt-tittel">Utskrift</span>
        <pre><code>{utskrift}</code></pre>
        <small>Det som vises</small>
      </li>
    </ol>
  );
}

export type FeilRad = { navn: string; kode: string; /** Linje der koden er galt, selv om tolken ikke stopper der. */ galtLinje?: number };

/**
 * Hver linje i programmet som en brikke: kjørt, feil, galt svar eller ikke kjørt. Under står feilmeldingen fra tolken, der
 * den finnes. En feil stopper programmet der den oppdages, og linjene etter blir ikke kjørt.
 */
export function Feilgraf({ rader }: { rader: FeilRad[] }) {
  return (
    <div className="itgk-feilgraf">
      <ul className="itgk-feilgraf-nokkel" aria-label="Forklaring av brikkene">
        <li className="is-kjort">Kjørt</li>
        <li className="is-feil">Feil</li>
        <li className="is-galt">Galt svar</li>
        <li className="is-venter">Ikke kjørt</li>
      </ul>
      {rader.map(rad => {
        const { steg, feil } = kjorProgram(rad.kode);
        const kjort = new Set(steg.map(s => s.linje));
        const linjer = rad.kode.split("\n");
        return (
          <div key={rad.navn} className="itgk-feilrad">
            <p className="itgk-feilrad-navn">{rad.navn}</p>
            <ol className="itgk-brikker">
              {linjer.map((_, i) => {
                const nr = i + 1;
                const tilstand = feil?.linje === nr ? "feil" : rad.galtLinje === nr ? "galt" : kjort.has(nr) ? "kjort" : "venter";
                const tekst = { feil: "feil", galt: "galt svar", kjort: "kjørt", venter: "ikke kjørt" }[tilstand];
                return (
                  <li key={nr} className={`is-${tilstand}`} aria-label={`Linje ${nr}: ${tekst}`}>
                    <span className="itgk-brikke-nr">{nr}</span>
                    <small>{tekst}</small>
                  </li>
                );
              })}
            </ol>
            <p className="itgk-feilrad-melding">
              {feil
                ? <><span className="itgk-feilrad-linje">Linje {feil.linje}</span> <code>{feil.navn}: {feil.melding}</code></>
                : <span className="itgk-feilrad-ingen">Ingen feilmelding. {rad.galtLinje ? "Svaret er galt." : "Programmet kjører til slutten."}</span>}
            </p>
          </div>
        );
      })}
    </div>
  );
}

/** Tekst eller innhold ved siden av hverandre, med en overskrift over hver del. */
export function Par({ deler, kompakt }: { deler: { tittel: ReactNode; innhold: ReactNode }[]; kompakt?: boolean }) {
  return (
    <div className={kompakt ? "itgk-par itgk-steg" : "itgk-par"}>
      {deler.map((d, i) => (
        <div key={i}>
          <p className="itgk-par-tittel">{d.tittel}</p>
          {d.innhold}
        </div>
      ))}
    </div>
  );
}
