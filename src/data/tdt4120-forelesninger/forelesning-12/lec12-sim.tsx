// Migrert fra TDT4120-artifacten (43-lec12-sim.jsx). Se docs/tdt4120-forelesninger.md.
// @ts-nocheck: migrert fra artifacten og ikke typet ennå. Fjernes når filen typesettes.
import * as React from "react";
import { GraphBoard, cv } from "../forelesning-08/lec8-tegning";
import { rt } from "../shared/felles-komponenter";
import { AlgoPlayer, CL2 } from "../shared/felles-simuleringer-clrs";
import { CL } from "../shared/felles-algoritmefigurer";

// ---------- Maksimal flyt: simuleringer (forelesning 12) ----------
// Nettverk A (lite): s → a, s → b, a → b, a → t, b → t. Brukes i tema 1–6.
// Nettverk B (CLRS 24.1): 6 noder, brukes i Edmonds-Karp-simuleringen i tema 4.
// Farger: grønn = kant i forøkende sti (framover). Rød stiplet = flyt som opphever (bakover).
// Svart = noder som kan nås fra s i restnettet (minimalt snitt). s er alltid turkis, t er alltid rosa.
// ---ENGINE-BEGIN
export const FA_NODES = { s: [30, 130], a: [150, 50], b: [150, 210], t: [320, 130] };
export const FA_EDGES = [["s", "a", 2], ["s", "b", 2], ["a", "b", 1], ["a", "t", 2], ["b", "t", 2]];
// Uheldige valg av forøkende stier (ikke korteste): fire runder, og den siste gir ingen flere stier.
export const FF_SEQ = [["s", "a", "b", "t"], ["s", "b", "a", "t"], ["s", "a", "t"], ["s", "b", "t"]];
export const FA_FILLS = { s: { bg: "var(--teal)" }, t: { bg: "var(--pink)" } };

