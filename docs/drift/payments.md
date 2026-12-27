# Betaling og kurstilgang

Status: **kun testmiljø.** Ingen ekte betalinger, ingen produksjonsmigrasjon og ingen produksjonsdeploy. Løsningen skal kvalitetssikres
før kommersiell lansering (se nederst).

## Hva som finnes

| Del | Hvor |
| --- | --- |
| Tilgangsmodell, kjøp og hendelsesbehandling | `supabase/migrations/20261227100000_course_access_and_purchases.sql` |
| Start av betaling | `supabase/functions/create-checkout-session/` |
| Stripe-webhook | `supabase/functions/stripe-webhook/` |
| Tjeneste i appen | `src/services/courses/courseService.ts` |
| Sider | `src/pages/courses/` (`/kurs`, `/kurs/:id`, leksjon, `/mine-kjop`, `/admin/kurs`) |
| Tester av Edge Functions (offline) | `tests/payments-edge.test.mjs`, kjøres med `npm test` |
| Tester av databasen | `supabase/tests/behaviour/course-purchases.sql`, kjøres med `python3 supabase/tests/run.py` |
| Testdata | Kursene `testkurs-betaling` og `testkurs-gratis` i `supabase/seed.sql`. Tekstene er oppdiktet. |

## Én tilgangsmodell

Tilgang finnes bare som aktiv rad i `course_access_grants`. Hver rad har en kilde: `purchase` (kjøp), `manual` (tildelt av
administrator) eller `package` (fremtidige kurspakker). Samme bruker kan ha flere rader for samme kurs.

- En refusjon setter bare raden for det kjøpet til `revoked`. Manuelle tildelinger og andre kjøp består.
- Tilgang er **uavhengig av** `semester_subjects`. Kursrutene bruker `ProtectedRoute skipSemesterSetup`, slik at fagvalget på My-siden
  ikke påvirker kjøpte kurs.
- `study_access.has_course_access(kurs)` avgjør tilgang. Administrator får alltid tilgang. Gratiskurs krever innlogging.

## Slik beskyttes innholdet på serveren

- `course_lessons.body` har ingen leserettighet for klienter. Bare kolonnene `id`, `title` og `sort_order` kan leses.
- Leksjonstekst hentes bare med `get_course_lesson`, som kaster `COURSE_ACCESS_DENIED` uten tilgang.
- Funksjonen er ikke tilgjengelig for `anon`.

Dette er testet mot det ekte API-et: en anonym bruker får `permission denied` på både tabellen og funksjonen, og en innlogget elev uten
kjøp får `COURSE_ACCESS_DENIED`.

## Kjøpsflyten

1. Brukeren trykker «Kjøp kurset». Appen sender bare `courseId`.
2. `create-checkout-session` henter pris og valuta fra databasen, sjekker at kurset er publisert og at brukeren ikke har tilgang fra før,
   og skriver en `pending`-rad i `purchases`.
3. Stripe Checkout opprettes med `Idempotency-Key: purchase-<id>`. Forespørselen inneholder ikke bruker-ID eller e-post.
4. Brukeren betaler hos Stripe. Stripe sender hendelser til `stripe-webhook`.
5. Webhooken verifiserer signaturen på rå body (v1, toleranse 5 minutter) før noe leses eller skrives.
6. Hendelsen sendes til `process_stripe_event`, som kjører alt i **én transaksjon**.

## Hendelsesbehandling

- Hendelse-ID-en skrives i `payment_events` i samme transaksjon som endringen. En feil ruller begge tilbake, og Stripe prøver på nytt.
  Webhooken svarer `500` ved alle feil, og `2xx` bare når hendelsen er behandlet.
- En gjentatt hendelse gir `duplicate` og ingen ny effekt.
- `checkout.session.completed` og `checkout.session.async_payment_succeeded` gir tilgang bare når `payment_status = paid`.
- Beløp og valuta sjekkes mot kjøpet. Avvik settes til `review` og gir ingen tilgang.
- **Refusjon før fullføring**: kjøpet er ikke koblet til betalingen ennå, så hendelsen avvises og ikke registreres. Stripe prøver igjen,
  og når fullføringen er behandlet, virker refusjonen.
- **Fullføring etter refusjon** gir ikke tilgang tilbake (`ignored_refunded`).
- **Delvis refusjon** fjerner ikke tilgang. Kjøpet får merknaden `PARTIAL_REFUND`, og det må vurderes manuelt.
- Live-hendelser (`livemode = true`) avvises både i webhooken og i databasen.

## Konto og personvern

- `purchases` og `course_access_grants` er registrert i `account_deletion_targets()`, og slettes sammen med kontoen.
  Stripe beholder betalingsposten selv.
- **Beslutning som gjenstår:** bokføringskrav kan tilsi at kjøpsposter skal beholdes. I så fall må `purchases` anonymiseres i stedet,
  og det krever en endring i `account_deletion_shared_attribution()`. Dette skal avgjøres før lansering.

## Hemmeligheter

Ingen nøkler ligger i repoet. Edge Functions leser disse fra Supabase-hemmeligheter:

| Navn | Bruk |
| --- | --- |
| `STRIPE_SECRET_KEY` | Må starte med `sk_test_`. Funksjonen nekter andre nøkler. |
| `STRIPE_WEBHOOK_SECRET` | Må starte med `whsec_`. |
| `PAYMENTS_ENABLED` | Må være `true` for at funksjonene skal svare. Standard er av. |
| `PAYMENTS_ALLOW_LOCAL` | Bare `true` i lokal utvikling. |
| `CHECKOUT_SITE_URL` | Adressen brukeren sendes tilbake til. Standard er `https://teorem.no`. |

## Kjøre testene

```bash
npm test
python3 supabase/tests/run.py
```

`run.py` bygger en egen lokal database fra bunnen og kjører alle databasetestene. Den kan også la stacken stå oppe med `--keep`.

## Gjenstår før lansering

- Ende-til-ende-test mot Stripe i testmodus: opprettelse av økt, betaling med testkort, levering av hendelse og tilgang. Krever
  Stripe-testnøkler og Stripe CLI.
- Bekreft at `price_data` er tillatt i `mode=payment` ved et live testmodus-kall. Dokumentasjonen nevner det ikke eksplisitt.
- Kontroller `process_stripe_event` mot en reell Stripe-hendelse, også ved samtidige leveringer.
- Avgjør kjøpsdata ved kontosletting (se over).
- Kjøpssider, tilgangsadministrasjon og kurspakker er ikke testet i Firefox og Safari.
- Sikkerhetsgjennomgang av modellen og Edge Functions.
- Det som ikke er flyttet: TDT4109 og de andre fagene ligger fortsatt i offentlige JS-filer. Se `tdt4109-access-weakness`.
- Ingen MVA, faktura eller abonnement.
