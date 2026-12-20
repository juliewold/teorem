import { KunnskapsTag } from "../shared/innhold";
import { type ReactNode } from "react";
import { ForelesningOversikt, OvDuo, OvKjede } from "../shared/oversikt";
import { LAERINGSMAL_FOR_FORELESNING } from "../laeringsmal";
import { FL_BASE } from "../routes";
import {
  EksamenD24Avhengigheter, EksamenD25Videresending, EksamenK24Verdier, EksamenK25Faredeteksjon, EksamenK25Verdier,
  EksamenK25Videresending, EksamenK26Liste, EksamenK26Lokke, EksamenK26Optimalisering,
} from "./lec8-eksamen";
import {
  FigurAvbrudd, FigurAvstand, FigurCpi, FigurFireStrategier, FigurHoppstrategier, FigurKildeUnntakAvbrudd,
  FigurPresiseUnntak, FigurSamlebandSteg, FigurStansPaaGrener, FigurTreTyperFarer,
} from "./lec8-visuelt";
import { FigurSamlebandsprosessor } from "./lec8-prosessor";
import {
  BEQ_PROGRAM, BEQ_START, DATA_PROGRAM, DATA_START, LOAD_USE_PROGRAM, LOAD_USE_START,
  VIDERE_PROGRAM, VIDERE_START, kjør, simuler, tilstandsoverganger,
} from "./lec8-logikk";
import { Eksempel } from "./lec8-gjennomgang";
import { gruppeFraSim, idealRader, idealSykler } from "./lec8-klokke";

// Forelesning 8: farer på samlebåndet, datafarer, kontrollfarer og unntak. Hvert begrep har ett eksempel.
// Hvert samlebåndseksempel viser klokkesyklusoversikten, og prosessorfiguren følger samme sykel i gjennomgangen.

function Mal({ children }: { children: ReactNode }) {
  return <div className="t4160-mal-rad t4160-f8-mal">{children}</div>;
}

function Seksjon({ tittel, children }: { tittel: string; children: ReactNode }) {
  return (
    <section className="t4160-f8-seksjon">
      <h3>{tittel}</h3>
      {children}
    </section>
  );
}

// ---- Simuleringene. Hvert eksempel brukes i ett tema. ----

const dataSpor = kjør(DATA_PROGRAM, DATA_START);
const dataUtenTiltak = simuler(dataSpor, { modus: "ingen", lesing: "ID" });

const videreSpor = kjør(VIDERE_PROGRAM, VIDERE_START);
const videreUtenTiltak = simuler(videreSpor, { modus: "ingen", lesing: "ID" });
const videreSim = simuler(videreSpor, { modus: "videresending", lesing: "ID" });

const luSpor = kjør(LOAD_USE_PROGRAM, LOAD_USE_START);
const luUtenTiltak = simuler(luSpor, { modus: "ingen", lesing: "ID" });
const luSim = simuler(luSpor, { modus: "videresending", lesing: "ID" });

const beqSpor = kjør(BEQ_PROGRAM, BEQ_START);
const beqStans = simuler(beqSpor, { modus: "stans", lesing: "ID" });
const beqSim = simuler(beqSpor, { modus: "videresending", lesing: "ID", prediksjon: "ikke-tatt" });

// ---- Tema 1: Farer på samlebåndet ----