export function faArcs(f) {
  const arcs = [];
  FA_EDGES.forEach(([u, v, c]) => {
    const k = u + "-" + v;
    if (c - f[k] > 0) arcs.push({ from: u, to: v, r: c - f[k], back: false, key: k });
    if (f[k] > 0) arcs.push({ from: v, to: u, r: f[k], back: true, key: k });
  });
  return arcs;
}
// BFS i restnettet: korteste sti med færrest kanter. Kantene prøves i den rekkefølgen de står i arcs.
export function faBfs(arcs) {
  const forelder = {}, besokt = new Set(["s"]), kø = ["s"];
  while (kø.length) {
    const u = kø.shift();
    for (const arc of arcs) {
      if (arc.from !== u || besokt.has(arc.to)) continue;
      besokt.add(arc.to); forelder[arc.to] = arc; kø.push(arc.to);
    }
  }
  if (!besokt.has("t")) return { sti: null, besokt };
  const sti = []; let v = "t";
  while (v !== "s") { const arc = forelder[v]; sti.unshift(arc); v = arc.from; }
  return { sti, besokt };
}
// Sti gitt som nodenavn. Stien må finnes i restnettet, ellers feiler testen.
export function faPathFrom(arcs, names) {
  const sti = [];
  for (let i = 0; i + 1 < names.length; i++) {
    const arc = arcs.find(x => x.from === names[i] && x.to === names[i + 1]);
    if (!arc) throw new Error("Kanten " + names[i] + "→" + names[i + 1] + " finnes ikke i restnettet");
    sti.push(arc);
  }
  return sti;
}
export function faSnap(out, o, f, arcs) {
  const edgesF = FA_EDGES.map(([u, v, c]) => [u, v, f[u + "-" + v] + "/" + c]);
  const arcsR = arcs.map(a => [a.from, a.to, a.back ? "↩" + a.r : String(a.r)]);
  const value = FA_EDGES.filter(e => e[0] === "s").reduce((x, e) => x + f[e[0] + "-" + e[1]], 0);
  const s = Object.assign({ line: null, banner: "", what: "", why: "", cond: "", vars: [], treeF: [], rejF: [], treeR: [], state: {}, edgesF, arcsR, value }, o);
  s.banner = cv(s.banner); s.why = cv(s.why);
  out.push(s);
}
// kind = "ff" (uheldige stier fra FF_SEQ) eller "ek" (BFS, korteste sti).
export function faRun(kind) {
  const f = {}; FA_EDGES.forEach(([u, v]) => { f[u + "-" + v] = 0; });
  const out = []; let runde = 0;
  faSnap(out, { line: ["1", "2"], banner: "Start: null flyt på alle kanter", what: "Labelen på kanten viser flyt/kapasitet, for eksempel 0/2 betyr flyt 0 av kapasitet 2.", why: "Vi øker flyten én forøkende sti om gangen, til det ikke finnes flere.", vars: [["flyt", 0, "v-m"]] }, f, faArcs(f));
  while (true) {
    const arcs = faArcs(f);
    let sti = null;
    if (kind === "ff") { if (runde < FF_SEQ.length) sti = faPathFrom(arcs, FF_SEQ[runde]); }
    else sti = faBfs(arcs).sti;
    if (!sti) {
      const besokt = faBfs(arcs).besokt;
      const state = {}; ["a", "b"].forEach(n => { state[n] = besokt.has(n) ? "b" : "w"; });
      const kutt = FA_EDGES.filter(([u, v]) => besokt.has(u) && !besokt.has(v));
      const value = FA_EDGES.filter(e => e[0] === "s").reduce((x, e) => x + f[e[0] + "-" + e[1]], 0);
      faSnap(out, { line: "3", state, cond: "Sti fra s til t? Nei", banner: "Ingen forøkende sti: vi er ferdige", what: "Svart er noder som kan nås fra s i restnettet. Kantene fra svart til hvitt er minimalt snitt: " + kutt.map(e => e[0] + "–" + e[1]).join(", ") + ".", why: "Flyten er " + value + ", og kapasiteten til snittet er også " + kutt.reduce((x, e) => x + e[2], 0) + ". Da er flyten maksimal.", rejF: kutt.map(e => e[0] + "-" + e[1]), vars: [["flyt", value, "v-m"]] }, f, arcs);
      break;
    }
    runde++;
    const delta = Math.min(...sti.map(a => a.r));
    const navn = ["s", ...sti.map(a => a.to)].join(" → ");
    const treeR = sti.map(a => a.from + "-" + a.to);
    const treeF = sti.filter(a => !a.back).map(a => a.key);
    const rejF = sti.filter(a => a.back).map(a => a.key);
    faSnap(out, { line: "3", cond: "Sti fra s til t? Ja", banner: "Runde " + runde + ": stien " + navn, what: "Stien følger kanter der det fortsatt er restkapasitet. Bakoverkanter (↩) betyr at vi sender mindre tilbake langs en kant som allerede har flyt.", why: "Stien er funnet i restnettet, ikke i flytnettet: derfor kan den også oppheve flyt.", vars: [["runde", runde, "v-i"]], treeR, treeF, rejF }, f, arcs);
    faSnap(out, { line: "4", banner: "Flaskehalsen er " + delta, what: "Restkapasitetene på stien er " + sti.map(a => a.r).join(", ") + ". Minst er " + delta + ", så det er så mye vi kan sende.", why: "Den minste restkapasiteten bestemmer hvor mye vi kan øke flyten med, uten å bryte en kapasitet.", vars: [["c_f(p)", delta, "v-n"]], treeR, treeF, rejF }, f, arcs);
    const tekst = sti.map(a => {
      const [ou, ov] = a.key.split("-");
      const gammel = f[a.key];
      const ny = a.back ? gammel - delta : gammel + delta;
      return a.back ? "$f(" + ou + "," + ov + ") = " + gammel + " - " + delta + " = " + ny + "$" : "$f(" + ou + "," + ov + ") = " + gammel + " + " + delta + " = " + ny + "$";
    });
    sti.forEach(a => { f[a.key] += a.back ? -delta : delta; });
    faSnap(out, { line: ["5", "6", "7", "8"], banner: "Øk flyten med " + delta + " langs stien", what: "Oppdatering: " + tekst.join("; ") + ".", why: "Flyten ut fra s er nå " + FA_EDGES.filter(e => e[0] === "s").reduce((x, e) => x + f[e[0] + "-" + e[1]], 0) + ". Kapasitetene holder: ingen flyt er større enn kapasiteten.", vars: [["flyt", FA_EDGES.filter(e => e[0] === "s").reduce((x, e) => x + f[e[0] + "-" + e[1]], 0), "v-m"]], treeR, treeF, rejF }, f, faArcs(f));
  }
  return out;
}
export const FA_FF_STEPS = faRun("ff");
export const FA_EK_STEPS = faRun("ek");

