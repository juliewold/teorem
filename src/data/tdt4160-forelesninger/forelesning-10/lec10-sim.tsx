import { useMemo, useState } from "react";
import {
  EKS_22D, EKS_22D_SEKV, EKS_8BYTE, EKS_8BYTE_SEKV, amat, beregn, cpi, matrisemultiplikasjon, matrisesnutt, simuler, splitt, tomCache, type Resultat,
  type Format, type Tilgang, utforelsestid,
} from "./lec10-logikk";
import { FigurAdresse, FigurAmatBidrag, FigurMatrise, Linjebrett } from "./lec10-visuelt";
import { DEL_ROLLE, HENDELSE_ROLLE } from "./lec10-farger";
import { rolleStil } from "../shared/farger";

const nb = (n: number, d = 2) => (Number.isInteger(n) ? n.toString() : n.toFixed(d)).replace(".", ",");
// Kort desimalform uten etterfølgende nuller, med nok siffer til at regnestykkene går opp.
const kort = (n: number, d = 4) => Number(n.toFixed(d)).toString().replace(".", ",");
const K = (n: number) => (n >= 1024 * 1024 ? `${n / (1024 * 1024)} MiB` : n >= 1024 ? `${n / 1024} KiB` : `${n} byte`);

// Felles stegkontroll: forrige, neste og tilbake til start. Tidligere steg blir stående på skjermen.
function Stegkontroll({ total, steg, sett, etikett = "steg" }: { total: number; steg: number; sett: (n: number) => void; etikett?: string }) {
  return (
    <div className="t4160-f10-steg" role="group" aria-label="Styr simuleringen">
      <button type="button" className="t4160-knapp" onClick={() => sett(0)} disabled={steg === 0}>Tilbake til start</button>
      <button type="button" className="t4160-knapp" onClick={() => sett(Math.max(0, steg - 1))} disabled={steg === 0}>Forrige {etikett}</button>
      <span className="t4160-f10-teller" aria-live="polite">{steg} av {total}</span>
      <button type="button" className="t4160-knapp" onClick={() => sett(Math.min(total, steg + 1))} disabled={steg >= total}>Neste {etikett}</button>
    </div>
  );
}

// Hurtigbufferen før og etter den valgte tilgangen. Gyldig-bit, dirty-bit og tag vises for hver linje.
function FoerEtter({ f, r, n }: { f: Format; r: Resultat; n: number }) {
  const tagBit = beregn(f).tagBit;
  const aktiv = n > 0 ? r.steg[n - 1] : null;
  if (!aktiv) return <Linjebrett linjer={tomCache(f)} tagBit={tagBit} />;
  const fore = n > 1 ? r.steg[n - 2].linjer : tomCache(f);
  return (
    <div className="t4160-f10-foer-etter">
      <div>
        <h4>Før tilgangen</h4>
        <Linjebrett linjer={fore} tagBit={tagBit} aktivSett={aktiv.indeks} aktivVei={aktiv.veiValgt ?? null} hendelse={null} />
      </div>
      <div>
        <h4>Etter tilgangen</h4>
        <Linjebrett linjer={aktiv.linjer} tagBit={tagBit} aktivSett={aktiv.indeks} aktivVei={aktiv.veiValgt ?? null} hendelse={aktiv.treff ? "treff" : aktiv.innlastet ? "innlasting" : "bom"} />
      </div>
    </div>
  );
}

// Utregningen av blokknummer, indeks, tag og offset, skrevet ut med tallene.
function Utregning({ f, adr }: { f: Format; adr: number }) {
  const sp = splitt(adr, f);
  const b = beregn(f);
  return (
    <div className="t4160-f10-mellom">
      <h4>Utregning for adresse {adr}</h4>
      <ol>
        <li>Blokknummer = adresse ÷ blokkstørrelse = {adr} ÷ {f.blokk} = {sp.blokkNr} (heltall)</li>
        <li>Indeks = blokknummer mod antall sett = {sp.blokkNr} mod {b.sett} = {sp.indeks}</li>
        <li>Tag = blokknummer ÷ antall sett = {sp.blokkNr} ÷ {b.sett} = {sp.tag} (heltall)</li>
        <li>Offset = adresse mod blokkstørrelse = {adr} mod {f.blokk} = {sp.offset}</li>
      </ol>
    </div>
  );
}

