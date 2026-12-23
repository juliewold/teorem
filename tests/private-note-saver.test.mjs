// Private notes must never lose text: not when the network fails, an answer is lost, or two tabs write to one note.
import assert from "node:assert/strict";
import { test } from "node:test";
import "./fixtures/react-harness.mjs";
import "./fixtures/memory-supabase.mjs";

const { createNoteSaver } = await import("../src/services/notes/privateNoteSaver.ts");
console.error = () => {};
const wait = ms => new Promise(resolve => setTimeout(resolve, ms));

/** A server with one note, and a device that keeps drafts. `fault` runs before each save: throw to fail it, or return "lost" to lose the answer. */
function setup({ draft = null, revision = 1, content = "start", title = "T", keepWorks = true } = {}) {
  const world = { stored: { title, content, revision }, draft, saves: 0, active: 0, most: 0, fault: async () => {}, states: [] };
  world.open = (options = {}) => {
    const saver = createNoteSaver({
      note: { ...world.stored }, draft: world.draft, delay: 5, retryDelays: [20], timeout: 200,
      save: async (text, expected) => {
        world.saves += 1; world.active += 1; world.most = Math.max(world.most, world.active);
        try {
          const outcome = await world.fault(text);
          if (world.stored?.revision !== expected) return null;
          world.stored = { ...text, revision: expected + 1 };
          if (outcome === "lost") throw new Error("Failed to fetch");
          return { revision: expected + 1 };
        } finally { world.active -= 1; }
      },
      read: async () => world.stored && { ...world.stored },
      keep: value => { if (!keepWorks) return false; world.draft = value; return true; },
      isDenied: error => error.code === "42501",
      ...options,
    });
    saver.subscribe(() => world.states.push(saver.getStatus().state));
    return saver;
  };
  return world;
}
const offline = async () => { throw new Error("Failed to fetch"); };

test("a change is kept on the device at once, then saved, and then removed from the device", async () => {
  const world = setup();
  const saver = world.open();
  saver.change({ content: "ny" });
  assert.deepEqual(world.draft, { title: "T", content: "ny", revision: 1 });
  assert.equal(saver.getStatus().state, "pending");
  await wait(30);
  assert.deepEqual([world.stored.content, world.draft, saver.getStatus().state], ["ny", null, "saved"]);
  assert.deepEqual(world.states, ["pending", "saving", "saved"]);
});

test("writing during a slow save sends one request at a time and ends with the last text", async () => {
  const world = setup();
  world.fault = () => wait(15);
  const saver = world.open();
  for (const content of ["a", "ab", "abc", "abcd"]) { saver.change({ content }); await wait(8); }
  assert.equal(await saver.flush(), true);
  assert.deepEqual([world.stored.content, world.most, world.draft], ["abcd", 1, null]);
});

test("without a network the text stays on the device and is saved by itself afterwards", async () => {
  const world = setup();
  world.fault = offline;
  const saver = world.open();
  saver.change({ content: "uten nett" });
  assert.equal(await saver.flush(), false);
  assert.equal(saver.getStatus().state, "retrying");
  saver.change({ content: "uten nett, mer" });
  assert.equal(saver.getStatus().state, "retrying");
  assert.equal(world.draft.content, "uten nett, mer");
  world.fault = async () => {};
  await wait(60);
  assert.deepEqual([world.stored.content, saver.getStatus().state, world.draft], ["uten nett, mer", "saved", null]);
});

test("a request that never answers counts as failed", async () => {
  const world = setup();
  world.fault = () => new Promise(() => {});
  const saver = world.open({ timeout: 10 });
  saver.change({ content: "henger" });
  assert.equal(await saver.flush(), false);
  assert.equal(saver.getStatus().state, "retrying");
  saver.stop();
});

