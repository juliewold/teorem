import { OriginalFigur, Verdi } from "../felles/figurer";
import { EksamenKort, Losning, OppgaveGruppe, Steg } from "../felles/kort";

// H25 oppgave 5: flyttall (8p). Formatet er fra oppgavesettet (side 11). Løsningene følger løsningsforslaget (versjon 4).

export function H25Oppgave5() {
  return (
    <OppgaveGruppe sett="H25" nummer={5} tittel="Flyttall">
      <OriginalFigur
        fil="eksamen-h25/h25-5-flyttall.png"
        alt="Flyttallsformat med ett fortegnsbit, åtte bit eksponent og 23 bit fraction, og formelen (−1)^s · (1 + Fraction) · 2^(Exponent − 127)"
        tekst={<>Flyttallsformatet fra oppgavesettet.</>}
      />

      <EksamenKort
        sett="H25"
        del="5.1"
        tittel="Desimaltall for 0x40980000"
        poeng={2}
        bankId="h25-5.1"
        oppgave={<><p>Hvilket desimaltall representerer flyttallet <em>0x40980000</em>? Feil svar/ubesvart gir 0 poeng.</p></>}
        finne={<p>Verdien av flyttallet, gitt formatet over.</p>}
        kildenote={<>Automatisk rettet. Har kandidaten rett tallsvar i 5.2, gis 2 poeng også her.</>}
        steg={<Losning><Steg tittel="Svaret" hvorfor="Se oppgave 5.2 for hvordan verdien blir funnet."><p>Verdien er <Verdi rolle="mål">4,75</Verdi>.</p></Steg></Losning>}
        svar={<p><strong>4,75</strong></p>}
      />

      <EksamenKort
        sett="H25"
        del="5.2"
        tittel="Forklare flyttallsverdien"
        poeng={6}
        bankId="h25-5.2"
        oppgave={<p>Forklar hvordan du kom frem til svaret i oppgave 5.1.</p>}
        finne={<p>Hva fortegn, eksponent og fraction er, og hvordan de settes sammen til verdien.</p>}
        kildenote={<>Følger løsningsforslaget. Det gis inntil 1 poeng for heksadesimal til binær, 1 for fortegn, 2 for eksponent og 2 for fraction.</>}
        steg={
          <Losning>
            <Steg tittel="Heksadesimal til binær" hvorfor="Hvert siffer er 4 bit, så vi kan konvertere siffer for siffer.">
              <p>0x4 = <Verdi rolle="verdi">0100</Verdi>, 0x0 = <Verdi rolle="verdi">0000</Verdi>, 0x9 = <Verdi rolle="verdi">1001</Verdi>, 0x8 = <Verdi rolle="verdi">1000</Verdi></p>
            </Steg>
            <Steg tittel="Fortegn" hvorfor="Det første bitet er fortegnet.">
              <p>s = 0, så tallet er positivt.</p>
            </Steg>
            <Steg tittel="Eksponent" hvorfor="Eksponenten er 8 bit, og den har en forskyvning på 127.">
              <p>Eksponent = 1000 0001 = 129, og 2<sup>129 − 127</sup> = 2<sup>2</sup> = <Verdi rolle="verdi">4</Verdi></p>
            </Steg>
            <Steg tittel="Fraction" hvorfor="Fraction er bitene etter punktet, med verdi 2^−1, 2^−2 og så videre.">
              <p>Fraction = 0011 0000 … = 2<sup>−3</sup> + 2<sup>−4</sup> = 0,125 + 0,0625 = <Verdi rolle="verdi">0,1875</Verdi></p>
            </Steg>
            <Steg tittel="Sett sammen" hvorfor="Verdien er (−1)^s · (1 + Fraction) · 2^(Eksponent − 127).">
              <p>1 · (1 + 0,1875) · 4 = <Verdi rolle="mål">4,75</Verdi></p>
            </Steg>
          </Losning>
        }
        svar={<p>Fortegnet er positivt, eksponenten gir en faktor 4, og fraction gir 1,1875. Verdien er 1,1875 · 4 = 4,75.</p>}
      />
    </OppgaveGruppe>
  );
}
