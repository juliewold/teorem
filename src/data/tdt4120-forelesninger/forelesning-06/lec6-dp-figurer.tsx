// @ts-nocheck
import * as React from "react";

// ---------- Felles figurer for dynamisk programmering (forelesning 6) ----------
// Fargeroller, samme i stavkapping, LCS og ryggsekk:
//   aktiv celle (beregnes nå): lilla, som key/pivot
//   celle som leses (sammenlignes): oransje, som sammenlignede elementer
//   valgt beste (vinneren i en maks-sammenligning): grønn
//   i (rad): stiplet blå ramme rundt indeksen. j (kolonne): stiplet oransje ramme rundt indeksen
//   pil for valg (b): sky-blå
//   tom celle: stiplet grå ramme uten tall. Celle med verdien 0: svart ramme med tallet 0.
export const DPC = {
  act: "#a855f7", actBg: "#f3e8ff",
  read: "#ea580c", readBg: "#fff7ed",
  win: "#16a34a", winBg: "#dcfce7",
  ptr: "#0284c7",
  idle: "#94a3b8",
  bi: "#2563eb", bj: "#ea580c",
  band: "rgba(37, 99, 235, 0.06)", bandJ: "rgba(234, 88, 12, 0.06)",
  // Variabelfarger (samme som variabelpanelet og pseudokoden)
  vx: "#7c3aed", vxBg: "#f5f3ff", vy: "#65a30d", vyBg: "#f7fee7"
};

export const DP_BOX = 40;     // elementboks: 40 × 40 px, som i resten av simuleringene
export const DP_PITCH = 64;   // avstand mellom sentrene i cellene
export const DP_LBL = 96;     // bredde på radetikettene

// Celle-stil etter rolle. st: undefined = tom, "done" = ferdig, "act", "read", "win".
function cellStyle(st) {
  const base = { position: "absolute", boxSizing: "border-box", width: DP_BOX, height: DP_BOX, borderRadius: 8, textAlign: "center", fontWeight: 800, fontSize: 16, lineHeight: (DP_BOX - 6) + "px", fontVariantNumeric: "tabular-nums", transition: "border-color .3s, background .3s" };
  if (st === "act") return Object.assign(base, { border: `3px solid ${DPC.act}`, background: DPC.actBg, color: "var(--fg)", boxShadow: `0 0 0 3px ${DPC.actBg}` });
  if (st === "read") return Object.assign(base, { border: `3px solid ${DPC.read}`, background: DPC.readBg, color: DPC.read });
  if (st === "win") return Object.assign(base, { border: `3px solid ${DPC.win}`, background: DPC.winBg, color: DPC.win });
  if (st === "vx") return Object.assign(base, { border: `3px solid ${DPC.vx}`, background: DPC.vxBg, color: DPC.vx });
  if (st === "vy") return Object.assign(base, { border: `3px solid ${DPC.vy}`, background: DPC.vyBg, color: DPC.vy });
  return Object.assign(base, { border: "2px solid var(--fg)", background: "var(--surface)", color: "var(--fg)" });
}

