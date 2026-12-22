import { type ReactNode } from "react";
import { LosningSteg, Steg as LosningSteglinje } from "../shared/eksamenskort";
import { Oppgavekort } from "../shared/oppgavekort";
import { kjorUtforelse, omdop, REN_EKSEMPEL, SUPER_EKSEMPEL, speedup, type Instr } from "./lec9-logikk";
import { AvhengighetsListe, KodeTekst } from "./lec9-visuelt";

// Eksamensoppgavene i forelesning 9. Oppgavene er parafraser, eller tilpasninger til RISC-V, og merkes som det i
// Oppgavekort. Tallene kommer fra lec9-logikk.ts, som er testet i tests/tdt4160-forelesning-9.test.mjs.
// Hvert kort er sammenleggbart og lukket som standard, slik som i forelesning 1–8.

// Felles oppsett for oppgavene: oppgaven, det som er gitt og hva du må kunne står øverst i kortet.
function Eksamen({ kilde, tittel, merke, oppgave, gitt = [], kunne = [], finne, losning, svar }: {
  kilde: string;
  tittel: string;
  merke?: string;
  oppgave: ReactNode;
  gitt?: string[];
  kunne?: string[];
  finne?: ReactNode;
  losning: ReactNode;
  svar: ReactNode;
}) {
  return (
    <Oppgavekort
      kilde={kilde}
      tittel={tittel}
      merke={merke}
      kunne={kunne}
      oppgave={<>
        {oppgave}
        {finne && <div className="t4160-merk"><strong>Finn:</strong> {finne}</div>}
        {gitt.length > 0 && <p className="t4160-merk">Gitt: {gitt.join(" · ")}.</p>}
      </>}
      losning={losning}
      svar={svar}
    />
  );
}

// Programmet fra 21D, oversatt fra ARM til RISC-V: mov r0, r3 blir addi x1, x3, 0, og add r3, r0, r2 blir add x3, x1, x2.
const TILPASSET_21D: Instr[] = [
  { id: "I1", tekst: "addi x1, x3, 0", op: "addi", rd: "x1", kilder: ["x3"], enhet: "alu", lat: 1 },
  { id: "I2", tekst: "add x3, x1, x2", op: "add", rd: "x3", kilder: ["x1", "x2"], enhet: "alu", lat: 1 },
];

// Egen øvingsoppgave: samme program som superskalar-simuleringen. Tallene regnes ut her.
const SUPER_EN = kjorUtforelse({ modus: "i-rekkefolge", bredde: 1, spor: SUPER_EKSEMPEL });
const SUPER_TO = kjorUtforelse({ modus: "i-rekkefolge", bredde: 2, enheter: { alu: 2, mem: 1 }, spor: SUPER_EKSEMPEL });

function desimal(n: number): string {
  return n.toFixed(2).replace(".", ",");
}

export function EksamenD25Renaming() {
  const renamet = omdop(REN_EKSEMPEL).prog;
  return (
    <Eksamen
      kilde="D25 8.1"
      tittel="Register renaming"
      oppgave={
        <p>Hva gjør «register renaming», og hvorfor brukes denne teknikken i prosessorer med høy ytelse? (4 poeng)</p>
      }
      gitt={["ingen tall, bare en forklaring"]}
      kunne={["forskjellen på RAW, WAR og WAW", "at renaming krever flere fysiske registre enn arkitekturregistre"]}
      finne={<p>Hvilke farer renaming fjerner, hva som blir igjen, og hvorfor det gjør prosessoren raskere.</p>}
      losning={
        <LosningSteg>
          <LosningSteglinje tittel="Hvilke farer fjernes?" hvorfor="Navnekonflikter forsvinner når to instruksjoner ikke skriver samme register.">
            <p>WAR og WAW. Under renaming får hver instruksjon sitt eget destinasjonsregister, så ingen skriver over en verdi som en annen skal lese.</p>
            <AvhengighetsListe prog={REN_EKSEMPEL} />
          </LosningSteglinje>
          <LosningSteglinje tittel="Hva må være på plass?" hvorfor="Hvis alle destinasjonene skal være unike, må det finnes flere fysiske registre enn arkitekturregistre.">
            <p>Prosessoren har for eksempel 32 arkitekturregistre, men mange flere fysiske. Hver ny skriving får et ledig fysisk register.</p>
          </LosningSteglinje>
          <LosningSteglinje tittel="Hva blir igjen?" hvorfor="RAW er en ekte dataavhengighet, og kan ikke fjernes ved å endre navn.">
            <AvhengighetsListe prog={renamet} />
            <p>Etter renaming står bare RAW igjen. Senere steg i samlebåndet trenger derfor bare å håndtere RAW.</p>
          </LosningSteglinje>
        </LosningSteg>
      }
      svar={
        <>
          <p>
            Register renaming fjerner WAR- og WAW-farer ved å gi hver instruksjon et nytt destinasjonsregister. Det krever
            flere fysiske registre enn arkitekturregistre. Det er nyttig fordi de senere stegene da bare trenger å ta hensyn
            til RAW-farer, som må håndteres uansett.
          </p>
          <p className="t4160-merk">Følger løsningsforslaget. Inntil 2 poeng for beskrivelsen og inntil 2 poeng for begrunnelsen.</p>
        </>
      }
    />
  );
}

