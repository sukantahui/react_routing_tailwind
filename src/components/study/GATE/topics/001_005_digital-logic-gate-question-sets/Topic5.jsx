import React from "react";
import GateSyllabusTopicPage from "../../components/GateSyllabusTopicPage";
import { getDlSetData } from "../../components/dlTopicHelper";

export default function Topic5() {
  return <GateSyllabusTopicPage data={getDlSetData(5)} />;
}
