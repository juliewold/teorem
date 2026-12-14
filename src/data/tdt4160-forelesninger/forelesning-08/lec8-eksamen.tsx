import { type ReactNode } from "react";
import { LosningSteg, Steg as LosningSteglinje } from "../shared/eksamenskort";
import { Oppgavekort } from "../shared/oppgavekort";
import { Diagram, Tegnforklaring } from "./lec8-visuelt";
import { RegisterOversikt, Utfylling } from "./lec8-interaktiv";
import {
  D23_PROGRAM, D23_START, D24_LOOP_START, D24_PROGRAM, D25_63_PROGRAM, D25_63_START, K22_RISCV_PROGRAM, K22_START,
  K24_PROGRAM, K25_PROGRAM, K26_PROGRAM, K26_START, kjør, simuler, statiskeAvhengigheter,
} from "./lec8-logikk";

// Eksamensoppgavene i forelesning 8. Oppgavene er parafraser og merkes som det i Oppgavekort. Hver oppgave er et
// sammenleggbart oppgavekort, lukket som standard, slik som i forelesning 1–7. Alle tall kommer fra
// lec8-logikk.ts, som er testet mot eksamensfasitene (K26, K25 og 23D) i tests/tdt4160-forelesning-8.test.mjs.

const K26_VID = simuler(kjør(K26_PROGRAM, K26_START), { modus: "videresending", lesing: "ID", prediksjon: "ikke-tatt" });
const K25_INGEN = simuler(kjør(K25_PROGRAM, {}), { modus: "ingen", lesing: "ID" });
const K26_UTEN = simuler(kjør(K26_PROGRAM, K26_START), { modus: "ingen", lesing: "ID", prediksjon: "ikke-tatt" });
const D23_STANS = simuler(kjør(D23_PROGRAM, D23_START), { modus: "stans", lesing: "ID" });
const D23_VID = simuler(kjør(D23_PROGRAM, D23_START), { modus: "videresending", lesing: "ID" });
const K26_BYTTET = [...K26_PROGRAM];
[K26_BYTTET[2], K26_BYTTET[3]] = [K26_BYTTET[3], K26_BYTTET[2]];
const K26_BYTTET_SIM = simuler(kjør(K26_BYTTET, K26_START), { modus: "videresending", lesing: "ID", prediksjon: "ikke-tatt" });
const K24_STANS = simuler(kjør(K24_PROGRAM, {}), { modus: "stans", lesing: "ID" });
const K24_VID = simuler(kjør(K24_PROGRAM, {}), { modus: "videresending", lesing: "ID" });
const K24_INGEN = simuler(kjør(K24_PROGRAM, {}), { modus: "ingen", lesing: "ID" });
const D24_VID = simuler(kjør(D24_PROGRAM, {}), { modus: "videresending", lesing: "ID" });
const D25_VID = simuler(kjør(D25_63_PROGRAM, D25_63_START), { modus: "videresending", lesing: "ID" });
const K22_STANS = simuler(kjør(K22_RISCV_PROGRAM, K22_START), { modus: "stans", lesing: "EX" });

// Felles oppsett for oppgavene: oppgaven, det som er gitt og hva du må kunne står øverst i kortet.
function Eksamen({ kilde, tittel, del, type, merke, oppgave, gitt = [], kunne = [], finne, merk, losning, svar }: {
  kilde: string;
  tittel: string;
  del?: string;
  type?: "eksamen" | "illustrasjon";
  merke?: string;
  oppgave: ReactNode;
  gitt?: string[];
  kunne?: string[];
  finne?: ReactNode;
  merk?: ReactNode;
  losning: ReactNode;
  svar: ReactNode;
}) {
  return (
    <Oppgavekort
      kilde={del ? `${kilde} · ${del}` : kilde}
      tittel={tittel}
      type={type}
      merke={merke}
      kunne={kunne}
      oppgave={<>
        {oppgave}
        {finne && <div className="t4160-merk"><strong>Finn:</strong> {finne}</div>}
        {gitt.length > 0 && <p className="t4160-merk">Gitt: {gitt.join(" · ")}.</p>}
        {merk}
      </>}
      losning={losning}
      svar={svar}
    />
  );
}

