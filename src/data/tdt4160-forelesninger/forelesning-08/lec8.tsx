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
  FigurAvbrudd, FigurAvstand, FigurCpi, FigurFireStrategier, FigurHoppstrategier, FigurKildeUnntakAvbrudd,
  FigurPresiseUnntak, FigurSamlebandSteg, FigurStansPaaGrener, FigurTreTyperFarer,
} from "./lec8-visuelt";
import { FigurSamlebandsprosessor } from "./lec8-prosessor";
import {
  AVSTAND_PROGRAM, AVSTAND_START, BEQ_PROGRAM, BEQ_START, DATA_PROGRAM, DATA_START, LOAD_USE_PROGRAM, LOAD_USE_START,
  VIDERE_PROGRAM, VIDERE_START, kjør, simuler, tilstandsoverganger,
} from "./lec8-logikk";
import { Eksempel } from "./lec8-gjennomgang";
import { gruppeFraSim, idealRader, idealSykler } from "./lec8-klokke";

// Forelesning 8 følger foreleserens temainndeling. Alle eksemplene bruker foreleserens egne instruksjoner og verdier.
// Hvert samlebåndseksempel har klokkesyklusoversikten: instruksjonene nedover og klokkesyklusene bortover.
// Først vises samlebåndet uten farer, så farene uten tiltak, så tiltaket, og til slutt steg for steg.
// Eksamensoppgavene ligger etter gjennomgangen.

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

// ---- Simuleringene. Hvert eksempel brukes gjennomgående i ett tema. ----

const dataSpor = kjør(DATA_PROGRAM, DATA_START);
const dataUtenTiltak = simuler(dataSpor, { modus: "ingen", lesing: "ID" });
const dataVidere = simuler(dataSpor, { modus: "videresending", lesing: "ID" });

const avstandSpor = kjør(AVSTAND_PROGRAM, AVSTAND_START);
const avstandUtenTiltak = simuler(avstandSpor, { modus: "ingen", lesing: "ID" });
const avstandVidere = simuler(avstandSpor, { modus: "videresending", lesing: "ID" });

const videreSpor = kjør(VIDERE_PROGRAM, VIDERE_START);
const videreUtenTiltak = simuler(videreSpor, { modus: "ingen", lesing: "ID" });
const videreSim = simuler(videreSpor, { modus: "videresending", lesing: "ID" });

const luSpor = kjør(LOAD_USE_PROGRAM, LOAD_USE_START);
const luUtenTiltak = simuler(luSpor, { modus: "ingen", lesing: "ID" });
const luSim = simuler(luSpor, { modus: "videresending", lesing: "ID" });
// Sykelen der load-use stanser: den første sykelen der en instruksjon står i stans.
const luStans = luSim.rader.flatMap(r => r.celler.filter(x => x.s === "S").map(x => x.c))[0] ?? 1;

