import { Husk, ProvSelv, Tabell, VanligFeil } from "../shared/innhold";
import { KodeMedUtskrift } from "../shared/kode";
import { Ordbokfigur } from "../shared/ordboker";
import { PROGRAM } from "./eksempler";

// Tema 12.6: velg datastruktur ut fra spørsmålene du skal svare på.
export function TemaStruktur() {
  return (
    <div className="itgk-tema">
      <p>De samme opplysningene kan lagres på flere måter. Valget avgjør hvor mye kode du må skrive etterpå. Her ligger medlemmene i en liste:</p>
      <KodeMedUtskrift kode={PROGRAM.somListe} />
      <p>Og her i en ordbok:</p>
      <KodeMedUtskrift kode={PROGRAM.somOrdbok} />
      <p>Spørsmålet var «når ble Liv medlem?». Det går fra navn til år, og da passer en ordbok med navn som nøkkel. Løkken forsvinner. Tenk derfor på <b>spørsmålene</b> før du velger.</p>
      <Tabell
        kolonner={["Dataene skal brukes til", "Velg", "Eksempel"]}
        rader={[
          ["å slå opp på navn eller kode", "ordbok", <code>{'{"Ida": 2019}'}</code>],
          ["å beholde rekkefølgen, eller ha like verdier", "liste", <code>[12, 7, 12]</code>],
          ["å finne ulike, felles eller manglende", "mengde", <code>{'{"Ida", "Omar"}'}</code>],
          ["å gi to eller tre svar fra en funksjon", "tuppel", <code>(2, 5)</code>],
          ["å regne på mange tall samtidig", "array", <code>np.array([12, 7])</code>],
          ["å holde på rader og kolonner", "liste med lister, eller 2D-array", <code>[[1, 2], [3, 4]]</code>],
        ]}
      />

      <h3>Flere opplysninger om hver ting</h3>
      <p>Da blir verdien i ordboken en ny ordbok:</p>
      <Ordbokfigur uttrykk="{'Ida': {'aar': 2019, 'turer': [12, 5]}, 'Omar': {'aar': 2022, 'turer': [7]}}" sti={["'Ida'", "'turer'"]} nokler="Navn" verdier="Opplysninger" />
      <KodeMedUtskrift kode={PROGRAM.mangeFelt} />
      <p>En <i>liste</i> med ordbøker passer bedre når det ikke finnes en naturlig nøkkel. Ett utlån er et godt eksempel: Samme person kan låne samme ting flere ganger.</p>

      <h3>Gjør om til noe som passer</h3>
      <p>Dataene kommer ikke alltid slik du ønsker. Da lønner det seg å bygge om først, og svare etterpå:</p>
      <KodeMedUtskrift kode={PROGRAM.gjorOm} />
      <p>Trenger du bare de ulike navnene, holder en mengde:</p>
      <KodeMedUtskrift kode={PROGRAM.ulike} />
      <p>Skal du regne på alle tallene, slipper du løkken med en array:</p>
      <KodeMedUtskrift kode={PROGRAM.array} />
      <VanligFeil>Å bruke en opplysning som ikke er unik, som nøkkel. Heter to medlemmer Ida, overskriver den andre den første uten feilmelding.</VanligFeil>
      <Husk>Hva har jeg, og hva skal jeg finne? Det du <i>har</i>, bør være nøkkelen.</Husk>

      <ProvSelv svar={<>
        <KodeMedUtskrift kode={PROGRAM.prov6} />
        <p>Navnet er nøkkelen, for det er det du slår opp på. Allergiene er en liste, for noen har ingen og noen har flere. Antallet per rett er «grupper», og allergiene samles i en mengde fordi hver skal nevnes én gang.</p>
      </>}>
        <p>Gjester svarer på hvilken mat de vil ha, og hvilke allergier de har. Du skal kunne slå opp en gjest, telle hvor mange som vil ha hver rett, og lage en liste over alle allergiene uten gjentakelser. Hvordan lagrer du svarene?</p>
      </ProvSelv>
    </div>
  );
}
