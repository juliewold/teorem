import { BitFelt, Nibbel, OriginalFigur, SeEtter, Verdi } from "../felles/figurer";
import { K26Kort, Losning, OppgaveGruppe, Steg, Svarliste } from "../felles/kort";
import { dekodFlyttall, kodFlyttall, ordTilBits } from "./k26-logikk";

// Oppgave 3: IEEE 754 single precision. Verdiene er regnet ut fra funksjonene i eks-logikk.
const TALL_31 = dekodFlyttall(0x410c0000);
const TALL_33 = kodFlyttall(6.5);

export function K26Oppgave3() {
  return (
    <OppgaveGruppe sett="K26" nummer={3} tittel="Flyttall">
      <OriginalFigur
        fil="eksamen-k26/k26-3-ieee754.png"
        alt="Felt for IEEE 754 single precision: fortegn 1 bit, eksponent 8 bit, fraksjon 23 bit, og formelen for verdien"
        tekst={<>Oppsettet av et single precision-ord og formelen som brukes i oppgavene. Formelen står i figuren.</>}
      />
      <p className="eks-merk">Denne oppgaven omhandler IEEE 754 "single precision" flyttall:</p>

      <K26Kort
        del="3.1"
        bankId="k26-3.1"
        tittel="Desimaltall fra 0x410c0000"
        poeng={2}
        oppgave={
          <>
            <p>Hvilket desimaltall representerer flyttallet <em>0x410c0000</em>? Vi gir 2 poeng for rett svar og 0 poeng for feil/ubesvart.</p>
            <p><strong>Svar:</strong></p>
          </>
        }
        finne={<p>Verdien av flyttallet, som et vanlig desimaltall.</p>}
        kildenote={<>Følger løsningsforslaget. Oppgave 3.2 viser hele utregningen, så her står bare hovedtallene.</>}
        steg={
          <Losning>
            <Steg tittel="De tre feltene" hvorfor="Formelen trenger fortegn, eksponent og fraksjon. Vi leser dem ut av bitene i 3.2.">
              <p>
                <Verdi rolle="verdi">fortegn s = {TALL_31.s}</Verdi> · <Verdi rolle="tilstand">eksponent = {TALL_31.eksponent}</Verdi> · <Verdi rolle="minne">fraksjon = 3/32</Verdi>
              </p>
            </Steg>
            <Steg tittel="Sett inn i formelen" hvorfor="Formelen gir (−1)^s · (1 + fraksjon) · 2^(eksponent − 127). Når vi har tallene, er det bare å regne.">
              <p>(−1)<sup>0</sup> · (1 + 3/32) · 2<sup>130 − 127</sup> = 35/32 · 8 = 8,75</p>
            </Steg>
          </Losning>
        }
        svar={<p><strong>8,75</strong></p>}
      />

      <K26Kort
        del="3.2"
        bankId="k26-3.2"
        tittel="Forklar utregningen fra bitene"
        poeng={6}
        oppgave={
          <p>Forklar hvordan du kom frem til tallet i oppgave 3.1.</p>
        }
        finne={<p>Hvordan bitene i 0x410c0000 gir fortegn, eksponent og fraksjon, og hvordan de settes inn i formelen.</p>}
        kunne={["Hex til binær", "Eksponent minus 127", "Verdien av hver bit i fraksjonen: 2⁻¹, 2⁻², 2⁻³ ..."]}
        kildenote={<>Følger løsningsforslaget. Løsningsforslaget bruker samme tall. Vi har laget bitfeltene visuelt og satt inn formelen før tallene.</>}
        steg={
          <Losning>
            <Steg tittel="Hex til binær" hvorfor="Flyttallsfeltene er bit, så hex-tallet må først gjøres om. Hvert siffer gir fire bit.">
              <Nibbel bits={ordTilBits(0x410c0000)} />
              <SeEtter>de første åtte bitene etter fortegnet er eksponenten, og de siste 23 er fraksjonen.</SeEtter>
            </Steg>
            <Steg tittel="Les ut feltene" hvorfor="Fortegnsbitet avgjør om tallet er positivt eller negativt. Eksponenten og fraksjonen bestemmer størrelsen.">
              <BitFelt tittel="Single precision: 32 bit" felter={[
                { navn: "fortegn s", fra: 31, til: 31, rolle: "verdi", verdi: TALL_31.s, merke: "positivt" },
                { navn: "eksponent", fra: 30, til: 23, rolle: "tilstand", verdi: TALL_31.eksponentBits, merke: `= ${TALL_31.eksponent}` },
                { navn: "fraksjon", fra: 22, til: 0, rolle: "minne", verdi: TALL_31.fraksjonBits, merke: "00011 + nuller" },
              ]} />
            </Steg>
            <Steg tittel="Eksponenten" hvorfor="Eksponenten er lagret med et tillegg på 127. Det gjør at både små og store tall kan skrives uten fortegn i eksponenten.">
              <p><Verdi rolle="tilstand">10000010</Verdi> = 128 + 2 = 130. Faktisk eksponent: 130 − 127 = 3.</p>
            </Steg>
            <Steg tittel="Fraksjonen" hvorfor="Den første biten i fraksjonen er verdt 2⁻¹, den andre 2⁻², og så videre. Bitene som er 1, gir bidrag til verdien.">
              <p>Fraksjonen starter med <code>00011</code>. Bit 19 har verdi 2⁻⁴ = 1/16, og bit 18 har verdi 2⁻⁵ = 1/32.</p>
              <p><Verdi rolle="minne">fraksjon = 1/16 + 1/32 = 3/32</Verdi></p>
            </Steg>
            <Steg tittel="Formelen" hvorfor="Når vi har s, eksponent og fraksjon, setter vi dem inn i formelen. Formelen står først, så tallene.">
              <p>(−1)<sup>s</sup> · (1 + fraksjon) · 2<sup>eksponent − 127</sup></p>
              <p>= (−1)<sup>0</sup> · (1 + 3/32) · 2<sup>3</sup> = 35/32 · 8 = 35/4 = <strong>8,75</strong></p>
            </Steg>
          </Losning>
        }
        svar={<p>Bitene gir fortegn 0 (positivt), eksponent 130 − 127 = 3 og fraksjon 3/32. Da er verdien (1 + 3/32) · 2³ = <strong>8,75</strong>.</p>}
      />

      <K26Kort
        del="3.3"
        bankId="k26-3.3"
        tittel="6,5 som single precision"
        poeng={2}
        oppgave={
          <>
            <p>Representer desimaltallet 6,5 som et IEEE 754 "single precision" flyttall. Oppgi svaret som et heksadesimalt tall.</p>
            <p><strong>Svar:</strong></p>
          </>
        }
        finne={<p>Hex-verdien for 6,5 i single precision.</p>}
        kildenote={<>Følger løsningsforslaget. Løsningsforslaget gjør oppmerksom på at svaret lett formateres på en måte som ikke kan leses maskinelt. Vi skriver det som <code>0x40D00000</code>.</>}
        steg={
          <Losning>
            <Steg tittel="Skriv 6,5 i binær" hvorfor="Vi trenger bitene til tallet før vi kan normalisere det. 6,5 = 4 + 2 + 0,5.">
              <p>6,5 = <code>110,1</code> i binær</p>
            </Steg>
            <Steg tittel="Normaliser" hvorfor="Single precision krever at tallet skrives som 1,xxx · 2^eksponent. Vi flytter kommaet to plasser til venstre.">
              <p>110,1 = 1,101 · 2<sup>2</sup></p>
            </Steg>
            <Steg tittel="Eksponent og fraksjon" hvorfor="Eksponenten lagres med tillegg 127, og fraksjonen er bitene etter 1-tallet, fylt opp med nuller til 23 bit.">
              <p><Verdi rolle="tilstand">eksponent = 2 + 127 = 129 = 10000001</Verdi></p>
              <p><Verdi rolle="minne">fraksjon = 101 + nuller = 10100000000000000000000</Verdi></p>
            </Steg>
            <Steg tittel="Sett sammen og gjør om til hex" hvorfor="Vi setter sammen fortegn, eksponent og fraksjon, og grupperer i fire bit for å lese hex-sifrene.">
              <Nibbel bits={TALL_33.bits} />
              <p><Verdi rolle="verdi">{TALL_33.hex}</Verdi></p>
            </Steg>
          </Losning>
        }
        svar={<p><strong>0x40D00000</strong></p>}
      />

      <K26Kort
        del="3.4"
        bankId="k26-3.4"
        tittel="Forklar hvordan du fant 6,5"
        poeng={6}
        oppgave={
          <p>Forklar hvordan du kom frem til svaret i oppgave 3.3.</p>
        }
        finne={<p>Hvordan eksponenten og fraksjonen bestemmes fra 6,5, steg for steg.</p>}
        kunne={["Største toerpotens mindre enn tallet", "Gange med 2 for å finne binære brøkbiter"]}
        kildenote={<>Følger løsningsforslaget. Vi viser alle multiplikasjonene for fraksjonen, slik at det er lett å følge.</>}
        steg={
          <Losning>
            <Steg tittel="Fortegn" hvorfor="6,5 er positivt, så fortegnsbitet er 0.">
              <p><Verdi rolle="verdi">s = 0</Verdi></p>
            </Steg>
            <Steg tittel="Eksponenten" hvorfor="Den største toerpotensen som er mindre enn 6,5 er 4 = 2². Eksponenten lagres med tillegg 127.">
              <p>2<sup>2</sup> = 4 gir eksponent 2 + 127 = 129 = <Verdi rolle="tilstand">10000001</Verdi></p>
            </Steg>
            <Steg tittel="Finn fraksjonen" hvorfor="Vi deler 6,5 med 4 og trekker fra 1. Resten er fraksjonen. Den binære verdien finner vi ved å gange med 2 hver gang.">
              <p>6,5 = (1 + f) · 2<sup>2</sup> gir 1 + f = 6,5 / 4 = 1,625, altså f = 0,625</p>
              <table className="eks-tabell-liten">
                <thead><tr><th scope="col">Steg</th><th scope="col">Multipliser med 2</th><th scope="col">Bit</th><th scope="col">Rest</th></tr></thead>
                <tbody>
                  <tr><td>1</td><td>0,625 · 2 = 1,25</td><td>1</td><td>0,25</td></tr>
                  <tr><td>2</td><td>0,25 · 2 = 0,5</td><td>0</td><td>0,5</td></tr>
                  <tr><td>3</td><td>0,5 · 2 = 1,0</td><td>1</td><td>0</td></tr>
                </tbody>
              </table>
              <p>Fraksjonen starter med <code>101</code>, og resten er nuller.</p>
            </Steg>
            <Steg tittel="Hex" hvorfor="Når alle 32 bit er satt, grupperer vi i fire og leser hex-sifrene.">
              <p>0 · 10000001 · 101 0000 … = <Verdi rolle="verdi">{TALL_33.hex}</Verdi></p>
            </Steg>
          </Losning>
        }
        svar={
          <Svarliste rader={[
            { felt: "fortegn", verdi: "0" },
            { felt: "eksponent", verdi: "10000001" },
            { felt: "fraksjon", verdi: "101 + nuller" },
            { felt: "hex", verdi: TALL_33.hex },
          ]} />
        }
      />
    </OppgaveGruppe>
  );
}
