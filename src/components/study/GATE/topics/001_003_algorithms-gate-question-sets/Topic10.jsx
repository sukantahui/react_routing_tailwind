import React from "react";
import GateSyllabusTopicPage from "../../components/GateSyllabusTopicPage";
import { getAlgSetData } from "../../components/algTopicHelper";

export default function Topic10() {
  return <GateSyllabusTopicPage data={getAlgSetData(10)} />;
}
