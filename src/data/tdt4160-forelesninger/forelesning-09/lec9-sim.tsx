import { useMemo, useState } from "react";
import { FIRE_EKSEMPEL, REN_EKSEMPEL, SPEK_KORREKT, SPEK_SPOR, SUPER_EKSEMPEL, UNNTAK_EKSEMPEL, kjorUtforelse, lokkeSpor, omdop, speedup, statiskeAvh, tilstandVed, type Instr, type Resultat, type Tilstand, registerEtter } from "./lec9-logikk";
import { tilstandTekst } from "./lec9-stil";
import { AvhengighetsListe, FigurAvhengigheter, KodeTekst, Tegnforklaring, Tidslinje } from "./lec9-visuelt";
import { SimIntro } from "../shared/simulering";

// Simuleringene i forelesning 9. Alt regnes ut av lec9-logikk.ts, og samme kjøring gir samme tall i tidslinjen,
// i oppsummeringen og i eksamenskortene. Knappene for syklus ligger over tidslinjen, slik at de ikke flytter seg.

// Knapper og glidebryter for klokkesyklus. `t` er den aktive syklusen (1-basert).
function Stegkontroll({ t, maks, sett }: { t: number; maks: number; sett: (n: number) => void }) {
  return (
    <div className="t4160-f9-steg" role="group" aria-label="Velg klokkesyklus">
      <button type="button" className="t4160-knapp" onClick={() => sett(Math.max(1, t - 1))} disabled={t <= 1}>Forrige</button>
      <span className="t4160-f9-steg-tekst" aria-live="polite">Syklus {t} av {maks}</span>
      <button type="button" className="t4160-knapp" onClick={() => sett(Math.min(maks, t + 1))} disabled={t >= maks}>Neste</button>
      <button type="button" className="t4160-knapp" onClick={() => sett(1)} disabled={t <= 1}>Nullstill</button>
      <input
        type="range" min={1} max={maks} value={t} onChange={e => sett(Number(e.target.value))}
        aria-label="Klokkesyklus" className="t4160-f9-glider"
      />
    </div>
  );
}

// Hvorfor en instruksjon er i den tilstanden den er i, med tall fra kjøringen.
function forklaring(r: Resultat, k: number, t: number): string {
  const s: Tilstand = tilstandVed(r, k, t);
  if (s === "") return "";
  if (s === "I") return "Hentes i denne syklusen.";
  if (s === "D") return "Sendes videre (dispatch) til ROB og issue buffer, slik at den får en plass i rekkefølgen.";
  if (s === "V") {
    const venter = venterPaa(r, k, t);
    return venter.length ? `Venter på ${venter.join(", ")}.` : "Venter på en operand.";
  }
  if (s === "R") return "Har operandene, men enheten eller bredden er opptatt.";
  if (s === "E") return `Utføres. Verdien er klar etter syklus ${r.slutt[k]}.`;
  if (s === "F") return `Ferdig etter syklus ${r.slutt[k]}, men venter på at eldre instruksjoner fullføres først.`;
  if (s === "C") return "Fullført og skrevet. Den eldste i ROB fullføres først.";
  if (s === "U") return "Gir et unntak. Denne instruksjonen fullføres ikke, og alt etter den tømmes.";
  if (s === "X") return "Forkastet. Den var på feil sti eller etter et unntak.";
  return tilstandTekst(s);
}

// Produsentene som denne instruksjonen venter på i syklus t: de som ikke er ferdige ennå.
function venterPaa(r: Resultat, k: number, t: number): string[] {
  const ut: string[] = [];
  const j = r.instr[k];
  for (const reg of j.kilder) {
    for (let i = r.rekkefolge.indexOf(k) - 1; i >= 0; i--) {
      const p = r.rekkefolge[i];
      if (r.instr[p].rd === reg) {
        const slutt = r.slutt[p];
        if (slutt !== null && slutt >= t) ut.push(`${r.instr[p].id} (${reg})`);
        break;
      }
    }
  }
  return ut;
}

