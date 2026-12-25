import { tint } from "./farger";

// Rollebrikke i figuren (node eller etikett): lys tint, rollens kant og tekst. Samme som verdibokser i forelesning 5.
type PillProps = { x: number; y: number; anchor?: "start" | "middle" | "end"; text: string | number; col: string; fs?: number };
export function Pill({ x, y, anchor = "middle", text, col, fs = 13 }: PillProps) {
  const w = String(text).length * fs * 0.64 + 10, h = fs + 7;
  const left = anchor === "start" ? x : anchor === "end" ? x - w : x - w / 2;
  return (
    <g>
      <rect x={left} y={y - h / 2} width={w} height={h} rx={h / 2} fill={tint(col)} stroke={col} strokeWidth="1.5" />
      <text x={left + w / 2} y={y} textAnchor="middle" dominantBaseline="central" fontSize={fs} fontWeight="600" style={{ fill: col }}>{text}</text>
    </g>
  );
}
