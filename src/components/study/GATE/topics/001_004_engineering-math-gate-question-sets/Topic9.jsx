import React from "react";
import GateSyllabusTopicPage from "../../components/GateSyllabusTopicPage";
import { getMathSetData } from "../../components/mathTopicHelper";

export default function Topic9() {
  return <GateSyllabusTopicPage data={getMathSetData(9)} />;
}
