import { useMemo, useState, type ReactNode } from "react";
import {
  beregnOppsett, delAdresse, effektivAksesstid, eatLedd, kjorMinne, kjorTlb, lagSidetabell, oppslag, oversett,
  type Oppsett, type Sidetabell,
} from "./lec11-logikk";
import { FigurAdresseDeling, FigurOppslagskjede, FigurOversettelse, FigurVirtuellFysisk } from "./lec11-visuelt";
import { ADRESSE_ROLLE, MINNE_ROLLE } from "./lec11-farger";
import { rolleStil } from "../shared/farger";

// Simuleringene i forelesning 11. Hver simulering kan kjøres steg for steg eller justeres, og tallene er de samme som i testene.
const KiB = 1024;
const MiB = 1024 * KiB;
const GiB = 1024 * MiB;
const nb = (n: number, d = 0) => n.toLocaleString("nb-NO", { maximumFractionDigits: d, minimumFractionDigits: d });
const kort = (n: number) => Number(n.toPrecision(6)).toString().replace(".", ",");
const bytes = (n: number) => (n >= GiB ? `${nb(n / GiB, 0)} GiB` : n >= MiB ? `${nb(n / MiB, 0)} MiB` : n >= KiB ? `${nb(n / KiB, 0)} KiB` : `${nb(n)} byte`);

// Felles stegkontroll. Tidligere steg blir stående, så utregningen kan følges hele veien.
function Stegkontroll({ total, steg, sett, etikett = "steg" }: { total: number; steg: number; sett: (n: number) => void; etikett?: string }) {
  return (
    <div className="t4160-f11-steg" role="group" aria-label="Styr simuleringen">
      <button type="button" className="t4160-knapp" onClick={() => sett(0)} disabled={steg === 0}>Tilbake til start</button>
      <button type="button" className="t4160-knapp" onClick={() => sett(Math.max(0, steg - 1))} disabled={steg === 0}>Forrige {etikett}</button>
      <span className="t4160-f11-teller" aria-live="polite">{steg} av {total}</span>
      <button type="button" className="t4160-knapp" onClick={() => sett(Math.min(total, steg + 1))} disabled={steg >= total}>Neste {etikett}</button>
    </div>
  );
}

function Simboks({ tittel, children, label }: { tittel: string; children: ReactNode; label?: string }) {
  return (
    <section className="t4160-f11-sim" aria-label={label ?? tittel}>
      <h4 className="t4160-f11-sim-tittel">{tittel}</h4>
      {children}
    </section>
  );
}

// ---- Simulering 1: virtuelt og fysisk minne ----

const O21D: Oppsett = { adressebit: 16, sidestorrelse: 2 * KiB, fysiskStorrelse: 8 * KiB };
const ANTALL_VIRTUELLE_21D = 8;
const RAMMER_21D = 4;

// Den virtuelle adresserommet er større enn det fysiske minnet. Legg inn sider én og én, og se hvilke rammer de får.
export function SimVirtuelt() {
  const [kart, setKart] = useState<Record<number, number>>({});
  const brukte = Object.values(kart);
  const ledig = brukte.length < RAMMER_21D;
  const legg = (v: number) => {
    if (kart[v] !== undefined || !ledig) return;
    const f = [...Array(RAMMER_21D).keys()].find(i => !brukte.includes(i))!;
    setKart({ ...kart, [v]: f });
  };
  const fjern = (v: number) => {
    const next = { ...kart };
    delete next[v];
    setKart(next);
  };
  return (
    <Simboks tittel="Simulering 1: sidene i det fysiske minnet" label="Simulering 1: sidene i det fysiske minnet">
      <p className="t4160-f11-sim-tekst">
        Adresserommet har 8 sider på 2 kB. Det fysiske minnet har 4 rammer på 2 kB. Legg inn en side, og se hvilken ramme den får.
        Når alle rammene er brukt, må en side kastes ut før en ny kan legges inn (simulering 5).
      </p>
      <div className="t4160-f11-knapperad">
        {Array.from({ length: ANTALL_VIRTUELLE_21D }, (_, v) => {
          const i = kart[v];
          return i === undefined
            ? <button key={v} type="button" className="t4160-knapp" onClick={() => legg(v)} disabled={!ledig}>Legg inn side {v}</button>
            : <button key={v} type="button" className="t4160-knapp t4160-f11-aktiv" onClick={() => fjern(v)}>Fjern side {v} (ramme {i})</button>;
        })}
      </div>
      <p className="t4160-f11-merk" role="status">
        {ledig ? `${RAMMER_21D - brukte.length} ledige rammer.` : "Ingen ledig ramme. En side må kastes ut før en ny kan legges inn."}
      </p>
      <FigurVirtuellFysisk antallVirtuelle={ANTALL_VIRTUELLE_21D} rammer={RAMMER_21D} kart={kart} />
    </Simboks>
  );
}