// Tabell med kvadratiske celler, indekser, piler og valgfri gruppe-ramme.
// rows/cols: etiketter (tekst eller JSX). cells: [{ r, c, v, st, sub }]. Celler uten oppføring er tomme.
// arrows: [{ from: [r, c], to: [r, c], col, dash }]. Piler innen samme rad tegnes som buer over cellene.
// hi: { r, c } gir stiplet indeksramme og et svakt bånd på aktiv rad og kolonne.
// grp: { r0, c0, r1, c1 } gir en grønn grupperamme rundt ferdige celler.
export function DpTable({ rows, cols, cells, arrows, hi, grp, top = 50, labelW = DP_LBL, pitch = DP_PITCH, rowsLabelCls, valColor }) {
  const nr = rows.length, nc = cols.length;
  const W = labelW + nc * pitch + 10, H = top + nr * pitch + 10;
  const cx = c => labelW + c * pitch + pitch / 2;
  const cy = r => top + r * pitch + pitch / 2;
  const half = DP_BOX / 2;
  const colsUsed = {};
  (arrows || []).forEach(a => { colsUsed[a.col || "read"] = true; });
  const markerId = k => "dpm-" + k;
  const colorOf = k => ({ read: DPC.read, win: DPC.win, ptr: DPC.ptr, act: DPC.act, vx: DPC.vx, vy: DPC.vy }[k] || DPC.read);
  const byPos = {};
  (cells || []).forEach(e => { byPos[e.r + "_" + e.c] = e; });
  const bandRow = hi && hi.r !== undefined ? hi.r : null;
  const bandCol = hi && hi.c !== undefined ? hi.c : null;
  return (
    <FitBox w={W} h={H}>
      <div style={{ position: "relative", width: W, height: H }}>
        {bandRow !== null && <div style={{ position: "absolute", left: 0, top: top + bandRow * pitch, width: W, height: pitch, background: DPC.band, borderRadius: 10 }} />}
        {bandCol !== null && <div style={{ position: "absolute", left: labelW + bandCol * pitch, top: 0, width: pitch, height: H, background: DPC.bandJ, borderRadius: 10 }} />}
        {cols.map((l, c) => (
          <div key={"ch" + c} style={{ position: "absolute", left: labelW + c * pitch, top: 0, width: pitch, height: top - 4, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "flex-end", fontSize: 13, fontWeight: 700 }}>
            <span style={{ color: hi && hi.c === c ? DPC.bj : "var(--muted)", fontWeight: 800, outline: hi && hi.c === c ? "2px dashed " + DPC.bj : "none", outlineOffset: 2, borderRadius: 4, padding: "0 3px", lineHeight: "18px" }}>{l}</span>
          </div>
        ))}
        {rows.map((l, r) => (
          <div key={"rh" + r} style={{ position: "absolute", left: 0, top: top + r * pitch, width: labelW - 10, height: pitch, display: "flex", alignItems: "center", justifyContent: "flex-end", fontSize: 14, fontWeight: 700, color: "var(--fg)" }}>
            <span style={{ color: hi && hi.r === r ? DPC.bi : "var(--fg)", outline: hi && hi.r === r ? "2px dashed " + DPC.bi : "none", outlineOffset: 2, borderRadius: 4, padding: "0 3px", textAlign: "right" }}>{l}</span>
          </div>
        ))}
        {grp && (
          <div style={{ position: "absolute", left: labelW + grp.c0 * pitch + (pitch - DP_BOX) / 2 - 7, top: top + grp.r0 * pitch + (pitch - DP_BOX) / 2 - 7, width: (grp.c1 - grp.c0 + 1) * pitch - (pitch - DP_BOX) + 14, height: (grp.r1 - grp.r0 + 1) * pitch - (pitch - DP_BOX) + 14, border: "2px solid " + DPC.win, borderRadius: 12, pointerEvents: "none" }} />
        )}
        {Array.from({ length: nr * nc }, (_, k) => {
          const r = Math.floor(k / nc), c = k % nc;
          const e = byPos[r + "_" + c];
          const x = labelW + c * pitch + (pitch - DP_BOX) / 2, y = top + r * pitch + (pitch - DP_BOX) / 2;
          if (!e || e.v === undefined || e.v === null) {
            return <div key={"e" + k} style={{ position: "absolute", left: x, top: y, width: DP_BOX, height: DP_BOX, boxSizing: "border-box", border: "2px dashed " + DPC.idle, borderRadius: 8 }} />;
          }
          return (
            <div key={"e" + k} style={Object.assign(cellStyle(e.st), { left: x, top: y }, (e.tc || valColor) ? { color: e.tc || valColor } : {})}>
              {e.v}
              {e.sub && <span style={{ position: "absolute", right: 1, bottom: -1, fontSize: 12, color: DPC.ptr, fontWeight: 800 }}>{e.sub}</span>}
            </div>
          );
        })}
        <svg width={W} height={H} style={{ position: "absolute", left: 0, top: 0, pointerEvents: "none", overflow: "visible" }}>
          <defs>
            {["read", "win", "ptr", "act", "vx", "vy"].map(k => (
              <marker key={k} id={markerId(k)} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="8" markerHeight="8" orient="auto" markerUnits="userSpaceOnUse">
                <path d="M0,0 L10,5 L0,10 z" fill={colorOf(k)} />
              </marker>
            ))}
          </defs>
          {(arrows || []).map((a, k) => {
            const [r1, c1] = a.from, [r2, c2] = a.to;
            const kind = a.col || "read";
            const col = colorOf(kind);
            const dash = a.dash ? "5 4" : undefined;
            if (r1 === r2) {
              const x1 = cx(c1), x2 = cx(c2), y = top + r1 * pitch + (pitch - DP_BOX) / 2 - 2;
              const h = 16 + Math.abs(c2 - c1) * 8;
              const sx = x1 + (c2 > c1 ? 8 : -8), ex = x2 + (c2 > c1 ? -8 : 8);
              return <path key={"a" + k} d={`M${sx},${y} Q${(sx + ex) / 2},${y - h} ${ex},${y}`} fill="none" stroke={col} strokeWidth="2.5" strokeDasharray={dash} markerEnd={`url(#${markerId(kind)})`} />;
            }
            const x1 = cx(c1), y1 = cy(r1), x2 = cx(c2), y2 = cy(r2);
            const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy) || 1, s = (half + 3) / L;
            return <line key={"a" + k} x1={x1 + dx * s} y1={y1 + dy * s} x2={x2 - dx * s} y2={y2 - dy * s} stroke={col} strokeWidth="2.5" strokeDasharray={dash} markerEnd={`url(#${markerId(kind)})`} />;
          })}
        </svg>
      </div>
    </FitBox>
  );
}

