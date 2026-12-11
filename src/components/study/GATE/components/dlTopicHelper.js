import { SUBJECT_SETS_A } from "./otherSubjectsSetA.js";
import { DL_SETS_2_TO_6 } from "./dlSets2to6.js";
import { DL_SETS_7_TO_11 } from "./dlSets7to11.js";
import { DL_SETS_12_TO_16 } from "./dlSets12to16.js";
import { DL_SETS_17_TO_20 } from "./dlSets17to20.js";

const BASE_DL_SET1 = SUBJECT_SETS_A["001_005_digital-logic-gate-question-sets"];

const SET1_OBJ = {
  setIndex: 0,
  title: "Set 1: Core Digital Logic (Number Systems, K-Maps, MUX, Flip-Flops, Counters)",
  subtitle: BASE_DL_SET1.meta.subtitle,
  checklist: BASE_DL_SET1.syllabusChecklist,
  traps: BASE_DL_SET1.keyTraps,
  questions: BASE_DL_SET1.questions,
};

const ALL_DL_SETS = [
  SET1_OBJ,
  ...DL_SETS_2_TO_6,
  ...DL_SETS_7_TO_11,
  ...DL_SETS_12_TO_16,
  ...DL_SETS_17_TO_20,
];

export const DL_SET_TITLES = ALL_DL_SETS.map((s) => s.title);

export function getDlSetData(setIndex) {
  const s = ALL_DL_SETS[setIndex] || ALL_DL_SETS[0];
  return {
    setIndex,
    totalSets: ALL_DL_SETS.length,
    setTitles: DL_SET_TITLES,
    meta: {
      slug: "001_005_digital-logic-gate-question-sets",
      segmentLabel: "Digital Logic (Module 5 · Subject 2 Modules 1–6)",
      title: s.title,
      subtitle: s.subtitle,
      weightage: "5–6 Marks in GATE CSE (Full Coverage across 20 Sets)",
      suggestedMinutes: 35,
    },
    syllabusChecklist: s.checklist,
    keyTraps: s.traps,
    questions: s.questions,
    noteText: `GATE CSE 2027 — DIGITAL LOGIC (${s.title})\n\nKey Traps:\n${s.traps.map((t, i) => `${i + 1}. ${t}`).join("\n")}\n\nSummary:\n- Questions in this set: ${s.questions.length}\n- Covered Syllabus:\n${s.checklist.map((c) => `  * ${c}`).join("\n")}`,
  };
}
