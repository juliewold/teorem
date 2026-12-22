import "./Choice.css";
import type { ReactNode } from "react";

type ChoiceGroupProps = {
  legend: string;
  /** Number of equal columns. Without it the choices follow each other and wrap. */
  columns?: 2 | 3;
  children: ReactNode;
};

/** A set of rectangular choices with a heading. */
export function ChoiceGroup({ legend, columns, children }: ChoiceGroupProps) {
  return (
    <fieldset className="ui-choice-group">
      <legend>{legend}</legend>
      <div className={columns ? `ui-choices has-${columns}-columns` : "ui-choices"}>{children}</div>
    </fieldset>
  );
}

type ChoiceProps = {
  /** Radio buttons in the same group share a name. A checkbox needs none. */
  name?: string;
  checked: boolean;
  disabled?: boolean;
  onChange: (checked: boolean) => void;
  className?: string;
  children: ReactNode;
};

/** One choice: a radio button when it has a name, otherwise a checkbox. */
export function Choice({ name, checked, disabled, onChange, className = "", children }: ChoiceProps) {
  return (
    <label className={`ui-choice ${className}`.trim()}>
      <input type={name ? "radio" : "checkbox"} name={name} checked={checked} disabled={disabled}
        onChange={event => onChange(event.target.checked)} />
      <span>{children}</span>
    </label>
  );
}
