// Pensumoppsummeringen i TDT4160: de sju hovedtemaene i læringsutbyttet, med underemner, figurer, formler og lenker til
// forelesningene. Eksamensoppgavene og referansekortet står nederst. Designet følger pensumoppsummeringen i TDT4120.
import * as React from "react";
import { ChevronDown } from "lucide-react";
import { Boks, Figur, KunnskapsTag } from "../shared/innhold";
import { FL_BASE } from "../routes";
import { TEMA_T1_T3 } from "./emner-1";
import { TEMA_T4_T7 } from "./emner-2";
import { EKSEMPLER } from "./eksempler";
import { ReferanseInnhold } from "./referanse";
import { FORELESNING_NAVN, maalForKode } from "./maal";
import type { Emne, Hovedtema } from "./typer";
import "./pensum.css";

// Adressen til pensumoppsummeringen er FL_BASE + "/pensum", på samme måte som forelesningene.
export const PENSUM_KEY = "pensum";

const HOVEDTEMA: Hovedtema[] = [...TEMA_T1_T3, ...TEMA_T4_T7].sort((a, b) => a.nr - b.nr);
const FARGE = "var(--accent)";
const NOYTRAL = "var(--muted)";

// Antall læringsmål for et hovedtema: summen av målene i underemnene.
function antallMal(tema: Hovedtema): number {
  return tema.emner.reduce((sum, emne) => sum + maalForKode(emne.kode).length, 0);
}

function Seksjon(props: {
  id: string; nr: string; tittel: string; undertittel?: string; antall?: number; farge: string;
  aapen: boolean; onToggle: () => void; children: React.ReactNode;
}) {
  const { id, nr, tittel, undertittel, antall, farge, aapen, onToggle, children } = props;
  return (
    <section id={id} className="pens-seksjon" style={{ "--c": farge } as React.CSSProperties}>
      <h2 className="pens-seksjon-hode">
        <button type="button" className="pens-toggle" aria-expanded={aapen} aria-controls={id + "-innhold"} onClick={onToggle}>
          <span className="pens-nr">{nr}</span>
          <span className="pens-tittel">{tittel}</span>
          {antall !== undefined && <span className="pens-antall">{antall} læringsmål</span>}
          <ChevronDown className="pens-pil" size={18} aria-hidden="true" />
        </button>
      </h2>
      {aapen && (
        <div id={id + "-innhold"} className="pens-innhold">
          {undertittel && <p className="pens-ingress">{undertittel}</p>}
          {children}
        </div>
      )}
    </section>
  );
}

