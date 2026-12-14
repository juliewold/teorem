import { ROLLE_FOR, brikkeStil, rolleStil } from "../shared/farger";
import { STEG_ROLLE } from "../forelesning-07/lec7-oppsett";
import { ImemSymbol, MuxSymbol, PcSymbol, RegSymbol } from "../forelesning-04/datasti-symboler";
import { type Celle, type Resultat } from "./lec8-logikk";
import { CELLE_NAVN, FEIL_FARGE, cellStil } from "./lec8-stil";

// Figurer og tidsdiagram i forelesning 8. Fargene er de samme som i forelesning 7: IF, ID, EX, MEM og WB
// har faste farger. Stans (boble), feil vei og videresending har egne, nedtonede markeringer.

// Samlebåndsdiagram: en rad per instruksjon, en kolonne per sykel. Feil vei vises med tømt-markering.
export function Diagram({ sim, sykel, etikett }: { sim: Resultat; sykel?: number; etikett: string }) {
  const sykler = sim.sykler;
  return (
    <div className="t4160-f8-scroll">
    <div className="t4160-f7-diagram t4160-f8-diagram" style={{ gridTemplateColumns: `minmax(170px, max-content) repeat(${sykler}, minmax(34px, 1fr))` }} role="table" aria-label={etikett}>
      <div className="t4160-f7-celle t4160-f7-hode" role="columnheader">Instruksjon</div>
      {Array.from({ length: sykler }, (_, c) => (
        <div key={c} className={`t4160-f7-celle t4160-f7-hode${c + 1 === sykel ? " is-aktiv" : ""}`} role="columnheader">{c + 1}</div>
      ))}
      {sim.rader.map((rad, i) => (
        <div key={i} className="t4160-f7-rad-diagram" style={{ display: "contents" }}>
          <div className={`t4160-f7-celle t4160-f7-instr${rad.feilVei ? " t4160-f8-feilvei" : ""}`} role="rowheader">
            {rad.feilVei ? <span className="t4160-f8-tekst-dempet">{rad.navn}</span> : <code>{rad.navn}</code>} {rad.feilVei ? "" : rad.tekst}
          </div>
          {Array.from({ length: sykler }, (_, c) => {
            const cel = rad.celler.find(x => x.c === c + 1);
            return (
              <div key={c} className={`t4160-f7-celle${c + 1 === sykel ? " is-aktiv" : ""}`} role="cell">
                {cel && <span className="t4160-chip" style={cellStil(cel.s)} title={CELLE_NAVN[cel.s]}>{cel.s}</span>}
              </div>
            );
          })}
        </div>
      ))}
    </div>
    </div>
  );
}

export function Tegnforklaring() {
  return (
    <ul className="t4160-f8-forklaring" aria-label="Forklaring av tegnene i diagrammet">
      {(Object.keys(CELLE_NAVN) as Celle["s"][]).map(s => (
        <li key={s}><span className="t4160-chip" style={cellStil(s)}>{s}</span> {CELLE_NAVN[s]}</li>
      ))}
    </ul>
  );
}

