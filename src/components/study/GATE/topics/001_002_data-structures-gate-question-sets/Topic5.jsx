import React from "react";
import GateSyllabusTopicPage from "../../components/GateSyllabusTopicPage";
import { getDsSetData } from "../../components/dsTopicHelper";

export default function Topic5() {
  return <GateSyllabusTopicPage data={getDsSetData(5)} />;
}
