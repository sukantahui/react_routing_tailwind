import React from "react";
import GateSyllabusTopicPage from "../../components/GateSyllabusTopicPage";
import { getDsSetData } from "../../components/dsTopicHelper";

export default function Topic1() {
  return <GateSyllabusTopicPage data={getDsSetData(1)} />;
}
