import React from "react";
import GateSyllabusTopicPage from "../../components/GateSyllabusTopicPage";
import { getCoaSetData } from "../../components/coaTopicHelper";

export default function Topic5() {
  return <GateSyllabusTopicPage data={getCoaSetData(5)} />;
}
