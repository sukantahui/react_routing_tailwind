import React from "react";
import GateSyllabusTopicPage from "../../components/GateSyllabusTopicPage";
import { getCoaSetData } from "../../components/coaTopicHelper";

export default function Topic6() {
  return <GateSyllabusTopicPage data={getCoaSetData(6)} />;
}
