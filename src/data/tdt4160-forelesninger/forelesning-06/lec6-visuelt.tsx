import { type ReactNode } from "react";
import { brikkeStil } from "../forelesning-03/lec3-farger";
import { INAKTIV_STIL, ROLLE_FOR, ledningFarge, type Rolle } from "../shared/farger";
import { LATENS_PS, bitsFraFelt, toyPositive, type Felt, type Format, type ToyFelt } from "./lec6-logikk";

// Tegningene i forelesning 6. Fargene følger palettstandarden: fortegn = valg (oransje),
// eksponent = tilstand (gul), fraksjon = verdi (blå). Aktive deler er farget, og resten er nedtonet.

// Chip for ett bit. Et bit som er 1 får rollefargen, og et bit som er 0 blir nedtonet.
function bitStil(bit: string, rolle: Rolle) {
  return bit === "1" ? brikkeStil(rolle) : INAKTIV_STIL;
}

function BitGruppe({ navn, bits, rolle }: { navn: string; bits: string; rolle: Rolle }) {
  return (
    <div className="t4160-f6-gruppe">
      <span className="t4160-f6-navn">{navn}</span>
      <div className="t4160-f6-bitrad">
        {bits.split("").map((b, i, alle) => (
          // Bitene står i grupper på fire, så heksadesimal-sifrene er lette å finne igjen.
          <span
            key={i}
            className="t4160-chip"
            style={{ ...bitStil(b, rolle), marginRight: (i + 1) % 4 === 0 && i < alle.length - 1 ? 10 : 0 }}
            aria-label={`${navn}, bit ${i + 1}, verdi ${b}`}
          >
            {b}
          </span>
        ))}
      </div>
    </div>
  );
}

// Bitfeltet for et flyttall: fortegn, eksponent og fraksjon, med samme farger som i tabellen under.
export function FeltBits({ x, f }: { x: Felt; f: Format }) {
  const streng = bitsFraFelt(x, f).toString(2).padStart(1 + f.eksponentBit + f.fraksjonBit, "0");
  const fortegn = streng.slice(0, 1);
  const eksponent = streng.slice(1, 1 + f.eksponentBit);
  const fraksjon = streng.slice(1 + f.eksponentBit);
  return (
    <div className="t4160-f6-felt" role="group" aria-label={`Bitfelt for ${f.navn}`}>
      <BitGruppe navn="fortegn" bits={fortegn} rolle={ROLLE_FOR.valg} />
      <BitGruppe navn={`eksponent (${f.eksponentBit} bit)`} bits={eksponent} rolle={ROLLE_FOR.tilstand} />
      <BitGruppe navn={`fraksjon (${f.fraksjonBit} bit)`} bits={fraksjon} rolle={ROLLE_FOR.verdi} />
    </div>
  );
}

// Det forenklede 8-bit-formatet: fortegn (oransje), eksponent uten bias (gul) og fraksjon 0,fff (blå).
export function FeltBits8({ x }: { x: ToyFelt }) {
  const eksponent = x.eksp.toString(2).padStart(4, "0");
  const fraksjon = x.frac.toString(2).padStart(3, "0");
  return (
    <div className="t4160-f6-felt" role="group" aria-label="Bitfelt for det forenklede 8-bit-formatet">
      <BitGruppe navn="fortegn (1 bit)" bits={String(x.s)} rolle={ROLLE_FOR.valg} />
      <BitGruppe navn="eksponent (4 bit, uten bias)" bits={eksponent} rolle={ROLLE_FOR.tilstand} />
      <BitGruppe navn="fraksjon (3 bit, 0,fff)" bits={fraksjon} rolle={ROLLE_FOR.verdi} />
    </div>
  );
}

// Tallinjen for det forenklede formatet. Aksen er logaritmisk (2^k), så hver oktav får like mange punkter.
// Tettheten av punkter viser presisjonen: den er størst nær null og blir mindre for store tall.
export function FigurTallinje({ valgt }: { valgt?: number }) {
  const punkter = toyPositive();
  const bredde = 520;
  const x = (v: number) => 30 + ((Math.log2(v) + 3) / 18) * (bredde - 40);
  const merker = [-3, 0, 5, 10, 15];
  return (
    <svg viewBox={`0 0 ${bredde} 120`} role="img" aria-label="Tallinjen for det forenklede 8-bit-formatet fra 0,125 til 28 672" className="t4160-f6-svg">
      <line x1={30} y1={70} x2={bredde - 10} y2={70} stroke="var(--muted)" strokeWidth={1.5} />
      {merker.map(k => (
        <g key={k}>
          <line x1={x(2 ** k)} y1={64} x2={x(2 ** k)} y2={76} stroke="var(--muted)" strokeWidth={1} />
          <text x={x(2 ** k)} y={92} textAnchor="middle" style={{ fill: "var(--muted)", fontSize: 12 }}>2<tspan dy={-5} fontSize={9}>{k}</tspan></text>
        </g>
      ))}
      {punkter.map(p => {
        const aktiv = valgt !== undefined && p.verdi === valgt;
        return <circle key={p.verdi} cx={x(p.verdi)} cy={70} r={aktiv ? 6 : 3} style={{ fill: ledningFarge(true, aktiv ? ROLLE_FOR.tilstand : ROLLE_FOR.verdi) }} />;
      })}
      <text x={30} y={18} style={{ fill: "var(--muted)", fontSize: 12 }}>Positive verdier, logaritmisk akse. Under 0,0625 rundes tallet ned til null.</text>
    </svg>
  );
}

