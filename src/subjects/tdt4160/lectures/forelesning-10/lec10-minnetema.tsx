import { useState } from "react";
import { PASTELL_DEMPET, ROLLE_FOR, rolleStil } from "../shared/farger";
import { ProvSelv } from "../shared/provselv";
import { FigurDramBrikke, FigurHierarki, FigurSramCelle, SimSram } from "./lec10-minne";
import { EksamenOrd21Hierarki } from "./lec10-eksamen";

// Tema 6.2 (minneteknologier). Tallene er typiske verdier fra læreboken og forelesningen.
// Aksesstid i ns. Samme tall brukes i alle figurene under.
const TEKNOLOGI = [
  { navn: "SRAM", lav: 0.5, hoy: 2.5, tid: "0,5–2,5 ns", kort: "0,5–2,5 ns", rolle: ROLLE_FOR.verdi, x: 160, y: 42 },
  { navn: "DRAM", lav: 50, hoy: 70, tid: "50–70 ns", kort: "50–70 ns", rolle: ROLLE_FOR.kilde, x: 240, y: 86 },
  { navn: "Flash", lav: 5000, hoy: 50000, tid: "5 000–50 000 ns", kort: "5 000–50 000 ns", rolle: ROLLE_FOR.valg, x: 320, y: 130 },
  { navn: "Disk", lav: 5000000, hoy: 20000000, tid: "5–20 millioner ns", kort: "5–20 mill. ns", rolle: ROLLE_FOR.tilstand, x: 400, y: 174 },
] as const;

const fmt = (n: number) => n.toLocaleString("nb-NO", { maximumFractionDigits: 1 });

// 1. Prosessoren venter. Velg en teknologi og se hvor mange sykler prosessoren står og venter.
function Venting() {
  const [valgt, setValgt] = useState(1);
  const t = TEKNOLOGI[valgt];
  const ruter = Math.min(Math.ceil(t.hoy), 70);
  return (
    <div className="t4160-m10-kort">
      <div className="t4160-m10-kort-hode">
        <span className="t4160-m10-nr">1</span>
        <span className="t4160-m10-tittel">Prosessoren venter</span>
      </div>
      <p>En prosessorsyklus tar <strong>1 ns</strong>. Hvert minneoppslag blir da et antall sykler med venting.</p>
      <div className="t4160-m10-valg" role="group" aria-label="Velg minneteknologi">
        {TEKNOLOGI.map((m, i) => (
          <button key={m.navn} type="button" className="t4160-knapp" aria-pressed={i === valgt} onClick={() => setValgt(i)}>
            {m.navn}
          </button>
        ))}
      </div>
      <div className="t4160-m10-tall" style={{ color: rolleStil(t.rolle).side }}>
        {fmt(t.lav)}–{fmt(t.hoy)} sykler
      </div>
      <p className="t4160-m10-tekst-liten">{t.navn} svarer på {t.tid}. Hver rute under er én syklus.</p>
      <div className="t4160-m10-ruter" aria-hidden="true">
        {Array.from({ length: ruter }, (_, k) => (
          <span key={k} className="t4160-m10-rute" style={{ background: rolleStil(t.rolle).bg, border: `1px solid ${rolleStil(t.rolle).c}` }} />
        ))}
      </div>
      {t.hoy > 70 && <p className="t4160-m10-tekst-liten">Viser 70 av {fmt(Math.ceil(t.hoy))} sykler. Resten får ikke plass på skjermen.</p>}
    </div>
  );
}

