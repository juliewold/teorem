import { LectureFold } from "../../../../components/lecture/LectureContent/LectureContent";

// Tema 5.3: oppsummering og prøv selv. Svarene er lukket fra start.
export function OppsummeringF5() {
  return (
    <>
      <h3>Det du skal kunne</h3>
      <ul>
        <li>Arkitektur er hvordan systemet er delt opp. En god arkitektur gjør at endringer blir lokale.</li>
        <li>Hvert valg i teknologistakken påvirker hva produktet kan gjøre, for eksempel søk og samtidige brukere.</li>
        <li>Teknologivalg skal gjøres ut fra produktegenskapene, ikke ut fra hva som er kjent.</li>
      </ul>

      <h3>Prøv selv</h3>
      <p><b>1.</b> Hvorfor bør sorteringen på pris ligge i logikk-laget og ikke i brukergrensesnittet?</p>
      <LectureFold title="Løsning" reveal={{ vis: "Vis svar", skjul: "Skjul svar" }}>
        <p>Da kan den endres uten å endre utseendet, og den kan testes uten at en side må være tegnet.</p>
      </LectureFold>

      <p><b>2.</b> Hvilke spørsmål bør teamet stille før de velger database?</p>
      <LectureFold title="Løsning" reveal={{ vis: "Vis svar", skjul: "Skjul svar" }}>
        <p>Hvilke data appen trenger, hvor ofte de endres, hvor mange som bruker appen samtidig, og om flere ting må oppdateres samlet.</p>
      </LectureFold>
    </>
  );
}
