import { AnnotertFigur, BitFelt, SeEtter, Verdi, type FigurTrinn } from "../felles/figurer";
import { HurtigbufferOppslag } from "../felles/minneoppslag";
import { FIGURFARGE as F } from "../felles/figurfarger";
import { K26Kort, Losning, OppgaveGruppe, Steg, Svarliste } from "../felles/kort";
import { amat, hurtigbufferKapasitet } from "./k26-logikk";

// Oppgave 6: hurtigbuffer og minne. Tallene er regnet ut fra funksjonene i eks-logikk.
// Bitfeltene i adresseformatfiguren (1594 × 148). Kolonnene er tag (31–14), indeks (13–5) og offset (4–0).
const ADRESSEFORMAT_TRINN: FigurTrinn[] = [
  {
    tittel: "Offset: 5 bit gir 32 byte per blokk",
    forklaring: "De 5 minst signifikante bitene, bit 4 til 0, velger byte inni blokka. 2⁵ = 32 byte per blokk.",
    markeringer: [{ form: "boks", x: 1333, y: 28, w: 240, h: 94, farge: F.gronn }],
  },
  {
    tittel: "Indeks: 9 bit gir 512 sett",
    forklaring: "Bit 13 til 5 velger sett. 2⁹ = 512 sett. Hvert sett har 2 blokker, fordi buffer er 2-veis.",
    markeringer: [{ form: "boks", x: 893, y: 28, w: 431, h: 94, farge: F.blaa }],
  },
  {
    tittel: "Tag: 18 bit avgjør treff",
    forklaring: "Bit 31 til 14 lagres som tag. Tagen sammenlignes med adressen for å avgjøre om riktig blokk ligger i buffer.",
    markeringer: [{ form: "boks", x: 24, y: 28, w: 861, h: 94, farge: F.lilla }],
  },
];

const MEDTID = amat({ l1Latens: 2, l1Treff: 0.9, l2Latens: 15, l2Treff: 0.5, minneLatens: 50 });
const KAPASITET = hurtigbufferKapasitet({ offsetBit: 5, indeksBit: 9, veier: 2 });

