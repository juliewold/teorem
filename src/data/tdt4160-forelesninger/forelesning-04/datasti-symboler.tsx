import { rolleStil, type Rolle } from "../forelesning-03/lec3-farger";

// Symbolene for komponentene i datastien, tegnet som i læreboken (figur 4.19 og 4.21). Brukes både i datastiene og i
// komponentfigurene i 4.1, så samme komponent ser likt ut overalt. Teksten står på faste brøkdeler av boksen, så
// symbolet kan tegnes i ulik størrelse. Skriften og strekene skaleres med u.

export type Boks = { x: number; y: number; w: number; h: number };
export type SymbolProps = Boks & { aktiv: boolean; rolle: Rolle; u?: number };

type Etikett = { fx: number; fy: number; t: string; s: number; fet?: boolean; a?: "start" | "middle" | "end" };
type Stil = { fill: string; stroke: string; tekst: string; op: number; tekstOp: number; sw: number };

function stilFor(aktiv: boolean, rolle: Rolle): Stil {
  // Inaktive symboler har grå kant og nedtonet flate, som før. Aktive har rollefargen.
  if (!aktiv) return { fill: "var(--surface)", stroke: "var(--muted)", tekst: "var(--fg)", op: 0.5, tekstOp: 0.7, sw: 1.8 };
  const s = rolleStil(rolle);
  return { fill: s.bg, stroke: s.c, tekst: s.tekst, op: 1, tekstOp: 1, sw: 2.6 };
}

function Etiketter({ b, liste, st, u }: { b: Boks; liste: Etikett[]; st: Stil; u: number }) {
  return (
    <>
      {liste.map((e, i) => (
        <text
          key={i}
          x={b.x + e.fx * b.w}
          y={b.y + e.fy * b.h}
          textAnchor={e.a ?? "middle"}
          style={{ fill: st.tekst, opacity: st.tekstOp, fontSize: e.s * u, fontWeight: e.fet ? 700 : 400 }}
        >
          {e.t}
        </text>
      ))}
    </>
  );
}

// Rektangel for PC, instruksjonsminne, registerfil og dataminne.
function Rektangel({ b, st, u }: { b: Boks; st: Stil; u: number }) {
  return <rect x={b.x} y={b.y} width={b.w} height={b.h} rx={3} fill={st.fill} stroke={st.stroke} strokeWidth={st.sw * u} opacity={st.op} />;
}

// Ellipse for Imm Gen og ALU control.
function Ellipse({ b, st, u }: { b: Boks; st: Stil; u: number }) {
  return <ellipse cx={b.x + b.w / 2} cy={b.y + b.h / 2} rx={b.w / 2} ry={b.h / 2} fill={st.fill} stroke={st.stroke} strokeWidth={st.sw * u} opacity={st.op} />;
}

// Trapes med innhakk på venstre side, for adderere og ALU. Høyre side er kortere enn den venstre.
function Trapes({ b, st, u }: { b: Boks; st: Stil; u: number }) {
  const { x, y, w, h } = b;
  const punkter = [
    [x, y],
    [x + w, y + 0.25 * h],
    [x + w, y + 0.75 * h],
    [x, y + h],
    [x, y + 0.7 * h],
    [x + 0.3 * w, y + 0.5 * h],
    [x, y + 0.3 * h],
  ];
  return <polygon points={punkter.map(([a, c]) => `${a},${c}`).join(" ")} fill={st.fill} stroke={st.stroke} strokeWidth={st.sw * u} opacity={st.op} />;
}

// Multiplekser: avrundet rektangel med 0 og 1 på inngangene, og M u x i midten.
function Pille({ b, st, u }: { b: Boks; st: Stil; u: number }) {
  return <rect x={b.x} y={b.y} width={b.w} height={b.h} rx={b.w / 2} fill={st.fill} stroke={st.stroke} strokeWidth={st.sw * u} opacity={st.op} />;
}

export function PcSymbol(p: SymbolProps) {
  const u = p.u ?? 1;
  const st = stilFor(p.aktiv, p.rolle);
  return (
    <g>
      <Rektangel b={p} st={st} u={u} />
      <Etiketter b={p} u={u} st={st} liste={[{ fx: 0.5, fy: 0.54, t: "PC", s: 21, fet: true }]} />
    </g>
  );
}

// Adderer. Med sum = true står «Add» og «Sum», som for adderen som regner ut hoppadressen.
export function AddSymbol(p: SymbolProps & { sum?: boolean }) {
  const u = p.u ?? 1;
  const st = stilFor(p.aktiv, p.rolle);
  const liste: Etikett[] = p.sum
    ? [{ fx: 0.3, fy: 0.52, t: "Add", s: 20, fet: true }, { fx: 0.78, fy: 0.5, t: "Sum", s: 17 }]
    : [{ fx: 0.5, fy: 0.52, t: "Add", s: 20, fet: true }];
  return (
    <g>
      <Trapes b={p} st={st} u={u} />
      <Etiketter b={p} u={u} st={st} liste={liste} />
    </g>
  );
}

export function ImemSymbol(p: SymbolProps) {
  const u = p.u ?? 1;
  const st = stilFor(p.aktiv, p.rolle);
  return (
    <g>
      <Rektangel b={p} st={st} u={u} />
      <Etiketter
        b={p}
        u={u}
        st={st}
        liste={[
          { fx: 0.07, fy: 0.12, t: "Read", s: 17, a: "start" },
          { fx: 0.07, fy: 0.23, t: "address", s: 17, a: "start" },
          { fx: 0.5, fy: 0.52, t: "Instruction", s: 17 },
          { fx: 0.5, fy: 0.63, t: "[31-0]", s: 17 },
          { fx: 0.5, fy: 0.81, t: "Instruction", s: 18, fet: true },
          { fx: 0.5, fy: 0.92, t: "memory", s: 18, fet: true },
        ]}
      />
    </g>
  );
}

