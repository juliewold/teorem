import { EksamenKort, Losning, OppgaveGruppe, Steg, Svarliste } from "../felles/kort";

// H25 oppgave 8: parallelle datamaskiner (10p). Løsningene følger løsningsforslaget (sensorveiledningen, versjon 4).

export function H25Oppgave8() {
  return (
    <OppgaveGruppe sett="H25" nummer={8} tittel="Prosessorer med høyere ytelse og parallelle datamaskiner">
      <EksamenKort
        sett="H25"
        del="8.1"
        tittel="Register renaming"
        poeng={4}
        bankId="h25-8.1"
        oppgave={<p>Hva gjør "register renaming" og hvorfor brukes denne teknikken i prosessorer med høy ytelse?</p>}
        finne={<p>Hvilke farer register renaming fjerner, og hvorfor det gjør samlebåndet enklere.</p>}
        kildenote={<>Følger løsningsforslaget. Det gis inntil 2 poeng for beskrivelsen og inntil 2 poeng for begrunnelsen.</>}
        steg={
          <Losning>
            <Steg tittel="Hva det gjør" hvorfor="Hver instruksjon får et nytt destinasjonsregister, så WAR- og WAW-farer forsvinner.">
              <p>Maskinen må ha flere fysiske registre enn arkitekturregistre.</p>
            </Steg>
            <Steg tittel="Hvorfor" hvorfor="Når bare RAW-farer er igjen, blir samlebåndet enklere å styre.">
              <p>RAW-farer må alltid håndteres, fordi en instruksjon bruker data en annen produserer.</p>
            </Steg>
          </Losning>
        }
        svar={<p>Register renaming gir hver instruksjon et nytt destinasjonsregister. Det fjerner WAR- og WAW-farer, slik at bare RAW-farer må håndteres.</p>}
      />

      <EksamenKort
        sett="H25"
        del="8.2"
        tittel="SISD og SIMD"
        poeng={6}
        bankId="h25-8.2"
        oppgave={<p>Hva er den viktigste forskjellen på en SISD og en SIMD maskin? Nevn en fordel og en utfordring med SIMD-maskiner.</p>}
        finne={<p>Forskjellen mellom SISD og SIMD, én fordel og én utfordring med SIMD.</p>}
        kildenote={<>Følger løsningsforslaget. Alle momenter i spørsmålet må besvares. Det gis inntil 2 poeng for forskjellen, 2 for fordelen og 2 for utfordringen.</>}
        steg={
          <Losning>
            <Steg tittel="Forskjellen" hvorfor="SISD utfører én operasjon på ett dataelement. SIMD utfører én operasjon på flere dataelementer.">
              <p>Én instruksjon gjelder for mange data samtidig i SIMD.</p>
            </Steg>
            <Steg tittel="Fordel" hvorfor="Kostnaden ved å hente og dekode én instruksjon deles på flere dataelementer.">
              <p>Høyere effektivitet.</p>
            </Steg>
            <Steg tittel="Utfordring" hvorfor="Hvis dataelementene skal gjøre forskjellige ting ved en forgrening, må maskinen maskere.">
              <p>Med fire elementer der d0 og d1 får +1 og d2 og d3 får −1: først utføres d0 + 1 og d1 + 1 mens d2 og d3 holdes uendret. Deretter utføres d2 − 1 og d3 − 1 mens d0 og d1 holdes uendret.</p>
            </Steg>
          </Losning>
        }
        svar={
          <Svarliste rader={[
            { felt: "Forskjell", verdi: "SISD: én operasjon på ett element. SIMD: én operasjon på mange elementer." },
            { felt: "Fordel", verdi: "instruksjonskostnaden deles på flere dataelementer" },
            { felt: "Utfordring", verdi: "forgreininger krever maskering" },
          ]} />
        }
      />
    </OppgaveGruppe>
  );
}
