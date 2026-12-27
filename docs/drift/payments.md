# Betaling og tilgang til innhold

Status: **kun testmiljø og lokal pilot.** Ingen ekte betalinger, ingen produksjonsmigrasjon, ingen produksjonsdeploy og ingen Stripe-nøkler konfigurert.
Branchen er `feat/payments-foundation`. Den er ikke merget til `main`.

## Hva som finnes

| Del | Hvor |
| --- | --- |
| Tilbud, tilgang, beskyttede moduler og funksjoner | `supabase/migrations/20261227100000_content_access_and_purchases.sql` |
| Start av betaling | `supabase/functions/create-checkout-session/` |
| Stripe-webhook | `supabase/functions/stripe-webhook/` |
| Tjeneste i appen | `src/services/content/contentAccess.ts`, `protectedModules.ts`, `protectedManifest.ts` |
| Låst forelesning | `src/components/lecture/LectureLocked/`, `useLockedLectures.ts` |
| Min side: kjøpte fag vises som fagkort | `src/pages/subjects/MySubjectsPage/MySubjectsPage.tsx` |
| Kjøpshistorikk under Konto | `src/pages/SettingsPage/PurchaseHistory.tsx` |
| Admin: tilbud og manuell tilgang | `src/pages/admin/AdminPage/ContentOffersPanel.tsx` |
| Byggesteg for beskyttet innhold | `scripts/content-protection/` |
| Lokal pilot | `scripts/local-pilot/`, `supabase/pilot/seed.sql` |
| Offline-tester | `tests/payments-edge.test.mjs`, `tests/content-protection.test.mjs`, kjøres med `npm test` |
| Databasetester | `supabase/tests/behaviour/content-access.sql`, kjøres med `python3 supabase/tests/run.py` |
| Testdata | `supabase/seed.sql`. Tekstene er oppdiktet og gjelder bare lokalt. |

## Tilgangsmodell

Modellen er felles for alle fag. Den har ingen fagspesifikk kode. Et tilbud kan dekke hele fag, én funksjon, én forelesning eller
en pakke. Det er bare data som avgjør hva som er dekket.

- **`content_offers`**: et tilbud med ID, tittel, pris i øre og publiseringsstatus. Pris 0 betyr gratis, men bare for innloggede
  brukere. Et gratis tilbud må være publisert for å gi tilgang.
- **`content_offer_items`**: hva tilbudet dekker. `feature_id` NULL betyr hele faget. `item_id` (for eksempel `f3`) betyr én forelesning
  i funksjonen. Samme rad kan ikke finnes to ganger.
- **`content_access_grants`**: den eneste kilden til tilgang. Kilden er `purchase`, `manual` eller `package`. Refusjon eller fjerning
  av én rad påvirker ikke andre rader.
- **`purchases`** og **`payment_events`**: kjøp og behandlede Stripe-hendelser.
- **`protected_modules`**: innholdet i beskyttede forelesninger. Bare tjenerrollen kan lese tabellen.

Funksjoner i `study_access`:

- `item_is_gated(fag, funksjon, forelesning)` er sann når et tilbud dekker innholdet. Også et skjult tilbud låser innholdet, slik at
  innhold ikke blir åpent fordi et tilbud er midlertidig skjult.
- `has_item_offer(...)` gir tilgang når brukeren er administrator, eller er innlogget og har et aktivt tilbud som dekker innholdet,
  eller det er et publisert gratistilbud.
- `can_read_feature` og `can_read_item` krever fortsatt at faget og funksjonen er publisert. **Et kjøp gir ikke tilgang til
  upublisert innhold.** Publiseringsreglene for fag og funksjoner er uendret.
- `get_protected_module(fag, funksjon, forelesning)` returnerer modulkoden bare når `can_read_item` er sann. Ellers kaster den
  `CONTENT_ACCESS_DENIED`.

Det er ikke koblet noe til `semester_subjects`. Tilgang til kjøpt innhold påvirkes ikke av fagvalget på Min side.

Kjøpte fag vises på Min side selv når de ikke er valgt. Funksjonen `purchased_subject_ids()` leser tilgangen direkte, slik at et
tilbud som senere skjules, fortsatt viser faget for kjøperen.

