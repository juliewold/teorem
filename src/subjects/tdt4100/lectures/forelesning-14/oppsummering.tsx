import { LectureFold } from "../../../../components/lecture/LectureContent/LectureContent";

// Oppsummering av forelesning 14. Svarene er lukket fra start.
export function OppsummeringF14() {
  return (
    <>
      <h3>Det du skal kunne</h3>
      <ul>
        <li>Et JavaFX-program utvider Application. Start-metoden får Stage, og launch starter programmet.</li>
        <li>En Scene har én rot. Layouter som VBox og HBox ordner komponentene, og Label og Button er vanlige komponenter.</li>
        <li>Hendelser registreres med <code>setOnAction</code>, og tar en lambda som kalles når komponenten brukes.</li>
        <li>Modellen endres uavhengig av visningen. Visningen er en lytter til modellen, og oppdaterer seg når modellen varsler.</li>
      </ul>

      <h3>Prøv selv</h3>
      <p><b>1.</b> Hvilken klasse bør være lytteren i et vindu som viser prisen på en aksje, og hvilken klasse bør være modellen?</p>
      <LectureFold title="Løsning" reveal={{ vis: "Vis svar", skjul: "Skjul svar" }}>
        <p>Modellen er <code>Aksje</code>, som holder prisen. Lytteren er den delen av vinduet som viser prisen, for eksempel en Label som implementerer <code>Lytter</code>. Aksje vet ikke om Label.</p>
      </LectureFold>
    </>
  );
}
