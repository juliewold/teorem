import { useState } from "react";
import { PASTELL_DEMPET, PASTELL_TEKST, ROLLE_FOR, rolleStil } from "../shared/farger";

// Minneteknologiene i T6.2. Tallene er typiske verdier for 2020, fra læreboken (tabell over minneteknologiene).
const MINNETEKNOLOGIER = [
  { navn: "SRAM", lav: 0.5, hoy: 2.5, tid: "0,5–2,5 ns", kost: "$500–$1000 per GiB", volatil: true, celle: "4–6 transistorer per bit", rolle: ROLLE_FOR.verdi },
  { navn: "DRAM", lav: 50, hoy: 70, tid: "50–70 ns", kost: "$3–$6 per GiB", volatil: true, celle: "1 transistor og 1 kondensator per bit", rolle: ROLLE_FOR.kilde },
  { navn: "Flash", lav: 5000, hoy: 50000, tid: "5 000–50 000 ns", kost: "$0,06–$0,12 per GiB", volatil: false, celle: "ikke-volatil lagring i brikken", rolle: ROLLE_FOR.valg },
  { navn: "Magnetisk disk", lav: 5000000, hoy: 20000000, tid: "5 000 000–20 000 000 ns", kost: "$0,01–$0,02 per GiB", volatil: false, celle: "magnetisk lag på en roterende plate", rolle: ROLLE_FOR.tilstand },
] as const;

// Nummerert markør som knytter en del av figuren til forklaringen under.
function Markor({ x, y, n }: { x: number; y: number; n: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r={11} style={{ fill: "var(--accent)" }} />
      <text x={x} y={y + 4} textAnchor="middle" style={{ fill: "#fff", fontSize: 12, fontWeight: 600 }}>{n}</text>
    </g>
  );
}

// Hierarkiet: CPU, cache (SRAM) og hovedminne (DRAM). CPU spør cachen først, og hovedminnet brukes bare ved bom.
export function FigurHierarki() {
  const cpu = rolleStil(ROLLE_FOR.tilstand);
  const sram = rolleStil(ROLLE_FOR.verdi);
  const dram = rolleStil(ROLLE_FOR.kilde);
  return (
    <div className="t4160-f10-bred">
      <svg viewBox="0 0 640 160" width={640} xmlns="http://www.w3.org/2000/svg" role="img" className="t4160-f10-svg" aria-label="CPU spør først cachen (SRAM, 0,5 til 2,5 ns). Ved bom hentes dataen fra hovedminnet (DRAM, 50 til 70 ns), og sendes tilbake via cachen til CPU.">
        <rect x={10} y={30} width={160} height={80} rx={10} fill={cpu.bg} stroke={cpu.c} strokeWidth={2} />
        <text x={90} y={62} textAnchor="middle" style={{ fill: PASTELL_TEKST, fontSize: 16, fontWeight: 600 }}>CPU</text>
        <text x={90} y={86} textAnchor="middle" style={{ fill: PASTELL_DEMPET, fontSize: 12 }}>1 ns per syklus</text>

        <line x1={170} y1={60} x2={236} y2={60} stroke="var(--fg)" strokeWidth={2.5} />
        <polygon points="238,60 228,54 228,66" fill="var(--fg)" />
        <text x={203} y={50} textAnchor="middle" style={{ fill: "var(--muted)", fontSize: 11 }}>spør først</text>

        <rect x={240} y={30} width={170} height={80} rx={10} fill={sram.bg} stroke={sram.c} strokeWidth={2} />
        <text x={325} y={58} textAnchor="middle" style={{ fill: PASTELL_TEKST, fontSize: 15, fontWeight: 600 }}>Cache (SRAM)</text>
        <text x={325} y={80} textAnchor="middle" style={{ fill: PASTELL_DEMPET, fontSize: 12 }}>0,5–2,5 ns, lite</text>
        <text x={325} y={98} textAnchor="middle" style={{ fill: PASTELL_DEMPET, fontSize: 12 }}>og raskt</text>

        <line x1={410} y1={60} x2={476} y2={60} stroke="var(--fg)" strokeWidth={2.5} />
        <polygon points="478,60 468,54 468,66" fill="var(--fg)" />
        <text x={443} y={50} textAnchor="middle" style={{ fill: "var(--muted)", fontSize: 11 }}>bom: hent</text>

        <rect x={480} y={30} width={150} height={80} rx={10} fill={dram.bg} stroke={dram.c} strokeWidth={2} />
        <text x={555} y={58} textAnchor="middle" style={{ fill: PASTELL_TEKST, fontSize: 14, fontWeight: 600 }}>Hovedminne</text>
        <text x={555} y={76} textAnchor="middle" style={{ fill: PASTELL_TEKST, fontSize: 13, fontWeight: 600 }}>(DRAM)</text>
        <text x={555} y={98} textAnchor="middle" style={{ fill: PASTELL_DEMPET, fontSize: 12 }}>50–70 ns, stort</text>

        <path d="M555 112 V132 H325 V116" fill="none" stroke="var(--muted)" strokeWidth={2} strokeDasharray="5 4" />
        <polygon points="325,114 319,124 331,124" fill="var(--muted)" />
        <text x={440} y={148} textAnchor="middle" style={{ fill: "var(--muted)", fontSize: 11 }}>dataen sendes tilbake til CPU</text>
      </svg>
    </div>
  );
}

