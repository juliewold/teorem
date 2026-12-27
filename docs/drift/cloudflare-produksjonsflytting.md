# Flytte teorem.no til Cloudflare Workers

Status: forberedt, ikke gjennomført. Produksjon ligger fortsatt på GitHub Pages, og DNS ligger hos infohost.
Ingen DNS-endring, produksjonsdeploy eller endring av repositoryets synlighet skal skje før godkjenning.
Staging er beskyttet av Cloudflare Access, se [cloudflare-hosting.md](cloudflare-hosting.md).

## 1. Utgangspunkt

Kartlagt med offentlige DNS-oppslag 27. desember 2026. Den fullstendige listen og verdiene ligger i en privat
fil utenfor repoet, fordi de inneholder personlige adresser. Sonen må eksporteres fullstendig fra infohost før
noe endres.

| Navn | Type | Formål | Endres ved flyttingen? |
| --- | --- | --- | --- |
| `teorem.no` | A ×4 | GitHub Pages (`185.199.108–111.153`) | **Ja.** Erstattes av Worker-domenet. |
| `teorem.no` | MX | Zoho Mail EU: `10 mx.zoho.eu`, `20 mx2.zoho.eu`, `50 mx3.zoho.eu` | **Nei.** Kopieres eksakt. |
| `teorem.no` | TXT | SPF `v=spf1 include:zohomail.eu ~all` | **Nei.** Bare én SPF-post per navn. |
| `teorem.no` | TXT | `zoho-verification=…` | **Nei.** |
| `teorem.no` | TXT | `google-site-verification=…` | **Nei.** |
| `www.teorem.no` | CNAME | `juliewold.github.io.` | **Ja.** Peker til Worker-domenet. |
| `_dmarc.teorem.no` | TXT | DMARC `p=none` med rapportadresse | **Nei.** |
| `zmail._domainkey.teorem.no` | TXT | Zoho DKIM | **Nei.** |
| `send.mail.teorem.no` | CNAME | Resend, sending på `send.forge.rmta.net` | **Nei.** |
| `resend._domainkey.mail.teorem.no` | TXT | Resend DKIM | **Nei.** |
| `teorem.no` | NS | `ns1/ns2.infohost.no` | **Ja**, i fase 4. |

Ikke funnet: AAAA, CAA, SRV, og TXT på `mail.teorem.no`.

Resend-oppsettet i `docs/drift/auth-setup.md` nevner `mail.teorem.no` som avsender. DNS-svarene viser
Resends sporingsdomene via CNAME. Kontroller i Resend-dashbordet at domenet står som verifisert før overgang.

## 2. Prinsipper

- **E-post skal ikke påvirkes.** Alle MX-, SPF-, DKIM-, DMARC- og verifiseringspostene kopieres uendret. Det er bare
  apex-A-postene og `www` som endres.
- **Brukerdata skal ikke påvirkes.** Supabase-produksjonsprosjektet, databasen, Auth-brukerne og Google OAuth-klienten
  beholdes uendret. Auth-innstillingene peker allerede mot `https://teorem.no`, og domenet er det samme. Frontenden
  er den eneste delen som flyttes.
- **Rollback skal være mulig uten data.** GitHub Pages-A-postene fjernes ikke hos infohost før stabilitet er verifisert.
- **Ingen NS-endring før DNS er verifisert hos Cloudflare.** Sonen kan kontrolleres ved å spørre Cloudflares
  navneservere direkte, før trafikken flyttes.

## 3. Faser

Hver fase krever godkjenning. Fase 0 og 1 endrer ingen offentlig trafikk.

### Fase 0: forberedelser (ingen trafikkendring)

1. Eksporter fullstendig sone fra infohost. Lagre den privat.
2. Kontroller Resend-verifiseringen for `teorem.no` eller `mail.teorem.no`.
3. Kjør kontroll mot baseline:

   ```bash
   bash scripts/cloudflare/check-dns.sh ~/.teorem-staging/dns-baseline.txt
   ```

   Alle postsett skal være `OK` før vi går videre.
