// Faktasjekker for TDT4160-innholdet som er rettet i kvalitetssikringen. Hver test gjelder én rettet feil eller
// én manglende figur. Verdiene er hentet fra læreboken (Patterson og Hennessy, RISC-V-utgaven) og fra forelesningsslidene.

import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";

const base = new URL("../src/subjects/tdt4160/lectures/", import.meta.url);
const les = relativSti => readFile(new URL(relativSti, base), "utf8");

// ---- Forelesning 10: minneteknologier (læreboken, tabell i avsnitt 5.2, typiske verdier for 2020) ----

test("F10 T6.2: teknologitabellen har læreboken sine aksesstider og priser", async () => {
  const kilde = await les("forelesning-10/lec10-minne.tsx");
  const forventet = [
    ['"SRAM"', '"0,5–2,5 ns"', '"$500–$1000 per GiB"'],
    ['"DRAM"', '"50–70 ns"', '"$3–$6 per GiB"'],
    ['"Flash"', '"5 000–50 000 ns"', '"$0,06–$0,12 per GiB"'],
    ['"Magnetisk disk"', '"5 000 000–20 000 000 ns"', '"$0,01–$0,02 per GiB"'],
  ];
  for (const rad of forventet) {
    const linje = kilde.split("\n").find(l => l.includes(`navn: ${rad[0]}`));
    assert.ok(linje, `mangler rad for ${rad[0]}`);
    for (const verdi of rad.slice(1)) assert.ok(linje.includes(verdi), `${rad[0]} har feil verdi, forventet ${verdi}`);
  }
});

test("F10 T6.2: teksten påstår ikke en fast faktor mellom DRAM og SRAM som læreboken ikke gir", async () => {
  const kilde = await les("forelesning-10/lec10.tsx");
  assert.ok(!kilde.includes("5 til 10 ganger"), "«5 til 10 ganger tregere» er ikke støttet av tabellen i læreboken");
});

test("F10 T6.2: SRAM-figuren viser skrivesignal, OG-port og tristate-utgang (figur A.9.3)", async () => {
  const kilde = await les("forelesning-10/lec10-minne.tsx");
  const figur = kilde.slice(kilde.indexOf("export function FigurSramCelle"), kilde.indexOf("export function FigurDramBrikke"));
  for (const ord of ["Skrivesignal", ">OG<", "Tristate", "Dout", "bare når ordlinja er aktiv"]) {
    assert.ok(figur.includes(ord), `SRAM-figuren mangler ${ord}`);
  }
});

test("F10 T6.2: DRAM-figuren viser rad- og kolonneadressering med RAS og CAS, og 2048 × 2048 (figur A.9.6)", async () => {
  const kilde = await les("forelesning-10/lec10-minne.tsx");
  const figur = kilde.slice(kilde.indexOf("export function FigurDramBrikke"));
  for (const ord of ["RAS", "CAS", "11 bit gir 2048 rader", "2048 × 2048", "Multiplekser", "Kolonnelatcher"]) {
    assert.ok(figur.includes(ord), `DRAM-figuren mangler ${ord}`);
  }
});

test("F10 T6.2: DRAM-teksten sier at lesing tømmer cellen og krever tilbakeskriving", async () => {
  const kilde = await les("forelesning-10/lec10-minnetema.tsx");
  assert.ok(kilde.includes("Lesing tømmer kondensatoren, så verdien må skrives tilbake"), "mangler at lesing tømmer kondensatoren");
});

// ---- Forelesning 9: eksamensløsninger skal være åpne som standard (pedagogisk standard) ----

test("F9: ingen eksamenskort i forelesning 9 er lukket som standard", async () => {
  const kilde = await les("forelesning-09/lec9-eksamen.tsx");
  assert.ok(!kilde.includes("startApen={false}"), "eksamenskort i F9 skal ha løsning åpen som standard");
});

test("Eksamenskort har løsning åpen som standard i delt komponent", async () => {
  const kilde = await les("shared/eksamenskort.tsx");
  assert.match(kilde, /startApen = true/);
});

// ---- Forelesning 1 ----

