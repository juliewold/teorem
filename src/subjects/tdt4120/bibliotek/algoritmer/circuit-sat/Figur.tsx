import { rt } from "../../../../../components/lesson/teachingText";

/** A circuit with three gates that can give 1. */
export function CircuitFigure() {
  const gate = (x: number, y: number, w: number, h: number, t: string) => (
    <g key={t + x + y}>
      <rect x={x} y={y} width={w} height={h} rx="8" style={{ fill: "var(--surface)", stroke: "var(--fg)", strokeWidth: 2 }} />
      <text x={x + w / 2} y={y + h / 2 + 5} textAnchor="middle" style={{ fill: "var(--fg)", fontSize: 13, fontWeight: 600 }}>{t}</text>
    </g>
  );
  const wire = { stroke: "var(--muted)", strokeWidth: 2, fill: "none" };
  return (
    <figure style={{ margin: "8px 0" }}>
      <svg viewBox="0 0 360 200" width="100%" style={{ display: "block", maxWidth: 600, margin: "0 auto" }} role="img" aria-label="En boolsk krets med tre porter">
        <circle cx="30" cy="60" r="14" style={{ fill: "var(--surface)", stroke: "var(--fg)", strokeWidth: 2 }} />
        <text x="30" y="65" textAnchor="middle" style={{ fill: "var(--fg)", fontSize: 12, fontWeight: 600 }}>x1</text>
        <circle cx="30" cy="150" r="14" style={{ fill: "var(--surface)", stroke: "var(--fg)", strokeWidth: 2 }} />
        <text x="30" y="155" textAnchor="middle" style={{ fill: "var(--fg)", fontSize: 12, fontWeight: 600 }}>x2</text>
        {gate(100, 40, 60, 40, "NOT")}
        {gate(170, 90, 60, 50, "AND")}
        {gate(250, 60, 60, 60, "OR")}
        <path d="M44,60 H100" style={wire} />
        <path d="M44,60 H60 V105 H170" style={wire} />
        <path d="M44,150 H120 V125 H170" style={wire} />
        <path d="M160,60 H205 V75 H250" style={wire} />
        <path d="M230,115 H240 V105 H250" style={wire} />
        <path d="M310,90 H340" style={{ stroke: "var(--green)", strokeWidth: 3, fill: "none" }} />
        <text x="346" y="95" textAnchor="start" style={{ fill: "var(--green)", fontSize: 14, fontWeight: 600 }}>y</text>
        <text x="180" y="190" textAnchor="middle" style={{ fill: "var(--fg)", fontSize: 12 }}>y = (x1 og x2) eller (ikke x1)</text>
      </svg>
      <figcaption className="small muted">{rt("Ja-instans: med $x_1 = 0$ blir NOT lik 1, og så blir $y = 1$, uansett $x_2$. Svaret er ja, fordi det finnes en inngang som gir 1.")}</figcaption>
    </figure>
  );
}