// ---- Simulering 2: utregning av adressedelene ----

const SIDER = [{ navn: "1 kB", v: KiB }, { navn: "2 kB", v: 2 * KiB }, { navn: "4 kB", v: 4 * KiB }];
const BREDDER = [16, 32];
const MINNER = [{ navn: "8 kB", v: 8 * KiB }, { navn: "1 MiB", v: MiB }, { navn: "1 GiB", v: GiB }];

export function SimAdresseDeling() {
  const [bredde, setBredde] = useState(16);
  const [side, setSide] = useState(2 * KiB);
  const [minne, setMinne] = useState(8 * KiB);
  const [tekst, setTekst] = useState("10609");
  const o: Oppsett = { adressebit: bredde, sidestorrelse: side, fysiskStorrelse: minne };
  const b = beregnOppsett(o);
  const innlest = tekst.trim().toLowerCase().startsWith("0x") ? parseInt(tekst.trim().slice(2), 16) : Number(tekst.trim());
  const tallVerdi = innlest;
  const gyldigAdresse = Number.isInteger(tallVerdi) && tallVerdi >= 0 && tallVerdi < 2 ** bredde;
  return (
    <Simboks tittel="Simulering 2: del adressen i VPN og offset" label="Simulering 2: del adressen i VPN og offset">
      <p className="t4160-f11-sim-tekst">
        Velg adressebredde, sidestørrelse og størrelse på minnet. Skriv inn en adresse, desimalt eller med 0x foran.
        Offset-bitene er alltid de laveste, og de teller antall byte i en side.
      </p>
      <div className="t4160-f11-skjema">
        <label>Adressebredde
          <select className="t4160-f11-velg" value={bredde} onChange={e => setBredde(Number(e.target.value))}>
            {BREDDER.map(v => <option key={v} value={v}>{v} bit</option>)}
          </select>
        </label>
        <label>Sidestørrelse
          <select className="t4160-f11-velg" value={side} onChange={e => setSide(Number(e.target.value))}>
            {SIDER.map(s => <option key={s.v} value={s.v}>{s.navn}</option>)}
          </select>
        </label>
        <label>Fysisk minne
          <select className="t4160-f11-velg" value={minne} onChange={e => setMinne(Number(e.target.value))}>
            {MINNER.map(s => <option key={s.v} value={s.v}>{s.navn}</option>)}
          </select>
        </label>
        <label>Virtuell adresse
          <input className="t4160-f11-inndata" value={tekst} onChange={e => setTekst(e.target.value)} aria-invalid={!gyldigAdresse} />
        </label>
      </div>
      {!gyldigAdresse && <p className="t4160-f11-merk" role="alert">Adressen må være et heltall mellom 0 og {nb(2 ** bredde - 1)}.</p>}
      {b.gyldig && (
        <ul className="t4160-f11-formler">
          <li>Offset: log₂({bytes(side)}) = <strong>{b.offsetBit} bit</strong></li>
          <li>VPN: {bredde} − {b.offsetBit} = <strong>{b.vpnBit} bit</strong>, og {nb(b.antallVirtuelleSider)} virtuelle sider</li>
          <li>Rammer: {bytes(minne)} / {bytes(side)} = {nb(b.antallRammer)}, og PPN: log₂({nb(b.antallRammer)}) = <strong>{b.ppnBit} bit</strong></li>
        </ul>
      )}
      {b.gyldig && gyldigAdresse && <FigurAdresseDeling o={o} adresse={tallVerdi} />}
      {b.gyldig && gyldigAdresse && (
        <p className="t4160-f11-merk">VPN er {delAdresse(o, tallVerdi).vpn} og offset er {delAdresse(o, tallVerdi).offset}.</p>
      )}
    </Simboks>
  );
}

