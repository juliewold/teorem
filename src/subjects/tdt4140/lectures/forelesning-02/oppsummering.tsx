import { LectureFold } from "../../../../components/lecture/LectureContent/LectureContent";

// Tema 2.3: oppsummering og prøv selv. Svarene er lukket fra start.
export function OppsummeringF2() {
  return (
    <>
      <h3>Det du skal kunne</h3>
      <ul>
        <li>Et behov er det brukeren vil oppnå. Et krav sier hva som må være sant, og et krav skal kunne kontrolleres.</li>
        <li>En brukerhistorie har rolle, mål og nytte. Akseptkriteriene sier når den er ferdig.</li>
        <li>Brukerhistorien er en påminnelse om en samtale, ikke en fullstendig spesifikasjon.</li>
      </ul>

      <h3>Prøv selv</h3>
      <p><b>1.</b> Gjør kravet «Appen skal være rask» kontrollerbart.</p>
      <LectureFold title="Løsning" reveal={{ vis: "Vis svar", skjul: "Skjul svar" }}>
        <p>For eksempel: «Søkeresultatene vises innen to sekunder for en søkbar mengde på 1000 annonser.» Da kan dere måle det.</p>
      </LectureFold>

      <p><b>2.</b> Hvorfor er brukerhistorien ikke en fullstendig spesifikasjon?</p>
      <LectureFold title="Løsning" reveal={{ vis: "Vis svar", skjul: "Skjul svar" }}>
        <p>Historien er en påminnelse om en samtale. Detaljene avklares mellom teamet og produkteieren, og akseptkriteriene sier når arbeidet er ferdig.</p>
      </LectureFold>
    </>
  );
}
