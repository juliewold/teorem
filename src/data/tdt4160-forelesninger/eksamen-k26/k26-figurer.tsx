import type { ReactNode } from "react";
import { ROLLE_FOR, brikkeStil, rolleStil, type Rolle } from "../shared/farger";
import { Tall } from "../shared/eksamenskort";

// Rollenavn i figurene: forelesningsrollene (for eksempel «kilde») eller bitfeltrollene (for eksempel «funct7»).
type RolleNavn = keyof typeof ROLLE_FOR | Rolle;
function stilFor(rolle: RolleNavn) {
  return brikkeStil(rolle in ROLLE_FOR ? ROLLE_FOR[rolle as keyof typeof ROLLE_FOR] : rolle);
}

// Figurer og visuelle hjelpemidler for K26-eksamen i TDT4160. Originale figurer vises som de står i oppgavesettet,
// med samme orientering og signalnavn. Egne figurer bruker samme rollefarger som resten av faget.

const FIGURMAPPE = `${import.meta.env.BASE_URL}tdt4160/eksamen-k26/`;

// Original figur fra oppgavesettet. Bildet er beskåret fra PDF-en uten endring i innhold.
export function OriginalFigur({ fil, alt, tekst }: { fil: string; alt: string; tekst: ReactNode }) {
  return (
    <figure className="k26-figur">
      <a href={FIGURMAPPE + fil} target="_blank" rel="noopener" aria-label={`Åpne figuren i full størrelse: ${alt}`}>
        <img src={FIGURMAPPE + fil} alt={alt} loading="lazy" />
      </a>
      <figcaption>{tekst} <a className="k26-apne" href={FIGURMAPPE + fil} target="_blank" rel="noopener">Åpne i full størrelse</a></figcaption>
    </figure>
  );
}

// Lesestøtte rett under en figur. Forteller studenten hva som skal sjekkes, i stedet for å gjenta forklaringen.
export function SeEtter({ children }: { children: ReactNode }) {
  return (
    <p className="k26-se-etter">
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
    <div className="k26-bitfelt" role="table" aria-label={tittel}>
      <div className="k26-bitfelt-tittel">{tittel}</div>
      {felter.map(f => {
        const stil = stilFor(f.rolle);
        return (
          <div className="k26-bitfelt-rad" role="row" key={`${f.navn}-${f.fra}`}>
            <span className="k26-bitfelt-navn" role="cell">{f.navn}</span>
            <span className="k26-bitfelt-pos" role="cell">[{f.fra}–{f.til}]</span>
            <span className="k26-bitfelt-verdi" role="cell" style={stil}>{f.verdi}</span>
            {f.merke && <span className="k26-bitfelt-merke" role="cell">{f.merke}</span>}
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
    <div className="k26-nibbel" aria-label={`Binært: ${bits}`}>
      {grupper.map((g, i) => (
        <span key={i} className="k26-nibbel-gruppe">{g}</span>
      ))}
    </div>
  );
}

// Kontrollsignaler som brikker. 1 og 0 er faste verdier, X betyr «don't care» (signalet påvirker ikke resultatet).
export function Kontrollsignaler({ signaler }: { signaler: { navn: string; verdi: string }[] }) {
  return (
    <ul className="k26-signaler">
      {signaler.map(s => (
        <li key={s.navn} className={`k26-signal k26-signal-${s.verdi === "X" ? "x" : s.verdi}`}>
          <span className="k26-signal-navn">{s.navn}</span>
          <span className="k26-signal-verdi">{s.verdi}</span>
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
    <div className="k26-kjede" role="list" aria-label="Lenket liste i minnet">
      {noder.map((n, i) => (
        <div className="k26-kjede-steg" role="listitem" key={n.adresse}>
          <div className="k26-node" style={{ borderColor: stil.c }}>
            <div className="k26-node-tittel">Node {i + 1}</div>
            <div><span>adresse</span> <code>{n.adresse}</code></div>
            <div><span>offset (+0)</span> <strong>{n.offset}</strong></div>
            <div><span>data (+4)</span> <strong>{n.data}</strong></div>
          </div>
          {n.pil && <div className="k26-kjede-pil" aria-hidden="true">→ x5 += {n.pil}</div>}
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
    <div className="k26-samlebaand-wrap">
      <table className="k26-samlebaand" aria-label="Klokkesyklusoversikt">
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
                <td key={i} className={c ? `k26-celle k26-celle-${c}` : "k26-celle"}>{etikett[c]}</td>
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
    <table className="k26-poeng">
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
