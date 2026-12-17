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
   Google. Do not enable Google sign-in in production until this is decided (see
   "Open decision" below).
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

## Open decision before production

Options for the 27 auto-confirmed accounts. None is applied; each changes production
account data and needs an explicit decision:

1. **Return the 27 accounts to unconfirmed in the database** (`auth.users`:
   `email_confirmed_at` and `confirmed_at`), so the next verified Google link removes the
   old password identity. Owners who use password login must then confirm their e-mail
   again. This is the strongest option, but the admin API cannot do it and the database
   change is untested.
2. **Force a password reset for the 27 accounts** and invalidate their sessions. This
   keeps the accounts confirmed. An attacker who knows the old password loses it, but
   the attacker's address remains confirmed.
3. **Accept the risk** for these accounts and document it. Not recommended.

Whichever option is chosen, test it on the isolated stack first, then apply it in a
separate, reviewed change.