test("F1 T1.2: transistoren beskrives som styrt av et elektrisk signal, ikke som strømstyrt (læreboken: switch controlled by an electric signal)", async () => {
  const kilde = await les("forelesning-01/lec1.tsx");
  assert.ok(!kilde.includes("en strømstyrt bryter"), "transistorbeskrivelsen er upresis");
  assert.ok(kilde.includes("styres av et elektrisk signal"), "mangler presis beskrivelse av transistoren");
});

test("F1 T1.2: applikasjonsprogramvare og systemprogramvare er definert", async () => {
  const kilde = await les("forelesning-01/lec1.tsx");
  assert.ok(kilde.includes("Applikasjonsprogramvaren er programmene du bruker"), "mangler definisjon av applikasjonsprogramvare");
  assert.ok(kilde.includes("Systemprogramvaren ligger mellom applikasjonen og maskinvaren"), "mangler plassering av systemprogramvare");
});

test("F1 øvinger: bare bekreftede opplysninger om øvingene", async () => {
  const kilde = await les("forelesning-01/lec1.tsx");
  assert.ok(!kilde.includes("16:00"), "klokkeslett for frist finnes, men er ikke bekreftet av forelesningen");
  assert.ok(kilde.includes("Alle øvingene må være godkjent for å gå opp til eksamen"), "krav om godkjente øvinger mangler");
  assert.ok(kilde.includes("uke 36 til og med uke 46"), "ukeperioden for øvingene mangler");
  assert.ok(kilde.includes("INGInious") && kilde.includes("Ripes"), "innleveringssystem eller simulator mangler");
});

// ---- Forelesning 2 ----

test("F1 visuell: eksamensoppgaven er et sammenleggbart kort, lukket som standard, uten egen skjul-knapp", async () => {
  const kort = await les("shared/oppgavekort.tsx");
  const lec1 = await les("forelesning-01/lec1.tsx");
  assert.ok(kort.includes("<LectureFold"), "oppgavekortet må være sammenleggbart");
  assert.ok(!kort.includes("Skjul løsning") && !kort.includes("Vis løsning"), "oppgavekortet har ikke lenger egen skjul-knapp");
  assert.ok(lec1.includes("<Oppgavekort"), "F1 bruker oppgavekortet");
  assert.ok(!lec1.includes("<Eksamenskort"), "F1 bruker ikke lenger det gamle eksamenskortet");
});

test("F1 visuell: «varme» står ved pilen med start-forankring, og den gamle sentrerte etiketten er borte", async () => {
  const figurer = await les("forelesning-01/lec1-figurer.tsx");
  assert.ok(figurer.includes('tekst="varme" tx={336} ty={182} anchor="start"'), "etiketten for varme er ikke plassert ved siden av pilen");
  assert.ok(!figurer.includes('label="varme ut"'), "den gamle etiketten sentrert over pilen er fjernet");
});

test("F1 visuell: standarden sier at oppgaver og løsninger er lukket til studenten åpner dem", async () => {
  const lesStandard = navn => readFile(new URL(`../../../../docs/standarder/${navn}.md`, base), "utf8");
  const felles = await lesStandard("undervisningskomponenter");
  assert.ok(felles.includes("Svar og løsninger er lukket fra start"), "den felles standarden sier ikke at løsninger er lukket fra start");
  assert.ok(felles.includes("Oppgaven ligger i en folding som er lukket fra start"), "den felles standarden sier ikke at eksamensoppgaver er lukket fra start");
  const fag = await lesStandard("tdt4160-pedagogisk-standard");
  assert.ok(fag.includes("skjulte løsninger følger [den felles standarden](undervisningskomponenter.md)"), "fagstandarden viser ikke til den felles standarden");
  assert.ok(fag.includes("Oppgavekort"), "standarden mangler oppgavekortet");
});

test("F2 T1.3: dynamisk effekt er Effekt ∝ ½·C·V²·f, slik lysark 17 viser", async () => {
  const kilde = await les("forelesning-02/lec2.tsx");
  assert.ok(kilde.includes("Effekt ∝ ½ · C · V² · f"), "mangler effektformelen");
  assert.ok(kilde.includes("Eksempel fra læreboken"), "mangler regneeksempelet fra læreboken");
  assert.ok(kilde.includes("dobbel spenning gir fire ganger så mye effekt"), "mangler konsekvensen av V²");
});

