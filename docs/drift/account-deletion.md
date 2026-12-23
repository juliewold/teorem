# Sletting av konto

Aktiv i produksjon. Brukeren sletter kontoen under Innstillinger. Edge Function `delete-account` kontrollerer forespørselen, og
databasen sletter alle personlige rader i samme transaksjon som kontoen.

## Slik virker det

1. Brukeren skriver `SLETT` og bekrefter med passordet eller en ny Google-innlogging. Passordet sendes bare til Supabase Auth.
2. Appen sender `{ "confirmation": "DELETE" }` med det nye tokenet. Funksjonen tar aldri imot en bruker-ID, e-post eller rolle.
3. Funksjonen kontrollerer tokenet mot Auth. Innloggingen må være høyst fem minutter gammel. En fornyet økt teller ikke. Kontoer
   med verifisert MFA må ha AAL2.
4. `account_deletion_preflight` stopper slettingen hvis noe er uavklart, se under.
5. En trigger på `auth.users` sletter radene i tabellene fra `account_deletion_targets()` og kontrollerer at ingenting er igjen.
   Feiler noe, rulles alt tilbake.
6. Funksjonen kontrollerer at kontoen er borte før appen melder at slettingen er fullført.

Hver sletting gir én rad i `account_deletion_log`, uten brukeridentitet. Radene beholdes i 90 dager.

## Hva som slettes og beholdes

| Data | Ved sletting |
| --- | --- |
| Konto, identiteter, økter og profil | Slettes |
| Favoritter, fremdrift, fagvalg, øvinger, eksamensforsøk og andre rader i `account_deletion_targets()` | Slettes |
| Private notater og mapper | Slettes |
| Bilder i `private-notes` | Funksjonen sletter dem gjennom Storage. Kontoen kan ikke slettes så lenge de finnes |
| Fagnotater, flashcards, PDF-er, eksamener og annet delt innhold | Beholdes. `notes.created_by` nullstilles hvis kolonnen finnes |
| Filer i `pdfs` og `note-images` | Beholdes. Eier kontoen slike filer, stopper slettingen |
| Kalenderen | Beholdes, fordi den er delt og ikke har eier |
| Data på brukerens egne enheter | Kan ikke slettes herfra |
| Sikkerhetskopier og logger hos leverandører | Utløper etter egne frister. Se [sikkerhetskopiering](backup-and-restore.md) |

Slettingen stopper også ved ukjente fremmednøkler og ukjente eierkolonner. **En ny tabell med bruker-ID må derfor inn i
`account_deletion_targets()`.** Skal delt innhold vise hvem som laget det, må feltet inn i `account_deletion_shared_attribution()`
og ha en fremmednøkkel med `ON DELETE SET NULL`.

En administrator som eier delte filer, kan ikke slette kontoen selv. Eierskapet må først flyttes etter en egen vurdering. Ikke
slett filene eller nullstill eieren for å komme forbi sperren.

Regelen gjelder alle slettinger av kontoer, også fra Supabase-panelet.

## Innstillinger

| Navn | Hvor | Verdi |
| --- | --- | --- |
| `ACCOUNT_DELETION_ENABLED` | Edge Function | `true`. Alt annet slår av slettingen |
| `ACCOUNT_DELETION_ORIGINS` | Edge Function | `https://teorem.no` |
| `ACCOUNT_DELETION_PUBLIC_KEY`, `ACCOUNT_DELETION_SECRET_KEY` | Edge Function | Valgfrie. Erstatter nøklene Supabase legger inn |
| `ACCOUNT_DELETION_ALLOW_LOCAL` | Edge Function | Bare i lokale testmiljøer, aldri i produksjon |
| `VITE_ACCOUNT_DELETION_ENABLED` | Variabel på GitHub | `true` viser valget i Innstillinger. Krever ny deploy |

`verify_jwt` er av i `supabase/config.toml`, fordi funksjonen kontrollerer tokenet selv. Funksjonen publiseres slik:

```sh
supabase functions deploy delete-account --project-ref <prosjektreferanse>
```

**Ved en hendelse:** slå av `ACCOUNT_DELETION_ENABLED` først. Å skjule knappen stopper ikke funksjonen. Et kall uten token skal gi
503 når slettingen er av, og 401 når den er på. Ikke prøv sletting i produksjon med en ekte konto.

Kontoer som er slettet, kommer tilbake hvis en eldre sikkerhetskopi gjenopprettes. De må slettes på nytt.

## Tester

- `python3 supabase/tests/run.py` prøver slettingen i databasen. Kjøres i CI.
- `node --experimental-vm-modules tests/account-deletion.mjs` og `tests/account-deletion-flag.mjs` prøver funksjonen og bryteren uten nettverk.
- `/tests/account-deletion.html` prøver dialogen med simulerte svar. Start med `VITE_ACCOUNT_DELETION_ENABLED=true npm run dev`.
- `python3 supabase/tests/account-deletion/run.py --supabase <sti til supabase>` prøver hele kjeden i et nytt, lokalt miljø med
  syntetiske kontoer. Kjør den når funksjonen eller slettingen endres. `--keep-running` beholder miljøet for prøving i nettleseren.