// Nettverk B (CLRS 24.1) med Edmonds-Karp: 4 forøkende stier, maks-flyt 23.
export const FL_NODES = { s: [40, 130], v1: [130, 50], v2: [130, 210], v3: [240, 50], v4: [240, 210], t: [320, 130] };
export const FL_EDGES = [["s", "v1", 16], ["s", "v2", 13], ["v1", "v3", 12], ["v2", "v1", 4], ["v2", "v4", 14], ["v3", "v2", 9], ["v3", "t", 20], ["v4", "v3", 7], ["v4", "t", 4]];
export const FL_NAMES = ["s", "v1", "v2", "v3", "v4", "t"];
export const EK_CODE = [
  { hdr: true, t: "EDMONDS-KARP(G, s, t)" },
  { n: "1", ln: 1, t: "for each edge (u, v) ∈ G.E", m: "Start med null flyt." },
  { n: "2", ln: 2, t: "  (u, v).f = 0", m: "Ingen flyt på noen kant ennå." },
  { n: "3", ln: 3, t: "while there is a shortest augm. path p from s to t in G_f", m: "BFS gir stien med færrest kanter. Det er den eneste forskjellen fra Ford-Fulkerson." },
  { n: "4", ln: 4, t: "  c_f(p) = min{c_f(u, v): (u, v) is in p}", m: "Flaskehalsen: den minste restkapasiteten på stien." },
  { n: "5", ln: 5, t: "  for each edge (u, v) in p", m: "Gå gjennom kantene på stien." },
  { n: "6", ln: 6, t: "    if (u, v) ∈ E", m: "Er kanten en framoverkant i flytnettet?" },
  { n: "7", ln: 7, t: "      (u, v).f = (u, v).f + c_f(p)", m: "Framover øker vi flyten." },
  { n: "8", ln: 8, t: "    else (v, u).f = (v, u).f − c_f(p)", m: "Bakover opphever vi flyt på den motsatte kanten." },
  { n: "9", ln: 9, t: "return f", m: "Flyten er maksimal når det ikke finnes flere stier." }
];
EK_CODE.forEach(l => { if (l.m) l.m = cv(l.m); });
export const FF_A_CODE = [
  { hdr: true, t: "FORD-FULKERSON(G, s, t)" },
  { n: "1", ln: 1, t: "for each edge (u, v) ∈ G.E", m: "Start med null flyt." },
  { n: "2", ln: 2, t: "  (u, v).f = 0", m: "Ingen flyt på noen kant ennå." },
  { n: "3", ln: 3, t: "while there is a path p from s to t in G_f", m: "Så lenge det finnes en forøkende sti i restnettet. Hvilken sti vi tar, er ikke bestemt." },
  { n: "4", ln: 4, t: "  c_f(p) = min{c_f(u, v): (u, v) is in p}", m: "Flaskehalsen: den minste restkapasiteten på stien." },
  { n: "5", ln: 5, t: "  for each edge (u, v) in p", m: "Gå gjennom kantene på stien." },
  { n: "6", ln: 6, t: "    if (u, v) ∈ E", m: "Er kanten en framoverkant i flytnettet?" },
  { n: "7", ln: 7, t: "      (u, v).f = (u, v).f + c_f(p)", m: "Framover øker vi flyten." },
  { n: "8", ln: 8, t: "    else (v, u).f = (v, u).f − c_f(p)", m: "Bakover opphever vi flyt." },
  { n: "9", ln: 9, t: "return f", m: "Flyten er maksimal når det ikke finnes flere stier." }
];
FF_A_CODE.forEach(l => { if (l.m) l.m = cv(l.m); });

