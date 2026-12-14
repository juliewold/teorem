import { FlashcardProgressBar } from "../../../../components/flashcards/FlashcardProgressBar/FlashcardProgressBar";
import { flashcardStatusFilterLabels as labels } from "../../../../services/study/flashcardProgressStats";
import { levels } from "../../../tdt4120-forelesninger/eksamen/examBankData";
import "../../../tdt4120-forelesninger/eksamen/examBank.css";
import { FL_BASE } from "../../routes";
import { BANK_IDS } from "./bankliste";
import { EKSAMEN_SETT_LISTE, SETT_INFO } from "./eksamenssett";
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

function Tilbake({ til, tekst }: { til: string; tekst: string }) {
  return <a href={adresse(til)} className="exam-bank-back">← {tekst}</a>;
}

// Forsiden for eksamensbanken: to veier inn, som i TDT4120.
export function EksamensBankHub() {
  const antall = EKSAMEN_SETT_LISTE.reduce((sum, sett) => sum + BANK_IDS[sett].length, 0);
  return (
    <article className="eks-side">
      <header className="eks-hode">
        <div className="eks-eyebrow">TDT4160</div>
        <h1>Eksamensbanken</h1>
        <p className="eks-ingress">Øv på tidligere eksamensoppgaver i TDT4160. Vurder hver deloppgave etter hvor godt du kan den, og følg fremdriften din.</p>
      </header>
      <ul className="eks-hubliste">
        <li className="eks-hubkort">
          <a href={adresse("eksamen/tema")}>
            <strong>Øv etter tema</strong>
            <span className="eks-eyebrow">Velg en forelesning, og øv på de eksamensoppgavene som dekker den.</span>
            <span className="eks-eyebrow">{antall} deloppgaver fra {EKSAMEN_SETT_LISTE.length} eksamenssett</span>
          </a>
        </li>
        <li className="eks-hubkort">
          <a href={adresse("eksamen/eksamen")}>
            <strong>Øv etter eksamen</strong>
            <span className="eks-eyebrow">Velg et eksamenssett, og gjennomfør oppgavene i original rekkefølge.</span>
            <span className="eks-eyebrow">{EKSAMEN_SETT_LISTE.length} eksamenssett</span>
          </a>
        </li>
      </ul>
      <Forklaring />
    </article>
  );
}

// Øv etter eksamen: ett kort per eksamenssett, med fremdrift.
export function EksamensBankEksamen() {
  return (
    <article className="eks-side">
      <Tilbake til="eksamen" tekst="Eksamensbanken" />
      <header className="eks-hode">
        <div className="eks-eyebrow">TDT4160 · Øv etter eksamen</div>
        <h1>Øv etter eksamen</h1>
        <p className="eks-ingress">Velg et eksamenssett. Oppgavene ligger i original rekkefølge, og hver deloppgave har sin egen vurdering.</p>
      </header>
      <ul className="eks-hubliste">
        {EKSAMEN_SETT_LISTE.map(sett => {
          const info = SETT_INFO[sett];
          return (
            <li key={sett} className="eks-hubkort">
              <a href={adresse(info.key)}>
                <strong>{info.tittel}</strong>
                <span className="eks-eyebrow">{info.eyebrow} · {info.dato}</span>
              </a>
              <EksamenSettMestring sett={sett} />
            </li>
          );
        })}
      </ul>
      <Forklaring />
    </article>
  );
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
      <Tilbake til="eksamen" tekst="Eksamensbanken" />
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
