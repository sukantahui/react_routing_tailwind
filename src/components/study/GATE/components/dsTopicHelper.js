import { SUBJECT_SETS_A } from "./otherSubjectsSetA.js";
import { DS_SETS_2_TO_6 } from "./dsSets2to6.js";
import { DS_SETS_7_TO_11 } from "./dsSets7to11.js";
import { DS_SETS_12_TO_16 } from "./dsSets12to16.js";
import { DS_SETS_17_TO_20 } from "./dsSets17to20.js";
import { DS_SETS_21_TO_25 } from "./dsSetsMix21to25.js";
import { DS_SETS_26_TO_30 } from "./dsSetsMix26to30.js";
import { DS_SETS_31_TO_35 } from "./dsSetsMix31to35.js";
import { DS_SETS_36_TO_40 } from "./dsSetsMix36to40.js";

const BASE_DS_SET1 = SUBJECT_SETS_A["001_002_data-structures-gate-question-sets"];

const SET1_OBJ = {
  setIndex: 0,
  title: "Set 1: Core Data Structures (Linked Lists, Stack, Queue, BST, Heap)",
  subtitle: BASE_DS_SET1.meta.subtitle,
  checklist: BASE_DS_SET1.syllabusChecklist,
  traps: BASE_DS_SET1.keyTraps,
  questions: BASE_DS_SET1.questions,
};

const ALL_DS_SETS = [
  SET1_OBJ,
  ...DS_SETS_2_TO_6,
  ...DS_SETS_7_TO_11,
  ...DS_SETS_12_TO_16,
  ...DS_SETS_17_TO_20,
  ...DS_SETS_21_TO_25,
  ...DS_SETS_26_TO_30,
  ...DS_SETS_31_TO_35,
  ...DS_SETS_36_TO_40,
];

export const DS_SET_TITLES = ALL_DS_SETS.map((s) => s.title);

export function getDsSetData(setIndex) {
  const s = ALL_DS_SETS[setIndex] || ALL_DS_SETS[0];
  return {
    setIndex,
    totalSets: ALL_DS_SETS.length,
    setTitles: DS_SET_TITLES,
    meta: {
      slug: "001_002_data-structures-gate-question-sets",
      segmentLabel: "Data Structures (Module 2 · Subject 4 Modules 8–10)",
      title: s.title,
      subtitle: s.subtitle,
      weightage: "5–7 Marks in GATE CSE (20 Topic Sets + 20 Mixed Practice Sets)",
      suggestedMinutes: 35,
    },
    syllabusChecklist: s.checklist,
    keyTraps: s.traps,
    questions: s.questions,
    noteText: `GATE CSE 2027 — DATA STRUCTURES (${s.title})\n\nKey Traps:\n${s.traps.map((t, i) => `${i + 1}. ${t}`).join("\n")}\n\nSummary:\n- Questions in this set: ${s.questions.length}\n- Covered Syllabus:\n${s.checklist.map((c) => `  * ${c}`).join("\n")}`,
  };
}
