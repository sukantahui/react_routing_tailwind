import React from "react";
import GateSyllabusTopicPage from "../../components/GateSyllabusTopicPage";
import { getDsSetData } from "../../components/dsTopicHelper";

export default function Topic24() {
  return <GateSyllabusTopicPage data={getDsSetData(24)} />;
}