// 2. Tre egenskaper i et plan: fart mot pris. Ingen teknologi er øverst til høyre (raskt og billig).
function Plan() {
  return (
    <div className="t4160-m10-kort">
      <div className="t4160-m10-kort-hode">
        <span className="t4160-m10-nr">2</span>
        <span className="t4160-m10-tittel">Ingen har alle tre</span>
      </div>
      <div className="t4160-m10-rad">
        <svg viewBox="0 0 500 244" width={500} xmlns="http://www.w3.org/2000/svg" role="img" className="t4160-m10-svg" aria-label="Fart mot pris: SRAM er raskest og dyrest, disk er tregest og billigst. DRAM og Flash ligger mellom.">
          <line x1={96} y1={212} x2={490} y2={212} stroke="var(--muted)" strokeWidth={2} />
          <line x1={96} y1={212} x2={96} y2={14} stroke="var(--muted)" strokeWidth={2} />
          <text x={300} y={236} textAnchor="middle" style={{ fill: "var(--muted)", fontSize: 13 }}>Tregere →</text>
          <text x={88} y={22} textAnchor="end" style={{ fill: "var(--muted)", fontSize: 13 }}>Dyrere</text>
          <text x={88} y={208} textAnchor="end" style={{ fill: "var(--muted)", fontSize: 13 }}>Billigere</text>
          <line x1={160} y1={42} x2={400} y2={174} stroke="var(--muted)" strokeWidth={1.5} strokeDasharray="5 5" />
          {TEKNOLOGI.map(m => {
            const s = rolleStil(m.rolle);
            return (
              <g key={m.navn}>
                <rect x={m.x - 55} y={m.y - 20} width={110} height={40} rx={9} fill={s.bg} stroke={s.c} strokeWidth={2.5} />
                <text x={m.x} y={m.y - 2} textAnchor="middle" style={{ fill: s.tekst, fontSize: 14, fontWeight: 600 }}>{m.navn}</text>
                <text x={m.x} y={m.y + 13} textAnchor="middle" style={{ fill: s.tekst, fontSize: 11 }}>{m.kort}</text>
              </g>
            );
          })}
        </svg>
        <p className="t4160-m10-tekst">Den stiplede linjen viser avveiningen: jo raskere, jo dyrere.</p>
      </div>
    </div>
  );
}

// 3. Hierarkiet. Gjenbruker figuren, med ett punkt som forklaring.
function Hierarki() {
  return (
    <div className="t4160-m10-kort">
      <div className="t4160-m10-kort-hode">
        <span className="t4160-m10-nr">3</span>
        <span className="t4160-m10-tittel">Derfor brukes flere minner</span>
      </div>
      <p>CPU spør cachen først. Bare ved bom går den til hovedminnet.</p>
      <FigurHierarki />
    </div>
  );
}

// 4. SRAM. En latch holder verdien bare så lenge det er strøm.
function Latch() {
  const [bit, setBit] = useState<0 | 1 | null>(1);
  const [strom, setStrom] = useState(true);
  const vis = bit === null ? "?" : String(bit);
  const s = rolleStil(ROLLE_FOR.verdi);
  return (
    <div className="t4160-m10-kort">
      <div className="t4160-m10-kort-hode">
        <span className="t4160-m10-nr">4</span>
        <span className="t4160-m10-tittel">SRAM: verdien forsvinner uten strøm</span>
      </div>
      <p>Én bit lagres i en latch. Den trenger ingen refresh, men den er dyr og tar plass.</p>
      <div className="t4160-m10-to-kol">
        <svg viewBox="0 0 240 150" width={240} xmlns="http://www.w3.org/2000/svg" role="img" className="t4160-m10-svg" aria-label={`SRAM-bit: verdi ${vis}, strøm ${strom ? "på" : "av"}`}>
          <rect x={60} y={20} width={120} height={100} rx={12} fill={s.bg} stroke={s.c} strokeWidth={3} />
          <text x={120} y={44} textAnchor="middle" style={{ fill: PASTELL_DEMPET, fontSize: 13 }}>latch</text>
          <text x={120} y={100} textAnchor="middle" style={{ fill: strom ? s.tekst : PASTELL_DEMPET, fontSize: 48, fontWeight: 600 }}>{vis}</text>
          <circle cx={120} cy={138} r={6} fill={strom ? "#16a34a" : "#dc2626"} />
          <text x={132} y={142} style={{ fill: "var(--muted)", fontSize: 12 }}>{strom ? "strøm på" : "strøm av"}</text>
        </svg>
        <div>
          <div className="t4160-m10-valg">
            <button type="button" className="t4160-knapp" disabled={!strom} onClick={() => setBit(0)}>Sett 0</button>
            <button type="button" className="t4160-knapp" disabled={!strom} onClick={() => setBit(1)}>Sett 1</button>
            {strom
              ? <button type="button" className="t4160-knapp" onClick={() => { setStrom(false); setBit(null); }}>Slå av strømmen</button>
              : <button type="button" className="t4160-knapp" onClick={() => { setStrom(true); setBit(null); }}>Slå på strømmen</button>}
          </div>
          <p className="t4160-m10-tekst-liten">
            {strom ? "Verdien holder seg så lenge strømmen er på." : "Verdien er borte. Ved strøm på igjen vet ikke cellen hva den lagret."}
          </p>
        </div>
      </div>
    </div>
  );
}

