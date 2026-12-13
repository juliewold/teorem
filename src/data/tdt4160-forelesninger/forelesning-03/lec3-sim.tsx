import { useState, type ReactNode } from "react";
import { BitRad, KodeLinje, KontrollflytKart, LastLagreKjede, MinneOrd } from "./lec3-figurer";
import { PROGRAMMER } from "./programmer";
import { binaerForklaring, dekod, forklarSteg, koding, kjorEnSteg, linjeForPc, nyMaskin, type DelForklaring, type Felt, type Maskin } from "./riscv";
import { brikkeStil } from "./lec3-farger";
import { SimIntro } from "../shared/simulering";

// Interaktive figurer for forelesning 3. Hvert steg vises, og tidligere steg blir stående, slik at du ser hele utregningen.

// En verdi i en mellomregning, med pastellfargen for rollen og mørk tekst (samme som i figurene).
function Chip({ tekst, rolle }: { tekst: string; rolle?: string }) {
  if (!rolle) return <>{tekst}</>;
  return <span className="t4160-chip" style={brikkeStil(rolle)}>{tekst}</span>;
}

function Forklaring({ deler }: { deler: DelForklaring[] }) {
  return <span className="t4160-forklaring">{deler.map((d, n) => <Chip key={n} tekst={d.tekst} rolle={d.rolle} />)}</span>;
}

// Trinnvis visning: det blir ett steg om gangen, og de tidligere stegene blir stående.
function Steg({ nr, tittel, children }: { nr: number; tittel: string; children: ReactNode }) {
  return (
    <li className="t4160-steg">
      <div className="t4160-steg-nr" aria-hidden="true">{nr}</div>
      <div className="t4160-steg-innhold">
        <div className="t4160-steg-tittel">{tittel}</div>
        {children}
      </div>
    </li>
  );
}

// Fra assembly til maskinkode, ett felt om gangen. Du ser utregningen for hvert register og for konstanten.
const KODE_FORHAND = [
  "add x9, x20, x21",
  "sub x2, x29, x17",
  "addi x5, x20, -10",
  "lw x8, 12(x10)",
  "sw x15, 32(x11)",
  "beq x1, x2, +8",
  "lui x1, 0xababa",
  "jal x1, 2048",
];

