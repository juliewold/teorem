# Admin MFA: investigation and rollout

## Findings (production, read-only, 2026-12-18)

- **Admin checks in the database:** a read-only catalogue query returned 64 policy and
  function references to `admin`. They fall into two groups:
  - Helper calls to `public.can_manage_note_folders()` (folder, note order, concept
    review and subject functions, plus the folder and note write policies).
  - Inline `EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin')`
    in policies on book, chapter, exam, publication and storage tables.
- **Factors:** Supabase has TOTP enabled. The project has **0 MFA factors**, so no
  admin account has MFA today.
- **App:** there is no MFA enrollment or challenge UI. An admin cannot enroll a factor
  from the app.
- **Session length:** "Limit duration of AAL1 sessions" is on (15 minutes), so an
  admin without MFA also loses admin rights in a short time.

## Design

`database/migrations/20261218_admin_mfa_enforcement.sql` adds three layers:

1. `public.is_admin_mfa()`: role admin AND `aal2` in the JWT.
2. `public.can_manage_note_folders()` delegates to it. Every SECURITY DEFINER admin
   function that calls the helper inherits the requirement.
3. A restrictive SELECT policy on `profiles`: admin rows are hidden from sessions that
   are not `aal2`. Inline `EXISTS` checks run as the caller, so they see no admin row
   without MFA. This covers the inline policies without rewriting each one.

`tests/security/admin-mfa.sql` covers the helper, an inline policy (book chapter
insert), profile visibility, an ordinary user and an anonymous caller. A mutant without
layer 3 fails the test with `FAIL: admin row visible without aal2`.

## Rollout order

1. **Merge the migration PR without applying it.**
2. **Build MFA enrollment in the app** for admin accounts (enroll, QR code, verify,
   challenge at sign-in). This is a separate PR with its own tests.
3. **Enroll each admin account** in a session that is already signed in.
4. **Apply `20261218_admin_mfa_enforcement.sql`** in production, in the SQL editor,
   after confirming with a read-only query that each admin has a verified factor.
5. **Verify:** the admin can sign in with aal2 and keep admin rights; an ordinary user
   is unchanged; an admin session at aal1 sees no admin rights.

**Do not apply step 4 before step 2.** Otherwise the administrator loses admin access
until they enroll, and there is no in-app path to do that.

## Residual risks

- An admin at aal1 sees their own profile without the admin role. The UI shows them as
  an ordinary user until they complete MFA. This is intended.
- Accounts that are admins in the database but never enrol are locked out of admin
  writes. Check the admin list before step 4.
- The restrictive policy adds an extra check to profile reads. Measure with EXPLAIN
  before applying if profile reads become slow.
