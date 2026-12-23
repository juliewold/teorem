import { minneFra, regnUt, vis, type Verdi } from "./python";
import { VerdiTekst } from "./verdier";

// Figurer for arrays og rutenett: hvilke celler en indeks tar med, og regning element for element. Alt regnes ut av tolken.

type Array2D = Extract<Verdi, { type: "ndarray" }>;

const fargen = (v: Verdi) => (v.type === "str" ? "is-tekst" : "is-tall");

/** En rad med hvert valg: rutenettet med de valgte cellene rammet inn, og formen på svaret. */
export function Rutenett({ navn, uttrykk, valg, utenSvar }: { navn: string; uttrykk: string; valg?: string[]; utenSvar?: boolean }) {
  const a = regnUt(uttrykk).svar as Array2D;
  const [n, k] = a.v.form;
  const rader = Array.from({ length: n }, (_, r) => Array.from({ length: k }, (_, c) => regnUt(`${navn}[${r}, ${c}]`, new Map([[navn, a]])).svar as Verdi));
  // Den samme indeksen brukes på et rutenett der hver celle inneholder sitt eget nummer. Da sier svaret hvilke celler som er med.
  const nummer = minneFra(`${navn} = np.arange(${n * k}).reshape(${n}, ${k})`);
  const med = (v: string) => new Set((regnUt(`(${v}).tolist()`, nummer).svar ? flat(regnUt(`(${v}).tolist()`, nummer).svar as Verdi) : [Number(regnUt(v, nummer).svar?.v)]));
  return (
    <figure className="itgk-rutenett">
      {(valg ?? [undefined]).map(v => {
        const valgt = v ? med(v) : new Set<number>();
        const er = (r: number, c: number) => r >= 0 && c >= 0 && r < n && c < k && valgt.has(r * k + c);
        const kant = (r: number, c: number) => !er(r, c) ? undefined : ["is-med", !er(r - 1, c) && "o", !er(r + 1, c) && "u", !er(r, c - 1) && "v", !er(r, c + 1) && "h"].filter(Boolean).join(" ");
        const svar = v ? regnUt(v, new Map([[navn, a]])).svar as Verdi : undefined;
        return (
          <div key={v ?? navn}>
            {v && <code>{v}</code>}
            <table>
              <thead><tr><td />{rader[0].map((_, c) => <th key={c} scope="col">{c}</th>)}</tr></thead>
              <tbody>{rader.map((rad, r) => (
                <tr key={r}><th scope="row">{r}</th>{rad.map((x, c) => <td key={c} className={kant(r, c)}><code className={!v || er(r, c) ? fargen(x) : undefined}>{x.type === "str" ? x.v : vis(x)}</code></td>)}</tr>
              ))}</tbody>
            </table>
            {svar && !utenSvar && <small>{svar.type === "ndarray" ? `form ${vis(regnUt(`${navn}.shape`, new Map([[navn, svar]])).svar as Verdi)}` : `ett tall: ${vis(svar)}`}</small>}
          </div>
        );
      })}
    </figure>
  );
}

const flat = (v: Verdi): number[] => (v.type === "list" ? v.v.flatMap(flat) : [Number(v.v)]);

/** Regning element for element: arrayene under hverandre, og svaret nederst. `ledd` er navnene eller tallene det regnes med. */
export function Elementvis({ med, ledd, op }: { med: string; ledd: [string, string]; op: string }) {
  const minne = minneFra(med);
  const svar = regnUt(`${ledd[0]} ${op} ${ledd[1]}`, minne).svar as Verdi;
  const antall = Number(regnUt("len(s)", new Map([["s", svar]])).svar?.v);
  // Et enkelt tall brukes sammen med hvert element.
  const rad = (v: Verdi) => Array.from({ length: antall }, (_, i) => (v.type === "ndarray" ? regnUt(`v[${i}]`, new Map([["v", v]])).svar as Verdi : v));
  const rader = [{ tittel: ledd[0], verdi: regnUt(ledd[0], minne).svar as Verdi }, { tittel: `${op} ${ledd[1]}`, verdi: regnUt(ledd[1], minne).svar as Verdi }, { tittel: "gir", verdi: svar }];
  return (
    <figure className="itgk-tegnrekke itgk-elementvis">
      <table><tbody>{rader.map(({ tittel, verdi }, i) => (
        <tr key={i} className={i === 2 ? "is-svar" : undefined}><th scope="row">{i < 2 ? <code>{tittel}</code> : tittel}</th>
          {rad(verdi).map((v, n) => <td key={n}><code className={verdi.type === "ndarray" ? "is-tall" : undefined}>{vis(v)}</code></td>)}</tr>
      ))}</tbody></table>
    </figure>
  );
}

/** Teksten delt på skilletegnet, med plassen hver del får i listen. */
export function Splitt({ uttrykk, skille }: { uttrykk: string; skille: string }) {
  const deler = regnUt(`${uttrykk}.split(${JSON.stringify(skille)})`).svar?.v as Verdi[];
  return (
    <figure className="itgk-tegnrekke itgk-splitt">
      <table><tbody>
        <tr className="is-tegn"><th scope="row">Teksten</th>{deler.flatMap((d, i) => [...(i ? [<td key={`s${i}`} className="is-skille"><code>{skille === " " ? "␣" : skille}</code></td>] : []), <td key={i}><code className="is-tekst">{d.v as string || " "}</code></td>])}</tr>
        <tr><th scope="row">Listen</th>{deler.flatMap((d, i) => [...(i ? [<td key={`s${i}`} />] : []), <td key={i}><VerdiTekst verdi={d} utenType /></td>])}</tr>
        <tr><th scope="row">Plass</th>{deler.flatMap((_, i) => [...(i ? [<td key={`s${i}`} />] : []), <td key={i}>{i}</td>])}</tr>
      </tbody></table>
    </figure>
  );
}
