#!/usr/bin/env node
// Kvalitetssikring av Java-eksemplene i TDT4100-forelesningene.
// Henter hver LessonCode-blokk med language="java" fra forelesningsfilene, kompilerer og kjører den,
// og sammenligner utskriften med LessonOutput som står rett etter blokken.
// Feileksempler som står i tekst, ikke i kodeblokker, sjekkes i ERROR_CASES.
// Krever javac og java på PATH (Java 17 eller nyere). Kjøres fra rot: node scripts/tdt4100/verify-java-examples.mjs
// Avslutter med feilkode hvis et eksempel med forventet utskrift feiler.
import { spawnSync } from "node:child_process";
import { mkdtempSync, readdirSync, readFileSync, statSync, writeFileSync, mkdirSync } from "node:fs";
import { join, relative, resolve } from "node:path";
import { tmpdir } from "node:os";

const ROOT = resolve(import.meta.dirname, "../..");
const LECTURES = join(ROOT, "src/subjects/tdt4100/lectures");

function tsxFiles(dir) {
  return readdirSync(dir).flatMap(name => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return tsxFiles(path);
    return name.endsWith(".tsx") ? [path] : [];
  });
}

// Each code block with the output written directly after it (if any).
function extractBlocks(source) {
  const blocks = [];
  const re = /<LessonCode\s+language="java"\s+code=\{`([\s\S]*?)`\}\s*\/>/g;
  let m;
  while ((m = re.exec(source))) {
    // Utskriften hører til blokken hvis den kommer før neste kodeblokk.
    const after = source.slice(m.index + m[0].length);
    const next = after.search(/<LessonCode|<\/>|<h3>/);
    const window = next === -1 ? after : after.slice(0, next);
    const out = /<LessonOutput\s+output=\{("(?:[^"\\]|\\.)*")\}/.exec(window);
    // The code is a JavaScript template literal: \\ and \" in the source are one backslash and one quote in the code.
    const code = m[1].replace(/\\([\\`$"'])/g, "$1");
    blocks.push({ code, expected: out ? JSON.parse(out[1]) : null });
  }
  return blocks;
}

// Wrap a snippet into a compilable class unless it already declares one.
function toProgram(code) {
  const cls = /public class (\w+)/.exec(code);
  if (cls) return { name: cls[1], src: code };
  // Imports must stay above the class, so they are moved out of the wrapped body.
  const imports = code.split("\n").filter(line => line.startsWith("import ")).join("\n");
  const body = code.split("\n").filter(line => !line.startsWith("import ")).join("\n");
  return { name: "Main", src: `${imports}\npublic class Main {\n  public static void main(String[] args) {\n${body}\n  }\n}\n` };
}

function run(name, src, workRoot) {
  const dir = mkdtempSync(join(workRoot, "ex-"));
  writeFileSync(join(dir, `${name}.java`), src);
  const c = spawnSync("javac", [`${name}.java`], { cwd: dir, encoding: "utf8" });
  if (c.status !== 0) return { ok: false, error: (c.stderr || c.stdout).split("\n").find(l => /error:/.test(l)) ?? "javac feilet" };
  const r = spawnSync("java", ["-cp", dir, name], { encoding: "utf8", timeout: 10000 });
  return { ok: r.status === 0, output: r.stdout.replace(/\n$/, ""), error: r.stderr.trim() };
}

// Feileksempler fra teksten i forelesningen. Forventet: javac feiler og meldingen inneholder teksten.
const ERROR_CASES = [
  { label: "filnavn ulik klassenavn", name: "hallo", src: "public class Hello {\n  public static void main(String[] args) {}\n}\n", contains: "should be declared in a file named Hello.java" },
  { label: "semikolon mangler", name: "Main", src: "public class Main {\n  public static void main(String[] args) {\n    int x = 5\n  }\n}\n", contains: "';' expected" },
  { label: "x uten deklarasjon", name: "Main", src: "public class Main {\n  public static void main(String[] args) {\n    x = 5;\n  }\n}\n", contains: "cannot find symbol" },
  { label: "tekst uten anførselstegn", name: "Main", src: "public class Main {\n  public static void main(String[] args) {\n    String kurs = TDT4100;\n  }\n}\n", contains: "cannot find symbol" },
  { label: "desimal i int", name: "Main", src: "public class Main {\n  public static void main(String[] args) {\n    int x = 5.5;\n  }\n}\n", contains: "possible lossy conversion from double to int" },
  { label: "final endres", name: "Main", src: "public class Main {\n  public static void main(String[] args) {\n    final int MAKS = 10;\n    MAKS = 11;\n  }\n}\n", contains: "cannot assign a value to final variable MAKS" },
  { label: "= i if", name: "Main", src: "public class Main {\n  public static void main(String[] args) {\n    int temperatur = 0;\n    if (temperatur = 0) {}\n  }\n}\n", contains: "int cannot be converted to boolean" },
  { label: "ikke static fra main", name: "Main", src: "public class Main {\n  int tall() {\n    return 3;\n  }\n\n  public static void main(String[] args) {\n    System.out.println(tall());\n  }\n}\n", contains: "non-static method tall() cannot be referenced from a static context" },
  { label: "mangler return", name: "Main", src: "public class Main {\n  static int f(int a) {\n  }\n  public static void main(String[] args) {}\n}\n", contains: "missing return statement" },
  { label: "void som verdi", name: "Main", src: "public class Main {\n  static void skrivUt() {}\n  public static void main(String[] args) {\n    int y = skrivUt();\n  }\n}\n", contains: "void cannot be converted to int" },
  { label: "konstruktør med feil antall", name: "Main", src: "class Konto {\n  Konto(String eier, double startsaldo) {}\n}\npublic class Main {\n  public static void main(String[] args) {\n    Konto k = new Konto();\n  }\n}\n", contains: "constructor Konto in class Konto cannot be applied to given types" },
  { label: "privat felt utenfra", name: "Main", src: "class Konto {\n  private double saldo;\n}\npublic class Main {\n  public static void main(String[] args) {\n    Konto k = new Konto();\n    k.saldo = -1000;\n  }\n}\n", contains: "saldo has private access in Konto" },
];

// JUnit-eksempler kjøres med JUnit Platform Console Launcher. Stien settes med TDT4100_JUNIT_JAR, for eksempel
// junit-platform-console-standalone-1.10.2.jar fra Maven Central. Uten stien rapporteres eksemplene, men feiler ikke.
const JUNIT_JAR = process.env.TDT4100_JUNIT_JAR;
const JAVAFX_CP = process.env.TDT4100_JAVAFX_CP;

function runJUnit(src, workRoot) {
  if (!JUNIT_JAR) return { ok: false, skipped: true, error: "JUnit mangler (sett TDT4100_JUNIT_JAR)" };
  const prog = toProgram(src);
  const dir = mkdtempSync(join(workRoot, "junit-"));
  writeFileSync(join(dir, `${prog.name}.java`), prog.src);
  const c = spawnSync("javac", ["-cp", JUNIT_JAR, `${prog.name}.java`], { cwd: dir, encoding: "utf8" });
  if (c.status !== 0) return { ok: false, error: (c.stderr || c.stdout).split("\n").find(l => /error:/.test(l)) ?? "javac feilet" };
  const r = spawnSync("java", ["-jar", JUNIT_JAR, "execute", "--class-path", dir, "--select-class", prog.name, "--details=summary", "--disable-banner", "--details-theme=ascii"], { encoding: "utf8", timeout: 60000 });
  const out = `${r.stdout}${r.stderr}`;
  const passed = /(\d+)\s+tests successful/.exec(out);
  return { ok: r.status === 0 && passed !== null, tests: passed ? Number(passed[1]) : 0, error: r.status === 0 ? "" : out.trim().split("\n").slice(-5).join("\n") };
}

const work = mkdtempSync(join(tmpdir(), "tdt4100-java-"));
let failures = 0;
let checked = 0;
let expectedErrors = 0;

for (const file of tsxFiles(LECTURES).sort()) {
  const rel = relative(ROOT, file);
  extractBlocks(readFileSync(file, "utf8")).forEach((block, i) => {
    const label = `${rel} blokk ${i + 1}`;
    if (block.code.includes("@Test")) {
      // JUnit-tester: alle tester må bestå. Blokken skal ha en klasse som kan kjøres med JUnit.
      const j = runJUnit(block.code, work);
      if (j.skipped) {
        console.log(`JUNIT    ${label}: ${j.error}`);
      } else if (!j.ok) {
        failures++;
        console.log(`JUNIT FEIL ${label}: ${j.error}`);
      } else {
        console.log(`JUNIT OK ${label}: ${j.tests} tester bestått`);
      }
      return;
    }
    if (block.code.includes("javafx")) {
      // JavaFX-eksempler kompileres mot JavaFX-jarene (TDT4100_JAVAFX_CP). De startes ikke her, siden det krever et grafisk miljø.
      if (!JAVAFX_CP) {
        console.log(`JAVAFX   ${label}: ikke kompilert (sett TDT4100_JAVAFX_CP)`);
        return;
      }
      const prog2 = toProgram(block.code);
      const dir = mkdtempSync(join(work, "fx-"));
      writeFileSync(join(dir, `${prog2.name}.java`), prog2.src);
      const c = spawnSync("javac", ["-cp", JAVAFX_CP, `${prog2.name}.java`], { cwd: dir, encoding: "utf8" });
      if (c.status !== 0) {
        failures++;
        console.log(`JAVAFX FEIL ${label}: ${(c.stderr || c.stdout).split("\n").find(l => /error:/.test(l)) ?? "javac feilet"}`);
      } else {
        console.log(`JAVAFX OK ${label}: kompilerer (startes ikke her)`);
      }
      return;
    }
    const prog = toProgram(block.code);
    const res = run(prog.name, prog.src, work);
    if (block.expected === null) {
      // Blokker uten utskrift er enten bare eksempler eller bevisste feil. Vi rapporterer dem, men feiler ikke.
      // Vises slik at utskriften kan sammenlignes med løsningen i teksten.
      console.log(`${res.ok ? "KJØRER " : "FEIL    "} ${label} (ingen forventet utskrift)${res.ok ? `: ${JSON.stringify(res.output)}` : `: ${res.error}`}`);
      if (!res.ok) expectedErrors++;
      return;
    }
    checked++;
    if (!res.ok) {
      failures++;
      console.log(`FEILER   ${label}: ${res.error || res.output}`);
    } else if (res.output !== block.expected) {
      failures++;
      console.log(`UTSKRIFT ${label}: forventet ${JSON.stringify(block.expected)}, fikk ${JSON.stringify(res.output)}`);
    } else {
      console.log(`OK       ${label}: ${JSON.stringify(res.output)}`);
    }
  });
}

for (const c of ERROR_CASES) {
  const dir = mkdtempSync(join(work, "err-"));
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, `${c.name}.java`), c.src);
  const r = spawnSync("javac", [`${c.name}.java`], { cwd: dir, encoding: "utf8" });
  const msg = `${r.stderr}${r.stdout}`;
  if (r.status !== 0 && msg.includes(c.contains)) {
    console.log(`FEILMELDING OK  ${c.label}`);
  } else {
    failures++;
    console.log(`FEILMELDING ${c.label}: forventet "${c.contains}", fikk ${r.status === 0 ? "ingen feil" : msg.split("\n")[0]}`);
  }
}

console.log(`\n${checked} eksempler med forventet utskrift, ${failures} feil. ${expectedErrors} blokker uten forventet utskrift feiler (bevisste feil eller eksempler).`);
process.exit(failures > 0 ? 1 : 0);