// Prosentvis ytelsesforbedring i norsk skrivemåte: (gammel / ny − 1) · 100.
function prosent(gammel: number, ny: number): string {
  return ((gammel / ny - 1) * 100).toFixed(1).replace(".", ",");
}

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
    <Eksamen
      kilde="K25 3.1–3.3 · Samlebånd uten farehåndtering"
      tittel="Verdier uten videresending"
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
          <LosningSteglinje tittel="x5 er 11, og ikke 31" hvorfor="I5 leser x3 i ID før I4 har skrevet x3 i WB. I3 har heller ikke skrevet x3 ennå, så den gamle verdien er 0.">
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
    <Eksamen
      kilde="K26 5.3–5.4 · Løkke på samlebåndet"
      tittel="Løkke med stans og hopp"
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
          <LosningSteglinje tittel="Verdien i x8" hvorfor="x8 summerer x7 i hver iterasjon. x7 er 16, 14, 4 og 8, og summen er 42. Med videresending og stans blir x8 også 42. Uten noen håndtering blir x8 feil.">
            <p>x8 = 16 + 14 + 4 + 8 = {K26_VID.endeligeVerdier[8]}. Uten farehåndtering blir x8 feil, {K26_UTEN.endeligeVerdier[8]}, fordi L4 leser x7 før lw er ferdig.</p>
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
    <Eksamen
      kilde="23D 4b og 4c · Samlebåndsdiagram"
      tittel="Samlebåndsdiagram med og uten videresending"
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


// ---- K26 5.5: optimalisering og ytelsesforbedring ----

export function EksamenK26Optimalisering() {
  const base = K26_VID.sykler;
  const tatteHopp = K26_VID.flush / 2;
  const bytte = K26_BYTTET_SIM.sykler;
  const komparator = base - tatteHopp;
  const kombinert = base - (base - bytte) - tatteHopp;
  return (
    <Eksamen
      kilde="K26 5.5 · Optimalisering"
      tittel="Forbedre løkka"
      oppgave={
        <>
          <p>Foreslå en optimalisering som reduserer kjøretiden for programmet i oppgave 5.3. Begrunn hvorfor ytelsen vil øke, og estimer ytelsesforbedringen i prosent.</p>
          <Program linjer={K26_PROGRAM.map(p => p.tekst)} />
        </>
      }
      merk={<p>Oppgaven ber om én optimalisering. Her vises tre alternativer for å se hvordan tallene henger sammen.</p>}
      gitt={["kjøretid på 35 sykler fra 5.3", "bne tar hoppet i tre av fire iterasjoner", "videresending og stans for load-use"]}
      kunne={["hvordan én endring i programmet flytter instruksjonene", "hvordan en mindre hoppstraff gir færre tapte sykler", "forskjellen på redusert kjøretid og ytelsesforbedring"]}
      finne={<p>Ny kjøretid og ytelsesforbedring i prosent for minst ett forslag.</p>}
      losning={
        <LosningSteg>
          <LosningSteglinje tittel="Alternativ 1: bytt add-linjene L4 og L5" hvorfor="L4 og L5 leser ikke hverandres resultat, så de kan bytte plass. Når L5 kommer mellom lw x7 og add x8, får lw-verdien tid til å bli klar, og L4 slipper stansen. Det sparer én sykel i hver iterasjon.">
            <p>Ny kjøretid: {base} − 4 = {bytte} sykler. Ytelsesforbedring: ({base}/{bytte}) − 1 = {prosent(base, bytte)} %.</p>
          </LosningSteglinje>
          <LosningSteglinje tittel="Alternativ 2: komparator i ID" hvorfor="Når hopp beslutes i ID i stedet for EX, tømmes bare én instruksjon per tatt hopp, i stedet for to. Løkka hopper tre ganger, så vi sparer tre sykler.">
            <p>Ny kjøretid: {base} − 3 = {komparator} sykler. Ytelsesforbedring: ({base}/{komparator}) − 1 = {prosent(base, komparator)} %.</p>
          </LosningSteglinje>
          <LosningSteglinje tittel="Alternativ 1 og 2 kombinert" hvorfor="Endringene er uavhengige av hverandre, så sparte sykler legges sammen.">
            <p>Ny kjøretid: {base} − 4 − 3 = {kombinert} sykler. Ytelsesforbedring: ({base}/{kombinert}) − 1 = {prosent(base, kombinert)} %.</p>
          </LosningSteglinje>
          <LosningSteglinje tittel="Reduksjon i kjøretid er ikke det samme som ytelsesforbedring" hvorfor="Prosentvis reduksjon i tid er regnet mot den gamle tiden. Ytelsesforbedring er regnet som forholdet mellom gammel og ny tid, og det gir et høyere tall.">
            <p>Alternativ 1 gir {((base - bytte) / base * 100).toFixed(1).replace(".", ",")} % kortere kjøretid, men {prosent(base, bytte)} % ytelsesforbedring.</p>
          </LosningSteglinje>
        </LosningSteg>
      }
      svar={<p>Byttet av L4 og L5 gir {bytte} sykler og {prosent(base, bytte)} % ytelsesforbedring. Kombinert med komparator i ID blir det {kombinert} sykler, eller {prosent(base, kombinert)} %.</p>}
    />
  );
}

