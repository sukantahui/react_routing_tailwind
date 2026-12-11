import { C_SETS_1_TO_10, C_SET_TITLES } from "./cSetsPart1.js";
import { C_SETS_11_TO_20 } from "./cSetsPart2.js";
import { C_EXTRA_1_TO_5 } from "./cSetsExtra1to5.js";
import { C_EXTRA_6_TO_10 } from "./cSetsExtra6to10.js";
import { C_EXTRA_11_TO_15 } from "./cSetsExtra11to15.js";
import { C_EXTRA_16_TO_20 } from "./cSetsExtra16to20.js";
import { C_SETS_21_TO_25 } from "./cSetsMix21to25.js";
import { C_SETS_26_TO_30 } from "./cSetsMix26to30.js";
import { C_SETS_31_TO_35 } from "./cSetsMix31to35.js";
import { C_SETS_36_TO_40 } from "./cSetsMix36to40.js";

const ALL_C_SETS = [
  ...C_SETS_1_TO_10,
  ...C_SETS_11_TO_20,
  ...C_SETS_21_TO_25,
  ...C_SETS_26_TO_30,
  ...C_SETS_31_TO_35,
  ...C_SETS_36_TO_40,
];

const ALL_C_EXTRA = {
  ...C_EXTRA_1_TO_5,
  ...C_EXTRA_6_TO_10,
  ...C_EXTRA_11_TO_15,
  ...C_EXTRA_16_TO_20,
};

export const C_ALL_SET_TITLES = [
  ...C_SET_TITLES,
  ...C_SETS_21_TO_25.map((s) => s.title),
  ...C_SETS_26_TO_30.map((s) => s.title),
  ...C_SETS_31_TO_35.map((s) => s.title),
  ...C_SETS_36_TO_40.map((s) => s.title),
];

export function getCSetData(setIndex) {
  const s = ALL_C_SETS[setIndex] || ALL_C_SETS[0];
  const mergedQuestions = [...s.questions, ...(ALL_C_EXTRA[setIndex] || [])];
  return {
    setIndex,
    totalSets: ALL_C_SETS.length,
    setTitles: C_ALL_SET_TITLES,
    meta: {
      slug: "001_001_c-programming-gate-question-sets",
      segmentLabel: "C Programming (Module 1 · Priority #1)",
      title: s.title,
      subtitle: s.subtitle,
      weightage: "5–8 Marks (20 Topic Sets + 20 Mixed Full-Syllabus Sets)",
      suggestedMinutes: 35,
    },
    syllabusChecklist: s.checklist,
    keyTraps: s.traps,
    questions: mergedQuestions,
    noteText: `GATE CSE 2027 — C PROGRAMMING (${s.title})\n\nKey Traps:\n${s.traps.map((t, i) => `${i + 1}. ${t}`).join("\n")}\n\nSummary:\n- Questions in this set: ${mergedQuestions.length}\n- Covered Syllabus:\n${s.checklist.map((c) => `  * ${c}`).join("\n")}`,
  };
}