// Liste over hva som skjer i den valgte syklusen. Den gjør tidslinjen lesbar uten å måtte lese hver celle.
function NaaListe({ r, t }: { r: Resultat; t: number }) {
  const rader = r.rekkefolge.filter(k => tilstandVed(r, k, t) !== "");
  if (rader.length === 0) return <p className="t4160-merk">Ingen instruksjoner er i gang i syklus {t}.</p>;
  return (
    <ul className="t4160-f9-naa" aria-label={`Hva skjer i syklus ${t}`}>
      {rader.map(k => (
        <li key={k}>
          <strong>{r.instr[k].id}</strong> <KodeTekst j={r.instr[k]} />: {forklaring(r, k, t)}
        </li>
      ))}
    </ul>
  );
}

// Registerverdiene som er committet etter syklus t. Startverdiene er 0, og bare committede instruksjoner teller.
function Registerverdier({ r, t }: { r: Resultat; t: number }) {
  const v = registerEtter(r, undefined, t);
  const skrevet = Object.keys(v).filter(k => k !== "x0" && v[k] !== 0).sort();
  if (skrevet.length === 0) {
    return <p className="t4160-merk">Ingen registerverdier er committet ennå. Alle registrene har startverdi 0.</p>;
  }
  return (
    <dl className="t4160-f9-oppsummering" aria-label="Registerverdier etter commit">
      {skrevet.map(k => <div key={k}><dt>{k}</dt><dd>{v[k]}</dd></div>)}
    </dl>
  );
}

function desimal(n: number): string {
  return n.toFixed(2).replace(".", ",");
}

// ---- 1. Superskalar: samme program med én og to instruksjoner per syklus, side om side ----

const SKALAR = kjorUtforelse({ modus: "i-rekkefolge", bredde: 1, spor: SUPER_EKSEMPEL });
const SUPERSKALAR = kjorUtforelse({ modus: "i-rekkefolge", bredde: 2, enheter: { alu: 2, mem: 1 }, spor: SUPER_EKSEMPEL });

export function SimSuperskalar() {
  const maks = Math.max(SKALAR.sykler, SUPERSKALAR.sykler);
  const [t, setT] = useState(1);
  const aktiv = Math.min(t, maks);
  return (
    <div className="t4160-f9-sim">
      <SimIntro eksempel={"Samme program med én og to instruksjoner per syklus, side om side."} gitt={"Programmet og startverdiene i simuleringen. Egen illustrasjon, ikke eksamensoppgave."} finn={"Antall sykler for hver variant, og hvor mye to instruksjoner per syklus gir."} />
      <p className="t4160-merk">Programmet er det samme i begge tilfellene. Bare antallet instruksjoner som kan starte per syklus endres.</p>
      <Stegkontroll t={aktiv} maks={maks} sett={setT} />
      <h4>Skalar: én instruksjon per syklus</h4>
      <Tidslinje r={SKALAR} vis={aktiv} etikett="Skalar: én instruksjon per syklus" />
      <h4>Superskalar: to instruksjoner per syklus, med to ALU-er</h4>
      <Tidslinje r={SUPERSKALAR} vis={aktiv} etikett="Superskalar: to instruksjoner per syklus" />
      <Tegnforklaring vis={["I", "D", "V", "R", "E", "F", "C"]} />
      <table className="t4160-tabell">
        <thead><tr><th>Prosessor</th><th>Sykler</th><th>IPC</th><th>CPI</th></tr></thead>
        <tbody>
          <tr><td>Skalar</td><td>{SKALAR.sykler}</td><td>{desimal(SKALAR.ipc)}</td><td>{desimal(SKALAR.cpi)}</td></tr>
          <tr><td>Superskalar</td><td>{SUPERSKALAR.sykler}</td><td>{desimal(SUPERSKALAR.ipc)}</td><td>{desimal(SUPERSKALAR.cpi)}</td></tr>
        </tbody>
      </table>
      <p>
        Med to per syklus blir det {SUPERSKALAR.sykler} sykler mot {SKALAR.sykler} med én per syklus. Speedup er
        {" "}<strong>{desimal(speedup(SKALAR.sykler, SUPERSKALAR.sykler))}</strong>. Den er ikke 2, fordi I5 og I6 må vente på
        at I1 til I4 er ferdige, og fordi oppstart og siste fullføring tar tid.
      </p>
    </div>
  );
}