test("F2 T1.3: valg mellom kjøretid og gjennomstrømning er forklart", async () => {
  const kilde = await les("forelesning-02/lec2.tsx");
  assert.ok(kilde.includes("Velg metrikk etter oppgaven"), "mangler veiledning for valg av metrikk");
});

test("F2 T2.2: fortegnsutvidelse er begrunnet, og overflytregelen er med", async () => {
  const kilde = await les("forelesning-02/lec2.tsx");
  assert.ok(kilde.includes("Fortegnsbiten har vekt −2"), "mangler begrunnelsen for fortegnsutvidelse");
  assert.ok(kilde.includes("oppstår overflyt når resultatet får motsatt fortegn"), "mangler overflytregelen");
});

test("F2 T2.1: oversettelse fra assembly tilbake til uttrykk er med", async () => {
  const kilde = await les("forelesning-02/lec2.tsx");
  assert.ok(kilde.includes("Oversett tilbake til et uttrykk"), "mangler motsatt retning av oversettelsen");
});

test("F2 K26 1.2: kortet viser oppgave 1.2 og 1.3, med maskinkode og assembly", async () => {
  const kilde = await les("forelesning-02/lec2.tsx");
  assert.ok(kilde.includes('kilde="K26 oppgave 1.2 og 1.3: 0xFF6A0293"'), "feil oppgavenummer på kortet");
  assert.ok(kilde.includes("Angi feltene i binær, og skriv instruksjonen i assembly"), "spørsmålet samsvarer ikke med oppgaven");
});

// ---- Ekstraforelesning 1: kombinatorisk logikk (T3.2) ----

test("E1 T3.2: lesing fra uttrykk til tabell og «don’t care» (X) er forklart, slik slide 19–22 og 33 viser", async () => {
  const kilde = await les("forelesning-e1/e1.tsx");
  assert.ok(kilde.includes("Da skriver du X"), "X-forklaring mangler i Boolsk-temaet");
  assert.ok(kilde.includes("Det er XOR av A og B"), "uttrykk-til-tabell-eksempel mangler");
});

test("E1 K22 3: minnekartet for M1, M2 og Accel er komplett, og følger sensorveiledningen", async () => {
  const kilde = await les("forelesning-e1/e1.tsx");
  for (const blokk of ["0xE000–0xE7FF", "0x0000–0x0FFF", "0x2000–0x2FFF", "0x4000–0x5FFF"]) {
    assert.ok(kilde.includes(blokk), `mangler blokk ${blokk}`);
  }
  assert.ok(kilde.includes("Accel</strong> får de samme blokkene som M2"), "Accel mangler i løsningen");
  assert.ok(!kilde.includes("Her vises starten på listen"), "kortet viser fortsatt bare starten på listen");
});

test("E1 K23 2: kortet sier at oppgaven har et tredje spørsmål på 3 poeng", async () => {
  const kilde = await les("forelesning-e1/e1.tsx");
  assert.ok(kilde.includes("tredje spørsmål (3 poeng)"), "tredje delspørsmål mangler i K23-kortet");
});

// ---- Forelesning 3: RISC-V-instruksjoner, minne og funksjonskall (T2.1, T2.3, T2.4) ----

test("F3 T2.3: statiske data er definert ved kompilering, og dynamiske data ved kjøring", async () => {
  const kilde = await les("forelesning-03/lec3.tsx");
  assert.ok(kilde.includes("Statiske data er bestemt når programmet kompileres"), "definisjon av statiske data mangler");
  assert.ok(kilde.includes("Dynamiske data er bestemt mens programmet kjører"), "definisjon av dynamiske data mangler");
});

