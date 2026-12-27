import { minneFra, kjorProgram, objektnummer, regnUt, repr, type Verdi } from "./python";
import { Svar, VerdiTekst } from "./verdier";
import { TabellRamme } from "./innhold";

// Figurer for lister, tupler og tekst: plassene, hva et utdrag tar med, hva en metode gjør, og hvilke navn som deler en liste.
// Alt regnes ut av tolken.

const delene = (uttrykk: string): Verdi[] => regnUt(`list(${uttrykk})`).svar?.v as Verdi[];
const synlig = (v: Verdi) => (v.type === "str" && v.v === " " ? "␣" : v.type === "str" ? v.v : repr(v));

/** Verdiene i en samling med plassnummer forfra og bakfra. */
export function Plasser({ uttrykk }: { uttrykk: string }) {
  const verdier = delene(uttrykk);
  const tekst = regnUt(uttrykk).svar?.type === "str";
  return (
    <figure className="itgk-tegnrekke">
      <table>
        <tbody>
          <tr><th scope="row">Forfra</th>{verdier.map((_, i) => <td key={i}>{i}</td>)}</tr>
          <tr className="is-tegn"><th scope="row">{tekst ? "Tegn" : "Verdi"}</th>{verdier.map((v, i) => <td key={i}><code className={v.type === "str" ? "is-tekst" : "is-tall"}>{tekst ? synlig(v) : repr(v)}</code></td>)}</tr>
          <tr><th scope="row">Bakfra</th>{verdier.map((_, i) => <td key={i}>{i - verdier.length}</td>)}</tr>
        </tbody>
      </table>
    </figure>
  );
}

/** Hvilke plasser hvert utdrag tar med, og svaret. `navn` er variabelen utdraget tas fra. */
export function Utdrag({ navn, uttrykk, utdrag }: { navn: string; uttrykk: string; utdrag: string[] }) {
  const verdier = delene(uttrykk);
  const tekst = regnUt(uttrykk).svar?.type === "str";
  const plasser = `[${verdier.map((_, i) => i).join(", ")}]`;
  return (
    <figure className="itgk-tegnrekke itgk-utdrag">
      <table>
        <thead><tr><th scope="col">Plass</th>{verdier.map((_, i) => <td key={i}>{i}</td>)}<td>Gir</td></tr></thead>
        <tbody>
          {utdrag.map(u => {
            const med = (regnUt(`${plasser}[${u}]`).svar?.v as Verdi[]).map(v => Number(v.v));
            return (
              <tr key={u} className="is-tegn">
                <th scope="row"><code>{navn}[{u}]</code></th>
                {verdier.map((v, i) => <td key={i} className={med.includes(i) ? "is-med" : undefined}><code className={med.includes(i) ? (v.type === "str" ? "is-tekst" : "is-tall") : undefined}>{tekst ? synlig(v) : repr(v)}</code></td>)}
                <td><Svar uttrykk={`${navn}[${u}]`} med={`${navn} = ${uttrykk}`} utenType /></td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </figure>
  );
}

/** Hva hvert kall gjør med listen, og hva kallet selv gir. Alle radene starter med den samme listen. */
export function Metoder({ navn, start, kall }: { navn: string; start: string; kall: readonly (readonly [kall: string, forklaring: string])[] }) {
  return (
    <TabellRamme>
      <table>
        <thead><tr><th scope="col">Kall</th><th scope="col"><code>{navn}</code> etterpå</th><th scope="col">Kallet gir</th><th scope="col">Hva det gjør</th></tr></thead>
        <tbody>
          {kall.map(([k, forklaring]) => {
            const minne = minneFra(`${navn} = ${start}`);
            const { svar } = regnUt(k, minne);
            const etter = minne.get(navn) as Verdi;
            return (
              <tr key={k}>
                <td><code>{k}</code></td>
                <td className={repr(etter) === repr(regnUt(start).svar as Verdi) ? "is-uendret" : "is-ny"}><VerdiTekst verdi={etter} utenType /></td>
                <td><VerdiTekst verdi={svar as Verdi} utenType /></td>
                <td>{forklaring}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </TabellRamme>
  );
}

/**
 * Hvilke navn som viser til samme liste etter hver av linjene. To navn med én felles strek deler listen, så en endring
 * gjennom det ene synes gjennom det andre.
 */
export function Navnefigur({ kode, linjer }: { kode: string; linjer: number[] }) {
  const { steg } = kjorProgram(kode);
  const program = kode.split("\n");
  return (
    <figure className="itgk-navnefigur">
      {linjer.map(linje => {
        const s = steg.filter(x => x.linje === linje).at(-1);
        const grupper = new Map<number | string, { navn: string[]; verdi: Verdi }>();
        for (const { navn, verdi } of s?.minne ?? []) {
          const nokkel = ["list", "dict", "set", "ndarray"].includes(verdi.type) ? objektnummer(verdi) : navn;
          grupper.set(nokkel, { navn: [...(grupper.get(nokkel)?.navn ?? []), navn], verdi });
        }
        return (
          <div key={linje}>
            <span className="itgk-merk">Etter linje {linje}: <code>{program[linje - 1].trim()}</code></span>
            {[...grupper.values()].map(g => (
              <span key={g.navn.join()} className={`itgk-navnegruppe${g.navn.length > 1 ? " is-delt" : ""}`}>
                <span>{g.navn.map(n => <code key={n}>{n}</code>)}</span>
                <span className="itgk-pil" role="img" aria-label={g.navn.length > 1 ? "viser begge til" : "viser til"} />
                <VerdiTekst verdi={g.verdi} utenType />
              </span>
            ))}
          </div>
        );
      })}
    </figure>
  );
}
