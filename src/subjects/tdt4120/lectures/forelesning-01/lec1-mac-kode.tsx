// @ts-nocheck
// Mac-inspirert kodevindu for forelesning 1. Ny fil.
// Kodevinduet har mørk bakgrunn i begge temaer.
// Variabelfargene er de samme som i resten av forelesningen: i blå, j oransje, key lilla, A turkis, sum gul, n rosa.
import { medNotasjon } from "../../../../components/lesson/notation";
import * as React from "react";

// Lyse variabelfarger for mørk bakgrunn. Settes som CSS-variabler på vinduet, så de overstyrer lys modus.
export const WIN_VARS = {
  "--blue": "#7fb0ff",
  "--orange": "#ffb07a",
  "--purple": "#c4a7ff",
  "--teal": "#5ee0d2",
  "--amber": "#ffd27a",
  "--pink": "#ff8dc2",
  "--green": "#7ee69b",
  "--red": "#ff8f8f",
  "--fg": "#e8ecf4",
  "--muted": "#8c94a8"
};

// Fargene som brukes for variabler i koden og i resten av forelesningen.
export const VAR_COLOR = {
  i: "var(--blue)",
  j: "var(--orange)",
  key: "var(--purple)",
  A: "var(--teal)",
  sum: "var(--amber)",
  n: "var(--pink)",
  m: "var(--amber)",
  x: "var(--green)"
};

const KEYWORDS = new Set(["for", "to", "while", "and", "if", "else", "return", "do", "then", "or", "not"]);

// Deler teksten i ord og tegn, og gir variabler sin farge og nøkkelord fet skrift.
export function colorWin(text, map = VAR_COLOR) {
  return medNotasjon(String(text),
    (tekst, key) => <React.Fragment key={key}>{colorWinBit(tekst, map)}</React.Fragment>,
    (symbol, helt) => (map[helt] || map[symbol] ? { color: map[helt] || map[symbol], fontWeight: 600 } : undefined));
}
function colorWinBit(text, map) {
  const parts = String(text).match(/[A-Za-z_]+|\s+|[^A-Za-z_\s]/g) || [];
  return parts.map((p, k) => {
    if (KEYWORDS.has(p)) return <span key={k} style={{ fontWeight: 600, color: "var(--fg)" }}>{p}</span>;
    if (map[p]) return <span key={k} style={{ color: map[p], fontWeight: 600 }}>{p}</span>;
    return <span key={k}>{p}</span>;
  });
}

const dot = color => ({ width: 12, height: 12, borderRadius: "50%", background: color, display: "inline-block", flex: "0 0 auto" });

// lines: [{ n, ln, t, hdr? }]. active: linjenumre som utføres nå. next: [{ n, c: "ja" | "nei", tag }] for neste hopp.
export function MacKode({ lines, active: activeIn, next: nextIn, title = "Pseudokode", maxH = 300, varColors, winVars, codeFont = 15, lineH = 1.6 }) {
  // null er tillatt (simuleringen sender null når steget ikke har neste hopp).
  const active = activeIn || [];
  const next = nextIn || [];
  const boxRef = React.useRef(null);
  const actKey = active.map(String).join(",") + "|" + next.map(x => String(x.n)).join(",");
  React.useEffect(() => {
    const box = boxRef.current;
    if (!box) return;
    const el = box.querySelector('[data-active="1"]');
    if (!el) return;
    box.scrollTop = Math.max(0, el.offsetTop - box.clientHeight / 2 + el.offsetHeight / 2);
  }, [actKey]);
  return (
    <div style={{ ...WIN_VARS, ...(winVars || {}), borderRadius: 14, overflow: "hidden", background: "#1b1f2c", border: "1px solid #2c3245", color: "var(--fg)" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "8px 12px", background: "#2a3044", borderBottom: "1px solid #343b52" }}>
        <span style={dot("#ff5f57")} aria-hidden="true" />
        <span style={dot("#febc2e")} aria-hidden="true" />
        <span style={dot("#28c840")} aria-hidden="true" />
        <span style={{ flex: 1, textAlign: "center", fontSize: 13, fontWeight: 600, color: "#c9cfdd", marginRight: 44 }}>{title}</span>
      </div>
      <div ref={boxRef} style={{ maxHeight: maxH, overflow: "auto", padding: "6px 0", fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace", fontSize: codeFont }}>
        {lines.map((l, k) => {
          if (l.hdr) return <div key={k} style={{ padding: "3px 12px 5px", fontWeight: 600, color: "var(--muted)" }}>{l.t}</div>;
          const on = active.some(a => String(a) === String(l.n));
          const nx = next.find(x => String(x.n) === String(l.n));
          const bg = on ? "rgba(250, 204, 21, 0.22)" : nx ? (nx.c === "ja" ? "rgba(34, 197, 94, 0.18)" : "rgba(248, 113, 113, 0.18)") : "transparent";
          const edge = on ? "#facc15" : nx ? (nx.c === "ja" ? "#22c55e" : "#f87171") : "transparent";
          return (
            <div key={k} data-active={on ? "1" : undefined} style={{ background: bg, borderLeft: "4px solid " + edge, fontWeight: on ? 600 : 400, lineHeight: lineH }}>
              <div style={{ display: "flex" }}>
                <span style={{ width: 34, flex: "0 0 34px", textAlign: "right", paddingRight: 12, color: on ? "#e5e7eb" : "#8b93a7", userSelect: "none" }}>{l.ln !== undefined ? l.ln : l.n}</span>
                <span style={{ whiteSpace: "pre" }}>{colorWin(l.t, varColors || VAR_COLOR)}</span>
              </div>
              {nx && <div style={{ paddingLeft: 46, fontSize: 13, color: nx.c === "ja" ? "#86efac" : "#fca5a5" }}>→ {nx.tag || (nx.c === "ja" ? "sant" : "usant")}</div>}
            </div>
          );
        })}
      </div>
    </div>
  );
}
