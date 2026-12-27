import { useState, type ReactNode } from "react";
import { LectureFold } from "../../../../components/lecture/LectureContent/LectureContent";
import { Kode, KodeMedUtskrift, Utskrift } from "./kode";
import { kjorProgram, repr, type MinneRad as Rad, type ProgramSteg, type Steg, type Verdi } from "./python";
import { TabellRamme } from "./innhold";
import { MinneRad, VerdiTekst } from "./verdier";

// Viser hva som skjer når et program kjører. `Sporing` er en ferdig figur som kan leses, og er standardvalget.
// `Kodesporing` lar leseren gå linje for linje, og brukes bare når leseren skal kontrollere sitt eget svar.

const tekstAv = (steg: Steg) => steg.bits.map(bit => bit.tekst).join("");

/** Hvor mye av utregningen som vises: alt, uttrykket med verdiene satt inn og svaret, eller ingenting. */
type Form = "full" | "kort" | "ingen";

/**
 * Utregningen på linjen, for eksempel «pris * antall → 50 * 3 → 150». Tom når linjen bare har ferdige verdier.
 * `kort` viser bare uttrykket, uttrykket med verdiene satt inn, og svaret. `ingen` viser ikke utregningen i det hele.
 */
function regnet(steg: ProgramSteg, form: Form = "full"): string {
  if (form === "ingen") return "";
  return steg.utregninger.filter(u => u.steg.length > 0)
    .map(u => {
      const [forste, andre] = u.steg;
      const deler = form === "kort"
        ? [tekstAv(forste), andre && forste.grunn.startsWith("Bytt ut navnene") ? tekstAv(andre) : ""]
        : u.steg.map(tekstAv);
      return [...deler, u.svar ? repr(u.svar) : ""].filter(Boolean).join(" → ");
    })
    .join(", ");
}

function forklar(steg: ProgramSteg, form: Form = "full"): ReactNode {
  const regning = regnet(steg, form);
  const utregning = regning && <><code>{regning}</code><br /></>;
  if (steg.feil) return <>{steg.feil.navn}: {steg.feil.forklaring}</>;
  switch (steg.slag) {
    case "print": return <>{utregning}{steg.skrevet ? <>Skriver ut <code>{steg.skrevet}</code></> : "Skriver ut en tom linje"}</>;
    case "uttrykk": {
      // En metode eller en funksjon kan ha endret en liste.
      const endret = steg.minne.filter(rad => rad.endret);
      if (endret.length) return <>{utregning}{endret.map((rad, i) => <span key={rad.navn}>{i > 0 && ", "}<code>{rad.navn}</code> er nå <code>{repr(rad.verdi)}</code></span>)}</>;
      return steg.svar?.type === "NoneType" ? <>{utregning}Ferdig med kallet</> : <>{utregning}Verdien blir ikke lagret eller vist.</>;
    }
    case "import": return <>Gjør modulen <code>{steg.navn}</code> tilgjengelig</>;
    case "def": return <>Husker funksjonen <code>{steg.navn}</code>. Koden i den kjøres ikke ennå.</>;
    case "kall": return <>Kaller <code>{steg.navn}({(steg.args ?? []).map(repr).join(", ")})</code></>;
    case "retur": return steg.utregninger.length ? <>{utregning}Returnerer <code>{repr(steg.svar as Verdi)}</code></> : <>Funksjonen er slutt uten <code>return</code>. Svaret blir <code>None</code></>;
    case "betingelse": return <>{utregning}{steg.svar?.v ? "Sann" : "Usann"}: {steg.videre ? `går til linje ${steg.videre}` : "ingenting mer å kjøre"}</>;
    case "for": return steg.runde ? <>{utregning}Runde {steg.runde}: <code>{steg.navn} = {repr(steg.svar as Verdi)}</code></>
      : <>{utregning}Ingen flere verdier: {steg.videre ? `går til linje ${steg.videre}` : "løkken er ferdig"}</>;
    case "unntak": return steg.svar?.v ? <>{steg.navn ? <><code>{steg.navn}</code> passer</> : "Fanger alle feil"}. Fortsetter i denne blokken</> : <><code>{steg.navn}</code> passer ikke</>;
    case "hopp": return steg.navn === "break" ? "Avslutter løkken" : "Hopper til neste runde";
    case "del": return <>Fjerner <code>{steg.navn}</code></>;
    default: return <>{utregning}{steg.tildelt?.map(({ mal, verdi }, i) => <span key={mal}>{i > 0 && ", "}<code>{mal}</code> får verdien <code>{repr(verdi)}</code></span>)}</>;
  }
}