// ---- Simulering 3: oversettelse steg for steg ----

const O3 = O21D;
const TAB_21D = lagSidetabell(O3, { 0: 0, 1: 3, 2: 0, 3: 2, 4: 0, 5: 1, 6: 0, 7: 2 });
const EKSEMPLER_21D = [
  { navn: "Oppslag 1", adr: 2 * 2 * KiB + 0b00101110001 },
  { navn: "Oppslag 2", adr: 7 * 2 * KiB + 0b01101000011 },
  { navn: "Oppslag 3", adr: 3 * 2 * KiB + 0b00111000001 },
];

export function SimOversett() {
  const [ex, setEx] = useState(0);
  const [steg, setSteg] = useState(0);
  const adr = EKSEMPLER_21D[ex].adr;
  const r = oversett(O3, TAB_21D, adr);
  const b = beregnOppsett(O3);
  const delt = delAdresse(O3, adr);
  const valgEx = (n: number) => { setEx(n); setSteg(0); };
  const trinn = [
    `Adressen ${adr} i binær er ${adr.toString(2).padStart(16, "0")}. Del den i VPN (${b.vpnBit} bit) og offset (${b.offsetBit} bit).`,
    `VPN er ${delt.vpn}. Den velger rad ${delt.vpn} i sidetabellen, og raden sier at siden ligger i ramme ${r.ramme ?? "–"}.`,
    `Rammen erstatter VPN i adressen. Offset ${delt.offset} blir stående uendret.`,
    `Den fysiske adressen er ${r.fysisk} (${(r.fysisk ?? 0).toString(2).padStart(13, "0")} i ${b.ppnBit + b.offsetBit} bit).`,
  ];
  return (
    <Simboks tittel="Simulering 3: fra virtuell til fysisk adresse" label="Simulering 3: fra virtuell til fysisk adresse">
      <p className="t4160-f11-sim-tekst">Velg en adresse, og gå ett steg om gangen. Tidligere steg blir stående.</p>
      <div className="t4160-f11-knapperad" role="group" aria-label="Velg adresse">
        {EKSEMPLER_21D.map((e, i) => (
          <button key={e.navn} type="button" className={`t4160-knapp${ex === i ? " t4160-f11-aktiv" : ""}`} onClick={() => valgEx(i)}>{e.navn}</button>
        ))}
      </div>
      <Stegkontroll total={trinn.length} steg={steg} sett={setSteg} />
      <ol className="t4160-f11-trinnliste">
        {trinn.slice(0, steg).map((t, i) => <li key={i}>{t}</li>)}
      </ol>
      {steg === trinn.length && <FigurOversettelse o={O3} adresse={adr} tabell={TAB_21D} />}
    </Simboks>
  );
}

// ---- Simulering 4: TLB med hit, miss og erstatning ----

const TAB_TLB: Sidetabell = lagSidetabell({ adressebit: 4, sidestorrelse: 1, fysiskStorrelse: 16 }, { 0: 5, 1: 3, 2: 7, 3: 1, 4: 6 });
const SEKVENSER = [
  { navn: "Eksempel A", vpn: [0, 1, 0, 2, 3, 0, 4, 1] },
  { navn: "Eksempel B", vpn: [0, 1, 2, 0, 1, 2, 3, 4] },
];

