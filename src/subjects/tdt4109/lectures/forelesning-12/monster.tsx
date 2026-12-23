import { Husk, ProvSelv, Tabell, VanligFeil } from "../shared/innhold";
import { KodeMedUtskrift } from "../shared/kode";
import { PROGRAM } from "./eksempler";

// Tema 12.4: de seks mønstrene de fleste oppgavene er laget av.
export function TemaMonster() {
  return (
    <div className="itgk-tema">
      <p>Du har løst mange oppgaver i dette kurset, men få av dem trengte en helt ny idé. Nesten alle løkker på eksamen er en av disse seks. Kjenner du igjen mønsteret, vet du hva som skal stå før, i og etter løkken.</p>
      <Tabell
        kolonner={["Teksten spør", "Mønster", "Før løkken", "Etter løkken"]}
        rader={[
          ["hvor mange, hvor mye", "tell eller summer", <code>antall = 0</code>, <code>return antall</code>],
          ["finn en som …", "finn første", "–", <code>return None</code>],
          ["er alle, stemmer det at", "let etter brudd", "–", <code>return True</code>],
          ["hvilke, alle som …", "plukk ut", <code>svar = []</code>, <code>return svar</code>],
          ["størst, lengst, billigst", "best til nå", <code>best = None</code>, <code>return best</code>],
          ["for hver, per person", "grupper", <code>svar = {"{}"}</code>, <code>return svar</code>],
        ]}
      />
      <p>Her er alle seks på de samme dataene: turer med navn og antall kilometer.</p>

      <h3>Tell</h3>
      <KodeMedUtskrift kode={PROGRAM.tell} />
      <h3>Finn første</h3>
      <p><code>return</code> i løkken stopper letingen. Kommer du forbi løkken, fantes det ingen:</p>
      <KodeMedUtskrift kode={PROGRAM.forste} />
      <h3>Let etter brudd</h3>
      <p>Ett brudd er nok til å svare nei. For å svare ja må du ha sett på alle:</p>
      <KodeMedUtskrift kode={PROGRAM.alle} />
      <h3>Plukk ut</h3>
      <KodeMedUtskrift kode={PROGRAM.plukk} />
      <h3>Best til nå</h3>
      <p>Husk både hvem som er best, og hvor god den er:</p>
      <KodeMedUtskrift kode={PROGRAM.best} />
      <h3>Grupper</h3>
      <p>Ida har to turer, og de samles under ett navn:</p>
      <KodeMedUtskrift kode={PROGRAM.grupper} />

      <h3>Sett mønstre etter hverandre</h3>
      <p>Hvor mange <i>personer</i> har gått mer enn 8 km til sammen? Teksten inneholder både «hvor mange» og «til sammen per person». Du kan ikke telle før du har summene, så det blir to løkker etter hverandre:</p>
      <KodeMedUtskrift kode={PROGRAM.kombiner} />
      <p>Skriv dem hver for seg. I én felles løkke ville Ida blitt telt to ganger, for summen hennes er over 8 etter begge turene.</p>
      <VanligFeil>«Finn første» med <code>else: return None</code> inne i løkken. Da gir funksjonen opp etter å ha sett på ett element.</VanligFeil>
      <Husk>Hva skal ut? Det bestemmer mønsteret.</Husk>

      <ProvSelv svar={<>
        <p>1: finn første. 2: grupper. 3: let etter brudd. 4: grupper og så best til nå. 5: plukk ut og så summer, eller summer med en betingelse.</p>
      </>}>
        <p>Hvilket mønster, eller hvilke to, trenger du?</p>
        <ol>
          <li>Returner den første ledige parkeringsplassen.</li>
          <li>Returner hvor mange bøker hver forfatter har skrevet.</li>
          <li>Returner True hvis listen er sortert.</li>
          <li>Returner forfatteren som har skrevet flest bøker.</li>
          <li>Returner den samlede prisen på varene som er på tilbud.</li>
        </ol>
      </ProvSelv>
    </div>
  );
}
