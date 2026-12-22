// Register for eksamenskort og forelesninger.
import { setRegistryProvider } from "./shared/registry-hook";
import { EXAM_CARDS_PART_1 } from "../../subjects/tdt4120/exams/lec1-eksamenskort";
import { EXAM_CARDS_PART_2 } from "../../subjects/tdt4120/exams/lec3-eksamenskort";
import { EXAM_CARDS_PART_3 } from "../../subjects/tdt4120/exams/lec4-kort";
import { EXAM_CARDS_PART_4, OVING_KORT_FOR_F5 } from "../../subjects/tdt4120/exams/lec5-kort";
import { EXAM_CARDS_PART_5, OVING_KORT_FOR_F6 } from "../../subjects/tdt4120/exams/lec6-eksamenskort";
import { EXAM_CARDS_PART_6 } from "../../subjects/tdt4120/exams/lec7-kort";
import { EXAM_CARDS_PART_7 } from "../../subjects/tdt4120/exams/lec11-13-eksamenskort";
import { EXAM_CARDS_PART_8 } from "../../subjects/tdt4120/exams/lec8-14-eksamenskort";
import { EXAM_CARDS_PART_9, EXAM_CARDS_PART_10 } from "../../subjects/tdt4120/exams/ekstra-eksamenskort";
import { EXAM_CARDS_PART_11 } from "../../subjects/tdt4120/exams/ov1-kort";
import { REKURRENS_KORT_FOR_F3 } from "../../subjects/tdt4120/exams/rekurrenser-til-forelesning-3";
import { OVING_KORT_FOR_F3 } from "../../subjects/tdt4120/exams/ov3-kort";
import { OVING_KORT_FOR_F4 } from "../../subjects/tdt4120/exams/ov4-kort";
import { EXAM_CARDS_PART_12, LECTURE_ENTRY_14 } from "./forelesning-14/lec14";
import { EXAM_CARDS_PART_LEC9 } from "../../subjects/tdt4120/exams/lec9-kort";
import { EXAM_CARDS_PART_LEC10, OVING_KORT_FOR_F10 } from "../../subjects/tdt4120/exams/lec10-kort";
import { EXAM_CARDS_PART_LEC11, OVING_KORT_FOR_F11 } from "../../subjects/tdt4120/exams/lec11-kort";
import { LECTURE_ENTRY_2B } from "./forelesning-02b/lec2b";
import { LECTURE3 } from "./forelesning-03/lec3-splitt-og-hersk";
import { LECTURE_ENTRY_4 } from "./forelesning-04/lec4";
import { LECTURE_ENTRY_5 } from "./forelesning-05/lec5";
import { LECTURE_ENTRY_6 } from "./forelesning-06/lec6";
import { LECTURE_ENTRY_7 } from "./forelesning-07/lec7";
import { LECTURE_ENTRY_8 } from "./forelesning-08/lec8";
import { LECTURE_ENTRY_9 } from "./forelesning-09/lec9";
import { LECTURE_ENTRY_10 } from "./forelesning-10/lec10";
import { LECTURE_ENTRY_11 } from "./forelesning-11/lec11";
import { LECTURE_ENTRY_12 } from "./forelesning-12/lec12";
import { EXAM_CARDS_LEC12_NEW, OVING_KORT_FOR_F12, EXAM_CARDS_LEC12_MISSING, OVING_KORT_FOR_F12_EXTRA } from "../../subjects/tdt4120/exams/lec12-kort";
import { LECTURE_ENTRY_13 } from "./forelesning-13/lec13";
import { EXAM_CARDS_LEC13_NEW, OVING_KORT_FOR_F13 } from "../../subjects/tdt4120/exams/lec13-kort";
import { LECTURES_BLOCK_26 } from "./forelesning-02a/lec2a";

export function getExamCards(): unknown[] {
  return [...EXAM_CARDS_PART_1, ...EXAM_CARDS_PART_2, ...EXAM_CARDS_PART_3, ...EXAM_CARDS_PART_4, ...EXAM_CARDS_PART_5, ...OVING_KORT_FOR_F6, ...EXAM_CARDS_PART_6, ...EXAM_CARDS_PART_7, ...EXAM_CARDS_PART_8, ...EXAM_CARDS_PART_9, ...EXAM_CARDS_PART_10, ...EXAM_CARDS_PART_11, ...REKURRENS_KORT_FOR_F3, ...OVING_KORT_FOR_F3, ...OVING_KORT_FOR_F4, ...OVING_KORT_FOR_F5, ...EXAM_CARDS_PART_12, ...EXAM_CARDS_PART_LEC9, ...EXAM_CARDS_PART_LEC10, ...OVING_KORT_FOR_F10, ...EXAM_CARDS_PART_LEC11, ...OVING_KORT_FOR_F11, ...EXAM_CARDS_LEC12_NEW, ...OVING_KORT_FOR_F12, ...EXAM_CARDS_LEC12_MISSING, ...OVING_KORT_FOR_F12_EXTRA, ...EXAM_CARDS_LEC13_NEW, ...OVING_KORT_FOR_F13];
}

export function getLectures(): Record<string, unknown> {
  return {
    ...LECTURES_BLOCK_26,
    "2b": LECTURE_ENTRY_2B,
    "3": LECTURE3,
    "4": LECTURE_ENTRY_4,
    "5": LECTURE_ENTRY_5,
    "6": LECTURE_ENTRY_6,
    "7": LECTURE_ENTRY_7,
    "8": LECTURE_ENTRY_8,
    "9": LECTURE_ENTRY_9,
    "10": LECTURE_ENTRY_10,
    "11": LECTURE_ENTRY_11,
    "12": LECTURE_ENTRY_12,
    "13": LECTURE_ENTRY_13,
    "14": LECTURE_ENTRY_14,
  };
}

// Gjør eksamenskort og forelesninger tilgjengelige for delte komponenter (se shared/registry-hook.ts).
setRegistryProvider({ getExamCards, getLectures });
