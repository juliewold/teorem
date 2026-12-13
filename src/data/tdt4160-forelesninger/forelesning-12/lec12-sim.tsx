import { useMemo, useState, type ReactNode } from "react";
import {
  KONSISTENS_OPS, FLETINGER, START_KOHERENS, LAREBOKEN_540, amdahl, amdahlKommunikasjon, flynnEksempel, kjorKoherens,
  lovligeUtfall, numaLatens, roofline, simdForgrening, type Flynn, type Handling, type Koherens,
} from "./lec12-logikk";
import { f12Stil, type F12Rolle } from "./lec12-farger";
import { SimIntro } from "../shared/simulering";

// Simuleringene i forelesning 12. Tallene er de samme som i fagmodellen, og testene står i tests/tdt4160-forelesning-12.test.mjs.

const nb = (n: number, d = 0) => n.toLocaleString("nb-NO", { maximumFractionDigits: d, minimumFractionDigits: d });
const kort = (n: number, d = 2) => (Number.isFinite(n) ? nb(n, d) : "∞");
// Tre gjeldende siffer uten tiers-potens. Brukes der mellomregningene kan være små, for eksempel 0,1125.
const fig = (n: number) => {
  if (!Number.isFinite(n)) return "∞";
  if (n === 0) return "0";
  return nb(n, Math.max(0, 2 - Math.floor(Math.log10(Math.abs(n)))));
};
// Tre gjeldende siffer, og tiers-potens for svært store og svært små tall. Brukes der tallene kan variere over mange størrelsesordener (Roofline).
const SUP: Record<string, string> = { "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴", "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹", "-": "⁻" };
const sig = (n: number) => {
  if (!Number.isFinite(n)) return "∞";
  if (n === 0) return "0";
  const e = Math.floor(Math.log10(Math.abs(n)));
  if (e >= 4 || e <= -3) return `${nb(n / 10 ** e, 2)} · 10${String(e).split("").map(c => SUP[c]).join("")}`;
  return nb(n, Math.max(0, 2 - e));
};

function Simboks({ tittel, children, label }: { tittel: string; children: ReactNode; label?: string }) {
  return (
    <section className="t4160-f12-sim" aria-label={label ?? tittel}>
      <h4 className="t4160-f12-sim-tittel">{tittel}</h4>
      {children}
    </section>
  );
}

function Brikke({ rolle, children }: { rolle: F12Rolle; children: ReactNode }) {
  const s = f12Stil(rolle);
  return <span className="t4160-f12-brikke" style={{ background: s.bg, color: s.tekst, borderColor: s.c }}>{children}</span>;
}

function Valg<T extends string | number>({ verdier, valgt, sett, navn, vis = String }: { verdier: readonly T[]; valgt: T; sett: (v: T) => void; navn: string; vis?: (v: T) => string }) {
  return (
    <div className="t4160-f12-knapperad" role="group" aria-label={navn}>
      {verdier.map(v => (
        <button key={String(v)} type="button" className={`t4160-knapp${valgt === v ? " t4160-f12-aktiv" : ""}`} aria-pressed={valgt === v} onClick={() => sett(v)}>
          {vis(v)}
        </button>
      ))}
    </div>
  );
}

// To kolonner på bred skjerm: knapper og figur står fast til venstre, og forklaring og steg står til høyre.
// Samme prinsipp som i F4 og F6, slik at figuren og det aktive steget er synlige samtidig.
function Delt({ venstre, hoyre }: { venstre: ReactNode; hoyre: ReactNode }) {
  return (
    <div className="t4160-f12-delt">
      <div className="t4160-f12-delt-venstre">{venstre}</div>
      <div className="t4160-f12-delt-hoyre">{hoyre}</div>
    </div>
  );
}

// ---- Simulering 1: Flynns taksonomi ----

const TYPER: { type: Flynn; tittel: string }[] = [
  { type: "SISD", tittel: "SISD: én instruksjon, ett dataelement" },
  { type: "SIMD", tittel: "SIMD: én instruksjon, mange dataelementer" },
  { type: "MISD", tittel: "MISD: mange instruksjoner, ett dataelement" },
  { type: "MIMD", tittel: "MIMD: mange instruksjoner, mange dataelementer" },
];

const MISD_OPERASJONER = ["+1", "×2", "−3", "+5", "×4", "−1", "+2", "×3"];

