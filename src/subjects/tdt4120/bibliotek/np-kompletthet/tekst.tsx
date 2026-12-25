import { Fragment, type ReactNode } from "react";
import { rt } from "../../../../components/lesson/teachingText";
import { Box } from "./Brikke";
import { isRole, ROLE_COLOURS } from "./farger";

/** The text of a step. [[role:text]] is coloured text, {{role:value}} is a box, and the rest can hold formulas and bold text. */
export function stepText(text: string): ReactNode {
  const parts = text.split(/(\[\[[a-zA-Z0-9]+:[^\]]+\]\]|\{\{[a-zA-Z0-9]+:[^}]+\}\})/);
  return parts.map((p, i) => {
    let m = p.match(/^\[\[([a-zA-Z0-9]+):([^\]]+)\]\]$/);
    if (m && isRole(m[1])) return <span key={i} style={{ color: ROLE_COLOURS[m[1]].c, fontWeight: 600 }}>{rt(m[2])}</span>;
    m = p.match(/^\{\{([a-zA-Z0-9]+):([^}]+)\}\}$/);
    if (m && isRole(m[1])) return <Box key={i} role={m[1]} size={26} inline>{m[2]}</Box>;
    return <Fragment key={i}>{rt(p)}</Fragment>;
  });
}
