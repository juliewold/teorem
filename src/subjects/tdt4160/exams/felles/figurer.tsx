import { useState, type ReactNode } from "react";
import { ROLLE_FOR, brikkeStil, rolleStil, type Rolle } from "../../../../data/tdt4160-forelesninger/shared/farger";
import { Tall } from "../../../../data/tdt4160-forelesninger/shared/eksamenskort";

// Rollenavn i figurene: forelesningsrollene (for eksempel «kilde») eller bitfeltrollene (for eksempel «funct7»).
type RolleNavn = keyof typeof ROLLE_FOR | Rolle;
function stilFor(rolle: RolleNavn) {
  return brikkeStil(rolle in ROLLE_FOR ? ROLLE_FOR[rolle as keyof typeof ROLLE_FOR] : rolle);
}

// Figurer og visuelle hjelpemidler for K26-eksamen i TDT4160. Originale figurer vises som de står i oppgavesettet,
// med samme orientering og signalnavn. Egne figurer bruker samme rollefarger som resten av faget.

const FIGURMAPPE = `${import.meta.env.BASE_URL}tdt4160/`;

// Original figur fra oppgavesettet. Bildet er beskåret fra PDF-en uten endring i innhold.
export function OriginalFigur({ fil, alt, tekst }: { fil: string; alt: string; tekst: ReactNode }) {
  return (
    <figure className="eks-figur">
      <a href={FIGURMAPPE + fil} target="_blank" rel="noopener" aria-label={`Åpne figuren i full størrelse: ${alt}`}>
        <img src={FIGURMAPPE + fil} alt={alt} loading="lazy" />
      </a>
      <figcaption>{tekst} <a className="eks-apne" href={FIGURMAPPE + fil} target="_blank" rel="noopener">Åpne i full størrelse</a></figcaption>
    </figure>
  );
}

// Lesestøtte rett under en figur. Forteller studenten hva som skal sjekkes, i stedet for å gjenta forklaringen.
export function SeEtter({ children }: { children: ReactNode }) {
  return (
    <p className="eks-se-etter">
      <span>Se etter:</span> {children}
    </p>
  );
}

export type FeltRad = {
  navn: string;
  fra: number;
  til: number;
  rolle: RolleNavn;
  verdi: string;
  merke?: string;
};

// Bitfeltene i et instruksjonsord, ett felt per rad. Bitposisjonene følger referansekortet: høyeste bit står først.
export function BitFelt({ felter, tittel }: { felter: FeltRad[]; tittel: string }) {
  return (
    <div className="eks-bitfelt" role="table" aria-label={tittel}>
      <div className="eks-bitfelt-tittel">{tittel}</div>
      {felter.map(f => {
        const stil = stilFor(f.rolle);
        return (
          <div className="eks-bitfelt-rad" role="row" key={`${f.navn}-${f.fra}`}>
            <span className="eks-bitfelt-navn" role="cell">{f.navn}</span>
            <span className="eks-bitfelt-pos" role="cell">[{f.fra}–{f.til}]</span>
            <span className="eks-bitfelt-verdi" role="cell" style={stil}>{f.verdi}</span>
            {f.merke && <span className="eks-bitfelt-merke" role="cell">{f.merke}</span>}
          </div>
        );
      })}
    </div>
  );
}

// Viser et binært ord i grupper på fire bit, slik at det er lett å lese hex-siffer av det.
export function Nibbel({ bits }: { bits: string }) {
  const grupper = bits.match(/.{1,4}/g) ?? [];
  return (
    <div className="eks-nibbel" aria-label={`Binært: ${bits}`}>
      {grupper.map((g, i) => (
        <span key={i} className="eks-nibbel-gruppe">{g}</span>
      ))}
    </div>
  );
}

// Kontrollsignaler som brikker. 1 og 0 er faste verdier, X betyr «don't care» (signalet påvirker ikke resultatet).
export function Kontrollsignaler({ signaler }: { signaler: { navn: string; verdi: string }[] }) {
  return (
    <ul className="eks-signaler">
      {signaler.map(s => (
        <li key={s.navn} className={`eks-signal eks-signal-${s.verdi === "X" ? "x" : s.verdi}`}>
          <span className="eks-signal-navn">{s.navn}</span>
          <span className="eks-signal-verdi">{s.verdi}</span>
        </li>
      ))}
    </ul>
  );
}

// Mellomregning med rollefarge, for eksempel «imm = 111111110110».
export function Verdi({ rolle, children }: { rolle: keyof typeof ROLLE_FOR; children: ReactNode }) {
  return <Tall rolle={rolle}>{children}</Tall>;
}

// Kjede av noder i minnet (oppgave 5). Hver node viser adresse, offset og dataverdi.
export function NodeKjede({ noder }: { noder: { adresse: string; offset: string; data: string; pil?: string }[] }) {
  const stil = rolleStil(ROLLE_FOR.minne);
  return (
    <div className="eks-kjede" role="list" aria-label="Lenket liste i minnet">
      {noder.map((n, i) => (
        <div className="eks-kjede-steg" role="listitem" key={n.adresse}>
          <div className="eks-node" style={{ borderColor: stil.c }}>
            <div className="eks-node-tittel">Node {i + 1}</div>
            <div><span>adresse</span> <code>{n.adresse}</code></div>
            <div><span>offset (+0)</span> <strong>{n.offset}</strong></div>
            <div><span>data (+4)</span> <strong>{n.data}</strong></div>
          </div>
          {n.pil && <div className="eks-kjede-pil" aria-hidden="true">→ x5 += {n.pil}</div>}
        </div>
      ))}
    </div>
  );
}

