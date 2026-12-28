# Installerbar app (PWA)

Teorem kan installeres på iPhone, Android og datamaskin og åpnes da i et eget vindu. Det er den samme nettsiden,
med samme innlogging, tilgangsstyring og database. Det finnes ingen egen app å publisere.

## Installering

| Enhet | Slik installeres den |
| --- | --- |
| iPhone og iPad | Safari → Del → Legg til på Hjem-skjerm |
| Android | Chrome → menyen → Installer app |
| Windows, Mac, Linux | Chrome eller Edge → installeringsikonet i adressefeltet |
| Mac med Safari | Arkiv → Legg til i Dock |

På iPhone har den installerte appen sitt eget lager. Brukeren må derfor logge inn én gang i appen, selv om de er
logget inn i Safari. Lenker i e-post (bekreftelse og nytt passord) åpnes i nettleseren, ikke i appen.

## Filer

| Fil | Formål |
| --- | --- |
| `public/manifest.webmanifest` | Navn, startside, visning og ikoner |
| `public/icons/` | Ikoner, laget fra `public/favicon.svg` med `node scripts/pwa/render-icons.mjs` (krever `rsvg-convert`) |
| `public/sw.js` | Service worker |
| `public/offline.html` | Meldingen som vises uten nett |
| `scripts/pwa/appBuildPlugin.ts` | Skriver `version.json` og bygnummeret i service workeren |
| `src/components/pwa/InstalledApp.tsx` | Oppdatering og tittellinjefarge i den installerte appen |

## Hva service workeren lagrer

Bare `offline.html` og ett ikon. Sider hentes alltid fra nettet. Fagstoff, programkode, innloggingsdata, filer i
Storage og API-svar lagres aldri, og service workeren rører ikke forespørslene. Appen virker ikke uten nett.

Ikke legg til caching av `/assets/`: JavaScript-filene inneholder fagstoff.

## Oppdatering

Hver bygg får et nummer i `dist/version.json`, laget av commit, `VITE_`-innstillingene og de publiserte fagene. Samme
deploy får dermed samme nummer på GitHub Pages og Cloudflare. Den installerte appen leser filen når den åpnes, når den
kommer fram igjen, og hvert 15. minutt. Er nummeret et annet, lastes appen på nytt ved første trygge anledning:

- brukeren går mellom to av disse sidene: forsiden, Min side, fagoversikten, en fagside, personvern og vilkår, eller
- appen kommer fram igjen etter minst 5 minutter i bakgrunnen og står på en av dem.

Den venter ett sekund og kontrollerer på nytt før den laster. Den lastes aldri på nytt mens den viser en annen side
(blant annet eksamenssimulering, notater, øving, forelesninger, innstillinger og skjemaer), mens noe er ulagret eller
under lagring, mens en dialog er åpen, eller uten nett. En ny side er beskyttet til den legges inn i `SAFE_PAGES` i
`src/services/pwa/appUpdate.ts`.

I en vanlig nettleserfane skjer det ingenting av dette.

## Hosting

GitHub Pages og Cloudflare Workers serverer de samme filene. `public/_headers` setter `no-cache` for `sw.js` og
`no-store` for `version.json` på Cloudflare. GitHub Pages bruker ikke `_headers`, og kan mellomlagre filene i inntil
10 minutter, så en ny versjon kan bli oppdaget litt senere der. Ved bytte av hosting beholder installerte apper
adressen `https://teorem.no` og trenger ikke installeres på nytt.

## Fjerne service workeren

Hvis service workeren må bort, erstattes innholdet i `public/sw.js` av en som avregistrerer seg selv, og
registreringen i `src/main.tsx` fjernes. Ikke bare slett filen.

```js
const BUILD = "__APP_BUILD__";
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", event => event.waitUntil(self.registration.unregister()));
```
