import { useMemo, useState } from "react";
import { ROLLE_FOR, brikkeStil, INAKTIV_STIL, rolleStil } from "../shared/farger";
import {
  BOK_PROGRAM, BOK_START, D23_PROGRAM, D23_START, K25_PROGRAM, K26_PROGRAM, K26_START, KONTROLL_PROGRAM, LOAD_USE_PROGRAM,
  LOAD_USE_START, PRIORITET_PROGRAM, VIDERE_PROGRAM, VIDERE_START, avhengigheter, idealSykler, kilder, kjør, prediksjonsforlop, simuler,
  type Modus, type Prediksjon, type Resultat, type Spor, type Start, type Statisk,
} from "./lec8-logikk";
import { Diagram, Tegnforklaring } from "./lec8-visuelt";
import { FEIL_FARGE } from "./lec8-stil";
import { SimIntro } from "../shared/simulering";

// De seks simuleringene i forelesning 8. Alt regnes ut av lec8-logikk.ts, og det samme programmet gir samme tall
// i diagrammet, i tabellene og i eksamenskortene.

type Program = { navn: string; prog: Statisk[]; start: Start; tekst: string };

const PROGRAMMER: Record<"videre" | "k25" | "d23" | "bok" | "k26", Program> = {
  videre: { navn: "Videresending", prog: VIDERE_PROGRAM, start: VIDERE_START, tekst: "Tre instruksjoner med videresending" },
  k25: { navn: "K25", prog: K25_PROGRAM, start: {}, tekst: "K25 3: fem instruksjoner" },
  d23: { navn: "23D", prog: D23_PROGRAM, start: D23_START, tekst: "23D 4: add, sw, lw, sub" },
  bok: { navn: "Lærebok", prog: BOK_PROGRAM, start: BOK_START, tekst: "Lærebokeksempel 4.8" },
  k26: { navn: "K26", prog: K26_PROGRAM, start: K26_START, tekst: "K26 5: løkke, to iterasjoner og mer" },
};

type ProgramNavn = keyof typeof PROGRAMMER;

function ProgramValg({ valgt, onVelg, valg }: { valgt: ProgramNavn; onVelg: (p: ProgramNavn) => void; valg: ProgramNavn[] }) {
  return (
    <div className="t4160-sim-knapper" role="group" aria-label="Velg program">
      {valg.map(p => (
        <button key={p} type="button" className={`t4160-knapp${valgt === p ? " is-aktiv" : ""}`} aria-pressed={valgt === p} onClick={() => onVelg(p)}>
          {PROGRAMMER[p].tekst}
        </button>
      ))}
    </div>
  );
}

const nb = (x: number, desimaler = 0) => x.toLocaleString("nb-NO", { minimumFractionDigits: desimaler, maximumFractionDigits: desimaler });

function Programliste({ prog }: { prog: Statisk[] }) {
  return (
    <ol className="t4160-f8-program" aria-label="Instruksjonene i programmet">
      {prog.map((p, i) => <li key={i}><code>I{i + 1}</code> {p.tekst}</li>)}
    </ol>
  );
}

// ---- Simulering 1: avhengigheter i programmet ----