export function TemaFarer() {
  return (
    <div className="t4160-tema t4160-visuell">
      <p className="t4160-ingress">Samlebåndet starter en ny instruksjon i hver sykel. Problemet oppstår når en instruksjon trenger noe som en tidligere ikke er ferdig med.</p>
      <Mal>
        <span className="t4160-kt t4160-kt-maa">Må kunne selv: forskjellen på en avhengighet og en fare</span>
        <span className="t4160-kt t4160-kt-maa">Må kunne selv: de tre typene farer og de fire strategiene</span>
      </Mal>

      <Seksjon tittel="Samlebåndet uten farer">
        <p>Hver instruksjon går gjennom IF, ID, EX, MEM og WB. Uten farer starter en ny instruksjon i hver sykel.</p>
        <FigurSamlebandSteg />
      </Seksjon>

      <Seksjon tittel="Avhengighet og fare">
        <p>En avhengighet er en egenskap ved programmet: en instruksjon leser et register som en tidligere skriver. Den blir en fare når samlebåndet leser registeret før verdien er skrevet.</p>
        <Eksempel
          tittel="Datafare: addi, addi og add"
          program={DATA_PROGRAM}
          start={DATA_START}
          navn={{ 6: "t1", 7: "t2", 8: "s0" }}
          merknad={{ "1": "skriver t1", "2": "skriver t2", "3": "leser t1 og t2" }}
          grupper={[
            {
              tittel: "Uten farer",
              tekst: <p>Hver instruksjon starter én sykel etter den forrige.</p>,
              rader: idealRader(dataSpor),
              sykler: idealSykler(dataSpor),
            },
            gruppeFraSim(
              "Med datafare, uten tiltak",
              <p>add leser t1 og t2 i ID i sykel 4, men de skrives først i sykel 5 og 6. Feil verdi er rød.</p>,
              dataUtenTiltak,
              { avhengighet: true, feil: true },
            ),
          ]}
        />
      </Seksjon>

      <Seksjon tittel="Tre typer farer">
        <FigurTreTyperFarer />
        <p><strong>Strukturfare:</strong> to instruksjoner trenger samme enhet i samme sykel. <strong>Datafare:</strong> en instruksjon leser et register før det er skrevet. <strong>Kontrollfare:</strong> et hopp er ikke avgjort.</p>
      </Seksjon>

      <Seksjon tittel="Fire strategier">
        <FigurFireStrategier />
        <p>Unngåelse deler ikke ressurser, for eksempel separate minner for instruksjoner og data. Videresending og stans løser datafarer. Prediksjon løser kontrollfarer.</p>
      </Seksjon>
    </div>
  );
}

// ---- Tema 2: Datafarer ----

