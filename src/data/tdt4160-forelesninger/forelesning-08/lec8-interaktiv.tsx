import { useState } from "react";
import { ROLLE_FOR, brikkeStil, INAKTIV_STIL } from "../shared/farger";
import {
  kjør, minnekonflikter, registerOversikt, settInnStans, simuler,
  type Resultat, type Spor, type Statisk, type Celle,
} from "./lec8-logikk";
import { Diagram } from "./lec8-visuelt";
import { FEIL_FARGE, TOMT_STIL, cellStil } from "./lec8-stil";
import { SimIntro } from "../shared/simulering";

// Interaktive deler av eksamensløsningene i forelesning 8. Studenten fyller ut samlebåndsdiagrammet selv,
// ser hvilke registre hver instruksjon bruker, ser hvor en stans må settes inn, og følger et unntak steg for steg.

// ---- Utfylling av samlebåndsdiagrammet ----

const VALG: Array<Celle["s"] | ""> = ["", "I", "D", "S", "E", "M", "W", "F"];

// Studenten klikker på en celle for å velge bokstav. Når løsningen sjekkes, får hver celle en farge.
export function Utfylling({ sim, etikett, maksSykel }: { sim: Resultat; etikett: string; maksSykel?: number }) {
  const sykler = Math.min(sim.sykler, maksSykel ?? sim.sykler);
  const [svar, setSvar] = useState<Record<string, string>>({});
  const [sjekket, setSjekket] = useState(false);
  const fasit = (i: number, c: number): string => sim.rader[i].celler.find(x => x.c === c)?.s ?? "";
  const verdi = (i: number, c: number): string => svar[`${i}:${c}`] ?? "";

  const fasitCeller = sim.rader.flatMap((_, i) => Array.from({ length: sykler }, (_x, n) => [i, n + 1] as const))
    .filter(([i, c]) => fasit(i, c) !== "");
  const riktige = fasitCeller.filter(([i, c]) => verdi(i, c) === fasit(i, c)).length;
  const feil = sim.rader.flatMap((_, i) => Array.from({ length: sykler }, (_x, n) => [i, n + 1] as const))
    .filter(([i, c]) => fasit(i, c) === "" && verdi(i, c) !== "").length;

  const trykk = (i: number, c: number) => {
    const neste = VALG[(VALG.indexOf(verdi(i, c) as Celle["s"] | "") + 1) % VALG.length];
    setSvar(s => ({ ...s, [`${i}:${c}`]: neste }));
    setSjekket(false);
  };
  const visLosning = () => {
    const ny: Record<string, string> = {};
    sim.rader.forEach((_, i) => {
      for (let c = 1; c <= sykler; c++) if (fasit(i, c)) ny[`${i}:${c}`] = fasit(i, c);
    });
    setSvar(ny);
    setSjekket(true);
  };

  return (
    <div className="t4160-f8-utfylling">
      <div className="t4160-f8-nokkel" aria-live="polite">
        <div><span>Riktige celler</span><strong>{riktige} av {fasitCeller.length}</strong></div>
        <div><span>Feil celler</span><strong>{feil}</strong></div>
      </div>
      <div className="t4160-sim-rad">
        <button type="button" className="t4160-knapp" onClick={() => setSjekket(true)}>Sjekk</button>
        <button type="button" className="t4160-knapp" onClick={visLosning}>Vis løsning</button>
        <button type="button" className="t4160-knapp" onClick={() => { setSvar({}); setSjekket(false); }}>Nullstill</button>
      </div>
      <div className="t4160-f8-scroll">
        <div className="t4160-f7-diagram t4160-f8-diagram" style={{ gridTemplateColumns: `minmax(170px, max-content) repeat(${sykler}, minmax(34px, 1fr))` }} role="table" aria-label={etikett}>
          <div className="t4160-f7-celle t4160-f7-hode" role="columnheader">Instruksjon</div>
          {Array.from({ length: sykler }, (_, c) => (
            <div key={c} className="t4160-f7-celle t4160-f7-hode" role="columnheader">{c + 1}</div>
          ))}
          {sim.rader.map((rad, i) => (
            <div key={i} style={{ display: "contents" }}>
              <div className="t4160-f7-celle t4160-f7-instr" role="rowheader"><code>{rad.navn}</code> {rad.tekst}</div>
              {Array.from({ length: sykler }, (_, n) => {
                const c = n + 1;
                const v = verdi(i, c);
                const riktig = v === fasit(i, c);
                const klasse = sjekket && (v !== "" || fasit(i, c) !== "") ? (riktig ? " is-riktig" : " is-feil") : "";
                return (
                  <div key={c} className="t4160-f7-celle" role="cell">
                    <button
                      type="button"
                      className={`t4160-f8-celle-knapp${klasse}`}
                      aria-label={`${rad.navn}, sykel ${c}: ${v || "tom"}. Trykk for neste bokstav.`}
                      style={v ? cellStil(v as Celle["s"]) : INAKTIV_STIL}
                      onClick={() => trykk(i, c)}
                    >
                      {v || "·"}
                    </button>
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>
      <p className="t4160-sim-merk">
        Klikk på en celle for å velge I, D, S, E, M, W eller F. Hver instruksjon begynner med I, og er tom etter WB. S er boble, og F er en tømt plass.
      </p>
    </div>
  );
}

// ---- Registeroversikten: hvilke registre som leses og skrives, og når verdien er klar ----

export function RegisterOversikt({ spor, sim }: { spor: Spor; sim: Resultat }) {
  const ov = registerOversikt(spor, sim);
  return (
    <div className="t4160-f8-scroll">
      <table className="t4160-tabell t4160-f8-tabell">
        <thead>
          <tr><th>Instruksjon</th><th>Leser</th><th>Skriver</th></tr>
        </thead>
        <tbody>
          {ov.map(o => (
            <tr key={o.k}>
              <td><code>I{o.k + 1}</code> {o.tekst}</td>
              <td>
                {o.leser.length === 0 ? "–" : o.leser.map(l => (
                  <div key={l.reg} className="t4160-f8-leser">
                    <span className="t4160-chip" style={brikkeStil(ROLLE_FOR.kilde)}>x{l.reg}</span>{" "}
                    {l.fraK === null ? "fra registerfila" : `fra I${l.fraK + 1}, klar i sykel ${l.klar}`}
                    {l.fraK !== null && <> · trengs i EX sykel {l.trenger}</>}
                    {l.stans > 0 && <> · <strong>stans {l.stans}</strong></>}
                    {l.fraK !== null && <> · {l.videresending ? "kan videresendes" : "må vente"}</>}
                  </div>
                ))}
              </td>
              <td>
                {o.skriver === null ? "–" : (
                  <span>
                    <span className="t4160-chip" style={brikkeStil(ROLLE_FOR.mål)}>x{o.skriver.reg}</span>{" "}
                    klar for videresending i sykel {o.skriver.klar}
                  </span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// ---- Strukturfare: to instruksjoner trenger samme minne i samme sykel ----

const STRUKTUR_PROGRAM: Statisk[] = [
  { adresse: "I1", op: "lw", tekst: "lw x5, 0(x1)", rd: 5, rs1: 1, imm: 0 },
  { adresse: "I2", op: "addi", tekst: "addi x2, x0, 1", rd: 2, rs1: 0, imm: 1 },
  { adresse: "I3", op: "addi", tekst: "addi x3, x0, 1", rd: 3, rs1: 0, imm: 1 },
  { adresse: "I4", op: "addi", tekst: "addi x4, x0, 1", rd: 4, rs1: 0, imm: 1 },
];

export function FigurStrukturfare() {
  const [ettMinne, setEttMinne] = useState(false);
  const spor = kjør(STRUKTUR_PROGRAM, { regs: { 1: 0 } });
  const sim = simuler(spor, { modus: "videresending", lesing: "ID" });
  const konflikter = minnekonflikter(spor, sim);
  const konflikt = konflikter[0];
  const vist = ettMinne && konflikt ? settInnStans(sim, konflikt.hent, konflikt.sykel) : sim;

  return (
    <div className="t4160-f8-strukturfare">
      <SimIntro eksempel={"Én minneport for både instruksjoner og data gir en strukturfare."} gitt={"Valget av ett eller to minner, med knappen. Egen illustrasjon."} finn={"Når to instruksjoner vil bruke minnet i samme sykel, og hvor samlebåndet må stanse."} />
      <div className="t4160-sim-knapper" role="group" aria-label="Minneoppsett">
        <button type="button" className={`t4160-knapp${!ettMinne ? " is-aktiv" : ""}`} aria-pressed={!ettMinne} onClick={() => setEttMinne(false)}>To minner (instruksjon og data)</button>
        <button type="button" className={`t4160-knapp${ettMinne ? " is-aktiv" : ""}`} aria-pressed={ettMinne} onClick={() => setEttMinne(true)}>Ett felles minne</button>
      </div>
      <p className="t4160-f8-status" aria-live="polite">
        {!ettMinne
          ? `Ingen konflikt: I1 bruker dataminnet i MEM i sykel ${konflikt?.sykel ?? 4}, og I${(konflikt?.hent ?? 3) + 1} henter fra instruksjonsminnet i IF i samme sykel. De to minnene brukes hver for seg.`
          : `Konflikt i sykel ${konflikt?.sykel ?? 4}: I1 bruker minnet i MEM, og I${(konflikt?.hent ?? 3) + 1} vil hente fra det samme minnet i IF. Én av dem må vente, så I${(konflikt?.hent ?? 3) + 1} hentes én sykel senere. Boblen vises i diagrammet.`}
      </p>
      <Diagram sim={vist} etikett={ettMinne ? "Strukturfare med ett minne" : "Strukturfare med to minner"} />
    </div>
  );
}

// ---- Unntak og avbrudd: samme håndtering i samlebåndet, med ulik kilde ----

type Steg = { tittel: string; tekst: string; rader: Array<{ steg: "IF" | "ID" | "EX" | "MEM" | "WB"; innhold: string; status: "normal" | "fullfores" | "tomt" | "unntak" }>; registre?: Array<{ navn: string; verdi: string }> };

const UNNTAK_STEG: Steg[] = [
  { tittel: "1. Normal drift", tekst: "I0 til I4 er i samlebåndet. I2 er i EX.", rader: [
    { steg: "IF", innhold: "I4", status: "normal" }, { steg: "ID", innhold: "I3", status: "normal" }, { steg: "EX", innhold: "I2", status: "normal" }, { steg: "MEM", innhold: "I1", status: "normal" }, { steg: "WB", innhold: "I0", status: "normal" }] },
  { tittel: "2. Unntak i EX", tekst: "I2 kan ikke utføres, for eksempel fordi instruksjonen er ugyldig. Unntaket oppdages i EX.", rader: [
    { steg: "IF", innhold: "I4", status: "normal" }, { steg: "ID", innhold: "I3", status: "normal" }, { steg: "EX", innhold: "I2: unntak", status: "unntak" }, { steg: "MEM", innhold: "I1", status: "normal" }, { steg: "WB", innhold: "I0", status: "normal" }] },
  { tittel: "3. Eldre instruksjoner fullføres", tekst: "I1 og I0 er eldre enn I2, så de fullføres og skriver resultatet.", rader: [
    { steg: "IF", innhold: "I4", status: "normal" }, { steg: "ID", innhold: "I3", status: "normal" }, { steg: "EX", innhold: "I2: unntak", status: "unntak" }, { steg: "MEM", innhold: "I1", status: "fullfores" }, { steg: "WB", innhold: "I0", status: "fullfores" }] },
  { tittel: "4. Nyere instruksjoner tømmes", tekst: "I2, I3 og I4 tømmes (flush). De har ikke skrevet noe, så tilstanden er som om de ikke startet.", rader: [
    { steg: "IF", innhold: "tømt", status: "tomt" }, { steg: "ID", innhold: "tømt", status: "tomt" }, { steg: "EX", innhold: "tømt", status: "tomt" }, { steg: "MEM", innhold: "I1", status: "fullfores" }, { steg: "WB", innhold: "I0", status: "fullfores" }] },
  { tittel: "5. SEPC og SCAUSE lagres", tekst: "SEPC får adressen til I2, så programmet kan fortsette der. SCAUSE får årsaken.", rader: [
    { steg: "IF", innhold: "tømt", status: "tomt" }, { steg: "ID", innhold: "tømt", status: "tomt" }, { steg: "EX", innhold: "tømt", status: "tomt" }, { steg: "MEM", innhold: "I1", status: "fullfores" }, { steg: "WB", innhold: "I0", status: "fullfores" }],
    registre: [{ navn: "SEPC", verdi: "adressen til I2" }, { navn: "SCAUSE", verdi: "2 (ugyldig instruksjon)" }] },
  { tittel: "6. PC settes til unntaksrutinen", tekst: "Samlebåndet henter neste instruksjon fra unntaksrutinen. Operativsystemet håndterer unntaket.", rader: [
    { steg: "IF", innhold: "unntaksrutinen", status: "normal" }, { steg: "ID", innhold: "tømt", status: "tomt" }, { steg: "EX", innhold: "tømt", status: "tomt" }, { steg: "MEM", innhold: "tømt", status: "tomt" }, { steg: "WB", innhold: "I1", status: "fullfores" }],
    registre: [{ navn: "SEPC", verdi: "adressen til I2" }, { navn: "SCAUSE", verdi: "2 (ugyldig instruksjon)" }] },
];

const AVBRUDD_STEG: Steg[] = [
  { tittel: "1. Normal drift", tekst: "I0 til I4 er i samlebåndet. I2 er i EX.", rader: UNNTAK_STEG[0].rader },
  { tittel: "2. Avbrudd fra utenfor", tekst: "En enhet utenfor prosessoren, for eksempel I/O, ber om oppmerksomhet. Forespørselen tas når en instruksjon er ferdig.", rader: UNNTAK_STEG[0].rader },
  { tittel: "3. Instruksjonene foran fullføres", tekst: "I2, I1 og I0 er før grensen, så de fullføres. Ingen av dem skal gjøres om.", rader: [
    { steg: "IF", innhold: "I4", status: "normal" }, { steg: "ID", innhold: "I3", status: "normal" }, { steg: "EX", innhold: "I2", status: "fullfores" }, { steg: "MEM", innhold: "I1", status: "fullfores" }, { steg: "WB", innhold: "I0", status: "fullfores" }] },
  { tittel: "4. Nyere instruksjoner tømmes", tekst: "I3 og I4 er etter grensen, så de tømmes og hentes på nytt etter avbruddet.", rader: [
    { steg: "IF", innhold: "tømt", status: "tomt" }, { steg: "ID", innhold: "tømt", status: "tomt" }, { steg: "EX", innhold: "tømt", status: "tomt" }, { steg: "MEM", innhold: "I1", status: "fullfores" }, { steg: "WB", innhold: "I0", status: "fullfores" }] },
  { tittel: "5. SEPC og SCAUSE lagres", tekst: "SEPC får adressen til I3, som ikke er utført. SCAUSE viser at årsaken er et avbrudd fra utenfor.", rader: [
    { steg: "IF", innhold: "tømt", status: "tomt" }, { steg: "ID", innhold: "tømt", status: "tomt" }, { steg: "EX", innhold: "tømt", status: "tomt" }, { steg: "MEM", innhold: "I1", status: "fullfores" }, { steg: "WB", innhold: "I0", status: "fullfores" }],
    registre: [{ navn: "SEPC", verdi: "adressen til I3" }, { navn: "SCAUSE", verdi: "avbrudd fra utenfor" }] },
  { tittel: "6. PC settes til avbruddsrutinen", tekst: "Samlebåndet henter neste instruksjon fra avbruddsrutinen. Etter behandlingen fortsetter programmet fra SEPC.", rader: [
    { steg: "IF", innhold: "avbruddsrutinen", status: "normal" }, { steg: "ID", innhold: "tømt", status: "tomt" }, { steg: "EX", innhold: "tømt", status: "tomt" }, { steg: "MEM", innhold: "tømt", status: "tomt" }, { steg: "WB", innhold: "I1", status: "fullfores" }],
    registre: [{ navn: "SEPC", verdi: "adressen til I3" }, { navn: "SCAUSE", verdi: "avbrudd fra utenfor" }] },
];

const STATUS_STIL = {
  normal: undefined,
  fullfores: { border: "2px solid var(--f3-tilstand-side, #0f766e)" },
  tomt: TOMT_STIL,
  unntak: { border: `2px solid ${FEIL_FARGE}`, background: "var(--surface)" },
} as const;

export function FigurUnntakAvbrudd() {
  const [type, setType] = useState<"unntak" | "avbrudd">("unntak");
  const [steg, setSteg] = useState(0);
  const liste = type === "unntak" ? UNNTAK_STEG : AVBRUDD_STEG;
  const aktiv = liste[steg];
  const velg = (t: "unntak" | "avbrudd") => {
    setType(t);
    setSteg(0);
  };
  return (
    <div className="t4160-f8-unntak">
      <SimIntro eksempel={"En instruksjon gir unntak, og samlebåndet må avbryte og lagre PC."} gitt={"Hvilken instruksjon som gir unntak, og hvilket steg du står på. Egen illustrasjon."} finn={"Hvilke instruksjoner som fullføres, og hvilke som forkastes."} />
      <div className="t4160-sim-knapper" role="group" aria-label="Velg hendelse">
        <button type="button" className={`t4160-knapp${type === "unntak" ? " is-aktiv" : ""}`} aria-pressed={type === "unntak"} onClick={() => velg("unntak")}>Unntak: fra instruksjonen selv</button>
        <button type="button" className={`t4160-knapp${type === "avbrudd" ? " is-aktiv" : ""}`} aria-pressed={type === "avbrudd"} onClick={() => velg("avbrudd")}>Avbrudd: fra utenfor prosessoren</button>
      </div>
      <div className="t4160-sim-rad">
        <button type="button" className="t4160-knapp" onClick={() => setSteg(s => Math.max(0, s - 1))} disabled={steg === 0}>Forrige</button>
        <button type="button" className="t4160-knapp" onClick={() => setSteg(s => Math.min(liste.length - 1, s + 1))} disabled={steg >= liste.length - 1}>Neste</button>
        <button type="button" className="t4160-knapp" onClick={() => setSteg(0)} disabled={steg === 0}>Nullstill</button>
        <span className="t4160-knapp-etikett">Steg {steg + 1} av {liste.length}</span>
      </div>
      <p className="t4160-f8-status" aria-live="polite"><strong>{aktiv.tittel}.</strong> {aktiv.tekst}</p>
      <div className="t4160-f8-avbrudd-rad">
        {aktiv.rader.map(r => (
          <div key={r.steg} className="t4160-f8-avbrudd-steg" style={r.status === "normal" ? brikkeStil(ROLLE_FOR.valg) : STATUS_STIL[r.status]}>
            <strong>{r.steg}</strong>
            <span>{r.innhold}</span>
          </div>
        ))}
      </div>
      {aktiv.registre && (
        <table className="t4160-tabell t4160-f8-tabell">
          <thead><tr><th>Register</th><th>Verdi etter steg</th></tr></thead>
          <tbody>{aktiv.registre.map(r => <tr key={r.navn}><td><code>{r.navn}</code></td><td>{r.verdi}</td></tr>)}</tbody>
        </table>
      )}
      <p className="t4160-sim-merk">
        Presise unntak betyr at alle eldre instruksjoner er fullført, og at ingen nyere instruksjon har endret tilstanden. Da kan programmet startes på nytt fra SEPC.
      </p>
    </div>
  );
}
