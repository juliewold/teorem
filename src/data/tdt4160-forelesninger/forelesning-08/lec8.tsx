import { KunnskapsTag } from "../shared/innhold";
import { type ReactNode } from "react";
import { ForelesningOversikt, OvDuo, OvKjede } from "../shared/oversikt";
import { LAERINGSMAL_FOR_FORELESNING } from "../laeringsmal";
import { FL_BASE } from "../routes";
import {
  EksamenD23Diagram, EksamenD24Avhengigheter, EksamenD25Videresending, EksamenK24Verdier, EksamenK25Faredeteksjon,
  EksamenK22Tilpasset, EksamenK25Videresending, EksamenK25Verdier, EksamenK26Liste, EksamenK26Lokke, EksamenK26Optimalisering,
} from "./lec8-eksamen";
import { FigurStrukturfare, FigurUnntakAvbrudd } from "./lec8-interaktiv";
import {
  Diagram, FigurAvbrudd, FigurAvstand, FigurCpi, FigurFaredeteksjon, FigurFireStrategier, FigurHoppstrategier,
  FigurKildeUnntakAvbrudd, FigurLoadUse, FigurPresiseUnntak, FigurSamlebandSteg, FigurStansPaaGrener, FigurTreTyperFarer,
  FigurVideresending, Tegnforklaring,
} from "./lec8-visuelt";
import { SimDatafarer, SimKontrollfare, SimLoadUse, SimMetoder, SimPrediksjon, SimVideresending } from "./lec8-sim";
import { BEQ_PROGRAM, BEQ_START, LOAD_USE_PROGRAM, LOAD_USE_START, kjør, simuler } from "./lec8-logikk";

// Forelesning 8 følger foreleserens temainndeling: farer på samlebåndet, datafarer, kontrollfarer, og unntak og avbrudd.
// Simuleringene og eksamenskortene bruker den samme modellen, som er testet mot eksamensfasitene.

function Mal({ children }: { children: ReactNode }) {
  return <div className="t4160-mal-rad t4160-f8-mal">{children}</div>;
}

// Et avsnitt i temaet. Overskriften sier hva avsnittet handler om, uten nummer.
function Seksjon({ tittel, children }: { tittel: string; children: ReactNode }) {
  return (
    <section className="t4160-f8-seksjon">
      <h3>{tittel}</h3>
      {children}
    </section>
  );
}

// ---- Eksempelprogrammene. Tallene kommer fra samme modell som simuleringene. ----

const luSpor = kjør(LOAD_USE_PROGRAM, LOAD_USE_START);
const luStans = simuler(luSpor, { modus: "stans", lesing: "ID", prediksjon: "ikke-tatt" });
const luVid = simuler(luSpor, { modus: "videresending", lesing: "ID", prediksjon: "ikke-tatt" });

const beqSim = simuler(kjør(BEQ_PROGRAM, BEQ_START), { modus: "videresending", lesing: "ID", prediksjon: "ikke-tatt" });

// ---- Tema 1: Farer på samlebåndet ----

