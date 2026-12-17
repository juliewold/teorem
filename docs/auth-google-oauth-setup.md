# Google sign-in: setup

Google sign-in uses the existing Supabase Auth project. The application code is in
`src/services/auth/googleSignIn*.ts` and `src/components/auth/GoogleSignInButton`.
Credentials are never stored in the repository. Enter them only in the Google Cloud
Console and the Supabase dashboard.

## Preconditions before enabling in production

1. **E-mail confirmation is enabled first.** Supabase links a Google sign-in to an
   existing account with the same e-mail address. With confirmation off, someone can
   register an address they do not own, set a password, and later share that account
   with the real owner's Google sign-in. Confirmation closes that path, because an
   unconfirmed identity is removed when a verified identity links.
2. The existing confirmation and password PRs are merged, so new users reach the
   confirmation panel.
3. The flow has been tested on the isolated stack and on a preview site with a test
   Google account (not a real user account).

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
  are kept, and the user can sign in with either method.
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
