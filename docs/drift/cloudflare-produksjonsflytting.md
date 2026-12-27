# Plan: flytte teorem.no til Cloudflare Workers

Status: plan. Ingenting av dette er gjort i produksjon. Hver fase krever godkjenning før den starter.
Staging er klart, se [cloudflare-hosting.md](cloudflare-hosting.md).

## Utgangspunkt (kontrollert med DNS-oppslag 27. desember 2026)

| Forhold | Verdi | Konsekvens |
| --- | --- | --- |
| Navneservere | `ns1.infohost.no`, `ns2.infohost.no` | DNS ligger hos infohost. Sonen må flyttes til Cloudflare før Workers kan koble egendomsdomenet til Worker. |
| Apex A-poster | GitHub Pages (`185.199.108–111.153`) | Dette er det som endres ved overgangen. |
| `www` | CNAME til `juliewold.github.io` | Må peke til Worker eller få redirect. |
| MX | Zoho EU (`mx.zoho.eu`, `mx2.zoho.eu`, `mx3.zoho.eu`) | E-posten må kopieres eksakt. |
| SPF | `v=spf1 include:zohomail.eu ~all` | Må beholdes. Det kan bare finnes én SPF-post per navn. |
| TXT-verifisering | Google Search Console og Zoho | Må kopieres. |
| DMARC | `p=none` med rapportadresse | Må kopieres. |
| `mail.teorem.no` | Ingen TXT eller MX funnet | Resend-oppsettet i `docs/drift/auth-setup.md` må kontrolleres i Resend-dashbordet før overgangen. |
| Repository | Offentlig, standardbranch `main` | Synligheten endres i fase 5. |
| Supabase | Produksjon `teorem` (eu-north-1) | Uendret. Det er bare frontend som flyttes. |

## Prinsipper

- **E-post og brukerdata skal ikke endres.** Supabase-prosjektet, databasen, Auth-brukerne og lagrede data blir værende. Det er bare hostingen av den statiske siden som flyttes. Auth-innstillingene peker allerede mot `https://teorem.no`, og domenet er det samme.
- **Ingen NS-endring før DNS-eksporten er verifisert** mot alle opprinnelige poster med `dig`.
- **Alltid et rollback-spor.** GitHub Pages-workflowen forblir i repoet og kan brukes igjen inntil overgangen er stabil.

## Fase 0: forberedelser (ingen produksjonsendring)

1. Eksporter hele sonen fra infohost, ikke bare de synlige postene. Be infohost om en zonefil, eller ta en komplett kopi i kontrollpanelet. Lagre den utenfor repoet.
2. Kontroller i Resend at domenet `mail.teorem.no` er verifisert og at DKIM-posten finnes. Hvis den ikke finnes, er e-postutsendelse allerede brutt, og det må fikses først.
3. Kontroller DKIM-selektorene for Zoho (`zmail._domainkey` og lignende) i zonefilen. Disse har ikke synlige DNS-funn i dag.
4. Lag en oversikt over alle poster og merk hvilke som er bevisst endret (A-poster og `www`). Alt annet må være identisk i Cloudflare.
5. Senk TTL på berørte poster i infohost til 300 sekunder minst 24 timer før overgang.

## Fase 1: sone i Cloudflare (ingen trafikkendring)

1. Legg til `teorem.no` i Cloudflare som ny sone. Importer zonefilen, og kontroller at alle poster kommer med.
2. Verifiser fra Cloudflare-sonen: `dig @<cloudflare-ns> MX teorem.no`, SPF, DKIM, DMARC og verifiseringspostene. Sammenlign mot infohost.
3. Behold A-postene mot GitHub Pages inntil fase 3.

## Fase 2: Worker på produksjonsdomenet (ingen trafikkendring)

1. Opprett produksjonsmiljøet i `wrangler.jsonc` (for eksempel `env.production`) med navnet `teorem` og den samme assets-konfigurasjonen.
2. Legg til custom domain `teorem.no` og `www.teorem.no` på Workeren. Dette krever at sonen er aktiv i Cloudflare.
3. Verifiser med `curl --resolve teorem.no:443:<cloudflare-ip>` at svaret er riktig, før DNS peker dit.
4. Kjør ny `verify-access-gate`-variant mot produksjon ved behov. Produksjon skal ikke ha Access.

## Fase 3: bytte av navneservere (kritisk steg, krever godkjenning)

1. Endre navneserverne hos infohost til Cloudflare-serverne. Email-postene må være identiske, ellers stopper e-post.
2. Kontroller innen 15 minutter med `dig` fra flere resolvere: `teorem.no`, `www.teorem.no`, `MX`, `TXT`.
3. Test innlogging, e-post og fagsider i produksjon.
4. Rollback: sett navneserverne tilbake til infohost. Det fungerer så lenge GitHub Pages-A-postene fortsatt finnes hos infohost.

## Fase 4: automatisering av deployer

1. Erstatt `deploy.yml` med en workflow som bruker `cloudflare/wrangler-action` mot produksjonsmiljøet. Behold `checks.yml` som krav.
2. Bruk et GitHub-miljø `production` med påkrevd godkjenning av deg. Produksjonsdeploy skal ikke kunne skje uten at du godkjenner.
3. Behold IndexNow-steget etter deploy. Hent publiseringsstatusen på nytt etter deploy, slik `docs/drift/seo.md` beskriver.
4. Pages-workflowen fjernes først når Cloudflare har kjørt stabilt i minst 7 dager.

## Fase 5: GitHub-repoet privat (kun etter godkjenning)

1. Sjekk at ingen eksterne bidrag, forks eller hemmeligheter avhenger av offentlig tilgang.
2. Kontroller at GitHub Actions, Dependabot og branchbeskyttelse fungerer i privat repo, og at minuttforbruket er akseptabelt.
3. Sett synlighet til privat, først etter at fase 3 er stabil.
4. Merk: historikken som allerede er offentlig forblir kopiert hos andre. Synlighetsendringen fjerner den ikke.

## Før noen av fasene starter

- Access-policyen og Google OAuth for staging er ikke en del av produksjon.
- Produksjonsdomenet får ingen Access.
- Det kjente problemet med pensum i offentlige JS-chunks (se `docs/drift/`) må være løst før pensum publiseres bak et offentlig domene på nytt. Staging-Access dekker det i dag.

## Åpne spørsmål til deg

1. Skal teorem.no-sonen ligge i Cloudflare-kontoen din, og er gratisplanen nok?
2. Skal infohost fortsatt være registrar, eller skal domenet også flyttes?
3. Når skal fase 3 gjennomføres (tidspunkt med lav trafikk)?
