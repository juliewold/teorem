// Stabil layout i simuleringene. Høyden til et felt som endrer seg mellom stegene (variabelpanel, gul forklaringsboks,
// banner, kodevindu) måles på forhånd for alle stegene, og feltet får den høyeste høyden fra første steg.
// Målingen gjøres i en skjult kopi med samme bredde, så ingenting hopper når man trykker «Neste» eller spiller av.
// Brukes av alle simuleringsrammene (lecN-felles, AlgoPlayer og DsPlayer), så det ikke må gjøres per simulering.
import * as React from "react";

// vis(steg, aktiv) tegner feltet for ett steg. I målingen gis aktiv = [] (den påvirker ikke høyden).
type Vis<S extends object> = (s: S, aktiv?: (string | number)[]) => React.ReactNode;
type Props<S extends object> = {
  steg: readonly S[];
  st: S;
  aktiv?: (string | number)[];
  vis: Vis<S>;
  style?: React.CSSProperties;
};

// Den skjulte målingen tegnes én gang per steg-liste (React.memo), så den ikke tegnes om ved hvert steg.
// Derfor må vis bare avhenge av steget og faste props for simuleringen (de endrer seg ikke under avspilling).
type MaalProps = { steg: readonly object[]; visRef: React.MutableRefObject<Vis<object>>; mref: React.RefObject<HTMLDivElement | null> };
const Maal = React.memo(function Maal({ steg, visRef, mref }: MaalProps) {
  return (
    <div ref={mref} aria-hidden="true" style={{ position: "absolute", left: 0, right: 0, top: 0, height: 0, overflow: "hidden", visibility: "hidden", pointerEvents: "none" }}>
      {steg.map((s, i) => <div key={i} style={{ display: "flow-root" }}>{visRef.current(s, [])}</div>)}
    </div>
  );
}, (a, b) => a.steg === b.steg);

export function ReservertHoyde<S extends object>({ steg, st, aktiv, vis, style }: Props<S>) {
  const [h, setH] = React.useState(0);
  const mref = React.useRef<HTMLDivElement>(null);
  const visRef = React.useRef(vis as Vis<object>); // får bare steg fra den samme listen
  visRef.current = vis as Vis<object>;
  const maal = React.useCallback(() => {
    const m = mref.current;
    if (!m) return;
    let mx = 0;
    for (const c of Array.from(m.children) as HTMLElement[]) mx = Math.max(mx, c.offsetHeight);
    const nh = Math.ceil(mx);
    setH(p => (p === nh ? p : nh));
  }, []);
  // Måles på nytt ved hvert steg, ved endret skjermbredde og når skriftene er lastet. Da følger målet med layouten.
  React.useLayoutEffect(() => { maal(); });
  React.useEffect(() => {
    const fonts = (document as Document & { fonts?: { ready: Promise<unknown> } }).fonts;
    let avbrutt = false;
    fonts?.ready.then(() => { if (!avbrutt) maal(); });
    window.addEventListener("resize", maal);
    const raf = requestAnimationFrame(maal);
    return () => { avbrutt = true; cancelAnimationFrame(raf); window.removeEventListener("resize", maal); };
  }, [maal]);
  return (
    <div style={{ position: "relative", display: "flow-root", minHeight: h, ...style }}>
      {vis(st, aktiv)}
      <Maal steg={steg} visRef={visRef} mref={mref} />
    </div>
  );
}