// Skalerer figuren ned når den er bredere enn tilgjengelig plass (telefon). Stor skjerm: 100 %.
function FitBox({ w, h, children }) {
  const ref = React.useRef(null);
  const [s, setS] = React.useState(1);
  React.useLayoutEffect(() => {
    const el = ref.current;
    if (!el || typeof ResizeObserver === "undefined") return undefined;
    const upd = () => setS(Math.min(1, el.clientWidth / w));
    upd();
    const ro = new ResizeObserver(upd);
    ro.observe(el);
    return () => ro.disconnect();
  }, [w]);
  return (
    <div ref={ref} style={{ width: "100%", height: h * s, display: "flex", justifyContent: "center", margin: "0 0 6px" }}>
      <div style={{ width: w * s, height: h * s, position: "relative" }}>
        <div style={{ width: w, height: h, transform: `scale(${s})`, transformOrigin: "top left", position: "absolute", left: 0, top: 0 }}>{children}</div>
      </div>
    </div>
  );
}

// Sekk med kapasitet W: enhetsrute per vektenhet. Valgte gjenstander legges inn som blokker.
export function Sack({ W, items }) {
  const unit = 44;
  const used = items.reduce((s, it) => s + it.w, 0);
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap", margin: "4px 0" }}>
      <span style={{ fontSize: 13, fontWeight: 700, minWidth: 96, textAlign: "right" }}>Sekken, W = {W}</span>
      <div style={{ position: "relative", height: 44, width: W * unit, display: "flex" }}>
        {Array.from({ length: W }, (_, k) => (
          <div key={"u" + k} style={{ position: "absolute", left: k * unit, top: 0, width: unit, height: 44, boxSizing: "border-box", border: "2px dashed " + DPC.idle, borderRadius: 6 }} />
        ))}
        {(() => {
          let x = 0;
          return items.map((it, k) => {
            const left = x * unit; x += it.w;
            return (
              <div key={"s" + k} style={{ position: "absolute", left: left + 2, top: 2, width: it.w * unit - 4, height: 40, boxSizing: "border-box", border: "3px solid var(--fg)", background: "var(--surface)", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: 14 }}>
                {it.label}
              </div>
            );
          });
        })()}
      </div>
      <span style={{ fontSize: 13, fontWeight: 700, color: used === W ? DPC.win : "var(--fg)" }}>vekt {used} av {W}</span>
    </div>
  );
}

// Stav: en stav med biter. pieces er lengdene, p er prisene (indeks 1–n).
export function RodBar({ pieces, p, total, cutAt, hiPiece, label }) {
  const unit = 70;
  let x = 0;
  const lbl = label === undefined ? "Stav, n = " + total : label;
  return (
    <div style={{ overflowX: "auto", maxWidth: "100%" }}>
    <div style={{ display: "flex", alignItems: "flex-start", gap: 0, margin: "4px 0 2px", minHeight: 74, width: "max-content" }}>
      {lbl && <span style={{ fontSize: 13, fontWeight: 700, minWidth: 96, textAlign: "right", paddingRight: 10, paddingTop: 10 }}>{lbl}</span>}
      <div style={{ position: "relative", height: 62, width: total * unit + 4 }}>
        {pieces.map((len, k) => {
          const left = x * unit + (k > 0 ? 2 : 0);
          x += len;
          const hot = hiPiece === k;
          return (
            <div key={"pc" + k} style={{ position: "absolute", left, top: 0, width: len * unit - (k > 0 ? 4 : 0) - 2, height: 40, boxSizing: "border-box", border: `3px solid ${hot ? DPC.act : "var(--fg)"}`, background: hot ? DPC.actBg : "var(--surface)", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: 15 }}>
              {len}
              <span style={{ position: "absolute", top: 44, left: 0, right: 0, textAlign: "center", fontSize: 13, fontWeight: 700, color: "var(--muted)" }}>{p ? "pris " + p[len] : ""}</span>
            </div>
          );
        })}
        {cutAt && cutAt.map((cx0, k) => (
          <div key={"cut" + k} style={{ position: "absolute", left: cx0 * unit - 1, top: -6, width: 3, height: 52, background: "var(--muted)", borderRadius: 2 }} />
        ))}
      </div>
    </div>
    </div>
  );
}