// Videresending: ALU i EX kan få verdien fra EX/MEM eller MEM/WB i stedet for registerfila.
// Pilene har farge i stil (style), ikke i SVG-attributter, fordi CSS-variabler ikke virker i attributter.
// Kilden til hver operand står ved pilen, med multiplekserkoden (10 eller 01).
export function FigurVideresending() {
  const steg: { navn: "IF" | "ID" | "EX" | "MEM" | "WB"; x: number }[] = [
    { navn: "IF", x: 20 }, { navn: "ID", x: 170 }, { navn: "EX", x: 320 }, { navn: "MEM", x: 470 }, { navn: "WB", x: 620 },
  ];
  const register = [
    { navn: "IF/ID", x: 155 }, { navn: "ID/EX", x: 305 }, { navn: "EX/MEM", x: 455 }, { navn: "MEM/WB", x: 605 },
  ];
  const aKilde = rolleStil(ROLLE_FOR.kilde);
  const bKilde = rolleStil(ROLLE_FOR.kilde2);
  // Begge multiplekserne (ForwardA og ForwardB) kan ta imot fra både EX/MEM og MEM/WB, og fra ID/EX.
  return (
    <svg viewBox="0 0 800 330" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Videresending: to multipleksere foran ALU-inngangene A og B. Hver kan velge ID/EX, EX/MEM eller MEM/WB." className="t4160-f8-svg">
      <defs>
        <marker id="f8-pil-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" style={{ fill: aKilde.c }} />
        </marker>
        <marker id="f8-pil-b" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" style={{ fill: bKilde.c }} />
        </marker>
      </defs>
      {steg.map(s => {
        const r = rolleStil(STEG_ROLLE[s.navn]);
        return (
          <g key={s.navn}>
            <rect x={s.x} y={40} width={120} height={60} rx={10} style={{ fill: r.bg, stroke: r.c, strokeWidth: 2 }} />
            <text x={s.x + 60} y={76} textAnchor="middle" className="t4160-f8-svg-tekst" style={{ fill: r.tekst, fontWeight: 800, fontSize: 18 }}>{s.navn}</text>
          </g>
        );
      })}
      {register.map(r => (
        <g key={r.navn}>
          <rect x={r.x - 4} y={34} width={8} height={74} style={{ fill: "var(--muted)", opacity: 0.6 }} />
          <text x={r.x} y={26} textAnchor="middle" className="t4160-f8-svg-tekst" style={{ fontSize: 12, fontWeight: 700, fill: "var(--muted)" }}>{r.navn}</text>
        </g>
      ))}

      {/* Kilder: ID/EX (00) er registerverdien, EX/MEM (10) og MEM/WB (01) er videresendte verdier */}
      <path d="M309 128 H350 V150 M309 128 H426 V150" fill="none" strokeWidth={1.6} style={{ stroke: "var(--muted)" }} />
      <path d="M455 108 V118 H368 V150 M455 118 H444 V150" fill="none" strokeWidth={3} style={{ stroke: aKilde.c }} markerEnd="url(#f8-pil-a)" />
      <path d="M605 108 V140 H386 V150 M462 140 V150" fill="none" strokeWidth={3} strokeDasharray="7 5" style={{ stroke: bKilde.c }} markerEnd="url(#f8-pil-b)" />
      <text x={520} y={114} textAnchor="middle" className="t4160-f8-svg-tekst" style={{ fontSize: 13, fontWeight: 800, fill: aKilde.c }}>10 · EX/MEM</text>
      <text x={556} y={162} textAnchor="middle" className="t4160-f8-svg-tekst" style={{ fontSize: 13, fontWeight: 800, fill: bKilde.c }}>01 · MEM/WB</text>
      <text x={250} y={122} textAnchor="end" className="t4160-f8-svg-tekst" style={{ fontSize: 13, fill: "var(--muted)" }}>00 · ID/EX</text>

      {/* To multipleksere, en for hver ALU-inngang */}
      <rect x={336} y={150} width={64} height={56} rx={10} style={{ fill: "var(--surface)", stroke: "var(--fg)", strokeWidth: 1.6 }} />
      <text x={368} y={183} textAnchor="middle" className="t4160-f8-svg-tekst" style={{ fontSize: 14, fontWeight: 800, fill: "var(--fg)" }}>Mux A</text>
      <rect x={412} y={150} width={64} height={56} rx={10} style={{ fill: "var(--surface)", stroke: "var(--fg)", strokeWidth: 1.6 }} />
      <text x={444} y={183} textAnchor="middle" className="t4160-f8-svg-tekst" style={{ fontSize: 14, fontWeight: 800, fill: "var(--fg)" }}>Mux B</text>
      <path d="M368 206 V262 M444 206 V262" fill="none" strokeWidth={1.6} style={{ stroke: "var(--fg)" }} />
      <text x={368} y={224} textAnchor="middle" className="t4160-f8-svg-tekst" style={{ fontSize: 12, fill: "var(--muted)" }}>ForwardA</text>
      <text x={444} y={224} textAnchor="middle" className="t4160-f8-svg-tekst" style={{ fontSize: 12, fill: "var(--muted)" }}>ForwardB</text>

      {/* ALU i EX med inngangene A og B */}
      <rect x={336} y={262} width={140} height={40} rx={8} style={{ fill: rolleStil(STEG_ROLLE.EX).bg, stroke: rolleStil(STEG_ROLLE.EX).c, strokeWidth: 2 }} />
      <text x={406} y={288} textAnchor="middle" className="t4160-f8-svg-tekst" style={{ fontSize: 16, fontWeight: 800, fill: rolleStil(STEG_ROLLE.EX).tekst }}>ALU</text>

      <text x={400} y={322} textAnchor="middle" className="t4160-f8-svg-tekst" style={{ fontSize: 14, fill: "var(--muted)" }}>00 = ingen videresending, verdien fra registerfila</text>
    </svg>
  );
}

