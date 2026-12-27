# Betaling og kurstilgang

Status: **kun testmiljø.** Ingen ekte betalinger, ingen produksjonsmigrasjon, ingen produksjonsdeploy og ingen Stripe-nøkler konfigurert.
Branchen er `feat/payments-foundation`. Den er ikke merget til `main`.

## Hva som finnes

| Del | Hvor |
| --- | --- |
| Tilgangsmodell, kjøp og hendelsesbehandling | `supabase/migrations/20261227100000_course_access_and_purchases.sql` |
| Start av betaling | `supabase/functions/create-checkout-session/` |
| Stripe-webhook | `supabase/functions/stripe-webhook/` |
| Tjeneste i appen | `src/services/courses/courseService.ts` |
| Sider | `src/pages/courses/` (`/kurs`, `/kurs/:id`, leksjon, `/mine-kjop`, `/admin/kurs`) |
| Offline-tester av Edge Functions | `tests/payments-edge.test.mjs`, kjøres med `npm test` |
| Databasetester | `supabase/tests/behaviour/course-purchases.sql`, kjøres med `python3 supabase/tests/run.py` |
| Testdata | `testkurs-betaling` og `testkurs-gratis` i `supabase/seed.sql`. Tekstene er oppdiktet og gjelder bare lokalt. |

## Generell arkitektur

Betalingsløsningen er ikke knyttet til ett fag. Den er bygget rundt tre begreper som alle fag kan bruke:

- **`courses`**: det som kan kjøpes og tilgangsstyres. Ett kurs har en pris i øre, en valuta og et sett leksjoner. Kurs er ikke
  knyttet til et fag i databasen, og et fag kan få ett eller flere kurs senere.
- **`course_access_grants`**: den eneste kilden til tilgang. Hver rad har en kilde (`purchase`, `manual` eller `package`) og en
  `source_id`. Samme bruker kan ha flere rader for samme kurs, og refusjon av én rad påvirker ikke de andre.
- **`has_course_access(kurs)` og `get_course_lesson(kurs, leksjon)`**: tilgangsbeslutningen og innholdet som bare kan leses
  gjennom serveren.

### Utvidelse

- **Kurspakker.** En pakke skal gi rader i `course_access_grants` med `source_type = 'package'` og `source_id` lik pakke-ID-en, én rad
  per kurs i pakken. Tilgangsbeslutningen endres ikke. Det må legges til tabeller for pakker og pakkekurs, og en egen Checkout-flyt
  for pakker. Den er ikke bygget.
- **Abonnement.** Krever en annen kjøpstype og en egen hendelsesbehandling. Den er ikke bygget.
- **Fag.** Et fagkurs får tilgang via samme modell. Innhold som i dag ligger i kode (forelesninger, simuleringer, kodeoppgaver) må
  flyttes bak `get_course_lesson` eller en privat lagringsbøtte før det kan selges. Se nedenfor.

## Tilgangsregler

- Tilgang finnes bare som aktiv rad i `course_access_grants`, med unntak av gratiskurs, som krever innlogging, og administrator.
- Tilgang er **uavhengig av** `semester_subjects`. Kursrutene bruker `ProtectedRoute skipSemesterSetup`, slik at fagvalget på My-siden
  ikke påvirker kjøpte kurs.
- `course_lessons.body` kan ikke leses direkte av klienter. Bare `id`, `title` og `sort_order` har leserettighet, og teksten hentes
  med `get_course_lesson`, som kaster `COURSE_ACCESS_DENIED` uten tilgang.

Dette er testet mot det ekte API-et: anonym bruker får `permission denied` på tabellen og funksjonen, og innlogget elev uten kjøp får
`COURSE_ACCESS_DENIED`.

## Kjøpsflyten

1. Brukeren trykker «Kjøp kurset». Appen sender bare `courseId`.
2. `create-checkout-session` henter pris og valuta fra databasen, sjekker at kurset er publisert og at brukeren ikke har tilgang fra
   før, og skriver en `pending`-rad i `purchases`.