// Hver enhet får sin egen instruksjonsstrøm og datastrøm. SISD og SIMD har én prosessor, men SIMD-prosessoren har flere baner.
export function SimFlynn() {
  const [type, setType] = useState<Flynn>("SISD");
  const [n, setN] = useState(4);
  const e = flynnEksempel(type, n);
  const data = Array.from({ length: n }, (_, i) => i + 1);
  return (
    <Simboks tittel="Flynns taksonomi: samme oppgave, fire måter å utføre den på">
      <SimIntro eksempel={"Flynns taksonomi: samme oppgave kan utføres på fire måter, avhengig av hvor mange instruksjons- og datastrømmer som finnes."} gitt={"Oppgaven og antall elementer, valgt i simuleringen. Egen illustrasjon, ikke eksamensoppgave."} finn={"Hvilken klasse hver utførelse tilhører, og hvor mange strømmer den bruker."} />
      <Delt
        venstre={<>
          <p className="t4160-f12-sim-tekst">Oppgaven er å legge til 1 til hvert av tallene 1 til {n}. Velg hvordan maskinen gjør det.</p>
          <div className="t4160-f12-flynn-matrise" role="group" aria-label="Velg Flynn-klasse">
            <span />
            <span className="t4160-f12-flynn-akse">Én datastrøm</span>
            <span className="t4160-f12-flynn-akse">Mange datastrømmer</span>
            <span className="t4160-f12-flynn-akse">Én instruksjonsstrøm</span>
            {(["SISD", "SIMD"] as const).map(k => (
              <button key={k} type="button" className={`t4160-f12-flynn-celle${type === k ? " t4160-f12-aktiv" : ""}`} aria-pressed={type === k} onClick={() => setType(k)}>
                <strong>{k}</strong> <span>{TYPER.find(t => t.type === k)?.tittel.split(": ")[1]}</span>
              </button>
            ))}
            <span className="t4160-f12-flynn-akse">Mange instruksjonsstrømmer</span>
            {(["MISD", "MIMD"] as const).map(k => (
              <button key={k} type="button" className={`t4160-f12-flynn-celle${type === k ? " t4160-f12-aktiv" : ""}`} aria-pressed={type === k} onClick={() => setType(k)}>
                <strong>{k}</strong> <span>{TYPER.find(t => t.type === k)?.tittel.split(": ")[1]}</span>
              </button>
            ))}
          </div>
          <Valg verdier={[2, 4, 8] as const} valgt={n as 2 | 4 | 8} sett={setN} navn="Antall dataelementer" vis={v => `n = ${v}`} />
          <p className="t4160-f12-sim-tekst"><strong>{TYPER.find(t => t.type === type)?.tittel}</strong></p>
          <div className="t4160-f12-flynn" aria-label={`Prosessorer og strømmer for ${type}`}>
            <div className="t4160-f12-flynn-rad">
              <span className="t4160-f12-flynn-etikett">Prosessorer</span>
              {Array.from({ length: e.prosessorer }, (_, i) => (
                <span key={i} className="t4160-f12-enhet" style={{ background: f12Stil("prosessor").bg, borderColor: f12Stil("prosessor").c, color: f12Stil("prosessor").tekst }}>
                  {e.prosessorer === 1 && type === "SIMD" ? "Én prosessor" : `P${i}`}
                </span>
              ))}
            </div>
            <div className="t4160-f12-flynn-rad">
              <span className="t4160-f12-flynn-etikett">Instruksjoner</span>
              {type === "SISD" && <Brikke rolle="instruksjon">+1 (én om gangen)</Brikke>}
              {type === "SIMD" && <Brikke rolle="instruksjon">+1 på alle baner</Brikke>}
              {type === "MIMD" && data.map(i => <Brikke key={i} rolle="instruksjon">{`+1 · P${i - 1}`}</Brikke>)}
              {type === "MISD" && data.map((_, i) => <Brikke key={i} rolle="instruksjon">{MISD_OPERASJONER[i] ?? "+1"}</Brikke>)}
            </div>
            <div className="t4160-f12-flynn-rad">
              <span className="t4160-f12-flynn-etikett">Data</span>
              {type === "MISD"
                ? <Brikke rolle="data">a = 1 gjennom alle steg</Brikke>
                : data.map(i => <Brikke key={i} rolle="data">{`a${i - 1} = ${i}`}</Brikke>)}
            </div>
          </div>
        </>}
        hoyre={<>
          <h5 className="t4160-f12-sim-under">Klokkesykler og speedup</h5>
          <ul className="t4160-f12-formler">
            <li>Klokkesykler: <Brikke rolle="tilstand">{e.klokkesykler}</Brikke> for å behandle {type === "MISD" ? "ett element" : `${n} element${n === 1 ? "" : "er"}`}.</li>
            <li>Speedup mot SISD: {e.klokkesykler < n ? `${n} / ${e.klokkesykler}` : `${kort(e.speedupMotSISD, 0)}`} = <Brikke rolle="resultat">{kort(e.speedupMotSISD, 0)}</Brikke>.</li>
          </ul>
          <p className="t4160-f12-merk">
            {type === "MISD" && "MISD gir ingen speedup for ett element. Den er mest brukt som samlebånd med mange steg, og har få moderne eksempler."}
            {type === "SIMD" && "Alle banene gjør samme operasjon, så instruksjonen hentes én gang for alle elementene."}
            {type === "MIMD" && "Hver prosessor kjører sin egen instruksjon, og alle er ferdige på samme sykel i dette eksemplet."}
            {type === "SISD" && "Én instruksjon om gangen. Med n elementer tar det n sykler."}
          </p>
        </>}
      />
    </Simboks>
  );
}

// ---- Simulering 2: Amdahls lov og skalering ----

const PROSESSORER = [1, 2, 4, 8, 16, 32, 64, 128, 256] as const;

// Graf med log2-akse for antall prosessorer. Y-aksen er speedup.
function AmdahlGraf({ T, f, k, p }: { T: number; f: number; k: number; p: number }) {
  const W = 460;
  const H = 240;
  const x0 = 46;
  const x1 = W - 16;
  const y0 = H - 34;
  const y1 = 14;
  const maks = f === 1 ? 256 : Math.min(256, amdahl(T, f, 256).speedup * 1.1);
  const xs = Array.from({ length: 9 }, (_, i) => Math.pow(2, i));
  const ymax = Math.max(8, Math.pow(2, Math.ceil(Math.log2(Math.max(2, maks)))));
  const X = (q: number) => x0 + (Math.log2(q) / 8) * (x1 - x0);
  // Speedup under 1 vises også, ned til 1/8. Verdier under det klemmes til aksen, og grafen sier fra om det.
  const YMIN = 0.125;
  const Y = (s: number) => y0 - ((Math.log2(Math.min(ymax, Math.max(YMIN, s))) + 3) / (Math.log2(ymax) + 3)) * (y0 - y1);
  const klemt = Array.from({ length: 9 }, (_, i) => amdahlKommunikasjon(T, f, Math.pow(2, i), k).speedup).some(s => s < YMIN);
  const punkter: string[] = [];
  for (let q = 1; q <= 256; q *= 2) punkter.push(`${X(q)},${Y(amdahlKommunikasjon(T, f, q, k).speedup)}`);
  const ideal = xs.map(q => `${X(q)},${Y(Math.min(q, ymax))}`).join(" ");
  const maksLinje = f < 1 ? Y(1 / (1 - f)) : null;
  const yTicks = Array.from({ length: Math.log2(ymax) + 4 }, (_, i) => Math.pow(2, i - 3));
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="t4160-f12-svg t4160-f12-graf" role="img" aria-label="Speedup som funksjon av antall prosessorer">
      <line x1={x0} y1={y0} x2={x1} y2={y0} style={{ stroke: "var(--muted)" }} />
      <line x1={x0} y1={y0} x2={x0} y2={y1} style={{ stroke: "var(--muted)" }} />
      {xs.map(q => (
        <g key={q}>
          <line x1={X(q)} y1={y0} x2={X(q)} y2={y0 + 4} style={{ stroke: "var(--muted)" }} />
          <Tk x={X(q)} y={y0 + 16} t={String(q)} />
        </g>
      ))}
      {yTicks.map(s => (
        <g key={s}>
          <line x1={x0 - 4} y1={Y(s)} x2={x0} y2={Y(s)} style={{ stroke: "var(--muted)" }} />
          <Tk x={x0 - 8} y={Y(s) + 4} t={s < 1 ? `1/${Math.round(1 / s)}` : String(s)} anker="end" />
        </g>
      ))}
      <Tk x={(x0 + x1) / 2} y={H - 4} t="Antall prosessorer (logaritmisk)" />
      <polyline points={ideal} style={{ fill: "none", stroke: "var(--muted)", strokeDasharray: "4 4" }} />
      {maksLinje !== null && <line x1={x0} y1={maksLinje} x2={x1} y2={maksLinje} style={{ stroke: f12Stil("advarsel").c, strokeDasharray: "2 3" }} />}
      {maksLinje !== null && <Tk x={x1} y={maksLinje - 5} t={`maks ${kort(1 / (1 - f), 1)}`} anker="end" farge={f12Stil("advarsel").tekst} />}
      {klemt && <Tk x={x0 + 8} y={y0 - 8} t="Verdier under 1/8 er vist ved aksen." anker="start" />}
      <polyline points={punkter.join(" ")} style={{ fill: "none", stroke: f12Stil("prosessor").c, strokeWidth: 2.5 }} />
      {[1, 2, 4, 8, 16, 32, 64, 128, 256].filter(q => q <= 256).map(q => (
        <circle key={q} cx={X(q)} cy={Y(amdahlKommunikasjon(T, f, q, k).speedup)} r={q === p ? 5 : 2.5} style={{ fill: q === p ? f12Stil("tilstand").c : f12Stil("prosessor").c }} />
      ))}
    </svg>
  );
}