// Sekvens skrevet som tall, for eksempel «24, 12, 8». Tall kan være desimale eller heksadesimale (0x…).
function lesSekvens(tekst: string, maks: number): Tilgang[] {
  return tekst
    .split(/[,\s]+/)
    .map(t => t.trim())
    .filter(t => t.length > 0)
    .map(t => (t.startsWith("0x") || t.startsWith("0X") ? parseInt(t, 16) : parseInt(t, 10)))
    .filter(n => Number.isInteger(n) && n >= 0 && n < maks)
    .map(adr => ({ adr, type: "L" as const }));
}

// ---- Simulering 1: minneadresser ----

const BLOKK_VALG = [1, 2, 4, 8, 16, 32, 64, 128];
const KAP_VALG = [16, 64, 256, 1024, 4096, 32768, 262144];

export function SimAdresse() {
  const [adressebit, setAdressebit] = useState(16);
  const [kapasitet, setKapasitet] = useState(256);
  const [blokk, setBlokk] = useState(16);
  const [veier, setVeier] = useState(1);
  const [adrTekst, setAdrTekst] = useState("0x2A7");
  const maks = 2 ** adressebit;
  const adr = (() => {
    const t = adrTekst.trim();
    const n = t.startsWith("0x") || t.startsWith("0X") ? parseInt(t, 16) : parseInt(t, 10);
    return Number.isInteger(n) && n >= 0 && n < maks ? n : 0;
  })();
  const gyldigBlokk = blokk <= kapasitet;
  const f: Format = { adressebit, kapasitet, blokk, veier: gyldigBlokk ? veier : 1 };
  const b = beregn(f);
  const ok = gyldigBlokk && b.gyldig && veier <= b.blokker;
  const sp = ok ? splitt(adr, f) : null;
  const fullt = ok && veier === b.blokker;
  return (
    <div className="t4160-f10-sim">
      <div className="t4160-f10-kontroller">
        <label>Adressebredde
          <select value={adressebit} onChange={e => setAdressebit(Number(e.target.value))}>
            {[8, 16, 32].map(x => <option key={x} value={x}>{x} bit</option>)}
          </select>
        </label>
        <label>Cachekapasitet
          <select value={kapasitet} onChange={e => setKapasitet(Number(e.target.value))}>
            {KAP_VALG.map(x => <option key={x} value={x}>{K(x)}</option>)}
          </select>
        </label>
        <label>Blokkstørrelse
          <select value={blokk} onChange={e => setBlokk(Number(e.target.value))}>
            {BLOKK_VALG.map(x => <option key={x} value={x}>{x} byte</option>)}
          </select>
        </label>
        <label>Assosiativitet
          <select value={veier} onChange={e => setVeier(Number(e.target.value))}>
            {[1, 2, 4, 8].map(x => <option key={x} value={x}>{x === 1 ? "Direktetilordnet" : `${x}-veis`}</option>)}
            <option value={b.blokker || 1}>Fullt assosiativ</option>
          </select>
        </label>
        <label>Minneadresse
          <input value={adrTekst} onChange={e => setAdrTekst(e.target.value)} aria-label="Minneadresse som desimal eller 0x-heksadesimal" />
        </label>
      </div>
      {!ok && <p className="t4160-merk">Blokkstørrelsen må være lik eller mindre enn kapasiteten, og antall veier må ikke være større enn antall blokker.</p>}
      {ok && sp && (
        <>
          <FigurAdresse f={f} adr={adr} />
          <div className="t4160-f10-mellom">
            <h4>Mellomregninger</h4>
            <ol>
              <li><strong>Blokker:</strong> {K(kapasitet)} / {blokk} byte = {nb(b.blokker, 0)}</li>
              <li><strong>Sett:</strong> {nb(b.blokker, 0)} blokker / {veier} {veier === 1 ? "vei" : "veier"} = {nb(b.sett, 0)}{fullt ? " (fullt assosiativ: ett sett)" : ""}</li>
              <li><strong>Offset:</strong> blokk på {blokk} byte gir {b.offsetBit} bit, fordi 2<sup>{b.offsetBit}</sup> = {blokk}</li>
              <li><strong>Indeks:</strong> {nb(b.sett, 0)} sett gir {b.indeksBit} bit, fordi 2<sup>{b.indeksBit}</sup> = {nb(b.sett, 0)}</li>
              <li><strong>Tag:</strong> {adressebit} − {b.indeksBit} − {b.offsetBit} = {b.tagBit} bit</li>
            </ol>
          </div>
          <div className="t4160-f10-mellom">
            <h4>Adressen {adr}</h4>
            <p>Desimal {adr} · heksadesimal {`0x${adr.toString(16).toUpperCase()}`} · binær {sp.adr.toString(2).padStart(adressebit, "0")}</p>
            <p>
              Adressen ligger i blokk <strong>{sp.blokkNr}</strong>, som hører til sett <strong>{sp.indeks}</strong> (
              {sp.blokkNr} mod {nb(b.sett, 0)} = {sp.indeks}). Byten er posisjon <strong>{sp.offset}</strong> i blokka.
              Tag er {sp.tag}.
            </p>
          </div>
          <div className="t4160-f10-mellom">
            <h4>Lagring</h4>
            <p>
              Data: {nb(b.dataBit, 0)} bit. Overhead med gyldig-bit, dirty-bit og tag: {b.overheadPerLinje} bit per linje, og {nb(b.overhead, 0)} bit totalt.
              Totalt lagringsbehov: {nb(b.totalBit, 0)} bit.
            </p>
          </div>
        </>
      )}
    </div>
  );
}

