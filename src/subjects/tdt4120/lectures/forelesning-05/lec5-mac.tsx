// @ts-nocheck
// Mac-kodevindu for forelesning 5. Samme utseende som forelesning 1 (MacKode), men lange linjer brytes over flere linjer
// i stedet for å kuttes. Linjenumrene og den aktive linjen er de samme, og hele pseudokoden vises uten intern scrolling.
import * as React from "react";
import { WIN_VARS, colorWin } from "../forelesning-01/lec1-mac-kode";
import { VCODE, WIN5 } from "./lec5-farger";

// Farger variabler i kodelinjen, men ikke tekst i anførselstegn (for eksempel feilmeldinger som «key» i en streng).
function colorCode(text, map) {
  return String(text).split(/("[^"]*")/).map((seg, k) => (seg.length >= 2 && seg[0] === '"' && seg[seg.length - 1] === '"')
    ? <span key={k}>{seg}</span>
    : <React.Fragment key={k}>{colorWin(seg, map)}</React.Fragment>);
}

const dot = color => ({ width: 12, height: 12, borderRadius: "50%", background: color, display: "inline-block", flex: "0 0 auto" });

export function Mac5({ lines, active: activeIn, next: nextIn, title = "Pseudokode", varColors = VCODE, winVars = WIN5, codeFont = 15, lineHeight = 1.6 }) {
  const active = (activeIn || []).map(String);
  const next = nextIn || [];
  return (
    <div style={{ ...WIN_VARS, ...winVars, borderRadius: 14, overflow: "hidden", background: "#1b1f2c", border: "1px solid #2c3245", color: "var(--fg)" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "8px 12px", background: "#2a3044", borderBottom: "1px solid #343b52" }}>
        <span style={dot("#ff5f57")} aria-hidden="true" />
        <span style={dot("#febc2e")} aria-hidden="true" />
        <span style={dot("#28c840")} aria-hidden="true" />
        <span style={{ flex: 1, textAlign: "center", fontSize: 13, fontWeight: 700, color: "#c9cfdd", marginRight: 44 }}>{title}</span>
      </div>
      <div style={{ padding: "6px 0", fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace", fontSize: codeFont }}>
        {lines.map((l, k) => {
          if (l.hdr) return <div key={k} style={{ padding: "3px 12px 5px", fontWeight: 800, color: "var(--muted)" }}>{l.t}</div>;
          const on = active.includes(String(l.n));
          const nx = next.find(x => String(x.n) === String(l.n));
          const bg = on ? "rgba(250, 204, 21, 0.22)" : nx ? (nx.c === "ja" ? "rgba(34, 197, 94, 0.18)" : "rgba(248, 113, 113, 0.18)") : "transparent";
          const edge = on ? "#facc15" : nx ? (nx.c === "ja" ? "#22c55e" : "#f87171") : "transparent";
          return (
            <div key={k} data-active={on ? "1" : undefined} style={{ background: bg, borderLeft: "4px solid " + edge, fontWeight: on ? 800 : 400, lineHeight }}>
              <div style={{ display: "flex", alignItems: "flex-start" }}>
                <span style={{ width: 34, flex: "0 0 34px", textAlign: "right", paddingRight: 12, color: on ? "#c9cfdd" : "var(--muted)", userSelect: "none" }}>{l.ln !== undefined ? l.ln : l.n}</span>
                <span style={{ whiteSpace: "pre-wrap", overflowWrap: "anywhere", paddingRight: 10 }}>{colorCode(l.t, varColors)}</span>
              </div>
              {nx && <div style={{ paddingLeft: 46, fontSize: 13, color: nx.c === "ja" ? "#86efac" : "#fca5a5" }}>→ {nx.tag || (nx.c === "ja" ? "sant" : "usant")}</div>}
            </div>
          );
        })}
      </div>
    </div>
  );
}
