import "./Alert.css";
import type { ReactNode } from "react";

type AlertProps = {
  tone?: "danger" | "success" | "warning" | "info";
  className?: string;
  children: ReactNode;
};

/** A message about something that happened. Errors are read aloud at once, the others when the reader pauses. */
export function Alert({ tone = "danger", className = "", children }: AlertProps) {
  return <p className={`ui-alert is-${tone} ${className}`.trim()} role={tone === "danger" ? "alert" : "status"}>{children}</p>;
}
