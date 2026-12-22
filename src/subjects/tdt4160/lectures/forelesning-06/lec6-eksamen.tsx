import { type ReactNode } from "react";
import { Oppgavekort } from "../shared/oppgavekort";

// Eksamensoppgavene i forelesning 6. Alle tall er kontrollert mot eksamensfasiten (D25, K26 og D24) og mot
// utregningen i lec6-logikk.ts. Oppgavetekstene er parafraser, og kortene merkes som det i Oppgavekort.
// Hver oppgave er et sammenleggbart oppgavekort, lukket som standard, slik som i forelesning 1–5.

// Felles oppsett for oppgavene i forelesning 6: oppgaven, det som er gitt og hva du må kunne står øverst.
function Eksamen({ kilde, tittel, oppgave, gitt = [], kunne = [], finne, losning, svar, merk }: {
  kilde: string;
  tittel: string;
  oppgave: ReactNode;
  gitt?: string[];
  kunne?: string[];
  finne?: ReactNode;
  losning: ReactNode;
  svar: ReactNode;
  merk?: ReactNode;
}) {
  return (
    <Oppgavekort
      kilde={kilde}
      tittel={tittel}
      oppgave={<>
        {oppgave}
        {finne && <p className="t4160-merk"><strong>Finn:</strong> {finne}</p>}
        {gitt.length > 0 && <p className="t4160-merk">Gitt: {gitt.join(" · ")}.</p>}
      </>}
      kunne={kunne}
      losning={losning}
      svar={<>{svar}{merk}</>}
    />
  );
}

// ---- D25 5.1–5.2: fra bit til desimaltall ----

export function EksamenD25Flyttall() {
  return (
    <Eksamen
      kilde="D25 5.1–5.2 · Flyttall"
      tittel="Fra heksadesimalt flyttall til desimaltall"
      oppgave={<><p>5.1: Hvilket desimaltall representerer flyttallet <code>0x40980000</code>?</p><p>5.2: Forklar hvordan du kom frem til svaret i oppgave 5.1.</p></>}
      gitt={["formelen for flyttall i single precision"]}
      kunne={["å dele et heksadesimalt tall i fortegn, eksponent og fraksjon"]}
      finne={<>verdien av <code>0x40980000</code>, og hvordan den bygges opp av de tre feltene.</>}
      losning={
        <ol>
          <li><strong>Heks til binær:</strong> 0x4 = 0100, 0x0 = 0000, 0x9 = 1001 og 0x8 = 1000. Tallet er 0100 0000 1001 1000 0000 0000 0000 0000.</li>
          <li><strong>Fortegn:</strong> den første biten er 0, så tallet er positivt og (−1)<sup>0</sup> = 1.</li>
          <li><strong>Eksponent:</strong> de neste åtte bitene er 1000 0001 = 129. Med bias 127 blir eksponenten 2, og 2<sup>2</sup> = 4.</li>
          <li><strong>Fraksjon:</strong> de neste 23 bitene er 0011 0000 … Det er 2<sup>−3</sup> + 2<sup>−4</sup> = 0,125 + 0,0625 = 0,1875.</li>
          <li><strong>Sett sammen:</strong> 1 · (1 + 0,1875) · 4 = 4,75.</li>
        </ol>
      }
      svar={<p>Tallet er <strong>4,75</strong>. Fortegnet er positivt, eksponenten 129 gir faktoren 4, og fraksjonen 0,1875 gir 1,1875 · 4 = 4,75.</p>}
    />
  );
}

// ---- K26 3.1–3.2 og 3.3–3.4: IEEE 754 begge veier ----