// Underemnet: læringsmålene med lenker, deretter figurene, begrepene, formlene, fremgangsmåten, tabellen og hva du må kunne.
function EmneKort({ emne, farge }: { emne: Emne; farge: string }) {
  const mal = maalForKode(emne.kode);
  return (
    <article id={"pens-" + emne.kode.replace(".", "-")} className="pens-kort" style={{ "--c": farge } as React.CSSProperties}>
      <h3 className="pens-kort-hode">
        <span className="pens-kode">{emne.kode}</span>
        <span className="pens-ordlyd">{emne.navn}</span>
      </h3>
      <div className="pens-kort-innhold">
        <p className="pens-mal">{emne.mal}</p>

        {mal.length > 0 && (
          <ul className="pens-mal-liste" aria-label={"Læringsmål " + emne.kode}>
            {mal.map(m => (
              <li key={m.tekst}>
                <span className="pens-mal-kode">{m.kode}</span>
                <span>{m.tekst}</span>
                {m.lenker.length > 0 && (
                  <span className="pens-mal-lenker">
                    {m.lenker.map(l => (
                      <a key={l.lec + l.tema} href={`${FL_BASE}/${l.lec}/${l.tema}`}>
                        {FORELESNING_NAVN[l.lec]} · {l.etikett} ▸
                      </a>
                    ))}
                  </span>
                )}
                {m.delvis && <span className="pens-delvis">{m.delvis}</span>}
              </li>
            ))}
          </ul>
        )}

        {emne.figurer && emne.figurer.length > 0 && (
          <div className="pens-figurer">
            {emne.figurer.map((f, i) => (
              <Figur key={i} tekst={f.tekst}>
                <f.Komp />
              </Figur>
            ))}
          </div>
        )}

        {emne.begreper && emne.begreper.length > 0 && (
          <dl className="pens-begreper">
            {emne.begreper.map(b => (
              <div key={b.ord}>
                <dt>{b.ord}</dt>
                <dd>{b.forklaring}</dd>
              </div>
            ))}
          </dl>
        )}

        {emne.formler && emne.formler.length > 0 && (
          <div className="pens-formler">
            {emne.formler.map(f => (
              <div key={f.formel} className="t4160-formel">
                <span className="pens-formel-tekst">{f.formel}</span>
                {f.forklaring && <p className="pens-formel-forklaring">{f.forklaring}</p>}
              </div>
            ))}
          </div>
        )}

        {emne.regler && emne.regler.length > 0 && (
          <div className="pens-regler">
            <div className="pens-etikett">Fremgangsmåte</div>
            <ol>
              {emne.regler.map((r, i) => <li key={i}>{r}</li>)}
            </ol>
          </div>
        )}

        {emne.tabell && (
          <div className="pens-tabell-blokk">
            <p className="t4160-merk">{emne.tabell.tekst}</p>
            <div className="t4160-tabell-wrap">
              <table className="t4160-tabell">
                <thead>
                  <tr>{emne.tabell.overskrift.map((o, i) => <th key={i}>{o}</th>)}</tr>
                </thead>
                <tbody>
                  {emne.tabell.rader.map((rad, i) => (
                    <tr key={i}>{rad.map((c, j) => <td key={j}>{c}</td>)}</tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        <div className="pens-kunnskap">
          <div className="pens-etikett">Hva du må kunne</div>
          <ul>
            {emne.kunnskap.map(k => (
              <li key={k.tekst}>
                <KunnskapsTag type={k.type} />
                <span>{k.tekst}</span>
              </li>
            ))}
          </ul>
        </div>

        {emne.eksamen && <p className="pens-merk"><b>Eksamen:</b> {emne.eksamen}</p>}
      </div>
    </article>
  );
}

function EksemplerInnhold() {
  return (
    <div className="pens-eksempler">
      <p className="pens-ingress">
        Hver oppgave er kort, med mellomregningene skrevet ut. Prøv først selv med å dekke over løsningen, og sjekk deretter svaret.
      </p>
      {EKSEMPLER.map(e => (
        <article key={e.tittel} className="pens-kort pens-eks" style={{ "--c": FARGE } as React.CSSProperties}>
          <h3 className="pens-kort-hode">
            <span className="pens-ordlyd">{e.tittel}</span>
          </h3>
          {e.kilde && <p className="pens-eks-kilde">Ligner på: {e.kilde}</p>}
          <p className="pens-eks-oppgave">{e.oppgave}</p>
          <ol>
            {e.steg.map((s, i) => <li key={i}>{s}</li>)}
          </ol>
          <div className="pens-svar">
            <strong>Svar</strong>
            <p>{e.svar}</p>
          </div>
        </article>
      ))}
      <Boks tittel="Husk" variant="tips">
        <p>Skriv ut mellomregningene. Flere eksamensoppgaver ber om en forklaring av fremgangsmåten (for eksempel 1.3, 3.2 og 5.2 i Kont. 26), så mellomregningene må være med.</p>
      </Boks>
    </div>
  );
}

export function PensumOppsummering() {
  const [aapne, setAapne] = React.useState<Set<string>>(() => new Set());
  const id = (k: string) => "pensum-" + k;
  const veksle = (k: string) => setAapne(s => {
    const n = new Set(s);
    if (n.has(id(k))) n.delete(id(k)); else n.add(id(k));
    return n;
  });
  // Hopp til et tema åpner bare det temaet, så siden ikke blir lang mellom valget og innholdet.
  const apneSeksjon = (k: string) => {
    setAapne(new Set([id(k)]));
    window.setTimeout(() => document.getElementById(id(k))?.scrollIntoView({ block: "start", behavior: "smooth" }), 0);
  };
  const alleIder = [...HOVEDTEMA.map(t => "t" + t.nr), "eksempler", "referanse"];

  return (
    <div className="pensum-side">
      <p className="page-label">TDT4160</p>
      <h1>Pensumoppsummering</h1>
      <p className="lead">TDT4160 på én side: de sju hovedtemaene i læringsutbyttet, med underemnene, figurene og formlene.</p>

      <Boks tittel="Slik bruker du siden" variant="pensum">
        <p>Start med læringsmålene og figuren. «Må kunne selv» er det du må skrive ut av hodet på eksamen. «Kan slå opp» står på referansekortet. «Grunnforståelse» trenger du for å forstå oppgavene, men den testes sjelden direkte.</p>
      </Boks>

      <nav className="pens-hurtig" aria-label="Hovedtemaer">
        {HOVEDTEMA.map(t => (
          <button key={t.nr} type="button" onClick={() => apneSeksjon("t" + t.nr)}>{t.nr}. {t.navn}</button>
        ))}
        <button type="button" onClick={() => apneSeksjon("eksempler")}>Eksamensoppgaver</button>
        <button type="button" onClick={() => apneSeksjon("referanse")}>Referansekortet</button>
      </nav>

      <div className="pens-knapper">
        <button type="button" onClick={() => setAapne(new Set(alleIder.map(id)))}>Åpne alle</button>
        <button type="button" onClick={() => setAapne(new Set())}>Lukk alle</button>
      </div>

      {HOVEDTEMA.map((tema, i) => {
        const forrige = HOVEDTEMA[i - 1];
        const neste = HOVEDTEMA[i + 1];
        return (
          <Seksjon key={tema.nr} id={id("t" + tema.nr)} nr={String(tema.nr)} tittel={tema.navn} antall={antallMal(tema)}
            undertittel={tema.ingress} farge={FARGE} aapen={aapne.has(id("t" + tema.nr))} onToggle={() => veksle("t" + tema.nr)}>
            {tema.emner.map(emne => <EmneKort key={emne.kode} emne={emne} farge={FARGE} />)}
            <nav className="pens-tema-nav" aria-label="Bla mellom hovedtemaer">
              {forrige ? (
                <button type="button" onClick={() => apneSeksjon("t" + forrige.nr)}>← {forrige.nr}. {forrige.navn}</button>
              ) : <span />}
              {neste ? (
                <button type="button" onClick={() => apneSeksjon("t" + neste.nr)}>{neste.nr}. {neste.navn} →</button>
              ) : (
                <button type="button" onClick={() => apneSeksjon("eksempler")}>Eksamensoppgaver →</button>
              )}
            </nav>
          </Seksjon>
        );
      })}

      <section aria-labelledby="pensum-oppgaver-overskrift">
        <h2 id="pensum-oppgaver-overskrift" className="pensum-stotte-hode">Eksamen og referansekort</h2>
        <Seksjon id={id("eksempler")} nr="E" tittel="Eksamensoppgaver: slik løser du dem"
          undertittel="Oppgavene følger de vanligste typene i de tidligere eksamenene, med mellomregningene skrevet ut."
          farge={NOYTRAL} aapen={aapne.has(id("eksempler"))} onToggle={() => veksle("eksempler")}>
          <EksemplerInnhold />
        </Seksjon>
        <Seksjon id={id("referanse")} nr="R" tittel="Referansekortet: hva du må kunne, og hva som gis"
          undertittel="Hva som står på RISC-V-referansekortet, og hva som må være i hodet ditt."
          farge={NOYTRAL} aapen={aapne.has(id("referanse"))} onToggle={() => veksle("referanse")}>
          <ReferanseInnhold />
        </Seksjon>
      </section>

      <button type="button" className="pensum-topp" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>↑ Til toppen</button>
    </div>
  );
}
