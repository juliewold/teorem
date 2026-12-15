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
                <span className="t4160-f9-id">{j.id}</span> <KodeTekst j={j} />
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

// Arkitekturen i ut-av-rekkefølge-prosessoren, som i slide 22: IF, ID, Rename, Dispatch, ROB og issue buffer per
// enhet, ALU og minne, og WB. Resultatet fra enhetene går til WB (write-back) og videre til ROB. ROB committer
// verdiene til registrene i rekkefølge. Læreboken (figur 4.73) deler dette i tre: utstedelse i rekkefølge,
// utførelse ut av rekkefølge og commit i rekkefølge.
export function FigurArkitektur() {
  const b = (r: keyof typeof ROLLE_FOR) => ({ fill: `var(--f3-${ROLLE_FOR[r]}-bg)`, stroke: `var(--f3-${ROLLE_FOR[r]}-c)` });
  const t = (r: keyof typeof ROLLE_FOR) => ({ fill: `var(--f3-${ROLLE_FOR[r]}-tekst)` });
  const hoved = (r: keyof typeof ROLLE_FOR) => ({ ...t(r), fontSize: 16, fontWeight: 700 });
  const liten = (r: keyof typeof ROLLE_FOR) => ({ ...t(r), fontSize: 14 });
  return (
    <svg viewBox="0 0 900 270" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Arkitektur for ut-av-rekkefølge: henting, dekoding, renaming, dispatch til ROB og issue buffer, enheter, ROB og WB" className="t4160-f9-svg">
      <defs>
        <marker id="f9-pil" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" fill="var(--muted)" />
        </marker>
      </defs>
      <g>
        <rect x="10" y="100" width="96" height="60" rx="8" strokeWidth={2} {...b("instruksjon")} />
        <text x="58" y="126" textAnchor="middle" style={hoved("instruksjon")}>Henting</text>
        <text x="58" y="146" textAnchor="middle" style={liten("instruksjon")}>IF</text>

        <rect x="126" y="100" width="96" height="60" rx="8" strokeWidth={2} {...b("kilde")} />
        <text x="174" y="126" textAnchor="middle" style={hoved("kilde")}>Dekoding</text>
        <text x="174" y="146" textAnchor="middle" style={liten("kilde")}>ID</text>

        <rect x="242" y="100" width="96" height="60" rx="8" strokeWidth={2} {...b("kilde2")} />
        <text x="290" y="126" textAnchor="middle" style={hoved("kilde2")}>Rename</text>
        <text x="290" y="146" textAnchor="middle" style={liten("kilde2")}>nye navn</text>

        <rect x="358" y="100" width="120" height="60" rx="8" strokeWidth={2} {...b("kilde")} />
        <text x="418" y="126" textAnchor="middle" style={hoved("kilde")}>Dispatch</text>
        <text x="418" y="146" textAnchor="middle" style={liten("kilde")}>til ROB og buffer</text>

        <rect x="500" y="30" width="170" height="52" rx="8" strokeWidth={2} strokeDasharray="6 4" {...b("valg")} />
        <text x="585" y="52" textAnchor="middle" style={hoved("valg")}>Issue buffer, ALU</text>
        <text x="585" y="70" textAnchor="middle" style={liten("valg")}>venter på operander</text>

        <rect x="690" y="30" width="120" height="52" rx="8" strokeWidth={2} {...b("valg")} />
        <text x="750" y="52" textAnchor="middle" style={hoved("valg")}>ALU</text>
        <text x="750" y="70" textAnchor="middle" style={liten("valg")}>utfører (E)</text>

        <rect x="500" y="100" width="170" height="60" rx="8" strokeWidth={2} {...b("tilstand")} />
        <text x="585" y="124" textAnchor="middle" style={hoved("tilstand")}>ROB</text>
        <text x="585" y="144" textAnchor="middle" style={liten("tilstand")}>commit (C), i rekkefølge</text>

        <rect x="690" y="100" width="120" height="60" rx="8" strokeWidth={2} {...b("mål")} />
        <text x="750" y="124" textAnchor="middle" style={hoved("mål")}>WB</text>
        <text x="750" y="144" textAnchor="middle" style={liten("mål")}>write-back (F)</text>

        <rect x="500" y="178" width="170" height="52" rx="8" strokeWidth={2} strokeDasharray="6 4" {...b("minne")} />
        <text x="585" y="200" textAnchor="middle" style={hoved("minne")}>Issue buffer, minne</text>
        <text x="585" y="218" textAnchor="middle" style={liten("minne")}>venter på adresse</text>

        <rect x="690" y="178" width="120" height="52" rx="8" strokeWidth={2} {...b("minne")} />
        <text x="750" y="200" textAnchor="middle" style={hoved("minne")}>Minne</text>
        <text x="750" y="218" textAnchor="middle" style={liten("minne")}>utfører (E)</text>
      </g>
      <g stroke="var(--muted)" strokeWidth={2} fill="none" markerEnd="url(#f9-pil)">
        <path d="M106,130 H126" />
        <path d="M222,130 H242" />
        <path d="M338,130 H358" />
        <path d="M478,116 H490 V56 H500" />
        <path d="M478,144 H490 V204 H500" />
        <path d="M670,56 H690" />
        <path d="M670,204 H690" />
        <path d="M750,82 V100" />
        <path d="M750,178 V160" />
        <path d="M690,130 H670" />
      </g>
      <path d="M408,100 V76 H470 V130 H500" fill="none" stroke="var(--f3-tilstand-c, var(--muted))" strokeWidth={2} strokeDasharray="5 4" markerEnd="url(#f9-pil)" />
      <text x="398" y="66" textAnchor="end" style={{ fill: "var(--muted)", fontSize: 12 }}>rekkefølgen lagres i ROB</text>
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

// Avhengighetene som piler mellom instruksjonene. Hver type har samme farge som i listene: RAW, WAR og WAW.
// Pilen går fra produsenten til konsumenten. Lengre piler ligger lenger ut, så de ikke krysser de korte.
export function FigurAvhengigheter({ prog }: { prog: Instr[] }) {
  const avh = statiskeAvh(prog);
  const h = 40;
  const gap = 58;
  const top = 26;
  const x0 = 20;
  const bw = 300;
  const hoyre = x0 + bw;
  const sentrum = (k: number) => top + k * gap + h / 2;
  const sortert = [...avh].sort((p, q) => (p.til - p.fra) - (q.til - q.fra));
  // Hvor mange piler som går ut av og inn i hver instruksjon, så startpunkter og sluttpunkter får hver sin plass.
  const antUt = new Map<number, number>();
  const antInn = new Map<number, number>();
  for (const a of avh) {
    antUt.set(a.fra, (antUt.get(a.fra) ?? 0) + 1);
    antInn.set(a.til, (antInn.get(a.til) ?? 0) + 1);
  }
  const utTeller = new Map<number, number>();
  const innTeller = new Map<number, number>();
  const forskyvning = (j: number, n: number) => (j - (n - 1) / 2) * 9;
  const bredde = hoyre + 44 + Math.max(0, sortert.length - 1) * 66 + 96;
  const hoyde = top + prog.length * gap + 8;
  return (
    <svg viewBox={`0 0 ${bredde} ${hoyde}`} xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Avhengighetene mellom instruksjonene som piler, med farge for RAW, WAR og WAW" className="t4160-f9-svg">
      <defs>
        {(["RAW", "WAR", "WAW"] as const).map(t => (
          <marker key={t} id={`f9-avh-${t}`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0,0 L10,5 L0,10 z" style={{ fill: rolleStil(AVH_FARGE[t].rolle).c }} />
          </marker>
        ))}
      </defs>
      {prog.map((j, k) => (
        <g key={j.id}>
          <rect x={x0} y={sentrum(k) - h / 2} width={bw} height={h} rx={8} strokeWidth={1.5} style={{ fill: "var(--surface)", stroke: "var(--line)" }} />
          <text x={x0 + 12} y={sentrum(k) + 5} style={{ fill: "var(--muted)", fontSize: 13, fontWeight: 700 }}>{j.id}</text>
          <text x={x0 + 48} y={sentrum(k) + 5} style={{ fill: "var(--fg)", fontSize: 14, fontFamily: "ui-monospace, monospace" }}>{j.tekst}</text>
        </g>
      ))}
      {sortert.map((a, i) => {
        const lx = hoyre + 44 + i * 66;
        const ut = utTeller.get(a.fra) ?? 0;
        utTeller.set(a.fra, ut + 1);
        const inn = innTeller.get(a.til) ?? 0;
        innTeller.set(a.til, inn + 1);
        const sy = sentrum(a.fra) + forskyvning(ut, antUt.get(a.fra) ?? 1);
        const ey = sentrum(a.til) + forskyvning(inn, antInn.get(a.til) ?? 1);
        const farge = rolleStil(AVH_FARGE[a.type].rolle).c;
        return (
          <g key={`${a.type}-${a.fra}-${a.til}-${a.reg}`}>
            <path d={`M${hoyre},${sy} H${lx} V${ey} H${hoyre + 2}`} fill="none" strokeWidth={2} style={{ stroke: farge }} markerEnd={`url(#f9-avh-${a.type})`} />
            <text x={lx + 7} y={(sy + ey) / 2 + 4} style={{ fill: farge, fontSize: 12, fontWeight: 700, paintOrder: "stroke", stroke: "var(--bg, #fff)", strokeWidth: 4 }}>{a.type} {a.reg}</text>
          </g>
        );
      })}
    </svg>
  );
}

// Assemblylinje med fargede roller, etter kodevinduene i standarden: mnemonic i opcode-fargen, registre og
// konstanter i rollefargen. Registeret som skrives får rd-fargen, og registrene som leses får rs1 eller rs2.
export function KodeTekst({ j }: { j: Instr }) {
  const mnem = j.tekst.split(" ")[0];
  const rest = j.tekst.slice(mnem.length);
  const lesRoller: Rolle[] = j.op === "sw" ? ["rs2", "rs1"] : ["rs1", "rs2"];
  let lesIdx = 0;
  const deler = rest.split(/([A-Za-z]\w*|-?\d+)/).filter(d => d !== "");
  return (
    <code className="t4160-f9-kodetekst">
      <span style={{ color: rolleStil("opcode").side, fontWeight: 700 }}>{mnem}</span>
      {deler.map((d, n) => {
        if (/^x\d+$|^p\d+$/.test(d)) {
          const rolle: Rolle = d === j.rd ? "rd" : lesRoller[lesIdx++] ?? "rs1";
          return <span key={n} style={{ color: rolleStil(rolle).side, fontWeight: 600 }}>{d}</span>;
        }
        if (/^-?\d+$/.test(d)) return <span key={n} style={{ color: rolleStil("imm").side }}>{d}</span>;
        return <span key={n}>{d}</span>;
      })}
    </code>
  );
}

// Lokalitet i en løkke som går gjennom en tabell, som C-eksemplet i forelesningen, her oversatt til RISC-V: lw og sw leser og skriver elementene med fire byte mellom seg.
// Tidslokalitet: samme instruksjoner og samme adresse brukes om igjen. Romlokalitet: neste adresse er nabo.
export function FigurLokalitet() {
  const adr = [1024, 1028, 1032, 1036];
  return (
    <svg viewBox="0 0 720 230" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Lokalitet i tabellen: adressene 1024, 1028, 1032 og 1036 leses og skrives av lw og sw i hver iterasjon" className="t4160-f9-svg">
      <defs>
        <marker id="f9-lok-pil" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" fill="var(--muted)" />
        </marker>
      </defs>
      <text x="360" y="24" textAnchor="middle" style={{ fill: "var(--fg)", fontSize: 15, fontWeight: 700 }}>Adressene i tabellen, én per iterasjon</text>
      {adr.map((a, k) => {
        const x = 60 + k * 160;
        const s = rolleStil("minne");
        return (
          <g key={a}>
            <rect x={x} y={48} width={120} height={50} rx={8} fill={s.bg} stroke={s.c} strokeWidth={2} />
            <text x={x + 60} y={79} textAnchor="middle" style={{ fill: s.tekst, fontSize: 15, fontWeight: 700 }}>{a}</text>
            <text x={x + 60} y={124} textAnchor="middle" style={{ fill: "var(--f3-opcode-side)", fontSize: 13, fontWeight: 600 }}>lw og sw</text>
            <text x={x + 60} y={142} textAnchor="middle" style={{ fill: "var(--muted)", fontSize: 12 }}>iterasjon {k + 1}</text>
          </g>
        );
      })}
      <g stroke="var(--muted)" strokeWidth={2} fill="none" markerEnd="url(#f9-lok-pil)">
        {[0, 1, 2].map(k => <path key={k} d={`M${180 + k * 160},73 H${220 + k * 160}`} />)}
      </g>
      <text x="200" y="40" textAnchor="middle" style={{ fill: "var(--muted)", fontSize: 12 }}>+4</text>
      <text x="20" y="184" style={{ fill: "var(--fg)", fontSize: 13 }}>Tid: lw leser 1024 og sw skriver 1024 i samme iterasjon. Instruksjonene i løkka brukes om igjen.</text>
      <text x="20" y="206" style={{ fill: "var(--fg)", fontSize: 13 }}>Rom: 1028 ligger rett etter 1024, så et hurtigminne som henter nabodata, får nytte av det.</text>
    </svg>
  );
}