export function EksamenK26Flyttall() {
  return (
    <>
      <Eksamen
        kilde="K26 3.1–3.2 · Flyttall"
        tittel="Fra heksadesimalt IEEE 754-tall til desimaltall"
        oppgave={<><p>3.1: Hvilket desimaltall representerer flyttallet <code>0x410c0000</code>?</p><p>3.2: Forklar hvordan du kom frem til tallet i oppgave 3.1.</p></>}
        gitt={["formelen for flyttall og IEEE 754-formatet"]}
        finne={<>verdien av <code>0x410c0000</code>, og hvordan fraksjonen gir de siste sifrene.</>}
        losning={
          <ol>
            <li><strong>Heks til binær:</strong> 0x4 = 0100, 0x1 = 0001, 0x0 = 0000 og 0xc = 1100. Tallet er 0100 0001 0000 1100 0000 0000 0000 0000.</li>
            <li><strong>Fortegn:</strong> 0, så tallet er positivt.</li>
            <li><strong>Eksponent:</strong> 1000 0010 = 130. Med bias 127 blir eksponenten 3, og 2<sup>3</sup> = 8.</li>
            <li><strong>Fraksjon:</strong> 0001 1000 … gir 2<sup>−4</sup> + 2<sup>−5</sup> = 0,0625 + 0,03125 = 0,09375.</li>
            <li><strong>Sett sammen:</strong> 1 · (1 + 0,09375) · 8 = 8,75.</li>
          </ol>
        }
        svar={<p>Tallet er <strong>8,75</strong>.</p>}
      />
      <Eksamen
        kilde="K26 3.3–3.4 · Flyttall"
        tittel="Fra desimaltall til IEEE 754 i heksadesimal"
        oppgave={<><p>3.3: Representer desimaltallet <strong>6,5</strong> som et IEEE 754 single precision-flyttall. Oppgi svaret som et heksadesimalt tall.</p><p>3.4: Forklar hvordan du kom frem til svaret i oppgave 3.3.</p></>}
        gitt={["formelen for flyttall og IEEE 754-formatet"]}
        finne={<>fortegn, eksponent og fraksjon for 6,5, og deretter det heksadesimale tallet.</>}
        losning={
          <ol>
            <li><strong>Fortegn:</strong> 6,5 er positivt, så s = 0.</li>
            <li><strong>Eksponent:</strong> den største toerpotensen som er mindre enn 6,5 er 4 = 2<sup>2</sup>. Eksponenten blir 2 + 127 = 129 = 1000 0001.</li>
            <li><strong>Fraksjon:</strong> løs (1 + f) · 4 = 6,5, og du får 1 + f = 1,625, altså f = 0,625. Gang gjentatte ganger med 2: 0,625 → 1,25 gir 1, 0,25 → 0,5 gir 0, og 0,5 → 1,0 gir 1. Fraksjonen er 101 og resten er null.</li>
            <li><strong>Heksadesimalt:</strong> 0 10000001 101 0000 … = 0100 0000 1101 0000 … = <code>0x40d00000</code>.</li>
          </ol>
        }
        svar={<p>6,5 er <strong>0x40d00000</strong>. Fortegnet er 0, eksponenten er 129 (1000 0001), og fraksjonen er 101 (0,625).</p>}
      />
    </>
  );
}

// ---- K26 4.1–4.2: kontrollsignaler for srl i flersykelprosessoren ----

const K26_TABELL = [
  { signal: "PCWrite", v: ["1", "0", "0", "0"] },
  { signal: "IorD", v: ["0", "X", "X", "X"] },
  { signal: "MemRead", v: ["1", "0", "0", "0"] },
  { signal: "MemWrite", v: ["0", "0", "0", "0"] },
  { signal: "IRWrite", v: ["1", "0", "0", "0"] },
  { signal: "MemToReg", v: ["X", "X", "X", "0"] },
  { signal: "RegWrite", v: ["0", "0", "0", "1"] },
  { signal: "ALUSrcA", v: ["0", "X", "1", "X"] },
  { signal: "ALUSrcB", v: ["01", "XX", "00", "XX"] },
];

