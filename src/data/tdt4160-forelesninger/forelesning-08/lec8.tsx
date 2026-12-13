import { type ReactNode } from "react";
import { Figur } from "../shared/innhold";
import {
  EksamenD23Diagram, EksamenD24Avhengigheter, EksamenD25Videresending, EksamenK24Verdier, EksamenK25Faredeteksjon,
  EksamenK22Tilpasset, EksamenK25Videresending, EksamenK25Verdier, EksamenK26Liste, EksamenK26Lokke, EksamenK26Optimalisering,
} from "./lec8-eksamen";
import { FigurStrukturfare, FigurUnntakAvbrudd } from "./lec8-interaktiv";
import { FigurAvbrudd, FigurFaredeteksjon, FigurLoadUse, FigurVideresending } from "./lec8-visuelt";
import { SimDatafarer, SimKontrollfare, SimLoadUse, SimMetoder, SimPrediksjon, SimVideresending } from "./lec8-sim";

// Forelesning 8: datafarer, kontrollfarer, strukturfarer og avbrudd på samlebåndet. Simuleringene og eksamenskortene
// bruker den samme modellen, som er testet mot eksamensfasitene. Rollefargene og stegfargene er de samme som i F7.

function Mal({ children }: { children: ReactNode }) {
  return <div className="t4160-mal-rad t4160-f8-mal">{children}</div>;
}

const TRINN = [
  "Finn datafarene i et program, og se hvilke avhengigheter som faktisk er farer",
  "Se hvordan videresending sparer sykler, og hvor den ikke er nok",
  "Følg videresendingsenheten i datastien, og se hvilken verdi ALU får",
  "Se hvorfor load-use må stanse, og hva hazard detection gjør",
  "Se hvordan et hopp gir tapte sykler, og hvordan prediksjon endrer det",
  "Se hva som skjer når et avbrudd eller unntak kommer i EX",
];

// ---- Tema 8.1: Datafarer og avhengigheter ----

export function Tema81() {
  return (
    <div className="t4160-tema t4160-visuell">
      <p className="t4160-ingress">En avhengighet er en egenskap ved programmet. En datafare oppstår bare når samlebåndet ville lest en gammel verdi. Det er avstanden mellom produsent og konsument som avgjør det.</p>
      <Mal>
        <span className="t4160-kt t4160-kt-maa">Må kunne selv: forskjellen på avhengighet og fare</span>
        <span className="t4160-kt t4160-kt-maa">Må kunne selv: når en avhengighet blir en fare på dette samlebåndet</span>
      </Mal>

      <h3>1. Avhengighet og fare</h3>
      <ul>
        <li><strong>Avhengighet:</strong> en instruksjon skriver et register, og en senere instruksjon leser det. Den finnes i programmet, uansett hvilken maskin som kjører det.</li>
        <li><strong>Fare:</strong> samlebåndet leser registeret før verdien er skrevet, og får en gammel verdi. Det er bare en fare når det skjer.</li>
        <li><strong>Avstand 3 eller mer:</strong> registerfila skriver i første halvdel av sykelen og leser i andre, så verdien er klar i tide. Det er ingen fare.</li>
      </ul>
      <p>Hvorfor er avstand 2 en fare? Når konsumenten er i ID, er produsenten fortsatt i MEM. Verdien er ikke skrevet ennå. Med avstand 3 er produsenten i WB i samme sykel, og den skrivingen er ferdig før lesingen.</p>

      <h3>2. Finn avhengighetene i programmet</h3>
      <p>Velg programmet, og se hvilke avhengigheter som finnes. Legg merke til hvilke som er farer på dette samlebåndet.</p>
      <SimDatafarer />

      <h3>3. Eksamen: det uten farehåndtering</h3>
      <p>Hva skjer hvis samlebåndet ikke gjør noe med farene? Programmet regner riktig med en gang, men konsumenten kan få en gammel verdi. Oppgaven viser hvordan det ser ut.</p>
      <EksamenK25Verdier />

      <details className="t4160-utvidelse">
        <summary>Hva med WAR og WAW?</summary>
        <p>Samlebåndet her skriver alltid i programrekkefølge, og leser alltid i ID. Da kan ikke en eldre instruksjon skrive etter en nyere, så WAR og WAW gir ingen farer. De hører til utenfor-rekkefølge-utføring, som ikke er med i denne modellen.</p>
      </details>

      <h3>4. Eksamen: dataavhengigheter og datafarer</h3>
      <p>Her skal du finne avhengighetene i et program med løkke, og avgjøre hvilke som er farer. Se hvilke registre som leses og skrives.</p>
      <EksamenD24Avhengigheter />
    </div>
  );
}