// Faredeteksjon: hazard detection-enheten i datastien, etter lysarkene. Den stanser PC og IF/ID, og setter
// kontrollsignalene til 0 når lw leser i ID/EX og konsumenten i IF/ID leser samme register. Symbolene er de samme
// som i datastien i forelesning 4.
export function FigurFaredeteksjon() {
  const pil = "url(#f8-hdu-pil)";
  const linje = { fill: "none", strokeWidth: 1.8, style: { stroke: "var(--fg)" } } as const;
  const stans = rolleStil(ROLLE_FOR.tilstand);
  const valg = rolleStil(ROLLE_FOR.valg);
  const kontroll = rolleStil(ROLLE_FOR.instruksjon);
  return (
    <svg viewBox="0 -10 680 402" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Datastien med hazard detection-enheten. Den kan stanse PCWrite og IF/IDWrite, og sende 0 til kontrollsignalene i ID/EX." className="t4160-f8-svg">
      <defs>
        <marker id="f8-hdu-pil" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" style={{ fill: "var(--fg)" }} />
        </marker>
      </defs>

      {/* Stegene */}
      <text x={176} y={158} textAnchor="middle" style={{ fontSize: 14, fontWeight: 800, fill: "var(--muted)" }}>IF</text>
      <text x={360} y={118} textAnchor="middle" style={{ fontSize: 14, fontWeight: 800, fill: "var(--muted)" }}>ID</text>

      {/* Datastien: PC, instruksjonsminne og registerfila */}
      <PcSymbol x={20} y={220} w={56} h={60} aktiv rolle="pc" />
      <ImemSymbol x={106} y={170} w={140} h={150} u={0.9} aktiv rolle="opcode" />
      <RegSymbol x={280} y={130} w={160} h={210} aktiv rolle="rs1" />
      <path d="M76 250 H106" {...linje} markerEnd={pil} />
      <path d="M246 240 H252" {...linje} markerEnd={pil} />
      <path d="M264 240 H280" {...linje} markerEnd={pil} />

      {/* IF/ID og ID/EX */}
      <rect x={252} y={130} width={12} height={210} style={{ fill: "var(--muted)", opacity: 0.6 }} />
      <text x={246} y={122} textAnchor="end" style={{ fontSize: 12, fontWeight: 700, fill: "var(--muted)" }}>IF/ID</text>
      <rect x={500} y={110} width={12} height={230} style={{ fill: "var(--muted)", opacity: 0.6 }} />
      <text x={506} y={358} textAnchor="middle" style={{ fontSize: 12, fontWeight: 700, fill: "var(--muted)" }}>ID/EX</text>

      {/* Kontroll, mux som setter 0 ved stans, og faredeteksjon */}
      <rect x={290} y={44} width={110} height={34} rx={17} style={{ fill: kontroll.bg, stroke: kontroll.c, strokeWidth: 2 }} />
      <text x={345} y={66} textAnchor="middle" style={{ fontSize: 15, fontWeight: 800, fill: kontroll.tekst }}>Kontroll</text>
      <path d="M400 61 H428 V122 H446" {...linje} markerEnd={pil} />
      <MuxSymbol x={446} y={104} w={36} h={60} aktiv rolle="funct3" topp="1" bunn="0" />
      <path d="M482 134 H500" {...linje} markerEnd={pil} />
      <rect x={470} y={30} width={150} height={56} rx={14} style={{ fill: stans.bg, stroke: stans.c, strokeWidth: 2.4 }} />
      <text x={545} y={53} textAnchor="middle" style={{ fontSize: 13, fontWeight: 800, fill: stans.tekst }}>Faredeteksjon</text>
      <text x={545} y={71} textAnchor="middle" style={{ fontSize: 13, fontWeight: 800, fill: stans.tekst }}>enhet</text>
      <path d="M470 58 H464 V104" fill="none" strokeWidth={2} style={{ stroke: valg.c }} markerEnd={pil} />

      {/* PCWrite og IF/IDWrite: stans av PC og IF/ID */}
      <path d="M520 30 V14 H48 V220" fill="none" strokeWidth={2} style={{ stroke: stans.c }} markerEnd={pil} />
      <text x={250} y={10} textAnchor="middle" style={{ fontSize: 13, fontWeight: 800, fill: stans.c }}>PCWrite</text>
      <path d="M500 86 V96 H258 V130" fill="none" strokeWidth={2} style={{ stroke: stans.c }} markerEnd={pil} />
      <text x={300} y={90} style={{ fontSize: 13, fontWeight: 800, fill: stans.c }}>IF/IDWrite</text>

      {/* Inngangene til faredeteksjon: registerne i IF/ID, og Rd og MemRead i ID/EX */}
      <path d="M258 340 V372 H545 V86" {...linje} strokeWidth={1.6} style={{ stroke: "var(--muted)" }} markerEnd={pil} />
      <text x={300} y={366} style={{ fontSize: 12, fill: "var(--muted)" }}>IF/ID.RegisterRs1, IF/ID.RegisterRs2</text>
      <path d="M512 200 H565 V86" {...linje} strokeWidth={1.6} style={{ stroke: "var(--muted)" }} markerEnd={pil} />
      <text x={572} y={150} style={{ fontSize: 12, fill: "var(--muted)" }}>ID/EX.RegisterRd,</text>
      <text x={572} y={164} style={{ fontSize: 12, fill: "var(--muted)" }}>ID/EX.MemRead</text>

      <text x={20} y={388} style={{ fontSize: 12, fill: "var(--muted)" }}>Stans: PCWrite = 0, IF/IDWrite = 0, og 0 i kontrollsignalene.</text>
    </svg>
  );
}

// Load-use: hvorfor én stans er nødvendig selv med videresending. Verdien fra lw er klar først etter MEM,
// og ALU i EX trenger den i sykel 4. Tegnet med de samme brikkene som i samlebåndsdiagrammet.
export function FigurLoadUse() {
  const kolonne = (c: number) => 200 + (c - 1) * 80;
  const rader: { navn: string; y: number; celler: { c: number; s: "I" | "D" | "S" | "E" | "M" | "W" }[] }[] = [
    { navn: "lw x3, 0(x1)", y: 62, celler: [{ c: 1, s: "I" }, { c: 2, s: "D" }, { c: 3, s: "E" }, { c: 4, s: "M" }, { c: 5, s: "W" }] },
    { navn: "add x4, x3, x2", y: 116, celler: [{ c: 2, s: "I" }, { c: 3, s: "D" }, { c: 4, s: "S" }, { c: 5, s: "E" }, { c: 6, s: "M" }, { c: 7, s: "W" }] },
  ];
  const stil = (s: "I" | "D" | "E" | "M" | "W") => rolleStil(STEG_ROLLE[{ I: "IF", D: "ID", E: "EX", M: "MEM", W: "WB" }[s] as "IF"]);
  return (
    <svg viewBox="0 0 760 232" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="lw og en avhengig add: verdien er klar etter MEM, så add må stanse én sykel" className="t4160-f8-svg">
      {[1, 2, 3, 4, 5, 6, 7].map(c => (
        <text key={c} x={kolonne(c) + 36} y={24} textAnchor="middle" className="t4160-f8-svg-tekst" style={{ fontSize: 14, fontWeight: 700, fill: "var(--muted)" }}>{c}</text>
      ))}
      {rader.map(r => (
        <g key={r.navn}>
          <text x={12} y={r.y + 22} className="t4160-f8-svg-tekst" style={{ fontSize: 15, fontWeight: 700, fill: "var(--fg)" }}>{r.navn}</text>
          {r.celler.map(cel => {
            const x = kolonne(cel.c) + 6;
            if (cel.s === "S") {
              return (
                <g key={cel.c}>
                  <rect x={x} y={r.y} width={68} height={40} rx={8} style={{ fill: "transparent", stroke: "var(--muted)", strokeWidth: 2, strokeDasharray: "5 4" }} />
                  <text x={x + 34} y={r.y + 27} textAnchor="middle" className="t4160-f8-svg-tekst" style={{ fontSize: 16, fontWeight: 800, fill: "var(--muted)" }}>S</text>
                </g>
              );
            }
            const st = stil(cel.s);
            return (
              <g key={cel.c}>
                <rect x={x} y={r.y} width={68} height={40} rx={8} style={{ fill: st.bg, stroke: st.c, strokeWidth: 2 }} />
                <text x={x + 34} y={r.y + 27} textAnchor="middle" className="t4160-f8-svg-tekst" style={{ fontSize: 16, fontWeight: 800, fill: st.tekst }}>{cel.s}</text>
              </g>
            );
          })}
        </g>
      ))}
      {/* Verdien er først klar i MEM/WB i sykel 5, og da kan den videresendes til ALU i EX */}
      <line x1={kolonne(4) + 40} y1={104} x2={kolonne(4) + 40} y2={176} style={{ stroke: "var(--muted)", strokeWidth: 1.5, strokeDasharray: "4 3" }} />
      <line x1={kolonne(5) + 40} y1={104} x2={kolonne(5) + 40} y2={176} style={{ stroke: "var(--muted)", strokeWidth: 1.5, strokeDasharray: "4 3" }} />
      <text x={kolonne(4) + 40} y={196} textAnchor="middle" className="t4160-f8-svg-tekst" style={{ fontSize: 13, fontWeight: 700, fill: "var(--muted)" }}>sykel 4</text>
      <text x={kolonne(5) + 40} y={196} textAnchor="middle" className="t4160-f8-svg-tekst" style={{ fontSize: 13, fontWeight: 700, fill: "var(--muted)" }}>sykel 5</text>
      <text x={12} y={222} className="t4160-f8-svg-tekst" style={{ fontSize: 14, fill: "var(--fg)" }}>I sykel 4 er lw i MEM, og verdien er ikke klar. Først i sykel 5 er den i MEM/WB, og da kan den videresendes til ALU.</text>
    </svg>
  );
}

