import { useState } from "react";

// Gjenbrukbar PDF-visning med zoom og sidenavigasjon. Bruker leserens egen PDF-visning i en ramme,
// og styrer zoom og side med fragmentet i lenken (#zoom=, #page=).
const ZOOM = [
  { verdi: "75", tekst: "75 %" },
  { verdi: "100", tekst: "100 %" },
  { verdi: "125", tekst: "125 %" },
  { verdi: "150", tekst: "150 %" },
  { verdi: "page-width", tekst: "Tilpass bredde" },
];

export function PdfVisning({ kilde, tittel, sider }: { kilde: string; tittel: string; sider?: number }) {
  const [side, setSide] = useState(1);
  const [zoom, setZoom] = useState("page-width");
  const forrigeSide = () => setSide(s => Math.max(1, s - 1));
  const nesteSide = () => setSide(s => (sider ? Math.min(sider, s + 1) : s + 1));

  return (
    <div className="t4160-pdf">
      <div className="t4160-pdf-verktoy" role="toolbar" aria-label="PDF-verktøy">
        <button type="button" className="t4160-ref-knapp" onClick={forrigeSide} disabled={side <= 1}>◀ Forrige side</button>
        <span className="t4160-pdf-side" aria-live="polite">Side {side}{sider ? ` av ${sider}` : ""}</span>
        <button type="button" className="t4160-ref-knapp" onClick={nesteSide} disabled={sider !== undefined && side >= sider}>Neste side ▶</button>
        <label className="t4160-pdf-zoom">
          Zoom
          <select value={zoom} onChange={event => setZoom(event.target.value)}>
            {ZOOM.map(z => <option key={z.verdi} value={z.verdi}>{z.tekst}</option>)}
          </select>
        </label>
      </div>
      <iframe
        title={tittel}
        src={`${kilde}#page=${side}&zoom=${zoom}`}
        className="t4160-ref-ramme"
      />
      <p className="t4160-ref-merk">
        <a href={kilde} target="_blank" rel="noreferrer">Åpne hele dokumentet i ny fane</a>
      </p>
    </div>
  );
}