export function TemaFarer() {
  return (
    <div className="t4160-tema t4160-visuell">
      <p className="t4160-ingress">Samlebåndet kjører flere instruksjoner samtidig. Det går bra så lenge en instruksjon ikke trenger noe som en tidligere instruksjon ennå ikke er ferdig med. Da oppstår en fare.</p>
      <Mal>
        <span className="t4160-kt t4160-kt-maa">Må kunne selv: forskjellen på en avhengighet og en fare</span>
        <span className="t4160-kt t4160-kt-maa">Må kunne selv: de tre typene farer, og de fire strategiene for å håndtere dem</span>
      </Mal>

      <Seksjon tittel="Samlebånd i fem steg">
        <p>Hver instruksjon går gjennom de samme fem stegene. En ny instruksjon starter i IF i hver sykel, så fem instruksjoner er i gang samtidig når samlebåndet er fullt.</p>
        <FigurSamlebandSteg />
      </Seksjon>

      <Seksjon tittel="Avhengighet og fare">
        <p>En avhengighet er en egenskap ved programmet. Den finnes når en instruksjon leser et register som en tidligere instruksjon skriver.</p>
        <OvKjede tittel="Avhengighet" steg={["addi skriver x1", "add leser x1", "Fare hvis add er for tidlig"]} />
        <p>En fare er en avhengighet som gir problemer på en bestemt maskin. Den samme avhengigheten kan være en fare på ett samlebånd og ikke på et annet.</p>
      </Seksjon>

      <Seksjon tittel="Tre typer farer">
        <p><strong>Strukturfare:</strong> to instruksjoner trenger samme enhet i samme sykel. <strong>Datafare:</strong> en instruksjon leser et register før en tidligere instruksjon har skrevet det. <strong>Kontrollfare:</strong> samlebåndet vet ikke hvilken instruksjon som kommer neste, fordi et hopp ikke er avgjort.</p>
        <div className="t4160-f8-scroll"><FigurTreTyperFarer /></div>
      </Seksjon>

      <Seksjon tittel="Fire strategier">
        <p>Samlebåndet kan håndtere farer på fire måter. I praksis kombineres de. Unngåelse og videresending koster lite. Stans koster sykler. Prediksjon koster bare når gjetningen er feil.</p>
        <FigurFireStrategier />
      </Seksjon>

      <Seksjon tittel="Strukturfarer">
        <p>Hvis instruksjoner og data ligger i ett minne med én port, må IF og MEM bruke minnet i samme sykel. Den ene må vente. Med separate minner for instruksjoner og data, som i datastien fra forelesning 7, oppstår ikke denne faren.</p>
        <FigurStrukturfare />
      </Seksjon>
    </div>
  );
}

// ---- Tema 2: Datafarer ----

