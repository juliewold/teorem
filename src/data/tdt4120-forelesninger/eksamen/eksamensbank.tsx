import { useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { BookOpen, ChevronDown, FileText } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { AuthContext } from "../../../context/AuthContext/AuthContext";
import { FlashcardProgressBar } from "../../../components/flashcards/FlashcardProgressBar/FlashcardProgressBar";
import { orderFlashcardsForPractice, type PracticeOrder } from "../../../services/study/flashcardPracticeOrder";
import { flashcardStatusFilterLabels as labels } from "../../../services/study/flashcardProgressStats";
import { ExamCard } from "../shared/felles-komponenter";
import { getExamCards, getLectures } from "../shared/registry-hook";
import { FL_BASE } from "../routes";
import { ExamBankDialog } from "./ExamBankDialog";
import { buildExamBank, countExamLevels, examCardId, examMonth, levels, type ExamBankCard, type ExamBankLecture, type ExamCardEntry, type ExamLevel } from "./examBankData";
import { ExamBankRating, useExamBankProgress } from "./examBankProgress";
import { examBankStorage } from "./examBankSession";
import "./examBank.css";

const base = FL_BASE.slice(1) + "/bank";
let bank: ReturnType<typeof buildExamBank> | undefined;
const getBank = () => bank ??= buildExamBank(
  getExamCards() as ExamBankCard[], getLectures() as Record<string, ExamBankLecture>,
);
const taskCount = (length: number) => `${length} ${length === 1 ? "oppgave" : "oppgaver"}`;
const taskName = (card: ExamCardEntry) => `${card.practice ? "Spørsmål" : "Oppgave"} ${card.oppg}`;

function useBankRoute() {
  const { search, hash, state } = useLocation();
  return { to: (path = "") => ({ pathname: base + path, search, hash }), state, search, hash };
}

function OverviewBack({ children, path }: { children: string; path?: string }) {
  const { to, state } = useBankRoute();
  return <Link to={to(path)} state={state} className="exam-bank-back">← {children}</Link>;
}

function Mastery({ cards, compact = false }: { cards: ExamCardEntry[]; compact?: boolean }) {
  const { progress, ready } = useExamBankProgress();
  const counts = countExamLevels(cards, progress);
  return (
    <span className="exam-bank-mastery">
      <span className="small muted">{taskCount(counts.total)}{ready && !compact && ` · ${counts.green} kan godt`}</span>
      {ready && counts.total > 0 && (
        <span className="exam-bank-bar" role="img" aria-label={levels.map(level => `${labels[level]}: ${counts[level]}`).join(", ")}>
          <FlashcardProgressBar counts={counts} />
        </span>
      )}
    </span>
  );
}

function Legend() {
  const { ready, error } = useExamBankProgress();
  if (error) return <p role="alert" className="small">{error}</p>;
  if (!ready) return null;
  return (
    <ul className="exam-bank-legend small muted" aria-label="Mestringsnivåene">
      {levels.map(level => <li key={level}><span className={`flashcard-progress-segment-${level}`} />{labels[level]}</li>)}
    </ul>
  );
}

function Home({ resume }: { resume?: string }) {
  const { to, state } = useBankRoute();
  const { all, exams } = getBank();
  return (
    <>
      <p className="page-label">TDT4120</p>
      <h1>Eksamensbanken</h1>
      <p className="lead">Øv på tidligere eksamensoppgaver i TDT4120.</p>
      <div className="exam-bank-grid exam-bank-entrances">
        {[
          { path: "/tema", icon: BookOpen, title: "Øv etter tema", description: "Velg en forelesning eller et tema, og øv på relevante eksamensoppgaver.", count: taskCount(all.length), action: "Utforsk temaer" },
          { path: "/eksamen", icon: FileText, title: "Øv etter eksamen", description: "Velg et eksamenssett og gjennomfør oppgavene i original rekkefølge.", count: `${exams.length} eksamenssett`, action: "Utforsk eksamener" },
        ].map(({ path, icon: Icon, title, description, count, action }) => (
          <Link className="card exam-bank-entrance" key={path} to={to(path)} state={state}>
            <span className="fl-quick-icon"><Icon size={20} aria-hidden="true" /></span>
            <h2>{title}</h2>
            <p>{description}</p>
            <span className="small muted">{count}</span>
            <span className="navbtn exam-bank-action">{action} →</span>
          </Link>
        ))}
      </div>
      {resume && <Link to={to(resume)} state={state} className="navbtn">Fortsett øvingen →</Link>}
    </>
  );
}

type BankStorage = ReturnType<typeof examBankStorage>;

function useOverview(storage: BankStorage, mode: string, initiallyOpen?: string) {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(() => {
    const saved = storage.overview(mode).open;
    return initiallyOpen ? [...new Set([...saved, initiallyOpen])] : saved;
  });
  const restorePending = useRef(false);
  const save = useCallback(() => {
    if (!initiallyOpen && !restorePending.current) storage.saveOverview(mode, { open, top: window.scrollY });
  }, [storage, mode, initiallyOpen, open]);

  useEffect(() => {
    const { top } = storage.overview(mode);
    restorePending.current = true;
    const frame = requestAnimationFrame(() => {
      // Wait for the app's route scroll reset and native dialog focus.
      window.scrollTo({ top, behavior: "instant" });
      restorePending.current = false;
    });
    return () => {
      cancelAnimationFrame(frame);
      restorePending.current = false;
    };
  }, [storage, mode, pathname]);

  useEffect(() => {
    window.addEventListener("scroll", save, { passive: true });
    window.addEventListener("pagehide", save);
    return () => {
      window.removeEventListener("scroll", save);
      window.removeEventListener("pagehide", save);
    };
  }, [save]);

  function toggle(id: string) {
    const next = open.includes(id) ? open.filter(item => item !== id) : [...open, id];
    setOpen(next);
    storage.saveOverview(mode, { open: next, top: window.scrollY });
  }

  return { open, toggle, save };
}

function Topics({ lectureId, themeId, storage, resume }: { lectureId?: string; themeId?: string; storage: BankStorage; resume?: string }) {
  const { to, state } = useBankRoute();
  const navigate = useNavigate();
  const { progress, ready } = useExamBankProgress();
  const { lectures, originalRanks } = getBank();
  const { open, toggle, save } = useOverview(storage, "tema", lectureId);
  const lecture = lectures.find(item => item.id === lectureId);
  const theme = lecture?.themes.find(item => String(item.id) === themeId);
  const scope = themeId ? theme : lecture;
  const scopeTitle = scope && lecture ? (theme ? theme.title : `Forelesning ${lecture.no} – ${lecture.title}`) : "";
  const back = () => {
    if (state?.examBankDialog) navigate(-1);
    else navigate(to("/tema"), { state, replace: true });
  };
  const start = (selected: ExamLevel[], order: PracticeOrder) => {
    if (!scope || !lectureId) return;
    const candidates = scope.cards.filter(card => selected.includes(progress.get(card.id)?.level ?? "unrated"));
    const ordered = orderFlashcardsForPractice(candidates, progress, "all", order, card => originalRanks.get(card.id) ?? 0);
    if (!ordered.length) return;
    const id = crypto.randomUUID();
    const session = { title: scopeTitle, lectureId, ids: ordered.map(card => card.id), current: ordered[0].id };
    storage.saveOverview("tema", { ...storage.overview("tema"), open: [...new Set([...open, lectureId])] });
    storage.saveSession(id, session);
    storage.setLatest(id);
    navigate(to(`/oving/${id}/${session.current}`), { state, replace: true });
  };

  return (
    <div onClickCapture={save}>
      <OverviewBack>Eksamensbanken</OverviewBack>
      <h1>Øv etter tema</h1>
      {resume && <Link to={to(resume)} state={state} className="navbtn">Fortsett øvingen →</Link>}
      <Legend />
      {lectures.map(item => {
        const expanded = open.includes(item.id) || item.id === lectureId;
        const dialogState = { ...state, examBankDialog: true };
        const path = `/tema/${item.id}`;
        return (
          <section className="algkat exam-bank-lecture" key={item.id}>
            <button type="button" className="algkat-hode" aria-expanded={expanded} aria-controls={`exam-lecture-${item.id}`}
              onClick={() => toggle(item.id)}>
              <span className="fl-quick-icon">{item.no}</span>
              <span className="algkat-navn">
                {item.title}
                {item.support ? <small className="muted"> · Støttestoff</small> :
                  item.cards.some(card => card.support) && <small className="muted"> · Inneholder støttestoff</small>}
              </span>
              <Mastery cards={item.cards} />
              <ChevronDown size={18} aria-hidden="true" className="exam-bank-chevron" />
            </button>
            <div className="exam-bank-topics" id={`exam-lecture-${item.id}`} hidden={!expanded}>
              {item.cards.length > 0 && <Link to={to(path)} state={dialogState} className="navbtn exam-bank-action">Øv på hele forelesningen</Link>}
              <ul>
                {item.themes.map(entry => (
                  <li key={entry.id}>
                    {entry.cards.length ? (
                      <Link to={to(`${path}/${entry.id}`)} state={dialogState}>
                        <span>{entry.title}</span><Mastery cards={entry.cards} compact /><span aria-hidden="true">→</span>
                      </Link>
                    ) : <div><span>{entry.title}</span><Mastery cards={entry.cards} compact /></div>}
                  </li>
                ))}
              </ul>
            </div>
          </section>
        );
      })}
      {scope && ready && (
        <ExamBankDialog key={`${lectureId}/${themeId}`} title={scopeTitle} counts={countExamLevels(scope.cards, progress)} onClose={back} onStart={start} />
      )}
      {lectureId && !scope && <p role="status">Fant ikke temaet.</p>}
    </div>
  );
}

type ExamSet = ReturnType<typeof getBank>["exams"][number];
const coverage = (exam: ExamSet) => {
  if (exam.coverage === "curriculum") return "Utvalg etter 2026-pensum";
  if (exam.coverage === "complete") return "Komplett eksamenssett";
  if (exam.coverage === "partial") return "Ufullstendig eksamenssett";
  return "Fullstendighet ikke bekreftet";
};

function Exams({ storage }: { storage: BankStorage }) {
  const { to, state } = useBankRoute();
  const { exams } = getBank();
  const { save } = useOverview(storage, "eksamen");
  return (
    <div onClickCapture={save}>
      <OverviewBack>Eksamensbanken</OverviewBack>
      <h1>Øv etter eksamen</h1>
      <Legend />
      {[...new Set(exams.map(exam => exam.year))].map(year => (
        <section className="exam-bank-year" key={year}>
          <h2>{year}</h2>
          <div className="exam-bank-grid">
            {exams.filter(exam => exam.year === year).map(exam => {
              const position = storage.examPosition(exam.id);
              return (
                <article className="card exam-bank-set" key={exam.id}>
                  <strong>{exam.type} {exam.year}</strong>
                  <Mastery cards={exam.cards} />
                  <span className={`small ${exam.coverage === "complete" ? "muted" : "exam-bank-coverage"}`}>{coverage(exam)}</span>
                  <div className="exam-bank-set-actions">
                    <Link className="navbtn exam-bank-action" state={state} to={to(`/eksamen/${exam.id}`)}>Øv på eksamen</Link>
                    {position && position !== exam.cards[0].id && exam.cards.some(card => card.id === position) && (
                      <Link state={state} to={to(`/eksamen/${exam.id}/${position}`)}>Fortsett eksamen</Link>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}

function Step({ card, path, next = false }: { card?: ExamCardEntry; path?: string; next?: boolean }) {
  const { to, state } = useBankRoute();
  const label = next ? "Neste oppgave" : "Forrige oppgave";
  const arrow = <span aria-hidden="true">{next ? "→" : "←"}</span>;
  const className = `navbtn alg-step${next ? " alg-step-next" : ""}`;
  const content = <>{!next && arrow}<span>{next ? "Neste" : "Forrige"}</span>{next && arrow}</>;
  return card && path ? (
    <Link to={to(path)} state={state} className={className} aria-label={`${label}, ${taskName(card)}`}>{content}</Link>
  ) : <button className={className} type="button" disabled aria-label={label}>{content}</button>;
}

function TaskView({ title, cards, active, prefix, back, exam, onFinish }: {
  title: string; cards: ExamCardEntry[]; active?: string; prefix: string; back: string; exam?: ExamSet; onFinish?: () => void;
}) {
  const toolbar = useRef<HTMLDivElement>(null);
  const content = useRef<HTMLDivElement>(null);
  const { progress } = useExamBankProgress();
  const { to, state } = useBankRoute();
  const navigate = useNavigate();
  const index = active ? cards.findIndex(card => card.id === active) : 0;
  const card = cards[index];
  const hasCard = Boolean(card);
  const level = card && progress.get(examCardId(card.card))?.level;
  const groups: { title: string; cards: ExamCardEntry[] }[] = [];
  for (const entry of cards) {
    const month = examMonth(entry);
    const title = entry.practice ? entry.term : `${entry.year} · ${month === 8 ? "august" : month === 11 ? "november" : "desember"}`;
    const previous = groups.at(-1);
    if (previous?.title === title) previous.cards.push(entry);
    else groups.push({ title, cards: [entry] });
  }
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [card?.id, prefix]);

  useEffect(() => {
    const bar = toolbar.current;
    const body = content.current;
    if (!bar || !body) return;
    const observer = new ResizeObserver(() => {
      body.style.setProperty("--exam-bank-toolbar-height", `${bar.offsetHeight}px`);
    });
    observer.observe(bar);
    return () => observer.disconnect();
  }, [hasCard]);

  const previous = cards[index - 1];
  const next = cards[index + 1];
  const finishLabel = exam ? "Avslutt eksamen" : back === "/tema" ? "Avslutt øvingen" : "Til Eksamensbanken";
  const previousPath = previous && `${prefix}/${previous.id}`;
  const nextPath = next && `${prefix}/${next.id}`;

  return (
    <>
      <OverviewBack path={back}>{back === "/eksamen" ? "Øv etter eksamen" : back === "/tema" ? "Øv etter tema" : "Eksamensbanken"}</OverviewBack>
      <h1>{title}</h1>
      {exam && <p className={`small ${exam.coverage === "complete" ? "muted" : "exam-bank-coverage"}`}>{coverage(exam)} · {taskCount(cards.length)} tilgjengelig</p>}
      {card ? (
        <>
          <div className="exam-bank-toolbar" ref={toolbar}>
            <nav className="alg-nav-top" aria-label="Bla mellom oppgaver">
              <Step card={previous} path={previousPath} />
              <div className="alg-picker">
                <div className="alg-picker-control">
                  <select aria-label="Bytt oppgave" aria-describedby="exam-position" value={card.id}
                    onChange={event => navigate(to(`${prefix}/${event.target.value}`), { state })}>
                    {groups.map((group, index) => (
                      <optgroup key={index} label={group.title}>
                        {group.cards.map(entry => <option key={entry.id} value={entry.id}>{taskName(entry)}</option>)}
                      </optgroup>
                    ))}
                  </select>
                  <ChevronDown size={15} aria-hidden="true" />
                </div>
                <div id="exam-position" className="alg-position" aria-live="polite">Oppgave {index + 1} av {cards.length}</div>
              </div>
              {next ? <Step card={next} path={nextPath} next /> : (
                <Link className="navbtn alg-step alg-step-next" to={to(back)} state={state} onClick={onFinish}
                  aria-label={finishLabel}>Avslutt →</Link>
              )}
            </nav>
            <ExamBankRating card={card.card} toolbar />
          </div>
          <div className="exam-bank-task-content" ref={content}>
            <ExamCard key={`${prefix}/${card.id}`} card={card.card} standalone
              className={`exam-bank-task-card${level ? ` flashcard-card-${level}` : ""}`} />
          </div>
        </>
      ) : <p role="status">Fant ikke oppgaven i denne økten.</p>}
    </>
  );
}

function Practice({ sessionId, active, storage }: { sessionId: string; active?: string; storage: BankStorage }) {
  const session = useMemo(() => storage.session(sessionId), [storage, sessionId]);
  const { all, lectures } = getBank();
  const lectureCards = lectures.find(lecture => lecture.id === session?.lectureId)?.cards;
  const cards = session?.ids.flatMap(id => {
    const entry = lectureCards?.find(card => card.id === id) ?? all.find(card => card.id === id);
    return entry ? [entry] : [];
  }) ?? [];
  const preferred = active ?? session?.current;
  const current = cards.find(card => card.id === preferred)?.id ?? cards[0]?.id;
  useEffect(() => {
    if (session && current && session.ids.includes(current)) {
      storage.saveSession(sessionId, { ...session, current });
      storage.setLatest(sessionId);
    }
  }, [storage, sessionId, session, current]);
  return (
    <TaskView title={session?.title ?? "Øvingsøkt"} cards={cards} active={current} prefix={`/oving/${sessionId}`}
      back="/tema" onFinish={() => { if (storage.latest() === sessionId) storage.setLatest(null); }} />
  );
}

function ExamSession({ exam, active, storage }: { exam: ExamSet; active?: string; storage: BankStorage }) {
  const current = exam.cards.find(card => card.id === active)?.id ?? exam.cards[0].id;
  useEffect(() => {
    if (exam.cards.some(card => card.id === current)) storage.saveExamPosition(exam.id, current);
  }, [exam, current, storage]);
  return <TaskView title={`${exam.type} ${exam.year}`} cards={exam.cards} active={current} prefix={`/eksamen/${exam.id}`}
    back="/eksamen" exam={exam} onFinish={() => storage.saveExamPosition(exam.id, null)} />;
}

export function ExamBank({ parts }: { parts: string[] }) {
  const { user } = useContext(AuthContext);
  return <UserBank key={user?.id} userId={user?.id ?? "guest"} parts={parts} />;
}

function UserBank({ userId, parts }: { userId: string; parts: string[] }) {
  const [storage] = useState(() => examBankStorage(window.localStorage, userId));
  const { search, hash } = useBankRoute();
  const [mode, id, active] = parts;
  const { exams, byId } = getBank();
  const latest = storage.latest();
  const saved = latest ? storage.session(latest) : undefined;
  const resume = saved ? `/oving/${latest}/${saved.current}` : undefined;
  const params = new URLSearchParams(search);
  const requestedCard = (mode === "oppgave" ? id : mode) ?? params.get("oppgave") ?? params.get("task") ?? hash.slice(1);
  const legacy = byId.get(requestedCard === "e24a-ab" ? "e24a-18" : requestedCard);
  const exam = mode === "eksamen" ? exams.find(exam => exam.id === id) : undefined;
  let page;
  if (mode === "tema") page = <Topics lectureId={id} themeId={active} storage={storage} resume={resume} />;
  else if (exam) page = <ExamSession exam={exam} active={active} storage={storage} />;
  else if (mode === "eksamen") page = <Exams storage={storage} />;
  else if (mode === "oving" && id) page = <Practice sessionId={id} active={active} storage={storage} />;
  else if (legacy) page = <TaskView title="Eksamensbanken" cards={[legacy]} prefix="/oppgave" back="/oversikt" />;
  else page = <Home resume={resume} />;
  return <div className="exbank">{page}</div>;
}
