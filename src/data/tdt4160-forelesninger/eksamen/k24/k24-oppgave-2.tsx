import { OriginalFigur, Nibbel, SeEtter, Verdi } from "../felles/figurer";
import { EksamenKort, Losning, OppgaveGruppe, Steg, Svarliste } from "../felles/kort";

// K24 oppgave 2: digitalteknikk. Verdiene i minnene er gjengitt nøyaktig fra oppgavesettet (side 3–4).
// Figuren er beskåret fra oppgavesettet, med samme signalnavn og plassering.

const SRAM1 = [14, 22, 43, 8, 60, 96, 64, 46, 81, 91, 71, 33, 57, 35, 68, 59];
const SRAM2 = [58, 61, 68, 96, 65, 82, 12, 45, 61, 17, 52, 99, 36, 31, 13, 94];

// Adresse som bits og tre adresseposisjoner per rad i tabellen i 2.1.
const RADER = [
  { adresse: "00110011", les: "01" },
  { adresse: "00110011", les: "10" },
  { adresse: "01001100", les: "10" },
  { adresse: "10011010", les: "01" },
];

function minneVerdi(adresse: string, les: string) {
  if (les === "01") return { minne: "SRAM 1", indeks: parseInt(adresse.slice(4), 2), verdi: SRAM1[parseInt(adresse.slice(4), 2)], nibble: adresse.slice(4) };
  return { minne: "SRAM 2", indeks: parseInt(adresse.slice(0, 4), 2), verdi: SRAM2[parseInt(adresse.slice(0, 4), 2)], nibble: adresse.slice(0, 4) };
}

