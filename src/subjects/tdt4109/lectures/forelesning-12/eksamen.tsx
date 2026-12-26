import type { ReactNode } from "react";
import { Husk, ProvSelv, Tabell } from "../shared/innhold";
import { Kalltre } from "../shared/kall";
import { Kode, KodeMedUtskrift } from "../shared/kode";
import { Kryssoppgave } from "../shared/kryssoppgave";
import { Testtabell } from "../shared/valg";
import { EKSAMEN, FASIT, FILER, PROGRAM, SALER, settKode, TESTER } from "./eksempler";

/** Løsningen på én oppgave: koden, testene og en kort forklaring. */
function Losning({ navn, filer, children }: { navn: keyof typeof FASIT; filer?: Record<string, string>; children: ReactNode }) {
  return (
    <>
      <Kode kode={FASIT[navn]} />
      <Testtabell kode={settKode(navn)} tester={TESTER[navn]} filer={filer} />
      <p>{children}</p>
    </>
  );
}

// Tema 12.14: et helt oppgavesett.
export function TemaEksamen() {
  return (
    <div className="itgk-tema">
      <p>Her er et oppgavesett med åtte funksjoner om de samme dataene. Bruk papir, og se ikke på svarene før du er ferdig.</p>
      <p><i>En filmklubb har noen saler. <code>saler</code> går fra navnet på salen til en liste med rader. Hver rad er en liste med plasser. En plass er None når den er ledig, og ellers navnet på den som har bestilt. Rader og plasser telles fra 0.</i></p>
      <Kode kode={SALER} />
      <p className="itgk-merk">Laget av Teorem.</p>

      <h3>Oppgave 1: Finn frem i dataene</h3>
      <Kryssoppgave svar="verdi" uttrykk={EKSAMEN.data} med="saler = {'A': [[None, 'Ida', None], ['Omar', None, None]], 'B': [['Liv', 'Liv'], [None, 'Ida']]}" valg={["'Ida'", "'Omar'", "'Liv'", "None", "True", "False", "2", "3", "6", "Error"]} />

      <h3>Oppgave 2: Ledige plasser</h3>
      <p>Skriv <code>ledige(saler, sal)</code>, som returnerer antall ledige plasser i salen. Finnes ikke salen, returneres 0.</p>
      <ProvSelv svar={<Losning navn="ledige">Løkken går gjennom rader, og så plasser i raden. <code>saler.get(sal, [])</code> gir en tom liste når salen er ukjent, og da blir det ingen runder. En egen <code>if sal not in saler: return 0</code> er like bra.</Losning>}>
        <p>Hvor mange løkker trenger du?</p>
      </ProvSelv>

      <h3>Oppgave 3: Hvor sitter de?</h3>
      <p>Skriv <code>plasser_til(saler, navn)</code>, som returnerer en liste med alle plassene til en person. Hver plass er et tuppel med sal, radnummer og plassnummer.</p>
      <ProvSelv svar={<Losning navn="plasser_til">Her skal numrene ut, så løkkene må gå over <code>range(len(…))</code>. Det er tre nivåer: sal, rad og plass.</Losning>}>
        <p>Skal løkkene gi verdier eller numre?</p>
      </ProvSelv>

      <h3>Oppgave 4: Plasser ved siden av hverandre</h3>
      <p>Skriv <code>finn_plass(rad, n)</code>, der <code>rad</code> er én rad og <code>n</code> er minst 1. Returner nummeret på den første av <code>n</code> ledige plasser ved siden av hverandre, så langt til venstre som mulig. Finnes det ikke, returneres −1.</p>
      <ProvSelv svar={<Losning navn="finn_plass"><code>paa_rad</code> teller ledige plasser på rad og settes til 0 når en er opptatt. Når den når <code>n</code>, er vi på den <i>siste</i> plassen. Den første er <code>n - 1</code> plasser før, altså <code>p - n + 1</code>. Prøv med tall: <code>p</code> er 2 og <code>n</code> er 2, og da er den første plass 1.</Losning>}>
        <p>Hva må du huske fra plass til plass? Hvor står du når du har funnet nok?</p>
      </ProvSelv>

      <h3>Oppgave 5: Bestill</h3>
      <p>Skriv <code>bestill(saler, sal, navn, n)</code>, som setter <code>navn</code> på <code>n</code> plasser ved siden av hverandre på den første raden der det er plass. Returner et tuppel med radnummeret og nummeret på den første plassen. Finnes ikke salen, eller er det ikke plass, skal funksjonen gi ValueError og ikke endre noe.</p>
      <ProvSelv svar={<Losning navn="bestill">Funksjonen fra forrige oppgave gjør den vanskelige jobben. Den andre <code>raise</code> står etter løkken, for først da er alle radene prøvd. Dataene endres bare når plassen er funnet.</Losning>}>
        <p>Hvilken funksjon kan du bruke? Når vet du at det ikke er plass?</p>
      </ProvSelv>

      <h3>Oppgave 6: Avbestill</h3>
      <p>Skriv <code>avbestill(saler, navn)</code>, som gjør alle plassene til en person ledige i alle salene. Returner hvor mange plasser det var.</p>
      <ProvSelv svar={<Losning navn="avbestill">Tuplene fra <code>plasser_til</code> pakkes ut i løkken, og gir nøyaktig veien inn til hver plass.</Losning>}>
        <p>Du har allerede en funksjon som finner plassene.</p>
      </ProvSelv>

      <h3>Oppgave 7: Den fulleste salen</h3>
      <p>Skriv <code>fullest(saler)</code>, som returnerer navnet på salen der størst <i>andel</i> av plassene er bestilt. Er flere like, returneres den første i alfabetet. Er det ingen saler, returneres None. Du kan anta at alle saler har plasser.</p>
      <ProvSelv svar={<Losning navn="fullest">Andelen er bestilte plasser delt på alle plasser. Sal A har 2 av 6, og sal B har 3 av 4. Bestilte er alle minus de ledige, og de ledige har du en funksjon for. Resten er best til nå, med <code>sorted</code> for alfabetet.</Losning>}>
        <p>Hvordan regner du ut andelen for én sal? Gjør det først.</p>
      </ProvSelv>

      <h3>Oppgave 8: Tell med et krav</h3>
      <p>Skriv <code>tell(saler, sal, krav)</code>, der <code>krav</code> er en funksjon som tar inn verdien på en plass og gir True eller False. Returner hvor mange plasser i salen som oppfyller kravet.</p>
      <ProvSelv svar={<Losning navn="tell">Koden er nesten lik oppgave 2, men sjekken er byttet ut med <code>krav(plass)</code>. Funksjonen som sendes inn, bestemmer hva som telles.</Losning>}>
        <p>Hvordan kaller du en funksjon du har fått som parameter?</p>
      </ProvSelv>

      <h3>Oppgave 9: Les en sal fra fil</h3>
      <p>Skriv <code>les_sal(filnavn)</code>. Hver linje er en rad, plassene er skilt med komma, og <code>-</code> betyr ledig. Returner salen som en liste med rader. Finnes ikke filen, returneres en tom liste.</p>
      <pre className="itgk-fil">{FILER.sett["sal.txt"]}</pre>
      <ProvSelv svar={<Losning navn="les_sal" filer={FILER.sett}>Raden må lages på nytt for hver linje, altså <code>rad = []</code> <i>inne i</i> den ytre løkken. Uten <code>strip()</code> ville den siste plassen hatt linjeskiftet med, og <code>"-\n"</code> er ikke lik <code>"-"</code>.</Losning>}>
        <p>Hva må skje med hver linje, og hva med hver del av linjen?</p>
      </ProvSelv>

      <h3>Hele settet sammen</h3>
      <Kalltre kode={PROGRAM.settKall} bareNavn tittel="Funksjonene som ble brukt i kjøringen under, og hvem de kaller." />
      <KodeMedUtskrift kode={PROGRAM.settKall} kjent={[...Object.values(FASIT), SALER]} />

      <h3>Gå gjennom det du fikk feil</h3>
      <Tabell
        kolonner={["Gikk dette galt?", "Gå tilbake til"]}
        rader={[
          ["Fant ikke veien inn i dataene", "tema 12.8, og forelesning 9"],
          ["Løkkene ble feil", "tema 12.4, og forelesning 4 og 8"],
          ["Visste ikke hvordan du skulle begynne", "tema 12.1 til 12.3"],
          ["Riktig idé, men feil i grensetilfeller", "tema 12.6 og 12.7"],
          ["Endringen ble ikke synlig utenfor funksjonen", "tema 12.10, og forelesning 6"],
          ["Lesing av filen", "tema 12.12, og forelesning 10"],
        ]}
      />
      <Husk>Løs settet en gang til om noen dager, uten å se. Det er da du merker hva du faktisk kan.</Husk>

      <h3>Kombiner: beste elev fra fil</h3>
      <p>Filen <code>resultater.txt</code> har én linje per elev: navn, så poeng på fire oppgaver, skilt med komma. For eksempel <code>Ada,4,5,2,6</code>. Skriv <code>beste_elev(filnavn)</code>, som returnerer navnet på eleven med høyest sum. Ved lik sum skal navnet som kommer først alfabetisk velges. Finnes ikke filen, eller er den tom, skal funksjonen returnere <code>None</code>.</p>
      <p>Oppgaven bruker filer, unntak, ordbøker, lister, sortering med <code>key</code> og en sjekk på <code>None</code>. Del den opp før du skriver noe.</p>
      <ProvSelv svar={<>
        <Kode kode={PROGRAM.besteElev} />
        <p>Filen leses linje for linje, og hver elev får en sum i ordboken. Sorteringen bruker en tuppel-nøkkel: høyest sum først (<code>-</code>), og så navnet. Den første i den sorterte listen er vinneren. Tomt svar er <code>None</code>, og det sjekkes før sorteringen.</p>
      </>}>
        <p>Hvilke del-oppgaver ville du skrevet som egne funksjoner, og hvilke ville du holdt i én funksjon? Skriv gjerne først ned delene.</p>
      </ProvSelv>
      <p className="itgk-merk">Laget av Teorem.</p>
    </div>
  );
}