export function edmondsKarpRun() {
  const out = [];
  const cap = {}, f = {};
  FL_EDGES.forEach(([a, b, c]) => { cap[a + "-" + b] = c; f[a + "-" + b] = 0; });
  const edgesNow = () => FL_EDGES.map(([a, b, c]) => [a, b, f[a + "-" + b] + "/" + c]);
  const valueNow = () => FL_EDGES.filter(([a]) => a === "s").reduce((sum, [a, b]) => sum + f[a + "-" + b], 0);
  const snap = o => {
    const s = Object.assign({ edges: edgesNow(), state: {}, tags: {}, tree: [], cur: null, curEdge: null, vars: [], cond: "", line: null, banner: null, what: "", why: "" }, o);
    s.banner = cv(s.banner); s.what = cv(s.what); s.why = cv(s.why); s.cond = cv(s.cond);
    s.items = [{ id: "_", x: 0, y: 0, v: JSON.stringify([s.edges, s.tree, s.state, s.curEdge]), op: 1 }];
    out.push(s);
  };
  snap({ line: ["1", "2"], banner: "Start: all flyt er 0", what: "Hver kant har nå flyt 0 av kapasiteten sin. Labelen viser flyt/kapasitet.", why: "Vi øker flyten én sti om gangen, til det ikke finnes flere stier.", vars: [["flyt", 0, "v-m"]] });
  const restArcs = () => {
    const arcs = [];
    FL_EDGES.forEach(([a, b, c]) => {
      const k = a + "-" + b;
      if (c - f[k] > 0) arcs.push({ from: a, to: b, r: c - f[k], back: false, key: k });
      if (f[k] > 0) arcs.push({ from: b, to: a, r: f[k], back: true, key: k });
    });
    return arcs;
  };
  for (let runde = 1; ; runde++) {
    const arcs = restArcs();
    const forelder = { s: null }, besokt = new Set(["s"]), kø = ["s"];
    while (kø.length) {
      const u = kø.shift();
      for (const arc of arcs) {
        if (arc.from !== u || besokt.has(arc.to)) continue;
        besokt.add(arc.to); forelder[arc.to] = arc; kø.push(arc.to);
      }
    }
    if (!besokt.has("t")) {
      const state = {}; FL_NAMES.forEach(n => { state[n] = besokt.has(n) ? "b" : "w"; });
      const kutt = FL_EDGES.filter(([a, b]) => besokt.has(a) && !besokt.has(b)).map(([a, b]) => a + "–" + b);
      snap({ line: "3", state, cur: null, banner: "Ingen forøkende sti: vi er ferdige", cond: "Sti fra s til t? Nei", what: `Svart er noder som kan nås fra s i restnettet. Kantene fra svart til hvit er minimalt snitt: ${kutt.join(", ")}.`, why: `Maks-flyt er ${valueNow()}, og det er lik kapasiteten til det minimale snittet (maks-flyt/min-snitt-teoremet).`, vars: [["flyt", valueNow(), "v-m"]] });
      break;
    }
    const sti = []; let v = "t";
    while (v !== "s") { const arc = forelder[v]; sti.unshift(arc); v = arc.from; }
    const tre = sti.map(a => a.key);
    const navn = ["s", ...sti.map(a => a.to)].join(" → ");
    snap({ line: "3", tree: tre, banner: `Runde ${runde}: BFS finner stien ${navn}`, cond: "Sti fra s til t? Ja", what: "Stien følger kanter der det fortsatt er restkapasitet. En bakoverkant betyr at vi kan sende mindre tilbake.", why: "BFS gir stien med færrest kanter, så hver runde er rask.", vars: [["runde", runde, "v-i"]] });
    const delta = Math.min(...sti.map(a => a.r));
    snap({ line: "4", tree: tre, banner: `Flaskehalsen er ${delta}: den minste restkapasiteten på stien`, what: `Vi kan sende ${delta} enheter langs hele stien uten å bryte noen kapasitet.`, why: "Den minste restkapasiteten bestemmer hvor mye vi kan øke med.", vars: [["c_f(p)", delta, "v-n"]] });
    for (const arc of sti) {
      const k = arc.key;
      if (arc.back) f[k] -= delta; else f[k] += delta;
    }
    snap({ line: ["5", "6", "7", "8"], tree: tre, banner: `Øk flyten med ${delta} langs stien`, what: "Framoverkanter får mer flyt, og bakoverkanter får mindre flyt. Labelene er oppdatert.", why: `Maks-flyt er den totale flyten ut fra s. Nå er den ${valueNow()}.`, vars: [["flyt", valueNow(), "v-m"]] });
  }
  return out;
}
export const EK_STEPS = edmondsKarpRun();
// ---ENGINE-END