// 5. SRAM-bit (lærebokfigur A.9.3) med forklaring. Figuren står der den forklarer.
function SramBit() {
  return (
    <div className="t4160-m10-kort">
      <div className="t4160-m10-kort-hode">
        <span className="t4160-m10-nr">5</span>
        <span className="t4160-m10-tittel">Én SRAM-bit, av grunnleggende porter</span>
      </div>
      <p>Figuren viser en bit bygget av en OG-port og en latch. Lesing og skriving skjer på ordlinja.</p>
      <FigurSramCelle />
      <ol className="t4160-m10-steg">
        <li><strong>Ordlinja</strong> er aktiv, fordi dekoderen valgte raden.</li>
        <li><strong>Skrivesignal C</strong> gir en puls, og latchen tar imot Din.</li>
        <li><strong>Latchen</strong> holder verdien, også når ordlinja er av.</li>
        <li><strong>Tristate</strong> slipper Q ut på Dout bare når ordlinja er aktiv.</li>
      </ol>
    </div>
  );
}

// 6. Prøv selv: en 4 × 2 SRAM-array.
function SramArray() {
  return (
    <div className="t4160-m10-kort">
      <div className="t4160-m10-kort-hode">
        <span className="t4160-m10-nr">6</span>
        <span className="t4160-m10-tittel">Prøv selv: fire adresser</span>
      </div>
      <SimSram />
    </div>
  );
}

