import { kjorProgram, repr, type ProgramSteg, type Verdi } from "./python";

// Figurer for søking og sortering: listen slik den er i hver runde. Alt leses fra kjøringen av programmet.

const verdi = (s: ProgramSteg, navn: string) => s.minne.find(r => r.navn === navn)?.verdi;
const tall = (s: ProgramSteg, navn: string) => Number(verdi(s, navn)?.v);

/** Søk som halverer området i hver runde. Verdiene som er utelukket, er svake, og den midterste er understreket. */
export function Halvering({ kode, liste, maal, lav, hoy, midt }: { kode: string; liste: string; maal: string; lav: string; hoy: string; midt: string }) {
  const runder = kjorProgram(kode).steg.filter(s => s.slag === "tilordning" && s.tildelt?.some(t => t.mal === midt));
  const verdier = verdi(runder[0], liste)?.v as Verdi[];
  const leter = tall(runder[0], maal);
  return (
    <figure className="itgk-tegnrekke itgk-utdrag">
      <table>
        <thead><tr><th scope="col">Plass</th>{verdier.map((_, i) => <td key={i}>{i}</td>)}<td>Den midterste</td></tr></thead>
        <tbody>
          {runder.map((s, r) => {
            const m = Number(verdier[tall(s, midt)].v);
            return (
              <tr key={r} className="is-tegn">
                <th scope="row">Runde {r + 1}</th>
                {verdier.map((v, i) => (
                  <td key={i} className={i === tall(s, midt) ? "is-med" : undefined}>
                    <code className={i >= tall(s, lav) && i <= tall(s, hoy) ? "is-tall" : undefined}>{repr(v)}</code>
                  </td>
                ))}
                <td>{m === leter ? "er tallet" : m < leter ? "for liten, gå til høyre" : "for stor, gå til venstre"}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </figure>
  );
}

/** Listen hver gang linjen er kjørt. Verdiene som ble flyttet, er understreket. */
export function Listerader({ kode, navn, linje, forste }: { kode: string; navn: string; linje: number; /** Navnet på raden før linjen er kjørt. */ forste: string }) {
  const { steg } = kjorProgram(kode);
  const start = steg.find(s => verdi(s, navn)) as ProgramSteg;
  const rader = [start, ...steg.filter(s => s.linje === linje && s.slag !== "kall")].map(s => (verdi(s, navn)?.v as Verdi[]).map(repr));
  return (
    <figure className="itgk-tegnrekke itgk-utdrag">
      <table>
        <tbody>
          {rader.map((rad, r) => (
            <tr key={r} className="is-tegn">
              <th scope="row">{r === 0 ? forste : `Bytte ${r}`}</th>
              {rad.map((v, i) => {
                const ny = r > 0 && v !== rader[r - 1][i];
                return <td key={i} className={ny ? "is-med" : undefined}><code className={ny || r === 0 ? "is-tall" : undefined}>{v}</code></td>;
              })}
              <td />
            </tr>
          ))}
        </tbody>
      </table>
    </figure>
  );
}
