import { useEffect, type ReactNode } from "react";
import SyntaxHighlighter from "react-syntax-highlighter/dist/esm/prism-light";
import python from "react-syntax-highlighter/dist/esm/languages/prism/python";
import { INN, kjorProgram, UT } from "./python";
import { useSvarKontekst } from "./svar";

// Kodevinduet i ITGK: mørk bakgrunn, linjenummer og utskriften i samme vindu. Biblioteket og fargetemaet (One Dark) er det
// samme som på programmeringssidene. Her lastes bare Python, og fargene ligger som variabler i tdt4109.css.
// Utskriften kommer fra tolken og skrives aldri for hånd.
SyntaxHighlighter.registerLanguage("python", python);

type KodeNode = { value?: string | number; properties?: { className?: unknown[] }; children?: KodeNode[] };

const innhold = (node: KodeNode): string => node.value !== undefined ? String(node.value) : (node.children ?? []).map(innhold).join("");

function tegn(node: KodeNode, key: number): ReactNode {
  if (node.value !== undefined) return node.value;
  // Prism regner print som et nøkkelord. Den er en vanlig funksjon og skal ha samme farge som int() og str().
  const klasser = innhold(node) === "print" ? ["token", "builtin"] : node.properties?.className ?? [];
  return <span key={key} className={klasser.join(" ") || undefined}>{node.children?.map(tegn)}</span>;
}

function Linjer({ rows, aktiv, ferdig, feilLinje, hoppet, endret }: { rows: KodeNode[]; aktiv?: number; ferdig?: number; feilLinje?: number; hoppet?: number[]; endret?: number[] }) {
  return rows.map((rad, i) => {
    const nr = i + 1;
    const klasse = ["itgk-linje", nr === aktiv && "is-aktiv", nr === feilLinje && "is-feil", endret?.includes(nr) && "is-endret", ((ferdig !== undefined && nr > ferdig && nr !== aktiv) || hoppet?.includes(nr)) && "is-venter"];
    return (
      <span key={nr} className={klasse.filter(Boolean).join(" ")} aria-current={nr === aktiv ? "step" : undefined}>
        <span className="itgk-linjenr" aria-hidden="true">{nr}</span>
        <span>{tegn(rad, nr)}</span>
      </span>
    );
  });
}

export function Kode({ kode, aktiv, ferdig, feilLinje, hoppet, utskrift, side, endret }: {
  kode: string;
  /** Linjen som kjøres nå, talt fra 1. */
  aktiv?: number;
  /** Linjer til og med denne er kjørt. */
  ferdig?: number;
  feilLinje?: number;
  /** Linjer Python hopper over. De vises svakere. */
  hoppet?: number[];
  utskrift?: ReactNode;
  /** Utskriften står ved siden av koden på brede skjermer, i samme mørke vindu. På mobil står den under. */
  side?: boolean;
  /** Linjer som er endret i en retting, talt fra 1. */
  endret?: number[];
}) {
  const svar = useSvarKontekst();
  const registrer = svar?.registrer;
  useEffect(() => {
    if (registrer && svar && !svar.svarDel) registrer(kode);
    // Bare kodeteksten betyr noe for registreringen.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [kode, registrer]);

  // Svardelen viser en kode som står i oppgaven en gang til. Den hoppes over, og utskriften kommer i oppgavens kodeblokk.
  if (svar?.svarDel && svar.kjente.includes(kode)) return null;
  const visUtskrift = svar && !svar.svarDel && svar.vis && svar.kjente.includes(kode) && utskrift === undefined;
  const kjort = visUtskrift ? kjorProgram(kode) : null;
  const utskriftNode = visUtskrift
    ? (kjort && (kjort.utskrift.length > 0 || kjort.feil) ? <Utskrift linjer={kjort.utskrift} feil={kjort.feil} /> : undefined)
    : utskrift;

  return (
    <div className={side ? "itgk-kode is-side" : "itgk-kode"}>
      <SyntaxHighlighter language="python" useInlineStyles={false} wrapLines
        renderer={({ rows }) => <Linjer rows={rows as KodeNode[]} aktiv={aktiv} ferdig={ferdig} feilLinje={feilLinje} hoppet={hoppet} endret={endret} />}>
        {kode}
      </SyntaxHighlighter>
      {utskriftNode}
    </div>
  );
}

/** Det brukeren skrev til input(), får en egen farge i utskriften. */
function medInndata(linje: string): ReactNode {
  const [foran, rest] = linje.split(INN);
  if (rest === undefined) return linje || " ";
  const [skrevet, bak] = rest.split(UT);
  return <>{foran}<span className="itgk-inndata">{skrevet}</span>{bak}</>;
}

export function Utskrift({ linjer, feil, reserver = 0 }: { linjer: string[]; feil?: { navn: string; melding: string; linje?: number }; reserver?: number }) {
  return (
    <div className="itgk-utskrift">
      <span className="itgk-utskrift-tittel">Utskrift</span>
      <div className="itgk-utskrift-linjer" style={reserver ? { minHeight: `${reserver * 1.6}em` } : undefined}>
        {linjer.map((linje, i) => <span key={i}>{medInndata(linje)}</span>)}
        {feil && <span className="itgk-utskrift-feil">{feil.linje ? `Linje ${feil.linje}: ` : ""}{feil.navn}: {feil.melding}</span>}
      </div>
    </div>
  );
}

/** Kode med utskriften rett under. Et program som ikke skriver ut noe, vises uten utskriftsfelt. */
export function KodeMedUtskrift({ kode, svar, filer, kjent, side, endret }: {
  kode: string;
  svar?: string[];
  filer?: Record<string, string>;
  /** Biter av koden som allerede står på siden. De kjøres, men vises ikke en gang til. */
  kjent?: string[];
  /** Se Kode. */
  side?: boolean;
  endret?: number[];
}) {
  const kontekst = useSvarKontekst();
  // Samme kode som i oppgaven, uten egne svar eller filer: utskriften vises i oppgavens kodeblokk i stedet.
  if (kontekst?.svarDel && !svar && !filer && kontekst.kjente.includes(kode)) return null;
  const { utskrift, feil } = kjorProgram(kode, svar, filer);
  const vist = (kjent ?? []).reduce((k, bit) => k.replace(bit, ""), kode).trim().replace(/\n{3,}/g, "\n\n");
  // Feil i en kjent bit har ikke noe linjenummer her. Da markeres den siste linjen, som er kallet som ga feilen.
  const vistFeil = feil && kjent ? { ...feil, linje: undefined } : feil;
  return <Kode kode={vist} side={side} endret={endret} feilLinje={feil && kjent ? vist.split("\n").length : feil?.linje} utskrift={(utskrift.length > 0 || feil) && <Utskrift linjer={utskrift} feil={vistFeil} />} />;
}