// Tidsforskjellen på en lineær skala: én prosessorsyklus, SRAM og DRAM. Den enkleste illustrasjonen i temaet.
export function FigurTidsforskjell() {
  const maks = 70;
  const venstre = 92;
  const bredde = 430 - venstre - 10;
  const x = (ns: number) => venstre + (ns / maks) * bredde;
  const sram = MINNETEKNOLOGIER[0];
  const dram = MINNETEKNOLOGIER[1];
  const rader = [
    { navn: "Prosessor", tekst: "1 ns / syklus", lav: 1, hoy: 1, rolle: ROLLE_FOR.tilstand },
    { navn: "SRAM", tekst: sram.tid, lav: sram.lav, hoy: sram.hoy, rolle: sram.rolle },
    { navn: "DRAM", tekst: dram.tid, lav: dram.lav, hoy: dram.hoy, rolle: dram.rolle },
  ];
  return (
    <div className="t4160-f10-kompakt-liten">
      <svg viewBox="0 0 430 150" width={430} xmlns="http://www.w3.org/2000/svg" role="img" className="t4160-f10-svg" aria-label="Tidsforskjell på en lineær skala fra 0 til 70 ns: én prosessorsyklus er 1 ns, SRAM tar 0,5 til 2,5 ns, og DRAM tar 50 til 70 ns">
        {[0, 20, 40, 60].map(t => (
          <g key={t}>
            <line x1={x(t)} y1={6} x2={x(t)} y2={126} stroke="var(--line)" strokeDasharray="3 4" />
            <text x={x(t)} y={142} textAnchor="middle" style={{ fill: "var(--muted)", fontSize: 11 }}>{t === 60 ? "60 ns" : t}</text>
          </g>
        ))}
        {rader.map((r, k) => {
          const s = rolleStil(r.rolle);
          const y = 18 + k * 36;
          return (
            <g key={r.navn}>
              <text x={8} y={y + 16} style={{ fill: "var(--fg)", fontSize: 13, fontWeight: 600 }}>{r.navn}</text>
              <text x={8} y={y + 31} style={{ fill: "var(--muted)", fontSize: 11 }}>{r.tekst}</text>
              <rect x={x(r.lav)} y={y + 4} width={Math.max(x(r.hoy) - x(r.lav), 6)} height={20} rx={4} fill={s.bg} stroke={s.c} strokeWidth={2} />
            </g>
          );
        })}
      </svg>
    </div>
  );
}

