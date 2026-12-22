// Det som må kunnes selv, det som kan slås opp på RISC-V-referansekortet, og det som eksamensoppgaven gir.
// Kortet og eksamenene er sjekket mot hverandre: opcode, funct3 og funct7 står ikke på kortet, men i en tabell i eksamen.
import { Boks, Figur } from "../shared/innhold";
import { ReferansekortKnapp } from "../shared/referansekort";
import { FigurFormater } from "../forelesning-03/lec3-visuelt";

const RADER: { tema: string; maa: string; kort: string; eksamen: string }[] = [
  {
    tema: "Tallrepresentasjon: binær, heks, 2-er-komplement og overflyt",
    maa: "Ja. Reglene står ikke på kortet.",
    kort: "Nei",
    eksamen: "Oppgavene ber om svaret, ikke om reglene.",
  },
  {
    tema: "Instruksjonsformatene R, I, S, SB, U og UJ",
    maa: "Ja. Hvorfor feltene står der de gjør, og hvordan de fylles ut.",
    kort: "Ja: bit-oppsettet for hvert format",
    eksamen: "Gir ikke formatene, men tabellen over opcode og funct.",
  },
  {
    tema: "Opcode, funct3 og funct7 for hver instruksjon",
    maa: "Bare hvis tabellen ikke gis i oppgaven.",
    kort: "Nei. Verdiene står ikke på kortet.",
    eksamen: "Ja, som tabell øverst i oppgaven (Kont. 26, oppgave 1).",
  },
  {
    tema: "Instruksjonene i RV32I og M, med funksjon",
    maa: "Ja. Hva hver instruksjon gjør.",
    kort: "Ja: navn, format og funksjon",
    eksamen: "Gir et subsett av instruksjonene i oppgaven.",
  },
  {
    tema: "Pseudoinstruksjoner: mv, li, la, call, ret, beqz og flere",
    maa: "Vite hvilke instruksjoner de blir til.",
    kort: "Ja",
    eksamen: "Nei",
  },
  {
    tema: "Registernavn og ABI-roller: sp, ra, a0–a7, s- og t-registre",
    maa: "Vite hvem som kan endres, og hvem som må bevares.",
    kort: "Ja: tabellen øverst",
    eksamen: "Nei",
  },
  {
    tema: "Rekkevidde for hopp: ±4 KiB for grener, ±1 MiB for jal",
    maa: "Vite når auipc + jalr må brukes.",
    kort: "Ja",
    eksamen: "Nei",
  },
  {
    tema: "Iron Law, CPI, Amdahl, AMAT, Roofline og speedup",
    maa: "Ja. Formlene står ikke på kortet.",
    kort: "Nei",
    eksamen: "Gir tallene, og du regner ut resten.",
  },
  {
    tema: "IEEE 754: fortegn, eksponent med bias 127 og fraksjon",
    maa: "Ja. Formelen står ikke på kortet.",
    kort: "Nei",
    eksamen: "Gir tallet, og du må konvertere.",
  },
  {
    tema: "Kontrollsignaler, datasti og tilstandsmaskin",
    maa: "Ja. Sette opp kontrollord og identifisere instruksjonen.",
    kort: "Nei",
    eksamen: "Gir figuren av prosessoren, og ber om signalene.",
  },
  {
    tema: "Adressedeling for hurtigbuffer og sidetabell",
    maa: "Ja. Regne ut tag, indeks, offset og VPN.",
    kort: "Nei",
    eksamen: "Gir adressebit, blokk- eller sidestørrelse.",
  },
  {
    tema: "Tabeller over latens, treffrate, registerverdier og minne",
    maa: "Lese dem og bruke dem.",
    kort: "Nei",
    eksamen: "Ja, som tabeller i oppgaven.",
  },
];

export function ReferanseInnhold() {
  return (
    <div className="pens-referanse">
      <p className="pens-ingress">
        Sjekk eksamensinstruksjonene for hjelpemidler. I eksamen 2026 var det ingen trykte hjelpemidler, og det som trengs
        av tabeller og figurer ble gitt i oppgaven. Kolonnen «Kan slå opp» forutsetter at referansekortet er tilgjengelig.
      </p>

      <div className="pens-knapper">
        <ReferansekortKnapp sted="registertabellen, instruksjonsformatene og pseudoinstruksjonene" />
      </div>

      <div className="t4160-tabell-wrap">
        <table className="t4160-tabell pens-ref-tabell">
          <thead>
            <tr>
              <th>Tema</th>
              <th>Må kunne selv</th>
              <th>Kan slå opp på referansekortet</th>
              <th>Gis i eksamensoppgaven</th>
            </tr>
          </thead>
          <tbody>
            {RADER.map(r => (
              <tr key={r.tema}>
                <td>{r.tema}</td>
                <td>{r.maa}</td>
                <td>{r.kort}</td>
                <td>{r.eksamen}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Figur tekst="Instruksjonsformatene slik de står på referansekortet. Samme kolonne betyr det samme i de seks formatene.">
        <FigurFormater />
      </Figur>

      <Boks tittel="Husk" variant="pensum">
        <p>Opcode- og funct-verdiene står ikke på referansekortet. Hvis tabellen ikke gis i oppgaven, må du kunne dem.</p>
        <p>Hopp og kall: bruk auipc + jalr når målet er utenfor ±4 KiB. Sjekk tallet mot rekkevidden før du bruker en grenseinstruksjon.</p>
      </Boks>
    </div>
  );
}