export function TemaDatafarer() {
  return (
    <div className="t4160-tema t4160-visuell">
      <p className="t4160-ingress">En datafare oppstår når en instruksjon leser et register for tidlig. Videresending løser de fleste. Load-use må stanse ett steg.</p>
      <Mal>
        <span className="t4160-kt t4160-kt-maa">Må kunne selv: når en avhengighet blir en datafare</span>
        <span className="t4160-kt t4160-kt-maa">Må kunne selv: videresending fra EX/MEM og MEM/WB, og når stans trengs</span>
      </Mal>

      <Seksjon tittel="Når oppstår datafaren?">
        <p>Avstand 1 og 2 gir datafare. Avstand 3 gir ingen: registeret skrives i første halvdel av WB, og leses i andre halvdel av ID i samme sykel.</p>
        <FigurAvstand />
      </Seksjon>

      <Seksjon tittel="Videresending">
        <p>Verdien finnes i EX/MEM og MEM/WB før den er skrevet til registerfila. Videresendingsenheten sender den direkte til ALU. Trykk Neste for å gå én sykel om gangen.</p>
        <Eksempel
          tittel="Videresending: add, sub og mul"
          program={VIDERE_PROGRAM}
          start={VIDERE_START}
          merknad={{ "1": "skriver x3", "2": "leser x3", "3": "leser x3" }}
          grupper={[
            gruppeFraSim(
              "Uten tiltak",
              <p>sub og mul leser x3 før add har skrevet den. Feil verdi er rød.</p>,
              videreUtenTiltak,
              { avhengighet: true, feil: true },
            ),
          ]}
          steg={{
            tittel: "Med videresending, steg for steg",
            spor: videreSpor,
            sim: videreSim,
            visning: { videresending: true, feil: true },
            forklaringer: [
              "I1 (add) hentes.",
              "I1 leser x1 og x2 i ID. I2 (sub) hentes.",
              "I1 regner ut 5 + 10 = 15 i EX. I2 leser x3 i ID, men I1 har ikke skrevet x3 ennå. I3 (mul) hentes.",
              "I2 trenger x3 i EX. Verdien 15 ligger i EX/MEM, og ForwardA velger den. I3 leser x2 i ID.",
              "I1 skriver x3 = 15 i WB. I3 trenger x3 i EX, og ForwardB henter 15 fra MEM/WB. 10 · 15 = 150.",
              "I2 skriver x4 = 5 i WB.",
              "I3 skriver x5 = 150 i WB. Ingen stans.",
            ],
          }}
        />
        <h4>Videresendingsenheten</h4>
        <p>Enheten sammenligner Rs1 og Rs2 i ID/EX med Rd i EX/MEM og MEM/WB. Hvis begge skriver samme register, velges EX/MEM, fordi det er den nyeste verdien. Registeret x0 gir aldri avhengighet.</p>
      </Seksjon>

      <Seksjon tittel="Load-use: stans må til">
        <p>En verdi fra <code>lw</code> er klar først i slutten av MEM. Videresending kan ikke sende den tilbake i tid, så instruksjonen som bruker den rett etter må stanse ett steg.</p>
        <Eksempel
          tittel="Load-use: lw og add"
          program={LOAD_USE_PROGRAM}
          start={LOAD_USE_START}
          merknad={{ "1": "leser minnet på 1024", "2": "trenger x3 for tidlig" }}
          grupper={[
            gruppeFraSim(
              "Uten stans",
              <p>add leser x3 i ID før lw har lest minnet. Verdien er feil.</p>,
              luUtenTiltak,
              { avhengighet: true, feil: true },
            ),
          ]}
          steg={{
            tittel: "Med stans, steg for steg",
            spor: luSpor,
            sim: luSim,
            visning: { videresending: true, feil: true },
            forklaringer: [
              "I1 (lw) hentes.",
              "I1 leser x1 i ID. I2 (add) hentes.",
              "I1 regner ut adressen 1024 i EX. Faredeteksjonsenheten ser at I2 leser x3, som I1 henter fra minnet.",
              "I2 stanser ett steg i ID, og PC og IF/ID holder verdien sin. I1 leser 10 fra minnet i MEM.",
              "I1 skriver x3 = 10 i WB. I2 får 10 fra MEM/WB (ForwardA) i EX, og regner 10 + 5 = 15.",
              "I2 er i MEM med 15.",
              "I2 skriver x4 = 15 i WB.",
            ],
          }}
        />
        <h4>Faredeteksjonsenheten</h4>
        <p>Enheten stiller to spørsmål: leser instruksjonen i EX fra minnet? Og skriver den til et register som neste instruksjon leser? Hvis begge er ja, settes kontrollsignalene til 0 i ID/EX, og PC og IF/ID holder verdien sin i én sykel.</p>
      </Seksjon>

      <Seksjon tittel="Eksamen: avhengigheter, videresending og stans">
        <EksamenK25Verdier />
        <EksamenD24Avhengigheter />
        <EksamenK25Videresending />
        <EksamenD25Videresending />
        <EksamenK25Faredeteksjon />
        <EksamenK24Verdier />
      </Seksjon>
    </div>
  );
}

// ---- Tema 3: Kontrollfarer ----

