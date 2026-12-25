import { lazy, type ComponentType, type LazyExoticComponent } from "react";

// Interactive components that notes can embed. A note stores only the id, so course
// content can be edited in the note editor without changing this file. Add a component
// here when a new simulation is built, and then choose it from the slash menu.
// Values a note can set for a simulation. Simulations that take no input ignore them.
export type SimulationProps = { values?: string; target?: string; [prop: string]: unknown };

export type NoteSimulation = {
  id: string;
  // Faget simuleringen hører til. Bare simuleringer for faget i notatet vises i slash-menyen.
  subjectId: string;
  label: string;
  description: string;
  // True when the editor shows input fields for this simulation (list and search value).
  editableInput?: boolean;
  Component: LazyExoticComponent<ComponentType<SimulationProps>>;
};

export const NOTE_SIMULATIONS: NoteSimulation[] = [
  {
    id: "tdt4120-binary-search",
    subjectId: "tdt4120",
    label: "Binærsøk: simulering",
    description: "Steg for steg-simulering av Bisect med tallboksene og pseudokoden",
    editableInput: true,
    Component: lazy(() => import("../../subjects/tdt4120/bibliotek/algoritmer/binary-search/Simulering").then(module => ({
      default: function BinarySearch() {
        return <module.BinarySearchSimulation />;
      },
    }))),
  },
  {
    id: "tdt4120-rekursjon-og-iterasjon",
    subjectId: "tdt4120",
    label: "Kallstakk: simulering",
    description: "Steg for steg-simulering av kallstakken for F(3) med handlinger, stakk og resultat",
    Component: lazy(() => import("../../subjects/tdt4120/lectures/forelesning-03/lec3-rekursjon-og-iterasjon").then(module => ({ default: module.StakkSimulering }))),
  },
  {
    id: "tdt4120-merge-sort",
    subjectId: "tdt4120",
    label: "Merge sort: simulering",
    description: "Steg for steg-simulering av Merge-Sort med tallene og pseudokoden",
    Component: lazy(() => import("../../subjects/tdt4120/bibliotek/algoritmer/merge-sort/Simulering").then(module => ({ default: module.MergeSortSimulation }))),
  },
  {
    id: "tdt4120-partition",
    subjectId: "tdt4120",
    label: "Partition: simulering",
    description: "Steg for steg-simulering av PARTITION med tallene og pseudokoden",
    Component: lazy(() => import("../../subjects/tdt4120/bibliotek/algoritmer/quicksort/Simulering").then(module => ({ default: module.PartitionSimulation }))),
  },
  {
    id: "tdt4120-quicksort-tre",
    subjectId: "tdt4120",
    label: "Quicksort: simulering",
    description: "Steg for steg-simulering av Quicksort med trestrukturen",
    Component: lazy(() => import("../../subjects/tdt4120/bibliotek/algoritmer/quicksort/Simulering").then(module => ({
      default: function Quicksort() {
        return <module.QuicksortSimulation />;
      },
    }))),
  },
  {
    id: "tdt4120-randomized-quicksort",
    subjectId: "tdt4120",
    label: "Randomized-Quicksort: simulering",
    description: "Steg for steg-simulering av Randomized-Quicksort",
    Component: lazy(() => import("../../subjects/tdt4120/bibliotek/algoritmer/randomized-quicksort/Simulering").then(module => ({
      default: function RandomizedQuicksort() {
        return <module.RandomizedQuicksortSimulation />;
      },
    }))),
  },
  {
    id: "tdt4120-eksamensoppgaver",
    subjectId: "tdt4120",
    label: "Eksamensoppgaver for temaet",
    description: "Eksamensoppgaver som vises med svar og løsningsforslag. Oppgavene velges med id i notatet.",
    Component: lazy(() => Promise.all([
      import("../../subjects/tdt4120/lectures/registry"),
      import("../../subjects/tdt4120/exams/felles-eksamen"),
    ]).then(([, module]) => ({
      default: function ExamSectionFromNote(props: SimulationProps) {
        return <module.ExamSection ids={(props.ids as string[]) ?? []} title={props.title as string | undefined} lecture={undefined} />;
      },
    }))),
  },
  {
    id: "tdt4120-rekurrens-tre-minus-en",
    subjectId: "tdt4120",
    label: "Rekurrenstre: én delinstans mindre",
    description: "Rekursjonstre for T(n) = T(n-1) + 1 med n = 5",
    Component: lazy(() => import("../../subjects/tdt4120/lectures/forelesning-03/lec3-rectree").then(module => ({ default: module.RekurrensTreMinusEn }))),
  },
  {
    id: "tdt4120-rekurrens-tre-to-deler",
    subjectId: "tdt4120",
    label: "Rekurrenstre: to like deler",
    description: "Rekursjonstre der hvert kall deler i to like store delinstanser, med n = 8",
    Component: lazy(() => import("../../subjects/tdt4120/lectures/forelesning-03/lec3-rectree").then(module => ({ default: module.RekurrensTreToDeler }))),
  },
  {
    id: "tdt4120-rekurrens-tre-en-del",
    subjectId: "tdt4120",
    label: "Rekurrenstre: én halvdel",
    description: "Rekursjonstre der hvert kall gir én delinstans på halv størrelse, med n = 8",
    Component: lazy(() => import("../../subjects/tdt4120/lectures/forelesning-03/lec3-rectree").then(module => ({ default: module.RekurrensTreEnDel }))),
  },
  {
    id: "tdt4160-datasti-lab",
    subjectId: "tdt4160",
    label: "Datasti: laboratorium",
    description: "Steg for steg-laboratorium for datastien i enkeltsyklus-prosessoren",
    Component: lazy(() => import("../../subjects/tdt4160/lectures/forelesning-04/lec4-datasti").then(module => ({ default: module.DatastiLab }))),
  },
  {
    id: "tdt4160-aktive-deler",
    subjectId: "tdt4160",
    label: "Datasti: aktive deler per instruksjonstype",
    description: "Figur som viser hvilke deler av datastien hver instruksjonstype bruker",
    Component: lazy(() => import("../../subjects/tdt4160/lectures/forelesning-04/lec4-visuelt").then(module => ({ default: module.FigurAktiveDeler }))),
  },
  {
    id: "tdt4160-referansekort",
    subjectId: "tdt4160",
    label: "Referansekort-knapp",
    description: "Knapp som åpner referansekortet",
    Component: lazy(() => import("../../subjects/tdt4160/lectures/shared/referansekort").then(module => ({
      default: function ReferenceCardButton() {
        return <module.ReferansekortKnapp />;
      },
    }))),
  },
  {
    id: "tdt4120-exam-e19a-5",
    subjectId: "tdt4120",
    label: "Eksamensoppgave: august 2019, oppgave 5",
    description: "Interaktiv eksamensoppgave med svar og løsning",
    // The exam cards are provided by the course registry, so that module must load first.
    Component: lazy(() => Promise.all([
      import("../../subjects/tdt4120/lectures/registry"),
      import("../../subjects/tdt4120/exams/felles-eksamen"),
    ]).then(([, module]) => ({
      default: function ExamTask() {
        return <module.ExamSection ids={["e19a-5"]} title="Eksamensoppgave: august 2019, oppgave 5" lecture={null} />;
      },
    }))),
  },
  {
    id: "tdt4120-np-kiste",
    subjectId: "tdt4120",
    label: "NP-reduksjon: skattekistene",
    description: "Animasjon av at å åpne kiste B gir nøkkelen til A i reduksjonen",
    Component: lazy(() => import("../../subjects/tdt4120/lectures/forelesning-13/lec13-animasjoner").then(module => ({ default: module.N13KisteSim }))),
  },
  {
    id: "tdt4120-np-hamsyklus",
    subjectId: "tdt4120",
    label: "NP-reduksjon: HAM-CYCLE til LONG-PATH",
    description: "Reduksjon fra HAM-CYCLE til LONG-PATH med kopien 1′ og hamiltonsykelen",
    Component: lazy(() => import("../../subjects/tdt4120/lectures/forelesning-13/lec13").then(module => ({ default: module.N13HamSim }))),
  },
  {
    id: "tdt4120-np-verifiser-sti",
    subjectId: "tdt4120",
    label: "NP: verifisere et sertifikat for korteste sti",
    description: "Sjekk av et sertifikat for en sti med høyst k kanter. Kan vise bare det gyldige forløpet.",
    Component: lazy(() => import("../../subjects/tdt4120/bibliotek/algoritmer/verify-short-path/Simulering").then(module => ({
      default: function NpVerifySim(props: SimulationProps) {
        return <module.VerifyShortPathSimulation validOnly={props.validOnly === true} />;
      },
    }))),
  },
  {
    id: "tdt4120-np-universal",
    subjectId: "tdt4120",
    label: "NP-kompletthet: universalnøkkelen",
    description: "Animasjon av at én reduksjon smitter videre til flere problemer",
    Component: lazy(() => import("../../subjects/tdt4120/lectures/forelesning-13/lec13-animasjoner").then(module => ({ default: module.N13UniversalSim }))),
  },
  {
    id: "tdt4120-np-terskling",
    subjectId: "tdt4120",
    label: "NP: terskling fra optimering til beslutning",
    description: "Terskling av en optimeringsoppgave til et beslutningsproblem",
    Component: lazy(() => import("../../subjects/tdt4120/lectures/forelesning-13/lec13-animasjoner").then(module => ({ default: module.N13TersklingSim }))),
  },
];

// Simuleringene som hører til ett fag. Slash-menyen bruker denne, slik at et fag ikke får andre fags simuleringer.
export function simulationsForSubject(subjectId: string): NoteSimulation[] {
  return NOTE_SIMULATIONS.filter(simulation => simulation.subjectId === subjectId);
}

export function findNoteSimulation(id: string): NoteSimulation | undefined {
  return NOTE_SIMULATIONS.find(simulation => simulation.id === id);
}