// Avbrudd: en instruksjon i EX gir en unntak. Instruksjonene etter den tømmes, og PC blir satt til unntaksrutinen.
export function FigurAvbrudd() {
  const steg = [
    { navn: "IF", tekst: "I4 (nyere) tømmes", tom: true },
    { navn: "ID", tekst: "I3 (nyere) tømmes", tom: true },
    { navn: "EX", tekst: "I2 gir unntak", tom: false, unntak: true },
    { navn: "MEM", tekst: "I1 (eldre) fullføres", tom: false },
    { navn: "WB", tekst: "I0 (eldst) fullføres", tom: false },
  ];
  return (
    <div className="t4160-f8-avbrudd" role="img" aria-label="Unntak i EX: eldre instruksjoner fullføres, og nyere instruksjoner tømmes">
      <div className="t4160-f8-avbrudd-rad">
        {steg.map(s => (
          <div key={s.navn} className={`t4160-f8-avbrudd-steg${s.tom ? " is-tom" : ""}${s.unntak ? " is-unntak" : ""}`} style={s.tom ? undefined : brikkeStil(STEG_ROLLE[s.navn as "IF"])}>
            <strong>{s.navn}</strong>
            <span>{s.tekst}</span>
          </div>
        ))}
      </div>
      <p className="t4160-f8-tekst-dempet">
        Eldre instruksjoner fullføres og lagrer sine resultater. Nyere instruksjoner tømmes, slik at tilstanden ser ut som om de ikke er startet. SEPC lagrer adressen til I2, og SCAUSE forteller årsaken.
      </p>
    </div>
  );
}

// Brikke for den korte fargelisten i teksten.
export function RolleBrikke({ rolle, tekst }: { rolle: Parameters<typeof rolleStil>[0]; tekst: string }) {
  return <span className="t4160-chip" style={brikkeStil(rolle)}>{tekst}</span>;
}