4. Senk TTL på `teorem.no` A og `www` til 300 sekunder minst 24 timer før overgang.

### Fase 1: sone i Cloudflare (ingen trafikkendring)

1. Legg til `teorem.no` i Cloudflare. Importer den eksporterte sonen.
2. Fjern A-postene mot GitHub og CNAME for `www` først i fase 4, ikke nå.
3. Kontroller postene direkte mot Cloudflare-navneserverne, som Cloudflare oppgir for sonen:

   ```bash
   bash scripts/cloudflare/check-dns.sh ~/.teorem-staging/dns-baseline.txt <cloudflare-ns>
   ```

   Skriptet må gi `OK` for alle e-postrelaterte poster. A- og `www`-postene vil avvike fra baseline, fordi de skal
   endres i fase 4.

### Fase 2: produksjonsoppsett (ingen trafikkendring)

1. `wrangler.jsonc` har `env.production` med navnet `teorem` og egendomsdomenene `teorem.no` og `www.teorem.no`.
   Ingen workers.dev-adresse og ingen forhåndsvisninger. Produksjon har ikke Access.
2. Verifiser bygget lokalt mot produksjonskonfigurasjonen:

   ```bash
   npm run build
   npx --yes wrangler@4.177.0 deploy --config wrangler.jsonc --env production --dry-run
   npx --yes wrangler@4.177.0 dev --config wrangler.jsonc --env production --local
   ```

   Kjør de samme HTTP-testene som for staging: routing, 404, headere og `/fag/`.
3. `deploy-production.yml` er klar, men er av. Den kjører ikke før variabelen `PRODUCTION_CLOUDFLARE_ENABLED` er satt
   til `true`, og `production`-miljøet krever godkjenning.

### Fase 3: GitHub-automatisering (krever merge, som du godkjenner)

1. Merge `chore/cloudflare-workers-hosting` til `main` først etter godkjenning. Pages-workflowen fortsetter å deploye
   til GitHub Pages, og teorem.no er uendret.
2. Sett variabelen `PRODUCTION_CLOUDFLARE_ENABLED=true` når fase 4 er godkjent. Første produksjonsdeploy skjer da
   etter godkjenning i `production`-miljøet.

### Fase 4: bytte av navneservere (kritisk, krever godkjenning)

Rekkefølgen er viktig:

1. Slett A-postene mot GitHub og `www`-CNAME i Cloudflare-sonen. Dette er ikke aktivt før NS-endringen.
2. Bytt navneservere hos infohost til Cloudflare. Ikke slett noe hos infohost ennå.
3. Vent til Cloudflare viser sonen som aktiv. Dette kan ta fra minutter til timer, avhengig av TTL.
4. Deploy produksjon:

   ```bash
   npx --yes wrangler@4.177.0 deploy --config wrangler.jsonc --env production
   ```

   Eller la GitHub-workflowen gjøre det etter godkjenning.
5. Kjør testene i seksjon 4 før du gjør noe annet.

### Fase 5: stabilisering og avvikling

1. Hold Pages-workflowen i repoet i minst 7 dager som rollback-mulighet.
2. Fjern `.github/workflows/deploy.yml` (GitHub Pages) og `npm run deploy` etter 7 dager uten avvik.
3. Slett GitHub-A-postene hos infohost først når sonen er flyttet fullt ut og e-posttestene er godkjent.

## 4. Testplan

Kjøres etter fase 4. Hver test har et ja/nei-resultat. Ved et nei: rull tilbake etter rollbackplanen.

**DNS**
- `check-dns.sh` mot offentlige resolvere mot baseline. Alle e-postsett skal være `OK`.
- `dig +short NS teorem.no` gir Cloudflare-navneserverne.

