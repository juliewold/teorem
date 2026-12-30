import { useEffect, useRef, useState, type ReactNode } from "react";
import { LectureFold } from "../../../../components/lecture/LectureContent/LectureContent";
import { SvarKontekstCtx, useSvarTilstand } from "./svar";
import { pythonDokUrl } from "./pythonDocs";

// Byggeklossene for teksten i forelesningene. De har ingen rammer eller bakgrunner: kodevinduet er den eneste flaten.

/** En regel som er verdt å huske. Bruk høyst én eller to i hvert tema. */
export function Husk({ children }: { children: ReactNode }) {
  return <p className="itgk-merknad"><strong>Husk:</strong> {children}</p>;
}

export function VanligFeil({ children }: { children: ReactNode }) {
  return <p className="itgk-merknad is-feil"><strong>Vanlig feil:</strong> {children}</p>;
}

/** Henvisning til Python-dokumentasjonen, der studenten kan slå opp det som står der. Bruk den etter der funksjonen introduseres. */
export function SlaOpp({ children }: { children: ReactNode }) {
  return <p className="itgk-merknad"><strong>Slå opp:</strong> {children}</p>;
}

/** Lenke til en side i Python-dokumentasjonen. Den åpnes i en ny fane, så øvingen eller forelesningen står der den er. */
export function PyDok({ sti, children }: { sti: string; children: ReactNode }) {
  return <a href={pythonDokUrl(sti)} target="_blank" rel="noopener noreferrer">{children}</a>;
}

/**
 * Ramme rundt en tabell. Den rulles sidelengs når den er bredere enn feltet, og teksten om å rulle vises bare da.
 * Høyre kant toner ut til man har kommet til slutten. Feltet kan rulles med tastaturet når det rulles.
 */
export function TabellRamme({ children, klasse = "itgk-tabell" }: { children: ReactNode; klasse?: string }) {
  const felt = useRef<HTMLDivElement>(null);
  const [rulles, setRulles] = useState(false);
  const [slutt, setSlutt] = useState(true);
  useEffect(() => {
    const el = felt.current;
    if (!el) return;
    const sjekk = () => {
      setRulles(el.scrollWidth > el.clientWidth + 1);
      setSlutt(el.scrollLeft + el.clientWidth >= el.scrollWidth - 2);
    };
    sjekk();
    const observator = new ResizeObserver(sjekk);
    observator.observe(el);
    return () => observator.disconnect();
  }, []);
  return (
    <>
      <div ref={felt} className={`${klasse}${rulles ? " is-rulles" : ""}${slutt ? " is-slutt" : ""}`} tabIndex={rulles ? 0 : undefined}
        onScroll={e => setSlutt(e.currentTarget.scrollLeft + e.currentTarget.clientWidth >= e.currentTarget.scrollWidth - 2)}>
        {children}
      </div>
      {rulles && <p className="itgk-rull">Rull sidelengs for å se hele tabellen</p>}
    </>
  );
}

export function Tabell({ kolonner, rader }: { kolonner: ReactNode[]; rader: ReactNode[][] }) {
  return (
    <TabellRamme>
      <table>
        <thead><tr>{kolonner.map((k, i) => <th key={i} scope="col">{k}</th>)}</tr></thead>
        <tbody>{rader.map((rad, i) => <tr key={i}>{rad.map((celle, j) => <td key={j}>{celle}</td>)}</tr>)}</tbody>
      </table>
    </TabellRamme>
  );
}

/** Oppgave med svaret i en lukket del, slik at leseren kan svare først. */
export function ProvSelv({ children, svar }: { children: ReactNode; svar: ReactNode }) {
  const [vis, setVis] = useState(false);
  const { oppgave, svar: svarDel } = useSvarTilstand(vis);
  return (
    <section>
      <h3>Prøv selv</h3>
      <SvarKontekstCtx.Provider value={oppgave}>{children}</SvarKontekstCtx.Provider>
      <LectureFold title="Svaret" open={vis} onToggle={setVis} reveal={{ vis: "Vis svar", skjul: "Skjul svar" }}>
        <SvarKontekstCtx.Provider value={svarDel}>{svar}</SvarKontekstCtx.Provider>
      </LectureFold>
    </section>
  );
}

const KUNNSKAP = { maa: "Må kunne selv", slaa: "Kan slå opp", grunn: "Grunnforståelse", utenfor: "Ikke pensum" } as const;
export type Kunnskap = keyof typeof KUNNSKAP;

export function KunnskapsTag({ type }: { type: Kunnskap }) {
  return <span className={`itgk-kt itgk-kt-${type}`}>{KUNNSKAP[type]}</span>;
}
