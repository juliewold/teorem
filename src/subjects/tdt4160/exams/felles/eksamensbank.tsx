import { FlashcardProgressBar } from "../../../../components/flashcards/FlashcardProgressBar/FlashcardProgressBar";
import { flashcardStatusFilterLabels as labels } from "../../../../services/study/flashcardProgressStats";
import { levels } from "../../../../services/exams/examBank/examBankModel";
import "../../../../components/exams/examBank/examBank.css";
import { FL_BASE } from "../../../../data/tdt4160-forelesninger/routes";
import { SETT_INFO } from "./eksamenssett";
import type { EksamensSett } from "./kort";
import { temaOversikt, type Tema } from "./tema";
import { useIdMestring, useSettMestring } from "./settmestring";
import "./eksamen.css";

const adresse = (sti: string) => FL_BASE + "/" + sti;

// Fremdriften for en gruppe deloppgaver: antall, hvor mange som kan godt, og stolpen med nivåene.
function Mestring({ counts, ready, error, total }: ReturnType<typeof useIdMestring>) {
  if (error) return <p role="alert" className="small">{error}</p>;
  return (
    <div className="eks-mestring">
      <span className="small muted">{total} deloppgaver{ready ? ` · ${counts.green} kan godt` : ""}</span>
      {ready && total > 0 && (
        <span className="exam-bank-bar" role="img" aria-label={levels.map(level => `${labels[level]}: ${counts[level]}`).join(", ")}>
          <FlashcardProgressBar counts={counts} />
        </span>
      )}
    </div>
  );
}

export function EksamenSettMestring({ sett }: { sett: EksamensSett }) {
  return <Mestring {...useSettMestring(sett)} />;
}

function Forklaring() {
  return (
    <ul className="exam-bank-legend small muted" aria-label="Mestringsnivåene">
      {levels.map(level => <li key={level}><span className={`flashcard-progress-segment-${level}`} />{labels[level]}</li>)}
    </ul>
  );
}

// Tilbake går til eksamensoversikten, som er den eneste inngangen til eksamen i faget.
function Tilbake() {
  return <a href="/#/fag/tdt4160/eksamen" className="exam-bank-back">← Eksamen</a>;
}

// Ett tema: forelesningen, med oppgavene som dekker den og fremdriften for dem.
function TemaKort({ tema }: { tema: Tema }) {
  const ids = tema.rader.flatMap(rad => rad.ids);
  const mestring = useIdMestring(ids);
  return (
    <li className="eks-hubkort">
      <strong>{tema.lenke.tekst}</strong>
      <Mestring {...mestring} />
      <ul className="eks-temaoppgaver">
        {tema.rader.map(rad => (
          <li key={`${rad.sett}-${rad.oppgave}`}>
            <a href={adresse(SETT_INFO[rad.sett].key)}>{SETT_INFO[rad.sett].tittel}, oppgave {rad.oppgave}: {rad.tittel}</a>
            <span className="eks-oversikt-poeng">{rad.ids.length} deloppgaver</span>
          </li>
        ))}
      </ul>
    </li>
  );
}

// Øv etter tema: forelesningene i rekkefølge, med oppgavene som undervises i dem.
export function EksamensBankTema() {
  return (
    <article className="eks-side">
      <Tilbake />
      <header className="eks-hode">
        <div className="eks-eyebrow">TDT4160 · Øv etter tema</div>
        <h1>Øv etter tema</h1>
        <p className="eks-ingress">Velg en forelesning. Listen viser eksamensoppgavene som dekker stoffet, og lenker til settet de hører til.</p>
      </header>
      <ul className="eks-hubliste">
        {temaOversikt().map(tema => <TemaKort key={tema.nr} tema={tema} />)}
      </ul>
      <Forklaring />
    </article>
  );
}
