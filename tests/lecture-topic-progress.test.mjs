import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";
import vm from "node:vm";
import { createClient } from "@supabase/supabase-js";
import ts from "typescript";

const source = await readFile(new URL("../src/services/progress/progressService.ts", import.meta.url), "utf8");
const { outputText } = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.ES2022, target: ts.ScriptTarget.ES2022 },
});

async function setup(fetch) {
  const client = createClient("https://supabase.example.test", "test-key", { global: { fetch } });
  const service = new vm.SourceTextModule(outputText);
  await service.link((specifier) => {
    // Paging is tested in paging.test.mjs. These tests only use the reads and writes of single topics.
    if (specifier.endsWith("/allRows")) return new vm.SyntheticModule(["allRows"], () => {});
    return new vm.SyntheticModule(["supabase"], function () {
      this.setExport("supabase", client);
    });
  });
  await service.evaluate();
  return service.namespace;
}

const userId = "test-reader";
const itemId = "tdt4120/2a/1";
const response = (body, status = 200) => Response.json(body, { status });

test("loads only the reader's topic progress for the selected lecture", async () => {
  const { getLectureTopicProgress } = await setup(async input => {
    const url = new URL(input);
    assert.equal(url.pathname, "/rest/v1/progress");
    assert.equal(url.searchParams.get("user_id"), "eq.test-reader");
    assert.equal(url.searchParams.get("item_type"), "eq.lecture_topic");
    assert.equal(url.searchParams.get("item_id"), "like.tdt4120/2a/%");
    return response([{ item_id: itemId, completed: true, rating: 4 }]);
  });

  const result = await getLectureTopicProgress(userId, "2a", "tdt4120");
  assert.deepEqual(result.get(itemId), { completed: true, rating: 4 });
});

test("progress for one course never includes lectures with the same number in another course", async () => {
  const requested = [];
  const { getLectureTopicProgress } = await setup(async input => {
    requested.push(new URL(input).searchParams.get("item_id"));
    return response([]);
  });

  await getLectureTopicProgress(userId, "2a", "tma4412");
  await getLectureTopicProgress(userId, "2a", "tdt4160");
  assert.deepEqual(requested, ["like.tma4412/2a/%", "like.tdt4160/2a/%"]);
});

test("the lecture progress subject has no default, so every caller names its course", async () => {
  const service = await readFile(new URL("../src/services/progress/progressService.ts", import.meta.url), "utf8");
  const hook = await readFile(new URL("../src/components/progress/LectureTopicProgress/useLectureTopicProgress.ts", import.meta.url), "utf8");
  assert.match(service, /function getLectureTopicProgress\(userId: string, lectureId: string, subjectId: string\)/);
  assert.match(hook, /function useLectureTopicProgress\(userId: string \| undefined, lectureId: string, subjectId: string\)/);
  assert.doesNotMatch(service + hook, /DEFAULT_LECTURE_SUBJECT_ID/);
});

test("every call site of the lecture progress hook and reader passes a course", async () => {
  const root = new URL("../src/", import.meta.url);
  const files = await collectSourceFiles(new URL(".", root));
  const calls = [];
  for (const file of files) {
    const text = await readFile(file, "utf8");
    for (const match of text.matchAll(/\b(useLectureTopicProgress|getLectureTopicProgress)\(([^()]*)\)/g)) {
      calls.push({ file: file.pathname.split("/src/")[1], name: match[1], args: match[2].split(",").length });
    }
  }
  assert.ok(calls.length >= 3, "expected the lecture pages and the service to be found");
  for (const call of calls) assert.equal(call.args, 3, `${call.file} calls ${call.name} without a course`);
});

async function collectSourceFiles(dir) {
  const { readdir } = await import("node:fs/promises");
  const entries = await readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const url = new URL(entry.name + (entry.isDirectory() ? "/" : ""), dir);
    if (entry.isDirectory()) files.push(...await collectSourceFiles(url));
    else if (/\.(ts|tsx)$/.test(entry.name)) files.push(url);
  }
  return files;
}

test("keeps read state and rating independent, including a concurrent first save", async () => {
  let row;
  let insertAttempts = 0;
  const { saveLectureTopicProgress } = await setup(async (input, request) => {
    const url = new URL(input);
    const patch = JSON.parse(request.body);
    if (request.method === "PATCH") {
      assert.equal(url.searchParams.get("user_id"), "eq.test-reader");
      assert.equal(url.searchParams.get("item_type"), "eq.lecture_topic");
      assert.equal(url.searchParams.get("item_id"), `eq.${itemId}`);
      assert.equal(Object.keys(patch).length, 1);
      if (!row) return response([]);
      Object.assign(row, patch);
      return response([{ item_id: itemId }]);
    }

    assert.equal(request.method, "POST");
    assert.deepEqual(patch, {
      user_id: userId, item_type: "lecture_topic", item_id: itemId, completed: false, rating: 4,
    });
    insertAttempts++;
    row = { completed: true, rating: 0 };
    return response({ code: "23505", message: "duplicate key" }, 409);
  });

  await saveLectureTopicProgress(userId, itemId, { rating: 4 });
  assert.equal(insertAttempts, 1);
  assert.deepEqual(row, { completed: true, rating: 4 });
  await saveLectureTopicProgress(userId, itemId, { completed: false });
  assert.deepEqual(row, { completed: false, rating: 4 });
  await saveLectureTopicProgress(userId, itemId, { rating: 0 });
  assert.deepEqual(row, { completed: false, rating: 0 });
});
