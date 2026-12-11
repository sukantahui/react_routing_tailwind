import { SUBJECT_SETS_A } from "./otherSubjectsSetA.js";
import { MATH_SETS_2_TO_6 } from "./mathSets2to6.js";
import { MATH_SETS_7_TO_11 } from "./mathSets7to11.js";
import { MATH_SETS_12_TO_16 } from "./mathSets12to16.js";
import { MATH_SETS_17_TO_20 } from "./mathSets17to20.js";
import { MATH_SETS_21_TO_25 } from "./mathSetsMix21to25.js";
import { MATH_SETS_26_TO_30 } from "./mathSetsMix26to30.js";
import { MATH_SETS_31_TO_35 } from "./mathSetsMix31to35.js";
import { MATH_SETS_36_TO_40 } from "./mathSetsMix36to40.js";

const BASE_MATH_SET1 = SUBJECT_SETS_A["001_004_engineering-math-gate-question-sets"];

const SET1_OBJ = {
  setIndex: 0,
  title: "Set 1: Core Engineering Math (Logic, Relations, Eigenvalues, Prob, Graphs)",
  subtitle: BASE_MATH_SET1.meta.subtitle,
  checklist: BASE_MATH_SET1.syllabusChecklist,
  traps: BASE_MATH_SET1.keyTraps,
  questions: BASE_MATH_SET1.questions,
};

const ALL_MATH_SETS = [
  SET1_OBJ,
  ...MATH_SETS_2_TO_6,
  ...MATH_SETS_7_TO_11,
  ...MATH_SETS_12_TO_16,
  ...MATH_SETS_17_TO_20,
  ...MATH_SETS_21_TO_25,
  ...MATH_SETS_26_TO_30,
  ...MATH_SETS_31_TO_35,
  ...MATH_SETS_36_TO_40,
];

export const MATH_SET_TITLES = ALL_MATH_SETS.map((s) => s.title);

export function getMathSetData(setIndex) {
  const s = ALL_MATH_SETS[setIndex] || ALL_MATH_SETS[0];
  return {
    setIndex,
    totalSets: ALL_MATH_SETS.length,
    setTitles: MATH_SET_TITLES,
    meta: {
      slug: "001_004_engineering-math-gate-question-sets",
      segmentLabel: "Engineering Mathematics (Module 4 · Subject 1 Modules 1–6)",
      title: s.title,
      subtitle: s.subtitle,
      weightage: "13 Marks in GATE CSE (20 Topic Sets + 20 Mixed Practice Sets)",
      suggestedMinutes: 35,
    },
    syllabusChecklist: s.checklist,
    keyTraps: s.traps,
    questions: s.questions,
    noteText: `GATE CSE 2027 — ENGINEERING MATHEMATICS (${s.title})\n\nKey Traps:\n${s.traps.map((t, i) => `${i + 1}. ${t}`).join("\n")}\n\nSummary:\n- Questions in this set: ${s.questions.length}\n- Covered Syllabus:\n${s.checklist.map((c) => `  * ${c}`).join("\n")}`,
  };
}
