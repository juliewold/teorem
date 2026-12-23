import { kjorProgram, vis, type Verdi } from "./python";

// Figurene Matplotlib lager, tegnet på nytt av Teorem. Tallene kommer fra koden: linjene som ikke gjelder selve tegningen,
// kjøres av tolken, og seriene leses fra variablene.

type Serie = { x: string; y: string; navn?: string; stil?: "linje" | "stiplet" | "punkter"; farge?: 1 | 2 | 3 };
type Felles = { kode: string; tittel?: string; x?: string; y?: string };
type Props = Felles & ({ slag: "linjer"; serier: Serie[] } | { slag: "soyler" | "liggende" | "kake"; navn: string; verdier: string } | { slag: "histogram"; verdier: string; antall: number });

const B = 460;
const H = 250;
const KANT = { v: 52, h: 14, o: 30, u: 44 };

/** Runde tall til aksen, fra litt under den minste verdien til litt over den største. */
function merker(fra: number, til: number): number[] {
  const grovt = (til - fra || 1) / 5;
  const ti = 10 ** Math.floor(Math.log10(grovt));
  const steg = ([1, 2, 5, 10].find(n => n * ti >= grovt * 0.999) as number) * ti;
  const forste = Math.floor(fra / steg + 1e-9);
  return Array.from({ length: Math.ceil(til / steg - 1e-9) - forste + 1 }, (_, i) => Number(((forste + i) * steg).toPrecision(6)));
}
const norsk = (n: number) => String(n).replace("-", "−");

