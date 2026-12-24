import { useCallback, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { rt } from "../teachingText";
import "./LessonTable.css";

type Props = {
  columns: readonly ReactNode[];
  rows: readonly (readonly ReactNode[])[];
  /** What the table shows, for screen readers. */
  label: string;
  /** The first column names the row, like «Dijkstra». Leave it out when the column is a step number or a value. */
  rowNames?: boolean;
  /** The current row, when the table follows a simulation or a trace. */
  activeRow?: number;
};

// An explanation keeps a readable width when the table is wider than the screen.
const isLongText = (cell: ReactNode) => typeof cell === "string" && cell.replace(/\$[^$]*\$/g, "").length > 40;

const FITS = { scrolls: false, atEnd: false, pinned: false };

/** The one table in the teaching. Text can hold LaTeX between dollar signs. A formula or a piece of code is never split. */
export function LessonTable({ columns, rows, label, rowNames = false, activeRow }: Props) {
  const frame = useRef<HTMLDivElement>(null);
  const table = useRef<HTMLTableElement>(null);
  const [fit, setFit] = useState(FITS);

  const measure = useCallback(() => {
    const box = frame.current;
    if (!box) return;
    const scrolls = box.scrollWidth > box.clientWidth + 1;
    const name = box.querySelector<HTMLElement>("tbody th");
    const next = {
      scrolls,
      atEnd: box.scrollLeft + box.clientWidth >= box.scrollWidth - 2,
      pinned: scrolls && name !== null && name.offsetWidth <= box.clientWidth * 0.4,
    };
    setFit(old => old.scrolls === next.scrolls && old.atEnd === next.atEnd && old.pinned === next.pinned ? old : next);
  }, []);

  useLayoutEffect(() => {
    if (!frame.current || !table.current) return;
    const observer = new ResizeObserver(measure);
    observer.observe(frame.current);
    observer.observe(table.current);
    return () => observer.disconnect();
  }, [measure]);

  const classes = ["teaching-table", columns.length >= 7 && "is-dense", fit.scrolls && !fit.atEnd && "has-more", fit.pinned && "is-pinned"];
  return (
    <div className={classes.filter(Boolean).join(" ")}>
      <div ref={frame} className="teaching-table-scroll" onScroll={measure}
        {...(fit.scrolls ? { tabIndex: 0, role: "region", "aria-label": label } : {})}>
        <table ref={table} aria-label={label}>
          <thead><tr>{columns.map((column, k) => <th key={k} scope="col">{rt(column)}</th>)}</tr></thead>
          <tbody>
            {rows.map((row, r) => (
              <tr key={r} className={r === activeRow ? "is-active" : undefined}>
                {row.map((cell, k) => k === 0 && rowNames
                  ? <th key={k} scope="row">{rt(cell)}</th>
                  : <td key={k} className={isLongText(cell) ? "is-text" : undefined}>{rt(cell)}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {fit.scrolls && <p className="teaching-table-hint">Rull sidelengs for å se hele tabellen</p>}
    </div>
  );
}