// ---- Simulering 2: direktetilordnet hurtigbuffer ----

type SekvensValg = "forelesning" | "d22" | "egen";

const SEKV_VALG = {
  forelesning: { navn: "Forelesningens eksempel: 24, 12, 8", tekst: "24, 12, 8", f: EKS_8BYTE },
  d22: { navn: "22D oppgave 8: fire adresser i 16 bit", tekst: "0x2DB3, 0x06FC, 0x2DB8, 0xAAAB", f: EKS_22D },
} as const;

export function SimDirekte() {
  const [valg, setValg] = useState<SekvensValg>("forelesning");
  const [egenTekst, setEgenTekst] = useState("24, 12, 8");
  const [steg, setSteg] = useState(0);
  const f = valg === "d22" ? SEKV_VALG.d22.f : EKS_8BYTE;
  const maks = 2 ** f.adressebit;
  const seq = useMemo(() => {
    if (valg === "d22") return EKS_22D_SEKV;
    if (valg === "forelesning") return EKS_8BYTE_SEKV;
    return lesSekvens(egenTekst, maks);
  }, [valg, egenTekst, maks]);
  const r = useMemo(() => simuler(f, seq), [f, seq]);
  const n = Math.min(steg, r.steg.length);
  const aktiv = n > 0 ? r.steg[n - 1] : null;
  return (
    <div className="t4160-f10-sim">
      <div className="t4160-sim-knapper" role="group" aria-label="Velg sekvens">
        {(["forelesning", "d22"] as const).map(k => (
          <button key={k} type="button" className={`t4160-knapp${valg === k ? " is-aktiv" : ""}`} aria-pressed={valg === k}
            onClick={() => { setValg(k); setSteg(0); }}>{SEKV_VALG[k].navn}</button>
        ))}
        <button type="button" className={`t4160-knapp${valg === "egen" ? " is-aktiv" : ""}`} aria-pressed={valg === "egen"} onClick={() => { setValg("egen"); setSteg(0); }}>Egen sekvens</button>
      </div>
      <label className="t4160-f10-fri">Adresser (desimal eller 0x)
        <input value={egenTekst} onChange={e => { setEgenTekst(e.target.value); setValg("egen"); setSteg(0); }} aria-label="Adresser i sekvensen" />
      </label>
      <p className="t4160-merk">Cachen har {f.kapasitet / f.blokk} linjer på {f.blokk} byte. Hver adresse deles i tag, indeks og offset.</p>
      <Stegkontroll total={r.steg.length} steg={n} sett={setSteg} etikett="tilgang" />
      {aktiv && (
        <>
          <FigurAdresse f={f} adr={aktiv.adr} />
          <Utregning f={f} adr={aktiv.adr} />
          <FoerEtter f={f} r={r} n={n} />
          <p className="t4160-f10-forklaring">
            Tilgang {aktiv.nr}: adresse {aktiv.adr}. Indeks {aktiv.indeks} peker på linje {aktiv.indeks}.
            {aktiv.treff
              ? " Gyldig-bit er 1 og taggen er lik: treff."
              : aktiv.utkastet
                ? " Gyldig-bit er 1, men taggen er en annen: bom. Blokka som lå der, kastes ut."
                : " Linja er tom: bom, og blokka hentes inn fra minnet."}
            {aktiv.innlastet && " Hele blokka hentes inn, så neste adresse i samme blokk treffer."}
          </p>
        </>
      )}
      <div className="t4160-f10-mellom">
        <p>Treff: <strong>{r.treff}</strong> · Bom: <strong>{r.bom}</strong> · Treffrate: <strong>{nb(r.treffrate * 100, 1)} %</strong> · Bomrate: <strong>{nb(r.bomrate * 100, 1)} %</strong></p>
      </div>
    </div>
  );
}