// De tre typene farer, med én liten illustrasjon per type: datafare (for tidlig lesing), strukturfare (samme enhet)
// og kontrollfare (usikkert hvilken instruksjon som kommer neste).
export function FigurTreTyperFarer() {
  const kilde = rolleStil(ROLLE_FOR.kilde);
  const mål = rolleStil(ROLLE_FOR.mål);
  const instr = rolleStil(ROLLE_FOR.instruksjon);
  const minne = rolleStil(ROLLE_FOR.minne);
  const tilst = rolleStil(ROLLE_FOR.tilstand);
  const panel = { fill: "var(--surface)", stroke: "var(--muted)", strokeWidth: 1, opacity: 0.9 } as const;
  return (
    <svg viewBox="0 0 720 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Tre typer farer: datafare, strukturfare og kontrollfare, hver med en liten illustrasjon." className="t4160-f8-svg t4160-f8-svg-bred">
      <defs>
        <marker id="f8-tf-pil" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" style={{ fill: "var(--muted)" }} />
        </marker>
      </defs>

      {/* Datafare: produsenten skriver x1, konsumenten leser før verdien er klar */}
      <rect x={0} y={0} width={220} height={220} rx={12} style={panel} />
      <text x={110} y={34} textAnchor="middle" className="t4160-f8-svg-tekst" style={{ fontSize: 16, fontWeight: 800, fill: "var(--fg)" }}>Datafare</text>
      <rect x={14} y={62} width={70} height={52} rx={8} style={{ fill: mål.bg, stroke: mål.c, strokeWidth: 2 }} />
      <text x={49} y={84} textAnchor="middle" className="t4160-f8-svg-tekst" style={{ fontSize: 12, fill: mål.tekst }}>skriver</text>
      <text x={49} y={102} textAnchor="middle" className="t4160-f8-svg-tekst" style={{ fontSize: 15, fontWeight: 800, fill: mål.tekst }}>x1</text>
      <rect x={136} y={62} width={70} height={52} rx={8} style={{ fill: kilde.bg, stroke: kilde.c, strokeWidth: 2 }} />
      <text x={171} y={84} textAnchor="middle" className="t4160-f8-svg-tekst" style={{ fontSize: 12, fill: kilde.tekst }}>leser</text>
      <text x={171} y={102} textAnchor="middle" className="t4160-f8-svg-tekst" style={{ fontSize: 15, fontWeight: 800, fill: kilde.tekst }}>x1</text>
      <path d="M86 88 H134" fill="none" strokeWidth={2} strokeDasharray="6 4" style={{ stroke: "var(--muted)" }} markerEnd="url(#f8-tf-pil)" />
      <text x={110} y={80} textAnchor="middle" className="t4160-f8-svg-tekst" style={{ fontSize: 11, fill: "var(--muted)" }}>for tidlig</text>
      <text x={110} y={156} textAnchor="middle" className="t4160-f8-svg-tekst" style={{ fontSize: 13, fill: "var(--fg)" }}>Leser før verdien er klar</text>

      {/* Strukturfare: to instruksjoner trenger samme minne i samme sykel */}
      <rect x={240} y={0} width={220} height={220} rx={12} style={panel} />
      <text x={350} y={34} textAnchor="middle" className="t4160-f8-svg-tekst" style={{ fontSize: 16, fontWeight: 800, fill: "var(--fg)" }}>Strukturfare</text>
      <rect x={262} y={56} width={68} height={38} rx={8} style={{ fill: instr.bg, stroke: instr.c, strokeWidth: 2 }} />
      <text x={296} y={80} textAnchor="middle" className="t4160-f8-svg-tekst" style={{ fontSize: 13, fontWeight: 800, fill: instr.tekst }}>I1</text>
      <rect x={370} y={56} width={68} height={38} rx={8} style={{ fill: instr.bg, stroke: instr.c, strokeWidth: 2 }} />
      <text x={404} y={80} textAnchor="middle" className="t4160-f8-svg-tekst" style={{ fontSize: 13, fontWeight: 800, fill: instr.tekst }}>I2</text>
      <path d="M296 96 V124 M404 96 V124" fill="none" strokeWidth={2} style={{ stroke: "var(--muted)" }} markerEnd="url(#f8-tf-pil)" />
      <rect x={270} y={126} width={160} height={36} rx={8} style={{ fill: minne.bg, stroke: minne.c, strokeWidth: 2 }} />
      <text x={350} y={149} textAnchor="middle" className="t4160-f8-svg-tekst" style={{ fontSize: 13, fontWeight: 800, fill: minne.tekst }}>Ett minne</text>
      <text x={350} y={190} textAnchor="middle" className="t4160-f8-svg-tekst" style={{ fontSize: 13, fill: "var(--fg)" }}>To trenger samme enhet</text>

      {/* Kontrollfare: hoppet er ikke avgjort, så det er uklart hvilken instruksjon som kommer neste */}
      <rect x={480} y={0} width={220} height={220} rx={12} style={panel} />
      <text x={590} y={34} textAnchor="middle" className="t4160-f8-svg-tekst" style={{ fontSize: 16, fontWeight: 800, fill: "var(--fg)" }}>Kontrollfare</text>
      <rect x={540} y={56} width={100} height={38} rx={8} style={{ fill: instr.bg, stroke: instr.c, strokeWidth: 2 }} />
      <text x={590} y={80} textAnchor="middle" className="t4160-f8-svg-tekst" style={{ fontSize: 13, fontWeight: 800, fill: instr.tekst }}>bne</text>
      <path d="M566 96 L530 124 M614 96 L650 124" fill="none" strokeWidth={2} style={{ stroke: "var(--muted)" }} markerEnd="url(#f8-tf-pil)" />
      <rect x={490} y={126} width={84} height={36} rx={8} style={{ fill: tilst.bg, stroke: tilst.c, strokeWidth: 2 }} />
      <text x={532} y={149} textAnchor="middle" className="t4160-f8-svg-tekst" style={{ fontSize: 12, fill: tilst.tekst }}>hopp: H</text>
      <rect x={606} y={126} width={84} height={36} rx={8} style={{ fill: tilst.bg, stroke: tilst.c, strokeWidth: 2 }} />
      <text x={648} y={149} textAnchor="middle" className="t4160-f8-svg-tekst" style={{ fontSize: 12, fill: tilst.tekst }}>neste: B</text>
      <text x={590} y={190} textAnchor="middle" className="t4160-f8-svg-tekst" style={{ fontSize: 13, fill: "var(--fg)" }}>Vi vet ikke hvilken vei</text>
    </svg>
  );
}