export function SimDatafarer() {
  const [valgt, setValgt] = useState<ProgramNavn>("k25");
  const p = PROGRAMMER[valgt];
  const spor = useMemo(() => kjør(p.prog, p.start), [p]);
  const avh = avhengigheter(spor.dyn);

  return (
    <div className="t4160-sim t4160-f8-sim">
      <SimIntro eksempel={"Avhengigheter i et program: hvilke instruksjoner som leser et register før det er skrevet."} gitt={"Programmet du velger: K25 oppgave 3, 23D oppgave 4, eller lærebokeksempel 4.8."} finn={"Hvilke par av instruksjoner som gir en datafare, og hvor langt fra hverandre de står."} />
      <div className="t4160-sim-kontroll">
        <ProgramValg valgt={valgt} onVelg={setValgt} valg={["k25", "d23", "bok"]} />
        <Programliste prog={p.prog} />
        <p className="t4160-sim-merk">
          Hver avhengighet er et par: en instruksjon skriver et register, og en senere leser det. Avstanden er antall instruksjoner mellom dem. Med avstand 3 eller mer skriver registerfila før lesingen, så det er ingen fare.
        </p>
        {avh.length === 0 ? <p>Ingen avhengigheter i dette programmet.</p> : (
          <table className="t4160-tabell t4160-f8-tabell">
            <thead><tr><th>Produsent</th><th>Konsument</th><th>Register</th><th>Avstand</th><th>Type</th><th>Fare uten håndtering?</th></tr></thead>
            <tbody>
              {avh.map((a, n) => (
                <tr key={n}>
                  <td>I{a.fra + 1}{a.lastBruk ? " (lw)" : ""}</td>
                  <td>I{a.til + 1}</td>
                  <td><code>x{a.reg}</code>{a.operander === 2 ? " (begge operander)" : ""}</td>
                  <td>{a.avstand}</td>
                  <td>{a.lastBruk ? "load-use" : "dataavhengighet"}</td>
                  <td>{a.avstand <= 2 ? <strong>Ja</strong> : "Nei"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
        <p className="t4160-sim-merk">
          x0 er alltid 0 og skrives ikke, så en avhengighet på x0 er ikke en fare. Simuleringen teller bare avhengigheter fra register som skrives.
        </p>
      </div>
    </div>
  );
}

// ---- Simulering 2: uten videresending, med stans og med videresending ----

const MODUS_TEKST: Record<Modus, string> = {
  ingen: "Uten håndtering (ikke riktig)",
  stans: "Bare stans (hazard detection)",
  videresending: "Videresending og stans for load-use",
};

export function SimMetoder() {
  const [valgt, setValgt] = useState<ProgramNavn>("d23");
  const [modus, setModus] = useState<Modus>("videresending");
  const p = PROGRAMMER[valgt];
  const spor = useMemo(() => kjør(p.prog, p.start), [p]);
  const sim: Record<Modus, Resultat> = useMemo(() => ({
    ingen: simuler(spor, { modus: "ingen", lesing: "ID", prediksjon: "ikke-tatt" }),
    stans: simuler(spor, { modus: "stans", lesing: "ID", prediksjon: "ikke-tatt" }),
    videresending: simuler(spor, { modus: "videresending", lesing: "ID", prediksjon: "ikke-tatt" }),
  }), [spor]);
  const r = sim[modus];
  const base = sim.stans.sykler;
  const speedup = base / r.sykler;

  return (
    <div className="t4160-sim t4160-f8-sim">
      <SimIntro eksempel={"Samme program uten videresending, med stans og med videresending."} gitt={"Programmet du velger: 23D oppgave 4, K25 oppgave 3, lærebokeksempel 4.8 eller K26 oppgave 5."} finn={"Hvor mange sykler hver metode bruker, og om resultatet blir riktig."} />
      <div className="t4160-sim-kontroll">
        <ProgramValg valgt={valgt} onVelg={setValgt} valg={["d23", "k25", "bok", "k26"]} />
        <div className="t4160-sim-knapper" role="group" aria-label="Velg metode">
          {(Object.keys(MODUS_TEKST) as Modus[]).map(m => (
            <button key={m} type="button" className={`t4160-knapp${modus === m ? " is-aktiv" : ""}`} aria-pressed={modus === m} onClick={() => setModus(m)}>
              {MODUS_TEKST[m]}
            </button>
          ))}
        </div>

        <div className="t4160-f8-nokkel" aria-live="polite">
          <div><span>Sykler</span><strong>{nb(r.sykler)}</strong></div>
          <div><span>Stanssykler</span><strong>{nb(r.stallSum)}</strong></div>
          <div><span>CPI</span><strong>{nb(r.cpi, 2)}</strong></div>
          <div><span>Speedup mot «bare stans»</span><strong>{nb(speedup, 2)}</strong></div>
          <div><span>Feil verdier</span><strong>{nb(r.feilKilder)}</strong></div>
        </div>

        <Diagram sim={r} etikett={`Samlebåndsdiagram, ${MODUS_TEKST[modus]}`} />
        <Tegnforklaring />

        <p className="t4160-sim-merk">
          Ideelt, uten farer, er det n + 4 = {nb(idealSykler(r.n))} sykler for {nb(r.n)} instruksjoner. Forskjellen er stansene.
          {modus === "ingen" && r.feilKilder > 0 && " Uten håndtering leser noen instruksjoner gamle verdier, så svaret blir feil."}
        </p>
      </div>
    </div>
  );
}

// ---- Simulering 3: videresendingsenheten i datastien ----

const PRIORITET_TEKST = "Når to instruksjoner skriver samme register, skal den nyeste verdien brukes. EX/MEM er nyere enn MEM/WB.";

const PRIORITET_START: Start = {};

export function SimVideresending({ forvalgt = "d23" }: { forvalgt?: ProgramNavn } = {}) {
  const [valgt, setValgt] = useState<ProgramNavn | "prioritet">(forvalgt);
  const [k, setK] = useState(1);
  const prog: Statisk[] = valgt === "prioritet" ? PRIORITET_PROGRAM : PROGRAMMER[valgt].prog;
  const start: Start = valgt === "prioritet" ? PRIORITET_START : PROGRAMMER[valgt].start;
  const spor = useMemo(() => kjør(prog, start), [prog, start]);
  const sim = useMemo(() => simuler(spor, { modus: "videresending", lesing: "ID" }), [spor]);
  const kk = Math.min(k, spor.dyn.length - 1);
  const rad = sim.rader.find(x => x.k === kk);
  const dyn = spor.dyn[kk];
  const kildeA = rad?.kilder.find(x => x.reg === dyn.rs1);
  const kildeB = dyn.rs2 !== undefined && kilder(dyn).includes(dyn.rs2) ? rad?.kilder.find(x => x.reg === dyn.rs2) : undefined;

  const valgListe: ProgramNavn[] = forvalgt === "videre" ? ["videre", "d23", "k25", "bok"] : ["d23", "k25", "bok"];

  const velg = (v: ProgramNavn | "prioritet") => {
    setValgt(v);
    setK(1);
  };

  return (
    <div className="t4160-sim t4160-f8-sim">
      <SimIntro eksempel={"Videresendingsenheten velger hvor verdien kommer fra: EX/MEM, MEM/WB eller registerfila."} gitt={"Programmet du velger: 23D oppgave 4, K25 oppgave 3, lærebokeksempel 4.8, eller eksemplet med prioritet."} finn={"ForwardA og ForwardB i hvert steg, og hvilken kilde verdien kommer fra."} />
      <div className="t4160-sim-kontroll">
        <div className="t4160-sim-knapper" role="group" aria-label="Velg program">
          {valgListe.map(p => (
            <button key={p} type="button" className={`t4160-knapp${valgt === p ? " is-aktiv" : ""}`} aria-pressed={valgt === p} onClick={() => velg(p)}>{PROGRAMMER[p].tekst}</button>
          ))}
          <button type="button" className={`t4160-knapp${valgt === "prioritet" ? " is-aktiv" : ""}`} aria-pressed={valgt === "prioritet"} onClick={() => velg("prioritet")}>To skrivinger til x1</button>
        </div>
        <div className="t4160-sim-knapper" role="group" aria-label="Velg instruksjon">
          {spor.dyn.map((d, i) => (
            <button key={i} type="button" className={`t4160-knapp${kk === i ? " is-aktiv" : ""}`} aria-pressed={kk === i} onClick={() => setK(i)}>
              I{i + 1}: {d.tekst}
            </button>
          ))}
        </div>

        {valgt === "prioritet" && <p className="t4160-sim-merk">{PRIORITET_TEKST}</p>}
        <div className="t4160-f8-mux-rad" aria-live="polite">
          <MuxBoks navn="ForwardA" rs={dyn.rs1} kilde={kildeA} />
          {kildeB && <MuxBoks navn="ForwardB" rs={dyn.rs2} kilde={kildeB} />}
        </div>
        <p className="t4160-f8-status">
          {kildeA || kildeB
            ? `I${kk + 1} (${dyn.tekst}) leser ${[kildeA, kildeB].filter(Boolean).map(x => kildeTekst(x!)).join(", og ")}.`
            : `I${kk + 1} leser ikke et register som er skrevet av en tidligere instruksjon.`}
        </p>
        <p className="t4160-sim-merk">
          Forwarding-enheten sammenligner rd i EX/MEM og MEM/WB med rs1 og rs2 i EX. EX/MEM får prioritet, fordi den er den nyeste. Verdien fra et lw er først klar i MEM/WB, så der må samlebåndet stanse først.
        </p>
      </div>
    </div>
  );
}

function kildeTekst(k: { reg: number; fra: string; fraK: number | null; verdi: number }): string {
  if (k.fra === "register" || k.fra === "ingen skriving") return `x${k.reg} = ${k.verdi} fra registerfila`;
  return `x${k.reg} = ${k.verdi} fra I${(k.fraK ?? 0) + 1} via ${k.fra}`;
}

function MuxBoks({ navn, rs, kilde }: { navn: string; rs: number | undefined; kilde: { reg: number; fra: string; fraK: number | null; verdi: number; forventet: number; feil: boolean } | undefined }) {
  const valg: { kode: string; tekst: string; fra: string }[] = [
    { kode: "00", tekst: "Registerfila", fra: "register" },
    { kode: "10", tekst: "EX/MEM", fra: "EX/MEM" },
    { kode: "01", tekst: "MEM/WB", fra: "MEM/WB" },
  ];
  const aktiv = kilde ? (kilde.fra === "EX/MEM" ? "10" : kilde.fra === "MEM/WB" ? "01" : "00") : "00";
  return (
    <div className="t4160-f8-mux">
      <strong className="t4160-f8-mux-tittel">{navn}{rs !== undefined ? ` (x${rs})` : ""}</strong>
      <ul>
        {valg.map(v => (
          <li key={v.kode} style={v.kode === aktiv ? brikkeStil(ROLLE_FOR.kilde) : INAKTIV_STIL} className="t4160-f8-mux-valg">
            <code>{v.kode}</code> {v.tekst} {v.kode === aktiv && <span className="t4160-f8-tekst-dempet">· valgt</span>}
          </li>
        ))}
      </ul>
      {kilde && <p className="t4160-f8-tekst-dempet">Verdien som ALU får: {kilde.verdi}{kilde.feil ? " (feil)" : ""}</p>}
    </div>
  );
}

// ---- Simulering 4: load-use med stans, boble og kontrollsignaler ----

const LOAD_USE_VARIANTER: Record<"direkte" | "mellom", { tekst: string; prog: Statisk[]; start: Start }> = {
  direkte: { tekst: "lw direkte etterfulgt av avhengig add", prog: LOAD_USE_PROGRAM, start: LOAD_USE_START },
  mellom: {
    tekst: "lw, en uavhengig instruksjon, så avhengig add",
    prog: [
      LOAD_USE_PROGRAM[0],
      { adresse: "m", op: "addi", tekst: "addi x9, x0, 1", rd: 9, rs1: 0, imm: 1 },
      LOAD_USE_PROGRAM[1],
    ],
    start: LOAD_USE_START,
  },
};

export function SimLoadUse() {
  const [valgt, setValgt] = useState<"direkte" | "mellom">("direkte");
  const [sykel, setSykel] = useState(4);
  const v = LOAD_USE_VARIANTER[valgt];
  const sim = useMemo(() => simuler(kjør(v.prog, v.start), { modus: "videresending", lesing: "ID" }), [v]);
  const stansSykler = sim.rader.flatMap(r => r.celler.filter(c => c.s === "S").map(c => ({ c: c.c, k: r.k })));
  const iStans = stansSykler.some(x => x.c === sykel);
  const rader = sim.rader.filter(r => r.k !== null);
  const maks = sim.sykler;
  const aktivSykel = Math.min(sykel, maks);

  return (
    <div className="t4160-sim t4160-f8-sim">
      <SimIntro eksempel={"En lw etterfulgt av en add som bruker resultatet. Videresending alene er ikke nok her."} gitt={"Eksempelet med lw og add, valgt i simuleringen. Egen illustrasjon, ikke eksamensoppgave."} finn={"Hvilken sykel samlebåndet stanser, og når verdien er klar."} />
      <div className="t4160-sim-kontroll">
        <div className="t4160-sim-knapper" role="group" aria-label="Velg program">
          {(["direkte", "mellom"] as const).map(n => (
            <button key={n} type="button" className={`t4160-knapp${valgt === n ? " is-aktiv" : ""}`} aria-pressed={valgt === n} onClick={() => { setValgt(n); setSykel(4); }}>{LOAD_USE_VARIANTER[n].tekst}</button>
          ))}
        </div>
        <div className="t4160-sim-rad">
          <button type="button" className="t4160-knapp" onClick={() => setSykel(s => Math.max(1, s - 1))} disabled={aktivSykel <= 1}>Forrige</button>
          <button type="button" className="t4160-knapp" onClick={() => setSykel(s => Math.min(maks, s + 1))} disabled={aktivSykel >= maks}>Neste</button>
          <button type="button" className="t4160-knapp" onClick={() => setSykel(1)} disabled={aktivSykel <= 1}>Nullstill</button>
          <span className="t4160-knapp-etikett">Sykel {aktivSykel} av {maks}</span>
        </div>
        <Diagram sim={sim} sykel={aktivSykel} etikett="Load-use i samlebåndsdiagram" />
        <Tegnforklaring />
        <div className="t4160-f8-status" aria-live="polite">
          <p><strong>Sykel {aktivSykel}:</strong> {iStans
            ? "Hazard detection-enheten oppdager at konsumenten i ID leser et register som lw ikke har lest ferdig ennå."
            : "ingen stans i denne sykelen."}</p>
          {iStans && (
            <table className="t4160-tabell t4160-f8-tabell">
              <thead><tr><th>Signal</th><th>Verdi</th><th>Virkning</th></tr></thead>
              <tbody>
                <tr><td>PCWrite</td><td>0</td><td>PC holdes, så neste instruksjon hentes ikke fram ennå</td></tr>
                <tr><td>IF/IDWrite</td><td>0</td><td>IF/ID-registeret holder den samme instruksjonen</td></tr>
                <tr><td>Kontrollsignaler i ID/EX</td><td>0</td><td>Boblen går til EX, og RegWrite, MemRead, MemWrite og Branch er 0</td></tr>
              </tbody>
            </table>
          )}
        </div>
        <p className="t4160-sim-merk">
          Verdien fra lw er først klar i MEM/WB, så konsumenten må vente én sykel. Med én instruksjon mellom er verdien klar i tide, og det er ingen stans. Velg en sykel for å se hva hazard detection gjør.
        </p>
        <details className="t4160-utvidelse lec-fold">
          <summary>Hvilke instruksjoner er i hvert steg i sykel {aktivSykel}?</summary>
          <ul>
            {rader.map(r => {
              const cel = r.celler.find(c => c.c === aktivSykel);
              return <li key={r.navn}>{r.navn}: {cel ? cel.s : "–"} · {r.tekst}</li>;
            })}
          </ul>
        </details>
      </div>
    </div>
  );
}

// ---- Simulering 5: kontrollfarer, flush og konsekvensen for sykler ----

export function SimKontrollfare() {
  const [tatt, setTatt] = useState(true);
  const [prediksjon, setPrediksjon] = useState<Prediksjon>("ikke-tatt");
  const spor: Spor = useMemo(() => kjør(KONTROLL_PROGRAM, { regs: { 1: tatt ? 1 : 0 } }), [tatt]);
  const sim = useMemo(() => simuler(spor, { modus: "videresending", lesing: "ID", prediksjon, start2bit: 0 }), [spor, prediksjon]);

  return (
    <div className="t4160-sim t4160-f8-sim">
      <SimIntro eksempel={"Et betinget hopp. Feil prediksjon gir flush av instruksjonene som ble hentet for tidlig."} gitt={"Om hoppet tas, valgt i simuleringen. Egen illustrasjon, ikke eksamensoppgave."} finn={"Hvilke instruksjoner som fjernes, og hvor mange sykler feil prediksjon koster."} />
      <div className="t4160-sim-kontroll">
        <div className="t4160-sim-knapper" role="group" aria-label="Utfall av grenen">
          <button type="button" className={`t4160-knapp${tatt ? " is-aktiv" : ""}`} aria-pressed={tatt} onClick={() => setTatt(true)}>Grenen er tatt</button>
          <button type="button" className={`t4160-knapp${!tatt ? " is-aktiv" : ""}`} aria-pressed={!tatt} onClick={() => setTatt(false)}>Grenen er ikke tatt</button>
        </div>
        <div className="t4160-sim-knapper" role="group" aria-label="Velg prediksjon">
          {(["ikke-tatt", "1-bit", "2-bit"] as Prediksjon[]).map(p => (
            <button key={p} type="button" className={`t4160-knapp${prediksjon === p ? " is-aktiv" : ""}`} aria-pressed={prediksjon === p} onClick={() => setPrediksjon(p)}>
              {p === "ikke-tatt" ? "Predict not taken" : p === "1-bit" ? "1-bit prediksjon" : "2-bit prediksjon"}
            </button>
          ))}
        </div>
        <Programliste prog={KONTROLL_PROGRAM} />
        <div className="t4160-f8-nokkel" aria-live="polite">
          <div><span>Sykler</span><strong>{nb(sim.sykler)}</strong></div>
          <div><span>Tømte plasser (flush)</span><strong>{nb(sim.flush)}</strong></div>
          <div><span>Prediksjon</span><strong>{sim.prediksjoner[0] ? (sim.prediksjoner[0].riktig ? "Riktig" : "Feil") : "–"}</strong></div>
        </div>
        <Diagram sim={sim} etikett="Kontrollfare i samlebåndsdiagram" />
        <Tegnforklaring />
        <p className="t4160-sim-merk">
          Grenen avgjøres i EX. Hvis prediksjonen er feil, tømmes de to instruksjonene som er hentet etter grenen. Den korrekte instruksjonen hentes i sykelen etter EX. Riktig prediksjon gir ingen tapte sykler.
        </p>
      </div>
    </div>
  );
}

// ---- Simulering 6: 1-bit og 2-bit prediksjon med redigerbar sekvens ----

// Tilstandsdiagrammet for prediktoren, tegnet som i læreboken og forelesningen. Tilstand 3 og 2 forutsier tatt, 1 og 0 forutsier ikke tatt.
// Tilstandene 3 og 0 er «sterke». En feil fra en sterk tilstand flytter bare til en svak tilstand, og prediksjonen endres først ved neste feil.
function FigurTilstander({ p, aktiv }: { p: "1-bit" | "2-bit"; aktiv: number | null }) {
  const linje = { stroke: "var(--muted)", strokeWidth: 1.6, fill: "none" } as const;
  const node = (s: number, cx: number, cy: number, tittel: string, under: string) => {
    const på = aktiv === s;
    const st = rolleStil(ROLLE_FOR.valg);
    return (
      <g key={s}>
        <ellipse cx={cx} cy={cy} rx={84} ry={36} fill={på ? st.bg : "var(--surface)"} stroke={på ? st.c : "var(--line)"} strokeWidth={på ? 2.5 : 1.5} />
        <text x={cx} y={cy - 4} textAnchor="middle" style={{ fill: på ? st.tekst : "var(--fg)", fontSize: 14, fontWeight: 600 }}>{tittel}</text>
        <text x={cx} y={cy + 14} textAnchor="middle" style={{ fill: på ? st.tekst : "var(--muted)", fontSize: 11 }}>{under}</text>
      </g>
    );
  };
  const etikett = (x: number, y: number, tekst: string, anker: "middle" | "end" | "start" = "middle") => (
    <text x={x} y={y} textAnchor={anker} style={{ fill: "var(--fg)", fontSize: 12, fontWeight: 600 }}>{tekst}</text>
  );
  return (
    <svg viewBox="0 0 520 310" role="img" className="t4160-f8-svg" style={{ width: "100%", maxWidth: 520, height: "auto" }}>
      <defs>
        <marker id="f8-tilst-pil" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" fill="var(--muted)" />
        </marker>
      </defs>
      {p === "2-bit" ? (
        <>
          {node(3, 130, 90, "3 · sterk", "forutsier tatt")}
          {node(2, 390, 90, "2 · svak", "forutsier tatt")}
          {node(1, 390, 230, "1 · svak", "forutsier ikke tatt")}
          {node(0, 130, 230, "0 · sterk", "forutsier ikke tatt")}
          <path d="M100,56 C100,14 160,14 160,56" style={linje} markerEnd="url(#f8-tilst-pil)" />
          {etikett(130, 16, "T")}
          <path d="M214,82 H304" style={linje} markerEnd="url(#f8-tilst-pil)" />
          {etikett(259, 74, "N")}
          <path d="M304,98 H214" style={linje} markerEnd="url(#f8-tilst-pil)" />
          {etikett(259, 114, "T")}
          <path d="M380,126 V192" style={linje} markerEnd="url(#f8-tilst-pil)" />
          {etikett(360, 165, "N", "end")}
          <path d="M400,192 V126" style={linje} markerEnd="url(#f8-tilst-pil)" />
          {etikett(420, 165, "T", "start")}
          <path d="M304,214 H214" style={linje} markerEnd="url(#f8-tilst-pil)" />
          {etikett(259, 208, "N")}
          <path d="M214,246 H304" style={linje} markerEnd="url(#f8-tilst-pil)" />
          {etikett(259, 262, "T")}
          <path d="M100,264 C100,306 160,306 160,264" style={linje} markerEnd="url(#f8-tilst-pil)" />
          {etikett(130, 302, "N")}
        </>
      ) : (
        <>
          {node(0, 130, 150, "0 · ikke tatt", "forutsier ikke tatt")}
          {node(1, 390, 150, "1 · tatt", "forutsier tatt")}
          <path d="M214,140 H304" style={linje} markerEnd="url(#f8-tilst-pil)" />
          {etikett(259, 134, "T")}
          <path d="M304,160 H214" style={linje} markerEnd="url(#f8-tilst-pil)" />
          {etikett(259, 178, "N")}
          <path d="M360,114 C360,74 420,74 420,114" style={linje} markerEnd="url(#f8-tilst-pil)" />
          {etikett(390, 70, "T")}
          <path d="M100,186 C100,226 160,226 160,186" style={linje} markerEnd="url(#f8-tilst-pil)" />
          {etikett(130, 240, "N")}
        </>
      )}
    </svg>
  );
}

export function SimPrediksjon() {
  const [sekvens, setSekvens] = useState<boolean[]>([true, true, true, false, true, true, false]);
  const [p, setP] = useState<"1-bit" | "2-bit">("2-bit");
  const [start, setStart] = useState<0 | 1 | 2 | 3>(0);
  const forlop = prediksjonsforlop(sekvens, p, start);
  const riktige = forlop.filter(f => f.riktig).length;
  const feil = forlop.length - riktige;
  const siste = forlop[forlop.length - 1];

  const sett = (i: number, tatt: boolean) => setSekvens(s => s.map((x, n) => (n === i ? tatt : x)));
  const legg = () => sekvens.length < 16 && setSekvens(s => [...s, true]);
  const fjern = () => sekvens.length > 1 && setSekvens(s => s.slice(0, -1));

  return (
    <div className="t4160-sim t4160-f8-sim">
      <SimIntro eksempel={"Prediksjon av hopp med en 1-bit og en 2-bit prediktor over en sekvens av hopp."} gitt={"Sekvensen av tatt og ikke tatt, som du kan redigere. Startverdien er valgt i simuleringen. Egen illustrasjon."} finn={"Hvor mange prediksjoner som er riktige, og hvordan tilstanden endrer seg."} />
      <div className="t4160-sim-kontroll">
        <div className="t4160-sim-knapper" role="group" aria-label="Velg prediktor">
          <button type="button" className={`t4160-knapp${p === "1-bit" ? " is-aktiv" : ""}`} aria-pressed={p === "1-bit"} onClick={() => { setP("1-bit"); setStart(0); }}>1-bit</button>
          <button type="button" className={`t4160-knapp${p === "2-bit" ? " is-aktiv" : ""}`} aria-pressed={p === "2-bit"} onClick={() => setP("2-bit")}>2-bit</button>
          <label className="t4160-sim-felt">
            Starttilstand
            <select value={start} disabled={p === "1-bit"} onChange={e => setStart(Number(e.target.value) as 0 | 1 | 2 | 3)}>
              {[0, 1, 2, 3].map(s => <option key={s} value={s}>{s}</option>)}
            </select>
          </label>
          <button type="button" className="t4160-knapp" onClick={legg} disabled={sekvens.length >= 16}>+ legg til gren</button>
          <button type="button" className="t4160-knapp" onClick={fjern} disabled={sekvens.length <= 1}>− fjern siste</button>
        </div>

        <div className="t4160-f8-sekvens" role="group" aria-label="Utfall for hver gren">
          {sekvens.map((tatt, i) => (
            <button key={i} type="button" className="t4160-knapp t4160-f8-bit" aria-label={`Gren ${i + 1}: ${tatt ? "tatt" : "ikke tatt"}. Trykk for å bytte.`} onClick={() => sett(i, !tatt)} style={tatt ? brikkeStil(ROLLE_FOR.verdi) : INAKTIV_STIL}>
              <span className="t4160-f8-tekst-dempet">{i + 1}</span> {tatt ? "T" : "N"}
            </button>
          ))}
        </div>

        <figure className="t4160-f8-tilstandsfigur" aria-label={p === "1-bit" ? "Tilstandsdiagram for 1-bit prediktor" : "Tilstandsdiagram for 2-bit prediktor med fire tilstander"}>
          <FigurTilstander p={p} aktiv={siste ? siste.etter : null} />
        </figure>
        <p className="t4160-sim-merk">
          {p === "1-bit"
            ? "1-bit lagrer bare forrige utfall. Den bytter prediksjon etter hver feil, så en løkke med hopp tilbake gir to feil per utgang."
            : "2-bit krever to feil på rad før prediksjonen endrer seg. Tilstand 0 og 1 forutsier ikke tatt, og 2 og 3 forutsier tatt. Tilstanden holdes mellom 0 og 3."}
        </p>

        <table className="t4160-tabell t4160-f8-tabell" aria-live="polite">
          <thead><tr><th>Gren</th><th>Utfall</th><th>Prediksjon</th><th>Riktig?</th><th>Tilstand før</th><th>Tilstand etter</th></tr></thead>
          <tbody>
            {forlop.map(f => (
              <tr key={f.steg}>
                <td>{f.steg}</td>
                <td>{f.tatt ? "tatt" : "ikke tatt"}</td>
                <td>{f.predikert ? "tatt" : "ikke tatt"}</td>
                <td>{f.riktig ? <span className="t4160-chip" style={brikkeStil(ROLLE_FOR.kilde)}>Riktig</span> : <span className="t4160-chip" style={{ border: `1px solid ${FEIL_FARGE}`, color: FEIL_FARGE, background: "transparent", fontWeight: 600 }}>Feil</span>}</td>
                <td>{f.før}</td>
                <td>{f.etter}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="t4160-f8-nokkel">
          <span>Riktige: <strong>{nb(riktige)}</strong></span> <span>Feil: <strong>{nb(feil)}</strong></span> <span>Treffsikkerhet: <strong>{nb((riktige / forlop.length) * 100, 0)} %</strong></span>
        </p>
      </div>
    </div>
  );
}
