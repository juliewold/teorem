/**
 * primary: the main action on a page or in a dialog.
 * secondary: another purple action beside it.
 * quiet: cancel and other neutral choices.
 * danger: confirms a deletion. dangerSoft: opens that confirmation, or sits in a list.
 */
export type ButtonVariant = "primary" | "secondary" | "quiet" | "danger" | "dangerSoft";
export type ButtonSize = "medium" | "small";

const variants: Record<ButtonVariant, string> = {
  primary: "is-primary",
  secondary: "is-secondary",
  quiet: "is-quiet",
  danger: "is-danger",
  dangerSoft: "is-danger-soft",
};

/** The same look for <Button> and for links that act as buttons: <Link className={buttonClass("primary")}>. */
export function buttonClass(variant: ButtonVariant = "primary", size: ButtonSize = "medium", extra = ""): string {
  return ["ui-button", variants[variant], size === "small" && "is-small", extra].filter(Boolean).join(" ");
}