// ---- Simulering 3: assosiative hurtigbuffere ----

export function SimAssosiativ() {
  const cap = 64;
  const blokk = 16;
  const sekv: Tilgang[] = [0, 64, 0, 128, 64, 0, 192, 64].map(adr => ({ adr, type: "L" as const }));
  const [steg, setSteg] = useState(0);
  const orgs = [
    { navn: "Direktetilordnet", veier: 1 },
    { navn: "2-veis settassosiativ", veier: 2 },
    { navn: "4-veis settassosiativ", veier: 4 },
    { navn: "Fullt assosiativ", veier: 4 },
  ];
  const kjorte = orgs.map(o => {
    const f: Format = { adressebit: 16, kapasitet: cap, blokk, veier: o.veier };
    const fullt = o.navn.startsWith("Fullt");
    const f2: Format = fullt ? { ...f, veier: cap / blokk } : f;
    return { o, f: f2, r: simuler(f2, sekv) };
  });
  const n = Math.min(steg, sekv.length);
  return (
    <div className="t4160-f10-sim">
      <p className="t4160-merk">Alle fire organisasjonene har {cap} byte og blokker på {blokk} byte. Adressene er {sekv.map(s => s.adr).join(", ")}.</p>
      <Stegkontroll total={sekv.length} steg={n} sett={setSteg} etikett="tilgang" />
      <div className="t4160-f10-fire">
        {kjorte.map(({ o, f, r }) => {
          const s = n > 0 ? r.steg[n - 1] : null;
          return (
            <div key={o.navn} className="t4160-f10-kort">
              <h4>{o.navn}</h4>
              <p>Sett: {beregn(f).sett}, veier: {f.veier}</p>
              <FoerEtter f={f} r={r} n={n} />
              <p>{s ? (s.treff ? "Treff" : "Bom") : "Ikke startet"} · bom totalt: {r.steg.slice(0, n).filter(x => !x.treff).length}</p>
            </div>
          );
        })}
      </div>
      <div className="t4160-f10-mellom">
        <p>Totalt etter {sekv.length} tilganger: {kjorte.map(({ o, r }) => `${o.navn} ${r.bom} bom`).join(" · ")}.</p>
        <p>Assosiativitet gjør at to blokker som deler sett, kan ligge samtidig. Konfliktbom forsvinner når det er ledige veier i settet.</p>
      </div>
    </div>
  );
}

// ---- Simulering 4: LRU og erstatning ----