function MinneCelle({ rad }: { rad?: Rad }) {
  return <td className={rad?.endret ? "is-ny" : "is-uendret"}>{rad && <VerdiTekst verdi={rad.verdi} utenType />}</td>;
}

/** En sporing med flere steg enn dette får de viktigste stegene synlige, og hele tabellen bak en folding. */
const LANG_SPORING = 12;

/**
 * Koden med utskrift, og en sporingstabell under. Verdier som er nye på linjen, er uthevet.
 * Når programmet kaller egne funksjoner, viser tabellen hvor Python er, og bare variablene som finnes der.
 * Lange sporinger (mer enn `LANG_SPORING` steg) vises som `SporingSvar`: de viktigste stegene først, og tabellen bak en folding.
 */
export function Sporing({ kode, svar, filer, utenKode, fullt }: { kode: string; svar?: string[]; filer?: Record<string, string>; utenKode?: boolean; fullt?: boolean }) {
  const { steg } = kjorProgram(kode, svar, filer);
  if (!fullt && steg.length > LANG_SPORING) {
    return <div className="itgk-sporing">{!utenKode && <KodeMedUtskrift kode={kode} svar={svar} filer={filer} />}<SporingSvar kode={kode} svar={svar} filer={filer} strengt /></div>;
  }
  const navn = [...new Set(steg.flatMap(s => s.minne.map(rad => rad.navn)))];
  const kall = steg.some(s => s.ramme);
  return (
    <div className="itgk-sporing">
      <div className={utenKode ? "itgk-sporing-rad" : "itgk-sporing-rad har-kode"}>
      {!utenKode && <KodeMedUtskrift kode={kode} svar={svar} filer={filer} />}
      <TabellRamme>
        <table>
          <thead><tr>
            <th scope="col">Linje</th>{kall && <th scope="col">Hvor</th>}<th scope="col">Hva som skjer</th>
            {kall ? <th scope="col">Variabler der</th> : navn.map(n => <th key={n} scope="col"><code>{n}</code></th>)}
          </tr></thead>
          <tbody>
            {steg.map((s, i) => (
              <tr key={i} className={s.ramme ? "is-inni" : undefined}>
                <td>{s.linje}</td>
                {kall && <td className="itgk-hvor">{s.ramme ? <code>{s.ramme}</code> : "hoved\u00ADprogram"}</td>}
                <td>{forklar(s, "kort")}</td>
                {kall
                  ? <td>{s.minne.map(rad => <span key={rad.navn} className="itgk-variabel"><code>{rad.navn} = {repr(rad.verdi)}</code></span>)}</td>
                  : navn.map(n => <MinneCelle key={n} rad={s.minne.find(r => r.navn === n)} />)}
              </tr>
            ))}
          </tbody>
        </table>
      </TabellRamme>
      </div>
    </div>
  );
}

/**
 * De viktigste stegene først, og hele sporingen bak «Vis sporing linje for linje». Brukes til svar på «Prøv selv»
 * og til lange sporinger. Koden vises ikke her: den står over, i oppgaven eller i `Sporing`.
 */
export function SporingSvar({ kode, svar, filer, strengt }: { kode: string; svar?: string[]; filer?: Record<string, string>; strengt?: boolean }) {
  const { steg } = kjorProgram(kode, svar, filer);
  // I lange sporinger er nesten alle steg en endring, så bare utskrift, kall, retur og feil vises.
  const viktige = strengt
    ? steg.filter(s => s.feil || s.slag === "print" || s.slag === "retur" || s.slag === "kall")
    : steg.filter(s => s.feil || s.slag !== "uttrykk" || s.minne.some(rad => rad.endret));
  return (
    <div className="itgk-sporing-svar">
      <ol className="itgk-hovedsteg">
        {viktige.map((s, i) => <li key={i}><span className="itgk-hovedsteg-linje">Linje {s.linje}</span><span>{forklar(s, "ingen")}</span></li>)}
      </ol>
      <LectureFold title="Vis sporing linje for linje">
        <Sporing kode={kode} svar={svar} filer={filer} utenKode fullt />
      </LectureFold>
    </div>
  );
}