function Tk({ x, y, t, anker = "middle", farge = "var(--muted)" }: { x: number; y: number; t: string; anker?: "start" | "middle" | "end"; farge?: string }) {
  return <text x={x} y={y} textAnchor={anker} className="t4160-f12-svgtekst" style={{ fill: farge, fontSize: 11 }}>{t}</text>;
}

// Tidslinje: én rad per prosessor. Seriell del kjøres av P0, og de andre venter. Så deler alle den parallelle delen.
function Tidslinje({ T, f, p, k }: { T: number; f: number; p: number; k: number }) {
  const r = amdahlKommunikasjon(T, f, p, k);
  const seriell = (1 - f) * T;
  const parallell = (f * T) / p;
  const kom = k * (p - 1);
  const vis = Math.min(p, 8);
  const W = 460;
  const x0 = 60;
  const bredde = W - x0 - 8;
  const sc = (t: number) => (t / r.tid) * bredde;
  const rad = 22;
  return (
    <svg viewBox={`0 0 ${W} ${vis * rad + 34}`} className="t4160-f12-svg" role="img" aria-label={`Tidslinje for ${p} prosessorer`}>
      {Array.from({ length: vis }, (_, i) => {
        const y = 8 + i * rad;
        let x = x0;
        const seg = (w: number, rolle: F12Rolle, tekst: string) => {
          const el = <g key={`${i}-${tekst}-${x}`}><rect x={x} y={y} width={Math.max(0, w)} height={16} rx={3} style={{ fill: f12Stil(rolle).bg, stroke: f12Stil(rolle).c }} />{w > 26 && <Tk x={x + w / 2} y={y + 12} t={tekst} farge={f12Stil(rolle).tekst} />}</g>;
          x += w;
          return el;
        };
        return (
          <g key={i}>
            <Tk x={x0 - 6} y={y + 12} t={`P${i}`} anker="end" />
            {i === 0 ? seg(sc(seriell), "tilstand", "seriell") : seg(sc(seriell), "advarsel", "venter")}
            {seg(sc(parallell), "data", "parallell")}
            {i === 0 && kom > 0 ? seg(sc(kom), "synk", "komm.") : null}
          </g>
        );
      })}
      {p > vis && <Tk x={x0} y={vis * rad + 22} t={`… ${p - vis} prosessorer til, med samme mønster`} anker="start" />}
    </svg>
  );
}

