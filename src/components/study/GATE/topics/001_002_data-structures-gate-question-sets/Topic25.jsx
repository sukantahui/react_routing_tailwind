import React from "react";
import GateSyllabusTopicPage from "../../components/GateSyllabusTopicPage";
import { getDsSetData } from "../../components/dsTopicHelper";

export default function Topic25() {
  return <GateSyllabusTopicPage data={getDsSetData(25)} />;
}
