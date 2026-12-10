// Tester for forelesning 6 i TDT4160 (flyttall og flersykelprosessor).
// Forventede verdier kommer fra lysark 11–17 og 23–27, læreboken (kapittel 4.5 og 3.5), og eksamen K26 3.1–3.4,
// D25 5.1–5.2 og D24 3 (og K26 4.1–4.2 for kontrollordet). Flyttallet kontrolleres mot DataView og Math.fround,
// som følger IEEE 754 og er uavhengige av koden vår.

import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";
import ts from "typescript";

const base = new URL("../src/data/tdt4160-forelesninger/", import.meta.url);

async function lastModul(relativSti) {
  const source = await readFile(new URL(relativSti, base), "utf8");
  const { outputText } = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.ES2022, target: ts.ScriptTarget.ES2022 },
  });
  return import(`data:text/javascript;base64,${Buffer.from(outputText).toString("base64")}`);
}

const fp = await lastModul("forelesning-06/lec6-logikk.ts");
const { SINGLE, DOUBLE } = fp;

// Enkel tilfeldighet med fast frø, så testene er like hver gang.
function prng(frø) {
  let s = frø >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Referansen: IEEE 754-bitene som JavaScript gir (setFloat32 avrunder til nærmeste partall).
function singleBits(x) {
  const v = new DataView(new ArrayBuffer(4));
  v.setFloat32(0, x);
  return BigInt(v.getUint32(0));
}
function doubleBits(x) {
  const v = new DataView(new ArrayBuffer(8));
  v.setFloat64(0, x);
  return v.getBigUint64(0);
}
const feltSingle = bits => fp.feltFraBits(BigInt(bits), SINGLE);

// ---- Felt og verdi ----

test("felt: 0x40980000 har fortegn 0, eksponent 129 og fraksjon 0011 0000 (lysark, D25 5.2)", () => {
  const x = feltSingle(0x40980000);
  assert.equal(x.s, 0);
  assert.equal(x.eksp, 129);
  assert.equal(x.frac, 0b00110000000000000000000n);
  assert.equal(fp.verdi(x, SINGLE), 4.75);
});

test("K26 3.1: 0x410c0000 er 8,75", () => {
  assert.equal(fp.verdi(feltSingle(0x410c0000), SINGLE), 8.75);
});

test("K26 3.3: 6,5 som single precision er 0x40d00000 (fraksjon 101)", () => {
  const r = fp.tilFlyttall(6.5, SINGLE);
  assert.equal(fp.bitsFraFelt(r.felt, SINGLE), 0x40d00000n);
  assert.equal(r.tapt, "ingen");
  assert.equal(fp.brokTilBinaer(0.625, 10).bits, "101", "fraksjonen 0,625 = 101");
});

test("bitfelt: felt og bits gir samme tall i begge veier, for mange tilfeldige single og double", () => {
  const rnd = prng(1);
  for (let i = 0; i < 2000; i++) {
    const bits = BigInt(Math.floor(rnd() * 2 ** 32));
    const x = fp.feltFraBits(bits, SINGLE);
    assert.equal(fp.bitsFraFelt(x, SINGLE), bits);
  }
  for (let i = 0; i < 500; i++) {
    const bits = BigInt(Math.floor(rnd() * 2 ** 32)) << 32n | BigInt(Math.floor(rnd() * 2 ** 32));
    const x = fp.feltFraBits(bits, DOUBLE);
    assert.equal(fp.bitsFraFelt(x, DOUBLE), bits);
  }
});

test("klasser: null, denormalisert, normalt, uendelig og NaN etter tabellen i lysark 11", () => {
  assert.equal(fp.klasse(feltSingle(0x00000000), SINGLE), "null");
  assert.equal(fp.klasse(feltSingle(0x80000000), SINGLE), "null", "negativ null");
  assert.equal(fp.klasse(feltSingle(0x00000001), SINGLE), "denormalisert");
  assert.equal(fp.klasse(feltSingle(0x007fffff), SINGLE), "denormalisert");
  assert.equal(fp.klasse(feltSingle(0x00800000), SINGLE), "normalt", "minste normale tall");
  assert.equal(fp.klasse(feltSingle(0x7f7fffff), SINGLE), "normalt", "største tall");
  assert.equal(fp.klasse(feltSingle(0x7f800000), SINGLE), "uendelig");
  assert.equal(fp.klasse(feltSingle(0xff800000), SINGLE), "uendelig", "negativ uendelig");
  assert.equal(fp.klasse(feltSingle(0x7f800001), SINGLE), "NaN");
  assert.equal(fp.klasse(feltSingle(0x7fc00000), SINGLE), "NaN");
});

test("verdi for spesialtilfeller: −0, uendelig og NaN, og grenser for single precision", () => {
  assert.ok(Object.is(fp.verdi(feltSingle(0x80000000), SINGLE), -0));
  assert.equal(fp.verdi(feltSingle(0x7f800000), SINGLE), Infinity);
  assert.equal(fp.verdi(feltSingle(0xff800000), SINGLE), -Infinity);
  assert.ok(Number.isNaN(fp.verdi(feltSingle(0x7fc00000), SINGLE)));
  assert.equal(fp.verdi(feltSingle(0x00800000), SINGLE), 2 ** -126, "minste normale");
  assert.equal(fp.verdi(feltSingle(0x00000001), SINGLE), 2 ** -149, "minste denormaliserte");
  assert.equal(fp.verdi(feltSingle(0x7f7fffff), SINGLE), 3.4028234663852886e38, "største single");
});

// ---- Konvertering ----

test("desimal til IEEE 754: stemmer med DataView for tilfeldige single (inkl. små og store tall)", () => {
  const rnd = prng(2);
  for (let i = 0; i < 5000; i++) {
    const eksp = Math.floor(rnd() * 300) - 150;
    const x = (rnd() * 2 - 1) * 2 ** eksp;
    const r = fp.tilFlyttall(x, SINGLE);
    assert.equal(fp.bitsFraFelt(r.felt, SINGLE), singleBits(x), `x=${x}`);
  }
});

test("desimal til IEEE 754: stemmer med DataView for tilfeldige double", () => {
  const rnd = prng(3);
  for (let i = 0; i < 3000; i++) {
    const eksp = Math.floor(rnd() * 2000) - 1000;
    const x = (rnd() * 2 - 1) * 2 ** eksp;
    const r = fp.tilFlyttall(x, DOUBLE);
    assert.equal(fp.bitsFraFelt(r.felt, DOUBLE), doubleBits(x), `x=${x}`);
  }
});

test("halvveis mellom to single avrundes til partall (alle tilfeller med 25 signifikante bit)", () => {
  const rnd = prng(4);
  for (let i = 0; i < 3000; i++) {
    const m = 2 ** 23 + Math.floor(rnd() * 2 ** 23); // 24 bit med ledende 1
    const eksp = Math.floor(rnd() * 40) - 20;
    const x = (2 * m + 1) * 2 ** (eksp - 24); // midt mellom to nabo-single
    const r = fp.tilFlyttall(x, SINGLE);
    assert.equal(r.tapt, "halvveis");
    assert.equal(fp.bitsFraFelt(r.felt, SINGLE), singleBits(x), `x=${x}`);
    assert.equal(fp.bitsFraFelt(r.felt, SINGLE) & 1n, 0n, "resultatet er partall");
  }
});

test("avrunding: 1 + 2^−24 går ned til 1, og 1 + 3·2^−24 går opp til 1 + 2^−22 (partall)", () => {
  assert.equal(fp.verdi(fp.tilFlyttall(1 + 2 ** -24, SINGLE).felt, SINGLE), 1);
  assert.equal(fp.verdi(fp.tilFlyttall(1 + 3 * 2 ** -24, SINGLE).felt, SINGLE), 1 + 2 ** -22);
});

test("overflyt: største single er endelig, men grensen ved 2^128 blir uendelig", () => {
  const maks = 3.4028234663852886e38;
  assert.equal(fp.klasse(fp.tilFlyttall(maks, SINGLE).felt, SINGLE), "normalt");
  assert.equal(fp.klasse(fp.tilFlyttall(2 ** 128, SINGLE).felt, SINGLE), "uendelig");
  assert.equal(fp.klasse(fp.tilFlyttall(-1e39, SINGLE).felt, SINGLE), "uendelig");
  assert.equal(fp.tilFlyttall(-1e39, SINGLE).felt.s, 1);
});

test("underflyt: minste denormaliserte tall, og halvparten av det avrundes til 0 (partall)", () => {
  assert.equal(fp.klasse(fp.tilFlyttall(2 ** -149, SINGLE).felt, SINGLE), "denormalisert");
  assert.equal(fp.klasse(fp.tilFlyttall(2 ** -150, SINGLE).felt, SINGLE), "null", "halvveis ned til 0");
  assert.equal(fp.klasse(fp.tilFlyttall(2 ** -150 * 1.5, SINGLE).felt, SINGLE), "denormalisert", "over halvveis går opp");
  assert.equal(fp.klasse(fp.tilFlyttall(2 ** -160, SINGLE).felt, SINGLE), "null");
});

test("desimal til IEEE 754: NaN, uendelig og −0 får rett felt", () => {
  assert.equal(fp.bitsFraFelt(fp.tilFlyttall(Infinity, SINGLE).felt, SINGLE), 0x7f800000n);
  assert.equal(fp.bitsFraFelt(fp.tilFlyttall(-Infinity, SINGLE).felt, SINGLE), 0xff800000n);
  assert.equal(fp.klasse(fp.tilFlyttall(NaN, SINGLE).felt, SINGLE), "NaN");
  assert.equal(fp.bitsFraFelt(fp.tilFlyttall(-0, SINGLE).felt, SINGLE), 0x80000000n);
});

test("brøk til binær følger lysark 12 og 16: 0,625 = 101, og 0,28125 = 01001", () => {
  assert.equal(fp.brokTilBinaer(0.625, 10).bits, "101");
  assert.equal(fp.brokTilBinaer(0.28125, 10).bits, "01001");
  assert.equal(fp.brokTilBinaer(0.5, 10).steg.length, 1, "stopper når resten er null");
});

// ---- Addisjon og multiplikasjon ----

test("lysark 16: 0,28125 + 3,0 = 3,28125, og skiftet er 3 plasser", () => {
  const a = fp.tilFlyttall(0.28125, SINGLE).felt;
  const b = fp.tilFlyttall(3, SINGLE).felt;
  const steg = fp.addisjonSteg(a, b, SINGLE);
  assert.equal(steg.resultat.verdi, 3.28125);
  assert.equal(steg.skift, 3);
  assert.equal(steg.flyttes, "a", "den med lavest eksponent justeres");
  assert.equal(steg.eksponentA, -2);
  assert.equal(steg.eksponentB, 1);
});

test("lysark 17: 0,28125 · 3,0 = 0,84375, og produktet må ikke normaliseres", () => {
  const a = fp.tilFlyttall(0.28125, SINGLE).felt;
  const b = fp.tilFlyttall(3, SINGLE).felt;
  const steg = fp.multiplikasjonSteg(a, b, SINGLE);
  assert.equal(steg.resultat.verdi, 0.84375);
  assert.equal(steg.eksponentSum, -1);
  assert.equal(steg.normaliseringsSkift, 0);
});

test("multiplikasjon som krever normalisering: 1,5 · 1,5 = 2,25 gir ett skift", () => {
  const a = fp.tilFlyttall(1.5, SINGLE).felt;
  const steg = fp.multiplikasjonSteg(a, a, SINGLE);
  assert.equal(steg.resultat.verdi, 2.25);
  assert.equal(steg.normaliseringsSkift, 1);
});

test("addisjon med spesialverdier: NaN, uendelig og null følger IEEE 754", () => {
  const inf = fp.tilFlyttall(Infinity, SINGLE).felt;
  const minusInf = fp.tilFlyttall(-Infinity, SINGLE).felt;
  const nan = fp.tilFlyttall(NaN, SINGLE).felt;
  const one = fp.tilFlyttall(1, SINGLE).felt;
  const nullPos = fp.feltFraBits(0n, SINGLE);
  const nullNeg = fp.feltFraBits(0x80000000n, SINGLE);
  assert.equal(fp.klasse(fp.leggSammen(inf, minusInf, SINGLE).felt, SINGLE), "NaN", "inf + (−inf) er NaN");
  assert.equal(fp.leggSammen(inf, inf, SINGLE).verdi, Infinity);
  assert.equal(fp.leggSammen(inf, one, SINGLE).verdi, Infinity);
  assert.equal(fp.klasse(fp.leggSammen(nan, one, SINGLE).felt, SINGLE), "NaN", "NaN smitter");
  assert.equal(fp.bitsFraFelt(fp.leggSammen(nullPos, nullNeg, SINGLE).felt, SINGLE), 0n, "+0 + −0 = +0");
  assert.equal(fp.bitsFraFelt(fp.leggSammen(nullNeg, nullNeg, SINGLE).felt, SINGLE), 0x80000000n, "−0 + −0 = −0");
  assert.equal(fp.leggSammen(one, nullNeg, SINGLE).verdi, 1, "x + 0 = x");
  assert.equal(fp.bitsFraFelt(fp.leggSammen(one, fp.feltFraBits(0xbf800000n, SINGLE), SINGLE).felt, SINGLE), 0n, "x + (−x) = +0");
});

test("multiplikasjon med spesialverdier: 0 · uendelig er NaN, og fortegnet følger XOR", () => {
  const inf = fp.tilFlyttall(Infinity, SINGLE).felt;
  const zero = fp.feltFraBits(0n, SINGLE);
  const minusTwo = fp.tilFlyttall(-2, SINGLE).felt;
  assert.equal(fp.klasse(fp.multipliser(zero, inf, SINGLE).felt, SINGLE), "NaN");
  assert.equal(fp.multipliser(minusTwo, inf, SINGLE).verdi, -Infinity);
  assert.equal(fp.multipliser(minusTwo, zero, SINGLE).felt.s, 1, "−2 · 0 gir −0");
});

test("addisjon for single: stemmer med Math.fround(a + b) når eksponentene er nær hverandre", () => {
  const rnd = prng(5);
  for (let i = 0; i < 3000; i++) {
    const a = (rnd() * 2 - 1) * 2 ** (Math.floor(rnd() * 20) - 10);
    const b = (rnd() * 2 - 1) * 2 ** (Math.floor(rnd() * 20) - 10);
    const fa = fp.tilFlyttall(a, SINGLE).felt;
    const fb = fp.tilFlyttall(b, SINGLE).felt;
    const forventet = Math.fround(fp.verdi(fa, SINGLE) + fp.verdi(fb, SINGLE));
    assert.equal(fp.bitsFraFelt(fp.leggSammen(fa, fb, SINGLE).felt, SINGLE), singleBits(forventet), `a=${a} b=${b}`);
  }
});

test("multiplikasjon for single: stemmer med Math.fround(a · b), også når resultatet er denormalisert", () => {
  const rnd = prng(6);
  for (let i = 0; i < 3000; i++) {
    const a = (rnd() * 2 - 1) * 2 ** (Math.floor(rnd() * 120) - 60);
    const b = (rnd() * 2 - 1) * 2 ** (Math.floor(rnd() * 120) - 60);
    const fa = fp.tilFlyttall(a, SINGLE).felt;
    const fb = fp.tilFlyttall(b, SINGLE).felt;
    const forventet = Math.fround(fp.verdi(fa, SINGLE) * fp.verdi(fb, SINGLE));
    assert.equal(fp.bitsFraFelt(fp.multipliser(fa, fb, SINGLE).felt, SINGLE), singleBits(forventet), `a=${a} b=${b}`);
  }
  const denorm = fp.multipliser(fp.tilFlyttall(2 ** -100, SINGLE).felt, fp.tilFlyttall(2 ** -40, SINGLE).felt, SINGLE);
  assert.equal(fp.klasse(denorm.felt, SINGLE), "denormalisert", "2^−140 er et denormalisert tall");
});

// ---- Flersykelprosessoren ----

const K26_SRL = {
  1: { PCWrite: 1, IorD: 0, MemRead: 1, MemWrite: 0, IRWrite: 1, MemToReg: "X", RegWrite: 0, ALUSrcA: 0, ALUSrcB: "01" },
  2: { PCWrite: 0, IorD: "X", MemRead: 0, MemWrite: 0, IRWrite: 0, MemToReg: "X", RegWrite: 0, ALUSrcA: "X", ALUSrcB: "XX" },
  3: { PCWrite: 0, IorD: "X", MemRead: 0, MemWrite: 0, IRWrite: 0, MemToReg: "X", RegWrite: 0, ALUSrcA: 1, ALUSrcB: "00" },
  4: { PCWrite: 0, IorD: "X", MemRead: 0, MemWrite: 0, IRWrite: 0, MemToReg: 0, RegWrite: 1, ALUSrcA: "X", ALUSrcB: "XX" },
};

test("K26 4.1–4.2: kontrollordet for srl (sykel 1 til 4) er det samme som tilstandene 0, 1, 6 og 7", () => {
  const sekvens = [0, 1, 6, 7];
  sekvens.forEach((tilstand, i) => {
    const forventet = K26_SRL[i + 1];
    const faktisk = fp.TILSTANDER[tilstand].ord;
    for (const signal of Object.keys(forventet)) {
      if (/^X+$/.test(String(forventet[signal]))) continue; // «don't care» i løsningsforslaget kan ha ulik verdi
      assert.equal(faktisk[signal], forventet[signal], `sykel ${i + 1} (tilstand ${tilstand}), ${signal}`);
    }
  });
});

test("K26 4.1: sykel 2 har «don't care» på ALUSrcA og ALUSrcB, og sykel 1 har ALUSrcB = 01", () => {
  // Lysark 46 har ALUSrcA = 0 og ALUSrcB = 10 i tilstand 1. Det er bare fordi ALU-en regner ut branch-adressen der.
  // Srl bruker ikke ALU-utgangen før sykel 3, så løsningsforslaget har «X» i sykel 2.
  assert.equal(fp.TILSTANDER[0].ord.ALUSrcB, "01");
  assert.equal(fp.TILSTANDER[1].ord.ALUSrcB, "10");
  assert.equal(K26_SRL[2].ALUSrcB, "XX");
});

test("D24 3: add i sykel 3 er tilstand 6 (ALUSrcA = 1, ALUSrcB = 00, RegWrite = 0, MemRead = 0)", () => {
  const ord = fp.TILSTANDER[6].ord;
  assert.equal(ord.ALUSrcA, 1);
  assert.equal(ord.ALUSrcB, "00");
  assert.equal(ord.RegWrite, 0);
  assert.equal(ord.MemRead, 0);
  assert.equal(ord.MemWrite, 0);
  assert.equal(ord.IRWrite, 0);
  assert.equal(ord.MemToReg, "X");
  assert.equal(ord.IorD, "X");
});

test("antall sykler per instruksjonstype: R-type 4, lw 5, sw 4, beq 3 (læreboken)", () => {
  assert.equal(fp.FORLOP.R.length, 4);
  assert.equal(fp.FORLOP.lw.length, 5);
  assert.equal(fp.FORLOP.sw.length, 4);
  assert.equal(fp.FORLOP.beq.length, 3);
  assert.deepEqual(fp.FORLOP.R, [0, 1, 6, 7], "alle instruksjoner starter med hent og dekod");
});

test("CPI for læreboken-blandingen 20 % lw, 8 % sw, 62 % R og 10 % beq er 4,10", () => {
  const fordeling = { lw: 0.2, sw: 0.08, R: 0.62, beq: 0.1 };
  assert.ok(Math.abs(fp.cpi(fordeling) - 4.1) < 1e-12);
});

test("latens i enkeltsyklus: R 600 ps, lw 800 ps, sw 700 ps og beq 500 ps (lysark 27)", () => {
  assert.equal(fp.enkeltsyklusLatens("R"), 600);
  assert.equal(fp.enkeltsyklusLatens("lw"), 800);
  assert.equal(fp.enkeltsyklusLatens("sw"), 700);
  assert.equal(fp.enkeltsyklusLatens("beq"), 500);
});

test("makshastighet: 1 / (800 ps + 200 ps) er 1 GHz som i lysark 27", () => {
  assert.equal(fp.fmaxGHz(800, 200), 1);
});

test("tid per instruksjon: enkeltsyklus 638 ps mot flersykel 820 ps for læreboken-blandingen", () => {
  const { enkelt, flersykel } = fp.tidPerInstruksjon({ lw: 0.2, sw: 0.08, R: 0.62, beq: 0.1 });
  assert.ok(Math.abs(enkelt - 638) < 1e-9, `enkelt=${enkelt}`);
  assert.ok(Math.abs(flersykel - 820) < 1e-9, `flersykel=${flersykel}`);
});