export function EksamenD21Avhengigheter() {
  return (
    <Eksamen
      kilde="Desember 2021, flervalg"
      tittel="Avhengigheter i to instruksjoner"
      merke="Tilpasset eksamensoppgave (RISC-V)"
      oppgave={
        <>
          <p>Denne snutten er skrevet i ARM i eksamensoppgaven. Her er den oversatt til RISC-V. Instruksjonene kjøres etter hverandre:</p>
          <div className="t4160-f9-kode">
            {TILPASSET_21D.map(j => <div key={j.id}><span className="t4160-f9-id">{j.id}</span> <KodeTekst j={j} /></div>)}
          </div>
          <p>Hvilke avhengigheter (farer) finnes mellom instruksjonene? Velg én eller flere av RAW, WAR, WAW og RAR.</p>
        </>
      }
      kunne={["RAW, WAR og WAW", "at to lesinger aldri er en fare"]}
      finne={<p>Hvilke av RAW, WAR, WAW og RAR som er farer her, og hvilke registre som gir dem.</p>}
      losning={
        <LosningSteg>
          <LosningSteglinje tittel="RAW på x1" hvorfor="I2 leser x1 etter at I1 har skrevet det.">
            <AvhengighetsListe prog={TILPASSET_21D} />
          </LosningSteglinje>
          <LosningSteglinje tittel="WAR på x3" hvorfor="I1 leser x3, og I2 skriver x3 etterpå. Hvis I2 skrev før I1 leste, ville I1 fått feil verdi.">
            <p>Samlebåndet i denne modellen skriver i rekkefølge, så WAR er ikke en fare der. Ut-av-rekkefølge-prosessorer kan skrive før I1 leser, og da blir det en fare som renaming fjerner.</p>
          </LosningSteglinje>
          <LosningSteglinje tittel="Ingen WAW, og RAR er ingen fare" hvorfor="De to instruksjonene skriver forskjellige registre. To lesinger av samme register kan ikke gi feil verdi.">
            <p>Svaret er RAW og WAR.</p>
          </LosningSteglinje>
        </LosningSteg>
      }
      svar={
        <>
          <p>Programmet har RAW-farer på x1 og WAR-farer på x3. Det finnes ingen WAW-farer, og RAR er ikke en fare.</p>
          <p className="t4160-merk">Løsningsforslaget har r0 som RAW og r3 som WAR. Oversatt til RISC-V blir det x1 og x3.</p>
        </>
      }
    />
  );
}

