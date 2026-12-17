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

## Server-side guard (migration, not applied to production)

Supabase links an external identity automatically when the provider reports a verified
e-mail that matches an existing account, and that cannot be turned off in the project
settings. Manual linking (`enable_manual_linking`) only enables the voluntary
`linkIdentity` path; it does not stop automatic linking.

The guard is a database trigger on `auth.identities`. Every identity insert, and every
change of provider or user, passes through it, for automatic and voluntary linking alike.
It rejects a non-e-mail identity when either:

1. the account is confirmed, has an e-mail identity, and was never sent a confirmation
   e-mail (confirmed without proof of ownership). This covers the accounts created before
   e-mail confirmation existed. Admin-created confirmed accounts match this rule too; it
   cannot tell them apart; or
2. the e-mail reported by the provider differs from the account's e-mail (case-insensitive).

E-mail identities (sign-up, password) are never affected. Nothing on existing rows is
changed, so existing users keep their password, data and sign-in. The rule is evaluated
from the database, so no account IDs are stored in the repository.

Files:

- Migration: `database/migrations/20261217_guard_identity_linking.sql`
- Rollback: `database/rollbacks/20261217_guard_identity_linking_rollback.sql`
- Rule checks (SQL, rolled back, local stack only): `database/tests/20261217_guard_identity_linking_test.sql`

### Affected accounts (read-only check, production)

A single read-only `SELECT` on the production project returned counts only:
28 users in total, 27 confirmed without a confirmation e-mail and with an e-mail identity,
1 with a confirmation e-mail sent, and 0 non-e-mail identities. No account data was stored.
Re-run the same count before applying the migration; the number may change.

### Test results (isolated stack, synthetic accounts)

| Check | Result |
| --- | --- |
| SQL rule checks (9 checks, in a transaction that is rolled back) | Pass |
| Rollback removes the guard; the same SQL checks then fail; reapplying restores it | Pass |
| Automatic link, account confirmed without proof | Rejected, identities and password unchanged |
| Automatic link, proven account, same e-mail | Allowed, same user ID |
| Voluntary link, different e-mail | Rejected |
| Voluntary link, same e-mail | Allowed (only with manual linking on, as a test setting) |
| New Google user | Created |
| Password sign-in for a legacy account, also in a browser | Works |
| Password reset for a legacy account | Accepted, identities unchanged |
| Deletion of a legacy account | Deleted |
| API role writing to `auth.identities` | Permission denied; the function is not executable by `anon` or `authenticated` |
| Existing auth-flow integration (sign-up, confirmation, resend, reset, password policy) | 11 of 11 pass |
| Account deletion integration runner (own disposable stack) | 10 of 10 pass; this stack did not include the guard |

Not tested: a real Google account, and `signInWithIdToken` with a Google ID token. The
second path must be checked before Google is enabled, because it may create identities
through a different route.

### Message for the user

When Google sign-in is refused, the callback returns to the login page with the
Norwegian message "Google-innlogging kan ikke brukes for denne kontoen. Logg inn med e-post og passord."
The message is set by `src/services/auth/oauthErrorRedirect.ts` before the app renders.

## Production steps (not performed)

1. Re-run the read-only count above.
2. Take a backup or confirm the current Supabase backup point.
3. Apply `database/migrations/20261217_guard_identity_linking.sql` in a single transaction
   in an approved window. Check the trigger exists on `auth.identities`.
4. Confirm an existing password user can sign in. Do not use any real user's credentials.
5. Keep "Allow manual linking" OFF until the voluntary path is decided. With it off, voluntary
   linking returns `manual_linking_disabled`.
6. Keep Google OFF until the `signInWithIdToken` path is tested.
7. Rollback: apply `database/rollbacks/20261217_guard_identity_linking_rollback.sql`. This
   reopens automatic linking for the blocked accounts.

## Decisions still open

- Whether to enable manual linking in production, and for which accounts (later, separate change).
- Whether to enable Google sign-in in production (separate change, after the steps above).