export function K24Oppgave2() {
  return (
    <OppgaveGruppe sett="K24" nummer={2} tittel="Digitalteknikk">
      <OriginalFigur
        fil="eksamen-k24/k24-2-digitalt.png"
        alt="CPU med adressebitene 0 til 7, registeret Les med bit 0 og 1, SRAM 1, SRAM 2, en AND-port og en inverter som driver en LED"
        tekst={<>Systemet fra oppgavesettet. Adresseregisteret har bit 0 (LSB) til 7 (MSB), og «Les» styrer hvilken SRAM-enhet som svarer.</>}
      />
      <div className="eks-tabell-wrap">
        <table className="eks-tabell-liten">
          <caption>Minnene inneholder følgende verdier:</caption>
          <thead>
            <tr><th scope="col" colSpan={2}>SRAM 1</th><th scope="col" colSpan={2}>SRAM 2</th></tr>
            <tr><th scope="col">Adresse</th><th scope="col">Verdi</th><th scope="col">Adresse</th><th scope="col">Verdi</th></tr>
          </thead>
          <tbody>
            {SRAM1.map((v, i) => (
              <tr key={i}><td>{i}</td><td>{v}</td><td>{i}</td><td>{SRAM2[i]}</td></tr>
            ))}
          </tbody>
        </table>
      </div>

      <EksamenKort
        sett="K24"
        del="2.1"
        tittel="Adressedekoding"
        poeng={8}
        bankId="k24-2.1"
        oppgave={
          <>
            <p>Fyll inn følgende tabell. Det blir gitt to poeng per riktige svar og 0 poeng for feil svar.</p>
            <table className="eks-tabell-liten">
              <thead><tr><th scope="col">Adresse (binær)</th><th scope="col">Les (binær)</th><th scope="col">Verdi på databussen (desimal)</th></tr></thead>
              <tbody>
                {RADER.map(r => (
                  <tr key={r.adresse + r.les}><td>{r.adresse}</td><td>{r.les}</td><td>______</td></tr>
                ))}
              </tbody>
            </table>
          </>
        }
        finne={<p>Hvilket minne som svarer (fra «Les»), hvilke fire bit som velger adressen i det minnet, og verdien på den adressen.</p>}
        kunne={["Les-registeret: 01 = SRAM 1, 10 = SRAM 2", "Bit 0–3 gir adressen i SRAM 1, bit 4–7 gir adressen i SRAM 2"]}
        kildenote={<>Følger løsningsforslaget. Vi har laget en oversikt over hvilke bit som brukes, slik at det er lett å se hvorfor hver rad gir sitt svar.</>}
        steg={
          <Losning>
            <Steg tittel="Les velger minnet" hvorfor="Enable-linjene styres av «Les». Bit 0 går til SRAM 1, og bit 1 går til SRAM 2. Når bare én er 1, svarer det minnet.">
              <p>Les = <Verdi rolle="valg">01</Verdi> → SRAM 1 · Les = <Verdi rolle="valg">10</Verdi> → SRAM 2</p>
            </Steg>
            <Steg tittel="Adressen velger riktig nibbel" hvorfor="SRAM 1 er koblet til adressebit 0–3, og SRAM 2 er koblet til adressebit 4–7. Vi bruker derfor bare fire bit av adressen i hver rad.">
              <SeEtter>bit 0–3 går til SRAM 1, og bit 4–7 går til SRAM 2 i figuren.</SeEtter>
            </Steg>
            {RADER.map(r => {
              const v = minneVerdi(r.adresse, r.les);
              return (
                <Steg key={r.adresse + r.les} tittel={`${r.adresse} · Les ${r.les}`} hvorfor={`Les = ${r.les} gir ${v.minne}. Vi leser adressebitene ${v.minne === "SRAM 1" ? "0–3" : "4–7"}, som er ${v.nibble} i binær.`}>
                  <Nibbel bits={r.adresse} />
                  <p><Verdi rolle="verdi">{v.nibble} = {v.indeks}</Verdi> → {v.minne}[{v.indeks}] = <Verdi rolle="mål">{v.verdi}</Verdi></p>
                </Steg>
              );
            })}
          </Losning>
        }
        svar={
          <Svarliste rader={RADER.map(r => {
            const v = minneVerdi(r.adresse, r.les);
            return { felt: `${r.adresse} · Les ${r.les}`, verdi: String(v.verdi) };
          })} />
        }
      />

      <EksamenKort
        sett="K24"
        del="2.2"
        tittel="Databuss"
        poeng={6}
        bankId="k24-2.2"
        oppgave={<p>Hvordan ville du implementert databussen i dette systemet? Angi en fordel og en ulempe med implementasjonen din.</p>}
        finne={<p>To måter å koble minnene til CPUen på, og hva hver av dem koster og gir.</p>}
        kildenote={<>Oppgaven har flere gyldige svar. Løsningsforslaget godtar alle godt begrunnede svar. Vi viser de to vanligste alternativene.</>}
        steg={
          <Losning>
            <Steg tittel="Alternativ 1: delt buss" hvorfor="Begge minnene deler samme ledninger. Bare ett minne kan drive bussen om gangen, og Les = 11 blir et problem.">
              <p>Fordel: færre ledninger og færre registre i CPUen. Ulempe: bare ett minne kan aksesseres om gangen.</p>
            </Steg>
            <Steg tittel="Alternativ 2: to uavhengige busser" hvorfor="Hvert minne har sin egen buss. Da kan begge brukes samtidig, og Les = 11 er ikke et problem.">
              <p>Fordel: høyere ytelse. Ulempe: høyere kostnad, fordi det trengs flere ledninger og flere registre.</p>
            </Steg>
          </Losning>
        }
        svar={<p>Delt buss gir lavere kostnad, men bare ett minne kan aksesseres om gangen. To uavhengige busser gir høyere ytelse, men koster mer.</p>}
      />

      <EksamenKort
        sett="K24"
        del="2.3"
        tittel="Når lyser LED-en?"
        poeng={6}
        bankId="k24-2.3"
        oppgave={<p>Når lyser LEDen?</p>}
        finne={<p>Hvilke adressebit som går inn i porten, og for hvilke verdier porten gir 0 (LED på).</p>}
        kunne={["AND, NOT og sannhetstabell", "«Don't care» (X): bitet påvirker ikke resultatet"]}
        kildenote={<>Følger løsningsforslaget. Vi har laget sannhetstabellen i trinn, og lagt til hvilke adresser som gir LED på.</>}
        steg={
          <Losning>
            <Steg tittel="Hvilke bit går inn i porten?" hvorfor="Figuren viser at adressebit 3 og bit 7 går inn i AND-porten. Inverteren etter porten snur resultatet.">
              <p>LED = ¬(a<sub>3</sub> ∧ a<sub>7</sub>)</p>
            </Steg>
            <Steg tittel="Sannhetstabell" hvorfor="Vi lager alle kombinasjonene av a3 og a7. LED er på når minst én av dem er 0.">
              <table className="eks-tabell-liten">
                <thead><tr><th scope="col">a<sub>3</sub></th><th scope="col">a<sub>7</sub></th><th scope="col">a<sub>3</sub> ∧ a<sub>7</sub></th><th scope="col">LED</th></tr></thead>
                <tbody>
                  <tr><td>0</td><td>0</td><td>0</td><td>1 (på)</td></tr>
                  <tr><td>0</td><td>1</td><td>0</td><td>1 (på)</td></tr>
                  <tr><td>1</td><td>0</td><td>0</td><td>1 (på)</td></tr>
                  <tr><td>1</td><td>1</td><td>1</td><td>0 (av)</td></tr>
                </tbody>
              </table>
            </Steg>
            <Steg tittel="Hvilke adresser gir LED på?" hvorfor="Resten av adressebitene påvirker ikke LED-en, så de er X (don't care). Vi skriver adressen med bit 7 til venstre.">
              <p>Bit 7 = 0 og bit 3 = 0: <code>0XXX0XXX</code></p>
              <p>Bit 7 = 1 og bit 3 = 0: <code>1XXX0XXX</code></p>
              <p>Bit 7 = 0 og bit 3 = 1: <code>0XXX1XXX</code></p>
            </Steg>
          </Losning>
        }
        svar={<p>LEDen lyser når ¬(a<sub>3</sub> ∧ a<sub>7</sub>) = 1, altså for adressene <code>0XXX0XXX</code>, <code>1XXX0XXX</code> og <code>0XXX1XXX</code>.</p>}
      />
    </OppgaveGruppe>
  );
}
