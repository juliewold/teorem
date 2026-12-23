import { useId } from "react";
import { regnUt, vis, type Verdi } from "./python";
import { VerdiTekst } from "./verdier";

// Figurer for ordbøker og mengder: hvilken verdi hver nøkkel viser til, også nedover i nøstede data, og mengdeoperasjonene.

/** Nøklene med pil til verdiene. En ordbok eller en liste av ordbøker inni vises som et nytt nivå. */
function Niva({ verdi, sti }: { verdi: Verdi; sti: string[] }) {
  const par: [string, Verdi][] = verdi.type === "dict" ? verdi.v.map(([n, v]) => [vis(n), v]) : (verdi.v as Verdi[]).map((v, i) => [String(i), v]);
  const nostet = (v: Verdi) => v.type === "dict" || (v.type === "list" && v.v.some(x => x.type === "dict"));
  return (
    <div className="itgk-niva">
      {par.map(([n, v]) => (
        <div key={n} className={sti[0] === n ? "is-valgt" : undefined}>
          <code className={n.startsWith("'") ? "is-tekst" : "is-tall"}>{n}</code>
          <span className="itgk-pil" role="img" aria-label="gir" />
          {nostet(v) ? <Niva verdi={v} sti={sti[0] === n ? sti.slice(1) : []} /> : <VerdiTekst verdi={v} utenType />}
        </div>
      ))}
    </div>
  );
}

/** `sti` er nøklene i et oppslag, for eksempel ["'Oslo'", "'temp'"]. Veien markeres i figuren. */
export function Ordbokfigur({ uttrykk, sti = [], nokler = "Nøkkel", verdier = "Verdi" }: { uttrykk: string; sti?: string[]; nokler?: string; verdier?: string }) {
  return (
    <figure className="itgk-ordbok">
      <div className="itgk-ordbok-hode"><span>{nokler}</span><span>{verdier}</span></div>
      <Niva verdi={regnUt(uttrykk).svar as Verdi} sti={sti} />
    </figure>
  );
}

const OPERASJONER = [["|", "union", "i minst én"], ["&", "snitt", "i begge"], ["-", "differanse", "bare i a"], ["^", "symmetrisk differanse", "i nøyaktig én"]] as const;

/** De fire mengdeoperasjonene som overlappende sirkler. Den fylte delen er svaret. */
export function Mengdefigur({ a, b }: { a: string; b: string }) {
  const id = useId();
  const del = (u: string) => (regnUt(u).svar?.v as Verdi[]).map(vis);
  const [bareA, felles, bareB] = [del(`${a} - ${b}`), del(`${a} & ${b}`), del(`${b} - ${a}`)];
  const tall = (verdier: string[], x: number) => verdier.map((v, i) => <text key={v} x={x} y={50 + (i - (verdier.length - 1) / 2) * 18}>{v}</text>);
  return (
    <figure className="itgk-mengder">
      {OPERASJONER.map(([op, navn, forklaring]) => (
        <div key={op}>
          <code>a {op} b</code>
          <svg viewBox="0 0 160 100" role="img" aria-label={`${navn}: det som er ${forklaring}`}>
            <defs>
              <clipPath id={`${id}a`}><circle cx="58" cy="50" r="42" /></clipPath>
              <mask id={`${id}ikkeb`}><rect width="160" height="100" fill="white" /><circle cx="102" cy="50" r="42" fill="black" /></mask>
              <mask id={`${id}ikkea`}><rect width="160" height="100" fill="white" /><circle cx="58" cy="50" r="42" fill="black" /></mask>
            </defs>
            {op !== "&" && <circle className="is-fylt" cx="58" cy="50" r="42" mask={`url(#${id}ikkeb)`} />}
            {(op === "|" || op === "^") && <circle className="is-fylt" cx="102" cy="50" r="42" mask={`url(#${id}ikkea)`} />}
            {(op === "|" || op === "&") && <circle className="is-fylt" cx="102" cy="50" r="42" clipPath={`url(#${id}a)`} />}
            <circle className="is-ring" cx="58" cy="50" r="42" /><circle className="is-ring" cx="102" cy="50" r="42" />
            {tall(bareA, 36)}{tall(felles, 80)}{tall(bareB, 124)}
          </svg>
          <span>{navn}: {forklaring}</span>
          <VerdiTekst verdi={regnUt(`${a} ${op} ${b}`).svar as Verdi} utenType />
        </div>
      ))}
    </figure>
  );
}

/** Data i programmet og tekst i JSON-format, med funksjonene som går mellom dem. */
export function Jsonvei() {
  const rad = (tekst: string, ut: string, inn: string, hvor: string) => (
    <div key={ut}>
      <span><b>Data i Python</b><small>ordbok eller liste</small></span>
      <span className="itgk-jsonpiler">
        <span className="itgk-pil has-navn"><code>{ut}</code></span>
        <span className="itgk-pil has-navn is-tilbake"><code>{inn}</code></span>
      </span>
      <span><b>{tekst}</b><small>{hvor}</small></span>
    </div>
  );
  return <figure className="itgk-jsonvei">{rad("Tekst", "json.dumps(data)", "json.loads(tekst)", "en vanlig str i programmet")}{rad("Fil", "json.dump(data, fil)", "json.load(fil)", "tekst lagret på disken")}</figure>;
}
