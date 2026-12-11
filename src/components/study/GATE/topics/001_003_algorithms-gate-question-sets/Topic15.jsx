import React from "react";
import GateSyllabusTopicPage from "../../components/GateSyllabusTopicPage";
import { getAlgSetData } from "../../components/algTopicHelper";

export default function Topic15() {
  return <GateSyllabusTopicPage data={getAlgSetData(15)} />;
}