test("F3 T2.4: Unicode-setningen er rettet: UTF-16 er 16 bit, og lbu/lhu er ikke Unicode-instruksjoner", async () => {
  const kilde = await les("forelesning-03/lec3.tsx");
  assert.ok(!kilde.includes("Typisk 16 bit per tegn. Egne instruksjoner"), "den upresise Unicode-setningen er fortsatt der");
  assert.ok(kilde.includes("UTF-16 bruker typisk 16 bit per tegn"), "UTF-16-setningen mangler");
});

test("F3 D22: 2^20 er det løsningsforslaget godtar, og forklaringen på 2^18 er merket som vår egen", async () => {
  const kilde = await les("forelesning-03/lec3.tsx");
  assert.ok(kilde.includes("Løsningsforslaget godtar 2^20"), "D22-forklaringen mangler henvisning til løsningsforslaget");
  assert.ok(kilde.includes("Denne forklaringen er vår egen"), "forklaringen om 2^18 er ikke merket som vår egen");
});

test("F3 T2.1: designprinsipp 3 (kompromisset med flere formater) står i forelesning 3, slik forelesning 2 lover", async () => {
  const f3 = await les("forelesning-03/lec3.tsx");
  const f2 = await les("forelesning-02/lec2.tsx");
  assert.ok(f3.includes("3. Gode løsninger krever gode kompromisser"), "designprinsipp 3 mangler i forelesning 3");
  assert.ok(f2.includes("står i forelesning 3"), "forelesning 2 viser ikke til designprinsipp 3");
});

test("F3 eksamen: teksten viser ikke til praktisk øving 2 uten kilde", async () => {
  const kilde = await les("forelesning-03/lec3.tsx");
  assert.ok(!kilde.includes("Praktisk øving 2 bygger"), "påstanden om praktisk øving 2 er ikke verifisert");
});

test("F3 T2.1: koderen gir de samme maskinkodeverdiene som eksamensoppgavene (K25, D25, K26, D24) og slides", async () => {
  const ts = (await import("typescript")).default;
  const kildeTs = await les("forelesning-03/riscv.ts");
  const js = ts.transpileModule(kildeTs, { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2020 } }).outputText;
  const fil = new URL(`data:text/javascript;base64,${Buffer.from(js).toString("base64")}`);
  const { koding } = await import(fil.href);
  const forventet = [
    ["slt x10, x15, x20", "0x0147A533"],   // D25 1.1
    ["andi x5, x4, 0x7fb", "0x7FB27293"],  // D25 1.2
    ["sw x30, -16(x14)", "0xFFE72823"],    // D25 1.3
    ["xor x7, x3, x2", "0x0021C3B3"],      // K25 1.1
    ["lw x8, 12(x10)", "0x00C52403"],      // K25 1.2
    ["sw x15, 32(x11)", "0x02F5A023"],     // K25 1.3
    ["addi x1, x0, 5", "0x00500093"],      // F3 «Prøv selv»
    ["sub x2, x29, x17", "0x411E8133"],    // K26 1.1 med RISC-V-standarden (funct7 0100000)
  ];
  for (const [linje, hex] of forventet) assert.equal(koding(linje).hex, hex, `feil maskinkode for ${linje}`);
});

// ---- Forelesning 4: enkeltsykelprosessor og kontrollsignaler (T3.1) ----

test("F4 T3.1: kontrollordet for R, lw, sw og beq er som i læreboken (figur 4.22)", async () => {
  const ts = (await import("typescript")).default;
  const js = ts.transpileModule(await les("forelesning-04/datasti.ts"), { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2020 } }).outputText;
  const { KONTROLLORD } = await import(new URL(`data:text/javascript;base64,${Buffer.from(js).toString("base64")}`).href);
  assert.deepEqual(KONTROLLORD.R, { Branch: 0, MemRead: 0, MemtoReg: 0, ALUOp: "10", MemWrite: 0, ALUSrc: 0, RegWrite: 1 });
  assert.deepEqual(KONTROLLORD.lw, { Branch: 0, MemRead: 1, MemtoReg: 1, ALUOp: "00", MemWrite: 0, ALUSrc: 1, RegWrite: 1 });
  assert.deepEqual(KONTROLLORD.sw, { Branch: 0, MemRead: 0, MemtoReg: "X", ALUOp: "00", MemWrite: 1, ALUSrc: 1, RegWrite: 0 });
  assert.deepEqual(KONTROLLORD.beq, { Branch: 1, MemRead: 0, MemtoReg: "X", ALUOp: "01", MemWrite: 0, ALUSrc: 0, RegWrite: 0 });
});