// ---- K25 3.4 og 3.5: forklaring av videresendingsenheten og faredeteksjonsenheten ----

export function EksamenK25Videresending() {
  return (
    <Eksamen
      kilde="K25 3.4 · Videresendingsenheten"
      tittel="Hvordan videresendingsenheten virker"
      oppgave={<p>Forklar hvordan videresendingsenheten («Forwarding unit») virker.</p>}
      gitt={["samlebånd med EX/MEM- og MEM/WB-registre", "registrene Rs1, Rs2 og Rd i de to registrene", "RegWrite-signalet"]}
      kunne={["hvilke registre enheten sammenligner", "hvilken kilde som velges for hver operand", "hvorfor EX/MEM har prioritet"]}
      finne={<p>En forklaring av sammenligningene og valget av kilde for ALU-multiplekserne.</p>}
      losning={
        <LosningSteg>
          <LosningSteglinje tittel="Sammenlign kildene med destinasjonene" hvorfor="En instruksjon i EX kan trenge en verdi som en tidligere instruksjon ennå ikke har skrevet til registerfila.">
            <p>Enheten sammenligner Rs1 og Rs2 i ID/EX med Rd i EX/MEM og i MEM/WB. Det gjøres bare når RegWrite er satt og Rd ikke er x0.</p>
          </LosningSteglinje>
          <LosningSteglinje tittel="Velg kilde for hver operand" hvorfor="Multiplekserne velger verdien fra det nyeste registeret som skal skrive til kilderegisteret.">
            <p>ForwardA = 10 hvis EX/MEM skriver til Rs1, 01 hvis MEM/WB skriver til Rs1, og 00 hvis verdien kommer fra registerfila. ForwardB er tilsvarende for Rs2.</p>
          </LosningSteglinje>
          <LosningSteglinje tittel="EX/MEM har prioritet" hvorfor="Hvis både EX/MEM og MEM/WB skriver til samme register, er EX/MEM den nyeste instruksjonen, og den må vinne.">
            <p>Når begge er like, velges EX/MEM, fordi det er den siste skrivingen før instruksjonen i EX.</p>
          </LosningSteglinje>
        </LosningSteg>
      }
      svar={<p>Videresendingsenheten sammenligner Rs1 og Rs2 i ID/EX med Rd i EX/MEM og MEM/WB, og velger den nyeste verdien. EX/MEM har prioritet over MEM/WB.</p>}
    />
  );
}

