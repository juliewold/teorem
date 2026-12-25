// Eksamenskort og løsningsforslag i temaene og i eksamensbanken.
// Utskilt fra felles-komponenter.tsx, som ikke skal avhenge av eksamensbanken og innlogging.
// Se docs/fag/tdt4120-forelesninger.md.
import * as React from "react";
import { LectureFold } from "../../../components/lecture/LectureContent/LectureContent";
import { PseudocodeWindow } from "../../../components/lesson/PseudocodeWindow/PseudocodeWindow";
import { ExamTask, ExamTaskSolution, ExamTaskText, type ExamOrigin } from "../../../components/lesson/ExamTask/ExamTask";
import { AsymFig, type AsymFigProps } from "../lectures/shared/felles-asymptotisk-figur";
import { examQuestionNumber, type ExamBankCard } from "../../../services/exams/examBank/examBankModel";
import { ExamBankRating } from "../../../components/exams/examBank/examBankProgress";
import { getExamCards } from "../lectures/shared/registry-hook";
import { checkBankAnswer, getBankSolution, type BankCheck, type BankSolution as BankSolutionData } from "../../../services/exams/examBank/examBankServer";
import { AuthContext } from "../../../context/AuthContext/AuthContext";
import { colorPseudo, Steps, VisBlock, rt, type SolutionLine, type Vis } from "../lectures/shared/felles-komponenter";

// Innholdet i et eksamenskort, slik forelesningene skriver det.
export type ExamCardData = ExamBankCard & {
  multi?: boolean;
  text: string[];
  code?: string[];
  figure?: React.ReactNode;
  options: { t: string }[];
  ownOptions?: boolean;
  note?: string;
  later?: string;
  temaNummer?: string | number;
  source: { oppg: string; losn: string; oppgUrl?: string };
  /** Set when the text has been compared with the exam paper. */
  origin?: ExamOrigin;
};
type CardProps = { card: ExamCardData; standalone?: boolean; className?: string; inFold?: boolean; showTopic?: boolean; shared?: boolean };

const errorMessage = (error: unknown) => error instanceof Error ? error.message : "Kunne ikke sjekke svaret. Prøv igjen.";

// Løsningsforslaget kommer fra databasen. Klientkoden har ikke løsningsfeltene.
export function SolutionBlock({ solution, shared = false }: { solution: BankSolutionData; shared?: boolean }) {
  const s = solution;
  const code = s.code && <PseudocodeWindow title="Python" lines={s.code.split("\n").map((t, k) => ({ n: String(k + 1), ln: k + 1, t }))} />;
  if (shared) {
    return (
      <ExamTaskSolution note={s.note} written={s.answer} thinking={s.thinking}
        figure={<><VisBlock vis={s.vis as Vis} />{s.fig ? <AsymFig {...(s.fig as AsymFigProps)} /> : null}</>}
        steps={((s.steps ?? []) as SolutionLine[]).map(step => typeof step === "string" ? step : rt(step.m))}
        code={code}
        mistakes={s.traps?.map(({ t, why }) => ({ answer: t, why }))} />
    );
  }
  return (
    <div className="sol">
      {s.note && <p className="small muted">{rt(s.note)}</p>}
      {s.vis ? <h4>Figur</h4> : null}
      {s.vis ? <VisBlock vis={s.vis as Vis} /> : null}
      {s.fig ? <AsymFig {...(s.fig as AsymFigProps)} /> : null}
      <h4>Steg for steg</h4>
      <Steps steps={(s.steps ?? []) as SolutionLine[]} />
      {code && <><h4>Ferdig kode</h4>{code}</>}
      {s.thinking && s.thinking.length > 0 && (
        <>
          <h4>Slik tenker du</h4>
          <ul className="plain">{s.thinking.map((t, k) => <li key={k}>{rt(t)}</li>)}</ul>
        </>
      )}
      {s.traps && s.traps.length > 0 && (
        <>
          <h4>Misforståelser bak de gale svarene</h4>
          <ul className="plain">{s.traps.map((t, k) => <li key={k}><span className="c-red">{rt(t.t)}:</span> {rt(t.why)}</li>)}</ul>
        </>
      )}
      <h4>Slik kunne du skrevet på eksamen</h4>
      <div className="answer">{rt(s.answer ?? "")}</div>
    </div>
  );
}

