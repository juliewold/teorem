// Tester for forelesning 7 i TDT4160 (samlebåndsprosessoren med fem steg).
// Forventede verdier kommer fra læreboken (kapittel 4.6 og 4.7, figur 4.43 og figur 4.22), lysark 11–38 i forelesningen,
// og eksamen: D25 6.1 (kontrollsignaler), 23D 4a (avhengigheter), K24 3.2 (avhengigheter), og 22K 1 (klokkeperiode).
// Forelesning 7 importerer tallene fra forelesning 6, så begge modulene kompileres og lastes sammen.

import assert from "node:assert/strict";
import { mkdtemp, mkdir, readFile, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { pathToFileURL } from "node:url";
import { test } from "node:test";
import ts from "typescript";

const base = new URL("../src/data/tdt4160-forelesninger/", import.meta.url);
const tmp = await mkdtemp(join(tmpdir(), "t4160-f7-"));

// Kompilerer en TypeScript-fil til .mjs i en midlertidig mappe. Importene mellom forelesningene peker på .mjs-filene.
async function kompiler(relativSti) {
  const kilde = await readFile(new URL(relativSti, base), "utf8");
  const med = kilde.replace(/from "\.\.\/forelesning-06\/lec6-logikk"/g, 'from "../forelesning-06/lec6-logikk.mjs"');
  const { outputText } = ts.transpileModule(med, {
    compilerOptions: { module: ts.ModuleKind.ES2022, target: ts.ScriptTarget.ES2022 },
  });
  const mål = join(tmp, relativSti.replace(/\.ts$/, ".mjs"));
  await mkdir(dirname(mål), { recursive: true });
  await writeFile(mål, outputText);
  return mål;
}

const lec6 = await import(pathToFileURL(await kompiler("forelesning-06/lec6-logikk.ts")).href);
const f7 = await import(pathToFileURL(await kompiler("forelesning-07/lec7-logikk.ts")).href);
const {
  STEG, K22_STEG_PS, PROGRAM, KONTROLLORD,
  klokkeperiode, idealKlokke, samlebandSykler, sammenlign, latensSamleband,
  stegVed, tidsdiagram, signalerIRegister, verdierIRegister,
  avhengigheter, farerFra, erFare, enkeltLatens, fullfort, farerVed,
} = f7;

// Hjelpere for å lese verdier i diagrammet og i kontrollordet.
const rad = (i) => tidsdiagram(5)[i];

// ---- Steg og klokkeperiode ----

test("fem steg i rekkefølgen IF, ID, EX, MEM, WB", () => {
  assert.deepEqual([...STEG], ["IF", "ID", "EX", "MEM", "WB"]);
});

test("klokkeperioden er det tregeste steget (200 ps i F6-tallene)", () => {
  assert.equal(klokkeperiode(), 200);
});

test("ideell klokkeperiode er 800 ps delt på 5 steg, altså 160 ps", () => {
  assert.equal(idealKlokke(), 160);
});

test("22K 1: klokkeperioden er det tregeste steget, 305 ps", () => {
  assert.equal(klokkeperiode(K22_STEG_PS), 305);
});

// ---- Oppstartskostnad og diagram ----

test("n instruksjoner bruker n + 4 sykler i samlebåndet", () => {
  assert.equal(samlebandSykler(1), 5);
  assert.equal(samlebandSykler(5), 9);
  assert.equal(samlebandSykler(96), 100);
  assert.equal(samlebandSykler(0), 0);
});

test("instruksjon 0 går gjennom alle fem stegene i sykel 1 til 5", () => {
  assert.deepEqual(rad(0), ["IF", "ID", "EX", "MEM", "WB", null, null, null, null]);
});

test("instruksjon 1 starter i sykel 2, og de to instruksjonene er i ulike steg samtidig", () => {
  assert.deepEqual(rad(1), [null, "IF", "ID", "EX", "MEM", "WB", null, null, null]);
  assert.equal(stegVed(0, 2), "ID");
  assert.equal(stegVed(1, 2), "IF");
});

test("stegVed gir null før instruksjonen er hentet og etter at den er fullført", () => {
  assert.equal(stegVed(2, 1), null);
  assert.equal(stegVed(0, 6), null);
});

// ---- Sammenligning av prosessorene ----

test("5 instruksjoner: enkeltsyklus 4000 ps, samlebånd 9 · 200 = 1800 ps, speedup 2,22", () => {
  const s = sammenlign(PROGRAM.fri);
  assert.equal(s.enkelt.klokke, 800);
  assert.equal(s.enkelt.tid, 4000);
  assert.equal(s.samlebånd.sykler, 9);
  assert.equal(s.samlebånd.tid, 1800);
  assert.ok(Math.abs(s.speedup - 4000 / 1800) < 1e-9);
  assert.ok(Math.abs(s.samlebånd.cpi - 1.8) < 1e-9);
});

test("flersykel for samme program: 21 sykler med fire sykler per addi/R og fem per lw", () => {
  const s = sammenlign(PROGRAM.fri);
  assert.equal(s.flersykel.sykler, 21);
  assert.equal(s.flersykel.tid, 4200);
  assert.ok(Math.abs(s.flersykel.cpi - 4.2) < 1e-9);
});

test("kontrollprogrammet (add, lw, beq): enkeltsyklus 2400 ps, samlebånd 7 · 200 = 1400 ps", () => {
  const s = sammenlign(PROGRAM.kontroll);
  assert.equal(s.enkelt.tid, 2400);
  assert.equal(s.samlebånd.tid, 1400);
  assert.ok(Math.abs(s.speedup - 2400 / 1400) < 1e-9);
});

test("ved mange instruksjoner nærmer speedupen seg 4 når stegene ikke er balanserte (800/200)", () => {
  const lw1000 = Array.from({ length: 1000 }, () => ({ tekst: "lw x5, 16(x4)", type: "lw", rd: "x5", rs1: "x4" }));
  const s = sammenlign(lw1000);
  assert.ok(s.speedup > 3.97 && s.speedup < 4, `speedup ${s.speedup}`);
});

test("ved perfekt balanse (160 ps per steg) nærmer speedupen seg 5", () => {
  const like = { IF: 160, ID: 160, EX: 160, MEM: 160, WB: 160 };
  const lw1000 = Array.from({ length: 1000 }, () => ({ tekst: "lw x5, 16(x4)", type: "lw", rd: "x5", rs1: "x4" }));
  const s = sammenlign(lw1000, like);
  assert.ok(s.speedup > 4.9 && s.speedup < 5, `speedup ${s.speedup}`);
});

test("latensen per instruksjon øker i samlebåndet (1000 ps mot 800 ps), mens gjennomstrømningen øker", () => {
  assert.equal(latensSamleband(), 1000);
  assert.equal(enkeltLatens("lw"), 800);
  assert.ok(latensSamleband() > enkeltLatens("lw"));
});

test("enkeltsyklus-latens for R, lw, sw og beq følger forelesning 6", () => {
  assert.equal(enkeltLatens("R"), 600);
  assert.equal(enkeltLatens("lw"), 800);
  assert.equal(enkeltLatens("sw"), 700);
  assert.equal(enkeltLatens("beq"), 500);
  assert.equal(enkeltLatens("addi"), 600);
});

test("flersykel for R, lw, sw og beq følger forelesning 6 (4, 5, 4 og 3 sykler)", () => {
  assert.equal(lec6.FORLOP.R.length, 4);
  assert.equal(lec6.FORLOP.lw.length, 5);
  assert.equal(lec6.FORLOP.sw.length, 4);
  assert.equal(lec6.FORLOP.beq.length, 3);
});

// ---- Kontrollsignaler (D25 6.1) ----

test("D25 6.1: kontrollsignalene i samlebåndsregistrene i klokkesyklusen med I1 sw i WB, I2 lw i MEM, I3 addi i EX og I4 beq i ID", () => {
  // Fasiten: ID/EX ALUSrc=1, MemWrite=0, MemRead=0, RegWrite=1 (I3). EX/MEM MemWrite=0, MemRead=1, RegWrite=1, MemtoReg=1 (I2).
  // MEM/WB RegWrite=0, MemtoReg=X (I1).
  const idEx = verdierIRegister("addi", "ID/EX");
  assert.equal(idEx.ALUSrc, 1);
  assert.equal(idEx.MemWrite, 0);
  assert.equal(idEx.MemRead, 0);
  assert.equal(idEx.RegWrite, 1);
  const exMem = verdierIRegister("lw", "EX/MEM");
  assert.equal(exMem.MemWrite, 0);
  assert.equal(exMem.MemRead, 1);
  assert.equal(exMem.RegWrite, 1);
  assert.equal(exMem.MemtoReg, 1);
  const memWb = verdierIRegister("sw", "MEM/WB");
  assert.equal(memWb.RegWrite, 0);
  assert.equal(memWb.MemtoReg, "X");
});

test("kontrollordet for lw, sw og beq følger læreboken: ALUOp 00, 00 og 01", () => {
  assert.equal(KONTROLLORD.lw.ALUOp, "00");
  assert.equal(KONTROLLORD.sw.ALUOp, "00");
  assert.equal(KONTROLLORD.beq.ALUOp, "01");
  assert.equal(KONTROLLORD.R.ALUOp, "10");
});

test("signalene i et register blir færre nedover, fordi steg er brukt opp", () => {
  assert.equal(signalerIRegister("IF/ID").length, 7);
  assert.equal(signalerIRegister("ID/EX").length, 7);
  assert.deepEqual(signalerIRegister("EX/MEM"), ["Branch", "MemRead", "MemWrite", "MemtoReg", "RegWrite"]);
  assert.deepEqual(signalerIRegister("MEM/WB"), ["MemtoReg", "RegWrite"]);
});

test("ALUSrc og ALUOp brukes i EX, så de er ikke i EX/MEM eller MEM/WB", () => {
  assert.ok(!signalerIRegister("EX/MEM").includes("ALUSrc"));
  assert.ok(!signalerIRegister("MEM/WB").includes("ALUOp"));
});

// ---- Avhengigheter og farer ----

test("K24 3.2: I2 er avhengig av I1, I4 av I3, I5 av I2 og I4", () => {
  const a = avhengigheter(PROGRAM.k24).map(x => [x.fra + 1, x.til + 1, x.reg]);
  assert.deepEqual(a, [[1, 2, "t1"], [3, 4, "t3"], [2, 5, "t2"], [4, 5, "t4"]]);
});

test("K24 3.2: I5 avhenger av I2 med avstand 3, og det er ikke en fare i denne designen", () => {
  const i2til5 = avhengigheter(PROGRAM.k24).find(x => x.fra === 1 && x.til === 4);
  assert.equal(i2til5.avstand, 3);
  assert.equal(erFare(i2til5), false);
  const farer = farerFra(PROGRAM.k24).map(x => [x.fra + 1, x.til + 1]);
  assert.deepEqual(farer, [[1, 2], [3, 4], [4, 5]]);
});

test("23D 4a: 2 og 1 gjelder a4, 3 og 1 gjelder a4, og 4 og 3 gjelder t1", () => {
  const a = avhengigheter(PROGRAM.d23).map(x => [x.til + 1, x.fra + 1, x.reg]);
  assert.deepEqual(a, [[2, 1, "a4"], [3, 1, "a4"], [4, 3, "t1"]]);
});

test("23D 4a: alle tre avhengighetene i 23D er farer, fordi avstandene er 1 og 2", () => {
  assert.equal(farerFra(PROGRAM.d23).length, 3);
});

test("x0 og zero regnes ikke som avhengighet, fordi de alltid er null", () => {
  assert.equal(avhengigheter(PROGRAM.fri).length, 0);
  assert.equal(avhengigheter(PROGRAM.kontroll).length, 0);
});

test("en avhengighet er ikke det samme som en fare, og det skal være tydelig i eksemplene", () => {
  const avhengig = avhengigheter(PROGRAM.k24);
  const farer = farerFra(PROGRAM.k24);
  assert.ok(avhengig.length > farer.length);
});

test("sw har ingen rd, og beq har ingen rd (skriver ikke til registerfila)", () => {
  assert.equal(PROGRAM.d23[1].rd, undefined);
  assert.equal(PROGRAM.kontroll[2].rd, undefined);
});

test("D25 6.1: i sykel 5 er I1 i WB, I2 i MEM, I3 i EX og I4 i ID", () => {
  assert.equal(stegVed(0, 5), "WB");
  assert.equal(stegVed(1, 5), "MEM");
  assert.equal(stegVed(2, 5), "EX");
  assert.equal(stegVed(3, 5), "ID");
});

// ---- Systematiske tester av samlebåndssimuleringen ----

// Hver instruksjonstype, og registrene er valgt slik at det blir avstander på 1, 2 og 3 mellom avhengighetene.
const TYPER = ["R", "addi", "lw", "sw", "beq"];

function instruksjon(t, i) {
  const rd = `x${(i % 3) + 1}`;
  const a = `x${((i + 1) % 3) + 1}`;
  const b = `x${((i + 2) % 3) + 1}`;
  switch (t) {
    case "R": return { tekst: "add", type: "R", rd, rs1: a, rs2: b };
    case "addi": return { tekst: "addi", type: "addi", rd, rs1: a };
    case "lw": return { tekst: "lw", type: "lw", rd, rs1: a };
    case "sw": return { tekst: "sw", type: "sw", rs1: a, rs2: b };
    case "beq": return { tekst: "beq", type: "beq", rs1: a, rs2: b };
  }
  throw new Error(`ukjent type ${t}`);
}

// Alle sekvenser med 1 til maksLengde instruksjoner, der hver instruksjon kan være hvilken som helst type.
function alleProgram(maksLengde) {
  const ut = [];
  for (let n = 1; n <= maksLengde; n++) {
    const valgt = [];
    const rek = () => {
      if (valgt.length === n) {
        ut.push(valgt.map((t, i) => instruksjon(t, i)));
        return;
      }
      for (const t of TYPER) {
        valgt.push(t);
        rek();
        valgt.pop();
      }
    };
    rek();
  }
  return ut;
}

// Tilfeldige sekvenser med et fast frø, så testene gir samme resultat hver gang.
function tilfeldigeProgram(antall, frø) {
  let tilstand = frø;
  const tilfeldig = () => {
    tilstand = (tilstand * 1103515245 + 12345) % 2147483648;
    return tilstand / 2147483648;
  };
  const ut = [];
  for (let k = 0; k < antall; k++) {
    const n = 1 + Math.floor(tilfeldig() * 8);
    const program = [];
    for (let i = 0; i < n; i++) {
      const t = TYPER[Math.floor(tilfeldig() * TYPER.length)];
      const reg = () => `x${1 + Math.floor(tilfeldig() * 3)}`;
      if (t === "R") program.push({ tekst: "add", type: "R", rd: reg(), rs1: reg(), rs2: reg() });
      else if (t === "addi") program.push({ tekst: "addi", type: "addi", rd: reg(), rs1: reg() });
      else if (t === "lw") program.push({ tekst: "lw", type: "lw", rd: reg(), rs1: reg() });
      else if (t === "sw") program.push({ tekst: "sw", type: "sw", rs1: reg(), rs2: reg() });
      else program.push({ tekst: "beq", type: "beq", rs1: reg(), rs2: reg() });
    }
    ut.push(program);
  }
  return ut;
}

const NESTE_STEG = [["IF/ID", "ID"], ["ID/EX", "EX"], ["EX/MEM", "MEM"], ["MEM/WB", "WB"]];

// Sjekker alle sykler i én sekvens. Dette er det samme som simuleringen viser for hver sykel.
function sjekkSekvens(program) {
  const n = program.length;
  const sykler = samlebandSykler(n);
  assert.equal(sykler, n + 4, "n + 4 sykler");
  let fulle = 0;
  for (let sykel = 1; sykel <= sykler; sykel++) {
    const steg = program.map((_, i) => stegVed(i, sykel));
    // Stegene følger rekkefølgen, og hver instruksjon er i ett steg om gangen.
    steg.forEach((s, i) => {
      if (s !== null) assert.equal(s, STEG[sykel - 1 - i], `I${i + 1} i sykel ${sykel}`);
    });
    // Ingen steg har to instruksjoner samtidig.
    const brukt = steg.filter(s => s !== null);
    assert.equal(new Set(brukt).size, brukt.length, `to instruksjoner i samme steg, sykel ${sykel}`);
    if (brukt.length === STEG.length) fulle++;

    // Fullført: instruksjonen er ferdig når den har passert WB.
    const ferdige = program.filter((_, i) => sykel >= i + STEG.length).length;
    assert.equal(fullfort(n, sykel), ferdige, `fullført i sykel ${sykel}`);

    // Farer: bare avhengigheter med avstand 1 og 2, og bare i sykelen der lesingen skjer i ID.
    const forventet = farerFra(program).filter(a => stegVed(a.til, sykel) === "ID").map(a => `${a.til}-${a.fra}-${a.reg}`).sort();
    const faktisk = farerVed(program, sykel).map(a => `${a.til}-${a.fra}-${a.reg}`).sort();
    assert.deepEqual(faktisk, forventet, `farer i sykel ${sykel}`);

    // Kontrollsignalene i hvert register er de som den instruksjonen bærer videre.
    for (const [reg, neste] of NESTE_STEG) {
      const i = steg.indexOf(neste);
      if (i === -1) continue;
      const signaler = signalerIRegister(reg);
      const verdier = verdierIRegister(program[i].type, reg);
      assert.deepEqual(Object.keys(verdier).sort(), [...signaler].sort(), `signaler i ${reg}, sykel ${sykel}`);
      for (const s of signaler) assert.equal(verdier[s], KONTROLLORD[program[i].type][s], `${s} i ${reg}, sykel ${sykel}`);
    }
  }
  // Full flyt er n - 4 sykler, og alle steg er da i bruk samtidig.
  assert.equal(fulle, Math.max(0, n - 4), "sykler med full flyt");
  // Etter siste sykel er alle fullført, og samlebåndet er tomt i sykelen etter.
  assert.equal(fullfort(n, sykler), n, "alle fullført");
  assert.ok(program.every((_, i) => stegVed(i, sykler + 1) === null), "tomt samlebånd etter siste sykel");
}

test("alle sekvenser med inntil fire instruksjoner (780 sekvenser) gir riktige sykler, steg, farer og signaler", () => {
  const programmer = alleProgram(4);
  assert.equal(programmer.length, 5 + 25 + 125 + 625);
  for (const program of programmer) sjekkSekvens(program);
});

test("300 tilfeldige sekvenser med 1 til 8 instruksjoner gir riktige sykler, steg, farer og signaler", () => {
  for (const program of tilfeldigeProgram(300, 7)) sjekkSekvens(program);
});

test("en avhengighet gir en datafare bare med avstand 1 og 2, og varselet kommer i sykelen der lesingen skjer", () => {
  for (const program of alleProgram(4)) {
    for (const a of avhengigheter(program)) {
      const sykler = samlebandSykler(program.length);
      const dukker = [];
      for (let sykel = 1; sykel <= sykler; sykel++) {
        if (farerVed(program, sykel).some(f => f.til === a.til && f.fra === a.fra && f.reg === a.reg)) dukker.push(sykel);
      }
      if (erFare(a)) assert.deepEqual(dukker, [a.til + 2], `varsel for ${a.fra + 1} til ${a.til + 1}`);
      else assert.deepEqual(dukker, [], `ingen varsel for avstand ${a.avstand}`);
    }
  }
});

test("et program uten avhengigheter gir ingen farer i noen sykel", () => {
  const program = [
    { tekst: "addi x1, x0, 1", type: "addi", rd: "x1", rs1: "x0" },
    { tekst: "addi x2, x0, 2", type: "addi", rd: "x2", rs1: "x0" },
    { tekst: "addi x3, x0, 3", type: "addi", rd: "x3", rs1: "x0" },
  ];
  for (let sykel = 1; sykel <= samlebandSykler(program.length); sykel++) assert.deepEqual(farerVed(program, sykel), []);
});

test("PROGRAM.kontroll: to instruksjoner er ferdige etter sykel 6, og alle tre etter sykel 7", () => {
  const n = PROGRAM.kontroll.length;
  assert.equal(fullfort(n, 6), 2);
  assert.equal(fullfort(n, 7), 3);
});