export function KodingsSteg() {
  const [linje, setLinje] = useState(KODE_FORHAND[0]);
  const [steg, setSteg] = useState(0);
  let k: ReturnType<typeof koding> | null = null;
  let feil: string | null = null;
  try {
    k = koding(linje);
  } catch (e) {
    feil = e instanceof Error ? e.message : String(e);
  }
  const velg = (ny: string) => { setLinje(ny); setSteg(0); };
  // Bare stegene som gjelder for instruksjonen er med, og de blir nummerert fortløpende (uten hull).
  const stegListe: { tittel: string; innhold: ReactNode }[] = [];
  if (k) {
    const kk = k;
    stegListe.push({ tittel: `Formatet er ${kk.format}-format`, innhold: <><BitRad felt={kk.felt} liten /><p className="t4160-merk">Formatet ligger i opcode, de sju nederste bitene. Resten av ordet har plass til feltene for dette formatet.</p></> });
    stegListe.push({
      tittel: "Opcode og funct: hentes fra oppgavetabellen",
      innhold: (
        <div className="t4160-kodeblokk">
          {kk.felt.filter(f => f.navn === "opcode" || f.navn === "funct3" || f.navn === "funct7").map((f, n) => (
            <div key={n} className="t4160-kodelinje-rad">
              <Chip tekst={f.navn} rolle={f.navn} /> = <code>{f.verdi}</code>
            </div>
          ))}
          <p className="t4160-merk">Verdiene står i oppgavetabellen for instruksjonen. Opcode og funct3 (og funct7 for R-format) skiller instruksjonene fra hverandre.</p>
        </div>
      ),
    });
    stegListe.push({
      tittel: "Registrene: hvert nummer blir fem bit",
      innhold: (
        <div className="t4160-kodeblokk">
          {(["rd", "rs1", "rs2"] as const).filter(r => kk.instruksjon[r] !== undefined).map(r => {
            const n = kk.instruksjon[r] ?? 0;
            const { forklaring, bin } = binaerForklaring(n, 5);
            return (
              <div key={r} className="t4160-kodelinje-rad">
                <Chip tekst={`${r} = x${n}`} rolle={r} /> → {forklaring} → <code>{bin}</code>
              </div>
            );
          })}
          <p className="t4160-merk">Fem bit gir 2⁵ = 32 registre, fra x0 til x31. Registernummeret skrives som binært tall.</p>
        </div>
      ),
    });
    if (kk.instruksjon.imm !== undefined) {
      const bredde = kk.format === "U" ? 20 : kk.format === "J" ? 21 : kk.format === "B" ? 13 : 12;
      const { forklaring, bin } = binaerForklaring(kk.instruksjon.imm, bredde);
      stegListe.push({
        tittel: "Konstanten: 2’s komplement i det antallet bit formatet har",
        innhold: (
          <div className="t4160-kodeblokk">
            <div className="t4160-kodelinje-rad"><Chip tekst={`imm = ${kk.instruksjon.imm}`} rolle="imm" /> → {forklaring} → <code>{bin}</code></div>
            <p className="t4160-merk">Positivt tall: vanlig binær, med nuller foran. Negativt tall: 2’s komplement, der bitverdien er 2<sup>bredde</sup> + tallet, med bredden formatet har.</p>
          </div>
        ),
      });
    }
    stegListe.push({ tittel: "Sett bitene inn i feltene, fra bit 31 til bit 0", innhold: <><BitRad felt={kk.felt} /><p className="t4160-merk">Hvert felt ligger på fast plass i ordet. Maskinen leser dem fra bit 31 ned til bit 0.</p></> });
    stegListe.push({ tittel: "Gjør om til heksadesimal, fire bit om gangen", innhold: <><HexGruppe bin={kk.bin} /><p className="t4160-merk">Fire bit gir ett heksasiffer fra 0 til F. Ordet på 32 bit blir dermed åtte heksasiffer.</p></> });
  }
  const siste = stegListe.length;
  return (
    <div className="t4160-sim">
      <SimIntro eksempel={"Oversett én RISC-V-instruksjon til 32-bit maskinkode, steg for steg."} gitt={"Instruksjonen du skriver inn, eller et forhåndsvalg. Egne eksempler, ikke eksamensoppgave."} finn={"Bitene i de seks feltene, og den heksadesimale verdien."} />
      <label className="t4160-felt">
        Assembly
        <input className="t4160-input" value={linje} onChange={e => velg(e.target.value)} aria-label="Assembly-instruksjon" spellCheck={false} />
      </label>
      <div className="t4160-forhand" role="group" aria-label="Forhåndsvalg">
        {KODE_FORHAND.map(v => <button key={v} type="button" aria-pressed={v === linje} onClick={() => velg(v)}>{v}</button>)}
      </div>
      {feil && <p className="t4160-feil" role="alert">{feil}</p>}
      {k && (
        <>
          <div className="t4160-lab-kontroll">
            <button type="button" onClick={() => setSteg(s => Math.max(0, s - 1))} disabled={steg === 0}>Forrige steg</button>
            <button type="button" className="is-primær" onClick={() => setSteg(s => Math.min(siste, s + 1))} disabled={steg >= siste}>Neste steg</button>
            <button type="button" onClick={() => setSteg(0)} disabled={steg === 0}>Start på nytt</button>
            <span className="t4160-merk">Steg {steg} av {siste}</span>
          </div>
          <p className="t4160-sim-linje"><KodeLinje linje={linje} /></p>
          <ol className="t4160-steg-liste">
            {stegListe.slice(0, steg).map((s, n) => <Steg key={n} nr={n + 1} tittel={s.tittel}>{s.innhold}</Steg>)}
          </ol>
        </>
      )}
    </div>
  );
}