// 7. DRAM-cellen (lærebokfigur A.9.5). Ladningen lekker. Er den først under grensen, er verdien tapt.
const GRENSE = 50;
const LEKKASJE = 15;
function DramCelle() {
  const [lad, setLad] = useState(100);
  const [tapt, setTapt] = useState(false);
  const s = rolleStil(ROLLE_FOR.kilde);
  const lesbar = !tapt && lad > GRENSE;

  // Skriv er en ny skriving. Den kan aldri hente tilbake en tapt verdi, bare lagre en ny.
  const skriv = () => {
    setLad(100);
    setTapt(false);
  };
  const vent = () => {
    const ny = Math.max(0, lad - LEKKASJE);
    setLad(ny);
    if (ny <= GRENSE) setTapt(true);
  };
  // Refresh holder en gyldig verdi oppe. Når verdien er tapt, har refresh ingenting å bevare.
  const refresh = () => {
    if (tapt) return;
    setLad(100);
  };

  let melding: string;
  if (tapt) melding = "Verdien er tapt. Ladningen var under grensen, og refresh kan ikke hente den tilbake.";
  else if (lad <= GRENSE + LEKKASJE) melding = "Nær grensen. Refresh nå, før verdien blir tapt.";
  else melding = "Lesbar. Refresh holder verdien oppe.";

  const hoyde = 100 * (lad / 100);
  return (
    <div className="t4160-m10-kort">
      <div className="t4160-m10-kort-hode">
        <span className="t4160-m10-nr">7</span>
        <span className="t4160-m10-tittel">DRAM: én transistor, én kondensator</span>
      </div>
      <p>Ordlinja åpner transistoren. Bitlinja skriver ladning inn i kondensatoren, eller leser den ut. Ladningen lekker, så cellen må refreshes.</p>
      <div className="t4160-m10-to-kol">
        <svg viewBox="0 0 220 180" width={220} xmlns="http://www.w3.org/2000/svg" role="img" className="t4160-m10-svg" aria-label={`DRAM-celle: ladning ${lad} av 100. ${tapt ? "Verdien er tapt." : lesbar ? "Lesbar." : ""}`}>
          <text x={6} y={16} style={{ fill: "var(--muted)", fontSize: 12 }}>ordlinje</text>
          <line x1={60} y1={24} x2={60} y2={70} stroke="var(--muted)" strokeWidth={2} />
          <rect x={44} y={70} width={32} height={16} rx={3} fill={s.bg} stroke={s.c} strokeWidth={2} />
          <line x1={60} y1={86} x2={60} y2={100} stroke="var(--muted)" strokeWidth={2} />
          <line x1={20} y1={100} x2={120} y2={100} stroke="var(--muted)" strokeWidth={2} />
          <text x={6} y={96} style={{ fill: "var(--muted)", fontSize: 12 }}>bitlinje</text>
          <line x1={120} y1={100} x2={150} y2={100} stroke="var(--muted)" strokeWidth={2} />
          <rect x={150} y={60} width={48} height={100} rx={4} fill="var(--surface)" stroke={s.c} strokeWidth={2} />
          <rect x={152} y={158 - hoyde * 0.96} width={44} height={Math.max(0, hoyde * 0.96)} fill={s.bg} />
          <line x1={150} y1={110} x2={198} y2={110} stroke="var(--fg)" strokeDasharray="4 3" strokeWidth={1} />
          <text x={174} y={176} textAnchor="middle" style={{ fill: "var(--muted)", fontSize: 11 }}>{lad} av 100</text>
          <text x={6} y={130} style={{ fill: "var(--muted)", fontSize: 11 }}>Transistor: bryter</text>
          <text x={6} y={146} style={{ fill: "var(--muted)", fontSize: 11 }}>Kondensator: ladning</text>
          <text x={6} y={162} style={{ fill: "var(--muted)", fontSize: 11 }}>Grense: {GRENSE}</text>
        </svg>
        <div>
          <div className="t4160-m10-tall" style={{ color: lesbar ? s.side : "var(--muted)" }}>
            {tapt ? "?" : "1"}
          </div>
          <p className="t4160-m10-tekst-liten">Verdien som kan leses: {tapt ? "ingen" : "1"}. Ladning nå: {lad}.</p>
          <div className="t4160-m10-valg">
            <button type="button" className="t4160-knapp" onClick={vent}>Vent 1 ms</button>
            <button type="button" className="t4160-knapp" onClick={refresh} disabled={tapt}>Refresh</button>
            <button type="button" className="t4160-knapp" onClick={skriv}>Skriv 1 på nytt</button>
          </div>
          <p className={tapt ? "t4160-m10-advarsel" : "t4160-m10-tekst-liten"}>{melding}</p>
          <p className="t4160-m10-tekst-liten">Forenklet demo: ladningen minker jevnt.</p>
        </div>
      </div>
    </div>
  );
}

// 8. DRAM-brikken (lærebokfigur A.9.6): RAS og CAS velger én bit av mange.
function DramBrikke() {
  return (
    <div className="t4160-m10-kort">
      <div className="t4160-m10-kort-hode">
        <span className="t4160-m10-nr">8</span>
        <span className="t4160-m10-tittel">DRAM-brikken: RAS og CAS</span>
      </div>
      <p>Adressen deles i to. RAS velger rad, og CAS velger bit i raden.</p>
      <FigurDramBrikke />
      <ol className="t4160-m10-steg">
        <li><strong>RAS</strong> sender radadressen. Radvelgeren åpner én av 2048 rader.</li>
        <li><strong>Matrisen</strong> leser hele raden inn i kolonnelatchene.</li>
        <li><strong>CAS</strong> sender kolonneadressen, og multiplekseren velger én bit.</li>
        <li><strong>Lesing tømmer kondensatoren, så verdien må skrives tilbake.</strong></li>
      </ol>
    </div>
  );
}