// ---- Tegning: alle simuleringer bruker faste noder og de samme fargene ----
export function FlowPanels({ st }) {
  // Venstre: flytnettet (flyt/kapasitet). Høyre: restnettet (restkapasitet, ↩ = bakoverkant).
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
      <div style={{ flex: "1 1 260px", minWidth: 0 }}>
        <div className="small" style={{ fontWeight: 800 }}>Flytnettet: flyt/kapasitet</div>
        <GraphBoard nodes={FA_NODES} edges={st.edgesF} directed fills={FA_FILLS} tree={st.treeF} rej={st.rejF} h={210} />
      </div>
      <div style={{ flex: "1 1 260px", minWidth: 0 }}>
        <div className="small" style={{ fontWeight: 800 }}>Restnettet: restkapasitet</div>
        <GraphBoard nodes={FA_NODES} edges={st.arcsR} directed fills={FA_FILLS} tree={st.treeR} h={210} />
      </div>
    </div>
  );
}

export function SimFlowBasics() {
  const steps = [
    { banner: "Flytnettet: kapasitet er en øvre grense", what: "Hver kant har en kapasitet, skrevet etter skråstreken. Flyten er tallet før skråstreken. Kilden s er turkis, sluket t er rosa.", why: "Kapasiteten er det største vi kan sende. Flyten skal aldri være større.", edgesF: FA_EDGES.map(([u, v, c]) => [u, v, "0/" + c]), treeF: [], rejF: [], state: {} },
    { banner: "Et eksempel på flyt: 1 enhet går s → a → b → t", what: "$f(s,a) = 1$, $f(a,b) = 1$, $f(b,t) = 1$. Hver verdi er mindre enn eller lik kapasiteten.", why: "Kapasitetsregelen: $0 \\leq f(u,v) \\leq c(u,v)$.", edgesF: [["s", "a", "1/2"], ["s", "b", "0/2"], ["a", "b", "1/1"], ["a", "t", "0/2"], ["b", "t", "1/2"]], treeF: ["s-a", "a-b", "b-t"], rejF: [], state: {} },
    { banner: "Flytbevaring i a: inn 1 = ut 1", what: "Inn i a: $f(s,a) = 1$. Ut fra a: $f(a,b) + f(a,t) = 1 + 0 = 1$. Det som kommer inn, går ut igjen.", why: "Unntak: s er kilden og t er sluket. Der er det ingen flytbevaring.", edgesF: [["s", "a", "1/2"], ["s", "b", "0/2"], ["a", "b", "1/1"], ["a", "t", "0/2"], ["b", "t", "1/2"]], treeF: [], rejF: [], state: { a: "g" } },
    { banner: "Flytverdien $|f| = 1$", what: "$|f|$ er det som går ut fra s: $f(s,a) + f(s,b) = 1 + 0 = 1$. Det må være det samme som det som kommer inn i t: $f(a,t) + f(b,t) = 0 + 1 = 1$.", why: "Maks-flyt-problemet er å finne en flyt der |f| er størst mulig.", edgesF: [["s", "a", "1/2"], ["s", "b", "0/2"], ["a", "b", "1/1"], ["a", "t", "0/2"], ["b", "t", "1/2"]], treeF: [], rejF: [], state: {} }
  ];
  return (
    <section data-sim="1" style={{ border: "1px solid var(--line)", borderRadius: 14, background: "var(--surface)", padding: 10, margin: "12px 0" }}>
      <b style={{ fontSize: 16 }}>Flyt, kapasitet og flytbevaring</b>
      <div className="small muted">Klikk gjennom stegene. Samme nettverk brukes i resten av forelesningen.</div>
      <SimSteps steps={steps} render={st => <GraphBoard nodes={FA_NODES} edges={st.edgesF} directed fills={FA_FILLS} tree={st.treeF} rej={st.rejF} state={st.state} h={230} />} />
    </section>
  );
}

