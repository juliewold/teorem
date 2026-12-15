import { useState } from "react";
import { Tall } from "../shared/eksamenskort";
import { ROLLE_FOR, brikkeStil, rolleStil } from "../shared/farger";
import {
  PROGRAM, STEG, STEGNAVN, STEG_LATENS_PS, farerVed, fullfort, idealKlokke, klokkeperiode, latensSamleband,
  samlebandSykler, sammenlign, signalerIRegister, stegVed, enkeltLatens, type Register, type Steg, type Type,
} from "./lec7-logikk";
import { FigurKontrollord } from "./lec7-visuelt";
import { FigurKomplettDatasti } from "./lec7-datasti";
import { STEG_ROLLE, mnemonic } from "./lec7-oppsett";
import { SimIntro } from "../shared/simulering";

// Simuleringene i forelesning 7. Alle tall kommer fra lec7-logikk.ts, og hver simulering kan prøves med
// programmene fra forelesningen og eksamen.

type ProgramNavn = keyof typeof PROGRAM;

const PROGRAM_VALG: { navn: ProgramNavn; tekst: string }[] = [
  { navn: "kontroll", tekst: "Kontrolleksempel: add, lw, beq" },
  { navn: "d25", tekst: "D25 6.1: sw, lw, addi, beq" },
  { navn: "d23", tekst: "23D 4a: add, sw, lw, sub" },
  { navn: "k24", tekst: "K24 3.2: fem instruksjoner" },
  { navn: "fri", tekst: "Fem uavhengige instruksjoner" },
];

const nb = (x: number, desimaler = 0) => x.toLocaleString("nb-NO", { minimumFractionDigits: desimaler, maximumFractionDigits: desimaler });

function Programvalg({ valgt, onVelg }: { valgt: ProgramNavn; onVelg: (p: ProgramNavn) => void }) {
  return (
    <div className="t4160-sim-knapper" role="group" aria-label="Velg instruksjonssekvens">
      {PROGRAM_VALG.map(p => (
        <button key={p.navn} type="button" className={`t4160-knapp${valgt === p.navn ? " is-aktiv" : ""}`} aria-pressed={valgt === p.navn} onClick={() => onVelg(p.navn)}>
          {p.tekst}
        </button>
      ))}
    </div>
  );
}

// ---- Simulering 1: tre prosessorer for samme instruksjonssekvens ----

export function SimSammenligning() {
  const [valgt, setValgt] = useState<ProgramNavn>("kontroll");
  const program = PROGRAM[valgt];
  const s = sammenlign(program);
  const maks = Math.max(s.enkelt.tid, s.flersykel.tid, s.samlebånd.tid) || 1;
  const rader = [
    { navn: "Enkeltsyklus", klokke: s.enkelt.klokke, sykler: s.enkelt.sykler, cpi: s.enkelt.sykler / (program.length || 1), tid: s.enkelt.tid, farge: rolleStil(ROLLE_FOR.tilstand).c },
    { navn: "Flersykel", klokke: s.flersykel.klokke, sykler: s.flersykel.sykler, cpi: s.flersykel.cpi, tid: s.flersykel.tid, farge: rolleStil(ROLLE_FOR.valg).c },
    { navn: "Samlebånd", klokke: s.samlebånd.klokke, sykler: s.samlebånd.sykler, cpi: s.samlebånd.cpi, tid: s.samlebånd.tid, farge: rolleStil(ROLLE_FOR.mål).c },
  ];
  return (
    <div className="t4160-sim">
      <SimIntro eksempel={"To prosessorer, enkeltsyklus og samlebånd, kjører samme program. Vi sammenligner tiden og finner speedup."} gitt={"Programmet du velger: kontrolleksemplet, D25 oppgave 6.1, 23D oppgave 4a, K24 oppgave 3.2, eller egne instruksjoner. Klokkeperiodene følger modellen."} finn={"Sykler, klokkeperiode og total tid for hver prosessor, og speedup for samlebåndet."} />
      <div className="t4160-sim-kontroll">
        <Programvalg valgt={valgt} onVelg={setValgt} />
        <p className="t4160-sim-merk">{program.length} instruksjoner: {program.map(mnemonic).join(", ")}</p>
        <div className="t4160-f7-sammenligning" role="table" aria-label="Sammenligning av prosessorene">
          {rader.map(r => (
            <div key={r.navn} className="t4160-f7-rad" role="row">
              <div className="t4160-f7-rad-navn" role="rowheader">{r.navn}</div>
              <div className="t4160-f7-stolpe" role="cell" aria-label={`${r.navn}: ${nb(r.tid)} ps`}>
                <span style={{ width: `${(r.tid / maks) * 100}%`, background: r.farge }} />
              </div>
              <div className="t4160-f7-rad-tall" role="cell">
                <span>Klokke {nb(r.klokke)} ps</span>
                <span>Sykler {nb(r.sykler)}</span>
                <span>CPI {nb(r.cpi, 2)}</span>
                <strong>{nb(r.tid)} ps</strong>
              </div>
            </div>
          ))}
        </div>
        <div className="t4160-sim-utfall">
          <p>Samlebåndet bruker <Tall rolle="tilstand">{nb(s.samlebånd.sykler)} sykler</Tall> og klokkeperioden <Tall rolle="tilstand">{nb(s.samlebånd.klokke)} ps</Tall>, altså <strong>{nb(s.samlebånd.tid)} ps</strong>.</p>
          <p>Enkeltsyklus bruker {nb(s.enkelt.sykler)} · {nb(s.enkelt.klokke)} ps = <strong>{nb(s.enkelt.tid)} ps</strong>. Speedupen er {nb(s.speedup, 2)}.</p>
          <p className="t4160-sim-merk">
            Samlebåndet blir raskere for hele programmet (gjennomstrømning), men én instruksjon bruker lenger tid: fem steg à {nb(klokkeperiode())} ps gir en latens på {nb(latensSamleband())} ps, mot {nb(enkeltLatens("lw"))} ps for lw i enkeltsyklus.
          </p>
        </div>
      </div>
    </div>
  );
}

