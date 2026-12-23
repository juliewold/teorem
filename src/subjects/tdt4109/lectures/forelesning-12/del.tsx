import { Husk, ProvSelv, Tabell, VanligFeil } from "../shared/innhold";
import { Kalltre } from "../shared/kall";
import { Kode, KodeMedUtskrift } from "../shared/kode";
import { PROGRAM } from "./eksempler";

// Tema 12.5: del et større problem i funksjoner, ovenfra og ned.
export function TemaDel() {
  return (
    <div className="itgk-tema">
      <p><i>En turlogg har linjer som <code>Ida;Varden;12</code>, med navn, sted og kilometer. Skriv ut hvor langt hver person har gått til sammen, med en stjerne bak den som har gått lengst.</i></p>
      <p>Alt kan stå i ett stykke:</p>
      <KodeMedUtskrift kode={PROGRAM.alt} />
      <p>Det virker, men du må lese alt for å forstå noe. Tre ting skjer: Tekst blir til tall, tallene summeres, og den beste blir funnet.</p>

      <h3>Begynn øverst</h3>
      <p>I forelesning 5 skrev du den minste funksjonen først. Du kan også gå motsatt vei: Skriv den øverste <b>som om hjelpefunksjonene allerede finnes</b>. Gi dem navn etter det du trenger:</p>
      <Kode kode={PROGRAM.overst} />
      <p>Dette er nesten oppgaveteksten. Nå gjenstår to mindre oppgaver, og begge er mønstre du kjenner: <code>km_per_person</code> er «grupper», og <code>lengst</code> er «best til nå».</p>

      <h3>Hvem bruker hvem?</h3>
      <Kalltre kode={PROGRAM.rapport} bareNavn tittel="Strekene går fra en funksjon til dem den kaller." />
      <Tabell
        kolonner={["Funksjon", "Inn", "Ut"]}
        rader={[
          [<code>les</code>, <code>"Ida;Varden;12"</code>, <code>("Ida", 12)</code>],
          [<code>km_per_person</code>, "en liste med linjer", <code>{'{"Ida": 17, "Omar": 7}'}</code>],
          [<code>lengst</code>, "ordboken over", <code>"Ida"</code>],
          [<code>rapport</code>, "en liste med linjer", "ingenting, den skriver ut"],
        ]}
      />
      <p>Skriv ned et eksempel på hva hver funksjon får inn og gir ut. Passer utdata fra den ene som inndata til den neste, vil delene virke sammen.</p>
      <KodeMedUtskrift kode={PROGRAM.rapport} />

      <h3>Kontroller delene hver for seg</h3>
      <p>Nå kan du prøve de minste funksjonene uten resten:</p>
      <KodeMedUtskrift kode={PROGRAM.delvis} />

      <h3>Når skal noe bli en egen funksjon?</h3>
      <ul>
        <li>Når den samme koden trengs to steder.</li>
        <li>Når du kan gi den et godt navn, som <code>er_ledig</code>.</li>
        <li>Når koden er tre nivåer inn, og du mister oversikten.</li>
      </ul>
      <p>På eksamen er oppdelingen ofte gjort for deg, med én oppgave per funksjon. Da er jobben å se hvilke av de tidligere funksjonene du kan bruke.</p>
      <VanligFeil>En hjelpefunksjon som bruker variabler fra utsiden i stedet for parametre. Alt den trenger, skal inn i parentesen.</VanligFeil>
      <Husk>Skriv den øverste først, og lat som om resten finnes.</Husk>

      <ProvSelv svar={<>
        <Tabell
          kolonner={["Funksjon", "Inn", "Ut"]}
          rader={[
            [<code>les_svar</code>, "filnavnet", "en liste med karakterer"],
            [<code>tell</code>, "listen", "en ordbok fra karakter til antall"],
            [<code>skriv_diagram</code>, "ordboken", "ingenting, den skriver ut"],
          ]}
        />
        <p>Stjernene er <code>"*" * antall</code>. Rekkefølgen får du med <code>for k in sorted(antall)</code>.</p>
      </>}>
        <p>En fil har én karakter fra A til F på hver linje. Skriv ut hver karakter i alfabetisk rekkefølge, med like mange stjerner som antallet. Hvilke funksjoner ville du laget? Skriv bare navn, inn og ut.</p>
      </ProvSelv>
    </div>
  );
}