// Binærtallet i grupper på fire, med hver gruppe skrevet som ett heksadesimalt siffer.
function HexGruppe({ bin }: { bin: string }) {
  const grupper = bin.match(/.{4}/g) ?? [];
  return (
    <div className="t4160-hexgruppe">
      {grupper.map((g, n) => (
        <div key={n} className="t4160-hexsiffer">
          <code>{g}</code>
          <span>= {parseInt(g, 2).toString(16).toUpperCase()}</span>
        </div>
      ))}
      <div className="t4160-merk">Hele ordet: 0x{parseInt(bin, 2).toString(16).toUpperCase().padStart(8, "0")}</div>
    </div>
  );
}

// Summen av to-potensene i et binærtall, for eksempel 01001 = 8 + 1 = 9.
function binaerSum(bits: string): { sum: string; verdi: number } {
  const termer: number[] = [];
  for (let n = 0; n < bits.length; n++) {
    if (bits[n] === "1") termer.push(2 ** (bits.length - 1 - n));
  }
  const verdi = termer.reduce((a, b) => a + b, 0);
  return { sum: termer.length ? termer.join(" + ") : "0", verdi };
}

// Fra maskinkode til assembly, ett steg om gangen: først formatet, så feltene, så assembly.
const DEKOD_FORHAND = ["0x015A04B3", "0x403100B3", "0xFF6A0293", "0x00208463", "0xABABA0B7"];

export function DekodingsSteg() {
  const [tekst, setTekst] = useState(DEKOD_FORHAND[2]);
  const [steg, setSteg] = useState(0);
  let d: ReturnType<typeof dekod> | null = null;
  let feil: string | null = null;
  try {
    d = dekod(tekst);
  } catch (e) {
    feil = e instanceof Error ? e.message : String(e);
  }
  const velg = (ny: string) => { setTekst(ny); setSteg(0); };
  const felt: Felt[] = d?.felt ?? [];
  const bits = d ? d.felt.map(f => f.verdi).join("") : "";
  const verdiAv = (navn: string) => felt.find(f => f.navn === navn)?.verdi ?? "";
  const immBits = felt.filter(f => f.navn === "imm").map(f => f.verdi).join("");
  // Bare stegene som gjelder for kodeordet er med, og de blir nummerert fortløpende (uten hull).
  const stegListe: { tittel: string; innhold: ReactNode }[] = [];
  if (d) {
    const dd = d;
    stegListe.push({ tittel: "Gjør om til binær: 32 bit, fra bit 31 til bit 0", innhold: <><BitRad felt={felt} liten /><code className="t4160-binaer">{bits.replace(/(.{4})(?=.)/g, "$1 ")}</code></> });
    stegListe.push({ tittel: "Opcode (bit 6–0) forteller formatet", innhold: <p><Chip tekst={`opcode ${verdiAv("opcode")}`} rolle="opcode" /> → {dd.format}-format. Opcode står i de sju nederste bitene, og de bestemmer hvilke felt som finnes.</p> });
    stegListe.push({ tittel: "funct3 (og funct7 for R-format) forteller hvilken instruksjon", innhold: <><p><Chip tekst={`funct3 ${verdiAv("funct3")}`} rolle="funct3" />{dd.format === "R" && <> og <Chip tekst={`funct7 ${verdiAv("funct7")}`} rolle="funct7" /></>} → <strong>{dd.mnemonic}</strong></p><p className="t4160-merk">Flere instruksjoner kan dele opcode. Da er det funct3 og funct7 som skiller dem.</p></> });
    stegListe.push({
      tittel: "Registrene: bitene gjøres om til tall",
      innhold: (
        <div className="t4160-kodeblokk">
          {(["rd", "rs1", "rs2"] as const).filter(r => dd.instruksjon[r] !== undefined).map(r => {
            const n = dd.instruksjon[r] ?? 0;
            const b = felt.filter(f => f.navn === r).map(f => f.verdi).join("");
            const s = binaerSum(b);
            return (
              <div key={r} className="t4160-kodelinje-rad">
                <Chip tekst={r} rolle={r} /> <code>{b}</code> = {s.sum} = {s.verdi} → <strong>x{n}</strong>
              </div>
            );
          })}
        </div>
      ),
    });
    if (dd.instruksjon.imm !== undefined) {
      stegListe.push({
        tittel: "Konstanten: bit 31 viser fortegnet",
        innhold: (
          <div className="t4160-kodeblokk">
            <div className="t4160-kodelinje-rad">
              <Chip tekst="imm" rolle="imm" /> <code>{immBits}</code>
              {" "}→ {immBits.length > 0 && dd.instruksjon.imm < 0
                ? <>{parseInt(immBits, 2)} − {2 ** immBits.length} = {parseInt(immBits, 2) - 2 ** immBits.length}</>
                : <>{parseInt(immBits, 2)}</>} → <strong>{dd.instruksjon.imm}</strong>
            </div>
            <p className="t4160-merk">Bitene for konstanten står ikke i samme rekkefølge i B- og J-format. Se figuren over.</p>
          </div>
        ),
      });
    }
    stegListe.push({ tittel: "Assembly", innhold: <><p className="t4160-sim-linje"><KodeLinje linje={dd.asm} /></p><p className="t4160-merk">Assembly setter sammen instruksjonsnavnet, registrene og konstanten fra feltene over.</p></> });
  }
  const siste = stegListe.length;
  return (
    <div className="t4160-sim">
      <SimIntro eksempel={"Dekoder en 32-bit instruksjon fra heksadesimal til assembly."} gitt={"Heksverdien du velger fra listen. Egne eksempler, ikke eksamensoppgave."} finn={"Formatet, opcode, funct-feltene, registrene og til slutt assembly."} />
      <label className="t4160-felt">
        Maskinkode (32 bit, heks eller binær)
        <input className="t4160-input" value={tekst} onChange={e => velg(e.target.value)} aria-label="Maskinkode" spellCheck={false} />
      </label>
      <div className="t4160-forhand" role="group" aria-label="Forhåndsvalg">
        {DEKOD_FORHAND.map(v => <button key={v} type="button" aria-pressed={v === tekst} onClick={() => velg(v)}>{v}</button>)}
      </div>
      {feil && <p className="t4160-feil" role="alert">{feil}</p>}
      {d && (
        <>
          <div className="t4160-lab-kontroll">
            <button type="button" onClick={() => setSteg(s => Math.max(0, s - 1))} disabled={steg === 0}>Forrige steg</button>
            <button type="button" className="is-primær" onClick={() => setSteg(s => Math.min(siste, s + 1))} disabled={steg >= siste}>Neste steg</button>
            <button type="button" onClick={() => setSteg(0)} disabled={steg === 0}>Start på nytt</button>
            <span className="t4160-merk">Steg {steg} av {siste}</span>
          </div>
          <ol className="t4160-steg-liste">
            {stegListe.slice(0, steg).map((s, n) => <Steg key={n} nr={n + 1} tittel={s.tittel}>{s.innhold}</Steg>)}
          </ol>
        </>
      )}
    </div>
  );
}

