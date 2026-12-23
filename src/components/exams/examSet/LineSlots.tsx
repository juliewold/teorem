import { useState, type DragEvent } from "react";
import { useAnswers } from "./answers";
import { ReviewedValue } from "./ReviewedValue";

const DRAG_TYPE = "application/x-exam-line";

/**
 * Linjer som skal på riktig plass. Man kan dra dem, eller velge en linje og så en plass (eller omvendt). Det siste virker
 * også på mobil og med tastatur. Hver linje kan brukes én gang.
 */
export function useLineSlots(fields: string[], pool: string[], code: boolean) {
  const { value, disabled, review, onChange } = useAnswers();
  const [line, setLine] = useState<string | null>(null);
  const [slot, setSlot] = useState<string | null>(null);
  const used = new Set(fields.map(field => value(field).choiceKey).filter(key => key !== null));

  const place = (field: string, key: string) => {
    const previous = fields.find(other => other !== field && value(other).choiceKey === key);
    if (previous) onChange(previous, { choiceKey: null });
    onChange(field, { choiceKey: key });
    setLine(null);
    setSlot(null);
  };
  const text = (key: string) => pool[Number(key)] ?? "";
  const show = (key: string) => code ? <code>{text(key)}</code> : text(key);

  const slotFor = (field: string, number: number) => {
    const key = value(field).choiceKey;
    if (review) return <ReviewedValue field={field} show={show} />;
    const drag = key === null ? undefined : (event: DragEvent) => event.dataTransfer.setData(DRAG_TYPE, key);
    return (
      <button type="button" className={`exam-slot${key === null ? " is-empty" : ""}${slot === field ? " is-selected" : ""}`} disabled={disabled}
        aria-label={key === null ? `Plass ${number}, tom` : `Plass ${number}: ${text(key)}. Trykk for å fjerne.`}
        draggable={key !== null && !disabled} onDragStart={drag}
        onDragOver={event => event.preventDefault()}
        onDrop={event => {
          event.preventDefault();
          const dropped = event.dataTransfer.getData(DRAG_TYPE);
          if (!disabled && dropped && pool[Number(dropped)] !== undefined) place(field, dropped);
        }}
        onClick={() => {
          if (line !== null) place(field, line);
          else if (key !== null) onChange(field, { choiceKey: null });
          else setSlot(slot === field ? null : field);
        }}>
        {key === null ? "Plasser her" : show(key)}
      </button>
    );
  };

  const lines = review ? null : (
    <div className="exam-pool" role="group" aria-label="Linjer du kan bruke">
      {pool.map((_, i) => String(i)).filter(key => !used.has(key)).map(key => (
        <button key={key} type="button" className={`exam-slot${line === key ? " is-selected" : ""}`} disabled={disabled} aria-pressed={line === key}
          draggable={!disabled} onDragStart={event => event.dataTransfer.setData(DRAG_TYPE, key)}
          onClick={() => slot !== null ? place(slot, key) : setLine(line === key ? null : key)}>
          {show(key)}
        </button>
      ))}
      {used.size === pool.length && <span className="attempt-muted">Alle linjene er plassert.</span>}
    </div>
  );

  return { slotFor, lines };
}
