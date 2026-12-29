import { LectureFold } from "../../../../components/lecture/LectureContent/LectureContent";
import { Husk, ProvSelv, Tabell, VanligFeil } from "../shared/innhold";
import { Kode, KodeMedUtskrift } from "../shared/kode";
import { PROGRAM } from "./eksempler";

const utenKall = (kode: string) => kode.split("\n\n").slice(1, 2).join("");

// Tema 13.7: tilfeldige trekninger som skal oppfylle bestemte krav.
export function TemaTilfeldig() {
  return (
    <div className="itgk-tema">
      <p>Hvem skal begynne? Hvilke kort får du? Slike ting skal ikke være bestemt på forhånd. Modulen <code>random</code> trekker for deg. <code>randint(1, 6)</code> gir et heltall fra og med 1 til <b>og med</b> 6:</p>
      <KodeMedUtskrift kode={PROGRAM.terning} />
      <p>Vanligvis blir trekningen ny hver gang programmet kjøres. <code>random.seed(5)</code> gjør at den blir lik, så du kan kjøre eksemplene selv og få det samme. I et vanlig program tar du bort den linjen.</p>

      <h3>Trekk én fra en liste</h3>
      <p>Fire venner trekker hvem som skal lage middag hver uke:</p>
      <KodeMedUtskrift kode={PROGRAM.velg} />
      <p><code>choice</code> trekker fra hele listen hver gang. Den husker ikke hvem som er trukket før, så samme navn kan komme igjen.</p>

      <h3>Trekk flere ulike</h3>
      <p><code>sample(liste, antall)</code> trekker flere på én gang, og ingen plass blir brukt to ganger. Du får en ny liste, og den gamle er uendret:</p>
      <KodeMedUtskrift kode={PROGRAM.utvalg} />
      <p>Rekkefølgen er også tilfeldig. Du kan ikke trekke flere enn det finnes:</p>
      <KodeMedUtskrift kode={PROGRAM.forMange} />

      <h3>Stokk hele listen</h3>
      <p><code>shuffle</code> bytter om på rekkefølgen i selve listen. Som <code>sort</code> gir den <code>None</code> tilbake:</p>
      <KodeMedUtskrift kode={PROGRAM.stokk} />
      <Tabell
        kolonner={["Kall", "Gir", "Kan samme komme igjen?"]}
        rader={[
          [<code>random.randint(1, 6)</code>, "et heltall, 1 og 6 er med", "ja, i neste kall"],
          [<code>random.randrange(1, 6)</code>, "et heltall, 6 er ikke med", "ja, i neste kall"],
          [<code>random.choice(liste)</code>, "ett element", "ja, i neste kall"],
          [<code>random.sample(liste, n)</code>, "en ny liste med n elementer", "nei"],
          [<code>random.shuffle(liste)</code>, "None, men listen er stokket", "nei"],
        ]}
      />

      <h3>Når trekningen har krav</h3>
      <p><i>Skriv <code>vaktdager(antall, siste_dag)</code>, som trekker så mange ulike dager fra 1 til og med <code>siste_dag</code>. Dagene skal stå i stigende rekkefølge.</i></p>
      <p>Svaret er tilfeldig, men kravene er det ikke. De må holde <b>hver eneste gang</b>. Skriv dem ned, og finn linjen som sørger for hvert av dem:</p>
      <KodeMedUtskrift kode={PROGRAM.vakter} />
      <Tabell
        kolonner={["Krav", "Linje"]}
        rader={[
          ["riktig antall", <><code>while len(dager) &lt; antall</code>. En <code>for</code>-løkke hadde fått for få når en dag ble forkastet</>],
          ["fra 1 til og med siste dag", <code>random.randint(1, siste_dag)</code>],
          ["ulike", <code>if dag not in dager</code>],
          ["stigende", <code>dager.sort()</code>],
        ]}
      />
      <p>Med <code>sample</code> er dagene allerede ulike, så du trenger ingen sjekk. Da må listen gå til og med <code>siste_dag</code>, så <code>range</code> får <code>+ 1</code>. Svaret må likevel sorteres, for <code>sample</code> gir dagene i tilfeldig rekkefølge:</p>
      <KodeMedUtskrift kode={PROGRAM.vakterKort} />

      <h3>Slik tester du noe tilfeldig</h3>
      <p>Én riktig kjøring beviser lite. Kanskje var det flaks. Velg heller et kall der <b>bare ett svar er mulig</b>: Fire ulike tall fra 1 til og med 4, sortert, må bli <code>[1, 2, 3, 4]</code>. Et annet svar betyr at koden er feil.</p>
      <VanligFeil><code>navn = random.shuffle(navn)</code> gjør <code>navn</code> til <code>None</code>. Skriv bare <code>random.shuffle(navn)</code>.</VanligFeil>
      <Husk>Kan to bli like? Er begge grensene riktige? Blir det riktig antall? Er rekkefølgen riktig?</Husk>

      <ProvSelv svar={<>
        <p>Forslag D er det eneste som alltid er riktig. Kallet <code>trekk(4, 4)</code> viser hvorfor.</p>
        <p><b>Forslag A</b> sjekker ikke om tallet er trukket før:</p>
        <KodeMedUtskrift kode={PROGRAM.loddA} />
        <p><b>Forslag B</b> gir ulike tall i riktig område, men de blir ikke sortert:</p>
        <KodeMedUtskrift kode={PROGRAM.loddB} />
        <p><b>Forslag C</b> kan aldri trekke <code>m</code>, for <code>range(1, m)</code> stopper på <code>m - 1</code>. Her blir det til og med for få tall:</p>
        <KodeMedUtskrift kode={PROGRAM.loddC} />
        <p><b>Forslag D</b> stokker alle tallene og tar de <code>n</code> første. Ingen finnes to ganger i listen, så alle blir ulike:</p>
        <KodeMedUtskrift kode={PROGRAM.loddD} />
      </>}>
        <p><code>trekk(n, m)</code> skal returnere <code>n</code> ulike tall fra 1 til og med <code>m</code>, i stigende rekkefølge. <code>n</code> er aldri større enn <code>m</code>. Hvilke forslag oppfyller alltid kravene? Finn ett krav hvert av de andre bryter.</p>
        <p>Forslag A:</p>
        <Kode kode={utenKall(PROGRAM.loddA)} />
        <p>Forslag B:</p>
        <Kode kode={utenKall(PROGRAM.loddB)} />
        <p>Forslag C:</p>
        <Kode kode={utenKall(PROGRAM.loddC)} />
        <p>Forslag D:</p>
        <Kode kode={utenKall(PROGRAM.loddD)} />
      </ProvSelv>
      <p className="itgk-merk">Laget av Teorem.</p>
      <LectureFold title="Tilfeldige desimaltall" tag="Kan slå opp" ownTag>
        <p><code>random.random()</code> gir et desimaltall fra og med 0, men aldri 1. <code>random.uniform(2, 5)</code> gir et desimaltall mellom 2 og 5. Skal noe skje med 30 % sannsynlighet, kan du skrive <code>if random.random() &lt; 0.3</code>.</p>
      </LectureFold>
    </div>
  );
}