// Henter løsningsforslaget for ett kort når det vises. Feil vises som en kort melding.
export function BankSolution({ cardId, shared }: { cardId: string; shared?: boolean }) {
  const [state, setState] = React.useState<
    | { status: "loading" }
    | { status: "ready"; solution: BankSolutionData }
    | { status: "error"; message?: string }
  >({ status: "loading" });
  React.useEffect(() => {
    let alive = true;
    setState({ status: "loading" });
    getBankSolution(cardId).then(
      solution => { if (alive) setState({ status: "ready", solution }); },
      error => { if (alive) setState({ status: "error", message: error?.message }); },
    );
    return () => { alive = false; };
  }, [cardId]);
  if (state.status === "loading") return <p className="small muted">Laster løsningsforslaget…</p>;
  if (state.status === "error") return <p className="small c-red">{state.message || "Løsningsforslaget kunne ikke lastes. Prøv igjen."}</p>;
  return <SolutionBlock solution={state.solution} shared={shared} />;
}

// Kort med flere riktige svar: avkrysningsbokser, og svaret vises etter "Sjekk svar".
function ExamSource({ source }: { source: ExamCardData["source"] }) {
  const archiveUrl = (name: string) => /^\d{4}\.(aug|nov|des)\.tdt4120\.(oppg|losn)\.no\.pdf$/.test(name)
    ? "https://algdat.idi.ntnu.no/arkiv/" + name : undefined;
  const questionUrl = archiveUrl(source.oppg) ?? source.oppgUrl;
  const solutionUrl = archiveUrl(source.losn);
  return (
    <p className="small muted">
      Kilde: <a href={questionUrl} target="_blank" rel="noopener noreferrer">{source.oppg}</a>
      {" · "}Løsningsforslag: {solutionUrl
        ? <a href={solutionUrl} target="_blank" rel="noopener noreferrer">{source.losn}</a>
        : source.losn}
    </p>
  );
}

// Header of an exam card. Inside a fold the source label and title already sit in the summary, so only
// the badges remain, and the lecture and topic line only where the card is shown outside its own topic.
function ExamHead({ card, inFold, showTopic }: Pick<CardProps, "card" | "inFold" | "showTopic">) {
  const label = card.practice ? "Øving " + (card.ovNo || "3") + ", spørsmål " + card.oppg : "Eksamen " + card.term + ", oppgave " + examQuestionNumber(card);
  const badges = <>
    {card.support && <span className="tag" style={{ background: "var(--amber-soft)", color: "var(--amber)" }}>Støttestoff</span>}
    {card.practice && <span className="tag" style={{ background: "var(--green-soft)", color: "color-mix(in srgb, var(--green) 85%, var(--fg))" }}>Øving, ikke eksamen</span>}
  </>;
  const topic = <span className="muted small">Forelesning {card.lecture} · {card.later ? card.later : "Tema " + (card.temaNummer ?? card.theme)}</span>;
  if (!inFold) {
    return (
      <>
        <div className="exam-head"><span className="tag">{label}</span>{badges}{topic}</div>
        <h2>{rt(card.title)}</h2>
      </>
    );
  }
  if (!card.support && !card.practice && !showTopic) return null;
  return <div className="exam-head">{badges}{showTopic && topic}</div>;
}

// The task text and where it comes from, the same for both kinds of card.
function ExamQuestion({ card, inFold, showTopic, shared }: Pick<CardProps, "card" | "inFold" | "showTopic" | "shared">) {
  const text = (
    <>
      {card.text.map((p, k) => <p key={k}>{rt(p)}</p>)}
      {card.figure && <div className="exam-fig" style={{ margin: "8px 0", maxWidth: 420 }}>{card.figure}</div>}
      {card.code && (
        <div className="pseudo" style={{ marginTop: 8 }}>
          {card.code.map((c, k) => <span className="ln" key={k}>{colorPseudo(c)}</span>)}
        </div>
      )}
    </>
  );
  if (shared && card.origin) {
    return (
      <>
        <ExamTaskText origin={card.origin} source={<ExamSource source={card.source} />}>{text}</ExamTaskText>
        {card.ownOptions && <p className="small muted">Svaralternativene er laget av Teorem.</p>}
      </>
    );
  }
  return (
    <>
      <ExamHead card={card} inFold={inFold} showTopic={showTopic} />
      <div className="orig">
        <div className="orig-label">Original oppgavetekst</div>
        {text}
      </div>
      <ExamSource source={card.source} />
      {card.note && <p className="small muted">{rt(noteWithoutOptionOrigin(card))}</p>}
      {card.ownOptions && !card.multi && <p className="small muted">Svaralternativene er utarbeidet av Teorem og er ikke fra den originale eksamenen. Ett alternativ er riktig.</p>}
    </>
  );
}