3. Stripe Checkout opprettes med `Idempotency-Key: purchase-<id>`. Forespørselen inneholder ikke bruker-ID eller e-post.
4. Stripe sender hendelser til `stripe-webhook`. Webhooken verifiserer signaturen på rå body (v1, toleranse 5 minutter) før noe leses.
5. Hendelsen sendes til `process_stripe_event`, som kjører alt i én transaksjon.

## Hendelsesbehandling

- Hendelse-ID-en skrives i `payment_events` i samme transaksjon som endringen. En feil ruller begge tilbake, og Stripe prøver på nytt.
  Webhooken svarer `500` ved alle feil og `2xx` bare når hendelsen er behandlet.
- En gjentatt hendelse gir `duplicate` og ingen ny effekt.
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
2. **Kontosletting.** `purchases` og `course_access_grants` er i dag registrert i `account_deletion_targets()` og slettes med kontoen.
   Dette er **midlertidig**, ikke en beslutning. Det avhenger av punkt 1. Hvis kjøpshistorikk skal beholdes, må `purchases` få
   `ON DELETE SET NULL` og registreres i `account_deletion_shared_attribution()`, og det skal gjøres i en egen migrasjon etter
   gjennomgang. Grants skal uansett fjernes med kontoen. Stripe beholder betalingsposten uavhengig av dette.
3. **Sikkerhetsgjennomgang.** Det er ingen gjennomgang i repoet eller i en annen branch som jeg kan finne. Modellen og Edge Functions
   skal gjennomgås sammen med den, før Stripe-testmodus tas i bruk.
4. **Migrering av eksisterende kursinnhold.** Ingen eksisterende fag er flyttet. Det må gjøres fag for fag, med egne beslutninger
   om hva som er gratis og hva som er betalt. Ved migrering skal innholdet ligge i `course_lessons` eller en privat bøtte, og
   ikke i kode. TDT4109 er den høyest prioriterte, fordi den er kjent for å være offentlig i JS-filene (se
   `tdt4109-access-weakness`).
5. **Priser, MVA og faktura.** Ikke avklart. Stripe Tax og fakturering er ikke bygget.
6. **Hvilke kurs som selges først.** Ikke valgt.

## Hemmeligheter

Ingen nøkler ligger i repoet. Edge Functions leser dem fra Supabase-hemmeligheter:

| Navn | Bruk |
| --- | --- |
| `STRIPE_SECRET_KEY` | Må starte med `sk_test_`. Funksjonen nekter andre nøkler. |
| `STRIPE_WEBHOOK_SECRET` | Må starte med `whsec_`. |
| `PAYMENTS_ENABLED` | Må være `true` for at funksjonene skal svare. Standard er av. |
| `PAYMENTS_ALLOW_LOCAL` | Bare `true` i lokal utvikling. |
| `CHECKOUT_SITE_URL` | Adressen brukeren sendes tilbake til. Standard er `https://teorem.no`. |

Testmodus-begrensningene (`sk_test_`, `livemode = false`) er bevisst hardkodet i denne fasen. De skal fjernes først i lanseringsarbeidet,
og ikke før.

## Kjøre testene

```bash
npm test
python3 supabase/tests/run.py
```

`run.py` bygger en egen lokal database fra bunnen og kjører alle databasetestene. Med `--keep` lar den stacken stå oppe.

## Gjenstår

- Stripe-testmodus og ende-til-ende-test. Krever Stripe-testnøkler og Stripe CLI. Tas i en egen arbeidsfase etter koordinering med
  sikkerhetsgjennomgangen.
- Bekreft at `price_data` er tillatt i `mode=payment` i et live testmodus-kall. Dokumentasjonen nevner det ikke eksplisitt.
- Test samtidige leveringer av samme hendelse mot en ekte database.
- Avgjør punktene under «Åpne beslutninger».
- Kjøpssider, administrasjon og kurspakker er ikke testet i Firefox og Safari. Admin-siden er ikke sjekket visuelt.
- Pakker, abonnement og MVA er ikke bygget.
