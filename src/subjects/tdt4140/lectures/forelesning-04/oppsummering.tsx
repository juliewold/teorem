import { LectureFold } from "../../../../components/lecture/LectureContent/LectureContent";

// Tema 4.3: oppsummering og prøv selv. Svarene er lukket fra start.
export function OppsummeringF4() {
  return (
    <>
      <h3>Det du skal kunne</h3>
      <ul>
        <li>Testing viser at feil finnes, ikke at de ikke finnes. Feil som finnes tidlig, er ofte billigere å rette.</li>
        <li>Kodegjennomgang, enhetstest og brukertest finner ulike typer feil på ulike tidspunkter.</li>
        <li>Testdrevet utvikling skriver testen først, og gjør kravet konkret før koden finnes.</li>
      </ul>

      <h3>Prøv selv</h3>
      <p><b>1.</b> Hvilken metode finner en feil i en sortering før koden kjøres?</p>
      <LectureFold title="Løsning" reveal={{ vis: "Vis svar", skjul: "Skjul svar" }}>
        <p>Kodegjennomgang. Feilen kan finnes ved å lese koden, uten å kjøre den.</p>
      </LectureFold>

      <p><b>2.</b> Hva er forskjellen på en defekt som finnes av en enhetstest, og en defekt som finnes av en brukertest?</p>
      <LectureFold title="Løsning" reveal={{ vis: "Vis svar", skjul: "Skjul svar" }}>
        <p>Enhetstesten finner en feil i en kjent situasjon som kan gjentas. Brukertesten finner det som oppstår når en bruker faktisk gjør noe, og ofte er det noe teamet ikke tenkte på.</p>
      </LectureFold>
    </>
  );
}
