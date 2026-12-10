import { FELT_FARGE, type Felt } from "./riscv";

// Figurer for forelesning 3. Fargene for bitfeltene og registrene er de samme i hele forelesningen (FELT_FARGE i riscv.ts).

// En instruksjon som rader med fargede felt. Øverst står bitposisjonene, og under feltnavnet og binærverdien.
export function FeltRad({ felt, tittel }: { felt: Felt[]; tittel?: string }) {
  return (
    <div className="t4160-felt-rad" role="img" aria-label={tittel ?? "Bitfelt for instruksjonen"}>
      {felt.map((f, i) => {
        const bredde = f.hoy - f.lav + 1;
        return (
          <div
            key={i}
            className="t4160-felt"
            style={{ flex: `${bredde} 0 ${bredde * 22}px`, background: f.farge }}
          >
            <span className="t4160-felt-bits">{f.hoy === f.lav ? f.hoy : `${f.hoy}–${f.lav}`}</span>
            <span className="t4160-felt-navn">{f.navn}</span>
            <span className="t4160-felt-verdi">{f.verdi}</span>
          </div>
        );
      })}
    </div>
  );
}

// Forklaringen av fargene, slik at leseren kan se hvilket felt som er hvilket.
export function FargeForklaring() {
  const navn: Array<[keyof typeof FELT_FARGE, string]> = [
    ["opcode", "opcode: hvilken gruppe instruksjonen tilhører"],
    ["funct3", "funct3: hvilken variant innen gruppen"],
    ["funct7", "funct7: flere operasjonskoder (bare R-type)"],
    ["rd", "rd: destinasjonsregisteret"],
    ["rs1", "rs1: første kilderegister"],
    ["rs2", "rs2: andre kilderegister"],
    ["imm", "imm: konstant eller offset"],
  ];
  return (
    <ul className="t4160-fargeforklaring">
      {navn.map(([nokkel, tekst]) => (
        <li key={nokkel}><span className="t4160-farge-prikk" style={{ background: FELT_FARGE[nokkel] }} />{tekst}</li>
      ))}
    </ul>
  );
}

// Stakken for et funksjonskall, som i lysark 27. Stakken vokser nedover mot lavere adresser.
export function StakkFigur() {
  const boks = (y: number, h: number, tekst: string, farge: string) => (
    <g key={tekst + y}>
      <rect x={150} y={y} width={180} height={h} fill={farge} stroke="currentColor" strokeWidth={1.5} />
      <text x={240} y={y + h / 2 + 5} textAnchor="middle" fontSize={14} fill="currentColor">{tekst}</text>
    </g>
  );
  return (
    <svg viewBox="0 0 480 360" role="img" aria-label="Stakken ved et funksjonskall" className="t4160-svg">
      <text x={20} y={22} fontSize={14} fill="currentColor">Høye adresser</text>
      <text x={20} y={344} fontSize={14} fill="currentColor">Lave adresser</text>
      {boks(60, 40, "Lagrede argumentregistre (hvis noen)", "#e8f4f4")}
      {boks(100, 40, "Returadresse (ra)", "#e8f4f4")}
      {boks(140, 40, "Lagrede registre (hvis noen)", "#dfeef6")}
      {boks(180, 60, "Lokale variabler og strukturer (hvis noen)", "#dfeef6")}
      <line x1={340} y1={60} x2={340} y2={240} stroke="currentColor" strokeWidth={1.2} />
      <text x={350} y={66} fontSize={14} fill="currentColor">FP peker på øverste ord</text>
      <text x={350} y={246} fontSize={14} fill="currentColor">SP peker på nederste ord</text>
      <path d="M 330 66 L 330 66" stroke="#e07a1f" strokeWidth={2} />
      <path d="M 330 240 L 330 240" stroke="#e07a1f" strokeWidth={2} />
      <defs>
        <marker id="pil" viewBox="0 0 10 10" refX="8" refY="5" markerWidth={6} markerHeight={6} orient="auto">
          <path d="M 0 0 L 10 5 L 0 10 z" fill="#e07a1f" />
        </marker>
      </defs>
      <text x={20} y={330} fontSize={12} fill="currentColor">Stakken vokser mot lavere adresser. Hver funksjon har sitt eget område mellom FP og SP.</text>
    </svg>
  );
}

// Minnet som tabell av bytes: adresse, verdi i desimal og i heksadesimal. Brukes til å vise lagring og lasting.
export function MinneTabell({ minne, rader }: { minne: Record<number, number>; rader: number[] }) {
  return (
    <table className="t4160-tabell t4160-minnetabell">
      <thead><tr><th>Adresse</th><th>Byte (hex)</th><th>Byte (binær)</th></tr></thead>
      <tbody>
        {rader.map(adr => {
          const v = minne[adr];
          const finnes = v !== undefined;
          return (
            <tr key={adr} className={finnes ? "is-aktiv" : undefined}>
              <td>{adr}</td>
              <td>{finnes ? "0x" + v.toString(16).toUpperCase().padStart(2, "0") : "–"}</td>
              <td>{finnes ? v.toString(2).padStart(8, "0") : "–"}</td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
