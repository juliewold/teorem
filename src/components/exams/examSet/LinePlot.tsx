import type { Block } from "./examSetModel";

const WIDTH = 640;
const HEIGHT = 300;
const PAD = { left: 44, right: 12, top: 12, bottom: 30 };

function ticks(min: number, max: number): number[] {
  const raw = (max - min) / 6;
  const size = 10 ** Math.floor(Math.log10(raw));
  const step = [1, 2, 5, 10].map(factor => factor * size).find(value => value >= raw) ?? size * 10;
  const first = Math.ceil(min / step);
  return Array.from({ length: Math.floor(max / step) - first + 1 }, (_, i) => Number(((first + i) * step).toFixed(6)));
}

/** En enkel linjegraf med akser. Seriene skilles med både farge og strektype. */
export function LinePlot({ block }: { block: Extract<Block, { type: "plot" }> }) {
  const points = block.series.flatMap(series => series.points);
  const xs = points.map(point => point[0]);
  const ys = points.map(point => point[1]);
  const [x0, x1, y0, y1] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
  const x = (value: number) => PAD.left + ((value - x0) / (x1 - x0)) * (WIDTH - PAD.left - PAD.right);
  const y = (value: number) => HEIGHT - PAD.bottom - ((value - y0) / (y1 - y0 || 1)) * (HEIGHT - PAD.top - PAD.bottom);
  const text = (value: number) => String(value).replace(".", ",").replace("-", "−");

  return (
    <figure className="exam-plot">
      <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} role="img" aria-label={block.caption ?? `Graf av ${block.series.map(series => series.label).join(" og ")}`}>
        {ticks(x0, x1).map(value => (
          <g key={value}><line className="exam-plot-grid" x1={x(value)} x2={x(value)} y1={PAD.top} y2={HEIGHT - PAD.bottom} />
            <text x={x(value)} y={HEIGHT - 10} textAnchor="middle">{text(value)}</text></g>
        ))}
        {ticks(y0, y1).map(value => (
          <g key={value}><line className="exam-plot-grid" x1={PAD.left} x2={WIDTH - PAD.right} y1={y(value)} y2={y(value)} />
            <text x={PAD.left - 8} y={y(value) + 4} textAnchor="end">{text(value)}</text></g>
        ))}
        {block.series.map((series, i) => (
          <polyline key={series.label} className={`exam-plot-line is-${i}`} points={series.points.map(([px, py]) => `${x(px)},${y(py)}`).join(" ")} />
        ))}
        {block.marks?.map(([px, py]) => <circle key={px} className="exam-plot-mark" cx={x(px)} cy={y(py)} r={5} />)}
      </svg>
      <figcaption>
        {block.series.length > 1 && block.series.map((series, i) => (
          <span key={series.label} className="exam-plot-key">
            <svg width="28" height="8" aria-hidden="true"><line className={`exam-plot-line is-${i}`} x1="0" x2="28" y1="4" y2="4" /></svg>
            <code>{series.label}</code>
          </span>
        ))}
        {block.caption && <span>{block.caption}</span>}
      </figcaption>
    </figure>
  );
}
