import { kjorProgram, repr, type ProgramSteg, type Verdi } from "./python";
import { VerdiTekst } from "./verdier";
import { TabellRamme } from "./innhold";

// Figurer for funksjoner som kaller hverandre eller seg selv. Kallene og svarene leses fra kjøringen av programmet.

type Kall = { navn: string; tekst: string; retur?: ProgramSteg; barn: Kall[]; dybde: number };

/** Alle kallene i programmet, med kallene hvert av dem gjør. */
function kallene(kode: string, filer?: Record<string, string>): Kall[] {
  const rot: Kall = { navn: "", tekst: "", barn: [], dybde: -1 };
  const apne = [rot];
  for (const s of kjorProgram(kode, [], filer).steg) {
    if (s.slag === "kall") {
      const kall: Kall = { navn: s.navn ?? "", tekst: `${s.navn}(${(s.args ?? []).map(repr).join(", ")})`, barn: [], dybde: apne.length - 1 };
      apne[apne.length - 1].barn.push(kall);
      apne.push(kall);
    } else if (s.slag === "retur") (apne.pop() as Kall).retur = s;
  }
  return rot.barn;
}

const linje = (bits: { tekst: string }[]) => bits.map(b => b.tekst).join("");

/**
 * En funksjon som kaller seg selv én gang i return-linjen. Kallene leses nedover, og svarene leses oppover.
 * Programmet skal ha ett kall utenfor funksjonen.
 */
export function Rekursjon({ kode }: { kode: string }) {
  const rader: Kall[] = [];
  for (let k: Kall | undefined = kallene(kode)[0]; k; k = k.barn[0]) rader.push(k);
  return (
    <TabellRamme klasse="itgk-tabell itgk-rekursjon">
      <table>
        <thead><tr><th scope="col">Kall <span aria-hidden="true">↓</span></th><th scope="col">Venter på</th><th scope="col">Regner så ut</th><th scope="col">Svar <span aria-hidden="true">↑</span></th></tr></thead>
        <tbody>
          {rader.map((k, i) => {
            const steg = k.retur?.utregninger[0]?.steg ?? [];
            const plass = steg.findIndex(s => s.operasjon === rader[i + 1]?.tekst);
            return (
              <tr key={i}>
                <td style={{ paddingLeft: `${i * 0.9}rem` }}><code>{k.tekst}</code></td>
                <td>{plass >= 0 ? <code>{linje(steg[plass].bits)}</code> : <span className="itgk-merk">ingen</span>}</td>
                <td>{plass >= 0 && steg[plass + 1] ? <code>{linje(steg[plass + 1].bits)}</code> : <span className="itgk-merk">{i === rader.length - 1 ? "grunntilfellet" : "sender svaret videre"}</span>}</td>
                <td><VerdiTekst verdi={k.retur?.svar as Verdi} utenType /></td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </TabellRamme>
  );
}

const TEGN = 8;
const HOYDE = 68;

/** Slår sammen like kall, slik at figuren viser hvilke funksjoner som brukes, og ikke hvor mange ganger. */
const utenLike = (barn: Kall[]): Kall[] => [...new Map(barn.map(k => [k.navn, { ...k, tekst: k.navn, barn: [] as Kall[] }])).values()]
  .map(k => ({ ...k, barn: utenLike(barn.filter(b => b.navn === k.navn).flatMap(b => b.barn)) }));

/**
 * Tre over kallene i programmet. Under hvert kall står svaret, og strekene går til kallene det gjorde selv.
 * `bare` tar med kallene til én funksjon. Med `bareNavn` vises hver funksjon én gang under den som bruker den, uten argumenter og svar.
 */
export function Kalltre({ kode, filer, bare, bareNavn, tittel }: { kode: string; filer?: Record<string, string>; bare?: string; bareNavn?: boolean; tittel: string }) {
  const plukk = (k: Kall): Kall => ({ ...k, barn: k.barn.filter(b => !bare || b.navn === bare).map(plukk) });
  const rotter = bareNavn ? utenLike(kallene(kode, filer)) : kallene(kode, filer).slice(-1).map(plukk);
  const noder: { kall: Kall; x: number; y: number; far?: { x: number; y: number } }[] = [];
  let neste = 0;
  const legg = (k: Kall, y: number): { x: number; y: number } => {
    const bredde = Math.max(k.tekst.length, bareNavn ? 0 : repr(k.retur?.svar as Verdi).length) * TEGN + 22;
    const start = neste;
    const under = k.barn.map(b => ({ b, plass: legg(b, y + HOYDE) }));
    neste = Math.max(neste, start + bredde);
    // Et kall med ett kall under seg står rett over det. Ellers står det midt over dem.
    const midt = under.length ? (under[0].plass.x + under[under.length - 1].plass.x) / 2 : start + bredde / 2;
    const plass = { x: Math.max(midt, start + bredde / 2), y };
    noder.push({ kall: k, ...plass });
    for (const { b } of under) (noder.find(n => n.kall === b) as (typeof noder)[number]).far = plass;
    return plass;
  };
  rotter.forEach(k => legg(k, 16));
  const hoyde = Math.max(...noder.map(n => n.y)) + (bareNavn ? 14 : 34);
  return (
    <figure className="itgk-kalltre">
      <svg viewBox={`0 0 ${neste} ${hoyde}`} style={{ width: neste }} role="img" aria-label={tittel}>
        {noder.map((n, i) => n.far && <line key={i} x1={n.far.x} y1={n.far.y + (bareNavn ? 11 : 30)} x2={n.x} y2={n.y - 13} />)}
        {noder.map((n, i) => (
          <g key={i}>
            <text x={n.x} y={n.y}>{n.kall.tekst}</text>
            {!bareNavn && <text x={n.x} y={n.y + 19} className="is-svar">{repr(n.kall.retur?.svar as Verdi)}</text>}
          </g>
        ))}
      </svg>
      <figcaption>{tittel}</figcaption>
    </figure>
  );
}