// Registrene som ruter. Lesing og skriving har fargene for rs1, rs2 og rd. Endrede registre har rød kant.
function RegisterRutenett({ maskin, linje, endret }: { maskin: Maskin; linje: string | undefined; endret: number[] }) {
  const roller: Record<number, string> = {};
  if (linje !== undefined) {
    const i = koding(linje).instruksjon;
    if (i.rs1 !== undefined) roller[i.rs1] = "rs1";
    if (i.rs2 !== undefined) roller[i.rs2] = "rs2";
    if (i.rd !== undefined && i.rd !== 0) roller[i.rd] = "rd";
  }
  return (
    <div className="t4160-regnett" role="table" aria-label="Registre x0 til x31">
      {maskin.regs.map((v, n) => {
        const rolle = roller[n];
        const aktiv = rolle !== undefined;
        const harVerdi = v !== 0;
        const cls = ["t4160-regcelle", aktiv ? "is-aktiv" : "", endret.includes(n) ? "is-endret" : "", !aktiv && !harVerdi ? "is-tom" : ""].filter(Boolean).join(" ");
        return (
          <div key={n} className={cls} style={aktiv ? brikkeStil(rolle) : undefined} role="cell">
            <span>x{n}</span>
            <strong>{v}</strong>
          </div>
        );
      })}
    </div>
  );
}