// ---- 2. I-rekkefølge og ut-av-rekkefølge på samme sekvens, side om side ----

const UTFORELSE_PROGRAM: Record<"fire" | "lokke", { navn: string; spor: Instr[] }> = {
  fire: { navn: "Fire instruksjoner", spor: FIRE_EKSEMPEL },
  lokke: { navn: "Løkke, to iterasjoner", spor: lokkeSpor(2) },
};

export function SimUtforelse() {
  const [program, setProgram] = useState<"fire" | "lokke">("fire");
  const spor = UTFORELSE_PROGRAM[program].spor;
  const io = useMemo(() => kjorUtforelse({ modus: "i-rekkefolge", bredde: 2, spor }), [spor]);
  const oo = useMemo(() => kjorUtforelse({ modus: "ut-av-rekkefolge", bredde: 2, spor }), [spor]);
  const maks = Math.max(io.sykler, oo.sykler);
  const [t, setT] = useState(1);
  const aktiv = Math.min(t, maks);
  return (
    <div className="t4160-f9-sim">
      <SimIntro eksempel={"Samme sekvens i programrekkefølge og ut av rekkefølge, side om side."} gitt={"Sekvensen i simuleringen, med avhengighetene mellom instruksjonene. Egen illustrasjon."} finn={"Når hver instruksjon starter og er ferdig, og når den committes."} />
      <p className="t4160-merk">Begge modeller har to instruksjoner per syklus og én ALU og én minneenhet. Bare rekkefølgen av utførelsen er ulik.</p>
      <div className="t4160-sim-knapper" role="group" aria-label="Velg program">
        {(Object.keys(UTFORELSE_PROGRAM) as Array<keyof typeof UTFORELSE_PROGRAM>).map(p => (
          <button key={p} type="button" className={`t4160-knapp${program === p ? " is-aktiv" : ""}`} aria-pressed={program === p} onClick={() => { setProgram(p); setT(1); }}>
            {UTFORELSE_PROGRAM[p].navn}
          </button>
        ))}
      </div>
      <Stegkontroll t={aktiv} maks={maks} sett={setT} />
      <h4>I rekkefølge: I2 må vente på I1, og I3 må vente på I2</h4>
      <Tidslinje r={io} vis={aktiv} etikett={`I rekkefølge: ${UTFORELSE_PROGRAM[program].navn}`} />
      <h4>Ut av rekkefølge: I3 kan starte mens I2 venter</h4>
      <Tidslinje r={oo} vis={aktiv} etikett={`Ut av rekkefølge: ${UTFORELSE_PROGRAM[program].navn}`} />
      <Tegnforklaring />
      <NaaListe r={oo} t={aktiv} />
      <Registerverdier r={oo} t={aktiv} />
      <table className="t4160-tabell">
        <thead><tr><th>Modell</th><th>Sykler</th><th>IPC</th><th>CPI</th></tr></thead>
        <tbody>
          <tr><td>I rekkefølge</td><td>{io.sykler}</td><td>{desimal(io.ipc)}</td><td>{desimal(io.cpi)}</td></tr>
          <tr><td>Ut av rekkefølge</td><td>{oo.sykler}</td><td>{desimal(oo.ipc)}</td><td>{desimal(oo.cpi)}</td></tr>
        </tbody>
      </table>
      <p>
        Ut av rekkefølge gir {oo.sykler} sykler mot {io.sykler}. Forskjellen kommer fra at en uavhengig instruksjon kan starte
        mens en eldre venter. Fullføringen skjer likevel i programrekkefølge, slik at instruksjoner som er ferdige tidlig venter i F.
      </p>
    </div>
  );
}

