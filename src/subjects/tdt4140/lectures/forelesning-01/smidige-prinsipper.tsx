import { Box, Svg } from "../../../../components/lesson/figureKit";
import { CommonMistake } from "../../../../components/lesson/LessonNote/LessonNote";
import { LessonTable } from "../../../../components/lesson/LessonTable/LessonTable";
import { LectureFold } from "../../../../components/lecture/LectureContent/LectureContent";

// Tema 1.2: samme produkt, to prosesser. Den ene planlegger alt først. Den andre leverer små deler og lærer underveis.
// Tidslinjene i figuren er illustrasjoner, ikke målinger fra et bestemt prosjekt.
export function TemaSmidigePrinsipper() {
  return (
    <>
      <p>Anta at bytteappen har fem uker til levering. Teamet kan jobbe på to måter, og forskjellen er når noen ser appen.</p>

      <div className="tdt4140-figur">
        <Svg label="Plan først: krav, bygging og test kommer etter hverandre, og brukeren ser appen sent. Iterativ: små deler leveres og vises tidlig." width={400} height={210}>
          <text x={10} y={22} className="lf-text lf-small lf-muted">Plan først</text>
          <Box x={10} y={30} w={120} h={40} title="Krav" />
          <Box x={140} y={30} w={130} h={40} title="Bygg alt" />
          <Box x={280} y={30} w={110} h={40} title="Test" />
          <text x={10} y={100} className="lf-text lf-small lf-muted">Iterativ</text>
          <Box x={10} y={108} w={80} h={40} title="Del 1" accent />
          <Box x={100} y={108} w={80} h={40} title="Del 2" accent />
          <Box x={190} y={108} w={80} h={40} title="Del 3" accent />
          <Box x={280} y={108} w={110} h={40} title="Del 4" accent />
          <text x={10} y={176} className="lf-text lf-small">Hver del vises til brukeren før neste starter.</text>
        </Svg>
      </div>

      <LessonTable
        label="Plan først og iterativ prosess"
        rowNames
        columns={["", "Plan først", "Iterativ"]}
        rows={[
          ["Når oppdager dere et feil krav?", "Når alt er bygget, ofte i uke 4", "Etter første del, ofte i uke 1 eller 2"],
          ["Når ser brukeren appen?", "Mot slutten av perioden", "Hele tiden, i små deler"],
          ["Hva koster en endring?", "Mye, fordi flere deler må endres", "Lite, fordi delen er liten"],
        ]}
      />

      <p>Smidige prinsipper handler om tre ting: små deler, tilbakemelding fra brukeren og et team som kan ta beslutninger selv. Planen finnes fortsatt, men den er kort og endrer seg.</p>

      <CommonMistake>
        <p>At smidig betyr at man ikke planlegger. Riktig: man planlegger kort og oftere, og endrer planen når tilbakemeldingen tilsier det.</p>
      </CommonMistake>

      <h3>Prøv selv</h3>
      <p>Teamet leverer del 2 etter to uker. Produkteieren sier at søkefunksjonen er for treg. Hva gjør en iterativ prosess med det?</p>
      <LectureFold title="Løsning" reveal={{ vis: "Vis svar", skjul: "Skjul svar" }}>
        <p>Det legges i produktkøen. Det blir prioritert i neste del, sammen med det andre produkteieren ønsker. Det trenger ikke å bli gjort med en gang, men det er synlig og planlagt.</p>
      </LectureFold>

      <p className="tdt4140-pensum">Pensum i dette temaet: Sommerville, <i>Software Engineering</i>, kap. 1 og 2 (forarbeid til torsdag 14. januar), og kap. 3 (unntatt 3.4). Artikkel 1, <i>Embracing Agile</i>, og artikkel 2, <i>Making Sense of Agile Methods</i>.</p>
    </>
  );
}