export function EksamenK26Flersykel() {
  return (
    <Eksamen
      kilde="K26 4.1–4.2 · Flersykelprosessor"
      tittel="Kontrollsignaler for srl i fire sykler"
      oppgave={<><p>4.1: Flersykelprosessoren skal utføre instruksjonen <code>srl x3, x1, x2</code>. Hva må kontrollsignalene under være for at instruksjonen skal utføres korrekt? Bruk «don't care» (X) der du kan, og oppgi kontrollsignalene i binær med rett antall bit.</p><p>4.2: Forklar hvordan kontrollsignalene du oppga i oppgave 4.1 fører til at instruksjonen utføres korrekt.</p></>}
      gitt={["datastien for flersykelprosessoren og kontrollsignalene"]}
      kunne={["hvilke signaler som styrer hent, dekod, utfør og skriv"]}
      finne={<>kontrollordet i hver av de fire syklusene, og hva hver syklus gjør.</>}
      merk={<p>Løsningsforslaget sier at det finnes flere riktige løsninger, og at «X» og «XX» godtas. Det som må være riktig er at signalene gjør instruksjonen riktig.</p>}
      losning={
        <>
          <table className="t4160-tabell">
            <thead><tr><th>Signal</th><th>Sykel 1 hent</th><th>Sykel 2 dekod</th><th>Sykel 3 utfør</th><th>Sykel 4 skriv</th></tr></thead>
            <tbody>
              {K26_TABELL.map(r => (
                <tr key={r.signal}><td><code>{r.signal}</code></td>{r.v.map((v, i) => <td key={i}><code>{v}</code></td>)}</tr>
              ))}
            </tbody>
          </table>
          <ol>
            <li><strong>Sykel 1, hent:</strong> instruksjonen leses fra minnet til IR. ALU-en er ledig, så PC + 4 regnes ut samtidig og skrives til PC.</li>
            <li><strong>Sykel 2, dekod:</strong> registrene leses inn i A og B. Signalene for ALU-en er «don't care» fordi ALUOut ikke brukes ennå.</li>
            <li><strong>Sykel 3, utfør:</strong> ALU-en skifter verdien i A mot høyre med antallet som står i B. ALUSrcA = 1 og ALUSrcB = 00 gir A og B til ALU-en. Resultatet skrives til ALUOut.</li>
            <li><strong>Sykel 4, skriv:</strong> ALUOut går til registerfila, så MemToReg = 0 og RegWrite = 1.</li>
          </ol>
        </>
      }
      svar={<p>Kontrollsignalene er som i tabellen. Hent, dekod, utfør og skriv gjør tre ting i tur: fyller IR, fyller A og B, og skriver ALUOut til målregisteret. Det er én klokkesyklus per steg.</p>}
    />
  );
}

// ---- D24 3: kontrollsignaler og registerverdier midt i add ----

export function EksamenD24Flersykel() {
  return (
    <Eksamen
      kilde="D24 3 · Flersykelprosessor"
      tittel="Kontrollsignaler og registerverdier midt i add"
      oppgave={<p>Addisjonsinstruksjonen <code>add x1, x2, x4</code> er i tredje klokkesyklus. Oppgi verdiene til kontrollsignalene, og verdiene i PC, IR, MDR, A, B og ALUOut ved slutten av syklusen. Du kan se bort fra ALUOp.</p>}
      gitt={["flersykelprosessoren med kontrollsignalene og klokkesyklene"]}
      finne={<>kontrollsignalene i sykel 3, og hva de interne registrene inneholder etter sykel 3.</>}
      losning={
        <ol>
          <li><strong>Sykel 3 er utfør.</strong> Verdiene er: IorD = X, MemRead = 0, MemWrite = 0, IRWrite = 0, MemToReg = X, RegWrite = 0, ALUSrcA = 1 og ALUSrcB = 00.</li>
          <li><strong>MDR</strong> har ingen skrivekontroll, og minnet er inaktivt i sykel 3. Innholdet avhenger derfor av hvordan minnet oppfører seg når ingen av MemRead og MemWrite er aktive. Svaret avhenger av hvordan minnet oppfører seg, og sensor godtar en begrunnet forklaring.</li>
          <li><strong>PC</strong> inneholder adressen til instruksjonen + 4, skrevet i sykel 1.</li>
          <li><strong>IR</strong> inneholder selve add-instruksjonen, skrevet i sykel 1.</li>
          <li><strong>A</strong> er verdien i x2, og <strong>B</strong> er verdien i x4, lest i sykel 2.</li>
          <li><strong>ALUOut</strong> er x2 + x4, skrevet ved slutten av sykel 3.</li>
        </ol>
      }
      svar={<p>Sykel 3 har ALUSrcA = 1, ALUSrcB = 00, og RegWrite = 0 fordi resultatet bare skrives til registeret i sykel 4. ALUOut har verdien x2 + x4.</p>}
    />
  );
}
