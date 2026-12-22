# Google sign-in: setup

Google sign-in uses the existing Supabase Auth project. The application code is in
`src/services/auth/googleSignIn*.ts` and `src/components/auth/GoogleSignInButton`.
Credentials are never stored in the repository. Enter them only in the Google Cloud
Console and the Supabase dashboard.

## Preconditions before enabling in production

1. **E-mail confirmation is enabled first.** Supabase links a Google sign-in to an
   existing account with the same e-mail address when Google reports the address as
   verified. Measured on the isolated stack (see below), an account that was
   **unconfirmed** loses its password identity when a verified Google identity links,
   so the registrant's password stops working. An account that was **already confirmed**
   keeps its password identity after linking.
2. **Accounts confirmed without proof must be handled first.** The 27 accounts that were
   auto-confirmed before e-mail confirmation existed were never proven to belong to the
   person who created them. For these, a confirmed password identity survives a Google
   link, so whoever knows the old password keeps access after the real owner links
   Google. Do not enable Google sign-in in production until the server-side guard is applied
   (see "Server-side guard" below).
3. The existing confirmation and password PRs are merged, so new users reach the
   confirmation panel.
4. The flow has been tested on the isolated stack and on a preview site with a test
   Google account (not a real user account).

## Measured linking behaviour (isolated stack, synthetic accounts)

Tested with a local OIDC provider configured as GoTrue's `[auth.external.keycloak]`
provider. This exercises the same GoTrue linking code as the Google provider. It does
not replace a test with a real Google account.

| Scenario | Result |
| --- | --- |
| New e-mail via external login | One user, same user ID returned, identity `keycloak` only |
| Confirmed password account, verified external e-mail | Same user ID, identities `email` and `keycloak`, password still signs in (HTTP 200) |
| Unconfirmed password account, verified external e-mail | Same user ID, now confirmed, identity `email` removed, only `keycloak` remains |
| Confirmed password account, external e-mail not verified | Rejected: "Unverified email with keycloak" |
| Confirmed account, admin sets `email_confirm: false` | No effect: the account stays confirmed |

The last row means the 27 accounts cannot be returned to unconfirmed through the admin
API. Any fix would need a direct database change, which is not tested.

## Google Cloud Console (placeholders)

1. Create or choose a project for Teorem. Keep it in the project owner's account.
2. Configure the OAuth consent screen: app name `Teorem`, user support address and
   developer contact set to the project owner, authorised domain `teorem.no`.
3. Create an OAuth client ID, application type **Web application**.
4. Authorised JavaScript origins: `https://teorem.no` (and a development origin only if needed).
5. Authorised redirect URI: `https://<project-ref>.supabase.co/auth/v1/callback`
   where `<project-ref>` is the Supabase project reference.
6. Copy the client ID and client secret into the Supabase dashboard (step below).
   Do not paste them into files, issues or pull requests.

## Supabase dashboard

1. Authentication → Sign In / Providers → **Google**: turn on, enter the client ID and
   client secret from Google Cloud.
2. Leave **manual linking** off. Automatic linking is the default and is the setting
   the preconditions above make safe.
3. Redirect URLs: the application uses `https://teorem.no/` (already on the allow
   list). Do not add wildcards.

## Behaviour

- **New Google user:** the `handle_new_user` trigger creates a profile with the
  Google name and no username. The profile page asks the user to choose one.
- **Existing e-mail/password user with the same address:** Supabase links the Google
  identity to the same `auth.users` row. The user ID, profile, progress and other data
  are kept. For a confirmed account both methods keep working; for an unconfirmed
  account only Google remains (see the measured table above).
- **Account deletion for Google-only accounts:** the user confirms with a fresh Google
  sign-in started from the settings page. `delete-account` accepts an OAuth login that
  is at most five minutes old, the same window as a password login. Admin accounts
  still need aal2 when a verified factor exists.
- **Roles:** the role is read from `profiles`, not from the login provider. Google
  sign-in cannot grant admin access.

## Verify before enabling

- Google sign-in creates one new user and one profile with an empty username.
- Signing in with Google for an existing e-mail account returns the same user ID.
- Account deletion for a Google-only user asks for re-confirmation, and does not
  delete without it.
- Rollback: turn the Google provider off in Supabase. Existing Google-only accounts
  then cannot sign in until a password is set; check this before rolling back.

## Server-side guard (applied to production 2026-12-17)

Supabase links an external identity automatically when the provider reports a verified
e-mail that matches an existing account, and that cannot be turned off in the project
settings. Manual linking (`enable_manual_linking`) only enables the voluntary
`linkIdentity` path; it does not stop automatic linking.

