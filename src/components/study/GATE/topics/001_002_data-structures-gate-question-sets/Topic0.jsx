import React from "react";
import GateSyllabusTopicPage from "../../components/GateSyllabusTopicPage";
import { getDsSetData } from "../../components/dsTopicHelper";

export default function Topic0() {
  return <GateSyllabusTopicPage data={getDsSetData(0)} />;
}
