import React from "react";
import GateSyllabusTopicPage from "../../components/GateSyllabusTopicPage";
import { getMathSetData } from "../../components/mathTopicHelper";

export default function Topic25() {
  return <GateSyllabusTopicPage data={getMathSetData(25)} />;
}
