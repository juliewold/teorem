import { BitFelt, Verdi } from "../felles/figurer";
import { AdresseOversettelse, Bitdeling } from "../felles/minneoppslag";
import { EksamenKort, Losning, OppgaveGruppe, Steg } from "../felles/kort";

// H25 oppgave 7: hurtigbuffer og virtuelt minne (19p). Løsningene følger løsningsforslaget (sensorveiledningen, versjon 4).

export function H25Oppgave7() {
  return (
    <OppgaveGruppe sett="H25" nummer={7} tittel="Hurtigbuffer og virtuelt minne">
      <EksamenKort
        sett="H25"
        del="7.1"
        tittel="Adresseformat for 2-veis hurtigbuffer"
        poeng={3}
        bankId="h25-7.1"
        oppgave={<><p>Anta et 2-veis settassosiativt hurtigbuffer med en kapasitet på 256 KiB og en blokkstørrelse på 128 byte. Minneadressene er 32 bit lange, og minnet er byte-adresserbart. Hvilke bit i adressen brukes til offset, indeks, og tag?</p><p>Bitposisjonen til den minst signifikante biten er 0. Vi gir 0,5 poeng for rett svar og 0 poeng for feil svar/ubesvart.</p></>}
        finne={<p>Hvor mange bit offset, indeks og tag bruker, og hvilke posisjoner de har.</p>}
        kildenote={<>Denne oppgaven rettes automatisk. Svarene står i løsningen til 7.2. Faglærers anmerkning: Sensorene gir 2 poeng hvis MSB og LSB er blandet, men adresseformatet er riktig beskrevet i 7.2.</>}
        steg={<Losning><Steg tittel="Se 7.2" hvorfor="Utregningen står i forklaringen under."><p>Adresseformatet er vist under.</p></Steg></Losning>}
        svar={
          <BitFelt tittel="Adresseformat (32 bit)" felter={[
            { navn: "Tag", fra: 31, til: 17, rolle: "minne", verdi: "15 bit" },
            { navn: "Indeks", fra: 16, til: 7, rolle: "kilde", verdi: "10 bit" },
            { navn: "Offset", fra: 6, til: 0, rolle: "mål", verdi: "7 bit" },
          ]} />
        }
      />

      <EksamenKort
        sett="H25"
        del="7.2"
        tittel="Hvordan adresseformatet er funnet"
        poeng={6}
        bankId="h25-7.2"
        oppgave={<p>Forklar hvordan du kom frem til adresseformatet i oppgave 7.1.</p>}
        finne={<p>Hvordan offset, indeks og tag regnes ut, i rekkefølgen av bit.</p>}
        kildenote={<>Følger løsningsforslaget.</>}
        steg={
          <Losning>
            <Steg tittel="Hele adressen" hvorfor="Vi deler de 32 bitene i tre felt. Hvert felt regnes ut for seg, og de må dekke alle bitene uten overlapp.">
              <Bitdeling bits={32} felter={[
                { navn: "tag", fra: 17, til: 31, farge: "#9c36b5" },
                { navn: "indeks", fra: 7, til: 16, farge: "#1c7ed6" },
                { navn: "offset", fra: 0, til: 6, farge: "#2f9e44" },
              ]} />
            </Steg>
            <Steg tittel="Offset" hvorfor="En blokk på 128 byte krever 7 bit for å velge byte inne i blokken.">
              <p>128 = 2<sup>7</sup>, så offset er bit 0 til 6.</p>
            </Steg>
            <Steg tittel="Antall sett og indeks" hvorfor="2-veis gir to blokker per indeks.">
              <p>256 KiB / 128 B = 2048 blokker. 2048 / 2 = 1024 = 2<sup>10</sup> indekser, så indeks er 10 bit: bit 7 til 16.</p>
            </Steg>
            <Steg tittel="Tag" hvorfor="Tag identifiserer blokkene, og den tar resten av adressen.">
              <p>Tag er bit 17 til 31, 15 bit.</p>
            </Steg>
          </Losning>
        }
        svar={<p>Offset er bit 0 til 6, indeks er bit 7 til 16, og tag er bit 17 til 31.</p>}
      />

      <EksamenKort
        sett="H25"
        del="7.3"
        tittel="Gjennomsnittlig minneaksesstid"
        poeng={2}
        bankId="h25-7.3"
        oppgave={<><p>Hva blir gjennomsnittlig minneaksesstid for systemet beskrevet i tabellen over?</p><table className="eks-tabell-liten"><thead><tr><th scope="col">Enhet</th><th scope="col">Latens (klokkesykler)</th><th scope="col">Bomrate</th></tr></thead><tbody><tr><td>Nivå 1 hurtigbuffer</td><td>3</td><td>15%</td></tr><tr><td>Nivå 2 hurtigbuffer</td><td>10</td><td>30%</td></tr><tr><td>Minnet</td><td>75</td><td>–</td></tr></tbody></table></>}
        finne={<p>Gjennomsnittlig latens med tre nivåer, der hvert nivå bare får forespørsler som bommer på nivået over.</p>}
        kildenote={<>Denne oppgaven rettes automatisk. Det gis full uttelling i 7.3 hvis tallet i 7.4 er riktig.</>}
        steg={<Losning><Steg tittel="Svaret" hvorfor="Utregningen står i 7.4."><p>Gjennomsnittlig minneaksesstid = <Verdi rolle="mål">7,875 klokkesykler</Verdi>.</p></Steg></Losning>}
        svar={<p><strong>7,875 klokkesykler</strong></p>}
      />

      <EksamenKort
        sett="H25"
        del="7.4"
        tittel="Forklare aksesstiden"
        poeng={4}
        bankId="h25-7.4"
        oppgave={<p>Forklar hvordan du kom frem til svaret i oppgave 7.3.</p>}
        finne={<p>Hvor stor andel av forespørslene som treffer på hvert nivå, og latensen for hver gruppe.</p>}
        kildenote={<>Følger løsningsforslaget. Kontrollregning: 0,85 + 0,105 + 0,045 = 1.</>}
        steg={
          <Losning>
            <Steg tittel="Nivå 1" hvorfor="85 % treffer i nivå 1, med latens 3 klokkesykler.">
              <p>1 − 0,15 = <Verdi rolle="verdi">0,85</Verdi>, og latensen er 3.</p>
            </Steg>
            <Steg tittel="Nivå 2" hvorfor="15 % går til nivå 2, og 70 % av dem treffer der. Latensen er 3 + 10 = 13.">
              <p>0,15 · 0,7 = <Verdi rolle="verdi">0,105</Verdi>, med latens 13.</p>
            </Steg>
            <Steg tittel="Minnet" hvorfor="De resterende 30 % av nivå 2-bommene går til minnet. Latensen er 3 + 10 + 75 = 88.">
              <p>0,15 · 0,3 = <Verdi rolle="verdi">0,045</Verdi>, med latens 88.</p>
            </Steg>
            <Steg tittel="Summen" hvorfor="Vi vekter hver latens med andelen.">
              <p>0,85 · 3 + 0,105 · 13 + 0,045 · 88 = 2,55 + 1,365 + 3,96 = <Verdi rolle="mål">7,875</Verdi></p>
            </Steg>
          </Losning>
        }
        svar={<p>Gjennomsnittlig minneaksesstid er 7,875 klokkesykler.</p>}
      />

      <EksamenKort
        sett="H25"
        del="7.5"
        tittel="TLB"
        poeng={4}
        bankId="h25-7.5"
        oppgave={<p>Hva gjør et "Translation Lookaside Buffer (TLB)", og hvorfor er de viktige i datamaskiner som støtter virtuelt minne?</p>}
        finne={<p>Hva TLB lagrer, og hvorfor den sparer tid.</p>}
        kildenote={<>Følger løsningsforslaget.</>}
        steg={
          <Losning>
            <Steg tittel="Eksempel: adresseoversettelse" hvorfor="Figuren viser et eksempel med 4 KiB sider. Eksempelet er vårt eget, og det er ikke tall fra eksamensoppgaven.">
              <AdresseOversettelse vaddr={0x00402a7c} sideBits={12} tlb={{ 0x00100: 0x2a }} sidetabell={{ 0x00402: 0x1f3 }} />
            </Steg>
            <Steg tittel="Hva TLB gjør" hvorfor="TLB er et lite hurtigbuffer for oversettelser fra virtuelle til fysiske adresser.">
              <p>Den ligger nær prosessoren, og vi slipper å lese sidetabellen i minnet hver gang.</p>
            </Steg>
            <Steg tittel="Hvorfor den trengs" hvorfor="Hver minneaksess trenger en oversettelse, og sidetabellen kan koste titalls sykler.">
              <p>Uten TLB ville hver minneaksess bruke titalls ekstra sykler.</p>
            </Steg>
          </Losning>
        }
        svar={<p>En TLB lagrer oversettelser fra virtuelle til fysiske adresser nær prosessoren. Den sparer ekstra aksesser til sidetabellen, og er derfor viktig i systemer med virtuelt minne.</p>}
      />
    </OppgaveGruppe>
  );
}
