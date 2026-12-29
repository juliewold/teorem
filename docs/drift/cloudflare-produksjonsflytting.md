# Flytte teorem.no til Cloudflare Workers

Status: gjennomført 2026-12-29. `teorem.no` og `www.teorem.no` svarer fra Cloudflare Worker `teorem`. GitHub Pages er reserve i minst én uke, til 2027-01-05. Endelig status og sikkerhetsgjennomgang står i seksjon 10.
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

## 2. DNSSEC

Kontrollert 27. desember 2026: `teorem.no` er **ikke signert**. Det finnes ingen DNSKEY i sonen og ingen DS-post
hos `.no`. Et navneserverbytte kan derfor ikke gjøre domenet ubrukelig for validerende resolvere på grunn av DNSSEC.

- Før fase 4: kontroller på nytt at det fortsatt ikke finnes DS hos `.no`: `dig +short DS teorem.no`. Ingen svar er forventet.
- Ikke slå på DNSSEC i Cloudflare under overgangen. Hvis det skal gjøres senere, må DS-posten legges hos infohost etter at
  Cloudflare har publisert DNSKEY, og rekkefølgen må planlegges separat.

## 3. Prinsipper

- **E-post skal ikke påvirkes.** Alle MX-, SPF-, DKIM-, DMARC- og verifiseringspostene kopieres uendret. Det er bare
  apex-A-postene og `www` som endres.
- **Brukerdata skal ikke påvirkes.** Supabase-produksjonsprosjektet, databasen, Auth-brukerne og Google OAuth-klienten
  beholdes uendret. Auth-innstillingene peker allerede mot `https://teorem.no`, og domenet er det samme. Frontenden
  er den eneste delen som flyttes.
- **Rollback skjer via DNS-postene i Cloudflare.** GitHub Pages holdes aktivt til Cloudflare er verifisert, slik at
  apex-A-postene mot GitHub kan settes tilbake i Cloudflare uten å endre navneserverne. Navneserverbytte tilbake er
  bare siste utvei.
- **Ingen NS-endring før DNS er verifisert hos Cloudflare.** Sonen kan kontrolleres ved å spørre Cloudflares
  navneservere direkte, før trafikken flyttes.

## 4. Faser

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
   til `true` av eieren av repoet. Miljøbeskyttelse med påkrevd godkjenning brukes ikke, fordi den ikke finnes for
   private repoer på GitHub Free. Porten er variabelen og at merge til `main` først skjer etter godkjenning.
4. Workflowen bruker bare hemmeligheter og reusable workflow, og fungerer i privat repo på GitHub Free og Pro.
   Den er verifisert ved gjennomgang av konfigurasjonen. En reell kjøring i privat repo skjer første gang fase 4 er
   godkjent.

### Fase 3: GitHub-automatisering (krever merge, som du godkjenner)

1. Merge `chore/cloudflare-workers-hosting` til `main` først etter godkjenning. Pages-workflowen fortsetter å deploye
   til GitHub Pages, og teorem.no er uendret.
2. Sett variabelen `PRODUCTION_CLOUDFLARE_ENABLED=true` når fase 4 er godkjent. Første produksjonsdeploy skjer da
   via workflowen, etter at du har godkjent fase 4.

### Krav før fase 4: `www` skal videresende til `teorem.no`

Dette er et krav. Flyttingen skal ikke gjennomføres før det er oppfylt. Løsningen er `worker/index.js`, og den kjører for
alle forespørsler (`run_worker_first`). Den er testet i `tests/www-redirect.test.mjs` og mot Wranglers produksjonsmiljø med
ekte `www`- og apex-adresser før den er tatt i bruk.

I dag svarer GitHub Pages på `https://www.teorem.no/` med 301 til `https://teorem.no/`. `env.production` i
`wrangler.jsonc` kobler Workeren til begge navnene uten videresending, slik at begge ville vist siden. Nettleseren
regner dem som to forskjellige nettsteder. Uten videresending gir det:

- egen innlogging og egne lagrede valg på `www`, så brukeren virker utlogget,
- en egen installert app for dem som installerer fra `www` (se [pwa.md](pwa.md)),
- Google-innlogging fra `www` med `https://www.teorem.no/` som returadresse, som ikke står på tillatelseslisten i Supabase.

