// Migrert fra TDT4120-artifacten (13-felles-datastruktur-spiller.jsx). Se docs/tdt4120-forelesninger.md.
// @ts-nocheck: migrert fra artifacten og ikke typet ennå. Fjernes når filen typesettes.
import * as React from "react";
import { Pseudo, Vars, rt, useStepper } from "./felles-komponenter";
import { VizLegend } from "./felles-algoritmevisualisering";

// ---------- Gjenbrukbar spiller for datastrukturer (samme oppsett som algoritmevisualiseringene) ----------
// steps: liste med tilstander. render(st) tegner stadiet. st har: what, why, cond, banner, vars, line, counters.
export function DsPlayer({ steps, render, title, legend, codeLines }) {
  const s = useStepper(steps.length, 1100);
  const st = steps[s.i];
  return (
    <div className="viz-wrap">
      <div className="viz-head">
        <b className="viz-title">{title}</b>
        <span className="counter">Steg {s.i + 1} av {s.total}</span>
      </div>
      {legend && <VizLegend items={legend} />}
      <div className="viz-main">
        <div className="viz-left">
          <div className="banner" aria-live="polite">{st.banner ? rt(st.banner) : <span className="muted">&nbsp;</span>}</div>
          <div className="stage-scroll">{render(st)}</div>
          {st.counters && (
            <div className="counters">
              {st.counters.map((c, k) => <span key={k}>{c[0]} <b style={{ color: c[2] || "var(--fg)" }}>{c[1]}</b></span>)}
            </div>
          )}
        </div>
        <div className="viz-right">
          {codeLines && (
            <div className="box">
              <h5>Pseudokode</h5>
              <Pseudo lines={codeLines} active={st.line ? [st.line] : []} />
              <div className="small" style={{ marginTop: 4, minHeight: 34 }}>
                {st.line && codeLines.find(l => l.n === st.line) ? <span><b className="c-amber">Linje {st.line}:</b> {rt(codeLines.find(l => l.n === st.line).m)}</span> : <span className="muted">Ingen linje er aktiv nå.</span>}
              </div>
            </div>
          )}
          <div className="box"><h5>Variablene nå</h5><Vars items={st.vars || []} /></div>
        </div>
      </div>
      <div className="viz-under">
        <div className="box viz-now"><h5>Hva skjer akkurat nå?</h5><div>{rt(st.what)}</div></div>
        <div className="box"><h5>Hvorfor?</h5><div>{rt(st.why)}</div></div>
        {st.cond && <div className="box"><h5>Betingelsen</h5><div>{rt(st.cond)}</div></div>}
      </div>
      <div className="viz-controls">
        <button onClick={s.reset}>⏮ Start på nytt</button>
        <button onClick={s.prev} disabled={s.i === 0}>◀ Forrige</button>
        {s.playing ? <button onClick={s.pause}>⏸ Pause</button> : <button className="primary" onClick={s.play}>▶ Start</button>}
        <button onClick={s.next} disabled={s.i >= s.total - 1}>Neste ▶</button>
      </div>
    </div>
  );
}