## Beskyttet innhold (alternativ A)

Forelesninger som er betalt, leveres fra databasen og ikke som offentlige filer.

1. Hver beskyttede forelesning er en egen Vite-inngang. Oppføringene ligger i `src/services/content/protectedManifest.ts`.
2. `scripts/content-protection/vitePlugin.ts` bygger hver inngang til `protected-build/`, og fjerner den fra `dist/`.
   Bygget stopper hvis en offentlig fil importerer eller refererer en beskyttet modul, eller hvis en offentlig fil bare brukes av
   beskyttede moduler.
3. `publish.mjs` lagrer modulene i `protected_modules`. Scriptet nekter alt annet enn `localhost`.
4. `check-leaks.mjs` leter etter lange setninger fra de beskyttede modulene i alle offentlige tekstfiler, og etter `.map`-filer.
   Setninger på 60 tegn eller mer stopper bygget. Kortere fellesfraser rapporteres som advarsler.
   Setninger som er godkjent som delt tekst, står i `scripts/content-protection/shared-text.json`, med begrunnelse.
5. Delt kode som bare beskyttede moduler bruker (for eksempel `figurer` i TDT4109), pakkes sammen med modulen som «deler».
   Byggingen lagrer hver del som egen rad i `protected_modules` (kolonnen `part`), og den offentlige `dist/` får ikke disse filene.
   Generell kode kan fortsatt være offentlig når den også brukes av offentlige sider. Kode fra `src/subjects/` må ikke bare
   brukes av beskyttede moduler uten å være beskyttet.
6. I appen laster `loadProtectedLecture` modulen med RPC-kallene `get_protected_module` og `get_protected_parts`. Hver del får en
   blob-URL før modulen importeres. Relative imports som peker til en del, bruker blob-URL-en. Andre relative imports gjøres
   absolutte mot `assets/`.

**Grense:** Teksten må sendes til nettleseren for å kunne vises. Den som har tilgang, kan lese den i nettleseren. Oppsettet hindrer at
innhold ligger åpent i offentlige filer, og at uautoriserte brukere får det. Det hindrer ikke kopiering for betalende brukere.

**Gratis forelesning:** også en gratis smakebit er innhold, og krever innlogging. Lektion 1 er derfor beskyttet, og funksjonen
`has_item_offer` gir gratis tilgang bare til innloggede, ikke-anonyme brukere.

**Åpen beslutning:** pensumtekst som er felles for flere forelesninger (for eksempel setninger i `pensumoppsummering` og del 1 i
TDT4109) er i dag offentlig. Den er godkjent i `shared-text.json`, og den må avgjøres før lansering.

## Lokal pilot

Piloten bruker en egen Supabase-stack med syntetiske testdata. Den er isolert fra produksjon og fra den eksisterende lokale utviklingsstacken.

```bash
./scripts/local-pilot/start.sh --reset   # starter stacken, lager testkontoer
npm run pilot:build                      # bygger, publiserer beskyttede moduler lokalt og kontrollerer lekkasjer
npm run pilot:preview                    # http://localhost:4173
```

- Kontoene og passordene skrives til `~/.teorem-pilot/accounts.txt` utenfor repoet. `pilot-elev` har ingen kjøp.
  `pilot-betalt` har kjøpt ITGK-tilbudet. `pilot-admin` er administrator.
- Det finnes ett samlet tilbud for ITGK, `tdt4109-itgk` («ITGK: hele kurset», 199 kr, foreløpig), som dekker forelesning 2–12.
  Et gratis tilbud, `tdt4109-smakebit`, dekker forelesning 1. Begge er data i `supabase/pilot/seed.sql`, og de kan endres uten kodeendring.
- Tilgangen til fagsiden og forelesningene beregnes i databasen, med funksjonene `subject_access_state` og `subject_offers`.
  Klienten bruker dem til låser, «Gratis»-merker og kjøpskort. Klienten avgjør ikke tilgang selv.
- **Ressurser:** låser på læringsressurser (for eksempel pensumoppsummering) vises bare når et tilbud dekker hele fagets
  ressurser (`item_id` er tom). Piloten har ingen slike tilbud, så ingen ressurs er låst lokalt.
