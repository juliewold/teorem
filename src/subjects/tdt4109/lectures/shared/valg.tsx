import { Kode, Utskrift } from "./kode";
import { erSann, kjorProgram, minneFra, regnUt, repr, type Verdi } from "./python";
import { FeilTekst, VerdiTekst } from "./verdier";
import { TabellRamme } from "./innhold";

// Figurer for betingelser: hvilken vei koden tar, hvilke verdier som gjør en betingelse sann, og hvor tegnene i en tekst står.
// Alt regnes ut av tolken.

/** Den samme koden med ulike startlinjer. Linjene Python hopper over, er svakere. */
export function Veier({ kode, starter, filer }: { kode: string; starter: readonly string[]; filer?: Record<string, string> }) {
  return (
    <div className="itgk-veier">
      {starter.map(start => {
        const { steg, utskrift, feil } = kjorProgram(`${start}\n${kode}`, [], filer);
        const kjort = new Set(steg.map(s => s.linje));
        const program = `${start}\n${kode}`.split("\n");
        // else, try og finally har ingenting å regne ut. De er med når linjen under ble kjørt.
        const hoppet = program.map((_, i) => i + 1)
          .filter(nr => !kjort.has(nr) && !(/^\s*(else|try|finally)\b/.test(program[nr - 1]) && kjort.has(nr + 1)));
        return <Kode key={start} kode={`${start}\n${kode}`} hoppet={hoppet} utskrift={<Utskrift linjer={utskrift} feil={feil} />} />;
      })}
    </div>
  );
}

/** Hvilke heltall som gjør hver betingelse sann. En fylt prikk betyr True. */
export function Tallinje({ navn, fra, til, uttrykk }: { navn: string; fra: number; til: number; uttrykk: string[] }) {
  const tall = Array.from({ length: til - fra + 1 }, (_, i) => fra + i);
  return (
    <figure className="itgk-tallinje">
      <table>
        <thead><tr><th scope="col"><code>{navn}</code></th>{tall.map(n => <th key={n} scope="col">{n}</th>)}</tr></thead>
        <tbody>
          {uttrykk.map(u => (
            <tr key={u}>
              <th scope="row"><code>{u}</code></th>
              {tall.map(n => {
                const sann = erSann(regnUt(u, minneFra(`${navn} = ${n}`)).svar as Verdi);
                return <td key={n}><i className={sann ? "is-sann" : undefined} role="img" aria-label={sann ? "True" : "False"} /></td>;
              })}
            </tr>
          ))}
        </tbody>
      </table>
      <figcaption>Fylt prikk betyr <code>True</code>.</figcaption>
    </figure>
  );
}

/** Betingelsene i en if-kjede, prøvd for flere startverdier. Betingelser Python aldri kommer til, står som «ikke sjekket». */
export function Betingelser({ kode, starter }: { kode: string; starter: readonly string[] }) {
  const forste = starter[0].split("\n").length + 1;
  const kolonner = kode.split("\n").map((l, i) => ({ nr: i + forste, tekst: /^\s*(?:if|elif) (.*):/.exec(l)?.[1] })).filter(l => l.tekst);
  return (
    <TabellRamme>
      <table>
        <thead><tr><th scope="col">Start</th>{kolonner.map(k => <th key={k.nr} scope="col"><code>{k.tekst}</code></th>)}<th scope="col">Utskrift</th></tr></thead>
        <tbody>
          {starter.map(start => {
            const { steg, utskrift } = kjorProgram(`${start}\n${kode}`);
            return (
              <tr key={start}>
                <td>{start.split("\n").map(l => <span key={l} className="itgk-variabel"><code>{l}</code></span>)}</td>
                {kolonner.map(k => {
                  const s = steg.find(x => x.linje === k.nr && x.slag === "betingelse");
                  return <td key={k.nr}>{s ? <VerdiTekst verdi={s.svar as Verdi} utenType /> : <span className="itgk-merk">ikke sjekket</span>}</td>;
                })}
                <td>{utskrift.length ? utskrift.map((l, i) => <span key={i} className="itgk-variabel"><code>{l}</code></span>) : <span className="itgk-merk">ingenting</span>}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </TabellRamme>
  );
}

/** Prøver en funksjon med flere kall, og sammenligner svaret med det som er ventet. Skal kallet gi en feil, er det ventede navnet på feilen. */
export function Testtabell({ kode, tester, filer }: { kode: string; filer?: Record<string, string>; tester: readonly (readonly [kall: string, ventet: string])[] }) {
  const svar = tester.map(([kall]) => {
    const { steg, feil } = kjorProgram(`${kode}\n${kall}`, [], filer);
    return feil ?? steg[steg.length - 1].svar as Verdi;
  });
  return (
    <TabellRamme>
      <table>
        <thead><tr><th scope="col">Kall</th><th scope="col">Skal gi</th><th scope="col">Gir</th><th scope="col">Riktig?</th></tr></thead>
        <tbody>
          {tester.map(([kall, ventet], i) => {
            const s = svar[i];
            const feil = /Error$/.test(ventet);
            const ok = "type" in s ? !feil && repr(s) === repr(regnUt(ventet).svar as Verdi) : s.navn === ventet;
            return (
              <tr key={kall}>
                <td><code>{kall}</code></td>
                <td>{feil ? <code className="is-feil">{ventet}</code> : <VerdiTekst verdi={regnUt(ventet).svar as Verdi} utenType />}</td>
                <td>{"type" in s ? <VerdiTekst verdi={s} utenType /> : <FeilTekst feil={s} />}</td>
                <td>{ok ? <span className="itgk-ja"><span aria-hidden="true">✓ </span>Ja</span> : <span className="itgk-nei"><span aria-hidden="true">✕ </span>Nei</span>}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </TabellRamme>
  );
}

/** Tegnene i en tekst med plassnummer forfra og bakfra. */
export function Tegnrekke({ tekst }: { tekst: string }) {
  const tegn = [...tekst];
  return (
    <figure className="itgk-tegnrekke">
      <table>
        <tbody>
          <tr><th scope="row">Forfra</th>{tegn.map((_, i) => <td key={i}>{i}</td>)}</tr>
          <tr className="is-tegn"><th scope="row">Tegn</th>{tegn.map((t, i) => <td key={i}><code className="is-tekst">{t === " " ? "␣" : t}</code></td>)}</tr>
          <tr><th scope="row">Bakfra</th>{tegn.map((_, i) => <td key={i}>{i - tegn.length}</td>)}</tr>
        </tbody>
      </table>
    </figure>
  );
}