// De tre måtene å håndtere et hopp på. Hver rute er én sykel i samlebåndet. Grå, stiplede ruter er sykler som går tapt.
export function FigurHoppstrategier() {
  const instr = rolleStil(ROLLE_FOR.instruksjon);
  const tilst = rolleStil(ROLLE_FOR.tilstand);
  const panel = { fill: "var(--surface)", stroke: "var(--muted)", strokeWidth: 1, opacity: 0.9 } as const;
  const tapt = { fill: "var(--surface)", stroke: "var(--muted)", strokeWidth: 1.4, strokeDasharray: "4 3" } as const;
  const tekstTapt = { fontSize: 11, fill: "var(--muted)" } as const;

  // Én rad med ruter for en strategi. Ruten er enten en instruksjon, en tapt sykel eller neste instruksjon.
  const rad = (x0: number, y: number, ruter: Array<{ t: string; kind: "bne" | "tapt" | "neste" }>) =>
    ruter.map((r, i) => {
      const x = x0 + i * 50;
      const stil = r.kind === "bne" ? { fill: instr.bg, stroke: instr.c, strokeWidth: 2 } : r.kind === "neste" ? { fill: tilst.bg, stroke: tilst.c, strokeWidth: 2 } : tapt;
      const tekst = r.kind === "bne" ? { fontSize: 12, fontWeight: 800, fill: instr.tekst } : r.kind === "neste" ? { fontSize: 12, fontWeight: 800, fill: tilst.tekst } : tekstTapt;
      return (
        <g key={i}>
          <rect x={x} y={y} width={44} height={36} rx={7} style={stil} />
          <text x={x + 22} y={y + 23} textAnchor="middle" className="t4160-f8-svg-tekst" style={tekst}>{r.t}</text>
        </g>
      );
    });

  return (
    <svg viewBox="0 0 720 210" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Tre måter å håndtere hopp på: stans, predict-not-taken og avgjør i ID. Grå ruter er tapte sykler." className="t4160-f8-svg t4160-f8-svg-bred">
      {/* Stans: samlebåndet venter, uansett om hoppet tas */}
      <rect x={0} y={0} width={226} height={190} rx={12} style={panel} />
      <text x={113} y={28} textAnchor="middle" className="t4160-f8-svg-tekst" style={{ fontSize: 15, fontWeight: 800, fill: "var(--fg)" }}>Stans</text>
      {rad(16, 70, [{ t: "bne", kind: "bne" }, { t: "vent", kind: "tapt" }, { t: "vent", kind: "tapt" }, { t: "neste", kind: "neste" }])}
      <text x={113} y={140} textAnchor="middle" className="t4160-f8-svg-tekst" style={{ fontSize: 13, fontWeight: 800, fill: "var(--fg)" }}>2 sykler, alltid</text>

      {/* Predict-not-taken: neste instruksjon hentes, og tømmes hvis hoppet tas */}
      <rect x={247} y={0} width={226} height={190} rx={12} style={panel} />
      <text x={360} y={28} textAnchor="middle" className="t4160-f8-svg-tekst" style={{ fontSize: 15, fontWeight: 800, fill: "var(--fg)" }}>Predict-not-taken</text>
      {rad(263, 70, [{ t: "bne", kind: "bne" }, { t: "tømt", kind: "tapt" }, { t: "tømt", kind: "tapt" }, { t: "H", kind: "neste" }])}
      <text x={360} y={140} textAnchor="middle" className="t4160-f8-svg-tekst" style={{ fontSize: 13, fontWeight: 800, fill: "var(--fg)" }}>2 sykler per tatt hopp</text>

      {/* Avgjør i ID: hoppet er avgjort tidligere, så bare én instruksjon tømmes */}
      <rect x={494} y={0} width={226} height={190} rx={12} style={panel} />
      <text x={607} y={28} textAnchor="middle" className="t4160-f8-svg-tekst" style={{ fontSize: 15, fontWeight: 800, fill: "var(--fg)" }}>Avgjør i ID</text>
      {rad(510, 70, [{ t: "bne", kind: "bne" }, { t: "tømt", kind: "tapt" }, { t: "H", kind: "neste" }])}
      <text x={607} y={140} textAnchor="middle" className="t4160-f8-svg-tekst" style={{ fontSize: 13, fontWeight: 800, fill: "var(--fg)" }}>1 sykel per tatt hopp</text>
    </svg>
  );
}

// Samlebåndet i fem steg. En ny instruksjon starter i IF hver sykel, og hvert steg gjør én oppgave.
export function FigurSamlebandSteg() {
  const steg = [
    { navn: "IF", tekst: "hent instruksjon" },
    { navn: "ID", tekst: "les registrene" },
    { navn: "EX", tekst: "regn i ALU" },
    { navn: "MEM", tekst: "les eller skriv minne" },
    { navn: "WB", tekst: "skriv til registerfila" },
  ] as const;
  return (
    <div className="t4160-f8-samleband" role="img" aria-label="Fem steg på samlebåndet: IF, ID, EX, MEM og WB">
      {steg.map(s => (
        <div key={s.navn} className="t4160-f8-samleband-steg">
          <span className="t4160-chip" style={brikkeStil(STEG_ROLLE[s.navn as "IF"])}>{s.navn}</span>
          <span className="t4160-f8-tekst-dempet">{s.tekst}</span>
        </div>
      ))}
    </div>
  );
}

