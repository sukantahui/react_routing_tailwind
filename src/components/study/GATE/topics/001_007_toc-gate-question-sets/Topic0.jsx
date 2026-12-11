import React from "react";
import GateSyllabusTopicPage from "../../components/GateSyllabusTopicPage";
import { SUBJECT_SETS_A } from "../../components/otherSubjectsSetA";

export default function Topic0() {
  return <GateSyllabusTopicPage data={SUBJECT_SETS_A["001_007_toc-gate-question-sets"]} />;
}
