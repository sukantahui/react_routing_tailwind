import React from "react";
import GateSyllabusTopicPage from "../../components/GateSyllabusTopicPage";
import { getCSetData } from "../../components/cTopicHelper";

export default function Topic20() {
  return <GateSyllabusTopicPage data={getCSetData(20)} />;
}