// Avstanden mellom produsent (A) og konsument (B). B er i ID, og A står foran. Det som skiller farene er hvor A er.
export function FigurAvstand() {
  const stegNavn = ["IF", "ID", "EX", "MEM", "WB"] as const;
  const rader = [
    { avstand: 1, a: "EX", fare: true, tekst: "A er ikke ferdig regnet ut" },
    { avstand: 2, a: "MEM", fare: true, tekst: "A er ikke skrevet til registerfila" },
    { avstand: 3, a: "WB", fare: false, tekst: "A skriver i første halvdel, B leser i andre" },
  ];
  const prod = rolleStil(ROLLE_FOR.mål);
  const konsument = rolleStil(ROLLE_FOR.kilde);
  return (
    <div className="t4160-f8-avstand" role="img" aria-label="Avstand 1, 2 og 3 mellom produsent A og konsument B. Avstand 1 og 2 er farer, avstand 3 er ikke fare.">
      {rader.map(r => (
        <div key={r.avstand} className="t4160-f8-avstand-rad">
          <span className="t4160-f8-tekst-dempet">Avstand {r.avstand}</span>
          {stegNavn.map(n => {
            const erA = n === r.a;
            const erB = n === "ID";
            const stil = erA ? { background: prod.bg, borderColor: prod.c, color: prod.tekst } : erB ? { background: konsument.bg, borderColor: konsument.c, color: konsument.tekst } : undefined;
            return (
              <span key={n} className={`t4160-f8-avstand-celle${erA || erB ? " is-brukt" : ""}`} style={stil}>
                {erA ? "A" : erB ? "B" : n}
              </span>
            );
          })}
          <span className={`t4160-f8-avstand-svar${r.fare ? " is-fare" : ""}`}>{r.fare ? "Fare" : "Ingen fare"}: {r.tekst}</span>
        </div>
      ))}
    </div>
  );
}

// De fire strategiene, med en liten ikon og ett eksempel hver. Ikonene tegnes med egne former.
export function FigurFireStrategier() {
  const stil = { fill: "none", strokeWidth: 2, style: { stroke: "var(--fg)" } } as const;
  const boks = rolleStil(ROLLE_FOR.minne);
  const strat = [
    {
      tittel: "Unngåelse",
      tekst: "Egne minner for instruksjoner og data. Da trenger ikke IF og MEM samme minne.",
      ikon: (
        <>
          <rect x={4} y={6} width={20} height={28} rx={4} style={{ fill: boks.bg, stroke: boks.c, strokeWidth: 2 }} />
          <rect x={32} y={6} width={20} height={28} rx={4} style={{ fill: boks.bg, stroke: boks.c, strokeWidth: 2 }} />
        </>
      ),
    },
    {
      tittel: "Videresending",
      tekst: "Verdien tas fra EX/MEM eller MEM/WB, og ikke fra registerfila.",
      ikon: (
        <>
          <rect x={4} y={10} width={18} height={20} rx={4} style={{ fill: boks.bg, stroke: boks.c, strokeWidth: 2 }} />
          <rect x={34} y={10} width={18} height={20} rx={4} style={{ fill: boks.bg, stroke: boks.c, strokeWidth: 2 }} />
          <path d="M22 20 H34" {...stil} markerEnd="url(#f8-fs-pil)" />
        </>
      ),
    },
    {
      tittel: "Stans",
      tekst: "Samlebåndet venter én eller flere sykler. Brukes etter lw, og på hopp.",
      ikon: (
        <>
          <rect x={14} y={8} width={8} height={24} rx={2} style={{ fill: "var(--muted)" }} />
          <rect x={30} y={8} width={8} height={24} rx={2} style={{ fill: "var(--muted)" }} />
        </>
      ),
    },
    {
      tittel: "Prediksjon",
      tekst: "Samlebåndet gjetter hvilken vei hoppet går. Ved feil gjetning tømmes de feil hentede instruksjonene.",
      ikon: (
        <>
          <path d="M8 22 H22 L38 10 M22 22 L38 34" {...stil} />
          <circle cx={40} cy={10} r={3} style={{ fill: "var(--fg)" }} />
          <circle cx={40} cy={34} r={3} style={{ fill: "var(--fg)" }} />
        </>
      ),
    },
  ];
  return (
    <div className="t4160-f8-strategier" role="img" aria-label="Fire strategier for farer: unngåelse, videresending, stans og prediksjon">
      <svg width={0} height={0} style={{ position: "absolute" }} aria-hidden="true">
        <defs>
          <marker id="f8-fs-pil" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M0,0 L10,5 L0,10 z" style={{ fill: "var(--fg)" }} />
          </marker>
        </defs>
      </svg>
      {strat.map(s => (
        <div key={s.tittel} className="t4160-f8-strategi">
          <svg viewBox="0 0 56 40" width={56} height={40} aria-hidden="true">{s.ikon}</svg>
          <strong>{s.tittel}</strong>
          <span className="t4160-f8-tekst-dempet">{s.tekst}</span>
        </div>
      ))}
    </div>
  );
}