// ---------- Stakk (LIFO) ----------
export const STACK_CODE = [
  { n: 1, t: "PUSH(S, x)", m: "Legg x på toppen av stakken." },
  { n: 2, t: "  S.top = S.top + 1", m: "Flytt toppen ett steg opp." },
  { n: 3, t: "  S[S.top] = x", m: "Skriv x på den nye toppen." },
  { n: 4, t: "POP(S)", m: "Ta av det øverste elementet." },
  { n: 5, t: "  if STACK-EMPTY(S)", m: "Sjekk først: er stakken tom?" },
  { n: 6, t: "  S.top = S.top - 1", m: "Fjern toppen (ett steg ned)." },
  { n: 7, t: "  return S[S.top + 1]", m: "Returner elementet som var øverst." }
];
export function stackSteps() {
  const out = [];
  let items = [];
  const snap = (o) => out.push(Object.assign({ items: items.slice(), banner: null, vars: [["top", items.length, "v-n"]], line: null, cond: "", what: "", why: "", counters: null }, o));
  snap({ what: "Stakken er tom. Den har ingen elementer.", why: "En stakk fungerer som en stabel med tallerkener: det du legger sist på, tar du først av (LIFO: last in, first out)." });
  const ops = [["push", 3], ["push", 7], ["pop"], ["push", 1], ["pop"], ["pop"], ["pop"]];
  ops.forEach(op => {
    if (op[0] === "push") {
      items.push(op[1]);
      snap({ line: 2, banner: `PUSH(S, ${op[1]})`, what: `Legg {{moved:${op[1]}}} på toppen av stakken.`, why: `Push legger alltid elementet øverst, oppå det som var der før.` });
    } else if (items.length === 0) {
      snap({ line: 5, banner: "STACK-EMPTY(S) er sann  →  ingen POP", cond: "Stakken er tom, så det finnes ikke noe å ta av.", what: "Vi kan ikke ta av noe fra en tom stakk.", why: "Derfor sjekker vi STACK-EMPTY før POP. Ellers ville vi prøve å lese et element som ikke finnes." });
    } else {
      const v = items.pop();
      snap({ line: 6, banner: `POP(S)  →  {{moved:${v}}}`, what: `Ta av det øverste elementet, {{moved:${v}}}.`, why: "POP returnerer det som ligger øverst, og fjerner det. Det er det siste som ble lagt inn." });
    }
  });
  return out;
}
export const STACK_STEPS = stackSteps();
export function StackRender({ st }) {
  const rows = 5;
  return (
    <div className="ds-col" aria-label="Stakk">
      {Array.from({ length: rows }, (_, k) => {
        const idx = rows - 1 - k;
        const v = st.items[idx];
        const isTop = idx === st.items.length - 1;
        return (
          <div key={k} className="ds-row">
            <span className="ds-idx">{idx + 1}</span>
            {v !== undefined
              ? <span className={"vb " + (isTop ? "r-cmp" : "r-sorted")} style={{ minWidth: 60, height: 44, fontSize: "1.25rem" }}>{v}</span>
              : <span className="ds-empty">ledig</span>}
            {isTop && <span className="c-purple" style={{ fontWeight: 800 }}>← top</span>}
          </div>
        );
      })}
    </div>
  );
}