// Trestruktur for rekursjonstre: nodene har x (kolonne) og y (nivå). Tom node vises ikke.
export function CallTree({ nodes, edges, width, height, pitch = 56 }) {
  const box = 40;
  // Hele treet skaleres ned ved smal plass, slik at ingen noder eller tall skjules bak høyre kolonne.
  return (
    <FitBox w={width + 48} h={height}>
      <div style={{ position: "relative", width: width + 48, height }}>
        <svg width={width + 48} height={height} style={{ position: "absolute", left: 0, top: 0, pointerEvents: "none" }}>
          {edges.map((e, k) => (
            <line key={"e" + k} x1={e.x1} y1={e.y1} x2={e.x2} y2={e.y2} stroke={e.col || "var(--muted)"} strokeWidth="2" opacity={e.on ? 1 : 0.18} />
          ))}
        </svg>
        {nodes.map((nd, k) => {
          if (!nd.show) return null;
          const style = Object.assign({ position: "absolute", left: nd.x - box / 2, top: nd.y - box / 2, width: box, height: box, boxSizing: "border-box", borderRadius: 8, textAlign: "center", fontWeight: 800, fontSize: 16, lineHeight: (box - 6) + "px", background: "var(--surface)", color: "#db2777", border: "2px solid var(--fg)" }, nd.style || {});
          return (
            <React.Fragment key={"nd" + k}>
              <div style={style}>{nd.n}</div>
              {(nd.valLabel || (nd.val !== undefined && nd.val !== null)) && (
                <div style={{ position: "absolute", left: nd.x + box / 2 + 4, top: nd.y - 10, fontSize: 14, fontWeight: 800, color: nd.valCol || "#0e7490", whiteSpace: "nowrap" }}>{nd.valLabel || ("= " + nd.val)}</div>
              )}
              {nd.tag && (
                <div style={{ position: "absolute", left: nd.x - 60, top: nd.y + box / 2 + 1, width: 120, textAlign: "center", fontSize: 12, fontWeight: 800, color: nd.tagCol || "var(--muted)" }}>{nd.tag}</div>
              )}
            </React.Fragment>
          );
        })}
      </div>
    </FitBox>
  );
}

// Fargelegger variabelnavn i teksten (gul boks), med samme farge som variabelpanelet og tabellen.
// map: { navn: klasse } der klasse er en CSS-klasse fra forelesninger.css (f.eks. "vi" gir c-vi).
// Et navn matches bare når det står som navn før " = ", "_" eller "[" (f.eks. "r[2]", "q = 5", "x_1").
export function colorSteps(steps, map) {
  const keys = Object.keys(map);
  const esc = k => k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  // x, y, w og v kan også stå i formler som max(x, y), og da skal de farges.
  const res = keys.map(k => [k, new RegExp("(?<![\\wæøåÆØÅ\\[:])" + esc(k) + "(?= = | =|_|\\[| [−+] |\\)|\\]|, )", "g")]);
  const paint = t => {
    if (typeof t !== "string") return t;
    let s = t;
    for (const [k, re] of res) s = s.replace(re, "[[" + map[k] + ":" + k + "]]");
    return s;
  };
  steps.forEach(st => {
    // Et nei-svar er en del av forklaringen, ikke et feilmerke (ingen røde kryss).
    if (st.cond && /Nei\s*$/.test(st.cond)) { st.what = st.cond.replace(/\s*Nei\s*$/, " Nei.") + " " + (st.what || ""); st.cond = ""; }
    st.banner = paint(st.banner); st.what = paint(st.what);
  });
  return steps;
}
