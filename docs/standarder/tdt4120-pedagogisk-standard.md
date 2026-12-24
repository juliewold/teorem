# Pedagogisk standard for TDT4120

Forelesningsmodulen dekker læringsmålene i Algoritmer og datastrukturer. Hvert tema
skal kunne brukes til å lære metoden, forstå forutsetningene og etterprøve et
eksempel.
Felles krav til struktur og kilder står i [standarden for pensumgjennomganger](pensumgjennomgang-standard.md).
Navn, form og utseende på undervisningskomponentene står i [undervisningskomponenter](undervisningskomponenter.md), som gjelder foran
denne siden. Grønne forklaringsbokser og «Snubletråd» finnes fortsatt i eldre temaer. De rettes når temaet flyttes.

## Kilder og dekning

1. Bruk [NTNUs pensumhefte](https://algdat.idi.ntnu.no/pensumhefte.pdf) som fasit
   for læringsmål, inkludert de felles kravene til algoritmer og datastrukturer.
2. Bruk [forelesningslysarkene](https://algdat.idi.ntnu.no/forelesn.html) for
   temainndeling, faglig rekkefølge, notasjon og algoritmevarianter.
3. Kontroller øvings- og eksamensoppgaver mot NTNU-oppgaven og løsningsforslaget.
   Angi eksamen, oppgavenummer, opphav og faglig begrunnelse i oppgaven.
4. Bruk Cormen, Leiserson, Rivest og Stein, *Introduction to Algorithms* (CLRS),
   4. utgave, når kursmaterialet trenger et supplement. Oppgi kapittel eller
   figur og marker eventuelle avvik fra varianten i forelesningen.

Avstem hvert læringsmål mot en temaside. Merk støttestoff, fordypning og materiale
som ikke er kontrollert. Fordypning eller folding betyr ikke at stoffet er utenfor pensum. Kontroller formler, indekser og figurer visuelt mot
originalkilden. Tekstuttrekk fra PDF kan miste eksponenter og symboler.

## Struktur og forklaring

- Bruk en oversikt som kobler læringsmål og temaer. Behold faglig rekkefølge når
  den er nødvendig for å forstå algoritmene.
- Presenter problemet, input, output og forutsetninger før gjennomføringen.
  Forklar variabelnavn og kall der de introduseres.
- Bruk små eksempler med konkrete verdier, deretter begrunnelse, korrekthet og
  kjøretid. Presiser hva eventuelle forventningsverdier og grenser gjelder.
- Behold algoritmens faglige krav når teksten forkortes. Bruk egne forklaringer
  og nøkterne kildehenvisninger. Avklar publiseringsrettigheter før materiale
  fra tredjeparter legges til i kildekoden eller i offentlige ressurser.
- La pseudokode, gjennomregning og simulering bruke samme navn, indekser og
  forutsetninger. Merk alternative varianter og hvilken kilde de følger.

## Simuleringer og kontroll

- Hold figur, aktiv pseudokode, variabelpanel og forklaring synkronisert.
  Forklar hver tilstandsendring med de konkrete verdiene som endres.
- Behold farger og roller på tvers av steg. Bruk etiketter eller form i tillegg
  til farge. Vis både starttilstand og det endelige resultatet.
- Kontroller representative steg, avslutning, neste/forrige og lange sekvenser.
  Test lys og mørk modus og smale skjermer i ordinær Teorem med vanlig
  innlogging ved designgjennomgang.
- Sammenlign med løsningsforslaget når eksamenskort endres, og prøv algoritmen på
  et vanlig tilfelle og et grensetilfelle.
- `scripts/tdt4120/pdfdump.swift` henter tekst og sidebilder fra en lokal PDF.
  Legg PDF-er, resultater og kontrollrapporter utenfor repositoryet.
- Bruk den [visuelle standarden](visuell-standard-simulering.md) og
  [moduloversikten](../fag/tdt4120-forelesninger.md) ved endring av komponenter.
