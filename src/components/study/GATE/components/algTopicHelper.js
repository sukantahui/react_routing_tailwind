import { SUBJECT_SETS_A } from "./otherSubjectsSetA.js";
import { ALG_SETS_2_TO_6 } from "./algSets2to6.js";
import { ALG_SETS_7_TO_11 } from "./algSets7to11.js";
import { ALG_SETS_12_TO_16 } from "./algSets12to16.js";
import { ALG_SETS_17_TO_20 } from "./algSets17to20.js";
import { ALG_SETS_21_TO_25 } from "./algSetsMix21to25.js";
import { ALG_SETS_26_TO_30 } from "./algSetsMix26to30.js";
import { ALG_SETS_31_TO_35 } from "./algSetsMix31to35.js";
import { ALG_SETS_36_TO_40 } from "./algSetsMix36to40.js";

const BASE_ALG_SET1 = SUBJECT_SETS_A["001_003_algorithms-gate-question-sets"];

const SET1_OBJ = {
  setIndex: 0,
  title: "Set 1: Core Algorithms (Asymptotics, Sorting, Greedy, DP, Graphs, NP)",
  subtitle: BASE_ALG_SET1.meta.subtitle,
  checklist: BASE_ALG_SET1.syllabusChecklist,
  traps: BASE_ALG_SET1.keyTraps,
  questions: BASE_ALG_SET1.questions,
};

const ALL_ALG_SETS = [
  SET1_OBJ,
  ...ALG_SETS_2_TO_6,
  ...ALG_SETS_7_TO_11,
  ...ALG_SETS_12_TO_16,
  ...ALG_SETS_17_TO_20,
  ...ALG_SETS_21_TO_25,
  ...ALG_SETS_26_TO_30,
  ...ALG_SETS_31_TO_35,
  ...ALG_SETS_36_TO_40,
];

export const ALG_SET_TITLES = ALL_ALG_SETS.map((s) => s.title);

export function getAlgSetData(setIndex) {
  const s = ALL_ALG_SETS[setIndex] || ALL_ALG_SETS[0];
  return {
    setIndex,
    totalSets: ALL_ALG_SETS.length,
    setTitles: ALG_SET_TITLES,
    meta: {
      slug: "001_003_algorithms-gate-question-sets",
      segmentLabel: "Algorithms (Module 3 · Subject 5 Modules 1–7)",
      title: s.title,
      subtitle: s.subtitle,
      weightage: "6–9 Marks in GATE CSE (20 Topic Sets + 20 Mixed Practice Sets)",
      suggestedMinutes: 35,
    },
    syllabusChecklist: s.checklist,
    keyTraps: s.traps,
    questions: s.questions,
    noteText: `GATE CSE 2027 — ALGORITHMS (${s.title})\n\nKey Traps:\n${s.traps.map((t, i) => `${i + 1}. ${t}`).join("\n")}\n\nSummary:\n- Questions in this set: ${s.questions.length}\n- Covered Syllabus:\n${s.checklist.map((c) => `  * ${c}`).join("\n")}`,
  };
}
