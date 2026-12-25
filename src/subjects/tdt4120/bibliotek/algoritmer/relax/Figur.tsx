import type { ReactNode } from "react";
import { PATH_COLORS } from "../../korteste-vei/farger";
import type { Relaxation } from "../../korteste-vei/relax";
import { showNumber } from "../../korteste-vei/tekst";

const Distance = ({ value }: { value: number }) => <span style={{ color: PATH_COLORS.d }}>{showNumber(value)}</span>;

function Box({ title, color, children }: { title: string; color: string; children: ReactNode }) {
  return (
    <div style={{ border: "2px solid " + color, borderRadius: 10, padding: "6px 10px", background: "var(--surface)", textAlign: "center", flex: "1 1 200px" }}>
      <div style={{ fontSize: 13, fontWeight: 600, color: "var(--muted)" }}>{title}</div>
      <div style={{ fontSize: 19, fontWeight: 600, fontVariantNumeric: "tabular-nums" }}>{children}</div>
    </div>
  );
}

/** The old v.d, the possible new value, and the result of comparing them. True is green and false is red. */
export function Comparison({ u, v, w, du, dv, sum, updated }: Relaxation) {
  const result = updated ? "#166534" : "#b91c1c";
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 8, justifyContent: "center", marginTop: 8 }}>
      <Box title={`gammel ${v}.d`} color={PATH_COLORS.d}><Distance value={dv} /></Box>
      <Box title={`ny mulig ${v}.d = ${u}.d + w`} color={PATH_COLORS.d}>
        <Distance value={du} /> + <span style={{ color: PATH_COLORS.w }}>{showNumber(w)}</span> = <Distance value={sum} />
      </Box>
      <Box title="sammenligning" color={result}>
        <Distance value={dv} /> &gt; <Distance value={sum} />: <span style={{ color: result }}>{updated ? "sann, oppdater" : "falsk, ingen endring"}</span>
      </Box>
    </div>
  );
}