export function EksamenK25Faredeteksjon() {
  return (
    <Eksamen
      kilde="K25 3.5 · Faredeteksjonsenheten"
      tittel="Hvordan faredeteksjonsenheten virker"
      oppgave={<p>Forklar hvordan faredeteksjonsenheten («Hazard detection unit») virker.</p>}
      gitt={["lw i ID/EX", "Rs1 og Rs2 i IF/ID", "stans for load-use"]}
      kunne={["når en stans er nødvendig", "hvilke signaler som holdes igjen", "hvordan en boble settes inn"]}
      finne={<p>Forklaring av når faredeteksjonsenheten stanser, og hva den gjør.</p>}
      losning={
        <LosningSteg>
          <LosningSteglinje tittel="Finn når en stans er nødvendig" hvorfor="En lw gir verdien først i MEM. En instruksjon som bruker verdien rett etter, kan ikke få den videresendt i tide.">
            <p>Enheten stanser når ID/EX.MemRead er satt og Rd i ID/EX er lik Rs1 eller Rs2 i IF/ID.</p>
          </LosningSteglinje>
          <LosningSteglinje tittel="Hold igjen IF og ID" hvorfor="Hvis PC og IF/ID får gå videre, hentes og dekodes neste instruksjon for tidlig.">
            <p>PCWrite = 0 og IF/IDWrite = 0, så PC og IF/ID holder verdien i én sykel.</p>
          </LosningSteglinje>
          <LosningSteglinje tittel="Sett inn en boble" hvorfor="EX skal ikke utføre noe nyttig i den syklusen, og signalene skal være som for en tom instruksjon.">
            <p>Kontrollsignalene i ID/EX settes til null, og det gir en boble. I sykelen etter kan verdien videresendes fra MEM/WB.</p>
          </LosningSteglinje>
        </LosningSteg>
      }
      svar={<p>Faredeteksjonsenheten stanser når en lw i ID/EX skriver til et register som den neste instruksjonen i IF/ID leser. Den holder PC og IF/ID, og setter kontrollsignalene i ID/EX til null.</p>}
    />
  );
}

// ---- D24 4.1–4.3: dataavhengigheter, datafare og videresending ----