// Enkel stegvisning for figurer som ikke har pseudokode.
export function SimSteps({ steps, render }) {
  const [i, setI] = React.useState(0);
  const st = steps[Math.min(i, steps.length - 1)];
  return (
    <div>
      <div className="banner" aria-live="polite" style={{ padding: "6px 12px", fontSize: 18, fontWeight: 700, margin: "6px 0" }}>{rt(st.banner)}</div>
      {render(st)}
      <div className="row" style={{ marginTop: 6, flexWrap: "wrap", gap: 6 }}>
        <button onClick={() => setI(0)} style={{ minHeight: 34 }}>⏮ Start på nytt</button>
        <button onClick={() => setI(Math.max(0, i - 1))} disabled={i === 0} style={{ minHeight: 34 }}>◀ Forrige steg</button>
        <button onClick={() => setI(Math.min(steps.length - 1, i + 1))} disabled={i >= steps.length - 1} style={{ minHeight: 34 }}>Neste steg ▶</button>
        <span className="counter">Steg {Math.min(i, steps.length - 1) + 1}/{steps.length}</span>
      </div>
      <div className="rule" style={{ marginTop: 6, fontSize: 14 }}><b>Hvorfor:</b> {rt(st.why)}</div>
      <div className="small" style={{ marginTop: 4 }}>{rt(st.what)}</div>
    </div>
  );
}

export function SimResidual() {
  return (
    <AlgoPlayer fit title="Flytnett og restnett side om side" steps={FA_FF_STEPS} codeLines={FF_A_CODE}
      legend={[[CL.ok, "Kant i forøkende sti (framover)"], [CL.bad, "Flyt som opphever (bakover, stiplet)"]]}
      intro={"Restnettet viser hvor mye vi fortsatt kan sende. Framover er c − f, og bakover er f. Begge panelene bruker samme sti."}
      varNotes={[["flyt", "total flyt ut fra s (grønn)"], ["c_f(p)", "flaskehalsen på stien (rosa)"], ["runde", "hvilken forøkende sti vi finner nå (blå)"]]}
      render={st => <FlowPanels st={st} />} />
  );
}

export function SimFFBad() {
  return (
    <AlgoPlayer fit title="Ford-Fulkerson med uheldige stivalg: 4 runder" steps={FA_FF_STEPS} codeLines={FF_A_CODE}
      legend={[[CL.ok, "Forøkende sti i restnettet"], [CL.bad, "Flyt som opphever (bakover)"]]}
      intro={"Ford-Fulkerson sier bare: finn en forøkende sti. Her er stiene valgt uheldig, og ikke de korteste. Det tar fire runder."}
      start={<div className="small">Kilde s, sluk t. Alle kanter har kapasitet 2, unntatt a → b som har 1.</div>}
      varNotes={[["flyt", "total flyt ut fra s (grønn)"], ["c_f(p)", "flaskehalsen på stien (rosa)"], ["runde", "hvilken forøkende sti vi finner nå (blå)"]]}
      render={st => <FlowPanels st={st} />} />
  );
}

export function SimEKA() {
  return (
    <AlgoPlayer fit title="Edmonds-Karp: korteste forøkende sti først: 2 runder" steps={FA_EK_STEPS} codeLines={EK_CODE}
      legend={[[CL.ok, "Forøkende sti i restnettet"], [CL.bad, "Flyt som opphever (bakover)"]]}
      intro={"BFS finner stien med færrest kanter. Her er det to kanter per sti, og den første runden sender 2 enheter."}
      start={<div className="small">Samme nettverk som i forrige simulering. Vi starter med null flyt.</div>}
      varNotes={[["flyt", "total flyt ut fra s (grønn)"], ["c_f(p)", "flaskehalsen på stien (rosa)"], ["runde", "hvilken forøkende sti vi finner nå (blå)"]]}
      render={st => <FlowPanels st={st} />} />
  );
}