- Stripe-testmodus kjøres lokalt med `scripts/local-pilot/payments.sh`. Hemmelighetene ligger i `~/.teorem-pilot/payments.env` (chmod 600),
  utenfor repoet. Uten nøkler svarer funksjonene «Betaling er ikke tilgjengelig akkurat nå». Tilgang kan fortsatt gis med administratorens verktøy.
- Et låst besøk på en forelesning lagrer ikke «Fortsett der du slapp». Bare forelesninger med synlig innhold lagres.
- Kjøpskortet viser hvilke forelesninger tilbudet inkluderer, for eksempel «Inkluderer forelesning 2–12».
- Lokal innlogging bruker `.env.local`, som peker mot den lokale stacken og overstyrer den vertsbaserte `.env`.
- Etter `--reset` får kontoene nye ID-er. En nettleserøkt med den gamle ID-en logges ut automatisk ved neste innlasting. Før dette ga
  den feilen «Kunne ikke lagre fagvalget», fordi `semester_subjects` peker til `auth.users`.

## Kjøpsflyten

1. Brukeren trykker «Lås opp kurset». Appen sender bare `offerId` og en `returnPath` som må være en sti i appen.
2. `create-checkout-session` henter pris og valuta fra databasen, sjekker at tilbudet er publisert, at det ikke er gratis, og at brukeren
   ikke har tilgang fra før. Den skriver en `pending`-rad i `purchases`.
3. Stripe Checkout opprettes med `Idempotency-Key: purchase-<id>`. Forespørselen inneholder ikke bruker-ID eller e-post.
4. Stripe sender hendelser til `stripe-webhook`. Webhooken verifiserer signaturen på rå body (v1, toleranse 5 minutter) før noe leses.
5. Hendelsen sendes til `process_stripe_event`, som kjører alt i én transaksjon.

## Hendelsesbehandling

- Hendelse-ID-en skrives i `payment_events` i samme transaksjon som endringen. En feil ruller begge tilbake, og Stripe prøver på nytt.
  Webhooken svarer `500` ved alle feil og `2xx` bare når hendelsen er behandlet.
- En gjentatt hendelse gir `duplicate` og ingen ny effekt.
- **Dobbeltkjøp:** et kjøp for et tilbud brukeren allerede har tilgang til (fra et annet kjøp eller en manuell tildeling) får status `review` med
  årsaken `ALREADY_OWNED`. Det gir ingen ny tilgang, og betalingen må refunderes manuelt. Automatisk refusjon er ikke bygget.
- **Åpen betaling:** `create-checkout-session` svarer `CHECKOUT_IN_PROGRESS` (409) når brukeren har et kjøp for samme tilbud som er `pending`
  og ikke eldre enn én time. Det hindrer to betalinger ved et uhell.
- Stripe-ID-ene lagres på alle utfall, også `review`, slik at en senere refusjon alltid finner kjøpet.
- `checkout.session.completed` og `checkout.session.async_payment_succeeded` gir tilgang bare når `payment_status = paid`.
- Beløp og valuta sjekkes mot kjøpet. Avvik settes til `review` og gir ingen tilgang.
- **Refusjon før fullføring:** kjøpet er ikke koblet til betalingen ennå, så hendelsen avvises og registreres ikke. Stripe prøver igjen.
- **Fullføring etter refusjon** gir ikke tilgang tilbake (`ignored_refunded`).
- **Delvis refusjon** fjerner ikke tilgang. Kjøpet får merknaden `PARTIAL_REFUND` og må vurderes manuelt.
- **Live-hendelser** (`livemode = true`) avvises både i webhooken og i databasen.
- Stripe sier at hendelser kan komme flere ganger og i tilfeldig rekkefølge. Behandlingen er laget for begge deler.

## Åpne beslutninger

Disse er ikke avgjort, og de skal ikke avgjøres i denne branchen.

1. **Bokføring og kjøpshistorikk.** Det er ikke avklart om kjøpsposter må beholdes i en bestemt periode, og i så fall i hvilken form.
   Avklar med regnskapsfører før lansering.