test("F4 T3.1: ALU control gir add, sub, AND og OR med koden fra læreboken", async () => {
  const ts = (await import("typescript")).default;
  const js = ts.transpileModule(await les("forelesning-04/datasti.ts"), { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2020 } }).outputText;
  const { aluKontroll } = await import(new URL(`data:text/javascript;base64,${Buffer.from(js).toString("base64")}`).href);
  assert.equal(aluKontroll("10", 0b0000000, 0b000).kode, "0010");   // add
  assert.equal(aluKontroll("10", 0b0100000, 0b000).kode, "0110");   // sub, RISC-V-standarden
  assert.equal(aluKontroll("10", 0b0000000, 0b111).kode, "0000");   // and
  assert.equal(aluKontroll("10", 0b0000000, 0b110).kode, "0001");   // or
});

test("F4 T3.1: teksten forklarer at det ikke finnes RegDst i RISC-V", async () => {
  const kilde = await les("forelesning-04/lec4.tsx");
  assert.ok(kilde.includes("Det finnes ingen RegDst-multiplekser her"), "RegDst-forklaringen mangler");
});

// ---- Ekstraforelesning 2: sekvensiell logikk (T4.2) ----

test("E2 T4.2: D-vippen samples D på stigende flanke, og endrer ikke Q på synkende flanke (D22 2.1 sier positivt flankestyrt)", async () => {
  const ts = (await import("typescript")).default;
  const js = ts.transpileModule(await les("forelesning-e2/sekvens.ts"), { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2020 } }).outputText;
  const { dVippe, dLas, K21_FASIT } = await import(new URL(`data:text/javascript;base64,${Buffer.from(js).toString("base64")}`).href);
  assert.equal(dVippe(0, 1, 0, 1, "stigende"), 1, "D skal tas opp på stigende flanke");
  assert.equal(dVippe(0, 1, 1, 0, "stigende"), 0, "Q skal ikke endres på synkende flanke");
  assert.equal(dVippe(0, 1, 1, 0, "synkende"), 1, "synkende vippe tar opp D på synkende flanke");
  assert.equal(dLas(1, 1, 0), 1, "D-lås følger D når C er 1");
  assert.equal(dLas(1, 0, 0), 0, "D-lås holder verdien når C er 0");
  assert.equal(K21_FASIT, "01110", "fasit for august 2021 er 01110");
});

test("E2 T4.2: teksten og figuren beskriver master og slave for stigende flanke", async () => {
  const tekst = await les("forelesning-e2/e2.tsx");
  const figur = await les("forelesning-e2/e2-figurer.tsx");
  assert.ok(tekst.includes("Med stigende flanke er master-låsen åpen mens klokken er lav"), "teksten om master og slave er ikke rettet");
  assert.ok(!tekst.includes("Master-låsen er åpen mens klokken er høy"), "den gamle, motsagte teksten er fortsatt der");
  assert.ok(figur.includes("const masterC = flanke === \"synkende\" ? 1 : 0;"), "figuren er ikke knyttet til valgt flanke");
});

test("E2 august 2021: kortet viser sluttsekvensen fra sensorveiledningen, ikke mellomtilstander vi ikke har kontrollert", async () => {
  const tekst = await les("forelesning-e2/e2.tsx");
  assert.ok(!tekst.includes("Inngangen 001 gir tilstand 01"), "mellomtilstandene er fortsatt i kortet");
  assert.ok(tekst.includes("Sekvensen er {K21_FASIT}"), "sluttsekvensen mangler");
});

// ---- Forelesning 5: ALU, multiplikasjon, divisjon og SIMD (T3.3) ----

async function lastLogikkF5() {
  const ts = (await import("typescript")).default;
  const js = ts.transpileModule(await les("forelesning-05/lec5-logikk.ts"), { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2020 } }).outputText;
  return import(new URL(`data:text/javascript;base64,${Buffer.from(js).toString("base64")}`).href);
}

