import React from "react";
import GateSyllabusTopicPage from "../../components/GateSyllabusTopicPage";
import { getMathSetData } from "../../components/mathTopicHelper";

export default function Topic18() {
  return <GateSyllabusTopicPage data={getMathSetData(18)} />;
}