The guard is a database trigger on `auth.identities`. Every identity insert, and every
change of provider or user, passes through it. That covers automatic linking, voluntary
linking and the `signInWithIdToken` path. It rejects a non-e-mail identity when either:

1. the account is in `private.guard_legacy_accounts`. That list is a fixed snapshot,
   taken once when the migration runs. It holds accounts that are confirmed but were never
   sent a confirmation e-mail, i.e. created before e-mail confirmation existed. Ownership of
   their address was never proven. Accounts created later are not in the list; or
2. the e-mail reported by the provider differs from the account's e-mail (case-insensitive).

E-mail identities (sign-up, password) are never affected. Existing rows are not changed,
so existing users keep their password, data and sign-in, and nobody has to change a
password, confirm an e-mail again or sign in again. The snapshot lives in the private
schema of the database and is not readable by API roles. No account IDs are in the repository.

Why a snapshot and not a flag check: `confirmation_sent_at` was checked on the isolated
stack after password recovery, magic link, reauthentication, e-mail change and resend.
None of them set it on a confirmed account. A fixed list does not depend on that flag
staying as it is in future GoTrue versions.

Limitation: an account that is confirmed without a confirmation e-mail and is created
after the snapshot (for example by an administrator) is not in the list. For those, only
the e-mail match rule applies. Treat such accounts as unproven, or add them to the list by
hand after review.

Files:

- Migration: `database/history/migrations/20261217_guard_identity_linking.sql`
- Rollback: `database/history/rollbacks/20261217_guard_identity_linking_rollback.sql`
- Rule checks (SQL, rolled back, local stack only): `supabase/tests/behaviour/identity-linking.sql`

### Affected accounts (read-only check, production)

A single read-only `SELECT` on the production project returned counts only:
28 users in total, 27 confirmed without a confirmation e-mail and with an e-mail identity,
1 with a confirmation e-mail sent, and 0 non-e-mail identities. No account data was stored.
Re-run the same count before applying the migration; the number may change. The snapshot
the migration takes uses the same criteria, so it should contain the same accounts.

### Test results (isolated stack, synthetic accounts)

| Check | Result |
| --- | --- |
| SQL rule checks (11 checks, in a transaction that is rolled back) | Pass |
| Rollback removes the guard; the SQL checks then fail; reapplying restores it | Pass (earlier version) |
| `confirmation_sent_at` after password recovery, magic link, reauthentication, e-mail change, resend | Not set on confirmed accounts |
| Automatic link, account in snapshot | Rejected, identities and password unchanged |
| Automatic link, proven account, same e-mail | Allowed, same user ID |
| Voluntary link (manual linking on, test setting only), different e-mail | Rejected |
| Voluntary link, same e-mail | Allowed |
| `signInWithIdToken` (local OIDC key), account in snapshot | Rejected with `identity_link_blocked`, no identity added |
| `signInWithIdToken`, baseline with the guard dropped in the test database | Snapshot account linked (`email`, `keycloak`): the guard closes this path |
| `signInWithIdToken`, proven account, same e-mail | Allowed |
| `signInWithIdToken`, different e-mail | New account created; no link to the existing account |
| New Google user | Created |
| Password sign-in for a snapshot account, also in a browser | Works |
| Password reset for a snapshot account | Accepted, identities unchanged |
| Deletion of a snapshot account | Deleted; snapshot row removed with it |
| API role writing to `auth.identities`, or reading the snapshot | Permission denied |
| Auth-flow integration (sign-up, confirmation, resend, reset, password policy) | 11 of 11 pass |
| Account deletion integration runner (own disposable stack, no guard) | 10 of 10 pass |
| Reauthentication for deletion (`tests/account-deletion.mjs`) | Pass; password or fresh OAuth login within 5 minutes is required |

Not tested: a real Google account. The local OIDC provider uses the same GoTrue linking and
identity code, and the same `id_token` path, but not Google's servers.

The test database could not disable the trigger with `ALTER TABLE ... DISABLE TRIGGER`
(the test role is not the table owner). That is good: the guard cannot be switched off by
the database role used for testing. Removing it requires the rollback, which is visible.

### Message for the user

When Google sign-in is refused, the callback returns to the login page with the
Norwegian message "Google-innlogging kan ikke brukes for denne kontoen. Logg inn med e-post og passord."
The message is set by `src/services/auth/oauthErrorRedirect.ts` before the app renders.

## Production apply (2026-12-17)

Applied once, in the production SQL editor, as one transaction. Before and after:

