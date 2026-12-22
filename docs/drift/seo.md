# SEO og publisering

GitHub Pages serverer statiske filer fra `dist`. Vite bygger egne HTML-dokumenter
for forsiden, `/fag/` og hver publiserte fagoversikt på `/fag/<fag-id>/`. Hver side har
lesbar tekst, interne lenker, canonical, metadata for deling og JSON-LD i det
opprinnelige HTTP-svaret. JavaScript starter den vanlige Teorem-appen på samme
adresse. Interne ressurs-, bruker- og adminruter beholder hash-formatet, og
tidligere hash-lenker fortsetter å fungere.

## Nye fag og avpublisering

1. Legg fagkode, fagnavn og en offentlig fagbeskrivelse i `src/subjects/registry.ts`.
2. Publiser faget gjennom **Administrer fag**.
3. Kjør **Deploy to GitHub Pages** for `main` via **Actions → Run workflow** hvis en
   vanlig deploy fra `main` ikke allerede er på vei. Sjekk nettstedskartet etterpå.

Bygget leser `subject_publications` gjennom Supabase med den offentlige API-nøkkelen
som Pages allerede bruker. Bare kjente fag med `is_published = true` får en statisk
fagoversikt, lenke i den statiske katalogen og oppføring i nettstedskartet. HTML-en
genereres fra katalogmetadata og inneholder ingen pensumressurser eller kontodata.
Eksisterende tilgangskontroll gjelder fortsatt i appen.

Avpublisering sperrer faget i appen med én gang ved neste statusoppslag. Kjør
Pages-workflowen på nytt for å fjerne den offentlige HTML-filen og oppføringen i
nettstedskartet. En byggfeil ved oppslag av publiseringsstatus stanser deployen.
Forrige vellykkede deploy vil da fortsatt være den publiserte versjonen.

## Lokal kontroll

- `npm run build` lager forsiden og katalogen uten nettverksoppslag.
- `SEO_FETCH_PUBLICATIONS=true npm run build` lager de samme sidene som Pages når
  `VITE_SUPABASE_URL` og `VITE_SUPABASE_ANON_KEY` peker mot samme prosjekt.
- Kjør `npm run preview` for å sjekke appen. Sjekk filene i `dist` direkte for å
  bekrefte at URL-ene finnes på disk. Vites SPA-fallback kan svare 200 på en
  ukjent URL som returnerer 404 på GitHub Pages.
- `npm test` tester blant annet filtrering, gamle lenkeformater og genererte
  HTML-filer og metadata.

Google avgjør hvilke sider som indekseres, og hvilket navn, ikon og utdrag som
vises. Del fagoversikten via den kanoniske lenken fra nettstedskartet for å få
fagets metadata i sosiale forhåndsvisninger.
