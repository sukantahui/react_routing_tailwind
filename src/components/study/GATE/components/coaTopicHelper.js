import { SUBJECT_SETS_A } from "./otherSubjectsSetA.js";
import { COA_SETS_2_TO_6 } from "./coaSets2to6.js";
import { COA_SETS_7_TO_11 } from "./coaSets7to11.js";
import { COA_SETS_12_TO_16 } from "./coaSets12to16.js";
import { COA_SETS_17_TO_20 } from "./coaSets17to20.js";

const BASE_COA_SET1 = SUBJECT_SETS_A["001_006_coa-gate-question-sets"];

const SET1_OBJ = {
  setIndex: 0,
  title: "Set 1: Core COA (Addressing, IEEE 754, Pipelining, Cache Mapping, Amdahl's Law)",
  subtitle: BASE_COA_SET1.meta.subtitle,
  checklist: BASE_COA_SET1.syllabusChecklist,
  traps: BASE_COA_SET1.keyTraps,
  questions: BASE_COA_SET1.questions,
};

const ALL_COA_SETS = [
  SET1_OBJ,
  ...COA_SETS_2_TO_6,
  ...COA_SETS_7_TO_11,
  ...COA_SETS_12_TO_16,
  ...COA_SETS_17_TO_20,
];

export const COA_SET_TITLES = ALL_COA_SETS.map((s) => s.title);

export function getCoaSetData(setIndex) {
  const s = ALL_COA_SETS[setIndex] || ALL_COA_SETS[0];
  return {
    setIndex,
    totalSets: ALL_COA_SETS.length,
    setTitles: COA_SET_TITLES,
    meta: {
      slug: "001_006_coa-gate-question-sets",
      segmentLabel: "Computer Organization & Architecture (Module 6 · Subject 3 Modules 1–7)",
      title: s.title,
      subtitle: s.subtitle,
      weightage: "8–10 Marks in GATE CSE (Full Coverage across 20 Sets)",
      suggestedMinutes: 35,
    },
    syllabusChecklist: s.checklist,
    keyTraps: s.traps,
    questions: s.questions,
    noteText: `GATE CSE 2027 — COA (${s.title})\n\nKey Traps:\n${s.traps.map((t, i) => `${i + 1}. ${t}`).join("\n")}\n\nSummary:\n- Questions in this set: ${s.questions.length}\n- Covered Syllabus:\n${s.checklist.map((c) => `  * ${c}`).join("\n")}`,
  };
}