export function SimLRU() {
  const [veier, setVeier] = useState(2);
  const [erstatning, setErstatning] = useState<"lru" | "tilfeldig">("lru");
  const [tekst, setTekst] = useState("0, 32, 0, 64, 32, 96");
  const [steg, setSteg] = useState(0);
  const f = useMemo<Format>(() => ({ adressebit: 16, kapasitet: 64, blokk: 16, veier }), [veier]);
  const seq = useMemo(() => lesSekvens(tekst, 65536), [tekst]);
  const r = useMemo(() => simuler(f, seq, { erstatning, seed: 3 }), [f, seq, erstatning]);
  const n = Math.min(steg, r.steg.length);
  const aktiv = n > 0 ? r.steg[n - 1] : null;
  return (
    <div className="t4160-f10-sim">
      <div className="t4160-f10-kontroller">
        <label>Veier i settet
          <select value={veier} onChange={e => { setVeier(Number(e.target.value)); setSteg(0); }}>
            {[2, 4].map(x => <option key={x} value={x}>{x}-veis</option>)}
          </select>
        </label>
        <label>Erstatning
          <select value={erstatning} onChange={e => { setErstatning(e.target.value as "lru" | "tilfeldig"); setSteg(0); }}>
            <option value="lru">LRU (minst nylig brukt)</option>
            <option value="tilfeldig">Tilfeldig valg</option>
          </select>
        </label>
        <label>Adresser
          <input value={tekst} onChange={e => { setTekst(e.target.value); setSteg(0); }} aria-label="Adresser i sekvensen" />
        </label>
      </div>
      <p className="t4160-merk">Med 64 byte og 16 byte per blokk er det 4 blokker. To-veis gir 2 sett, og fire-veis gir ett sett.</p>
      <Stegkontroll total={r.steg.length} steg={n} sett={setSteg} etikett="tilgang" />
      {aktiv && (
        <>
          <FoerEtter f={f} r={r} n={n} />
          <div className="t4160-f10-mellom">
            <h4>Bruksrekkefølge i sett {aktiv.indeks}</h4>
            <p>
              Minst nylig brukt står først: {aktiv.rekkefolge[aktiv.indeks].map(v => `vei ${v}`).join(" → ")}.
            </p>
            <p>
              {aktiv.treff
                ? `Treff i vei ${aktiv.veiValgt}. Den veien blir mest nylig brukt.`
                : aktiv.utkastet
                  ? `Bom. Settet er fullt, så vei ${aktiv.veiValgt} blir erstattet (blokk ${aktiv.utkastet.blokkNr}).`
                  : `Bom. Det finnes en ledig vei, og blokka legges i vei ${aktiv.veiValgt}.`}
            </p>
          </div>
        </>
      )}
      <div className="t4160-f10-mellom">
        <p>Treff: <strong>{r.treff}</strong> · Bom: <strong>{r.bom}</strong> · Konfliktbom: <strong>{r.konflikt}</strong></p>
      </div>
    </div>
  );
}

// ---- Simulering 5: skriving til hurtigbufferen ----

const FORMAT_SKRIV: Format = { adressebit: 16, kapasitet: 16, blokk: 16, veier: 1 };

export function SimSkriving() {
  const [politikk, setPolitikk] = useState<"tilbake" | "gjennom">("tilbake");
  const [allokering, setAllokering] = useState<"alloker" | "ingen">("alloker");
  const [tekst, setTekst] = useState("L0, S0, L16, S16, S32, L0");
  const [steg, setSteg] = useState(0);
  const f = FORMAT_SKRIV;
  const seq: Tilgang[] = useMemo(() => tekst.split(/[,\s]+/).filter(Boolean).map(t => {
    const type = t.startsWith("S") || t.startsWith("s") ? "S" : "L";
    const adr = parseInt(t.slice(1), 10);
    return { adr: Number.isInteger(adr) ? adr : 0, type } as Tilgang;
  }), [tekst]);
  const r = useMemo(() => simuler(f, seq, { skriving: politikk, allokering }), [f, seq, politikk, allokering]);
  const n = Math.min(steg, r.steg.length);
  const aktiv = n > 0 ? r.steg[n - 1] : null;
  const minneOppdatert = r.steg.slice(0, n).filter(s => s.skrevetTilMinne).map(s => s.adr);
  return (
    <div className="t4160-f10-sim">
      <div className="t4160-f10-kontroller">
        <label>Skriveprinsipp
          <select value={politikk} onChange={e => { setPolitikk(e.target.value as "tilbake" | "gjennom"); setSteg(0); }}>
            <option value="tilbake">Write-back</option>
            <option value="gjennom">Write-through</option>
          </select>
        </label>
        <label>Skrivebom
          <select value={allokering} onChange={e => { setAllokering(e.target.value as "alloker" | "ingen"); setSteg(0); }}>
            <option value="alloker">Write-allocate</option>
            <option value="ingen">No-write-allocate</option>
          </select>
        </label>
        <label>Sekvens (L = les, S = skriv, tall = adresse)
          <input value={tekst} onChange={e => { setTekst(e.target.value); setSteg(0); }} aria-label="Sekvens av lese- og skriveoperasjoner" />
        </label>
      </div>
      <Stegkontroll total={r.steg.length} steg={n} sett={setSteg} etikett="operasjon" />
      <FigurSkrivingKort politikk={politikk} />
      {aktiv && (
        <>
          <FoerEtter f={f} r={r} n={n} />
          <p className="t4160-f10-forklaring">
            Operasjon {aktiv.nr}: {aktiv.type === "S" ? "skriving" : "lesing"} til adresse {aktiv.adr}.
            {aktiv.treff ? " Treff." : " Bom."}
            {aktiv.type === "S" && politikk === "tilbake" && " Dirty-bit settes i cachen, og minnet er ikke oppdatert ennå."}
            {aktiv.type === "S" && politikk === "gjennom" && " Skrivingen går også til minnet med en gang."}
            {aktiv.skrevetTilMinne && aktiv.utkastet?.dirty && " Den utkastede blokka er dirty, så den skrives til minnet først."}
            {aktiv.type === "S" && allokering === "ingen" && !aktiv.treff && " Ingen allokering: blokka legges ikke i cachen."}
          </p>
        </>
      )}
      <div className="t4160-f10-mellom">
        <p>Adresser som er skrevet til hovedminnet så langt: {minneOppdatert.length ? minneOppdatert.join(", ") : "ingen"}.</p>
        <p>Skrivinger til minnet totalt: <strong>{r.minneSkriv}</strong></p>
      </div>
    </div>
  );
}