export function SimEdmondsKarp() {
  return (
    <AlgoPlayer fit title="Edmonds-Karp på et større nett: maks-flyt 23" steps={EK_STEPS} codeLines={EK_CODE}
      legend={[[CL.ok, "Forøkende sti i restnettet"], [CL2.val, "Noder som kan nås fra s (i minimalt snitt)"]]}
      intro={"Vi vil sende så mye som mulig fra kilden s til sluket t. Vi finner en sti med restkapasitet, sender så mye vi kan langs den, og gjentar til det ikke finnes flere stier."}
      start={<div className="small">Kantene viser flyt/kapasitet. Kilden er s, og sluket er t. Vi starter med null flyt.</div>}
      varNotes={[["flyt", "total flyt ut fra s (grønn)"], ["c_f(p)", "flaskehalsen på stien (rosa)"], ["runde", "hvilken forøkende sti vi finner nå (blå)"]]}
      render={st => <GraphBoard nodes={FL_NODES} edges={st.edges} directed state={st.state} tree={st.tree} curEdge={st.curEdge} h={260} />} />
  );
}

export function SimMinCut() {
  const kjort = FA_EK_STEPS[FA_EK_STEPS.length - 1];
  const steps = [
    { banner: "Maks-flyten er 4", what: "Vi bruker den maksimale flyten fra Edmonds-Karp. Ingen forøkende sti finnes lenger.", why: "Vi skal finne det minste snittet, og sjekke at kapasiteten er lik flyten.", edgesF: kjort.edgesF, treeF: [], rejF: [], state: {} },
    { banner: "Snitt 1: S = {s}, T = {a, b, t}", what: "Kantene fra S til T er s → a og s → b. Kapasitet: $c(S,T) = 2 + 2 = 4$.", why: "Et snitt deler nodene i to mengder. Kapasiteten er summen av kantene fra S-siden til T-siden.", edgesF: kjort.edgesF, treeF: [], rejF: ["s-a", "s-b"], state: {} },
    { banner: "Snitt 2: S = {s, a, b}, T = {t}", what: "Kantene fra S til T er a → t og b → t. Kapasitet: $c(S,T) = 2 + 2 = 4$.", why: "Også dette snittet har kapasitet 4, så det er også et minimalt snitt.", edgesF: kjort.edgesF, treeF: [], rejF: ["a-t", "b-t"], state: { a: "b", b: "b" } },
    { banner: "Minimalt snitt = maks-flyt = 4", what: "Minste snittkapasitet er 4, og flyten er 4. Maks-flyt/min-snitt-teoremet: de er like.", why: "Flyten over et snitt kan ikke bli større enn kapasiteten. Når flyten er lik kapasiteten, er den maksimal.", edgesF: kjort.edgesF, treeF: [], rejF: [], state: { a: "b", b: "b" } }
  ];
  return (
    <section data-sim="1" style={{ border: "1px solid var(--line)", borderRadius: 14, background: "var(--surface)", padding: 10, margin: "12px 0" }}>
      <b style={{ fontSize: 16 }}>Minimalt snitt og kapasiteten</b>
      <div className="small muted">Svart: S-siden. Stiplet rød: kanter fra S til T. Kapasiteten til snittet er summen av disse kantene.</div>
      <SimSteps steps={steps} render={st => <GraphBoard nodes={FA_NODES} edges={st.edgesF} directed fills={FA_FILLS} tree={st.treeF} rej={st.rejF} state={st.state} h={230} />} />
    </section>
  );
}

