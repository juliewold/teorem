import type { ReactNode } from "react";
import { LectureFold } from "../../../../components/lecture/LectureContent/LectureContent";

// Oppgavekort for eksamensoppgaver og illustrasjoner i TDT4160. Samme prinsipp som i Algdat (`Eks` i `felles-losning.tsx`):
// hele oppgaven er sammenleggbar, og den er lukket som standard. Studenten åpner den ved å trykke på overskriften.
// Det finnes ingen egen knapp for å skjule løsningen, og ingen fast firedelt struktur. Oppgaveteksten og løsningen
// ligger i samme åpne kort, med figurer, formler og mellomregninger der løsningen trenger dem.
// Det endelige svaret merkes tydelig nederst.

export function Oppgavekort({ kilde, tittel, type = "eksamen", merke, oppgave, kunne = [], losning, svar }: {
  kilde: string;
  // Kort overskrift som sier hva oppgaven handler om, for eksempel «Adresser i 32 bit».
  tittel: string;
  type?: "eksamen" | "illustrasjon";
  merke?: string;
  oppgave: ReactNode;
  // Det studenten må kunne uten hjelpemidler.
  kunne?: string[];
  losning: ReactNode;
  svar: ReactNode;
}) {
  const illustrasjon = type === "illustrasjon";
  return (
    <LectureFold className="t4160-oppgave" tag={kilde} ownTag={illustrasjon} title={<>
      <span className="t4160-oppgave-tittel">{tittel}</span>{" "}
      <span className="t4160-oppgave-merke">{merke ?? (illustrasjon ? "Illustrasjon, ikke eksamensoppgave" : "Parafrasert eksamensoppgave")}</span>
    </>}>
      <div className="t4160-oppgave-kropp">
        <div className="t4160-oppgave-tekst">{oppgave}</div>
        {kunne.length > 0 && (
          <p className="t4160-oppgave-kunne"><span>Må kunne selv:</span> {kunne.join(" · ")}</p>
        )}
        <div className="t4160-oppgave-losning">{losning}</div>
        <div className="t4160-oppgave-svar">
          <span className="t4160-oppgave-svar-tittel">Dette kan du skrive på eksamen</span>
          <div>{svar}</div>
        </div>
      </div>
    </LectureFold>
  );
}
