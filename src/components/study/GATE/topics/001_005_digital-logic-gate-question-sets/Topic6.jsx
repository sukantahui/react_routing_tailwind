import React from "react";
import GateSyllabusTopicPage from "../../components/GateSyllabusTopicPage";
import { getDlSetData } from "../../components/dlTopicHelper";

export default function Topic6() {
  return <GateSyllabusTopicPage data={getDlSetData(6)} />;
}