// ---- Tema 8.2: Videresending ----

export function Tema82() {
  return (
    <div className="t4160-tema t4160-visuell">
      <p className="t4160-ingress">Videresending sender resultatet direkte til ALU i EX, så instruksjonen ikke trenger å vente til verdien er skrevet til registeret. Det fjerner nesten alle stanser. Eneste unntak er load-use.</p>
      <Mal>
        <span className="t4160-kt t4160-kt-maa">Må kunne selv: kilden til en operand: registerfila, EX/MEM eller MEM/WB</span>
        <span className="t4160-kt t4160-kt-maa">Må kunne selv: sykler med og uten videresending</span>
      </Mal>

      <h3>1. Hvor kommer verdien fra?</h3>
      <Figur tekst="Videresending fra EX/MEM og MEM/WB til ALU-inngangene. ALU får verdien fra den nyeste produsenten.">
        <FigurVideresending />
      </Figur>
      <ul>
        <li><strong>EX/MEM:</strong> ALU-resultatet fra forrige instruksjon, klart én sykel før den er skrevet.</li>
        <li><strong>MEM/WB:</strong> verdien som skal skrives i WB, eller verdien fra et lw som har lest minnet.</li>
        <li><strong>Prioritet:</strong> EX/MEM er nyere enn MEM/WB, så den vinner når begge skriver samme register.</li>
      </ul>

      <h3>2. Sykler med og uten videresending</h3>
      <p>Sammenlign tre måter å håndtere farene på. «Uten håndtering» er ikke riktig, men viser hvordan feil verdier oppstår. «Bare stans» er riktig, men tar lang tid.</p>
      <SimMetoder />

      <h3>3. Eksamen: samlebåndsdiagram</h3>
      <p>Tegn diagrammet for et program med avhengigheter, både med stans og med videresending. Diagrammet viser nøyaktig hvor stansene er.</p>
      <EksamenD23Diagram />

      <h3>4. Eksamen: verdier, stans og videresending</h3>
      <EksamenK24Verdier />
    </div>
  );
}

// ---- Tema 8.3: Videresendingsenheten ----

export function Tema83() {
  return (
    <div className="t4160-tema t4160-visuell">
      <p className="t4160-ingress">Videresendingsenheten velger hvilken verdi ALU skal bruke. Den sammenligner rd i EX/MEM og MEM/WB med rs1 og rs2 i EX, og styrer to multiplekser.</p>
      <Mal>
        <span className="t4160-kt t4160-kt-maa">Må kunne selv: ForwardA og ForwardB</span>
        <span className="t4160-kt t4160-kt-maa">Må kunne selv: prioriteten når flere skriver samme register</span>
      </Mal>

      <h3>1. Reglene</h3>
      <ul>
        <li><strong>ForwardA = 10</strong> når EX/MEM skriver rs1, og rd ≠ x0.</li>
        <li><strong>ForwardA = 01</strong> når MEM/WB skriver rs1, og EX/MEM ikke gjelder.</li>
        <li><strong>ForwardB</strong> følger samme regler for rs2.</li>
        <li><strong>00</strong> betyr at verdien kommer fra registerfila.</li>
      </ul>
      <p>x0 er alltid 0 og skrives aldri, så det er ingen avhengighet på x0. Derfor må rd ≠ 0 kontrolleres i enheten.</p>

      <h3>2. Velg instruksjon, og se multiplekserne</h3>
      <SimVideresending />

      <h3>3. Eksamen: videresendingsenheten</h3>
      <EksamenK25Videresending />
      <EksamenD25Videresending />

      <details className="t4160-utvidelse">
        <summary>Hvorfor har EX/MEM prioritet?</summary>
        <p>EX/MEM holder den nyeste verdien. Hvis både EX/MEM og MEM/WB skriver rs1, er EX/MEM den som skriver sist i programrekkefølge, og det er den verdien som skal brukes.</p>
      </details>
    </div>
  );
}

// ---- Tema 8.4: Stans og load-use ----