// Klokkesyklusoversikt for samlebåndet i oppgave 5. Hver rad er én instruksjon, hver kolonne én klokkesyklus.
export type CelleType = "IF" | "ID" | "EX" | "MEM" | "WB" | "stall" | "flush" | "";
export function Samlebaand({ rader, sykler }: { rader: { navn: string; celler: CelleType[] }[]; sykler: number }) {
  const etikett: Record<CelleType, string> = { IF: "IF", ID: "ID", EX: "EX", MEM: "MEM", WB: "WB", stall: "stall", flush: "tømt", "": "" };
  return (
    <div className="eks-samlebaand-wrap">
      <table className="eks-samlebaand" aria-label="Klokkesyklusoversikt">
        <thead>
          <tr>
            <th scope="col">Instruksjon</th>
            {Array.from({ length: sykler }, (_, i) => <th scope="col" key={i}>{i + 1}</th>)}
          </tr>
        </thead>
        <tbody>
          {rader.map(rad => (
            <tr key={rad.navn}>
              <th scope="row">{rad.navn}</th>
              {rad.celler.map((c, i) => (
                <td key={i} className={c ? `eks-celle eks-celle-${c}` : "eks-celle"}>{etikett[c]}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// Tabell over poeng som brukes i oppgaven og i sammendraget øverst på siden.
export function PoengTabell({ rader }: { rader: { del: string; poeng: number; innhold: string }[] }) {
  return (
    <table className="eks-poeng">
      <thead>
        <tr><th scope="col">Del</th><th scope="col">Poeng</th><th scope="col">Innhold</th></tr>
      </thead>
      <tbody>
        {rader.map(r => (
          <tr key={r.del}><td>{r.del}</td><td>{r.poeng}</td><td>{r.innhold}</td></tr>
        ))}
      </tbody>
    </table>
  );
}

// Stegvis visualisering oppå en original figur. Markeringene ligger som et SVG-lag over bildet, og selve figuren er uendret.
// Koordinatene er i pikslene til bildet (bredde × høyde), så de følger bildet når det skaleres.
export type Markering =
  | { form: "boks"; x: number; y: number; w: number; h: number; farge: string }
  | { form: "pil"; punkter: [number, number][]; farge: string };

export type FigurTrinn = { tittel: string; forklaring: ReactNode; markeringer: Markering[] };


export function AnnotertFigur({ fil, alt, tekst, bredde, hoyde, trinn }: { fil: string; alt: string; tekst: ReactNode; bredde: number; hoyde: number; trinn: FigurTrinn[] }) {
  const [aktiv, setAktiv] = useState(0);
  const t = trinn[aktiv];
  return (
    <figure className="eks-figur eks-annotert">
      <div className="eks-figur-ramme">
        <a href={FIGURMAPPE + fil} target="_blank" rel="noopener" aria-label={`Åpne figuren i full størrelse: ${alt}`}>
          <img src={FIGURMAPPE + fil} alt={alt} loading="lazy" width={bredde} height={hoyde} />
        </a>
        <svg className="eks-markering" viewBox={`0 0 ${bredde} ${hoyde}`} preserveAspectRatio="none" aria-hidden="true">
          {t.markeringer.map((m, i) => m.form === "boks"
            ? <rect key={i} x={m.x} y={m.y} width={m.w} height={m.h} rx={8} stroke={m.farge} fill={m.farge} fillOpacity={0.1} strokeWidth={6} />
            : <Pil key={i} punkter={m.punkter} farge={m.farge} />)}
        </svg>
      </div>
      <div className="eks-trinn" aria-live="polite">
        <p className="eks-trinn-tittel"><strong>Steg {aktiv + 1} av {trinn.length}: {t.tittel}</strong></p>
        <div className="eks-trinn-forklaring">{t.forklaring}</div>
        <div className="eks-trinn-knapper">
          <button type="button" className="eks-knapp" onClick={() => setAktiv(a => Math.max(0, a - 1))} disabled={aktiv === 0}>Forrige</button>
          <button type="button" className="eks-knapp" onClick={() => setAktiv(a => Math.min(trinn.length - 1, a + 1))} disabled={aktiv === trinn.length - 1}>Neste</button>
        </div>
      </div>
      <figcaption>{tekst}</figcaption>
    </figure>
  );
}

function Pil({ punkter, farge }: { punkter: [number, number][]; farge: string }) {
  const [[x1, y1], [x2, y2]] = punkter.slice(-2);
  const vinkel = Math.atan2(y2 - y1, x2 - x1);
  const s = 24;
  const hode = [
    [x2, y2],
    [x2 - s * Math.cos(vinkel - 0.45), y2 - s * Math.sin(vinkel - 0.45)],
    [x2 - s * Math.cos(vinkel + 0.45), y2 - s * Math.sin(vinkel + 0.45)],
  ].map(p => p.join(",")).join(" ");
  return (
    <g>
      <polyline points={punkter.map(p => p.join(",")).join(" ")} fill="none" stroke={farge} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round" />
      <polygon points={hode} fill={farge} />
    </g>
  );
}