function MultiExamCardView({ card, standalone = false, className = "", inFold = false, showTopic = false, shared = false }: CardProps) {
  const [sel, setSel] = React.useState<Record<number, boolean>>({});
  const [verdict, setVerdict] = React.useState<BankCheck | null>(null);
  const [checking, setChecking] = React.useState(false);
  const [checkError, setCheckError] = React.useState("");
  const [showSolution, setShowSolution] = React.useState(false);
  const checked = verdict !== null;
  const correct = new Set(verdict?.correctChoices);
  const allOk = checked && verdict.correct;
  const check = async () => {
    setChecking(true);
    setCheckError("");
    try {
      const chosen = card.options.map((_, k) => k).filter(k => !!sel[k]);
      setVerdict(await checkBankAnswer(card.id, chosen));
    } catch (error) {
      setCheckError(errorMessage(error));
    } finally {
      setChecking(false);
    }
  };
  return (
    <article className={[!shared && "card exam", className].filter(Boolean).join(" ")} id={card.id}>
      <ExamQuestion card={card} inFold={inFold} showTopic={showTopic} shared={shared} />
      <p><strong>Kryss av for alle svar som er riktige:</strong></p>
      <div className="opts">
        {card.options.map((o, k) => {
          const on = !!sel[k];
          let cls = "opt";
          if (checked) {
            if (correct.has(k)) cls += " right";
            else if (on) cls += " wrong";
          }
          return (
            <button key={k} className={cls} disabled={checked || checking} aria-pressed={on}
              onClick={() => setSel(prev => ({ ...prev, [k]: !prev[k] }))}>
              {on ? "☑ " : "☐ "}{rt(o.t)}
            </button>
          );
        })}
      </div>
      {!checked && (
        <div className="row" style={{ marginTop: 12 }}>
          <button onClick={check} disabled={checking}>Sjekk svar</button>
          {checkError && <p className="small c-red">{checkError}</p>}
        </div>
      )}
      {checked && (
        <div>
          <div className={"verdict " + (allOk ? "ok" : "bad")}>
            {allOk ? "Riktig! Alle svarene stemmer." : "Ikke helt. Grønne svar er riktige. Røde er valgt, men feil."}
          </div>
          <BankSolution cardId={card.id} shared={shared} />
          {!standalone && <ExamBankRating card={card} />}
          <div className="row" style={{ marginTop: 14 }}>
            <button onClick={() => { setSel({}); setVerdict(null); setShowSolution(false); }}>Nullstill og prøv igjen</button>
          </div>
        </div>
      )}
      {standalone && !checked && (
        <button type="button" aria-expanded={showSolution} onClick={() => setShowSolution(value => !value)}>
          {showSolution ? "Skjul løsningsforslag" : "Vis løsningsforslag"}
        </button>
      )}
      {!checked && showSolution && <BankSolution cardId={card.id} shared={shared} />}
    </article>
  );
}

// Svarstatus hører til én oppgave og én innlogget bruker. Nøkkelen nullstiller visningen ved oppgavebytte
// og brukerskifte, slik at en gammel kontroll eller et gammelt løsningsforslag ikke blir stående.
function useExamCardKey(card: ExamCardData) {
  const user = React.useContext(AuthContext).user;
  return card.id + ":" + (user?.id ?? "anonym");
}

export function MultiExamCard(props: CardProps) {
  const key = useExamCardKey(props.card);
  return <MultiExamCardView key={key} {...props} />;
}

export function SingleExamCard(props: CardProps) {
  const key = useExamCardKey(props.card);
  return <SingleExamCardView key={key} {...props} />;
}

// Eksamenskortet kan åpnes og lukkes. Tittel og kilde vises når det er lukket.
export function ExamCard({ card, open = false, standalone = false, className = "", showTopic = false, shared = false }: Omit<CardProps, "inFold"> & { open?: boolean }) {
  const inFold = !standalone;
  const content = card.multi ? <MultiExamCard card={card} standalone={standalone} className={className} inFold={inFold} showTopic={showTopic} shared={shared} /> : <SingleExamCard card={card} standalone={standalone} className={className} inFold={inFold} showTopic={showTopic} shared={shared} />;
  if (standalone) return content;
  const tag = card.practice ? "Øving " + (card.ovNo || "3") + ", spørsmål " + card.oppg : "Eksamen " + card.term + ", oppgave " + examQuestionNumber(card);
  if (shared) return <ExamTask source={tag} title={card.title}>{content}</ExamTask>;
  return (
    <LectureFold className="exam-fold" tag={tag} title={rt(card.title)} open={open}>{content}</LectureFold>
  );
}

