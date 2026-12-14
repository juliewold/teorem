import { KunnskapsTag } from "../shared/innhold";
import { type ReactNode } from "react";
import { ForelesningOversikt, OvDuo, OvKjede } from "../shared/oversikt";
import { LAERINGSMAL_FOR_FORELESNING } from "../laeringsmal";
import { FL_BASE } from "../routes";
import {
  EksamenD23Diagram, EksamenD24Avhengigheter, EksamenD25Videresending, EksamenK22Tilpasset, EksamenK24Verdier,
  EksamenK25Faredeteksjon, EksamenK25Verdier, EksamenK25Videresending, EksamenK26Liste, EksamenK26Lokke, EksamenK26Optimalisering,
} from "./lec8-eksamen";
import {
  FigurAvbrudd, FigurAvstand, FigurCpi, FigurFireStrategier, FigurHoppstrategier, FigurKildeUnntakAvbrudd, FigurPresiseUnntak,
  FigurSamlebandSteg, FigurStansPaaGrener, FigurTreTyperFarer,
} from "./lec8-visuelt";
import {
  BEQ_PROGRAM, BEQ_START, DATA_PROGRAM, DATA_START, LOAD_USE_PROGRAM, LOAD_USE_START, VIDERE_PROGRAM, VIDERE_START, kjør, simuler,
} from "./lec8-logikk";
import { Fargeforklaring, Gjennomgang } from "./lec8-gjennomgang";

// Forelesning 8 følger foreleserens temainndeling. Alle eksemplene bruker foreleserens egne instruksjoner og verdier.
// Hvert eksempel gjennomgås sykel for sykel med Forrige og Neste. Eksamensoppgavene ligger etter gjennomgangen.
// Simuleringene kommer fra samme modell som er testet mot eksamensfasitene.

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

// ---- Eksemplene. Hvert eksempel brukes gjennomgående i ett tema. ----

// Foreleserens datafare: t1 og t2 skrives like før add leser dem.
const dataSpor = kjør(DATA_PROGRAM, DATA_START);
const dataSim = simuler(dataSpor, { modus: "ingen", lesing: "ID" });

// Foreleserens videresending: add, sub og mul bruker alle resultatet fra den forrige instruksjonen.
const videreSpor = kjør(VIDERE_PROGRAM, VIDERE_START);
const videreSim = simuler(videreSpor, { modus: "videresending", lesing: "ID" });

// Load-use: lw leser minnet, og add trenger verdien rett etter.
const luSpor = kjør(LOAD_USE_PROGRAM, LOAD_USE_START);
const luSim = simuler(luSpor, { modus: "videresending", lesing: "ID" });

// Hopp som tas, med predict-not-taken: instruksjonene etter beq hentes feil og tømmes.
const beqSpor = kjør(BEQ_PROGRAM, BEQ_START);
const beqSim = simuler(beqSpor, { modus: "videresending", lesing: "ID", prediksjon: "ikke-tatt" });

// ---- Tema 1: Farer på samlebåndet ----

