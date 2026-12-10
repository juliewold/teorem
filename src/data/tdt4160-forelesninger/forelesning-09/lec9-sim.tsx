import { useMemo, useState } from "react";
import { FIRE_EKSEMPEL, REN_EKSEMPEL, SPEK_KORREKT, SPEK_SPOR, SUPER_EKSEMPEL, UNNTAK_EKSEMPEL, kjorUtforelse, lokkeSpor, omdop, speedup, statiskeAvh, tilstandVed, type Instr, type Resultat, type Tilstand, registerEtter } from "./lec9-logikk";
import { tilstandTekst } from "./lec9-stil";
import { AvhengighetsListe, KodeTekst, Tegnforklaring, Tidslinje } from "./lec9-visuelt";

// Simuleringene i forelesning 9. Alt regnes ut av lec9-logikk.ts, og samme kjøring gir samme tall i tidslinjen,
// i oppsummeringen og i eksamenskortene. Man kan gå én syklus frem og tilbake for å se hva som skjer.

// Knapper og glidebryter for klokkesyklus. `t` er den aktive syklusen (1-basert).
function Stegkontroll({ t, maks, sett }: { t: number; maks: number; sett: (n: number) => void }) {
  return (
    <div className="t4160-f9-steg" role="group" aria-label="Velg klokkesyklus">
      <button type="button" className="t4160-knapp" onClick={() => sett(Math.max(1, t - 1))} disabled={t <= 1}>Forrige syklus</button>
      <span className="t4160-f9-steg-tekst" aria-live="polite">Syklus {t} av {maks}</span>
      <button type="button" className="t4160-knapp" onClick={() => sett(Math.min(maks, t + 1))} disabled={t >= maks}>Neste syklus</button>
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
  const j = r.instr[k];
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
  return tilstandTekst(s) + ` (${j.id})`;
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

function Oppsummering({ r, navn }: { r: Resultat; navn: string }) {
  return (
    <dl className="t4160-f9-oppsummering" aria-label={`Oppsummering for ${navn}`}>
      <div><dt>Sykler</dt><dd>{r.sykler}</dd></div>
      <div><dt>Fullførte instruksjoner</dt><dd>{r.fullfort_antall}</dd></div>
      <div><dt>IPC</dt><dd>{r.ipc.toFixed(2).replace(".", ",")}</dd></div>
      <div><dt>CPI</dt><dd>{r.cpi.toFixed(2).replace(".", ",")}</dd></div>
    </dl>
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

// ---- 1. Superskalar: samme program med én og to instruksjoner per syklus ----

export function SimSuperskalar() {
  const [bredde, setBredde] = useState<1 | 2>(2);
  const r1 = useMemo(() => kjorUtforelse({ modus: "i-rekkefolge", bredde: 1, spor: SUPER_EKSEMPEL }), []);
  const r = useMemo(
    () => kjorUtforelse({ modus: "i-rekkefolge", bredde, enheter: bredde === 2 ? { alu: 2, mem: 1 } : { alu: 1, mem: 1 }, spor: SUPER_EKSEMPEL }),
    [bredde],
  );
  const [t, setT] = useState(1);
  const aktiv = Math.min(t, r.sykler);
  return (
    <div className="t4160-f9-sim">
      <p className="t4160-merk">Programmet er det samme i begge tilfellene. Bare antallet instruksjoner som kan starte per syklus endres.</p>
      <div className="t4160-sim-knapper" role="group" aria-label="Antall instruksjoner per syklus">
        <button type="button" className={`t4160-knapp${bredde === 1 ? " is-aktiv" : ""}`} aria-pressed={bredde === 1} onClick={() => { setBredde(1); setT(1); }}>Én per syklus</button>
        <button type="button" className={`t4160-knapp${bredde === 2 ? " is-aktiv" : ""}`} aria-pressed={bredde === 2} onClick={() => { setBredde(2); setT(1); }}>To per syklus (to ALU)</button>
      </div>
      <Tidslinje r={r} vis={aktiv} etikett={`Superskalar med ${bredde} per syklus`} />
      <Tegnforklaring vis={["I", "D", "V", "R", "E", "F", "C"]} />
      <Stegkontroll t={aktiv} maks={r.sykler} sett={setT} />
      <NaaListe r={r} t={aktiv} />
      <Oppsummering r={r} navn={`bredde ${bredde}`} />
      <p>
        Med to per syklus blir det {r.sykler} sykler mot {r1.sykler} med én per syklus. Speedup er
        {" "}<strong>{speedup(r1.sykler, r.sykler).toFixed(2).replace(".", ",")}</strong>. Den er ikke 2, fordi I5 og I6 må vente på
        at I1 til I4 er ferdige, og fordi oppstart og siste fullføring tar tid.
      </p>
    </div>
  );
}

// ---- 2. I-rekkefølge og ut-av-rekkefølge på samme sekvens ----

const UTFORELSE_PROGRAM: Record<"fire" | "lokke", { navn: string; spor: Instr[] }> = {
  fire: { navn: "Fire instruksjoner", spor: FIRE_EKSEMPEL },
  lokke: { navn: "Løkke, to iterasjoner", spor: lokkeSpor(2) },
};

export function SimUtforelse() {
  const [program, setProgram] = useState<"fire" | "lokke">("fire");
  const [modus, setModus] = useState<"i-rekkefolge" | "ut-av-rekkefolge">("ut-av-rekkefolge");
  const spor = UTFORELSE_PROGRAM[program].spor;
  const r = useMemo(() => kjorUtforelse({ modus, bredde: 2, spor }), [modus, spor]);
  const io = useMemo(() => kjorUtforelse({ modus: "i-rekkefolge", bredde: 2, spor }), [spor]);
  const oo = useMemo(() => kjorUtforelse({ modus: "ut-av-rekkefolge", bredde: 2, spor }), [spor]);
  const [t, setT] = useState(1);
  const aktiv = Math.min(t, r.sykler);
  return (
    <div className="t4160-f9-sim">
      <p className="t4160-merk">Begge modeller har to instruksjoner per syklus og én ALU og én minneenhet. Bare rekkefølgen av utførelsen er ulik.</p>
      <div className="t4160-sim-knapper" role="group" aria-label="Velg program">
        {(Object.keys(UTFORELSE_PROGRAM) as Array<keyof typeof UTFORELSE_PROGRAM>).map(p => (
          <button key={p} type="button" className={`t4160-knapp${program === p ? " is-aktiv" : ""}`} aria-pressed={program === p} onClick={() => { setProgram(p); setT(1); }}>
            {UTFORELSE_PROGRAM[p].navn}
          </button>
        ))}
      </div>
      <div className="t4160-sim-knapper" role="group" aria-label="Velg modell">
        <button type="button" className={`t4160-knapp${modus === "i-rekkefolge" ? " is-aktiv" : ""}`} aria-pressed={modus === "i-rekkefolge"} onClick={() => { setModus("i-rekkefolge"); setT(1); }}>I rekkefølge</button>
        <button type="button" className={`t4160-knapp${modus === "ut-av-rekkefolge" ? " is-aktiv" : ""}`} aria-pressed={modus === "ut-av-rekkefolge"} onClick={() => { setModus("ut-av-rekkefolge"); setT(1); }}>Ut av rekkefølge</button>
      </div>
      <Tidslinje r={r} vis={aktiv} etikett={`${modus === "i-rekkefolge" ? "I rekkefølge" : "Ut av rekkefølge"}: ${UTFORELSE_PROGRAM[program].navn}`} />
      <Tegnforklaring />
      <Stegkontroll t={aktiv} maks={r.sykler} sett={setT} />
      <NaaListe r={r} t={aktiv} />
      <Registerverdier r={r} t={aktiv} />
      <table className="t4160-tabell">
        <thead><tr><th>Modell</th><th>Sykler</th><th>IPC</th><th>CPI</th></tr></thead>
        <tbody>
          <tr><td>I rekkefølge</td><td>{io.sykler}</td><td>{io.ipc.toFixed(2).replace(".", ",")}</td><td>{io.cpi.toFixed(2).replace(".", ",")}</td></tr>
          <tr><td>Ut av rekkefølge</td><td>{oo.sykler}</td><td>{oo.ipc.toFixed(2).replace(".", ",")}</td><td>{oo.cpi.toFixed(2).replace(".", ",")}</td></tr>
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

export function SimRenaming() {
  const [med, setMed] = useState(false);
  const prog = useMemo(() => (med ? omdop(REN_EKSEMPEL).prog : REN_EKSEMPEL), [med]);
  const avh = useMemo(() => statiskeAvh(prog), [prog]);
  const antall = (type: string) => avh.filter(a => a.type === type).length;
  const tabell = useMemo(() => omdop(REN_EKSEMPEL).tabell, []);
  return (
    <div className="t4160-f9-sim">
      <div className="t4160-sim-knapper" role="group" aria-label="Med eller uten renaming">
        <button type="button" className={`t4160-knapp${!med ? " is-aktiv" : ""}`} aria-pressed={!med} onClick={() => setMed(false)}>Uten renaming</button>
        <button type="button" className={`t4160-knapp${med ? " is-aktiv" : ""}`} aria-pressed={med} onClick={() => setMed(true)}>Med renaming</button>
      </div>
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
      {med && (
        <>
          <h4>Hvert destinasjonsregister får et nytt fysisk register</h4>
          <ul className="t4160-f9-avhliste" aria-label="Navnene etter renaming">
            {tabell.map((rad, n) => (
              <li key={n}>
                <span className="t4160-f9-id">{REN_EKSEMPEL[rad.i].id}</span> skriver <code>{rad.fra}</code> som <code>{rad.til}</code>
              </li>
            ))}
          </ul>
        </>
      )}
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
      <p className="t4160-merk">
        Grenen I2 er predikert som ikke tatt, men den er tatt. I3 og I4 er på feil sti. De starter likevel, fordi
        prosessoren ikke venter på grenen. Når grenen er løst, tømmes alt etter I2, og riktig sti hentes.
      </p>
      <Tidslinje r={r} vis={aktiv} etikett="Spekulasjon: feil prediksjon av grenen" />
      <Tegnforklaring />
      <Stegkontroll t={aktiv} maks={r.sykler} sett={setT} />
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
      <p className="t4160-merk">
        I1 gir et unntak. I2, I3 og I4 er ferdige før I1 er ferdig. De er likevel ikke fullført, og blir forkastet. Da
        ser programmet ut som om ingen av dem har kjørt, og unntaket er presist.
      </p>
      <Tidslinje r={r} vis={aktiv} etikett="Presist unntak: I1 gir unntak" />
      <Tegnforklaring />
      <Stegkontroll t={aktiv} maks={r.sykler} sett={setT} />
      <NaaListe r={r} t={aktiv} />
    </div>
  );
}
