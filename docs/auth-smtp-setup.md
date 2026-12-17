# Custom SMTP for Supabase Auth (teorem.no)

This guide sets up a sending provider for account e-mails (confirmation, password reset, resend). Supabase's built-in e-mail service is limited to a few messages per hour and is not meant for production. Read the whole guide before you change anything in production.

Placeholders are written in angle brackets, such as `<mail-subdomain>`. Use the exact values the provider shows you. Never commit SMTP passwords, API keys or the provider's DNS tokens. Keep them in a password manager or another approved secrets store.

## 0. Preconditions

- [ ] Decide the sender domain. Use a subdomain such as `mail.teorem.no`, so that the apex domain keeps its own SPF record.
- [ ] Decide the sender address, such as `no-reply@<mail-subdomain>`. It must be on the authenticated domain.
- [ ] Check that the production site URL is `https://teorem.no` and that the redirect allow list still contains only `https://teorem.no/` and `https://teorem.no/#/oppdater-passord`.
- [ ] Do not turn on e-mail confirmation in production until the test in section 6 passes. Enabling confirmation before the mail works will block new sign-ups.

## 1. Choose the provider

Brevo is the candidate because it has a free tier that supports custom SMTP and a documented Supabase integration. Check the current price and limits on the provider's pricing page before you create an account. Creating the account is a user action. The assistant does not create external accounts.

## 2. Create an SMTP key

1. Create the account, and verify the e-mail address and the company details the provider asks for.
2. In the provider's SMTP settings, create an **SMTP key**. Do not use an API key for SMTP relay.
3. Note the login name that the provider shows for SMTP. It is not the same as the relay host.

## 3. Authenticate the sender domain (DNS)

Add the domain in the provider's panel under the sender and domain settings. The provider then shows the DNS records to add. Copy the values exactly from the panel. The records below are the usual types, not final values.

| Purpose | Type | Name (host) | Value |
| --- | --- | --- | --- |
| Ownership code | TXT | `<mail-subdomain>` | value from the provider panel |
| DKIM signature | TXT (or CNAME, as the panel says) | `<dkim-selector>._domainkey.<mail-subdomain>` | value from the provider panel |
| SPF | TXT | `<mail-subdomain>` | `v=spf1 include:<provider-spf-host> ~all` (use the host the panel gives) |
| DMARC | TXT | `_dmarc.<mail-subdomain>` | `v=DMARC1; p=none; rua=mailto:<reporting-address>` |

Notes:

- Only one SPF record may exist per name. If the subdomain already has one, merge the `include:` into it. Do not add a second record.
- Some DNS hosts add the domain automatically. Others want the full name. Check the result in the DNS panel.
- DNS changes can take up to 24 to 48 hours to propagate.
- If the provider offers automatic setup with your DNS host, prefer it.

Check the records from a terminal once they are published:

```bash
dig +short TXT <mail-subdomain>.teorem.no
dig +short TXT _dmarc.<mail-subdomain>.teorem.no
dig +short TXT <dkim-selector>._domainkey.<mail-subdomain>.teorem.no
```

Wait until the provider shows the domain as verified before you send test mail.

## 4. Configure SMTP in Supabase (production, after section 6 is approved)

Open the project's Authentication settings for e-mail (SMTP settings). The menu name can change between dashboard versions. Enter these values:

| Field | Value |
| --- | --- |
| Enable custom SMTP | on |
| Sender e-mail | `no-reply@<mail-subdomain>.teorem.no` |
| Sender name | `Teorem` |
| Host | `smtp-relay.brevo.com` |
| Port | `587` (STARTTLS) |
| Username | the SMTP login from the provider (not the relay host) |
| Password | the SMTP key (paste it, do not store it in the repo) |

Then set the rate limit for auth e-mails. Supabase's production checklist gives 30 new users per hour as the default for custom SMTP. Set the value that matches your expected sign-ups, and leave some margin for resends.

Disable link tracking in the provider's settings. Tracking can change confirmation links.

## 5. Keep the change separate from the other auth settings

Change one setting at a time: first SMTP, then the rate limit, then e-mail confirmation (a separate step, see section 6). Write down the value before each change, so you can roll it back.

## 6. Test before enabling confirmation in production

Run the test on a non-production stack or a test project first:

1. Sign up with a test address that you control.
2. The confirmation mail must arrive within a few minutes, from the sender address in section 4, and must not be in the spam folder.
3. The link must open `https://teorem.no/` (or the test site's root) with no error.
4. Check the send log in the provider's transactional e-mail log. Confirm that the mail was delivered and that no error is shown.
5. Ask for a password reset. The result must be the same for known and unknown addresses.

Only after this passes should the e-mail confirmation setting be turned on in production. Confirm first that existing accounts are not affected (see `docs/auth-google-oauth-setup.md`).

## 7. Rollback

Turn off custom SMTP in Supabase. The built-in service then applies again, with its low limit and its restriction to team addresses. Do not turn on confirmation while custom SMTP is off.

## Known errors

| Symptom | Likely cause |
| --- | --- |
| 535 authentication error | Wrong login, invalid SMTP key, or the relay host was entered as the username |
| "sender has not been verified" | The sender address is not on the authenticated domain, or the domain is not verified yet |
| Mail arrives in spam | DKIM, SPF or DMARC is missing or wrong |
| Confirmation link goes to the wrong host | Site URL is not `https://teorem.no` |
| `over_email_send_rate_limit` in the app | Too many sends for one address or the project rate limit is reached |

Check delivery in the provider's transactional e-mail log before you change anything else.