export function TemaDatafarer() {
  return (
    <div className="t4160-tema t4160-visuell">
      <p className="t4160-ingress">En datafare oppstår når samlebåndet ville lest en verdi før den er klar. Videresending løser det når verdien allerede finnes i samlebåndsregistrene. Stans trengs når den ikke gjør det.</p>
      <Mal>
        <span className="t4160-kt t4160-kt-maa">Må kunne selv: når en avhengighet blir en datafare</span>
        <span className="t4160-kt t4160-kt-maa">Må kunne selv: videresending fra EX/MEM og MEM/WB, og når stans trengs</span>
      </Mal>

      <Seksjon tittel="Når oppstår en datafare?">
        <p>En datafare krever to ting: instruksjon B leser et register som instruksjon A skriver, og B er så nær A at verdien ikke er skrevet ennå. Avstanden er hvor mange plasser etter A instruksjon B står.</p>
        <FigurAvstand />
        <p>Registerfila skriver i første halvdel av WB-sykelen og leser i andre halvdel av ID-sykelen. Derfor kan B lese verdien når A er i WB, og avstand 3 er ikke en fare.</p>
        <p>Velg et program, og finn avhengighetene. Legg merke til hvilke som er farer på dette samlebåndet.</p>
        <SimDatafarer />
      </Seksjon>

      <Seksjon tittel="Hvordan håndtere datafarer?">
        <p>Samlebåndet må gi riktig resultat, og det skal ikke miste mer tid enn nødvendig. Derfor bruker vi videresending så mye som mulig, og stans bare der videresending ikke holder.</p>
      </Seksjon>

      <Seksjon tittel="Videresending">
        <p>Verdien finnes ofte i samlebåndsregistrene før den er skrevet til registerfila. Da kan ALU hente den derfra. Videresending legger til multipleksere på ALU-inngangene, slik at de kan velge mellom registerfila, EX/MEM og MEM/WB.</p>
        <div className="t4160-f8-scroll"><FigurVideresending /></div>
        <p>Videresendingsenheten sammenligner målregisteret rd i EX/MEM og MEM/WB med rs1 og rs2 i EX. Den styrer to multipleksere, ForwardA og ForwardB. Verdien 10 betyr EX/MEM, 01 betyr MEM/WB, og 00 betyr registerfila. Hvis både EX/MEM og MEM/WB skriver samme register, er det EX/MEM som gjelder, fordi den er nyest.</p>
        <p>Registeret x0 skrives aldri, så det gir ingen avhengighet. Enheten må derfor sjekke at rd ikke er x0.</p>
      </Seksjon>

      <Seksjon tittel="Eksempel: videresending steg for steg">
        <p>Tre instruksjoner, der hver bruker resultatet fra en tidligere. Velg en instruksjon og se hvor hver operand kommer fra.</p>
        <SimVideresending forvalgt="videre" />
      </Seksjon>

      <Seksjon tittel="Load-use: videresending holder ikke alltid">
        <p>En verdi fra <code>lw</code> er først klar når den er lest fra minnet, i slutten av MEM. En instruksjon som bruker den rett etter, må vente én sykel. Videresending kan ikke sende verdien tilbake i tid.</p>
        <FigurLoadUse />
        <p>Eksempel: x1 = 1024 og x2 = 5. <code>lw x3, 0(x1)</code> leser 10 fra minnet, og <code>add x4, x3, x2</code> trenger x3 rett etter.</p>
        <div className="t4160-f8-scroll">
          <Diagram sim={luStans} sykel={4} etikett="Load-use med stans" />
        </div>
        <p>Med stans venter add i én sykel, og samlebåndet står stille. Totalt 8 sykler.</p>
        <div className="t4160-f8-scroll">
          <Diagram sim={luVid} sykel={5} etikett="Load-use med videresending" />
        </div>
        <p>Med videresending blir det fortsatt én stans, fordi verdien først er klar i MEM/WB. Videresendingen henter den derfra. Totalt 7 sykler.</p>
        <Tegnforklaring />
      </Seksjon>

      <Seksjon tittel="Faredeteksjon">
        <p>Faredeteksjonsenheten oppdager load-use. Den stiller to spørsmål: leser instruksjonen i EX en verdi fra minnet? Og skal instruksjonen i ID lese registeret som den skriver? Hvis svaret på begge er ja, må samlebåndet stanse.</p>
        <FigurFaredeteksjon />
        <ol className="t4160-kjede-vertikal">
          <li><span className="t4160-steg-nr">1</span>Hold PC og IF/ID i én sykel, så instruksjonen blir stående i ID.</li>
          <li><span className="t4160-steg-nr">2</span>Sett kontrollsignalene til 0 i ID/EX. Det settes inn en boble som ikke gjør noe.</li>
        </ol>
        <SimLoadUse />
      </Seksjon>

      <Seksjon tittel="Sykler med og uten videresending">
        <p>Sammenlign tre måter å håndtere farene på. «Uten håndtering» gir feil verdier, og viser hvorfor vi trenger håndtering. «Bare stans» er riktig, men tar lang tid.</p>
        <SimMetoder />
      </Seksjon>

      <Seksjon tittel="Eksamen: avhengigheter og datafarer">
        <EksamenK25Verdier />
        <details className="t4160-utvidelse">
          <summary>Hva med WAR og WAW?</summary>
          <p>Samlebåndet her skriver alltid i programrekkefølge, og leser alltid i ID. Da kan ikke en eldre instruksjon skrive etter en nyere, så WAR og WAW gir ingen farer. De hører til utenfor-rekkefølge-utføring, som ikke er med i denne modellen.</p>
        </details>
        <EksamenD24Avhengigheter />
        <EksamenK25Videresending />
        <EksamenD25Videresending />
        <EksamenK25Faredeteksjon />
        <EksamenK24Verdier />
        <EksamenD23Diagram />
      </Seksjon>

      <Seksjon tittel="Oppsummering av datafarer">
        <p>Vi kan håndtere alle datafarer. Vi bruker videresending så mye som mulig, og stanser bare når vi må. Kompilatoren trenger ikke ta hensyn til datafarer for at programmet skal bli riktig. For ytelse lønner det seg likevel å ordne koden slik at en instruksjon ikke bruker resultatet av en lw rett etter.</p>
      </Seksjon>
    </div>
  );
}

// ---- Tema 3: Kontrollfarer ----

