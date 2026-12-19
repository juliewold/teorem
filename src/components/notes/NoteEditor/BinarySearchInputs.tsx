import { useState } from "react";

import { parseBsInput } from "../../../data/note-simulations/binarySearchInput";

type Values = { values: string; target: string };

type Props = {
  values: string;
  target: string;
  onChange: (next: Values) => void;
};

// Fields for the list and the search value of the binary search simulation.
// Valid input is saved to the note at once. Invalid input is kept in the field, with an error,
// until it is fixed, so the note never stores a list the simulation cannot use.
export function BinarySearchInputs({ values, target, onChange }: Props) {
  const [draft, setDraft] = useState<Values | null>(null);
  const valuesText = draft?.values ?? values;
  const targetText = draft?.target ?? target;
  const result = parseBsInput(valuesText, targetText);

  const update = (next: Values) => {
    if (parseBsInput(next.values, next.target).ok) {
      setDraft(null);
      onChange(next);
    } else {
      setDraft(next);
    }
  };

  return (
    <div className="note-simulation-inputs">
      <label className="note-simulation-input">
        <span>Tall i listen (stigende, kommaseparert)</span>
        <input
          type="text"
          value={valuesText}
          onChange={event => update({ values: event.target.value, target: targetText })}
        />
      </label>
      <label className="note-simulation-input">
        <span>Søkeverdi v</span>
        <input
          type="text"
          value={targetText}
          onChange={event => update({ values: valuesText, target: event.target.value })}
        />
      </label>
      {!result.ok && (
        <div className="note-simulation-error" role="alert">
          {result.error}
        </div>
      )}
    </div>
  );
}
