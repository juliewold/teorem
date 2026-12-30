import { useId, useState } from "react";
import { Alert } from "../ui/Alert/Alert";
import { Button } from "../ui/Button/Button";
import { CodeEditor } from "../exams/examSet/CodeEditor";
import { PythonCode } from "../exams/examSet/PythonCode";
import "../exams/examSet/examSet.css";
import { forklarFeil } from "./feilforklaring";
import { kjorPython, TIDSGRENSE_KJORING_MS, type Fase, type Kjoring } from "./pythonRunner";
import { UTSKRIFTSGRENSE_TEGN } from "./kjoremiljoProtokoll";
import type { Feil, Kodeoppgave } from "./types";
import "./KodeOppgave.css";

const HINT_OPPGAVE = "Tab gir innrykk. Trykk Esc og så Tab for å gå videre. Kjør koden for å se svaret og testene.";

/**
 * En kodeoppgave der studenten skriver, kjører og får tilbakemelding fra testene.
 * Hver kjøring skjer i en ny worker, med tidsgrense. Oppgaven er et objekt, så nye oppgaver trenger ingen ny kode.
 */
export function KodeOppgave({ oppgave, onKjort, onKodeEndret, startKode, visLosning = true }: {
  oppgave: Kodeoppgave;
  /** Kalles med resultatet av hver kjøring, for eksempel av øvingssiden. */
  onKjort?: (resultat: Kjoring) => void;
  /** Kalles når koden endres, så øvingssiden kan lagre utkastet. */
  onKodeEndret?: (kode: string) => void;
  /** Koden studenten skrev sist. Brukes i stedet for startkoden når en økt gjenopptas. */
  startKode?: string;
  /** Løsningsforslaget vises når dette er sant. Øvingssiden skjuler det til studenten har svart. */
  visLosning?: boolean;
}) {
  const [kode, setKodeState] = useState(startKode ?? oppgave.startkode);

  function setKode(ny: string) {
    setKodeState(ny);
    onKodeEndret?.(ny);
  }

  const [fase, setFase] = useState<Fase | null>(null);
  const [resultat, setResultat] = useState<Kjoring | null>(null);
  const [synligeHint, setSynligeHint] = useState(0);
  // Løsningsforslaget ligger i en fane i samme kodevindu. Det vises først når studenten velger fanen.
  const [fane, setFane] = useState<"din" | "losning">("din");
  const id = useId();
  const kjorer = fase !== null;

  async function kjor() {
    setResultat(null);
    const svar = await kjorPython(oppgave, kode, setFase);
    setResultat(svar);
    setFase(null);
    onKjort?.(svar);
  }

  function tilbakestill() {
    setKode(oppgave.startkode);
    setResultat(null);
  }

  const ferdig = resultat?.status === "ferdig" ? resultat : null;
  const antall = ferdig?.tester.length ?? 0;
  const bestatt = ferdig ? ferdig.tester.filter(t => t.ok).length : 0;
  const alleBestatt = !!ferdig && !ferdig.feil && antall > 0 && bestatt === antall;
  const forsteTestfeil = ferdig?.tester.find(t => t.feil)?.feil ?? null;

  return (
    <section className="kodeoppgave exam-set" aria-label={oppgave.tittel}>
      <div className="kodeoppgave-oppgave">
        <h4>Oppgave</h4>
        <p>{tekstMedKode(oppgave.oppgave)}</p>
      </div>

      <div className="kodeoppgave-vindu">
        <div className="kodeoppgave-faner" role="tablist" aria-label={`Kode for ${oppgave.tittel}`}>
          <button type="button" role="tab" id={`${id}-din`} aria-selected={fane === "din"} aria-controls={`${id}-din-panel`}
            className="kodeoppgave-fane" onClick={() => setFane("din")}>Din kode</button>
          {visLosning && (
            <button type="button" role="tab" id={`${id}-losning`} aria-selected={fane === "losning"} aria-controls={`${id}-losning-panel`}
              className="kodeoppgave-fane" onClick={() => setFane("losning")}>Løsningsforslag</button>
          )}
        </div>

        {/* Begge panelene er i DOM-en, så det studenten har skrevet, er der når hen bytter tilbake. */}
        <div role="tabpanel" id={`${id}-din-panel`} aria-labelledby={`${id}-din`} hidden={fane !== "din"} className="kodeoppgave-panel">
          <CodeEditor label={`Kode for ${oppgave.tittel}`} value={kode} disabled={kjorer} onChange={setKode} hint={HINT_OPPGAVE} />
        </div>

        <div role="tabpanel" id={`${id}-losning-panel`} aria-labelledby={`${id}-losning`} hidden={!visLosning || fane !== "losning"} className="kodeoppgave-panel">
          {visLosning && fane === "losning" && (
            <div className="exam-code exam-editor-scroll">
              <PythonCode code={oppgave.losning} />
            </div>
          )}
        </div>

        {ferdig && ferdig.utskrift && fane === "din" && (
          <div className="kodeoppgave-vindu-utskrift">
            <span>Utskrift</span>
            <pre>{ferdig.utskrift}</pre>
          </div>
        )}
      </div>

      <div className="kodeoppgave-knapper">
        <Button variant="primary" onClick={kjor} disabled={kjorer}>
          {fase === "kjorer" ? "Kjører …" : fase ? "Laster Python …" : "Kjør koden"}
        </Button>
        <Button variant="quiet" onClick={tilbakestill} disabled={kjorer}>Tilbakestill</Button>
        {synligeHint < oppgave.hint.length && (
          <Button variant="quiet" onClick={() => setSynligeHint(n => n + 1)} disabled={kjorer}>
            {synligeHint === 0 ? "Vis hint" : "Vis neste hint"}
          </Button>
        )}
      </div>

      {fase === "laster-forste" && (
        <p className="kodeoppgave-lasting" role="status">
          Laster Python. Første gang kan det ta noen sekunder, fordi Python hentes over nettet.
        </p>
      )}

      {synligeHint > 0 && (
        <ol className="kodeoppgave-hint">
          {oppgave.hint.slice(0, synligeHint).map((tekst, i) => <li key={i}>{tekst}</li>)}
        </ol>
      )}

      <div className="kodeoppgave-resultat" aria-live="polite">
        {resultat?.status === "stoppet" && (
          <Alert tone="danger">
            Koden brukte mer enn {TIDSGRENSE_KJORING_MS / 1000} sekunder og ble stoppet. Har den en løkke som aldri blir ferdig?
          </Alert>
        )}

        {resultat?.status === "lastefeil" && <Alert tone="danger">{resultat.melding}</Alert>}

        {resultat?.status === "ugyldig" && <Alert tone="danger">{resultat.melding}</Alert>}

        {resultat?.status === "utskriftsgrense" && (
          <Alert tone="danger">
            Koden skrev ut mer enn {UTSKRIFTSGRENSE_TEGN} tegn og ble stoppet. Sjekk om en løkke skriver ut for mye.
          </Alert>
        )}

        {ferdig?.feil && <FeilBlokk feil={ferdig.feil} />}

        {ferdig && !ferdig.feil && antall > 0 && (
          <>
            <Alert tone={alleBestatt ? "success" : "warning"}>{`${bestatt} av ${antall} tester bestått`}</Alert>
            <div className="itgk-tabell">
              <table>
                <thead>
                  <tr><th scope="col">Kall</th><th scope="col">Skal gi</th><th scope="col">Gir</th><th scope="col">Riktig?</th></tr>
                </thead>
                <tbody>
                  {ferdig.tester.map((t, i) => (
                    <tr key={t.kall}>
                      <td>{oppgave.tester[i]?.beskrivelse ?? <code>{t.kall}</code>}</td>
                      <td><code>{t.forventet ?? "–"}</code></td>
                      <td>{t.feil ? <code className="is-feil">{t.feil.type}</code> : <code>{t.fikk}</code>}</td>
                      <td><Status ok={t.ok} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {forsteTestfeil && <FeilBlokk feil={forsteTestfeil} />}
          </>
        )}
      </div>
    </section>
  );
}

/** Tekst med kode mellom bakhermer, som `minst`, vises med kodeformatering. */
function tekstMedKode(tekst: string) {
  return tekst.split(/(`[^`]+`)/).map((del, i) =>
    del.startsWith("`") ? <code key={i}>{del.slice(1, -1)}</code> : del,
  );
}

/** Diskret statusikon for en test. Ikonet er skjult for skjermlesere, som leser teksten i stedet. */
function Status({ ok }: { ok: boolean }) {
  return (
    <span className={`kodeoppgave-status ${ok ? "is-ok" : "is-feil"}`}>
      <svg aria-hidden="true" viewBox="0 0 16 16" width="16" height="16" focusable="false">
        <path
          d={ok ? "M3.5 8.5l3 3 6-7" : "M4.5 4.5l7 7M11.5 4.5l-7 7"}
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span className="kodeoppgave-skjult">{ok ? "Riktig" : "Feil"}</span>
    </span>
  );
}

function FeilBlokk({ feil }: { feil: Feil }) {
  const forklaring = forklarFeil(feil.type, feil.melding);
  return (
    <div className="kodeoppgave-feil">
      <p><strong>{feil.type}</strong>{feil.linje != null ? `, linje ${feil.linje}` : ""}</p>
      <p>{forklaring}</p>
      {feil.melding && feil.melding !== forklaring && (
        <p className="attempt-muted"><code>{feil.melding}</code></p>
      )}
    </div>
  );
}