export function EksamenKontrollSuperskalar() {
  return (
    <Eksamen
      kilde="23D oppgave 1 g"
      tittel="Parallellitet i en CPU"
      oppgave={<p>Gi to eksempler på parallellitet i en CPU.</p>}
      gitt={["ingen programkode"]}
      kunne={["forskjellen på parallellitet i tid og parallellitet i rom", "hva superskalaritet er"]}
      finne={<p>To eksempler, begge med riktig begrep.</p>}
      losning={
        <LosningSteg>
          <LosningSteglinje tittel="Parallellitet i instruksjoner" hvorfor="Instruksjoner uten avhengigheter kan utføres samtidig.">
            <p>Instruksjonsnivå-parallellitet (ILP). Prosessoren finner instruksjoner som kan kjøre samtidig.</p>
          </LosningSteglinje>
          <LosningSteglinje tittel="Flere utførende enheter" hvorfor="Flere enheter gir flere instruksjoner per syklus i samme samlebånd.">
            <p>Superskalaritet, med flere parallelle utførende enheter i samlebåndet.</p>
          </LosningSteglinje>
          <LosningSteglinje tittel="Flere kjerner" hvorfor="Hver kjerne kjører sin egen tråd, og de kan kjøre samtidig.">
            <p>Flerkjerneprosessorer (multicore) er også parallellitet i rom.</p>
          </LosningSteglinje>
        </LosningSteg>
      }
      svar={
        <>
          <p>Instruksjonsnivå-parallellitet (ILP) og superskalaritet, eller flerkjerneprosessorer.</p>
          <p className="t4160-merk">Følger løsningsforslaget: ett poeng for hvert fornuftige svar.</p>
        </>
      }
    />
  );
}

export function EgenOvingCpiSpeedup() {
  return (
    <Eksamen
      kilde="Egenutviklet"
      tittel="CPI, IPC og speedup"
      merke="Egenutviklet"
      oppgave={
        <>
          <p>Samme program som i superskalar-simuleringen: seks instruksjoner, der I5 og I6 avhenger av eldre instruksjoner.</p>
          <p>Hva er CPI og IPC med én instruksjon per syklus? Og hva er speedup når vi går til to per syklus?</p>
        </>
      }
      gitt={["seks instruksjoner", "én instruksjon per syklus, og to per syklus med to ALU-er"]}
      kunne={["CPI = sykler / instruksjoner", "IPC = instruksjoner / sykler", "speedup = gammel tid / ny tid"]}
      finne={<p>CPI og IPC for begge, og speedup.</p>}
      losning={
        <LosningSteg>
          <LosningSteglinje tittel={`Én per syklus: ${SUPER_EN.sykler} sykler`} hvorfor="Seks instruksjoner gir CPI = sykler / instruksjoner.">
            <p>CPI = {SUPER_EN.sykler} / {SUPER_EN.fullfort_antall} = {desimal(SUPER_EN.cpi)}, og IPC = {desimal(SUPER_EN.ipc)}.</p>
          </LosningSteglinje>
          <LosningSteglinje tittel={`To per syklus: ${SUPER_TO.sykler} sykler`} hvorfor="Når to instruksjoner kan starte samtidig, blir IPC større og CPI mindre.">
            <p>CPI = {SUPER_TO.sykler} / {SUPER_TO.fullfort_antall} = {desimal(SUPER_TO.cpi)}, og IPC = {desimal(SUPER_TO.ipc)}.</p>
          </LosningSteglinje>
          <LosningSteglinje tittel={`Speedup = ${SUPER_EN.sykler} / ${SUPER_TO.sykler} = ${desimal(speedup(SUPER_EN.sykler, SUPER_TO.sykler))}`} hvorfor="Speedup er forholdet mellom den gamle og den nye tiden. Her er antall sykler et mål på tiden.">
            <p>Forbedringen er ikke 2, fordi I5 og I6 må vente på eldre instruksjoner, og fordi oppstart og siste fullføring tar tid.</p>
          </LosningSteglinje>
        </LosningSteg>
      }
      svar={
        <p>
          CPI er {desimal(SUPER_EN.cpi)} og IPC er {desimal(SUPER_EN.ipc)} med én instruksjon per syklus. Med to per syklus
          er CPI {desimal(SUPER_TO.cpi)} og IPC {desimal(SUPER_TO.ipc)}, og speedup er {desimal(speedup(SUPER_EN.sykler, SUPER_TO.sykler))}.
        </p>
      }
    />
  );
}