test("F5 D25 4.1: multiplikasjon 1010 × 1001 gir Product 10, 10, 10 og 90 etter de fire iterasjonene", async () => {
  const { multiplikasjonsSteg } = await lastLogikkF5();
  const produkter = multiplikasjonsSteg(10, 9, 4).map(s => s.produkt);
  assert.deepEqual(produkter, [10, 10, 10, 90], "produktsekvensen stemmer ikke med sensorveiledningen");
});

test("F5 T3.3: overflyt og bærtall er skilt, slik teksten og slide 19 forklarer", async () => {
  const { addBits, overflytSjekk } = await lastLogikkF5();
  // 0111 + 0001: overflyt uten bærtall ut
  assert.deepEqual([addBits(7, 1, 0, 4).sum, addBits(7, 1, 0, 4).cout, overflytSjekk(7, 1).overflyt], [8, 0, true]);
  // 1111 + 0001: bærtall ut uten overflyt
  assert.deepEqual([addBits(15, 1, 0, 4).sum, addBits(15, 1, 0, 4).cout, overflytSjekk(-1, 1).overflyt], [0, 1, false]);
  // 1000 + 1111: både bærtall ut og overflyt
  assert.equal(overflytSjekk(-8, -1).overflyt, true, "−8 + −1 skal gi overflyt");
  assert.equal(addBits(8, 15, 0, 4).cout, 1, "1000 + 1111 skal gi bærtall ut");
});

test("F5 T3.3: slt gir 1 bare når a < b med fortegn, og divisjon gir kvotient og rest", async () => {
  const { sltSet, divisjon } = await lastLogikkF5();
  assert.equal(sltSet(3, 5, 8), 1);
  assert.equal(sltSet(5, 3, 8), 0);
  assert.deepEqual(divisjon(7, 2, 4), { kvotient: 3, rest: 1 });
});

test("F5 T3.3: SIMD deler en bred ALU i felt, og bærtallet stoppes mellom feltene", async () => {
  const { simdAdd } = await lastLogikkF5();
  const { lanes, cout } = simdAdd([1, 2, 3, 4], [1, 2, 3, 4], 8, true);
  assert.deepEqual(lanes, [2, 4, 6, 8]);
  assert.ok(cout.every(c => c === 0), "bærtall skal ikke gå mellom feltene");
});

test("F5 T3.3: carry lookahead og addertre er avgrenset fra pensum, og ALU-kontrollen er 0110 og 0111", async () => {
  const kilde = await les("forelesning-05/lec5.tsx");
  assert.ok(kilde.includes("carry lookahead, i seksjon A.6"), "carry lookahead-avgrensningen mangler");
  assert.ok(kilde.includes("Addertre for multiplikasjon forklares i tema 5.5"), "addertre-henvisningen mangler");
  assert.ok(kilde.includes("Subtract er 0110, og slt er 0111"), "ALU-kontrollverdiene mangler");
});

// ---- Forelesning 4 og 6: enkeltsykel-datastien med og uten kontrollenheten (figur 4.21 og figur 4.19, K26 oppgave 2) ----