export function Tema84() {
  return (
    <div className="t4160-tema t4160-visuell">
      <p className="t4160-ingress">Videresending kan ikke hjelpe i load-use. En verdi fra lw er først klar etter MEM, så konsumenten må vente én sykel. Hazard detection-enheten stanser samlebåndet og setter inn en boble.</p>
      <Mal>
        <span className="t4160-kt t4160-kt-maa">Må kunne selv: hvorfor load-use ikke kan løses med videresending alene</span>
        <span className="t4160-kt t4160-kt-maa">Må kunne selv: hva PCWrite, IF/IDWrite og boblen gjør</span>
      </Mal>

      <h3>1. Hvorfor én stans?</h3>
      <Figur tekst="Den avhengige add må være i EX i sykel 4, men verdien fra lw er bare klar i sykel 5. Derfor blir det én stans, også med videresending.">
        <FigurLoadUse />
      </Figur>

      <h3>2. Stans og boble i datastien</h3>
      <Figur tekst="Faredeteksjonsenheten sjekker to ting: leser lw fra minnet, og skal konsumenten lese et register som lw skriver? Hvis begge er ja, holdes PC og IF/ID, og 0 settes i kontrollsignalene.">
        <FigurFaredeteksjon />
      </Figur>
      <p>Velg programmet og bla sykel for sykel. Når konsumenten står i ID, og lw står i EX eller MEM, oppdager hazard detection-enheten avhengigheten.</p>
      <SimLoadUse />

      <h3>3. Eksamen: hazard detection-enheten</h3>
      <EksamenK25Faredeteksjon />

      <details className="t4160-utvidelse">
        <summary>Hva gjør boblen?</summary>
        <p>Boblen er en instruksjon som ikke gjør noe. Kontrollsignalene for RegWrite, MemRead, MemWrite og Branch settes til 0 i ID/EX. PC og IF/ID holdes, så den samme instruksjonen blir stående i ID.</p>
      </details>
    </div>
  );
}

// ---- Tema 8.5: Kontrollfarer og prediksjon ----

export function Tema85() {
  return (
    <div className="t4160-tema t4160-visuell">
      <p className="t4160-ingress">Et hopp avgjøres i EX, men samlebåndet henter neste instruksjon før det. Hvis gjetningen er feil, må de hentede instruksjonene tømmes. Prediksjon gjør at feilen blir sjeldnere.</p>
      <Mal>
        <span className="t4160-kt t4160-kt-maa">Må kunne selv: hvor mange sykler en feil prediksjon koster</span>
        <span className="t4160-kt t4160-kt-maa">Må kunne selv: 1-bit og 2-bit prediksjon, og tilstandsdiagrammene</span>
        <span className="t4160-kt t4160-kt-slaa">Kan slå opp: figur 4.65 i læreboken for 2-bit</span>
      </Mal>

      <h3>1. Feil prediksjon og flush</h3>
      <p>Med predict-not-taken hentes instruksjonen etter grenen, og den tømmes hvis grenen er tatt. Et tatt hopp koster to sykler med denne designen.</p>
      <SimKontrollfare />

      <h3>2. 1-bit og 2-bit prediksjon</h3>
      <p>1-bit lagrer forrige utfall. 2-bit har fire tilstander, og prediksjonen endrer seg først etter to feil på rad. I en lang løkke bommer 2-bit normalt bare én gang per runde, ved utgangen. 1-bit bommer både ved utgangen og når løkka starter igjen.</p>
      <SimPrediksjon />

      <h3>3. Eksamen: lenket liste i minnet</h3>
      <p>Programmet går gjennom en lenket liste i minnet. Les nodene, og finn verdien i x8 før du ser på neste oppgave.</p>
      <EksamenK26Liste />

      <h3>4. Eksamen: løkke med load-use og kontrollfare</h3>
      <EksamenK26Lokke />

      <h3>5. Eksamen: optimalisering</h3>
      <EksamenK26Optimalisering />

      <h3>6. Eksamen: stans, flush og registerlesing i EX</h3>
      <p>Programmet har en løkke med lw, slt og bne. Registerlesingen skjer i EX, og samlebåndet kan bare stanse, ikke videresende.</p>
      <EksamenK22Tilpasset />
    </div>
  );
}

// ---- Tema 8.6: Strukturfarer og avbrudd ----