export function TemaKontrollfarer() {
  return (
    <div className="t4160-tema t4160-visuell">
      <p className="t4160-ingress">Et betinget hopp avgjøres først i EX. Samlebåndet henter neste instruksjon før det, og må enten vente eller gjette hvilken instruksjon som skal kjøres.</p>
      <Mal>
        <span className="t4160-kt t4160-kt-maa">Må kunne selv: hvorfor kontrollfarer koster sykler, og hvordan stans og prediksjon håndterer dem</span>
        <span className="t4160-kt t4160-kt-maa">Må kunne selv: regne ut CPI for et program med hopp</span>
        <span className="t4160-kt t4160-kt-maa">Må kunne selv: 1-bit og 2-bit prediksjon</span>
      </Mal>

      <Seksjon tittel="Hva koster et hopp?">
        <p>Uten hopp ville hver instruksjon bruke én sykel i gjennomsnitt, CPI = 1. Med stans på hvert betinget hopp må samlebåndet vente. Neste instruksjon starter to sykler senere enn den ideelle.</p>
        <FigurStansPaaGrener />
        <p>Med perfekt prediksjon hentes neste instruksjon med en gang. Det er den ideelle situasjonen, som ikke kan oppnås fullt ut.</p>
      </Seksjon>

      <Seksjon tittel="Hva betyr det for ytelsen?">
        <p>CPI er gjennomsnittlig antall sykler per instruksjon. Hvis andelen hopp er R, og hvert hopp bruker 3 sykler i stedet for 1, blir CPI = R · 3 + (1 − R) · 1.</p>
        <FigurCpi />
        <p>Stans på alle hopp gir altså 20 % tap når 10 % av instruksjonene er hopp. Hvis hvert hopp koster 4 ekstra sykler i stedet for 2, slik som i en dypere pipeline, blir tapet mye større.</p>
        <details className="t4160-utvidelse">
          <summary>Prøv selv: regn ut CPI</summary>
          <p>Hva blir CPI hvis 15 % av instruksjonene er hopp, og hvert hopp koster 2 ekstra sykler? Svar: 0,15 · 3 + 0,85 · 1 = 1,30. Det gir 30 % tap.</p>
        </details>
      </Seksjon>

      <Seksjon tittel="Predict-not-taken: gjett, og fjern feil">
        <p>Samlebåndet kan gjette at hoppet ikke tas, og hente neste instruksjon med en gang. Hvis hoppet tas, er instruksjonene som ble hentet etter grenen feil. De fjernes fra samlebåndet. Det kalles flush.</p>
        <p>Flush gjøres ved å sette kontrollsignalene til 0 i IF, ID og EX, slik at de feil instruksjonene ikke skriver noe.</p>
        <div className="t4160-f8-scroll"><FigurHoppstrategier /></div>
        <p>Når gjetningen er riktig, mister vi ingen sykler. Når den er feil, tømmes to instruksjoner.</p>
        <SimKontrollfare />
      </Seksjon>

      <Seksjon tittel="Eksempel: fjerne instruksjoner">
        <p><code>beq x1, x2, 16</code> hopper til adresse 16 når x1 = x2 = 15. Samlebåndet har gjettet at hoppet ikke tas, og har hentet instruksjonene på adresse 4 og 8.</p>
        <div className="t4160-f8-scroll">
          <Diagram sim={beqSim} sykel={3} etikett="Beq som tas, med predict-not-taken" />
        </div>
        <Tegnforklaring />
        <p>Hoppet avgjøres i EX i sykel 3. Instruksjonene på 4 og 8 er hentet feil, og tømmes. I sykel 4 hentes instruksjonen på 16.</p>
      </Seksjon>

      <Seksjon tittel="Avgjør hoppet tidligere">
        <p>Jo tidligere samlebåndet vet om hoppet, desto mindre må tømmes. Hvis hoppet avgjøres i ID, tømmes bare én instruksjon. Da må sammenligningen av registrene gjøres i ID, og videresending må gå til ID.</p>
        <p>Det gir nye farer. Hvis en instruksjon like før hoppet skriver et register som hoppet leser, må hoppet vente. Videresendingsenheten og faredeteksjonen må da også dekke ID.</p>
        <EksamenK26Optimalisering />
      </Seksjon>

      <Seksjon tittel="Mer avansert prediksjon">
        <p>Forrige utfall er en god gjetning, men ikke alltid. 2-bit prediksjon krever to feil på rad før prediksjonen endrer seg. I en løkke bommer 2-bit normalt bare én gang per runde, ved utgangen. 1-bit bommer både ved utgangen og når løkka starter igjen.</p>
        <SimPrediksjon />
        <details className="t4160-utvidelse">
          <summary>Hva med mer avansert prediksjon?</summary>
          <p>Hopp er ikke tilfeldige, så maskinvaren kan lære mønsteret. En branch target buffer (BTB) husker hvor et hopp gikk sist. Prediktoren kan også huske utfallet av de siste n gangene den samme grenen ble sett (lokal historikk), og/eller utfallet av de siste m grenene (global historikk). Høyytelsesprosessorer gjetter feil i under 5 % av tilfellene.</p>
        </details>
      </Seksjon>

      <Seksjon tittel="Eksamen: lenket liste, løkke og stans">
        <EksamenK26Liste />
        <EksamenK26Lokke />
        <EksamenK22Tilpasset />
      </Seksjon>

      <Seksjon tittel="Oppsummering av kontrollfarer">
        <p>Stans koster to sykler per hopp. Predict-not-taken koster to sykler per tatt hopp, og ingen når hoppet ikke tas. Avgjør i ID koster én sykel per tatt hopp.</p>
      </Seksjon>
    </div>
  );
}

