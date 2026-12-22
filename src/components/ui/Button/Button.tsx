import "./Button.css";
import type { ComponentPropsWithRef } from "react";
import { buttonClass, type ButtonSize, type ButtonVariant } from "./buttonClass";

type ButtonProps = ComponentPropsWithRef<"button"> & { variant?: ButtonVariant; size?: ButtonSize };

export function Button({ variant, size, className, type = "button", ...props }: ButtonProps) {
  return <button {...props} type={type} className={buttonClass(variant, size, className)} />;
}

/** A square button with only an icon. The label is read aloud and shown as a tooltip. */
export function IconButton({ label, className = "", type = "button", ...props }: ComponentPropsWithRef<"button"> & { label: string }) {
  return <button {...props} type={type} className={`ui-icon-button ${className}`.trim()} aria-label={label} title={label} />;
}