// ---------- Kø (FIFO) som sirkulær tabell ----------
export const Q_N = 10;
export const QUEUE_CODE = [
  { n: 1, t: "ENQUEUE(Q, x)", m: "Legg x bakerst i køen." },
  { n: 2, t: "  Q[Q.tail] = x", m: "Skriv x der tail peker." },
  { n: 3, t: "  if Q.tail == Q.length", m: "Sjekk: er tail på slutten av tabellen?" },
  { n: 4, t: "    Q.tail = 1", m: "Ja: hopp tilbake til plass 1 (sirkelen lukkes)." },
  { n: 5, t: "  else Q.tail = Q.tail + 1", m: "Nei: flytt tail ett steg til høyre." },
  { n: 6, t: "DEQUEUE(Q)", m: "Ta ut elementet ved head." },
  { n: 7, t: "  x = Q[Q.head]", m: "Les elementet på plass head." },
  { n: 8, t: "  if Q.head == Q.length", m: "Sjekk: er head på slutten av tabellen?" },
  { n: 9, t: "    Q.head = 1", m: "Ja: hopp tilbake til plass 1." },
  { n: 10, t: "  else Q.head = Q.head + 1; return x", m: "Nei: flytt head ett steg til høyre, og returner x." }
];
export function queueSteps() {
  const out = [];
  const Q = Array(Q_N).fill(null);
  let head = 1, tail = 2;
  const snap = (o) => out.push(Object.assign({ Q: Q.slice(), head, tail, write: null, banner: null, vars: [["head", head, "v-j"], ["tail", tail, "v-i"]], line: null, cond: "", what: "", why: "", counters: null }, o));
  snap({ what: `Køen har ${Q_N} plasser og er tom. Oppgaven starter med head = 1 og tail = 2.`, why: "Vi bruker en tabell som en sirkel. Når vi kommer til slutten, starter vi igjen fra begynnelsen. Derfor heter den sirkulær kø." });
  const enqueue = (x) => {
    snap({ line: 2, banner: `ENQUEUE(Q, ${x})`, write: tail, what: `Skriv {{moved:${x}}} på plass tail = ${tail}.`, why: "Nye elementer legges bakerst, på plassen tail peker på." });
    Q[tail - 1] = x;
    const atEnd = tail === Q_N;
    snap({ line: 3, write: tail, cond: `tail == Q.length: ${tail} == ${Q_N} er ${atEnd ? "sant" : "usant"}.`, what: atEnd ? "tail er på slutten, så vi hopper tilbake til plass 1." : `tail er ikke på slutten, så vi flytter tail ett steg til høyre.`, why: "Når tail er på slutten, må den begynne på nytt fra starten. Ellers ville vi gå utenfor tabellen." });
    if (atEnd) { tail = 1; snap({ line: 4, write: null, what: "tail = 1. Køen er sirkulær.", why: "Plass 1 er nå ledig etter at køen har hoppet tilbake." }); }
    else { tail = tail + 1; snap({ line: 5, write: null, what: `tail = tail + 1 = ${tail}.`, why: "tail peker nå på neste ledige plass." }); }
  };
  enqueue(1);
  enqueue(2);
  head = 9; snap({ what: "Oppgaven setter head = 9. Dette er en ren tilordning, så ingen elementer flyttes.", why: "Vi bruker dette for å vise hva som skjer når tail hopper tilbake til starten." });
  tail = 10; snap({ what: "Oppgaven setter tail = 10. Nå er tail på den siste plassen.", why: "Neste innsetting må skrive på plass 10, og deretter hoppe tilbake til plass 1." });
  enqueue(3);
  enqueue(4);
  // Egen demonstrasjon av DEQUEUE på en tom kø (øving 2a, spørsmål 9): head flytter seg, elementet fjernes.
  for (let k = 0; k < Q_N; k++) Q[k] = null;
  head = 1; tail = 1;
  snap({ what: "Ny, tom kø til DEQUEUE-demonstrasjonen. head = 1 og tail = 1.", why: "Her ser vi bare på DEQUEUE: head flytter seg, og elementet fjernes fra køen." });
  enqueue(5);
  enqueue(6);
  enqueue(7);
  const dequeue = () => {
    const x = Q[head - 1];
    snap({ line: 7, write: null, read: head, banner: `DEQUEUE(Q)  →  ${x}`, what: `Les elementet ${x} på plass head = ${head}.`, why: "Dequeue tar alltid ut elementet der head peker, altså det som kom inn først." });
    Q[head - 1] = null;
    const atEnd = head === Q_N;
    snap({ line: 8, cond: `head == Q.length: ${head} == ${Q_N} er ${atEnd ? "sant" : "usant"}.`, what: atEnd ? "head er på slutten, så vi hopper tilbake til plass 1." : "head er ikke på slutten, så vi flytter head ett steg til høyre.", why: "Plassen er nå ledig i køen. Verdien kan stå igjen i minnet, men den er ikke lenger en del av køen." });
    head = atEnd ? 1 : head + 1;
    snap({ line: 10, what: `${x} er fjernet. head = ${head}.`, why: "Den neste DEQUEUE vil ta ut elementet på den nye head-plassen.", banner: `Returnert: ${x}` });
  };
  dequeue();
  dequeue();
  snap({ write: null, what: "Ferdig. Q[1] = 4, Q[2] = 1, Q[3] = 2 og Q[10] = 3.", why: "Tallene står i den rekkefølgen de ble satt inn, men det første er nå på plass 1 fordi køen sirkulerer." });
  return out;
}
export const QUEUE_STEPS = queueSteps();
export function QueueRender({ st }) {
  return (
    <div className="ds-wrap">
      <div className="ds-cells">
        {st.Q.map((v, k) => {
          const idx = k + 1;
          const isWrite = st.write === idx;
          return (
            <div key={k} className="ds-cell-wrap">
              <div className="ds-ptrs">
                {st.head === idx && <span className="c-blue">head</span>}
                {st.tail === idx && <span className="c-purple">tail</span>}
              </div>
              <div className={"vb " + (isWrite ? "r-moved" : v !== null ? "r-sorted" : "r-unseen")} style={{ minWidth: 52, height: 52, fontSize: "1.25rem" }}>
                {v === null ? "" : v}
              </div>
              <div className="ds-idx">{idx}</div>
            </div>
          );
        })}
      </div>
      <p className="small muted" style={{ marginTop: 6 }}>Plass 1 til 10 er en sirkel. Når tail er på plass 10 og får et nytt element, hopper den tilbake til plass 1.</p>
    </div>
  );
}

