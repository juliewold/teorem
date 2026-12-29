import { Husk, KunnskapsTag, ProvSelv, Tabell, VanligFeil } from "../shared/innhold";
import { Kode } from "../shared/kode";
import { Testtabell } from "../shared/valg";
import { PROGRAM, TESTER_GRENSER } from "./eksempler";

// Tema 14.6: fornuftig bruk av KI når du lærer og programmerer.
export function TemaKi() {
  return (
    <div className="itgk-tema">
      <p>Verktøy som ChatGPT, Claude og Copilot kan skrive kode på få sekunder. De er bygget på språkmodeller, som har lært mønstre fra store mengder tekst og lager et svar som ligner på det som pleier å passe. Svaret er ofte riktig. Men vanligvis er koden ikke kjørt, og et galt svar høres like sikkert ut som et riktig. <KunnskapsTag type="grunn" /></p>

      <h3>Et svar som ser bra ut</h3>
      <p>Tenk deg at du ber om «en funksjon som gir det nest største tallet i en liste», og får dette:</p>
      <Kode kode={PROGRAM.kiForslag} />
      <p>Den er kort og virker på det første eksemplet. Prøv den med tilfellene du lærte å lete etter i tema 14.2:</p>
      <Testtabell kode={PROGRAM.kiForslag} tester={TESTER_GRENSER.nest} />
      <p>Når 9 finnes to ganger, blir den nest største også 9. Med ett tall stopper programmet. Noe av skylden ligger i spørsmålet, for det sa ikke hva som skal skje da. Det er de fire spørsmålene fra tema 12.1 igjen: inn, ut, regel, spesielt. Når du vet svarene, kan du rette koden selv:</p>
      <Kode kode={PROGRAM.kiEgen} />
      <Testtabell kode={PROGRAM.kiEgen} tester={TESTER_GRENSER.nest} />

      <h3>Før du bruker koden</h3>
      <ol>
        <li><b>Forklar hver linje.</b> Er det noe du ikke forstår, så slå det opp eller be om en enklere utgave.</li>
        <li><b>Test grensene.</b> Tom liste, ett element, like verdier og den største og minste verdien.</li>
        <li><b>Sammenlign med oppgaven.</b> Skal funksjonen returnere eller skrive ut? Skal listen endres?</li>
        <li><b>Følg reglene.</b> Sjekk hva emnet tillater, og si fra om hva du har brukt når det kreves.</li>
      </ol>
      <p>Ikke lim inn passord, nøkler eller opplysninger om andre personer. Du vet ikke alltid hvor teksten blir lagret.</p>

      <h3>Slik lærer du av det</h3>
      <p>Får du hele løsningen, har du øvd på å lese, men ikke på å skrive. Du må kunne skrive selv. Be derfor om hjelp til neste steg:</p>
      <Tabell
        kolonner={["I stedet for", "Spør heller"]}
        rader={[
          ["Løs denne oppgaven", "Gi meg et hint om første steg, uten kode"],
          ["Rett koden min", "Hvilken linje bør jeg se på, og hvorfor?"],
          ["Hva er svaret?", "Lag en lignende oppgave, og vent på svaret mitt"],
          ["Er dette riktig?", "Hvilke testtilfeller mangler jeg?"],
        ]}
      />
      <VanligFeil>Å lese en ferdig løsning, synes den er grei, og tro at du kan skrive den. Lukk svaret og skriv funksjonen på nytt. Da ser du hva du faktisk kan.</VanligFeil>
      <Husk>Kode du ikke kan forklare, er ikke ferdig.</Husk>

      <ProvSelv svar={<>
        <Testtabell kode={PROGRAM.kiOppgave} tester={TESTER_GRENSER.tomme} />
        <p>Løkken fjerner fra listen den går gjennom, så neste element hoppes over. Det skjedde også i forelesning 8. Med bare én tom linje ser koden riktig ut. I tillegg endrer den listen til den som kaller. En ny liste løser begge deler:</p>
        <Kode kode={PROGRAM.kiRettet} />
        <Testtabell kode={PROGRAM.kiRettet} tester={TESTER_GRENSER.tomme} />
      </>}>
        <p>Du har bedt om en funksjon som gir en liste uten de tomme linjene. Forslaget virker på <code>["a", "", "b"]</code>. Finn en liste der det ikke virker, og rett koden.</p>
        <Kode kode={PROGRAM.kiOppgave} />
      </ProvSelv>
    </div>
  );
}