function FigurSkrivingKort({ politikk }: { politikk: "tilbake" | "gjennom" }) {
  return (
    <div className="t4160-f10-figur">
      <div className="t4160-f10-figur-boks">
        <svg viewBox="0 0 640 110" xmlns="http://www.w3.org/2000/svg" role="img" className="t4160-f10-svg" aria-label={politikk === "gjennom" ? "Write-through: hver skriving går til cache og minne" : "Write-back: skriving til cache, minnet oppdateres ved utkasting"}>
        <rect x={10} y={20} width={150} height={60} rx={10} fill={rolleStil(DEL_ROLLE.tag).bg} stroke={rolleStil(DEL_ROLLE.tag).c} strokeWidth={2} />
        <text x={85} y={48} textAnchor="middle" style={{ fill: rolleStil(DEL_ROLLE.tag).tekst, fontSize: 14, fontWeight: 700 }}>Cache</text>
        <text x={85} y={66} textAnchor="middle" style={{ fill: rolleStil(DEL_ROLLE.tag).tekst, fontSize: 12 }}>dirty-bit: {politikk === "tilbake" ? "brukes" : "brukes ikke"}</text>
        <rect x={480} y={20} width={150} height={60} rx={10} fill={HENDELSE_ROLLE.dirty ? rolleStil(HENDELSE_ROLLE.dirty).bg : "var(--surface)"} stroke={rolleStil(HENDELSE_ROLLE.dirty).c} strokeWidth={2} />
        <text x={555} y={48} textAnchor="middle" style={{ fill: rolleStil(HENDELSE_ROLLE.dirty).tekst, fontSize: 14, fontWeight: 700 }}>Hovedminne</text>
        <text x={555} y={66} textAnchor="middle" style={{ fill: rolleStil(HENDELSE_ROLLE.dirty).tekst, fontSize: 12 }}>{politikk === "gjennom" ? "oppdateres med en gang" : "oppdateres ved utkasting"}</text>
        <path d={politikk === "gjennom" ? "M160,50 H480" : "M160,50 H480"} stroke="var(--muted)" strokeWidth={politikk === "gjennom" ? 3 : 1.5} strokeDasharray={politikk === "gjennom" ? undefined : "6 5"} fill="none" />
      </svg></div>
    </div>
  );
}

// ---- Simulering 6: kompulsoriske, kapasitets- og konfliktbom ----

const MISS_VALG = {
  konflikt: { navn: "Konfliktbom: 0, 64, 0, 64", seq: [0, 64, 0, 64, 0, 64], f: { adressebit: 16, kapasitet: 64, blokk: 16, veier: 1 } },
  kapasitet: { navn: "Kapasitetsbom: fem blokker i rekke, to ganger", seq: [0, 16, 32, 48, 64, 0, 16, 32, 48, 64], f: { adressebit: 16, kapasitet: 64, blokk: 16, veier: 4 } },
} as const;