// ---- Simulering 2: tidsdiagram og datasti, synkronisert ----

export function SimSamleband() {
  const [valgt, setValgt] = useState<ProgramNavn>("kontroll");
  const [sykel, setSykel] = useState(1);
  const program = PROGRAM[valgt];
  const sykler = samlebandSykler(program.length);
  const velg = (p: ProgramNavn) => {
    setValgt(p);
    setSykel(1);
  };

  // Datafarene som er aktive nå: en instruksjon som leser i ID før verdien er skrevet.
  const farer = farerVed(program, sykel);
  const ferdige = fullfort(program.length, sykel);
  const iSteg = program.map((_, n) => ({ n, steg: stegVed(n, sykel) })).filter((x): x is { n: number; steg: Steg } => x.steg !== null);

  return (
    <div className="t4160-sim t4160-f7-sim">
      <SimIntro eksempel={"Samlebåndet steg for steg. Hver sykel viser hvilket steg hver instruksjon er i, og hvilke farer som oppstår."} gitt={"Programmet du velger, samme som i sammenligningen. Egne instruksjoner, ikke eksamensoppgave."} finn={"Hvilket steg hver instruksjon er i, og hvilken sykel alle instruksjonene er ferdige."} />
      <div className="t4160-sim-kontroll">
        <Programvalg valgt={valgt} onVelg={velg} />
        <div className="t4160-sim-rad">
          <button type="button" className="t4160-knapp" onClick={() => setSykel(s => Math.max(1, s - 1))} disabled={sykel <= 1}>Tilbake én sykel</button>
          <button type="button" className="t4160-knapp" onClick={() => setSykel(s => Math.min(sykler, s + 1))} disabled={sykel >= sykler}>Neste sykel</button>
          <button type="button" className="t4160-knapp" onClick={() => setSykel(1)} disabled={sykel === 1}>Start på nytt</button>
          <span className="t4160-knapp-etikett">Sykel {sykel} av {sykler}</span>
        </div>

        <div className="t4160-f8-scroll">
        <div className="t4160-f7-diagram" style={{ gridTemplateColumns: `minmax(150px, max-content) repeat(${sykler}, minmax(38px, 1fr))` }} role="table" aria-label="Samlebåndsdiagram">
          <div className="t4160-f7-celle t4160-f7-hode" role="columnheader">Instruksjon</div>
          {Array.from({ length: sykler }, (_, c) => (
            <div key={c} className={`t4160-f7-celle t4160-f7-hode${c + 1 === sykel ? " is-aktiv" : ""}`} role="columnheader">{c + 1}</div>
          ))}
          {program.map((ins, i) => (
            <div key={i} className="t4160-f7-rad-diagram" style={{ display: "contents" }}>
              <div className={`t4160-f7-celle t4160-f7-instr${stegVed(i, sykel) ? " is-i-gang" : ""}`} role="rowheader"><code>I{i + 1}</code> {ins.tekst}</div>
              {Array.from({ length: sykler }, (_, c) => {
                const steg = stegVed(i, c + 1);
                return (
                  <div key={c} className={`t4160-f7-celle${c + 1 === sykel ? " is-aktiv" : ""}`} role="cell">
                    {steg && <span className="t4160-chip" style={brikkeStil(STEG_ROLLE[steg])}>{steg}</span>}
                  </div>
                );
              })}
            </div>
          ))}
        </div>
        </div>

        <div className="t4160-f7-status" aria-live="polite">
          <p><strong>Sykel {sykel}:</strong> {iSteg.length === 0 ? "ingen instruksjoner i samlebåndet." : iSteg.map(x => (
            <span key={x.n} className="t4160-f7-status-post">I{x.n + 1} er i {x.steg}</span>
          ))}</p>
          <p className="t4160-sim-merk">Stegene: IF henter instruksjonen, ID dekoder og leser registrene, EX regner, MEM leser eller skriver minne, og WB skriver resultatet til registeret. Hvert steg tar én sykel.</p>
          <p className="t4160-sim-merk">Fullført etter denne sykelen: {nb(ferdige)} av {nb(program.length)} instruksjoner.</p>
          {farer.map((a, n) => (
            <p key={n} className="t4160-f7-fare">
              Datafare: I{a.til + 1} leser <code>{a.reg}</code> i ID i sykel {a.til + 2}. I{a.fra + 1} skriver ikke registeret før WB i sykel {a.fra + 5}, altså etter at I{a.til + 1} har lest. Modellen løser ikke farer, så I{a.til + 1} får den gamle verdien. Videresending og stans står i F8.
            </p>
          ))}
        </div>

        <FigurKomplettDatasti program={program} sykel={sykel} />
        <p className="t4160-sim-merk">
          Datastien viser instruksjonene i stegene ved valgt sykel. Samlebåndsregistrene holder instruksjonen til neste steg, og aktive steg har sin egen farge.
        </p>
      </div>
    </div>
  );
}

