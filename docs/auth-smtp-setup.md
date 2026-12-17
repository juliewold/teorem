# Custom SMTP for Supabase Auth (teorem.no)

This guide describes the sending setup for account e-mails (confirmation, password reset, resend) and how to verify it. Supabase's built-in e-mail service is limited to a few messages per hour and is not meant for production.

Status: Resend is the provider in use, with the EU (Ireland) region. Custom SMTP is connected to Supabase, the Teorem e-mail templates are customised and translated to Norwegian, and e-mail confirmation is on in production. Registration and delivery were tested in production.

Placeholders are written in angle brackets, such as `<mail-subdomain>`. Use the exact values the provider shows you. Never commit SMTP passwords, API keys or DNS tokens. Keep them in a password manager or another approved secrets store.

## 0. Preconditions

- [x] Sender domain: a subdomain of the site domain, so that the apex domain keeps its own SPF record.
- [x] Sender address on the authenticated domain.
- [ ] Check that the production site URL is `https://teorem.no` and that the redirect allow list contains only `https://teorem.no/` and `https://teorem.no/#/oppdater-passord`.

## 1. Provider

Resend is used for SMTP relay. Check the current plan and limits on the provider's pricing page. Creating accounts and API keys is a user action; the assistant does not create external accounts.

## 2. Create an SMTP credential

1. In Resend, create an API key with the sending permission only. Store it in the secrets store.
2. Use the SMTP settings in section 4. Resend documents the login name `resend`, and the password is the API key. Confirm both in the Resend panel, because the panel is the source of truth.

## 3. Verify the sender domain (DNS)

Add the sending subdomain in Resend's domain settings. Resend then shows the DNS records to add. Copy the values exactly from the panel. The table below shows the record types only.

| Purpose | Type | Name (host) | Value |
| --- | --- | --- | --- |
| Domain verification | TXT | `<mail-subdomain>` | value from the Resend panel |
| DKIM signature | TXT | `<dkim-selector>._domainkey.<mail-subdomain>` | value from the Resend panel |
| SPF | TXT (and MX for the bounce host, if shown) | `<bounce-subdomain>.<mail-subdomain>` | value from the Resend panel |
| DMARC | TXT | `_dmarc.<mail-subdomain>` | `v=DMARC1; p=none; rua=mailto:<reporting-address>` |

Notes:

- Only one SPF record may exist per name. If a record already exists, merge the `include:` into it. Do not add a second record.
- DNS changes can take up to 24 to 48 hours to propagate.

Check the records from a terminal once they are published:

```bash
dig +short TXT <mail-subdomain>.teorem.no
dig +short TXT _dmarc.<mail-subdomain>.teorem.no
dig +short TXT <dkim-selector>._domainkey.<mail-subdomain>.teorem.no
```

Wait until Resend shows the domain as verified before you send test mail.

## 4. SMTP settings in Supabase

Open the project's Authentication settings for e-mail (SMTP settings). The menu name can change between dashboard versions. Enter these values:

| Field | Value |
| --- | --- |
| Enable custom SMTP | on |
| Sender e-mail | `no-reply@<mail-subdomain>.teorem.no` |
| Sender name | `Teorem` |
| Host | `smtp.resend.com` (verify in the Resend panel) |
| Port | `465` (SSL) or `587` (STARTTLS), as the panel shows |
| Username | `resend` (verify in the Resend panel) |
| Password | the API key from section 2 (paste it, do not store it in the repo) |

Set the rate limit for auth e-mails to match the expected sign-ups, with some margin for resends. Supabase's production checklist gives 30 new users per hour as the default for custom SMTP.

Disable click tracking in Resend. Tracking can change confirmation links.

## 5. Keep the change separate from the other auth settings

Change one setting at a time: SMTP first, then the rate limit, then e-mail confirmation. Write down the value before each change, so you can roll it back.

## 6. Test sequence

Run this on a non-production stack or test project before any production change, and again after a provider change:

1. Sign up with a test address that you control.
2. The confirmation mail must arrive within a few minutes, from the sender address in section 4, and must not be in the spam folder.
3. The link must open `https://teorem.no/` (or the test site's root) with no error.
4. Check the e-mail log in Resend. Confirm that the mail was delivered and that no error is shown.
5. Ask for a password reset. The result must be the same for known and unknown addresses.

Confirm first that existing accounts are not affected (see `docs/auth-google-oauth-setup.md`).

## 7. Rollback

Turn off custom SMTP in Supabase. The built-in service then applies again, with its low limit and its restriction to team addresses. Do not keep e-mail confirmation on while custom SMTP is off, because the confirmation mail would not be sent.

## Known errors

| Symptom | Likely cause |
| --- | --- |
| Authentication error from the SMTP server | Wrong username, an invalid API key, or the host was entered as the username |
| Sender or domain not verified | The sender address is not on the verified domain, or verification is not finished |
| Mail arrives in spam | DKIM, SPF or DMARC is missing or wrong |
| Confirmation link goes to the wrong host | Site URL is not `https://teorem.no` |
| `over_email_send_rate_limit` in the app | Too many sends for one address, or the project rate limit is reached |

Check delivery in Resend's e-mail log before you change anything else.