// Bipartitt matching som flyt. Venstre noder L1–L3, høyre noder R1–R3.
export const BM_NODES = { s: [28, 130], L1: [110, 50], L2: [110, 130], L3: [110, 210], R1: [240, 50], R2: [240, 130], R3: [240, 210], t: [332, 130] };
export const BM_EDGES = [["L1", "R1"], ["L1", "R2"], ["L2", "R1"], ["L3", "R2"], ["L3", "R3"]];
export function SimBipMatch() {
  const net = [["s", "L1", 1], ["s", "L2", 1], ["s", "L3", 1], ["L1", "R1", 1], ["L1", "R2", 1], ["L2", "R1", 1], ["L3", "R2", 1], ["L3", "R3", 1], ["R1", "t", 1], ["R2", "t", 1], ["R3", "t", 1]];
  const f0 = e => e[0] + "-" + e[1];
  const med = (flow) => net.map(e => [e[0], e[1], (flow[f0(e)] || 0) + "/" + e[2]]);
  const greedy = { "s-L1": 1, "L1-R1": 1, "R1-t": 1, "s-L3": 1, "L3-R2": 1, "R2-t": 1 };
  const after = { "s-L1": 1, "s-L2": 1, "s-L3": 1, "L1-R2": 1, "L2-R1": 1, "L3-R3": 1, "R1-t": 1, "R2-t": 1, "R3-t": 1 };
  const steps = [
    { banner: "Bipartitt graf: venstre mot høyre", what: "Hver kant går fra en venstre node (L) til en høyre node (R). En matching er et sett kanter der ingen node er med to ganger.", why: "Oppgaven: finn flest mulige par, der hver node brukes høyst én gang.", edgesF: BM_EDGES.map(e => [e[0], e[1], undefined]), treeF: [], rejF: [], state: {} },
    { banner: "Legg til kilde s og sluk t", what: "Kilden s får kant til hver L-node, og hver R-node får kant til sluket t. Alle kapasiteter er 1, så hver node brukes bare én gang.", why: "Nå er det et flytnett, og maks-flyt kan brukes.", edgesF: net.map(e => [e[0], e[1], "0/" + e[2]]), treeF: [], rejF: [], state: {} },
    { banner: "En tilfeldig start gir 2 par", what: "Vi sender flyt langs s → L1 → R1 → t og s → L3 → R2 → t. Flyten er 2, og det er to par i matchingen.", why: "Dette er ikke maksimalt: L2 er ennå ikke matchet.", edgesF: med(greedy), treeF: ["s-L1", "L1-R1", "R1-t", "s-L3", "L3-R2", "R2-t"], rejF: [], state: {} },
    { banner: "En forøkende sti gir 1 enhet til", what: "Sti: s → L2 → R1 → L1 → R2 → L3 → R3 → t. Bakoverkantene R1 → L1 og R2 → L3 opphever flyt, så L1 og L3 mister sine par. Flaskehalsen er 1.", why: "Stien er en vei i restnettet fra s til t. Vi sender 1 enhet og oppdaterer alle kantene på stien.", edgesF: med(greedy), treeF: ["s-L2", "L2-R1", "L1-R2", "L3-R3", "R3-t"], rejF: ["L1-R1", "L3-R2"], state: {} },
    { banner: "Etter stien: flyten er 3", what: "Oppdatert flyt: s → L1, s → L2, s → L3 er alle fulle. Matchingen er L1–R2, L2–R1 og L3–R3. Flyten er 3.", why: "Hver L-node er nå matchet én gang, og det finnes ikke flere stier fra s.", edgesF: med(after), treeF: [], rejF: [], state: {} },
    { banner: "Matchingen: 3 par, og den er maksimal", what: "Kantene med flyt 1 mellom L og R er matchingen. Antallet par er maks-flyten, altså 3 = |f|. Det er ikke flere stier fra s, og alle L-nodene er fulle.", why: "Reduksjon: bipartitt matching er maks-flyt i nettet med kapasitet 1 overalt.", edgesF: med(after), treeF: [], rejF: [], state: {} }
  ];
  return (
    <section data-sim="1" style={{ border: "1px solid var(--line)", borderRadius: 14, background: "var(--surface)", padding: 10, margin: "12px 0" }}>
      <b style={{ fontSize: 16 }}>Bipartitt matching som maks-flyt</b>
      <div className="small muted">Venstre: L1–L3. Høyre: R1–R3. Grønn: forøkende sti. Stiplet rød: flyt som opphever.</div>
      <SimSteps steps={steps} render={st => <GraphBoard nodes={BM_NODES} edges={st.edgesF} directed fills={FA_FILLS} tree={st.treeF} rej={st.rejF} h={250} />} />
    </section>
  );
}