export function TemaFarer() {
  return (
    <div className="t4160-tema t4160-visuell">
      <p className="t4160-ingress">Samlebåndet starter en ny instruksjon i hver sykel. Det går bra så lenge ingen instruksjon trenger noe som en tidligere ennå ikke er ferdig med.</p>
      <Mal>
        <span className="t4160-kt t4160-kt-maa">Må kunne selv: forskjellen på en avhengighet og en fare</span>
        <span className="t4160-kt t4160-kt-maa">Må kunne selv: de tre typene farer og de fire strategiene</span>
      </Mal>

      <Seksjon tittel="Fem steg, og flere instruksjoner samtidig">
        <p>Hver instruksjon går gjennom IF, ID, EX, MEM og WB. Når samlebåndet er fullt, er det fem instruksjoner i gang samtidig.</p>
        <FigurSamlebandSteg />
      </Seksjon>

      <Seksjon tittel="Avhengighet, og når den blir en fare">
        <p>En avhengighet betyr at en instruksjon leser et register som en tidligere instruksjon skriver. Den er en egenskap ved programmet.</p>
        <p>Den blir en fare når samlebåndet leser registeret før verdien er skrevet. Eksempelet under viser det: <code>add</code> leser t1 og t2, mens <code>addi</code> ennå ikke har skrevet dem.</p>
        <Fargeforklaring />
        <Gjennomgang
          tittel="Datafare: addi, addi og add"
          spor={dataSpor}
          sim={dataSim}
          navn={{ 6: "t1", 7: "t2", 8: "s0" }}
          forklaringer={[
            "addi t1 hentes.",
            "addi t1 leser x0 og 17 i ID. addi t2 hentes.",
            "addi t1 regner ut 17 i EX. addi t2 leser i ID, og add hentes.",
            "add leser t1 og t2 i ID. Ingen av dem er skrevet til registerfila ennå. Det er datafaren.",
            "t1 skrives i WB. add har allerede lest, så den bruker verdien den fikk i sykel 4.",
            "t2 skrives i WB. add er i MEM, og resultatet er feil.",
            "add skriver s0 i WB. Verdien er feil, fordi den ble lest for tidlig.",
          ]}
        />
      </Seksjon>

      <Seksjon tittel="Tre typer farer">
        <FigurTreTyperFarer />
        <p><strong>Strukturfare:</strong> to instruksjoner trenger samme enhet i samme sykel. <strong>Datafare:</strong> en instruksjon leser et register før det er skrevet. <strong>Kontrollfare:</strong> et hopp er ikke avgjort, så neste instruksjon er ukjent.</p>
      </Seksjon>

      <Seksjon tittel="Fire strategier">
        <p>Samlebåndet kan håndtere farer på fire måter. Unngåelse og videresending koster lite. Stans koster sykler. Prediksjon koster bare når gjetningen er feil.</p>
        <FigurFireStrategier />
      </Seksjon>
    </div>
  );
}

// ---- Tema 2: Datafarer ----

export function TemaDatafarer() {
  return (
    <div className="t4160-tema t4160-visuell">
      <p className="t4160-ingress">En datafare oppstår når en instruksjon leser et register for tidlig. Videresending løser de fleste, og load-use må stanse ett steg.</p>
      <Mal>
        <span className="t4160-kt t4160-kt-maa">Må kunne selv: når en avhengighet blir en datafare</span>
        <span className="t4160-kt t4160-kt-maa">Må kunne selv: videresending fra EX/MEM og MEM/WB, og når stans trengs</span>
      </Mal>

      <Seksjon tittel="Når oppstår en datafare?">
        <p>Avstanden er hvor mange plasser etter den første instruksjonen den andre står. Avstand 1 og 2 gir datafare. Avstand 3 gir ingen, fordi registerfila er ferdig oppdatert.</p>
        <FigurAvstand />
      </Seksjon>

      <Seksjon tittel="Videresending">
        <p>Resultatet finnes i samlebåndsregistrene før det er skrevet til registerfila. Videresending sender det direkte til ALU.</p>
        <p>Eksempelet er <code>add x3, x1, x2</code>, <code>sub x4, x3, x2</code> og <code>mul x5, x2, x3</code>. Trykk Neste for å se hvor hver verdi kommer fra.</p>
        <Gjennomgang
          tittel="Videresending: add, sub og mul"
          spor={videreSpor}
          sim={videreSim}
          forklaringer={[
            "add x3, x1, x2 hentes.",
            "add leser x1 og x2 i ID. sub hentes.",
            "add regner ut 5 + 10 = 15 i EX. sub leser x2 i ID, men x3 er ikke skrevet ennå.",
            "sub trenger x3 i EX. Verdien 15 ligger i EX/MEM, så ALU henter den derfra (oransje pil).",
            "mul trenger x3 i EX. add er i WB, så verdien ligger i MEM/WB, og videresendes derfra (oransje pil).",
            "sub er i MEM, og add skriver x3 = 15 i WB.",
            "mul skriver x5 = 10 · 15 = 150 i WB. Alle tre er ferdige uten stans.",
          ]}
        />
        <details className="t4160-utvidelse">
          <summary>Hvordan velger ALU riktig kilde?</summary>
          <p>Videresendingsenheten sammenligner rd i EX/MEM og MEM/WB med rs1 og rs2 i EX. Hvis EX/MEM skriver samme register, velges den, fordi den er nyest. Registeret x0 skrives aldri, så det gir aldri en avhengighet.</p>
        </details>
      </Seksjon>

      <Seksjon tittel="Load-use: videresending holder ikke alltid">
        <p>En verdi fra <code>lw</code> er først klar i slutten av MEM. Videresending kan ikke sende den tilbake i tid, så den neste instruksjonen må vente ett steg.</p>
        <Gjennomgang
          tittel="Load-use: lw og add"
          spor={luSpor}
          sim={luSim}
          forklaringer={[
            "lw hentes.",
            "lw leser adressen x1 i ID. add hentes.",
            "lw regner ut adressen 1024 i EX. add leser x3 i ID, men lw har ikke hentet verdien ennå.",
            "lw leser 10 fra minnet i MEM. add settes i stans for ett steg (amber boks).",
            "lw har 10 i MEM/WB, og add videresender den til ALU i EX.",
            "add regner ut 10 + 5 = 15 i MEM.",
            "add skriver x4 = 15 i WB.",
          ]}
        />
      </Seksjon>

      <Seksjon tittel="Eksamen: avhengigheter og datafarer">
        <p>Oppgavene under bruker det du nettopp har sett. Prøv å løse dem selv før du leser fasiten.</p>
        <EksamenK25Verdier />
        <details className="t4160-utvidelse">
          <summary>Hva med WAR og WAW?</summary>
          <p>Samlebåndet her skriver alltid i programrekkefølge, og leser alltid i ID. Da kan ikke en eldre instruksjon skrive etter en nyere. Derfor gir WAR og WAW ingen farer i denne modellen.</p>
        </details>
        <EksamenD24Avhengigheter />
        <EksamenK25Videresending />
        <EksamenD25Videresending />
        <EksamenK25Faredeteksjon />
        <EksamenK24Verdier />
        <EksamenD23Diagram />
      </Seksjon>

      <Seksjon tittel="Oppsummering av datafarer">
        <p>Videresending brukes så mye som mulig. Stans brukes bare ved load-use. For ytelse lønner det seg å unngå at en instruksjon bruker resultatet av en <code>lw</code> rett etter.</p>
      </Seksjon>
    </div>
  );
}

