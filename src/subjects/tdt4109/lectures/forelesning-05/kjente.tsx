import { Husk, ProvSelv, VanligFeil } from "../shared/innhold";
import { Kode, KodeMedUtskrift } from "../shared/kode";
import { Runder } from "../shared/lokker";
import { Testtabell } from "../shared/valg";
import { PROGRAM, TESTER } from "./eksempler";

// Tema 5.8: løkker som går igjen i øvinger og på eksamen.
export function TemaKjenteLokker() {
  return (
    <div className="itgk-tema">
      <p>Noen løkker dukker opp igjen og igjen. Lær ideen i hver av dem, så kjenner du dem igjen når de er pakket inn i en ny oppgave.</p>

      <h3>Ta et tall fra hverandre</h3>
      <p>Tverrsummen av 4072 er 4 + 0 + 7 + 2. Du kan hente ut ett siffer om gangen med regning. <code>n % 10</code> er det siste sifferet, og <code>n // 10</code> er tallet uten det:</p>
      <Runder kode={PROGRAM.tverrsum} linje={3} variabler={["n", "total"]} />
      <p>Sifrene kommer bakfra: 2, 7, 0 og 4. Når det ikke er flere igjen, er <code>n</code> 0. Du kan også gjøre tallet om til tekst først:</p>
      <KodeMedUtskrift kode={PROGRAM.tverrsumTekst} />
      <p>Her er hvert <code>siffer</code> en tekst, så <code>int()</code> må til før du legger sammen.</p>

      <h3>Fra titallsystemet til totallsystemet</h3>
      <p>Den samme ideen virker med 2 i stedet for 10. Resten ved deling på 2 er den siste biten:</p>
      <Runder kode={PROGRAM.binar} linje={3} variabler={["n", "bits"]} />
      <p>Bitene kommer også bakfra. Derfor settes hver ny bit <i>foran</i> de andre, med <code>str(n % 2) + bits</code>.</p>

      <h3>Tall som bygger på de forrige</h3>
      <p>I Fibonacci-rekken er hvert tall summen av de to før. Da må løkken huske to verdier:</p>
      <Runder kode={PROGRAM.fibonacci} linje={3} variabler={["a", "b"]} utskrift />
      <p>Hvorfor trengs <code>ny</code>? Hadde vi skrevet <code>a = b</code> og så <code>b = a + b</code>, ville den gamle <code>a</code> vært borte før vi fikk brukt den.</p>

      <h3>Annenhver pluss og minus</h3>
      <p>Summen 1 − 1/2 + 1/3 − 1/4 skifter fortegn i hvert ledd. En egen variabel holder styr på det:</p>
      <KodeMedUtskrift kode={PROGRAM.rekke} />
      <p><code>fortegn = -fortegn</code> gjør 1 om til −1, og −1 om til 1.</p>

      <h3>Del opp i faktorer</h3>
      <p>Hvilke primtall kan ganges sammen til 84? Prøv å dele på 2 så mange ganger det går, så på 3, og så videre:</p>
      <Runder kode={PROGRAM.faktorer} linje={3} variabler={["d", "n"]} utskrift />
      <p>Tabellen viser verdiene etter runden, så <code>d</code> har allerede økt til neste tall. Den indre <code>while</code> sørger for at 2 blir tatt med to ganger. 4 og 6 gir ingen utskrift, for da er alle toerne og treerne allerede delt bort. Til slutt er <code>n</code> lik 1.</p>

      <h3>Er tallet et primtall?</h3>
      <p>Et primtall er større enn 1 og kan bare deles på 1 og seg selv. Det betyr at <i>ingen</i> tall fra 2 opp til <code>n - 1</code> går opp i det. Da kjenner du igjen mønsteret fra tema 5.6:</p>
      <Kode kode={PROGRAM.primtall} />
      <Testtabell kode={PROGRAM.primtall} tester={TESTER.primtall} />
      <p>Når <code>n</code> er 2, er <code>range(2, 2)</code> tom. Løkken gir ingen runder, og svaret blir <code>True</code>, som er riktig.</p>
      <Husk><code>% 10</code> gir siste siffer, <code>// 10</code> fjerner det, og <code>n % d == 0</code> betyr at <code>d</code> går opp i <code>n</code>.</Husk>
      <VanligFeil>Test alltid de minste verdiene: 0, 1 og tom tekst. Det er der løkker får null runder, og da er det startverdien som blir svaret.</VanligFeil>

      <ProvSelv svar={<>
        <Kode kode={PROGRAM.siffer} />
        <Testtabell kode={PROGRAM.siffer} tester={TESTER.antallSiffer} />
        <p>Løkken teller hvor mange ganger vi kan fjerne et siffer. For 0 er betingelsen usann med en gang, så løkken gir 0 runder. Derfor må 0 behandles for seg: svaret er 1, fordi 0 skrives med ett siffer.</p>
      </>}>
        <p>Skriv <code>antall_siffer(n)</code> med en <code>while</code>-løkke og uten å gjøre tallet om til tekst. <code>n</code> er 0 eller større. Hva skal svaret være for 0?</p>
      </ProvSelv>
    </div>
  );
}