export function Tema86() {
  return (
    <div className="t4160-tema t4160-visuell">
      <p className="t4160-ingress">Strukturfarer og avbrudd er den tredje og fjerde gruppen av farer. En strukturfare er en enhet som trengs av to instruksjoner samtidig. Et avbrudd eller unntak kommer uventet, og samlebåndet må ta vare på tilstanden.</p>
      <Mal>
        <span className="t4160-kt t4160-kt-grunn">Grunnforståelse: strukturfarer, med et eksempel</span>
        <span className="t4160-kt t4160-kt-maa">Må kunne selv: SEPC og SCAUSE, og hvilke instruksjoner som tømmes</span>
        <span className="t4160-kt t4160-kt-maa">Må kunne selv: presise og upresise unntak</span>
      </Mal>

      <h3>1. Strukturfarer</h3>
      <p>Hvis instruksjonene og dataene ligger i ett minne med én port, må IF og MEM bruke minnet i samme sykel. Den ene må da vente. Det er en strukturfare. Med separat instruksjonsminne og dataminne, som i datastien i F7, oppstår ikke denne strukturfaren.</p>

      <h3>2. Avbrudd og unntak</h3>
      <Figur tekst="Et unntak i EX. Eldre instruksjoner fullføres, og nyere tømmes. Adressen til instruksjonen lagres i SEPC.">
        <FigurAvbrudd />
      </Figur>
      <ul>
        <li><strong>SEPC:</strong> adressen til instruksjonen som ble avbrutt, så programmet kan fortsette etter behandlingen.</li>
        <li><strong>SCAUSE:</strong> årsaken, for eksempel en ugyldig instruksjon. Hendelsen kommer fra instruksjonen selv, eller fra utenfor prosessoren.</li>
        <li><strong>Presist unntak:</strong> alle eldre instruksjoner er fullført, og alle nyere er tømt. Det gjør at programmet kan fortsette fra SEPC.</li>
        <li><strong>Upresist unntak:</strong> noen eldre instruksjoner er ikke fullført, eller nyere har endret tilstanden. Det er vanskeligere å gjenopprette.</li>
      </ul>
      <p>Slik håndterer RISC-V et unntak:</p>
      <ol className="t4160-kjede-vertikal">
        <li><span className="t4160-steg-nr">1</span>Lagre adressen til instruksjonen i SEPC.</li>
        <li><span className="t4160-steg-nr">2</span>Lagre årsaken i SCAUSE.</li>
        <li><span className="t4160-steg-nr">3</span>Hopp til operativsystemet på en fast adresse.</li>
        <li><span className="t4160-steg-nr">4</span>Operativsystemet håndterer unntaket, og kan starte programmet på nytt fra SEPC.</li>
      </ol>

      <h3>3. Se strukturfaren</h3>
      <p>Velg om instruksjonene og dataene ligger i ett minne eller i to. Se hvilken sykel konflikten oppstår i, og hvordan boblen løser den.</p>
      <FigurStrukturfare />

      <h3>4. Unntak og avbrudd</h3>
      <p>Velg hendelsen, og følg den steg for steg. Legg merke til hvilke instruksjoner som fullføres, hvilke som tømmes, og hva som lagres i SEPC og SCAUSE.</p>
      <FigurUnntakAvbrudd />
    </div>
  );
}

// ---- Oversikten ----

export function OversiktF8() {
  return (
    <div className="t4160-tema t4160-visuell">
      <p className="t4160-ingress">
        Denne forelesningen handler om farene på samlebåndet, og hvordan de håndteres. Vi bruker det samme samlebåndet som i F7, og ser hva videresending, stans og prediksjon gjør med sykler og riktige verdier.
      </p>

      <h3>Slik bruker du forelesningen</h3>
      <ol className="t4160-kjede-vertikal">
        {TRINN.map((t, n) => <li key={n}><span className="t4160-steg-nr">{n + 1}</span>{t}</li>)}
      </ol>

      <h3>Læringsmål og eksamen</h3>
      <table className="t4160-tabell">
        <thead><tr><th>Læringsmål</th><th>Der i forelesningen</th><th>Eksamen</th></tr></thead>
        <tbody>
          <tr><td>T5.1 Avhengighet og fare, og de tre hovedgruppene</td><td>Tema 8.1, 8.6</td><td>K25 3.1–3.3, D24 4.1–4.2</td></tr>
          <tr><td>T5.1 Videresending og stans for datafarer, og ytelse</td><td>Tema 8.2–8.4</td><td>23D 4b og 4c, K24 3.1 og 3.3, K25 3.4–3.5, D25 6.3 (illustrasjon), D24 4.3</td></tr>
          <tr><td>T5.1 Kontrollfarer med stans og prediksjon, og ytelse</td><td>Tema 8.5</td><td>K26 5.3–5.5</td></tr>
          <tr><td>T5.1 De fire strategiene for å løse farer</td><td>Tema 8.2–8.5 (oversikt)</td><td>Ikke eget spørsmål</td></tr>
          <tr><td>T5.2 Unntak og avbrudd, og presise unntak</td><td>Tema 8.6</td><td>Ikke eget spørsmål i denne samlingen</td></tr>
          <tr><td>T5.2 Presise unntak i ut-av-rekkefølge-prosessorer</td><td>Forelesning 9</td><td>Ikke i F8</td></tr>
        </tbody>
      </table>
      <p className="t4160-merk">
        Læreboken dekker kapittel 4.8 (datafarer), 4.9 (kontrollfarer) og 4.10 (unntak). Figur 4.65 er tilstandsdiagrammet for 2-bit prediksjon. Figurene er laget for dette læremiddelet, og bruker samme stegfarger som F7.
      </p>
    </div>
  );
}
