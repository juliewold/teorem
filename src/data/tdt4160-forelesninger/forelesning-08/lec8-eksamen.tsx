import { Eksamenskort, LosningSteg, Steg as LosningSteglinje } from "../shared/eksamenskort";
import { Diagram, Tegnforklaring } from "./lec8-visuelt";
import { D23_PROGRAM, D23_START, K25_PROGRAM, K26_PROGRAM, K26_START, kjør, simuler } from "./lec8-logikk";

// Eksamenskortene i forelesning 8. Oppgavene er parafraser og merkes som det i Eksamenskort. Alle tall kommer fra
// lec8-logikk.ts, som er testet mot eksamensfasitene (K26, K25 og 23D) i tests/tdt4160-forelesning-8.test.mjs.

const K26_VID = simuler(kjør(K26_PROGRAM, K26_START), { modus: "videresending", lesing: "ID", prediksjon: "ikke-tatt" });
const K25_INGEN = simuler(kjør(K25_PROGRAM, {}), { modus: "ingen", lesing: "ID" });
const K26_UTEN = simuler(kjør(K26_PROGRAM, K26_START), { modus: "ingen", lesing: "ID", prediksjon: "ikke-tatt" });
const D23_STANS = simuler(kjør(D23_PROGRAM, D23_START), { modus: "stans", lesing: "ID" });
const D23_VID = simuler(kjør(D23_PROGRAM, D23_START), { modus: "videresending", lesing: "ID" });

function Program({ linjer }: { linjer: string[] }) {
  return (
    <ol className="t4160-f8-program">
      {linjer.map((l, i) => <li key={i}><code>I{i + 1}</code> {l}</li>)}
    </ol>
  );
}

// ---- K25 3: sykler og verdier uten videresending ----

export function EksamenK25Verdier() {
  const sluttX3 = K25_INGEN.endeligeVerdier[3];
  const sluttX5 = K25_INGEN.endeligeVerdier[5];
  return (
    <Eksamenskort
      kilde="K25 3.1–3.3 · Samlebånd uten farehåndtering"
      oppgave={
        <>
          <p>Programmet under kjøres på en fem-stegs samlebåndsprosessor som ikke har videresending og ikke stanser. Registrene starter som 0.</p>
          <Program linjer={K25_PROGRAM.map(p => p.tekst)} />
          <p>Hvor mange sykler bruker programmet? Hva er verdiene i x3 og x5 når programmet er ferdig? Forklar hvorfor verdien i x5 er den den er.</p>
        </>
      }
      gitt={["programmet over", "fem steg: IF, ID, EX, MEM og WB", "ingen videresending og ingen stans"]}
      kunne={["n + 4 sykler uten farer", "at registerfila skriver før den leser i samme sykel", "når en verdi er skrevet, og når den er for sent"]}
      finne={<p>Antall sykler, verdien i x3 og x5, og en forklaring av hvorfor x5 er feil.</p>}
      losning={
        <LosningSteg>
          <LosningSteglinje tittel="Sykler: n + 4" hvorfor="Uten farer er det én instruksjon som fullføres per sykel etter oppstarten. Oppstarten er fire sykler.">
            <p>5 instruksjoner gir 5 + 4 = {K25_INGEN.sykler} sykler.</p>
          </LosningSteglinje>
          <LosningSteglinje tittel="x3 er 20" hvorfor="I4 leser x1 og x1 og skriver x3 = 20. Det er den siste skrivingen til x3, og den vinner til slutt.">
            <p>x3 = x1 + x1 = 10 + 10 = {sluttX3}.</p>
          </LosningSteglinje>
          <LosningSteglinje tittel="x5 er 11, og ikke 31" hvorfor="I5 leser x3 i ID før I4 har skrevet x3 i WB. Den får derfor den gamle verdien 0.">
            <p>I5 får x2 = 11 og x3 = 0, så x5 = 11 + 0 = {sluttX5}. Riktig verdi med videresending ville vært 11 + 20 = 31.</p>
          </LosningSteglinje>
        </LosningSteg>
      }
      svar={
        <>
          <p>Programmet bruker {K25_INGEN.sykler} sykler. Verdien i x3 er {sluttX3}. Verdien i x5 er {sluttX5}, fordi I5 leser x3 før I4 har skrevet den. Riktig verdi med videresending er 31.</p>
        </>
      }
    />
  );
}

// ---- K26 5: løkke med load-use og kontrollfare ----