export function SimAmdahl() {
  const [T, setT] = useState(100);
  const [fProsent, setFProsent] = useState(90);
  const [p, setP] = useState<number>(8);
  const [k, setK] = useState(0);
  const [modus, setModus] = useState<"sterk" | "svak">("sterk");
  const f = fProsent / 100;
  const r = useMemo(() => amdahlKommunikasjon(T, f, p, k), [T, f, p, k]);
  const basis = amdahl(T, f, p);
  return (
    <Simboks tittel="Amdahls lov: endre den parallelle andelen og antall prosessorer">
      <SimIntro eksempel={"Amdahls lov: den seriedelen av programmet begrenser speedupen, uansett hvor mange prosessorer du legger til."} gitt={"Parallell andel f og antall prosessorer, valgt i simuleringen. Egne tall."} finn={"Speedupen, og grensen den nærmer seg."} />
      <Delt
        venstre={<>
          <div className="t4160-f12-skjema">
            <label>Opprinnelig tid T<input className="t4160-f12-velg" type="number" min={1} value={T} onChange={e => setT(Math.max(1, Number(e.target.value) || 1))} /></label>
            <label>Parallell andel f: {fProsent} %<input type="range" min={0} max={100} step={5} value={fProsent} onChange={e => setFProsent(Number(e.target.value))} /></label>
            <label>Kommunikasjon per prosessor k: {k}<input type="range" min={0} max={5} step={0.5} value={k} onChange={e => setK(Number(e.target.value))} /></label>
          </div>
          <p className="t4160-f12-sim-tekst">Antall prosessorer p:</p>
          <Valg verdier={PROSESSORER} valgt={p as (typeof PROSESSORER)[number]} sett={setP} navn="Velg antall prosessorer" />
          <p className="t4160-f12-sim-tekst">Hvilken type skalering vil du se?</p>
          <Valg verdier={["sterk", "svak"] as const} valgt={modus} sett={setModus} navn="Velg skalering" vis={v => (v === "sterk" ? "Sterk: samme problem" : "Svak: problemet vokser")} />
          {modus === "sterk" && (
            <>
              <Tidslinje T={T} f={f} p={p} k={k} />
              <div className="t4160-f12-legend">
                <Brikke rolle="tilstand">seriell del</Brikke>
                <Brikke rolle="data">parallell del (f·T/p)</Brikke>
                <Brikke rolle="advarsel">venter</Brikke>
                {k > 0 && <Brikke rolle="synk">kommunikasjon</Brikke>}
              </div>
              <AmdahlGraf T={T} f={f} k={k} p={p} />
            </>
          )}
        </>}
        hoyre={modus === "sterk" ? (
          <>
            <ol className="t4160-f12-formler" aria-label="Mellomregninger">
              <li>Seriell del: (1 − f) · T = (1 − {fig(f)}) · {T} = <Brikke rolle="tilstand">{fig(basis.seriell)}</Brikke></li>
              <li>Parallell del: f · T / p = {fig(f)} · {T} / {p} = <Brikke rolle="data">{fig(basis.parallell)}</Brikke></li>
              <li>Kommunikasjon: k · (p − 1) = {k} · {p - 1} = <Brikke rolle="synk">{kort(k * (p - 1), 2)}</Brikke></li>
              <li>Ny tid: {fig(basis.seriell)} + {fig(basis.parallell)} + {kort(k * (p - 1), 2)} = <Brikke rolle="resultat">{fig(r.tid)}</Brikke></li>
              <li>Speedup: T / ny tid = {T} / {fig(r.tid)} = <Brikke rolle="resultat">{fig(r.speedup)}</Brikke></li>
              <li>Effektivitet: speedup / p = {fig(r.speedup)} / {p} = <Brikke rolle="resultat">{fig(r.effektivitet)}</Brikke></li>
              <li>Maksimal speedup: 1 / (1 − f) = <Brikke rolle="advarsel">{f === 1 ? "∞" : kort(1 / (1 - f), 2)}</Brikke></li>
              <li>Venting: p · ny tid − T = {p} · {fig(r.tid)} − {T} = <Brikke rolle="advarsel">{fig(r.venting)}</Brikke> prosessortid</li>
            </ol>
            <p className="t4160-f12-merk">Den stiplede linjen er ideell speedup, lik p. Den røde linjen er grensen 1 / (1 − f).</p>
          </>
        ) : (
          <>
            <p className="t4160-f12-sim-tekst">Her vokser arbeidet med p, og hver prosessor gjør like mye parallelt arbeid. Den sekvensielle delen er konstant.</p>
            <SvakSkalering />
          </>
        )}
      />
    </Simboks>
  );
}