export function RegSymbol(p: SymbolProps) {
  const u = p.u ?? 1;
  const st = stilFor(p.aktiv, p.rolle);
  return (
    <g>
      <Rektangel b={p} st={st} u={u} />
      <Etiketter
        b={p}
        u={u}
        st={st}
        liste={[
          { fx: 0.06, fy: 0.09, t: "Read", s: 17, a: "start" },
          { fx: 0.06, fy: 0.18, t: "register 1", s: 17, a: "start" },
          { fx: 0.06, fy: 0.29, t: "Read", s: 17, a: "start" },
          { fx: 0.06, fy: 0.38, t: "register 2", s: 17, a: "start" },
          { fx: 0.06, fy: 0.59, t: "Write", s: 17, a: "start" },
          { fx: 0.06, fy: 0.68, t: "register", s: 17, a: "start" },
          { fx: 0.06, fy: 0.85, t: "Write", s: 17, a: "start" },
          { fx: 0.06, fy: 0.94, t: "data", s: 17, a: "start" },
          { fx: 0.93, fy: 0.22, t: "Read", s: 17, a: "end" },
          { fx: 0.93, fy: 0.29, t: "data 1", s: 17, a: "end" },
          { fx: 0.93, fy: 0.6, t: "Read", s: 17, a: "end" },
          { fx: 0.93, fy: 0.68, t: "data 2", s: 17, a: "end" },
          { fx: 0.92, fy: 0.94, t: "Registers", s: 18, fet: true, a: "end" },
        ]}
      />
    </g>
  );
}

export function ImmGenSymbol(p: SymbolProps) {
  const u = p.u ?? 1;
  const st = stilFor(p.aktiv, p.rolle);
  return (
    <g>
      <Ellipse b={p} st={st} u={u} />
      <Etiketter
        b={p}
        u={u}
        st={st}
        liste={[
          { fx: 0.5, fy: 0.46, t: "Imm", s: 19, fet: true },
          { fx: 0.5, fy: 0.63, t: "Gen", s: 19, fet: true },
        ]}
      />
    </g>
  );
}

export function AluControlSymbol(p: SymbolProps) {
  const u = p.u ?? 1;
  const st = stilFor(p.aktiv, p.rolle);
  return (
    <g>
      <Ellipse b={p} st={st} u={u} />
      <Etiketter
        b={p}
        u={u}
        st={st}
        liste={[
          { fx: 0.5, fy: 0.46, t: "ALU", s: 19, fet: true },
          { fx: 0.5, fy: 0.64, t: "control", s: 19 },
        ]}
      />
    </g>
  );
}

export function AluSymbol(p: SymbolProps) {
  const u = p.u ?? 1;
  const st = stilFor(p.aktiv, p.rolle);
  return (
    <g>
      <Trapes b={p} st={st} u={u} />
      <Etiketter
        b={p}
        u={u}
        st={st}
        liste={[
          { fx: 0.4, fy: 0.52, t: "ALU", s: 20, fet: true },
          { fx: 0.73, fy: 0.32, t: "Zero", s: 15 },
          { fx: 0.72, fy: 0.51, t: "ALU", s: 15 },
          { fx: 0.69, fy: 0.65, t: "result", s: 15 },
        ]}
      />
    </g>
  );
}

// Multiplekser med 0 og 1 på inngangene. topp og bunn er merkene som står øverst og nederst.
export function MuxSymbol(p: SymbolProps & { topp: string; bunn: string }) {
  const u = p.u ?? 1;
  const st = stilFor(p.aktiv, p.rolle);
  return (
    <g>
      <Pille b={p} st={st} u={u} />
      <Etiketter
        b={p}
        u={u}
        st={st}
        liste={[
          { fx: 0.5, fy: 0.16, t: p.topp, s: 16, fet: true },
          { fx: 0.5, fy: 0.93, t: p.bunn, s: 16, fet: true },
          { fx: 0.5, fy: 0.39, t: "M", s: 13, fet: true },
          { fx: 0.5, fy: 0.5, t: "u", s: 13, fet: true },
          { fx: 0.5, fy: 0.61, t: "x", s: 13, fet: true },
        ]}
      />
    </g>
  );
}

export function DmemSymbol(p: SymbolProps) {
  const u = p.u ?? 1;
  const st = stilFor(p.aktiv, p.rolle);
  return (
    <g>
      <Rektangel b={p} st={st} u={u} />
      <Etiketter
        b={p}
        u={u}
        st={st}
        liste={[
          { fx: 0.05, fy: 0.28, t: "Address", s: 17, a: "start" },
          { fx: 0.96, fy: 0.23, t: "Read", s: 17, a: "end" },
          { fx: 0.96, fy: 0.32, t: "data", s: 17, a: "end" },
          { fx: 0.05, fy: 0.78, t: "Write", s: 17, a: "start" },
          { fx: 0.05, fy: 0.88, t: "data", s: 17, a: "start" },
          { fx: 0.7, fy: 0.71, t: "Data", s: 18, fet: true },
          { fx: 0.7, fy: 0.81, t: "memory", s: 18, fet: true },
        ]}
      />
    </g>
  );
}