// Ett flyttall som en rad med 32 bit. Fortegn er oransje, eksponent gul og mantisse blå, som i bitfeltet over.
export function FeltRad({ navn, x, f }: { navn: string; x: Felt; f: Format }) {
  const streng = bitsFraFelt(x, f).toString(2).padStart(1 + f.eksponentBit + f.fraksjonBit, "0");
  return (
    <div className="t4160-f6-linje">
      <span className="t4160-f6-rad-navn">{navn}</span>
      <div className="t4160-f6-bitrad t4160-f6-kompakt" aria-label={`${navn}, ${streng}`}>
        {streng.split("").map((b, i, alle) => {
          const rolle = i === 0 ? ROLLE_FOR.valg : i <= f.eksponentBit ? ROLLE_FOR.tilstand : ROLLE_FOR.verdi;
          return (
            <span key={i} className="t4160-chip" style={{ ...bitStil(b, rolle), marginRight: (i + 1) % 4 === 0 && i < alle.length - 1 ? 8 : 0 }}>{b}</span>
          );
        })}
      </div>
    </div>
  );
}

// En mellomregning som en rad med bit, høyrejustert til samme lengde som de andre radene. Da ser man skiftene.
export function MellomRad({ navn, bits, lengde, rolle }: { navn: string; bits: string; lengde: number; rolle: Rolle }) {
  const p = bits.padStart(lengde, "0");
  return (
    <div className="t4160-f6-linje">
      <span className="t4160-f6-rad-navn">{navn}</span>
      <div className={`t4160-f6-bitrad t4160-f6-kompakt${lengde > 32 ? " t4160-f6-bryt" : ""}`}>
        {p.split("").map((b, i, alle) => (
          <span key={i} className="t4160-chip" style={{ ...bitStil(b, rolle), marginRight: (alle.length - 1 - i) % 4 === 0 && i < alle.length - 1 ? 8 : 0 }}>{b}</span>
        ))}
      </div>
    </div>
  );
}

// En brikke som merker et steg med samme farge som feltet det gjelder.
export function Merke({ rolle, children }: { rolle: Rolle; children: ReactNode }) {
  return <span className="t4160-chip" style={brikkeStil(rolle)}>{children}</span>;
}

// ---- Den kritiske stien for lw ----

// Stolpen viser latensene etter hverandre på den kritiske stien for lw, med slacken til slutt.
// Lengdene er proporsjonale med latensene i ps.
const STI_LW: { navn: string; ps: number; rolle: Rolle }[] = [
  { navn: "Instruksjonsminne", ps: LATENS_PS.instruksjonsminne, rolle: ROLLE_FOR.instruksjon },
  { navn: "Registre, les", ps: LATENS_PS.registerLes, rolle: ROLLE_FOR.kilde },
  { navn: "ALU", ps: LATENS_PS.alu, rolle: ROLLE_FOR.tilstand },
  { navn: "Datminne", ps: LATENS_PS.datminne, rolle: ROLLE_FOR.minne },
  { navn: "Registre, skriv", ps: LATENS_PS.registerSkriv, rolle: ROLLE_FOR.mål },
];

export function FigurLwSti({ slack = 200 }: { slack?: number }) {
  const total = STI_LW.reduce((s, d) => s + d.ps, 0) + slack;
  return (
    <div className="t4160-f6-sti" role="img" aria-label={`Lengste sti for lw: ${STI_LW.reduce((s, d) => s + d.ps, 0)} ps, med ${slack} ps slack`}>
      {STI_LW.map(d => (
        <div key={d.navn} style={{ ...brikkeStil(d.rolle), flexGrow: d.ps, flexBasis: 0, padding: "6px 4px", fontSize: 12, textAlign: "center", borderRadius: 4 }}>
          {d.navn}<br />{d.ps} ps
        </div>
      ))}
      <div style={{ flexGrow: slack, flexBasis: 0, padding: "6px 4px", fontSize: 12, textAlign: "center", border: "1px dashed var(--line)", borderRadius: 4, color: "var(--muted)" }}>
        Slack<br />{slack} ps
      </div>
      <span className="t4160-sim-merk" style={{ flexBasis: "100%" }}>Klokkeperiode: {total - slack} ps + {slack} ps slack = {total} ps</span>
    </div>
  );
}
