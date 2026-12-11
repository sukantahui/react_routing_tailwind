import React from "react";
import GateSyllabusTopicPage from "../../components/GateSyllabusTopicPage";
import { getDsSetData } from "../../components/dsTopicHelper";

export default function Topic27() {
  return <GateSyllabusTopicPage data={getDsSetData(27)} />;
}