// ---- Tema 4: Unntak og avbrudd ----

export function TemaUnntak() {
  return (
    <div className="t4160-tema t4160-visuell">
      <p className="t4160-ingress">Et unntak er en uventet hendelse som avbryter vanlig kjøring. Prosessoren må lagre hvor den var, og gå over til operativsystemet. Målet er at programmet kan fortsette, som om avbruddet ikke hadde skjedd.</p>
      <Mal>
        <span className="t4160-kt t4160-kt-maa">Må kunne selv: forskjellen på unntak og avbrudd</span>
        <span className="t4160-kt t4160-kt-maa">Må kunne selv: hva SEPC og SCAUSE inneholder, og hva et presist unntak er</span>
        <span className="t4160-kt t4160-kt-maa">Må kunne selv: hvordan presise unntak implementeres i 5-stegssamlebåndet</span>
      </Mal>

      <Seksjon tittel="Unntak og avbrudd">
        <p>Begge er uventede hendelser, og forskjellen er kilden. Ordene brukes ikke alltid likt. I dette faget skiller vi mellom interne og eksterne kilder.</p>
        <FigurKildeUnntakAvbrudd />
      </Seksjon>

      <Seksjon tittel="Hva skjer i prosessoren?">
        <p>Når et unntak oppstår i en RISC-V-maskin, må prosessoren gjøre fire ting.</p>
        <ol className="t4160-kjede-vertikal">
          <li><span className="t4160-steg-nr">1</span>Lagre adressen til instruksjonen i SEPC.</li>
          <li><span className="t4160-steg-nr">2</span>Lagre årsaken i SCAUSE.</li>
          <li><span className="t4160-steg-nr">3</span>Hopp til operativsystemet på en fast adresse.</li>
          <li><span className="t4160-steg-nr">4</span>Operativsystemet håndterer unntaket, og kan starte programmet på nytt fra SEPC.</li>
        </ol>
        <p>Det ligner et funksjonskall. Forskjellen er at programmet ikke er med i det hele. Det er operativsystemet som tar over.</p>
        <details className="t4160-utvidelse">
          <summary>Finnes det andre måter å hoppe til unntaksrutinen på?</summary>
          <p>Ja. Med vektoriserte unntak hopper prosessoren til en egen adresse for hver type unntak. Da trenger den ikke lagre årsaken i SCAUSE, siden adressen forteller hva som skjedde. SEPC lagres fortsatt.</p>
        </details>
        <p>Prøv selv: velg hendelsen, og følg den steg for steg.</p>
        <FigurUnntakAvbrudd />
      </Seksjon>

      <Seksjon tittel="Presise unntak">
        <p>Operativsystemet må kunne se en maskin der alle eldre instruksjoner er ferdige, og ingen nyere har endret tilstanden. Da kan programmet starte på nytt fra SEPC. Det kalles et presist unntak.</p>
        <FigurPresiseUnntak />
        <p>Et upresist unntak betyr at noen eldre instruksjoner ikke er ferdige, eller at nyere har endret tilstanden. Da er det vanskelig å starte programmet på nytt riktig.</p>
      </Seksjon>

      <Seksjon tittel="Implementere støtte for unntak">
        <p>Unntaket oppdages vanligvis i EX. Maskinvaren lagrer PC i SEPC og årsaken i SCAUSE, setter PC til den faste adressen, og tømmer instruksjonene i IF, ID og EX.</p>
        <FigurAvbrudd />
      </Seksjon>
    </div>
  );
}