export function Plott(props: Props) {
  const { kode, tittel, x: xnavn, y: ynavn } = props;
  const uten = kode.split("\n").filter(l => !/matplotlib|^\s*(plt|ax|fig)\b/.test(l)).join("\n");
  const { steg, feil } = kjorProgram(uten);
  if (feil) throw new Error(`${feil.navn}: ${feil.melding}`);
  const minne = steg[steg.length - 1].minne;
  const verdi = (navn: string) => minne.find(r => r.navn === navn)?.verdi as Verdi;
  const tall = (navn: string): number[] => { const v = verdi(navn); return v.type === "ndarray" ? v.v.idx.map(i => Number(v.v.buf[i])) : (v.v as Verdi[]).map(x => Number(x.v)); };
  const tekster = (navn: string): string[] => (verdi(navn).v as Verdi[]).map(v => (v.type === "str" ? v.v : vis(v)));

  const ramme = (xs: number[], ys: number[], medX: boolean, medY = true) => {
    const px = (x: number) => KANT.v + ((x - xs[0]) / (xs[xs.length - 1] - xs[0])) * (B - KANT.v - KANT.h);
    const py = (y: number) => H - KANT.u - ((y - ys[0]) / (ys[ys.length - 1] - ys[0])) * (H - KANT.o - KANT.u);
    return { px, py, akser: <>
      {medY && ys.map(y => <g key={y}><line className="is-rute" x1={KANT.v} x2={B - KANT.h} y1={py(y)} y2={py(y)} /><text x={KANT.v - 8} y={py(y) + 4} textAnchor="end">{norsk(y)}</text></g>)}
      {medX && xs.map(x => <g key={x}>{!medY && <line className="is-rute" x1={px(x)} x2={px(x)} y1={KANT.o} y2={H - KANT.u} />}<text x={px(x)} y={H - KANT.u + 18} textAnchor="middle">{norsk(x)}</text></g>)}
      <path className="is-akse" d={`M${KANT.v} ${KANT.o}V${H - KANT.u}H${B - KANT.h}`} />
    </> };
  };

  let innhold;
  if (props.slag === "linjer") {
    const serier = props.serier.map(s => ({ ...s, xs: tall(s.x), ys: tall(s.y) }));
    const { px, py, akser } = ramme(merker(Math.min(...serier.flatMap(s => s.xs)), Math.max(...serier.flatMap(s => s.xs))), merker(Math.min(...serier.flatMap(s => s.ys)), Math.max(...serier.flatMap(s => s.ys))), true);
    innhold = <>{akser}{serier.map(({ xs, ys, navn, stil = "linje", farge = 1 }, i) => (
      <g key={i} className={`is-farge${farge}`}>
        {stil !== "punkter" && <polyline className={stil === "stiplet" ? "is-stiplet" : undefined} points={xs.map((x, n) => `${px(x).toFixed(1)},${py(ys[n]).toFixed(1)}`).join(" ")} />}
        {stil === "punkter" && xs.map((x, n) => <circle key={n} cx={px(x)} cy={py(ys[n])} r="4" />)}
        {navn && <><line className={stil === "stiplet" ? "is-stiplet" : undefined} x1={KANT.v + i * 100} x2={KANT.v + 24 + i * 100} y1={12} y2={12} /><text x={KANT.v + 31 + i * 100} y={16}>{navn}</text></>}
      </g>
    ))}</>;
  } else if (props.slag === "histogram") {
    const alle = tall(props.verdier);
    const [min, maks] = [Math.min(...alle), Math.max(...alle)];
    const bredde = (maks - min) / props.antall;
    const antall = Array.from({ length: props.antall }, (_, i) => alle.filter(v => Math.min(props.antall - 1, Math.floor((v - min) / bredde)) === i).length);
    const kanter = Array.from({ length: props.antall + 1 }, (_, i) => Number((min + i * bredde).toFixed(2)));
    const { px, py, akser } = ramme(kanter, merker(0, Math.max(...antall)).filter(Number.isInteger), true);
    innhold = <>{akser}<g className="is-farge1">{antall.map((n, i) => <rect key={i} x={px(kanter[i]) + 1} width={px(kanter[i + 1]) - px(kanter[i]) - 2} y={py(n)} height={py(0) - py(n)} />)}</g></>;
  } else {
    const navn = tekster(props.navn);
    const verdier = tall(props.verdier);
    if (props.slag === "kake") {
      const sum = verdier.reduce((s, v) => s + v, 0);
      const punkt = (del: number, r: number) => [B / 2 + r * Math.cos(2 * Math.PI * del), H / 2 + 6 - r * Math.sin(2 * Math.PI * del)].map(n => n.toFixed(1));
      innhold = verdier.map((v, i) => {
        const fra = verdier.slice(0, i).reduce((s, x) => s + x, 0) / sum;
        const til = fra + v / sum;
        const midt = (fra + til) / 2;
        const [tx, ty] = punkt(midt, 110);
        const [cx, cy] = punkt(midt, 55);
        return (
          <g key={i} className="is-kake">
            <path style={{ opacity: 0.85 - (0.6 * i) / verdier.length }} d={`M${B / 2} ${H / 2 + 6}L${punkt(fra, 92).join(" ")}A92 92 0 ${v / sum > 0.5 ? 1 : 0} 0 ${punkt(til, 92).join(" ")}Z`} />
            <text x={tx} y={Number(ty) + 4} textAnchor={Number(tx) < B / 2 ? "end" : "start"}>{navn[i]}</text>
            <text className="is-andel" x={cx} y={Number(cy) + 4} textAnchor="middle">{((100 * v) / sum).toFixed(0)}%</text>
          </g>
        );
      });
    } else if (props.slag === "soyler") {
      const { py, akser } = ramme([0, 1], merker(0, Math.max(...verdier)), false);
      const b = (B - KANT.v - KANT.h) / navn.length;
      innhold = <>{akser}{verdier.map((v, i) => <g key={i} className="is-farge1"><rect x={KANT.v + b * (i + 0.15)} width={b * 0.7} y={py(v)} height={py(0) - py(v)} /><text x={KANT.v + b * (i + 0.5)} y={H - KANT.u + 18} textAnchor="middle">{navn[i]}</text></g>)}</>;
    } else {
      const { px, akser } = ramme(merker(0, Math.max(...verdier)), [0, 1], true, false);
      const h = (H - KANT.o - KANT.u) / navn.length;
      // barh tegner den første verdien nederst.
      innhold = <>{akser}{verdier.map((v, i) => <g key={i} className="is-farge1"><rect x={KANT.v} width={px(v) - KANT.v} y={H - KANT.u - h * (i + 0.85)} height={h * 0.7} /><text x={KANT.v - 8} y={H - KANT.u - h * (i + 0.5) + 4} textAnchor="end">{navn[i]}</text></g>)}</>;
    }
  }
  return (
    <figure className="itgk-plott">
      <svg viewBox={`0 0 ${B} ${H}`} role="img" aria-label={`Figuren koden lager${tittel ? `: ${tittel}` : ""}`}>
        {tittel && <text className="is-tittel" x={props.slag === "kake" ? B / 2 : (KANT.v + B - KANT.h) / 2} y="18" textAnchor="middle">{tittel}</text>}
        {innhold}
        {xnavn && <text x={(KANT.v + B - KANT.h) / 2} y={H - 6} textAnchor="middle">{xnavn}</text>}
        {ynavn && <text transform={`rotate(-90 14 ${(KANT.o + H - KANT.u) / 2})`} x="14" y={(KANT.o + H - KANT.u) / 2} textAnchor="middle">{ynavn}</text>}
      </svg>
    </figure>
  );
}