// Stans på alle grenser mot prediksjon: én rad per instruksjon, en kolonne per sykel. Tomme ruter er bobler.
export function FigurStansPaaGrener() {
  const sykler = 8;
  const boble = { border: "1px dashed var(--muted)", color: "var(--muted)", background: "transparent" } as const;
  const rader: Array<{ navn: string; start: number; steg: Array<"IF" | "ID" | "EX" | "MEM" | "WB" | "boble"> }> = [
    { navn: "Beq", start: 1, steg: ["IF", "ID", "EX", "MEM", "WB"] },
    { navn: "Stans: add", start: 4, steg: ["IF", "ID", "EX", "MEM", "WB"] },
    { navn: "Perfekt prediksjon: add", start: 2, steg: ["IF", "ID", "EX", "MEM", "WB"] },
  ];
  return (
    <div className="t4160-f8-scroll">
      <div className="t4160-f8-grenrutenett" style={{ gridTemplateColumns: `minmax(160px, max-content) repeat(${sykler}, minmax(34px, 1fr))` }} role="table" aria-label="Samlebåndet med stans på hvert hopp, og med perfekt prediksjon">
        <span className="t4160-f7-celle t4160-f7-hode" role="columnheader">Instruksjon</span>
        {Array.from({ length: sykler }, (_, i) => (
          <span key={i} className="t4160-f7-celle t4160-f7-hode" role="columnheader">{i + 1}</span>
        ))}
        {rader.map(r => (
          <div key={r.navn} style={{ display: "contents" }}>
            <span className="t4160-f7-celle t4160-f7-instr" role="rowheader"><code>{r.navn}</code></span>
            {Array.from({ length: sykler }, (_, i) => {
              const k = i + 1 - r.start;
              const steg = k >= 0 && k < r.steg.length ? r.steg[k] : null;
              const bobleFør = r.navn.startsWith("Stans") && i + 1 >= 2 && i + 1 <= 3;
              const tekst = bobleFør ? "–" : steg;
              const stil = bobleFør ? boble : steg ? brikkeStil(STEG_ROLLE[steg as "IF"]) : undefined;
              return (
                <span key={i} className="t4160-f7-celle" role="cell">
                  {tekst && <span className="t4160-chip" style={stil}>{tekst}</span>}
                </span>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}

// CPI for samme hopp-andel og ulik straff. Søylene viser CPI, og regnestykket står under.
export function FigurCpi() {
  const eksempler = [
    { navn: "Ideelt", andel: 0, straff: 3, ekstra: "" },
    { navn: "10 % hopp, 2 sykler per hopp", andel: 0.1, straff: 3, ekstra: "" },
    { navn: "20 % hopp, 2 sykler per hopp", andel: 0.2, straff: 3, ekstra: "" },
    { navn: "20 % hopp, 4 sykler per hopp", andel: 0.2, straff: 5, ekstra: "" },
  ];
  const fmt = (x: number) => x.toFixed(1).replace(".", ",");
  return (
    <div className="t4160-f8-cpi" role="img" aria-label="Søylediagram for CPI: ideelt 1, 1,2, 1,4 og 1,8">
      {eksempler.map(e => {
        const cpi = e.andel === 0 ? 1 : e.andel * e.straff + (1 - e.andel) * 1;
        const prosent = Math.round((cpi - 1) * 100);
        return (
          <div key={e.navn} className="t4160-f8-cpi-kol">
            <strong className="t4160-f8-cpi-verdi">{fmt(cpi)}</strong>
            <div className="t4160-f8-cpi-stolpe" style={{ height: `${Math.round(cpi * 80)}px` }} />
            <span className="t4160-f8-cpi-navn">{e.navn}</span>
            <span className="t4160-f8-tekst-dempet">
              {e.andel === 0 ? "Alle instruksjoner: CPI = 1" : `${fmt(e.andel)} · ${e.straff} + ${fmt(1 - e.andel)} · 1 = ${fmt(cpi)}`}
            </span>
            {e.andel > 0 && <span className="t4160-f8-cpi-prosent">{prosent} % tregere enn ideelt</span>}
          </div>
        );
      })}
    </div>
  );
}

// Unntak og avbrudd skiller seg på kilden. Samlebåndet behandler dem likt.
export function FigurKildeUnntakAvbrudd() {
  const instr = rolleStil(ROLLE_FOR.instruksjon);
  const minne = rolleStil(ROLLE_FOR.minne);
  return (
    <div className="t4160-f8-kilder">
      <div className="t4160-f8-kilde" style={{ borderColor: instr.c }}>
        <strong>Unntak</strong>
        <span className="t4160-chip" style={brikkeStil(ROLLE_FOR.instruksjon)}>xxx xx, xx, xx</span>
        <span className="t4160-f8-tekst-dempet">Kilden er instruksjonen selv. Eksempel: en instruksjon som ikke er implementert.</span>
      </div>
      <div className="t4160-f8-kilde" style={{ borderColor: minne.c }}>
        <strong>Avbrudd</strong>
        <span className="t4160-chip" style={brikkeStil(ROLLE_FOR.minne)}>I/O</span>
        <span className="t4160-f8-tekst-dempet">Kilden er utenfor prosessoren. Eksempel: en tastatur- eller nettverkshendelse.</span>
      </div>
    </div>
  );
}

// Presist unntak: eldre instruksjoner er ferdige, og nyere er tømt. Tilstanden ser ut som i en maskin uten unntak.
export function FigurPresiseUnntak() {
  const ferdig = rolleStil(ROLLE_FOR.kilde);
  const rader = [
    { tekst: "add x3, x2, x1", status: "Fullført", stil: { background: ferdig.bg, borderColor: ferdig.c, color: ferdig.tekst } },
    { tekst: "add x6, x5, x4", status: "Fullført", stil: { background: ferdig.bg, borderColor: ferdig.c, color: ferdig.tekst } },
    { tekst: "xxx xx, xx, xx", status: "Unntak her: ikke-implementert", stil: { background: "transparent", borderColor: FEIL_FARGE, color: FEIL_FARGE } },
    { tekst: "sub x3, x2, x1", status: "Tømmes", stil: { background: "transparent", borderColor: "var(--muted)", color: "var(--muted)" } },
    { tekst: "sub x6, x5, x4", status: "Tømmes", stil: { background: "transparent", borderColor: "var(--muted)", color: "var(--muted)" } },
  ];
  return (
    <div className="t4160-f8-presise" role="img" aria-label="Presist unntak: to instruksjoner er fullført, unntaket skjer i den tredje, og de to siste tømmes">
      {rader.map(r => (
        <div key={r.tekst} className="t4160-f8-presise-rad">
          <code>{r.tekst}</code>
          <span className="t4160-chip" style={{ ...r.stil, border: `1px ${r.status === "Tømmes" ? "dashed" : "solid"} ${r.stil.borderColor}`, textDecoration: r.status === "Tømmes" ? "line-through" : undefined }}>{r.status}</span>
        </div>
      ))}
    </div>
  );
}
