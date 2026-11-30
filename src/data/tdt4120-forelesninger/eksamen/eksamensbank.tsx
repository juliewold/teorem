// @ts-nocheck
// Eksamensbanken: to visninger av de samme eksamenskortene.
// Oversikt: kompakt liste gruppert etter forelesning, med sammenleggbare grupper som i Algoritmebanken.
// Én oppgave om gangen: det samme oppgavekortet som i undervisningen (ExamCard), åpent automatisk, med forrige og neste.
// Kortene, oppgavetekstene, figurene, svaralternativene og løsningene er de samme som ellers. Ingenting kopieres.
import * as React from "react";
import { ExamCard, rt } from "../shared/felles-komponenter";
import { getExamCards, getLectures } from "../shared/registry-hook";
import { ALG_ALL, examMatches, metaOf } from "../algoritmebank/algoritmebanken";

// Sortering av forelesningsnøkler: 1, 2a, 2b, 3, … 14.
function lecSort(a, b) {
  const na = parseFloat(a), nb = parseFloat(b);
  if (na !== nb) return na - nb;
  return String(a) < String(b) ? -1 : String(a) > String(b) ? 1 : 0;
}

// Måneden fra eksamensdatoen, for eksempel «august» av «3. august 2026».
function maanedOf(c) {
  if (c.practice) return "";
  const m = String(c.term || "").match(/[A-Za-zÆØÅæøå]+/);
  return m ? m[0].charAt(0).toUpperCase() + m[0].slice(1) : "";
}

// Tekst fra kortets felt, så søket kan finne ord i oppgaven, svarene, tenkeforklaringen og fellene.
function flat(x) {
  if (x == null) return "";
  if (typeof x === "string") return x;
  if (Array.isArray(x)) return x.map(flat).join(" ");
  if (typeof x === "object") return [x.m, x.t, x.why].filter(Boolean).map(flat).join(" ");
  return "";
}

// Indeksen bygges én gang: søketekst, algoritmene oppgaven handler om, og rekkefølgen i listen.
let INDEKS = null;
function bygIndeks() {
  if (INDEKS) return INDEKS;
  const indeks = (getExamCards() || []).map(c => {
    const algs = ALG_ALL.filter(it => examMatches(c, metaOf(it).kw)).map(it => it.n);
    const sok = [
      c.title, flat(c.text), flat(c.steps), flat(c.thinking), flat(c.traps), flat(c.answer), flat(c.note), flat(c.options), flat(c.code),
      algs.join(" "),
      c.term, "eksamen", c.year, "oppgave " + c.oppg, c.id, maanedOf(c),
      c.practice ? "øving " + (c.ovNo || "") + " spørsmål " + c.oppg : ""
    ].join(" \n ").toLowerCase();
    return { c, lec: String(c.lecture), algs, sok };
  });
  // Forelesning først. Eksamensoppgaver nyest først, og øvingsoppgavene etter dem.
  indeks.sort((a, b) => {
    const l = lecSort(a.lec, b.lec);
    if (l) return l;
    const pa = a.c.practice ? 1 : 0, pb = b.c.practice ? 1 : 0;
    if (pa !== pb) return pa - pb;
    if (!pa && a.c.year !== b.c.year) return (b.c.year || 0) - (a.c.year || 0);
    if (pa) {
      const o = String(a.c.ovNo || "").localeCompare(String(b.c.ovNo || ""), "nb", { numeric: true });
      if (o) return o;
    }
    return (Number(a.c.oppg) || 0) - (Number(b.c.oppg) || 0);
  });
  INDEKS = indeks;
  return indeks;
}

