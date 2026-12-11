import React from "react";
import GateSyllabusTopicPage from "../../components/GateSyllabusTopicPage";
import { getDsSetData } from "../../components/dsTopicHelper";

export default function Topic15() {
  return <GateSyllabusTopicPage data={getDsSetData(15)} />;
}