// Tabellen erstatter den store logaritmiske figuren. Tallene er de samme som i MINNETEKNOLOGIER.
export function FigurTeknologi() {
  return (
    <table className="t4160-tabell">
      <thead>
        <tr><th>Teknologi</th><th>Aksesstid</th><th>Kostnad per GiB</th><th>Volatilt</th></tr>
      </thead>
      <tbody>
        {MINNETEKNOLOGIER.map(m => {
          const s = rolleStil(m.rolle);
          return (
            <tr key={m.navn}>
              <td><strong style={{ color: s.side }}>{m.navn}</strong></td>
              <td>{m.tid}</td>
              <td>{m.kost}</td>
              <td>{m.volatil ? "ja" : "nei"}</td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}

// SRAM og DRAM side om side. Samme oppgave, to måter å holde én bit på. Ikonene er forenklet, læreboken har figurene lenger ned.
export function SammenlignMinne() {
  const s = rolleStil(ROLLE_FOR.verdi);
  const d = rolleStil(ROLLE_FOR.kilde);
  return (
    <div className="t4160-f10-fire">
      <div className="t4160-f10-kort">
        <svg viewBox="0 0 220 110" width={220} xmlns="http://www.w3.org/2000/svg" role="img" className="t4160-f10-svg t4160-f10-ikon" aria-label="SRAM: en latch holder verdien så lenge det er strøm">
          <line x1={12} y1={55} x2={60} y2={55} stroke="var(--muted)" strokeWidth={2} />
          <text x={36} y={46} textAnchor="middle" style={{ fill: "var(--muted)", fontSize: 11 }}>strøm</text>
          <rect x={60} y={25} width={110} height={60} rx={8} fill={s.bg} stroke={s.c} strokeWidth={2.5} />
          <text x={115} y={48} textAnchor="middle" style={{ fill: PASTELL_TEKST, fontSize: 12, fontWeight: 600 }}>latch</text>
          <text x={115} y={72} textAnchor="middle" style={{ fill: PASTELL_TEKST, fontSize: 20, fontWeight: 600 }}>1</text>
          <line x1={170} y1={55} x2={208} y2={55} stroke="var(--muted)" strokeWidth={2} />
          <text x={189} y={46} textAnchor="middle" style={{ fill: "var(--muted)", fontSize: 11 }}>ut</text>
          <text x={110} y={102} textAnchor="middle" style={{ fill: "var(--muted)", fontSize: 11 }}>holder verdien med strøm på</text>
        </svg>
        <strong>SRAM</strong>
        <p>En latch per bit. Raskt, og den trenger ingen refresh. Men 4–6 transistorer per bit gjør den dyr.</p>
      </div>
      <div className="t4160-f10-kort">
        <svg viewBox="0 0 220 110" width={220} xmlns="http://www.w3.org/2000/svg" role="img" className="t4160-f10-svg t4160-f10-ikon" aria-label="DRAM: én transistor og én kondensator. Ladningen lekker ut, så cellen må oppfriskes">
          <text x={32} y={30} textAnchor="middle" style={{ fill: "var(--muted)", fontSize: 10 }}>transistor</text>
          <rect x={12} y={40} width={40} height={30} rx={4} fill={d.bg} stroke={d.c} strokeWidth={2} />
          <line x1={52} y1={55} x2={100} y2={55} stroke="var(--muted)" strokeWidth={2} />
          <line x1={100} y1={36} x2={100} y2={74} stroke="var(--fg)" strokeWidth={3} />
          <line x1={120} y1={36} x2={120} y2={74} stroke="var(--fg)" strokeWidth={3} />
          <line x1={120} y1={55} x2={176} y2={55} stroke="var(--muted)" strokeWidth={2} />
          <line x1={176} y1={55} x2={176} y2={82} stroke="var(--muted)" strokeWidth={2} />
          <line x1={164} y1={82} x2={188} y2={82} stroke="var(--muted)" strokeWidth={2} />
          <text x={110} y={24} textAnchor="middle" style={{ fill: d.side, fontSize: 11, fontWeight: 600 }}>ladning</text>
          <text x={110} y={92} textAnchor="middle" style={{ fill: "var(--muted)", fontSize: 10 }}>kondensator</text>
          <text x={110} y={108} textAnchor="middle" style={{ fill: "var(--muted)", fontSize: 11 }}>ladningen lekker ut</text>
        </svg>
        <strong>DRAM</strong>
        <p>Én transistor og én kondensator per bit. Ladningen lekker ut, så cellen må oppfriskes. Tett og billig, men tregere.</p>
      </div>
    </div>
  );
}

// ---- SRAM: fire rader med to bit. Adressen velger rad, ordlinja aktiveres, og latchene i raden kopierer Din eller viser Dout. ----

export function SimSram() {
  const [rader, setRader] = useState<number[][]>([[0, 0], [0, 0], [0, 0], [0, 0]]);
  const [adr, setAdr] = useState(0);
  const [din, setDin] = useState<number[]>([1, 0]);
  const [aktivRad, setAktivRad] = useState<number | null>(null);
  const [aktivType, setAktivType] = useState<"skriv" | "les" | null>(null);
  const [dout, setDout] = useState<number[] | null>(null);
  const [melding, setMelding] = useState("Velg en adresse, sett verdien på Din, og trykk Skriv eller Les.");

  const toBit = (v: number[]) => `${v[0]}${v[1]}`;

  const skriv = () => {
    setRader(rader.map((r, i) => (i === adr ? [...din] : r)));
    setAktivRad(adr);
    setAktivType("skriv");
    setDout(null);
    setMelding(`Skriver ${toBit(din)} til adresse ${adr}. Ordlinje ${adr} er aktiv, og latchene i raden tar imot Din. Verdien blir stående uten oppfriskning.`);
  };
  const les = () => {
    setAktivRad(adr);
    setAktivType("les");
    setDout([...rader[adr]]);
    setMelding(`Leser adresse ${adr}: Dout = ${toBit(rader[adr])}. Ordlinja er aktiv, og verdiene i raden går ut på Dout.`);
  };

  const kol = [{ x: 300, navn: "Q[1]" }, { x: 360, navn: "Q[0]" }];
  const rad = (i: number) => 60 + i * 44;
  return (
    <div className="t4160-f10-sim">
      <p className="t4160-f10-forklaring">Prøv selv: velg en adresse, sett verdien på Din, og trykk Skriv. Trykk så Les på samme adresse.</p>
      <div className="t4160-f10-sim-rad">
        <div className="t4160-f10-kontroller">
          <div role="group" aria-label="Adresse">
            <span className="t4160-f10-teller">Adresse</span>
            <div className="t4160-sim-knapper">
              {[0, 1, 2, 3].map(a => (
                <button key={a} type="button" className={`t4160-knapp${adr === a ? " is-aktiv" : ""}`} aria-pressed={adr === a} onClick={() => { setAdr(a); setAktivRad(null); setDout(null); }}>{a}</button>
              ))}
            </div>
          </div>
          <div role="group" aria-label="Verdi på Din">
            <span className="t4160-f10-teller">Din (to bit)</span>
            <div className="t4160-sim-knapper">
              {[0, 1].map(k => (
                <button key={k} type="button" className="t4160-knapp" aria-label={`Din[${1 - k}] = ${din[k]}`} onClick={() => setDin(din.map((b, j) => (j === k ? 1 - b : b)))}>
                  Din[{1 - k}] = {din[k]}
                </button>
              ))}
            </div>
          </div>
          <div className="t4160-sim-knapper">
            <button type="button" className="t4160-knapp" onClick={skriv}>Skriv</button>
            <button type="button" className="t4160-knapp" onClick={les}>Les</button>
          </div>
        </div>
        <div className="t4160-f10-figur-boks">
          <svg viewBox="0 0 440 270" width={440} xmlns="http://www.w3.org/2000/svg" role="img" className="t4160-f10-svg" aria-label="4 gange 2 SRAM: adressen velger en rad via en dekoder, og rad-latchene leser eller skriver Din og Dout">
            <rect x={8} y={40} width={72} height={170} rx={8} fill="var(--surface)" stroke="var(--line)" strokeWidth={1.5} />
            <text x={44} y={62} textAnchor="middle" style={{ fill: "var(--fg)", fontSize: 13, fontWeight: 600 }}>Adresse</text>
            <text x={44} y={120} textAnchor="middle" style={{ fill: "var(--fg)", fontSize: 18, fontWeight: 600 }}>{adr.toString(2).padStart(2, "0")}</text>
            <text x={44} y={146} textAnchor="middle" style={{ fill: "var(--muted)", fontSize: 12 }}>binært</text>
            <line x1={80} y1={125} x2={104} y2={125} stroke="var(--muted)" strokeWidth={2} />
            <rect x={104} y={40} width={84} height={170} rx={8} fill="var(--surface)" stroke="var(--line)" strokeWidth={1.5} />
            <text x={146} y={66} textAnchor="middle" style={{ fill: "var(--fg)", fontSize: 13, fontWeight: 600 }}>2-til-4</text>
            <text x={146} y={84} textAnchor="middle" style={{ fill: "var(--fg)", fontSize: 13, fontWeight: 600 }}>dekoder</text>
            {[0, 1, 2, 3].map(i => {
              const aktiv = aktivRad === i;
              const s = aktiv ? rolleStil(ROLLE_FOR.valg) : null;
              return (
                <g key={i}>
                  <text x={200} y={rad(i) + 5} textAnchor="middle" style={{ fill: "var(--fg)", fontSize: 13 }}>{i}</text>
                  <line x1={208} y1={rad(i)} x2={300} y2={rad(i)} stroke={s ? s.c : "var(--muted)"} strokeWidth={aktiv ? 4 : 1.5} />
                  {kol.map((k, j) => {
                    const bit = rader[i][j];
                    return (
                      <g key={k.navn}>
                        <rect x={k.x} y={rad(i) - 15} width={50} height={30} rx={6} fill={aktiv ? s!.bg : "var(--surface)"} stroke={aktiv ? s!.c : "var(--line)"} strokeWidth={aktiv ? 2.5 : 1.5} />
                        <text x={k.x + 25} y={rad(i) + 5} textAnchor="middle" style={{ fill: aktiv ? s!.tekst : "var(--fg)", fontSize: 15, fontWeight: 600 }}>{bit}</text>
                      </g>
                    );
                  })}
                </g>
              );
            })}
            {kol.map((k, j) => (
              <g key={`in-${k.navn}`}>
                <line x1={k.x + 25} y1={44} x2={k.x + 25} y2={58} stroke="var(--muted)" strokeWidth={2} />
                <text x={k.x + 25} y={36} textAnchor="middle" style={{ fill: "var(--muted)", fontSize: 11 }}>Din[{1 - j}]={din[j]}</text>
                <line x1={k.x + 25} y1={222} x2={k.x + 25} y2={236} stroke="var(--muted)" strokeWidth={2} />
                <text x={k.x + 25} y={254} textAnchor="middle" style={{ fill: "var(--muted)", fontSize: 11 }}>Dout[{1 - j}]={dout ? dout[j] : "–"}</text>
              </g>
            ))}
          </svg>
        </div>
      </div>
      <p className="t4160-f10-forklaring" aria-live="polite">{melding}</p>
      {aktivType === "skriv" && <p className="t4160-merk">Lagringen krever ikke refresh, så lenge det er strøm på brikken.</p>}
    </div>
  );
}

// ---- DRAM: én celle med kondensator og transistor. Ladningen lekker, og må oppfriskes. ----

const DRAM_TERSKEL = 50;

export function SimDram() {
  const [ladning, setLadning] = useState(0);
  const [melding, setMelding] = useState("En tom celle leses som 0. Prøv å skrive 1, la tiden gå, og se hva som skjer.");
  const [lest, setLest] = useState<number | null>(null);

  const verdi = (l: number) => (l >= DRAM_TERSKEL ? 1 : 0);

  const skriv = (v: 0 | 1) => {
    setLadning(v === 1 ? 100 : 0);
    setLest(null);
    setMelding(`Ordlinja slås på, og bitlinja setter kondensatoren til ${v === 1 ? "full" : "tom"} ladning. Ordlinja slås av igjen.`);
  };
  const vent = () => {
    const ny = Math.max(0, ladning - 30);
    setLadning(ny);
    setLest(null);
    setMelding(
      ladning === 0
        ? "Kondensatoren er allerede tom."
        : `Ladningen lekker ut, og er nå ${ny} av 100. ${ny < DRAM_TERSKEL ? "Under halvparten tolkes cellen som 0, selv om den ble skrevet som 1." : "Cellen tolkes fortsatt riktig."}`,
    );
  };
  const refresh = () => {
    const v = verdi(ladning);
    setLadning(v === 1 ? 100 : 0);
    setLest(null);
    setMelding(`Refresh leser verdien (${v}) og skriver den tilbake med full ladning. Hver rad oppfriskes samlet.`);
  };
  const les = () => {
    const v = verdi(ladning);
    setLest(v);
    setMelding(`Les: bitlinja og forsterkeren ser om ladningen er over halvparten. Resultatet er ${v}.`);
  };

  const hoyde = (ladning / 100) * 124;
  return (
    <div className="t4160-f10-sim">
      <p className="t4160-f10-forklaring">Prøv selv: skriv 1, la tiden gå, og se når verdien blir tolket feil. Refresh holder en gyldig verdi oppe, men kan ikke hente tilbake en verdi som allerede er tolket feil.</p>
      <div className="t4160-f10-sim-rad">
        <div className="t4160-sim-knapper t4160-f10-sim-kontroll" role="group" aria-label="Styr DRAM-cellen">
          <button type="button" className="t4160-knapp" onClick={() => skriv(1)}>Skriv 1</button>
          <button type="button" className="t4160-knapp" onClick={() => skriv(0)}>Skriv 0</button>
          <button type="button" className="t4160-knapp" onClick={vent}>La tiden gå</button>
          <button type="button" className="t4160-knapp" onClick={refresh}>Refresh</button>
          <button type="button" className="t4160-knapp" onClick={les}>Les</button>
        </div>
        <div className="t4160-f10-figur-boks">
          <svg viewBox="40 0 500 220" width={500} xmlns="http://www.w3.org/2000/svg" role="img" className="t4160-f10-svg" aria-label={`DRAM-celle med kondensator med ladning ${ladning} av 100`}>
            <line x1={60} y1={30} x2={320} y2={30} stroke="var(--muted)" strokeWidth={2} />
            <text x={60} y={20} style={{ fill: "var(--muted)", fontSize: 12 }}>Ordlinje (slås på under skriv, les og refresh)</text>
            <rect x={150} y={30} width={44} height={26} fill="var(--surface)" stroke={rolleStil(ROLLE_FOR.valg).c} strokeWidth={2} />
            <text x={172} y={48} textAnchor="middle" style={{ fill: "var(--fg)", fontSize: 11 }}>Transistor</text>
            <line x1={194} y1={56} x2={194} y2={70} stroke="var(--muted)" strokeWidth={2} />
            <line x1={320} y1={30} x2={320} y2={210} stroke="var(--muted)" strokeWidth={2} />
            <text x={326} y={200} style={{ fill: "var(--muted)", fontSize: 12 }}>Bitlinje</text>
            <line x1={194} y1={70} x2={194} y2={92} stroke="var(--muted)" strokeWidth={2} />
            <line x1={174} y1={92} x2={214} y2={92} stroke="var(--fg)" strokeWidth={3} />
            <line x1={174} y1={104} x2={214} y2={104} stroke="var(--fg)" strokeWidth={3} />
            <line x1={194} y1={104} x2={194} y2={130} stroke="var(--muted)" strokeWidth={2} />
            <rect x={150} y={130} width={88} height={130} rx={4} fill="var(--surface)" stroke="var(--line)" strokeWidth={1.5} />
            <rect x={152} y={258 - hoyde} width={84} height={hoyde} fill={rolleStil(ROLLE_FOR.instruksjon).bg} />
            <text x={194} y={200} textAnchor="middle" style={{ fill: "var(--fg)", fontSize: 13, fontWeight: 600 }}>{ladning}</text>
            <text x={260} y={150} style={{ fill: "var(--fg)", fontSize: 13 }}>Kondensator</text>
            <text x={260} y={168} style={{ fill: "var(--muted)", fontSize: 12 }}>ladning: {ladning} av 100</text>
            <text x={360} y={60} style={{ fill: "var(--fg)", fontSize: 13 }}>Lagret verdi tolkes som</text>
            <text x={360} y={90} style={{ fill: "var(--fg)", fontSize: 26, fontWeight: 600 }}>{verdi(ladning)}</text>
            <text x={360} y={116} style={{ fill: "var(--muted)", fontSize: 12 }}>grense: {DRAM_TERSKEL} av 100</text>
            {lest !== null && <text x={460} y={90} style={{ fill: rolleStil(ROLLE_FOR.mål).side, fontSize: 16, fontWeight: 600 }}>Les: {lest}</text>}
          </svg>
        </div>
      </div>
      <p className="t4160-f10-forklaring" aria-live="polite">{melding}</p>
    </div>
  );
}

// ---- Figur: én SRAM-bit, forenklet etter A.9.3 (læreboken bruker ikke OG-porten). Ordlinja og skrivesignalet gir skrivepuls til latchen, og tristate-utgangen
// kobler verdien ut bare når ordlinja er aktiv. ----

export function FigurSramCelle() {
  const aktiv = rolleStil(ROLLE_FOR.valg);
  const linje = { stroke: "var(--muted)", strokeWidth: 2, fill: "none" } as const;
  return (
    <div className="t4160-f10-figur-boks">
      <svg viewBox="0 0 640 220" width={640} xmlns="http://www.w3.org/2000/svg" role="img" className="t4160-f10-svg" aria-label="Én SRAM-bit: en OG-port med ordlinje og skrivesignal styrer latchen, og en tristate-buffer kobler Q ut på Dout bare når ordlinja er aktiv">
        <text x={20} y={46} style={{ fill: "var(--muted)", fontSize: 12 }}>Ordlinje fra dekoderen</text>
        <path d="M20 60 H380" style={{ ...linje, stroke: aktiv.c, strokeWidth: 3 }} />
        <path d="M100 60 V128 H120" style={linje} />
        <circle cx={100} cy={60} r={3.5} fill="var(--fg)" />

        <text x={20} y={150} style={{ fill: "var(--muted)", fontSize: 12 }}>Skrivesignal</text>
        <path d="M20 160 H120" style={linje} />

        <rect x={120} y={120} width={50} height={48} rx={6} fill={aktiv.bg} stroke={aktiv.c} strokeWidth={2} />
        <text x={145} y={149} textAnchor="middle" style={{ fill: aktiv.tekst, fontSize: 13, fontWeight: 600 }}>OG</text>
        <path d="M170 144 H200 V160 H230" style={linje} />
        <text x={180} y={138} style={{ fill: "var(--muted)", fontSize: 10 }}>C</text>

        <text x={160} y={96} style={{ fill: "var(--muted)", fontSize: 12 }}>Din</text>
        <path d="M200 100 V112 H230" style={linje} />

        <rect x={230} y={88} width={100} height={84} rx={6} fill="var(--surface)" stroke="var(--line)" strokeWidth={1.5} />
        <text x={280} y={128} textAnchor="middle" style={{ fill: "var(--fg)", fontSize: 14, fontWeight: 600 }}>latch</text>
        <text x={280} y={148} textAnchor="middle" style={{ fill: "var(--muted)", fontSize: 11 }}>lagrer 1 bit</text>
        <text x={236} y={112} style={{ fill: "var(--muted)", fontSize: 10 }}>D</text>
        <text x={236} y={164} style={{ fill: "var(--muted)", fontSize: 10 }}>C</text>
        <text x={322} y={106} style={{ fill: "var(--muted)", fontSize: 10 }}>Q</text>

        <path d="M330 112 H356" style={linje} />
        <rect x={356} y={96} width={64} height={32} rx={4} fill="var(--surface)" stroke={aktiv.c} strokeWidth={2} />
        <text x={388} y={116} textAnchor="middle" style={{ fill: "var(--fg)", fontSize: 11, fontWeight: 600 }}>Tristate</text>
        <path d="M388 60 V96" style={{ ...linje, stroke: aktiv.c, strokeWidth: 3 }} />
        <circle cx={388} cy={60} r={3.5} fill="var(--fg)" />
        <path d="M420 112 H500" style={linje} />
        <text x={512} y={116} style={{ fill: "var(--fg)", fontSize: 13, fontWeight: 600 }}>Dout</text>
        <text x={420} y={90} style={{ fill: "var(--muted)", fontSize: 10 }}>slipper Q ut bare når ordlinja er på</text>

        <text x={20} y={206} style={{ fill: "var(--muted)", fontSize: 12 }}>Skriving: ordlinje og skrivesignal gir pulsen til C, og latchen tar imot Din. Lesing: tristate slipper Q til Dout.</text>
        <Markor x={250} y={40} n={1} />
        <Markor x={150} y={182} n={2} />
        <Markor x={280} y={74} n={3} />
        <Markor x={462} y={112} n={4} />
      </svg>
    </div>
  );
}

// ---- Figur: DRAM-brikke etter A.9.6. RAS sender radadressen til radvelgeren, og CAS sender kolonneadressen til multiplekseren. ----

export function FigurDramBrikke() {
  const aktiv = rolleStil(ROLLE_FOR.valg);
  const linje = { stroke: "var(--muted)", strokeWidth: 2, fill: "none" } as const;
  return (
    <div className="t4160-f10-figur-boks">
      <svg viewBox="0 0 640 290" width={640} xmlns="http://www.w3.org/2000/svg" role="img" className="t4160-f10-svg" aria-label="DRAM-brikke: adressen A[10–0] sendes først til radvelgeren via RAS, deretter til multiplekseren via CAS. Radvelgeren velger én rad av 2048 i matrisen, og multiplekseren velger én bit av radlatchene.">
        <rect x={20} y={112} width={110} height={56} rx={6} fill="var(--surface)" stroke="var(--line)" strokeWidth={1.5} />
        <text x={75} y={136} textAnchor="middle" style={{ fill: "var(--fg)", fontSize: 13, fontWeight: 600 }}>Adresse</text>
        <text x={75} y={154} textAnchor="middle" style={{ fill: "var(--muted)", fontSize: 12 }}>A[10–0]</text>

        <path d="M130 124 H160 V80 H200" style={{ ...linje, stroke: aktiv.c, strokeWidth: 3 }} />
        <text x={136} y={146} style={{ fill: "var(--fg)", fontSize: 12, fontWeight: 600 }}>RAS</text>
        <text x={136} y={160} style={{ fill: "var(--muted)", fontSize: 10 }}>radadresse</text>

        <rect x={200} y={50} width={110} height={60} rx={6} fill="var(--surface)" stroke="var(--line)" strokeWidth={1.5} />
        <text x={255} y={76} textAnchor="middle" style={{ fill: "var(--fg)", fontSize: 13, fontWeight: 600 }}>Radvelger</text>
        <text x={255} y={94} textAnchor="middle" style={{ fill: "var(--muted)", fontSize: 11 }}>11 bit gir 2048 rader</text>
        <path d="M310 80 H330" style={linje} />

        <rect x={330} y={50} width={170} height={60} rx={6} fill="var(--surface)" stroke="var(--line)" strokeWidth={1.5} />
        <text x={415} y={76} textAnchor="middle" style={{ fill: "var(--fg)", fontSize: 13, fontWeight: 600 }}>Matrise 2048 × 2048</text>
        <text x={415} y={94} textAnchor="middle" style={{ fill: "var(--muted)", fontSize: 11 }}>én rad leses ut</text>
        <path d="M415 110 V150" style={linje} />

        <rect x={330} y={150} width={160} height={40} rx={6} fill="var(--surface)" stroke="var(--line)" strokeWidth={1.5} />
        <text x={410} y={175} textAnchor="middle" style={{ fill: "var(--fg)", fontSize: 12, fontWeight: 600 }}>Kolonnelatcher (2048)</text>
        <path d="M490 170 H510" style={linje} />

        <rect x={510} y={150} width={100} height={40} rx={6} fill={aktiv.bg} stroke={aktiv.c} strokeWidth={2} />
        <text x={560} y={175} textAnchor="middle" style={{ fill: aktiv.tekst, fontSize: 12, fontWeight: 600 }}>Multiplekser</text>
        <path d="M610 170 H630" style={linje} />
        <text x={580} y={212} textAnchor="middle" style={{ fill: "var(--fg)", fontSize: 13, fontWeight: 600 }}>Dout</text>

        <path d="M75 168 V240 H530 V190" style={{ ...linje, stroke: aktiv.c, strokeWidth: 3 }} />
        <text x={230} y={232} style={{ fill: "var(--fg)", fontSize: 12, fontWeight: 600 }}>CAS</text>
        <text x={230} y={250} style={{ fill: "var(--muted)", fontSize: 10 }}>kolonneadresse, til multiplekseren</text>
        <Markor x={180} y={80} n={1} />
        <Markor x={255} y={40} n={2} />
        <Markor x={415} y={40} n={3} />
        <Markor x={490} y={130} n={4} />
        <Markor x={560} y={135} n={5} />
        <Markor x={470} y={240} n={6} />
      </svg>
    </div>
  );
}