2. **Kontosletting.** `purchases` og `content_access_grants` er i dag registrert i `account_deletion_targets()` og slettes med kontoen.
   Dette er **midlertidig**, ikke en beslutning. Det avhenger av punkt 1. Hvis kjøpshistorikk skal beholdes, må `purchases` få
   `ON DELETE SET NULL` og registreres i `account_deletion_shared_attribution()`, og det skal gjøres i en egen migrasjon etter
   gjennomgang. Grants skal uansett fjernes med kontoen. Stripe beholder betalingsposten uavhengig av dette.
3. **Sikkerhetsgjennomgang.** Det er ingen gjennomgang i repoet eller i en annen branch som jeg kan finne. Tilgangsmodellen,
   beskyttede moduler og Edge Functions skal gjennomgås sammen med den, før Stripe-testmodus tas i bruk.
4. **Migrering av eksisterende innhold.** Bare TDT4109 forelesning 2–12 er flyttet til beskyttet levering, og bare lokalt.
   Ingen av dem er flyttet i produksjon. TDT4109 er offentlig i JS-filene på teorem.no i dag, og det må rettes før salg.
   Andre fag må flyttes fag for fag, med egne beslutninger om hva som er gratis og hva som er betalt.
5. **Pensumtekst som deles.** Se «Beskyttet innhold» over.
6. **Priser, MVA og faktura.** Ikke avklart. Stripe Tax og fakturering er ikke bygget.
7. **Hvilke tilbud som selges først.** Ikke valgt. Prisene i piloten er foreløpige.

## Hemmeligheter

Ingen nøkler ligger i repoet. Edge Functions leser dem fra Supabase-hemmeligheter:

| Navn | Bruk |
| --- | --- |
| `STRIPE_SECRET_KEY` | Må starte med `sk_test_`. Funksjonen nekter andre nøkler. |
| `STRIPE_WEBHOOK_SECRET` | Må starte med `whsec_`. |
| `PAYMENTS_ENABLED` | Må være `true` for at funksjonene skal svare. Standard er av. |
| `PAYMENTS_ALLOW_LOCAL` | Bare `true` i lokal utvikling. |
| `CHECKOUT_SITE_URL` | Adressen brukeren sendes tilbake til. Standard er `https://teorem.no`. |

Pilotens tjenestenøkkel ligger i `~/.teorem-pilot/service.env` (chmod 600), utenfor repoet.

Testmodus-begrensningene (`sk_test_`, `livemode = false`) er bevisst hardkodet i denne fasen. De skal fjernes først i lanseringsarbeidet.

## Kjøre testene

```bash
npm test
python3 supabase/tests/run.py
npm run pilot:build
```

`run.py` bygger en egen lokal database fra bunnen og kjører alle databasetestene. `pilot:build` bygger appen, publiserer de beskyttede
modulene til den lokale piloten og kjører lekkasjekontrollen.

## Gjenstår

- Ende-til-ende i Stripe-sandbox er gjort lokalt, med `scripts/local-pilot/payments.sh` og `stripe listen`: avbrutt betaling, gjentatt hendelse,
  dobbeltkjøp, vellykket betaling, opplåsing av innhold og refusjon med tilgang fjernet. `ALREADY_OWNED` er ikke testet ende-til-ende,
  fordi dobbeltkjøpsguarden stopper to åpne betalinger; den dekkes av databasetesten.
- Refusjon er manuell. Automatisk refusjon er ikke bygget.
- Bekreft at `price_data` er tillatt i `mode=payment` i et live testmodus-kall.
- Test samtidige leveringer av samme hendelse mot en ekte database.
- Avgjør punktene under «Åpne beslutninger».
- Den lokale piloten er testet i den innebygde nettleseren med smal skjerm (468 px). Testet: elev uten kjøp, betalende elev, administrator, lys og mørk modus. Firefox, Safari og vanlig desktop-bredde er ikke testet.
- Admin-panelet, kjøpskortet og kjøpshistorikken er ikke gjennomgått av designansvarlig.
- Pakker, abonnement og MVA er ikke bygget.
- Ressurslåser er ikke testet med et ekte tilbud for hele faget. Logikken er på plass (`lockedFeatureIds`), men det finnes ingen data for det.
- Beskyttede deler lastes som blob-URL-er og frigjøres etter at modulen er importert. Dynamiske importer som kjøres senere i en
  beskyttet forelesning, er ikke testet.
