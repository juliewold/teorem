// Underemnene T4.1–T7.3 i pensumoppsummeringen. Figurene er gjenbrukt fra forelesningene der de finnes. De nye figurene
// ligger i figurer-nye.tsx. Eksempeltallene i figurene er de samme som i forelesningene.
import type { Hovedtema } from "./typer";
import { FlersyklusDatasti, FlersyklusTilstander } from "../forelesning-06/lec6-datasti";
import {
  FigurKombinatorisk, FigurDLas, FigurDVippe, FigurFsmStruktur, FigurKritiskSti, FigurLasVsVippe,
  FigurRegister, FigurSrLas, FigurTrafikkTilstand, FigurKlokke as FigurKlokkeE2,
} from "../forelesning-e2/e2-figurer";
import { FigurFarer, FigurStegRekke, FigurTidSammenligning } from "../forelesning-07/lec7-visuelt";
import { FigurKomplettDatasti } from "../forelesning-07/lec7-datasti";
import { PROGRAM } from "../forelesning-07/lec7-logikk";
import { Diagram, FigurAvbrudd, FigurLoadUse, FigurVideresending } from "../forelesning-08/lec8-visuelt";
import { K26_PROGRAM, K26_START, kjør, simuler } from "../forelesning-08/lec8-logikk";
import { FigurArkitektur, FigurLokalitet, FigurMinnehierarki } from "../forelesning-09/lec9-visuelt";
import { FigurAssosiativ, FigurBegreper, FigurIntegrasjon, FigurSkriving } from "../forelesning-10/lec10-visuelt";
import { FigurAdresseDeling, FigurVaPa } from "../forelesning-11/lec11-visuelt";
import {
  FigurAkseleratorOppsett, FigurArbeidsfordeling, FigurCpuGpu, FigurFlerkjerne, FigurGpuMikro, FigurHeterogen,
  FigurLatens, FigurMsi, FigurParallellitetTyper, FigurSynk,
} from "../forelesning-12/lec12-visuelt";
import {
  FigurAdressedeling, FigurRoofline, FigurSramDram, FigurToBitPrediktor, FigurVirtuellTilFysisk,
} from "./figurer-nye";

// Den lille eksempelsimuleringen fra F8: samme program som i eksamensoppgaven K26, med stans eller videresending.
const K26_STANS = simuler(kjør(K26_PROGRAM, K26_START), { modus: "stans", lesing: "ID" });
const K26_VIDERESENDING = simuler(kjør(K26_PROGRAM, K26_START), { modus: "videresending", lesing: "ID" });

// Oversettelsesbiten i sidetabellen: en adresse i 16 bit med 2 KiB sider, og 8 KiB fysisk minne (samme som i F11).
const O_SIDE = { adressebit: 16, sidestorrelse: 2048, fysiskStorrelse: 8192 };

// Flip-flop: Q tar verdien til D på hver stigende (eller synkende) klokkeflanke, og ellers beholder den verdien.
function vippe(C: (0 | 1)[], D: (0 | 1)[], flanke: "stigende" | "synkende"): (0 | 1)[] {
  const Q: (0 | 1)[] = [];
  let q: 0 | 1 = 0;
  C.forEach((c, t) => {
    if (t > 0) {
      const flanke_ = flanke === "stigende" ? C[t - 1] === 0 && c === 1 : C[t - 1] === 1 && c === 0;
      if (flanke_) q = D[t];
    }
    Q.push(q);
  });
  return Q;
}
const KLOKKE: (0 | 1)[] = [0, 1, 1, 0, 0, 1, 1, 0, 0, 1];
const DATA: (0 | 1)[] = [1, 0, 1, 1, 0, 0, 1, 0, 1, 1];

