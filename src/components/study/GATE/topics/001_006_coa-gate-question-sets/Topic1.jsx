import React from "react";
import GateSyllabusTopicPage from "../../components/GateSyllabusTopicPage";
import { getCoaSetData } from "../../components/coaTopicHelper";

export default function Topic1() {
  return <GateSyllabusTopicPage data={getCoaSetData(1)} />;
}