export function SimMisses() {
  const [valg, setValg] = useState<keyof typeof MISS_VALG>("konflikt");
  const [steg, setSteg] = useState(0);
  const cfg = MISS_VALG[valg];
  const seq = cfg.seq.map(adr => ({ adr, type: "L" as const }));
  const r = simuler(cfg.f, seq);
  const n = Math.min(steg, r.steg.length);
  const aktiv = n > 0 ? r.steg[n - 1] : null;
  const klasseNavn: Record<string, string> = { treff: "Treff", tvungen: "Kompulsorisk bom (første gang)", kapasitet: "Kapasitetsbom", konflikt: "Konfliktbom" };
  const klasseForklaring: Record<string, string> = {
    treff: "Blokka er allerede i cachen.",
    tvungen: "Blokka er ikke sett før, så bommen er uunngåelig.",
    konflikt: "Blokka er sett før, og en fullt assosiativ cache av samme størrelse ville truffet. Bommen skyldes at flere blokker deler sett.",
    kapasitet: "Blokka er sett før, og en fullt assosiativ cache av samme størrelse ville også bommet. Cachen er for liten.",
  };
  return (
    <div className="t4160-f10-sim">
      <div className="t4160-sim-knapper" role="group" aria-label="Velg adressesekvens">
        {(Object.keys(MISS_VALG) as Array<keyof typeof MISS_VALG>).map(k => (
          <button key={k} type="button" className={`t4160-knapp${valg === k ? " is-aktiv" : ""}`} aria-pressed={valg === k} onClick={() => { setValg(k); setSteg(0); }}>{MISS_VALG[k].navn}</button>
        ))}
      </div>
      <Stegkontroll total={r.steg.length} steg={n} sett={setSteg} etikett="tilgang" />
      {aktiv && (
        <>
          <FoerEtter f={cfg.f} r={r} n={n} />
          <p className="t4160-f10-forklaring">Tilgang {aktiv.nr}: adresse {aktiv.adr} → <strong>{klasseNavn[aktiv.klasse ?? "treff"]}</strong>. {klasseForklaring[aktiv.klasse ?? "treff"]}</p>
        </>
      )}
      <div className="t4160-f10-mellom">
        <p>Kompulsoriske: <strong>{r.tvungne}</strong> · Kapasitet: <strong>{r.kapasitet}</strong> · Konflikt: <strong>{r.konflikt}</strong></p>
        <p>Konfliktbom er bom i den direktetilordnede cachen som ikke ville vært bom i en fullt assosiativ cache av samme størrelse.</p>
      </div>
    </div>
  );
}

// ---- Simulering 7: ytelse ----

export function SimYtelse() {
  const [l1, setL1] = useState(3);
  const [bom1, setBom1] = useState(15);
  const [medL2, setMedL2] = useState(true);
  const [l2, setL2] = useState(10);
  const [bom2, setBom2] = useState(30);
  const [minne, setMinne] = useState(75);
  const [grunn, setGrunn] = useState(1);
  const [forSp, setForSp] = useState(0.3);
  const [periode, setPeriode] = useState(0.5);
  const [instr, setInstr] = useState(1000);
  const niva = [{ navn: "L1", latens: l1, bomrate: bom1 / 100 }, ...(medL2 ? [{ navn: "L2", latens: l2, bomrate: bom2 / 100 }] : [])];
  const a = amat(niva, minne);
  const c = cpi(grunn, forSp, a.total);
  const tid = utforelsestid(instr, c, periode);
  const global = (bom1 / 100) * (medL2 ? bom2 / 100 : 1);
  return (
    <div className="t4160-f10-sim">
      <div className="t4160-f10-kontroller">
        <label>L1 latens (sykler)<input type="number" min={1} value={l1} onChange={e => setL1(Number(e.target.value))} /></label>
        <label>L1 bomrate (%)<input type="number" min={0} max={100} value={bom1} onChange={e => setBom1(Number(e.target.value))} /></label>
        <label><input type="checkbox" checked={medL2} onChange={e => setMedL2(e.target.checked)} /> Med L2-cache</label>
        {medL2 && <label>L2 latens (sykler)<input type="number" min={1} value={l2} onChange={e => setL2(Number(e.target.value))} /></label>}
        {medL2 && <label>L2 lokal bomrate (%)<input type="number" min={0} max={100} value={bom2} onChange={e => setBom2(Number(e.target.value))} /></label>}
        <label>Minnelatens (sykler)<input type="number" min={1} value={minne} onChange={e => setMinne(Number(e.target.value))} /></label>
        <label>Grunn-CPI<input type="number" step={0.1} min={0} value={grunn} onChange={e => setGrunn(Number(e.target.value))} /></label>
        <label>Minneforespørsler per instruksjon<input type="number" step={0.05} min={0} value={forSp} onChange={e => setForSp(Number(e.target.value))} /></label>
        <label>Klokkeperiode (ns)<input type="number" step={0.1} min={0.1} value={periode} onChange={e => setPeriode(Number(e.target.value))} /></label>
        <label>Antall instruksjoner<input type="number" min={1} value={instr} onChange={e => setInstr(Number(e.target.value))} /></label>
      </div>
      <FigurAmatBidrag trinn={a.trinn} total={a.total} />
      <div className="t4160-f10-mellom">
        <h4>Mellomregninger</h4>
        <ol>
          <li>Andel som når L1: 1. Bidrag: 1 × {l1} = {kort(l1)}.</li>
          {medL2 && <li>Andel som bommer i L1: {kort(bom1 / 100)}. Bidrag fra L2: {kort(bom1 / 100)} × {l2} = {kort((bom1 / 100) * l2)}.</li>}
          <li>
            Andel som går til minnet: {kort(a.globalBomrate)} (globalt). Bidrag: {kort(a.globalBomrate)} × {minne} = {kort(a.globalBomrate * minne)}.
          </li>
          <li>AMAT = {a.trinn.map(t => kort(t.bidrag)).join(" + ")} = <strong>{kort(a.total)}</strong> klokkesykler.</li>
          <li>CPI = {kort(grunn)} + {kort(forSp)} × {kort(a.total)} = <strong>{kort(c)}</strong>.</li>
          <li>Utførelsestid = {instr} × {kort(c)} × {kort(periode, 1)} ns = <strong>{kort(tid, 2)} ns</strong>.</li>
        </ol>
        <p>
          Lokal bomrate for L2 gjelder bare forespørslene som når L2. Global bomrate er produktet av de to lokale. Global bomrate er {nb(global * 100, 2)} %.
        </p>
      </div>
    </div>
  );
}