export function EksamenD24Avhengigheter() {
  const avh = statiskeAvhengigheter(D24_PROGRAM, D24_LOOP_START);
  const uten = avh.filter(a => !a.sløyfe);
  const loop = avh.filter(a => a.sløyfe);
  const fmt = (a: { fra: string; til: string; reg: number }) => `x${a.reg}: ${a.fra} til ${a.til}`;
  return (
    <Eksamen
      kilde="D24 4.1–4.3 · Dataavhengigheter og farer"
      tittel="Avhengigheter i en løkke"
      oppgave={
        <>
          <p>Programmet under har en løkke som starter på linje 8.</p>
          <ol className="t4160-f8-program">
            {D24_PROGRAM.map(p => <li key={p.adresse}><code>{p.adresse}</code> {p.tekst}</li>)}
          </ol>
          <p><strong>4.1</strong> Hvilke dataavhengigheter er det? Oppgi dem med linjenumrene.</p>
          <p><strong>4.2</strong> Programmet kjøres på arkitekturen med videresending, men gir feil svar. Gi ett eksempel på en datafare som bidrar til feilen.</p>
          <p><strong>4.3</strong> Finn én datafare som videresendingsenheten kan håndtere, og én som den ikke kan håndtere alene, og forklar hvordan hver av dem løses.</p>
        </>
      }
      merk={<p>Dataavhengighet er en egenskap ved programmet. Fare er en avhengighet som gir feil resultat på en bestemt arkitektur.</p>}
      gitt={["programmet over", "løkka starter på linje 8", "fem-stegs samlebånd med videresending og stans for load-use"]}
      kunne={["å lese av avhengigheter mellom linjer", "å skille avhengighet, fare og løkkeavhengighet", "når lw gir verdien, og når videresending er nok"]}
      finne={<p>Avhengighetene (4.1), en datafare som gir feil svar (4.2), og én datafare hver for videresendingsenheten og faredeteksjonsenheten (4.3).</p>}
      losning={
        <LosningSteg>
          <LosningSteglinje tittel="Avhengigheter uten løkka" hvorfor="Hver les-operand får verdien fra den nyeste skrivingen i programrekkefølge.">
            <ul>{uten.map((a, i) => <li key={i}>{fmt(a)}</li>)}</ul>
          </LosningSteglinje>
          <LosningSteglinje tittel="Avhengigheter mellom iterasjonene" hvorfor="Konsumenten i løkka leser en verdi som produseres senere i løkka, i forrige iterasjon.">
            <ul>{loop.map((a, i) => <li key={i}>{fmt(a)}</li>)}</ul>
          </LosningSteglinje>
          <LosningSteglinje tittel="Datafare som gir feil svar" hvorfor="lui på linje 4 skriver x3, men lw på linje 8 leser x3 to instruksjoner senere. Uten videresending er verdien ikke skrevet til registerfila når lw leser den.">
            <p>lw på linje 8 er i EX når lui på linje 4 er i WB. lw bruker da en gammel x3, og adressen blir feil.</p>
          </LosningSteglinje>
          <LosningSteglinje tittel="Datafare som videresendingen håndterer" hvorfor="ble på linje 12 leser x1 fra linje 11, som er rett før. Verdien er klar i EX/MEM når ble er i EX.">
            <p>x1 fra linje 11 til linje 12 videresendes fra EX/MEM. Videresendingsenheten setter opp den øverste ALU-multiplekseren til å ta verdien fra EX/MEM.</p>
            <RegisterOversikt spor={kjør(D24_PROGRAM, {})} sim={D24_VID} />
          </LosningSteglinje>
          <LosningSteglinje tittel="Datafare som faredeteksjonsenheten håndterer" hvorfor="lw på linje 8 gir verdien først i slutten av MEM. Add på linje 9 trenger x7 i EX, altså før verdien er klar, og videresending kan ikke sende den tilbake i tid.">
            <p>Faredeteksjonsenheten stanser ved lw og en avhengig instruksjon: PC og IF/ID holdes i én sykel, og kontrollsignalene settes til 0, slik at det settes inn en boble. Deretter videresendes verdien fra MEM/WB.</p>
          </LosningSteglinje>
        </LosningSteg>
      }
      svar={<p>Avhengighetene er blant annet x1 fra 11 til 12 og x4 fra 5 til 9. Datafare som gir feil svar er lui på linje 4 mot lw på linje 8. Videresendingsenheten håndterer 11 til 12. Load-use-faren mellom 8 og 9 krever en stanssyklus, som faredeteksjonsenheten setter inn.</p>}
    />
  );
}

// ---- D25 6.3: illustrasjon av videresending fra to ulike instruksjoner ----

export function EksamenD25Videresending() {
  return (
    <Eksamen
      kilde="D25 6.3 · Illustrasjon av videresending"
      tittel="Velge ForwardA og ForwardB"
      type="illustrasjon"
      oppgave={
        <>
          <p>Tre instruksjoner kjører etter hverandre. I1 skriver x5, I2 skriver x6, og I3 leser både x5 og x6. Hvilke verdier velger videresendingsenheten for I3?</p>
          <ol className="t4160-f8-program">
            {D25_63_PROGRAM.map(p => <li key={p.adresse}><code>{p.adresse}</code> {p.tekst}</li>)}
          </ol>
        </>
      }
      merk={<p>Dette er en tilpasset illustrasjon av situasjonen i oppgave 6.3. Programmet er forenklet, og er ikke den eksakte oppgaven fra eksamen.</p>}
      gitt={["tre instruksjoner med avhengigheter", "videresending fra EX/MEM og MEM/WB"]}
      kunne={["å finne hvilket steg hver instruksjon er i", "å velge ForwardA og ForwardB ut fra avstand"]}
      finne={<p>Verdien for ForwardA og ForwardB, og hvilket register hver verdi kommer fra.</p>}
      losning={
        <LosningSteg>
          <LosningSteglinje tittel="Finn steget til I1 og I2 når I3 er i EX" hvorfor="I3 er i EX i sykel 5. Da er I1 i WB, og I2 er i MEM.">
            <p>I1 skriver x5 i MEM/WB, så ForwardA = 01. I2 skriver x6 i EX/MEM, så ForwardB = 10.</p>
          </LosningSteglinje>
          <LosningSteglinje tittel="Ingen stans" hvorfor="Begge verdiene kan videresendes, og det trengs ingen boble.">
            <p>I3 kan utføres uten stans, og x7 = {D25_VID.endeligeVerdier[7]}.</p>
            <Diagram sim={D25_VID} etikett="D25 6.3, samlebåndsdiagram" />
          </LosningSteglinje>
        </LosningSteg>
      }
      svar={<p>ForwardA = 01 fra MEM/WB og ForwardB = 10 fra EX/MEM. Det trengs ingen stans, og x7 = {D25_VID.endeligeVerdier[7]}.</p>}
    />
  );
}

