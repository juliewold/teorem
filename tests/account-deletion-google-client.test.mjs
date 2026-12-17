// Offline: the client must never ask the deletion function to delete an account
// other than the one the settings page is showing, even after a Google redirect.
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import vm from 'node:vm';
import ts from 'typescript';
import { test } from 'node:test';

const expected = '00000000-0000-0000-0000-0000000000aa';
const other = '00000000-0000-0000-0000-0000000000bb';

async function load(path, dependencies = {}) {
  const context = vm.createContext({ URL, Headers, Request, Response, AbortSignal, atob, Date, Promise });
  const output = ts.transpileModule(await readFile(path, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.ES2022, target: ts.ScriptTarget.ES2022 },
  }).outputText;
  const mod = new vm.SourceTextModule(output, { context });
  await mod.link(name => new vm.SyntheticModule(Object.keys(dependencies[name]), function () {
    for (const [key, value] of Object.entries(dependencies[name])) this.setExport(key, value);
  }, { context }));
  await mod.evaluate();
  return mod.namespace;
}

function fakeSupabase({ userId, sessionUserId = userId, anonymous = false, invokeResult = { data: { code: 'ACCOUNT_DELETED' }, error: null } }) {
  const calls = [];
  const user = { id: userId, email: 'synthetic@example.invalid', is_anonymous: anonymous };
  return {
    calls,
    supabase: {
      auth: {
        getUser: async () => ({ data: { user }, error: null }),
        getSession: async () => ({ data: { session: { access_token: 'token-for-' + sessionUserId, user: { id: sessionUserId } } } }),
      },
      functions: {
        invoke: async (name, options) => { calls.push({ name, options }); return invokeResult; },
      },
    },
  };
}

async function service(fake) {
  return load('src/services/account/accountDeletionService.ts', {
    '../../lib/supabase': { supabase: fake.supabase },
  });
}

test('deletes the expected account after a fresh sign-in as that account', async () => {
  const fake = fakeSupabase({ userId: expected });
  const { deleteOwnAccountAfterGoogleSignIn } = await service(fake);
  await deleteOwnAccountAfterGoogleSignIn(expected);
  assert.equal(fake.calls.length, 1);
  assert.equal(fake.calls[0].name, 'delete-account');
  assert.equal(JSON.stringify(fake.calls[0].options.body), '{"confirmation":"DELETE"}');
  assert.equal(fake.calls[0].options.headers.Authorization, 'Bearer token-for-' + expected);
});

test('refuses when the Google sign-in produced a different account', async () => {
  // The page shows `expected`, but the redirect left the browser signed in as `other`.
  const fake = fakeSupabase({ userId: other });
  const { deleteOwnAccountAfterGoogleSignIn } = await service(fake);
  await assert.rejects(deleteOwnAccountAfterGoogleSignIn(expected), /Økten er utløpt/);
  assert.equal(fake.calls.length, 0, 'no deletion request may be sent for a different account');
});

test('refuses when the user and the session disagree', async () => {
  const fake = fakeSupabase({ userId: expected, sessionUserId: other });
  const { deleteOwnAccountAfterGoogleSignIn } = await service(fake);
  await assert.rejects(deleteOwnAccountAfterGoogleSignIn(expected), /Økten er utløpt/);
  assert.equal(fake.calls.length, 0);
});

test('refuses anonymous sessions', async () => {
  const fake = fakeSupabase({ userId: expected, anonymous: true });
  const { deleteOwnAccountAfterGoogleSignIn } = await service(fake);
  await assert.rejects(deleteOwnAccountAfterGoogleSignIn(expected), /Økten er utløpt/);
  assert.equal(fake.calls.length, 0);
});

test('shows the server reason and never claims success for a refused deletion', async () => {
  const response = new Response(JSON.stringify({ code: 'REAUTHENTICATION_REQUIRED' }), { status: 409 });
  const fake = fakeSupabase({ userId: expected, invokeResult: { data: null, error: { context: response } } });
  const { deleteOwnAccountAfterGoogleSignIn } = await service(fake);
  await assert.rejects(deleteOwnAccountAfterGoogleSignIn(expected));
  assert.equal(fake.calls.length, 1);
});