- Users 28 and identities 28, unchanged. Non-e-mail identities 0.
- Snapshot rows 27 (matches the read-only count taken before the apply).
- Trigger `guard_identity_link` on `auth.identities`: 1 (0 before).
- Snapshot table with row level security on and no policies, so API roles have no access.
- Function and trigger definitions match the version tested on the isolated stack
  (checksums of `pg_get_functiondef` and `pg_get_triggerdef` compared).

The migration does not write to `auth.users` or `auth.identities`; it only inserts into the
private snapshot table and adds the trigger. Google sign-in stays disabled in Supabase, and
"Allow manual linking" stays off. No existing user had to change anything.

Not verified in production: a live password sign-in by an existing user. No production
credentials were used. An existing user can check this themselves; it is a plain password sign-in.

Rollback, if needed: apply `database/history/rollbacks/20261217_guard_identity_linking_rollback.sql`.
It removes the trigger, the function and the snapshot, and reopens automatic linking for the
blocked accounts.

## Controlled Google test (before the sign-in button is published)

The button is not gated by a feature flag: it appears on the login and registration pages as soon
as this branch is merged. The branch must not be merged until every case below passes with a real
Google account.

### Preconditions

- Google provider enabled in Supabase, with the client ID and secret entered in the dashboard.
  Keep it disabled outside the test window.
- Local development origin added to the redirect URL allow list for the test window only.
  Remove it again afterwards.
- "Allow manual linking" stays off.
- Guard applied: one trigger on `auth.identities`, 27 rows in `private.guard_legacy_accounts`,
  row level security on the snapshot table.
- Four Google addresses are prepared:
  1. no existing account (new user),
  2. the e-mail of an existing account whose address was verified by a confirmation e-mail,
  3. the e-mail of a legacy account (confirmed without a confirmation e-mail),
  4. a dedicated test address for the deletion case.

### Cases

| # | Google address | Expected result |
|---|----------------|-----------------|
| 1 | new | Signed in. A new account exists with a Google identity. |
| 2 | verified existing | Signed in to the existing account. Password sign-in still works afterwards. |
| 3 | legacy | Refused with the Norwegian message. Identities unchanged. Password sign-in still works. |
| 4 | dedicated test | Account deletion asks for Google re-confirmation and then removes the account and its data. |

After each case, check with read-only queries that the identities of the test accounts match the
expected result. Do not copy addresses or identifiers into the repository.

### Stop conditions

Any case that differs from the expected result: keep Google disabled, do not merge, and record the
failing case in the pull request.

### After the test

- Remove the local redirect URL from the allow list.
- Disable Google again unless the merge has been approved.
- Delete test accounts that were created for the test.

## Combined production rollout (PR #263, not yet applied)

Apply in this order. Each step is a separate, approved action. Google stays disabled and the
redirect allow list stays unchanged throughout.

1. Apply `database/history/migrations/20261218_account_deletion_guard_snapshot.sql` in production after
   `20261217_guard_identity_linking.sql`. It only replaces the preflight function; it adds no data
   and changes no grants. Rollback: `database/history/rollbacks/20261218_account_deletion_guard_snapshot_rollback.sql`.
2. Deploy the `delete-account` Edge Function from the same commit. Do not change any secret
   (`ACCOUNT_DELETION_ENABLED`, `ACCOUNT_DELETION_ORIGINS`, the publishable and secret keys).
   `ACCOUNT_DELETION_ORIGINS` is not changed: production already allows the app origin, and the
   new code only adds `oauth` as a recent-authentication method.
3. Verify read-only: `account_deletion_preflight` returns without error for an existing account,
   and the guard snapshot has no policies and RLS enabled.

Evidence for this rollout, all on an isolated local stack with synthetic accounts only:

- Migration chain and the guard migration applied, then the deletion flow run end to end with
  a local OIDC mock standing in for Google sign-in (not the real Google provider): correct account (200, account and identities removed, one log row),
  a token for another account cannot target a third account (400), expired re-authentication
  (409, account kept), a refreshed token keeps the original authentication time (409), and
  cancelled or invalid confirmations (400, account kept). A denied origin is refused before any
  action.
- A cascading guard snapshot row is removed together with the account.
- The preflight still refuses an unreviewed cascading foreign key to `auth.users`.
- Offline client tests: the Google re-authentication path never sends a deletion request for a
  different account than the one shown.

Not yet done in production: applying the migration, deploying the function, the real Google
deletion test on a dedicated test account, and enabling Google. Each of these needs the user's
approval.

## Decisions still open

- Voluntary linking for existing users (later, separate change, with its own design).
- Whether to enable Google sign-in in production (separate change; the guard is now in place).
- Whether to enable manual linking, and how voluntary linking is designed (separate change).
- Whether to add post-snapshot unproven accounts (for example admin-created ones) to the list.