test("F4 T3.1: figur 4.19 uten kontrollenhet har ingen kontrollenhet eller AND-port, og viser kontrollsignalene ved komponentene", async () => {
  const enkel = await les("forelesning-04/datasti-enkel.tsx");
  assert.doesNotMatch(enkel, /ellipse\("ctrl"/);
  assert.doesNotMatch(enkel, /"Control"/);
  assert.doesNotMatch(enkel, /key="and"/);
  for (const navn of ["RegWrite", "ALUSrc", "PCSrc", "MemWrite", "MemRead", "MemtoReg", "ALUOp"]) {
    assert.match(enkel, new RegExp(`${navn}: \\{ x:`));
  }
  assert.match(enkel, /<AluControlSymbol \{\.\.\.sym\("actrl"/);
});

test("F4 T3.1 og 4.1: komponentene tegnes med de samme symbolene i datastiene og i komponentfigurene", async () => {
  const symboler = await les("forelesning-04/datasti-symboler.tsx");
  const tegning = await les("forelesning-04/datasti-tegning.tsx");
  const enkel = await les("forelesning-04/datasti-enkel.tsx");
  const komponenter = await les("forelesning-04/lec4-komponenter.tsx");
  // Adderen og ALU har innhakket trapes fra læreboken, og multiplekseren er en pille med 0 og 1.
  assert.match(symboler, /export function AddSymbol/);
  assert.match(symboler, /export function AluSymbol/);
  assert.match(symboler, /export function MuxSymbol/);
  assert.match(symboler, /"ALU", s: 20, fet: true/);
  assert.match(symboler, /"ALU", s: 19, fet: true/);
  // Begge datastiene og komponentfigurene bruker symbolene, og ingen av dem har egne tegninger av dem.
  assert.match(tegning, /<AddSymbol \{\.\.\.sym\("add4"/);
  assert.match(enkel, /<AddSymbol \{\.\.\.sym\("add4"/);
  assert.match(komponenter, /from "\.\/datasti-symboler"/);
  assert.doesNotMatch(komponenter, /rx=\{8\}/);
});

test("F4 T3.1 og F6 T4.2: begge visningene velges med samme valg i steg-for-steg-figuren og i den kritiske stien", async () => {
  const lec4 = await les("forelesning-04/lec4-datasti.tsx");
  const lec6 = await les("forelesning-06/lec6-kritisk.tsx");
  assert.match(lec4, /<VisningsValg visning=\{visning\} onEndre=\{setVisning\} \/>/);
  assert.match(lec4, /<DatastiSVG spor=\{spor\} steg=\{aktivSteg\} visning=\{visning\} \/>/);
  assert.match(lec4, /<DatastiEnkel /);
  assert.match(lec6, /<VisningsValg visning=\{visning\} onEndre=\{setVisning\} \/>/);
  assert.match(lec6, /<DatastiEnkel /);
});

test("F4 T3.1: introduksjonen over datastien viser eksemplet, betydningen og en kort oppgave, og instruksjonsformatet er i nedtrekksboksen", async () => {
  const intro = await les("forelesning-04/datasti-intro.tsx");
  const lec4 = await les("forelesning-04/lec4-datasti.tsx");
  const side = await les("forelesning-04/lec4.tsx");
  // Introduksjonen får eksemplet og verdiene fra samme kjøring som simuleringen, slik at den oppdateres ved nytt valg.
  assert.match(intro, /export function DatastiIntro\(\{ e, spor \}/);
  assert.match(intro, /1 · Gitt/);
  assert.match(intro, /2 · Hva betyr instruksjonen\?/);
  assert.match(intro, /3 · Oppgave/);
  // Ordlisten, spørsmålslisten og det duplisert instruksjonsformatet er fjernet.
  assert.doesNotMatch(intro, /Ord du trenger|Hva skal vi finne|onGaTil|feltliste/);
  assert.match(lec4, /<DatastiIntro e=\{e\} spor=\{spor\} \/>/);
  // Instruksjonsformatet vises i nedtrekksboksen, med verdiene i feltene.
  assert.match(lec4, /<Bitrad felt=\{kode\.felt as Felt\[\]\} verdi \/>/);
  // Instruksjonsvelgeren står over introduksjonen.
  assert.match(lec4, /datasti-velg-hoved/);
  assert.ok(lec4.indexOf("datasti-velg-hoved") < lec4.indexOf("<DatastiIntro"));
  // Én setning utenfor simuleringen om at alle stegene skjer i én klokkesyklus.
  assert.match(side, /Alle de sju stegene under skjer i én klokkesyklus/);
  // Tabellen over aktive deler forklarer kolonnene, radene og sirklene.
  assert.match(side, /Slik leser du tabellen/);
  assert.match(side, /<strong>R<\/strong>/);
  assert.match(side, /<strong>lw<\/strong>/);
  assert.match(side, /<strong>sw<\/strong>/);
  assert.match(side, /<strong>beq<\/strong>/);
  assert.match(side, /Fylt sirkel betyr/);
});