// Programmet med kode, registre og minne samtidig. Ett steg om gangen, og hva som endres, vises med egne fargede brikker.
export function ProgramSteg({ start = PROGRAMMER[0].id }: { start?: string }) {
  const [programId, setProgramId] = useState(start);
  const program = PROGRAMMER.find(p => p.id === programId) ?? PROGRAMMER[0];
  const [historikk, setHistorikk] = useState<Maskin[]>([nyMaskin(0)]);
  const maskin = historikk[historikk.length - 1];
  const forrige = historikk.length > 1 ? historikk[historikk.length - 2] : null;
  const linje = linjeForPc(program.linjer, maskin.pc);
  const ferdig = linje === undefined;
  const endret = forrige ? maskin.regs.map((v, n) => (forrige.regs[n] !== v ? n : -1)).filter(n => n >= 0) : [];

  function byttProgram(id: string) {
    setProgramId(id);
    setHistorikk([nyMaskin(0)]);
  }
  function neste() {
    if (linje === undefined) return;
    setHistorikk(h => [...h, kjorEnSteg(h[h.length - 1], linje)]);
  }
  function kjorAlt() {
    let m = historikk[historikk.length - 1];
    const ny = [...historikk];
    for (let n = 0; n < 200; n++) {
      const l = linjeForPc(program.linjer, m.pc);
      if (l === undefined) break;
      m = kjorEnSteg(m, l);
      ny.push(m);
    }
    setHistorikk(ny);
  }

  return (
    <div className="t4160-sim t4160-programsim">
      <SimIntro eksempel={"Et lite program der hver instruksjon endrer PC, registrene eller minnet."} gitt={"Programmet i valgt eksempel, og startverdiene i figuren. Egne eksempler, ikke eksamensoppgave."} finn={"Verdiene i registrene og minnet etter hver instruksjon, og hvilken instruksjon PC peker på."} />
      <div className="t4160-forhand" role="group" aria-label="Velg program">
        {PROGRAMMER.map(p => (
          <button key={p.id} type="button" aria-pressed={p.id === program.id} onClick={() => byttProgram(p.id)}>{p.tittel}</button>
        ))}
      </div>
      <p className="t4160-merk">{program.forklaring}</p>

      <div className="t4160-lab-kontroll">
        <button type="button" className="is-primær" onClick={neste} disabled={ferdig}>Neste steg</button>
        <button type="button" onClick={() => setHistorikk(h => (h.length > 1 ? h.slice(0, -1) : h))} disabled={historikk.length <= 1}>Angre</button>
        <button type="button" onClick={kjorAlt} disabled={ferdig}>Kjør alt</button>
        <button type="button" onClick={() => setHistorikk([nyMaskin(0)])}>Start på nytt</button>
      </div>

      <div className="t4160-programrad">
        <div className="t4160-programkol">
          <h4>Kode</h4>
          <KontrollflytKart linjer={program.linjer} pc={maskin.pc} linje={linje} maskin={maskin} />
        </div>
        <div className="t4160-programkol">
          <h4>Registre</h4>
          <RegisterRutenett maskin={maskin} linje={linje} endret={endret} />
        </div>
        <div className="t4160-programkol">
          <h4>Minne</h4>
          <MinneOrd maskin={maskin} />
        </div>
      </div>

      <div className="t4160-programstatus">
        <span className="t4160-chip" style={brikkeStil("pc")}>PC = {maskin.pc}</span>
        {ferdig ? <span className="t4160-merk">Programmet er ferdig.</span> : linje && <KodeLinje linje={linje} />}
      </div>

      {!ferdig && linje && (
        <div className="t4160-programforklaring">
          <Forklaring deler={forklarSteg(maskin, linje)} />
          {(linje.startsWith("lw") || linje.startsWith("lbu") || linje.startsWith("sw") || linje.startsWith("sb")) && (
            <div className="t4160-kjede-rad"><LastLagreKjede maskin={maskin} linje={linje} /></div>
          )}
        </div>
      )}
      {maskin.sisteEndring && <p className="t4160-merk">Sist endret: {maskin.sisteEndring.tekst}.</p>}

      <p className="t4160-merk">Farger: samme rolle har samme farge som i bitfeltene. Gult er PC.</p>
    </div>
  );
}
