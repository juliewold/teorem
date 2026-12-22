import { SeEtter, Verdi } from "../felles/figurer";
import { EksamenKort, Losning, OppgaveGruppe, Steg, Svarliste } from "../felles/kort";

// K24 oppgave 4: minnesystemer. Latensene regnes kumulativt, som i løsningsforslaget: en bom koster
// oppslaget i hurtigbufferet pluss minnet. Konvensjonen er skrevet ut i løsningen.

const T_BUFFER = 1;
const T_MINNE = 20;
const T_BOM = T_BUFFER + T_MINNE; // 21, kumulativt

function amat(treffrate: number) {
  return treffrate * T_BUFFER + (1 - treffrate) * T_BOM;
}

export function K24Oppgave4() {
  return (
    <OppgaveGruppe sett="K24" nummer={4} tittel="Minnesystemer">
      <EksamenKort
        sett="K24"
        del="4.1"
        tittel="Minnehierarki"
        poeng={4}
        bankId="k24-4.1"
        oppgave={<p>Hvorfor har datamaskiner et minnehierarki og hvorfor virker det?</p>}
        finne={<p>Hvilken målsetting hierarkiet løser, og hvilke egenskaper ved programmer som gjør at det virker.</p>}
        kunne={["Lokalitet i rom: nærliggende adresser brukes snart", "Lokalitet i tid: samme adresse brukes igjen snart"]}
        kildenote={<>Følger løsningsforslaget. Vi har lagt inn en forklaring på hva lokalitet betyr, siden det er det sensor ser etter.</>}
        steg={
          <Losning>
            <Steg tittel="Målet: stort og raskt" hvorfor="Det raskeste minnet er dyrt og lite, og det store minnet er tregt. Hierarkiet gir oss inntrykk av et stort og raskt minne.">
              <p>Små og raske nivåer nærmest CPUen, store og trege nivåer lenger unna.</p>
            </Steg>
            <Steg tittel="Hvorfor det virker: lokalitet" hvorfor="Programmer bruker få adresser om gangen, og de samme adressene om og om igjen. Det gjør at hurtigbufferet ofte har dataene som trengs.">
              <ul className="eks-liste">
                <li><strong>Lokalitet i rom:</strong> hvis en adresse brukes, brukes nærliggende adresser snart etter.</li>
                <li><strong>Lokalitet i tid:</strong> hvis en adresse brukes, brukes den igjen snart.</li>
              </ul>
            </Steg>
          </Losning>
        }
        svar={<p>Minnehierarkiet gir inntrykk av et stort og raskt minne. Det virker fordi programmer har lokalitet i rom og i tid.</p>}
      />

      <EksamenKort
        sett="K24"
        del="4.2"
        tittel="Aksesstidsberegning"
        poeng={6}
        bankId="k24-4.2"
        oppgave={
          <p>Anta et system med ett nivå hurtigbuffer («cache») og hovedminne. Det tar en klokkesykel å hente data i hurtigbufferet og 20 klokkesykler å hente data i minnet. Program A har 90% treffprosent i hurtigbufferet og Program B har en treffprosent på 50%. Hva blir den gjennomsnittlige minneaksesstiden for Program A og B?</p>
        }
        finne={<p>Gjennomsnittlig tid per aksess, når noen aksesser treffer og noen bommer.</p>}
        kunne={["Gjennomsnitt med vekter: treffrate og bomrate", "En bom koster både oppslaget i hurtigbufferet og minnet"]}
        kildenote={<>
          Følger løsningsforslaget. Vi bruker den kumulative konvensjonen: en bom koster 1 + 20 = 21 sykler, fordi aksessen først sjekker hurtigbufferet.
          Hvis man ikke tar med oppslaget i hurtigbufferet, får man 2,9 og 10,5 sykler. Det gir ikke full uttelling.
        </>}
        steg={
          <Losning>
            <Steg tittel="Formelen" hvorfor="En aksess enten treffer eller bommer. Begge tilfellene koster tid, og vi vekter tiden med hvor ofte hvert tilfelle skjer.">
              <p>Gjennomsnitt = treffrate · T<sub>hurtigbuffer</sub> + bomrate · (T<sub>hurtigbuffer</sub> + T<sub>minne</sub>)</p>
            </Steg>
            <Steg tittel="Program A: 90 % treff" hvorfor="90 % av aksessene treffer, og de koster 1 sykel. De 10 % som bommer, koster 1 + 20 = 21 sykler.">
              <p>0,9 · 1 + 0,1 · 21 = 0,9 + 2,1 = <Verdi rolle="mål">3 sykler</Verdi></p>
            </Steg>
            <Steg tittel="Program B: 50 % treff" hvorfor="Halvparten av aksessene treffer, og halvparten bommer. Bommene koster fortsatt 21 sykler.">
              <p>0,5 · 1 + 0,5 · 21 = 0,5 + 10,5 = <Verdi rolle="mål">11 sykler</Verdi></p>
              <SeEtter>at lavere treffrate gir høyere gjennomsnittlig tid, selv om hurtigbufferet er like raskt.</SeEtter>
            </Steg>
          </Losning>
        }
        svar={
          <Svarliste rader={[
            { felt: "Program A", verdi: `${Math.round(amat(0.9))} klokkesykler` },
            { felt: "Program B", verdi: `${Math.round(amat(0.5))} klokkesykler` },
          ]} />
        }
      />

      <EksamenKort
        sett="K24"
        del="4.3"
        tittel="Replacement policy"
        poeng={5}
        bankId="k24-4.3"
        oppgave={<p>Når trenger et hurtigbuffer en «replacement policy»? Beskriv en vanlig «replacement policy».</p>}
        finne={<p>Når en blokk har flere mulige plasser, og hva en vanlig policy gjør for å velge hvilken blokk som skal kastes ut.</p>}
        kunne={["Direkte-mappet, sett-assosiativt og fullt assosiativt", "LRU: bytt ut den som ble brukt sist for lengst siden"]}
        kildenote={<>Følger løsningsforslaget.</>}
        steg={
          <Losning>
            <Steg tittel="Når trengs den?" hvorfor="En blokk kan bare ligge ett sted i et direkte-mappet buffer, så det er ingen valg å ta. Når blokken kan ligge på flere steder, må vi velge hvilken som skal kastes ut.">
              <ul className="eks-liste">
                <li>Direkte-mappet: <strong>ikke</strong> nødvendig, en blokk har ett sted.</li>
                <li>Sett-assosiativt og fullt assosiativt: <strong>nødvendig</strong>, blokken kan ligge på flere steder.</li>
              </ul>
            </Steg>
            <Steg tittel="LRU (Least Recently Used)" hvorfor="Ved et fravær bytter LRU ut den blokken som ble brukt sist for lengst siden. Vi antar at den har minst sannsynlighet for å bli brukt snart, på grunn av lokalitet i tid.">
              <p>Bytt ut den blokken i settet som ble aksessert sist for lengst siden.</p>
            </Steg>
          </Losning>
        }
        svar={<p>Replacement policy trengs når en blokk kan ligge på flere steder. En vanlig policy er LRU, som kaster ut den blokken som ble aksessert sist.</p>}
      />
    </OppgaveGruppe>
  );
}