test("a save whose answer was lost is not mistaken for another person's change", async () => {
  const world = setup();
  world.fault = async () => "lost";
  const saver = world.open();
  saver.change({ content: "en" });
  await saver.flush();
  saver.change({ content: "en to" });
  world.fault = async () => {};
  assert.equal(await saver.flush(), true);
  assert.deepEqual([world.stored.content, saver.getStatus().state], ["en to", "saved"]);
});

test("a change from another tab is never overwritten, and the own text is kept", async () => {
  const world = setup();
  const saver = world.open();
  world.stored = { title: "T", content: "fra en annen fane", revision: 2 };
  saver.change({ content: "min tekst" });
  assert.equal(await saver.flush(), false);
  assert.equal(saver.getStatus().state, "conflict");
  saver.change({ content: "min tekst, mer" });
  await wait(40);
  assert.equal(world.stored.content, "fra en annen fane");
  assert.equal(world.draft.content, "min tekst, mer");
  assert.equal(world.saves, 1);
});

test("a note deleted elsewhere is a conflict, not a silent loss", async () => {
  const world = setup();
  const saver = world.open();
  world.stored = null;
  saver.change({ content: "min tekst" });
  await saver.flush();
  assert.equal(saver.getStatus().state, "conflict");
  assert.equal(world.draft.content, "min tekst");
});

test("text from an earlier visit is brought back and saved, unless the note has changed since", async () => {
  const world = setup({ draft: { title: "T", content: "fra i går", revision: 1 } });
  const saver = world.open();
  assert.equal(saver.getText().content, "fra i går");
  await wait(30);
  assert.deepEqual([world.stored.content, world.draft], ["fra i går", null]);

  const changed = setup({ draft: { title: "T", content: "fra i går", revision: 1 }, revision: 3, content: "nyere" });
  const other = changed.open();
  await wait(30);
  assert.deepEqual([other.getStatus().state, other.getText().content, changed.stored.content, changed.saves], ["conflict", "fra i går", "nyere", 0]);

  const already = setup({ draft: { title: "T", content: "samme", revision: 1 }, revision: 2, content: "samme" });
  assert.equal(already.open().getStatus().state, "saved");
  assert.equal(already.draft, null);
});

test("an expired session is reported, and the text is saved after a new sign-in", async () => {
  const world = setup();
  world.fault = async () => { throw Object.assign(new Error("permission denied"), { code: "42501" }); };
  const saver = world.open();
  saver.change({ content: "x" });
  await saver.flush();
  assert.equal(saver.getStatus().state, "denied");
  world.fault = async () => {};
  await wait(50);
  assert.equal(world.stored.content, "x");
});

test("the writer is told when the device cannot keep a copy", async () => {
  const world = setup({ keepWorks: false });
  world.fault = offline;
  const saver = world.open();
  saver.change({ content: "stor" });
  assert.equal(saver.getStatus().keptOnDevice, false);
  await saver.flush();
  assert.equal(saver.stop().content, "stor");
});

test("drafts belong to one account, and are removed with that account only", async () => {
  const values = {};
  globalThis.localStorage = new Proxy(values, { get: (target, name) => ({
    getItem: key => target[key] ?? null,
    setItem: (key, value) => { target[key] = value; },
    removeItem: key => { delete target[key]; },
  })[name] });
  const { noteIdsWithDrafts, readDraft, removeDrafts, writeDraft } = await import("../src/services/notes/privateNoteDrafts.ts");
  const draft = { title: "T", content: "hemmelig", revision: 1 };
  writeDraft("anne", "n1", draft);
  writeDraft("berit", "n2", draft);
  assert.deepEqual(readDraft("anne", "n1"), draft);
  assert.equal(readDraft("berit", "n1"), null);
  assert.deepEqual([...noteIdsWithDrafts("berit")], ["n2"]);
  removeDrafts("anne");
  assert.deepEqual([readDraft("anne", "n1"), readDraft("berit", "n2")], [null, draft]);
  delete globalThis.localStorage;
});
