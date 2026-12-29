# Hosting på Cloudflare Workers (Static Assets)

Status: staging er i bruk. Produksjon på teorem.no er flyttet til Cloudflare Worker 2026-12-29. Se `cloudflare-produksjonsflytting.md`.
Denne siden beskriver hva som er endret, hva som må gjøres manuelt i Cloudflare og GitHub,
og hvordan staging skal verifiseres før innhold lastes opp.

## Hva som er endret

| Fil | Formål |
| --- | --- |
| `wrangler.jsonc` | Peker på `dist` som statiske filer. `/fag/` gir `fag/index.html`, og ukjente adresser gir `404.html`, slik GitHub Pages gjør. `preview_urls` er av. |
| `public/_headers` | Sikkerhetsheadere for alle adresser: `nosniff`, `Referrer-Policy`, `X-Frame-Options: DENY` og `Permissions-Policy`. |
| `scripts/cloudflare/verify-access-gate.sh` | Sjekker at Cloudflare Access svarer med innloggingsutfordring på flere adresser. Brukes før opplasting. |
| `.github/workflows/deploy-staging.yml` | Manuell staging-deploy. Kjører de eksisterende kontrollene (`checks.yml`), bygger, sjekker Access-porten og deployer med Wrangler. |
| `tests/cloudflare-hosting.test.mjs` | Tester konfigurasjonen, headerne, rekkefølgen i workflowen og at produksjonsdeployen er urørt. |
| `.gitignore` | Ignorerer `.dev.vars` og `.wrangler/`. |

Uendret: Vite-bygget, React, Supabase, `checks.yml`, `deploy.yml` (GitHub Pages) og
`npm run deploy`. Wrangler er ikke lagt til som avhengighet i `package.json`. Versjonen
(4.177.0) er i stedet låst i workflowen, slik at lockfilen ikke endres.

Ikke med ennå: Content-Security-Policy. Innlogging, Pyodide-iframen, KaTeX og et
inline tema-script i `index.html` må testes i nettleser før en slik policy kan settes.
HSTS er satt på produksjon med `max-age=86400` via en Response Header Transform Rule, ikke via Edge Certificates.
Ingen `includeSubDomains` eller `preload`. Se `cloudflare-produksjonsflytting.md`, seksjon 10.

## Verifisering av innlogging

`verify-access-gate.sh` kontrollerer `/`, `/fag/`, `/robots.txt` og `/favicon.svg`. Hver
adresse må svare med 302, 401 eller 403 og headeren `www-authenticate: Cloudflare-Access`.
Scriptet er testet mot staging og mot en åpen nettside, der det korrekt feiler.
Workflowen leser adressen fra `STAGING_URL`.

```bash
bash scripts/cloudflare/verify-access-gate.sh "https://<staging-adresse>"
```

Scriptet beviser at en innloggingsport finnes. Det beviser ikke hvem som slipper inn.
Kontroller policyen i Zero Trust-dashbordet: den skal bare tillate din egen e-post eller
din egen identitetsleverandør.

## Manuelle steg (krever deg)

1. **Cloudflare API-token.** Opprett et token med tillatelsen *Workers Scripts: Edit* for
   kontoen og bare den nødvendige tilgangen. Ikke bruk Global API Key.
2. **GitHub repository secrets** (Settings → Secrets and variables → Actions):
   - `CLOUDFLARE_API_TOKEN`
   - `CLOUDFLARE_ACCOUNT_ID`
   - `STAGING_VITE_SUPABASE_URL` og `STAGING_VITE_SUPABASE_ANON_KEY`
3. **GitHub repository variable** (Settings → Secrets and variables → Actions → Variables):
   - `STAGING_URL`: stagingadressen, for eksempel `https://<navn>.<subdomene>.workers.dev`.
     Adressen står ikke i repositoryet, fordi den inneholder personlige identifikatorer.
4. **Velg Supabase for staging.** Workflowen bruker bare `STAGING_*`-hemmelighetene, så
   den kan ikke falle tilbake til produksjonsdatabasen ved en feil. Hvis du setter dem
   til produksjonsverdiene, får staging full tilgang til produksjonsdata, og brukere
   kan lagre fremdrift der. Det er et valg du bør ta bevisst. Et eget Supabase-prosjekt
   er det sikre alternativet.
5. **Supabase Auth og Google OAuth for staging.** Hvis innlogging skal testes på staging,
   må stagingadressen (`STAGING_URL`) legges til som tillatt
   videresending, og Google OAuth-klienten må få opphavet. Dette endrer innstillingene i
   prosjektet som brukes av produksjonen. Gjør det først etter godkjenning.
6. **Access-policy.** Kontroller at policyen dekker hele hostnavnet, og at den er satt til
   bare dine identiteter.

## Deploy til staging

1. Bekreft at branchen er pushet, og at de fire hemmelighetene over er satt.
2. Kjør **Actions → Deploy staging to Cloudflare Workers → Run workflow** på branchen.
   Workflowen stopper hvis Access-porten ikke svarer som forventet, før noe lastes opp.
3. Bekreft i nettleser at staging spør etter innlogging, og at innholdet vises etter
   innlogging.

Lokal forhåndsvisning med samme konfigurasjon:

```bash
npm run build
npx --yes wrangler@4.177.0 dev --config wrangler.jsonc --local
```

## Før overgang til teorem.no (ikke gjort)

Gjort 2026-12-29, etter godkjenning: DNS og custom domain for `teorem.no` og `www.teorem.no` i Cloudflare, og
produksjonsdeploy. Se `cloudflare-produksjonsflytting.md`, seksjon 10.

Gjort etter godkjenning 2026-12-29: HSTS med `max-age=86400` via Response Header Transform Rule, og minimum TLS 1.2.

Ikke gjort, og krever egen godkjenning eller egen sikkerhetsoppgave:

- HSTS-varighet over én dag. Se seksjon 10 i produksjonsflyttingen.
- CSP og tokenrotasjon, som er utsatt til en egen sikkerhetsoppgave.
- Avgjørelse om repositoryet skal gjøres privat. Det er ikke gjort.
- Avvikling av GitHub Pages. Tidligst 2027-01-05, i egen PR.
- Rollback: GitHub Pages-workflowen er uendret, og DNS kan peke tilbake til GitHub Pages etter rollback-planen.
