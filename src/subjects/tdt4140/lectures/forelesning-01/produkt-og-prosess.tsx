import { Box, Svg } from "../../../../components/lesson/figureKit";
import { CommonMistake, Reminder } from "../../../../components/lesson/LessonNote/LessonNote";
import { LessonTable } from "../../../../components/lesson/LessonTable/LessonTable";

// Tema 1.1: produktet er det brukeren får, og prosessen er måten teamet lager det på. Eksemplet er et fiktivt produkt,
// en app der studenter bytter brukte lærebøker. Det er ikke hentet fra fagets materiale.
export function TemaProduktOgProsess() {
  return (
    <>
      <p>Tenk deg en gruppe som skal lage en app der studenter bytter brukte lærebøker. Når dere snakker om arbeidet, må dere skille mellom to ting.</p>

      <div className="tdt4140-figur">
        <Svg label="Produktet er appen brukeren ser. Prosessen er arbeidet teamet gjør for å lage appen." width={400} height={150}>
          <Box x={20} y={30} w={160} h={80} title="Produkt" sub="Det brukeren bruker" accent />
          <line x1={185} y1={70} x2={215} y2={70} className="lf-line" markerEnd="url(#lf-arrow)" />
          <Box x={220} y={30} w={160} h={80} title="Prosess" sub="Hvordan teamet arbeider" />
        </Svg>
      </div>

      <p>Produktet er skjermene, knappene og funksjonene. Prosessen er hvem som gjør hva, i hvilken rekkefølge, og hvordan dere finner ut at det virker.</p>

      <LessonTable
        label="Produkt og prosess for bytteappen"
        rowNames
        columns={["", "Produkt", "Prosess"]}
        rows={[
          ["Spørsmål", "Kan en student legge ut en bok og få kontakt med en kjøper?", "Hvem lager søkefunksjonen, og når er den klar til testing?"],
          ["Hvordan dere sjekker", "En student prøver å gjøre det uten hjelp", "Veileder har fått en gjennomgang og gitt tilbakemelding"],
          ["Når det endrer seg", "Når brukerne tester og finner noe de trenger", "Når teamet lærer noe nytt om arbeidsmåten"],
        ]}
      />

      <Reminder>Prosessen er ikke et mål i seg selv. Den finnes for å gi et bedre produkt, og den skal kunne endres når den ikke fungerer.</Reminder>

      <CommonMistake several>
        <p>At produktet er ferdig når koden kjører. Riktig: produktet er ferdig når en bruker kan gjøre det hen trenger, med tydelige feilmeldinger.</p>
        <p>At prosessen bare er et krav fra faget. Riktig: prosessen er verktøyet teamet bruker for å komme i mål, og den må passe til dem.</p>
      </CommonMistake>

      <p className="tdt4140-pensum">Pensum i dette temaet: Sommerville, <i>Software Engineering</i>, kap. 1 og 2 (forarbeid til torsdag 14. januar). Artikkel fra Dag og Tid (forarbeid til mandag 11. januar, lenket på Canvas).</p>
    </>
  );
}
