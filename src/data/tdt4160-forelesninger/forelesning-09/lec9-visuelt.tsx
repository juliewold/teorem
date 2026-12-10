import { ROLLE_FOR, brikkeStil, rolleStil, type Rolle } from "../shared/farger";
import { statiskeAvh, type Instr, type Resultat, type Tilstand } from "./lec9-logikk";
import { AVH_FARGE, TILSTAND_BOKSTAV, tilstandStil, tilstandTekst, type Stil } from "./lec9-stil";

// Figurer i forelesning 9. Alle bruker den delte Algdat-paletten. Hver rolle har samme farge overalt.

// Tidslinje: en rad per instruksjon, en kolonne per klokkesyklus. `vis` er den syklusen som er aktiv nå.
// Syklusene etter `vis` er skjult, slik at leseren kan spille av én syklus om gangen.
export function Tidslinje({ r, etikett, vis, sykler: antSykler }: { r: Resultat; etikett: string; vis?: number; sykler?: number }) {
  const sykler = antSykler ?? r.sykler;
  const aktiv = vis ?? sykler;
  return (
    <div className="t4160-f9-scroll">
      <div className="t4160-f9-tidslinje" style={{ gridTemplateColumns: `minmax(190px, max-content) repeat(${sykler}, minmax(30px, 1fr))` }} role="table" aria-label={etikett}>
        <div className="t4160-f9-celle t4160-f9-hode" role="columnheader">Instruksjon</div>
        {Array.from({ length: sykler }, (_, c) => (
          <div key={c} className={`t4160-f9-celle t4160-f9-hode${c + 1 === aktiv ? " is-aktiv" : ""}`} role="columnheader">{c + 1}</div>
        ))}
        {r.rekkefolge.map(k => {
          const j = r.instr[k];
          const forkastet = r.tilstand[k].includes("X");
          return (
            <div key={k} className="t4160-f9-rad" style={{ display: "contents" }}>
              <div className={`t4160-f9-celle t4160-f9-instr${forkastet ? " is-forkastet" : ""}`} role="rowheader">
                <span className="t4160-f9-id">{j.id}</span> <code>{j.tekst}</code>
              </div>
              {Array.from({ length: sykler }, (_, c) => {
                const t = r.tilstand[k][c + 1] ?? "";
                const vist = c + 1 <= aktiv ? t : "";
                return (
                  <div key={c} className={`t4160-f9-celle${c + 1 === aktiv ? " is-aktiv" : ""}`} role="cell">
                    {vist && (
                      <span className="t4160-f9-chip" style={tilstandStil(vist)} title={`${j.id}: ${tilstandTekst(vist)}`} aria-label={`${j.id}, syklus ${c + 1}: ${tilstandTekst(vist)}`}>
                        {TILSTAND_BOKSTAV[vist as Stil]}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          );
        })}
      </div>
    </div>
  );
}

// Tegnforklaring for tilstandene. Den vises under alle tidslinjene, så bokstavene alltid er forklart.
export function Tegnforklaring({ vis }: { vis?: Tilstand[] }) {
  const liste: Stil[] = vis?.filter((s): s is Stil => s !== "") ?? ["I", "D", "V", "R", "E", "F", "C", "U", "X"];
  return (
    <ul className="t4160-f9-forklaring" aria-label="Forklaring av tegnene i tidslinjen">
      {liste.map(s => (
        <li key={s}>
          <span className="t4160-f9-chip" style={tilstandStil(s)}>{TILSTAND_BOKSTAV[s]}</span>
          <span>{tilstandTekst(s)}</span>
        </li>
      ))}
    </ul>
  );
}

// Arkitekturen som figuren «Eksempel: En ut-av-rekkefølge prosessor»: henting, dispatch til ROB og issue buffer,
// én buffer per enhetstype, enhetene, og fullføring i rekkefølge fra ROB.
export function FigurArkitektur() {
  const b = (r: keyof typeof ROLLE_FOR) => ({ fill: `var(--f3-${ROLLE_FOR[r]}-bg)`, stroke: `var(--f3-${ROLLE_FOR[r]}-c)` });
  const t = (r: keyof typeof ROLLE_FOR) => ({ fill: `var(--f3-${ROLLE_FOR[r]}-tekst)` });
  return (
    <svg viewBox="0 0 820 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Arkitektur for ut-av-rekkefølge: henting, dispatch til ROB og issue buffer, enheter og fullføring i rekkefølge" className="t4160-f9-svg">
      <defs>
        <marker id="f9-pil" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" fill="var(--muted)" />
        </marker>
      </defs>
      <g>
        <rect x="10" y="120" width="120" height="60" rx="8" strokeWidth={2} {...b("instruksjon")} />
        <text x="70" y="146" textAnchor="middle" className="t4160-f9-svg-tekst" style={{ ...t("instruksjon"), fontWeight: 700 }}>Henting</text>
        <text x="70" y="166" textAnchor="middle" className="t4160-f9-svg-liten" style={t("instruksjon")}>I</text>

        <rect x="160" y="120" width="130" height="60" rx="8" strokeWidth={2} {...b("kilde")} />
        <text x="225" y="146" textAnchor="middle" className="t4160-f9-svg-tekst" style={{ ...t("kilde"), fontWeight: 700 }}>Dispatch</text>
        <text x="225" y="166" textAnchor="middle" className="t4160-f9-svg-liten" style={t("kilde")}>renaming</text>

        <rect x="330" y="46" width="140" height="54" rx="8" strokeWidth={2} strokeDasharray="6 4" {...b("valg")} />
        <text x="400" y="70" textAnchor="middle" className="t4160-f9-svg-tekst" style={t("valg")}>Issue buffer, ALU</text>
        <text x="400" y="88" textAnchor="middle" className="t4160-f9-svg-liten" style={t("valg")}>venter på operander</text>

        <rect x="330" y="200" width="140" height="54" rx="8" strokeWidth={2} strokeDasharray="6 4" {...b("minne")} />
        <text x="400" y="224" textAnchor="middle" className="t4160-f9-svg-tekst" style={t("minne")}>Issue buffer, minne</text>
        <text x="400" y="242" textAnchor="middle" className="t4160-f9-svg-liten" style={t("minne")}>venter på adresse</text>

        <rect x="510" y="46" width="120" height="54" rx="8" strokeWidth={2} {...b("valg")} />
        <text x="570" y="70" textAnchor="middle" className="t4160-f9-svg-tekst" style={{ ...t("valg"), fontWeight: 700 }}>ALU</text>
        <text x="570" y="88" textAnchor="middle" className="t4160-f9-svg-liten" style={t("valg")}>utfører (E)</text>

        <rect x="510" y="200" width="120" height="54" rx="8" strokeWidth={2} {...b("minne")} />
        <text x="570" y="224" textAnchor="middle" className="t4160-f9-svg-tekst" style={{ ...t("minne"), fontWeight: 700 }}>Minne</text>
        <text x="570" y="242" textAnchor="middle" className="t4160-f9-svg-liten" style={t("minne")}>utfører (E)</text>

        <rect x="672" y="120" width="140" height="60" rx="8" strokeWidth={2} {...b("mål")} />
        <text x="742" y="146" textAnchor="middle" className="t4160-f9-svg-tekst" style={{ ...t("mål"), fontWeight: 700 }}>ROB</text>
        <text x="742" y="166" textAnchor="middle" className="t4160-f9-svg-liten" style={t("mål")}>fullfører i rekkefølge</text>
      </g>
      <g stroke="var(--muted)" strokeWidth={2} fill="none" markerEnd="url(#f9-pil)">
        <path d="M130,150 H160" />
        <path d="M290,140 H310 V73 H330" />
        <path d="M290,160 H310 V227 H330" />
        <path d="M470,73 H510" />
        <path d="M470,227 H510" />
        <path d="M630,73 H650 V130 H672" />
        <path d="M630,227 H650 V170 H672" />
      </g>
      <path d="M225,120 V26 H742 V120" fill="none" stroke="var(--f3-mål-c, var(--muted))" strokeWidth={2} strokeDasharray="4 4" />
      <text x="484" y="20" textAnchor="middle" className="t4160-f9-svg-liten" style={{ fill: "var(--muted)" }}>rekkefølgen lagres i ROB ved dispatch</text>
    </svg>
  );
}

// Minnehierarki: nivåene blir større og tregere nedover. Lokalitet gjør at det raske nivået er nyttig.
export function FigurMinnehierarki() {
  const nivaa = [
    { navn: "Registre", rolle: "rs1" as Rolle, bredde: 170, tekst: "få, raskest" },
    { navn: "Hurtigbuffer", rolle: "pc" as Rolle, bredde: 320, tekst: "mer, litt tregere" },
    { navn: "Hovedminne", rolle: "minne" as Rolle, bredde: 470, tekst: "mye, tregere" },
  ];
  return (
    <svg viewBox="0 0 720 270" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Minnehierarki med registre, hurtigbuffer og hovedminne. Det øverste nivået er minst og raskest." className="t4160-f9-svg">
      {nivaa.map((n, i) => {
        const x = (720 - n.bredde) / 2;
        const y = 30 + i * 72;
        const s = rolleStil(n.rolle);
        return (
          <g key={n.navn}>
            <rect x={x} y={y} width={n.bredde} height={56} rx={10} fill={s.bg} stroke={s.c} strokeWidth={2} />
            <text x={360} y={y + 26} textAnchor="middle" className="t4160-f9-svg-tekst" style={{ fill: s.tekst, fontWeight: 700 }}>{n.navn}</text>
            <text x={360} y={y + 44} textAnchor="middle" className="t4160-f9-svg-liten" style={{ fill: s.tekst }}>{n.tekst}</text>
          </g>
        );
      })}
      <path d="M40,40 V200" stroke="var(--muted)" strokeWidth={2} markerEnd="url(#f9-pil-opp)" fill="none" />
      <text x="48" y="120" className="t4160-f9-svg-liten" style={{ fill: "var(--muted)" }}>raskere, mindre</text>
      <path d="M680,40 V200" stroke="var(--muted)" strokeWidth={2} markerEnd="url(#f9-pil-ned)" fill="none" />
      <text x="650" y="120" textAnchor="end" className="t4160-f9-svg-liten" style={{ fill: "var(--muted)" }}>større, tregere</text>
      <defs>
        <marker id="f9-pil-opp" viewBox="0 0 10 10" refX="5" refY="0" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M0,10 L5,0 L10,10 z" fill="var(--muted)" />
        </marker>
        <marker id="f9-pil-ned" viewBox="0 0 10 10" refX="5" refY="10" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M0,0 L5,10 L10,0 z" fill="var(--muted)" />
        </marker>
      </defs>
      <text x="360" y="252" textAnchor="middle" className="t4160-f9-svg-liten" style={{ fill: "var(--muted)" }}>Lokalitet gjør at de fleste aksessene treffer de raske nivåene.</text>
    </svg>
  );
}

// Avhengighetene i et program, med farge per type. Brukes i renaming-simuleringen og i figurene.
export function AvhengighetsListe({ prog }: { prog: Instr[] }) {
  const avh = statiskeAvh(prog);
  if (avh.length === 0) return <p className="t4160-merk">Ingen avhengigheter i dette programmet.</p>;
  return (
    <ul className="t4160-f9-avhliste" aria-label="Avhengigheter i programmet">
      {avh.map((a, n) => (
        <li key={n}>
          <span className="t4160-chip" style={brikkeStil(AVH_FARGE[a.type].rolle)}>{a.type}</span>{" "}
          <code>{prog[a.fra].id}</code> → <code>{prog[a.til].id}</code> på <code>{a.reg}</code>
          <span className="t4160-f9-tekst-dempet"> ({AVH_FARGE[a.type].tekst})</span>
        </li>
      ))}
    </ul>
  );
}