// ---------- Lenket liste ----------
export const LIST_CODE = [
  { n: 1, t: "LIST-PREPEND(L, x)", m: "Sett x først i listen." },
  { n: 2, t: "  x.next = L.head", m: "x peker på dagens første node." },
  { n: 3, t: "  L.head = x", m: "Listen starter nå med x." },
  { n: 4, t: "LIST-SEARCH(L, k)", m: "Finn noden med nøkkelen k." },
  { n: 5, t: "  x = L.head", m: "Start på den første noden." },
  { n: 6, t: "  while x != NIL and x.key != k", m: "Fortsett så lenge vi ikke har funnet k, og det finnes flere noder." },
  { n: 7, t: "    x = x.next", m: "Gå til neste node." },
  { n: 8, t: "LIST-DELETE(L, x)", m: "Fjern noden x. Vi har pekeren x, så vi trenger ikke søke. Dobbel-lenket liste: x.prev finnes." },
  { n: 9, t: "  x.prev.next = x.next", m: "Forgjengeren peker nå over x." },
  { n: 10, t: "  x.next.prev = x.prev", m: "Etterfølgeren peker tilbake til forgjengeren." }
];
export function listSteps() {
  const out = [];
  let order = [0, 1, 2];
  const val = { 0: 4, 1: 9, 2: 1, 3: 7 };
  const snap = (o) => out.push(Object.assign({ order: order.slice(), val, cur: null, found: null, banner: null, vars: [["head", order.length ? val[order[0]] : null, "v-j"], ["x", null, "v-i"]], line: null, cond: "", what: "", why: "", counters: null }, o));
  snap({ what: "Listen har tre noder: 4, 9 og 1. Hver node har en nøkkel og en peker til neste node.", why: "Vi kjenner bare head. Resten av listen finner vi ved å følge pekerne fra node til node." });
  order = [3, 0, 1, 2];
  snap({ line: 2, cur: 3, banner: "LIST-INSERT(L, 7)", vars: [["head", 7, "v-j"], ["x", 7, "v-i"]], what: "Den nye noden 7 peker på dagens første node, 4.", why: "Vi trenger ikke flytte noen andre noder. Å sette inn først krever bare to pekeroppdateringer." });
  snap({ line: 3, cur: 3, what: "head peker nå på 7. Innsettingen er ferdig.", why: "Innsetting først tar konstant tid, uavhengig av hvor mange noder listen har." , counters: [["Kostnad:", "O(1)", "var(--green)"]] });
  snap({ line: 5, cur: null, banner: "LIST-SEARCH(L, 1)", vars: [["head", 7, "v-j"], ["x", 7, "v-i"]], what: "Vi leter etter 1. Vi starter på den første noden, 7.", why: "Hver node må sjekkes etter tur, fordi det ikke finnes noen snarvei i en lenket liste." });
  let found = false;
  for (const id of order) {
    snap({ line: 6, cur: id, cond: `x.key != 1: ${val[id]} != 1 er ${val[id] !== 1 ? "sant" : "usant"}.`, vars: [["head", 7, "v-j"], ["x", val[id], "v-i"]], what: val[id] !== 1 ? `${val[id]} er ikke 1. Vi går videre til neste node.` : `${val[id]} er 1. Vi har funnet det vi leter etter.`, why: val[id] !== 1 ? "Søket må følge pekere, så vi kan bare gå til neste node." : "Når nøkkelen stemmer, returnerer vi noden." });
    if (val[id] === 1) { found = true; snap({ line: 4, cur: id, found: true, banner: "Fant 1", what: "Søket returnerer noden med nøkkel 1.", why: "Søk i en lenket liste tar O(n) i verste tilfelle, fordi vi må gå gjennom listen." , counters: [["Noder sjekket:", order.indexOf(id) + 1, "var(--purple)"]] }); break; }
    snap({ line: 7, cur: null, vars: [["head", 7, "v-j"], ["x", null, "v-i"]], what: "Gå til neste node.", why: "x.next gir oss adressen til neste node i listen." });
  }
  order = [3, 0, 2];
  snap({ line: 9, cur: 1, banner: "LIST-DELETE: fjern 9", vars: [["head", 7, "v-j"], ["x", 9, "v-i"]], what: "Vi har pekeren til noden 9 og x.prev, som er 4. 4 peker nå direkte på 1.", why: "I en dobbel-lenket liste har vi x.prev, så sletting er O(1). I en enkel-lenket liste må vi først søke etter forgjengeren, som er O(n)." , counters: [["Kostnad:", "O(1)", "var(--green)"]] });
  return out;
}
export const LIST_STEPS = listSteps();
export function ListRender({ st }) {
  return (
    <div className="ds-wrap">
      <div className="ds-list">
        <span className="ds-head">head →</span>
        {st.order.map((id, k) => (
          <React.Fragment key={id}>
            <div className={"vb " + (st.cur === id ? (st.found ? "r-moved" : "r-cmp") : "r-sorted")} style={{ minWidth: 56, height: 52, fontSize: "1.3rem" }}>{st.val[id]}</div>
            {k < st.order.length - 1 ? <span className="ds-arrow">→</span> : <span className="ds-arrow">→ NIL</span>}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}

// ---------- Hashtabell med kjeding ----------
export const HASH_M = 5;
export const HASH_CODE = [
  { n: 1, t: "h = k mod m", m: "Regn ut hvilken bøtte nøkkelen hører til." },
  { n: 2, t: "CHAINED-HASH-INSERT(T, x)", m: "Sett x først i kjeden i bøtte h." },
  { n: 3, t: "  insert x at the head of T[h]", m: "Kjeden vokser fra venstre: den nyeste står først." }
];
export function hashSteps() {
  const out = [];
  const chains = Array.from({ length: HASH_M }, () => []);
  const keys = [12, 7, 22, 3, 17, 9];
  const snap = (o) => out.push(Object.assign({ chains: chains.map(c => c.slice()), hl: null, banner: null, vars: [["k", null, "v-key"], ["h", null, "v-i"]], line: null, cond: "", what: "", why: "", counters: null }, o));
  snap({ what: `Hashtabellen har ${HASH_M} bøtter. Hver bøtte er en lenket kjede av nøkler.`, why: "Hashfunksjonen h(k) = k mod m velger bøtte. Da vet vi hvor vi skal lete etter nøkkelen senere." });
  let coll = 0;
  keys.forEach(k => {
    const h = k % HASH_M;
    snap({ line: 1, banner: `h(${k}) = ${k} mod ${HASH_M} = ${h}`, vars: [["k", k, "v-key"], ["h", h, "v-i"]], what: `Nøkkelen ${k} havner i bøtte ${h}.`, why: "mod gir en rest mellom 0 og m − 1, så nøkkelen havner alltid i en av bøttene." });
    const before = chains[h].length;
    if (before > 0) coll++;
    chains[h].unshift(k);
    snap({ line: 2, hl: { b: h, k }, banner: `Sett ${k} først i bøtte ${h}`, vars: [["k", k, "v-key"], ["h", h, "v-i"]], what: before > 0 ? `Bøtte ${h} var ikke tom. Vi setter ${k} først i kjeden, foran ${chains[h][1]}.` : `Bøtte ${h} var tom, så ${k} blir det eneste elementet.`, why: before > 0 ? `Dette kalles en kollisjon. To nøkler med samme h-verdi legges i samme kjede.` : "Ingen kollisjon: plassen var ledig.", cond: before > 0 ? `Kollisjon: bøtte ${h} hadde ${before} element fra før.` : "", counters: [["Kollisjoner:", coll, "var(--red)"]] });
  });
  snap({ hl: null, what: "Ferdig. Alle seks nøkler er satt inn.", why: "Søk etter en nøkkel krever bare å gå gjennom én kjede, ikke hele tabellen. Lange kjeder gjør søket tregere." });
  return out;
}
export const HASH_STEPS = hashSteps();
export function HashRender({ st }) {
  return (
    <div className="ds-hash">
      {st.chains.map((ch, b) => (
        <div key={b} className="ds-hrow">
          <span className="ds-hlabel">h = {b}</span>
          {ch.length === 0 && <span className="ds-empty">tom</span>}
          {ch.map((k, q) => (
            <React.Fragment key={q}>
              <span className={"vb " + (st.hl && st.hl.b === b && st.hl.k === k ? "r-cmp" : "r-sorted")} style={{ minWidth: 48, height: 40, fontSize: "1.15rem" }}>{k}</span>
              {q < ch.length - 1 && <span className="ds-arrow">→</span>}
            </React.Fragment>
          ))}
        </div>
      ))}
    </div>
  );
}

// ---------- Dynamisk tabell (tabelldobling) ----------
export const DYN_CODE = [
  { n: 1, t: "TABLE-INSERT(T, x)", m: "Sett x inn i tabellen." },
  { n: 2, t: "  if num == size", m: "Sjekk: er tabellen full?" },
  { n: 3, t: "    lag ny tabell med plass til 2·size; kopier", m: "Full: lag en dobbelt så stor tabell og kopier alle elementene." },
  { n: 4, t: "    size = 2·size", m: "Oppdater størrelsen." },
  { n: 5, t: "  T[num + 1] = x; num = num + 1", m: "Sett x inn på neste ledige plass." }
];
export function dynSteps() {
  const out = [];
  let size = 1, num = 0, arr = [];
  let cum = 0;
  const snap = (o) => out.push(Object.assign({ size, num, arr: arr.slice(), banner: null, vars: [["size", size, "v-n"], ["num", num, "v-i"]], line: null, cond: "", what: "", why: "", counters: [["Totalt:", cum, "var(--fg)"]], copy: null }, o));
  snap({ what: "Tabellen har størrelse 1 og ingen elementer.", why: "Vi må vite størrelsen for å vite når tabellen er full. Ved full tabell må vi lage en ny." });
  for (let i = 1; i <= 9; i++) {
    let cost = 1;
    if (num === size) {
      const copyCost = num;
      snap({ line: 2, banner: `Tabellen er full: ${num} = ${size}`, cond: `num == size: ${num} == ${size} er sant.`, what: `Tabellen er full. Vi lager en ny tabell med plass til ${2 * size} og kopierer de ${num} elementene.`, why: "Vi kan ikke utvide en array på stedet, så vi må lage en ny og kopiere over." });
      size = 2 * size;
      arr = arr.concat(Array(size - arr.length).fill(null));
      cost += copyCost;
      snap({ line: 4, copy: true, what: `Kopiering: ${copyCost} elementer er flyttet. Ny størrelse er ${size}.`, why: `Kopieringen koster ${copyCost}, fordi hvert gammelt element må flyttes. Vi betaler for det nå.` });
    }
    arr[num] = i;
    num = num + 1;
    cum += cost;
    snap({ line: 5, banner: `Sett inn ${i}`, what: `Sett ${i} inn på plass ${num}. Denne innsettingen kostet ${cost}.`, why: "Vanlig innsetting koster 1. Med kopiering blir kostnaden høyere den ene gangen.", counters: [["Denne:", cost, "var(--purple)"], ["Totalt:", cum, "var(--fg)"], ["Gjennomsnitt:", (cum / i).toFixed(2), "var(--green)"]] });
  }
  snap({ what: `Ferdig. 9 innsettinger kostet ${cum} til sammen. Det gir ${(cum / 9).toFixed(2)} per innsetting i gjennomsnitt.`, why: "Gjennomsnittet per innsetting er under 3, selv om enkelte innsettinger er dyre. Det er amortisert analyse.", counters: [["Totalt:", cum, "var(--fg)"], ["Gjennomsnitt:", (cum / 9).toFixed(2), "var(--green)"]] });
  return out;
}
export const DYN_STEPS = dynSteps();
export function DynRender({ st }) {
  return (
    <div className="ds-wrap">
      <div className="ds-cells">
        {Array.from({ length: st.size }, (_, k) => {
          const v = st.arr[k];
          const filled = k < st.num;
          return (
            <div key={k} className="ds-cell-wrap">
              <div className="ds-ptrs">{k === st.num - 1 && st.num > 0 ? <span className="c-purple">sist</span> : null}</div>
              <div className={"vb " + (st.copy && filled ? "r-moved" : filled ? "r-sorted" : "r-unseen")} style={{ minWidth: 46, height: 46, fontSize: "1.15rem" }}>{filled ? v : ""}</div>
              <div className="ds-idx">{k + 1}</div>
            </div>
          );
        })}
      </div>
      <p className="small muted" style={{ marginTop: 6 }}>Størrelse {st.size} · elementer {st.num}. Tomme plasser er ledige.</p>
    </div>
  );
}

