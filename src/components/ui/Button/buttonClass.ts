import "./Button.css";

/**
 * primary: the most important action in a view. Normally one, and never one per row in a list.
 * quiet: every other action. Neutral, with a discreet border.
 * danger: confirms a deletion. dangerSoft: opens that confirmation, or sits in a list.
 */
export type ButtonVariant = "primary" | "quiet" | "danger" | "dangerSoft";
export type ButtonSize = "medium" | "small";

const variants: Record<ButtonVariant, string> = {
  primary: "is-primary",
  quiet: "is-quiet",
  danger: "is-danger",
  dangerSoft: "is-danger-soft",
};

/** The same look for <Button> and for links that act as buttons: <Link className={buttonClass("primary")}>. */
export function buttonClass(variant: ButtonVariant = "primary", size: ButtonSize = "medium", extra = ""): string {
  return ["ui-button", variants[variant], size === "small" && "is-small", extra].filter(Boolean).join(" ");
}