export function TemaKontrollfarer() {
  return (
    <div className="t4160-tema t4160-visuell">
      <p className="t4160-ingress">Et betinget hopp avgjøres i EX. Samlebåndet har da hentet to instruksjoner til, som kan være feil.</p>
      <Mal>
        <span className="t4160-kt t4160-kt-maa">Må kunne selv: hvorfor hopp koster sykler</span>
        <span className="t4160-kt t4160-kt-maa">Må kunne selv: predict-not-taken med flush</span>
        <span className="t4160-kt t4160-kt-maa">Må kunne selv: CPI for et program med hopp</span>
      </Mal>

      <Seksjon tittel="Hva koster et hopp?">
        <FigurStansPaaGrener />
        <p><strong>Stans:</strong> vent til hoppet er avgjort. Da koster hvert hopp to sykler.</p>
      </Seksjon>

      <Seksjon tittel="Ytelse">
        <p>CPI er gjennomsnittlig antall sykler per instruksjon. Hvis andelen hopp er R, og hvert hopp koster 2 tapte sykler (stans på alle hopp), er CPI = 1 + 2 · R.</p>
        <p>Eksempel: 15 % hopp gir CPI = 1 + 2 · 0,15 = 1,3, altså 30 % tap.</p>
        <FigurCpi />
      </Seksjon>

      <Seksjon tittel="Predict-not-taken: beq som tas">
        <p><strong>Predict-not-taken:</strong> hent neste instruksjon med en gang, som om hoppet ikke ble tatt. Hvis hoppet tas, tømmes de feilaktige instruksjonene med flush. Da koster hoppet to sykler, men bare når det tas.</p>
        <Eksempel
          tittel="Beq som tas"
          program={BEQ_PROGRAM}
          start={BEQ_START}
          merknad={{ "0": "avgjøres i EX", "4": "hentes før hoppet er avgjort", "8": "hentes, men tømmes", "16": "hoppmålet" }}
          grupper={[
            {
              tittel: "Uten hopp-kostnad (ikke realiserbar)",
              tekst: <p>Neste instruksjon hentes i sykel 2. Ingenting går tapt.</p>,
              rader: idealRader(beqSpor),
              sykler: idealSykler(beqSpor),
            },
            gruppeFraSim(
              "Stans på hvert hopp",
              <p>Samlebåndet venter til hoppet er avgjort. Neste instruksjon hentes i sykel 4, og to sykler går tapt.</p>,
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
              "beq leser x1 og x2 i ID. Adresse 4 hentes før vi vet om hoppet tas.",
              "beq regner ut i EX at hoppet tas. Adresse 4 i ID og adresse 8 i IF er feil, og tømmes.",
              "Adresse 16, hoppmålet, hentes.",
              "Instruksjonen på 16 leser i ID.",
              "Instruksjonen på 16 regner ut i EX.",
              "Instruksjonen på 16 er i MEM.",
              "Instruksjonen på 16 skriver i WB. To sykler gikk tapt på grunn av hoppet.",
            ],
          }}
        />
      </Seksjon>

      <Seksjon tittel="Avgjør hoppet tidligere">
        <p>Hvis hoppet avgjøres i ID, tømmes bare én instruksjon. Da må måladressen og likheten regnes ut i ID.</p>
        <EksamenK26Optimalisering />
      </Seksjon>

      <Seksjon tittel="Mer avansert prediksjon">
        <details className="t4160-utvidelse lec-fold">
          <summary>2-bit prediksjon, BTB og historikk</summary>
          <p>Hopp er ikke tilfeldige. Dynamisk prediksjon bruker maskinvare som husker hva hoppet gjorde sist. 2-bit prediksjon endrer gjetning først etter to feil på rad.</p>
          <table className="t4160-tabell">
            <thead>
              <tr><th>Tilstand</th><th>Hopp tas</th><th>Hopp tas ikke</th></tr>
            </thead>
            <tbody>
              {[0, 1, 2, 3].map(t => {
                const til = tilstandsoverganger("2-bit");
                const tatt = til.find(o => o.fra === t && o.tatt)?.til;
                const ikke = til.find(o => o.fra === t && !o.tatt)?.til;
                const forutsier = t >= 2 ? "forutsier tatt" : "forutsier ikke tatt";
                return (
                  <tr key={t}>
                    <td>{t} ({forutsier})</td>
                    <td>→ {tatt}</td>
                    <td>→ {ikke}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          <p><strong>BTB (branch target buffer)</strong> husker hvor et hopp gikk sist, så prediktoren kan hente målet med én gang. <strong>Lokal historikk</strong> bruker hva dette hoppet gjorde de siste n gangene. <strong>Global historikk</strong> bruker hva de siste m instruksjonene gjorde.</p>
        </details>
      </Seksjon>

      <Seksjon tittel="Eksamen: løkker og lenket liste">
        <EksamenK26Liste />
        <EksamenK26Lokke />
      </Seksjon>
    </div>
  );
}

// ---- Tema 4: Unntak og avbrudd ----

export function TemaUnntak() {
  return (
    <div className="t4160-tema t4160-visuell">
      <p className="t4160-ingress">Et unntak avbryter vanlig kjøring. Prosessoren lagrer hvor den var, og går til operativsystemet, som kan starte programmet igjen senere.</p>
      <Mal>
        <span className="t4160-kt t4160-kt-maa">Må kunne selv: forskjellen på unntak og avbrudd</span>
        <span className="t4160-kt t4160-kt-maa">Må kunne selv: hva et presist unntak er, og hvordan samlebåndet gir det</span>
      </Mal>

      <Seksjon tittel="Unntak og avbrudd">
        <p><strong>Unntak</strong> kommer fra instruksjonen selv, for eksempel en ikke-implementert instruksjon. <strong>Avbrudd</strong> kommer fra utenfor prosessoren, for eksempel I/O.</p>
        <FigurKildeUnntakAvbrudd />
      </Seksjon>

      <Seksjon tittel="Hva skjer ved et unntak?">
        <ol className="t4160-kjede-vertikal">
          <li><span className="t4160-steg-nr">1</span>Adressen til instruksjonen lagres i SEPC.</li>
          <li><span className="t4160-steg-nr">2</span>Årsaken lagres i SCAUSE.</li>
          <li><span className="t4160-steg-nr">3</span>Kontrollen går til operativsystemet på en fast adresse.</li>
          <li><span className="t4160-steg-nr">4</span>Operativsystemet håndterer unntaket.</li>
        </ol>
        <FigurAvbrudd />
      </Seksjon>

      <Seksjon tittel="Presise unntak">
        <p>Et <strong>presist unntak</strong> betyr at alle eldre instruksjoner er ferdige, og ingen nyere har skrevet resultat. Da kan programmet startes på nytt fra SEPC.</p>
        <table className="t4160-tabell t4160-f8-presise">
          <thead>
            <tr><th>Instruksjon</th><th>Status ved unntak</th></tr>
          </thead>
          <tbody>
            <tr><td><code>add x3, x2, x1</code></td><td>Ferdig</td></tr>
            <tr><td><code>add x6, x5, x4</code></td><td>Ferdig</td></tr>
            <tr><td><code>xxx</code></td><td>Ikke-implementert: unntaket</td></tr>
            <tr><td><code>sub x3, x2, x1</code></td><td>Tømmes (flush)</td></tr>
            <tr><td><code>sub x6, x5, x4</code></td><td>Tømmes (flush)</td></tr>
          </tbody>
        </table>
        <FigurPresiseUnntak />
      </Seksjon>

      <Seksjon tittel="Støtte for unntak i samlebåndet">
        <p>Unntaket oppdages i ett av stegene. PC lagres i SEPC, PC settes til den faste adressen 1C090000, og IF, ID og EX tømmes med flush.</p>
        <div className="t4160-f8-scroll"><FigurSamlebandsprosessor unntak aria="Prosessoren med støtte for unntak" /></div>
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
                  <p>Load-use må stanse ett steg.</p>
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
                  <p>Et hopp avgjøres i EX, men samlebåndet har allerede hentet to instruksjoner til.</p>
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
                  <p>Et unntak avbryter vanlig kjøring. Et presist unntak betyr at eldre instruksjoner er ferdige og nyere er tømt.</p>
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
              <li><strong>K26, K25, D25, D24 og K24</strong> står i seksjonene under datafarer og kontrollfarer.</li>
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