// ---- Simulering 3: ytelse, med alle mellomregningene ----

export function SimYtelse() {
  const [n, setN] = useState(5);
  const [latens, setLatens] = useState<Record<Steg, number>>({ ...STEG_LATENS_PS });
  const nGyldig = Math.min(1000, Math.max(1, Math.round(n) || 1));
  const sykler = samlebandSykler(nGyldig);
  const klokke = klokkeperiode(latens);
  const tregest = STEG.find(s => latens[s] === klokke) ?? "EX";
  const sum = STEG.reduce((s, k) => s + latens[k], 0);
  const tidBand = sykler * klokke;
  const tidEnkelt = nGyldig * sum;
  const speedup = tidEnkelt / tidBand;
  const cpi = sykler / nGyldig;
  const ideell = idealKlokke(latens);
  const oppstart = Math.min(4, sykler);
  const full = Math.max(0, nGyldig - 4);
  const tomming = nGyldig >= 5 ? 4 : 0;

  return (
    <div className="t4160-sim">
      <SimIntro eksempel={"Klokkeperiode, sykler og speedup for n instruksjoner i samlebånd mot enkeltsyklus."} gitt={"n, antall instruksjoner, og latensen i hvert steg (i ps) i modellen. Egne verdier."} finn={"Klokkeperioden, antall sykler, speedup og CPI."} />
      <div className="t4160-sim-kontroll">
        <div className="t4160-sim-rad">
          <label className="t4160-sim-felt">
            Antall instruksjoner (n)
            <input type="number" min={1} max={1000} value={n} onChange={e => setN(Number(e.target.value))} aria-label="Antall instruksjoner" />
          </label>
        </div>
        <div className="t4160-f7-latens" role="group" aria-label="Latens per steg">
          {STEG.map(s => (
            <label key={s} className="t4160-sim-felt">
              <span className="t4160-f7-latens-navn"><span className="t4160-chip" style={brikkeStil(STEG_ROLLE[s])}>{s}</span> {STEGNAVN[s]}</span>
              <input
                type="number"
                min={1}
                max={1000}
                value={latens[s]}
                aria-label={`Latens for ${s} i ps`}
                onChange={e => setLatens({ ...latens, [s]: Math.max(1, Number(e.target.value) || 1) })}
              />
            </label>
          ))}
        </div>

        <div className="t4160-f7-fylle" aria-label="Oppstart, full flyt og tømming">
          <div className="t4160-f7-fylle-del t4160-f7-fylle-oppstart" style={{ flexGrow: oppstart }}>Oppstart {oppstart}</div>
          {full > 0 && <div className="t4160-f7-fylle-del t4160-f7-fylle-full" style={{ flexGrow: full }}>Full flyt {nb(full)}</div>}
          {tomming > 0 && <div className="t4160-f7-fylle-del t4160-f7-fylle-tomming" style={{ flexGrow: tomming }}>Tømming {tomming}</div>}
        </div>
        <p className="t4160-sim-merk">
          {nGyldig < 5
            ? "Med færre enn fem instruksjoner blir samlebåndet aldri fullt, så oppstart og tømming overlapper."
            : `Oppstart og tømming tar 4 sykler hver. Full flyt er n − 4 = ${nb(full)} sykler. Det er bare i full flyt at alle fem steg er i bruk samtidig.`}
        </p>

        <div className="t4160-sim-utfall t4160-f7-beregning">
          <p><strong>1. Klokkeperiode:</strong> det tregeste steget er {tregest}, altså <Tall rolle="tilstand">{nb(klokke)} ps</Tall>.</p>
          <p><strong>2. Sykler:</strong> den første instruksjonen bruker fem sykler, og hver nye gir én til. Det blir n + 4 = {nb(nGyldig)} + 4 = <Tall rolle="tilstand">{nb(sykler)}</Tall>.</p>
          <p><strong>3. Tid i samlebånd:</strong> {nb(sykler)} · {nb(klokke)} ps = <Tall rolle="tilstand">{nb(tidBand)} ps</Tall>.</p>
          <p><strong>4. Tid i enkeltsyklus:</strong> klokkeperioden må romme lw, som bruker alle fem steg: {STEG.map(s => nb(latens[s])).join(" + ")} = {nb(sum)} ps. Så n · {nb(sum)} ps = <Tall rolle="tilstand">{nb(tidEnkelt)} ps</Tall>.</p>
          <p><strong>5. Speedup:</strong> {nb(tidEnkelt)} / {nb(tidBand)} = <strong>{nb(speedup, 2)}</strong>.</p>
          <p><strong>6. CPI i samlebånd:</strong> {nb(sykler)} / {nb(nGyldig)} = <strong>{nb(cpi, 2)}</strong>. Ideelt er CPI 1, og den ekstra CPI-en kommer fra oppstart og tømming.</p>
          <p className="t4160-sim-merk">
            Ideell klokkeperiode er {nb(sum)} / 5 = {nb(ideell)} ps, og da går speedupen mot 5 når n blir stor. Med de gitte stegene går den mot {nb(sum / klokke, 1)}.
          </p>
        </div>
      </div>
    </div>
  );
}

