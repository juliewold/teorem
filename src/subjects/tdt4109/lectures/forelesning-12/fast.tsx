import { Husk, ProvSelv, Tabell, VanligFeil } from "../shared/innhold";
import { Kode, KodeMedUtskrift } from "../shared/kode";
import { PROGRAM } from "./eksempler";

// Tema 12.13: når du står fast, og hvordan tiden på eksamen brukes.
export function TemaFast() {
  return (
    <div className="itgk-tema">
      <p>Alle står fast på en eller annen oppgave. Det som skiller, er hva du gjør da.</p>

      <h3>Bruk en funksjon du ikke har klart</h3>
      <p>Tenk deg at du ikke fikk til <code>sum_per_person</code>. Du kan likevel få full uttelling på neste oppgave. Oppgaveteksten sier hva funksjonen <i>skal</i> gi, og det er alt du trenger for å kalle den:</p>
      <Kode kode={PROGRAM.antaAtVirker} />
      <p>Du trenger ikke forklare hvorfor. Kall funksjonen med riktig navn og riktige argumenter, og gå videre.</p>

      <h3>Når du ikke kommer i gang</h3>
      <ol>
        <li>Skriv <code>def</code>-linjen, startverdien og <code>return</code>. Det klarer du alltid.</li>
        <li>Løs eksemplet i oppgaven for hånd. Skriv ned hva du så på, og hva du måtte huske.</li>
        <li>Finn mønsteret i tema 12.4 som ligner mest.</li>
        <li>Løs en enklere utgave. Dropp ett krav, og legg det til etterpå.</li>
      </ol>
      <p>Løser du bare en del av oppgaven, kan den likevel gi poeng. Rekker du ikke mer, så skriv resten som kommentarer. Det viser at du har forstått hva som gjenstår:</p>
      <Kode kode={PROGRAM.halvveis} />

      <h3>Fordel tiden</h3>
      <p>Eksamen varer i fire timer, altså 240 minutter. Én prosent av oppgavene tilsvarer da omtrent to og et halvt minutt:</p>
      <Tabell
        kolonner={["Oppgaven teller", "Bruk omtrent"]}
        rader={[["2 %", "5 minutter"], ["4 %", "10 minutter"], ["7 %", "17 minutter"], ["hele programmeringsdelen, 30–35 %", "75–85 minutter"]]}
      />
      <p>Er tiden brukt opp uten at du er i mål, så marker oppgaven og gå videre. En ny oppgave gir nesten alltid flere poeng enn de siste minuttene på en du står fast i.</p>
      <ul>
        <li>Les hele oppgavesettet om de felles dataene før du skriver noe. Da ser du hvilke funksjoner som henger sammen.</li>
        <li>Korte kommentarer er bra når de hjelper den som retter. Lange forklaringer koster tid og gir lite.</li>
        <li>Lever bare én løsning på hver oppgave. Faglærer har skrevet at flere løsninger på samme oppgave gir gjennomsnittet av poengene.</li>
        <li>Svar på alt i de automatisk rettede oppgavene. Feil svar gir ikke minuspoeng.</li>
        <li>Les om du skal finne det som er riktig, eller det som er <i>galt</i>. Begge deler forekommer.</li>
        <li>Lim gjerne inn oppgaveteksten på kladdearket, så du ser den mens du skriver.</li>
        <li>Du har dokumentasjonen til Python og et ark med funksjoner. Slå opp navn du er usikker på.</li>
        <li>Spar minst et kvarter til slutt. Bruk det på de tre lesingene fra tema 12.7.</li>
      </ul>
      <VanligFeil>Å slette halvferdig kode når tiden nesten er ute. Noen riktige linjer kan gi poeng. Et tomt felt gir ingen.</VanligFeil>
      <Husk>Et skjelett er bedre enn ingenting. Neste oppgave er bedre enn fem minutter til.</Husk>

      <ProvSelv svar={<>
        <KodeMedUtskrift kode={PROGRAM.prov14} />
        <p><code>frie_dager</code> er plukk ut, og bruker <code>er_ute</code> som om den fantes. <code>er_ute</code> er finn første. Kajakken er ute på dag 2 og 3, og fra dag 6 så lenge den ikke er levert.</p>
      </>}>
        <p>Skriv <code>frie_dager(utlaan, ting, siste_dag)</code>, som returnerer dagene fra 1 til og med <code>siste_dag</code> der ingen har lånt tingen. Foreningen eier bare én av den. Begynn med å late som om <code>er_ute(utlaan, ting, dag)</code> finnes, og skriv den etterpå.</p>
      </ProvSelv>
    </div>
  );
}
