import React from "react";
import GateSyllabusTopicPage from "../../components/GateSyllabusTopicPage";
import { getDsSetData } from "../../components/dsTopicHelper";

export default function Topic30() {
  return <GateSyllabusTopicPage data={getDsSetData(30)} />;
}
