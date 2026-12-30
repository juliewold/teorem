import { LectureFold } from "../../../../components/lecture/LectureContent/LectureContent";

// Tema 1.4: oppsummering og prøv selv. Svarene er lukket fra start.
export function OppsummeringF1() {
  return (
    <>
      <h3>Det du skal kunne</h3>
      <ul>
        <li>Produktet er det brukeren får. Prosessen er måten teamet lager det på.</li>
        <li>I en prosess der alt planlegges først, ser brukeren produktet sent. I en iterativ prosess ser brukeren det hele tiden, i små deler.</li>
        <li>En smidig prosess planlegger kort og ofte, og endrer planen når tilbakemeldingen tilsier det.</li>
        <li>Veiledningen må komme før teamet låser planen for neste uke, ellers kan den ikke påvirke arbeidet.</li>
      </ul>

      <h3>Prøv selv</h3>
      <p><b>1.</b> Forklar forskjellen mellom produkt og prosess med eksempelet bytteappen.</p>
      <LectureFold title="Løsning" reveal={{ vis: "Vis svar", skjul: "Skjul svar" }}>
        <p>Produktet er appen med søk, kontakt og bytteforslag, som brukeren ser. Prosessen er hvordan teamet fordeler arbeidet, planlegger, tester og tar beslutninger for å få appen ferdig.</p>
      </LectureFold>

      <p><b>2.</b> Hvorfor gir korte deler tidligere tilbakemelding?</p>
      <LectureFold title="Løsning" reveal={{ vis: "Vis svar", skjul: "Skjul svar" }}>
        <p>Hver del vises til brukeren før den neste starter. Feil i kravene oppdages etter én del, i stedet for etter at alt er bygget.</p>
      </LectureFold>
    </>
  );
}
