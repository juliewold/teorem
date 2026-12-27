// Innholdet i forelesning 7: komponentene til temaene og læringsmålene. Lastes når forelesningen åpnes.
import type { LectureContent } from "../../../../components/lecture/LectureDefinition/defineLecture.ts";
import { LAERINGSMAL_F7 } from "./laeringsmal";
import { TemaGrensesnitt } from "./grensesnitt";
import { TemaKontrakt } from "./kontrakt";
import { TemaComparable } from "./comparable";
import { TemaComparator } from "./comparator";
import { TemaIterable } from "./iterable";
import { OppsummeringF7 } from "./oppsummering";

export const content: LectureContent = {
  topics: {
    1: () => (
      <>
        <TemaGrensesnitt />
        <TemaKontrakt />
      </>
    ),
    2: TemaComparable,
    3: TemaComparator,
    4: TemaIterable,
    5: OppsummeringF7,
  },
  goals: LAERINGSMAL_F7.map(mal => ({ code: mal.kode, text: mal.tekst, topics: mal.temaer, note: mal.merknad })),
};