Godkjent løsning skal oppfylle alt dette:

- `https://www.teorem.no/<sti>?<spørring>` svarer 301 til `https://teorem.no/<sti>?<spørring>`.
- Ingen side, service worker eller manifest serveres fra `www`.
- Tillatelseslisten i Supabase utvides ikke med `www`.

Videresendingen gjøres i Workeren, ikke med en Cloudflare-regel. Da følger den samme deploy som resten av siden, og
`www` må ikke ha en egen proxet DNS-post. Hvis Workeren ikke lenger kjører for `www`, skal `www` tas ut av `routes`
i `wrangler.jsonc`, og den tilsvarende testen i `tests/cloudflare-hosting.test.mjs` må oppdateres.

### Fase 4: bytte av navneservere (kritisk, krever godkjenning)

Forutsetninger: fase 1–3 er gjennomført, kravet om `www`-videresending over er oppfylt, DNSSEC-kontrollen i seksjon 2 er gjort (ingen DS hos `.no`), og `check-dns.sh`
gir `OK` for alle e-postsett mot Cloudflare-navneserverne.

Cloudflare-navneserverne for sonen er `rayden.ns.cloudflare.com` og `tina.ns.cloudflare.com`. Begge svarer med samme
poster som dagens navneservere.

1. Bytt navneservere hos registrar til `rayden.ns.cloudflare.com` og `tina.ns.cloudflare.com`. Ikke slett noe i
   sonen hos infohost. GitHub Pages er fortsatt aktivt.
2. Kontroller at delegasjonen i `.no` er endret. Dette er registrarens NS-innstilling, ikke bare DNS-hostingpanelet:

   ```bash
   dig +norec @i.nic.no teorem.no NS +noall +authority
   ```

   Svaret skal vise Cloudflare-navneserverne. Så lenge det viser `ns1/ns2.infohost.no`, er ikke endringen registrert.
   Vent, og kontroller igjen.
3. Vent til Cloudflare-dashbordet viser sonen som aktiv. Da er Cloudflare-navneserverne i bruk.
4. Kontroller Cloudflare-sonen og e-post på nytt, nå via offentlige resolvere. Dette er porten før Worker-domenene settes:

   ```bash
   dig +short @1.1.1.1 teorem.no MX
   ```

   Sjekk også de andre postene i seksjon 1 og Resend-status.
5. Deploy produksjon først når steg 1–4 er godkjent. Worker-domenet kan ikke legges på et hostname som har eksterne
   DNS-poster. Cloudflare avviser det med feilkode 100117.

   **Målt 2026-12-29:** Wrangler i GitHub Actions overstyrte ikke de eksisterende postene, selv om kildekoden tilsa det.
   Deployen lastet opp Workeren, men fikk ikke koblet domenene. Dashbordet avviste det samme. Det som fungerte, var:

   - slett A-postene `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153` og CNAME `www` → `juliewold.github.io`,
   - legg til `teorem.no` og deretter `www.teorem.no` under Workers → teorem → Domains,
   - nedetiden var noen minutter.

   Alle andre poster ble ikke rørt. DNS-snapshotet ble tatt før endringen.

   Deploy-kommandoen som brukes i workflowen:

   ```bash
   npx --yes wrangler@4.177.0 deploy --config wrangler.jsonc --env production
   ```

6. Kjør testene i seksjon 5 før du gjør noe annet.

### Fase 5: stabilisering og avvikling

1. GitHub Pages holdes aktivt til Cloudflare er verifisert: testene i seksjon 5 er godkjent, og e-post er testet.
   Det er et krav. Pages er rollback-banen.
2. Deaktiver GitHub Pages og fjern `.github/workflows/deploy.yml` først når privatiseringen er godkjent, fordi
   GitHub Pages ikke er tilgjengelig for private repoer på GitHub Free.
3. GitHub-A-postene og www-CNAME-en er slettet i fase 4. Pages er fortsatt aktivt som reserve, men er ikke lenger koblet til
   DNS. Reserven avvikles tidligst 2027-01-05, og bare etter godkjenning.

## 5. Testplan

Kjøres etter fase 4. Hver test har et ja/nei-resultat. Ved et nei: rull tilbake etter rollbackplanen.

**DNS**
- `check-dns.sh` mot offentlige resolvere mot baseline. Alle e-postsett skal være `OK`.
- `dig +short NS teorem.no` gir Cloudflare-navneserverne.