// En TLB med få plasser. Hvert steg viser treff eller bom, og hvilken side som blir kastet ut når TLB-en er full.
export function SimTlb() {
  const [kap, setKap] = useState(2);
  const [seq, setSeq] = useState(0);
  const [steg, setSteg] = useState(0);
  const res = useMemo(() => kjorTlb(kap, TAB_TLB, SEKVENSER[seq].vpn), [kap, seq]);
  const vis = res.steg.slice(0, steg);
  const treff = vis.filter(s => s.utfall === "treff").length;
  const bom = vis.filter(s => s.utfall === "bom").length;
  const naa = vis.length > 0 ? vis[vis.length - 1].tlb : [];
  const velg = (fn: () => void) => { fn(); setSteg(0); };
  return (
    <Simboks tittel="Simulering 4: TLB, treff og bom" label="Simulering 4: TLB, treff og bom">
      <p className="t4160-f11-sim-tekst">
        TLB-en er et lite hurtigbuffer for sidetabellen. Den er fullt assosiativ, og ved erstatning kastes den side som er brukt
        lengst siden sist (LRU). Et treff oppdaterer rekkefølgen.
      </p>
      <div className="t4160-f11-knapperad" role="group" aria-label="Velg TLB-størrelse">
        {[2, 4].map(k => (
          <button key={k} type="button" className={`t4160-knapp${kap === k ? " t4160-f11-aktiv" : ""}`} onClick={() => velg(() => setKap(k))}>TLB med {k} plasser</button>
        ))}
        {SEKVENSER.map((s, i) => (
          <button key={s.navn} type="button" className={`t4160-knapp${seq === i ? " t4160-f11-aktiv" : ""}`} onClick={() => velg(() => setSeq(i))}>{s.navn}</button>
        ))}
      </div>
      <Stegkontroll total={res.steg.length} steg={steg} sett={setSteg} etikett="tilgang" />
      <div className="t4160-f11-tlb" aria-label="Innholdet i TLB-en">
        {Array.from({ length: kap }, (_, i) => {
          const v = naa[i];
          const siste = vis.length > 0 ? vis[vis.length - 1] : null;
          const s = rolleStil(siste && siste.vpn === v ? (siste.utfall === "treff" ? MINNE_ROLLE.tlbTreff : MINNE_ROLLE.tlbBom) : ADRESSE_ROLLE.vpn);
          return (
            <span key={i} className="t4160-f11-tlbplass" style={v === undefined ? { borderStyle: "dashed", color: "var(--muted)" } : { background: s.bg, color: s.tekst, borderColor: s.c }}>
              {v === undefined ? "tom" : `side ${v} → ramme ${TAB_TLB[v].ramme}`}
            </span>
          );
        })}
      </div>
      <table className="t4160-f11-tabell">
        <thead><tr><th>Tilgang</th><th>Side</th><th>Utfall</th><th>Kastet ut</th></tr></thead>
        <tbody>
          {vis.map((s, i) => (
            <tr key={i}>
              <td>{i + 1}</td>
              <td>{s.vpn}</td>
              <td>{s.utfall === "treff" ? "Treff" : "Bom"}</td>
              <td>{s.kastet === null ? "–" : `side ${s.kastet}`}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="t4160-f11-merk" role="status">
        Treff: {treff}. Bom: {bom}. Treffrate: {vis.length === 0 ? "–" : `${nb(vis.length ? (treff / vis.length) * 100 : 0, 0)} %`}.
      </p>
    </Simboks>
  );
}

// ---- Simulering 5: TLB-bom og sidefeil ----

const ANT_RAMMER_5 = 2;
const TLB_5 = 2;
const SEK_5 = [
  { vpn: 0 }, { vpn: 1 }, { vpn: 0 }, { vpn: 2 }, { vpn: 3, skriv: true }, { vpn: 0 }, { vpn: 2 }, { vpn: 1 },
];
const FORKLARING_5: Record<string, string> = {
  "tlb-treff": "Oversettelsen finnes i TLB-en. Ingen andre trinn trengs.",
  "tlb-bom": "Siden er i minnet, men ikke i TLB-en. Oversettelsen hentes fra sidetabellen og legges inn i TLB-en.",
  sidefeil: "Siden er ikke i minnet. Operativsystemet henter den fra disk, velger en ramme, oppdaterer sidetabellen og TLB-en, og kjører instruksjonen på nytt.",
};

// Sammenligning av TLB-bom og sidefeil. Når minnet er fullt, blir en side kastet ut, og fjernes fra sidetabellen og TLB-en.
export function SimSidefeil() {
  const [steg, setSteg] = useState(0);
  const res = useMemo(() => kjorMinne({ tlbKapasitet: TLB_5, antallRammer: ANT_RAMMER_5, iMinne: [0, 1] }, SEK_5), []);
  const s = steg > 0 ? res[steg - 1] : null;
  return (
    <Simboks tittel="Simulering 5: TLB-bom og sidefeil" label="Simulering 5: TLB-bom og sidefeil">
      <p className="t4160-f11-sim-tekst">
        Minnet har 2 rammer, og TLB-en har 2 plasser. Side 0 og 1 er i minnet ved start.
        Gå ett steg om gangen, og se hva som skjer med TLB-en, sidetabellen og rammene.
      </p>
      <Stegkontroll total={res.length} steg={steg} sett={setSteg} etikett="tilgang" />
      {s && (
        <>
          <p className="t4160-f11-merk" role="status">
            <strong>Tilgang {steg}: side {s.vpn}{s.skriv ? " (skriving)" : ""}</strong> · {s.utfall === "tlb-treff" ? "TLB-treff" : s.utfall === "tlb-bom" ? "TLB-bom" : "Sidefeil"}.
          </p>
          <p>{FORKLARING_5[s.utfall]}</p>
          <dl className="t4160-f11-oppdateringer">
            <dt>TLB</dt><dd>{s.tlb.length ? s.tlb.map(v => `side ${v}`).join(", ") : "tom"}{s.tlbKastet !== null ? `. Side ${s.tlbKastet} fjernes fra TLB-en.` : ""}</dd>
            <dt>Rammer</dt><dd>{s.rammer.map((v, i) => `ramme ${i}: ${v === null ? "tom" : `side ${v}`}`).join(" · ")}</dd>
            <dt>Sidetabell</dt><dd>gyldige sider: {s.gyldige.join(", ")}</dd>
            {s.utkastet !== null && (
              <>
                <dt>Utkastet</dt>
                <dd>Side {s.utkastet} er kastet ut av minnet og blir ugyldig i sidetabellen.{s.skrevetTilDisk ? " Den er dirty, og skrives til disk først." : " Den er ren, og trenger ingen skriving."}</dd>
              </>
            )}
          </dl>
        </>
      )}
      {!s && <p className="t4160-f11-merk">Ingen tilganger er gjort ennå.</p>}
    </Simboks>
  );
}

// ---- Simulering 6: oppslag gjennom hele minnehierarkiet ----

const TIDER_6 = { tlbTid: 1, tabellTid: 100, cacheTid: 4, minneTid: 100, diskTid: 1_000_000 };
const SCENARIER_6 = [
  { navn: "TLB-treff, cache-treff", p: { tlbTreff: true, sidetabellGyldig: true, cacheTreff: true } },
  { navn: "TLB-bom, siden i minnet, cache-bom", p: { tlbTreff: false, sidetabellGyldig: true, cacheTreff: false } },
  { navn: "Sidefeil", p: { tlbTreff: false, sidetabellGyldig: false, cacheTreff: false } },
];

// Samme virtuelle adresse kan gi helt ulik tid, avhengig av hvilke nivåer som treffer.
export function SimOppslag() {
  const [sc, setSc] = useState(0);
  const r = oppslag({ ...SCENARIER_6[sc].p, ...TIDER_6 });
  return (
    <Simboks tittel="Simulering 6: oppslag gjennom TLB, sidetabell, cache og minne" label="Simulering 6: oppslag gjennom hele minnehierarkiet">
      <p className="t4160-f11-sim-tekst">Velg et utfall, og se hvilke nivåer som brukes, og hvor mye tid hvert nivå tar.</p>
      <div className="t4160-f11-knapperad" role="group" aria-label="Velg scenario">
        {SCENARIER_6.map((s, i) => (
          <button key={s.navn} type="button" className={`t4160-knapp${sc === i ? " t4160-f11-aktiv" : ""}`} onClick={() => setSc(i)}>{s.navn}</button>
        ))}
      </div>
      <FigurOppslagskjede skritt={r.skritt} totalt={r.totalt} />
      <ul className="t4160-f11-formler">
        {r.skritt.map((s, i) => <li key={i}><strong>{s.navn}:</strong> {s.hva}</li>)}
      </ul>
      <p className="t4160-f11-merk">
        Tider: TLB {TIDER_6.tlbTid}, sidetabell {TIDER_6.tabellTid}, cache {TIDER_6.cacheTid}, minne {TIDER_6.minneTid} og disk {nb(TIDER_6.diskTid)} klokkesykler.
      </p>
    </Simboks>
  );
}

// ---- Simulering 7: ytelse og størrelsen på sidetabellen ----

export function SimYtelse() {
  const [treff, setTreff] = useState(0.99);
  const [feil, setFeil] = useState(1e-5);
  const p = { tlbTid: 1, treffrate: treff, tabellTid: 100, sidefeilrate: feil, sidefeilTid: 1_000_000, dataTid: 100 };
  const eat = effektivAksesstid(p);
  const ledd = eatLedd(p);
  const tabell = beregnOppsett({ adressebit: 32, sidestorrelse: 4 * KiB, fysiskStorrelse: 4 * GiB }, 12);
  return (
    <Simboks tittel="Simulering 7: effektiv aksesstid og størrelsen på sidetabellen" label="Simulering 7: effektiv aksesstid og størrelsen på sidetabellen">
      <p className="t4160-f11-sim-tekst">
        Effektiv aksesstid er tiden per minneaksess når TLB, sidetabell og sidefeil er tatt med.
        EAT = t<sub>TLB</sub> + (1 − h) · t<sub>tabell</sub> + p · t<sub>feil</sub> + t<sub>data</sub>.
      </p>
      <div className="t4160-f11-skjema">
        <label>TLB-treffrate h
          <select className="t4160-f11-velg" value={treff} onChange={e => setTreff(Number(e.target.value))}>
            {[0.9, 0.99, 0.999].map(v => <option key={v} value={v}>{kort(v * 100)} %</option>)}
          </select>
        </label>
        <label>Sidefeilrate p (per aksess)
          <select className="t4160-f11-velg" value={feil} onChange={e => setFeil(Number(e.target.value))}>
            {[0, 1e-6, 1e-5, 1e-4].map(v => <option key={v} value={v}>{v === 0 ? "0" : kort(v)}</option>)}
          </select>
        </label>
      </div>
      <table className="t4160-f11-tabell">
        <thead><tr><th>Ledd</th><th>Klokkesykler</th></tr></thead>
        <tbody>
          {ledd.map(l => <tr key={l.navn}><td>{l.navn}</td><td>{kort(l.verdi)}</td></tr>)}
          <tr><td><strong>EAT</strong></td><td><strong>{kort(eat)}</strong></td></tr>
        </tbody>
      </table>
      <p className="t4160-f11-merk">Sidetabellen for 32 bit, 4 kB sider og 4 GB minne: {nb(tabell.rader)} rader, og {bytes(tabell.tabellBytes)} med 12 kontrollbit per rad.</p>
    </Simboks>
  );
}
