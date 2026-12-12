import { useState } from "react";
import { DatastiTegning, VisningsValg, type KompTekst, type Visning } from "../forelesning-04/datasti-tegning";
import { DatastiEnkel } from "../forelesning-04/datasti-enkel";
import { brikkeStil } from "../forelesning-03/lec3-farger";
import { LATENS_PS } from "./lec6-logikk";

// Den kritiske stien for lw i den enkeltsykle datastien (forelesningens side 23–27).
// Stien går fra instruksjonsminnet via registerfila (les), ALUSrc-multiplekseren og ALU til dataminnet,
// og videre via MemtoReg-multiplekseren tilbake til skrivedata i registerfila.
// Komponentene og ledningene på stien er aktive. Resten er nedtonet, og latensene står ved komponentene.

const STI_KOMP = new Set(["imem", "regs", "amux", "alu", "dmem", "mmux"]);
const STI_VEI = new Set(["imemOut", "trunkTop", "rs1", "rd1", "rd2", "aluB", "aluRes", "dmemLes", "mmuxUt"]);

// Latensene ved komponentene. Add 1 og Add 2 er ikke på lw-stien, og er nedtonet.
const LATENS_MED: KompTekst[] = [
  { x: 380, y: 650, linjer: [`${LATENS_PS.instruksjonsminne} ps`], storrelse: 15 },
  { x: 775, y: 640, linjer: [`${LATENS_PS.registerLes} ps`], storrelse: 15 },
  { x: 990, y: 664, linjer: [`${LATENS_PS.alu} ps`], storrelse: 15 },
  { x: 1200, y: 700, linjer: [`${LATENS_PS.datminne} ps`], storrelse: 15 },
  { x: 1000, y: 1050, linjer: [`${LATENS_PS.registerSkriv} ps`], storrelse: 15 },
  { x: 412, y: 376, linjer: [`${LATENS_PS.add1} ps`], farge: "var(--muted)", storrelse: 14 },
  { x: 1004, y: 425, linjer: [`${LATENS_PS.add2} ps`], farge: "var(--muted)", storrelse: 14 },
];

// Samme latenser, plassert i figur 4.19 uten kontrollenheten.
const LATENS_UTEN: KompTekst[] = [
  { x: 362, y: 772, linjer: [`${LATENS_PS.instruksjonsminne} ps`], storrelse: 15 },
  { x: 903, y: 444, linjer: [`${LATENS_PS.registerLes} ps`], storrelse: 15 },
  { x: 1280, y: 492, linjer: [`${LATENS_PS.alu} ps`], storrelse: 15 },
  { x: 1520, y: 704, linjer: [`${LATENS_PS.datminne} ps`], storrelse: 15 },
  { x: 1000, y: 1088, linjer: [`${LATENS_PS.registerSkriv} ps`], storrelse: 15 },
  { x: 405, y: 300, linjer: [`${LATENS_PS.add1} ps`], farge: "var(--muted)", storrelse: 14 },
  { x: 1300, y: 404, linjer: [`${LATENS_PS.add2} ps`], farge: "var(--muted)", storrelse: 14 },
];

// Summen langs stien og klokkeperioden. Lw har den lengste stien, og den bestemmer klokken.
const STI_SUM = LATENS_PS.instruksjonsminne + LATENS_PS.registerLes + LATENS_PS.alu + LATENS_PS.datminne + LATENS_PS.registerSkriv;
const SLACK = 200;

export function KritiskStiFigur() {
  // Samme figur som i forelesning 4, i begge visningene.
  const [visning, setVisning] = useState<Visning>("med");
  const aria = `Den kritiske stien for lw i enkeltsykelprosessoren: instruksjonsminne, registre, ALU, dataminne og skriv tilbake til registrene${visning === "uten" ? ", uten kontrollenheten" : ""}`;
  return (
    <div>
      <VisningsValg visning={visning} onEndre={setVisning} />
      {visning === "uten" ? (
        <DatastiEnkel komp={STI_KOMP} veier={STI_VEI} aria={aria} kompTekst={LATENS_UTEN} />
      ) : (
        <DatastiTegning komp={STI_KOMP} veier={STI_VEI} aria={aria} kompTekst={LATENS_MED} />
      )}
      <div style={{ display: "flex", gap: 12, flexWrap: "wrap", fontSize: 13, margin: "8px 0" }}>
        <span style={{ ...brikkeStil("minne"), borderRadius: 4, padding: "2px 8px" }}>På lw-stien: uthevet, latensen legges til</span>
        <span style={{ background: "var(--surface)", color: "var(--muted)", border: "1px dashed var(--muted)", borderRadius: 4, padding: "2px 8px" }}>Ikke på stien: nedtonet, påvirker ikke klokken</span>
      </div>
      <p className="t4160-sim-merk">
        Stien: {LATENS_PS.instruksjonsminne} + {LATENS_PS.registerLes} + {LATENS_PS.alu} + {LATENS_PS.datminne} + {LATENS_PS.registerSkriv} = {STI_SUM} ps.
        Med {SLACK} ps slack: klokkeperiode = {STI_SUM} + {SLACK} = {STI_SUM + SLACK} ps, og makshastighet = 1 / {STI_SUM + SLACK} ps = 1 GHz.
      </p>
    </div>
  );
}