function SvakSkalering() {
  const s = 2;
  const P0 = 8;
  const rader = [1, 2, 4, 8].map(p => ({ p, arbeid: s + p * P0, tid: s + P0 }));
  const maks = Math.max(...rader.map(r => r.arbeid));
  return (
    <table className="t4160-f12-tabell">
      <thead>
        <tr><th>p</th><th>Arbeid (enheter)</th><th>Tid</th><th>Gjennomstrømming</th></tr>
      </thead>
      <tbody>
        {rader.map(r => (
          <tr key={r.p}>
            <td>{r.p}</td>
            <td><span className="t4160-f12-stolpe" style={{ width: `${(r.arbeid / maks) * 100}%`, background: f12Stil("data").bg, borderColor: f12Stil("data").c }}>{r.arbeid}</span></td>
            <td>{r.tid}</td>
            <td>{kort(r.arbeid / r.tid, 2)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

// ---- Simulering 3: multiprosessorer og lokal og ekstern minnetilgang ----

export function SimMinne() {
  const [andel, setAndel] = useState(75);
  const [antall, setAntall] = useState(1000);
  const lokal = 100;
  const ekstern = 300;
  const lat = numaLatens(andel / 100, lokal, ekstern);
  const uma = (lokal + ekstern) / 2;
  return (
    <Simboks tittel="Lokal og ekstern minnetilgang: samme program, ulik plassering">
      <SimIntro eksempel={"Lokal og ekstern minnetilgang gir ulik tid for samme program."} gitt={"Eksempeltallene i simuleringen, valgt for å vise forskjellen. Egen illustrasjon, ikke eksamensoppgave."} finn={"Total tid for programmet med lokal og med ekstern tilgang."} />
      <p className="t4160-f12-sim-tekst">Eksempeltallene er valgt for å vise forskjellen. Lokal tilgang tar {lokal} klokkesykler, og ekstern tar {ekstern}.</p>
      <div className="t4160-f12-noder" aria-label="To noder, hver med egne kjerner og eget minne">
        <div className="t4160-f12-node">
          <span className="t4160-f12-nodetittel">Node A</span>
          <Brikke rolle="prosessor">Kjerne A</Brikke>
          <Brikke rolle="minne">Minne A</Brikke>
          <span className="t4160-f12-pil-tekst" style={{ color: f12Stil("prosessor").tekst }}>lokal: {lokal}</span>
        </div>
        <div className="t4160-f12-node-linje" aria-hidden="true">
          <span style={{ color: f12Stil("advarsel").tekst }}>ekstern: {ekstern}</span>
        </div>
        <div className="t4160-f12-node">
          <span className="t4160-f12-nodetittel">Node B</span>
          <Brikke rolle="prosessor">Kjerne B</Brikke>
          <Brikke rolle="minne">Minne B</Brikke>
        </div>
      </div>
      <div className="t4160-f12-skjema">
        <label>Andel lokale tilganger: {andel} %<input type="range" min={0} max={100} step={5} value={andel} onChange={e => setAndel(Number(e.target.value))} /></label>
        <label>Antall minnetilganger<select className="t4160-f12-velg" value={antall} onChange={e => setAntall(Number(e.target.value))}>{[100, 1000, 10000].map(v => <option key={v} value={v}>{nb(v)}</option>)}</select></label>
      </div>
      <ol className="t4160-f12-formler">
        <li>Gjennomsnittlig latens: {kort(andel / 100, 2)} · {lokal} + {kort(1 - andel / 100, 2)} · {ekstern} = <Brikke rolle="resultat">{kort(lat, 1)}</Brikke> klokkesykler</li>
        <li>Totalt for {nb(antall)} tilganger: {nb(antall)} · {kort(lat, 1)} = <Brikke rolle="resultat">{nb(antall * lat)}</Brikke> klokkesykler</li>
        <li>Ensartet minne (UMA): alle tar {kort(uma, 0)}, så totalt {nb(antall * uma)}. Den lokale delen er en fordel bare for NUMA.</li>
      </ol>
      <p className="t4160-f12-merk">Programmer må plasseres slik at de fleste tilgangene blir lokale. Det er vanskeligere i NUMA enn i UMA.</p>
    </Simboks>
  );
}

// ---- Simulering 4: MSI-koherens ----

const TILSTAND_ROLLE: Record<"M" | "S" | "I", F12Rolle | null> = { M: "tilstand", S: "resultat", I: null };

function CacheKort({ navn, c }: { navn: "A" | "B"; c: Koherens["cache"]["A"] }) {
  const rolle = TILSTAND_ROLLE[c.tilstand];
  return (
    <div className="t4160-f12-kopi">
      <span className="t4160-f12-nodetittel">Kjerne {navn}</span>
      {rolle ? (
        <Brikke rolle={rolle}>{c.tilstand}</Brikke>
      ) : (
        <span className="t4160-f12-brikke t4160-f12-inaktiv">I (ugyldig)</span>
      )}
      <span className="t4160-f12-verdi">{c.verdi === null ? "ingen verdi" : `verdi ${c.verdi}`}</span>
    </div>
  );
}

export function SimKoherens() {
  const [logg, setLogg] = useState<Handling[]>([]);
  const [verdi, setVerdi] = useState(1);
  const { tilstander, steg: stegListe } = useMemo(() => kjorKoherens(logg, START_KOHERENS), [logg]);
  const nåværende = tilstander[tilstander.length - 1];
  const legg = (h: Handling) => setLogg([...logg, h]);
  const sisteBuss = stegListe[stegListe.length - 1]?.buss ?? "Ingen";
  return (
    <Simboks tittel="Cachekoherens: to kjerner, ett minnested X">
      <SimIntro eksempel={"To kjerner med hver sin cache kan ha en kopi av samme minnested. MSI-protokollen holder kopiene like. Samme problem som 22D oppgave 1.4."} gitt={"Operasjonene som kjerne A og B utfører, valgt i simuleringen."} finn={"Tilstanden i hver cache (M, S eller I) etter hver operasjon."} />
      <Delt
        venstre={<>
          <div className="t4160-f12-knapperad" role="group" aria-label="Handlinger">
            <button type="button" className="t4160-knapp" onClick={() => legg({ kjerne: "A", type: "les" })}>A leser X</button>
            <button type="button" className="t4160-knapp" onClick={() => legg({ kjerne: "B", type: "les" })}>B leser X</button>
            <button type="button" className="t4160-knapp" onClick={() => legg({ kjerne: "A", type: "skriv", verdi })}>A skriver {verdi}</button>
            <button type="button" className="t4160-knapp" onClick={() => legg({ kjerne: "B", type: "skriv", verdi })}>B skriver {verdi}</button>
            <label className="t4160-f12-liten">Verdi <input className="t4160-f12-velg" type="number" min={0} value={verdi} onChange={e => setVerdi(Math.max(0, Number(e.target.value) || 0))} /></label>
          </div>
          <div className="t4160-f12-knapperad" role="group" aria-label="Eksempel og tilbakestilling">
            <button type="button" className="t4160-knapp" onClick={() => setLogg([...LAREBOKEN_540])}>Eksempel fra læreboken (figur 5.40)</button>
            <button type="button" className="t4160-knapp" onClick={() => setLogg(logg.slice(0, -1))} disabled={logg.length === 0}>Angre</button>
            <button type="button" className="t4160-knapp" onClick={() => setLogg([])} disabled={logg.length === 0}>Tilbakestill</button>
          </div>
          <div className="t4160-f12-koherens" aria-live="polite">
            <CacheKort navn="A" c={nåværende.cache.A} />
            <div className="t4160-f12-buss">
              <span className="t4160-f12-nodetittel">Buss</span>
              <span className="t4160-f12-brikke t4160-f12-buss-tekst" style={{ background: f12Stil("advarsel").bg, color: f12Stil("advarsel").tekst, borderColor: f12Stil("advarsel").c }}>{sisteBuss}</span>
            </div>
            <CacheKort navn="B" c={nåværende.cache.B} />
            <div className="t4160-f12-minne">
              <span className="t4160-f12-nodetittel">Hovedminne</span>
              <Brikke rolle="minne">X = {nåværende.minne}</Brikke>
            </div>
          </div>
        </>}
        hoyre={<>
          <p className="t4160-f12-sim-tekst">Velg en handling. Hver kjerne har sin egen kopi av X, og bussen sender meldinger mellom dem.</p>
          {stegListe.length === 0 && <p className="t4160-f12-merk">Ingen handlinger ennå. Alle kopier er ugyldige, og minnet har X = 0.</p>}
          <ol className="t4160-f12-logg">
            {stegListe.map((s, i) => (
              <li key={i}>
                <span className="t4160-f12-logg-nr">{i + 1}</span>
                <span><strong>{s.handling.kjerne} {s.handling.type === "les" ? "leser" : `skriver ${s.handling.verdi}`}</strong>: {s.beskrivelse} <em>Buss: {s.buss}.</em></span>
              </li>
            ))}
          </ol>
          {JSON.stringify(logg) === JSON.stringify(LAREBOKEN_540) && (
            <p className="t4160-f12-merk">Læreboken viser at minnet også må oppdateres. Når B leser, skriver A den endrede verdien tilbake, og både A og B får verdien 1.</p>
          )}
        </>}
      />
    </Simboks>
  );
}

// ---- Simulering 5: minnekonsistens ----

export function SimKonsistens() {
  const [valgt, setValgt] = useState(0);
  const fletting = FLETINGER[valgt];
  const trinn = useMemo(() => {
    const minne: Record<number, number> = { 4: 3, 8: 7 };
    const reg: { x1: number | null; x2: number | null } = { x1: null, x2: null };
    return fletting.map(navn => {
      const op = KONSISTENS_OPS[navn];
      if (op.type === "skriv") minne[op.adresse] = op.verdi!;
      else if (op.reg === "x1") reg.x1 = minne[op.adresse];
      else reg.x2 = minne[op.adresse];
      return { navn, minne4: minne[4], minne8: minne[8], x1: reg.x1, x2: reg.x2 };
    });
  }, [fletting]);
  const lovlig = new Set(lovligeUtfall().map(u => `${u.x1},${u.x2}`));
  const siste = trinn[trinn.length - 1];
  return (
    <Simboks tittel="Minnekonsistens: hvilke verdier kan x1 og x2 få?">
      <SimIntro eksempel={"Minnekonsistens: hvilke verdier x1 og x2 kan få, avhengig av hvilken rekkefølge skrivingene blir sett i."} gitt={"Programmet med to tråder, og minnemodellen du velger. Egen illustrasjon."} finn={"Hvilke verdier x1 og x2 kan få i den valgte modellen."} />
      <Delt
        venstre={<>
          <p className="t4160-f12-sim-tekst">Startverdier: minne[4] = 3 og minne[8] = 7. Velg en rekkefølge der hver prosess holder sin egen rekkefølge.</p>
          <div className="t4160-f12-knapperad" role="group" aria-label="Velg rekkefølge">
            {FLETINGER.map((_, i) => (
              <button key={i} type="button" className={`t4160-knapp${valgt === i ? " t4160-f12-aktiv" : ""}`} aria-pressed={valgt === i} onClick={() => setValgt(i)}>Rekkefølge {i + 1}</button>
            ))}
          </div>
          <table className="t4160-f12-tabell t4160-f12-tabell-fast" aria-label="Operasjonene i rekkefølgen, og verdiene etter hvert steg">
            <thead>
              <tr><th>Steg</th><th>Prosess</th><th>Operasjon</th><th>minne[4]</th><th>minne[8]</th><th>x1</th><th>x2</th></tr>
            </thead>
            <tbody>
              <tr><td>Start</td><td /><td /><td>3</td><td>7</td><td>–</td><td>–</td></tr>
              {trinn.map((t, i) => {
                const prosess = KONSISTENS_OPS[t.navn].prosess;
                const tekst = t.navn.slice(4);
                const siste = i === trinn.length - 1;
                return (
                  <tr key={i} className={siste ? "t4160-f12-aktiv-rad" : undefined}>
                    <td>{i + 1}</td>
                    <td><Brikke rolle={prosess === 0 ? "prosessor" : "tilstand"}>{prosess === 0 ? "P0" : "P1"}</Brikke></td>
                    <td className="t4160-f12-kode">{tekst}</td>
                    <td>{t.minne4}</td>
                    <td>{t.minne8}</td>
                    <td>{t.x1 ?? "–"}</td>
                    <td>{t.x2 ?? "–"}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </>}
        hoyre={<>
          <p className="t4160-f12-sim-tekst">Resultat: x1 = <Brikke rolle="resultat">{siste.x1 ?? "–"}</Brikke>, x2 = <Brikke rolle="resultat">{siste.x2 ?? "–"}</Brikke>.</p>
          <h5 className="t4160-f12-sim-under">Alle lovlige utfall</h5>
          <div className="t4160-f12-knapperad">
            {["1,0", "1,3", "7,0", "7,3"].map(u => {
              const [a, b] = u.split(",");
              const ok = lovlig.has(u);
              return (
                <span key={u} className="t4160-f12-brikke" style={ok ? { background: f12Stil("resultat").bg, color: f12Stil("resultat").tekst, borderColor: f12Stil("resultat").c } : { background: f12Stil("advarsel").bg, color: f12Stil("advarsel").tekst, borderColor: f12Stil("advarsel").c }}>
                  x1 = {a}, x2 = {b}: {ok ? "mulig" : "umulig"}
                </span>
              );
            })}
          </div>
          <p className="t4160-f12-merk">Hver prosess holder sin egen rekkefølge, men de to prosessene kan flettes på ulike måter. Derfor er det flere lovlige utfall.</p>
        </>}
      />
    </Simboks>
  );
}

// ---- Simulering 6: SIMD og forgrening ----

const MONSTRE = [
  { navn: "i < 4", fn: (i: number) => i < 4 },
  { navn: "i er partall", fn: (i: number) => i % 2 === 0 },
  { navn: "alle samme", fn: () => true },
] as const;

export function SimSimd() {
  const [mønster, setMønster] = useState(0);
  const [bredde, setBredde] = useState<4 | 8>(4);
  const n = 8;
  const betingelser = Array.from({ length: n }, (_, i) => MONSTRE[mønster].fn(i));
  const r = simdForgrening(betingelser, bredde);
  return (
    <Simboks tittel="SIMD og forgrening: hver bane kan ta ulik gren, men banene deler instruksjon">
      <SimIntro eksempel={"SIMD med forgrening: alle banene deler instruksjon, så en gren må kjøres av alle banene. Samme type som D25 oppgave 8.2."} gitt={"Verdiene i banene og betingelsen, valgt i simuleringen. Egen illustrasjon."} finn={"Hvilke baner som er aktive i hvert steg."} />
      <Delt
        venstre={<>
          <Valg verdier={MONSTRE.map((_, i) => i)} valgt={mønster} sett={setMønster} navn="Velg betingelse" vis={i => MONSTRE[i].navn} />
          <Valg verdier={[4, 8] as const} valgt={bredde} sett={setBredde} navn="Bredde på SIMD" vis={v => `${v} baner`} />
          <div className="t4160-f12-banerad" role="list" aria-label="Elementene og grenen de tar">
            {betingelser.map((b, i) => (
              <span key={i} role="listitem" className="t4160-f12-bane" style={b ? { background: f12Stil("resultat").bg, borderColor: f12Stil("resultat").c, color: f12Stil("resultat").tekst } : { background: f12Stil("advarsel").bg, borderColor: f12Stil("advarsel").c, color: f12Stil("advarsel").tekst }}>
                <small>d{i}</small>{b ? "+1" : "−1"}
              </span>
            ))}
          </div>
        </>}
        hoyre={<>
          <p className="t4160-f12-sim-tekst">Betingelsen avgjør hvilket element som tar grenen <Brikke rolle="resultat">+1</Brikke> og hvilket som tar <Brikke rolle="advarsel">−1</Brikke>. Banene i en gruppe kjører samme instruksjon.</p>
          <ol className="t4160-f12-formler">
            {r.passer.map((p, g) => (
              <li key={g}>Gruppe {g + 1} ({bredde} baner): {p === 2 ? "begge grener, to sykler" : p === 1 ? "én gren, én sykel" : "ingen element"}</li>
            ))}
            <li>Samlet: <Brikke rolle="tilstand">{r.sykluser}</Brikke> {r.sykluser === 1 ? "sykel" : "sykler"} med forgrening, mot <Brikke rolle="data">{r.sykluserUtenForgrening}</Brikke> {r.sykluserUtenForgrening === 1 ? "sykel" : "sykler"} uten.</li>
          </ol>
          <p className="t4160-f12-merk">Forgrening inne i en SIMD-instruksjon tvinger én gren av gangen. De andre banene er maskert. Derfor kjøres den ene grenen først og den andre etterpå.</p>
        </>}
      />
    </Simboks>
  );
}

// ---- Simulering 7: Roofline ----

const ROOF_FORVALG = [
  { navn: "Kjerne 1 (læreboken)", topp: 16, bw: 16, ops: 1, bytes: 2 },
  { navn: "Kjerne 2 (læreboken)", topp: 16, bw: 16, ops: 4, bytes: 1 },
  { navn: "Mer gjenbruk: dobbel AI", topp: 16, bw: 16, ops: 2, bytes: 1 },
] as const;

const X0 = 52;
const X1 = 444;
const Y0 = 262;
const Y1 = 14;
const LOG_X_MIN = -3; // 1/8
const LOG_X_MAX = 6; // 64
const LOG_Y_MIN = 0; // 1 GFLOP/s
const LOG_Y_MAX = 10; // 1024 GFLOP/s

// Punkter utenfor aksene klemmes til kanten, så de alltid er synlige. Grafen sier fra når det skjer.
const klem = (v: number, lav: number, hoy: number) => Math.min(hoy, Math.max(lav, v));
const XP = (ai: number) => klem(X0 + ((Math.log2(ai) - LOG_X_MIN) / (LOG_X_MAX - LOG_X_MIN)) * (X1 - X0), X0, X1);
const YP = (g: number) => klem(Y0 - ((Math.log2(g) - LOG_Y_MIN) / (LOG_Y_MAX - LOG_Y_MIN)) * (Y0 - Y1), Y1, Y0);
const utenforAksene = (ai: number, g: number) => ai < 2 ** LOG_X_MIN || ai > 2 ** LOG_X_MAX || g < 2 ** LOG_Y_MIN || g > 2 ** LOG_Y_MAX;

// Roofline-graf med log-log-akser, enheter og knekkpunkt. Taket er minst av minnegrensen og toppen.
function RooflineGraf({ topp, bw, ai, oppnaaelig, knekk, minnebegrenset }: { topp: number; bw: number; ai: number; oppnaaelig: number; knekk: number; minnebegrenset: boolean }) {
  const punkter: string[] = [];
  for (let e = LOG_X_MIN; e <= LOG_X_MAX; e += 0.1) {
    const x = Math.pow(2, e);
    punkter.push(`${XP(x)},${YP(Math.min(bw * x, topp))}`);
  }
  const xTicks = [0.125, 0.25, 0.5, 1, 2, 4, 8, 16, 32, 64];
  const utenfor = utenforAksene(ai, oppnaaelig) || utenforAksene(knekk, topp);
  // Ingen merkelapp på 1 ved origo, der 1/8-merket står. Ellers overlapper de hverandre.
  const yTicks = [2, 4, 8, 16, 32, 64, 128, 256, 512, 1024];
  return (
    <svg viewBox="0 0 460 302" className="t4160-f12-svg t4160-f12-roof" role="img" aria-label={`Roofline-graf med topp ${topp} GFLOP/s, båndbredde ${bw} GB/s og punktet for programmet`}>
      <line x1={X0} y1={Y0} x2={X1} y2={Y0} style={{ stroke: "var(--muted)" }} />
      <line x1={X0} y1={Y0} x2={X0} y2={Y1} style={{ stroke: "var(--muted)" }} />
      {xTicks.map(x => <Tk key={`x${x}`} x={XP(x)} y={Y0 + 14} t={x < 1 ? `1/${Math.round(1 / x)}` : String(x)} />)}
      {yTicks.map(y => <Tk key={`y${y}`} x={X0 - 5} y={YP(y) + 4} t={String(y)} anker="end" />)}
      <Tk x={(X0 + X1) / 2} y={Y0 + 30} t="Operasjonsintensitet (FLOP/byte)" farge="var(--fg)" />
      <text x={12} y={(Y0 + Y1) / 2} transform={`rotate(-90 12 ${(Y0 + Y1) / 2})`} textAnchor="middle" className="t4160-f12-svgtekst" style={{ fill: "var(--fg)", fontSize: 11 }}>GFLOP/s</text>
      <polyline points={punkter.join(" ")} style={{ fill: "none", stroke: f12Stil("prosessor").c, strokeWidth: 2.5 }} />
      <line x1={XP(knekk)} y1={YP(topp)} x2={XP(knekk)} y2={Y0} style={{ stroke: "var(--muted)", strokeDasharray: "3 3" }} />
      <Tk x={XP(knekk) + 4} y={Y0 - 6} t={`knekk ${sig(knekk)}`} anker="start" />
      <line x1={XP(ai)} y1={YP(oppnaaelig)} x2={XP(ai)} y2={Y0} style={{ stroke: f12Stil("resultat").c, strokeDasharray: "2 2" }} />
      <circle cx={XP(ai)} cy={YP(oppnaaelig)} r={6} style={{ fill: f12Stil("resultat").c, stroke: "var(--surface)", strokeWidth: 2 }} />
      {/* Minnebegrenset: etiketten står over punktet, til venstre for det. Der linjen er under punktet, er det fritt. Ved venstre akse, der det er for lite plass, står den til høyre. */}
      {(() => {
        const venstre = minnebegrenset && XP(ai) - X0 >= 80;
        return (
          <text x={venstre ? XP(ai) - 4 : XP(ai) + 10} y={venstre ? YP(oppnaaelig) - 10 : YP(oppnaaelig) + 18} textAnchor={venstre ? "end" : "start"} className="t4160-f12-svgtekst" style={{ fill: f12Stil("resultat").tekst, fontSize: 10, fontWeight: 600 }}>
            {minnebegrenset ? "minnebegrenset" : "beregningsbegrenset"}
          </text>
        );
      })()}
      <Tk x={X1 - 4} y={YP(topp) - 6} t={`topp ${topp} GFLOP/s`} anker="end" farge={f12Stil("prosessor").tekst} />
      {utenfor && <Tk x={X0 + 8} y={Y1 + 14} t="Verdiene er utenfor aksene. Tallene under stemmer." anker="start" />}
    </svg>
  );
}

export function SimRoofline() {
  const [forvalg, setForvalg] = useState(0);
  const [topp, setTopp] = useState<number>(ROOF_FORVALG[0].topp);
  const [bw, setBw] = useState<number>(ROOF_FORVALG[0].bw);
  const [ops, setOps] = useState<number>(ROOF_FORVALG[0].ops);
  const [bytes, setBytes] = useState<number>(ROOF_FORVALG[0].bytes);
  const gyldig = topp > 0 && bw > 0 && ops > 0 && bytes > 0;
  const r = useMemo(() => (gyldig ? roofline(ops, bytes, topp, bw) : null), [gyldig, ops, bytes, topp, bw]);
  const velg = (i: number) => {
    setForvalg(i);
    setTopp(ROOF_FORVALG[i].topp);
    setBw(ROOF_FORVALG[i].bw);
    setOps(ROOF_FORVALG[i].ops);
    setBytes(ROOF_FORVALG[i].bytes);
  };
  const tall = (verdi: number, sett: (n: number) => void, label: string, enhet: string) => (
    <label>{label} ({enhet})<input className="t4160-f12-velg" type="number" min={0.01} step="any" value={verdi} onChange={e => sett(Number(e.target.value))} /></label>
  );
  return (
    <Simboks tittel="Roofline: er programmet minnebegrenset eller beregningsbegrenset?">
      <SimIntro eksempel={"Roofline: ytelsen begrenses av toppytelsen eller av minnebåndbredden, avhengig av aritmetisk intensitet."} gitt={"Toppytelse, minnebåndbredde og aritmetisk intensitet, valgt i simuleringen. Egne tall."} finn={"Om programmet er minnebegrenset eller beregningsbegrenset, og den oppnåelige ytelsen."} />
      <Delt
        venstre={<>
          <Valg verdier={ROOF_FORVALG.map((_, i) => i)} valgt={forvalg} sett={velg} navn="Velg eksempel" vis={i => ROOF_FORVALG[i].navn} />
          <div className="t4160-f12-skjema">
            {tall(topp, setTopp, "Maksimal beregningsytelse", "GFLOP/s")}
            {tall(bw, setBw, "Minnebåndbredde", "GB/s")}
            {tall(ops, setOps, "Antall operasjoner", "GFLOP")}
            {tall(bytes, setBytes, "Datamengde fra minnet", "GB")}
          </div>
          {!gyldig || !r ? (
            <p className="t4160-f12-merk" role="alert">Alle verdiene må være positive.</p>
          ) : (
            <RooflineGraf topp={topp} bw={bw} ai={r.ai} oppnaaelig={r.oppnaaelig} knekk={r.knekk} minnebegrenset={r.minnebegrenset} />
          )}
        </>}
        hoyre={!gyldig || !r ? null : (
          <>
            <ol className="t4160-f12-formler" aria-label="Mellomregninger">
              <li>Operasjonsintensitet: ops / bytes = {sig(ops)} GFLOP / {sig(bytes)} GB = <Brikke rolle="resultat">{sig(r.ai)} FLOP/byte</Brikke></li>
              <li>Minnebegrenset ytelse: bw · AI = {sig(bw)} GB/s · {sig(r.ai)} = <Brikke rolle="data">{sig(r.minneGrense)} GFLOP/s</Brikke></li>
              <li>Knekkpunkt: topp / bw = {sig(topp)} GFLOP/s / {sig(bw)} GB/s = <Brikke rolle="tilstand">{sig(r.knekk)} FLOP/byte</Brikke></li>
              <li>Oppnåelig ytelse: min({sig(r.minneGrense)}, {sig(topp)}) = <Brikke rolle="resultat">{sig(r.oppnaaelig)} GFLOP/s</Brikke></li>
              <li>Tid for beregning: ops / topp = {sig(r.tidBeregning)} s, og tid for minne: bytes / bw = {sig(r.tidMinne)} s</li>
            </ol>
            <p className="t4160-f12-sim-tekst">
              {r.minnebegrenset
                ? <>AI er under knekkpunktet, så <Brikke rolle="advarsel">minnebåndbredden</Brikke> begrenser ytelsen.</>
                : <>AI er over knekkpunktet, så <Brikke rolle="prosessor">beregningen</Brikke> begrenser ytelsen.</>}
            </p>
            <p className="t4160-f12-merk">Forbedringer flytter punktet. Mer gjenbruk av data gir høyere AI, og det flytter punktet mot høyre. En høyere topp flytter taket opp, og en høyere båndbredde gjør skrå del brattere.</p>
          </>
        )}
      />
    </Simboks>
  );
}