export function EksamenK26Lokke() {
  return (
    <Eksamenskort
      kilde="K26 5.3–5.4 · Løkke på samlebåndet"
      oppgave={
        <>
          <p>Programmet under har en løkke som kjører fire ganger. Samlebåndet har videresending, stans for load-use og predict-not-taken. Det beregnes en sum i x8.</p>
          <Program linjer={K26_PROGRAM.map(p => p.tekst)} />
          <p>Hvor mange sykler bruker programmet? Hva er verdien i x8 når programmet er ferdig?</p>
        </>
      }
      gitt={["programmet over, med L2 som løkkestart", "videresending fra EX/MEM og MEM/WB", "stans for load-use", "beslutning om hopp i EX, predict-not-taken"]}
      kunne={["n + 4, og tillegget fra stans og kontrollfarer", "at lw er klar i MEM/WB og ikke i EX", "to tapte sykler per tatt hopp med predict-not-taken"]}
      finne={<p>Antall sykler og verdien i x8.</p>}
      losning={
        <LosningSteg>
          <LosningSteglinje tittel="Start med n + 4" hvorfor="Hver utført instruksjon bidrar med én sykel, og oppstarten er fire sykler. Løkka utfører 21 instruksjoner, så vi starter med 21 + 4 = 25.">
            <p>Ideelt: 21 + 4 = 25 sykler.</p>
          </LosningSteglinje>
          <LosningSteglinje tittel="Legg til én stans per iterasjon" hvorfor="L4 bruker x7 fra L3, som er lw. Verdien er klar først i MEM/WB, og L4 må vente én sykel. Det skjer i hver av de fire iterasjonene.">
            <p>4 stanssykler: {K26_VID.stallSum}.</p>
          </LosningSteglinje>
          <LosningSteglinje tittel="Legg til to tapte sykler per tatt hopp" hvorfor="bne i L6 er tatt tre ganger, og predict-not-taken tømmer de to neste instruksjonene hver gang. Den fjerde gangen er grenen ikke tatt, og den koster ingenting.">
            <p>3 tatte hopp × 2 = 6 tapte sykler.</p>
          </LosningSteglinje>
          <LosningSteglinje tittel="Summen" hvorfor="De tre tilleggene legges til grunnsummen. Med alle tre får vi 35 sykler.">
            <p>25 + 4 + 6 = {K26_VID.sykler} sykler.</p>
          </LosningSteglinje>
          <LosningSteglinje tittel="Verdien i x8" hvorfor="x8 summerer x7 i hver iterasjon. x7 er 16, 14, 4 og 8, og summen er 42. Med stans alene blir x8 også 42, men programmet tar 40 sykler. Uten noen håndtering blir x8 feil.">
            <p>x8 = 16 + 14 + 4 + 8 = {K26_VID.endeligeVerdier[8]}. Uten farehåndtering får vi {K26_UTEN.endeligeVerdier[8]}, fordi L4 leser x7 før lw er ferdig.</p>
          </LosningSteglinje>
        </LosningSteg>
      }
      svar={<p>Programmet bruker {K26_VID.sykler} sykler. Verdien i x8 er {K26_VID.endeligeVerdier[8]}.</p>}
    />
  );
}

// ---- 23D 4: tidsdiagram for 4b og 4c ----

export function EksamenD23Diagram() {
  return (
    <Eksamenskort
      kilde="23D 4b og 4c · Samlebåndsdiagram"
      del="Del b og c"
      oppgave={
        <>
          <p>Programmet under kjøres på et fem-stegs samlebånd. Tegn tidsdiagrammet for hver av de to variantene, og finn antall sykler.</p>
          <Program linjer={D23_PROGRAM.map(p => p.tekst)} />
          <p><strong>b)</strong> Samlebåndet har ingen videresending, og en hazard detection-enhet stanser ved behov.</p>
          <p><strong>c)</strong> Samlebåndet har full videresending, og stans bare for load-use.</p>
        </>
      }
      merk={<p>Oppgaveteksten finnes i to språkversjoner, og de nevner ulikt antall steg. Her følger vi 5-stegs-samlebåndet, som resten av forelesningen gjør.</p>}
      gitt={["programmet over", "fem steg", "registerverdiene i oppgaven"]}
      kunne={["hvordan stans og boble ser ut i diagrammet", "at videresending fjerner alle stanser unntatt load-use"]}
      finne={<p>Tidsdiagrammet for b og c, og antall sykler i hver.</p>}
      losning={
        <LosningSteg>
          <LosningSteglinje tittel="Del b: stans uten videresending" hvorfor="I2 og I3 leser x14 fra I1 for tidlig. I4 leser x6 fra lw i I3, og lw er klar først i MEM/WB. Hazard detection stanser i ID til verdien er skrevet.">
            <Diagram sim={D23_STANS} etikett="23D 4b, samlebåndsdiagram" />
            <p>{D23_STANS.sykler} sykler. Stanssyklene er markert med S.</p>
          </LosningSteglinje>
          <LosningSteglinje tittel="Del c: videresending" hvorfor="Resultatene kan videresendes fra EX/MEM og MEM/WB. Bare lw som gir verdien til sub må stanse én sykel.">
            <Diagram sim={D23_VID} etikett="23D 4c, samlebåndsdiagram" />
            <Tegnforklaring />
            <p>{D23_VID.sykler} sykler med én stans.</p>
          </LosningSteglinje>
        </LosningSteg>
      }
      svar={<p>Del b tar {D23_STANS.sykler} sykler. Del c tar {D23_VID.sykler} sykler.</p>}
    />
  );
}