// ---- 3. Avhengigheter og register renaming ----

// Verdien i destinasjonsregisteret før og etter hver instruksjon, regnet i programrekkefølge.
// Programmet bruker bare addi og add, så verdiene kan regnes direkte.
function verdierIRekkefolge(prog: Instr[]): Array<{ fra: number; etter: number }> {
  const regs: Record<string, number> = { x0: 0 };
  const verdi = (r: string) => regs[r] ?? 0;
  return prog.map(j => {
    const etter = j.op === "addi"
      ? verdi(j.kilder[0]) + Number(j.tekst.split(",").pop())
      : verdi(j.kilder[0]) + verdi(j.kilder[1]);
    const fra = j.rd ? verdi(j.rd) : 0;
    if (j.rd) regs[j.rd] = etter;
    return { fra, etter };
  });
}

const REN_OMDOPT = omdop(REN_EKSEMPEL);
const VERDI_UTEN = verdierIRekkefolge(REN_EKSEMPEL);
const VERDI_MED = verdierIRekkefolge(REN_OMDOPT.prog);

// Tabell over destinasjonsregisteret før og etter hver instruksjon, uten og med renaming.
function RenamingVerdier() {
  return (
    <table className="t4160-tabell t4160-f9-renaming">
      <thead>
        <tr><th>Instruksjon</th><th>Uten renaming: register, før → etter</th><th>Med renaming: nytt register, før → etter</th></tr>
      </thead>
      <tbody>
        {REN_EKSEMPEL.map((j, k) => j.rd && (
          <tr key={j.id}>
            <td><span className="t4160-f9-id">{j.id}</span> <KodeTekst j={j} /></td>
            <td>{j.rd}: {VERDI_UTEN[k].fra} → {VERDI_UTEN[k].etter}</td>
            <td>{REN_OMDOPT.prog[k].rd}: – → {VERDI_MED[k].etter}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export function SimRenaming() {
  const [med, setMed] = useState(false);
  const prog = med ? REN_OMDOPT.prog : REN_EKSEMPEL;
  const avh = useMemo(() => statiskeAvh(prog), [prog]);
  const antall = (type: string) => avh.filter(a => a.type === type).length;
  return (
    <div className="t4160-f9-sim">
      <SimIntro eksempel={"Register renaming gir hver skriving et nytt fysisk register, slik at WAR og WAW forsvinner. Samme type som D25 oppgave 8.1."} gitt={"Programmet med addi og add, og startverdiene i registrene. Egen illustrasjon."} finn={"Verdien i destinasjonsregisteret før og etter hver instruksjon, uten og med renaming."} />
      <div className="t4160-sim-knapper" role="group" aria-label="Med eller uten renaming">
        <button type="button" className={`t4160-knapp${!med ? " is-aktiv" : ""}`} aria-pressed={!med} onClick={() => setMed(false)}>Uten renaming</button>
        <button type="button" className={`t4160-knapp${med ? " is-aktiv" : ""}`} aria-pressed={med} onClick={() => setMed(true)}>Med renaming</button>
      </div>
      <FigurAvhengigheter prog={prog} />
      <div className="t4160-f9-to-kol">
        <div>
          <h4>Programmet</h4>
          <ol className="t4160-f9-prog">
            {prog.map((j, k) => (
              <li key={k}><span className="t4160-f9-id">{j.id}</span> <KodeTekst j={j} /></li>
            ))}
          </ol>
        </div>
        <div>
          <h4>Avhengigheter</h4>
          <AvhengighetsListe prog={prog} />
          <p className="t4160-f9-antall">RAW: {antall("RAW")} · WAR: {antall("WAR")} · WAW: {antall("WAW")}</p>
        </div>
      </div>
      <RenamingVerdier />
      <p>
        {med
          ? "Nå skriver hver instruksjon sitt eget register, så WAR og WAW er borte. RAW står igjen: I4 må fortsatt vente på verdien fra I3 og I2."
          : "I2 leser x1 før I3 skriver det, og I1 og I3 skriver begge x1. Det er WAR og WAW. De er navnekonflikter, ikke ekte dataavhengigheter."}
      </p>
    </div>
  );
}

// ---- 4. Spekulasjon: feil og riktig sti ----

export function SimSpekulasjon() {
  const r = useMemo(
    () => kjorUtforelse({
      modus: "ut-av-rekkefolge", bredde: 2, enheter: { alu: 2, mem: 1 }, spor: SPEK_SPOR,
      avvik: { indeks: 1, korrekt: SPEK_KORREKT },
    }),
    [],
  );
  const [t, setT] = useState(1);
  const aktiv = Math.min(t, r.sykler);
  return (
    <div className="t4160-f9-sim">
      <SimIntro eksempel={"En gren kjøres spekulativt før den er avgjort. Feil sti forkastes, og bare riktig sti committes."} gitt={"Om grenen tas, valgt i simuleringen. Egen illustrasjon, ikke eksamensoppgave."} finn={"Hvilke instruksjoner som committes, og hvilke som forkastes."} />
      <p className="t4160-merk">
        Grenen I2 er predikert som ikke tatt, men den er tatt. I3 og I4 er på feil sti. De starter likevel, fordi
        prosessoren ikke venter på grenen. Når grenen er løst, tømmes alt etter I2, og riktig sti hentes.
      </p>
      <Stegkontroll t={aktiv} maks={r.sykler} sett={setT} />
      <Tidslinje r={r} vis={aktiv} etikett="Spekulasjon: feil prediksjon av grenen" />
      <Tegnforklaring />
      <NaaListe r={r} t={aktiv} />
      <p>
        Det er bare de instruksjonene som er fullført i rekkefølge som endrer registerverdiene. I3 og I4 kunne ikke
        fullføres, og blir forkastet. Det er derfor spekulasjon er trygt.
      </p>
    </div>
  );
}

// ---- 5. Presise unntak: tidlig ferdige instruksjoner blir ikke fullført ----

export function SimUnntak() {
  const r = useMemo(
    () => kjorUtforelse({
      modus: "ut-av-rekkefolge", bredde: 2, enheter: { alu: 2, mem: 1 }, spor: UNNTAK_EKSEMPEL, unntakIndeks: 0,
    }),
    [],
  );
  const [t, setT] = useState(1);
  const aktiv = Math.min(t, r.sykler);
  return (
    <div className="t4160-f9-sim">
      <SimIntro eksempel={"Presise unntak: en instruksjon som gir unntak blir ikke fullført, og senere instruksjoner forkastes."} gitt={"Hvilken instruksjon som gir unntak, valgt i simuleringen. Egen illustrasjon."} finn={"Hvilke instruksjoner som er committet når unntaket skjer."} />
      <p className="t4160-merk">
        I1 gir et unntak når den skal committes. I2 og I3 er ferdige før det, men de er ikke committet, og de blir forkastet.
        I4 venter på I2 og I3, og blir forkastet før den starter. Da ser programmet ut som om ingen av dem har kjørt, og unntaket er presist.
      </p>
      <Stegkontroll t={aktiv} maks={r.sykler} sett={setT} />
      <Tidslinje r={r} vis={aktiv} etikett="Presist unntak: I1 gir unntak" />
      <Tegnforklaring />
      <NaaListe r={r} t={aktiv} />
    </div>
  );
}