// ---- Simulering 4: kontrollordet gjennom samlebåndsregistrene ----

const TYPER: { type: Type; tekst: string }[] = [
  { type: "R", tekst: "R-format (add)" },
  { type: "addi", tekst: "addi" },
  { type: "lw", tekst: "lw" },
  { type: "sw", tekst: "sw" },
  { type: "beq", tekst: "beq" },
];

export function SimKontrollord() {
  const [type, setType] = useState<Type>("lw");
  const [reg, setReg] = useState<Register>("ID/EX");
  const gjenstar = signalerIRegister(reg).length;
  return (
    <div className="t4160-sim">
      <SimIntro eksempel={"Kontrollsignalene for en instruksjon følger den gjennom samlebåndsregistrene, og hvert steg bruker bare sin del."} gitt={"Instruksjonstypen (lw, sw, add eller beq) og samlebåndsregisteret du velger."} finn={"Hvilke signaler som er igjen i registeret, og hvilke som brukes i steget."} />
      <div className="t4160-sim-kontroll">
        <div className="t4160-sim-rad">
          <span className="t4160-sim-navn">Instruksjon</span>
          <div className="t4160-sim-knapper" role="group" aria-label="Velg instruksjonstype">
            {TYPER.map(t => (
              <button key={t.type} type="button" className={`t4160-knapp${type === t.type ? " is-aktiv" : ""}`} aria-pressed={type === t.type} onClick={() => setType(t.type)}>{t.tekst}</button>
            ))}
          </div>
        </div>
        <div className="t4160-sim-rad">
          <span className="t4160-sim-navn">Register</span>
          <div className="t4160-sim-knapper" role="group" aria-label="Velg samlebåndsregister">
            {(["ID/EX", "EX/MEM", "MEM/WB"] as Register[]).map(r => (
              <button key={r} type="button" className={`t4160-knapp${reg === r ? " is-aktiv" : ""}`} aria-pressed={reg === r} onClick={() => setReg(r)}>{r}</button>
            ))}
          </div>
        </div>
        <FigurKontrollord type={type} valgt={reg} />
        <p className="t4160-sim-merk">
          I {reg} gjenstår {gjenstar} signaler. Signalene som er brukt, er nedtonet, og de andre følger instruksjonen videre.
        </p>
      </div>
    </div>
  );
}
