import { LectureFold } from "../../../../components/lecture/LectureContent/LectureContent";

// Tema 3.4: oppsummering og prøv selv. Svarene er lukket fra start.
export function OppsummeringF3() {
  return (
    <>
      <h3>Det du skal kunne</h3>
      <ul>
        <li>Produkteieren prioriterer produktkøen. Teamet bestemmer hvordan det øverste elementet bygges.</li>
        <li>En sprint har planlegging, daglige møter, demo og retrospektiv. Retrospektivet endrer arbeidsmåten neste gang.</li>
        <li>Kanban begrenser arbeid i gang per kolonne. Scrum begrenser arbeid per sprint.</li>
      </ul>

      <h3>Prøv selv</h3>
      <p><b>1.</b> Hvorfor er det produkteieren, og ikke teamet, som prioriterer produktkøen?</p>
      <LectureFold title="Løsning" reveal={{ vis: "Vis svar", skjul: "Skjul svar" }}>
        <p>Produkteieren kjenner verdien for brukeren. Teamet kjenner kostnaden. Rekkefølgen krever begge, men det er produkteieren som avgjør verdien.</p>
      </LectureFold>

      <p><b>2.</b> Hvorfor kan Kanban passe bedre når arbeid kommer uforutsett?</p>
      <LectureFold title="Løsning" reveal={{ vis: "Vis svar", skjul: "Skjul svar" }}>
        <p>Planleggingen skjer kontinuerlig, og grensen for arbeid i gang gjør at nytt arbeid kan tas inn uten å hope seg opp.</p>
      </LectureFold>
    </>
  );
}
