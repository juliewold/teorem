import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { after, test } from "node:test";
import { createServer } from "vite";

const dir = new URL("../src/subjects/tdt4120/lectures/algoritmebank/", import.meta.url);

// The bank loads the Supabase client. It gets test values, never the settings on this machine.
process.env.VITE_SUPABASE_URL = "https://supabase.example";
process.env.VITE_SUPABASE_ANON_KEY = "public-test-key";
const server = await createServer({
  configFile: false, envDir: false, appType: "custom", logLevel: "error",
  server: { middlewareMode: true, watch: null, hmr: false, ws: false },
  optimizeDeps: { noDiscovery: true },
});
after(() => server.close());
const load = path => server.ssrLoadModule("/src/subjects/tdt4120/" + path);

const bankSource = await readFile(new URL("algoritmebanken.tsx", dir), "utf8");
// Navnene i algoritmebanken: hver oppføring har n: "<navn>" og l: "<forelesning>".
const bankNames = [...bankSource.matchAll(/\{ n: "([^"]+)", (?:pal: \w+, )?l: "/g)].map(match => match[1]);
const { kjoretidRader: rowsOf } = await load("lectures/algoritmebank/kjoretid.ts");
const { ALGORITHMS } = await load("bibliotek/algoritmer/register.ts");
const kjoretidRader = name => rowsOf(ALGORITHMS[name].facts.runtimes);

test("the algorithm bank has unique entry names", () => {
  assert.equal(new Set(bankNames).size, bankNames.length);
});

// The file has no type check, so a constant that is missing is first found when the page is opened.
test("the algorithm bank can be opened, and every entry has a page", async () => {
  const { ALG_ALL, ALG_BANK, AlgPage } = await load("lectures/algoritmebank/algoritmebanken.tsx");
  const { createElement } = await import("react");
  const { renderToStaticMarkup } = await import("react-dom/server");
  const { MemoryRouter } = await load("../../../node_modules/react-router-dom/dist/index.mjs");
  assert.deepEqual(ALG_BANK.flatMap(({ items }) => items).map(entry => entry.n).sort(), [...bankNames].sort());
  for (const { n, slug } of ALG_ALL) assert.match(renderToStaticMarkup(createElement(MemoryRouter, null, createElement(AlgPage, { slug }))), /<h1>/, n);
});

test("every entry in the bank is in the library, and the library has no other algorithms", () => {
  assert.deepEqual(Object.keys(ALGORITHMS).sort(), [...bankNames].sort());
  assert.equal(bankNames.length, 84);
});

test("every entry in the bank has at least one runtime row", () => {
  const missing = bankNames.filter(name => kjoretidRader(name).length === 0);
  assert.deepEqual(missing, []);
});

test("Bellman-Ford is Θ(VE) with an edge list and O(V²+VE) with adjacency lists, as in lecture 10", () => {
  const rows = kjoretidRader("Bellman-Ford");
  assert.equal(rows.length, 2);
  assert.equal(rows.find(row => row.tilfelle === "Kantliste (som i pseudokoden)")?.formel, "$\\Theta(VE)$");
  assert.equal(rows.find(row => row.tilfelle === "Nabolister")?.formel, "$O(V^2+VE)$");
});

test("Heapsort keeps its best case and separates equal keys from distinct keys", () => {
  const rows = kjoretidRader("Heapsort");
  const ulike = rows.find(row => row.tilfelle === "Beste (ulike nøkler)");
  const like = rows.find(row => row.tilfelle === "Beste (alle nøkler like)");
  assert.equal(ulike?.formel, "$\\Theta(n \\lg n)$");
  assert.equal(like?.formel, "$\\Theta(n)$");
  assert.ok(rows.some(row => row.tilfelle === "Verste" && row.formel === "$\\Theta(n \\lg n)$"));
});

test("the bank only holds the name and the lecture of an entry", () => {
  const rows = bankSource.split("\n").filter(line => /^\s*\{ n: "/.test(line));
  assert.equal(rows.length, bankNames.length);
  for (const row of rows) assert.match(row, /^\s*\{ n: "[^"]+", l: "\w+" \},?$/);
});

test("the flashcards and the lesson give the runtimes in the library", async () => {
  const { runtimeCards } = await load("flashcards/tdt4120RuntimeCards.ts");
  const { lesson } = await load("lessons/01.ts");
  const blocks = lesson.sections.flatMap(section => section.blocks);
  const table = blocks.find(block => block.type === "table" && block.head.join() === "Tilfelle,Input,Kjøretid").rows;
  const times = ALGORITHMS["Insertion-Sort"].facts.runtimes.map(row => row.time);
  assert.deepEqual(["best", "average", "worst"].map(name => runtimeCards.find(card => card.slug === "runtime-insertion-" + name).answer), times);
  assert.deepEqual(table.map(row => row[2]), times);
});

test("the flashcards about Dijkstra give the runtimes in the library", async () => {
  const { runtimeCards } = await load("flashcards/tdt4120RuntimeCards.ts");
  const answer = slug => runtimeCards.find(card => card.slug === "runtime-dijkstra-" + slug).answer;
  const time = name => ALGORITHMS["Dijkstra"].facts.runtimes.find(row => row.case === name).time;
  assert.equal(answer("binary"), time("Binær haug"));
  assert.equal(answer("fibonacci"), time("Fibonacci-haug"));
  // The card asks for the worst case, where the bound is tight.
  assert.equal(answer("array"), time("Lineært valg").replace("O", "\\Theta"));
});