**HTTP**
- `curl -sI https://teorem.no/` gir 200, og headere: `nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy`.
- `https://www.teorem.no/` gir samme innhold eller riktig redirect.
- `/fag/`, `/fag/tdt4120/`, `/does-not-exist` (404), `/robots.txt`, `/sitemap.xml`.
- Ingen Access-utfordring på produksjon.

**Funksjon (krever din innlogging på produksjonsbrukeren din)**
- Innlogging med e-post og passord, og innlogging med Google med eksisterende produksjonsoppsett.
- Fagside og en forelesning, og kodeoppgaven i TDT4109 F8.
- Glemt passord: be om en e-post til din egen adresse, og kontroller at den kommer fram og at lenken peker til `https://teorem.no/#/oppdater-passord`.

**E-post (krever din handling)**
- Send en e-post fra en ekstern adresse til teorem.no-adressen din, og kontroller levering.
- Send fra teorem.no-adressen til en ekstern adresse, og kontroller at den ikke havner i søppelpost.
- Kontroller i Resend-dashbordet at utsendelsene er levert.
- Kontroller i Zoho at innkommende og utgående e-post går som før.

**SEO**
- `curl -s https://teorem.no/sitemap.xml` inneholder de samme fagene som før.
- Kjør `scripts/seo/indexnow.py compare` for å se at endringer er registrert.

## 5. Rollback

Utløsende forhold: e-post virker ikke, innlogging feiler, eller siden gir feil status etter 15 minutter.

1. Sett navneserverne hos infohost tilbake til `ns1.infohost.no` og `ns2.infohost.no`.
2. Kontroller med `dig +short A teorem.no` at GitHub-A-postene svarer igjen. Dette fungerer så lenge de ikke er slettet hos infohost.
3. Kontroller med `check-dns.sh` at alle e-postsett er `OK`.
4. Fjern Worker-domenene i Cloudflare, eller la dem stå. De svarer ikke når DNS peker til GitHub.
5. Dokumenter årsaken før nytt forsøk.

Rollback endrer ikke Supabase, brukerdata eller Google OAuth.

## 6. Overgang til privat repository

Gjøres rett etter verifisert produksjonsflytting, og bare etter godkjenning:

1. Kontroller at ingen ekstern tjeneste leser repoet offentlig. Deploy-workflowen bruker GitHub-hemmeligheter.
2. Kontroller at GitHub Actions og branchbeskyttelse fungerer i privat repo.
3. Sett synlighet til privat i GitHub-innstillingene. Dette fjerner ikke historikk som allerede er kopiert.
4. Kontroller at den offentlige GitHub Pages-siden er avviklet. Ellers blir den borte, og det er et ønsket resultat.

## 7. Manuelle steg (dette må du gjøre)

1. **Cloudflare:** legg til `teorem.no`, importer sonen fra infohost, og gi meg navneserverne Cloudflare oppgir. Jeg kjører kontrollen.
2. **infohost:** eksporter sonen, og bytt navneservere i fase 4. Dette er registrar-innlogging, så det må du gjøre selv.
3. **GitHub:** opprett miljøet `production` med påkrevd godkjenning av deg. Sett repository-variabelen
   `PRODUCTION_CLOUDFLARE_ENABLED` når fase 4 er godkjent. Secrets `CLOUDFLARE_API_TOKEN` og `CLOUDFLARE_ACCOUNT_ID`
   finnes allerede hvis staging-oppsettet er i bruk.
4. **Resend:** bekreft at `teorem.no` eller `mail.teorem.no` er verifisert.
5. **Google og e-post:** test innlogging og e-post med din egen produksjonskonto etter fase 4.

## 8. Åpne beslutninger

1. Skal sonen ligge i Cloudflare-kontoen din, og er gratisplanen nok?
2. Skal infohost fortsatt være registrar?
3. Hvilket tidspunkt for fase 4 har lav trafikk?
4. Skal GitHub Pages-workflowen avvikles etter 7 dager, eller beholdes som fallback?