// Kortene skriver ofte «Alternativene er skrevet for denne repetisjonen.» i notatet. Når kortet har ownOptions,
// sier den egen linjen det samme, så setningen fjernes fra notatet for ikke å gjenta den.
export function noteWithoutOptionOrigin(card: Pick<ExamCardData, "ownOptions" | "note">) {
  if (!card.ownOptions || typeof card.note !== "string") return card.note;
  return card.note.replace(/\s*Alternativene er skrevet for denne repetisjonen\.?/g, "").trim() || card.note;
}

function SingleExamCardView({ card, standalone = false, className = "", inFold = false, showTopic = false, shared = false }: CardProps) {
  const [pick, setPick] = React.useState<number | null>(null);
  const [verdict, setVerdict] = React.useState<BankCheck | null>(null);
  const [checking, setChecking] = React.useState(false);
  const [checkError, setCheckError] = React.useState("");
  const [showSolution, setShowSolution] = React.useState(false);
  const done = verdict !== null;
  const right = done && verdict.correctChoices.length ? verdict.correctChoices[0] : -1;
  const ok = done && verdict.correct;
  const choose = async (k: number) => {
    setPick(k);
    setChecking(true);
    setCheckError("");
    try {
      setVerdict(await checkBankAnswer(card.id, [k]));
    } catch (error) {
      setPick(null);
      setCheckError(errorMessage(error));
    } finally {
      setChecking(false);
    }
  };
  return (
    <article className={[!shared && "card exam", className].filter(Boolean).join(" ")} id={card.id}>
      <ExamQuestion card={card} inFold={inFold} showTopic={showTopic} shared={shared} />
      <p><strong>Velg ett svar:</strong></p>
      <div className="opts">
        {card.options.map((o, k) => {
          let cls = "opt";
          if (done) {
            if (k === right) cls += " right";
            else if (k === pick) cls += " wrong";
          }
          return <button key={k} className={cls} disabled={done || checking} onClick={() => choose(k)}>{rt(o.t)}</button>;
        })}
      </div>
      {checkError && <p className="small c-red">{checkError}</p>}
      {done && (
        <div>
          <div className={"verdict " + (ok ? "ok" : "bad")}>
            {ok ? "Riktig!" : "Ikke riktig. Det riktige svaret er markert med grønt."}
          </div>
          {!ok && pick !== null && <p className="small">Du valgte: <span className="c-red">{rt(card.options[pick].t)}</span></p>}
          <BankSolution cardId={card.id} shared={shared} />
          {!standalone && <ExamBankRating card={card} />}
          <div className="row" style={{ marginTop: 14 }}>
            <button onClick={() => { setPick(null); setVerdict(null); setShowSolution(false); }}>Nullstill og prøv igjen</button>
          </div>
        </div>
      )}
      {standalone && !done && (
        <button type="button" aria-expanded={showSolution} onClick={() => setShowSolution(value => !value)}>
          {showSolution ? "Skjul løsningsforslag" : "Vis løsningsforslag"}
        </button>
      )}
      {!done && showSolution && <BankSolution cardId={card.id} shared={shared} />}
    </article>
  );
}

// Viser eksamenskort i et tema. Samme kort gjenbrukes i eksamensbanken.
export function ExamSection({ ids, title, lecture }: { ids: string[]; title?: React.ReactNode; lecture?: string | number | null }) {
  const all = (getExamCards() || []) as ExamCardData[];
  const cards = ids.map(id => all.find(c => c.id === id && (lecture == null || String(c.lecture) === String(lecture)))).filter(c => c !== undefined);
  if (!cards.length) return null;
  // The shared form is used when every task here has a checked origin, so a list never mixes two forms.
  const shared = cards.every(card => card.origin);
  return (
    <section aria-label="Eksamensoppgaver">
      <h3>{title || "Eksamensoppgaver til dette temaet"}</h3>
      <p className="muted small">Velg et svar først. Løsningen vises etterpå.</p>
      {cards.map(c => <ExamCard key={c.id} card={c} shared={shared} />)}
    </section>
  );
}
