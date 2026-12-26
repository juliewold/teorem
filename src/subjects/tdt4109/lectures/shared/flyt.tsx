type Boks = { x: number; y: number; tekst: string; form: "ende" | "steg" | "valg" };

/** Et flytskjema. `piler` er linjer gjennom punkter i skjemaet, med pilspiss i det siste. `ord` er Ja og Nei ved valgene. */
export function Flytskjema({ bokser, piler, ord, bredde, hoyde, tittel }: {
  bokser: Boks[]; piler: [number, number][][]; ord: { x: number; y: number; tekst: string }[]; bredde: number; hoyde: number; tittel: string;
}) {
  return (
    <figure className="itgk-kalltre itgk-flytskjema">
      <svg viewBox={`0 0 ${bredde} ${hoyde}`} style={{ width: bredde }} role="img" aria-label={tittel}>
        {piler.map((punkter, i) => {
          const [[x0, y0], [x, y]] = punkter.slice(-2);
          const [dx, dy] = [Math.sign(x - x0), Math.sign(y - y0)];
          return (
            <g key={i}>
              <polyline points={punkter.map(p => p.join(",")).join(" ")} />
              <polyline points={`${x - 6 * dx - 4 * dy},${y - 6 * dy - 4 * dx} ${x},${y} ${x - 6 * dx + 4 * dy},${y - 6 * dy + 4 * dx}`} />
            </g>
          );
        })}
        {bokser.map(({ x, y, tekst, form }) => (
          <g key={tekst}>
            {form === "valg" ? <polygon points={`${x - 92},${y} ${x},${y - 34} ${x + 92},${y} ${x},${y + 34}`} />
              : <rect x={x - 84} y={y - 19} width={168} height={38} rx={form === "ende" ? 19 : 0} />}
            <text x={x} y={y}>{tekst}</text>
          </g>
        ))}
        {ord.map(o => <text key={`${o.x},${o.y}`} x={o.x} y={o.y} className="is-svar">{o.tekst}</text>)}
      </svg>
      <figcaption>{tittel}</figcaption>
    </figure>
  );
}
