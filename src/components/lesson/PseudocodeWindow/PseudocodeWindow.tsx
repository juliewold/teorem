import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { colorCode, type CodeColors } from "./colorCode";
import type { CodeLine, LineNo, NextLine } from "./codeLines";
import "./PseudocodeWindow.css";

type Props = {
  title?: string;
  lines: readonly CodeLine[];
  /** The lines that run in this step. */
  active?: readonly LineNo[] | null;
  /** Where a test goes next. */
  next?: readonly NextLine[] | null;
  /** Variable name to colour. `colorVars` holds the CSS variables those colours use inside the dark window. */
  colors?: CodeColors;
  colorVars?: CSSProperties;
  /** Replaces the standard colouring, for notation the colour map cannot express. */
  colorLine?: (text: string) => ReactNode;
  /** Without a maximum height the window shows every line. With one, it scrolls to the active line. */
  maxHeight?: number;
  fontSize?: number | string;
  lineHeight?: number;
};

/** Where a wrapped line continues: two characters further in than the line itself. */
const wrapIndent = (text: string) => ({ "--wrap-indent": `${text.search(/\S|$/) + 2}ch` }) as CSSProperties;

/** Pseudocode in a window that is dark in both themes. Long lines wrap and keep their indentation. */
export function PseudocodeWindow({ title = "Pseudokode", lines, active, next, colors, colorVars, colorLine, maxHeight, fontSize, lineHeight }: Props) {
  const linesRef = useRef<HTMLDivElement>(null);
  const activeLines = active?.map(String) ?? [];
  const activeKey = activeLines.join(",");

  useEffect(() => {
    const box = linesRef.current;
    const line = box?.querySelector<HTMLElement>("[data-active]");
    if (box && line) box.scrollTop = Math.max(0, line.offsetTop - box.clientHeight / 2 + line.offsetHeight / 2);
  }, [activeKey]);

  return (
    <div className="pseudocode-window" style={colorVars}>
      <div className="pseudocode-window-bar">
        <span className="pseudocode-window-dots" aria-hidden="true"><i /><i /><i /></span>
        <span className="pseudocode-window-title">{title}</span>
      </div>
      <div ref={linesRef} className="pseudocode-window-lines" style={{ maxHeight, fontSize, lineHeight }}>
        {lines.map((line, index) => {
          if (line.hdr) return <div key={index} className="pseudocode-window-heading">{line.t}</div>;
          const isActive = activeLines.includes(String(line.n));
          const jump = next?.find(({ n }) => String(n) === String(line.n));
          const isTrue = jump?.c === "ja";
          const state = isActive ? " is-active" : jump ? (isTrue ? " is-true" : " is-false") : "";
          return (
            <div key={index} className={`pseudocode-window-line${state}`} data-active={isActive || undefined}>
              <span className="pseudocode-window-number">{line.ln ?? line.n}</span>
              <span className="pseudocode-window-text" style={wrapIndent(line.t)}>{colorLine ? colorLine(line.t) : colorCode(line.t, colors)}</span>
              {jump && <span className={`pseudocode-window-jump ${isTrue ? "is-true" : "is-false"}`}>→ {jump.tag || (isTrue ? "sant" : "usant")}</span>}
            </div>
          );
        })}
      </div>
    </div>
  );
}