const beqSpor = kjør(BEQ_PROGRAM, BEQ_START);
const beqStans = simuler(beqSpor, { modus: "stans", lesing: "ID" });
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

      <Seksjon tittel="Samlebåndet uten farer">
        <p>Hver instruksjon går gjennom IF, ID, EX, MEM og WB. Når ingenting står i veien, starter en ny instruksjon i hver sykel.</p>
        <FigurSamlebandSteg />
      </Seksjon>

      <Seksjon tittel="Avhengighet, og når den blir en fare">
        <p>En avhengighet er at en instruksjon leser et register som en tidligere instruksjon skriver. Den er en egenskap ved programmet, og finnes uansett hvilken prosessor vi bruker.</p>
        <p>Den blir en fare når samlebåndet leser registeret før verdien er skrevet. Eksempelet under har to avhengigheter til <code>add</code>.</p>
        <Eksempel
          tittel="Datafare: addi, addi og add"
          program={DATA_PROGRAM}
          start={DATA_START}
          navn={{ 6: "t1", 7: "t2", 8: "s0" }}
          merknad={{ "1": "skriver t1", "2": "skriver t2", "3": "leser t1 og t2" }}
          grupper={[
            {
              tittel: "Uten farer",
              tekst: <p>Hver instruksjon starter én sykel etter den forrige. Slik ser samlebåndet ut når ingen instruksjon venter.</p>,
              rader: idealRader(dataSpor),
              sykler: idealSykler(dataSpor),
            },
            gruppeFraSim(
              "Med datafarer, uten tiltak",
              <p>Stiplede piler går fra WB, der verdien skrives, til ID, der den leses. <code>add</code> leser t1 og t2 i ID i sykel 4, men begge skrives først i sykel 5 og 6. Feil verdi er markert med rødt.</p>,
              dataUtenTiltak,
              { avhengighet: true, feil: true },
            ),
            gruppeFraSim(
              "Med videresending",
              <p>Oransje piler viser at verdiene hentes fra EX/MEM og MEM/WB. Oversikten får ingen stans, og alle verdier blir riktige.</p>,
              dataVidere,
              { videresending: true },
            ),
          ]}
        />
      </Seksjon>

      <Seksjon tittel="Tre typer farer">
        <FigurTreTyperFarer />
        <p><strong>Strukturfare:</strong> to instruksjoner trenger samme enhet i samme sykel. <strong>Datafare:</strong> en instruksjon leser et register før det er skrevet. <strong>Kontrollfare:</strong> et hopp er ikke avgjort, så neste instruksjon er ukjent.</p>
      </Seksjon>

      <Seksjon tittel="Fire strategier">
        <p>Samlebåndet kan håndtere farer på fire måter. Unngåelse betyr at ressursene ikke deles, for eksempel separate minner for instruksjoner og data. Videresending og stans løser datafarer. Prediksjon løser kontrollfarer.</p>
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
        <p>Avstanden er hvor mange plasser etter den første instruksjonen den andre står. Avstand 1 og 2 gir datafare. Avstand 3 gir ingen, fordi registeret skrives i første halvdel av WB og leses i andre halvdel av ID.</p>
        <FigurAvstand />
        <Eksempel
          tittel="Avstand: sub, and, or, add og sw"
          program={AVSTAND_PROGRAM}
          start={AVSTAND_START}
          navn={{ 1: "x1", 2: "x2", 3: "x3" }}
          merknad={{ "1": "skriver x2", "2": "leser x2 for tidlig", "3": "leser x2 for tidlig", "4": "leser x2 etter WB", "5": "leser x2 etter WB" }}
          grupper={[
            {
              tittel: "Uten farer",
              tekst: <p>Slik ser samlebåndet ut når ingen instruksjon venter.</p>,
              rader: idealRader(avstandSpor),
              sykler: idealSykler(avstandSpor),
            },
            gruppeFraSim(
              "Med datafarer, uten tiltak",
              <p>and og or leser x2 før sub har skrevet den. add og sw kommer lenge nok etter, og leser riktig verdi.</p>,
              avstandUtenTiltak,
              { avhengighet: true, feil: true },
            ),
            gruppeFraSim(
              "Med videresending",
              <p>Verdien hentes fra EX/MEM til and, og fra MEM/WB til or. Ingen instruksjon må vente.</p>,
              avstandVidere,
              { videresending: true },
            ),
          ]}
        />
      </Seksjon>

      <Seksjon tittel="Videresending">
        <p>Resultatet finnes i samlebåndsregistrene før det er skrevet til registerfila. Videresending sender det direkte til ALU.</p>
        <p>Eksempelet er <code>add x3, x1, x2</code>, <code>sub x4, x3, x2</code> og <code>mul x5, x2, x3</code>. Trykk Neste for å gå én sykel om gangen.</p>
        <Eksempel
          tittel="Videresending: add, sub og mul"
          program={VIDERE_PROGRAM}
          start={VIDERE_START}
          merknad={{ "1": "skriver x3", "2": "leser x3", "3": "leser x3" }}
          grupper={[
            {
              tittel: "Uten farer",
              tekst: <p>Slik ser samlebåndet ut når ingen instruksjon venter.</p>,
              rader: idealRader(videreSpor),
              sykler: idealSykler(videreSpor),
            },
            gruppeFraSim(
              "Med datafarer, uten tiltak",
              <p>sub og mul leser x3 før add har skrevet den. Feil verdi er markert med rødt.</p>,
              videreUtenTiltak,
              { avhengighet: true, feil: true },
            ),
          ]}
          steg={{
            tittel: "Med videresending, steg for steg",
            spor: videreSpor,
            sim: videreSim,
            visning: { videresending: true, avhengighet: false, feil: true },
            forklaringer: [
              "add x3, x1, x2 hentes.",
              "add leser x1 og x2 i ID. sub hentes.",
              "add regner ut 5 + 10 = 15 i EX. sub leser x2 i ID, men x3 er ikke skrevet ennå.",
              "sub trenger x3 i EX. Verdien 15 ligger i EX/MEM, så ALU henter den derfra (oransje pil).",
              "mul trenger x3 i EX. add er i WB, så verdien ligger i MEM/WB, og videresendes derfra (oransje pil).",
              "sub er i MEM, og add skriver x3 = 15 i WB.",
              "mul skriver x5 = 10 · 15 = 150 i WB. Alle tre er ferdige uten stans.",
            ],
          }}
        />
        <h4>Videresendingsenheten</h4>
        <p>Videresendingsenheten sammenligner rs1 og rs2 i ID/EX med rd i EX/MEM og MEM/WB. Den styrer to multipleksere, ForwardA og ForwardB, på ALU-inngangene. Hvis EX/MEM skriver samme register, velges den, fordi den er nyest. Registeret x0 skrives aldri, så det gir aldri en avhengighet.</p>
        <p>Figuren under er hele prosessoren. Ved sykel 4 er sub i EX, og ForwardA velger verdien fra EX/MEM, fordi add skriver x3 der.</p>
        <div className="t4160-f8-scroll"><FigurSamlebandsprosessor sim={videreSim} spor={videreSpor} c={4} aria="Videresendingsenheten i sykel 4" /></div>
      </Seksjon>

      <Seksjon tittel="Load-use: videresending holder ikke alltid">
        <p>En verdi fra <code>lw</code> er først klar i slutten av MEM. Videresending kan ikke sende den tilbake i tid, så den neste instruksjonen må vente ett steg.</p>
        <Eksempel
          tittel="Load-use: lw og add"
          program={LOAD_USE_PROGRAM}
          start={LOAD_USE_START}
          merknad={{ "1": "leser verdien fra minnet 1024", "2": "trenger x3 for tidlig" }}
          grupper={[
            {
              tittel: "Uten farer",
              tekst: <p>Slik ser samlebåndet ut når ingen instruksjon venter.</p>,
              rader: idealRader(luSpor),
              sykler: idealSykler(luSpor),
            },
            gruppeFraSim(
              "Med datafare, uten tiltak",
              <p>add trenger x3 i ID i sykel 3, men lw har ikke lest minnet før i MEM. Verdien er feil.</p>,
              luUtenTiltak,
              { avhengighet: true, feil: true },
            ),
          ]}
          steg={{
            tittel: "Med stans og videresending, steg for steg",
            spor: luSpor,
            sim: luSim,
            visning: { videresending: true, feil: true },
            forklaringer: [
              "lw hentes.",
              "lw leser adressen x1 i ID. add hentes.",
              "lw regner ut adressen 1024 i EX. add leser x3 i ID, men lw har ikke hentet verdien ennå.",
              "lw leser 10 fra minnet i MEM. add settes i stans for ett steg (amber boks).",
              "lw har 10 i MEM/WB, og add videresender den til ALU i EX (oransje pil).",
              "add regner ut 10 + 5 = 15 i MEM.",
              "add skriver x4 = 15 i WB.",
            ],
          }}
        />
        <h4>Faredeteksjonsenheten</h4>
        <p>Faredeteksjonsenheten stiller to spørsmål: skal vi lese fra minnet i EX? Og skal neste instruksjon lese registeret som den skriver? Hvis svaret er ja på begge, gjør den to ting: den setter kontrollsignalene til 0 i ID/EX, slik at det settes inn en boble, og den holder PC og IF/ID i én sykel.</p>
        <p>Faredeteksjonsenheten ser etter load-use i ID. Når add står i ID og lw står i EX, settes kontrollsignalene til 0, og PC og IF/ID holder verdien sin.</p>
        <div className="t4160-f8-scroll"><FigurSamlebandsprosessor sim={luSim} spor={luSpor} c={luStans} aria="Faredeteksjonsenheten i stans" /></div>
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
        <p>Uten hopp ville CPI vært 1. Hvis samlebåndet alltid venter på hoppet, starter neste instruksjon to sykler senere enn den ideelle.</p>
        <FigurStansPaaGrener />
        <Eksempel
          tittel="Beq som tas"
          program={BEQ_PROGRAM}
          start={BEQ_START}
          merknad={{
            "0": "avgjøres i EX",
            "4": "hentes før hoppet er avgjort",
            "8": "hoppes over",
            "12": "hoppes over",
            "16": "hoppet går hit",
          }}
          grupper={[
            {
              tittel: "Perfekt prediksjon (ikke realiserbar)",
              tekst: <p>Neste instruksjon er adresse 16, og hentes i sykel 2. Ingenting går tapt.</p>,
              rader: idealRader(beqSpor),
              sykler: idealSykler(beqSpor),
            },
            gruppeFraSim(
              "Stans på hvert hopp",
              <p>Samlebåndet venter til hoppet er avgjort i EX. Neste instruksjon hentes først i sykel 4, og to sykler går tapt.</p>,
              beqStans,
              {},
            ),
          ]}
          steg={{
            tittel: "Predict-not-taken, steg for steg",
            spor: beqSpor,
            sim: beqSim,
            visning: {},
            forklaringer: [
              "beq hentes.",
              "beq leser x1 og x2 i ID. Samlebåndet henter adresse 4, før vi vet om hoppet tas.",
              "beq regner ut x1 = x2 i EX, så hoppet tas. Instruksjonen fra adresse 4 er feil, og tømmes.",
              "Instruksjonen fra adresse 8 tømmes. Samlebåndet henter adresse 16, som er hoppmålet.",
              "Instruksjonen på 16 leser i ID.",
              "Instruksjonen på 16 regner ut i EX.",
              "Instruksjonen på 16 er i MEM.",
              "Instruksjonen på 16 skriver i WB. To sykler gikk tapt på grunn av hoppet.",
            ],
          }}
        />
        <p>Predict-not-taken gjetter at hoppet ikke tas, og henter neste instruksjon med en gang. Hvis hoppet tas, er de hentede instruksjonene feil. De fjernes fra samlebåndet, og det kalles flush. Flushen gjøres ved å sette kontrollsignalene til 0 i IF, ID og EX.</p>
        <FigurHoppstrategier />
      </Seksjon>

      <Seksjon tittel="Hva betyr det for ytelsen?">
        <p>CPI er gjennomsnittlig antall sykler per instruksjon. Hvis andelen hopp er R, og hvert hopp koster 2 ekstra sykler, blir CPI = R · 3 + (1 − R) · 1.</p>
        <FigurCpi />
        <details className="t4160-utvidelse">
          <summary>Prøv selv: regn ut CPI</summary>
          <p>Hva blir CPI hvis 15 % av instruksjonene er hopp, og hvert hopp koster 2 ekstra sykler? Svar: 0,15 · 3 + 0,85 · 1 = 1,30. Det gir 30 % tap. Med 5 sykler per hopp og 20 % hopp blir CPI = 0,2 · 5 + 0,8 · 1 = 1,8, altså 80 % tap.</p>
        </details>
      </Seksjon>

      <Seksjon tittel="Avgjør hoppet tidligere">
        <p>Jo tidligere hoppet er avgjort, desto færre instruksjoner må tømmes. Hvis hoppet avgjøres i ID, må måladressen og likheten regnes ut i ID. Da trengs videresending og faredeteksjon også til ID.</p>
        <EksamenK26Optimalisering />
      </Seksjon>

      <Seksjon tittel="Mer avansert prediksjon">
        <p>Hopp er ikke tilfeldige. Dynamisk prediksjon bruker maskinvare som husker hva forgreningen gjorde sist, og kanskje de siste n gangene den ble sett. 2-bit prediksjon endrer gjetning først etter to feil på rad.</p>
        <table className="t4160-tabell">
          <thead>
            <tr><th>Tilstand</th><th>Hopp tas</th><th>Hopp tas ikke</th></tr>
          </thead>
          <tbody>
            {[0, 1, 2, 3].map(s => {
              const til = tilstandsoverganger("2-bit");
              const tatt = til.find(o => o.fra === s && o.tatt)?.til;
              const ikke = til.find(o => o.fra === s && !o.tatt)?.til;
              const forutsier = s >= 2 ? "forutsier tatt" : "forutsier ikke tatt";
              return (
                <tr key={s}>
                  <td>{s} ({forutsier})</td>
                  <td>→ {tatt}</td>
                  <td>→ {ikke}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
        <details className="t4160-utvidelse">
          <summary>Hva med mer avansert prediksjon?</summary>
          <p>En branch target buffer (BTB) husker hvor et hopp gikk sist. Prediktoren kan også bruke historikken av de siste grenene.</p>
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
        <p><strong>Unntak</strong> er en uventet endring i kontrollflyten, for eksempel en ikke-implementert instruksjon. Kilden er instruksjonen selv. <strong>Avbrudd</strong> er et unntak der kilden er utenfor prosessoren, for eksempel I/O. Ordene brukes ikke konsekvent, men det er nyttig å skille mellom interne og eksterne kilder.</p>
        <FigurKildeUnntakAvbrudd />
      </Seksjon>

      <Seksjon tittel="Hva skjer i prosessoren?">
        <p>Når et unntak oppstår i en RISC-V-maskin, må vi:</p>
        <ol className="t4160-kjede-vertikal">
          <li><span className="t4160-steg-nr">1</span>Lagre adressen til instruksjonen i SEPC.</li>
          <li><span className="t4160-steg-nr">2</span>Lagre grunnen til unntaket i SCAUSE.</li>
          <li><span className="t4160-steg-nr">3</span>Overføre kontrollen til operativsystemet på en fast adresse.</li>
          <li><span className="t4160-steg-nr">4</span>Operativsystemet håndterer unntaket, og kan starte programmet på nytt fra SEPC.</li>
        </ol>
        <p>Det ligner et funksjonskall, men applikasjonen er ikke med. Prosessoren og operativsystemet samarbeider om å håndtere unntaket.</p>
        <FigurAvbrudd />
        <details className="t4160-utvidelse">
          <summary>Alternativ: vektoriserte unntak</summary>
          <p>Med vektoriserte unntak hopper prosessoren til ulike adresser for ulike unntak. Da trenger den ikke SCAUSE, siden adressen forteller årsaken. SEPC lagres fortsatt.</p>
        </details>
      </Seksjon>

      <Seksjon tittel="Presise unntak">
        <p>For at operativsystemet skal kunne håndtere unntaket, må tilstanden være som om alle instruksjoner før har kjørt, og ingen etter. Det kalles et <strong>presist unntak</strong>. Programmet kan da startes på nytt fra SEPC.</p>
        <table className="t4160-tabell t4160-f8-presise">
          <thead>
            <tr><th>Instruksjon</th><th>Status ved unntak</th></tr>
          </thead>
          <tbody>
            <tr><td><code>add x3, x2, x1</code></td><td>Alle instruksjoner før har kjørt</td></tr>
            <tr><td><code>add x6, x5, x4</code></td><td>Alle instruksjoner før har kjørt</td></tr>
            <tr><td><code>xxx</code></td><td>Ikke-implementert instruksjon: unntaket</td></tr>
            <tr><td><code>sub x3, x2, x1</code></td><td>Må fjernes (flush)</td></tr>
            <tr><td><code>sub x6, x5, x4</code></td><td>Må fjernes (flush)</td></tr>
          </tbody>
        </table>
        <FigurPresiseUnntak />
      </Seksjon>

      <Seksjon tittel="Implementere støtte for unntak">
        <p>Figuren under viser prosessoren med støtte for unntak. Adressen lagres i SEPC, årsaken i SCAUSE, og PC settes til den faste adressen.</p>
        <div className="t4160-f8-scroll"><FigurSamlebandsprosessor unntak aria="Prosessoren med støtte for unntak" /></div>
        <p>Unntaket oppdages i en av de fem stegene. Prosessoren lagrer PC i SEPC og årsaken i SCAUSE, setter PC til den faste adressen, og tømmer de instruksjonene som er hentet etter unntaket. Det gjøres ved å sette kontrollsignalene til 0 i IF/ID, ID/EX og EX/MEM.</p>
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