// ---- Simulering 8: lokalitet og blokkering ----

export function SimLokalitet() {
  const [valg, setValg] = useState<"snutt1" | "snutt2" | "blokk1" | "blokk2">("snutt1");
  const [steg, setSteg] = useState(0);
  const cfg = {
    snutt1: { navn: "Snutt 1 (kolonnevis)", seq: matrisesnutt(1), f: { adressebit: 16, kapasitet: 16, blokk: 4, veier: 4 } },
    snutt2: { navn: "Snutt 2 (radvis)", seq: matrisesnutt(2), f: { adressebit: 16, kapasitet: 16, blokk: 4, veier: 4 } },
    blokk1: { navn: "Matrisemultiplikasjon uten blokkering (n = 4)", seq: matrisemultiplikasjon(4), f: { adressebit: 16, kapasitet: 16, blokk: 4, veier: 4 } },
    blokk2: { navn: "Matrisemultiplikasjon med blokkering (b = 2)", seq: matrisemultiplikasjon(4, 2), f: { adressebit: 16, kapasitet: 16, blokk: 4, veier: 4 } },
  }[valg];
  const r = simuler(cfg.f, cfg.seq);
  const n = Math.min(steg, r.steg.length);
  const aktiv = n > 0 ? r.steg[n - 1] : null;
  return (
    <div className="t4160-f10-sim">
      <div className="t4160-sim-knapper" role="group" aria-label="Velg tilgangsmønster">
        {(["snutt1", "snutt2", "blokk1", "blokk2"] as const).map(k => (
          <button key={k} type="button" className={`t4160-knapp${valg === k ? " is-aktiv" : ""}`} aria-pressed={valg === k} onClick={() => { setValg(k); setSteg(0); }}>
            {({ snutt1: "Snutt 1", snutt2: "Snutt 2", blokk1: "Uten blokkering", blokk2: "Med blokkering" } as const)[k]}
          </button>
        ))}
      </div>
      <p className="t4160-merk">{cfg.navn}. Cachen har 16 floats i 4 linjer på 4 floats, og alle linjene er i ett sett med LRU.</p>
      <Stegkontroll total={r.steg.length} steg={n} sett={setSteg} etikett="tilgang" />
      {valg.startsWith("snutt") && <FigurMatrise seq={cfg.seq.slice(0, n)} rader={4} />}
      {aktiv && (
        <p className="t4160-f10-forklaring">
          Tilgang {aktiv.nr} til adresse {aktiv.adr}: {aktiv.treff ? "treff" : "bom"}.
        </p>
      )}
      <div className="t4160-f10-mellom">
        <p>Treff: <strong>{r.treff}</strong> · Bom: <strong>{r.bom}</strong> · Treffrate: <strong>{nb(r.treffrate * 100, 1)} %</strong></p>
      </div>
    </div>
  );
}

