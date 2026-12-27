import { TabellRamme } from "./innhold";
import { KodeMedUtskrift } from "./kode";
import { INN, kjorProgram, repr, UT, type ProgramSteg, type Verdi } from "./python";
import { VerdiTekst } from "./verdier";

// Løkker vist med én rad per runde. Tabellen er kortere enn en full sporing, og viser det som skiller rundene.
// Verdiene er dem variablene har når runden er ferdig.

type Runde = { start: ProgramSteg; slutt: ProgramSteg; skrevet: string };

/** Det som ble skrevet mellom to steg, uten merkene rundt inndata. */
const mellom = (raa: string[], fra: number, til: number) => raa.slice(fra, til).join("");

function finnRunder(steg: ProgramSteg[], linje: number): { runder: Runde[]; for_?: ProgramSteg; slutt?: ProgramSteg } {
  const deler = steg.map(s => (s.slag === "print" && !s.feil ? `${s.skrevet ?? ""} ` : ""));
  const starter = steg.map((s, i) => (s.linje === linje && s.runde ? i : -1)).filter(i => i >= 0);
  const hode = (i: number) => steg[i].linje === linje && (steg[i].slag === "for" || steg[i].slag === "betingelse");
  const runder = starter.map(fra => {
    let til = fra + 1;
    while (til < steg.length && !hode(til) && steg[til].slag !== "retur") til++;
    // Etter break fortsetter programmet utenfor løkken. Runden slutter på break.
    const brudd = steg.slice(fra, til).findIndex(s => s.slag === "hopp" && s.navn === "break");
    if (brudd >= 0) til = fra + brudd + 1;
    const inni = steg.slice(fra, til).filter(s => s.dybde === steg[fra].dybde && s.linje >= linje);
    return { start: steg[fra], slutt: inni[inni.length - 1], skrevet: mellom(deler, fra, til).trim() };
  });
  const forste = starter[0] ?? steg.findIndex(s => s.linje === linje);
  return { runder, for_: steg[forste - 1], slutt: steg.find((s, i) => i > forste - 1 && s.linje === linje && !s.runde && (s.slag === "for" || s.slag === "betingelse")) };
}

/**
 * Tabell med én rad per runde i løkken som starter på `linje`. `variabler` er de som skal vises, i rekkefølge.
 * For while vises også betingelsen, og raden der den blir usann.
 */
export function Runder({ kode, svar, filer, linje, variabler, utenKode, utskrift }: { kode: string; svar?: string[]; filer?: Record<string, string>; linje: number; variabler: string[]; utenKode?: boolean; utskrift?: boolean }) {
  const { steg } = kjorProgram(kode, svar, filer);
  const { runder, for_, slutt } = finnRunder(steg, linje);
  const erWhile = runder[0]?.start.slag === "betingelse" || slutt?.slag === "betingelse";
  const verdi = (s: ProgramSteg | undefined, navn: string) => s?.minne.find(r => r.navn === navn)?.verdi;
  // Betingelsen med verdiene satt inn, slik Python regner den ut.
  const sjekk = (s: ProgramSteg) => <><code>{(s.utregninger[0].steg[1] ?? s.utregninger[0].steg[0])?.bits.map(b => b.tekst).join("") ?? repr(s.utregninger[0].svar as Verdi)}</code> {s.svar?.v ? "sann" : "usann"}</>;
  const forst = variabler.some(n => verdi(for_, n)) && !for_?.runde;
  const flere = steg.filter(s => s.linje === linje && s.runde === 1).length > 1;
  const celler = (s: ProgramSteg | undefined, gammel?: ProgramSteg) => variabler.map(n => {
    const v = verdi(s, n);
    const endret = v && repr(v) !== (verdi(gammel, n) ? repr(verdi(gammel, n) as Verdi) : "");
    return <td key={n} className={endret ? "is-ny" : "is-uendret"}>{v && <VerdiTekst verdi={v} utenType />}</td>;
  });
  return (
    <div className="itgk-sporing">
      {!utenKode && <KodeMedUtskrift kode={kode} svar={svar} filer={filer} />}
      <TabellRamme>
        <table>
          <thead><tr>
            <th scope="col">Runde</th>{erWhile && <th scope="col">Betingelsen</th>}
            {variabler.map(n => <th key={n} scope="col"><code>{n}</code></th>)}
            {utskrift && <th scope="col">Skriver ut</th>}
          </tr></thead>
          <tbody>
            {forst && <tr><td>før</td>{erWhile && <td />}{celler(for_)}{utskrift && <td />}</tr>}
            {runder.map((r, i) => (
              <tr key={i}>
                <td>{flere ? i + 1 : r.start.runde}</td>{erWhile && <td>{sjekk(r.start)}</td>}
                {celler(r.slutt, runder[i - 1]?.slutt ?? for_)}
                {utskrift && <td><code>{r.skrevet.replaceAll(INN, "").replaceAll(UT, "")}</code></td>}
              </tr>
            ))}
            {erWhile && slutt && <tr><td>slutt</td><td>{sjekk(slutt)}</td>{celler(slutt, runder[runder.length - 1]?.slutt)}{utskrift && <td />}</tr>}
          </tbody>
        </table>
      </TabellRamme>
    </div>
  );
}

/** Verdiene range() gir, som prikker på en tallinje. Startverdi, grense og steg kan sammenlignes rad for rad. */
export function Rangelinje({ fra, til, rekker }: { fra: number; til: number; rekker: string[] }) {
  const tall = Array.from({ length: til - fra + 1 }, (_, i) => fra + i);
  return (
    <figure className="itgk-tallinje">
      <table>
        <thead><tr><th scope="col" />{tall.map(n => <th key={n} scope="col">{n}</th>)}</tr></thead>
        <tbody>
          {rekker.map(r => {
            const { steg } = kjorProgram(`print(list(${r}))`);
            const verdier = (steg[0].utregninger[0].svar?.v as Verdi[]).map(v => Number(v.v));
            return (
              <tr key={r}>
                <th scope="row"><code>{r}</code></th>
                {tall.map(n => <td key={n}><i className={verdier.includes(n) ? "is-sann" : undefined} role="img" aria-label={verdier.includes(n) ? "med" : "ikke med"} /></td>)}
              </tr>
            );
          })}
        </tbody>
      </table>
      <figcaption>Fylt prikk betyr at tallet er med.</figcaption>
    </figure>
  );
}
