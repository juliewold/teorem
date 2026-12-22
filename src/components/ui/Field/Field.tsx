import "./Field.css";
import type { ReactNode } from "react";

type FieldProps = {
  label: ReactNode;
  /** Help shown under the control. */
  hint?: ReactNode;
  className?: string;
  /** One input, select or textarea. The label wraps it, so it needs no id. */
  children: ReactNode;
};

export function Field({ label, hint, className = "", children }: FieldProps) {
  return (
    <label className={`ui-field ${className}`.trim()}>
      <span className="ui-field-label">{label}</span>
      {children}
      {hint && <span className="ui-field-hint">{hint}</span>}
    </label>
  );
}