/** Forrige, Neste og Nullstill styrer koden, minnet og utskriften samlet. */
export function Kodesporing({ kode, svar, filer }: { kode: string; svar?: string[]; filer?: Record<string, string> }) {
  const [nr, setNr] = useState(0);
  const { steg, utskrift } = kjorProgram(kode, svar, filer);
  const na: ProgramSteg | undefined = steg[nr - 1];
  const variabler = Math.max(1, ...steg.map(s => s.minne.length));
  return (
    <section className="itgk-kjor" aria-label="Kjør koden linje for linje">
      <Kode kode={kode} side aktiv={na?.linje} ferdig={na?.linje ?? 0} feilLinje={na?.feil ? na.linje : undefined}
        utskrift={<Utskrift linjer={na?.utskrift ?? []} feil={na?.feil} reserver={utskrift.length + (steg.some(s => s.feil) ? 1 : 0)} />} />
      <div className="itgk-knapper">
        <button type="button" disabled={nr === 0} onClick={() => setNr(nr - 1)}>Forrige</button>
        <button type="button" className="primary" disabled={nr === steg.length} onClick={() => setNr(nr + 1)}>Neste</button>
        <button type="button" disabled={nr === 0} onClick={() => setNr(0)}>Nullstill</button>
        <span aria-live="polite">Steg {nr}/{steg.length}</span>
      </div>
      <div className="itgk-kjor-steg">
        <p aria-live="polite">{na?.ramme && <>I <code>{na.ramme}</code>: </>}{na ? forklar(na) : "Programmet har ikke startet."}</p>
        <div className="itgk-minnefigur" style={{ minHeight: `${variabler * 2.2}rem` }}>
          {na?.minne.map(rad => <MinneRad key={rad.navn} navn={rad.navn}><VerdiTekst verdi={rad.verdi} /></MinneRad>)}
        </div>
      </div>
    </section>
  );
}

/**
 * Programmet kjøres én linje om gangen. Den aktive linjen er markert, og utskriften vokser med steget. Brukes når programmet
 * skal gjennomgås, uten variabler. Har programmet variabler, er `Sporing` eller `Kodesporing` riktigere.
 */
export function Stegvis({ kode, filer }: { kode: string; filer?: Record<string, string> }) {
  const [nr, setNr] = useState(0);
  const { steg, utskrift } = kjorProgram(kode, [], filer);
  const na: ProgramSteg | undefined = steg[nr - 1];
  const ferdig = nr >= steg.length;
  return (
    <section className="itgk-kjor" aria-label="Gå gjennom programmet linje for linje">
      <Kode kode={kode} side aktiv={na?.linje} ferdig={na?.linje ?? 0} feilLinje={na?.feil ? na.linje : undefined}
        utskrift={<Utskrift linjer={na?.utskrift ?? []} feil={na?.feil} reserver={utskrift.length + (steg.some(s => s.feil) ? 1 : 0)} />} />
      <div className="itgk-stegkontroll">
        <button type="button" disabled={nr === 0} onClick={() => setNr(nr - 1)}>Forrige</button>
        <button type="button" className="primary" disabled={ferdig} onClick={() => setNr(nr + 1)}>Neste</button>
        <button type="button" disabled={nr === 0} onClick={() => setNr(0)}>Start på nytt</button>
        <span className="itgk-stegteller" aria-live="polite">{nr === 0 ? "Ikke startet" : ferdig ? "Ferdig" : `Linje ${nr} av ${steg.length}`}</span>
      </div>
      <p className="itgk-stegforklaring" aria-live="polite">
        {na ? <>Linje {na.linje}: {forklar(na)}</> : "Trykk på «Neste» for å kjøre første linje."}
      </p>
    </section>
  );
}