// ---- K24 3.1 og 3.3: verdier og avhengigheter i en enkel samlebåndsarkitektur ----

export function EksamenK24Verdier() {
  return (
    <Eksamen
      kilde="K24 3.1 og 3.3 · Verdier og avhengigheter"
      tittel="Verdier og stans"
      oppgave={
        <>
          <p>Programmet under kjøres på en fem-stegs samlebåndsarkitektur med en registerfil som skrives i første halvdel av WB, og leses i andre halvdel av ID.</p>
          <ol className="t4160-f8-program">
            {K24_PROGRAM.map(p => <li key={p.adresse}><code>{p.adresse}</code> {p.tekst}</li>)}
          </ol>
          <p><strong>3.1</strong> Hva skal registerverdiene være når programmet er ferdig?</p>
          <p><strong>3.3</strong> Hva må samlebåndet gjøre for å garantere riktig resultat? Vis hvordan løsningen fungerer for de to første instruksjonene.</p>
        </>
      }
      gitt={["programmet over", "registerfila skrives i første halvdel av WB og leses i andre halvdel av ID"]}
      kunne={["hvilke verdier et uten håndtering gir", "hva en stans gjør med diagrammet", "at videresending fjerner stansene for ALU-avhengigheter"]}
      finne={<p>Registerverdiene etter programmet, og hvordan samlebåndet holder avhengighetene riktige.</p>}
      losning={
        <LosningSteg>
          <LosningSteglinje tittel="Riktige verdier" hvorfor="Med stans eller videresending blir alle verdier som i programrekkefølge.">
            <p>t1 = {K24_STANS.endeligeVerdier[6]}, t2 = {K24_STANS.endeligeVerdier[7]}, t3 = {K24_STANS.endeligeVerdier[28]}, t4 = {K24_STANS.endeligeVerdier[29]}, t5 = {K24_STANS.endeligeVerdier[30]}.</p>
          </LosningSteglinje>
          <LosningSteglinje tittel="Uten håndtering blir det feil" hvorfor="I2 og I4 leser verdier før forrige instruksjon har skrevet dem.">
            <p>Uten håndtering blir t2 = {K24_INGEN.endeligeVerdier[7]}, t4 = {K24_INGEN.endeligeVerdier[29]} og t5 = {K24_INGEN.endeligeVerdier[30]}. Tre verdier blir feil: t2, t4 og t5. t1 og t3 er riktige.</p>
          </LosningSteglinje>
          <LosningSteglinje tittel="Holde igjen samlebåndet" hvorfor="Stans gir riktig resultat, men koster sykler. Diagrammet under viser stansene.">
            <Diagram sim={K24_STANS} etikett="K24 3, stans" />
            <p>Med stans: {K24_STANS.sykler} sykler og {K24_STANS.stallSum} stanssykler.</p>
          </LosningSteglinje>
          <LosningSteglinje tittel="Videresending uten stans" hvorfor="Alle avhengighetene er ALU-avhengigheter, så de kan videresendes fra EX/MEM og MEM/WB.">
            <Diagram sim={K24_VID} etikett="K24 3, videresending" />
            <Utfylling sim={K24_VID} etikett="K24 3, utfylling med videresending" />
            <p>Med videresending: {K24_VID.sykler} sykler og ingen stanssykler.</p>
          </LosningSteglinje>
        </LosningSteg>
      }
      svar={<p>Riktige verdier er t1 = {K24_STANS.endeligeVerdier[6]}, t2 = {K24_STANS.endeligeVerdier[7]}, t3 = {K24_STANS.endeligeVerdier[28]}, t4 = {K24_STANS.endeligeVerdier[29]} og t5 = {K24_STANS.endeligeVerdier[30]}. Samlebåndet må holde igjen eller videresende, og med videresending tar programmet {K24_VID.sykler} sykler.</p>}
    />
  );
}