// ---- Oversikten ----

// Oversikten for forelesningen: en kort innledning, en kort introduksjon til hvert tema og sammenleggbare seksjoner.
export function OversiktF8() {
  return (
    <ForelesningOversikt
      base={`${FL_BASE}/f8`}
      intro={<p>Forelesningen handler om farene på samlebåndet, og hvordan de håndteres med videresending, stans og prediksjon. Samlebåndet er det samme som i forelesning 7.</p>}
      seksjoner={[
        {
          id: 1,
          label: "5.1",
          title: "Farer på samlebåndet",
          children: (
            <OvDuo
              tekst={
                <>
                  <p>En avhengighet er en egenskap ved programmet. En fare er en avhengighet som gir problemer på en bestemt maskin.</p>
                  <p>Det finnes tre typer farer, og fire måter å håndtere dem på.</p>
                </>
              }
              figur={<OvKjede tittel="Avhengighet" steg={["addi skriver x1", "add leser x1", "Fare hvis add er for tidlig"]} />}
            />
          ),
        },
        {
          id: 2,
          label: "5.1",
          title: "Datafarer",
          children: (
            <OvDuo
              tekst={
                <>
                  <p>Verdien finnes allerede i EX/MEM eller MEM/WB, og sendes direkte til inngangene på ALU-en.</p>
                  <p>Bare load-use krever en stans.</p>
                </>
              }
              figur={<FigurVideresending />}
            />
          ),
        },
        {
          id: 3,
          label: "5.1",
          title: "Kontrollfarer",
          children: (
            <OvDuo
              tekst={
                <>
                  <p>Et hopp avgjøres i EX, men samlebåndet har allerede hentet neste instruksjon.</p>
                  <p>Ved feil gjetning tømmes de hentede instruksjonene. Prediksjon gjør at det skjer sjeldnere.</p>
                </>
              }
              figur={<FigurHoppstrategier />}
            />
          ),
        },
        {
          id: 4,
          label: "5.2",
          title: "Unntak og avbrudd",
          children: (
            <OvDuo
              tekst={
                <>
                  <p>Et unntak er en hendelse som avbryter vanlig kjøring. Et presist unntak betyr at eldre instruksjoner er ferdige og nyere er tømt.</p>
                  <p>Adressen til instruksjonen som ble avbrutt, lagres i SEPC.</p>
                </>
              }
              figur={<FigurAvbrudd />}
            />
          ),
        },
      ]}
      laeringsmal={LAERINGSMAL_FOR_FORELESNING.f8}
      supplerende={[
        {
          tittel: "Pensum",
          children: <p>Patterson og Hennessy, kapittel 4.8 for datafarer og 4.9 for kontrollfarer (T5.1, delt med forelesning 7), og kapittel 4.10 for unntak og avbrudd (T5.2).</p>,
        },
        {
          tittel: "Eksamensoppgaver",
          children: (
            <ul>
              <li><strong>T5.1</strong>: K25, D24, D25, K24, K26 og 23D, se eksamenskortene under datafarer og kontrollfarer.</li>
              <li><strong>T5.2:</strong> D22 oppgave 10 (litt relevant).</li>
            </ul>
          ),
        },
        {
          tittel: "Øvinger",
          children: (
            <ul>
              <li><strong>Teoriøving 5</strong> er felles med forelesning 7.</li>
              <li><strong>Oppgave 4.30</strong> i boka for T5.2.</li>
            </ul>
          ),
        },
        {
          tittel: "Kunnskapstyper",
          children: (
            <ul className="t4160-kunnskap-liste">
              <li><KunnskapsTag type="maa" /> Du må skrive det ut av hodet på eksamen.</li>
              <li><KunnskapsTag type="slaa" /> Det står på referansekortet eller i oppgaven. Du må vite hvor.</li>
              <li><KunnskapsTag type="grunn" /> Du trenger det for å forstå oppgaven, men det testes sjelden direkte.</li>
            </ul>
          ),
        },
      ]}
    />
  );
}