**HTTP**
- `curl -sI https://teorem.no/` gir 200, og headere: `nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy`.
- `curl -sI 'https://www.teorem.no/fag/?a=1'` gir 301 med `location: https://teorem.no/fag/?a=1`.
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

## 6. Rollback

Utløsende forhold: e-post virker ikke, innlogging feiler, eller siden gir feil status etter 15 minutter.

Rollback skjer i Cloudflare, mens navneserverne fortsatt peker dit:

1. Fjern Worker-domenet `teorem.no` og `www.teorem.no` fra produksjons-Workeren i Cloudflare. Dette gjøres i
   dashbordet under Workers → teorem → Domains (kolonnen med `...`-meny → Remove).
2. Legg inn apex-A-postene `185.199.108.153`, `185.199.109.153`, `185.199.110.153` og `185.199.111.153` for `teorem.no`,
   og `www` som CNAME til `juliewold.github.io`. Sett dem til **DNS only**, ikke proxied.
3. Kontroller med `curl -sI https://teorem.no/` at GitHub Pages svarer, og med `check-dns.sh` at e-postsettene er `OK`.
4. Dokumenter årsaken før nytt forsøk.

Navneserverne hos infohost endres bare hvis Cloudflare-sonen i seg selv er utilgjengelig. Det er siste utvei.
Rollback endrer ikke Supabase, brukerdata eller Google OAuth.
Forutsetning: GitHub Pages er aktivt. Etter at det er avviklet, må rollback gå via Pages-gjenoppretting først.

## 7. Overgang til privat repository

Gjøres rett etter verifisert produksjonsflytting, og bare etter godkjenning:

1. Kontroller at Cloudflare-produksjonen er verifisert med testene i seksjon 5.
2. Deaktiver GitHub Pages og fjern `.github/workflows/deploy.yml`, i en egen PR. Pages finnes ikke for private repoer på GitHub Free, og
   workflowen ville feile etter at repoet er privat.
3. Kontroller at ingen ekstern tjeneste leser repoet offentlig. Deploy-workflowen bruker GitHub-hemmeligheter.
4. Kontroller at GitHub Actions og branchbeskyttelse fungerer i privat repo. Minutter fra Actions er begrenset på GitHub Free.
5. Sett synlighet til privat i GitHub-innstillingene. Dette fjerner ikke historikk som allerede er kopiert.

## 8. Manuelle steg (dette må du gjøre)

1. **Cloudflare:** legg til `teorem.no`, importer sonen fra infohost, og gi meg navneserverne Cloudflare oppgir. Jeg kjører kontrollen.
2. **infohost:** eksporter sonen, og bytt navneservere i fase 4. Dette er registrar-innlogging, så det må du gjøre selv.
3. **GitHub:** sett repository-variabelen `PRODUCTION_CLOUDFLARE_ENABLED` til `true` først når fase 4 er godkjent.
   Miljøet `production` brukes ikke. Secrets `CLOUDFLARE_API_TOKEN` og `CLOUDFLARE_ACCOUNT_ID`
   finnes allerede hvis staging-oppsettet er i bruk.
4. **Resend:** bekreft at `teorem.no` eller `mail.teorem.no` er verifisert.
5. **Google og e-post:** test innlogging og e-post med din egen produksjonskonto etter fase 4.

## 9. Åpne beslutninger

1. Skal sonen ligge i Cloudflare-kontoen din, og er gratisplanen nok?
2. Skal infohost fortsatt være registrar?
3. Hvilket tidspunkt for fase 4 har lav trafikk?
4. Skal GitHub Pages-workflowen avvikles etter 7 dager, eller beholdes som fallback?

## 10. Endelig status og sikkerhetsgjennomgang (2026-12-29)

### Gjennomført

- Cloudflare-sonen `teorem.no` er aktiv. Navneserverne hos infohost er byttet til Cloudflare.
- Produksjons-Workeren `teorem` serverer `teorem.no` og `www.teorem.no`. Den deployes automatisk fra `main` når
  `PRODUCTION_CLOUDFLARE_ENABLED` er `true`.
