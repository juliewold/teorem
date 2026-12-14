import type { ReactNode } from "react";
import { FL_BASE } from "../../routes";
import { EksamenSettMestring } from "./eksamensbank";
import { oppgaveAnker } from "./anker";
import type { SettInfo } from "./eksamenssett";
import "./eksamen.css";

// Felles side for ett eksamenssett: overskrift, om eksamenen, oppgaveoversikt og avvik, og så oppgavene.
// Lenkene i oversikten ruller til oppgaven. De endrer ikke adressen, fordi adressen er ruten i TDT4160-modulen.
function Oppgavelenke({ anker, children }: { anker: string; children: ReactNode }) {
  return (
    <a
      href={`#${anker}`}
      onClick={event => {
        event.preventDefault();
        document.getElementById(anker)?.scrollIntoView({ behavior: "smooth", block: "start" });
      }}
    >
      {children}
    </a>
  );
}

export function EksamenSide({ info, avvik, children }: { info: SettInfo; avvik?: ReactNode; children: ReactNode }) {
  const kilde = info.eyebrow.replace("TDT4160 · ", "TDT4160 ");
  return (
    <article className="eks-side">
      <header className="eks-hode">
        <div className="eks-eyebrow">{info.eyebrow}</div>
        <h1>{info.tittel}</h1>
        <p className="eks-ingress">
          Eksamen {info.dato}, 100 poeng. Oppgaveteksten er gjengitt fra oppgavesettet. Løsningene er laget for å følges steg for steg.
          Hver deloppgave er et kort. Trykk på overskriften for å åpne det, og prøv selv før du åpner løsningen.
        </p>
        <EksamenSettMestring sett={info.sett} />
      </header>

      <details className="eks-om">
        <summary>Om eksamenen</summary>
        <p><strong>Dato:</strong> {info.dato} · <strong>Tid:</strong> {info.tid}</p>
        <p><strong>Hjelpemiddelkode/Tillatte hjelpemidler:</strong> {info.hjelpemidler}</p>
        <p><strong>Vekting av oppgavene:</strong> Det gis inntil 100 poeng på denne eksamenen, og det er oppgitt hvor mange poeng som kan oppnås på hver deloppgave. Poengsummen til en deloppgave gir en indikasjon på forventet tidsbruk på deloppgaven.</p>
      </details>

      <nav className="eks-oversikt" aria-label={`Oppgavene i ${info.sett}`}>
        <h2>Oppgavene</h2>
        <ul>
          {info.oppgaver.map(o => (
            <li key={o.nr}>
              <Oppgavelenke anker={oppgaveAnker(info.sett, o.nr)}><strong>Oppgave {o.nr}</strong> {o.tittel}</Oppgavelenke>
              <span className="eks-oversikt-poeng">{o.poeng} poeng</span>
              <span className="eks-oversikt-lenker">
                Undervises i{" "}
                {o.lenker.map((l, i) => (
                  <span key={l.key}>
                    {i > 0 && (i === o.lenker.length - 1 ? " og " : ", ")}
                    <a href={FL_BASE + "/" + l.key}>{l.tekst}</a>
                  </span>
                ))}
              </span>
            </li>
          ))}
        </ul>
      </nav>

      {avvik}
      {children}

      <footer className="eks-kilde">
        Kilde: {kilde}, {info.dato}. Oppgaveteksten og figurene er hentet fra oppgavesettet. Løsningsforslaget er sammenlignet med sensorveiledningen.
      </footer>
    </article>
  );
}