// 9. Adressebit. Antall rader bestemmer antall adressebit.
const RADER = [2, 4, 8, 16, 32, 64, 128, 256, 512, 1024, 2048] as const;
function Adressebit() {
  const [i, setI] = useState(3);
  const rader = RADER[i];
  const bit = Math.round(Math.log2(rader));
  return (
    <div className="t4160-m10-kort">
      <div className="t4160-m10-kort-hode">
        <span className="t4160-m10-nr">9</span>
        <span className="t4160-m10-tittel">Hvor mange adressebit?</span>
      </div>
      <label className="t4160-m10-velger">
        Antall rader:&nbsp;
        <select value={i} onChange={e => setI(Number(e.target.value))} className="t4160-m10-select">
          {RADER.map((r, k) => (
            <option key={r} value={k}>{r}</option>
          ))}
        </select>
      </label>
      <div className="t4160-m10-mellom">
        2<sup>{bit}</sup> = {rader}&nbsp;&nbsp;→&nbsp;&nbsp;<strong>{bit} adressebit</strong>
      </div>
      <p className="t4160-m10-tekst-liten">Hver adressebit dobler antall rader du kan velge mellom.</p>
    </div>
  );
}

// 10. Forhold. Regn ut hvor mange ganger tregere, med mellomregning.
function FlashOgDisk() {
  return (
    <div className="t4160-m10-kort">
      <div className="t4160-m10-kort-hode">
        <span className="t4160-m10-nr">11</span>
        <span className="t4160-m10-tittel">Flash og disk: ikke-volatile, men tregere</span>
      </div>
      <ul className="t4160-m10-tekst-liten">
        <li><strong>Flash</strong> er en EEPROM. Hver celle tåler bare et begrenset antall skrivinger, så skrivingen fordeles over hele minnet («wear leveling»).</li>
        <li><strong>Magnetisk disk</strong> er ikke tilfeldig aksess. Lesehodet må flyttes til riktig spor, og platen må rotere til riktig sektor. Lønnsomt når mye data leses etter at hodet står riktig.</li>
      </ul>
    </div>
  );
}

function Forhold() {
  return (
    <div className="t4160-m10-kort">
      <div className="t4160-m10-kort-hode">
        <span className="t4160-m10-nr">10</span>
        <span className="t4160-m10-tittel">Hvor mange ganger tregere?</span>
      </div>
      <div className="t4160-m10-mellom">
        DRAM: 50 ns ÷ SRAM: 0,5 ns = <strong>100 ganger</strong>
      </div>
      <p className="t4160-m10-tekst-liten">Del den tregere tiden på den raskere. Enhetene må være like.</p>
    </div>
  );
}

export function Tema101() {
  return (
    <div className="t4160-tema t4160-m10">
      <p className="t4160-ingress">Minne bør være raskt, stort og billig. Ingen teknologi er alle tre, så datamaskiner bruker flere.</p>

      <Venting />
      <Plan />
      <Hierarki />
      <Latch />
      <SramBit />
      <SramArray />
      <DramCelle />
      <DramBrikke />
      <Adressebit />
      <Forhold />
      <FlashOgDisk />

      <div className="t4160-m10-husk">
        <strong>Husk</strong>
        <ul>
          <li><strong>Cache</strong> = SRAM, raskt og dyrt. <strong>Hovedminne</strong> = DRAM.</li>
          <li><strong>SRAM</strong> og <strong>DRAM</strong> mister verdien uten strøm. Flash og disk gjør ikke det.</li>
          <li><strong>DRAM</strong> må refreshes før ladningen blir for lav. Tapt verdi kan ikke hentes tilbake.</li>
          <li>Adressebit: 2<sup>n</sup> = antall rader.</li>
        </ul>
      </div>

      <h3>Eksamen</h3>
      <EksamenOrd21Hierarki />
      <ProvSelv
        sporsmal={<p>Cachen har aksesstid 0,5 ns, og hovedminnet har 50 ns. Hvor mange ganger raskere er cachen?</p>}
        svar={<p>50 ÷ 0,5 = <strong>100 ganger</strong>.</p>}
      />
    </div>
  );
}