// ---- Tema 3: Kontrollfarer ----

export function TemaKontrollfarer() {
  return (
    <div className="t4160-tema t4160-visuell">
      <p className="t4160-ingress">Et betinget hopp avgjøres først i EX. Samlebåndet har da allerede hentet neste instruksjon, og må gjette hvilken som er riktig.</p>
      <Mal>
        <span className="t4160-kt t4160-kt-maa">Må kunne selv: hvorfor kontrollfarer koster sykler</span>
        <span className="t4160-kt t4160-kt-maa">Må kunne selv: predict-not-taken og flush</span>
        <span className="t4160-kt t4160-kt-maa">Må kunne selv: regne ut CPI for et program med hopp</span>
      </Mal>

      <Seksjon tittel="Hva koster et hopp?">
        <FigurStansPaaGrener />
        <p>Med stans på hvert hopp må samlebåndet vente to sykler. Ideelt er CPI = 1, men hvert hopp gjør det høyere.</p>
      </Seksjon>

      <Seksjon tittel="Predict-not-taken: gjett, og fjern feil">
        <p>Samlebåndet gjetter at hoppet ikke tas, og henter neste instruksjon med en gang. Hvis hoppet tas, er de hentede instruksjonene feil. De fjernes, og det kalles flush.</p>
        <Gjennomgang
          tittel="Beq som tas, med predict-not-taken"
          spor={beqSpor}
          sim={beqSim}
          forklaringer={[
            "beq hentes.",
            "beq leser x1 og x2 i ID. Samlebåndet henter adresse 4 før vi vet om hoppet tas.",
            "beq regner ut x1 = x2 i EX, så hoppet tas. Instruksjonen fra adresse 4 er feil, og tømmes.",
            "Instruksjonen fra adresse 8 tømmes. Samlebåndet henter adresse 16.",
            "addi x7 leser i ID.",
            "addi x7 regner ut i EX.",
            "addi x7 er i MEM.",
            "addi x7 skriver x7 i WB. To sykler gikk tapt på grunn av hoppet.",
          ]}
        />
        <FigurHoppstrategier />
      </Seksjon>

      <Seksjon tittel="Hva betyr det for ytelsen?">
        <p>CPI er gjennomsnittlig antall sykler per instruksjon. Hvis andelen hopp er R, og hvert hopp koster 2 ekstra sykler, blir CPI = R · 3 + (1 − R) · 1.</p>
        <FigurCpi />
        <details className="t4160-utvidelse">
          <summary>Prøv selv: regn ut CPI</summary>
          <p>Hva blir CPI hvis 15 % av instruksjonene er hopp, og hvert hopp koster 2 ekstra sykler? Svar: 0,15 · 3 + 0,85 · 1 = 1,30.</p>
        </details>
      </Seksjon>

      <Seksjon tittel="Avgjør hoppet tidligere">
        <p>Jo tidligere hoppet er avgjort, desto færre instruksjoner må tømmes. Hvis hoppet avgjøres i ID, tømmes bare én. Da må registrene sammenlignes i ID, og det gir nye farer.</p>
        <EksamenK26Optimalisering />
      </Seksjon>

      <Seksjon tittel="Mer avansert prediksjon">
        <p>2-bit prediksjon endrer gjetning først etter to feil på rad. I en løkke bommer den normalt bare ved utgangen.</p>
        <details className="t4160-utvidelse">
          <summary>Hva med mer avansert prediksjon?</summary>
          <p>En branch target buffer (BTB) husker hvor et hopp gikk sist. Prediktoren kan også bruke historikken av de siste grenene. Høyytelsesprosessorer gjetter feil i under 5 % av tilfellene.</p>
        </details>
      </Seksjon>

      <Seksjon tittel="Eksamen: lenket liste, løkke og stans">
        <p>Oppgavene under bruker hoppene og stansene fra gjennomgangen.</p>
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
      <p className="t4160-ingress">Et unntak er en hendelse som avbryter vanlig kjøring. Prosessoren lagrer hvor den var, og går over til operativsystemet. Målet er at programmet kan fortsette som om ingenting skjedde.</p>
      <Mal>
        <span className="t4160-kt t4160-kt-maa">Må kunne selv: forskjellen på unntak og avbrudd</span>
        <span className="t4160-kt t4160-kt-maa">Må kunne selv: hva SEPC og SCAUSE inneholder, og hva et presist unntak er</span>
      </Mal>

      <Seksjon tittel="Unntak og avbrudd">
        <p>Et unntak kommer fra instruksjonen selv, for eksempel en ulovlig instruksjon. Et avbrudd kommer fra utenfor prosessoren, for eksempel fra et tastatur.</p>
        <FigurKildeUnntakAvbrudd />
      </Seksjon>

      <Seksjon tittel="Hva skjer i prosessoren?">
        <ol className="t4160-kjede-vertikal">
          <li><span className="t4160-steg-nr">1</span>Adressen til instruksjonen lagres i SEPC.</li>
          <li><span className="t4160-steg-nr">2</span>Årsaken lagres i SCAUSE.</li>
          <li><span className="t4160-steg-nr">3</span>Prosessoren hopper til operativsystemet på en fast adresse.</li>
          <li><span className="t4160-steg-nr">4</span>Operativsystemet håndterer unntaket, og kan starte programmet på nytt fra SEPC.</li>
        </ol>
        <FigurAvbrudd />
        <details className="t4160-utvidelse">
          <summary>Finnes det andre måter å hoppe til unntaksrutinen på?</summary>
          <p>Med vektoriserte unntak hopper prosessoren til en egen adresse for hver type. Da trenger den ikke SCAUSE, siden adressen forteller årsaken. SEPC lagres fortsatt.</p>
        </details>
      </Seksjon>

      <Seksjon tittel="Presise unntak">
        <p>Et presist unntak betyr at alle eldre instruksjoner er ferdige, og ingen nyere har endret tilstanden. Da kan programmet startes på nytt fra SEPC.</p>
        <FigurPresiseUnntak />
      </Seksjon>
    </div>
  );
}

// ---- Oversikten ----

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
                  <p>En avhengighet er en egenskap ved programmet. Den blir en fare når samlebåndet leser for tidlig.</p>
                  <p>Det finnes tre typer farer, og fire strategier for å håndtere dem.</p>
                </>
              }
              figur={<OvKjede tittel="Avhengighet" steg={["addi skriver t1", "add leser t1", "Fare hvis add leser før t1 er skrevet"]} />}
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
                  <p>Resultatet videresendes fra EX/MEM eller MEM/WB til ALU.</p>
                  <p>Bare load-use må stanse ett steg.</p>
                </>
              }
              figur={<FigurAvstand />}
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
                  <p>Ved feil gjetning tømmes de hentede instruksjonene.</p>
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
                  <p>Adressen til instruksjonen lagres i SEPC.</p>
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
              <li><strong>T5.1</strong>: K25, D24, D25, K24, K26 og 23D, se eksamensseksjonene under datafarer og kontrollfarer.</li>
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
