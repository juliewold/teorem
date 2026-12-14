import { BitFelt, SeEtter, Verdi } from "../felles/figurer";
import { EksamenKort, Losning, OppgaveGruppe, Steg, Svarliste } from "../felles/kort";

// H24 oppgave 5: minnesystem (23p). Løsningene følger løsningsforslaget (sensorveiledningen, versjon 3).

export function H24Oppgave5() {
  return (
    <OppgaveGruppe sett="H24" nummer={5} tittel="Minnesystem">
      <EksamenKort
        sett="H24"
        del="5.1"
        tittel="Lokalitet"
        poeng={4}
        bankId="h24-5.1"
        oppgave={<p>Forklar de to typene lokalitet og gi et eksempel på hvorfor hver av dem oppstår. (4p)</p>}
        finne={<p>Hva som menes med lokalitet i rom og lokalitet i tid, og et eksempel på hver.</p>}
        kildenote={<>Følger løsningsforslaget. Det gis 1 poeng per korrekt definisjon, og inntil 2 poeng for eksempelet.</>}
        steg={
          <Losning>
            <Steg tittel="Lokalitet i rom" hvorfor="Når vi har hentet en instruksjon, er det sannsynlig at vi snart trenger en instruksjon som ligger nær i adresserommet.">
              <p>Eksempel: neste instruksjon i en løkke ligger rett etter den forrige.</p>
            </Steg>
            <Steg tittel="Lokalitet i tid" hvorfor="En løkke utfører de samme instruksjonene mange ganger, så de brukes om igjen relativt snart.">
              <p>Eksempel: instruksjonene i løkkekroppen hentes igjen i hver iterasjon.</p>
            </Steg>
          </Losning>
        }
        svar={<p><strong>Lokalitet i rom:</strong> adresser nær en brukt adresse brukes snart. <strong>Lokalitet i tid:</strong> en brukt adresse brukes igjen snart. Begge oppstår i løkker.</p>}
      />

      <EksamenKort
        sett="H24"
        del="5.2"
        tittel="Adresseinndeling for hurtigbufferet"
        poeng={6}
        bankId="h24-5.2"
        oppgave={<p>Du skal lage et direktetilordnet hurtigbuffer som kan lagre 32 KiB med data til en datamaskin der minneadressene er 32 bit. Blokkstørrelsen skal være på 32 bit, og vi henter ut en blokk av gangen. Hvordan vil du dele inn adressen? Begrunn svaret. (6p)</p>}
        finne={<p>Hvor mange blokker hurtigbufferet har, og hvor mange bit som går til indeks, offset og tag.</p>}
        kildenote={<>Følger løsningsforslaget. Gir du feil antall indeksbit, får du fortsatt poeng for riktig tag hvis utregningen er riktig.</>}
        steg={
          <Losning>
            <Steg tittel="Antall blokker" hvorfor="Hurtigbufferet må ha en plass per blokk. Det gir antall indeksbit.">
              <p>32 KiB / 32 bit = 32 KiB / 4 B = <Verdi rolle="verdi">8 Ki = 8192 blokker</Verdi>. 2<sup>13</sup> = 8192, så vi trenger 13 indeksbit.</p>
            </Steg>
            <Steg tittel="Offset" hvorfor="Minnet er byte-adressert, og en blokk er 4 byte. To bit velger byte i blokken.">
              <p>2<sup>2</sup> = 4, så de to minst signifikante bitene er offset.</p>
            </Steg>
            <Steg tittel="Tag" hvorfor="Resten av adressen blir tag.">
              <p>32 − 13 − 2 = <Verdi rolle="minne">17 bit</Verdi> til tag.</p>
              <SeEtter>at indeks er i mindre signifikante bit enn tag. Det gjør at sekvensiell aksess gir god lokalitet.</SeEtter>
            </Steg>
          </Losning>
        }
        svar={
          <>
            <BitFelt tittel="Adresseinndeling (32 bit)" felter={[
              { navn: "Tag", fra: 31, til: 15, rolle: "minne", verdi: "17 bit" },
              { navn: "Indeks", fra: 14, til: 2, rolle: "kilde", verdi: "13 bit" },
              { navn: "Offset", fra: 1, til: 0, rolle: "mål", verdi: "2 bit" },
            ]} />
            <Svarliste rader={[
              { felt: "Tag", verdi: "17 bit (de mest signifikante)" },
              { felt: "Indeks", verdi: "13 bit" },
              { felt: "Offset", verdi: "2 bit" },
            ]} />
          </>
        }
      />

      <EksamenKort
        sett="H24"
        del="5.3"
        tittel="Gjennomsnittlig minneaksesstid med to nivåer"
        poeng={4}
        bankId="h24-5.3"
        oppgave={<p>Hurtigbufferet i forrige oppgave integreres som nivå-1 hurtigbuffer i datamaskinen. Det gir en treffrate på 80% for Program A og en trefflatens på 1 klokkesykel. Det tar imidlertid 100 klokkesykler å aksessere minnet, så du foreslår å legge til et nivå-2 hurtigbuffer med 60% treffrate for Program A og 10 klokkesykler trefflatens. Estimer den gjennomsnittlige minneaksesstiden til din løsning. (4p)</p>}
        finne={<p>Gjennomsnittlig minnelatens. Hver aksess må gjennom nivå-1, og de som bommer må også legge til latensen for nivå-2 og minnet.</p>}
        kildenote={<>Følger løsningsforslaget. Det er feil å ikke legge sammen latensene etter hvert som vi går nedover i hierarkiet (0 poeng). Ellers trekkes 1 poeng per regnefeil.</>}
        steg={
          <Losning>
            <Steg tittel="Formel" hvorfor="Hver minneforespørsel ser en latens som avhenger av hvor den treffer. Vi vekter hver latens med hvor ofte den skjer.">
              <p>Gjennomsnitt = 0,8 · 1 + 0,2 · 0,6 · (1 + 10) + 0,2 · 0,4 · (1 + 10 + 100)</p>
            </Steg>
            <Steg tittel="Regn ut" hvorfor="Vi bruker tallene fra oppgaven.">
              <p>0,8 · 1 = 0,8</p>
              <p>0,2 · 0,6 · 11 = 1,32</p>
              <p>0,2 · 0,4 · 111 = 8,88</p>
              <p>Summen: 0,8 + 1,32 + 8,88 = <Verdi rolle="verdi">11,0 klokkesykler</Verdi></p>
            </Steg>
          </Losning>
        }
        svar={<p>Gjennomsnittlig minneaksesstid er <strong>11,0 klokkesykler</strong>.</p>}
      />

      <EksamenKort
        sett="H24"
        del="5.4"
        tittel="Speed-up med to nivåer"
        poeng={4}
        bankId="h24-5.4"
        oppgave={<p>Sjefen din er fortsatt ikke overbevist om at det er lurt å legge til et nivå-2 hurtigbuffer i arkitekturen. Du finner ut at Program A bruker 30% av kjøretiden sin til å vente på minnet. Hvilken ytelsesforbedring («speed-up») forventer du Program A vil få med din løsning (to nivåer med hurtigbuffer) sammenliknet med sjefens løsning (ett nivå med hurtigbuffer)? (4p)</p>}
        finne={<p>Hvor mye raskere minnet blir, og hvordan det påvirker den totale kjøretiden (Amdahls lov).</p>}
        kildenote={<>Følger løsningsforslaget. Det gis inntil 2 poeng for forholdet mellom minneaksesstidene og inntil 2 poeng for speed-up med Amdahls lov.</>}
        steg={
          <Losning>
            <Steg tittel="Minnelatens med ett nivå" hvorfor="Sjefens løsning har ingen nivå-2. Bommene går direkte til minnet på 100 klokkesykler.">
              <p>0,8 · 1 + 0,2 · (100 + 1) = 0,8 + 20,2 = <Verdi rolle="verdi">21</Verdi></p>
            </Steg>
            <Steg tittel="Forholdet" hvorfor="Forholdet mellom de to minneaksesstidene gir hvor mye minnedelen blir raskere.">
              <p>11 / 21 = <Verdi rolle="mål">0,52</Verdi></p>
            </Steg>
            <Steg tittel="Amdahls lov" hvorfor="70% av kjøretiden er uendret, og bare de 30% som venter på minnet blir raskere.">
              <p>Hvis kjøretiden er 10 s: 7 s uendret, og 3 · 0,52 = 1,56 s for minnedelen. Ny kjøretid: 7 + 1,56 = 8,56 s.</p>
              <p>Speed-up = 10 / 8,56 = <Verdi rolle="verdi">1,17</Verdi></p>
              <SeEtter>at 1,17 er avrundet. Med uavrundede tall får vi også 1,17.</SeEtter>
            </Steg>
          </Losning>
        }
        svar={<p>Speed-up er ca. <strong>1,17</strong>.</p>}
      />

      <EksamenKort
        sett="H24"
        del="5.5"
        tittel="Virtuelt minne og TLB"
        poeng={5}
        bankId="h24-5.5"
        oppgave={<p>Hva er virtuelt minne? Nevn en fordel med virtuelt minne og forklar kort hvordan datamaskiner får adresseoversettelse til å gå fort. (5p)</p>}
        finne={<p>Hva virtuelt minne er, én fordel, og hvordan oversettelsen gjøres raskt.</p>}
        kunne={["Virtuelt minne skiller adresser i programmet fra fysiske adresser", "TLB er et hurtigbuffer for adressetilordninger"]}
        kildenote={<>Følger løsningsforslaget. Det gis inntil 2 poeng for fordelen og inntil 3 poeng for TLB. Det er ikke så farlig om kandidaten ikke kjenner navnet, så lenge hen kan beskrive hva enheten gjør.</>}
        steg={
          <Losning>
            <Steg tittel="Hva virtuelt minne er" hvorfor="Virtuelle adresser frikobles fra fysiske adresser.">
              <p>Programmet ser virtuelle adresser. Maskinvaren oversetter dem til fysiske adresser.</p>
            </Steg>
            <Steg tittel="Fordel: beskyttelse" hvorfor="Hvert program får sitt eget adresserom, så programmer ikke kan lese eller skrive hverandres minne.">
              <p>Protection og isolasjon mellom programmer som kjører på samme maskin.</p>
            </Steg>
            <Steg tittel="Rask oversettelse" hvorfor="Maskinvaren må sjekke at adressen er lov før minneoperasjonen. Det gjøres nær prosessorkjernen, og må gå raskt.">
              <p>Et <strong>TLB</strong> (Translation Lookaside Buffer) lagrer nylige adressetilordninger, slik at oversettelsen ikke må gå gjennom sidetabellen hver gang.</p>
            </Steg>
          </Losning>
        }
        svar={<p>Virtuelt minne frikobler program-adresser fra fysiske adresser. En fordel er isolasjon mellom programmer. En TLB lagrer adressetilordninger, så oversettelsen går raskt.</p>}
      />
    </OppgaveGruppe>
  );
}
