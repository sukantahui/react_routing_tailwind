import React from "react";
import GateSyllabusTopicPage from "../../components/GateSyllabusTopicPage";
import { SUBJECT_SETS_B } from "../../components/otherSubjectsSetB";

export default function Topic0() {
  return <GateSyllabusTopicPage data={SUBJECT_SETS_B["001_008_compiler-design-gate-question-sets"]} />;
}