- `www.teorem.no` videresendes til `teorem.no` med 301. Sti og spørring beholdes (PR #473).
- Always Use HTTPS er på for sonen. Vanlig HTTP gir 301 til HTTPS.
- Mail-, DKIM-, Resend- og GitHub-verifikasjonspostene er uendret. `check-dns.sh` mot DNS-snapshotet gir `OK` for alle.
- Google-innlogging og PWA er verifisert av eier på Mac og iPhone.

### Verifisert

- HTTPS: TLS 1.2 og 1.3 er aktivert, TLS 1.1 avvises. Sertifikatet er fra Google Trust Services og utløper 2027-02-27.
  Det fornyes automatisk.
- Headere: `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`
  og `Permissions-Policy` er satt på alle svar.
- Cache: `/sw.js` har `no-cache`, og `/version.json` har `no-store`, slik PWA-en krever.
- Innhold: forside, fagsider, leksjon, `robots.txt` og `sitemap.xml` svarer. Ukjente adresser gir 404.
- Tilgang: ingen Access-utfordring på produksjon. `teorem-staging` er den eneste Access-applikasjonen.
- `teorem`-Workeren har `workers.dev` avslått. Adressen gir Cloudflare-feil 1042.

### Sikkerhetsgjennomgang

Funn i den statiske gjennomgangen av produksjonsbygget og live-oppsettet:

- Ingen source maps i bygget.
- Ingen service-role-nøkler, private nøkler eller andre hemmeligheter i bygget. Bygget inneholder Supabase-verten for
  produksjon og anon-nøkkelen. Begge er offentlige av design, og tilgangen styres av Supabase RLS.
- Ingen dotfiles eller `.env`-filer i `dist`.
- Staging-prosjektet er bare i stagingbygget, ikke i produksjon.

Ingen kritiske funn. Disse forholdene bør håndteres, i denne rekkefølgen:

1. **HSTS: satt 2026-12-29 med `max-age=86400`.** GitHub Pages sendte `max-age=31556952`. Cloudflares dashbord har
   ingen én-dags-verdi, så HSTS settes med en Response Header Transform Rule, ikke under Edge Certificates:
   - Navn: «HSTS max-age 86400 (HTTPS only)». Filter: `(http.host in {"teorem.no" "www.teorem.no"} and ssl)`.
   - Operasjon: Set static, header `Strict-Transport-Security`, verdi `max-age=86400`.
   - Verifisert: headeren finnes på HTTPS for `teorem.no` og `www.teorem.no`, og mangler på HTTP.
   - Uten `includeSubDomains` og `preload`. Ingen andre headere er endret.
   - Ikke øk varigheten automatisk. Neste steg, `max-age=15552000`, krever egen godkjenning og gjøres tidligst etter én uke
     uten problemer. Endringen gjøres i samme transform-regel.
2. **Minimum TLS 1.2: satt 2026-12-29.** Verifisert: TLS 1.1 avvises, og TLS 1.2 og 1.3 fungerer.
3. **Content-Security-Policy.** Ingen CSP er satt. Appen bruker Supabase, Google-innlogging og Pyodide-kodeoppgaver.
   Fontene er selvhostet under `/fonts/`. Start med `Content-Security-Policy-Report-Only`, samle brudd i en uke, og stram inn deretter. Krever
   kartlegging av kilder. Ikke gjort.
4. **API-token.** `CLOUDFLARE_API_TOKEN` er et brukertoken, og det ligger under My Profile → API Tokens. Kontroller at det bare
   har de nødvendige rettighetene, og vurder å rotere det når flyttingen er stabil.
5. **Redirect over HTTP.** `http://www.teorem.no` gir to hopp: først til `https://www`, så til `https://teorem.no`. Det kan
   reduseres til ett hopp ved at Workeren setter `https:` direkte. Lav prioritet.

### Reserve og avvikling

- GitHub Pages holdes aktivt som reserve i minst én uke, til 2027-01-05.
- Ingen avvikling av Pages før godkjenning. Deaktivering av Pages og fjerning av `deploy.yml` skjer i egen PR (seksjon 7).
- Repositoriet er fortsatt offentlig. Privatisering gjøres bare etter godkjenning.

### Rollback

Rollback-planen i seksjon 6 er den som er brukt til å forberede flyttingen. Den er også testet i praksis: DNS-postene
er sikret i snapshot, og Pages har vært aktivt gjennom hele flyttingen.