export function ExamBank() {
  const LECS = getLectures() || {};
  const indeks = bygIndeks();
  const [visning, setVisning] = React.useState("oversikt");
  const [sok, setSok] = React.useState("");
  const [lec, setLec] = React.useState("alle");
  const [theme, setTheme] = React.useState("alle");
  const [year, setYear] = React.useState("alle");
  const [idx, setIdx] = React.useState(0);
  const [apne, setApne] = React.useState({});

  const LEC_KEYS = Object.keys(LECS).sort(lecSort);
  const THEMES = LEC_KEYS.flatMap(k => (LECS[k].themes || []).map(t => ({ key: k + "-" + t.id, lec: k, id: t.id, title: t.title })));
  const years = Array.from(new Set(indeks.map(e => e.c.year).filter(Boolean))).sort((a, b) => b - a);
  const termer = sok.trim().toLowerCase().split(/\s+/).filter(Boolean);
  // Filtrene gjelder i begge visningene. Søket må treffe alle ordene du skriver.
  const list = indeks.filter(e =>
    (lec === "alle" || e.lec === lec) &&
    (theme === "alle" || (e.lec + "-" + String(e.c.theme)) === theme) &&
    (year === "alle" || String(e.c.year) === year) &&
    termer.every(t => e.sok.includes(t)));
  const cur = list[Math.min(idx, Math.max(0, list.length - 1))];

  // Grupper etter forelesning, i samme rekkefølge som listen.
  const grupper = [];
  list.forEach(e => {
    let g = grupper.find(x => x.lec === e.lec);
    if (!g) { g = { lec: e.lec, items: [] }; grupper.push(g); }
    g.items.push(e);
  });
  const sokAktiv = termer.length > 0;
  const erApen = k => (sokAktiv ? true : !!apne[k]);
  const veksle = k => setApne(a => ({ ...a, [k]: !a[k] }));
  const forelesningNavn = k => (LECS[k] ? "Forelesning " + LECS[k].no + ": " + LECS[k].title : "Forelesning " + k);

  // Endrer filter eller søk: listen blir ny, så vi starter på første oppgave.
  const endre = fn => { fn(); setIdx(0); };
  const aapne = e => {
    setIdx(Math.max(0, list.findIndex(x => x.c.id === e.c.id)));
    setVisning("en");
    if (typeof window !== "undefined") window.scrollTo({ top: 0 });
  };
  const btnVisning = (verdi, navn) => (
    <button type="button" aria-pressed={visning === verdi} className={visning === verdi ? "exbank-valgt" : ""} onClick={() => setVisning(verdi)}>{navn}</button>
  );

  return (
    <div className="exbank">
      <h1>Eksamensbanken</h1>
      <p className="lead">Tidligere eksamensoppgaver. Det er de samme kortene som ligger i undervisningen. Velg oversikt, eller vis én oppgave om gangen.</p>
      <div className="exbank-visning" role="group" aria-label="Visning">
        {btnVisning("oversikt", "Oversikt")}
        {btnVisning("en", "Én oppgave om gangen")}
      </div>
      <div className="alg-filter" role="search">
        <input
          type="search" value={sok} placeholder="Søk etter tittel, algoritme, begrep eller eksamen"
          aria-label="Søk i eksamensoppgavene" className="alg-sok"
          onChange={e => endre(() => setSok(e.target.value))}
        />
        <select value={lec} aria-label="Forelesning" onChange={e => endre(() => { setLec(e.target.value); setTheme("alle"); })}>
          <option value="alle">Alle forelesninger</option>
          {LEC_KEYS.map(k => <option key={k} value={k}>{forelesningNavn(k)}</option>)}
        </select>
        <select value={theme} aria-label="Tema" onChange={e => endre(() => setTheme(e.target.value))}>
          <option value="alle">Alle temaer</option>
          {THEMES.filter(t => lec === "alle" || t.lec === lec).map(t => <option key={t.key} value={t.key}>Forelesning {t.lec}, tema {t.id}: {t.title}</option>)}
        </select>
        <select value={year} aria-label="Eksamenssett" onChange={e => endre(() => setYear(e.target.value))}>
          <option value="alle">Alle sett</option>
          {years.map(y => <option key={y} value={String(y)}>{y}</option>)}
        </select>
      </div>
      <p className="small muted alg-teller">Viser {list.length} av {indeks.length} oppgaver</p>
      {list.length === 0 && <p className="card">Ingen oppgaver passer til valget.</p>}

      {visning === "oversikt" && list.length > 0 && (
        <>
          <div className="row" style={{ gap: 8, margin: "4px 0 8px" }}>
            <button type="button" onClick={() => setApne(Object.fromEntries(grupper.map(g => [g.lec, true])))}>Åpne alle</button>
            <button type="button" onClick={() => setApne({})}>Lukk alle</button>
          </div>
          {grupper.map(g => (
            <section key={g.lec} className="algkat">
              <button type="button" className="algkat-hode" aria-expanded={erApen(g.lec)} onClick={() => veksle(g.lec)}>
                <span className="algkat-pil" aria-hidden="true">{erApen(g.lec) ? "▾" : "▸"}</span>
                <span className="algkat-navn">{forelesningNavn(g.lec)}</span>
                <span className="algkat-antall">{g.items.length} {g.items.length === 1 ? "oppgave" : "oppgaver"}</span>
              </button>
              {erApen(g.lec) && (
                <ul className="exbank-liste">
                  {g.items.map(e => {
                    const c = e.c;
                    const maaned = maanedOf(c);
                    return (
                      <li key={c.id}>
                        <button type="button" className="exbank-rad" onClick={() => aapne(e)}>
                          <span className="exbank-meta">
                            <span className="exbank-aar">{c.practice ? "Øving " + (c.ovNo || "") : c.year}</span>
                            {maaned && <span>{maaned}</span>}
                            <span>{c.practice ? "Spørsmål " : "Oppgave "}{c.oppg}</span>
                          </span>
                          <span className="exbank-tittel">{rt(c.title)}</span>
                          <span className="exbank-tema">{c.later || "Tema " + c.theme}</span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </section>
          ))}
        </>
      )}

      {visning === "en" && cur && (
        <>
          <div className="exbank-nav">
            <button onClick={() => setIdx(i => Math.max(0, i - 1))} disabled={idx === 0}>◀ Forrige oppgave</button>
            <span className="counter">Oppgave {Math.min(idx, list.length - 1) + 1} av {list.length}</span>
            <button onClick={() => setIdx(i => Math.min(list.length - 1, i + 1))} disabled={idx >= list.length - 1}>Neste oppgave ▶</button>
          </div>
          <ExamCard key={cur.c.id} card={cur.c} open />
        </>
      )}
    </div>
  );
}
