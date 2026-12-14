import { FL_BASE } from "../../routes";
import "../felles/eksamen.css";
import { K26Oppgave1 } from "./k26-oppgave-1";
import { K26Oppgave2 } from "./k26-oppgave-2";
import { K26Oppgave3 } from "./k26-oppgave-3";
import { K26Oppgave4 } from "./k26-oppgave-4";
import { K26Oppgave5 } from "./k26-oppgave-5";
import { K26Oppgave6 } from "./k26-oppgave-6";

// Nøkkelen i adressen, for eksempel «…/forelesninger/eksamen-k26».
export const EKSAMEN_K26_KEY = "eksamen-k26";

// Oppgavene med poeng, og forelesningene de hører til. Lenkene viser hvor stoffet blir undervist.
const OPPGAVER = [
  { nr: 1, tittel: "Maskinkode i RISC-V", poeng: 21, lenker: [{ key: "f3", tekst: "Forelesning 3, Instruksjoner 2" }] },
  { nr: 2, tittel: "Enkeltsykelprosessor", poeng: 12, lenker: [{ key: "f4", tekst: "Forelesning 4, Enkeltsykelprosessor" }] },
  { nr: 3, tittel: "Flyttall", poeng: 16, lenker: [{ key: "f6", tekst: "Forelesning 6, Flyttall og flersykelprosessor" }] },
  { nr: 4, tittel: "Flersykelprosessor", poeng: 17, lenker: [{ key: "f6", tekst: "Forelesning 6, Flyttall og flersykelprosessor" }] },
  { nr: 5, tittel: "Assembly og samlebånd", poeng: 22, lenker: [{ key: "f7", tekst: "Forelesning 7, Samlebåndsprosessorer" }, { key: "f8", tekst: "Forelesning 8, Datafarer og kontrollfarer" }] },
  { nr: 6, tittel: "Hurtigbuffer og minne", poeng: 12, lenker: [{ key: "f9", tekst: "Forelesning 9, Minnehierarki" }, { key: "f10", tekst: "Forelesning 10, Hurtigbuffer" }] },
] as const;

export function EksamenK26Side() {
  return (
    <article className="eks-side">
      <header className="eks-hode">
        <div className="eks-eyebrow">TDT4160 · Kontinuasjonseksamen 2026</div>
        <h1>Eksamen K26</h1>
        <p className="eks-ingress">
          Eksamen 6. august 2026, 100 poeng. Oppgaveteksten er gjengitt fra oppgavesettet. Løsningene er laget for å følges steg for steg.
          Hvert deloppgave er et kort. Trykk på overskriften for å åpne det, og prøv selv før du åpner løsningen.
        </p>
      </header>

      <details className="eks-om">
        <summary>Om eksamenen</summary>
        <p><strong>Dato:</strong> 6. august 2026 · <strong>Tid:</strong> 09:00 – 13:00</p>
        <p><strong>Hjelpemiddelkode/Tillatte hjelpemidler:</strong> D: Ingen trykte eller håndskrevne hjelpemidler tillatt. Bestemt, enkel kalkulator tillatt.</p>
        <p><strong>Vekting av oppgavene:</strong> Det gis inntil 100 poeng på denne eksamenen, og det er oppgitt hvor mange poeng som kan oppnås på hver deloppgave. Poengsummen til en deloppgave gir en indikasjon på forventet tidsbruk på deloppgaven.</p>
      </details>

      <nav className="eks-oversikt" aria-label="Oppgavene i K26">
        <h2>Oppgavene</h2>
        <ul>
          {OPPGAVER.map(o => (
            <li key={o.nr}>
              <a href={`#k26-oppgave-${o.nr}`}><strong>Oppgave {o.nr}</strong> {o.tittel}</a>
              <span className="eks-oversikt-poeng">{o.poeng} poeng</span>
              <span className="eks-oversikt-lenker">
                Undervises i{" "}
                {o.lenker.map((l, i) => (
                  <span key={l.key}>
                    {i > 0 && " og "}
                    <a href={FL_BASE + "/" + l.key}>{l.tekst}</a>
                  </span>
                ))}
              </span>
            </li>
          ))}
        </ul>
      </nav>

      <aside className="eks-avvik" aria-label="Avvik fra løsningsforslaget">
        <h2>Avvik fra det offisielle løsningsforslaget</h2>
        <ul>
          <li>
            <strong>Oppgave 5.4:</strong> Løsningsforslaget sier at bne har en databrukfare på x6, som forwarding løser. Det er ingen fare der: x6 er skrevet før bne leser den.
            Tallet 35 er riktig, men begrunnelsen i løsningsforslaget er feil.
          </li>
          <li>
            <strong>Oppgave 1.2 og 1.3:</strong> Løsningsforslaget sier at opcode står på referansekortet. Kortet viser bitposisjonene i formatene, men ikke opcode-verdiene.
            Opcode står i tabellen i oppgaven.
          </li>
          <li>
            <strong>Oppgave 1.1:</strong> Tabellen i oppgaven har funct7 = 0110000 for sub. Standard RISC-V har 0100000. Løsningsforslaget følger tabellen, og det gjør vi også.
          </li>
          <li>
            <strong>Oppgave 6:</strong> Latensene er regnet kumulativt, slik at en L2-treff koster 2 + 15 sykler. Oppgaven sier ikke dette eksplisitt, så vi skriver det ut.
          </li>
        </ul>
      </aside>

      <K26Oppgave1 />
      <K26Oppgave2 />
      <K26Oppgave3 />
      <K26Oppgave4 />
      <K26Oppgave5 />
      <K26Oppgave6 />

      <footer className="eks-kilde">
        Kilde: TDT4160 Kontinuasjonseksamen 2026, 6. august 2026. Oppgaveteksten og figurene er hentet fra oppgavesettet. Løsningsforslaget er sammenlignet med sensorveiledningen.
      </footer>
    </article>
  );
}