export function K26Oppgave6() {
  return (
    <OppgaveGruppe sett="K26" nummer={6} tittel="Hurtigbuffer og minne">
      <K26Kort
        del="6.1"
        bankId="k26-6.1"
        tittel="Gjennomsnittlig minneaksesstid"
        poeng={2}
        oppgave={
          <>
            <table className="eks-tabell-liten">
              <thead>
                <tr><th scope="col">Enhet</th><th scope="col">Latens (klokkesykler)</th><th scope="col">Treffrate</th></tr>
              </thead>
              <tbody>
                <tr><td>Nivå 1 hurtigbuffer</td><td>2</td><td>90%</td></tr>
                <tr><td>Nivå 2 hurtigbuffer</td><td>15</td><td>50%</td></tr>
                <tr><td>Minnet</td><td>50</td><td>-</td></tr>
              </tbody>
            </table>
            <p>Hva blir gjennomsnittlig minneaksesstid for systemet beskrevet i tabellen over?</p>
            <p><strong>Svar:</strong> ______ klokkesykler.</p>
          </>
        }
        finne={<p>Gjennomsnittlig tid for én minneaksess, når treffratene er gitt.</p>}
        kunne={["Gjennomsnittlig minneaksesstid (AMAT) i to nivåer"]}
        kildenote={<>Følger løsningsforslaget. Løsningsforslaget bruker den samme konvensjonen om kumulative latenser, og vi har forklart den eksplisitt.</>}
        steg={
          <Losning>
            <Steg tittel="Formelen" hvorfor="Hver aksess starter med nivå 1. Bare hvis den bommer, må vi se i nivå 2, og bare hvis den også bommer der, går den til minnet.">
              <p>AMAT = treff-latens L1 + bomrate L1 · (latens L2 + bomrate L2 · latens minne)</p>
            </Steg>
            <Steg tittel="Sett inn tallene" hvorfor="Latensene i tabellen er per enhet. Når vi går videre til nivå 2 og minnet, må vi legge til også oppslagene før dem.">
              <p>AMAT = 2 + 0,1 · (15 + 0,5 · 50) = 2 + 0,1 · 40 = <Verdi rolle="verdi">{MEDTID}</Verdi></p>
            </Steg>
          </Losning>
        }
        svar={<p><strong>{MEDTID}</strong> klokkesykler.</p>}
      />

      <K26Kort
        del="6.2"
        bankId="k26-6.2"
        tittel="Forklar treffratene"
        poeng={4}
        oppgave={
          <p>Forklar hvordan du kom frem til svaret i oppgave 6.1.</p>
        }
        finne={<p>Hvor stor andel av aksessene som treffer på hvert nivå, og hva hver gruppe koster.</p>}
        kildenote={<>Følger løsningsforslaget. Løsningsforslaget bruker de samme andelene (90 %, 5 % og 5 %).</>}
        steg={
          <Losning>
            <Steg tittel="Nivå 1 treffer 90 %" hvorfor="90 % av aksessene er ferdige etter ett oppslag i nivå 1, som koster 2 sykler.">
              <p><Verdi rolle="verdi">0,9 · 2 = 1,8</Verdi></p>
            </Steg>
            <Steg tittel="Nivå 2 treffer halvparten av resten" hvorfor="De 10 % som bommer i nivå 1, leter i nivå 2. Der treffer halvparten, altså 5 % av alle aksessene. Den koster 2 + 15 = 17 sykler, fordi vi først har sjekket nivå 1.">
              <p>Andelen er <Verdi rolle="minne">0,10 · 0,50 = 0,05</Verdi> av alle aksessene, og bidraget er 0,05 · 17 = 0,85</p>
            </Steg>
            <Steg tittel="Minnet får resten" hvorfor="De siste 5 % bommer i begge nivåene, og går til minnet. Da har de betalt alle tre latensene: 2 + 15 + 50 = 67 sykler.">
              <p><Verdi rolle="minne">0,05</Verdi> · 67 = 3,35</p>
            </Steg>
            <Steg tittel="Legg sammen" hvorfor="Hver gruppe bidrar med sin andel av aksessene, så vi summerer produktene.">
              <p>1,8 + 0,85 + 3,35 = <strong>6</strong> klokkesykler</p>
              <SeEtter>at 90 % + 5 % + 5 % = 100 %. Ingen aksess er glemt.</SeEtter>
            </Steg>
          </Losning>
        }
        svar={<p>90 % treffer i nivå 1 (2 sykler), 5 % treffer i nivå 2 (17 sykler), og 5 % går til minnet (67 sykler). Gjennomsnittet er <strong>6</strong> klokkesykler.</p>}
      />

      <K26Kort
        del="6.3"
        bankId="k26-6.3"
        tittel="Størrelsen på hurtigbufferet"
        poeng={2}
        oppgave={
          <>
            <AnnotertFigur
              fil="eksamen-k26/k26-6-adresseformat.png"
              alt="Adresseformat på 32 bit: tag er bit 31 til 14, indeks er bit 13 til 5, og offset er bit 4 til 0"
              tekst={<>Adresseformatet fra oppgavesettet. Tallene er bitposisjoner.</>}
              bredde={1594}
              hoyde={148}
              trinn={ADRESSEFORMAT_TRINN}
            />
            <p>Ett to-veis settassosiativt hurtigbuffer har adresseformatet over. Hvor stort er hurtigbufferet?</p>
            <p><strong>Svar:</strong> ______ KiB.</p>
          </>
        }
        finne={<p>Hvor mange byte hurtigbufferen har til data, ikke til tagger.</p>}
        kildenote={<>Følger løsningsforslaget. Vi regner bare data, ikke tagger og statusbit.</>}
        steg={
          <Losning>
            <Steg tittel="Offset gir blokkstørrelsen" hvorfor="Offset er 5 bit. Minnet er byteadresserbart, så én blokk er 2⁵ = 32 byte.">
              <p>5 bit offset → 2⁵ = <Verdi rolle="verdi">32 byte per blokk</Verdi></p>
            </Steg>
            <Steg tittel="Indeks gir antall sett" hvorfor="Indeks er 9 bit, og hver indeksverdi peker ut ett sett.">
              <p>9 bit indeks → 2⁹ = <Verdi rolle="tilstand">512 sett</Verdi></p>
            </Steg>
            <Steg tittel="To veier gir to blokker per sett" hvorfor="Et to-veis settassosiativt buffer har to blokker i hvert sett. Kapasiteten er antall sett · veier · blokkstørrelse.">
              <p>512 · 2 · 32 = 32 768 byte = <Verdi rolle="minne">32 KiB</Verdi></p>
            </Steg>
          </Losning>
        }
        svar={<p><strong>32</strong> KiB.</p>}
      />

      <K26Kort
        del="6.4"
        bankId="k26-6.4"
        tittel="Forklar kapasiteten"
        poeng={4}
        oppgave={
          <p>Forklar hvordan du kom frem til svaret i oppgave 6.3.</p>
        }
        finne={<p>Hva hvert felt i adressen betyr, og hvordan feltene gir kapasiteten.</p>}
        kunne={["Potenser av 2 i bit og byte", "Byte, KiB og tallet 1024"]}
        kildenote={<>Følger løsningsforslaget. Vi har laget en figur for bitfeltene og lagt til hva hvert felt sier om hurtigbufferet.</>}
        steg={
          <Losning>
            <Steg tittel="Et oppslag, steg for steg" hvorfor="Vi gjennomgår hva som skjer med én adresse i dette hurtigbufferet. Adressen og de lagrede tagene er eksempeltall, og de er våre egne.">
              <HurtigbufferOppslag adresse={0x0001a6c8} offsetBits={5} indeksBits={9} lagredeTagger={[11, 6]} />
            </Steg>
            <Steg tittel="Les adressefeltene" hvorfor="Adressen deles i tre felt. Offset velger byte i blokken, indeks velger sett, og tag avgjør om riktig blokk ligger i hurtigbufferet.">
              <BitFelt tittel="Adresseformat, 32 bit" felter={[
                { navn: "tag", fra: 31, til: 14, rolle: "tilstand", verdi: "18 bit", merke: "avgjør treff" },
                { navn: "indeks", fra: 13, til: 5, rolle: "kilde", verdi: "9 bit", merke: "velger sett" },
                { navn: "offset", fra: 4, til: 0, rolle: "verdi", verdi: "5 bit", merke: "byte i blokk" },
              ]} />
            </Steg>
            <Steg tittel="Blokkstørrelsen" hvorfor="Offset-feltet har 5 bit, så blokken inneholder 2⁵ = 32 byte.">
              <p>2<sup>5</sup> = 32 byte</p>
            </Steg>
            <Steg tittel="Antall sett" hvorfor="Indeksfeltet har 9 bit, og hver mulig indeksverdi gir ett sett. Det er 2⁹ = 512 sett.">
              <p>2<sup>9</sup> = 512 sett</p>
            </Steg>
            <Steg tittel="Kapasiteten" hvorfor="To-veis settassosiativ betyr at hvert sett har to blokker. Vi ganger alle tre tallene og gjør om til KiB.">
              <p>512 sett · 2 veier · 32 byte = 32 768 byte</p>
              <p>32 768 / 1024 = <strong>32 KiB</strong></p>
            </Steg>
          </Losning>
        }
        svar={
          <Svarliste rader={[
            { felt: "offset", verdi: "5 bit → 32 byte per blokk" },
            { felt: "indeks", verdi: "9 bit → 512 sett" },
            { felt: "kapasitet", verdi: `512 · 2 · 32 byte = ${KAPASITET.kiB} KiB` },
          ]} />
        }
      />
    </OppgaveGruppe>
  );
}