// ---- K22 10: samlebåndsprogram med registerlesing i EX, oversatt fra ARM Thumb-2 til RISC-V (tilpasset øvingsoppgave) ----

export function EksamenK22Tilpasset() {
  return (
    <Eksamen
      kilde="August 2022 · oppgave 10 (tilpasset til RISC-V)"
      tittel="Løkke med stans og flush"
      merke="Tilpasset fra eksamensoppgaven: ARM Thumb-2 er oversatt til RISC-V"
      oppgave={
        <>
          <p>Programmet under kjøres på et fem-stegs samlebånd uten videresending. Registerlesingen skjer i EX. Samlebåndet kan oppdage avhengigheter og stanse, og sette inn bobler. Adresse 41 i minnet inneholder 99, og x6 starter som 1. Vis hvordan programmet kjøres, med stanser og flush der det trengs.</p>
          <ol className="t4160-f8-program">
            {K22_RISCV_PROGRAM.map(p => <li key={p.adresse}><code>{p.adresse}</code> {p.tekst}</li>)}
          </ol>
        </>
      }
      merk={
        <>
          <p>Originalen er en ARM Thumb-2-oppgave. Den er oversatt til RISC-V: movs blir addi, adds blir add, ldr blir lw, og cmp og bgt blir slt og bne. Nummereringen er den samme. Oppgaven gir ikke ett fasit-svar for hvor boblene settes. Poengene gis for riktig lesing av koden, stanser og flush.</p>
        </>
      }
      gitt={["programmet over, med registerlesing i EX", "ingen videresending, men stans og bobler er tillatt", "x6 = 1 og minne[41] = 99"]}
      kunne={["hva hvert register inneholder ved hver iterasjon", "hvorfor en bobel må stå mellom produsent og konsument", "hvilke instruksjoner som tømmes etter et tatt hopp"]}
      finne={<p>Samlebåndsdiagrammet, med stanser (S) og flush (F), og det korrekte resultatet i x7.</p>}
      losning={
        <LosningSteg>
          <LosningSteglinje tittel="Les koden riktig" hvorfor="cmp setter bgt-betingelsen, og slt i RISC-V gir samme resultat: x9 = 1 når x7 < x6, altså når r1 > r3.">
            <p>Første iterasjon: x7 = 41 og x6 = 99, så slt gir 1, og løkka tas. Andre iterasjon: x7 = 139 og x6 = 0, så slt gir 0, og løkka er ferdig.</p>
          </LosningSteglinje>
          <LosningSteglinje tittel="Stanser fordi lesingen skjer i EX" hvorfor="Hver instruksjon leser registrene i EX, og verdien er først skrevet i WB. Den som leser må vente på produsenten, og det gir bobler.">
            <Diagram sim={K22_STANS} etikett="K22 10 tilpasset, samlebåndsdiagram" />
            <p>Med stanser: {K22_STANS.sykler} sykler, {K22_STANS.stallSum} stanssykler og {K22_STANS.flush} tømte instruksjoner etter det tatte hoppet.</p>
          </LosningSteglinje>
          <LosningSteglinje tittel="Flush etter tatt hopp" hvorfor="Hopp avgjøres i EX, og predict-not-taken henter instruksjonene etter bne før det. De tømmes ved et tatt hopp.">
            <Tegnforklaring />
            <p>Svaret viser F i de to instruksjonene som hentes etter det første tatte hoppet.</p>
          </LosningSteglinje>
          <LosningSteglinje tittel="Resultatet" hvorfor="Programmet skal gi riktig verdi, også med stanser og flush.">
            <p>x7 = {K22_STANS.endeligeVerdier[7]}, og x9 = {K22_STANS.endeligeVerdier[9]} etter siste iterasjon.</p>
          </LosningSteglinje>
        </LosningSteg>
      }
      svar={<p>Programmet er riktig med stanser og flush. Det tar {K22_STANS.sykler} sykler i denne modellen, og x7 ender på {K22_STANS.endeligeVerdier[7]}.</p>}
    />
  );
}


