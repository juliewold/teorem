# Innlogging: e-post og Google

Oppsettet i Supabase Auth. Hemmeligheter skrives bare inn i Supabase, Google Cloud og Resend, aldri i repositoryet.

## Adresser

- Site URL er `https://teorem.no`.
- Tillatte videresendinger er `https://teorem.no/` og `https://teorem.no/#/oppdater-passord`. Ikke bruk jokertegn.

## E-post

Resend sender bekreftelse, nytt passord og ny bekreftelse fra `mail.teorem.no`. E-postbekreftelse er på.

| Felt i Supabase (SMTP settings) | Verdi |
| --- | --- |
| Sender e-mail / name | `no-reply@mail.teorem.no` / `Teorem` |
| Host / port | `smtp.resend.com` / `465` (SSL) |
| Username | `resend` |
| Password | API-nøkkel fra Resend som bare kan sende |

**DNS for `mail.teorem.no`:** TXT for verifisering, DKIM (`<selector>._domainkey`), SPF på returadressen og DMARC (`_dmarc`).
Kopier verdiene fra Resend. Det kan bare finnes én SPF-oppføring per navn. Slå av klikksporing i Resend, fordi den endrer lenkene.

**Etter en endring:** registrer en testadresse, og kontroller at e-posten kommer fram utenfor søppelposten, at lenken åpner
teorem.no, og at nytt passord gir samme svar for kjente og ukjente adresser. Endre én innstilling om gangen, og noter den gamle verdien.
Slås egen SMTP av, må også e-postbekreftelse slås av. Ellers får nye brukere ingen bekreftelse.

| Feil | Sannsynlig årsak |
| --- | --- |
| SMTP-serveren avviser innloggingen | Feil brukernavn eller ugyldig API-nøkkel |
| Avsenderen er ikke verifisert | Adressen hører ikke til det verifiserte domenet |
| E-posten havner i søppelposten | DKIM, SPF eller DMARC mangler eller er feil |
| Lenken går til feil adresse | Site URL er feil |
| `over_email_send_rate_limit` | For mange utsendelser til én adresse, eller grensen for prosjektet er nådd |

## Google

Koden ligger i `src/services/auth/` og `src/components/auth/GoogleSignInButton`.

- **Google Cloud:** OAuth-klient av typen Web application, med opphav `https://teorem.no` og videresending til
  `https://<prosjektreferanse>.supabase.co/auth/v1/callback`. Klient-ID og hemmelighet legges inn under Google i Supabase.
- **Manuell kobling skal være av** («Allow manual linking»).
- En ny Google-bruker får en profil uten brukernavn, og velger det på profilsiden.
- Har noen en bekreftet konto med samme e-postadresse, kobles Google til den samme kontoen. Bruker-ID, data og passord beholdes.
- Rollen leses fra `profiles`. Google-innlogging kan aldri gi administratortilgang.

**Sperre mot feil kobling.** Triggeren `guard_identity_link` på `auth.identities` avviser en ekstern identitet når

1. kontoen står i `private.guard_legacy_accounts`. Det er en fast liste over kontoer som ble bekreftet før e-postbekreftelse
   fantes, så ingen har bevist at de eier adressen
2. adressen fra Google er en annen enn kontoens

Brukeren får da beskjed om å logge inn med e-post og passord. En konto som senere opprettes og bekreftes uten e-post, for eksempel
av en administrator, står ikke på listen og må vurderes for hånd. Test: `supabase/tests/behaviour/identity-linking.sql`.

**Slås Google av**, kan kontoer som bare har Google, ikke logge inn før de har fått et passord.
