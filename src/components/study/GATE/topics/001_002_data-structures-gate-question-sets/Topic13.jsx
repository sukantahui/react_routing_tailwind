import React from "react";
import GateSyllabusTopicPage from "../../components/GateSyllabusTopicPage";
import { getDsSetData } from "../../components/dsTopicHelper";

export default function Topic13() {
  return <GateSyllabusTopicPage data={getDsSetData(13)} />;
}