// ---- K26 5.1–5.2: lenket liste i minnet, og hvordan x8 blir beregnet ----

// Går gjennom den lenkede listen i minnet. Hver node er et dataelement (+4) og en offset til neste node (+0).
// Listen slutter når offset er 0. Samme logikk som løkka i K26_PROGRAM.
function lenketListe(): Array<{ adresse: number; offset: number; data: number }> {
  const mem = K26_START.mem as Record<number, number>;
  const ut: Array<{ adresse: number; offset: number; data: number }> = [];
  let node = K26_START.regs?.[5] ?? 0;
  for (let i = 0; i < 16; i++) {
    const offset = mem[node] ?? 0;
    ut.push({ adresse: node, offset, data: mem[node + 4] ?? 0 });
    if (offset === 0) break;
    node += offset;
  }
  return ut;
}

const LISTE = lenketListe();
const LISTE_SUM = LISTE.reduce((a, n) => a + n.data, 0);

const hex = (n: number) => "0x" + n.toString(16).padStart(8, "0");

export function EksamenK26Liste() {
  return (
    <Eksamen
      kilde="K26 5.1–5.2 · Lenket liste"
      tittel="Lenket liste i minnet"
      oppgave={
        <>
          <p>Assemblyprogrammet er ferdig når instruksjonen på L7 er fullført. Hvilken verdi er lagret i x8? Forklar hvordan du fant svaret.</p>
          <Program linjer={K26_PROGRAM.map(p => p.tekst)} />
        </>
      }
      gitt={["programmet over", "x5 peker på starten av en lenket liste i minnet", "hver node: offset til neste node og et dataelement"]}
      kunne={["å lese minneinnhold som en lenket liste", "hva offset betyr for neste node", "hvorfor bne-hoppet avgjør når løkka er ferdig"]}
      finne={<p>Verdien i x8, og en forklaring av hvordan nodene er lest.</p>}
      losning={
        <LosningSteg>
          <LosningSteglinje tittel="Les nodene" hvorfor="Offsetet ligger på nodens egen adresse, og gir avstanden til neste node. Dataelementet ligger 4 bytes høyere. Offset 0 betyr at listen er slutt.">
            <table className="t4160-tabell t4160-f8-tabell">
              <thead><tr><th>Node</th><th>Adresse</th><th>Offset til neste</th><th>Dataelement</th></tr></thead>
              <tbody>
                {LISTE.map((n, i) => (
                  <tr key={n.adresse}>
                    <td>{i + 1}</td>
                    <td><code>{hex(n.adresse)}</code></td>
                    <td>{n.offset}</td>
                    <td>{n.data}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </LosningSteglinje>
          <LosningSteglinje tittel="Summer dataelementene" hvorfor="x8 får x7 lagt til i hver iterasjon, og x7 er dataelementet i noden.">
            <p>x8 = {LISTE.map(n => n.data).join(" + ")} = {LISTE_SUM}.</p>
          </LosningSteglinje>
          <LosningSteglinje tittel="Hvorfor andi er den siste" hvorfor="bne hopper bare når x6 ≠ 0. Når offset er 0, faller programmet gjennom til andi på L7.">
            <p>Den siste noden har offset 0, så bne tar ikke hoppet, og andi på L7 kjøres før programmet er ferdig.</p>
          </LosningSteglinje>
        </LosningSteg>
      }
      svar={<p>x8 = {LISTE_SUM}. Listen har {LISTE.length} noder med dataelementene {LISTE.map(n => n.data).join(", ")}.</p>}
    />
  );
}