export const TEMA_T4_T7: Hovedtema[] = [
  {
    nr: 4,
    navn: "Flersykelprosessor og sekvensiell logikk",
    ingress: "Flersykelprosessoren deler en instruksjon i flere klokkesykler, og kontrollen blir en tilstandsmaskin. Sekvensiell logikk er byggesteinene: lås, vippe, register og tilstandsmaskin.",
    emner: [
      {
        kode: "T4.1",
        navn: "Flersykelprosessor",
        mal: "Forklare mikroarkitekturen, at kontrollen er en tilstandsmaskin, og fordeler og ulemper sammenliknet med enkeltsykelprosessoren.",
        figurer: [
          { tekst: "Datastien for flersyklusprosessoren. Uten valgt syklus vises alle delene nedtonet, slik at figuren kan brukes som oversikt.", Komp: () => <FlersyklusDatasti /> },
          { tekst: "Tilstandsdiagrammet: én tilstand per klokkesyklus. Kontrollordet endres i hver tilstand.", Komp: () => <FlersyklusTilstander /> },
        ],
        begreper: [
          { ord: "Flersyklus", forklaring: "Hver instruksjon bruker flere klokkesykler, og kan bruke samme ALU og minne flere ganger." },
          { ord: "Tilstandsmaskin", forklaring: "Kontrollenheten har en tilstand per syklus. Neste tilstand avhenger av tilstand og opcode." },
        ],
        formler: [
          { formel: "CPI = Σ (andel av hver instruksjonstype · sykler for den typen)", forklaring: "Samme formel som i T1.3, men CPI er ikke 1." },
          { formel: "Eksempel: 25 % lw (5 sykler), 10 % sw (4), 45 % R-type (4), 20 % beq (3)", forklaring: "CPI = 0,25·5 + 0,10·4 + 0,45·4 + 0,20·3 = 4,05" },
        ],
        regler: [
          "Kontrollord for en tilstand: fyll ut signalene som er aktive i den tilstanden. Signalene som ikke brukes, skriver du X.",
          "Lag en tabell med én rad per syklus, og en kolonne per signal (PCWrite, IorD, MemRead, osv.). Det er slik eksamensoppgaven 4.1 er laget.",
        ],
        tabell: {
          tekst: "Enkeltsyklus mot flersyklus:",
          overskrift: ["Egenskap", "Enkeltsyklus", "Flersyklus"],
          rader: [
            ["Klokkeperiode", "Lang: må fungere for lw", "Kort: bare det lengste steget"],
            ["CPI", "1", "Varierer, ofte 3 til 5"],
            ["Maskinvare", "Egne deler for hver operasjon", "Deler ALU og minne mellom syklusene"],
            ["Kontroll", "Kombinatorisk logikk", "Tilstandsmaskin"],
          ],
        },
        kunnskap: [
          { tekst: "Mikroarkitekturen til flersykelprosessoren (gjengi figuren)", type: "maa" },
          { tekst: "Hvorfor kontrollenheten er en tilstandsmaskin", type: "maa" },
          { tekst: "Sammenhengen mellom kontrollordet og tilstanden", type: "maa" },
          { tekst: "Fordeler og ulemper mot enkeltsykelprosessoren", type: "maa" },
        ],
        eksamen: "Kont. 26 oppg. 4 (kontrollsignaler per syklus); Ord. 24 oppg. 3.",
      },
      {
        kode: "T4.2",
        navn: "Sekvensiell logikk og klokke",
        mal: "Beskrive SR-lås, D-lås og D-vippe, bygge registre og registerfiler, forklare tilstandsmaskiner og klokkesignalet med kritisk sti.",
        figurer: [
          { tekst: "SR-lås av to NOR-porter. Utgangen husker forrige verdi når S og R er 0.", Komp: () => <FigurSrLas s={0} r={0} q={1} nq={0} udefinert={false} /> },
          { tekst: "D-lås: når C er 1, følger Q verdien på D. Når C er 0, er låsen låst.", Komp: () => <FigurDLas d={1} c={1} q={1} /> },
          { tekst: "D-lås og D-vippe med samme D og samme klokke. Vippen endrer seg bare på flanken.", Komp: FigurLasVsVippe },
          { tekst: "D-vippe med stigende flanke: Q tar verdien til D på klokkeflanken.", Komp: () => <FigurDVippe flanke="stigende" C={KLOKKE} D={DATA} Q={vippe(KLOKKE, DATA, "stigende")} /> },
          { tekst: "Klokkesignal med markerte flanker. Perioden er tiden mellom to like punkter.", Komp: () => <FigurKlokkeE2 flanker={4} aktiv={1} periode={4} /> },
          { tekst: "Register med fire bit. Write styrer om vippene tar opp data på klokkeflanken.", Komp: () => <FigurRegister data={[1, 0, 1, 1]} lagret={[0, 1, 0, 0]} skriv={true} /> },
          { tekst: "Kritisk sti: signalet må rekke gjennom alle portene mellom to vipper før neste klokkeflanke.", Komp: () => <FigurKritiskSti porter={4} tPort={1} /> },
          { tekst: "Kombinatorisk logikk har ingen minne. En lås eller vippe husker forrige verdi.", Komp: FigurKombinatorisk },
          { tekst: "Tilstandsmaskinen: tilstandsregister, neste-tilstand-logikk og utgangslogikk.", Komp: FigurFsmStruktur },
          { tekst: "Tilstandsdiagram for et trafikklys: Bytt = 1 gir neste tilstand, og Bytt = 0 gir en løkke.", Komp: () => <FigurTrafikkTilstand t={0} /> },
        ],
        begreper: [
          { ord: "Lås (latch)", forklaring: "Transparent når klokken er 1. Følger D hele tiden, og låser når klokken går til 0." },
          { ord: "Vippe (flip-flop)", forklaring: "Endrer seg bare på en klokkeflanke. Dette gjør tidsdiagrammene enklere å lese." },
          { ord: "Register og registerfil", forklaring: "Flere vipper med felles klokke og skrivesignal. En registerfil har to lesporter og én skriveport." },
          { ord: "Tilstandsmaskin", forklaring: "Tilstandsregister, neste-tilstand-logikk og utgangslogikk. Tilstanden endres på klokkeflanken." },
        ],
        formler: [
          { formel: "T_klokke ≥ forsinkelsen i den lengste banen mellom to vipper (kritisk sti)", forklaring: "Hvis oppgaven gir oppsettid for vippen, legg den til." },
        ],
        regler: [
          "Tidsdiagram for en vippe: les D i hver stigende flanke, og sett Q lik D. Mellom flankene holder Q verdien.",
          "Tidsdiagram for en lås: mens C = 1 følger Q D. Når C = 0, holder Q verdien.",
          "Tilstandsmaskin: 1) tegn tilstandstabellen. 2) For hver tilstand: neste tilstand for hver inngang. 3) Utgangen per tilstand.",
        ],
        kunnskap: [
          { tekst: "SR-lås, D-lås og D-vippe: oppførsel og forskjellen", type: "maa" },
          { tekst: "Konstruksjon av register og registerfil (gjengi figurene A.8.8 og A.8.9)", type: "maa" },
          { tekst: "Tilstandsmaskiner: oppbygging og implementasjon (gjengi A.10.3)", type: "maa" },
          { tekst: "Klokkesignalet og begrepet kritisk sti", type: "maa" },
        ],
        eksamen: "Ord. 23 oppg. 2; Ord. 22 oppg. 2 og 3; Kont. 22 oppg. 2. Tidsdiagram for kretsen i E2 er typisk.",
      },
    ],
  },
  {
    nr: 5,
    navn: "Samlebåndsprosessorer",
    ingress: "Samlebåndet gjør fem steg samtidig. Det gir høyere gjennomstrømning, men farer: datafarer, kontrollfarer og unntak må håndteres.",
    emner: [
      {
        kode: "T5.1",
        navn: "Samlebåndsprosessor med 5 steg",
        mal: "Forklare fordeler og ulemper, oppstart og balanse, de fem stegene, farene, og hvordan videresending, stans og prediksjon påvirker ytelsen.",
        figurer: [
          { tekst: "De fem stegene: IF, ID, EX, MEM og WB, med sine registre mellom stegene.", Komp: FigurStegRekke },
          { tekst: "Samme program uten og med samlebånd. Samlebåndet er raskere når alle steg er i bruk.", Komp: FigurTidSammenligning },
          { tekst: "Datastien for samlebåndet. Hvert steg har sin farge, og registrene mellom stegene er markert.", Komp: () => <FigurKomplettDatasti program={PROGRAM.kontroll} sykel={3} /> },
          { tekst: "De tre gruppene av farer: strukturfarer, datafarer og kontrollfarer.", Komp: FigurFarer },
          { tekst: "Samlebåndsdiagram for eksamensprogrammet K26, uten videresending: en rad per instruksjon, en kolonne per syklus.", Komp: () => <Diagram sim={K26_STANS} etikett="K26, med stans" /> },
          { tekst: "Samme program med videresending. Færre tomme sykler.", Komp: () => <Diagram sim={K26_VIDERESENDING} etikett="K26, med videresending" /> },
          { tekst: "Videresending: kilden til hver operand står ved pilen, med multiplekserkoden.", Komp: FigurVideresending },
          { tekst: "Load-use: lw gir resultatet for sent for neste instruksjon, så den må vente én syklus.", Komp: FigurLoadUse },
          { tekst: "Prediksjon: en to-bit teller med fire tilstander. Hver feil flytter tilstanden bare ett steg.", Komp: FigurToBitPrediktor },
        ],
        begreper: [
          { ord: "Samlebånd", forklaring: "Fem steg som jobber på hver sin instruksjon samtidig. Klokkeperioden er lengden av det lengste steget." },
          { ord: "Avhengighet og fare", forklaring: "En avhengighet står i programmet. En fare er at samlebåndet gjør feil på grunn av den, hvis ingenting gjøres." },
          { ord: "Datafare", forklaring: "En instruksjon trenger et resultat som ikke er klart ennå. Løses med videresending eller stans." },
          { ord: "Kontrollfare", forklaring: "Et hopp er ikke avgjort ennå, og instruksjoner etter hoppet kan være feil. Løses med prediksjon eller stans." },
          { ord: "Strukturfare", forklaring: "To instruksjoner trenger samme ressurs i samme syklus, for eksempel ett minne for både instruksjon og data." },
        ],
        formler: [
          { formel: "Syklusjer for n instruksjoner uten farer: n + 4", forklaring: "Fire sykler går med til å fylle og tømme samlebåndet." },
          { formel: "CPU-tid = IC × CPI × T_klokke, med CPI ≈ 1 + stanser per instruksjon", forklaring: "Hver stans eller tømming legger til sykler." },
        ],
        regler: [
          "Tegn samlebåndsdiagram: 1) en rad per instruksjon. 2) Instruksjon i starter i IF i syklus i, og går ett steg per syklus. 3) Ved stans gjentas ID-steget, og det settes inn en tom syklus.",
          "Videresending: sjekk om EX/MEM.RegWrite og EX/MEM.rd er lik ID/EX.rs1 (eller rs2), og rd ≠ x0. Hvis ja, hent verdien fra EX/MEM. Samme med MEM/WB.",
          "Load-use: lw etterfulgt av en instruksjon som bruker resultatet i neste syklus gir én stans, selv med videresending.",
          "Kontrollfare uten prediksjon: hopp løst i EX gir to tomme sykler. Prediksjon sparer dem når den gjetter riktig.",
        ],
        tabell: {
          tekst: "Strategier for farer:",
          overskrift: ["Strategi", "Hva den gjør", "Ytelseskostnad"],
          rader: [
            ["Unngåelse", "Programmet eller kompilatoren fjerner faren", "Ingen i maskinvaren"],
            ["Videresending", "Sender resultatet direkte fra EX/MEM eller MEM/WB", "Ingen, unntatt load-use"],
            ["Stans", "Holder igjen instruksjonen i ID", "Én syklus per stans"],
            ["Prediksjon", "Gjetter på utfallet av hoppet", "Ingen når den er riktig, ellers tømming"],
          ],
        },
        kunnskap: [
          { tekst: "Fordeler og ulemper mot flersykel- og enkeltsykelprosessor", type: "maa" },
          { tekst: "Oppstartskostnad og balanse, og hvordan de påvirker ytelsen", type: "maa" },
          { tekst: "De tre hovedgruppene av farer", type: "maa" },
          { tekst: "Mikroarkitekturen til 5-stegs samlebånd (gjengi figur 4.43)", type: "maa" },
          { tekst: "Analysere ytelsen med videresending, stans og prediksjon", type: "maa" },
          { tekst: "De fire strategiene: unngåelse, videresending, stans og prediksjon", type: "maa" },
        ],
        eksamen: "Kont. 26 oppg. 5; Ord. 26 oppg. 6; Kont. 25 oppg. 3; Ord. 24 oppg. 4; Kont. 24 oppg. 3; Ord. 23 oppg. 4; Kont. 23 oppg. 4; Ord. 22 oppg. 10.",
      },
      {
        kode: "T5.2",
        navn: "Unntak og avbrudd",
        mal: "Forklare unntak og avbrudd, presise unntak i 5-stegs samlebånd, og prinsippene bak presise unntak ved ut-av-rekkefølge.",
        figurer: [
          { tekst: "Avbrudd: en instruksjon i EX gir et unntak. Instruksjonene etter den tømmes, og PC settes til unntaksrutinen.", Komp: FigurAvbrudd },
        ],
        begreper: [
          { ord: "Unntak", forklaring: "Skyldes instruksjonen selv, for eksempel overflyt eller ulovlig instruksjon. Skjer på en bestemt instruksjon." },
          { ord: "Avbrudd", forklaring: "Kommer utenfra, for eksempel fra en tastatur eller en timer. Kan skje mellom to instruksjoner." },
          { ord: "Presist unntak", forklaring: "Alle instruksjoner før unntaket er fullført, og ingen etter har endret tilstanden. Da kan programmet fortsette etter unntaket." },
        ],
        regler: [
          "Presise unntak i 5-stegs samlebånd: marker unntaket når instruksjonen når MEM eller WB, tøm instruksjonene etter den, sett EPC til adressen til instruksjonen, og hopp til unntaksrutinen.",
        ],
        kunnskap: [
          { tekst: "Begrepene unntak og avbrudd, og hva presis betyr", type: "maa" },
          { tekst: "Hvordan presise unntak implementeres i 5-stegssamlebåndet", type: "maa" },
          { tekst: "Prinsippene bak presise unntak ved ut-av-rekkefølge (se T5.3)", type: "grunn" },
        ],
        eksamen: "Ord. 22 oppg. 10 (litt relevant). Læreboka: oppgave 4.30.",
      },
      {
        kode: "T5.3",
        navn: "Prosessorer med høyere ytelse",
        mal: "Beskrive parallellitet i tid og rom, gjenkjenne RAW, WAW og WAR, forstå register renaming, og kjenne til static og dynamic multi-issue og speculation.",
        figurer: [
          { tekst: "Ut-av-rekkefølge med ROB: instruksjonene kan utføres i en annen rekkefølge, men blir fullført (commit) i programrekkefølge.", Komp: FigurArkitektur },
          { tekst: "Parallellitet i tid (overlapp i samlebåndet) og i rom (flere enheter som jobber samtidig).", Komp: FigurParallellitetTyper },
        ],
        begreper: [
          { ord: "Multi-issue", forklaring: "Flere instruksjoner starter i samme syklus. Static: kompilatoren velger dem. Dynamic: prosessoren velger dem under kjøring." },
          { ord: "Register renaming", forklaring: "Hver skriving får et nytt fysisk register. Dermed forsvinner WAR og WAW, og bare RAW gjenstår." },
          { ord: "ROB", forklaring: "Reorder buffer: holder rekkefølgen og fullfører (commit) instruksjonene i programrekkefølge." },
          { ord: "Speculation", forklaring: "Prosessoren utfører instruksjoner før det er sikkert at de skal utføres. Hvis gjetningen er feil, kastes resultatet." },
        ],
        formler: [
          { formel: "IPC = 1 / CPI", forklaring: "Instruksjoner per syklus. Høyere IPC er bedre." },
          { formel: "Speedup ved bredde w: høyst w", forklaring: "Ideelt, og bare hvis det ikke er farer." },
        ],
        tabell: {
          tekst: "De tre typene avhengigheter:",
          overskrift: ["Type", "Eksempel", "Hva som skjer", "Løsning"],
          rader: [
            ["RAW (ekte)", "add x1,x2,x3 ; sub x4,x1,x5", "Den som leser, må vente på skrivingen", "Videresending eller stans. Renaming hjelper ikke."],
            ["WAR", "sub x2,x4,x5 etter at add har lest x2", "Den som skriver, skriver før lesingen", "Renaming gir ny plass."],
            ["WAW", "add x1,x2,x3 ; sub x1,x4,x5", "To skrivinger til samme register", "Renaming gir ny plass."],
          ],
        },
        kunnskap: [
          { tekst: "Parallellitet i tid og i rom", type: "maa" },
          { tekst: "Gjenkjenne RAW, WAW og WAR, og avhengighetene som skaper dem", type: "maa" },
          { tekst: "Prinsippet bak register renaming", type: "maa" },
          { tekst: "Fordeler og ulemper med static multi-issue", type: "grunn" },
          { tekst: "Prinsippet bak dynamic multi-issue og speculation", type: "grunn" },
        ],
        eksamen: "Ord. 25 oppg. 8.",
      },
    ],
  },
  {
    nr: 6,
    navn: "Minnesystemet",
    ingress: "Et stort og raskt minne er en illusjon, bygget av et hierarki. Her lærer du hurtigbuffer, minneteknologier og virtuelt minne, og du må regne med AMAT og adressedeling.",
    emner: [
      {
        kode: "T6.1",
        navn: "Minnehierarki og hurtigbuffer",
        mal: "Forklare lokalitet og minnehierarkiet, direktetilordnet hurtigbuffer, integrasjon i samlebånd, skriving, aksesstid, flernivå og assosiativitet.",
        figurer: [
          { tekst: "Minnehierarkiet: nivåene blir større og tregere nedover. Lokalitet gjør at det raske nivået er nyttig.", Komp: FigurMinnehierarki },
          { tekst: "Lokalitet: tidslokalitet er at samme adresse brukes om igjen. Romlokalitet er at nabo-adressen brukes.", Komp: FigurLokalitet },
          { tekst: "Begrepene linje, blokk, ord, byte og sett, og hvordan de henger sammen.", Komp: FigurBegreper },
          { tekst: "Adressen delt i tag, indeks og offset. Eksemplet er 0x12345678 med 1 KiB og 16 byte per blokk.", Komp: FigurAdressedeling },
          { tekst: "Integrasjon i samlebåndet: instruksjonshurtigbuffer i IF og datahurtigbuffer i MEM.", Komp: FigurIntegrasjon },
          { tekst: "Write-through skriver til minnet med en gang. Write-back setter dirty-bit og skriver ved utkasting.", Komp: () => <FigurSkriving politikk="gjennom" /> },
          { tekst: "Write-back: dirty-bit forteller om blokken må skrives tilbake før den kastes.", Komp: () => <FigurSkriving politikk="tilbake" /> },
          { tekst: "Assosiativitet: adressen velger et sett, og alle veiene i settet sammenlignes samtidig.", Komp: FigurAssosiativ },
        ],
        begreper: [
          { ord: "Treff og bom", forklaring: "Treff: blokken er i hurtigbufferet. Bom: den må hentes fra neste nivå." },
          { ord: "Tag, indeks og offset", forklaring: "Offset velger byte i blokken. Indeks velger sett. Tag sjekkes for å se om blokken er riktig." },
          { ord: "Direktetilordnet, settassosiativ og fullassosiativ", forklaring: "Direktetilordnet: én mulig plass. Settassosiativ: n mulige plasser i ett sett. Fullassosiativ: alle plasser." },
          { ord: "Dirty-bit", forklaring: "Markerer at blokken er endret og må skrives tilbake til minnet." },
        ],
        formler: [
          { formel: "Offset-bit = log₂(byte per blokk)      Indeks-bit = log₂(antall sett)", forklaring: "Tag-bit = adressebit − indeks-bit − offset-bit." },
          { formel: "Kapasitet = antall sett · antall veier · byte per blokk", forklaring: "Et eksempel: 64 sett, én vei og 16 byte gir 1 KiB." },
          { formel: "AMAT = treffetid + bomrate · bomstraff", forklaring: "Gjennomsnittlig aksesstid i klokkesykler." },
          { formel: "Flernivå: AMAT = T₁ + m₁ · (T₂ + m₂ · T_minne)", forklaring: "m er bomraten på nivået. Brukes når nivå 2 har sin egen bomrate." },
        ],
        regler: [
          "Splitt en adresse: 1) finn offset-bit fra blokkstørrelsen. 2) Finn indeks-bit fra antall sett. 3) Resten er tag. Eksempel i eksempel-delen.",
          "Treff eller bom: gå til settet som indeksen peker på, og sammenlign tag. Er det lik, og gyldig bit er satt, er det treff.",
          "Ved bom: velg en blokk å kaste (LRU er vanlig), skriv den tilbake hvis dirty, og hent den nye blokken.",
        ],
        tabell: {
          tekst: "Organisering av hurtigbufferet:",
          overskrift: ["Organisering", "Hvor kan en blokk ligge?", "Treff og kostnad"],
          rader: [
            ["Direktetilordnet", "Én plass, bestemt av indeksen", "Enklest og raskest, men flere bom"],
            ["Settassosiativ (n veier)", "Én av n plasser i settet", "Færre bom, litt mer sammenlikning"],
            ["Fullassosiativ", "Hvor som helst", "Færrest bom, men dyrt å sammenlikne"],
          ],
        },
        kunnskap: [
          { tekst: "Lokalitet i tid og rom, og hvorfor den oppstår", type: "maa" },
          { tekst: "Hvordan minnehierarkiet gir illusjonen av ett stort og raskt minne", type: "maa" },
          { tekst: "Direktetilordnet hurtigbuffer med blokker (gjengi figur 5.10)", type: "maa" },
          { tekst: "Beregne AMAT, og AMAT med flere nivåer", type: "maa" },
          { tekst: "Splitte adresser i tag, indeks og offset", type: "maa" },
          { tekst: "Hvordan hurtigbuffer er integrert i samlebåndet, og skriveprinsipper", type: "grunn" },
          { tekst: "Settassosiativ og fullassosiativ (gjengi figur 5.18)", type: "grunn" },
        ],
        eksamen: "Kont. 26 oppg. 6; Ord. 26 oppg. 7; Kont. 25 oppg. 4; Ord. 24 oppg. 5; Kont. 24 oppg. 4; Ord. 23 oppg. 6; Ord. 22 oppg. 8; Kont. 22 oppg. 4; Ord. 21 oppg. 2 og 3.",
      },
      {
        kode: "T6.2",
        navn: "Minneteknologier",
        mal: "Forklare volatilt og ikke-volatilt, statisk og dynamisk minne, aksesstid og kostnad for SRAM, DRAM, Flash og disk, og prinsippene for SRAM og DRAM.",
        figurer: [
          { tekst: "SRAM bruker seks transistorer og holder verdien. DRAM bruker én transistor og én kondensator, og må friskes opp.", Komp: FigurSramDram },
        ],
        begreper: [
          { ord: "Volatilt", forklaring: "Mister data uten strøm. RAM er volatilt. Flash og disk er ikke-volatile." },
          { ord: "Statisk og dynamisk", forklaring: "Statisk minne holder verdien så lenge det er strøm. Dynamisk minne må friskes opp, fordi ladningen lekker." },
        ],
        tabell: {
          tekst: "Omtrentlige størrelser. Bruk størrelsesorden, ikke eksakte tall.",
          overskrift: ["Teknologi", "Volatilt", "Aksesstid (omtrent)", "Kostnad per bit", "Brukes til"],
          rader: [
            ["SRAM", "Ja", "Nanosekunder", "Høyest", "Hurtigbuffer"],
            ["DRAM", "Ja", "Titalls til hundrevis av ns", "Lav", "Hovedminne"],
            ["Flash", "Nei", "Mikrosekunder", "Lav", "Lagring i SSD"],
            ["Magnetisk disk", "Nei", "Millisekunder", "Lavest", "Harddisk"],
          ],
        },
        kunnskap: [
          { tekst: "Volatilt og ikke-volatilt, statisk og dynamisk", type: "maa" },
          { tekst: "SRAM bygget av kombinatoriske og sekvensielle komponenter (gjengi A.9.3)", type: "maa" },
          { tekst: "Prinsippene for DRAM (gjengi A.9.5 og A.9.6)", type: "maa" },
          { tekst: "Størrelsesorden for aksesstid og kostnad", type: "grunn" },
        ],
        eksamen: "Ingen tilgjengelige eller spesielt relevante oppgaver. Kan komme som faktaspørsmål.",
      },
      {
        kode: "T6.3",
        navn: "Virtuelt minne",
        mal: "Oversette virtuelle til fysiske adresser, forstå TLB, beskyttelse mellom prosesser, sidefeil og virtuelle maskiner.",
        figurer: [
          { tekst: "Den virtuelle adressen: VPN og offset. Offset er uendret ved oversettelse.", Komp: () => <FigurAdresseDeling o={O_SIDE} adresse={10609} /> },
          { tekst: "Virtuell og fysisk adresse under hverandre. VPN blir til PPN, og offset er det samme.", Komp: () => <FigurVaPa o={O_SIDE} adresse={10609} ramme={2} /> },
          { tekst: "Oversettelse: VPN slås opp i TLB først. Bom leser sidetabellen i minnet, og resultatet legges i TLB.", Komp: FigurVirtuellTilFysisk },
        ],
        begreper: [
          { ord: "Side og ramme", forklaring: "Side er en fast del av det virtuelle adresserommet. Ramme er en fast plass i det fysiske minnet." },
          { ord: "Sidetabell", forklaring: "Én rad per virtuell side. Raden gir rammenummeret (PPN) og bit som valid, dirty og rettigheter." },
          { ord: "TLB", forklaring: "En liten hurtigbuffer for sidetabellen. Treff gir oversettelsen uten å lese minnet." },
          { ord: "Sidefeil", forklaring: "Siden er ikke i fysisk minne. Operativsystemet henter den fra disk, og instruksjonen kjøres på nytt." },
          { ord: "Virtuell maskin", forklaring: "Et program som later som det er en hel datamaskin, og som styres av en hypervisor." },
        ],
        formler: [
          { formel: "Antall rader i sidetabellen = 2^(adressebit − offset-bit)", forklaring: "Der offset-bit = log₂(sidestørrelse)." },
          { formel: "Størrelse på sidetabellen = antall rader · størrelse per rad", forklaring: "Eksempel: 32-bit adresser, 4 KiB sider og 4 byte per rad gir 2²⁰ · 4 byte = 4 MB." },
          { formel: "Fysisk adresse = PPN · sidestørrelse + offset", forklaring: "Det samme som å sette PPN og offset sammen." },
        ],
        regler: [
          "Oversett: 1) del VA i VPN og offset. 2) Slå opp VPN i TLB. 3) Ved bom: les sidetabellen og sjekk valid-bit. 4) Sett PPN og offset sammen. 5) Ved sidefeil: hent siden fra disk, oppdater sidetabellen, og kjør instruksjonen på nytt.",
        ],
        tabell: {
          tekst: "Virtuelt minne og hurtigbuffer:",
          overskrift: ["", "Hurtigbuffer", "Virtuelt minne"],
          rader: [
            ["Enhet", "Blokk, typisk 16–64 byte", "Side, typisk 4 KiB"],
            ["Bom koster", "Ti til hundre sykler", "Millioner av sykler (disk)"],
            ["Håndteres av", "Maskinvare", "Maskinvare (TLB) og operativsystem"],
          ],
        },
        kunnskap: [
          { tekst: "Oversette VA til PA, og arbeidsfordelingen mellom maskinvare og programvare", type: "maa" },
          { tekst: "Hvordan TLB gir rask oversettelse", type: "maa" },
          { tekst: "Virtuelt minne som beskyttelse mellom prosesser", type: "maa" },
          { tekst: "Hvordan sidefeil håndteres", type: "maa" },
          { tekst: "Hva en virtuell maskin er", type: "grunn" },
        ],
        eksamen: "Ord. 25 oppg. 7; Ord. 24 oppg. 5.5; Kont. 23 oppg. 5 og 6; Ord. 21 oppg. 4.",
      },
    ],
  },
  {
    nr: 7,
    navn: "Parallelle datamaskiner",
    ingress: "Flere kjerner og spesialiserte akseleratorer er svaret på at én prosessor ikke kan bli mye raskere. Her må du vite hva som gjør parallelle programmer raske, og hva som gjør dem vanskelige.",
    emner: [
      {
        kode: "T7.1",
        navn: "Ytelse, skalering og Flynns taksonomi",
        mal: "Forklare hvorfor uavhengige programmer er enklere å parallellisere, bruke Amdahls lov og Roofline, kjenne sterk og svak skalering og Flynns taksonomi.",
        figurer: [
          { tekst: "Samme program fordelt på flere kjerner: uavhengige oppgaver er enklere å fordele enn steg som avhenger av hverandre.", Komp: FigurArbeidsfordeling },
          { tekst: "Roofline: ytelsen er begrenset av toppytelsen (flat linje) og av båndbredde ganger operasjonsintensitet (skrå linje). Eksemplet er OI = 2.", Komp: FigurRoofline },
        ],
        begreper: [
          { ord: "Flynns taksonomi", forklaring: "SISD: én instruksjon, én data, som en vanlig enkeltkjerne. SIMD: én instruksjon, mange data, som vektorenheter og GPU. MIMD: mange instruksjoner, mange data, som flerkjerneprosessorer og klynger." },
          { ord: "Sterk skalering", forklaring: "Problemstørrelsen er fast, og vi legger til flere prosessorer." },
          { ord: "Svak skalering", forklaring: "Problemstørrelsen vokser med antall prosessorer, slik at arbeidet per prosessor er likt." },
          { ord: "Operasjonsintensitet (OI)", forklaring: "Antall flyttallsoperasjoner per byte som hentes fra minnet." },
        ],
        formler: [
          { formel: "Ytelse = min(toppytelse, båndbredde · OI)", forklaring: "Roofline-modellen." },
          { formel: "Vendepunkt = toppytelse / båndbredde", forklaring: "Under vendepunktet er programmet minnebundet. Over er det beregningsbundet." },
          { formel: "Amdahl: S = 1 / ((1 − p) + p / s)", forklaring: "Samme som i T1.4. Brukes til å vurdere skalerbarhet." },
        ],
        regler: [
          "Roofline: 1) regn OI = FLOP / byte. 2) Finn taket for båndbredden: båndbredde · OI. 3) Ytelsen er det minste av taket og toppytelsen. 4) Sammenlign OI med vendepunktet for å si om programmet er minnebundet.",
          "Eksempel: toppytelse 100 GFLOP/s og båndbredde 20 GB/s gir vendepunkt 5 FLOP/byte. Med OI = 2 blir ytelsen 40 GFLOP/s, og programmet er minnebundet.",
        ],
        kunnskap: [
          { tekst: "Hvorfor uavhengige programmer er enklere å parallellisere", type: "maa" },
          { tekst: "Amdahls lov for skalerbarhet (formel på eksamen står ikke på kortet)", type: "maa" },
          { tekst: "Sterk og svak skalering, og når de brukes", type: "maa" },
          { tekst: "Flynns taksonomi med eksempler", type: "maa" },
          { tekst: "Roofline og operasjonsintensitet", type: "maa" },
        ],
        eksamen: "Ord. 25 oppg. 8; Kont. 25 oppg. 5.1.",
      },
      {
        kode: "T7.2",
        navn: "Multiprosessorer",
        mal: "Beskrive delt og distribuert minne, flerkjerneprosessoren, synkronisering, cachekoherens med MSI og minnekonsistens.",
        figurer: [
          { tekst: "Flerkjerneprosessor: hver kjerne har sin egen hurtigbuffer, og de deler minnet gjennom en felles buss.", Komp: FigurFlerkjerne },
          { tekst: "Synkronisering: uten lås kan to tråder lese samme verdi. Med lås blir økningene gjort etter hverandre.", Komp: FigurSynk },
          { tekst: "MSI-protokollen: heltrukne piler er kjernens egne forespørsler, og stiplede er forespørsler fra bussen.", Komp: FigurMsi },
        ],
        begreper: [
          { ord: "Delt og distribuert minne", forklaring: "Delt: alle kjerner ser samme minne. Distribuert: hver prosessor har sitt eget minne, og de utveksler meldinger." },
          { ord: "Koherens", forklaring: "Alle kjerner ser samme verdi for samme adresse, også når de har kopier i hurtigbufferet." },
          { ord: "Konsistens", forklaring: "Hvilken rekkefølge skrivinger fra én kjerne blir synlige for andre kjerner." },
          { ord: "MSI", forklaring: "M (Modified): eneste kopi, og endret. S (Shared): kopi som også finnes andre steder. I (Invalid): ugyldig." },
        ],
        tabell: {
          tekst: "MSI-tilstander:",
          overskrift: ["Hendelse", "Lokal kopi", "Andre kjerner"],
          rader: [
            ["Lokal lesing, bom", "Blir S", "Hvis en har M, skriver den tilbake og blir S"],
            ["Lokal skriving", "Blir M", "Alle andre kopier blir I"],
            ["Andre leser", "M blir S", "Skriver tilbake"],
            ["Andre skriver", "Blir I", "Den lokale kopien ugyldig"],
          ],
        },
        kunnskap: [
          { tekst: "Overordnet arkitektur for delt og distribuert minne, og styrker og svakheter", type: "maa" },
          { tekst: "Hvorfor synkronisering er nødvendig, og grove trekk", type: "maa" },
          { tekst: "Behovet for koherens, og grove trekk i MSI", type: "maa" },
          { tekst: "Minnekonsistensproblemet og grove trekk i løsningen", type: "grunn" },
        ],
        eksamen: "Kont. 25 oppg. 5.2.",
      },
      {
        kode: "T7.3",
        navn: "Akseleratorer: GPU og domenespesifikke akseleratorer",
        mal: "Forklare heterogene datamaskiner, GPU-arkitektur og programmeringsmodell, likheter med vektor og SIMD, og hvorfor DSA kan være raskere.",
        figurer: [
          { tekst: "Hvilken type enhet som passer best: mye dataparallellitet gir SIMD, mye forgrening gir CPU.", Komp: FigurHeterogen },
          { tekst: "CPU og GPU: CPU-en styrer, og GPU-en gjør mange like beregninger.", Komp: FigurCpuGpu },
          { tekst: "Mikroarkitekturen i GPU: hver enhet har sine egne registre og sin lese- og skrive-enhet.", Komp: FigurGpuMikro },
          { tekst: "Latens skjules ved å bytte til en annen warp mens én venter på minne. Hver rute er en klokkesyklus.", Komp: FigurLatens },
          { tekst: "Oppsett av akseleratorer: vertsprosessoren starter kjerner på akseleratoren.", Komp: FigurAkseleratorOppsett },
        ],
        begreper: [
          { ord: "Heterogen datamaskin", forklaring: "Flere typer prosessorer på samme system, for eksempel CPU og GPU. Hver type gjør det den er best til." },
          { ord: "GPU og warp", forklaring: "Mange små kjerner som kjører samme instruksjon på mange data. En warp er en gruppe tråder som kjører i takt." },
          { ord: "Vertsmodell", forklaring: "CPU-en (verten) lager dataene, starter kjernene på GPU-en, og henter resultatene." },
          { ord: "DSA", forklaring: "Domenespesifikk akselerator: maskinvare bygget for ett bestemt område. Færre generelle deler gir høyere ytelse per watt." },
        ],
        tabell: {
          tekst: "Når passer hver type?",
          overskrift: ["Enhet", "Parallellitet", "Passer til"],
          rader: [
            ["CPU", "Få kjerner, stor kontroll", "Forgrening og sekvensiell kode"],
            ["GPU", "Tusenvis av tråder i warper", "Mye dataparallellitet, lite forgrening"],
            ["Vektor og SIMD", "Én instruksjon over lange vektorer", "Regelmessige løkker"],
            ["DSA", "Fast funksjon for ett område", "Ett bestemt område, for eksempel AI"],
          ],
        },
        kunnskap: [
          { tekst: "Hva en heterogen datamaskin er, og hvorfor høy ytelse ofte er heterogen", type: "maa" },
          { tekst: "GPU-arkitekturen og programmeringsmodellen for generell beregning", type: "maa" },
          { tekst: "Likheter og forskjeller mellom GPU, vektorprosessor og SIMD", type: "maa" },
          { tekst: "Hva en DSA er, og hvorfor den kan være raskere", type: "maa" },
        ],
        eksamen: "Kont. 25 oppg. 5.3 og 5.4; Kont. 24 oppg. 5.",
      },
    ],
  },
];
